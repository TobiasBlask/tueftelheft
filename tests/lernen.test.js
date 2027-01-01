const test = require('node:test'), assert = require('node:assert');
for (const f of ['logic', 'mathe', 'content', 'lehrplan', 'kurse14', 'kurse56', 'kurse78', 'kurse910', 'generatoren', 'fertig']) require(`../js/${f}.js`);
{ const fs = require('node:fs'), path = require('node:path'), dir = path.join(__dirname, '../js/fertig'); for (const f of fs.readdirSync(dir).sort()) if (f.endsWith('.js')) require(path.join(dir, f)); }
for (const f of ['lernen', 'vorlesen', 'kritzel']) require(`../js/${f}.js`);
const L = Lernen, H = 20000;
test('Können steigt mit richtigen Antworten und sinkt nie unter 0, Punkte sinken nie', () => {
  const s = L.neu(); let xp = 0; for (const a of ['gezeigt', 'gezeigt', 'spaeter', 'gleich', 'gezeigt']) { L.antwort(s, 'rechnen', a, H); assert.ok(s.xp > xp); xp = s.xp; assert.ok(s.kurse.rechnen.m >= 0 && s.kurse.rechnen.m <= 1); }
});
test('Drei richtige heben die Stufe, zwei Fehlversuche senken sie', () => {
  const s = L.neu(); for (let i = 0; i < 3; i++) L.antwort(s, 'rechnen', 'gleich', H); assert.strictEqual(s.kurse.rechnen.stufe, 2);
  L.antwort(s, 'rechnen', 'gezeigt', H); L.antwort(s, 'rechnen', 'gezeigt', H); assert.strictEqual(s.kurse.rechnen.stufe, 1);
});
test('Wiederholungen kommen in wachsenden Abständen', () => {
  const s = L.neu(); let h = H; L.planen(s, 'rechnen', true, h); const ab = []; for (let i = 0; i < 4; i++) { h = s.kurse.rechnen.due; const v = h; L.planen(s, 'rechnen', true, h); ab.push(s.kurse.rechnen.due - v); } assert.deepStrictEqual(ab, [3, 7, 14, 30]);
});
test('Ein Fehltag nimmt nichts weg', () => {
  const s = L.neu(); L.antwort(s, 'rechnen', 'gleich', H); L.antwort(s, 'rechnen', 'gleich', H + 40); assert.strictEqual(L.lerntage(s), 2); assert.ok(!('serie' in s) && !('ziel' in s));
});
test('Unterbrochene Lektion kommt zuerst, eine wacklige Grundlage vor dem neuen Thema', () => {
  const s = L.neu(); s.level = 1; const n = L.empfehlung(s, H); assert.strictEqual(n.art, 'lektion');
  s.pause = { id: 'linear', li: 1, i: 2, erg: ['gleich', 'gleich'] }; const e = L.empfehlung(s, H); assert.deepStrictEqual([e.id, e.li, e.i], ['linear', 1, 2]); s.pause = null;
  const v = LEHRPLAN[n.id].vor[0]; if (v) { L.einstufen(s, [[v, false]]); assert.strictEqual(L.empfehlung(s, H).id, L.luecke(s, n.id)); }
});
test('Kopfübung hat die gewünschte Länge und nur Themen mit Übungen', () => { for (const n of [3, 6]) for (const l of [0, 1, 2, 3, 4, 5]) { const s = L.neu(); s.level = l; const m = L.mischung(s, H, n); assert.strictEqual(m.length, n); assert.ok(m.every(id => GEN[id]?.length)); } });
test('Einstufung: fünf Fragen je Stufe, alle mit Aufgaben', () => { for (const l of [0, 1, 2, 3, 4]) { const p = L.testplan(l); assert.strictEqual(p.length, 5); assert.ok(p.every(id => GEN[id]?.length && LEHRPLAN[id])); } });
test('Lernstand: alte Stände übernehmen, Unsinn abfangen, mehrere Profile', () => {
  const alt = L.ladenAlle(null, { stars: { 'brueche/0': 3 } }); assert.strictEqual(alt.profile[0].stars['brueche/0'], 3);
  const v2 = L.ladenAlle({ ...L.neu(), name: 'A' }); assert.strictEqual(v2.profile[0].name, 'A');
  const k = L.ladenAlle({ v: 3, aktiv: 9, profile: [{ ...L.neu(), bilder: ['<b>', 3, -1], wunsch: { text: 5, alle: 99 } }, L.neu()] });
  assert.strictEqual(k.aktiv, 0); assert.strictEqual(k.profile.length, 2); assert.deepStrictEqual(k.profile[0].bilder, [3]); assert.strictEqual(k.profile[0].wunsch.alle, 5);
  assert.deepStrictEqual(L.ladenAlle(JSON.parse(JSON.stringify(k))), k);
  for (const m of [null, 5, 'x', [], { v: 3, profile: [] }, { v: 3, profile: [null] }]) assert.strictEqual(L.ladenAlle(m).profile.length, 1);
});
test('Stände von vor der Grundschule: Stufe rückt um zwei weiter, genau einmal, alles andere bleibt', () => {
  const alt = L.neu(); delete alt.ab1; Object.assign(alt, { start: true, name: 'A', klasse: 7, xp: 340, stars: { 'rechnen/0': 3, 'linear/1': 2 }, kurse: { rechnen: { m: .8, n: 12, stufe: 2, due: H + 3, box: 1 } }, tage: { [H]: { xp: 40, n: 6, ok: 5, r: 0 } } });
  for (const [vorher, nachher] of [[0, 2], [1, 3], [2, 4], [3, 5]]) { const s = L.laden(JSON.parse(JSON.stringify({ ...alt, level: vorher }))); assert.strictEqual(s.level, nachher); assert.strictEqual(s.ab1, true);
    for (const k of ['name', 'klasse', 'xp', 'stars', 'kurse', 'tage', 'start']) assert.deepStrictEqual(s[k], alt[k], k);
    const nochmal = L.laden(JSON.parse(JSON.stringify(s))); assert.strictEqual(nochmal.level, nachher, 'zweites Laden verschiebt nicht noch einmal'); assert.deepStrictEqual(nochmal, s); }
  assert.strictEqual(L.laden({ ...L.neu(), level: 1 }).level, 1, 'neuer Stand bleibt'); assert.strictEqual(L.ladenAlle(null, { stars: { 'brueche/0': 3 } }).profile[0].level, 2, 'ganz alter Stand war Klasse 5/6');
  const k = L.ladenAlle({ v: 3, aktiv: 0, profile: [{ ...alt, level: 1 }, { ...L.neu(), level: 0 }] }); assert.deepStrictEqual(k.profile.map(p => p.level), [3, 0]);
});
test('Vorlesen spricht Mathe als Deutsch', () => {
  const t = Vorlesen.text('Wie viel sind {3/4} von 20 €?'); assert.match(t, /3 Viertel von 20 €/); assert.match(Vorlesen.text('−5 + 3'), /minus 5 plus 3/);
  for (const c of COURSES) for (const l of c.lessons) for (const x of l.tasks) for (const f of ['q', 'hint', 'why']) assert.doesNotMatch(Vorlesen.text(x[f]), /[{}√²³·≈≤≥°]|undefined/, x[f]);
});
test('Überraschungsbilder: vier Teile, jede Aufgabe zeichnet etwas, erst alle einmal, dann neue Farben', () => {
  for (const n of [3, 4]) for (let i = 0; i < n; i++) assert.ok(Kritzel.teileBei(i + 1, n) > Kritzel.teileBei(i, n)); assert.strictEqual(Kritzel.teileBei(6, 6), 4);
  const da = []; for (let i = 0; i < Kritzel.anzahl * 2; i++) da.push(Kritzel.ziehe(da)); assert.strictEqual(new Set(da).size, da.length); assert.ok(da.slice(0, Kritzel.anzahl).every(n => n < Kritzel.anzahl)); assert.notStrictEqual(Kritzel.bild(0), Kritzel.bild(Kritzel.anzahl));
});
