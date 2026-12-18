/* ==========================================================================
   Doctors Speak — пиксель Instagram / Facebook (Meta Pixel)
   Подгружается сам из assets/track.js, отдельно подключать не нужно.

   Чтобы включить: вставить ID пикселя в PIXEL_ID ниже (Meta Events Manager →
   Источники данных → ваш пиксель → цифры «ID набора данных»).
   Пока PIXEL_ID пустой, пиксель выключен и ничего никуда не отправляется.

   Какие события получает реклама:
     PageView             — человек открыл любую страницу сайта
     ViewContent          — открыл страницу «Тарифы»
     Lead                 — дошёл до конца бесплатного теста /test/
     CompleteRegistration — создал аккаунт (register.html)
     Contact              — нажал ссылку на WhatsApp
   Оплаты (Purchase) пока нет: появится, когда на сайте будет оплата.

   На localhost не работает. Проверка: добавить к адресу ?track=debug —
   события будут видны в консоли браузера.
   ========================================================================== */
(function () {
  if (window.dsAds) return;

  var PIXEL_ID = ""; // ← сюда ID пикселя, например "123456789012345"

  var host = location.hostname;
  var live = location.protocol.indexOf("http") === 0 && host !== "localhost" && host !== "127.0.0.1" && host !== "";
  var debug = /[?&]track=debug\b/.test(location.search);
  var on = !!PIXEL_ID && live;
  var path = location.pathname;
  var sent = {};

  function event(name, params, once) {
    if (once) {
      if (sent[name]) return;
      sent[name] = true;
    }
    if (debug) console.log("[dsAds]", name, params || {}, on ? "" : "(пиксель выключен)");
    try { if (on && window.fbq) window.fbq("track", name, params || {}); } catch (e) {}
  }

  window.dsAds = { event: event };

  // ---- стандартный код Meta Pixel ----
  if (on) {
    try {
      !function (f, b, e, v, n, t, s) {
        if (f.fbq) return; n = f.fbq = function () {
          n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
        };
        if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0";
        n.queue = []; t = b.createElement(e); t.async = !0;
        t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
      }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
      window.fbq("init", PIXEL_ID);
      window.fbq("track", "PageView");
    } catch (e) {}
  } else if (debug) {
    console.log("[dsAds] PageView (пиксель выключен)");
  }

  // ---- страница тарифов ----
  if (/^\/tarifs\/?/.test(path)) event("ViewContent", { content_name: "Тарифы" });

  // ---- конец бесплатного теста: track.js сообщает итог через событие ds:track ----
  window.addEventListener("ds:track", function (e) {
    var d = e.detail || {};
    if (d.event === "result" && /^\/test\/(index\.html)?$/.test(path)) {
      event("Lead", { content_name: "Тест уровня" }, true);
    }
  });

  // ---- нажатие на WhatsApp ----
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest && e.target.closest('a[href*="wa.me/"], a[href*="api.whatsapp.com"]');
    if (a) event("Contact", { content_name: "WhatsApp" });
  }, true);
})();
