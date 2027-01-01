// Новогоднее оформление главной: снег, лес и ёлочка в шапке, поздравление под ней.
// Само исчезает 5 января 2027 в 00:00 по Казахстану. Потом можно удалить этот файл
// и строку с newyear.js в index.html.
(function () {
  if (Date.now() >= Date.parse("2027-01-05T00:00:00+05:00")) return;
  var header = document.querySelector("body > header"), main = document.querySelector("main");
  if (!header || !main) return;

  var css = document.createElement("style");
  css.textContent =
    "html body>header{padding-bottom:24px!important}" +
    "html body>header>*{position:relative;z-index:1}" +
    "html body>header>.ny{position:absolute;z-index:0;inset:0;overflow:hidden;pointer-events:none;border-radius:inherit}" +
    ".ny svg{position:absolute;bottom:0;display:block}" +
    ".ny .ny-l{left:0}.ny .ny-r{right:0}.ny .ny-d{left:0;width:100%;height:16px}" +
    ".ny .ny-w{display:none}" +
    "@media(max-width:600px){.ny .ny-l,.ny .ny-r{width:70px;height:86px}}" +
    "@media(min-width:900px){.ny .ny-w{display:block}.ny .ny-l{left:9%}.ny .ny-r{right:9%}}" +
    ".ny i{position:absolute;top:-8px;border-radius:50%;background:#fff;animation:ny-f linear infinite}" +
    "@keyframes ny-f{to{transform:translate(14px,340px)}}" +
    ".ny .ny-b{animation:ny-b 3.2s ease-in-out infinite}@keyframes ny-b{50%{opacity:.35}}" +
    ".ny-hi{max-width:620px;margin:0 auto;text-align:center;font-size:.92rem;line-height:1.45;font-weight:600;color:#1F4E86}" +
    "@media(prefers-reduced-motion:reduce){.ny i{display:none}.ny .ny-b{animation:none}}";
  document.head.appendChild(css);

  function fir(x, y, k, c) {
    return '<path fill="' + c + '" transform="translate(' + x + " " + y + ") scale(" + k + ')" d="M0-60 13-38H7L20-18H11L26 2H-26L-11-18H-20L-7-38H-13Z"/>';
  }
  var far = "#8CCBDD", near = "#2B7F9C", gold = "#F5C542";
  function svg(cls, w, inner) {
    return '<svg class="' + cls + '" width="' + w + '" height="110" viewBox="0 0 ' + w + ' 110">' + inner + "</svg>";
  }
  var lights = [[-2, -47], [5, -36], [-6, -29], [9, -17], [-10, -14]].map(function (p, i) {
    return '<circle class="ny-b" style="animation-delay:' + i * 0.6 + 's" cx="' + (42 + p[0] * 1.35) + '" cy="' + (104 + p[1] * 1.35) + '" r="2.6" fill="' + gold + '"/>';
  }).join("");
  var star = '<path fill="' + gold + '" d="M42 11l3 6.400 7 .9-5.100 4.800 1.300 7-6.200-3.400-6.200 3.400 1.300-7-5.100-4.800 7-.9z"/>';

  var flakes = "";
  for (var n = 0; n < 16; n++) {
    var r = 3 + (n % 3) * 1.5;
    flakes += '<i style="left:' + ((n * 37 + 4) % 100) + "%;width:" + r + "px;height:" + r + "px;opacity:" + (0.5 + (n % 3) * 0.15) +
      ";animation-duration:" + (13 + (n * 5) % 8) + "s;animation-delay:-" + ((n * 7) % 20) + 's"></i>';
  }

  var box = document.createElement("div");
  box.className = "ny";
  box.setAttribute("aria-hidden", "true");
  box.innerHTML = flakes +
    svg("ny-l", 90, fir(58, 102, 0.8, far) + fir(22, 106, 1.05, near)) +
    svg("ny-r", 90, fir(76, 102, 0.8, far) + fir(42, 104, 1.35, near) + star + lights) +
    '<svg class="ny-w" style="left:20%" width="110" height="110" viewBox="0 0 110 110">' + fir(30, 104, 0.7, far) + fir(76, 104, 0.95, far) + "</svg>" +
    '<svg class="ny-w" style="right:19%" width="110" height="110" viewBox="0 0 110 110">' + fir(28, 104, 0.95, far) + fir(76, 104, 0.7, near) + "</svg>" +
    '<svg class="ny-w" style="left:1%" width="110" height="110" viewBox="0 0 110 110">' + fir(30, 104, 0.9, far) + fir(80, 104, 0.65, far) + "</svg>" +
    '<svg class="ny-w" style="right:1%" width="110" height="110" viewBox="0 0 110 110">' + fir(34, 104, 0.65, far) + fir(80, 104, 0.9, far) + "</svg>" +
    '<svg class="ny-d" viewBox="0 0 400 16" preserveAspectRatio="none"><path fill="#fff" d="M0 7Q70 0 150 6T290 5T400 6V16H0Z"/></svg>';
  header.insertBefore(box, header.firstChild);

  var hi = document.createElement("div");
  hi.className = "ny-hi";
  hi.innerHTML = '<span lang-val="ru">С Новым годом, коллеги! Пусть дежурства будут спокойными.</span>' +
    '<span lang-val="kz">Жаңа жылдарыңызбен, әріптестер! Кезекшіліктеріңіз тыныш өтсін.</span>';
  main.insertBefore(hi, main.firstChild);
})();
