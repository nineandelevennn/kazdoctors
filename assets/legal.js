/* ==========================================================================
   Doctors Speak — страницы документов (оферта, политика конфиденциальности)

   Текст документа лежит в обычном текстовом файле рядом со страницей:
     /oferta/text-ru.txt   /oferta/text-kz.txt
     /privacy/text-ru.txt  /privacy/text-kz.txt
   Скрипт читает файл и сам оформляет его. Правила простые:
     • 1-я строка — название документа (крупный заголовок);
     • строка со словом «редакция» / «редакциясы» в начале — дата редакции (серым);
     • «1. Предмет договора» (номер с точкой и короткий текст) — заголовок раздела;
       строка, начатая с «# », — тоже заголовок раздела;
     • «1.1. ...» — обычный пункт, номер выделяется жирным;
     • строки, начатые с «- », «— » или «•», — список;
     • строки с табуляцией (так вставляется таблица из Word) или с « | » — таблица,
       первая строка таблицы — шапка;
     • пустая строка просто разделяет абзацы;
     • строки, начатые с «//», — заметки для себя, на сайте не показываются.
   Если казахского файла нет или он пуст, показывается русский текст с пометкой.
   Если пуст и русский — показывается заглушка «текст готовится».
   ========================================================================== */
(function () {
  var root = document.getElementById("legal-doc");
  if (!root) return;

  var NOTE_RU_ONLY = "Құжат орыс тілінде жарияланған.";
  var LOADING = { ru: "Загружаем документ…", kz: "Құжат жүктелуде…" };
  var PRINT = { ru: "Распечатать или сохранить в PDF", kz: "Басып шығару немесе PDF-ке сақтау" };
  var FAILED = {
    ru: "Не удалось загрузить документ. Обновите страницу или напишите нам в WhatsApp.",
    kz: "Құжатты жүктеу мүмкін болмады. Бетті жаңартыңыз немесе WhatsApp-қа жазыңыз."
  };

  var cache = {};

  function lang() {
    return /\blang-kz\b/.test(document.body.className) ? "kz" : "ru";
  }

  function esc(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  // ссылки и почта становятся кликабельными
  function inline(s) {
    s = esc(s);
    s = s.replace(/(https?:\/\/[^\s<]+[^\s<.,;:)»])/g, '<a href="$1" target="_blank" rel="noopener">$1</a>');
    s = s.replace(/([A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})/g, '<a href="mailto:$1">$1</a>');
    return s;
  }

  function isTableLine(l) { return l.indexOf("\t") !== -1 || l.indexOf(" | ") !== -1; }
  function cells(l) {
    return (l.indexOf("\t") !== -1 ? l.split("\t") : l.split(" | ")).map(function (c) { return c.trim(); });
  }
  function isListLine(l) { return /^(\-|—|–|•)\s+/.test(l); }
  function isSection(l, next) {
    if (/^#\s+/.test(l)) return true;
    // заголовок без номера (в Word номер был автоматическим и не скопировался):
    // короткая строка без точки в конце, а следующая строка начинается с «1.1.»
    if (next && /^\d{1,2}\.1\.?\s/.test(next) && l.length <= 70 && !/[.;:,]$/.test(l) && !isTableLine(l)) return true;
    // «1. Предмет договора» — но не «1.1. ...» и не длинный абзац
    return /^\d{1,2}\.\s+\S/.test(l) && !/^\d{1,2}\.\d/.test(l) && l.length <= 110;
  }

  function render(text, l) {
    var lines = text.replace(/\r\n?/g, "\n").replace(/ /g, " ").split("\n")
      .filter(function (x) { return !/^\s*\/\//.test(x); });
    // убираем пустые строки в начале
    while (lines.length && !lines[0].trim()) lines.shift();
    if (!lines.length) return null;

    var out = [], toc = [], i = 0, sec = 0;
    out.push("<h1>" + inline(lines[0].trim()) + "</h1>");
    i = 1;

    while (i < lines.length) {
      var raw = lines[i], line = raw.trim();
      if (!line) { i++; continue; }

      if (i <= 3 && /редакци/i.test(line)) {
        out.push('<p class="doc-meta">' + inline(line) + "</p>");
        i++; continue;
      }

      if (isTableLine(raw)) {
        var rows = [];
        while (i < lines.length && lines[i].trim() && isTableLine(lines[i])) { rows.push(cells(lines[i])); i++; }
        var t = '<div class="doc-table"><table><thead><tr>' +
          rows[0].map(function (c) { return "<th>" + inline(c) + "</th>"; }).join("") + "</tr></thead><tbody>";
        rows.slice(1).forEach(function (r) {
          // data-label — подпись колонки: на телефоне строка показывается карточкой «Колонка: значение»
          t += "<tr>" + r.map(function (c, k) {
            return '<td data-label="' + esc(rows[0][k] || "") + '">' + inline(c) + "</td>";
          }).join("") + "</tr>";
        });
        out.push(t + "</tbody></table></div>");
        continue;
      }

      if (isListLine(line)) {
        var items = [];
        while (i < lines.length && isListLine(lines[i].trim())) {
          items.push("<li>" + inline(lines[i].trim().replace(/^(\-|—|–|•)\s+/, "")) + "</li>");
          i++;
        }
        out.push("<ul>" + items.join("") + "</ul>");
        continue;
      }

      var next = "";
      for (var j = i + 1; j < lines.length && !next; j++) {
        if (!/редакци/i.test(lines[j])) next = lines[j].trim(); // строку с датой редакции пропускаем
      }
      if (isSection(line, next)) {
        var title = line.replace(/^#\s+/, "");
        var id = "r" + (++sec);
        toc.push('<li><a href="#' + id + '">' + inline(title) + "</a></li>");
        out.push('<h2 id="' + id + '">' + inline(title) + "</h2>");
        i++; continue;
      }

      var m = line.match(/^(\d{1,2}(?:\.\d{1,2})+\.?)\s+(.*)$/);
      if (m) out.push('<p class="doc-p"><b>' + esc(m[1]) + "</b> " + inline(m[2]) + "</p>");
      else out.push('<p class="doc-p">' + inline(line) + "</p>");
      i++;
    }

    var head = out.shift(); // заголовок
    var meta = out.length && out[0].indexOf("doc-meta") !== -1 ? out.shift() : "";
    var tools = '<p class="doc-tools"><button type="button" class="doc-print" onclick="window.print()">' + PRINT[l] + "</button></p>";
    var tocHtml = toc.length >= 3 ? '<nav class="doc-toc"><ol>' + toc.join("") + "</ol></nav>" : "";
    return head + meta + tools + tocHtml + out.join("");
  }

  function load(l) {
    if (cache[l] !== undefined) return Promise.resolve(cache[l]);
    return fetch("text-" + l + ".txt", { cache: "no-cache" })
      .then(function (r) { return r.ok ? r.text() : ""; })
      .catch(function () { return null; })
      .then(function (t) { cache[l] = t; return t; });
  }

  function placeholder(l) {
    var tpl = document.getElementById("legal-placeholder-" + l);
    return tpl ? tpl.innerHTML : "";
  }

  function show() {
    var l = lang();
    root.setAttribute("aria-busy", "true");
    root.innerHTML = '<p class="doc-meta">' + LOADING[l] + "</p>";
    load(l).then(function (t) {
      var html = t ? render(t, l) : null;
      if (html || l === "ru") return { html: html, failed: t === null };
      // казахского текста нет — показываем русский
      return load("ru").then(function (ru) {
        var h = ru ? render(ru, "ru") : null;
        return { html: h ? '<p class="doc-note">' + NOTE_RU_ONLY + "</p>" + h : null, failed: ru === null };
      });
    }).then(function (res) {
      if (l !== lang()) return; // язык успели переключить
      root.innerHTML = res.html || (res.failed ? '<p class="doc-draft">' + FAILED[l] + "</p>" : placeholder(l));
      root.removeAttribute("aria-busy");
      document.documentElement.lang = l === "kz" ? "kk" : "ru";
      if (location.hash) {
        var target = document.getElementById(location.hash.slice(1));
        if (target) target.scrollIntoView();
      }
    });
  }

  window.renderLegalDoc = show;
  show();
})();
