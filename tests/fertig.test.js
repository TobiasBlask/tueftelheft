// Prüft alle Fertigkeiten. Nur einzelne Kurse: KURSE=rechnen,teiler node --test tests/fertig.test.js
const test = require('node:test'), assert = require('node:assert'), fs = require('node:fs'), path = require('node:path');
require('../js/logic.js'); for (const f of ['mathe', 'content', 'lehrplan', 'kurse14', 'kurse56', 'kurse78', 'kurse910', 'fertig']) require(`../js/${f}.js`);
const dir = path.join(__dirname, '../js/fertig'); for (const f of fs.readdirSync(dir).sort()) if (f.endsWith('.js')) require(path.join(dir, f));
const TYPEN = require('./typen.js'), nur = process.env.KURSE?.split(','), quelle = ['widgets', 'lab', 'grund'].map(f => fs.readFileSync(path.join(__dirname, `../js/${f}.js`), 'utf8')).join('\n');
const PIC = new Set([...quelle.matchAll(/^ {4}([a-z]\w*)\(p, el\)/gm), ...quelle.matchAll(/^ {2}P\.(\w+) = /gm)].map(m => m[1]));
const saat = n => { let a = n; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
const kurz = (t, n, was) => { assert.ok(typeof t === 'string' && t.length > 1, `${was} fehlt`); assert.ok(t.length <= n, `${was}: ${t.length} statt höchstens ${n} Zeichen: ${t}`); assert.ok(!/NaN|undefined|Infinity|null|\d\.\d{1,2}(?!\d)/.test(t), `${was}: ${t}`); };
const bild = p => { if (!p) return; assert.ok(PIC.has(p.k), `Bild ${p.k} gibt es nicht`); assert.ok(!/NaN|undefined|Infinity/.test(JSON.stringify(p)), 'Rechenfehler im Bild'); };

test('Katalog: Voraussetzungen gibt es, keine Kreise, Lektionen stimmen', () => {
  for (const id of FERTIGE) { const f = FERTIG[id]; for (const v of f.vor) { assert.ok(FERTIG[v], `${id} ← ${v}`); assert.ok(FERTIG[v].klasse <= f.klasse, `${id} (${f.klasse}) ← ${v} (${FERTIG[v].klasse})`); } assert.ok(COURSES.find(c => c.id === f.kurs).lessons[f.li], `${id}: Lektion ${f.li}`); }
  const zu = {}, geh = id => { assert.notStrictEqual(zu[id], 1, `Kreis bei ${id}`); if (zu[id]) return; zu[id] = 1; FERTIG[id].vor.forEach(geh); zu[id] = 2; }; FERTIGE.forEach(geh);
  for (const id in LEHRPLAN) if (LEHRPLAN[id].l < EXTRAS) assert.ok(KATALOG[id], id);
});
for (const id of FERTIGE) if (!nur || nur.includes(FERTIG[id].kurs)) test(id, () => {
  const f = FERTIG[id]; assert.ok(f.gen, 'noch kein Inhalt'); kurz(f.merk, 100, 'merk');
  assert.ok(f.zeig.length >= 3 && f.zeig.length <= 5, 'zeig: 3 bis 5 Schritte'); assert.ok(f.anders.length >= 2 && f.anders.length <= 4, 'anders: 2 bis 4 Schritte');
  for (const [w, l] of [['zeig', f.zeig], ['anders', f.anders]]) { l.forEach(([t, p], i) => { kurz(t, 110, `${w} ${i + 1}`); bild(p); }); assert.ok(l.filter(e => e[1]).length >= 2, `${w}: mindestens zwei Bilder`); }
  assert.ok(f.clip?.length >= 5 && f.clip.length <= 8, 'clip: 5 bis 8 Szenen'); let fragenImClip = 0;
  f.clip.forEach(([t, p, x], i) => { kurz(t, i ? 85 : 60, `clip ${i + 1}`); assert.ok(p, `clip ${i + 1}: jede Szene braucht ein Bild`); bild(p); if (p.bis !== undefined && !['tafel', 'lineal', 'strahl'].includes(p.k)) assert.ok(p.k === 'dial' && Number.isFinite(p.at) && Number.isFinite(p.bis), 'bis gibt es nur bei dial, zusammen mit at'); if (x?.frage) { fragenImClip++; assert.ok(i > 0 && i < f.clip.length - 1 && x.frage.length === 2 && x.frage[0] !== x.frage[1] && [0, 1].includes(x.ok), `clip ${i + 1}: Frage braucht zwei Antworten, ok und eine Szene danach`); x.frage.forEach(a => kurz(a + ' ', 22, 'Clip-Antwort')); } });
  assert.strictEqual(fragenImClip, 1, 'clip: genau eine Mitmach-Frage'); assert.ok(f.clip.reduce((n, [t]) => n + t.length, 0) <= 420, 'clip: zu lang, höchstens 420 Zeichen Text');
  let mitFallen = 0, mitSchritten = 0, n = 0; const fragen = [new Set(), new Set(), new Set()];
  f.gen.forEach((g, gi) => { for (let k = 0; k < 90; k++) { const s = 1 + k % 3, r = saat(1000 * gi + k), t = g(s, r); n++; try {
    kurz(t.q, 130, 'Frage'); kurz(t.hint, 120, 'Tipp'); kurz(t.why, 200, 'Erklärung'); bild(t.pic); fragen[s - 1].add(t.q + JSON.stringify(t.pic || t.options || ''));
    if (t.type === 'number') { assert.ok(Number.isFinite(t.answer)); assert.ok(t.answer >= 0 || t.sign, 'Vorzeichen'); if (!t.frac && !t.tol) assert.ok(Math.abs(t.answer * 1000 - Math.round(t.answer * 1000)) < 1e-6, `krumme Antwort ${t.answer}: tol setzen und in der Frage sagen, wie gerundet wird`); if (t.tol) assert.ok(/[Rr]und|ungefähr|etwa|Schätze|Kommastelle|π/.test(t.q), 'tol ohne Rundungshinweis in der Frage'); }
    if (TYPEN[t.type]) TYPEN[t.type](t);
    if (t.type === 'choice') { assert.ok(t.options.length >= 2 && t.options.length <= 3, 'zwei oder drei Möglichkeiten'); assert.strictEqual(new Set(t.options).size, t.options.length); assert.ok(t.options[t.answer]); t.options.forEach(o => kurz(o + ' ', 70, 'Antwort')); }
    if (t.fallen.length) mitFallen++; for (const [a, art, satz] of t.fallen) { assert.ok(FEHLER[art], `Fehlerart ${art}`); kurz(satz, 120, 'Falle'); if (['number', 'lege', 'zahle'].includes(t.type)) assert.ok(Number.isFinite(a), `Falle ${a}`); else { assert.strictEqual(t.type, 'choice', `Fallen gibt es nur bei number, choice, lege und zahle, nicht bei ${t.type}`); assert.ok(t.options.includes(a), `Falle ${a} steht nicht zur Wahl`); } }
    if (t.schritte) { mitSchritten++; assert.ok(t.schritte.length >= 1 && t.schritte.length <= 4); for (const [q, a] of t.schritte) { kurz(q, 90, 'Schritt'); assert.ok(Number.isFinite(a), `Schritt ${a}`); } if (t.type === 'number') { const e = t.schritte.at(-1)[1]; assert.ok(Math.abs(e - t.answer) < (t.tol || 0) + 1e-6, `letzter Schritt ${e} ist nicht die Antwort ${t.answer}`); } }
  } catch (e) { e.message = `Generator ${gi}, Stufe ${s}: ${e.message}\n${JSON.stringify(t).slice(0, 500)}`; throw e; } } });
  assert.ok(mitFallen >= n * .5, `nur ${mitFallen} von ${n} Aufgaben kennen einen Denkfehler`);
  fragen.forEach((m, i) => assert.ok(m.size >= 4, `Stufe ${i + 1}: nur ${m.size} verschiedene Aufgaben`));
});

// Klasse 1 bis 4 ist noch nicht aufgenommen: Dort spricht bis dahin die Stimme des Geräts. Was aufgenommen ist, muss passen.
test('Aufnahmen: jeder Clip ab Klasse 5 hat eine Tondatei mit einem Abschnitt je Szene und Merksatz', () => {
  require('../js/ton.js'); for (const id of FERTIGE) { const z = TON.clips[id]; if (!z && FERTIG[id].klasse <= 4) continue; assert.ok(z, `${id}: keine Aufnahme`); assert.strictEqual(z.length, FERTIG[id].clip.length + 1, id); z.forEach(([a, b], i) => assert.ok(b - a > .5 && b - a < 16 && (!i || a >= z[i - 1][1] - .001), `${id} Satz ${i + 1}: ${a}–${b}`)); assert.ok(fs.statSync(path.join(__dirname, `../ton/${id}.m4a`)).size > 2e4, id); }
});
