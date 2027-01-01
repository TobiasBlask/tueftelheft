const test = require('node:test'), assert = require('node:assert'), fs = require('node:fs'), path = require('node:path');
for (const f of ['logic', 'mathe', 'content', 'lehrplan', 'kurse14', 'kurse56', 'kurse78', 'kurse910', 'generatoren', 'fertig']) require(`../js/${f}.js`);
const dir = path.join(__dirname, '../js/fertig'); for (const f of fs.readdirSync(dir).sort()) if (f.endsWith('.js')) require(path.join(dir, f));
for (const f of ['lernen', 'modell', 'mission']) require(`../js/${f}.js`);
const X = Mission, MO = 20003; // 20003 ist ein Montag? Wird unten geprüft.
const montag = (() => { let d = MO; while (new Date(d * 864e5).getUTCDay() !== 1) d++; return d; })();
const IDS = KATALOG.brueche.map(([x]) => `brueche.${x}`).slice(0, 4);
const kind = (o = {}) => { const s = Object.assign(Lernen.neu(), { klasse: 6, start: true }); s.mission = X.neu({ kurse: ['brueche'], ids: IDS, von: montag, termin: montag + 14, min: 30, tagesgeld: 50, praemie: 1000, frei: false, ...o }); return s; };
const lerne = (s, d, min = 30, n = 10) => { let t = null; for (let i = 0; i < n; i++) t = X.antwort(s, s.mission.ids[i % s.mission.ids.length], 'gleich', d).tag || t; for (let i = 0; i < min * 12; i++) t = X.zeit(s, d, 5) || t; return t; };

test('Tagesziel braucht Zeit und gelöste Aufgaben und zahlt genau einmal', () => {
  const s = kind(); for (let i = 0; i < 400; i++) X.zeit(s, montag, 5); assert.strictEqual(X.saldo(s.konto), 0, 'nur offen lassen zahlt nicht');
  const t = kind(); for (let i = 0; i < 40; i++) X.antwort(t, IDS[0], 'gezeigt', montag); X.zeit(t, montag, 1800); assert.strictEqual(X.saldo(t.konto), 0, 'Lösungen ansehen zahlt nicht');
  const u = kind(), r = lerne(u, montag); assert.strictEqual(r.ct, 50); lerne(u, montag, 60, 40); assert.strictEqual(X.saldo(u.konto), 50); assert.strictEqual(u.mission.serie, 1);
});
test('Serie: Joker rettet, danach halbiert, nie null auf einen Schlag, Geld bleibt', () => {
  const s = kind(); for (let i = 0; i < 4; i++) lerne(s, montag + i); assert.strictEqual(s.mission.serie, 4); const geld = X.saldo(s.konto);
  X.nachtragen(s.mission, montag + 5); assert.deepStrictEqual([s.mission.serie, s.mission.joker], [4, 0]);
  X.nachtragen(s.mission, montag + 6); assert.strictEqual(s.mission.serie, 2); X.nachtragen(s.mission, montag + 6); assert.strictEqual(s.mission.serie, 2); assert.strictEqual(X.saldo(s.konto), geld);
});
test('Jeder fünfte Tag doppelt, freies Wochenende kostet nichts', () => {
  const s = kind({ frei: true }); let t; for (let i = 0; i < 5; i++) t = lerne(s, montag + i); assert.ok(t.doppelt && t.ct === 100 && t.joker); X.nachtragen(s.mission, montag + 7); assert.deepStrictEqual([s.mission.serie, s.mission.joker], [5, 2]);
});
test('Der genannte Höchstbetrag wird nie überschritten', () => {
  for (const frei of [true, false]) for (const n of [1, 5, 9, 14, 30]) { const s = kind({ frei, termin: montag + n }), m = s.mission; for (let d = montag; d <= m.termin + 3; d++) lerne(s, d, 60, 40); if (X.stand(m, m.termin - 1).darf) { X.starte(m); m.probe.erg = m.probe.plan.map(id => [id, true]); X.werte(s, m.termin - 1); } assert.strictEqual(X.saldo(s.konto), X.hoechstens(m), `${n} ${frei}`); }
});
test('Zurückgestellte Uhr zahlt nicht noch einmal', () => { const s = kind(); lerne(s, montag + 3); lerne(s, montag + 1); assert.strictEqual(X.saldo(s.konto), 50); });
test('Punkte: Tagesgrenze, Obergrenze, leichte Aufgaben wiederholen bringt nichts', () => {
  const s = kind(); for (let i = 0; i < 50; i++) X.antwort(s, IDS[0], 'gleich', montag); assert.strictEqual(s.mission.punkte[IDS[0]], 30); for (let i = 0; i < 50; i++) X.antwort(s, IDS[0], 'gleich', montag + 1); assert.strictEqual(s.mission.punkte[IDS[0]], 50);
  assert.strictEqual(X.antwort(s, 'rechnen.runden', 'gleich', montag + 1).plus, 0);
  const k = kind({ termin: montag + 1 }); for (const id of IDS) for (let i = 0; i < 5; i++) X.antwort(k, id, 'gleich', montag); lerne(k, montag); assert.ok(X.stand(k.mission, montag).darf, 'auch mit einem Tag Frist erreichbar');
});
test('Prüfung erst nach Punkten und Lerntagen; verfehlt: üben, dann neue Chance, Prämie nur einmal', () => {
  const s = kind(), m = s.mission; let d = montag; while (!X.stand(m, d).darf && d < m.termin) lerne(s, d++); d--; const z = X.stand(m, d); assert.ok(z.darf && z.tage >= z.noetig && z.punkte >= z.ziel);
  const p = X.starte(m, X.wuerfel(3)); assert.ok(p.plan.length >= 8 && IDS.every(id => p.plan.includes(id))); p.erg = p.plan.map((id, i) => [id, i > 2]); const vor = X.saldo(s.konto), pk = z.punkte; const r = X.werte(s, d); assert.strictEqual(r.ok, false);
  const z2 = X.stand(m, d); assert.ok(!z2.darf && z2.offen.length); assert.strictEqual(z2.punkte, pk); assert.strictEqual(X.saldo(s.konto), vor); assert.ok(z2.offen.includes(X.empfehlung(s, d).fid));
  for (const id of z2.offen) { X.antwort(s, id, 'gleich', d); X.antwort(s, id, 'spaeter', d); } assert.ok(X.stand(m, d).darf);
  X.starte(m); m.probe.erg = m.probe.plan.map(id => [id, true]); assert.strictEqual(X.werte(s, d).ct, 1000); assert.strictEqual(X.saldo(s.konto), vor + 1000); assert.ok(!X.stand(m, d).darf);
  assert.strictEqual(X.auszahlen(s, d), vor + 1000); assert.strictEqual(X.saldo(s.konto), 0); assert.strictEqual(X.auszahlen(s, d), 0);
});
test('Nach dem Termin läuft nichts mehr', () => { const s = kind(); lerne(s, montag + 14); assert.strictEqual(X.saldo(s.konto), 0); assert.strictEqual(X.empfehlung(s, montag + 14), null); });
test('Unterbrochene Prüfung stellt dieselbe Aufgabe wieder', () => { for (const id of IDS) assert.strictEqual(Modell.kennung(Modell.aufgabe(id, 2, X.wuerfel(99))), Modell.kennung(Modell.aufgabe(id, 2, X.wuerfel(99)))); });
test('Speichern und Laden erhält alles, Unsinn fällt weg', () => {
  const s = kind(); lerne(s, montag); X.starte(s.mission); s.mission.probe.erg.push([IDS[0], true]); const a = { v: 3, aktiv: 0, pin: 77, profile: [s] }, b = Lernen.ladenAlle(JSON.parse(JSON.stringify(a))); assert.strictEqual(b.pin, 77); assert.deepStrictEqual(b.profile[0].mission, JSON.parse(JSON.stringify(s.mission))); assert.deepStrictEqual(b.profile[0].konto, s.konto);
  assert.strictEqual(X.laden({ ids: ['gibt.esnicht'], von: 1, termin: 5 }), null); assert.strictEqual(X.laden('x'), null); assert.deepStrictEqual(X.ladenKonto([{ tag: 1, ct: 'viel', was: 'tag' }, null]), []);
  const alt = JSON.parse(JSON.stringify(Lernen.neu())); delete alt.mission; delete alt.konto; const n = Lernen.laden(alt); assert.deepStrictEqual([n.mission, n.konto], [null, []]);
});
test('Ändern behält das Gesammelte', () => { const s = kind(); lerne(s, montag); const p = { ...s.mission.punkte }; X.aendere(s.mission, { ...s.mission, termin: montag + 20, praemie: 2000 }); assert.deepStrictEqual(s.mission.punkte, p); assert.strictEqual(s.mission.serie, 1); assert.strictEqual(s.mission.termin, montag + 20); });
test('Echte Kinder schaffen das Pensum: drei Viertel richtig, 13 Aufgaben am Tag', () => {
  let ok = 0; for (let k = 0; k < 40; k++) { const s = kind({ ids: KATALOG.brueche.map(([x]) => `brueche.${x}`).concat(KATALOG.bruchrechnen.map(([x]) => `bruchrechnen.${x}`)) }), rnd = X.wuerfel(k); let da = false; for (let d = montag; d < montag + 14; d++) { if (rnd() < .2) continue; for (let i = 0; i < 13; i++) { const e = X.empfehlung(s, d); if (e.art === 'pruefung') { da = true; break; } const a = rnd() < .75 ? 'gleich' : rnd() < .7 ? 'spaeter' : 'gezeigt'; Modell.beleg(s, e.fid, a, { type: 'number', stufe: 2 }); X.antwort(s, e.fid, a, d); if (i % 3 === 2) s.zuletzt = [...s.zuletzt, e.fid].slice(-4); } X.zeit(s, d, 1800); } ok += da; } assert.ok(ok >= 36, `${ok} von 40`);
});
