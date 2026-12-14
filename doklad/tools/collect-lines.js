// Собирает все английские реплики докладов для озвучки.
// Запуск из папки doklad:  node tools/collect-lines.js  →  tools/lines.json
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const root = path.join(__dirname, '..');
global.window = {};
for (const f of fs.readdirSync(root).filter(f => /^talk\d+\.js$/.test(f)).sort()) eval(fs.readFileSync(path.join(root, f), 'utf8'));
// ответы по умолчанию — те же, что в index.html (DEFAULT_REPLY)
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const DEFAULT_REPLY = eval('(' + html.match(/const DEFAULT_REPLY = (\{[\s\S]*?\n\});/)[1] + ')');

const out = new Map();
const add = (voice, text) => {
  const k = voice + '|' + text;
  if (out.has(k)) return;
  const h = crypto.createHash('sha1').update(k).digest('hex').slice(0, 10);
  out.set(k, { voice, text, file: voice.replace(/[^a-z0-9]/gi, '_') + '_' + h + '.mp3' });
};
const me = text => { add('spk_f', text); add('spk_m', text); };

for (const talk of Object.values(window.DOKLAD_TALKS)) {
  for (const l of Object.values(talk.chair)) add('chair', l.en);
  for (const s of talk.steps) {
    if (s.t === 'slide') s.opts.forEach(o => me(o.en));
    if (s.t === 'gap') me(s.text.replace('___', s.opts.find(o => o.ok).w));
  }
  for (const q of talk.questions) {
    add(q.who, q.en);
    for (const o of q.opts) {
      me(o.en);
      const r = o.q === 'good' ? o.reply : DEFAULT_REPLY[o.q];
      if (r) add(q.who, r.en);
      if (o.follow) me(o.follow.en);
    }
  }
}
// полезные выражения — отдельный учебный голос
for (const talk of Object.values(window.DOKLAD_TALKS))
  for (const o of [...talk.steps, ...talk.questions].flatMap(x => x.opts))
    for (const c of o.chunks || []) add('ch', c[0]);
const list = [...out.values()];
fs.writeFileSync(path.join(__dirname, 'lines.json'), JSON.stringify(list, null, 1));
console.log('реплик:', list.length, 'символов:', list.reduce((s, l) => s + l.text.length, 0));
