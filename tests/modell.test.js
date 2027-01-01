const test = require('node:test'), assert = require('node:assert'), fs = require('node:fs'), path = require('node:path');
for (const f of ['logic', 'mathe', 'content', 'lehrplan', 'kurse14', 'kurse56', 'kurse78', 'kurse910', 'generatoren', 'fertig']) require(`../js/${f}.js`);
const dir = path.join(__dirname, '../js/fertig'); for (const f of fs.readdirSync(dir).sort()) if (f.endsWith('.js')) require(path.join(dir, f));
// Noch nicht geschriebene Fertigkeiten bekommen hier einen Platzhalter, damit das Modell für sich prüfbar bleibt.
for (const id of FERTIGE) if (!FERTIG[id].gen) Fertig(id, { merk: '', zeig: [], anders: [], gen: [(s, r) => Bau.N(`${id} ${Math.floor(r() * 999)}?`, 5, '', 'x', 'y')] });
require('../js/lernen.js'); require('../js/modell.js');
const L = Lernen, M = Modell, H = 20000, kind = k => Object.assign(L.neu(), { klasse: k, start: true });
const saat = n => { let a = n; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
const Z = { type: 'number', answer: 144, stufe: 1, fallen: [[30, 'operation', 'x']], schritte: [['a', 24], ['b', 144]] };

test('Drei richtige machen sicher, Fehler senken, Werte bleiben gültig', () => {
  const s = kind(5), id = 'rechnen.runden'; for (let i = 0; i < 3; i++) M.beleg(s, id, 'gleich', Z); assert.strictEqual(M.status(s, id), 'sicher');
  for (let i = 0; i < 9; i++) M.beleg(s, id, 'gezeigt', Z); assert.ok(M.p(s, id) >= .02 && M.p(s, id) < M.WACKELT); assert.strictEqual(M.status(s, id), 'wackelt');
});
test('Eine richtige Antwort allein macht Neues noch nicht sicher', () => { const s = kind(5); M.beleg(s, 'rechnen.runden', 'gleich', Z); assert.notStrictEqual(M.status(s, 'rechnen.runden'), 'sicher'); });
test('Rückschlüsse: Können hebt Grundlagen, Nichtkönnen senkt Aufbauendes, eigene Antworten gehen vor', () => {
  const s = kind(7); const a = M.p(s, 'brueche.erweitern'); M.beleg(s, 'bruchrechnen.ungleich', 'gleich', Z); assert.ok(M.p(s, 'brueche.erweitern') > a);
  const t = kind(7), b = M.p(t, 'bruchrechnen.ungleich'); M.beleg(t, 'brueche.erweitern', 'gezeigt', Z); assert.ok(M.p(t, 'bruchrechnen.ungleich') < b);
  const w = kind(7); M.beleg(w, 'brueche.erweitern', 'gezeigt', Z); const c = M.p(w, 'brueche.erweitern'); M.beleg(w, 'bruchrechnen.ungleich', 'gleich', Z); assert.strictEqual(M.p(w, 'brueche.erweitern'), c);
});
test('Denkfehler werden erkannt', () => {
  for (const [v, art] of [[30, 'operation'], [24, 'schritt'], [-144, 'vorzeichen'], [1440, 'stelle'], [14.4, 'stelle'], [145, 'rechnen']]) assert.strictEqual(M.denkfehler(Z, v)?.[0], art, v);
  assert.strictEqual(M.denkfehler(Z, 77), null); assert.strictEqual(M.denkfehler(Z, undefined), null);
});
// Erfundene Kinder: Sie können alles bis auf eine Lücke samt allem, was darauf aufbaut.
const kann = luecke => { const zu = new Set([luecke]); for (let i = 0; i < 20; i++) for (const id of FERTIGE) if (FERTIG[id].vor.some(v => zu.has(v))) zu.add(id); return id => !zu.has(id); };
function pruefe(s, k, rnd) { const d = []; while (d.length < M.FRAGEN) { const f = M.frage(s, d, rnd); if (!f) break; M.nachFrage(s, d, f.id, k(f.id), { type: 'number', stufe: f.stufe }); } return d; }
test('Einstieg: höchstens 12 verschiedene Fragen, nie über der Klasse, passt sich dem Kind an', () => {
  for (const K of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]) for (let i = 0; i < 6; i++) { const s = kind(K), d = pruefe(s, () => i % 2 === 0, saat(i)); assert.ok(d.length <= 12); assert.strictEqual(new Set(d.map(x => x[0])).size, d.length); assert.ok(d.every(([id]) => FERTIG[id].klasse <= K)); assert.ok(new Set(d.map(x => FERTIG[x[0]].kurs)).size >= Math.min(4, d.length)); }
});
test('Einstieg trennt Können und Lücken deutlich besser als die Klassenstufe allein', () => {
  let vorher = 0, nachher = 0, n = 0;
  for (const [K, l] of [[7, 'brueche.erweitern'], [7, 'dezimal.stellen'], [8, 'negativ.plus'], [8, 'brueche.ablesen'], [9, 'terme.zusammen'], [10, 'linear.steigung'], [9, 'flaeche.rechteck'], [10, 'pythagoras.wurzel']]) for (let i = 0; i < 5; i++) {
    const k = kann(l), s = kind(K), leer = kind(K); pruefe(s, k, saat(i + 7));
    for (const id of FERTIGE) if (FERTIG[id].klasse <= K && FERTIG[id].klasse >= K - 2) { n++; const w = k(id) ? 1 : 0; vorher += (M.p(leer, id) - w) ** 2; nachher += (M.p(s, id) - w) ** 2; }
  }
  assert.ok(nachher < vorher * .75, `Fehler vorher ${(vorher / n).toFixed(3)}, nachher ${(nachher / n).toFixed(3)}`);
});
test('Nach zwei Fehlversuchen kommt etwas Leichteres', () => { const s = kind(7), d = [['brueche.erweitern', false], ['dezimal.stellen', false]]; const f = M.frage(s, d, saat(1)); assert.ok(M.p(s, f.id) >= .55); });
test('Weg: fehlende Grundlage kommt vor dem neuen Thema, Sicheres wird übersprungen', () => {
  const s = kind(6); s.stars['bruchrechnen/0'] = 3; M.beleg(s, 'brueche.erweitern', 'gezeigt', Z); const w = M.weg(s, 20), i = w.findIndex(x => x.fid === 'brueche.erweitern'), j = w.findIndex(x => x.fid === 'bruchrechnen.ungleich'); assert.ok(i >= 0 && i < j, JSON.stringify(w));
  const t = kind(5); for (const id of M.inLektion('rechnen', 0)) t.f[id] = { p: .95, n: 3, s: 2, r: 0, box: 0, due: null }; assert.ok(!M.weg(t, 9).some(x => x.id === 'rechnen' && x.li === 0));
});
test('Weg endet: Wer immer weiterlernt, hat am Ende jede Fertigkeit von seiner Klasse bis Klasse 10 sicher', () => { for (const K of [1, 3, 5]) {
  const s = kind(K), rnd = saat(3); let h = H, i = 0;
  for (; i < 6000; i++) { const e = M.empfehlung(s, h); if (e.art === 'kopf') { (s.tage[h] ||= { xp: 0, n: 0, ok: 0, r: 0 }).kopf = 1; for (const id of M.mischung(s, h, 6, rnd)) M.planen(s, id, true, h); if (!M.weg(s, 1).length) break; }
    else if (e.art === 'lektion') s.stars[`${e.id}/${e.li}`] = 2; else { for (let k = 0; k < 3; k++) M.beleg(s, e.fid, rnd() < .8 ? 'gleich' : 'gezeigt', Z); s.zuletzt = [...s.zuletzt, e.fid].slice(-4); M.planen(s, e.fid, true, h); } if (i % 5 === 4) h++; }
  assert.ok(i < 6000, 'kommt nie an'); assert.ok(FERTIGE.every(id => FERTIG[id].klasse < K || M.p(s, id) >= M.SICHER));
} });
test('Zweimal dieselbe Fertigkeit ohne Erfolg: danach Abwechslung', () => { const s = kind(5); s.stars['rechnen/0'] = 1; const a = M.empfehlung(s, H); s.zuletzt = [a.fid, a.fid]; assert.notStrictEqual(M.empfehlung(s, H).fid, a.fid); });
test('Kopfübung: richtige Länge, keine Wiederholung', () => { for (const n of [3, 6]) for (const K of [5, 7, 10]) { const m = M.mischung(kind(K), H, n, saat(2)); assert.strictEqual(m.length, n); assert.strictEqual(new Set(m).size, n); } });
test('Erklärweg richtet sich nach dem, was messbar hilft', () => { const s = kind(5); s.wege.clip = { n: 6, ok: 1 }; s.wege.zeig = { n: 6, ok: 6 }; assert.strictEqual(M.einstieg(s), 'zeig'); s.wege.zeig = { n: 6, ok: 1 }; s.wege.clip = { n: 6, ok: 6 }; assert.strictEqual(M.einstieg(s), 'clip'); });
test('Lernstand: Fertigkeiten überstehen Speichern, Unsinn fällt weg', () => {
  const s = kind(7); M.beleg(s, 'terme.binom', 'gleich', Z); M.merkeFehler(s, 'vorzeichen'); s.mag = ['tiere']; const x = L.laden(JSON.parse(JSON.stringify(s))); assert.deepStrictEqual(x, s);
  const k = L.laden({ ...s, klasse: 99, mag: ['<b>'], f: { quatsch: { p: 1 }, 'terme.binom': { p: 'x', s: 9, due: 'a' } }, fehler: { boese: 3 }, wege: { clip: 5 }, zuletzt: 'nein', diagnose: [['x', 1], 4] });
  assert.strictEqual(k.klasse, 0); assert.deepStrictEqual(k.mag, []); assert.deepStrictEqual(Object.keys(k.f), ['terme.binom']); assert.strictEqual(k.f['terme.binom'].s, 3); assert.deepStrictEqual(k.fehler, {}); assert.deepStrictEqual(k.diagnose, []);
});
