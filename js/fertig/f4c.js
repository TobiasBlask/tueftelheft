// Fertigkeiten Klasse 4: Flächen und Umfang, Körper, Pläne, Spiegeln, Muster
(() => {
  const { z, aus, mische, zahl, wahl, big, tab } = Werk, { T, C } = Bau;
  const NAMEN = ['Mia', 'Ben', 'Ali', 'Lena', 'Noah', 'Ida', 'Emil', 'Sara', 'Jonas', 'Nele', 'Tom', 'Elif'], AB = 'ABCDEFGHIJ', BUNT = ['blau', 'gelb', 'green', 'pink'];

  // ---------- Bilder im Kästchenfeld ----------
  const block = (x0, y0, b, h, c = 'blau') => { const o = []; for (let y = 0; y < h; y++) for (let x = 0; x < b; x++) o.push([x0 + x, y0 + y, c]); return o; };
  const feld = (w, h, zellen, x) => ({ k: 'raster', w, h, zellen, ...x });
  const rechteck = (b, h, c = 'blau') => feld(b + 2, h + 2, block(1, 1, b, h, c), { label: `Rechteck aus ${h} Reihen mit je ${b} Kästchen` });
  const reihe1 = (b, h) => feld(b + 2, h + 2, [...block(1, 1, b, 1, 'pink'), ...block(1, 2, b, h - 1)], { label: `Rechteck aus ${h} Reihen, die oberste Reihe ist pink` });
  const zwei = ([b1, h1], [b2, h2], c1 = 'blau', c2 = 'gelb') => feld(b1 + b2 + 3, Math.max(h1, h2) + 2, [...block(1, 1, b1, h1, c1), ...block(b1 + 2, 1, b2, h2, c2)], { dinge: [[(b1 + 1) / 2, 0, 'A'], [b1 + 2 + (b2 - 1) / 2, 0, 'B']], label: 'Figur A und Figur B im Kästchenfeld' });
  /** Rechteck aus h Reihen mit je b Kästchen, aus dem Kästchen fehlen: fehlt = [[x, y], …] von links oben gezählt. Mit c2 sind die fehlenden als Schatten zu sehen. */
  const luecke = (b, h, fehlt, c = 'blau', c2) => feld(b + 2, h + 2, block(1, 1, b, h, c).flatMap(e => fehlt.some(q => q[0] + 1 === e[0] && q[1] + 1 === e[1]) ? (c2 ? [[e[0], e[1], c2]] : []) : [e]), { label: 'Rechteck, aus dem Kästchen fehlen' });
  /** Figur aus ganzen und halben Kästchen. Zeilen von oben: # ganz, a ◢, b ◣, c ◤, d ◥, Punkt leer */
  const HALB = { a: [[0, 0], [1, 0], [1, 1]], b: [[0, 0], [1, 0], [0, 1]], c: [[0, 0], [0, 1], [1, 1]], d: [[0, 1], [1, 1], [1, 0]] };
  const schraeg = (zeilen, c = 'blau', c2 = c) => ({ k: 'figur', label: 'Figur aus ganzen und halben Kästchen', poly: zeilen.flatMap((zeile, i) => [...zeile].flatMap((t, x) => t === '.' ? [] : [[(HALB[t] || [[0, 0], [1, 0], [1, 1], [0, 1]]).map(([u, v]) => [x + 1 + u, zeilen.length - i + v]), HALB[t] ? c2 : c]])) });
  // figur füllt mit blassen Tönen: Blassgelb ist auf weißem und gelbem Grund kaum zu sehen, darum hier ohne gelb
  const HELL = ['blau', 'green', 'pink'];
  const dach = n => Array.from({ length: n }, (_, i) => '.'.repeat(n - 1 - i) + 'a' + '#'.repeat(2 * i) + 'b' + '.'.repeat(n - 1 - i));
  const SCHRAEG = {
    boot: k => ['d' + '#'.repeat(k) + 'c'],
    zelt: k => ['a' + '#'.repeat(k) + 'b', '#'.repeat(k + 2)],
    stein: k => ['a' + '#'.repeat(k) + 'b', 'd' + '#'.repeat(k) + 'c'],
    schief: (w, h) => Array.from({ length: h }, (_, i) => '.'.repeat(h - 1 - i) + 'a' + '#'.repeat(w - 1) + 'c' + '.'.repeat(i)),
    haus: (n, h) => [...dach(n), ...Array(h).fill('#'.repeat(2 * n))],
    spitze: n => [...dach(n), ...dach(n).reverse().map(e => e.replace(/a/g, 'd').replace(/b/g, 'c'))]
  };
  const recht = (a, b, la = '', lb = '', x) => ({ k: 'rects', ...(x?.glatt ? { plain: true } : {}), ...(x?.zaun ? { fence: true } : {}), list: [{ w: a, h: b, lw: la, lh: lb, ...(x?.mid ? { mid: x.mid } : {}) }] });

  // ---------- Vierecke im Gitter ----------
  const eck = (x, y, dx, dy) => [[[x, y], [x + dx * .5, y], [x + dx * .5, y + dy * .5], [x, y + dy * .5]], 'pink'];
  const vier = (pts, x) => ({ k: 'figur', label: x?.label || 'Viereck im Kästchengitter', poly: [[pts, x?.c || 'blau'], ...(x?.ecken || [])], ...(x?.lab ? { lab: x.lab } : {}), ...(x?.dash ? { dash: x.dash } : {}), ...(x?.nogrid ? { nogrid: true } : {}) });
  const rk = (a, b, x) => vier([[1, 1], [1 + a, 1], [1 + a, 1 + b], [1, 1 + b]], { label: a === b ? 'Quadrat im Kästchengitter' : 'Rechteck im Kästchengitter', ...x, ...(x?.winkel ? { ecken: [eck(1, 1, 1, 1), eck(1 + a, 1, -1, 1), eck(1 + a, 1 + b, -1, -1), eck(1, 1 + b, 1, -1)] } : {}) });
  const VIERECK = {
    rechteck: (a, b) => [[1, 1], [1 + a, 1], [1 + a, 1 + b], [1, 1 + b]],
    schief: (a, b) => [[1, 1], [1 + a, 1], [2 + a, 1 + b], [2, 1 + b]],
    trapez: (a, b) => [[1, 1], [1 + a, 1], [a, 1 + b], [2, 1 + b]],
    raute: (a, b) => [[1 + a, 1], [1 + 2 * a, 1 + b], [1 + a, 1 + 2 * b], [1, 1 + b]]
  };
  // Rechteck ohne Gitter mit Maßen an den Seiten: unten, links, oben, rechts
  const masse = (a, b, [u, l, o, re], c = 'blau') => ({ k: 'figur', nogrid: true, label: a === b ? 'Quadrat mit Seitenlängen' : 'Rechteck mit Seitenlängen', poly: [[[[2, 1], [2 + a, 1], [2 + a, 1 + b], [2, 1 + b]], c]], lab: [[2 + a / 2, .3, u], [1, 1 + b / 2, l], [2 + a / 2, 1.25 + b, o], [3 + a, 1 + b / 2, re]].filter(e => e[2]) });

  // ---------- Würfelgebäude, Baupläne, Ansichten ----------
  const bau = (plan, c) => ({ k: 'bau', plan, ...(c ? { c } : {}) });
  // beim Würfelzählen ist gleich, wo vorn ist: ohne die Beschriftung »vorn«
  const quader = (a, b, h, c) => ({ ...bau(Array.from({ length: b }, () => Array(a).fill(h)), c), vorn: false });
  const qd = (x, y, s, c) => [[[x, y], [x + s, y], [x + s, y + s], [x, y + s]], c];
  /** Bauplan: Zeilen von hinten nach vorn, vorn ist unten */
  const planbild = (plan, s = 1.5) => { const R = plan.length, poly = [], lab = []; plan.forEach((row, i) => row.forEach((n, j) => { poly.push(qd(j * s, (R - 1 - i) * s, s, 'gelb')); lab.push([(j + .5) * s, (R - .5 - i) * s, `${n}`]); })); lab.push([plan[0].length * s / 2, -.75, 'vorn']); return { k: 'figur', nogrid: true, label: `Bauplan, Reihen von hinten nach vorn: ${plan.map(r => r.join(' ')).join(', ')}`, poly, lab }; };
  /** Bauplan und daneben Ansichten: jede Ansicht ist eine Liste von Turmhöhen */
  const mitBildern = (plan, bilder, namen = ['A', 'B', 'C']) => { const p = planbild(plan, 1); let x0 = plan[0].length + 1.5; bilder.forEach((b, i) => { b.forEach((h, j) => { for (let q = 0; q < h; q++) p.poly.push(qd(x0 + j, q, 1, 'blau')); }); p.lab.push([x0 + b.length / 2, -.75, namen[i]]); x0 += b.length + 1; }); p.label = 'Bauplan und Ansichten des Gebäudes'; return p; };
  const summe = l => l.reduce((a, b) => a + b, 0), spalte = (plan, j) => plan.map(r => r[j]), und = l => l.length > 1 ? `${l.slice(0, -1).join(', ')} und ${l[l.length - 1]}` : `${l[0]}`;
  const vonVorn = plan => plan[0].map((_, j) => Math.max(...spalte(plan, j))), vonRechts = plan => [...plan].reverse().map(r => Math.max(...r));
  /** Gebäude, bei dem jeder Turm zu sehen ist: nach vorn und nach rechts wird es nie höher */
  const treppe = (r, Z, S, H, min = 0) => { const p = []; for (let y = 0; y < Z; y++) { p.push([]); for (let x = 0; x < S; x++) { const m = Math.min(y ? p[y - 1][x] : H, x ? p[y][x - 1] : H); p[y].push(x + y ? Math.max(min, m - z(r, 0, 1)) : H); } } return p; };
  const frei = (r, Z, S, H) => Array.from({ length: Z }, () => Array.from({ length: S }, () => z(r, 1, H)));

  // ---------- Netze ----------
  const NETZE = [...[[0, 0], [0, 1], [0, 2], [0, 3], [1, 1], [1, 2]].map(([o, u]) => [[0, 1], [1, 1], [2, 1], [3, 1], [o, 0], [u, 2]]), ...[1, 2, 3].map(u => [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [u, 2]]), [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]], [[0, 0], [1, 0], [2, 0], [2, 1], [3, 1], [4, 1]]];
  const KREUZ = NETZE[4], FALSCH6 = [[[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]], [[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [1, 0]], [[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [3, 0]], [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [2, 1]], [[0, 1], [1, 1], [2, 1], [3, 1], [1, 0], [2, 0]]];
  const wende = (n, t) => { let m = n.map(([x, y]) => t & 2 ? [y, x] : [x, y]); if (t & 1) { const w = Math.max(...m.map(c => c[0])); m = m.map(([x, y]) => [w - x, y]); } return m; };
  const netzbild = (n, namen, bunt = []) => { const h = Math.max(...n.map(c => c[1])); return { k: 'figur', nogrid: true, label: `Netz aus ${n.length} Quadraten`, poly: n.map(([x, y], i) => [[[2 * x, 2 * (h - y)], [2 * x + 2, 2 * (h - y)], [2 * x + 2, 2 * (h - y) + 2], [2 * x, 2 * (h - y) + 2]], bunt.includes(i) ? 'pink' : 'gelb']), ...(namen ? { lab: n.map(([x, y], i) => [2 * x + 1, 2 * (h - y) + 1, namen[i]]).filter(e => e[2]) } : {}) }; };
  const nachbar = (a, b) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) === 1;
  const FLAECHEN = ['links', 'vorn', 'rechts', 'hinten', 'boden', 'deckel'], GEGEN = { links: 'rechts', rechts: 'links', vorn: 'hinten', hinten: 'vorn', boden: 'deckel', deckel: 'boden' }, KLEBT = { boden: ['vorn'], deckel: ['vorn'], links: ['vorn'], vorn: ['links', 'rechts', 'boden', 'deckel'], rechts: ['vorn', 'hinten'], hinten: ['rechts'] };
  /** Netz eines Quaders: a lang, b breit, c hoch. x: { farbe: { vorn: 'pink' }, namen: { vorn: 'A' }, ohne: 'deckel', deckel: andere Länge } */
  const quadernetz = (a, b, c, x = {}) => { const F = { links: [0, b, b, c], vorn: [b, b, a, c], rechts: [a + b, b, b, c], hinten: [a + 2 * b, b, a, c], boden: [b, 0, a, b], deckel: [b, b + c, x.deckel || a, b] }, poly = [], lab = []; for (const n of FLAECHEN) { if (x.ohne === n) continue; const [px, py, w, h] = F[n]; poly.push([[[px, py], [px + w, py], [px + w, py + h], [px, py + h]], x.farbe?.[n] || 'gelb']); if (x.namen?.[n]) lab.push([px + w / 2, py + h / 2, x.namen[n]]); } return { k: 'figur', nogrid: true, label: 'Netz eines Quaders', poly, ...(lab.length ? { lab } : {}) }; };
  const PAARE = { farbe: { boden: 'pink', deckel: 'pink', links: 'blau', rechts: 'blau' } };

  // ---------- Pläne ----------
  const ort = (x, y) => AB[x] + (y + 1);
  const DING = { haus: ['Das Haus', 'steht', 'dem Haus'], baum: ['Der Baum', 'steht', 'dem Baum'], schatz: ['Der Schatz', 'liegt', 'dem Schatz'], stern: ['Der Stern', 'liegt', 'dem Stern'], apfel: ['Der Apfel', 'liegt', 'dem Apfel'], ball: ['Der Ball', 'liegt', 'dem Ball'], fisch: ['Der Fisch', 'liegt', 'dem Fisch'] };
  const klein = t => t[0].toLowerCase() + t.slice(1);
  const karte = (w, h, dinge, x) => ({ k: 'raster', w, h, namen: true, dinge, ...x });
  /** n verschiedene Felder im Plan */
  const felder = (r, w, h, n) => mische(r, Array.from({ length: w * h }, (_, i) => [i % w, Math.floor(i / w)])).slice(0, n);
  const KARTE1 = [[1, 2, 'haus', 'pink'], [3, 1, 'schatz'], [4, 3, 'baum', 'green']], KARTE2 = [[0, 0, 'haus', 'pink'], [3, 2, 'schatz'], [1, 3, 'baum', 'green']];

  // ---------- Spiegeln ----------
  /** zusammenhängende Figur aus n Kästchen in einem Feld b × h */
  const figur = (r, b, h, n) => { const f = [[z(r, 0, b - 1), z(r, 0, h - 1)]]; for (let i = 0; f.length < n && i < 200; i++) { const [x, y] = aus(r, f), [dx, dy] = aus(r, [[1, 0], [-1, 0], [0, 1], [0, -1]]), c = [x + dx, y + dy]; if (c[0] >= 0 && c[0] < b && c[1] >= 0 && c[1] < h && !f.some(q => q[0] === c[0] && q[1] === c[1])) f.push(c); } return f; };
  /** die Gestalt einer Figur ohne ihre Lage: Zwei Figuren mit gleicher Gestalt sind nur verschoben */
  const gestalt = f => { const x0 = Math.min(...f.map(c => c[0])), y0 = Math.min(...f.map(c => c[1])); return f.map(c => `${c[0] - x0},${c[1] - y0}`).sort().join(' '); };
  const farbig = (f, c) => f.map(([x, y]) => [x, y, c]);
  const SP1 = [[1, 0], [1, 1], [2, 1]], SP1B = [[4, 0], [4, 1], [3, 1]], ACHSE = { achse: ['v', 3] };

  // ---------- Muster ----------
  const FORM = { kreis: ['Kreis', 'Kreise'], dreieck: ['Dreieck', 'Dreiecke'], quadrat: ['Quadrat', 'Quadrate'], stern: ['Stern', 'Sterne'], sechseck: ['Sechseck', 'Sechsecke'] };
  const PFEIL = [[0, 'Pfeil nach rechts'], [180, 'Pfeil nach links'], [-90, 'Pfeil nach oben'], [90, 'Pfeil nach unten']];
  const stein = e => ({ f: e.f, c: e.c, ...(e.d ? { d: e.d } : {}) });
  /** drei Formen mit Farbe und Namen, dazu eine, die nicht vorkommt */
  const formen = r => { const farben = mische(r, ['blau', 'gelb', 'pink', 'green', 'orange', 'lila']); return mische(r, Object.keys(FORM)).map((f, i) => ({ f, c: farben[i], name: FORM[f][0], viele: FORM[f][1] })); };
  const band = (unit, n, luecke) => ({ k: 'formen', list: Array.from({ length: n }, (_, i) => i === luecke ? { f: 'frage' } : stein(unit[i % unit.length])) });
  const K = v => Math.round(v * 100) / 100;
  const PARKETT = {
    quadrat: (a, b) => { const o = []; for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) o.push(qd(2 * i, 2 * j, 2, (i + j) % 2 ? b : a)); return o; },
    rechteck: (a, b) => { const o = []; for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) o.push([[[3 * i, 1.5 * j], [3 * i + 3, 1.5 * j], [3 * i + 3, 1.5 * j + 1.5], [3 * i, 1.5 * j + 1.5]], (i + j) % 2 ? b : a]); return o; },
    // zwei Reihen, die zweite um ein halbes Dreieck versetzt: Der Rand ist gerade, keine Kerbe sieht wie eine Lücke aus
    dreieck: (a, b) => { const o = []; for (let j = 0; j < 2; j++) for (let i = 0; i < 3; i++) { const x = 3 * i + 1.5 * j, y = 2.5 * j; o.push([[[x, y], [x + 3, y], [x + 1.5, y + 2.5]], a], [[[x + 1.5, y + 2.5], [x + 4.5, y + 2.5], [x + 3, y]], b]); } return o; },
    sechseck: (a, b) => { const o = []; for (let j = 0; j < 2; j++) for (let i = 0; i < 3; i++) { const cx = 2 + 3 * i, cy = 1.7 + 3.4 * j + (i % 2 ? 1.7 : 0); o.push([[[cx - 2, cy], [cx - 1, cy + 1.7], [cx + 1, cy + 1.7], [cx + 2, cy], [cx + 1, cy - 1.7], [cx - 1, cy - 1.7]].map(p => p.map(K)), (i + j) % 2 ? b : a]); } return o; },
    kreis: (a, b) => { const o = []; for (let j = 0; j < 2; j++) for (let i = 0; i < 3; i++) o.push([Array.from({ length: 24 }, (_, q) => [K(1.5 + 3 * i + 1.5 * Math.cos(q * Math.PI / 12)), K(1.5 + 3 * j + 1.5 * Math.sin(q * Math.PI / 12))]), (i + j) % 2 ? b : a]); return o; },
    achteck: (a, b) => { const o = []; for (let j = 0; j < 2; j++) for (let i = 0; i < 3; i++) { const x = 3 * i, y = 3 * j; o.push([[[x + .9, y], [x + 2.1, y], [x + 3, y + .9], [x + 3, y + 2.1], [x + 2.1, y + 3], [x + .9, y + 3], [x, y + 2.1], [x, y + .9]].map(p => p.map(K)), (i + j) % 2 ? b : a]); } return o; }
  };
  const VIELE = { quadrat: 'Quadraten', rechteck: 'Rechtecken', dreieck: 'Dreiecken', sechseck: 'Sechsecken', kreis: 'Kreisen', achteck: 'Achtecken' };
  // ohne gelb: Ein blassgelbes Teil sähe auf gelbem Grund wie eine Lücke aus
  const parkett = (f, a = 'blau', b = 'green') => ({ k: 'figur', nogrid: true, label: `Fläche, ausgelegt mit ${VIELE[f]}`, poly: PARKETT[f](a, b) });
  // [Name, passt lückenlos?, Begründung]
  const LEGEFORM = { quadrat: ['Quadrat', true, 'Quadrate passen Seite an Seite wie die Kästchen im Heft. Es bleibt keine Lücke.'], rechteck: ['Rechteck', true, 'Rechtecke passen Seite an Seite wie die Steine einer Mauer. Es bleibt keine Lücke.'], dreieck: ['Dreieck', true, 'Dreiecke passen zusammen: eines mit der Spitze nach oben, das nächste nach unten.'], sechseck: ['Sechseck', true, 'Sechsecke passen lückenlos zusammen, so wie die Waben der Bienen.'], kreis: ['Kreis', false, 'Kreise sind rund. Zwischen ihnen bleiben immer kleine Flecken frei.'], achteck: ['Achteck', false, 'Achtecke passen nicht ganz zusammen. Zwischen vier Achtecken bleibt ein kleines Quadrat frei.'], stern: ['Stern', false, 'Zwischen den Zacken der Sterne bleiben immer Flecken frei.'], oval: ['Oval', false, 'Ovale sind rund. Zwischen ihnen bleiben immer kleine Flecken frei.'] };
  const baustein = (unit, n, w, h) => { const o = []; for (let k = 0; k < n; k++) for (const [x, y] of k % 2 && w < 0 ? unit.map(([a, b]) => [-w - 1 - a, b]) : unit) o.push([k * Math.abs(w) + x, y]); return o; };

  // =====================================================================
  // Lektion 1: Rechtecke – Fläche und Umfang
  // =====================================================================
  const KERBE = [[2, 0], [2, 1]], HAUS = ['.ab.', 'a##b', '####'];
  // geo3.flaeche legt schon aus, rechnet Reihen mal Kästchen und zerlegt in zwei Rechtecke. Hier kommt dazu: der Name Flächeninhalt, Ergänzen, halbe Kästchen, vom Flächeninhalt zurück zum Rechteck.
  Fertig('geo4.flaeche', {
    merk: 'Flächeninhalt heißt: So viele Kästchen passen hinein. Fehlt ein Stück, ergänze und zieh es ab.',
    clip: [
      ['Du kennst schon: 3 Reihen mit je 5 sind 15 Kästchen.', reihe1(5, 3)],
      ['Diese Zahl heißt Flächeninhalt. Die gleich großen Kästchen sind Einheitsquadrate.', rechteck(5, 3)],
      ['Jetzt fehlt oben ein Stück. Musst du alle Kästchen neu zählen?', luecke(5, 3, KERBE)],
      ['Nein. Ergänze in Gedanken zum Rechteck: 15. Es fehlen 2. Was rechnest du?', luecke(5, 3, KERBE, 'blau', 'grau'), { frage: ['15 − 2', '15 + 2'], ok: 0 }],
      ['15 − 2 = 13. Der Flächeninhalt der Figur ist 13 Kästchen.', big('15 − 2 = 13')],
      ['Fehlt ein Stück, dann ergänze zum Rechteck und zieh das Fehlende ab.', luecke(5, 3, KERBE, 'blau', 'grau')]
    ],
    zeig: [
      // ohne Farbwörter: Die hellen Füllfarben von figur sind auf manchen Bildschirmen kaum zu unterscheiden. Darum je ein eigenes Bild für die ganzen und für die halben Kästchen.
      ['Diese Figur hat schräge Seiten. Wie viele Kästchen passen hinein?', schraeg(HAUS)],
      ['Zähle zuerst nur die ganzen Kästchen: Es sind 6.', { ...schraeg(['....', '.##.', '####']), label: 'Nur die 6 ganzen Kästchen der Figur' }],
      ['An den schrägen Seiten liegen halbe Kästchen: Es sind 4 halbe.', { ...schraeg(['.ab.', 'a..b', '....']), label: 'Nur die 4 halben Kästchen der Figur' }],
      ['Zwei halbe Kästchen ergeben ein ganzes. 4 halbe sind also 2 ganze.', { k: 'figur', label: 'Zwei halbe Kästchen ergeben ein ganzes Kästchen', poly: [[[[1, 1], [2, 1], [1, 2]], 'blau'], [[[3, 2], [4, 2], [4, 1]], 'blau'], [[[5, 1], [6, 1], [5, 2]], 'blau'], [[[5, 2], [6, 2], [6, 1]], 'blau']], lab: [[2.5, 1.5, '+'], [4.5, 1.5, '=']] }],
      ['6 + 2 = 8. Der Flächeninhalt der Figur ist 8 Kästchen.', big('6 + 2 = 8')]
    ],
    anders: [
      ['Statt zu ergänzen, kannst du eine Figur auch zerlegen: hier in drei Rechtecke.', feld(7, 5, [...block(1, 1, 2, 3, 'blau'), ...block(4, 1, 2, 3, 'gelb'), [3, 3, 'pink']], { label: 'Figur aus drei Rechtecken: blau, gelb und pink' })],
      ['Blau: 3 Reihen mit je 2 sind 6 Kästchen. Gelb: auch 6. Pink: 1 Kästchen.', feld(7, 5, [...block(1, 1, 2, 3, 'blau'), ...block(4, 1, 2, 3, 'gelb'), [3, 3, 'pink']], { label: 'Figur aus drei Rechtecken: blau, gelb und pink' })],
      ['6 + 6 + 1 = 13. Ergänzen führt zum selben Flächeninhalt: 15 − 2 = 13.', big(['6 + 6 + 1 = 13', '15 − 2 = 13'])]
    ],
    gen: [
      (s, r) => { // Ergänzen: Rechteck, aus dem ein Stück fehlt
        const b = z(r, ...[[4, 6], [4, 6], [5, 7]][s - 1]), h = z(r, ...[[3, 3], [3, 4], [4, 5]][s - 1]), N = b * h; let fehlt, rest = '';
        if (s === 1) { const p = z(r, 1, Math.min(2, b - 2)); fehlt = block(z(r, 1, b - p - 1), 0, p, z(r, 1, 2)); }
        else if (s === 2) { const p = z(r, 1, b - 2), t = z(r, 1, h - 2); fehlt = block(z(r, 1, b - p - 1), z(r, 1, h - t - 1), p, t); }
        else { const [p1, t1, p2, t2] = [0, 0, 0, 0].map(() => z(r, 1, 2)), quer = r() < .5; fehlt = [...block(quer ? b - p1 : 0, 0, p1, t1), ...block(quer ? 0 : b - p2, h - t2, p2, t2)]; rest = `${p1 * t1} + ${p2 * t2} = `; }
        const m = fehlt.length, f = N - m;
        return zahl(['Aus dem Rechteck fehlt oben ein Stück. Wie groß ist der Flächeninhalt der farbigen Figur?', 'Das Rechteck hat ein Loch. Wie groß ist der Flächeninhalt der farbigen Figur?', 'An zwei Ecken fehlt ein Stück vom Rechteck. Wie groß ist der Flächeninhalt der farbigen Figur?'][s - 1], f, 'Kästchen', 'Ergänze die Figur in Gedanken zum Rechteck. Wie viele Kästchen hätte es? Wie viele fehlen?', `Das ganze Rechteck hätte ${h} · ${b} = ${N} Kästchen. ${m === 1 ? 'Es fehlt 1' : `Es fehlen ${rest}${m}`}. ${N} − ${m} = ${f}: Der Flächeninhalt ist ${f} Kästchen.`, luecke(b, h, fehlt, aus(r, BUNT)), {
          fallen: [[N, 'schritt', 'Das ist das ganze Rechteck. Die fehlenden Kästchen musst du noch abziehen.'], [m, 'schritt', 'So viele Kästchen fehlen. Gefragt ist die farbige Figur.'], [N + m, 'operation', 'Die fehlenden Kästchen gehören nicht dazu. Zieh sie ab, statt sie dazuzuzählen.']],
          schritte: [['Wie viele Kästchen hätte das ganze Rechteck?', N], ['Wie viele Kästchen fehlen?', m], ['Wie groß ist der Flächeninhalt der Figur?', f]]
        });
      },
      (s, r) => { // halbe Kästchen: zwei ergeben ein ganzes
        const zeilen = aus(r, [
          [...[2, 3, 4, 5].map(k => SCHRAEG.boot(k)), ...[1, 2, 3].map(k => SCHRAEG.zelt(k)), ...[3, 4, 5].map(w => SCHRAEG.schief(w, 1))],
          [SCHRAEG.haus(2, 1), SCHRAEG.haus(2, 2), ...[2, 3, 4].map(w => SCHRAEG.schief(w, 2)), ...[1, 2, 3, 4].map(k => SCHRAEG.stein(k))],
          [SCHRAEG.haus(3, 1), SCHRAEG.haus(3, 2), SCHRAEG.haus(2, 3), SCHRAEG.spitze(2), SCHRAEG.schief(3, 3), SCHRAEG.schief(4, 3)]
        ][s - 1]), alle = zeilen.join(''), g = alle.split('#').length - 1, k = alle.replace(/[#.]/g, '').length, f = g + k / 2, c = aus(r, HELL);
        return zahl(s === 3 ? 'Wie groß ist der Flächeninhalt der Figur? Achte auf die halben Kästchen.' : 'Wie groß ist der Flächeninhalt der Figur? Zwei halbe Kästchen ergeben ein ganzes.', f, 'Kästchen', 'Zähle zuerst die ganzen Kästchen. Zähle dann die halben: Immer zwei ergeben ein ganzes.', `Ganze Kästchen: ${g}. Halbe Kästchen: ${k}, ${k === 2 ? 'das ist 1 ganzes' : `das sind ${k / 2} ganze`}. Zusammen: ${g} + ${k / 2} = ${f} Kästchen.`, schraeg(zeilen, c, s === 1 ? aus(r, HELL.filter(x => x !== c)) : c), {
          fallen: [[g + k, 'regel', 'Du hast jedes halbe Kästchen als ganzes gezählt. Erst zwei halbe ergeben ein ganzes.'], [g, 'schritt', 'Das sind nur die ganzen Kästchen. Die halben gehören auch zur Figur.'], [zeilen.length * zeilen[0].length, 'ablesen', 'Du hast das ganze Rechteck außen herum gezählt. Die leeren Ecken gehören nicht zur Figur.']],
          schritte: [['Wie viele ganze Kästchen hat die Figur?', g], ['Wie viele ganze Kästchen ergeben die halben zusammen?', k / 2], ['Wie groß ist der Flächeninhalt der Figur?', f]]
        });
      },
      (s, r) => { // vergleichen: Figur mit Lücke gegen Rechteck
        const b = z(r, 3, 4), h = z(r, 3, s === 1 ? 3 : 4), N = b * h, t = z(r, 1, s === 3 ? h - 2 : 2), p = s === 3 ? z(r, 1, b - 2) : 1;
        const fehlt = s === 1 ? block(aus(r, [0, b - 1]), 0, 1, t) : s === 2 ? block(z(r, 1, b - 2), 0, 1, t) : block(z(r, 1, b - p - 1), z(r, 1, h - t - 1), p, t), m = fehlt.length, fa = N - m;
        // das Rechteck daneben: gleich groß oder knapp daneben, aber nie mit demselben Umriss
        const kand = []; for (let b2 = 2; b2 <= 7 - b; b2++) for (let h2 = 2; h2 <= 5; h2++) if (Math.abs(b2 * h2 - fa) < 3 && !(b2 === b && h2 === h)) kand.push([b2, h2]);
        const gleich = kand.filter(k => k[0] * k[1] === fa), [b2, h2] = gleich.length && r() < .35 ? aus(r, gleich) : aus(r, kand.length > gleich.length ? kand.filter(k => k[0] * k[1] !== fa) : kand), fb = b2 * h2, [c1, c2] = mische(r, BUNT);
        const L = { w: b, f: fa, zellen: (x0, c) => block(x0, 1, b, h, c).filter(e => !fehlt.some(q => q[0] + x0 === e[0] && q[1] + 1 === e[1])), satz: `${h} · ${b} = ${N}, davon ${m === 1 ? 'fehlt' : 'fehlen'} ${m}: ${fa} Kästchen` }, R = { w: b2, f: fb, zellen: (x0, c) => block(x0, 1, b2, h2, c), satz: `${h2} · ${b2} = ${fb} Kästchen` }, [A, B] = r() < .5 ? [L, R] : [R, L];
        const G = 'Beide sind gleich groß', richtig = fa === fb ? G : A.f > B.f ? 'Figur A' : 'Figur B';
        const falsch = fa === fb ? ['A', 'B'].map(n => [`Figur ${n}`, 'ablesen', 'Die Form täuscht. Zähle die Kästchen in beiden Figuren genau nach.']) : [[A.f > B.f ? 'Figur B' : 'Figur A', 'ablesen', 'Zähle die Kästchen in beiden Figuren noch einmal genau nach.'], [G, 'ablesen', 'Zähle die Kästchen in beiden Figuren nach. Sind es wirklich gleich viele?']];
        return wahl(r, 'Welche Figur hat den größeren Flächeninhalt?', richtig, falsch, 'Bestimme beide Flächeninhalte. Ergänze die Figur mit der Lücke zuerst zum Rechteck.', `Figur A: ${A.satz}. Figur B: ${B.satz}. ${fa === fb ? 'Beide haben denselben Flächeninhalt, obwohl sie verschieden aussehen.' : `Figur ${A.f > B.f ? 'A' : 'B'} hat den größeren Flächeninhalt.`}`,
          feld(A.w + B.w + 3, Math.max(h, h2) + 2, [...A.zellen(1, c1), ...B.zellen(A.w + 2, c2)], { dinge: [[(A.w + 1) / 2, 0, 'A'], [A.w + 2 + (B.w - 1) / 2, 0, 'B']], label: 'Figur A und Figur B im Kästchenfeld' }));
      },
      (s, r) => { // vom Flächeninhalt zurück zum Rechteck
        if (s === 3 && r() < .4) { const b = z(r, 2, 4), h = z(r, 2, 3), f = b * h; return T('male', 'Verdopple den Flächeninhalt: Male so viele Kästchen an, wie schon blau sind.', 'Zähle zuerst die blauen Kästchen. Genauso viele malst du an.', `Blau sind ${f} Kästchen. Mit ${f} weiteren sind es ${2 * f}. Für den Flächeninhalt zählt nur die Anzahl der Kästchen, nicht die Form.`, { w: b + 3, h: h + 3, zellen: block(1, 1, b, h), anzahl: f, c: 'gelb' }); }
        const [f, w, h, quadrat] = aus(r, [[[6, 3, 2], [8, 4, 2], [10, 5, 2], [12, 4, 3], [14, 7, 2], [15, 5, 3]], [[16, 4, 4, 1], [9, 3, 3, 1], [25, 5, 5, 1], [18, 6, 3], [20, 5, 4], [24, 6, 4], [21, 7, 3]], [[36, 6, 6, 1], [28, 7, 4], [35, 7, 5], [42, 7, 6], [48, 8, 6], [40, 8, 5], [56, 8, 7], [30, 6, 5], [49, 7, 7, 1], [64, 8, 8, 1]]][s - 1]);
        return quadrat ? T('rect', `Zieh ein Quadrat mit dem Flächeninhalt ${f} Kästchen.`, 'Bei einem Quadrat sind alle Seiten gleich lang. Welche Zahl mal sich selbst passt?', `${w} lang und ${h} breit: ${h} · ${w} = ${f} Kästchen. Alle Seiten sind gleich lang, also ist es ein Quadrat.`, { goal: { area: f, square: true }, solution: [w, h] })
          : T('rect', `Zieh ein Rechteck mit dem Flächeninhalt ${f} Kästchen.`, `Suche eine Malaufgabe mit dem Ergebnis ${f}: Reihen mal Kästchen in einer Reihe.`, `Zum Beispiel ${w} lang und ${h} breit: ${h} · ${w} = ${f} Kästchen. Auch andere Rechtecke mit ${f} Kästchen sind richtig.`, { goal: { area: f }, solution: [w, h] });
      }
    ]
  });

  const LAGEN = [ // [Satz, Umfang?, Stufe]
    ['baut einen Zaun um das Beet', true, 1], ['legt einen Teppich ins Zimmer', false, 1], ['läuft einmal um den Sportplatz', true, 1], ['legt Fliesen auf den Boden', false, 1], ['spannt eine Schnur rund um das Beet', true, 1], ['sät Rasen auf dem ganzen Platz', false, 1],
    ['klebt eine Borte rund um das Bild', true, 2], ['streicht eine Wand', false, 2], ['baut einen Rahmen für ein Poster', true, 2], ['deckt das ganze Beet mit einem Netz ab', false, 2], ['hängt eine Lichterkette rund um das Fenster', true, 2], ['beklebt die Tischplatte mit Folie', false, 2]
  ];
  const RAND = [['Zaun um ein Beet', 'Ein Zaun läuft nur am Rand entlang. Dafür brauchst du den Umfang.'], ['Rahmen um ein Bild', 'Ein Rahmen läuft nur am Rand entlang. Dafür brauchst du den Umfang.'], ['Runde um den Sportplatz', 'Eine Runde führt nur am Rand entlang. Das ist der Umfang.'], ['Borte um eine Decke', 'Eine Borte läuft nur am Rand entlang. Dafür brauchst du den Umfang.']];
  const INNEN = [['Teppich für ein Zimmer', 'Ein Teppich bedeckt die ganze Fläche. Dafür brauchst du den Flächeninhalt.'], ['Fliesen für den Boden', 'Fliesen bedecken die ganze Fläche. Dafür brauchst du den Flächeninhalt.'], ['Farbe für eine Wand', 'Farbe bedeckt die ganze Fläche. Dafür brauchst du den Flächeninhalt.'], ['Rasen für den Platz', 'Rasen bedeckt die ganze Fläche. Dafür brauchst du den Flächeninhalt.']];

  Fertig('geo4.umfang', {
    merk: 'Umfang ist der Weg außen herum. Flächeninhalt ist, was innen hineinpasst. Zaun oder Erde?',
    clip: [
      ['Ein Beet bekommt einen Zaun und Erde. Was misst du wofür?', recht(5, 3, '5 m', '3 m')],
      ['Der Zaun läuft einmal außen herum. Diese Länge heißt Umfang.', recht(5, 3, '5 m', '3 m', { zaun: true })],
      ['Alle vier Seiten zusammen: 5 + 3 + 5 + 3 = 16. Der Umfang ist 16 m.', big('5 + 3 + 5 + 3 = 16')],
      ['Die Erde liegt innen auf dem Beet. Ist das auch der Umfang?', recht(5, 3, '5 m', '3 m'), { frage: ['Ja', 'Nein'], ok: 1 }],
      ['Nein. Was innen hineinpasst, ist der Flächeninhalt: 3 Reihen mit je 5 Kästchen.', rechteck(5, 3, 'green')],
      ['Der Zaun außen ist der Umfang. Die Erde innen ist der Flächeninhalt.', big(['Zaun: Umfang', 'Erde: Flächeninhalt'])]
    ],
    zeig: [
      ['Beide Figuren haben 12 Kästchen. Ihr Flächeninhalt ist also gleich.', zwei([3, 4], [2, 6])],
      ['Umfang von A: einmal außen herum sind es 3 + 4 + 3 + 4 = 14 Kästchenlängen.', big('3 + 4 + 3 + 4 = 14')],
      ['Umfang von B: einmal außen herum sind es 2 + 6 + 2 + 6 = 16 Kästchenlängen.', big('2 + 6 + 2 + 6 = 16')],
      ['Warum hat B mehr Rand? In A liegen 2 Kästchen in der Mitte, ohne Rand. In B liegt jedes Kästchen am Rand.', feld(8, 8, [...block(1, 1, 3, 4).map(c => c[0] === 2 && c[1] > 1 && c[1] < 4 ? [c[0], c[1], 'pink'] : c), ...block(5, 1, 2, 6, 'gelb')], { dinge: [[2, 0, 'A'], [5.5, 0, 'B']], label: 'Figur A mit 2 pinken Kästchen in der Mitte, Figur B ohne Kästchen in der Mitte' })],
      ['Gleicher Flächeninhalt, aber verschiedener Umfang. Bestimme beides immer getrennt.', big(['A: Umfang 14', 'B: Umfang 16'])]
    ],
    anders: [
      ['Lege eine Schnur um die Figur. Die Länge der Schnur ist der Umfang.', recht(4, 3, '', '', { zaun: true })],
      ['Lege die Figur mit Plättchen aus. Die Zahl der Plättchen ist der Flächeninhalt.', rechteck(4, 3, 'gelb')],
      ['Schnur oder Plättchen? So weißt du immer, was gefragt ist.', big(['Schnur: Umfang', 'Plättchen: Flächeninhalt'])]
    ],
    gen: [
      (s, r) => { // Zaun oder Teppich?
        if (s < 3) { const [satz, um] = aus(r, LAGEN.filter(l => l[2] === s)); return wahl(r, `${aus(r, NAMEN)} ${satz}. Was wird dafür gemessen?`, um ? 'Der Umfang' : 'Der Flächeninhalt', [um ? ['Der Flächeninhalt', 'begriff', 'Der Flächeninhalt sagt, was innen hineinpasst. Hier geht es nur um den Rand außen herum.'] : ['Der Umfang', 'begriff', 'Der Umfang ist nur der Rand außen herum. Hier wird die ganze Fläche bedeckt.']], 'Geht es um den Rand außen herum oder um alles, was innen liegt?', um ? 'Es geht nur um den Rand: einmal außen herum. Diese Länge ist der Umfang.' : 'Die ganze Fläche wird bedeckt. Wie viel innen hineinpasst, sagt der Flächeninhalt.'); }
        const um = r() < .5, gut = aus(r, um ? RAND : INNEN), andere = mische(r, um ? INNEN : RAND).slice(0, 2);
        return wahl(r, um ? 'Wofür brauchst du den Umfang?' : 'Wofür brauchst du den Flächeninhalt?', gut[0], andere.map(a => [a[0], 'begriff', a[1]]), um ? 'Der Umfang ist der Weg außen herum. Was läuft nur am Rand entlang?' : 'Der Flächeninhalt sagt, was innen hineinpasst. Was bedeckt die ganze Fläche?', gut[1]);
      },
      (s, r) => { // Rechteck im Gitter: Umfang oder Flächeninhalt bestimmen
        const b = z(r, ...[[3, 5], [4, 7], [5, 8]][s - 1]), h = z(r, ...[[2, 3], [2, 4], [3, 6]][s - 1]), u = 2 * (b + h), f = b * h, wer = aus(r, NAMEN), pic = rechteck(b, h, aus(r, BUNT));
        if (r() < .6) return zahl(s === 1 ? 'Ein Kästchen ist 1 cm lang. Wie lang ist der Umfang des Rechtecks?' : `${wer} legt eine Schnur einmal um das Rechteck. Ein Kästchen ist 1 cm lang. Wie lang ist die Schnur?`, u, 'cm', 'Fahre mit dem Finger einmal außen herum. Zähle dabei die Kästchenlängen am Rand.', `Einmal außen herum: ${b} + ${h} + ${b} + ${h} = ${u}. Der Umfang ist ${u} cm.`, pic, {
          fallen: [[f, 'begriff', `Das ist der Flächeninhalt: ${f} Kästchen liegen innen. Der Umfang ist der Weg außen herum.`], [b + h, 'schritt', 'Das ist erst der halbe Weg. Es fehlen noch die zwei anderen Seiten.'], [u - 4, 'ablesen', 'Du hast die Kästchen am Rand gezählt. Zähle die Längen außen: An jeder Ecke sind es zwei.']],
          schritte: [['Wie lang sind die obere und die rechte Seite zusammen?', b + h], ['Wie lang ist der Weg einmal ganz herum?', u]]
        });
        return zahl(s === 1 ? 'Wie groß ist der Flächeninhalt des Rechtecks? Zähle die Kästchen innen.' : `${wer} klebt auf jedes Kästchen des Rechtecks einen Sticker. Wie viele Sticker sind das?`, f, s === 1 ? 'Kästchen' : 'Sticker', 'Hier zählt alles, was innen liegt: eine Reihe mal die Zahl der Reihen.', `Innen liegen ${h} Reihen mit je ${b} Kästchen: ${h} · ${b} = ${f}. Das ist der Flächeninhalt.`, pic, {
          fallen: [[u, 'begriff', 'Das ist der Umfang, also der Weg außen herum. Hier zählen die Kästchen innen.'], [u - 4, 'ablesen', 'Du hast nur die Kästchen am Rand gezählt. Die Kästchen in der Mitte gehören auch dazu.'], [b + h, 'operation', `Es sind ${h} Reihen mit je ${b} Kästchen. Rechne ${h} · ${b}.`]],
          schritte: [['Wie viele Kästchen liegen in einer Reihe?', b], ['Wie viele Kästchen sind es in allen Reihen zusammen?', f]]
        });
      },
      (s, r) => { // gleicher Flächeninhalt, verschiedener Umfang – und umgekehrt
        if (s > 1 && r() < .5) { // gleicher Umfang, verschiedener Flächeninhalt
          let [A, B] = aus(r, [[[1, 4], [2, 3]], [[1, 5], [3, 3]], [[2, 4], [3, 3]], [[1, 5], [2, 4]], [[2, 5], [3, 4]], [[1, 6], [3, 4]], [[2, 6], [4, 4]], [[2, 6], [3, 5]]].slice(s === 2 ? 0 : 3)); if (r() < .5) [A, B] = [B, A];
          const u = 2 * (A[0] + A[1]), fa = A[0] * A[1], fb = B[0] * B[1], [c1, c2] = mische(r, BUNT);
          return wahl(r, `Bei beiden Figuren misst der Umfang ${u} Kästchenlängen. Welche hat den größeren Flächeninhalt?`, fa > fb ? 'Figur A' : 'Figur B', [[fa > fb ? 'Figur B' : 'Figur A', 'ablesen', 'Zähle die Kästchen innen in beiden Figuren noch einmal nach.'], ['Beide gleich groß', 'begriff', 'Gleicher Umfang heißt nicht gleicher Flächeninhalt. Zähle die Kästchen in beiden Figuren.']], 'Der Rand ist bei beiden gleich lang. Zähle bei jeder Figur die Kästchen innen.', `A: ${A[1]} · ${A[0]} = ${fa} Kästchen. B: ${B[1]} · ${B[0]} = ${fb} Kästchen. Bei gleichem Umfang passt mehr hinein, je ähnlicher die Figur einem Quadrat ist.`, zwei(A, B, c1, c2));
        }
        if (s === 3) { const [f, h] = aus(r, [[12, 2], [12, 3], [18, 3], [20, 4], [24, 4], [24, 3], [16, 2], [30, 5], [18, 2], [20, 2]]), l = f / h, u = 2 * (l + h); return zahl(`Ein Rechteck hat ${f} Kästchen und ist ${h} Kästchen breit. Wie viele Kästchenlängen misst sein Umfang?`, u, '', `Finde zuerst heraus, wie lang das Rechteck ist: ${f} Kästchen in ${h} Reihen.`, `${f} : ${h} = ${l}. Das Rechteck ist ${l} lang und ${h} breit. Umfang: ${l} + ${h} + ${l} + ${h} = ${u}.`, tab(['Flächeninhalt', 'Breite', 'Länge'], [`${f}`, `${h}`, '▢']), { fallen: [[l, 'schritt', 'Das ist erst die Länge. Jetzt fehlt noch der Weg einmal außen herum.'], [f, 'begriff', 'Das ist der Flächeninhalt. Der Umfang ist der Weg außen herum.'], [l + h, 'schritt', 'Das ist erst der halbe Weg. Es fehlen noch die zwei anderen Seiten.']], schritte: [[`Wie lang ist das Rechteck? Rechne ${f} : ${h}.`, l], ['Wie lang ist der Weg einmal außen herum?', u]] }); }
        let [A, B] = aus(r, [[[2, 2], [1, 4]], [[2, 3], [1, 6]], [[3, 4], [2, 6]], [[4, 4], [2, 8]], [[4, 3], [2, 6]], [[3, 2], [1, 6]]]); if (r() < .5) [A, B] = [B, A];
        const f = A[0] * A[1], uA = 2 * (A[0] + A[1]), uB = 2 * (B[0] + B[1]), [c1, c2] = mische(r, BUNT), pic = zwei(A, B, c1, c2), rechnung = X => `${X[0]} + ${X[1]} + ${X[0]} + ${X[1]}`;
        if (s === 1) return wahl(r, `Beide Figuren haben ${f} Kästchen. Welche hat den längeren Umfang?`, uA > uB ? 'Figur A' : 'Figur B', [[uA > uB ? 'Figur B' : 'Figur A', 'ablesen', 'Fahre beide Ränder mit dem Finger nach und zähle die Kästchenlängen.'], ['Beide gleich lang', 'begriff', 'Gleicher Flächeninhalt heißt nicht gleicher Umfang. Zähle den Rand bei beiden Figuren.']], 'Fahre bei jeder Figur einmal außen herum und zähle die Kästchenlängen.', `A: ${rechnung(A)} = ${uA}. B: ${rechnung(B)} = ${uB}. Die lange, schmale Figur hat mehr Rand: Bei ihr zeigen mehr Kästchenseiten nach außen.`, pic);
        const X = aus(r, ['A', 'B']), u = X === 'A' ? uA : uB, v = X === 'A' ? uB : uA, M = X === 'A' ? A : B;
        return zahl(`Beide Figuren haben ${f} Kästchen. Wie viele Kästchenlängen misst der Umfang von Figur ${X}?`, u, '', `Fahre bei Figur ${X} einmal außen herum und zähle die Kästchenlängen am Rand.`, `Figur ${X}: ${rechnung(M)} = ${u}. Die andere Figur hat den Umfang ${v}, obwohl beide ${f} Kästchen haben.`, pic, { fallen: [[v, 'ablesen', `Das ist der Umfang der anderen Figur. Gefragt ist Figur ${X}.`], [f, 'begriff', 'Das ist der Flächeninhalt. Der Umfang ist der Weg außen herum.'], ...(Math.min(...M) > 1 ? [[u - 4, 'ablesen', 'Du hast die Kästchen am Rand gezählt. Zähle die Längen außen: An jeder Ecke sind es zwei.']] : [[u / 2, 'schritt', 'Das ist erst der halbe Weg. Es fehlen noch die zwei anderen Seiten.']])], schritte: [[`Wie lang sind zwei Nachbarseiten von Figur ${X} zusammen?`, u / 2], ['Wie lang ist der Weg einmal ganz herum?', u]] });
      },
      (s, r) => { // Rechteck ziehen
        if (s === 1) { const [u, w, h] = aus(r, [[10, 3, 2], [12, 4, 2], [8, 2, 2], [14, 4, 3], [16, 5, 3], [12, 3, 3]]); return T('rect', `Zieh ein Rechteck mit dem Umfang ${u}.`, 'Der Umfang ist der Weg außen herum: Länge + Breite + Länge + Breite.', `Zum Beispiel ${w} lang und ${h} breit: ${w} + ${h} + ${w} + ${h} = ${u}.`, { goal: { perim: u }, solution: [w, h] }); }
        const [f, u, w, h] = aus(r, s === 2 ? [[12, 14, 4, 3], [12, 16, 6, 2], [16, 16, 4, 4], [16, 20, 8, 2], [18, 18, 6, 3], [20, 18, 5, 4], [10, 14, 5, 2]] : [[24, 20, 6, 4], [24, 22, 8, 3], [30, 22, 6, 5], [36, 24, 6, 6], [28, 22, 7, 4], [32, 24, 8, 4], [40, 26, 8, 5]]);
        return T('rect', `Zieh ein Rechteck mit ${f} Kästchen und dem Umfang ${u}.`, `Welche Rechtecke haben ${f} Kästchen? Probiere sie der Reihe nach und zähle den Rand.`, `${w} lang und ${h} breit: Das sind ${h} · ${w} = ${f} Kästchen. Der Umfang ist ${w} + ${h} + ${w} + ${h} = ${u}.`, { goal: { area: f, perim: u }, solution: [w, h] });
      }
    ]
  });

  const ECKIG = 'Nein, die Ecken sind keine rechten Winkel';
  const FRAGE = { // [Frage, richtig, falsch, Erklärung]
    rechteck: ['Ist dieses Viereck ein Rechteck?', 'Ja, es hat vier rechte Winkel', [['Nein, die Seiten sind verschieden lang', 'begriff', 'Ein Rechteck darf lange und kurze Seiten haben. Wichtig sind die vier rechten Winkel.'], ['Nein, nur ein Quadrat hat rechte Winkel', 'begriff', 'Nicht nur das Quadrat hat rechte Winkel. Prüfe die Ecken am Gitter: Wie viele sind rechte Winkel?']], 'Alle vier Ecken sind rechte Winkel. Gegenüberliegende Seiten sind gleich lang und parallel. Das ist ein Rechteck.'],
    quadrat: ['Ist dieses Quadrat auch ein Rechteck?', 'Ja, es hat vier rechte Winkel', [['Nein, alle Seiten sind gleich lang', 'begriff', 'Gleich lange Seiten stören nicht. Prüfe lieber die Ecken: Sind es rechte Winkel?'], ['Nein, ein Rechteck ist länger', 'begriff', 'Ein Rechteck muss nicht länglich sein. Es braucht nur vier rechte Winkel.']], 'Ein Quadrat hat vier rechte Winkel. Darum ist es auch ein Rechteck. Es ist ein besonderes Rechteck mit vier gleich langen Seiten.'],
    schief: ['Ist dieses Viereck ein Rechteck?', ECKIG, [['Ja, gegenüber sind die Seiten gleich lang', 'begriff', 'Gleich lange Seiten gegenüber reichen nicht. Ein Rechteck braucht vier rechte Winkel.'], ['Ja, es hat vier Ecken', 'begriff', 'Vier Ecken hat jedes Viereck. Beim Rechteck ist jede Ecke ein rechter Winkel.']], 'Zwei Seiten laufen schräg durch das Gitter. Der Faltwinkel passt in keine Ecke genau. Ohne rechte Winkel ist es kein Rechteck.'],
    trapez: ['Ist dieses Viereck ein Rechteck?', ECKIG, [['Ja, oben und unten sind parallel', 'begriff', 'Ein Paar paralleler Seiten reicht nicht. Ein Rechteck braucht vier rechte Winkel.'], ['Ja, es hat vier Ecken', 'begriff', 'Vier Ecken hat jedes Viereck. Beim Rechteck ist jede Ecke ein rechter Winkel.']], 'Die Seiten links und rechts laufen schräg. Der Faltwinkel passt in keine Ecke genau. Ohne rechte Winkel ist es kein Rechteck.'],
    raute: ['Alle vier Seiten sind gleich lang. Ist dieses Viereck ein Quadrat?', 'Nein, es hat keine rechten Winkel', [['Ja, vier gleich lange Seiten reichen', 'begriff', 'Vier gleich lange Seiten reichen nicht. Ein Quadrat hat auch vier rechte Winkel.'], ['Ja, es steht nur auf der Spitze', 'begriff', 'Dreh das Bild in Gedanken. Passt der Faltwinkel dann genau in eine Ecke?']], 'Ein Quadrat braucht beides: vier gleich lange Seiten und vier rechte Winkel. Hier fehlen die rechten Winkel.'],
    spitze: ['Dieses Viereck hat vier gleich lange Seiten und vier rechte Winkel. Was ist es?', 'Ein Quadrat, es ist nur gedreht', [['Kein Quadrat, es steht schief', 'begriff', 'Drehen ändert die Form nicht. Prüfe nur die Seiten und die Winkel.'], ['Ein Rechteck, aber kein Quadrat', 'begriff', 'Alle vier Seiten sind gleich lang. Wie heißt ein Rechteck mit vier gleich langen Seiten?']], 'Vier gleich lange Seiten und vier rechte Winkel machen ein Quadrat. Das gilt auch, wenn es auf der Spitze steht.']
  };
  const STIMMT = [
    ['Welche Aussage stimmt für jedes Rechteck?', ['Es hat vier rechte Winkel', 'Gegenüberliegende Seiten sind gleich lang', 'Gegenüberliegende Seiten sind parallel'], [['Alle vier Seiten sind gleich lang', 'begriff', 'Das gilt nur beim Quadrat. Ein Rechteck darf lange und kurze Seiten haben.'], ['Es hat genau zwei rechte Winkel', 'begriff', 'Prüfe alle Ecken eines Rechtecks. Wie viele davon sind rechte Winkel?'], ['Nachbarseiten sind parallel', 'begriff', 'Nachbarseiten treffen sich in einer Ecke. Parallel sind nur die Seiten gegenüber.'], ['Nachbarseiten sind immer gleich lang', 'begriff', 'Das gilt nur beim Quadrat. Im Rechteck können Nachbarseiten verschieden lang sein.']], 'Jedes Rechteck hat vier rechte Winkel. Seine gegenüberliegenden Seiten sind gleich lang und parallel.', [5, 3]],
    ['Welche Aussage stimmt für jedes Quadrat?', ['Alle vier Seiten sind gleich lang', 'Es hat vier rechte Winkel', 'Nachbarseiten stehen senkrecht aufeinander'], [['Es hat nur ein Paar paralleler Seiten', 'begriff', 'Im Quadrat gibt es zwei Paare paralleler Seiten: oben und unten, links und rechts.'], ['Nur zwei Seiten sind gleich lang', 'begriff', 'Miss im Quadrat alle vier Seiten nach. Sind wirklich nur zwei gleich lang?'], ['Nachbarseiten sind parallel', 'begriff', 'Nachbarseiten treffen sich in einer Ecke. Parallel sind nur die Seiten gegenüber.']], 'Ein Quadrat hat vier rechte Winkel und vier gleich lange Seiten. Gegenüberliegende Seiten sind parallel.', [3, 3]],
    ['Welche Aussage stimmt?', ['Jedes Quadrat ist ein Rechteck', 'Ein Quadrat ist ein besonderes Rechteck', 'Manche Rechtecke sind Quadrate'], [['Jedes Rechteck ist ein Quadrat', 'begriff', 'Denk an ein langes, schmales Rechteck. Ist das ein Quadrat?'], ['Ein Quadrat ist kein Rechteck', 'begriff', 'Ein Quadrat hat vier rechte Winkel. Was braucht ein Viereck, um ein Rechteck zu sein?'], ['Kein Rechteck ist ein Quadrat', 'begriff', 'Ein Rechteck mit vier gleich langen Seiten ist ein Quadrat.']], 'Ein Quadrat hat vier rechte Winkel, also ist es ein Rechteck. Es ist ein besonderes: Alle vier Seiten sind gleich lang.', [3, 3]]
  ];

  Fertig('geo4.vierecke', {
    merk: 'Rechteck: vier rechte Winkel, gegenüber gleich lange Seiten. Quadrat: dazu vier gleich lange Seiten.',
    clip: [
      ['Was macht ein Viereck zum Rechteck? Schau auf die Ecken.', rk(5, 3)],
      ['Ein Rechteck hat vier rechte Winkel. In jede Ecke passt der Faltwinkel.', rk(5, 3, { winkel: true })],
      ['Die Seiten gegenüber sind gleich lang und parallel.', rk(5, 3, { lab: [[3.5, .3, '5'], [3.5, 4.25, '5'], [.3, 2.5, '3'], [6.7, 2.5, '3']] })],
      ['Ein Quadrat hat auch vier rechte Winkel. Ist es ein Rechteck?', rk(3, 3, { winkel: true, c: 'gelb' }), { frage: ['Ja', 'Nein'], ok: 0 }],
      ['Ja, denn es hat vier rechte Winkel. Dazu sind alle vier Seiten gleich lang.', rk(3, 3, { c: 'gelb', lab: [[2.5, .3, '3'], [2.5, 4.25, '3'], [.3, 2.5, '3'], [4.7, 2.5, '3']] })],
      ['Jedes Quadrat ist ein Rechteck. Es ist ein besonderes Rechteck.', big(['Quadrat:', 'besonderes Rechteck'])]
    ],
    zeig: [
      ['Ist das ein Rechteck? Prüfe zuerst die vier Ecken mit dem Faltwinkel.', rk(6, 2)],
      ['Alle vier Ecken sind rechte Winkel. Also ist es ein Rechteck.', rk(6, 2, { winkel: true })],
      ['Miss jetzt die Seiten: 6, 2, 6 und 2 Kästchen. Gegenüber sind sie gleich lang.', rk(6, 2, { lab: [[4, .3, '6'], [4, 3.25, '6'], [.3, 2, '2'], [7.7, 2, '2']] })],
      ['Nicht alle vier Seiten sind gleich lang. Darum ist es kein Quadrat.', big(['Rechteck: ja', 'Quadrat: nein'])]
    ],
    anders: [
      ['Du kannst auch falten: Ein Rechteck hat 2 Symmetrieachsen. So passt es genau aufeinander.', rk(6, 4, { dash: [[[4, .5], [4, 5.5]], [[.5, 3], [7.5, 3]]] })],
      ['Ein Quadrat hat 4 Symmetrieachsen: Es passt auch schräg von Ecke zu Ecke aufeinander.', rk(4, 4, { c: 'gelb', dash: [[[3, .5], [3, 5.5]], [[.5, 3], [5.5, 3]], [[.6, .6], [5.4, 5.4]], [[.6, 5.4], [5.4, .6]]] })],
      ['Dieses schiefe Viereck passt beim Falten gar nicht aufeinander. Es ist kein Rechteck.', vier(VIERECK.schief(5, 3), { c: 'pink' })]
    ],
    gen: [
      (s, r) => { // Viereck im Gitter prüfen
        const art = aus(r, [['rechteck', 'schief'], ['quadrat', 'trapez', 'rechteck', 'schief'], ['raute', 'spitze', 'quadrat', 'trapez']][s - 1]), [q, richtig, falsch, why] = FRAGE[art], c = aus(r, BUNT);
        let a = z(r, 3, 6), b = z(r, 2, 4); if (a === b) a++;
        const pts = art === 'quadrat' ? VIERECK.rechteck(b + 1, b + 1) : art === 'spitze' ? VIERECK.raute(b, b) : art === 'raute' ? VIERECK.raute(...aus(r, [[1, 2], [2, 1], [2, 3], [3, 2], [1, 3], [3, 1]])) : art === 'trapez' ? VIERECK.trapez(a + 2, b) : VIERECK[art](a, b);
        return wahl(r, q, richtig, falsch, 'Lege in Gedanken den Faltwinkel in jede Ecke: Passt er genau? Vergleiche dann die Seiten.', why, vier(pts, { c }));
      },
      (s, r) => { // Seitenlängen erschließen
        const a = z(r, 5, 9), b = z(r, 2, 4), q = z(r, 3, 8), c = aus(r, BUNT);
        if (s === 1) { const oben = r() < .5; return zahl('Das Viereck ist ein Rechteck. Wie lang ist die Seite mit dem Fragezeichen?', oben ? a : b, 'cm', 'Im Rechteck sind die Seiten gegenüber gleich lang.', `Gegenüber liegt die Seite mit ${oben ? a : b} cm. Im Rechteck sind gegenüberliegende Seiten gleich lang. Also ${oben ? a : b} cm.`, masse(a, b, [`${a} cm`, `${b} cm`, oben ? '?' : '', oben ? '' : '?'], c), { fallen: [[oben ? b : a, 'ablesen', 'Das ist die Länge der Nachbarseite. Gleich lang ist die Seite gegenüber.'], [a + b, 'operation', 'Hier musst du nichts zusammenzählen. Die Seite gegenüber ist genauso lang.']] }); }
        if (s === 2 && r() < .5) return zahl('Das Viereck ist ein Quadrat. Wie lang ist die Seite mit dem Fragezeichen?', q, 'cm', 'Was weißt du über die vier Seiten eines Quadrats?', `Im Quadrat sind alle vier Seiten gleich lang. Eine Seite misst ${q} cm, also jede andere auch.`, masse(4, 4, [`${q} cm`, '', '', '?'], c), { fallen: [[2 * q, 'operation', 'Hier musst du nichts verdoppeln. Im Quadrat ist jede Seite gleich lang.'], [4 * q, 'begriff', 'Das wären alle vier Seiten zusammen. Gefragt ist nur eine Seite.']] });
        if (s === 2) return zahl('Das Viereck ist ein Rechteck. Wie lang sind alle vier Seiten zusammen?', 2 * (a + b), 'cm', 'Zwei Seiten sind angeschrieben. Gegenüber liegt jeweils eine gleich lange Seite.', `Die Seiten sind ${a} cm, ${b} cm, ${a} cm und ${b} cm lang. Zusammen: ${a} + ${b} + ${a} + ${b} = ${2 * (a + b)} cm.`, masse(a, b, [`${a} cm`, `${b} cm`, '', ''], c), { fallen: [[a + b, 'schritt', 'Du hast nur zwei Seiten addiert. Gegenüber liegt jeweils noch eine gleich lange Seite.'], [a * b, 'operation', 'Hier wird nicht malgenommen. Zähle die vier Seitenlängen zusammen.']], schritte: [['Wie lang sind die zwei angeschriebenen Seiten zusammen?', a + b], ['Wie lang sind alle vier Seiten zusammen?', 2 * (a + b)]] });
        if (r() < .5) return zahl(`Ein Quadrat: Alle vier Seiten sind zusammen ${4 * q} cm lang. Wie lang ist eine Seite?`, q, 'cm', 'Im Quadrat sind alle vier Seiten gleich lang. Verteile die Länge gerecht auf vier Seiten.', `Vier gleich lange Seiten sind zusammen ${4 * q} cm lang. ${4 * q} : 4 = ${q}. Jede Seite ist ${q} cm lang.`, masse(4, 4, ['?', '?', '?', '?'], c), { fallen: [[2 * q, 'operation', 'Ein Quadrat hat vier gleich lange Seiten. Teile durch 4, nicht durch 2.'], [4 * q, 'schritt', 'Das sind alle vier Seiten zusammen. Eine Seite ist nur der vierte Teil davon.']] });
        return zahl(`Ein Rechteck: Die zwei langen Seiten sind je ${a} cm lang. Alle vier Seiten zusammen sind ${2 * (a + b)} cm lang. Wie lang ist eine kurze Seite?`, b, 'cm', 'Zieh zuerst die zwei langen Seiten ab. Der Rest gehört den zwei kurzen Seiten.', `Die langen Seiten: ${a} + ${a} = ${2 * a}. Für die kurzen bleiben ${2 * (a + b)} − ${2 * a} = ${2 * b}. Eine kurze Seite: ${2 * b} : 2 = ${b} cm.`, masse(a, b, [`${a} cm`, '?', `${a} cm`, '?'], c), { fallen: [[2 * b, 'schritt', 'Das sind beide kurzen Seiten zusammen. Teile noch durch 2.'], [a + 2 * b, 'schritt', 'Es gibt zwei lange Seiten. Zieh beide ab.']], schritte: [['Wie lang sind die zwei langen Seiten zusammen?', 2 * a], ['Wie viele cm bleiben für die zwei kurzen Seiten?', 2 * b], ['Wie lang ist eine kurze Seite?', b]] });
      },
      (s, r) => { // Eigenschaften und Steckbriefe
        if (s === 3) {
          const a = z(r, 3, 8), b = a + z(r, 1, 4), R = 'Ein Rechteck, aber kein Quadrat', Q = 'Ein Quadrat, also auch ein Rechteck', W = 'Weder Quadrat noch Rechteck', art = aus(r, ['r', 'q', 'w']);
          if (art === 'r') return wahl(r, `Ein Viereck hat vier rechte Winkel. Seine Seiten sind ${b} cm, ${a} cm, ${b} cm und ${a} cm lang. Was ist es?`, R, [[Q, 'begriff', 'Im Quadrat sind alle vier Seiten gleich lang. Hier gibt es lange und kurze Seiten.'], [W, 'begriff', 'Vier rechte Winkel machen ein Viereck zum Rechteck. Das ist hier erfüllt.']], 'Prüfe zwei Dinge: Sind alle Winkel recht? Sind alle Seiten gleich lang?', `Vier rechte Winkel: Es ist ein Rechteck. Die Seiten sind ${b} cm und ${a} cm lang, also nicht alle gleich. Es ist kein Quadrat.`, masse(b, a, [`${b} cm`, `${a} cm`, '', ''], 'blau'));
          if (art === 'q') return wahl(r, `Ein Viereck hat vier rechte Winkel. Alle vier Seiten sind ${a} cm lang. Was ist es?`, Q, [[R, 'begriff', 'Alle vier Seiten sind gleich lang. Wie heißt ein Rechteck mit vier gleich langen Seiten?'], [W, 'begriff', 'Vier rechte Winkel und vier gleich lange Seiten: Zu welchem Viereck passt das?']], 'Prüfe zwei Dinge: Sind alle Winkel recht? Sind alle Seiten gleich lang?', 'Vier rechte Winkel und vier gleich lange Seiten: Es ist ein Quadrat. Jedes Quadrat ist auch ein Rechteck.', masse(4, 4, [`${a} cm`, `${a} cm`, '', ''], 'gelb'));
          return wahl(r, `Ein Viereck hat vier Seiten mit je ${a} cm. Es hat aber keinen rechten Winkel. Was ist es?`, W, [[Q, 'begriff', 'Vier gleich lange Seiten reichen nicht. Ein Quadrat braucht auch vier rechte Winkel.'], [R, 'begriff', 'Ein Rechteck hat vier rechte Winkel. Dieses Viereck hat keinen einzigen.']], 'Prüfe zwei Dinge: Sind alle Winkel recht? Sind alle Seiten gleich lang?', 'Ohne rechte Winkel ist es kein Rechteck. Dann kann es auch kein Quadrat sein, denn jedes Quadrat ist ein Rechteck.', vier(VIERECK.raute(2, 3), { c: 'pink' }));
        }
        const [q, gut, schlecht, why, [pa, pb]] = STIMMT[s === 1 ? 0 : z(r, 1, 2)];
        return wahl(r, q, aus(r, gut), mische(r, schlecht), 'Denk an die Ecken und an die Seiten: Was gilt immer, was nur manchmal?', why, rk(pa, pb, { winkel: true, c: aus(r, BUNT) }));
      },
      (s, r) => { // zum Rechteck oder Quadrat ergänzen
        const quad = s === 2 || (s === 3 && r() < .5), b = quad ? z(r, 3, 4) : z(r, 4, 5), h = quad ? b : z(r, 2, 3), mb = z(r, 1, 2), mh = z(r, 1, Math.min(2, h - 1)), rechts = s < 3 || r() < .5, oben = s < 3 || r() < .5, x0 = rechts ? 1 + b - mb : 1, y0 = oben ? 1 : 1 + h - mh;
        const fehlt = block(x0, y0, mb, mh).map(([x, y]) => [x, y]), k = mb * mh, zellen = block(1, 1, b, h).filter(([x, y]) => !fehlt.some(f => f[0] === x && f[1] === y));
        return T('male', `Hier ${k === 1 ? 'fehlt 1 Kästchen' : `fehlen ${k} Kästchen`} zum ${quad ? 'Quadrat' : 'Rechteck'}. Male ${k === 1 ? 'es' : 'sie'} an.`, `Ein ${quad ? 'Quadrat' : 'Rechteck'} hat vier rechte Winkel und gerade Seiten. Fülle die Ecke auf, die fehlt.`, quad ? `Jetzt sind es ${h} Reihen mit je ${b} Kästchen. Alle vier Seiten sind gleich lang und alle Ecken sind rechte Winkel.` : `Jetzt sind ${h === 2 ? 'beide' : `alle ${h}`} Reihen gleich lang: je ${b} Kästchen. Die Figur hat vier rechte Winkel.`, { w: b + 2, h: h + 2, zellen, answer: fehlt });
      }
    ]
  });

  // =====================================================================
  // Lektion 2: Körper
  // =====================================================================
  const schichten = plan => { const f = plan.flat(), o = []; for (let q = 1; q <= Math.max(...f); q++) o.push(f.filter(v => v >= q).length); return o; };

  Fertig('geo4.wuerfel', {
    merk: 'Rauminhalt heißt: Wie viele Würfel passen hinein? Würfel einer Schicht mal Zahl der Schichten.',
    clip: [
      ['Wie viele Würfel stecken in diesem Quader?', quader(3, 2, 2)],
      ['Manche Würfel sind versteckt. Zähle darum in Schichten.', quader(3, 2, 2)],
      ['Die untere Schicht hat 2 Reihen mit je 3 Würfeln. Das sind 6.', quader(3, 2, 1)],
      ['Der Quader hat 2 gleiche Schichten. Wie viele Würfel sind es?', quader(3, 2, 2), { frage: ['6 + 2 = 8', '2 · 6 = 12'], ok: 1 }],
      ['2 Schichten mit je 6 Würfeln sind 12 Würfel.', big('2 · 6 = 12')],
      ['Der Rauminhalt ist 12 Würfel. So viele passen hinein.', quader(3, 2, 2, 'blau')]
    ],
    zeig: [
      ['Zähle die unterste Schicht: 2 Reihen mit je 4 Würfeln sind 8.', quader(4, 2, 1)],
      ['Zähle die Schichten: Der Quader ist 3 Würfel hoch, also 3 Schichten.', quader(4, 2, 3)],
      ['3 Schichten mit je 8 Würfeln: 3 · 8 = 24.', big('3 · 8 = 24')],
      ['Der Rauminhalt ist 24 Würfel. Auch die versteckten sind mitgezählt.', quader(4, 2, 3, 'blau')]
    ],
    anders: [
      ['Du kannst auch Türme zählen. Von oben siehst du 2 Reihen mit je 4 Türmen: 8 Türme.', feld(4, 2, block(0, 0, 4, 2, 'gelb'), { label: 'Der Quader von oben: 2 Reihen mit je 4 Türmen' })],
      ['Jeder Turm ist 3 Würfel hoch.', quader(1, 1, 3)],
      ['8 Türme mit je 3 Würfeln: 8 · 3 = 24. Das Ergebnis ist dasselbe.', big('8 · 3 = 24')]
    ],
    gen: [
      (s, r) => { // Quader aus Würfeln
        const a = z(r, ...[[2, 3], [2, 4], [3, 5]][s - 1]), b = z(r, s === 1 ? 1 : 2, s === 1 ? 2 : 3), c = z(r, ...[[2, 2], [2, 3], [3, 4]][s - 1]), v = a * b * c, unten = a * b;
        return zahl(aus(r, ['Wie viele Würfel stecken in diesem Quader? Denk auch an die versteckten.', 'Wie groß ist der Rauminhalt des Quaders? Zähle die Würfel in Schichten.', 'Aus wie vielen Würfeln ist dieser Quader gebaut?']), v, 'Würfel', 'Zähle zuerst die unterste Schicht. Wie viele Schichten liegen übereinander?', `Eine Schicht hat ${b === 1 ? `${a} Würfel` : `${b} · ${a} = ${unten} Würfel`}. Es sind ${c} Schichten: ${c} · ${unten} = ${v}. Der Rauminhalt ist ${v} Würfel.`, quader(a, b, c, aus(r, ['gelb', 'blau', 'green', 'pink'])), {
          fallen: [[v - (a - 1) * (b - 1) * (c - 1), 'ablesen', 'Du hast nur die Würfel gezählt, die du siehst. Hinten und unten sind noch welche versteckt.'], [unten, 'schritt', 'Das ist nur eine Schicht. Wie viele Schichten liegen übereinander?'], [a * b + a * c + b * c, 'ablesen', 'Du hast die Quadrate außen gezählt. Gesucht sind die Würfel, auch die im Inneren.'], [a + b + c, 'operation', 'Du hast die Kantenlängen addiert. Zähle eine Schicht und nimm sie mal die Zahl der Schichten.']],
          schritte: [['Wie viele Würfel liegen in der untersten Schicht?', unten], ['Wie viele Schichten liegen übereinander?', c], ['Wie viele Würfel sind es zusammen?', v]]
        });
      },
      (s, r) => { // Treppengebäude: Schicht für Schicht
        let plan; for (let i = 0; i < 20; i++) { plan = treppe(r, s === 1 ? 2 : z(r, 2, 3), s === 3 ? 3 : z(r, 2, 3), s === 1 ? 2 : 3); if (new Set(plan.flat()).size > 1) break; }
        const L = schichten(plan), n = summe(L), tuerme = L[0], wort = ['untersten', 'zweiten', 'dritten'];
        return zahl(aus(r, ['Wie viele Würfel brauchst du für dieses Gebäude? Denk auch an die versteckten.', 'Aus wie vielen Würfeln besteht dieses Gebäude?']), n, 'Würfel', 'Zähle Schicht für Schicht, von unten nach oben. Kein Würfel schwebt in der Luft.', `Von unten nach oben: ${L.join(' + ')} = ${n} Würfel. Unter jedem oberen Würfel liegt noch einer, auch wenn du ihn nicht siehst.`, { ...bau(plan, aus(r, ['gelb', 'blau', 'green', 'pink'])), vorn: false }, {
          fallen: [[tuerme, 'ablesen', 'Du hast nur die obersten Würfel gezählt. Unter ihnen liegen noch weitere.'], [n - L[L.length - 1], 'schritt', 'Die oberste Schicht fehlt noch.'], [Math.max(...plan.flat()), 'ablesen', 'Das ist die Höhe des höchsten Turms. Gefragt sind alle Würfel zusammen.']],
          schritte: [...L.map((v, i) => [`Wie viele Würfel liegen in der ${wort[i]} Schicht?`, v]), ['Wie viele Würfel sind es zusammen?', n]]
        });
      },
      (s, r) => { // Kiste füllen
        const teil = s === 3 && r() < .4, a = teil ? z(r, 2, 4) : z(r, ...[[2, 4], [3, 5], [4, 6]][s - 1]), b = teil ? z(r, 2, 3) : z(r, s === 3 ? 3 : 2, s === 1 ? 2 : s + 1), c = z(r, ...[[2, 3], [2, 4], [3, 5]][s - 1]), unten = a * b, v = unten * c, pic = { k: 'solid', s: 'quader', a, b: c, c: b, grid: true };
        if (teil) return zahl(`In eine Kiste passen genau ${v} Würfel. In eine Schicht passen ${unten} Würfel. Wie viele Schichten hat die Kiste?`, c, 'Schichten', `Wie oft passen ${unten} Würfel in ${v} Würfel?`, `${v} : ${unten} = ${c}. Die Kiste hat ${c} Schichten mit je ${unten} Würfeln.`, /* nur eine Schicht zeigen, sonst ließen sich die Schichten einfach abzählen */ { ...pic, b: 1 }, { fallen: [[v - unten, 'operation', `Hier wird geteilt: Wie oft passt eine Schicht mit ${unten} Würfeln in die Kiste?`], [v * unten, 'operation', `Die ${v} Würfel sind schon alle. Teile sie auf Schichten mit je ${unten} auf.`]] });
        return zahl(`In eine Kiste passen unten ${b} Reihen mit je ${a} Würfeln. Es passen ${c} Schichten übereinander. Wie viele Würfel passen hinein?`, v, 'Würfel', 'Rechne zuerst eine Schicht aus. Nimm sie dann mal die Zahl der Schichten.', `Eine Schicht: ${b} · ${a} = ${unten} Würfel. ${c} Schichten: ${c} · ${unten} = ${v} Würfel. Das ist der Rauminhalt der Kiste.`, pic, {
          fallen: [[unten, 'schritt', `Das ist nur eine Schicht. Es passen ${c} Schichten übereinander.`], [unten + c, 'operation', `Jede der ${c} Schichten hat ${unten} Würfel. Rechne mal, nicht plus.`], [a + b + c, 'operation', 'Du hast die drei Zahlen addiert. Rechne zuerst eine Schicht aus, dann mal die Schichten.']],
          schritte: [['Wie viele Würfel passen in eine Schicht?', unten], ['Wie viele Würfel passen in alle Schichten zusammen?', v]]
        });
      },
      (s, r) => { // Quader bauen
        const [v, a, b, c] = aus(r, [[[8, 2, 2, 2], [6, 3, 2, 1], [4, 2, 2, 1], [9, 3, 1, 3]], [[12, 3, 2, 2], [18, 3, 2, 3], [16, 4, 2, 2], [20, 5, 2, 2]], [[24, 4, 2, 3], [27, 3, 3, 3], [30, 5, 2, 3], [36, 4, 3, 3]]][s - 1]);
        return T('box', `Baue einen Quader aus genau ${v} Würfeln.`, 'Baue zuerst eine Schicht. Wie viele Würfel hat sie? Wie viele Schichten brauchst du dann?', `Zum Beispiel: Eine Schicht mit ${c} · ${a} = ${a * c} Würfeln und ${b} ${b === 1 ? 'Schicht' : 'Schichten'}: ${b} · ${a * c} = ${v} Würfel.`, { start: [2, 1, 1], goal: { vol: v }, solution: [a, b, c], silent: true });
      }
    ]
  });

  const P1 = [[3, 2, 1], [2, 1, 1]], P2 = [[1, 3, 2], [2, 1, 2]], REIHE = { 2: ['hinten', 'vorn'], 3: ['hinten', 'Mitte', 'vorn'] }, SPALTE = { 2: ['links', 'rechts'], 3: ['links', 'in der Mitte', 'rechts'] };
  const BILD = ['Bild A', 'Bild B', 'Bild C'];

  Fertig('geo4.bauplan', {
    merk: 'Ein Bauplan zeigt das Gebäude von oben. Jede Zahl sagt, wie viele Würfel dort übereinander stehen.',
    clip: [
      ['Ein Bauplan zeigt ein Würfelgebäude von oben.', bau(P1)],
      ['Jede Zahl sagt: So viele Würfel stehen hier übereinander.', planbild(P1)],
      ['Hinten links steht eine 3. Dort ist der Turm 3 Würfel hoch.', bau(P1)],
      ['Links steht vorn eine 2, dahinter die 3. Wie hoch siehst du es links von vorn?', planbild(P1), { frage: ['3 Würfel', '5 Würfel'], ok: 0 }],
      ['Die 3 ragt über die 2 hinaus. Von vorn zählt je Spalte der höchste Turm: 3, 2, 1.', mitBildern(P1, [[3, 2, 1]], ['von vorn'])],
      ['Für die Zahl aller Würfel zählst du alle Zahlen zusammen.', big('3 + 2 + 1 + 2 + 1 + 1 = 10')]
    ],
    zeig: [
      ['Lies den Bauplan: Hinten stehen 1, 3 und 2 Würfel, vorn 2, 1 und 2.', planbild(P2)],
      ['So sieht das Gebäude aus. Was im Bauplan unten steht, ist vorn: im Bild unten links.', bau(P2)],
      ['Von vorn zählt in jeder Spalte die größte Zahl: 2, 3 und 2.', mitBildern(P2, [[2, 3, 2]], ['von vorn'])],
      ['Von rechts zählt in jeder Reihe die größte Zahl. Die vordere Reihe siehst du links: 2, dann 3.', mitBildern(P2, [[2, 3]], ['von rechts'])],
      ['Alle Würfel zusammen: 1 + 3 + 2 + 2 + 1 + 2 = 11.', big('1 + 3 + 2 + 2 + 1 + 2 = 11')]
    ],
    anders: [
      ['Baue Turm für Turm nach. Zuerst die hintere Reihe: 1, 3 und 2 Würfel.', bau([[1, 3, 2]])],
      ['Dann die vordere Reihe davor: 2, 1 und 2 Würfel.', bau(P2)],
      ['Geh vorn in die Hocke und schau: Du siehst Türme mit 2, 3 und 2 Würfeln.', mitBildern(P2, [[2, 3, 2]], ['von vorn'])]
    ],
    gen: [
      (s, r) => { // Würfel aus dem Bauplan zählen
        const Z = s === 3 ? 3 : 2, S = s === 1 ? 2 : 3, plan = frei(r, Z, S, s === 1 ? 2 : 3), n = summe(plan.flat()), reihen = plan.map(summe), wer = aus(r, NAMEN);
        if (s === 3 && r() < .5) { const hat = n + z(r, 2, 9); return zahl(`${wer} baut nach diesem Bauplan und hat ${hat} Würfel. Wie viele Würfel bleiben übrig?`, hat - n, 'Würfel', 'Zähle zuerst alle Zahlen im Bauplan zusammen. So viele Würfel werden verbaut.', `Verbaut werden ${reihen.join(' + ')} = ${n} Würfel. Übrig bleiben ${hat} − ${n} = ${hat - n} Würfel.`, planbild(plan), { fallen: [[n, 'schritt', `So viele Würfel werden verbaut. Gefragt ist, wie viele von den ${hat} übrig bleiben.`], [hat - Z * S, 'ablesen', 'Du hast nur die Felder gezählt. Jede Zahl sagt, wie viele Würfel dort übereinander stehen.']], schritte: [['Wie viele Würfel braucht das Gebäude?', n], ['Wie viele Würfel bleiben übrig?', hat - n]] }); }
        return zahl(aus(r, ['Wie viele Würfel brauchst du für das Gebäude zu diesem Bauplan?', `${wer} baut nach diesem Bauplan. Wie viele Würfel braucht das Gebäude?`]), n, 'Würfel', 'Jede Zahl ist ein Turm. Zähle alle Zahlen zusammen.', `Reihe für Reihe: ${plan.map(q => q.join(' + ')).join(' + ')} = ${n}. Das Gebäude braucht ${n} Würfel.`, planbild(plan), {
          fallen: [[Z * S, 'ablesen', 'Du hast die Felder gezählt. Jede Zahl sagt, wie viele Würfel dort übereinander stehen.'], [reihen[Z - 1], 'schritt', 'Das ist nur die vordere Reihe. Die Türme dahinter gehören auch dazu.'], [Math.max(...plan.flat()), 'ablesen', 'Das ist nur der höchste Turm. Gefragt sind alle Würfel zusammen.']],
          schritte: [...(Z === 2 ? [['Wie viele Würfel stehen in der hinteren Reihe?', reihen[0]], ['Wie viele Würfel stehen in der vorderen Reihe?', reihen[1]]] : [['Wie viele Würfel stehen in der hinteren und der mittleren Reihe?', reihen[0] + reihen[1]], ['Wie viele Würfel stehen in der vorderen Reihe?', reihen[2]]]), ['Wie viele Würfel sind es zusammen?', n]]
        });
      },
      (s, r) => { // Höhe in einer Ansicht
        const Z = s === 3 ? 3 : 2, S = s === 1 ? 2 : 3; let plan, j, turm;
        if (s < 3) { for (let i = 0; i < 30; i++) { plan = frei(r, Z, S, 3); j = z(r, 0, S - 1); turm = spalte(plan, j); if (new Set(turm).size > 1) break; } const m = Math.max(...turm), wo = SPALTE[S][j]; return zahl(`Du schaust von vorn auf das Gebäude. Wie viele Würfel hoch ist es ${wo}?`, m, 'Würfel', `Schau im Bauplan nur auf die Spalte ${wo}. Welche Zahl ist dort die größte?`, `In dieser Spalte stehen Türme mit ${turm.join(' und ')} Würfeln hintereinander. Von vorn siehst du den höchsten: ${m} Würfel.`, planbild(plan), { fallen: [[summe(turm), 'operation', 'Die Türme stehen hintereinander, nicht aufeinander. Von vorn zählt nur der höchste.'], [turm[Z - 1], 'ablesen', 'Das ist nur der vordere Turm. Dahinter steht ein höherer und ragt darüber hinaus.'], [Math.min(...turm), 'ablesen', 'Das ist der niedrigste Turm der Spalte. Von vorn siehst du den höchsten.']] }); }
        for (let i = 0; i < 30; i++) { plan = frei(r, Z, S, 3); j = z(r, 0, Z - 1); turm = plan[j]; if (new Set(turm).size > 1) break; }
        const m = Math.max(...turm), wo = ['hintere', 'mittlere', 'vordere'][j];
        return zahl(`Du schaust von rechts auf das Gebäude. Wie viele Würfel hoch ist die ${wo} Reihe?`, m, 'Würfel', `Schau im Bauplan nur auf die ${wo} Reihe. Welche Zahl ist dort die größte?`, `In der Reihe stehen Türme mit ${und(turm)} Würfeln. Von rechts stehen sie hintereinander. Du siehst den höchsten: ${m} Würfel.`, planbild(plan), { fallen: [[summe(turm), 'operation', 'Von rechts stehen die Türme einer Reihe hintereinander. Es zählt nur der höchste.'], [turm[S - 1], 'ablesen', 'Das ist nur der Turm ganz rechts. Dahinter steht ein höherer und ragt darüber hinaus.'], [Math.min(...turm), 'ablesen', 'Das ist der niedrigste Turm der Reihe. Von rechts siehst du den höchsten.']] });
      },
      (s, r) => { // Ansicht zum Bauplan finden
        const seite = s === 3 && r() < .5, Z = seite ? 3 : 2, S = s === 1 ? 2 : 3; let plan, gut, pool;
        for (let i = 0; i < 40; i++) {
          plan = frei(r, Z, S, 3); const V = vonVorn(plan), W = vonRechts(plan); gut = seite ? W : V;
          pool = seite ? [[[...W].reverse(), 'ablesen', 'Vorn und hinten sind vertauscht. Von rechts gesehen liegt die vordere Reihe links.'], [V, 'begriff', 'So sieht das Gebäude von vorn aus. Von rechts siehst du die Reihen nebeneinander.'], [spalte(plan, S - 1).reverse(), 'ablesen', 'Das ist nur die rechte Spalte. Dahinter ragen höhere Türme hervor.']] : [[plan[Z - 1], 'ablesen', 'Das ist nur die vordere Reihe. Dahinter ragen höhere Türme hervor.'], [[...V].reverse(), 'ablesen', 'Links und rechts sind vertauscht. Was im Bauplan links steht, ist auch von vorn links.'], [plan[0], 'ablesen', 'Das ist nur die hintere Reihe. Vorn steht ein höherer Turm davor.'], ...(s > 1 ? [[W, 'begriff', 'So sieht das Gebäude von rechts aus. Von vorn siehst du die Spalten nebeneinander.']] : [])];
          pool = mische(r, pool); gut.forEach((v, q) => pool.push([gut.map((w, k) => k === q ? (w > 1 ? w - 1 : w + 1) : w), 'ablesen', 'Ein Turm hat hier die falsche Höhe. Vergleiche jeden Turm mit der größten Zahl.']));
          const da = [gut.join()]; pool = pool.filter(p => !da.includes(p[0].join()) && da.push(p[0].join())).slice(0, 2); if (new Set(gut).size > 1) break;
        }
        const alle = mische(r, [[gut], ...pool]), i = alle.findIndex(a => a[0] === gut);
        return C(`Welches Bild zeigt das Gebäude ${seite ? 'von rechts' : 'von vorn'}?`, BILD, i, seite ? 'Von rechts zählt in jeder Reihe die größte Zahl. Die vordere Reihe siehst du links.' : 'Von vorn zählt in jeder Spalte die größte Zahl. Vorn ist im Bauplan unten.', seite ? `Die größten Zahlen der Reihen sind von vorn nach hinten ${und(gut)}. Von rechts siehst du die vordere Reihe links. Das zeigt ${BILD[i]}.` : `Die größten Zahlen der Spalten sind ${und(gut)}. So hoch sind die Türme von vorn, von links nach rechts. Das zeigt ${BILD[i]}.`, mitBildern(plan, alle.map(a => a[0])), { fallen: alle.map((a, k) => [BILD[k], a[1], a[2]]).filter(f => f[1]) });
      },
      (s, r) => { // Bauplan schreiben oder Ansicht malen
        if (s < 3) { let plan; for (let i = 0; i < 20; i++) { plan = treppe(r, 2, 3, s + 1, 1); if (new Set(plan.flat()).size > 1) break; } return T('tabelle', 'Schreibe den Bauplan zu diesem Gebäude: Wie viele Würfel stehen auf jedem Feld?', 'Im Bild steht, wo vorn ist. Zähle bei jedem Turm die Würfel: Unter dem obersten liegen noch welche.', `Hinten stehen Türme mit ${und(plan[0])} Würfeln, vorn mit ${und(plan[1])}. Zusammen sind es ${summe(plan.flat())} Würfel.`, { pic: bau(plan, aus(r, ['gelb', 'blau', 'green'])), nohead: true, rows: plan.map((q, i) => [REIHE[2][i], ...q.map(v => `?${v}`)]) }); }
        const plan = frei(r, 2, 3, 3), V = vonVorn(plan), answer = V.flatMap((v, x) => Array.from({ length: v }, (_, q) => [x, 3 - q]));
        return T('male', 'Male an, was du von vorn siehst. Unten ist der Boden.', 'Von vorn zählt in jeder Spalte die größte Zahl. So viele Kästchen malst du dort von unten an.', `Die größten Zahlen der Spalten sind ${und(V)}. So hoch sind die Türme von vorn, von links nach rechts.`, { pic: planbild(plan), w: 3, h: 4, answer });
      }
    ]
  });

  const JA = 'Ja, es wird ein Würfel', FEHLT = 'Nein, ein Quadrat fehlt', DOPPELT = 'Nein, zwei landen übereinander', ZUVIEL = 'Nein, ein Quadrat ist zu viel';
  const QUADER = [[3, 1, 2], [4, 1, 2], [4, 2, 3], [4, 1, 3], [3, 2, 1], [4, 2, 1]];

  Fertig('geo4.netze', {
    merk: 'Ein Netz ist ein aufgeklappter Körper. Würfel und Quader haben 6 Flächen, ihr Netz hat 6 Teile.',
    clip: [
      ['Schneide eine Schachtel auf und klappe sie ganz flach.', { k: 'solid', s: 'quader', a: 3, b: 2, c: 1 }],
      ['So entsteht ein Netz. Jede Fläche der Schachtel liegt einmal darin.', quadernetz(3, 1, 2)],
      ['Ein Quader hat 6 Flächen. Also hat sein Netz 6 Rechtecke.', quadernetz(3, 1, 2, { namen: { links: '1', vorn: '2', rechts: '3', hinten: '4', boden: '5', deckel: '6' } })],
      ['Boden und Deckel sind gleich groß. Liegen sie im Netz direkt nebeneinander?', quadernetz(3, 1, 2, { farbe: { boden: 'pink', deckel: 'pink' } }), { frage: ['Ja', 'Nein'], ok: 1 }],
      ['Nein. Am Quader liegen sie gegenüber und berühren sich nie. Dazwischen ist eine Wand.', quadernetz(3, 1, 2, { farbe: { boden: 'pink', deckel: 'pink', vorn: 'blau' } })],
      ['Beim Würfel sind alle 6 Flächen gleich große Quadrate.', netzbild(KREUZ)]
    ],
    zeig: [
      ['Welches Quadrat liegt am Würfel gegenüber dem rosa Quadrat? Falte in Gedanken.', netzbild(KREUZ, ['', 'A', 'B', 'C', '', ''], [0])],
      ['Der Streifen aus vier Quadraten wird ein Ring rund um den Würfel.', netzbild(KREUZ, ['', 'A', 'B', 'C', '', ''], [0, 1, 2, 3])],
      ['Im Ring liegt immer das übernächste Quadrat gegenüber. Hier ist das B.', netzbild(KREUZ, ['', 'A', 'B', 'C', '', ''], [0, 2])],
      ['Die zwei einzelnen Quadrate werden Deckel und Boden. Auch sie liegen gegenüber.', netzbild(KREUZ, null, [4, 5])]
    ],
    anders: [
      ['Beim Quader hilft die Größe: Gegenüberliegende Flächen sind gleich groß.', quadernetz(4, 1, 2, PAARE)],
      ['Suche zu jedem Rechteck seinen Zwilling. Es gibt drei Paare.', quadernetz(4, 1, 2, { ...PAARE, namen: { boden: '1', deckel: '1', links: '2', rechts: '2', vorn: '3', hinten: '3' } })],
      ['Zwillinge liegen am Quader gegenüber: Boden und Deckel, vorn und hinten, links und rechts.', { k: 'solid', s: 'quader', a: 4, b: 2, c: 1 }]
    ],
    gen: [
      (s, r) => { // Lässt sich ein Würfel falten?
        const t = z(r, 0, 3), art = aus(r, [['ja', 'fehlt', 'zuviel'], ['ja', 'doppelt', 'fehlt'], ['ja', 'doppelt', 'doppelt']][s - 1]), gut = aus(r, s === 1 ? NETZE.slice(0, 6) : NETZE);
        const n = wende(art === 'ja' ? gut : art === 'fehlt' ? gut.slice(0, 5) : art === 'zuviel' ? [...NETZE[4], aus(r, [[2, 0], [0, 0], [3, 2], [2, 2]])] : aus(r, FALSCH6.slice(1, s === 2 ? 4 : 5)), t);
        const [richtig, falsch, why] = { ja: [JA, [[DOPPELT, 'regel', 'Falte in Gedanken: Jedes Quadrat findet seinen eigenen Platz. Nichts liegt doppelt.'], [FEHLT, 'ablesen', 'Zähle nach: Es sind 6 Quadrate. Ein Würfel hat 6 Flächen.']], 'Es sind 6 Quadrate, und beim Falten bekommt jede Würfelfläche genau eines.'], fehlt: [FEHLT, [[JA, 'ablesen', 'Zähle die Quadrate nach. Ein Würfel hat 6 Flächen.'], [DOPPELT, 'ablesen', 'Hier liegt nichts doppelt. Zähle die Quadrate: Reichen sie für alle Flächen des Würfels?']], 'Ein Würfel hat 6 Flächen. Hier sind es nur 5 Quadrate, der Würfel bliebe an einer Seite offen.'], zuviel: [ZUVIEL, [[JA, 'ablesen', 'Zähle die Quadrate genau nach. Ein Würfel hat nur 6 Flächen.'], [FEHLT, 'ablesen', 'Es fehlt keines. Zähle die Quadrate und vergleiche mit den 6 Flächen des Würfels.']], 'Ein Würfel hat 6 Flächen. Das siebte Quadrat fände beim Falten keinen freien Platz.'], doppelt: [DOPPELT, [[JA, 'regel', 'Sechs Quadrate allein reichen nicht. Falte in Gedanken: Bekommt jede Seite des Würfels ein Quadrat?'], [FEHLT, 'ablesen', 'Es sind 6 Quadrate, es fehlt also keines. Falte in Gedanken: Wo landet jedes Quadrat?']], 'Beim Falten klappen zwei Quadrate auf dieselbe Stelle. Dafür bleibt eine andere Fläche des Würfels offen.'] }[art];
        return wahl(r, 'Lässt sich aus diesem Netz ein Würfel falten?', richtig, falsch, 'Zähle zuerst die Quadrate. Falte dann in Gedanken: Bekommt jede Fläche genau ein Quadrat?', why, netzbild(n));
      },
      (s, r) => { // Gegenseiten im Würfelnetz
        const roh = aus(r, NETZE.slice(0, 6)), n = wende(roh, s === 3 ? z(r, 0, 3) : z(r, 0, 1)), p = s === 1 ? z(r, 0, 3) : s === 2 ? z(r, 4, 5) : z(r, 0, 5), g = p < 4 ? (p + 2) % 4 : 9 - p, ring = p < 4;
        const andere = mische(r, [0, 1, 2, 3, 4, 5].filter(i => i !== p && i !== g)).slice(0, 2), drei = [g, ...andere].sort((a, b) => n[a][1] - n[b][1] || n[a][0] - n[b][0]), namen = n.map((_, i) => drei.includes(i) ? 'ABC'[drei.indexOf(i)] : ''), N = i => namen[i];
        const satz = i => nachbar(n[i], n[p]) ? `${N(i)} hängt direkt am rosa Quadrat. Nachbarn treffen sich an einer Kante, sie liegen nie gegenüber.` : ring && i < 4 ? `Beim Falten schließt sich der Ring. Dann liegt ${N(i)} direkt neben dem rosa Quadrat.` : ring ? `${N(i)} wird Deckel oder Boden. Das rosa Quadrat gehört aber zum Ring aus vier Quadraten.` : `${N(i)} gehört zum Ring aus vier Quadraten. Gegenüber vom Deckel liegt der Boden.`;
        return wahl(r, 'Aus dem Netz wird ein Würfel. Welches Quadrat liegt dann gegenüber dem rosa Quadrat?', N(g), andere.map(i => [N(i), 'regel', satz(i)]), ring ? 'Der Streifen aus vier Quadraten wird ein Ring. Welches Quadrat ist im Ring das übernächste?' : 'Der Streifen aus vier Quadraten wird ein Ring. Was wird aus den zwei einzelnen Quadraten?', ring ? `Der Streifen aus vier Quadraten wird ein Ring. Im Ring liegt das übernächste Quadrat gegenüber. Das ist ${N(g)}.` : `Der Streifen aus vier Quadraten wird ein Ring. Die zwei einzelnen Quadrate werden Deckel und Boden. Gegenüber liegt also ${N(g)}.`, netzbild(n, namen, [p]));
      },
      (s, r) => { // Quadernetze
        const [a, b, c] = aus(r, QUADER), wer = aus(r, NAMEN);
        if (s === 1) {
          const art = aus(r, ['ja', 'fehlt', 'deckel']), J = 'Ja, alle 6 Flächen passen', F = 'Nein, eine Fläche fehlt', D = 'Nein, der Deckel passt nicht zum Boden', N2 = { boden: 'Boden', deckel: 'Deckel' }, ohne = aus(r, ['links', 'hinten']);
          const [richtig, falsch, why, pic] = { ja: [J, [[F, 'ablesen', 'Zähle nach: Es sind 6 Rechtecke. Ein Quader hat 6 Flächen.'], [D, 'ablesen', 'Vergleiche die beiden: Boden und Deckel sind gleich lang und gleich breit.']], 'Es sind 6 Rechtecke. Je zwei sind gleich groß und liegen am Quader gegenüber. Alles passt.', quadernetz(a, b, c, { namen: N2 })], fehlt: [F, [[J, 'ablesen', 'Zähle die Rechtecke nach. Ein Quader hat 6 Flächen.'], [D, 'ablesen', 'Boden und Deckel sind gleich groß. Zähle lieber die Rechtecke: Reichen sie für alle Flächen?']], 'Ein Quader hat 6 Flächen. Hier sind es nur 5 Rechtecke, eine Seitenwand fehlt.', quadernetz(a, b, c, { namen: N2, ohne })], deckel: [D, [[J, 'begriff', 'Am Quader sind Boden und Deckel gleich groß. Vergleiche die beiden hier im Netz.'], [F, 'ablesen', 'Zähle nach: Es sind 6 Rechtecke, es fehlt also keines. Vergleiche lieber ihre Größen.']], 'Gegenüberliegende Flächen sind am Quader gleich groß. Der Deckel ist hier kürzer als der Boden. Die Schachtel bliebe offen.', quadernetz(a, b, c, { namen: N2, deckel: a - 1 })] }[art];
          return wahl(r, `${wer} will aus diesem Netz eine Schachtel falten. Wird daraus ein Quader?`, richtig, falsch, 'Zähle die Rechtecke. Vergleiche dann Boden und Deckel.', why, pic);
        }
        const p = aus(r, s === 2 ? ['boden', 'deckel', 'links'] : FLAECHEN), g = GEGEN[p], andere = mische(r, FLAECHEN.filter(f => f !== p && f !== g)).slice(0, 2), drei = mische(r, [g, ...andere]), namen = Object.fromEntries(drei.map((f, i) => [f, 'ABC'[i]])), farbe = { [p]: 'pink' };
        return wahl(r, 'Aus dem Netz wird ein Quader. Welches Rechteck liegt dann gegenüber dem rosa Rechteck?', namen[g], andere.map(f => [namen[f], KLEBT[p].includes(f) ? 'regel' : 'begriff', KLEBT[p].includes(f) ? `${namen[f]} hängt direkt am rosa Rechteck. Nachbarn treffen sich an einer Kante, sie liegen nie gegenüber.` : `${namen[f]} hat eine andere Größe als das rosa Rechteck. Gegenüberliegende Flächen sind gleich groß.`]), 'Gegenüberliegende Flächen sind gleich groß. Suche den Zwilling des rosa Rechtecks.', `${namen[g]} ist genauso groß wie das rosa Rechteck und berührt es nicht. Solche Zwillinge liegen am Quader gegenüber.`, quadernetz(a, b, c, { namen, farbe }));
      },
      (s, r) => { // Würfelnetz ergänzen
        const n = aus(r, NETZE.slice(0, s === 1 ? 6 : 10)), k = s === 1 ? 1 : 2, given = [...n], solution = [];
        for (let i = 0; i < k; i++) { const blatt = given.filter(c => given.filter(d => nachbar(c, d)).length === 1), weg = aus(r, blatt); given.splice(given.indexOf(weg), 1); solution.push(weg); }
        return T('netz', k === 1 ? 'Ein Quadrat fehlt noch. Ergänze das Netz so, dass daraus ein Würfel wird.' : 'Zwei Quadrate fehlen noch. Ergänze das Netz so, dass daraus ein Würfel wird.', 'Ein Würfelnetz hat 6 Quadrate. Beim Falten darf keines auf einem anderen landen.', 'Jetzt sind es 6 Quadrate, und beim Falten bekommt jede Würfelfläche genau eines.', { w: 5, h: 4, given, solution });
      }
    ]
  });

  // =====================================================================
  // Lektion 3: Pläne, Spiegel, Muster
  // =====================================================================
  Fertig('geo4.plan', {
    merk: 'Ein Planquadrat hat einen Namen aus Buchstabe und Zahl: erst die Spalte, dann die Zeile, etwa B3.',
    clip: [
      ['Wo liegt der Schatz auf dieser Karte?', karte(5, 4, KARTE1)],
      ['Jede Spalte hat einen Buchstaben. Jede Zeile hat eine Zahl.', karte(5, 4, KARTE1)],
      ['Der Schatz liegt in Spalte D und Zeile 2. Dieses Feld heißt Planquadrat D2.', karte(5, 4, KARTE1, { zellen: [...block(3, 0, 1, 4, 'grau'), ...block(0, 1, 5, 1, 'grau')] })],
      ['Das Haus steht in Spalte B und Zeile 3. Wie heißt sein Planquadrat?', karte(5, 4, KARTE1), { frage: ['B3', 'C2'], ok: 0 }],
      ['B3 stimmt. Erst kommt der Buchstabe, dann die Zahl.', big('B3')],
      ['Vom Haus zum Schatz gehst du 2 Felder nach rechts und 1 Feld nach oben.', karte(5, 4, KARTE1, { weg: [[1, 2], [3, 2], [3, 1]] })]
    ],
    zeig: [
      ['Das Haus steht in A1. Der Schatz liegt in D3. Wie kommst du hin?', karte(5, 4, KARTE2)],
      ['Geh zuerst nach rechts: von A über B und C bis D. Das sind 3 Felder.', karte(5, 4, KARTE2, { weg: [[0, 0], [3, 0]] })],
      ['Geh dann nach unten: von Zeile 1 bis Zeile 3. Das sind 2 Felder.', karte(5, 4, KARTE2, { weg: [[0, 0], [3, 0], [3, 2]] })],
      ['Der Weg heißt: 3 Felder nach rechts, dann 2 Felder nach unten.', big(['3 nach rechts', '2 nach unten'])]
    ],
    anders: [
      ['So findest du D3: Fahre mit einem Finger die Spalte D hinunter.', karte(5, 4, [], { zellen: block(3, 0, 1, 4, 'gelb') })],
      ['Fahre mit dem anderen Finger die Zeile 3 entlang.', karte(5, 4, [], { zellen: [...block(3, 0, 1, 2, 'gelb'), [3, 3, 'gelb'], ...block(0, 2, 5, 1, 'gelb')] })],
      ['Wo sich die beiden Finger treffen, liegt das Planquadrat D3.', karte(5, 4, [], { zellen: [...block(3, 0, 1, 2, 'gelb'), [3, 3, 'gelb'], ...block(0, 2, 3, 1, 'gelb'), [4, 2, 'gelb'], [3, 2, 'pink']] })]
    ],
    gen: [
      (s, r) => { // Planquadrat ablesen
        const w = 3 + s, h = s === 3 ? 5 : 3 + s, was = mische(r, Object.keys(DING)).slice(0, s === 1 ? 1 : s + 1), F = felder(r, w, h, was.length), farben = mische(r, ['gelb', 'pink', 'green', 'orange', 'lila']), dinge = was.map((d, i) => [...F[i], d, farben[i]]), pic = karte(w, h, dinge), [x, y] = F[0], [Name, verb, dem] = DING[was[0]];
        if (s === 3 && r() < .5) return wahl(r, `Was findest du im Planquadrat ${ort(x, y)}?`, Name, was.slice(1).map((d, i) => [DING[d][0], 'ablesen', `${DING[d][0]} ${DING[d][1]} in ${ort(...F[i + 1])}. Suche die Spalte ${AB[x]} und die Zeile ${y + 1}.`]), `Fahre die Spalte ${AB[x]} hinunter und die Zeile ${y + 1} entlang. Wo treffen sie sich?`, `Spalte ${AB[x]} und Zeile ${y + 1} treffen sich in einem Feld. Dort ${verb} ${klein(Name)}.`, pic);
        const falsch = [...(x !== y && y < w && x < h ? [[ort(y, x), 'ablesen', 'Du hast Spalte und Zeile vertauscht. Fahre nach oben zum Buchstaben und nach links zur Zahl.']] : []), [ort(x, y + 1 < h ? y + 1 : y - 1), 'ablesen', 'Die Spalte stimmt. Zähle die Zeilen noch einmal von oben nach unten.'], [ort(x + 1 < w ? x + 1 : x - 1, y), 'ablesen', `Fahre von ${dem} gerade nach oben zum Buchstaben. Welcher steht dort?`]];
        return wahl(r, `In welchem Planquadrat ${verb} ${klein(Name)}?`, ort(x, y), falsch, 'Fahre gerade nach oben zum Buchstaben und gerade nach links zur Zahl.', `${Name} ${verb} in Spalte ${AB[x]} und Zeile ${y + 1}. Erst der Buchstabe, dann die Zahl: ${ort(x, y)}.`, pic);
      },
      (s, r) => { // Planquadrat anmalen
        const w = 3 + s, h = s === 3 ? 5 : 3 + s;
        if (s === 1) { const [x, y] = felder(r, w, h, 1)[0]; return T('male', `Male das Planquadrat ${ort(x, y)} an.`, `Suche oben den Buchstaben ${AB[x]} und links die Zahl ${y + 1}.`, `${ort(x, y)} liegt in Spalte ${AB[x]} und Zeile ${y + 1}. Dort treffen sich beide.`, { w, h, namen: true, answer: [[x, y]] }); }
        if (s === 2) { const quer = r() < .5, x = z(r, 0, quer ? w - 3 : w - 1), y = z(r, 0, quer ? h - 1 : h - 3), answer = [0, 1, 2].map(i => quer ? [x + i, y] : [x, y + i]); return T('male', `Male die Planquadrate ${answer.slice(0, 2).map(c => ort(...c)).join(', ')} und ${ort(...answer[2])} an.`, quer ? `Alle drei Felder liegen in Zeile ${y + 1}. Suche oben die Buchstaben.` : `Alle drei Felder liegen in Spalte ${AB[x]}. Suche links die Zahlen.`, quer ? `Die drei Felder liegen nebeneinander in Zeile ${y + 1}: in den Spalten ${answer.map(c => AB[c[0]]).join(', ')}.` : `Die drei Felder liegen untereinander in Spalte ${AB[x]}: in den Zeilen ${answer.map(c => c[1] + 1).join(', ')}.`, { w, h, namen: true, answer }); }
        const x = z(r, 0, 2), y = z(r, 2, 4), dx = z(r, 2, w - 1 - x), dy = z(r, 1, y), ziel = [x + dx, y - dy];
        return T('male', `Start ist der Punkt in ${ort(x, y)}. Geh ${dx} Felder nach rechts und ${dy === 1 ? '1 Feld' : `${dy} Felder`} nach oben. Male das Zielfeld an.`, 'Geh Schritt für Schritt von Feld zu Feld. Das Startfeld zählst du nicht mit.', `${dx} Felder nach rechts: von ${AB[x]} bis ${AB[x + dx]}. ${dy === 1 ? '1 Feld' : `${dy} Felder`} nach oben: von Zeile ${y + 1} bis Zeile ${y - dy + 1}. Das Ziel ist ${ort(...ziel)}.`, { w, h, namen: true, dinge: [[x, y, 'punkt', 'pink']], answer: [ziel] });
      },
      (s, r) => { // Weglänge
        const w = 3 + s, h = s === 3 ? 5 : 3 + s; let a, b; for (let i = 0; i < 50; i++) { [a, b] = felder(r, w, h, 2); if (a[0] !== b[0] && a[1] !== b[1]) break; }
        if (a[0] > b[0]) [a, b] = [b, a]; if (a[0] === b[0] || a[1] === b[1]) { a = [0, 0]; b = [w - 1, h - 1]; }
        const dx = b[0] - a[0], dy = Math.abs(b[1] - a[1]), n = dx + dy, runter = b[1] > a[1], dinge = [[...a, 'haus', 'pink'], [...b, 'schatz']];
        if (s === 3 && r() < .5) return zahl('Du darfst nur nach rechts, links, oben und unten gehen. Wie viele Schritte braucht der kürzeste Weg vom Haus zum Schatz?', n, 'Schritte', 'Geh erst zur Seite, bis du in der Spalte des Schatzes bist. Geh dann nach oben oder unten.', `Vom Haus ${dx} Schritte nach rechts und ${dy} ${dy === 1 ? 'Schritt' : 'Schritte'} nach ${runter ? 'unten' : 'oben'}: ${dx} + ${dy} = ${n} Schritte. Kürzer geht es nicht.`, karte(w, h, dinge), { fallen: [[Math.max(dx, dy), 'regel', 'Schräg gehen gilt hier nicht. Jeder Schritt führt ins Nachbarfeld daneben, darüber oder darunter.'], [n + 1, 'ablesen', 'Du hast das Startfeld mitgezählt. Ein Schritt führt von einem Feld ins nächste.']], schritte: [['Wie viele Schritte geht es zur Seite?', dx], [`Wie viele Schritte geht es nach ${runter ? 'unten' : 'oben'}?`, dy], ['Wie viele Schritte sind es zusammen?', n]] });
        return zahl('Der pinke Weg führt vom Haus zum Schatz. Wie viele Schritte von Feld zu Feld sind das?', n, 'Schritte', 'Tippe mit dem Finger von Feld zu Feld. Das Startfeld zählst du nicht mit.', `${dx} ${dx === 1 ? 'Schritt' : 'Schritte'} nach rechts und ${dy} ${dy === 1 ? 'Schritt' : 'Schritte'} nach ${runter ? 'unten' : 'oben'}: ${dx} + ${dy} = ${n} Schritte.`, karte(w, h, dinge, { weg: [a, [b[0], a[1]], b] }), { fallen: [[n + 1, 'ablesen', 'Du hast das Startfeld mitgezählt. Ein Schritt führt von einem Feld ins nächste.'], [n - 1, 'ablesen', 'Zähle jeden Schritt bis ins Feld mit dem Schatz. Der letzte Schritt gehört dazu.'], [dx, 'schritt', `Das ist nur das Stück nach rechts. Danach geht es noch nach ${runter ? 'unten' : 'oben'}.`]], schritte: [['Wie viele Schritte geht es nach rechts?', dx], [`Wie viele Schritte geht es nach ${runter ? 'unten' : 'oben'}?`, dy], ['Wie viele Schritte sind es zusammen?', n]] });
      },
      (s, r) => { // Wegbeschreibung
        const w = 3 + s, h = s === 3 ? 5 : 3 + s, x = z(r, 0, w - 3), dx = z(r, 2, w - 1 - x), hoch = s > 1 && r() < .5, dy = z(r, 1, h - 2), y = hoch ? z(r, dy, h - 1) : z(r, 0, h - 1 - dy), zx = x + dx, zy = hoch ? y - dy : y + dy, wohin = hoch ? 'oben' : 'unten', f = n => n === 1 ? '1 Feld' : `${n} Felder`;
        if (s === 3 && r() < .5) { const weg = (a, b, ri, ho) => `${a} nach ${ri}, ${b} nach ${ho}`, gut = weg(dx, dy, 'rechts', wohin); return wahl(r, `Welche Beschreibung führt vom Haus in ${ort(x, y)} zum Schatz in ${ort(zx, zy)}?`, gut, [...(dx !== dy ? [[weg(dy, dx, 'rechts', wohin), 'ablesen', 'Du hast die Schrittzahlen vertauscht. Zähle die Spalten und die Zeilen noch einmal getrennt.']] : []), [weg(dx, dy, 'rechts', hoch ? 'unten' : 'oben'), 'ablesen', `Die Zeile wechselt von ${y + 1} zu ${zy + 1}. Liegt der Schatz dann weiter oben oder weiter unten?`], [weg(dx, dy, 'links', wohin), 'ablesen', `Die Spalte wechselt von ${AB[x]} zu ${AB[zx]}. Liegt der Schatz dann weiter links oder weiter rechts?`]], 'Vergleiche zuerst die Buchstaben, dann die Zahlen der beiden Planquadrate.', `Von ${AB[x]} bis ${AB[zx]} sind es ${f(dx)} nach rechts. Von Zeile ${y + 1} bis Zeile ${zy + 1} ${dy === 1 ? 'ist es 1 Feld' : `sind es ${dy} Felder`} nach ${wohin}.`, karte(w, h, [[x, y, 'haus', 'pink'], [zx, zy, 'schatz']])); }
        const anders = hoch ? y + dy : y - dy, falsch = [...(anders >= 0 && anders < h ? [[ort(zx, anders), 'ablesen', `Du bist nach ${hoch ? 'unten' : 'oben'} gegangen. Nach ${wohin} werden die Zeilenzahlen ${hoch ? 'kleiner' : 'größer'}.`]] : []), ...(dx !== dy && x + dy < w && (hoch ? y - dx >= 0 : y + dx < h) ? [[ort(x + dy, hoch ? y - dx : y + dx), 'ablesen', `Du hast die Schrittzahlen vertauscht: ${f(dx)} nach rechts, ${f(dy)} nach ${wohin}.`]] : []), [ort(zx, y), 'schritt', `Du bist nur nach rechts gegangen. Danach geht es noch ${f(dy)} nach ${wohin}.`], [ort(x, zy), 'schritt', `Du bist nur nach ${wohin} gegangen. Vorher geht es ${f(dx)} nach rechts.`]];
        return wahl(r, `Start ist der Punkt in ${ort(x, y)}. Geh ${f(dx)} nach rechts und ${f(dy)} nach ${wohin}. In welchem Planquadrat kommst du an?`, ort(zx, zy), falsch, 'Geh Schritt für Schritt von Feld zu Feld. Das Startfeld zählst du nicht mit.', `${f(dx)} nach rechts: von ${AB[x]} bis ${AB[zx]}. ${f(dy)} nach ${wohin}: von Zeile ${y + 1} bis Zeile ${zy + 1}. Du kommst in ${ort(zx, zy)} an.`, karte(w, h, [[x, y, 'punkt', 'pink']]));
      }
    ]
  });

  Fertig('geo4.spiegeln', {
    merk: 'Beim Spiegeln landet jedes Kästchen genau gegenüber, gleich weit von der Achse entfernt.',
    clip: [
      ['An der roten Achse wird gespiegelt. Wo landet das Kästchen?', feld(6, 3, [[1, 1, 'blau']], ACHSE)],
      ['Zähle von der Achse aus: Es ist das zweite Kästchen neben der Achse.', feld(6, 3, [[1, 1, 'blau']], ACHSE)],
      ['Sein Spiegelbild ist auf der anderen Seite auch das zweite Kästchen.', feld(6, 3, [[1, 1, 'blau'], [4, 1, 'gelb']], ACHSE)],
      ['Ein Kästchen liegt direkt an der Achse. Wo liegt sein Spiegelbild?', feld(6, 3, [[2, 1, 'blau']], ACHSE), { frage: ['Auch an der Achse', 'Am Rand'], ok: 0 }],
      ['Nah bleibt nah, fern bleibt fern. Die Zeile bleibt dieselbe.', feld(6, 3, [[2, 1, 'blau'], [3, 1, 'gelb']], ACHSE)],
      ['So entsteht ein Spiegelbild. Es ist umgeklappt, nicht verschoben.', feld(6, 3, [...farbig(SP1, 'blau'), ...farbig(SP1B, 'gelb')], ACHSE)]
    ],
    zeig: [
      ['Spiegle Kästchen für Kästchen. Beginne mit dem Kästchen direkt an der Achse.', feld(6, 3, farbig(SP1, 'blau'), ACHSE)],
      ['Sein Bild liegt direkt hinter der Achse, in derselben Zeile.', feld(6, 3, [...farbig(SP1, 'blau'), [3, 1, 'gelb']], ACHSE)],
      ['Die zwei anderen sind die 2. Kästchen neben der Achse. Ihre Bilder auch.', feld(6, 3, [...farbig(SP1, 'blau'), ...farbig(SP1B, 'gelb')], ACHSE)],
      ['Fertig. Figur und Spiegelbild sind zusammen symmetrisch. Die rote Achse ist die Symmetrieachse.', feld(6, 3, [...farbig(SP1, 'blau'), ...farbig(SP1B, 'blau')], ACHSE)]
    ],
    anders: [
      ['Stell dir vor, du faltest das Blatt an der roten Achse.', feld(6, 3, farbig(SP1, 'blau'), ACHSE)],
      ['Die Figur klappt auf die andere Seite und drückt sich dort ab.', feld(6, 3, [...farbig(SP1, 'blau'), ...farbig(SP1B, 'gelb')], ACHSE)],
      ['Jeder Punkt trifft auf seinen Bildpunkt. Beide haben denselben Abstand zur Achse.', feld(6, 3, [...farbig(SP1, 'blau'), ...farbig(SP1B, 'gelb')], { ...ACHSE, dinge: [[1, 0, 'punkt', 'pink'], [4, 0, 'punkt', 'pink']] })]
    ],
    gen: [
      (s, r) => { // Figur spiegeln
        const quer = s === 3 && r() < .5, k = s === 1 ? 3 : aus(r, [3, 4]), h = s === 1 ? 3 : 4, n = s + 2 + z(r, 0, 1);
        if (quer) { const f = figur(r, 5, 3, n); return T('male', 'Spiegle die blaue Figur an der roten Achse. Male das Spiegelbild an.', 'Geh Kästchen für Kästchen vor: gleiche Spalte, gleich weit von der Achse entfernt.', 'Jedes Kästchen landet in derselben Spalte, genauso weit von der Achse entfernt wie vorher. Oben und unten sind vertauscht.', { w: 5, h: 6, zellen: farbig(f, 'blau'), achse: ['h', 3], answer: f.map(([x, y]) => [x, 5 - y]), c: 'gelb' }); }
        const links = s === 1 || r() < .6, f = figur(r, k, h, n).map(([x, y]) => [links ? x : x + k, y]);
        return T('male', 'Spiegle die blaue Figur an der roten Achse. Male das Spiegelbild an.', 'Geh Kästchen für Kästchen vor: gleiche Zeile, gleich weit von der Achse entfernt.', 'Jedes Kästchen landet in derselben Zeile, genauso weit von der Achse entfernt wie vorher. Links und rechts sind vertauscht.', { w: 2 * k, h, zellen: farbig(f, 'blau'), achse: ['v', k], answer: f.map(([x, y]) => [2 * k - 1 - x, y]), c: 'gelb' });
      },
      (s, r) => { // Spiegelfeld benennen
        if (s === 3) { const w = 4, x = z(r, 0, 3), y = aus(r, [0, 2, 3, 5]), my = 5 - y, schub = (y + 3) % 6; return wahl(r, `Das blaue Kästchen liegt in ${ort(x, y)}. Es wird an der roten Achse gespiegelt. In welchem Planquadrat landet es?`, ort(x, my), [[ort(x, schub), 'regel', `Das wäre verschoben, nicht gespiegelt. Der Abstand zur Achse bleibt gleich: ${y < 3 ? 3 - y : y - 2} Kästchen.`], [ort(x, y < 3 ? 3 : 2), 'ablesen', 'Dieses Feld liegt direkt an der Achse. Das Spiegelbild ist so weit entfernt wie das Kästchen selbst.'], [ort(3 - x, y), 'regel', 'Die Achse liegt quer. Darum bleibt die Spalte gleich, nur die Zeile ändert sich.']], 'Zähle die Kästchen bis zur Achse. Auf der anderen Seite zählst du genauso weit.', `${ort(x, y)} ist das ${y < 3 ? 3 - y : y - 2}. Kästchen neben der Achse. Das Spiegelbild auch, in derselben Spalte: ${ort(x, my)}.`, { k: 'raster', w, h: 6, namen: true, zellen: [[x, y, 'blau']], achse: ['h', 3] }); }
        const k = s + 2, w = 2 * k, h = 3, x = aus(r, [...Array(w).keys()].filter(i => (i < k ? k - i : i - k + 1) !== (k + 1) / 2)), y = z(r, 0, h - 1), mx = w - 1 - x, d = x < k ? k - x : x - k + 1;
        return wahl(r, `Das blaue Kästchen liegt in ${ort(x, y)}. Es wird an der roten Achse gespiegelt. In welchem Planquadrat landet es?`, ort(mx, y), [[ort((x + k) % w, y), 'regel', `Das wäre verschoben, nicht gespiegelt. Der Abstand zur Achse bleibt gleich: ${d} Kästchen.`], [ort(x < k ? k : k - 1, y), 'ablesen', 'Dieses Feld liegt direkt an der Achse. Das Spiegelbild ist so weit entfernt wie das Kästchen selbst.'], [ort(x < k ? w - 1 : 0, y), 'ablesen', 'Dieses Feld liegt ganz am Rand. Das Spiegelbild ist so weit von der Achse entfernt wie das Kästchen selbst.'], [ort(mx + (mx < k ? 1 : -1) * (d > 1 ? 1 : -1), y), 'ablesen', `Zähle noch einmal genau: ${ort(x, y)} ist das ${d}. Kästchen neben der Achse. Das Spiegelbild auch.`]], 'Zähle die Kästchen bis zur Achse. Auf der anderen Seite zählst du genauso weit.', `${ort(x, y)} ist das ${d}. Kästchen neben der Achse. Das Spiegelbild auch, in derselben Zeile: ${ort(mx, y)}.`, { k: 'raster', w, h, namen: true, zellen: [[x, y, 'blau']], achse: ['v', k] });
      },
      (s, r) => { // gespiegelt oder verschoben?
        const k = s === 1 ? 3 : 4, h = s === 1 ? 3 : 4, G = 'Ja, richtig gespiegelt', V = 'Nein, nur verschoben', F = 'Nein, ein Kästchen liegt falsch'; let f, bild, schub;
        // Verschoben und gespiegelt müssen sich in mindestens zwei Kästchen unterscheiden, sonst wäre auch »ein Kästchen liegt falsch« richtig.
        // Die Figur darf selbst nicht symmetrisch sein: Sonst sähe ihr Spiegelbild wie eine verschobene Figur aus, und »zeigt in dieselbe Richtung« sagte nichts.
        const fern = () => gestalt(bild) !== gestalt(f) && bild.filter(c => !schub.some(d => d[0] === c[0] && d[1] === c[1])).length > 1;
        for (let i = 0; i < 40; i++) { f = figur(r, k, h, s + 2); bild = f.map(([x, y]) => [2 * k - 1 - x, y]); schub = f.map(([x, y]) => [x + k, y]); if (fern()) break; }
        if (!fern()) { f = [[0, 0], [0, 1], [1, 1]]; bild = f.map(([x, y]) => [2 * k - 1 - x, y]); schub = f.map(([x, y]) => [x + k, y]); }
        let krumm = null; for (const c of mische(r, bild)) { for (const dx of mische(r, [1, -1])) { const q = [c[0] + dx, c[1]]; if (q[0] >= k && q[0] < 2 * k && !bild.some(b => b[0] === q[0] && b[1] === q[1])) { const neu = bild.map(b => b === c ? q : b); if (gestalt(neu) !== gestalt(f)) { krumm = neu; break; } } } if (krumm) break; } // nie eine nur verschobene blaue Figur: Sonst wäre auch »nur verschoben« richtig
        const art = aus(r, s === 1 || !krumm ? ['gut', 'schub'] : ['gut', 'schub', 'krumm']), rechts = art === 'gut' ? bild : art === 'schub' ? schub : krumm;
        const [richtig, falsch, why] = { gut: [G, [[V, 'regel', 'Die gelbe Figur ist umgeklappt: Was blau nah an der Achse liegt, liegt auch gelb nah an der Achse.'], [F, 'ablesen', 'Prüfe Zeile für Zeile: Jedes Kästchen liegt gleich weit von der Achse entfernt wie sein Bild.']], 'Jedes gelbe Kästchen liegt in derselben Zeile und gleich weit von der Achse entfernt wie sein blaues Kästchen.'], schub: [V, [[G, 'regel', 'Beim Spiegeln wird die Figur umgeklappt. Zeigt die gelbe Figur in die andere Richtung?'], [F, 'regel', 'Es liegt nicht nur ein Kästchen falsch. Schau auf die ganze Figur: Ist sie umgeklappt?']], 'Die gelbe Figur zeigt in dieselbe Richtung wie die blaue. Ein Spiegelbild ist umgeklappt: Was nah an der Achse war, bleibt nah.'], krumm: [F, [[G, 'ablesen', 'Prüfe Zeile für Zeile: Ist jedes Kästchen so weit von der Achse entfernt wie sein Bild?'], [V, 'regel', 'Die Figur wurde umgeklappt, nicht verschoben. Prüfe jetzt jedes Kästchen einzeln.']], 'Fast alles stimmt. Ein gelbes Kästchen liegt aber nicht so weit von der Achse entfernt wie sein blaues Kästchen.'] }[art];
        return wahl(r, 'Die blaue Figur wurde an der roten Achse gespiegelt. Ist die gelbe Figur das richtige Spiegelbild?', richtig, falsch, 'Prüfe Kästchen für Kästchen: gleiche Zeile und gleich weit von der Achse entfernt?', why, feld(2 * k, h, [...farbig(f, 'blau'), ...farbig(rechts, 'gelb')], { achse: ['v', k] }));
      },
      (s, r) => { // Abstände und Anzahlen
        const k = s === 1 ? 3 : 4, h = 3;
        if (r() < .5) { const n = s + 2 + z(r, 0, 1), f = figur(r, k, h, n), m = f.length; return zahl('Die blaue Figur wird an der roten Achse gespiegelt. Wie viele Kästchen haben Figur und Spiegelbild zusammen?', 2 * m, 'Kästchen', 'Das Spiegelbild hat genauso viele Kästchen wie die Figur.', `Die Figur hat ${m} Kästchen. Das Spiegelbild hat genauso viele. Zusammen: ${m} + ${m} = ${2 * m} Kästchen.`, feld(2 * k, h, farbig(f, 'blau'), { achse: ['v', k] }), { fallen: [[m, 'schritt', 'Das ist nur die blaue Figur. Das Spiegelbild hat noch einmal so viele Kästchen.'], [m + 1, 'rechnen', 'Das Spiegelbild hat genauso viele Kästchen wie die Figur, nicht nur eines.']], schritte: [['Wie viele Kästchen hat die blaue Figur?', m], ['Wie viele Kästchen haben Figur und Spiegelbild zusammen?', 2 * m]] }); }
        const x = z(r, 0, k - 2), y = z(r, 0, h - 1), d = k - 1 - x;
        return zahl('Das blaue Kästchen wird an der roten Achse gespiegelt. Wie viele Kästchen liegen dann zwischen ihm und seinem Spiegelbild?', 2 * d, 'Kästchen', 'Zähle die freien Kästchen bis zur Achse. Hinter der Achse sind es genauso viele.', `Bis zur Achse ${d === 1 ? 'liegt 1 freies Kästchen' : `liegen ${d} freie Kästchen`}. Dahinter noch einmal so viele: ${d} + ${d} = ${2 * d}.`, feld(2 * k, h, [[x, y, 'blau']], { achse: ['v', k] }), { fallen: [[d, 'schritt', 'Das ist nur der Weg bis zur Achse. Dahinter kommen noch einmal so viele Kästchen.'], [2 * d + 2, 'ablesen', 'Du hast das Kästchen und sein Spiegelbild mitgezählt. Gefragt sind nur die Kästchen dazwischen.'], [2 * d + 1, 'ablesen', 'Zähle nur die freien Kästchen zwischen den beiden, ohne das Kästchen selbst.']], schritte: [['Wie viele freie Kästchen liegen zwischen dem blauen Kästchen und der Achse?', d], ['Wie viele Kästchen liegen zwischen ihm und dem Spiegelbild?', 2 * d]] });
      }
    ]
  });

  const MUSTER = [[[[0, 0], [1, 1]], [[0, 0], [0, 1]], [[0, 0], [1, 0], [0, 1]], [[0, 1], [1, 0], [1, 1]]], [[[0, 2], [1, 1], [2, 0]], [[0, 0], [1, 0], [2, 0], [1, 1]], [[0, 0], [0, 1], [0, 2], [1, 2]], [[0, 0], [1, 1], [2, 2], [2, 0]], [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2]]], [[[0, 0], [0, 1], [1, 2]], [[0, 0], [1, 0], [0, 1], [0, 2]], [[0, 2], [1, 1], [1, 0]], [[0, 0], [0, 1], [0, 2], [1, 1]]]];

  Fertig('geo4.muster', {
    merk: 'Ein Bandornament wiederholt immer denselben Baustein. Ein Parkett füllt die Fläche ohne Lücken.',
    clip: [
      ['Dieses Band schmückt eine Vase. Wie ist es gebaut?', band([{ f: 'dreieck', c: 'blau' }, { f: 'kreis', c: 'gelb' }], 6)],
      ['Ein Stück wiederholt sich: Dreieck, Kreis. Dieses Stück heißt Baustein.', band([{ f: 'dreieck', c: 'blau' }, { f: 'kreis', c: 'gelb' }], 2)],
      ['Der Baustein wird immer wieder verschoben. So entsteht ein Bandornament.', band([{ f: 'dreieck', c: 'blau' }, { f: 'kreis', c: 'gelb' }], 6)],
      ['Dreieck, Kreis, Dreieck, Kreis, Dreieck. Was kommt danach?', band([{ f: 'dreieck', c: 'blau' }, { f: 'kreis', c: 'gelb' }], 6, 5), { frage: ['Kreis', 'Dreieck'], ok: 0 }],
      ['Ein Parkett wiederholt eine Form in alle Richtungen: keine Lücke, nichts doppelt.', parkett('quadrat')],
      ['Quadrate stoßen Seite an Seite. Kreise sind rund: Zwischen ihnen bleiben Lücken.', parkett('kreis')]
    ],
    zeig: [
      ['Wie geht dieses Band weiter? Suche zuerst den Baustein.', band([{ f: 'stern', c: 'pink' }, { f: 'quadrat', c: 'green' }, { f: 'quadrat', c: 'green' }], 8, 7)],
      ['Der Baustein ist Stern, Quadrat, Quadrat. Dann beginnt er von vorn.', band([{ f: 'stern', c: 'pink' }, { f: 'quadrat', c: 'green' }, { f: 'quadrat', c: 'green' }], 3)],
      ['Sprich mit: Stern, Quadrat, Quadrat, Stern, Quadrat, Quadrat, Stern. Dann: Quadrat.', band([{ f: 'stern', c: 'pink' }, { f: 'quadrat', c: 'green' }, { f: 'quadrat', c: 'green' }], 8)]
    ],
    anders: [
      ['Ein Baustein kann auch gespiegelt werden: Pfeil nach rechts, Pfeil nach links.', band([{ f: 'pfeil', c: 'blau' }, { f: 'pfeil', c: 'blau', d: 180 }], 6)],
      ['In einem Parkett wird der Baustein in alle Richtungen verschoben.', parkett('sechseck')],
      ['Prüfe so: Gibt es eine Lücke? Liegt etwas doppelt? Hier bleiben Lücken: Das ist kein Parkett.', parkett('achteck', 'pink', 'green')]
    ],
    gen: [
      (s, r) => { // Bandornament fortsetzen
        let unit, fremd;
        if (s === 3 && r() < .5) { const m = mische(r, PFEIL), c = aus(r, BUNT), P = ([d, name]) => ({ f: 'pfeil', c, d, name }), [A, B, D] = m.map(P); unit = aus(r, [[A, A, B], [A, B, B], [A, B, A, D], [A, B, D]]); fremd = P(m[3]); }
        else { const [A, B, D, E] = formen(r); unit = s === 1 ? [A, B] : s === 2 ? aus(r, [[A, B, B], [A, A, B], [A, B, D]]) : aus(r, [[A, A, B, B], [A, B, A, D], [A, B, B, D], [A, A, B, D]]); fremd = E; }
        // Der Baustein ist immer einmal ganz zu sehen, und danach wiederholen sich noch mindestens drei Teile
        const L = unit.length, n = s === 1 ? z(r, 5, 6) : L === 4 ? 8 : z(r, 7, 8), stelle = s === 3 && r() < .5 ? z(r, L, n - 2) : n - 1, gut = unit[stelle % L].name, namen = [...new Set(unit.map(e => e.name))];
        return wahl(r, stelle === n - 1 ? 'Wie geht das Bandornament weiter? Was gehört an die Stelle mit dem Fragezeichen?' : 'Im Bandornament fehlt ein Teil. Was gehört an die Stelle mit dem Fragezeichen?', gut, [...namen.filter(t => t !== gut).map(t => [t, 'regel', `Sprich den Baustein mit und tippe dabei auf jede Form. Am Fragezeichen bist du beim ${stelle % L + 1}. Teil.`]), [fremd.name, 'ablesen', 'Das kommt im Band gar nicht vor. Suche den Baustein, der sich wiederholt.']], 'Suche den Baustein, der sich immer wiederholt. Wo beginnt er von vorn?', `Der Baustein ist: ${unit.map(e => e.name).join(', ')}. Er wiederholt sich immer wieder. Am Fragezeichen steht darum: ${gut}.`, band(unit, n, stelle));
      },
      (s, r) => { // Bausteine zählen
        const [A, B, D, E] = formen(r), unit = aus(r, [[[A, B], [A, B, B], [A, A, B]], [[A, B, B], [A, B, B, B], [A, A, B], [A, B, D]], [[A, B, B], [A, A, B, B], [A, B, D], [A, B, B, D]]][s - 1]), L = unit.length, k = z(r, ...[[3, 5], [4, 8], [5, 9]][s - 1]), X = aus(r, unit), c = unit.filter(e => e === X).length, pic = { k: 'formen', list: unit.map(stein) };
        if (s === 3 && r() < .5) { const p = z(r, 2 * L + 1, 5 * L), i = (p - 1) % L, gut = unit[i].name, namen = [...new Set(unit.map(e => e.name))], satz = i ? `An Stelle ${p - i} beginnt der Baustein von vorn. Zähle von dort weiter bis Stelle ${p}.` : `Zähle in Schritten von ${L}: An Stelle ${p} beginnt der Baustein gerade von vorn.`; return wahl(r, `Das Bild zeigt den Baustein eines Bandornaments. Er wiederholt sich. Welche Form steht im Band an Stelle ${p}?`, gut, [...namen.filter(t => t !== gut).map(t => [t, 'regel', satz]), [E.name, 'ablesen', 'Diese Form kommt im Baustein gar nicht vor.']], `Der Baustein hat ${L} Formen. Nach je ${L} Formen beginnt er von vorn.`, `Der Baustein hat ${L} Formen. ${i ? `An Stelle ${p - i} beginnt er von vorn. Von dort zählst du weiter bis Stelle ${p}.` : `An Stelle ${p} beginnt er gerade von vorn.`} Dort steht: ${gut}.`, pic); }
        if (s === 3) return zahl(`Das Bild zeigt einen Baustein. Das Bandornament soll ${k * L} Formen lang werden. Wie viele Bausteine brauchst du?`, k, 'Bausteine', `Ein Baustein hat ${L} Formen. Wie oft passt er in ${k * L} Formen?`, `${k * L} : ${L} = ${k}. Du brauchst ${k} Bausteine.`, pic, { fallen: [[k * L - L, 'operation', `Hier wird geteilt: Wie oft passen ${L} Formen in ${k * L} Formen?`], [k * L, 'schritt', 'Das sind alle Formen. Gefragt ist, wie viele Bausteine das sind.']] });
        if (s === 2 && r() < .4) return zahl(`Das Bild zeigt einen Baustein. Das Bandornament hat ${k} Bausteine. Wie viele Formen sind im ganzen Band?`, k * L, 'Formen', `Ein Baustein hat ${L} Formen. Das Band hat ${k} Bausteine.`, `${k} Bausteine mit je ${L} Formen: ${k} · ${L} = ${k * L} Formen.`, pic, { fallen: [[k + L, 'operation', `Es sind ${k} Bausteine mit je ${L} Formen. Rechne ${k} · ${L}.`], [L, 'schritt', 'Das ist nur ein Baustein. Das Band hat aber mehrere Bausteine.']], schritte: [['Wie viele Formen hat ein Baustein?', L], [`Wie viele Formen haben ${k} Bausteine?`, k * L]] });
        return zahl(`Das Bild zeigt einen Baustein. Das Bandornament hat ${k} Bausteine. Wie viele ${X.viele} sind im ganzen Band?`, k * c, X.viele, `Wie viele ${X.viele} hat ein Baustein? Das Band hat ${k} Bausteine.`, `Ein Baustein hat ${c === 1 ? `1 ${X.name}` : `${c} ${X.viele}`}. ${k} Bausteine haben ${k} · ${c} = ${k * c} ${X.viele}.`, pic, { fallen: [...(c > 1 ? [[k, 'ablesen', `In jedem Baustein stecken ${c} ${X.viele}. Rechne ${k} · ${c}.`]] : []), [k * L, 'ablesen', `Das sind alle Formen im Band. Gefragt sind nur die ${X.viele}.`], [c, 'schritt', 'Das ist nur ein Baustein. Das Band hat aber mehrere Bausteine.']], schritte: [[`Wie viele ${X.viele} hat ein Baustein?`, c], [`Wie viele ${X.viele} haben ${k} Bausteine?`, k * c]] });
      },
      (s, r) => { // Parkett: Passt es lückenlos?
        const [a, b] = mische(r, HELL);
        if (s === 1 || (s === 3 && r() < .4)) { const f = aus(r, Object.keys(PARKETT)), passt = LEGEFORM[f][1], J = 'Ja, es gibt keine Lücken', N = 'Nein, es bleiben Lücken', U = 'Nein, die Formen liegen übereinander'; return wahl(r, `Hier wurde eine Fläche mit ${VIELE[f]} ausgelegt. Ist das ein Parkett ohne Lücken?`, passt ? J : N, passt ? [[N, 'ablesen', 'Schau genau hin: Findest du wirklich eine Stelle, an der nichts liegt?'], [U, 'ablesen', 'Keine Form liegt auf einer anderen. Sie stoßen nur Seite an Seite.']] : [[J, 'ablesen', 'Schau genau zwischen die Formen. Ist dort wirklich alles bedeckt?'], [U, 'ablesen', 'Keine Form liegt auf einer anderen. Schau lieber zwischen die Formen.']], 'Suche zwischen den Formen eine Stelle, an der nichts liegt. Findest du eine, ist es kein Parkett.', LEGEFORM[f][2], parkett(f, a, b)); }
        const lueckig = s === 3, passend = mische(r, ['quadrat', 'rechteck', 'dreieck', 'sechseck']), nicht = mische(r, ['kreis', 'achteck', 'stern', 'oval']), gut = lueckig ? nicht[0] : passend[0], andere = lueckig ? passend.slice(0, 2) : nicht.slice(0, 2), farben = mische(r, ['blau', 'gelb', 'pink', 'green', 'orange', 'lila']);
        return wahl(r, lueckig ? 'Du legst eine Fläche mit vielen gleichen Formen aus. Welche Form lässt dabei immer Lücken?' : 'Mit welcher Form kannst du eine Fläche ohne Lücken auslegen?', LEGEFORM[gut][0], andere.map(f => [LEGEFORM[f][0], 'regel', LEGEFORM[f][2]]), lueckig ? 'Stell dir viele gleiche Formen dicht nebeneinander vor. Wo bleibt immer etwas frei?' : 'Stell dir viele gleiche Formen dicht nebeneinander vor. Welche stoßen überall Seite an Seite?', LEGEFORM[gut][2], { k: 'formen', list: mische(r, [gut, ...andere]).map((f, i) => ({ f, c: farben[i], cap: LEGEFORM[f][0] })) });
      },
      (s, r) => { // Band im Kästchenfeld fortsetzen
        const unit = aus(r, MUSTER[s - 1]), b = s === 2 ? 3 : 2, h = s === 1 ? 2 : 3, n = s === 2 ? 3 : 4, alle = baustein(unit, n, s === 3 ? -b : b, h), grenze = (n - 1) * b, c = aus(r, BUNT);
        return T('male', s === 3 ? 'Jeder zweite Baustein ist gespiegelt. Setze das Bandornament fort: Male den nächsten Baustein an.' : 'Setze das Bandornament fort: Male den nächsten Baustein an.', s === 3 ? 'Der Baustein ist 2 Kästchen breit. Schau genau: Der zweite und der vierte sind umgeklappt.' : `Der Baustein ist ${b} Kästchen breit. Male ihn genauso noch einmal.`, s === 3 ? 'Baustein und Spiegelbild wechseln sich ab. Nach dem dritten Baustein kommt darum wieder das Spiegelbild.' : `Der Baustein wird immer um ${b} Kästchen nach rechts verschoben. So setzt sich das Band fort.`, { w: n * b, h, zellen: farbig(alle.filter(q => q[0] < grenze), c), answer: alle.filter(q => q[0] >= grenze), c });
      }
    ]
  });
})();
