// Zusammenführen zweier Lernstände: Lernen auf zwei Geräten zählt beides, Geld nie doppelt, Löschen bleibt gelöscht.
const test = require('node:test'), assert = require('node:assert');
for (const d of ['logic', 'mathe', 'content', 'lehrplan', 'abgleich']) require(`../js/${d}.js`);
const A = globalThis.Abgleich, k = x => JSON.parse(JSON.stringify(x));
const P = (id, x) => ({ v: 2, id, start: true, name: id, xp: 100, geuebt: 1, pausen: 0, klasse: 5, stars: { 'rechnen/0': 2 }, abz: { erste: 9 }, kurse: { rechnen: { m: .5, n: 4, stufe: 1 } }, f: {}, fehler: {}, wege: { clip: { n: 1, ok: 1 } }, tage: { 10: { xp: 100, n: 4, ok: 3, r: 1 } }, bilder: [3], konto: [], mission: null, pause: null, ...x });
const S = (...p) => ({ v: 3, aktiv: 0, profile: p });
const M = x => ({ kurse: ['rechnen'], ids: ['a', 'b'], von: 5, termin: 30, min: 30, tagesgeld: 100, punkte: { a: 10 }, tage: { 10: { s: 600, ok: 3, p: { a: 10 }, da: false } }, serie: 2, joker: 1, letzter: 10, nach: {}, probe: null, proben: [], geschafft: 0, ...x });

test('Nur eine Seite hat gelernt: deren Stand gilt', () => {
  const b = S(P('mia')), h = k(b), d = k(b); d.profile[0].xp = 150; d.profile[0].stars['brueche/0'] = 3;
  assert.deepStrictEqual(A.mische(b, h, d).profile, d.profile); assert.deepStrictEqual(A.mische(b, d, h).profile, d.profile); assert.ok(A.gleich(A.mische(b, b, b), b));
});
test('Dasselbe Kind auf zwei Geräten: alles zählt, nichts doppelt', () => {
  const b = S(P('mia')), h = k(b), d = k(b), x = h.profile[0], y = d.profile[0];
  x.xp += 30; x.tage[10].xp += 30; x.tage[10].n += 3; x.stars['rechnen/0'] = 3; x.bilder.push(7); x.kurse.rechnen = { m: .8, n: 7, stufe: 2 };
  y.xp += 20; y.tage[11] = { xp: 20, n: 2, ok: 2, r: 1 }; y.stars['brueche/0'] = 1; y.bilder.push(8); y.kurse.rechnen = { m: .6, n: 5, stufe: 1 }; y.wege.clip.n++; y.name = 'Mia M.';
  for (const [l, r] of [[h, d], [d, h]]) { const m = A.mische(b, l, r).profile[0]; assert.strictEqual(m.xp, 150); assert.deepStrictEqual(m.tage, { 10: { xp: 130, n: 7, ok: 3, r: 1 }, 11: { xp: 20, n: 2, ok: 2, r: 1 } }); assert.deepStrictEqual(m.stars, { 'rechnen/0': 3, 'brueche/0': 1 }); assert.deepStrictEqual([...m.bilder].sort(), [3, 7, 8]); assert.strictEqual(m.kurse.rechnen.n, 7); assert.strictEqual(m.wege.clip.n, 2); assert.strictEqual(m.name, 'Mia M.'); }
});
test('Tagesziel auf zwei Geräten geschafft: das Geld gibt es einmal, der doppelte Tag gewinnt', () => {
  const b = S(P('mia', { mission: M(), konto: [{ tag: 9, ct: 100, was: 'tag' }] })), h = k(b), d = k(b);
  Object.assign(h.profile[0].mission.tage[10], { s: 1800, ok: 10, da: true }); h.profile[0].mission.serie = 3; h.profile[0].konto.push({ tag: 10, ct: 100, was: 'tag' });
  Object.assign(d.profile[0].mission.tage[10], { s: 1900, ok: 11, da: true }); d.profile[0].mission.serie = 3; d.profile[0].konto.push({ tag: 10, ct: 200, was: 'tag' }); d.profile[0].mission.punkte.b = 20;
  const m = A.mische(b, h, d).profile[0]; assert.deepStrictEqual(m.konto, [{ tag: 9, ct: 100, was: 'tag' }, { tag: 10, ct: 200, was: 'tag' }]); assert.strictEqual(m.mission.serie, 3); assert.strictEqual(m.mission.tage[10].s, 3100); assert.ok(m.mission.tage[10].da); assert.deepStrictEqual(m.mission.punkte, { a: 10, b: 20 });
});
test('Auszahlung hier, Verdienst dort: beides steht im Buch', () => {
  const b = S(P('mia', { konto: [{ tag: 9, ct: 100, was: 'tag' }] })), h = k(b), d = k(b); h.profile[0].konto.push({ tag: 10, ct: -100, was: 'aus' }); d.profile[0].konto.push({ tag: 10, ct: 100, was: 'tag' });
  assert.strictEqual(A.mische(b, h, d).profile[0].konto.reduce((a, x) => a + x.ct, 0), 100); h.profile[0].konto[0].ct = 100; d.profile[0].konto = k(h.profile[0].konto); assert.strictEqual(A.mische(b, h, d).profile[0].konto.length, 2, 'dieselbe Auszahlung zählt einmal');
});
test('Geschwister: jedes Gerät bringt sein Kind mit, das aktive Kind bleibt je Gerät', () => {
  const b = S(P('mia'), P('jan')), h = k(b), d = k(b); h.aktiv = 1; h.profile[1].xp = 300; d.profile[0].xp = 400; d.profile.push(P('neu')); const m = A.mische(b, h, d);
  assert.deepStrictEqual(m.profile.map(p => [p.id, p.xp]), [['mia', 400], ['jan', 300], ['neu', 100]]); assert.strictEqual(m.profile[m.aktiv].id, 'jan');
});
test('Gelöscht bleibt gelöscht, außer das Kind hat anderswo weitergelernt', () => {
  const b = S(P('mia'), P('jan')), h = S(k(b.profile[0])), d = k(b); assert.deepStrictEqual(A.mische(b, h, d).profile.map(p => p.id), ['mia']); assert.deepStrictEqual(A.mische(b, d, h).profile.map(p => p.id), ['mia']);
  d.profile[1].xp++; assert.deepStrictEqual(A.mische(b, h, d).profile.map(p => p.id), ['mia', 'jan']);
});
test('Erste Anmeldung: leere Hefte verschwinden, echte bleiben, nichts wird addiert', () => {
  const leer = { v: 2, id: 'leer', start: false, name: '', xp: 0, stars: {} }; assert.deepStrictEqual(A.mische(null, S(leer), S(P('mia'))).profile.map(p => p.id), ['mia']); assert.deepStrictEqual(A.mische(null, S(P('mia')), S(leer)).profile.map(p => p.id), ['mia']);
  assert.deepStrictEqual(A.mische(null, S(P('jan')), S(P('mia'))).profile.map(p => p.id).sort(), ['jan', 'mia']); assert.strictEqual(A.mische(null, S(P('mia', { xp: 120 })), S(P('mia'))).profile[0].xp, 120);
  const alt = S(P('x')); delete alt.profile[0].id; assert.match(A.mische(null, alt, null).profile[0].id, /^[a-z0-9]{6,16}$/); assert.strictEqual(A.mische(null, S(leer), S(leer)).profile.length, 1);
});
test('PIN: kommt mit, lässt sich ändern und zurücksetzen', () => {
  const b = { ...S(P('mia')), pin: 5 }, h = k(b), d = k(b); d.pin = 9; assert.strictEqual(A.mische(b, h, d).pin, 9); delete d.pin; assert.ok(!('pin' in A.mische(b, h, d))); assert.strictEqual(A.mische(null, S(P('mia')), b).pin, 5);
});
