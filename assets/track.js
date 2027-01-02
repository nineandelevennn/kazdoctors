/* ==========================================================================
   Doctors Speak — журнал обучения
   Подключение: <script src="/assets/track.js?v=1" defer></script>
   Также пишет: time (секунды занятий), video (просмотр Vimeo), visit (заход на сайт) — SQL: «9-подробный-журнал-учеников.sql»
   Пишет в таблицу Supabase public.learning_events (SQL: «Для Supabase/1-журнал-ответов.sql»):
     view   — ученик открыл страницу
     answer — ответил на вопрос (сам ловит кнопки, которые получают класс correct / wrong)
     result — итог теста / ДЗ / экзамена (страница вызывает window.dsTrack.result(...))
   Подгружает assets/path.js («Мой путь») и сообщает ему события через window-событие ds:track.
   Подгружает assets/ads.js (пиксель Instagram) и запоминает, откуда пришёл человек:
   метки utm из рекламы или сайт-источник. Первый и последний источник лежат в localStorage
   (ds_src_first / ds_src_last), их отдаёт window.dsTrack.source(), регистрация сохраняет их в аккаунт.
   Своя ссылка для рекламы: любая страница + ?from=имя (например /test/?from=reel1), их делает reklama.html.
   В записи visit: item — сайт, с которого перешли; answer — «src=…» (с чем пришёл сейчас)
   или «first=…» (с чем пришёл впервые, если сейчас без метки). Когда человек вошёл в аккаунт,
   один раз пишется visit с «first=…» уже с его аккаунтом — так reklama.html видит регистрации и оплаты.
   Ничего не показывает на странице и не мешает её работе: при любой ошибке просто молчит.
   ========================================================================== */
(function () {
  if (window.dsTrack) return;

  // ---- один язык на весь сайт ----
  // Страницы хранят язык под двумя именами (doctors_speak_lang и selected_lang).
  // Здесь держим их одинаковыми: записали одно, обновилось и второе.
  // На странице без переключателя подпись на казахском берётся из атрибута data-kz.
  try {
    var LK = ["doctors_speak_lang", "selected_lang"], rawSet = Storage.prototype.setItem;
    var siteLang = function () { return localStorage.getItem(LK[0]) || localStorage.getItem(LK[1]); };
    var la = localStorage.getItem(LK[0]), lb = localStorage.getItem(LK[1]);
    if (la !== lb) { // остались разными со старых визитов; "ru" страницы пишут сами, "kz" человек выбирал
      var both = la === "kz" || lb === "kz" ? "kz" : "ru";
      localStorage.setItem(LK[0], both); localStorage.setItem(LK[1], both);
    }
    Storage.prototype.setItem = function (k, v) {
      rawSet.call(this, k, v);
      var i = LK.indexOf(k);
      if (i >= 0 && this === window.localStorage) rawSet.call(this, LK[1 - i], v);
    };
    if (siteLang() === "kz") document.querySelectorAll("[data-kz]").forEach(function (el) { el.textContent = el.getAttribute("data-kz"); });
    // вернулись кнопкой браузера на страницу из памяти, а язык уже другой: открываем её заново
    var leftLang = null;
    window.addEventListener("pagehide", function () { leftLang = siteLang(); });
    window.addEventListener("pageshow", function (e) { if (e.persisted && leftLang !== siteLang()) location.reload(); });
  } catch (e) {}

  var SUPABASE_URL = "https://jjfkiqmqoscnodcvdktf.supabase.co";
  var SUPABASE_KEY = "sb_publishable_2Ygo9OvIMmtCfqt1C0glow_uDGaQ7nZ";
  var AUTH_STORAGE_KEY = "sb-jjfkiqmqoscnodcvdktf-auth-token";
  var ENDPOINT = SUPABASE_URL + "/rest/v1/learning_events";

  // локальный просмотр (localhost, файл) в журнал не пишем
  var host = location.hostname;
  var enabled = location.protocol.indexOf("http") === 0 && host !== "localhost" && host !== "127.0.0.1" && host !== "";
  var debug = /[?&]track=debug\b/.test(location.search);

  var page = location.pathname.replace(/index\.html$/, "").slice(0, 120) || "/";
  var queue = [];
  var timer = null;

  function cut(s, n) {
    s = (s == null ? "" : String(s)).replace(/\s+/g, " ").trim();
    return s.length > n ? s.slice(0, n - 1) + "…" : s;
  }

  function deviceId() {
    try {
      var id = localStorage.getItem("app_device_id") || localStorage.getItem("ds_device_id");
      if (!id) {
        id = "dev_" + Math.random().toString(36).slice(2, 10) + "_" + Date.now().toString(36);
        localStorage.setItem("ds_device_id", id);
      }
      return id.slice(0, 64);
    } catch (e) { return null; }
  }

  function lang() {
    try {
      if (/\blang-kz\b/.test(document.body.className)) return "kz";
      var l = localStorage.getItem("doctors_speak_lang") || localStorage.getItem("selected_lang");
      return l === "kz" ? "kz" : "ru";
    } catch (e) { return null; }
  }

  // токен ученика, если он вошёл (чтобы запись привязалась к его аккаунту)
  function userToken() {
    try {
      var raw = localStorage.getItem(AUTH_STORAGE_KEY);
      if (!raw) return null;
      var s = JSON.parse(raw);
      var t = s && (s.access_token || (s.currentSession && s.currentSession.access_token));
      var exp = s && (s.expires_at || (s.currentSession && s.currentSession.expires_at));
      if (!t) return null;
      if (exp && exp * 1000 < Date.now() + 30000) return null; // истёк — пишем как гость
      return t;
    } catch (e) { return null; }
  }

  function send(rows, keepalive) {
    if (!rows.length) return;
    if (debug) console.log("[dsTrack]", rows);
    if (!enabled) return;
    var token = userToken();
    // база принимает пачку, только если у всех строк одинаковый набор полей — дополняем пустыми
    var keys = {};
    rows.forEach(function (r) { for (var k in r) keys[k] = true; });
    rows = rows.map(function (r) {
      var o = {};
      for (var k in keys) o[k] = r[k] === undefined ? null : r[k];
      return o;
    });
    var body = JSON.stringify(rows);
    var post = function (bearer) {
      return fetch(ENDPOINT, {
        method: "POST",
        keepalive: !!keepalive,
        headers: {
          "apikey": SUPABASE_KEY,
          "Authorization": "Bearer " + bearer,
          "Content-Type": "application/json",
          "Prefer": "return=minimal"
        },
        body: body
      });
    };
    post(token || SUPABASE_KEY).then(function (r) {
      // токен не подошёл — повторяем как гость, без привязки к аккаунту
      if (!r.ok && token && (r.status === 401 || r.status === 403)) return post(SUPABASE_KEY);
    }).catch(function () {});
  }

  function flush(keepalive) {
    if (timer) { clearTimeout(timer); timer = null; }
    var rows = queue.splice(0, queue.length);
    // если в одной пачке есть и ученик, и гость — одна пачка, сервер сам подставит аккаунт
    send(rows, keepalive);
  }

  function push(row, extra) {
    // сообщаем странице (assets/path.js отмечает шаги «Моего пути»)
    try {
      var d = {}; for (var k in row) d[k] = row[k];
      if (extra) for (k in extra) d[k] = extra[k];
      window.dispatchEvent(new CustomEvent("ds:track", { detail: d }));
    } catch (e) {}
    row.page = page;
    row.device_id = deviceId();
    row.lang = lang();
    queue.push(row);
    if (queue.length >= 20) flush(false);
    else if (!timer) timer = setTimeout(function () { flush(false); }, 4000);
  }

  // ---- откуда пришёл человек: метки utm из рекламы или сайт-источник ----
  function sourceNow() {
    var o = null;
    try {
      var p = new URLSearchParams(location.search);
      var from = (p.get("from") || "").toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 60);
      if (from) o = { source: from, medium: "link" };
      if (!o) ["source", "medium", "campaign", "content", "term"].forEach(function (k) {
        var v = p.get("utm_" + k);
        if (v) { o = o || {}; o[k] = cut(v, 100); }
      });
      if (!o && p.get("fbclid")) o = { source: "meta", medium: "paid" };
      if (!o && document.referrer) {
        var rh = new URL(document.referrer).host;
        if (rh && rh !== location.host) o = { source: rh.replace(/^www\./, ""), medium: "referral" };
      }
    } catch (e) {}
    if (o) { o.landing = page; o.at = new Date().toISOString(); }
    return o;
  }
  // коротко для журнала: «reel1», «instagram / paid / кампания / объявление», «google.com»
  function sourceText(o) {
    if (!o) return "";
    if (o.medium === "link" || o.medium === "referral") return o.source || "";
    return [o.source, o.medium, o.campaign, o.content].filter(Boolean).join(" / ");
  }
  function readSource(key) {
    try { return JSON.parse(localStorage.getItem(key) || "null"); } catch (e) { return null; }
  }
  var srcNow = sourceNow();
  try {
    if (srcNow) {
      if (!localStorage.getItem("ds_src_first")) localStorage.setItem("ds_src_first", JSON.stringify(srcNow));
      localStorage.setItem("ds_src_last", JSON.stringify(srcNow));
    }
  } catch (e) {}

  // ---- публичные функции для страниц ----
  window.dsTrack = {
    answer: function (item, correct, answer, right) {
      push({ event: "answer", item: cut(item, 300) || null, answer: cut(answer, 200) || null, correct: !!correct },
        right ? { back: cut(right, 200) } : null);
    },
    result: function (score, total, item) {
      push({ event: "result", score: score | 0, total: total | 0, item: cut(item, 300) || null });
      flush(true);
    },
    // нажатие на кнопку (страница /opportunities/: WhatsApp + название конференции).
    // Пишем как гость и без устройства: кто именно нажал, в журнале не видно.
    // Нужен SQL «14-возможности-для-врачей.sql»: он разрешает вид записи click.
    click: function (item, what) {
      var row = { event: "click", page: page, item: cut(item, 300) || null, answer: cut(what, 200) || null, lang: lang() };
      if (debug) console.log("[dsTrack]", row);
      if (!enabled) return;
      fetch(ENDPOINT, {
        method: "POST",
        keepalive: true,
        headers: { "apikey": SUPABASE_KEY, "Authorization": "Bearer " + SUPABASE_KEY, "Content-Type": "application/json", "Prefer": "return=minimal" },
        body: JSON.stringify(row)
      }).catch(function () {});
    },
    // первый и последний источник человека (для записи в аккаунт при регистрации)
    source: function () {
      return { first: readSource("ds_src_first"), last: readSource("ds_src_last") };
    }
  };

  // ---- пиксель Instagram (assets/ads.js) ----
  try {
    if (!window.dsAds && !document.getElementById("ds-ads-js")) {
      var as = document.createElement("script");
      as.id = "ds-ads-js"; as.src = "/assets/ads.js?v=1"; as.defer = true;
      (document.head || document.documentElement).appendChild(as);
    }
  } catch (e) {}

  // ---- «Мой путь»: прогрессия ученика (отметки шагов, повтор ошибок) ----
  try {
    if (!window.dsPath && !document.getElementById("ds-path-js")) {
      var ps = document.createElement("script");
      ps.id = "ds-path-js"; ps.src = "/assets/path.js?v=1"; ps.defer = true;
      (document.head || document.documentElement).appendChild(ps);
    }
  } catch (e) {}

  // ---- просмотр страницы ----
  push({ event: "view" });

  // ---- автоматическая запись ответов ----
  var ITEM_SELECTORS = ["#questionText", "#termText", "#qPromptText", "#wothTerm", ".term-title", ".qc-question"];

  function findItem(btn) {
    var box = btn.closest(".quick-check, .question-card, .q-card");
    if (box) {
      var q = box.querySelector(".qc-question, .question-text, .q-text, h3, h4");
      if (q && q.textContent.trim()) return q.textContent;
    }
    for (var i = 0; i < ITEM_SELECTORS.length; i++) {
      var el = document.querySelector(ITEM_SELECTORS[i]);
      if (el && el.offsetParent !== null && el.textContent.trim()) return el.textContent;
    }
    return document.title;
  }

  function state(el) {
    if (!el || !el.classList) return null;
    if (el.classList.contains("wrong")) return false;
    if (el.classList.contains("correct")) return true;
    return null;
  }

  document.addEventListener("click", function (e) {
    var btn = e.target && e.target.closest && e.target.closest("button, .option, .opt-btn, .qc-btn, [role='button']");
    if (!btn || btn.disabled || btn.closest(".ds-footer, header, nav")) return;
    if (state(btn) !== null) return; // уже отвеченная кнопка
    var item = findItem(btn);
    var text = btn.textContent;
    var tries = 0;
    (function check() {
      var s = state(btn);
      if (s === null) s = state(btn.parentElement && btn.parentElement.closest(".option, .opt-row, li"));
      if (s !== null) {
        if (btn.__dsLogged) return;
        btn.__dsLogged = true;
        // при ошибке ищем правильный вариант рядом (подсвечен зелёным) — для колоды «повтор ошибок»
        var right = null;
        if (s === false) {
          var box = btn.parentElement, hops = 0;
          while (box && hops < 3 && !right) {
            var c = box.querySelector(".correct");
            if (c && c !== btn && !c.contains(btn)) right = c.textContent;
            box = box.parentElement; hops++;
          }
        }
        window.dsTrack.answer(item, s, text, right);
        return;
      }
      if (++tries < 8) setTimeout(check, 80);
    })();
  }, true);

  // ---- заход на сайт: одна запись на посещение (пока открыта вкладка браузера) ----
  try {
    if (!sessionStorage.getItem("ds_visit")) {
      sessionStorage.setItem("ds_visit", "1");
      var ref = document.referrer || "";
      try { if (ref && new URL(ref).host === location.host) ref = ""; } catch (x) {}
      var first = readSource("ds_src_first");
      var mark = srcNow ? "src=" + sourceText(srcNow) : first ? "first=" + sourceText(first) : "";
      push({ event: "visit", item: cut(ref, 300) || null, answer: cut(mark, 200) || null });
    }
  } catch (e) {}

  // ---- человек вошёл в аккаунт: один раз отмечаем, по какой ссылке он когда-то пришёл ----
  try {
    var firstSrc = readSource("ds_src_first");
    var raw = firstSrc && userToken() && localStorage.getItem(AUTH_STORAGE_KEY);
    var su = raw && JSON.parse(raw);
    var uid = su && ((su.user && su.user.id) || (su.currentSession && su.currentSession.user && su.currentSession.user.id));
    if (uid && localStorage.getItem("ds_src_uid") !== uid) {
      localStorage.setItem("ds_src_uid", uid);
      push({ event: "visit", item: null, answer: cut("first=" + sourceText(firstSrc), 200) });
    }
  } catch (e) {}

  // ---- время занятий на странице ----
  // Считаем только «живое» время: вкладка на экране И ученик что-то делал за последние
  // 2 минуты (мышь, клавиши, прокрутка, касание) ИЛИ у него играет видео.
  var IDLE_MS = 120000, TICK = 5;
  var lastAction = Date.now(), activeSec = 0, videosPlaying = 0;
  ["mousemove", "mousedown", "keydown", "scroll", "touchstart", "wheel"].forEach(function (t) {
    window.addEventListener(t, function () { lastAction = Date.now(); }, { passive: true, capture: true });
  });
  setInterval(function () {
    if (document.visibilityState !== "visible") return;
    if (videosPlaying > 0 || Date.now() - lastAction < IDLE_MS) activeSec += TICK;
    if (activeSec >= 300) saveTime(); // каждые 5 минут — на случай, если браузер закроют резко
  }, TICK * 1000);
  function saveTime() {
    if (activeSec >= TICK) push({ event: "time", seconds: Math.min(activeSec, 86400) });
    activeSec = 0;
  }

  // ---- просмотр видео Vimeo ----
  // Слушаем сообщения самого плеера Vimeo (без сторонних библиотек). Для каждого плеера:
  // сколько секунд реально посмотрел, до какого места дошёл, отметки 25 / 50 / 75 / 100 %.
  // Перемотка вперёд в «посмотренное» не засчитывается. Если плеер перезагрузился
  // (закрыли и снова открыли блок с видео), счёт по этому видео продолжается.
  var videos = [];
  var VIMEO = "https://player.vimeo.com";
  function vimeoFrames() {
    return document.querySelectorAll('iframe[src*="player.vimeo.com/video/"]');
  }
  function frameFor(win) {
    var list = vimeoFrames();
    for (var i = 0; i < list.length; i++) if (list[i].contentWindow === win) return list[i];
    return null;
  }
  function videoOf(f) {
    var m = (f.src || "").match(/player\.vimeo\.com\/video\/(\d+)/);
    if (!m) return null;
    if (!f.__dsVideo || f.__dsVideo.id !== m[1]) {
      var lb = f.closest && f.closest("[data-lesson]");
      f.__dsVideo = { id: m[1], title: "", watched: 0, maxPct: 0, marks: {}, last: null, playing: false, started: false,
        lesson: lb && f.closest(".video-embed-box") ? +lb.getAttribute("data-lesson") || null : null };
      videos.push(f.__dsVideo);
    }
    return f.__dsVideo;
  }
  function vPost(f, obj) {
    try { f.contentWindow.postMessage(JSON.stringify(obj), VIMEO); } catch (e) {}
  }
  // плеер мог загрузиться раньше нашего скрипта — спрашиваем «ты готов?»
  function hookFrame(f) {
    if (f.__dsHooked) return;
    f.__dsHooked = true;
    f.addEventListener("load", function () { f.__dsSub = false; vPost(f, { method: "ping" }); });
    vPost(f, { method: "ping" });
  }
  function hookAll() {
    var list = vimeoFrames();
    for (var i = 0; i < list.length; i++) hookFrame(list[i]);
  }
  function vName(v) { return cut("vimeo:" + v.id + (v.title ? " · " + v.title : ""), 300); }
  function vMark(v, k) {
    if (v.marks[k]) return;
    v.marks[k] = true;
    if (k > v.maxPct) v.maxPct = k;
    push({ event: "video", item: vName(v), answer: k === 100 ? "end" : k + "%", percent: k, seconds: Math.round(v.watched) }, { lesson: v.lesson });
  }
  function vStop(v) {
    if (v.playing) { v.playing = false; videosPlaying = Math.max(0, videosPlaying - 1); }
    v.last = null;
  }
  window.addEventListener("message", function (e) {
    if (e.origin !== VIMEO) return;
    var d = e.data;
    if (typeof d === "string") { try { d = JSON.parse(d); } catch (x) { return; } }
    if (!d || typeof d !== "object") return;
    var f = frameFor(e.source);
    if (!f) return;
    hookFrame(f);
    var v = videoOf(f);
    if (!v) return;
    if (d.event === "ready" || d.method === "ping") {
      // плеер загрузился (или перезагрузился) — один раз подписываемся на его события
      if (f.__dsSub) return;
      f.__dsSub = true;
      vStop(v);
      ["play", "pause", "ended", "timeupdate", "seeked"].forEach(function (name) {
        vPost(f, { method: "addEventListener", value: name });
      });
      vPost(f, { method: "getVideoTitle" });
      return;
    }
    if (d.method === "getVideoTitle" && d.value) { v.title = String(d.value); return; }
    var data = d.data || {};
    if (d.event === "play") {
      if (!v.playing) { v.playing = true; videosPlaying++; }
      lastAction = Date.now();
      if (!v.started) { v.started = true; push({ event: "video", item: vName(v), answer: "start", percent: 0 }, { lesson: v.lesson }); }
    } else if (d.event === "pause") {
      vStop(v);
    } else if (d.event === "ended") {
      vStop(v); vMark(v, 100);
    } else if (d.event === "seeked") {
      v.last = null;
    } else if (d.event === "timeupdate" || d.event === "playProgress") {
      var t = +data.seconds || 0;
      if (v.playing && v.last !== null && t > v.last && t - v.last < 2) v.watched += t - v.last;
      v.last = t;
      var pct = Math.round((+data.percent || 0) * 100);
      if (pct > v.maxPct) v.maxPct = pct;
      [25, 50, 75].forEach(function (k) { if (pct >= k) vMark(v, k); });
      if (pct >= 98) vMark(v, 100);
    }
  });
  hookAll();
  try {
    var hookTimer = null;
    new MutationObserver(function () {
      if (!hookTimer) hookTimer = setTimeout(function () { hookTimer = null; hookAll(); }, 400);
    })
      .observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["src"] });
  } catch (e) {}

  function videoSummaries() {
    videos.forEach(function (v) {
      var s = Math.round(v.watched);
      if (s >= 5) push({ event: "video", item: vName(v), answer: "watch", seconds: s, percent: Math.min(100, v.maxPct) });
      v.watched = 0;
    });
  }

  // отправить остаток (время и видео) при уходе со страницы или сворачивании вкладки
  function leave() {
    saveTime();
    videoSummaries();
    flush(true);
  }
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "hidden") leave();
  });
  window.addEventListener("pagehide", leave);
})();
