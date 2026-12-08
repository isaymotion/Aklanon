// List tokens in the Aklanon lines of given phrase sections that are not dictionary headwords or roots.
// Usage: node tools/unlisted_words.js /home/claude/aklanon depression suicide psychosis
// Output: space-separated tokens to check with verify_dict.py (most are affixed forms of known roots).
const path = require('path');
const app = process.argv[2] || '/home/claude/aklanon';
const ids = process.argv.slice(3);
global.window = global;
for (const f of ['dict-core', 'dict-clinical', 'psych-phrases', 'psych-answers']) require(path.join(app, 'js/data', f + '.js'));
const heads = new Set();
window.DICT_RAW.join('\n').split('\n').forEach(l => { const p = l.split('|'); if (p.length > 3) { heads.add(p[0].toLowerCase()); if (p[4]) heads.add(p[4].toLowerCase()); } });
const txt = [];
for (const id of (ids.length ? ids : PSYCH_SECTIONS.map(s => s.id))) {
  const s = PSYCH_SECTIONS.find(x => x.id === id); if (!s) { console.error('no section ' + id); continue; }
  s.phrases.forEach(p => txt.push(p.f, p.c));
  (PSYCH_ANSWERS.sections[id] || []).forEach(r => txt.push(r[0]));
}
const miss = {};
txt.join(' ').toLowerCase().replace(/[^a-z\-' ]/g, ' ').split(/\s+/).filter(Boolean).forEach(w => { if (!heads.has(w)) miss[w] = (miss[w] || 0) + 1; });
console.log(Object.keys(miss).sort().join(' '));
