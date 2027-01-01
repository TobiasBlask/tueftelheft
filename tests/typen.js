// Prüfregeln für die Mitmach-Aufgaben der Grundschule (js/grund.js). Gemeinsam für content.test.js und fertig.test.js.
const assert = require('node:assert');
module.exports = {
  lege: t => assert.ok([10, 20].includes(t.n || 20) && Number.isInteger(t.answer) && t.answer >= 0 && t.answer <= (t.n || 20) && t.answer !== (t.start || 0)),
  uhr: t => { const st = t.schritt || 5, [h0, m0] = t.start || [12, 0]; assert.ok(t.h >= 1 && t.h <= 12 && [1, 5, 15, 30, 60].includes(st) && (t.m || 0) % st === 0 && (t.m || 0) < 60 && m0 % st === 0); assert.ok(t.h % 12 !== h0 % 12 || (t.m || 0) !== m0, 'schon am Anfang gelöst'); },
  zahle: t => { const w = (b, m) => { const best = [0]; for (let i = 1; i <= b; i++) { best[i] = Infinity; for (const x of m) if (x <= i) best[i] = Math.min(best[i], best[i - x] + 1); } return best[b]; }, n = w(t.betrag, t.muenzen); assert.ok(t.betrag > 0 && Number.isFinite(n) && n <= 14, 'nicht zu bezahlen'); if (t.anzahl) assert.ok(t.solution ? t.solution.length === t.anzahl && t.solution.reduce((a, b) => a + b) === t.betrag : n === t.anzahl, 'anzahl passt nicht zur kleinsten Stückzahl'); },
  male: t => { const fest = new Set((t.zellen || []).map(c => `${c[0]},${c[1]}`)); if (t.answer) { assert.ok(t.answer.length > 0 && new Set(t.answer.map(String)).size === t.answer.length); for (const [x, y] of t.answer) assert.ok(x >= 0 && x < t.w && y >= 0 && y < t.h && !fest.has(`${x},${y}`), `Kästchen ${x},${y}`); } else assert.ok(t.anzahl > 0 && t.anzahl <= t.w * t.h - fest.size); }
};
