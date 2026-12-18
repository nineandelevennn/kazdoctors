// Собирает реплики для озвучки из файлов специальностей.
// Запуск из корня сайта:  node club/tools/collect-lines.js
// Результат: club/tools/lines.json — [{ file, voice, text }]
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
global.window = {};
for (const f of ['ent', 'mammo', 'radio', 'neuro', 'endo']) eval(fs.readFileSync(path.join(root, f + '.js'), 'utf8'));
const out = [];
for (const s of window.CLUB) {
  for (const it of [...s.listen, ...s.reply]) out.push({ file: it.f + '.mp3', voice: it.v, text: it.text });
  for (const it of s.speak) out.push({ file: it.f + '.mp3', voice: s.dv, text: it.model });
}
fs.writeFileSync(path.join(__dirname, 'lines.json'), JSON.stringify(out, null, 1));
console.log(out.length + ' реплик');
