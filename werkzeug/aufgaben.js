// Zieht Beispielaufgaben aus den Generatoren, zum Gegenlesen: node werkzeug/aufgaben.js <kurs|kurs.fertigkeit> … [--n 6]
const fs = require('fs'), path = require('path'), J = path.join(__dirname, '../js/');
require(J + 'logic.js'); for (const f of ['mathe', 'content', 'lehrplan', 'kurse56', 'kurse78', 'kurse910', 'fertig']) require(J + f + '.js');
for (const f of fs.readdirSync(J + 'fertig').sort()) require(J + 'fertig/' + f);
const saat = n => { let a = n; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
const a = process.argv.slice(2), ni = a.indexOf('--n'), n = ni < 0 ? 6 : +a.splice(ni, 2)[1];
for (const id of FERTIGE) if (!a.length || a.includes(id) || a.includes(FERTIG[id].kurs)) {
  console.log(`\n## ${id} – ${FERTIG[id].titel || ''}`);
  FERTIG[id].gen.forEach((g, gi) => { for (let s = 1; s <= 3; s++) for (let k = 0; k < n; k++) { const t = g(s, saat(7919 * gi + 31 * k + s)); console.log(JSON.stringify({ gen: gi, stufe: s, q: t.q, type: t.type, answer: t.answer, options: t.options, tol: t.tol, unit: t.unit, hint: t.hint, why: t.why, fallen: t.fallen, schritte: t.schritte, pic: t.pic })); } });
}
