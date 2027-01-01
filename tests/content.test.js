const test = require('node:test');
const assert = require('node:assert');
require('../js/logic.js');
for (const f of ['mathe', 'content', 'lehrplan', 'kurse14', 'kurse56', 'kurse78', 'kurse910', 'generatoren', 'pics']) require(`../js/${f}.js`);
const L = globalThis.Logic, M = globalThis.Mathe, nah = (a, b, tol = 1e-6) => assert.ok(Math.abs(a - b) <= tol, `${a} ≠ ${b}`);
const zahl = x => M.parseValue(String(x).replace(/^\?/, '').replace(/ %$/, '%').replace(/[{}]/g, ''));

const all = COURSES.flatMap(c => c.lessons.flatMap((l, li) => l.tasks.map((t, ti) => ({ t, id: `${c.id}/${li + 1}/${ti + 1} ${t.type}` }))));
const combos = keys => keys.reduce((acc, k) => acc.flatMap(o => [{ ...o, [k]: false }, { ...o, [k]: true }]), [{}]);
const inputsOf = e => [...new Set([e].flat(9).filter(x => /^[A-Z]$/.test(x)))];

const solve = {
  choice: t => assert.ok(t.options[t.answer] && new Set(t.options).size === t.options.length),
  number: t => assert.ok(Number.isFinite(t.answer)),
  fraction: t => {
    assert.ok(t.target > 0 && t.target <= t.parts);
    if (t.ref) assert.strictEqual(t.ref[0] / t.ref[1], t.target / t.parts);
  },
  line: t => assert.ok(t.answer >= 0 && t.answer <= t.steps && t.answer !== (t.start || 0)),
  angle: t => {
    assert.ok(t.lo <= t.solution && t.solution <= t.hi && t.solution % 5 === 0);
    assert.ok(20 < t.lo || t.lo === 5);
  },
  hundred: t => assert.ok(t.target > 0 && t.target <= 100),
  mirror: t => {
    const all = [...t.cells, ...L.mirrorCells(t)].map(String);
    assert.strictEqual(new Set(all).size, all.length, 'Muster überlappt sich');
    const left = t.cells.every(([x, y]) => t.sym === 'h' ? y < t.h / 2 : t.sym === 'vh' ? x < t.w / 2 && y < t.h / 2 : x < t.w / 2);
    assert.ok(left && t.cells.every(([x, y]) => x >= 0 && y >= 0 && y < t.h));
  },
  pick: t => {
    assert.ok(t.answer.length > 0 && t.answer.every(n => n >= 1 && n <= t.n));
    assert.ok(!L.checkPick(t.answer, t.answer.slice(1)).ok && L.checkPick(t.answer, t.answer).ok);
  },
  stacks: t => {
    assert.ok(L.checkStacks(t.goal, t.solution).ok && !L.checkStacks(t.goal, t.start).ok);
    const sum = a => a.reduce((x, y) => x + y, 0);
    if (t.goal.level) assert.strictEqual(sum(t.start), sum(t.solution));
  },
  rect: t => {
    assert.ok(L.checkRect(t.goal, ...t.solution).ok);
    assert.ok(t.solution[0] <= 10 && t.solution[1] <= 8);
    assert.ok(!L.checkRect(t.goal, 2, 1).ok, 'Startzustand darf nicht schon richtig sein');
    if (t.goal.maxArea) for (let w = 1; w < t.goal.perim / 2; w++) assert.ok(w * (t.goal.perim / 2 - w) <= t.goal.maxArea);
  },
  wheel: t => {
    const sum = Object.values(t.goal).reduce((a, b) => a + b, 0);
    assert.ok(sum <= t.n);
    assert.ok(Object.keys(t.goal).every(c => t.colors.includes(c)));
  },
  balance: t => {
    assert.ok(L.solveBalance(t.s), 'nicht lösbar');
    const [a, b, c, d] = t.s, x = (d - b) / (a - c);
    assert.ok(Number.isInteger(x) && x > 0);
    assert.ok(t.why.includes(`${x}`), 'Erklärung nennt x nicht');
  },
  gates: t => {
    const ok = combos(inputsOf(t.expr)).filter(i => L.checkGate(t, i).ok);
    assert.ok(ok.length > 0, 'nicht lösbar');
    assert.ok(!L.checkGate(t, t.init || {}).ok, 'schon am Anfang gelöst');
  },
  robot: t => {
    assert.ok(t.solution.length <= t.max);
    assert.ok(L.runRobot(t, [...t.solution], t.solRepeat || 1).ok);
  },
  paare: t => { assert.ok(t.pairs.length >= 3); for (const i of [0, 1]) assert.strictEqual(new Set(t.pairs.map(p => p[i])).size, t.pairs.length, 'doppelter Eintrag'); },
  folge: t => assert.strictEqual(new Set(t.items).size, t.items.length),
  ort: t => { const o = { ...t }; for (const p of t.solution) assert.ok(Math.abs(M.LOCUS[t.k](p, o)) <= (t.tol || 5), `${p} liegt daneben`); },
  punkte: t => {
    for (const [x, y] of t.goal) assert.ok(x >= t.win[0] && x <= t.win[1] && y >= t.win[2] && y <= t.win[3], 'außerhalb des Fensters');
    if (t.fs) for (const [x, y] of t.goal) for (const f of t.fs) nah(M.FN[f.f](x, f.p), y);
  },
  graph: t => {
    assert.ok(!M.sameGraph(t.f, t.p, t.goal, t.win), 'schon am Anfang gelöst');
    for (const [k, , lo, hi, st] of t.sl) { const n = (t.goal[k] - lo) / st; assert.ok(t.goal[k] >= lo - 1e-9 && t.goal[k] <= hi + 1e-9, `${k} nicht einstellbar`); if (!t.fit) nah(n, Math.round(n)); }
    if (t.fit) { const r = M.regression(t.pts); nah(r.m, t.goal.m, .1); nah(r.b, t.goal.b, .25); }
    else if (t.pts) for (const [x, y] of t.pts) nah(M.FN[t.f](x, t.goal), y);
  },
  gerade: t => { const g = x => t.goal.m * x + t.goal.b; assert.ok([...Array(11)].map((_, i) => i - 5).filter(x => Number.isInteger(g(x)) && Math.abs(g(x)) <= 5).length >= 2, 'keine zwei Gitterpunkte'); },
  netz: t => assert.ok(M.isCubeNet([...t.given, ...t.solution])),
  box: t => { const [a, b, c] = t.solution; nah(a * b * c, t.goal.vol); if (t.goal.surf) nah(2 * (a * b + b * c + a * c), t.goal.surf); if (t.goal.cube) assert.ok(a === b && b === c); },
  bruchmal: t => assert.ok(t.a[0] < t.a[1] && t.b[0] < t.b[1]),
  streifen: t => assert.ok(t.goal > 0 && t.goal <= 100),
  malfeld: t => assert.strictEqual(t.cells.length, t.top.length * t.left.length),
  loesungen: t => { assert.strictEqual(new Set(t.answer).size, 2); assert.ok(t.answer.every(Number.isFinite)); },
  tabelle: t => {
    const ein = t.rows.flat().filter(c => String(c).startsWith('?')); assert.ok(ein.length && ein.every(c => Number.isFinite(zahl(c))));
    if (t.rows[0].at(-1) === 'gesamt') { // Vierfeldertafel: Zeilen und Spalten müssen aufgehen
      const w = t.rows.slice(1).map(r => r.slice(1).map(zahl)), n = w.length - 1, k = w[0].length - 1;
      w.forEach(r => nah(r.slice(0, k).reduce((a, b) => a + b), r[k])); for (let j = 0; j <= k; j++) nah(w.slice(0, n).reduce((a, r) => a + r[j], 0), w[n][j]);
    }
  },
  baum: t => {
    const geh = (kids, soll) => { const p = kids.map(k => zahl(k.p)); if (p.every(Number.isFinite)) { const s = p.reduce((a, b) => a + b); assert.ok(Math.abs(s - 1) < 1e-6 || soll === null || Math.abs(s - soll) < 1e-6, `Äste ergeben ${s}`); } kids.forEach((k, i) => k.kids && geh(k.kids, p[i])); };
    geh(t.tree, null);
  },
  ...require('./typen.js'),
  dial: t => { const g = t.goal || t.any; assert.ok(g.length === 2 && g.every(Number.isFinite)); if (t.goal) assert.ok(g[0] <= g[1] && !(t.start >= g[0] && t.start <= g[1])); }
};

for (const { t, id } of all) test(id, () => { assert.ok(t.q && t.hint && t.why); assert.ok(solve[t.type], 'kein Prüfer für diesen Typ'); assert.ok(t.q.length <= 130, `Frage zu lang (${t.q.length})`); assert.ok(t.hint.length <= 120 && t.why.length <= 200, 'Text zu lang'); solve[t.type](t); });

test('Roboter bleibt an Mauer und Rand stehen', () => {
  const t = { w: 2, h: 1, start: { x: 0, y: 0, dir: 1 }, goal: [1, 0], walls: [] };
  assert.ok(L.runRobot(t, ['F']).ok);
  assert.ok(L.runRobot(t, ['F', 'F']).crashed);
});
test('Zahlen mit Komma, Unsinn wird abgelehnt', () => {
  assert.strictEqual(L.parseNumber(' 2,5 '), 2.5);
  assert.strictEqual(L.parseNumber('−6'), -6);
  assert.strictEqual(L.parseNumber('abc'), null);
  assert.strictEqual(L.parseNumber(''), null);
});
test('Sterne', () => assert.deepStrictEqual([4, 2, 1, 0].map(n => L.stars(n, 4)), [3, 2, 1, 1]));
test('Jede Frage ohne eigene Grafik hat eine, und jede Grafik gehört zu einer Frage', () => {
  const ids = new Set(COURSES.flatMap(c => c.lessons.flatMap((l, li) => l.tasks.map((_, ti) => `${c.id}/${li + 1}/${ti + 1}`))));
  assert.deepStrictEqual(Object.keys(PICS).filter(k => !ids.has(k)), []);
  const ohne = COURSES.flatMap(c => c.lessons.flatMap((l, li) => l.tasks.flatMap((t, ti) => ['choice', 'number'].includes(t.type) && !t.sim && !t.pic && !PICS[`${c.id}/${li + 1}/${ti + 1}`] ? [`${c.id}/${li + 1}/${ti + 1}`] : [])));
  assert.deepStrictEqual(ohne, []);
});
test('Lehrplan: Jeder Kurs hat einen Eintrag, Grundlagen kommen vorher, Lektionen haben vier Aufgaben', () => {
  assert.deepStrictEqual(COURSES.map(c => c.id).sort(), Object.keys(LEHRPLAN).sort());
  for (const [id, p] of Object.entries(LEHRPLAN)) for (const v of p.vor) assert.ok(LEHRPLAN[v] && LEHRPLAN[v].l <= p.l && !LEHRPLAN[v].vor.includes(id), `${id} ← ${v}`);
  for (const [id, l] of Object.entries({ zahlen20: 0, mal2: 0, mal3: 1, mio: 1, flaeche: 2, dezimal: 2, symmetrie: 2, winkel: 2, teiler: 2, daten: 2, negativ: 3, gleichungen: 3, linear: 3, pythagoras: 4, trigo: 4, sinus: 4 })) assert.strictEqual(LEHRPLAN[id].l, l, id);
  for (const c of COURSES) for (const l of c.lessons) assert.strictEqual(l.tasks.length, 4, `${c.id}: ${l.title}`);
});
test('Generatoren liefern in jeder Stufe gültige Aufgaben', () => {
  for (const id in GEN) { assert.ok(LEHRPLAN[id], id); GEN[id].forEach((g, i) => { for (let n = 0; n < 60; n++) { const t = g(1 + n % 3, Math.random); try { assert.ok(t.q && t.hint && t.why && solve[t.type], 'unvollständig'); assert.ok(!/NaN|undefined|Infinity/.test(JSON.stringify(t)), 'Rechenfehler im Text'); assert.ok(t.q.length <= 130, 'Frage zu lang'); solve[t.type](t); } catch (e) { e.message = `${id} ${i}: ${e.message} · ${JSON.stringify(t).slice(0, 300)}`; throw e; } } }); }
});

// Jeder Kurs braucht ein Kursbild; ohne Eintrag zeigt die Kursauswahl eine leere Fläche.
test('Jeder Kurs hat ein Kursbild', () => {
  require('../js/kunst.js');
  for (const c of COURSES) {
    const bild = Kunst.ART[c.id];
    assert.ok(typeof bild === 'string' && bild.length > 40, `${c.id}: kein Kursbild in js/kunst.js`);
    assert.ok(!/undefined|NaN/.test(Kunst.art(c.id)), `${c.id}: Kursbild enthält undefined oder NaN`);
  }
});
