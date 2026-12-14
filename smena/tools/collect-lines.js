// Собирает все английские реплики смены для озвучки.
// Запуск из папки smena:  node tools/collect-lines.js
// Результат: tools/lines.json — [{ voice, text, file }], по одной строке на файл озвучки.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const root = path.join(__dirname, '..');
global.window = {};
for (const f of fs.readdirSync(root).filter(f => /^(common|shift\d+)\.js$/.test(f)).sort()) eval(fs.readFileSync(path.join(root, f), 'utf8'));
const { DEFAULT_REPLY, SBAR_NEXT } = window.SMENA_COMMON;

const out = new Map();
const add = (voice, text) => {
  const k = voice + '|' + text;
  if (out.has(k)) return;
  const h = crypto.createHash('sha1').update(k).digest('hex').slice(0, 10);
  out.set(k, { voice, text, file: voice.replace(/[^a-z0-9]/gi, '_') + '_' + h + '.mp3' });
};

for (const shift of Object.values(window.SMENA_SHIFTS)) {
  for (const p of shift.patients) {
    const SHARED = ['doc', 'res', 'nurse', 'surg', 'cardio', 'gyn', 'icu', 'gastro', 'neuro', 'uro', 'ortho'];
    const vk = who => SHARED.includes(who) ? who : p.id + ':' + who;
    for (const n of p.nodes) {
      if (n.t === 'say') add(vk(n.who), n.en);
      if (n.t === 'ask') {
        for (const o of n.opts) {
          add('doc', o.en);
          const r = o.ok ? o.reply : (o.reply || DEFAULT_REPLY[o.err] || DEFAULT_REPLY.grammar);
          if (r) add(vk(r.who || n.who || 'pt'), r.en);
        }
      }
      if (n.t === 'sbar') {
        for (const part of n.parts) add('doc', part.en);
        if (n.reply) add(vk(n.reply.who), n.reply.en);
        for (const r of Object.values(SBAR_NEXT)) add(n.callee || 'surg', r.en);
      }
    }
  }
}

const list = [...out.values()];
fs.writeFileSync(path.join(__dirname, 'lines.json'), JSON.stringify(list, null, 1));
const byVoice = {};
for (const l of list) { byVoice[l.voice] = byVoice[l.voice] || { lines: 0, chars: 0 }; byVoice[l.voice].lines++; byVoice[l.voice].chars += l.text.length; }
console.log('реплик:', list.length, 'символов:', list.reduce((s, l) => s + l.text.length, 0));
console.table(byVoice);
