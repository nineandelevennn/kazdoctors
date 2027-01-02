/* ==========================================================================
   Doctors Speak — «Мой путь»: прогрессия ученика
   Подключается само из assets/track.js (и напрямую в играх smena/, doklad/).
   SQL: «Для Supabase/10-мой-путь.sql».

   Что делает:
   • хранит, где ученик в прогрессии (pos) и какие шаги пройдены (done);
     гость — в браузере, ученик со входом — в Supabase (path_state, path_done);
     прогресс гостя переносится в аккаунт при первом входе;
   • сам отмечает шаг пройденным на его странице:
       read    — ≥ 3 минут живого времени на странице;
       lesson  — видео урока досмотрено до 75 % (хаб грамматики) или ≥ 3 минут на конспекте;
       trainer — ≥ 10 ответов за заход или итог;
       result  — итог теста / ДЗ / экзамена;
       vocab   — из последних 50 ответов правильных ≥ 85 %;
       game    — игра сама сообщает: dsPath.game('smena', 1, won);
   • копит ошибки в колоду повтора (review_cards) — только у вошедших;
   • рисует карточку «Сегодня» (#dsToday на главной) и предложение после теста (#dsPathFromTest).
   Состав прогрессии — массив STAGES ниже: менять можно здесь, без Supabase.
   ========================================================================== */
(function () {
  if (window.dsPath) return;

  var SB = "https://jjfkiqmqoscnodcvdktf.supabase.co";
  var KEY = "sb_publishable_2Ygo9OvIMmtCfqt1C0glow_uDGaQ7nZ";
  var AUTH_KEY = "sb-jjfkiqmqoscnodcvdktf-auth-token";
  var LS = "ds_path_v1", OUTBOX = "ds_path_outbox", RING = "ds_path_ring:";
  var host = location.hostname;
  var live = location.protocol.indexOf("http") === 0;
  var debug = /[?&]path=debug\b/.test(location.search);

  // ------------------------------------------------------------------------
  // ПРОГРЕССИЯ
  // tier — с какого тарифа шаг открыт (подсказка 🔒; сами страницы закрываются как раньше)
  // ------------------------------------------------------------------------
  var LESSONS = [
    [1, "To be & To do", "tobetodo"], [2, "Present Simple & Continuous", "present"],
    [3, "Past Simple & Present Perfect", "past"], [4, "Future Simple", "future"],
    [5, "Passive", "passive"], [6, "Modals", "modals"], [7, "Possessives", "possessives"],
    [8, "There is / There are", "thereis"], [9, "Prepositions of time", "prepositionsoftime"],
    [10, "Prepositions of place", "prepositionsofplace"], [11, "Conditionals", "conditionals"],
    [12, "Comparatives", "comparatives"], [13, "Articles", "articles"],
    [14, "Relative clauses", "relativeclause"], [15, "Gerund", "gerund"]
  ];
  var AFTER = { // что идёт после урока 4, 8, 12, 15
    4: [["hw14", "1–4"], ["anatomic", "Anatomy", "free", "/anatomic/"]],
    8: [["hw58", "5–8"], ["clinical", "Clinical", "standard", "/clinical/"]],
    12: [["hw912", "9–12"], ["listening", "аудиотренажёр терминов", "free", "/listening/", "аудиотренажёр терминдер"]],
    15: [["hw1315", "13–15"], ["academic", "Academic", "standard", "/academic/"]]
  };

  function course() {
    var s = [];
    LESSONS.forEach(function (l) {
      var n = l[0], free = n === 8;
      s.push({ id: "1." + n + "a", kind: "lesson", lesson: n, tier: free ? "free" : "pro", min: 15,
        ru: "Урок " + n + ". " + l[1] + " — видео и конспект", kz: n + "-сабақ. " + l[1] + " — видео және конспект",
        url: "/grammar/?lesson=" + n, page: "/grammar/lesson" + n + "/" });
      s.push({ id: "1." + n + "b", kind: "trainer", tier: free ? "free" : "standard", min: 7,
        ru: "Тренажёр урока " + n, kz: n + "-сабақтың тренажёры", url: "/grammar/" + l[2] + "/", page: "/grammar/" + l[2] + "/" });
      var a = AFTER[n];
      if (a) {
        s.push({ id: "1." + n + "h", kind: "result", tier: "pro", min: 25,
          ru: "Домашнее задание: уроки " + a[0][1], kz: "Үй тапсырмасы: " + a[0][1] + " сабақтар",
          url: "/grammar/" + a[0][0] + "/", page: "/grammar/" + a[0][0] + "/" });
        s.push({ id: "1." + n + "v", kind: "vocab", tier: a[1][2], min: 10,
          ru: "Словарь: " + a[1][1] + " — до 85 %", kz: "Сөздік: " + (a[1][4] || a[1][1]) + " — 85 %-ға дейін",
          url: a[1][3], page: a[1][3] });
      }
    });
    s.push({ id: "1.16", kind: "read", tier: "free", min: 10, ru: "Метод «чанков» и шпаргалка — итог курса",
      kz: "«Чанк» әдісі және шпаргалка — курстың қорытындысы", url: "/grammar/chunks/", page: "/grammar/chunks/" });
    return s;
  }
  function games(prefix, url, name, n, tiers, ru, kz) {
    var s = [];
    for (var i = 1; i <= n; i++) s.push({ id: prefix + (i - 1 + (prefix === "4." ? 5 : 3)), kind: "game", game: name, n: i,
      tier: tiers[i - 1], min: name === "smena" ? 10 : 8, ru: ru + " " + i, kz: kz + " " + i, url: url, page: url });
    return s;
  }

  var STAGES = [
    { id: "test", ru: "Тест", kz: "Тест", steps: [
      { id: "0.1", kind: "result", tier: "free", min: 5, ru: "Тест: что вам подойдёт", kz: "Тест: сізге не сай келеді", url: "/test/", page: "/test/", optional: true }] },
    { id: "course", ru: "Видеокурс", kz: "Видеокурс", steps: course() },
    { id: "exam", ru: "Итоговый экзамен", kz: "Қорытынды емтихан", steps: [
      { id: "2.1", kind: "result", tier: "pro", min: 60, ru: "Итоговый экзамен видеокурса (60 мин)", kz: "Видеокурстың қорытынды емтиханы (60 мин)", url: "/grammar/exam/", page: "/grammar/exam/" }] },
    { id: "reading", ru: "Чтение статей", kz: "Мақалаларды оқу", steps: [
      { id: "3.1", kind: "read", tier: "pro", min: 20, ru: "Как искать и читать статьи: видео и конспект", kz: "Мақалаларды іздеу және оқу: видео және конспект", url: "/reading/", page: "/reading/" },
      { id: "3.2", kind: "trainer", tier: "standard", min: 15, ru: "Практика чтения статей и гайдлайнов", kz: "Мақалалар мен гайдлайндарды оқу практикасы", url: "/grammar/reading/", page: "/grammar/reading/" }] },
    { id: "patients", ru: "Приём пациентов", kz: "Науқас қабылдау", steps: [
      { id: "4.1", kind: "read", tier: "free", min: 10, ru: "Шпаргалка опроса пациента", kz: "Науқастан сұрау шпаргалкасы", url: "/cheatsheet/", page: "/cheatsheet/" },
      { id: "4.2", kind: "read", tier: "pro", min: 20, ru: "Учебник «Опрос пациента»", kz: "«Науқастан сұрау» оқулығы", url: "/inter/", page: "/inter/" },
      { id: "4.3", kind: "read", tier: "pro", min: 15, ru: "Аудиоуроки и диалоги опроса", kz: "Сұраудың аудиосабақтары мен диалогтары", url: "/interaudio/", page: "/interaudio/" },
      { id: "4.4", kind: "trainer", tier: "standard", min: 10, ru: "Тренажёр опроса пациента", kz: "Науқастан сұрау тренажёры", url: "/interviews/", page: "/interviews/" }]
      .concat(games("4.", "/smena/", "smena", 4, ["free", "free", "pro", "pro"], "«Неотложка для иностранцев», смена", "«Шетелдіктерге жедел көмек», ауысым")) },
    { id: "talks", ru: "Доклады на конгрессах", kz: "Конгрестегі баяндамалар", steps: [
      { id: "5.1", kind: "read", tier: "pro", min: 20, ru: "Презентации и постеры: видео и конспект", kz: "Презентациялар мен постерлер: видео және конспект", url: "/presentations/", page: "/presentations/" },
      { id: "5.2", kind: "read", tier: "pro", min: 15, ru: "Аудиоуроки презентаций", kz: "Презентациялардың аудиосабақтары", url: "/presentaudio/", page: "/presentaudio/" }]
      .concat(games("5.", "/doklad/", "doklad", 4, ["free", "pro", "pro", "pro"], "«Доклад на конференции» №", "«Конференциядағы баяндама» №")) }
  ];
  var STEPS = [], BY = {};
  STAGES.forEach(function (st) {
    st.steps.forEach(function (s) { s.stage = st.id; s.i = STEPS.length; STEPS.push(s); BY[s.id] = s; });
  });
  var TIERS = { free: 0, standard: 1, pro: 2, premium: 3, vip: 4 };
  var TIER_NAME = { standard: "Standard", pro: "Pro", premium: "Premium", vip: "VIP" };
  var TEST_START = { low: "1.1a", mid: "2.1", high: "3.1" };

  // ------------------------------------------------------------------------
  // ХРАНЕНИЕ
  // ------------------------------------------------------------------------
  function lsGet(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function lang() {
    try {
      if (document.body && /\blang-kz\b/.test(document.body.className)) return "kz";
      var l = localStorage.getItem("doctors_speak_lang") || localStorage.getItem("selected_lang");
      return l === "kz" ? "kz" : "ru";
    } catch (e) { return "ru"; }
  }
  function tx(o) { return o[lang()] || o.ru; }
  function today() { var d = new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }

  function session() {
    try {
      var s = JSON.parse(localStorage.getItem(AUTH_KEY));
      if (!s) return null;
      var c = s.currentSession || s;
      var t = c.access_token, exp = c.expires_at, u = c.user;
      if (!t || !u || !u.id) return null;
      return { token: t, uid: u.id, email: (u.email || "").toLowerCase(), fresh: !exp || exp * 1000 > Date.now() + 30000 };
    } catch (e) { return null; }
  }

  // токен истёк, а на странице есть supabase-js — обновляем вход (новый токен ляжет в тот же localStorage)
  var readyP = null;
  function ready() {
    if (readyP) return readyP;
    var ses = session();
    if (!ses || ses.fresh || !live || !window.supabase || !window.supabase.createClient) return (readyP = Promise.resolve(session()));
    readyP = Promise.resolve().then(function () {
      var c = window.__dsPathSb || (window.__dsPathSb = window.supabase.createClient(SB, KEY));
      return c.auth.getSession();
    }).then(function () { return session(); }, function () { return session(); });
    return readyP;
  }

  var S = lsGet(LS, null) || { pos: null, started: null, done: {}, uid: null };
  if (!S.done) S.done = {};
  function save() { lsSet(LS, S); }

  function api(method, path, body, prefer, extra) {
    var ses = session();
    if (!live || !ses || !ses.fresh) return Promise.reject(new Error("no session"));
    var h = { apikey: KEY, Authorization: "Bearer " + ses.token, "Content-Type": "application/json" };
    if (prefer) h.Prefer = prefer;
    if (extra) for (var k in extra) h[k] = extra[k];
    return fetch(SB + "/rest/v1/" + path, { method: method, headers: h, body: body ? JSON.stringify(body) : undefined, keepalive: method !== "GET" })
      .then(function (r) {
        if (!r.ok) throw new Error(r.status);
        if (method === "GET" || method === "HEAD") return r;
        return null;
      });
  }

  // запись на сервер; если нет связи или входа — в очередь, отправится на следующей странице
  function queue(op) {
    var ses = session();
    if (!ses) return; // гость — только в браузере
    var box = lsGet(OUTBOX, []);
    op.uid = ses.uid;
    box.push(op);
    lsSet(OUTBOX, box.slice(-200));
    flush();
  }
  var flushing = false;
  function flush() {
    var ses = session();
    if (flushing || !ses || !ses.fresh) return;
    var box = lsGet(OUTBOX, []);
    if (!box.length) return;
    flushing = true;
    var op = box[0];
    if (op.uid !== ses.uid) { box.shift(); lsSet(OUTBOX, box); flushing = false; return flush(); }
    run(op, ses).then(function () {
      var b = lsGet(OUTBOX, []); b.shift(); lsSet(OUTBOX, b); flushing = false; flush();
    }, function (e) {
      flushing = false;
      if (debug) console.warn("[dsPath] outbox", op, e);
      // ошибка прав / данных — выбрасываем, чтобы очередь не застряла; сеть — повторим позже
      if (/^4\d\d$/.test(e && e.message) && e.message !== "401") { var b = lsGet(OUTBOX, []); b.shift(); lsSet(OUTBOX, b); flush(); }
    });
  }
  function run(op, ses) {
    if (op.t === "pos") return api("POST", "path_state?on_conflict=user_id",
      { user_id: ses.uid, pos: op.pos, started_at: op.started || new Date().toISOString(), updated_at: new Date().toISOString() },
      "resolution=merge-duplicates,return=minimal");
    if (op.t === "done") return api("POST", "path_done?on_conflict=user_id,step",
      { user_id: ses.uid, step: op.step, how: op.how || "auto", won: op.won == null ? null : !!op.won, done_at: op.at || new Date().toISOString() },
      (op.upd ? "resolution=merge-duplicates" : "resolution=ignore-duplicates") + ",return=minimal");
    if (op.t === "undo") return api("DELETE", "path_done?step=eq." + encodeURIComponent(op.step), null, "return=minimal");
    if (op.t === "wrong") return api("POST", "rpc/review_wrong", { p_key: op.key, p_front: op.front, p_back: op.back, p_src: op.src });
    return Promise.resolve();
  }

  // ------------------------------------------------------------------------
  // СИНХРОНИЗАЦИЯ С АККАУНТОМ
  // ------------------------------------------------------------------------
  var synced = null;
  function sync() {
    if (synced) return synced;
    return (synced = ready().then(doSync));
  }
  function doSync() {
    var ses = session();
    if (!ses || !ses.fresh || !live) return S;
    if (S.uid && S.uid !== ses.uid) S = { pos: null, started: null, done: {}, uid: ses.uid }; // на устройстве другой аккаунт
    return Promise.all([
      api("GET", "path_state?select=pos,started_at").then(function (r) { return r.json(); }),
      api("GET", "path_done?select=step,done_at,how,won").then(function (r) { return r.json(); })
    ]).then(function (res) {
      var st = res[0][0], rows = res[1], server = {};
      rows.forEach(function (r) { server[r.step] = { at: r.done_at, how: r.how, won: r.won }; });
      Object.keys(S.done).forEach(function (k) {
        if (!server[k] && BY[k]) queue({ t: "done", step: k, how: S.done[k].how, won: S.done[k].won, at: S.done[k].at });
      });
      for (var k in server) S.done[k] = server[k];
      if (st && st.pos) { S.pos = st.pos; S.started = st.started_at; }
      else if (S.pos) queue({ t: "pos", pos: S.pos, started: S.started });
      S.uid = ses.uid;
      save();
      return S;
    }).catch(function (e) { if (debug) console.warn("[dsPath] sync", e); return S; });
  }

  // ------------------------------------------------------------------------
  // ДЕЙСТВИЯ
  // ------------------------------------------------------------------------
  function emit() { try { window.dispatchEvent(new CustomEvent("ds:path", { detail: S })); } catch (e) {} }
  function setPos(id) {
    if (!BY[id]) return;
    S.pos = id;
    if (!S.started) S.started = new Date().toISOString();
    save(); queue({ t: "pos", pos: id, started: S.started }); emit();
  }
  function mark(id, how, won) {
    var s = BY[id];
    if (!s) return false;
    var old = S.done[id];
    if (old && !(won && !old.won)) return false;
    S.done[id] = { at: new Date().toISOString(), how: how || "auto", won: won == null ? (old && old.won) || null : !!won };
    save();
    queue({ t: "done", step: id, how: S.done[id].how, won: S.done[id].won, upd: !!old });
    emit();
    if (how !== "manual" && s.kind !== "game") setTimeout(renderNext, 0);
    if (how !== "manual") toast((won ? "🏆 " : "✓ ") + tx({ ru: "Засчитано в «Моём пути»: ", kz: "«Менің жолымда» есептелді: " }) + tx(s));
    return true;
  }
  function unmark(id) {
    if (!S.done[id]) return;
    delete S.done[id]; save(); queue({ t: "undo", step: id }); emit();
  }
  function nextStep() {
    var from = S.pos && BY[S.pos] ? BY[S.pos].i : 0;
    for (var i = from; i < STEPS.length; i++) if (!S.done[STEPS[i].id]) return STEPS[i];
    for (i = 0; i < from; i++) if (!S.done[STEPS[i].id] && !STEPS[i].optional) return null; // впереди всё пройдено
    return null;
  }
  function stats() {
    var from = S.pos && BY[S.pos] ? BY[S.pos].i : 0, n = 0;
    STEPS.forEach(function (s) { if (S.done[s.id] || s.i < from) n++; });
    return { done: n, total: STEPS.length, pct: Math.round(n * 100 / STEPS.length) };
  }

  // тариф ученика — для подсказок 🔒
  var tierP = null;
  function tier() {
    if (tierP) return tierP;
    return (tierP = ready().then(tierNow));
  }
  function tierNow() {
    var ses = session();
    if (!ses || !ses.fresh) return 0;
    return api("GET", "profiles?select=tier,subscription_expires_at&id=eq." + ses.uid).then(function (r) { return r.json(); })
      .then(function (rows) {
        var p = rows && rows[0];
        if (!p || !p.subscription_expires_at || new Date(p.subscription_expires_at) < new Date()) return 0;
        return TIERS[(p.tier || "standard").toLowerCase().trim()] || 1;
      }).catch(function () { return 0; });
  }
  function dueCount() { return ready().then(dueNow); }
  function dueNow() {
    var ses = session();
    if (!ses || !ses.fresh) return Promise.resolve(0);
    return api("HEAD", "review_cards?select=id&due=lte." + today(), null, "count=exact")
      .then(function (r) { var m = (r.headers.get("content-range") || "").match(/\/(\d+)/); return m ? Math.min(+m[1], 20) : 0; })
      .catch(function () { return 0; });
  }

  // ------------------------------------------------------------------------
  // ОТМЕТКИ НА ТЕКУЩЕЙ СТРАНИЦЕ
  // ------------------------------------------------------------------------
  var page = location.pathname.replace(/index\.html$/, "");
  if (page.slice(-1) !== "/" && !/\.\w+$/.test(page)) page += "/";
  var here = STEPS.filter(function (s) { return s.page === page; });
  var onHub = page === "/grammar/";

  // живое время на странице (вкладка видна и ученик что-то делал за 2 минуты, или играет звук/видео)
  var active = 0, lastAct = Date.now(), playing = 0;
  ["mousemove", "mousedown", "keydown", "scroll", "touchstart", "wheel"].forEach(function (t) {
    window.addEventListener(t, function () { lastAct = Date.now(); }, { passive: true, capture: true });
  });
  function mediaPlaying() {
    var m = document.querySelectorAll("audio, video");
    for (var i = 0; i < m.length; i++) if (!m[i].paused) return true;
    return playing > 0;
  }
  var reads = here.filter(function (s) { return s.kind === "read" || s.kind === "lesson"; });
  if (reads.length) setInterval(function () {
    if (document.visibilityState !== "visible") return;
    if (Date.now() - lastAct < 120000 || mediaPlaying()) active += 5;
    if (active >= 180) reads.forEach(function (s) { if (!S.done[s.id]) mark(s.id, "auto"); });
  }, 5000);

  var answers = 0;
  var vocab = here.filter(function (s) { return s.kind === "vocab"; })[0];
  var ring = null; // последние 50 ответов (true/false), новые в конце
  function ringKey() { return RING + page; }
  function initRing() {
    ring = lsGet(ringKey(), []);
    var ses = session();
    if (!ses || !ses.fresh || !live) return checkVocab();
    api("GET", "learning_events?select=correct&event=eq.answer&correct=not.is.null&page=eq." + encodeURIComponent(page) + "&order=created_at.desc&limit=50")
      .then(function (r) { return r.json(); })
      .then(function (rows) {
        var srv = rows.map(function (r) { return !!r.correct; }).reverse();
        // ответы этого захода могли ещё не дойти до базы — добавляем их сверху
        ring = srv.concat(ring.slice(ring.length - sessionAnswers.length)).slice(-50);
        checkVocab();
      }).catch(function () { showVocab(); });
  }
  var sessionAnswers = [];
  function checkVocab() {
    if (!vocab) return;
    lsSet(ringKey(), ring.slice(-50));
    var n = ring.length, ok = ring.filter(Boolean).length, pct = n ? Math.round(ok * 100 / n) : 0;
    if (n >= 50 && pct >= 85 && !S.done[vocab.id]) mark(vocab.id, "auto");
    showVocab(n, pct);
  }
  function onAnswer(correct, front, back) {
    answers++;
    if (vocab) {
      sessionAnswers.push(!!correct);
      if (ring) { ring.push(!!correct); ring = ring.slice(-50); checkVocab(); }
    }
    here.forEach(function (s) { if (s.kind === "trainer" && answers >= 10 && !S.done[s.id]) mark(s.id, "auto"); });
    if (!correct && front && back) reviewWrong(front, back);
  }
  function onResult() {
    here.forEach(function (s) { if ((s.kind === "result" || s.kind === "trainer") && !S.done[s.id]) mark(s.id, "auto"); });
  }
  function reviewWrong(front, back) {
    front = String(front).replace(/\s+/g, " ").trim(); back = String(back).replace(/\s+/g, " ").trim();
    if (!front || !back || front.length < 2 || front === document.title.trim() || front === back) return;
    queue({ t: "wrong", key: (page + "|" + front).slice(0, 200), front: front.slice(0, 300), back: back.slice(0, 200), src: page.slice(0, 120) });
  }
  window.addEventListener("ds:track", function (e) {
    var r = e.detail || {};
    if (r.event === "answer") onAnswer(r.correct, r.item, r.back);
    else if (r.event === "result") onResult();
    else if (r.event === "video") {
      if (r.answer === "start") playing++;
      if (onHub && r.lesson && r.percent >= 75) mark("1." + r.lesson + "a", "auto");
    }
  });

  // ------------------------------------------------------------------------
  // ИНТЕРФЕЙС
  // ------------------------------------------------------------------------
  var CSS = "" +
    ".dsp-toast{position:fixed;left:50%;bottom:22px;transform:translateX(-50%) translateY(20px);opacity:0;z-index:99999;max-width:92vw;background:#0B2F3A;color:#fff;font:600 14px/1.35 Montserrat,system-ui,sans-serif;padding:12px 18px;border-radius:14px;box-shadow:0 10px 30px rgba(11,47,58,.35);transition:all .3s ease}" +
    ".dsp-toast.on{opacity:1;transform:translateX(-50%) translateY(0)}" +
    ".dsp-voc{position:fixed;left:12px;bottom:12px;z-index:9998;background:#fff;border:1.5px solid #CFE6FA;border-radius:12px;padding:8px 12px;font:600 12px/1.3 Montserrat,system-ui,sans-serif;color:#0B2F3A;box-shadow:0 4px 14px rgba(11,79,138,.12)}" +
    ".dsp-voc b{color:#0070BF}.dsp-voc .ok{color:#14915B}" +
    ".dsp-card{background:#fff;border:1.5px solid #CFE6FA;border-left:6px solid #0070BF;border-radius:20px;padding:18px 18px 16px;margin:0 0 18px;box-shadow:0 6px 22px rgba(11,79,138,.08);font-family:Montserrat,system-ui,sans-serif;color:#0B2F3A;text-align:left}" +
    ".dsp-k{font-size:11px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#0070BF;margin-bottom:4px}" +
    ".dsp-h{font-size:18px;font-weight:800;margin:0 0 8px;line-height:1.25}" +
    ".dsp-p{font-size:13.5px;line-height:1.45;color:#35505a;margin:0 0 12px}" +
    ".dsp-bar{height:8px;background:#EAF4FD;border-radius:6px;overflow:hidden;margin:6px 0 12px}.dsp-bar i{display:block;height:100%;background:#0070BF;border-radius:6px}" +
    ".dsp-list{list-style:none;margin:0 0 12px;padding:0}.dsp-list li{display:flex;gap:10px;align-items:flex-start;padding:8px 0;border-top:1px solid #EAF4FD;font-size:14px;font-weight:600;line-height:1.35}" +
    ".dsp-list li:first-child{border-top:0}.dsp-list .n{flex:0 0 22px;height:22px;border-radius:50%;background:#EAF4FD;color:#0070BF;font-size:12px;font-weight:800;display:flex;align-items:center;justify-content:center}" +
    ".dsp-list .m{color:#6b8590;font-weight:500;font-size:12.5px;white-space:nowrap}.dsp-list a{color:inherit;text-decoration:none}" +
    ".dsp-lock{font-size:11px;font-weight:700;color:#8a6d00;background:#FFF4CC;border-radius:8px;padding:1px 7px;margin-left:6px;white-space:nowrap}" +
    ".dsp-btns{display:flex;flex-wrap:wrap;gap:8px;align-items:center}" +
    ".dsp-b{display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:12px 18px;border-radius:14px;background:#0070BF;color:#fff !important;font:800 14px Montserrat,system-ui,sans-serif;text-decoration:none;border:0;cursor:pointer}" +
    ".dsp-next{box-sizing:border-box;width:100%;max-width:680px;margin:28px auto 12px;padding:18px 16px 4px;border-top:1px solid #DCE7F3;font-family:Inter,system-ui,sans-serif;color:#13243A;text-align:left}" +
    ".dsp-nk{margin:0 0 10px;font-size:14px;font-weight:600;color:#1A7F5A}" +
    ".dsp-nx{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:52px;padding:12px 16px;border-radius:12px;background:#0B4F8A;color:#fff !important;font-size:16px;font-weight:700;line-height:1.35;text-decoration:none}" +
    ".dsp-nx small{font-size:13px;font-weight:500;opacity:.85;white-space:nowrap}" +
    ".dsp-na{display:inline-flex;align-items:center;min-height:44px;font-size:14px;font-weight:600;color:#0B4F8A !important}" +
    ".dsp-b.g{background:#EAF4FD;color:#0B4F8A !important}.dsp-b.t{background:none;color:#0070BF !important;padding:12px 6px}";
  function css() {
    if (document.getElementById("dsp-css")) return;
    var st = document.createElement("style"); st.id = "dsp-css"; st.textContent = CSS; document.head.appendChild(st);
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var toastT = null;
  function toast(msg) {
    if (!document.body) return;
    css();
    var el = document.querySelector(".dsp-toast");
    if (!el) { el = document.createElement("div"); el.className = "dsp-toast"; document.body.appendChild(el); }
    el.textContent = msg;
    requestAnimationFrame(function () { el.classList.add("on"); });
    clearTimeout(toastT); toastT = setTimeout(function () { el.classList.remove("on"); }, 4200);
  }
  function showVocab(n, pct) {
    if (!vocab || !document.body) return;
    css();
    var el = document.querySelector(".dsp-voc");
    if (!el) { el = document.createElement("div"); el.className = "dsp-voc"; document.body.appendChild(el); }
    n = n || 0; pct = pct || 0;
    var L = lang() === "kz";
    if (S.done[vocab.id]) el.innerHTML = '<span class="ok">✓ ' + (L ? "Сөздік есептелді" : "Словарь засчитан") + "</span> · " + pct + " %";
    else if (n < 50) el.innerHTML = (L ? "Сөздік: " : "Словарь: ") + "<b>" + n + "/50</b> " + (L ? "жауап" : "ответов") + (n ? " · " + pct + " %" : "") + " · " + (L ? "керек 85 %" : "нужно 85 %");
    else el.innerHTML = (L ? "Соңғы 50 жауап: " : "Последние 50 ответов: ") + "<b>" + pct + " %</b> · " + (L ? "керек 85 %" : "нужно 85 %");
  }

  function lockLabel(s, lvl) {
    if ((TIERS[s.tier] || 0) <= lvl) return "";
    return '<span class="dsp-lock">🔒 ' + TIER_NAME[s.tier] + "+</span>";
  }
  function stepLink(s) { return s.url + (s.url.indexOf("?") < 0 ? "?" : "&") + "from=put"; }

  // ---- «Дальше» внизу страницы пройденного шага ----
  // Предлагаем ближайший непройденный шаг после этого, который открыт на тарифе ученика.
  function stepAfter(s, lvl) {
    for (var i = s.i + 1; i < STEPS.length; i++)
      if (!S.done[STEPS[i].id] && (TIERS[STEPS[i].tier] || 0) <= lvl) return STEPS[i];
    return null;
  }
  function renderNext() {
    var s = here.filter(function (x) { return x.kind !== "game" && x.stage !== "test" && S.done[x.id]; })[0];
    if (!s || !document.body) return;
    tier().then(function (lvl) {
      var nx = stepAfter(s, lvl), L = lang() === "kz", el = document.querySelector(".dsp-next");
      css();
      if (!el) {
        el = document.createElement("section"); el.className = "dsp-next";
        var ft = document.getElementById("ds-footer") || document.querySelector("footer.ds-footer"), b = getComputedStyle(document.body);
        if (ft && ft.parentNode === document.body) document.body.insertBefore(el, ft);
        else {
          if (b.display === "flex" && b.flexDirection === "row") document.body.style.flexDirection = "column"; // тренажёры стоят по центру экрана
          document.body.appendChild(el);
        }
      }
      el.innerHTML = '<p class="dsp-nk">✓ ' + (L ? "Бұл қадам өтілді" : "Этот шаг пройден") + (nx ? ". " + (L ? "Келесі:" : "Дальше:") : "") + "</p>" +
        (nx ? '<a class="dsp-nx" href="' + esc(nx.url) + '"><span>' + esc(tx(nx)) + " <small>" + nx.min + " мин</small></span><b>→</b></a>" : "") +
        '<a class="dsp-na" href="/put/">' + (L ? "Менің жолым" : "Весь мой путь") + "</a>";
    });
  }

  // карточка «Сегодня» на главной
  function renderToday(el) {
    css();
    var L = lang() === "kz";
    if (!S.pos) {
      el.innerHTML = '<div class="dsp-card">' +
        '<div class="dsp-k">' + (L ? "Менің жолым" : "Мой путь") + "</div>" +
        '<div class="dsp-h">' + (L ? "Қайдан бастау керек?" : "С чего начать?") + "</div>" +
        '<p class="dsp-p">' + (L ? "Тест → 15 видеосабақ → емтихан → мақалаларды оқу → науқас қабылдау → конгрестегі баяндамалар. Сайт өзі келесі қадамды көрсетеді." : "Тест → 15 видеоуроков → экзамен → чтение статей → приём пациентов → доклады на конгрессах. Сайт сам подскажет следующий шаг.") + "</p>" +
        '<div class="dsp-btns"><a class="dsp-b" href="/test/">' + (L ? "Тест тапсыру (5 мин)" : "Пройти тест (5 мин)") + "</a>" +
        '<button class="dsp-b g" type="button" data-start="1.1a">' + (L ? "1-сабақтан бастау" : "Начать с урока 1") + "</button>" +
        '<a class="dsp-b t" href="/put/?choose=1">' + (L ? "Мен оқып жүрмін →" : "Я уже занимаюсь →") + "</a></div></div>";
      var b = el.querySelector("[data-start]");
      if (b) b.onclick = function () { setPos(b.getAttribute("data-start")); location.href = stepLink(BY["1.1a"]); };
      return;
    }
    var st = stats(), nx = nextStep();
    var stage = STAGES.filter(function (x) { return nx && x.id === nx.stage; })[0];
    var list = [];
    if (nx) { list.push(nx); for (var i = nx.i + 1; i < STEPS.length && list.length < 2; i++) if (!S.done[STEPS[i].id]) list.push(STEPS[i]); }
    Promise.all([tier(), dueCount()]).then(function (r) {
      var lvl = r[0], due = r[1];
      var items = list.map(function (s, k) {
        return '<li><span class="n">' + (k + 1) + '</span><span><a href="' + esc(stepLink(s)) + '">' + esc(tx(s)) + "</a>" + lockLabel(s, lvl) +
          ' <span class="m">· ' + s.min + (L ? " мин" : " мин") + "</span></span></li>";
      });
      if (due) items.push('<li><span class="n">↻</span><span><a href="/povtor/">' + (L ? "Қателерді қайталау: " : "Повтор ошибок: ") + due + (L ? " карточка" : " карточек") + '</a> <span class="m">· 5 мин</span></span></li>');
      var five = due ? "/povtor/" : (function () {
        var v = STEPS.filter(function (s) { return s.kind === "vocab" && !S.done[s.id]; })[0];
        return v ? v.url : "/anatomic/";
      })();
      el.innerHTML = '<div class="dsp-card">' +
        '<div class="dsp-k">' + (L ? "Менің жолым" : "Мой путь") + (stage ? " · " + esc(tx(stage)) : "") + " · " + st.done + "/" + st.total + "</div>" +
        '<div class="dsp-bar"><i style="width:' + st.pct + '%"></i></div>' +
        (nx ? '<div class="dsp-h">' + (L ? "Бүгін" : "Сегодня") + "</div>" + '<ul class="dsp-list">' + items.join("") + "</ul>"
            : '<div class="dsp-h">' + (L ? "Барлық қадамдар өтілді! 🎉" : "Все шаги пройдены! 🎉") + "</div>") +
        '<div class="dsp-btns">' + (nx ? '<a class="dsp-b" href="' + esc(stepLink(nx)) + '">' + (L ? "Жалғастыру" : "Продолжить") + " →</a>" : "") +
        '<a class="dsp-b g" href="' + five + '">' + (L ? "Тек 5 минут" : "Только 5 минут") + "</a>" +
        '<a class="dsp-b t" href="/put/">' + (L ? "Бүкіл жол →" : "Весь путь →") + "</a></div></div>";
    });
  }

  // после теста уровня: предложение, с чего начать
  function renderTestOffer(el) {
    css();
    var lvl = el.getAttribute("data-level"), id = TEST_START[lvl];
    if (!id) return;
    var s = BY[id], L = lang() === "kz";
    mark("0.1", "auto");
    el.innerHTML = '<div class="dsp-card" style="margin:0 0 24px">' +
      '<div class="dsp-k">' + (L ? "Менің жолым" : "Мой путь") + "</div>" +
      '<div class="dsp-h">' + (L ? "Сізге ұсынылатын бастау: " : "Рекомендуем начать с: ") + esc(tx(s)) + "</div>" +
      '<p class="dsp-p">' + (L ? "Сайт келесі қадамдарды өзі көрсетеді, прогресс сақталады. Бастау нүктесін кейін өзгертуге болады." : "Дальше сайт сам подскажет следующий шаг и запомнит прогресс. Точку старта можно поменять в любой момент.") + "</p>" +
      '<div class="dsp-btns"><button class="dsp-b" type="button">' + (L ? "Осы жерден бастау" : "Начать отсюда") + " →</button>" +
      '<a class="dsp-b t" href="/put/?choose=1">' + (L ? "Басқа нүктені таңдау" : "Выбрать другую точку") + "</a></div></div>";
    el.querySelector("button").onclick = function () { setPos(id); location.href = stepLink(s); };
  }

  function boot() {
    var t = document.getElementById("dsToday");
    if (t) sync().then(function () { renderToday(t); });
    var o = document.getElementById("dsPathFromTest");
    if (o && o.getAttribute("data-level")) renderTestOffer(o);
    if (vocab) ready().then(initRing);
    if (here.length) sync().then(renderNext);
    ready().then(flush);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
  // переключили язык на странице — перерисовать карточку «Сегодня»
  try {
    var lastLang = null;
    new MutationObserver(function () {
      var l = lang(), t = document.getElementById("dsToday");
      if (t && lastLang && l !== lastLang) renderToday(t);
      if (lastLang && l !== lastLang && document.querySelector(".dsp-next")) renderNext();
      lastLang = l;
    }).observe(document.body || document.documentElement, { attributes: true, attributeFilter: ["class"] });
    lastLang = lang();
  } catch (e) {}
  // страница теста ставит data-level позже — следим
  try {
    new MutationObserver(function () {
      var o = document.getElementById("dsPathFromTest");
      if (o && o.getAttribute("data-level") && !o.__done) { o.__done = true; renderTestOffer(o); }
    }).observe(document.documentElement, { subtree: true, attributes: true, attributeFilter: ["data-level"] });
  } catch (e) {}

  window.dsPath = {
    STAGES: STAGES, STEPS: STEPS, BY: BY, TIERS: TIERS, TIER_NAME: TIER_NAME,
    state: function () { return S; },
    sync: sync, setPos: setPos, mark: mark, unmark: unmark, next: nextStep, stats: stats,
    tier: tier, dueCount: dueCount, ready: ready, lang: lang, tx: tx, link: stepLink, session: session, lockLabel: lockLabel, css: css,
    renderToday: renderToday,
    // игры: dsPath.game('smena', номер смены, победа?) — для доклада победу не передаём
    game: function (name, n, won) {
      STEPS.forEach(function (s) { if (s.kind === "game" && s.game === name && s.n === n) mark(s.id, "auto", won == null ? null : !!won); });
    },
    reviewWrong: reviewWrong,
    api: api
  };
})();
