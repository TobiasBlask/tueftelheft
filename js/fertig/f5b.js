// Fertigkeiten Klasse 5 und 6: Winkel, Brüche, Umfragen, Symmetrien
(() => {
  const { z, aus, mische, ggt, kgv, rund, de, tsd, br, brT, wahl, big, tab, welt } = Werk;
  // Negative Fallen kann hier niemand eintippen, sie fallen weg.
  const zahl = (q, a, u, hint, why, pic, x = {}) => Werk.zahl(q, a, u, hint, why, pic, { ...x, fallen: (x.fallen || []).filter(f => f[0] >= 0) });

  // ---------- Bilder ----------
  const dial = (v, o, at, bis) => ({ k: 'dial', v, o, at, ...(bis === undefined ? {} : { bis }) });
  const nah = v => +v.toFixed(3), G = Math.PI / 180;
  const pol = (x, y, r, d) => [nah(x + r * Math.cos(d * G)), nah(y + r * Math.sin(d * G))];
  /** Kreisausschnitt von Winkel a bis b */
  const sek = (x, y, r, a, b, c = 'pink') => { const n = Math.max(2, Math.ceil((b - a) / 6)); return [[[x, y], ...Array.from({ length: n + 1 }, (_, i) => pol(x, y, r, a + (b - a) * i / n))], c]; };
  const str = (...p) => [p], kr = (x, y, r, c) => [Array.from({ length: 48 }, (_, i) => pol(x, y, r, i * 7.5)), c], pkt = (x, y, c = 'pink') => kr(x, y, .16, c);
  /** Figur im Kästchengitter, Koordinaten bleiben wie angegeben */
  const hoch = (dash = [], lab = []) => dash.length ? [...lab, [1, nah(Math.max(...dash.flat().map(q => q[1])) - 1), '']] : lab; // leere Beschriftung: hält oben Platz für hohe Linien
  const gitter = (poly, o = {}) => ({ k: 'figur', poly, ...o, lab: hoch(o.dash, o.lab) });
  /** Figur ohne Gitter, wird in die Mitte gerückt. o.w: Breite in Einheiten */
  const fig = (poly, { dash = [], lab = [], w = 9 } = {}) => {
    const p = poly.flatMap(q => q[0]), xs = [...p, ...dash.flat()].map(q => q[0]), ys = p.map(q => q[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), W = Math.max(w, x1 - x0);
    const dx = (W + 1) / 2 - (x0 + x1) / 2, dy = -Math.min(...ys, ...dash.flat().map(q => q[1] + .9)), v = ([x, y]) => [nah(x + dx), nah(y + dy)];
    return { k: 'figur', nogrid: true, poly: [...poly.map(([q, c]) => c ? [q.map(v), c] : [q.map(v)]), [[[W, -5], [W, -6]]]], dash: dash.map(q => q.map(v)), lab: hoch(dash.map(q => q.map(v)), lab.map(([x, y, t]) => [...v([x, y]), t])) };
  };
  const eck = (n, r = 2.4, off = 90, x = 0, y = 0) => Array.from({ length: n }, (_, i) => pol(x, y, r, off + i * 360 / n));

  /** Dreieck mit den Winkeln a (links) und b (rechts), maßstäblich */
  const drei = (a, b, s = {}, x = {}) => {
    const ca = 1 / Math.tan(a * G), cb = 1 / Math.tan(b * G), h1 = 1 / (ca + cb), xs = [0, 1, h1 * ca], k = Math.min(250 / (Math.max(...xs) - Math.min(...xs)), 170 / h1), l = Math.min(...xs);
    return { k: 'dreieck', pts: [[0, 0], [1, 0], [h1 * ca, h1]].map(([u, v]) => [+(50 + (u - l) * k).toFixed(1), +(200 - v * k).toFixed(1)]), s, ...x };
  };
  /** Dreieck aus drei Seitenlängen (c liegt unten) */
  const drei3 = (a, b, c, s = {}, x = {}) => drei(Math.acos((b * b + c * c - a * a) / (2 * b * c)) / G, Math.acos((a * a + c * c - b * b) / (2 * a * c)) / G, s, x);

  // ---------- Winkel ----------
  /** Winkel a, um rot gedreht, mit Beschriftung */
  const winkelBild = (a, rot = 0, lab = '', dash) => fig([sek(0, 0, 1.2, rot, rot + a), str(pol(0, 0, 3, rot), [0, 0]), str([0, 0], pol(0, 0, 3, rot + a))], { lab: lab ? [[...pol(0, 0, 2, rot + a / 2), lab]] : [], dash: dash === undefined ? [] : [[[0, 0], pol(0, 0, 3, dash)]], w: 6.4 });
  /** Zwei Winkel nebeneinander, darunter beschriftet. blatt: gestrichelte Blattecke zum Vergleich */
  const zweiWinkel = (a, b, ta = '', tb = '', blatt) => fig([sek(0, 0, 1, 0, a), str([2.6, 0], [0, 0]), str([0, 0], pol(0, 0, 2.6, a)), sek(5.6, 0, 1, 0, b, 'gelb'), str([8.2, 0], [5.6, 0]), str([5.6, 0], pol(5.6, 0, 2.6, b))], { dash: blatt ? [[[0, 0], [0, 2.6]], [[5.6, 0], [5.6, 2.6]]] : [], lab: [[1.2, -.8, ta], [5.6, -.8, tb]].filter(l => l[2]) });
  /** Volle Drehung aus vier Blattecken */
  const rund4 = fig([0, 1, 2, 3].map(i => sek(0, 0, 2.2, i * 90, i * 90 + 90, i % 2 ? 'pink' : 'gelb')), { lab: [[1, .7, '90°'], [-1, .7, '90°'], [-1, -1, '90°'], [1, -1, '90°']] });
  /** Zwei Geraden kreuzen sich. marken: [Feld 0 bis 3 gegen den Uhrzeiger, Text, Farbe] */
  const kreuz = (a, marken) => {
    const v = [0, a, 180, 180 + a, 360];
    return fig([...marken.map(([q, , c]) => sek(0, 0, 1, v[q], v[q + 1], c)), str([-4.3, 0], [4.3, 0]), str(pol(0, 0, 2.8, a), pol(0, 0, 2.8, a + 180))], { lab: marken.filter(m => m[1]).map(([q, t]) => [...pol(0, 0, v[q + 1] - v[q] < 60 ? 2.2 : 1.75, (v[q] + v[q + 1]) / 2), t]) });
  };
  /** Zwei Geraden g (unten) und h (oben) mit Schnittgerade im Winkel a. marken: [0 unten / 1 oben, Feld, Text, Farbe]; t: Neigung von h */
  const para = (a, marken = [], t = 0) => {
    const d = 1.5 / Math.tan(a * G), K = [[5 - d, .9], [5 + d, 3.9]], v = k => { const n = k ? t : 0; return [n, a, 180 + n, 180 + a, 360 + n]; }, e = 2.5 / Math.tan(a * G);
    const [hx, hy] = K[1], H = x => hy + (x - hx) * Math.tan(t * G);
    return gitter([...marken.map(([k, q, , c]) => sek(...K[k], .8, v(k)[q], v(k)[q + 1], c)), str([.4, .9], [9, .9]), str([.4, nah(H(.4))], [9, nah(H(9))]), str([nah(5 - e), -.1], [nah(5 + e), 4.9]), str([9, -5], [9, -6])],
      { nogrid: true, lab: [[9.4, .9, 'g'], [9.4, nah(H(9.4)), 'h'], ...marken.filter(m => m[2]).map(([k, q, x]) => [...pol(...K[k], v(k)[q + 1] - v(k)[q] < 60 ? 1.7 : 1.4, (v(k)[q] + v(k)[q + 1]) / 2), x])] });
  };
  /** Winkel mit den Namen seiner Teile */
  const scheitelBild = fig([sek(0, 0, 1.2, 0, 50), str([3.4, 0], [0, 0]), str([0, 0], pol(0, 0, 3.4, 50)), pkt(0, 0)], { lab: [[-.3, -.8, 'Scheitel'], [2.7, -.8, 'Schenkel'], [.2, 2.3, 'Schenkel']], w: 6.4 });
  /** Geodreieck: Winkel a, der rechts (oder links) bei 0 beginnt. voll: färbt den ganzen Bereich von der 0 bis zum Schenkel */
  const geo = (a, links, voll) => {
    const d = links ? 180 - a : a, T = [0, 30, 60, 90, 120, 150, 180], nahe = T.some(t => Math.abs(t - d) < 9), S = (r1, r2) => str(pol(0, 0, r1, d), pol(0, 0, r2, d));
    return fig([sek(0, 0, 4, 0, 180, 'gelb'), ...Array.from({ length: 17 }, (_, i) => str(pol(0, 0, 3.7, (i + 1) * 10), pol(0, 0, 4, (i + 1) * 10))), links ? sek(0, 0, voll ? 3.7 : 1.3, d, 180) : sek(0, 0, voll ? 3.7 : 1.3, 0, d), str([0, 0], [links ? -4 : 4, 0]), ...(nahe ? [S(0, 2.7), S(3.5, 4)] : [S(0, 4)])],
      { lab: T.flatMap(t => [[...pol(0, t % 180 ? 0 : .35, 4.7, t), `${t}`], [...pol(0, t % 180 ? 0 : .35, 3.1, t), `${180 - t}`]]), w: 9.4 });
  };
  /** Dreieck mit farbigen Ecken: links a (gelb), rechts b (blau), oben grün. Grundseite c, linke Ecke bei (x, y) */
  const eck3 = (a, b, c = 5, x = 0, y = 0) => { const h = c / (1 / Math.tan(a * G) + 1 / Math.tan(b * G)), C = [nah(x + h / Math.tan(a * G)), nah(y + h)], r = Math.min(1.1, h * .45); return [[[[x, y], [x + c, y], C], 'pink'], sek(x, y, r, 0, a, 'gelb'), sek(x + c, y, r, 180 - b, 180, 'blau'), sek(...C, r, 180 + a, 360 - b, 'green')]; };
  /** Dasselbe Dreieck mit Beschriftung der drei Winkel */
  const eck3T = (a, b, T, c = 5) => { const h = c / (1 / Math.tan(a * G) + 1 / Math.tan(b * G)), C = [h / Math.tan(a * G), h]; return fig(eck3(a, b, c), { lab: [[...pol(0, 0, 1.9, a / 2), T[0]], [...pol(c, 0, 1.9, 180 - b / 2), T[1]], [...pol(...C, 1.9, 270 + (a - b) / 2), T[2]]] }); };
  /** Die drei abgerissenen Ecken, an den Spitzen zusammengelegt */
  const halb = (a, b, x = 0, y = 0, r = 2.4) => [sek(x, y, r, 0, a, 'gelb'), sek(x, y, r, a, 180 - b, 'green'), sek(x, y, r, 180 - b, 180, 'blau')];
  /** Viereck mit den Innenwinkeln a, b, c, d (unten links, dann gegen den Uhrzeiger), sonst null */
  const vierPts = (a, b, c, l = 4) => {
    const D = pol(0, 0, l, a), u = pol(0, 0, 1, 180 - b), w = pol(0, 0, 1, 180 - b - c), B = [6, 0], det = -u[0] * w[1] + w[0] * u[1];
    if (Math.abs(det) < .1) return null; const e = [D[0] - B[0], D[1] - B[1]], t = (-e[0] * w[1] + w[0] * e[1]) / det, s = (u[0] * e[1] - u[1] * e[0]) / det;
    return t < 2.2 || s < 2.2 || t > 7 || s > 8 ? null : [[0, 0], B, [nah(B[0] + t * u[0]), nah(B[1] + t * u[1])], D];
  };
  const vierBild = (P, T, diag) => fig([[P, 'blau']], { dash: diag ? [[P[0], P[2]]] : [], lab: P.map((p, i) => { const n = [P[(i + 1) % 4], P[(i + 3) % 4]].map(q => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; }), v = [n[0][0] + n[1][0], n[0][1] + n[1][1]], l = Math.hypot(...v) || 1, sin = Math.sqrt(Math.max(.05, 1 - l * l / 4)), r = Math.min(1.7, .72 / sin); return [p[0] + v[0] / l * r, p[1] + v[1] / l * r, T[i]]; }).filter(x => x[2]) });
  const vierWinkel = (r, st) => { for (let i = 0; i < 400; i++) { const a = st * z(r, Math.ceil(60 / st), Math.floor(125 / st)), b = st * z(r, Math.ceil(60 / st), Math.floor(125 / st)), c = st * z(r, Math.ceil(60 / st), Math.floor(125 / st)), d = 360 - a - b - c; if (d < 55 || d > 130) continue; const P = vierPts(a, b, c); if (P && Math.max(...P.map(p => p[1])) < 6) return { w: [a, b, c, d], P }; } return { w: [90, 90, 90, 90], P: [[0, 0], [6, 0], [6, 4], [0, 4]] }; };
  const V4 = vierPts(95, 80, 110, 3.6);
  const V5 = vierPts(105, 70, 100, 3.2);

  Fertig('winkel.parallel', {
    merk: 'Parallel: überall gleich weit weg. Senkrecht: eine Ecke wie beim Blatt Papier.',
    clip: [
      ['Bahnschienen treffen sich nie. Woran liegt das?', gitter([str([0, 1], [9, 1]), str([0, 3], [9, 3])])],
      ['Der Abstand bleibt überall gleich. Das heißt parallel.', gitter([str([0, 1], [9, 1]), str([0, 3], [9, 3])], { dash: [[[1, 1], [1, 3]], [[4.5, 1], [4.5, 3]], [[8, 1], [8, 3]]], lab: [[1.5, 2, '2'], [5, 2, '2'], [8.5, 2, '2']] })],
      ['Und diese zwei? Treffen sie sich irgendwann?', gitter([str([0, 1], [6, 1]), str([0, 4], [6, 2])], { dash: [[[0, 1], [0, 4]], [[6, 1], [6, 2]]], lab: [[.5, 2.5, '3'], [6.5, 1.5, '1']] }), { frage: ['nein', 'ja'], ok: 1 }],
      ['Ja. Der Abstand wird immer kleiner: nicht parallel.', gitter([str([0, 1], [10.5, 1]), str([0, 4], [10.5, .5])])],
      ['Senkrecht heißt: Sie kreuzen sich wie eine Blattecke.', gitter([sek(4, 2, .8, 0, 90), str([0, 2], [9, 2]), str([4, 0], [4, 4])])],
      ['Auch schräg: Die Blattecke passt, also senkrecht.', gitter([sek(4, 2, .8, 26.6, 116.6), str([0, 0], [8, 4]), str([5, 0], [3, 4])])],
      ['Den Abstand misst du senkrecht: Das ist der kürzeste Weg.', gitter([sek(4, 1, .6, 0, 90), str([0, 1], [9, 1]), str([4, 4], [0, 1]), str([4, 4], [8, 1]), pkt(4, 4)], { dash: [[[4, 4], [4, 1]]], lab: [[4.4, 2.3, '3'], [1.3, 2.9, '5'], [6.7, 2.9, '5'], [3.4, 4.2, 'P']] })],
      ['Parallel: gleicher Abstand. Senkrecht: wie eine Blattecke.', gitter([sek(4, 1, .6, 0, 90), sek(4, 3, .6, 0, 90), str([0, 1], [9, 1]), str([0, 3], [9, 3]), str([4, 0], [4, 4])])]
    ],
    zeig: [
      ['Ist b parallel zu a? Zähle die Kästchen: a geht 3 nach rechts und 1 nach oben.', gitter([str([1, 3], [4, 4]), str([6, 1], [9, 2])], { dash: [[[1, 3], [4, 3], [4, 4]]], lab: [[2.3, 4.2, 'a'], [7.3, 2.2, 'b'], [2.5, 2.5, '3'], [4.4, 3.4, '1']] })],
      ['b geht auch 3 nach rechts und 1 nach oben. Gleiche Richtung: b ist parallel zu a.', gitter([str([1, 3], [4, 4]), str([6, 1], [9, 2])], { dash: [[[1, 3], [4, 3], [4, 4]], [[6, 1], [9, 1], [9, 2]]], lab: [[2.3, 4.2, 'a'], [7.3, 2.2, 'b'], [2.5, 2.5, '3'], [4.4, 3.4, '1'], [7.5, .5, '3'], [9.4, 1.4, '1']] })],
      ['Für parallel gibt es ein Zeichen: zwei Striche.', big('a ∥ b')],
      ['Ist c senkrecht zu a? Halte eine Blattecke an die Stelle, wo sie sich treffen. Sie passt genau.', gitter([sek(4, 4, .7, 198.4, 288.4), str([1, 3], [4, 4]), str([4, 4], [5, 1]), str([6, 1], [9, 2])], { lab: [[2.3, 4.2, 'a'], [7.3, 2.2, 'b'], [5.1, 2.6, 'c']] })],
      ['Also ist c senkrecht zu a. Auch dafür gibt es ein Zeichen.', big('c ⊥ a')]
    ],
    anders: [
      ['Falte ein Blatt wie einen Fächer. Alle Knicke sind parallel.', fig([[[[0, 0], [7, 0], [7, 4.5], [0, 4.5]]]], { dash: [[[1.75, 0], [1.75, 4.5]], [[3.5, 0], [3.5, 4.5]], [[5.25, 0], [5.25, 4.5]]] })],
      ['Falte jetzt einen Knick genau auf sich selbst.', fig([[[[0, 0], [7, 0], [7, 4.5], [0, 4.5]]]], { dash: [[[3.5, 0], [3.5, 4.5]]] })],
      ['Der neue Knick steht senkrecht auf dem alten. Es entstehen vier Blattecken.', fig([[[[0, 0], [7, 0], [7, 4.5], [0, 4.5]]], sek(3.5, 2.2, .7, 0, 90)], { dash: [[[3.5, 0], [3.5, 4.5]], [[0, 2.2], [7, 2.2]]] })]
    ],
    gen: [
      (s, r) => {
        const par = r() < .5, start = [[[3, 0], [0, 3], [2, 2], [2, -2]], [[2, 1], [1, 2], [2, -1], [1, -2]], [[3, 1], [1, 3], [3, -1], [3, 2], [2, 3], [3, -2]]][s - 1];
        const alle = [[3, 0], [0, 3], [2, 2], [2, -2], [2, 1], [1, 2], [2, -1], [1, -2], [3, 1], [1, 3], [3, -1], [1, -3], [3, 2], [2, 3], [3, -2], [2, -3]].slice(0, [8, 12, 16][s - 1]);
        const a = aus(r, start), x = b => a[0] * b[1] - a[1] * b[0], p = b => a[0] * b[0] + a[1] * b[1], lot = [-a[1], a[0]], L = lot[0] < 0 || (!lot[0] && lot[1] < 0) ? [-lot[0] || 0, -lot[1] || 0] : lot;
        const n1 = z(r, 1, 3), n2 = n1 === 3 ? 1 : n1 === 1 ? 2 : 1, rest = mische(r, alle.filter(b => x(b) && p(b))).slice(0, 5 - n1 - n2);
        const liste = [a, ...mische(r, [...Array(n1).fill(par ? a : L), ...Array(n2).fill(par ? L : a), ...rest])], wort = par ? 'parallel' : 'senkrecht';
        const poly = [], lab = []; liste.forEach(([u, v], i) => { const X = i % 3 * 4 + (3 - u) / 2 - ((3 - u) % 2 ? .5 : 0), Y = (i < 3 ? 4 : 0) + (v < 0 ? -v : 0), l = Math.hypot(u, v), t = v < 0 ? -1 : 1; poly.push(str([X, Y], [X + u, Y + v])); lab.push([nah(X + u / 2 + t * v / l * .55), nah(Y + v / 2 - t * u / l * .55), 'abcdef'[i]]); });
        return zahl(`Wie viele der anderen Strecken sind ${wort} zu a?`, n1, '', par ? 'Parallel heißt: Sie laufen genau in dieselbe Richtung.' : 'Senkrecht heißt: Sie bilden mit a eine Ecke wie beim Blatt Papier.', `${n1 === 1 ? 'Es ist die Strecke' : 'Es sind die Strecken'} ${liste.map((b, i) => [b, 'abcdef'[i]]).slice(1).filter(([b]) => par ? !x(b) : !p(b)).map(e => e[1]).join(', ')}. ${par ? `Zähle die Kästchen: ${n1 === 1 ? 'Sie geht' : 'Sie gehen'} wie a ${a[0] && a[1] ? `${a[0]} nach rechts und ${Math.abs(a[1])} nach ${a[1] > 0 ? 'oben' : 'unten'}` : a[0] ? 'nur nach rechts' : 'nur nach oben'}. Gleiche Richtung heißt parallel.` : 'Schieb sie in Gedanken an a heran. Dann passt genau eine Blattecke dazwischen. Das heißt senkrecht.'}`, gitter(poly, { lab }), {
          fallen: [[n2, 'begriff', par ? 'Hast du die senkrechten gezählt? Gesucht sind die, die in dieselbe Richtung laufen.' : 'Hast du die parallelen gezählt? Gesucht sind die, die mit a eine Ecke wie beim Blatt Papier bilden.'], [n1 + 1, 'ablesen', par ? 'Zähle a selbst nicht mit. Vergleiche die anderen mit den Kästchen.' : 'Eine davon steht schräg zu a. Prüfe sie mit einer Blattecke.'], [n1 - 1, 'ablesen', 'Eine fehlt noch. Auch Strecken, die weiter weg liegen, zählen mit.']]
        });
      },
      (s, r) => {
        const [a, L, knapp] = aus(r, [[[[1, 0], [0, 1], [2, 1]], [[1, 1], [1, -1], [2, 1]], [[0, 1], [1, 0], [1, 2]], [[1, -1], [1, 1], [1, 0]]], [[[2, 1], [1, -2], [1, 1]], [[1, 2], [2, -1], [1, 1]], [[2, -1], [1, 2], [1, 1]], [[1, -2], [2, 1], [1, -1]]], [[[3, 1], [1, -3], [4, 1]], [[3, -1], [1, 3], [1, 2]], [[4, 1], [1, -4], [3, 1]], [[1, 3], [3, -1], [2, -1]], [[3, 2], [2, -3], [1, -1]]]][s - 1]), w = z(r, 0, 2), b = [a, L, knapp][w];
        const M = [4.5, 3], lang = ([u, v], [x, y]) => { const k = Math.min(4.5 / Math.max(Math.abs(u), .01), 3 / Math.max(Math.abs(v), .01)) * .98; return str([nah(x - u * k), nah(y - v * k)], [nah(x + u * k), nah(y + v * k)]); };
        const d = w ? [0, 0] : Math.abs(a[0]) >= Math.abs(a[1]) ? [0, 2] : [2, 0], p1 = lang(a, [M[0] - d[0] / 2, M[1] - d[1] / 2]), p2 = lang(b, [M[0] + d[0] / 2, M[1] + d[1] / 2]).map(q => q.map(([x, y]) => [x, y]));
        const n = ['parallel', 'senkrecht', 'weder noch'], satz = ['Parallel heißt: Der Abstand bleibt überall gleich. Prüfe an zwei Stellen.', 'Senkrecht heißt: Alle vier Ecken sind wie beim Blatt Papier. Halte eine Ecke daran.', 'Prüfe noch einmal genauer. Zähle die Kästchen auf beiden Geraden.'];
        return wahl(r, 'Wie liegen die beiden Geraden zueinander?', n[w], n.map((t, i) => [t, 'begriff', satz[i]]).filter((_, i) => i !== w), 'Bleibt der Abstand gleich? Oder entsteht eine Ecke wie beim Blatt Papier?', ['Der Abstand ist überall gleich. Sie sind parallel.', 'Sie kreuzen sich wie eine Blattecke. Sie sind senkrecht zueinander.', 'Sie kreuzen sich, aber eine Blattecke passt nicht hinein. Also weder parallel noch senkrecht.'][w], gitter([p1, p2, str([9, 6], [9, 6])]));
      },
      (s, r) => {
        const d = z(r, 2, 4), k = 1.2, g = aus(r, [[0], [0, 180], [25, 40, -25, -40]][s - 1]), f = [-z(r, 4, 6) / 2, 0, z(r, 4, 6) / 2], p = ([x, y]) => pol(0, 0, k * Math.hypot(x, y), Math.atan2(y, x) / G + g), len = x => de(rund(Math.hypot(x, d), 1));
        const lab = f.map(x => [...p([x, s === 3 ? -.95 : -.5]), `${len(x)} cm`]);
        return zahl('Wie groß ist der Abstand von P zur Geraden g?', d, 'cm', 'Der Abstand ist der kürzeste Weg von P zu g. Er steht senkrecht auf g.', `Abstand heißt: der kürzeste Weg von P zu g. Das ist der Weg, der senkrecht auf g trifft: ${d} cm. Die schrägen Wege sind länger.`,
          fig([str(p([-3.8, 0]), p([3.8, 0])), ...f.map(x => str(p([0, d]), p([x, 0]))), pkt(...p([0, d]))], { lab: [[...p([0, d + .5]), 'P'], [...p([3.7, .4]), 'g'], ...lab], w: 9.6 }), { fallen: f.filter(x => x).map(x => [rund(Math.hypot(x, d), 1), 'begriff', 'Dieser Weg ist schräg. Der Abstand ist der kürzeste Weg, er trifft senkrecht auf g.']) });
      }
    ]
  });

  Fertig('winkel.arten', {
    merk: 'Kleiner als die Blattecke: spitz. Größer: stumpf. Über die gerade Linie hinaus: überstumpf.',
    clip: [
      ['Tür einen Spalt offen oder weit auf? Das misst ein Winkel.', zweiWinkel(20, 110)],
      ['Gemessen wird in Grad. Die Blattecke hat 90 Grad: ein rechter Winkel.', fig([[[[0, 0], [6, 0], [6, 4], [0, 4]]], sek(0, 0, 1.2, 0, 90)], { lab: [[2, 1.3, '90°']] })],
      ['Kleiner als die Blattecke heißt spitz. Größer heißt stumpf.', zweiWinkel(40, 130, 'spitz', 'stumpf', true)],
      ['Und dieser hier? Gestrichelt: die Blattecke.', winkelBild(115, 0, '', 90), { frage: ['spitz', 'stumpf'], ok: 1 }],
      ['Stumpf: weiter offen als die Blattecke.', winkelBild(115, 0, '115°', 90)],
      ['Zwei Blattecken ergeben eine gerade Linie: 180 Grad, gestreckt.', fig([sek(0, 0, 1.2, 0, 90, 'gelb'), sek(0, 0, 1.2, 90, 180), str([-3, 0], [0, 0]), str([0, 0], [3, 0])], { dash: [[[0, 0], [0, 2.4]]], lab: [[1.6, 1.4, '90°'], [-1.6, 1.4, '90°']], w: 6.4 })],
      ['Noch weiter heißt überstumpf. Ganz herum: 360 Grad.', winkelBild(250, 0, '250°')],
      ['Fünf Namen, ein Maß: die Blattecke.', { ...tab(['spitz', 'kleiner als 90°'], ['recht', 'genau 90°'], ['stumpf', '90° bis 180°'], ['gestreckt', 'genau 180°'], ['überstumpf', 'über 180°']), nohead: true }]
    ],
    zeig: [
      ['Dieser Winkel hat 125°. Welche Winkelart ist das?', winkelBild(125, 0, '125°')],
      ['Vergleiche mit der Blattecke. 125° ist mehr als 90°.', winkelBild(125, 0, '125°', 90)],
      ['Vergleiche mit der geraden Linie. 125° ist weniger als 180°.', winkelBild(125, 0, '125°', 180)],
      ['Zwischen 90° und 180° heißt ein Winkel stumpf. 125° ist also ein stumpfer Winkel.', tab(['Größe', 'Name'], ['unter 90°', 'spitz'], ['90°', 'recht'], ['zwischen 90° und 180°', 'stumpf'], ['180°', 'gestreckt'], ['über 180°', 'überstumpf'])]
    ],
    anders: [
      ['Ein Winkel ist auch eine Drehung. Dreh dich ein Viertel herum: Das sind 90°.', winkelBild(90, 0, '90°')],
      ['Eine halbe Drehung: Du schaust nach hinten. Das sind 2 · 90° = 180°, ein gestreckter Winkel.', winkelBild(180, 0, '180°')],
      ['Drei Viertel herum sind 3 · 90° = 270°. Alles über 180° heißt überstumpf.', winkelBild(270, 0, '270°')],
      ['Einmal ganz herum sind 4 · 90° = 360°. Drehst du weniger als ein Viertel, ist der Winkel spitz.', rund4]
    ],
    gen: [
      (s, r) => {
        const N = ['spitz', 'recht', 'stumpf', 'gestreckt', 'überstumpf'], S = { spitz: 'Spitze Winkel sind kleiner als die Ecke von einem Blatt Papier.', recht: 'Ein rechter Winkel ist genau so groß wie die Ecke von einem Blatt Papier.', stumpf: 'Stumpfe Winkel liegen zwischen 90° und 180°.', gestreckt: 'Ein gestreckter Winkel ist eine gerade Linie.', überstumpf: 'Überstumpfe Winkel sind größer als eine gerade Linie.' };
        const n = aus(r, s === 1 ? N.slice(0, 3) : N), a = { spitz: s === 3 ? z(r, 78, 89) : 5 * z(r, 5, 13), recht: 90, stumpf: s === 3 ? aus(r, [91, 93, 96, 172, 178]) : 5 * z(r, 22, 32), gestreckt: 180, überstumpf: s === 3 ? z(r, 183, 200) : 10 * z(r, 21, 30) }[n], rot = s === 1 ? 0 : 15 * z(r, 0, 23);
        const i = N.indexOf(n), f = [N[i - 1], N[i + 1], N[i + 2], N[i - 2]].filter(x => x && (s > 1 || N.indexOf(x) < 3)).slice(0, 2);
        return wahl(r, s === 3 ? `Ein Winkel hat ${a}°. Wie heißt diese Winkelart?` : 'Wie heißt diese Winkelart?', n, f.map(x => [x, 'begriff', S[x]]), 'Vergleiche mit der Ecke von einem Blatt Papier und mit einer geraden Linie.', `Der Winkel hat ${a}°. ${{ spitz: 'Das ist weniger als 90°', recht: 'Das ist genau eine Blattecke', stumpf: 'Das liegt zwischen 90° und 180°', gestreckt: 'Das ist genau eine gerade Linie', überstumpf: 'Das ist mehr als 180°' }[n]}, also ${n}.`, s === 3 ? big(`${a}°`) : winkelBild(a, rot));
      },
      (s, r) => {
        const st = s < 3 ? 5 : 1, art = aus(r, ['spitz', 'stumpf']), sp = z(r, 1, 1 + s), stu = sp === 2 ? z(r, 1, 2) === 1 ? 1 : 3 : 2, spL = new Set(), stL = new Set(); while (spL.size < sp) spL.add(st * z(r, Math.ceil(20 / st), Math.floor(89 / st))); while (stL.size < stu) stL.add(st * z(r, Math.ceil(91 / st), Math.floor(175 / st)));
        const u = s > 1 ? [5 * z(r, 38, 60)] : [], l = mische(r, [...spL, ...stL, 90, ...u]), n = art === 'spitz' ? sp : stu;
        const t = l.map(x => `${x}°`), h = Math.ceil(t.length / 2);
        return zahl(`Wie viele dieser Winkel sind ${art}?`, n, '', art === 'spitz' ? 'Spitz heißt: kleiner als die Ecke von einem Blatt Papier.' : 'Stumpf heißt: größer als eine Blattecke, aber kleiner als eine gerade Linie.', `${art === 'spitz' ? 'Spitz heißt: kleiner als die Blattecke mit 90°.' : 'Stumpf heißt: zwischen 90° und 180°.'} ${n === 1 ? 'Das ist nur' : 'Das sind'} ${l.filter(x => art === 'spitz' ? x < 90 : x > 90 && x < 180).map(x => `${x}°`).join(', ')}. ${art === 'stumpf' && u.length ? `90° heißt recht, ${u[0]}° ist überstumpf. Beide zählen nicht mit.` : '90° selbst heißt recht und zählt nicht mit.'}`, big([t.slice(0, h).join('  '), t.slice(h).join('  ')]), {
          fallen: [[art === 'spitz' ? stu : sp, 'begriff', 'Spitz und stumpf sind vertauscht. Spitz heißt: kleiner als eine Blattecke.'], [n + 1, 'begriff', art === 'spitz' ? 'Genau 90° heißt recht. Dieser Winkel zählt nicht mit.' : s > 1 ? 'Zählst du auch 90° oder mehr als 180° mit? Diese Winkel heißen anders.' : 'Genau 90° heißt recht. Dieser Winkel zählt nicht mit.'], ...(s > 1 && art === 'stumpf' ? [[n + 2, 'begriff', '90° und Winkel über 180° haben eigene Namen. Sie zählen nicht mit.']] : [])]
        });
      },
      (s, r) => {
        const [a, G0, wort] = [[5 * z(r, 3, 16), 90, 'zu einem rechten Winkel'], [z(r, 0, 1) ? 5 * z(r, 20, 34) : 5 * z(r, 4, 17), 180, 'zu einem gestreckten Winkel'], [z(r, 100, 340), 360, 'zu einer ganzen Drehung']][s - 1], n = G0 - a;
        return zahl(`Ein Winkel hat ${a}°. Wie viel Grad fehlen bis ${wort}?`, n, '°', ['Ein rechter Winkel ist eine Blattecke.', 'Ein gestreckter Winkel ist eine gerade Linie. Das sind zwei Blattecken.', 'Eine ganze Drehung sind vier Blattecken.'][s - 1], `${['Die Blattecke hat 90°. Das ist der rechte Winkel.', 'Ein gestreckter Winkel hat 180°: zwei Blattecken mit je 90°.', 'Eine ganze Drehung hat 360°: vier Blattecken mit je 90°.'][s - 1]} Gesucht ist, was von ${a}° bis dahin fehlt: ${G0}° − ${a}° = ${n}°.`, winkelBild(a, 0, `${a}°`, G0), {
          fallen: [[90, 180, 360].filter(x => x !== G0 && x > a).map(x => [x - a, 'begriff', `Du hast bis ${x}° gerechnet. Überlege noch einmal, wie viel Grad ${['ein rechter Winkel', 'ein gestreckter Winkel', 'eine ganze Drehung'][s - 1]} hat.`]), [[n + 10, 'rechnen', 'Knapp daneben. Rechne zuerst bis zum nächsten Zehner.'], [n - 10, 'rechnen', 'Knapp daneben. Rechne zuerst bis zum nächsten Zehner.']]].flat().filter(e => e[0] > 0), schritte: [[`Wie viel Grad hat ${['ein rechter Winkel', 'ein gestreckter Winkel', 'eine ganze Drehung'][s - 1]}?`, G0], [`Wie viel fehlt von ${a}° bis ${G0}°?`, n]]
        });
      }
    ]
  });

  Fertig('winkel.messen', {
    merk: 'Zähl von der 0 aus, auf der ein Schenkel liegt. Probe: spitz oder stumpf?',
    clip: [
      ['Wie viel Grad hat dieser Winkel? Miss mit dem Geodreieck.', winkelBild(50, 0, '?')],
      ['Die Spitze heißt Scheitel, die zwei Linien heißen Schenkel.', scheitelBild],
      ['Leg die Mitte der Kante auf den Scheitel, die Kante auf einen Schenkel.', geo(50)],
      ['Der andere Schenkel zeigt auf 50 und auf 130. Welche Zahl gilt?', geo(50), { frage: ['130°', '50°'], ok: 1 }],
      ['Zähl ab der 0, auf der der Schenkel liegt: 10, 20, 30, 40, 50.', geo(50, false, true)],
      ['Probe: Der Winkel ist spitz. Also 50 Grad, nicht 130.', winkelBild(50, 0, '50°', 90)],
      ['Liegt der Schenkel links, zählst du von der linken 0.', geo(40, true, true)]
    ],
    zeig: [
      ['Wie groß ist dieser Winkel? Schätze zuerst: Er ist weiter offen als eine Blattecke, also stumpf.', winkelBild(130, 0, '', 90)],
      ['Lege die Mitte der Kante auf den Scheitel (die Spitze) und die Kante auf einen Schenkel (eine Linie).', geo(130)],
      ['Der andere Schenkel zeigt auf eine Stelle mit zwei Zahlen: 130 und 50.', big('130 oder 50?')],
      ['Zähle von der 0 aus, auf der der erste Schenkel liegt: 10, 20, 30 und so weiter bis 130.', geo(130, false, true)],
      ['Probe: Dein Winkel ist stumpf, also größer als 90°. Er hat 130°.', big('[130°]')]
    ],
    anders: [
      ['Die Uhr hilft beim Schätzen. Eine ganze Runde hat 360° und 12 Stunden.', { k: 'clock', h: 3 }],
      ['Von einer Stunde zur nächsten sind es 360° : 12 = 30°.', { k: 'clock', h: 1 }],
      ['Um 4 Uhr liegen vier Stunden dazwischen: 4 · 30° = 120°.', { k: 'clock', h: 4 }]
    ],
    gen: [
      (s, r) => {
        const li = r() < .5, a = [() => aus(r, [30, 60, 120, 150]), () => { let x; do x = 10 * z(r, 2, 16); while (x % 30 === 0); return x; }, () => 10 * z(r, 2, 15) + 5][s - 1](), art = a < 90 ? 'spitz' : 'stumpf';
        return zahl('Wie groß ist der pinke Winkel?', a, '°', 'Zähl von der 0 aus, auf der ein Schenkel liegt. Probe: Ist der Winkel spitz oder stumpf?', `Von der 0 am Schenkel aus gezählt sind es ${a}°. Probe: Der Winkel ist ${art}, also ${a}° und nicht ${180 - a}°.`, geo(a, li), {
          fallen: [[180 - a, 'ablesen', 'Das ist die andere Zahl an dieser Stelle. Zähl von der 0 aus, auf der ein Schenkel liegt.'], ...[10, 5, -10, -5].map(d => [a + d, 'ablesen', 'Ganz nah dran. Von Strich zu Strich sind es 10°. Zähle noch einmal.'])], schritte: [['Vergleiche zuerst: Wie viel Grad hat eine Blattecke?', 90], [`Dein Winkel ist ${art}. Welche der zwei Zahlen passt?`, a]]
        });
      },
      (s, r) => {
        if (s === 1) { const h = z(r, 2, 5); return zahl(`Von einer Stunde zur nächsten sind es 30°. Es ist ${h} Uhr. Wie groß ist der kleinere Winkel zwischen den Zeigern?`, 30 * h, '°', 'Zähle die Stunden zwischen den Zeigern. Jede Stunde sind 30°.', `Um ${h} Uhr steht der große Zeiger auf der 12, der kleine auf der ${h}. Dazwischen liegen ${h} Stunden mit je 30°: ${h} · 30° = ${30 * h}°.`, { k: 'clock', h }, { fallen: [[5 * h, 'einheit', 'Das sind die Minuten auf der Uhr. Gesucht sind Grad.'], [360 - 30 * h, 'begriff', 'Das ist der große Winkel außen herum. Gesucht ist der kleinere.'], [h, 'ablesen', 'Das sind die Stunden. Wie viel Grad gehören zu einer Stunde?'], [10 * h, 'rechnen', 'Eine Stunde sind mehr als 10°. Teile 360° durch 12.']], schritte: [['Wie viel Grad liegen zwischen zwei Stunden? Rechne 360 : 12.', 30], [`Wie viel Grad sind es bei ${h} Stunden?`, 30 * h]] }); }
        const m = s === 2 ? 5 * z(r, 2, 11) : aus(r, [2, 3, 4, 6, 7, 8, 9, 11, 12, 13, 14, 16]), pic = fig([kr(0, 0, 2.7, 'gelb'), sek(0, 0, 1.5, 90 - 6 * m, 90, 'pink'), str([0, 0], [0, 2.3]), str([0, 0], pol(0, 0, 2.3, 90 - 6 * m))]);
        return zahl(`Der große Zeiger wandert ${m} Minuten weiter. Um wie viel Grad dreht er sich?`, 6 * m, '°', 'In 60 Minuten dreht er sich um 360°. Wie viel Grad sind das in einer Minute?', `In 60 Minuten schafft der Zeiger die ganze Runde, also 360°. In einer Minute sind das 360° : 60 = 6°. In ${m} Minuten: ${m} · 6° = ${6 * m}°.`, pic, { fallen: [[m, 'einheit', 'Das sind die Minuten. Gesucht sind Grad.'], [360 - 6 * m, 'begriff', 'Das ist der Rest bis zur vollen Runde. Gesucht ist der Weg vom Zeiger.'], [30 * m, 'einheit', '30° gehören zu 5 Minuten, nicht zu einer.']], schritte: [['Wie viel Grad dreht er sich in 1 Minute? Rechne 360 : 60.', 6], [`Wie viel Grad sind das in ${m} Minuten?`, 6 * m]] });
      },
      (s, r) => { const a = aus(r, [[30, 45, 60, 120, 135, 150], [20, 40, 50, 70, 110, 130, 160], [25, 35, 55, 75, 105, 115, 125, 155]][s - 1]), t = s === 3 ? 5 : 10; return { type: 'angle', q: `Schätze: Drehe einen Winkel von ${a}°.`, lo: a - t, hi: a + t, solution: a, hint: a < 90 ? 'Eine Blattecke hat 90°. Dein Winkel ist kleiner.' : 'Eine Blattecke hat 90°. Dein Winkel ist größer.', why: a < 90 ? `${a}° ist kleiner als die Blattecke mit 90°, also spitz. Bis zur Blattecke fehlen ${90 - a}°.` : `${a}° ist mehr als die Blattecke mit 90°. Dreh erst bis zur Blattecke, dann noch ${a - 90}° weiter.` }; }
    ]
  });

  Fertig('winkel.dreieck', {
    merk: 'Zähl die zwei bekannten Winkel zusammen. Der Rest bis 180° ist der dritte.',
    clip: [
      ['Drei Winkel im Dreieck. Wie viel Grad sind das zusammen?', fig(eck3(60, 70))],
      ['Probier es aus: Reiß alle drei Ecken ab.', fig([sek(0, 0, 1.6, 0, 60, 'gelb'), sek(3, 0, 1.6, 50, 100, 'green'), sek(6.4, 0, 1.6, 90, 160, 'blau')])],
      ['Leg die Spitzen aneinander: Es entsteht eine gerade Linie, 180 Grad.', fig(halb(60, 70, 0, 0, 2.6))],
      ['Auch bei diesem flachen Dreieck: wieder eine gerade Linie, 180 Grad.', fig([...eck3(25, 30, 8, 0, 3.2), ...halb(25, 30, 4, 0)])],
      ['Du kennst 60 Grad und 70 Grad. Wie groß ist der dritte Winkel?', eck3T(60, 70, ['60°', '70°', '?']), { frage: ['130°', '50°'], ok: 1 }],
      ['Zusammen sind 60 und 70 erst 130. Bis 180 fehlen noch 50.', big(['60 + 70 = 130', '180 − 130 = [50]'])],
      ['Merke: Zwei Winkel zusammenzählen. Der Rest bis 180 ist der dritte.', eck3T(60, 70, ['60°', '70°', '50°'])]
    ],
    zeig: [
      ['Zwei Winkel kennst du: 40° und 75°. Wie groß ist der dritte?', drei(40, 75, { A: '40°', B: '75°', C: '?' })],
      ['Zähle die beiden zusammen.', big('40° + 75° = 115°')],
      ['Alle drei ergeben zusammen 180°. Wie viel fehlt noch?', big('180° − 115° = 65°')],
      ['Der dritte Winkel hat 65°.', drei(40, 75, { A: '40°', B: '75°', C: '65°' })]
    ],
    anders: [
      ['Ein Rechteck hat vier Blattecken: 4 · 90° = 360°.', fig([[[[0, 0], [6, 0], [6, 3.5], [0, 3.5]]]], { lab: [[.7, .5, '90°'], [5.3, .5, '90°'], [5.3, 3, '90°'], [.7, 3, '90°']] })],
      ['Schneide es schräg durch. Es entstehen zwei gleiche Dreiecke.', fig([[[[0, 0], [6, 0], [6, 3.5]]], [[[0, 0], [6, 3.5], [0, 3.5]], 'blau']])],
      ['Jedes der beiden Dreiecke bekommt die Hälfte von 360°. Das sind 180°.', big('360° : 2 = 180°')]
    ],
    gen: [
      (s, r) => {
        const st = [10, 5, 1][s - 1]; let a, b, c; do { a = st * z(r, Math.ceil(25 / st), Math.floor(115 / st)); b = st * z(r, Math.ceil(25 / st), Math.floor(100 / st)); c = 180 - a - b; } while (c < 25 || c > 120 || (s === 3 && (a % 5 === 0 || b % 5 === 0)));
        const L = mische(r, ['A', 'B', 'C']), W = { A: a, B: b, C: c }, x = W[L[2]], [p, q] = [W[L[0]], W[L[1]]], lab = { [L[0]]: `${p}°`, [L[1]]: `${q}°`, [L[2]]: '?' };
        return zahl(`Im Dreieck kennst du zwei Winkel: ${p}° und ${q}°. Wie groß ist der dritte?`, x, '°', 'Alle drei Winkel ergeben zusammen eine gerade Linie.', `Alle drei Winkel im Dreieck ergeben zusammen 180°. Zwei kennst du: ${p}° + ${q}° = ${p + q}°. Der Rest bis 180° ist der dritte: 180° − ${p + q}° = ${x}°.`, drei(a, b, lab), {
          fallen: [[p + q, 'schritt', 'Das ist die Summe der beiden Winkel. Wie viel fehlt noch bis 180°?'], [360 - p - q, 'formel', '360° gehören zum Viereck. Wie viel sind es beim Dreieck?'], [180 - p, 'schritt', 'Du hast erst einen Winkel abgezogen. Der zweite fehlt noch.'], [180 - q, 'schritt', 'Du hast erst einen Winkel abgezogen. Der zweite fehlt noch.'], [x + 10, 'rechnen', 'Der Weg stimmt. Rechne das Minus noch einmal in Ruhe nach.'], [x - 10, 'rechnen', 'Der Weg stimmt. Rechne das Minus noch einmal in Ruhe nach.']], schritte: [[`Wie viel sind ${p}° und ${q}° zusammen?`, p + q], [`Wie viel fehlt von ${p + q}° bis 180°?`, x]]
        });
      },
      (s, r) => {
        if (s === 3) { const c = 2 * z(r, 10, 60), x = (180 - c) / 2; return zahl(`In einem Dreieck sind zwei Winkel gleich groß. Der dritte hat ${c}°. Wie groß ist jeder der beiden?`, x, '°', 'Wie viel Grad bleiben für die beiden zusammen übrig?', `Alle drei Winkel ergeben zusammen 180°. Ohne die ${c}° bleiben für die zwei gleichen 180° − ${c}° = ${180 - c}°. Jeder bekommt die Hälfte: ${x}°.`, drei(x, x, { A: '?', B: '?', C: `${c}°` }), { fallen: [[180 - c, 'schritt', 'Das ist für beide zusammen. Gesucht ist einer davon.'], [c, 'begriff', 'Gleich groß sind die beiden anderen Winkel, nicht dieser.'], [c / 2, 'operation', 'Halbiert wird das, was bis 180° noch übrig ist.']], schritte: [[`Wie viel bleibt übrig, wenn du ${c}° von 180° abziehst?`, 180 - c], ['Zwei gleiche Winkel teilen sich das. Wie viel bekommt jeder?', x]] }); }
        const a = s === 1 ? 10 * z(r, 2, 6) : z(r, 21, 62), x = 90 - a, li = r() < .5;
        return zahl(`Ein Dreieck hat einen rechten Winkel und einen Winkel von ${a}°. Wie groß ist der dritte Winkel?`, x, '°', 'Ein rechter Winkel hat 90°. Damit kennst du schon zwei Winkel.', `Der rechte Winkel hat 90°. Mit den ${a}° sind das schon ${90 + a}°. Alle drei ergeben zusammen 180°. Also fehlen noch 180° − ${90 + a}° = ${x}°.`, li ? drei(a, 90, { A: `${a}°`, C: '?' }, { r: 'B' }) : drei(90, a, { B: `${a}°`, C: '?' }, { r: 'A' }), {
          fallen: [[180 - a, 'schritt', 'Der rechte Winkel braucht auch Platz. Zieh ihn noch ab.'], [90 + a, 'schritt', 'Das ist die Summe der beiden Winkel. Wie viel fehlt noch bis 180°?'], [a, 'regel', 'Gleich groß sind sie hier nicht. Rechne von 180° aus.'], [x + 10, 'rechnen', 'Der Weg stimmt. Rechne das Minus noch einmal in Ruhe nach.']], schritte: [['Wie viel Grad hat ein rechter Winkel?', 90], [`Wie viel sind 90° und ${a}° zusammen?`, 90 + a], [`Wie viel fehlt von ${90 + a}° bis 180°?`, x]]
        });
      },
      (s, r) => {
        const st = [10, 5, 1][s - 1], a = st * z(r, Math.ceil(35 / st), Math.floor(75 / st)), b = st * z(r, Math.ceil(35 / st), Math.floor(75 / st)), d = aus(r, [0, 1, -1]) * [20, 10, 2][s - 1], c = 180 - a - b + d, S = a + b + c, T = ['Ja', 'Nein, zusammen ist es zu viel', 'Nein, zusammen ist es zu wenig'], w = d === 0 ? 0 : d > 0 ? 1 : 2;
        return wahl(r, `Gibt es ein Dreieck mit den Winkeln ${a}°, ${b}° und ${c}°?`, T[w], T.map((t, i) => [t, i ? 'rechnen' : 'regel', i ? 'Zähle die drei Winkel noch einmal zusammen und vergleiche mit 180°.' : 'Nicht jede Mischung passt. Zähle die drei Winkel zusammen.']).filter((_, i) => i !== w), 'Zähle alle drei zusammen. Welche Summe muss herauskommen?', `Im Dreieck ergeben die drei Winkel immer genau 180°. Hier: ${a}° + ${b}° + ${c}° = ${S}°. ${w === 0 ? 'Das passt. Also gibt es dieses Dreieck.' : w === 1 ? `Das sind ${d}° zu viel. Also gibt es dieses Dreieck nicht.` : `Es fehlen ${-d}°. Also gibt es dieses Dreieck nicht.`}`, big([`${a}° + ${b}°`, `+ ${c}° = ?`]));
      }
    ]
  });

  Fertig('winkel.viereck', {
    merk: 'Im Viereck sind es zusammen 360°. Zähl drei Winkel zusammen: Der Rest ist der vierte.',
    clip: [
      ['Dreieck: 180 Grad. Und wie viel hat ein Viereck?', vierBild(V4, ['?', '?', '?', '?'])],
      ['Schneide es von Ecke zu Ecke durch: zwei Dreiecke.', fig([[[V4[0], V4[1], V4[2]], 'gelb'], [[V4[0], V4[2], V4[3]], 'pink']])],
      ['Jedes Dreieck hat 180 Grad. Wie viel haben beide zusammen?', fig([[[V4[0], V4[1], V4[2]], 'gelb'], [[V4[0], V4[2], V4[3]], 'pink']], { lab: [[4.2, 1.2, '180°'], [1.8, 2.6, '180°']] }), { frage: ['180°', '360°'], ok: 1 }],
      ['2 mal 180 sind 360. So viel haben die vier Ecken vom Viereck zusammen.', big('2 · 180° = [360°]')],
      ['Jetzt fehlt ein Winkel. Du kennst 95, 80 und 110.', vierBild(V4, ['95°', '80°', '110°', '?'])],
      ['Zusammen sind das 285. Bis 360 fehlen noch 75.', big(['95 + 80 + 110', '= 285', '360 − 285 = [75]'])],
      ['Viereck: Drei Winkel zusammenzählen. Der Rest bis 360 ist der vierte.', vierBild(V4, ['95°', '80°', '110°', '75°'])]
    ],
    zeig: [
      ['Drei Winkel kennst du: 105°, 70° und 100°. Wie groß ist der vierte?', vierBild(V5, ['105°', '70°', '100°', '?'])],
      ['Im Viereck stecken zwei Dreiecke. Alle vier Winkel haben zusammen 2 · 180° = 360°.', vierBild(V5, ['', '', '', ''], true)],
      ['Zähle die drei bekannten Winkel zusammen.', big(['105° + 70° + 100°', '= 275°'])],
      ['Der Rest bis 360° ist der vierte Winkel. Er hat 85°.', big('360° − 275° = 85°')]
    ],
    anders: [
      ['Reiß dem Viereck alle vier Ecken ab.', vierBild(V4, ['1', '2', '3', '4'])],
      ['Leg die Spitzen zusammen. Die Ecken ergeben eine volle Runde.', fig([sek(0, 0, 2.5, 0, 95, 'gelb'), sek(0, 0, 2.5, 95, 175, 'pink'), sek(0, 0, 2.5, 175, 285, 'blau'), sek(0, 0, 2.5, 285, 360, 'green')], { lab: [[...pol(0, 0, 1.4, 47), '1'], [...pol(0, 0, 1.4, 135), '2'], [...pol(0, 0, 1.4, 230), '3'], [...pol(0, 0, 1.4, 322), '4']] })],
      ['Eine volle Runde hat 360°. So viel haben die vier Ecken zusammen.', fig([kr(0, 0, 2.5, 'gelb')], { lab: [[0, 0, '360°']] })]
    ],
    gen: [
      (s, r) => {
        const { w, P } = vierWinkel(r, [10, 5, 1][s - 1]), i = z(r, 0, 3), k = w.filter((_, j) => j !== i), S = k[0] + k[1] + k[2], x = w[i];
        return zahl(`Im Viereck kennst du drei Winkel: ${k[0]}°, ${k[1]}° und ${k[2]}°. Wie groß ist der vierte?`, x, '°', 'Ein Viereck besteht aus zwei Dreiecken. Wie viel Grad sind das zusammen?', `Im Viereck stecken zwei Dreiecke, also 2 · 180° = 360°. Drei Winkel kennst du: ${k.join('° + ')}° = ${S}°. Der vierte ist der Rest: 360° − ${S}° = ${x}°.`, vierBild(P, w.map((v, j) => j === i ? '?' : `${v}°`)), {
          fallen: [[S, 'schritt', 'Das ist die Summe der drei Winkel. Wie viel fehlt noch bis 360°?'], ...k.map(v => [x + v, 'schritt', 'Ein Winkel fehlt noch in deiner Rechnung. Zähle alle drei zusammen.']), [S - 180, 'formel', '180° gehören zum Dreieck. Im Viereck stecken zwei davon.'], [x + 10, 'rechnen', 'Der Weg stimmt. Rechne das Plus noch einmal in Ruhe nach.'], [x - 10, 'rechnen', 'Der Weg stimmt. Rechne das Plus noch einmal in Ruhe nach.']], schritte: [['Wie viel sind die drei bekannten Winkel zusammen?', S], [`Wie viel fehlt von ${S}° bis 360°?`, x]]
        });
      },
      (s, r) => {
        if (s === 3) { let a, c; do { a = 2 * z(r, 25, 60); c = 2 * z(r, 25, 60); } while (a === c || a + c < 130 || a + c > 210); const x = (360 - a - c) / 2, h = 2, o = [0, nah(h / Math.tan(a / 2 * G))], u = [0, nah(-h / Math.tan(c / 2 * G))]; return zahl(`In diesem Drachen sind zwei Winkel gleich groß. Die anderen haben ${a}° und ${c}°. Wie groß ist jeder der beiden gleichen?`, x, '°', 'Wie viel Grad bleiben für die beiden gleichen Winkel zusammen übrig?', `Alle vier Winkel ergeben zusammen 360°. Ohne ${a}° und ${c}° bleiben für die zwei gleichen 360° − ${a}° − ${c}° = ${360 - a - c}°. Jeder bekommt die Hälfte: ${x}°.`, vierBild([[-h, 0], u, [h, 0], o], ['?', `${c}°`, '?', `${a}°`]), { fallen: [[360 - a - c, 'schritt', 'Das ist für beide zusammen. Gesucht ist einer davon.'], [(360 - a) / 2, 'schritt', 'Zieh erst beide bekannten Winkel ab. Danach halbierst du.'], [(360 - c) / 2, 'schritt', 'Zieh erst beide bekannten Winkel ab. Danach halbierst du.'], [a + c, 'schritt', 'Das ist die Summe der bekannten Winkel. Wie viel fehlt bis 360°?']], schritte: [[`Wie viel sind ${a}° und ${c}° zusammen?`, a + c], [`Wie viel fehlt von ${a + c}° bis 360°?`, 360 - a - c], ['Zwei gleiche Winkel teilen sich das. Wie viel bekommt jeder?', x]] }); }
        let a; do a = s === 1 ? 10 * z(r, 5, 13) : z(r, 52, 128); while (a === 90); const x = 180 - a, H = 3, P = [[0, 0], [5, 0], [nah(5 - H / Math.tan(a * G)), H], [0, H]];
        return zahl(`Ein Viereck hat zwei rechte Winkel und einen Winkel von ${a}°. Wie groß ist der vierte Winkel?`, x, '°', 'Jeder rechte Winkel hat 90°. Alle vier zusammen haben 360°.', `Alle vier Winkel ergeben zusammen 360°. Die zwei rechten haben je 90°. Mit den ${a}° sind das ${180 + a}°. Für den vierten bleiben 360° − ${180 + a}° = ${x}°.`, vierBild(P, ['90°', `${a}°`, '?', '90°']), {
          fallen: [[270 - a, 'schritt', 'Es sind zwei rechte Winkel. Einer fehlt noch in deiner Rechnung.'], [360 - a, 'schritt', 'Die rechten Winkel zählen auch mit. Zieh sie noch ab.'], [180 + a, 'schritt', 'Das ist die Summe der drei Winkel. Wie viel fehlt bis 360°?'], [a, 'regel', 'Gleich groß sind die beiden hier nicht. Rechne von 360° aus.']], schritte: [['Wie viel Grad haben die zwei rechten Winkel zusammen?', 180], [`Wie viel sind es mit ${a}° zusammen?`, 180 + a], [`Wie viel fehlt von ${180 + a}° bis 360°?`, x]]
        });
      }
    ]
  });

  Fertig('winkel.neben', {
    merk: 'Gegenüber ist gleich groß. Nebeneinander ergeben sie zusammen 180°.',
    clip: [
      ['Zwei Geraden kreuzen sich. Ein Winkel verrät alle vier!', kreuz(50, [[0, '50°', 'gelb'], [1, '?', 'pink'], [2, '?', 'pink'], [3, '?', 'pink']])],
      ['Gelb und Pink liegen zusammen auf einer geraden Linie: 180 Grad.', fig([sek(0, 0, 1.2, 0, 50, 'gelb'), sek(0, 0, 1.2, 50, 180), str([-4.3, 0], [4.3, 0]), str([0, 0], pol(0, 0, 3, 50))], { lab: [[...pol(0, 0, 2.1, 25), '50°'], [...pol(0, 0, 1.9, 115), '?']] })],
      ['Solche Nachbarn heißen Nebenwinkel. 180 minus 50 ist 130.', fig([sek(0, 0, 1.2, 0, 50, 'gelb'), sek(0, 0, 1.2, 50, 180), str([-4.3, 0], [4.3, 0]), str([0, 0], pol(0, 0, 3, 50))], { lab: [[...pol(0, 0, 2.1, 25), '50°'], [...pol(0, 0, 1.9, 115), '130°']] })],
      ['Und der Winkel gegenüber von der 50?', kreuz(50, [[0, '50°', 'gelb'], [1, '130°', 'pink'], [2, '?', 'gelb']]), { frage: ['auch 50°', '130°'], ok: 0 }],
      ['Auch 50. Er ist auch ein Nachbar der 130: 180 minus 130 ist 50.', kreuz(50, [[0, '50°', 'gelb'], [1, '130°', 'pink'], [2, '50°', 'gelb']])],
      ['Gegenüber heißt Scheitelwinkel. Scheitelwinkel sind immer gleich groß.', kreuz(50, [[0, '50°', 'gelb'], [2, '50°', 'gelb']])],
      ['Gegenüber gleich, nebeneinander zusammen 180. Alle vier gefunden!', kreuz(50, [[0, '50°', 'gelb'], [1, '130°', 'pink'], [2, '50°', 'gelb'], [3, '130°', 'pink']])]
    ],
    zeig: [
      ['Zwei Geraden kreuzen sich. Einen Winkel kennst du: 65°.', kreuz(65, [[0, '65°', 'gelb']])],
      ['Der Winkel gegenüber ist gleich groß. Er heißt Scheitelwinkel.', kreuz(65, [[0, '65°', 'gelb'], [2, '65°', 'gelb']])],
      ['Der Winkel daneben heißt Nebenwinkel. Zusammen sind es 180°.', big('180° − 65° = 115°')],
      ['Ihm gegenüber liegt wieder ein gleicher. Alle vier sind gefunden.', kreuz(65, [[0, '65°', 'gelb'], [1, '115°', 'pink'], [2, '65°', 'gelb'], [3, '115°', 'pink']])]
    ],
    anders: [
      ['Öffne eine Schere. Vorn und hinten geht sie gleich weit auf.', kreuz(40, [[0, '40°', 'gelb'], [2, '40°', 'gelb']])],
      ['Öffne sie weiter. Beide Winkel wachsen gleich mit.', kreuz(70, [[0, '70°', 'gelb'], [2, '70°', 'gelb']])],
      ['Der Platz daneben wird dabei kleiner. Was vorn dazukommt, fehlt an der Seite.', kreuz(70, [[0, '70°', 'gelb'], [1, '110°', 'pink']])]
    ],
    gen: [
      (s, r) => {
        if (s === 3) {
          let a, b; do { a = z(r, 35, 80); b = z(r, 35, 80); } while (180 - a - b < 35 || a === b); const x = 180 - a - b, v = [0, a, a + b, 180, 180 + a, 180 + a + b, 360], q = aus(r, [2, 5]);
          return zahl(`Drei Geraden gehen durch einen Punkt. Du kennst die Winkel ${a}° und ${b}°. Wie groß ist der Winkel mit dem Fragezeichen?`, x, '°', q === 2 ? 'Welche drei Winkel liegen zusammen auf einer geraden Linie?' : 'Welcher Winkel liegt dem Fragezeichen genau gegenüber?', q === 2 ? `${a}°, ${b}° und das Fragezeichen liegen zusammen auf einer geraden Linie. Die hat 180°. Also bleibt: 180° − ${a}° − ${b}° = ${x}°.` : `Gegenüber vom Fragezeichen liegt ein gleich großer Winkel. Er füllt mit ${a}° und ${b}° eine gerade Linie: 180° − ${a}° − ${b}° = ${x}°.`,
            fig([sek(0, 0, 1, 0, a, 'gelb'), sek(0, 0, 1, a, a + b, 'blau'), sek(0, 0, 1, v[q], v[q + 1]), str([-4.3, 0], [4.3, 0]), ...[a, a + b].map(w => str(pol(0, 0, 2.9, w), pol(0, 0, 2.9, w + 180)))], { lab: [[...pol(0, 0, 2.1, a / 2), `${a}°`], [...pol(0, 0, 2.1, a + b / 2), `${b}°`], [...pol(0, 0, 2.1, (v[q] + v[q + 1]) / 2), '?']] }), {
              fallen: [[a + b, 'schritt', 'Das ist die Summe der beiden Winkel. Wie viel fehlt bis zur geraden Linie?'], [180 - a, 'schritt', 'Auf der geraden Linie liegt noch ein Winkel. Zieh ihn auch ab.'], [180 - b, 'schritt', 'Auf der geraden Linie liegt noch ein Winkel. Zieh ihn auch ab.'], [a, 'begriff', 'Gleich groß sind nur Winkel, die sich genau gegenüberliegen.'], [b, 'begriff', 'Gleich groß sind nur Winkel, die sich genau gegenüberliegen.'], [360 - a - b, 'formel', 'Eine gerade Linie hat 180°, nicht 360°.']], schritte: [[`Wie viel sind ${a}° und ${b}° zusammen?`, a + b], [`Wie viel fehlt von ${a + b}° bis 180°?`, x]]
            });
        }
        let w; do w = s === 1 ? 10 * z(r, 4, 14) : z(r, 36, 144); while (Math.abs(w - 90) < 3); const q = z(r, 0, 3), gg = r() < .5, p = gg ? (q + 2) % 4 : (q + aus(r, [1, 3])) % 4, a = q % 2 ? 180 - w : w, x = gg ? w : 180 - w;
        return zahl(`Zwei Geraden kreuzen sich. Ein Winkel hat ${w}°. Wie groß ist der Winkel mit dem Fragezeichen?`, x, '°', 'Liegen sich die beiden Winkel gegenüber oder liegen sie nebeneinander?', gg ? `Die Winkel liegen sich gegenüber. Wie bei einer Schere gehen beide gleich weit auf. Also hat auch dieser ${w}°.` : `Die Winkel liegen nebeneinander auf einer geraden Linie. Zusammen sind das 180°. Also fehlt: 180° − ${w}° = ${x}°.`, kreuz(a, [[q, `${w}°`, 'gelb'], [p, '?', 'pink']]), {
          fallen: [[180 - x, 'begriff', gg ? 'Bis 180° rechnest du bei Winkeln, die nebeneinander liegen. Liegen diese nebeneinander?' : 'Gleich groß sind Winkel, die sich gegenüberliegen. Liegen sich diese gegenüber?'], [90 - w, 'regel', 'Eine gerade Linie hat 180°, nicht 90°.'], [360 - w, 'regel', 'Das ist der ganze Rest der Runde. Gesucht ist ein einzelner Winkel.'], ...(gg ? [] : [[x + 10, 'rechnen', 'Der Weg stimmt. Rechne das Minus noch einmal in Ruhe nach.']])], schritte: gg ? [['Der Winkel liegt genau gegenüber. Wie groß ist er also?', x]] : [['Wie viel Grad hat eine gerade Linie?', 180], [`Wie viel fehlt von ${w}° bis 180°?`, x]]
        });
      },
      (s, r) => {
        const a = 5 * z(r, 8, 28), q = z(r, 0, 3), gg = r() < .5, p = (q + (gg ? 2 : aus(r, [1, 3]))) % 4, N = 'Nebenwinkel', S = 'Scheitelwinkel';
        if (s < 3) return wahl(r, 'Wie heißen die zwei markierten Winkel zusammen?', gg ? S : N, [[gg ? N : S, 'begriff', gg ? 'Nebenwinkel liegen direkt nebeneinander auf einer geraden Linie.' : 'Scheitelwinkel liegen sich gegenüber. Sie berühren sich nur an der Spitze.']], 'Liegen sie sich gegenüber oder liegen sie nebeneinander?', gg ? 'Sie liegen sich gegenüber. Das sind Scheitelwinkel.' : 'Sie liegen nebeneinander auf einer Geraden. Das sind Nebenwinkel.', kreuz(a, [[q, '', 'gelb'], [p, '', 'pink']]));
        const w = 2 * z(r, 20, 80); return wahl(r, `Zwei ${gg ? S : N} sind zusammen ${gg ? w : 180}° groß. ${gg ? 'Was weißt du über jeden einzelnen?' : 'Was gilt immer?'}`, gg ? `Jeder hat ${w / 2}°` : 'Ist einer spitz, ist der andere stumpf', gg ? [[`Jeder hat ${w}°`, 'schritt', 'So groß sind beide zusammen. Sie teilen sich das.'], [`Einer hat ${w / 2 - 10}°, einer ${w / 2 + 10}°`, 'begriff', 'Scheitelwinkel sind Zwillinge. Vergleiche ihre Größe.']] : [['Beide sind gleich groß', 'begriff', 'Das gilt bei Winkeln, die sich gegenüberliegen.'], ['Beide sind spitz', 'regel', 'Zwei spitze Winkel sind zusammen kleiner als 180°.']], 'Zeichne eine Kreuzung und markiere die beiden Winkel.', gg ? `Scheitelwinkel sind immer gleich groß. Also teilen sich beide die ${w}° genau zur Hälfte: ${w}° : 2 = ${w / 2}°.` : 'Liegt einer unter 90°, muss der andere über 90° liegen. Sonst werden es keine 180°.', kreuz(gg ? 55 : a === 90 ? 80 : a, gg ? [[0, '?', 'gelb'], [2, '?', 'gelb']] : [[q, '', 'gelb'], [p, '', 'pink']]));
      },
      (s, r) => {
        if (s === 1) { const a = 5 * z(r, 9, 23), x = 180 - a; return zahl(`Beide Winkel liegen auf einer geraden Linie. Einer hat ${a}°. Wie groß ist sein Nebenwinkel?`, x, '°', 'Eine gerade Linie hat 180°.', `Nebenwinkel füllen zusammen eine gerade Linie, also 180°. Gesucht ist, was neben ${a}° noch fehlt: 180° − ${a}° = ${x}°.`, { k: 'adj', a }, { fallen: [[a, 'begriff', 'Gleich groß sind Winkel, die sich gegenüberliegen. Diese liegen nebeneinander.'], [90 - a, 'regel', 'Eine gerade Linie hat 180°, nicht 90°.'], [x + 10, 'rechnen', 'Der Weg stimmt. Rechne das Minus noch einmal in Ruhe nach.'], [360 - a, 'formel', 'Eine gerade Linie hat 180°, nicht 360°.']], schritte: [['Wie viel Grad hat eine gerade Linie?', 180], [`Wie viel fehlt von ${a}° bis 180°?`, x]] }); }
        if (s === 2) { const k = aus(r, [2, 3, 4, 5, 8, 9]), x = 180 / (k + 1); return zahl(`Von zwei Nebenwinkeln ist der große ${k}-mal so groß wie der kleine. Wie groß ist der kleine?`, x, '°', 'Der große besteht aus lauter kleinen. Wie viele gleiche Teile sind es zusammen?', `Der kleine Winkel ist 1 Teil, der große ${k} Teile. Zusammen füllen die ${k + 1} Teile die gerade Linie mit 180°. Ein Teil: 180° : ${k + 1} = ${x}°.`, { k: 'model', total: '180°', parts: Array(k + 1).fill('?') }, { fallen: [[180 / k, 'schritt', 'Der kleine Winkel gehört auch dazu. Zähle alle gleichen Teile.'], [180 - x, 'begriff', 'Das ist der große Winkel. Gesucht ist der kleine.'], [180 - k, 'operation', 'Hier geht es um gleiche Teile. Teile die 180° auf.']], schritte: [['Wie viele gleiche Teile sind es zusammen?', k + 1], [`Wie viel Grad hat ein Teil? Rechne 180 : ${k + 1}.`, x]] }); }
        const d = 2 * z(r, 5, 50), x = (180 - d) / 2; return zahl(`Zwei Nebenwinkel unterscheiden sich um ${d}°. Wie groß ist der kleinere?`, x, '°', 'Nimm den Unterschied erst einmal weg. Dann sind beide gleich groß.', `Der größere ist der kleinere plus ${d}°. Ohne diese ${d}° bleiben zwei gleiche Winkel: 180° − ${d}° = ${180 - d}°. Jeder davon hat die Hälfte: ${x}°.`, { k: 'model', total: '180°', parts: ['?', '?', `${d}°`] }, { fallen: [[180 - d, 'schritt', 'Das sind noch zwei gleiche Teile. Gesucht ist einer davon.'], [90 + d / 2, 'begriff', 'Das ist der größere Winkel. Gesucht ist der kleinere.'], [90 - d, 'regel', 'Zieh den Unterschied zuerst von 180° ab und halbiere danach.']], schritte: [[`Wie viel bleibt, wenn du ${d}° von 180° wegnimmst?`, 180 - d], ['Zwei gleich große Winkel teilen sich das. Wie groß ist einer?', x]] });
      }
    ]
  });

  Fertig('winkel.stufen', {
    merk: 'Stufenwinkel an Parallelen sind gleich groß: Schieb die untere Kreuzung nach oben.',
    clip: [
      ['Acht Winkel, aber nur zwei verschiedene Größen. Wieso?', dial('parallel', { quiet: true }, 60)],
      ['g und h sind parallel. Eine Gerade geht quer durch.', para(60)],
      ['Schieb die untere Kreuzung hoch. Sie passt genau: g und h laufen gleich.', para(60, [[0, 0, '', 'gelb'], [1, 0, '', 'gelb']])],
      ['Unten sind es 60 Grad. Und oben an derselben Stelle?', para(60, [[0, 0, '60°', 'gelb'], [1, 0, '?', 'gelb']]), { frage: ['120°', '60°'], ok: 1 }],
      ['Auch 60. Paare an derselben Stelle heißen Stufenwinkel.', para(60, [[0, 0, '60°', 'gelb'], [1, 0, '60°', 'gelb']])],
      ['Das gilt nur an Parallelen. Ist h schief, sind es oben 50 statt 60.', para(60, [[0, 0, '60°', 'gelb'], [1, 0, '50°', 'pink']], 10)],
      ['Mit Neben- und Scheitelwinkeln findest du alle acht: 60 oder 120.', para(60, [0, 1].flatMap(k => [0, 1, 2, 3].map(q => [k, q, q % 2 ? '120°' : '60°', q % 2 ? 'pink' : 'gelb'])))]
    ],
    zeig: [
      ['g und h sind parallel. Unten kennst du einen Winkel: 70°.', para(70, [[0, 0, '70°', 'gelb'], [1, 1, '?', 'pink']])],
      ['Schieb die Kreuzung nach oben. An derselben Stelle sind es wieder 70°.', para(70, [[0, 0, '70°', 'gelb'], [1, 0, '70°', 'gelb']])],
      ['Der gesuchte Winkel liegt direkt daneben. Zusammen sind es 180°.', big('180° − 70° = 110°')],
      ['Der gesuchte Winkel hat 110°.', para(70, [[1, 0, '70°', 'gelb'], [1, 1, '110°', 'pink']])]
    ],
    anders: [
      ['Denk an eine Leiter. Alle Sprossen sind parallel.', fig([str([0, 0], [1.4, 5]), str([4, 0], [5.4, 5]), ...[.7, 1.9, 3.1, 4.3].map(y => str([y * .28, y], [4 + y * .28, y]))])],
      ['Jede Sprosse trifft die lange Stange im gleichen Winkel.', fig([...[.7, 1.9, 3.1, 4.3].map(y => sek(y * .28, y, .6, 0, 74.4, 'gelb')), str([0, 0], [1.4, 5]), str([4, 0], [5.4, 5]), ...[.7, 1.9, 3.1, 4.3].map(y => str([y * .28, y], [4 + y * .28, y]))])],
      ['Hängt eine Sprosse schief, ist sie nicht parallel. Dort ist der Winkel anders.', fig([...[.7, 1.9, 4.3].map(y => sek(y * .28, y, .6, 0, 74.4, 'gelb')), sek(.87, 3.1, .6, -10, 74.4), str([0, 0], [1.4, 5]), str([4, 0], [5.4, 5]), ...[.7, 1.9, 4.3].map(y => str([y * .28, y], [4 + y * .28, y])), str([.87, 3.1], [4.68, 2.43])])]
    ],
    gen: [
      (s, r) => {
        let w; do w = [10, 5, 1][s - 1] * z(r, Math.ceil(48 / [10, 5, 1][s - 1]), Math.floor(132 / [10, 5, 1][s - 1])); while (Math.abs(w - 90) < 4);
        const k = z(r, 0, 1), q = z(r, 0, 3), p = s === 1 ? q : (q + z(r, 1, 3)) % 4, gl = (p - q) % 2 === 0, x = gl ? w : 180 - w, a = q % 2 ? 180 - w : w;
        return zahl(`g und h sind parallel. Ein Winkel hat ${w}°. Wie groß ist der Winkel mit dem Fragezeichen?`, x, '°', 'Schieb eine Kreuzung in Gedanken auf die andere. Wo landet der bekannte Winkel?', p === q ? `Beide liegen an derselben Stelle der Kreuzung. An Parallelen sind sie gleich groß: ${w}°.` : gl ? `An der anderen Kreuzung liegt an derselben Stelle auch ${w}°. Das Fragezeichen liegt genau gegenüber davon. Gegenüber ist gleich groß: ${w}°.` : `Schieb die Kreuzung: An derselben Stelle sind es auch ${w}°. Das Fragezeichen liegt daneben. Beide füllen eine gerade Linie: 180° − ${w}° = ${x}°.`, para(a, [[k, q, `${w}°`, 'gelb'], [1 - k, p, '?', 'pink']]), {
          fallen: [[180 - x, 'begriff', gl ? 'Bis 180° rechnest du bei Nachbarn. Schieb die Kreuzung und schau, wo der Winkel landet.' : 'Schieb die Kreuzung: Der bekannte Winkel landet neben dem Fragezeichen, nicht darauf.'], [90 - w, 'regel', 'Eine gerade Linie hat 180°, nicht 90°.'], [360 - w, 'regel', 'Das ist der ganze Rest der Runde. Gesucht ist ein einzelner Winkel.'], ...(gl ? [] : [[x + 10, 'rechnen', 'Knapp daneben. Rechne noch einmal in Ruhe nach.'], [x - 10, 'rechnen', 'Knapp daneben. Rechne noch einmal in Ruhe nach.']])], schritte: p === q ? [['Die Winkel liegen an derselben Stelle. Wie groß ist er also?', x]] : [['Wie groß ist der Winkel an derselben Stelle der anderen Kreuzung?', w], [gl ? 'Das Fragezeichen liegt gegenüber davon. Wie groß ist es?' : 'Das Fragezeichen liegt daneben. Wie viel fehlt bis 180°?', x]]
        });
      },
      (s, r) => {
        const w = [10, 5, 1][s - 1] * z(r, Math.ceil(52 / [10, 5, 1][s - 1]), Math.floor(82 / [10, 5, 1][s - 1])), d = r() < .5 ? 0 : [10, 5, 2][s - 1] * aus(r, [1, -1]), nb = s === 3, o = nb ? 180 - w + d : w - d;
        return wahl(r, `Unten misst du ${w}°, oben ${o}°. Sind g und h parallel?`, d ? 'Nein' : 'Ja', d ? [['Ja', 'ablesen', nb ? 'Zähle beide Winkel zusammen. Bei Parallelen müssen es genau 180° sein.' : 'Vergleiche die beiden Zahlen genau. Bei Parallelen sind sie gleich.'], ['Das kann man nicht wissen', 'regel', 'Die Winkel verraten es dir. Vergleiche sie genau.']] : [['Nein', 'regel', nb ? 'Verschiedene Zahlen sind hier erlaubt. Schau, an welcher Stelle die Winkel liegen.' : 'Schau auf die beiden Winkel an derselben Stelle. Was fällt dir auf?'], ['Das kann man nicht wissen', 'regel', 'Die Winkel verraten es dir. Vergleiche sie genau.']],
          nb ? 'Wie groß ist oben der Winkel direkt daneben?' : 'Beide Winkel liegen an derselben Stelle der Kreuzung.', nb ? `Oben liegt neben ${o}° ein Winkel von ${180 - o}°, denn zusammen sind es 180°. Er liegt an derselben Stelle wie unten die ${w}°. ${d ? `${180 - o}° ist nicht ${w}°. Also sind g und h nicht parallel.` : 'Beide sind gleich groß. Also sind g und h parallel.'}` : d ? `An Parallelen sind Winkel an derselben Stelle gleich groß. ${w}° und ${o}° sind verschieden. Also sind g und h nicht parallel.` : `Beide Winkel liegen an derselben Stelle und haben ${w}°. Das klappt nur bei Parallelen. Also sind g und h parallel.`, para(w, [[0, 0, `${w}°`, 'gelb'], [1, nb ? 1 : 0, `${o}°`, nb ? 'pink' : 'gelb']], d));
      }
    ]
  });

  // ---------- Brüche ----------
  const TEIL = { 2: 'Halbe', 3: 'Drittel', 4: 'Viertel', 5: 'Fünftel', 6: 'Sechstel', 7: 'Siebtel', 8: 'Achtel', 9: 'Neuntel', 10: 'Zehntel', 12: 'Zwölftel' };
  const B = (a, b) => `{${a}/${b}}`, bruch = (q, a, b, hint, why, pic, x) => zahl(q, a / b, '', hint, why, pic, { frac: true, show: brT(a, b), ...x });
  const kasten = (x, y, w, h, c) => [[[x, y], [nah(x + w), y], [nah(x + w), nah(y + h)], [x, nah(y + h)]].map(p => p.map(nah)), c];
  /** Feld mit Spalten und Reihen, blau sind die Kästchen mit den Nummern aus der Menge */
  const feld = (sp, re, blau, o = {}) => { const w = (o.b || 8) / sp, h = (o.h || (re === 1 ? 2 : 4.2)) / re, da = typeof blau === 'number' ? new Set(Array.from({ length: blau }, (_, i) => i)) : new Set(blau); return fig(Array.from({ length: sp * re }, (_, i) => kasten(i % sp * w, Math.floor(i / sp) * h, w, h, da.has(i) ? 'blau' : 'gelb')), o); };
  const strahl = (m, n, marks) => ({ k: 'nl', min: 0, max: m, step: 1 / n, marks }), stk = k => k === 1 ? '1 Stück' : `${k} Stücke`;
  const zs = x => Number.isInteger(x) ? tsd(x) : de(x, 3);
  const teilfremd = (r, n0, n1, a0 = 1) => { let a, n; do { n = z(r, n0, n1); a = z(r, Math.min(a0, n - 1), n - 1); } while (ggt(a, n) > 1); return [a, n]; };

  Fertig('brueche.ablesen', {
    merk: 'Nenner unten: so viele gleiche Stücke gibt es. Zähler oben: so viele meinst du.',
    clip: [
      ['3 von 8 Stücken sind weg. Wie schreibt man das?', { k: 'pizza', n: 8, eaten: 3 }],
      ['Unten steht der Nenner: In so viele Stücke ist geteilt.', big('{?/8}')],
      ['Oben steht der Zähler: So viele Stücke meinst du.', big('{3/8}')],
      ['Und welcher Teil liegt noch da?', { k: 'pizza', n: 8, eaten: 3 }, { frage: ['{3/5}', '{5/8}'], ok: 1 }],
      ['5 von 8 Stücken. Unten zählt immer die ganze Pizza!', { k: 'bars', rows: [[5, 8]] }],
      ['Achtung: Alle Stücke müssen gleich groß sein.', fig([kasten(0, 0, 4, 3, 'gelb'), kasten(4, 0, 2, 3, 'gelb'), kasten(6, 0, 2, 3, 'blau')])],
      ['Teil das große Stück, dann sind es 4 gleiche. Blau ist {1/4}, nicht {1/3}.', feld(4, 1, [3], { h: 3 })],
      ['Zähler oben: gemeinte Stücke. Nenner unten: alle gleichen Stücke.', big('{Zähler/Nenner}')]
    ],
    zeig: [
      ['Welcher Teil ist blau? Zähle zuerst alle gleichen Stücke: Es sind 5.', feld(5, 1, 2)],
      ['Die 5 kommt nach unten. Diese Zahl heißt Nenner.', big('{?/5}')],
      ['2 Stücke sind blau. Die 2 kommt nach oben. Sie heißt Zähler.', big('{2/5}')],
      ['Blau ist also {2/5} der Figur. Die übrigen 3 Stücke sind {3/5}.', feld(5, 1, 2)]
    ],
    anders: [
      ['4 Kinder teilen eine Tafel gerecht. Jedes bekommt ein Viertel.', { k: 'model', total: '1 Tafel', parts: ['Mia', 'Ben', 'Ela', 'Tom'] }],
      ['Mia und Ben legen zusammen. Sie haben 2 von 4 Stücken.', { k: 'bars', rows: [[1, 4], [2, 4]] }],
      ['Legen alle vier zusammen, ist die Tafel wieder ganz.', { k: 'bars', rows: [[4, 4]] }]
    ],
    gen: [
      (s, r) => {
        const q = 'Welcher Teil der Figur ist blau? Schreibe einen Bruch.';
        if (s === 3) {
          const p = z(r, 2, 4), t = z(r, 2, 4), j = z(r, 1, Math.min(3, (p - 1) * t - 1)), n = p * t, st = 1 + (p - 1) * t, w = 8 / p, h = 4 / t, da = new Set(mische(r, Array.from({ length: st - 1 }, (_, i) => i)).slice(0, j));
          return bruch(q, j, n, 'Die Stücke sind verschieden groß. Zerlege in Gedanken alles in gleiche kleine Stücke.', `Ein Bruch zählt nur gleich große Stücke. In die ganze Figur passen ${n} kleine. ${j === 1 ? 'Eins davon ist' : `${j} davon sind`} blau: ${B(j, n)}${ggt(j, n) > 1 ? ` = ${br(j, n)}` : ''}.`, fig([kasten(0, 0, w, 4, 'gelb'), ...Array.from({ length: st - 1 }, (_, i) => kasten((1 + Math.floor(i / t)) * w, i % t * h, w, h, da.has(i) ? 'blau' : 'gelb'))]), {
            fallen: [[j / st, 'regel', 'Du hast alle Stücke gezählt, aber sie sind verschieden groß. Mach sie zuerst gleich groß.'], [j / (st - 1), 'ablesen', 'Das große Stück links gehört auch zur Figur.'], [(n - j) / n, 'ablesen', 'Das ist der Teil, der nicht blau ist.']], schritte: [['Wie viele kleine Stücke passen in die ganze Figur?', n], ['Wie viele kleine Stücke sind blau?', j], ['Welcher Bruch ist das?', j / n]]
          });
        }
        const [sp, re] = s === 1 ? [z(r, 3, 7), 1] : [z(r, 3, 5), z(r, 2, 3)], n = sp * re, k = z(r, 1, n - 1), l = s === 1 ? k : mische(r, Array.from({ length: n }, (_, i) => i)).slice(0, k);
        return bruch(q, k, n, 'Zähle zuerst alle Stücke. Diese Zahl kommt nach unten.', `Es gibt ${n} gleiche Stücke. Die ${n} kommt nach unten. ${k === 1 ? 'Eins ist' : `${k} sind`} blau. Die ${k} kommt nach oben: ${B(k, n)}${ggt(k, n) > 1 ? ` = ${br(k, n)}` : ''}.`, feld(sp, re, l), {
          fallen: [[k / (n - k), 'begriff', 'Unten zählen alle Stücke, auch die blauen.'], [(n - k) / n, 'ablesen', 'Das ist der Teil, der nicht blau ist.'], [n / k, 'begriff', 'Oben und unten sind vertauscht. Unten steht die Zahl aller Stücke.']], schritte: [['Wie viele gleiche Stücke gibt es insgesamt?', n], ['Wie viele davon sind blau?', k], ['Welcher Bruch ist das?', k / n]]
        });
      },
      (s, r) => {
        const n = aus(r, [[4, 5, 6], [6, 8, 9, 10], [8, 9, 10, 12]][s - 1]), a = z(r, 1, s === 3 ? 3 : n - 2), b = s === 3 ? z(r, 2, n - a - 1) : 0, k = a + b, x = n - k;
        return bruch(`Eine Pizza hat ${n} gleiche Stücke. ${s === 3 ? `Ben isst ${a}, Mia isst ${b}` : `Du isst ${k}`}. Welcher Teil der Pizza bleibt übrig?`, x, n, 'Wie viele Stücke liegen noch da? Unten zählt immer die ganze Pizza.', `Von ${n} Stücken ${k === 1 ? 'ist 1' : `sind ${k}`} weg: ${n} − ${k} = ${x}. Die ${x} kommt nach oben. Unten bleibt die ${n}, denn so viele Stücke hatte die ganze Pizza: ${B(x, n)}${ggt(x, n) > 1 ? ` = ${br(x, n)}` : ''}.`, { k: 'pizza', n, eaten: k }, {
          fallen: [[k / n, 'ablesen', 'Das ist der Teil, der gegessen wurde. Gefragt ist der Rest.'], [x / k, 'begriff', 'Unten zählt die ganze Pizza, nicht nur die gegessenen Stücke.'], [k / x, 'begriff', 'Unten zählt die ganze Pizza. Oben stehen die Stücke, die noch da sind.'], ...(b ? [[(n - a) / n, 'schritt', 'Mia hat auch gegessen. Zieh ihre Stücke noch ab.'], [(n - b) / n, 'schritt', 'Ben hat auch gegessen. Zieh seine Stücke noch ab.']] : [])], schritte: [['Wie viele Stücke bleiben übrig?', x], ['Wie viele Stücke hatte die ganze Pizza?', n], ['Welcher Bruch ist das?', x / n]]
        });
      },
      (s, r) => { const [a, n] = teilfremd(r, s === 1 ? 3 : 2, [6, 5, 4][s - 1]), k = [1, 2, 3][s - 1]; return { type: 'fraction', q: `Diese Tafel hat ${n * k} Stücke. Färbe ${B(a, n)} davon.`, parts: n * k, target: a * k, hint: k === 1 ? `Unten steht die ${n}. So viele gleiche Stücke gibt es.` : `Teile die ${n * k} Stücke in ${n} gleich große Gruppen.`, why: k === 1 ? `Der Nenner ${n} passt genau: Die Tafel hat ${n} Stücke. Der Zähler ${a} sagt, wie viele du meinst. ${a === 1 ? 'Also färbst du eins' : `Also färbst du ${a}`}.` : `${B(a, n)} heißt: ${n} gleiche Gruppen bilden und ${a === 1 ? 'eine' : a} davon färben. Jede Gruppe hat ${n * k} : ${n} = ${k} Stücke. ${a === 1 ? 'Du färbst eine Gruppe, also' : `${a} Gruppen zu ${k} sind`} ${stk(a * k)}.` }; }
    ]
  });

  Fertig('brueche.anteil', {
    merk: 'Teile durch die untere Zahl. Dann nimm mal mit der oberen.',
    clip: [
      ['{3/4} von 20 Euro. Wie viel Geld ist das?', big('{3/4} von 20 €')],
      ['Unten steht eine 4. Also 4 gleiche Stapel!', { k: 'model', total: '20 €', parts: ['?', '?', '?', '?'] }],
      ['20 geteilt durch 4 sind 5. Auf jedem Stapel liegen 5 Euro: ein Viertel.', { k: 'model', total: '20 €', parts: ['5 €', '5 €', '5 €', '5 €'] }],
      ['Oben steht eine 3. Wie viel Geld sind {3/4}?', { k: 'model', total: '20 €', parts: ['5 €', '5 €', '5 €', '5 €'] }, { frage: ['5 €', '15 €'], ok: 1 }],
      ['Du nimmst 3 Stapel: 3 mal 5 sind 15 Euro.', { k: 'model', total: '15 €', parts: ['5 €', '5 €', '5 €'] }],
      ['Erst teilen, dann malnehmen. Fertig: 15 Euro!', big(['20 : 4 = 5', '3 · 5 = [15]'])]
    ],
    zeig: [
      ['Wie viel sind {2/3} von 24 Keksen?', { k: 'model', total: '24', parts: ['?', '?', '?'] }],
      ['Unten steht 3. Teile die 24 Kekse in 3 gleiche Teile.', big('24 : 3 = 8')],
      ['Ein Drittel sind 8 Kekse.', { k: 'model', total: '24', parts: ['8', '8', '8'] }],
      ['Oben steht 2. Du nimmst 2 solche Teile: Das sind 16 Kekse.', big('2 · 8 = 16')]
    ],
    anders: [
      ['Lege 12 Nüsse hin. Du möchtest {2/3} davon.', feld(12, 1, 0, { h: .7 })],
      ['Verteile sie reihum auf 3 Teller: eine hier, eine da, eine dort.', { k: 'model', total: '12', parts: ['4', '4', '4'] }],
      ['Nimm dir 2 Teller. Das sind 8 Nüsse.', feld(12, 1, 8, { h: .7 })],
      ['Probe: Auf dem dritten Teller liegen 4. Und 8 + 4 sind wieder 12.', big('8 + 4 = 12')]
    ],
    gen: [
      (s, r) => {
        const [a, n] = s === 1 ? [1, z(r, 2, 6)] : s === 2 ? teilfremd(r, 3, 6, 2) : teilfremd(r, 5, 9, 2), e = z(r, ...[[2, 9], [3, 12], [12, 25]][s - 1]), g = n * e;
        return zahl(`Wie viel ${a === 1 ? 'ist' : 'sind'} ${B(a, n)} von ${g} €?`, a * e, '€', `Unten steht ${n}. Teile zuerst in ${n} gleiche Teile.`, `${B(a, n)} heißt: in ${n} gleiche Teile teilen und ${a > 1 ? `${a} davon nehmen. Ein Teil: ${g} : ${n} = ${e}. ${a} Teile: ${a} · ${e} = ${a * e}` : `einen nehmen. ${g} : ${n} = ${e}`}. Das sind ${a * e} €.`, { k: 'model', total: `${g} €`, parts: Array(n).fill('?') }, {
          fallen: [[e, 'schritt', `Das ist erst ein Teil. Oben steht ${a}. Wie viele Teile brauchst du?`], [g - a * e, 'begriff', 'Das ist der Rest, der übrig bleibt. Gefragt ist der andere Teil.'], ...(a > 1 && g % a === 0 ? [[g / a, 'begriff', 'Du hast durch die obere Zahl geteilt. Unten steht, in wie viele Teile du teilst.']] : []), [g - n, 'operation', 'Der Bruch zieht nichts ab. Er teilt in gleiche Teile.'], ...(a > 1 ? [[g * a, 'schritt', 'Das Malnehmen stimmt. Es fehlt noch das Teilen durch die untere Zahl.']] : []), [g * n, 'operation', 'Es werden nicht mehr. Du nimmst einen Teil davon.']], schritte: a > 1 ? [[`Wie viel ist ein Teil? Rechne ${g} : ${n}.`, e], [`Wie viel sind ${a} solche Teile?`, a * e]] : [[`Wie viel ist ein Teil? Rechne ${g} : ${n}.`, e]]
        });
      },
      (s, r) => {
        const w = welt(r), [a, n] = teilfremd(r, 3, [4, 6, 9][s - 1], s === 1 ? 1 : 2), e = z(r, ...[[2, 6], [4, 9], [8, 15]][s - 1]), g = n * e, rest = s === 3, x = rest ? g - a * e : a * e;
        return zahl(`${g} ${w.dinge} liegen bereit. Du verteilst ${B(a, n)} davon. Wie viele ${w.dinge} ${rest ? 'bleiben übrig' : 'sind das'}?`, x, '', rest ? 'Rechne zuerst aus, wie viele du verteilst. Oder: Welcher Bruch bleibt übrig?' : `Teile zuerst in ${n} gleiche Teile.`, `${B(a, n)} heißt: in ${n} gleiche Teile teilen und ${a > 1 ? `${a} nehmen. Ein Teil: ${g} : ${n} = ${e}. ${a} Teile: ${a} · ${e} = ${a * e}` : `einen nehmen. ${g} : ${n} = ${e}`}. ${rest ? `Die verteilst du. Übrig bleiben ${g} − ${a * e} = ${x} ${w.dinge}.` : `Das sind ${x} ${w.dinge}.`}`, { k: 'model', total: `${g}`, parts: Array(n).fill('') }, {
          fallen: [[g - x, 'begriff', rest ? 'So viele verteilst du. Gefragt ist, was übrig bleibt.' : 'So viele bleiben übrig. Gefragt ist, was du verteilst.'], [e, 'schritt', `Das ist erst ein Teil von ${n} gleichen Teilen. Wie viele Teile brauchst du?`], [g - n, 'operation', 'Der Bruch teilt in gleiche Teile. Du musst zuerst teilen.'], [g * a, 'schritt', a > 1 ? 'Es fehlt noch das Teilen durch die untere Zahl.' : 'Das sind alle. Unten steht, in wie viele Teile du teilst.']], schritte: [[`Wie viel ist ein Teil? Rechne ${g} : ${n}.`, e], ...(a > 1 ? [[`Wie viele verteilst du, wenn du ${a} Teile nimmst?`, a * e]] : []), ...(rest ? [['Wie viele bleiben übrig?', x]] : [])]
        });
      },
      (s, r) => {
        const [E, U, u, G1, fremd] = aus(r, [['1 Stunde', 'Minuten', 'min', 60, 100], ['1 Tag', 'Stunden', 'h', 24, 12], ['1 m', 'Zentimeter', 'cm', 100, 10], ['1 kg', 'Gramm', 'g', 1000, 100], ['1 km', 'Meter', 'm', 1000, 100], ['1 Jahr', 'Monate', 'Monate', 12, 10]].slice(0, s === 1 ? 3 : 6));
        const N = [2, 3, 4, 5, 6, 8, 10, 12].filter(n => G1 % n === 0 && n <= [5, 8, 12][s - 1] && (s < 3 || n > 3)), n = aus(r, N); let a; do a = s === 1 ? 1 : z(r, Math.min(2, n - 1), n - 1); while (ggt(a, n) > 1); const e = G1 / n, x = a * e;
        return zahl(`Wie viele ${U} sind ${B(a, n)} von ${E}?`, x, u, `Wie viele ${U} hat ${E}? Damit rechnest du.`, `${E} hat ${G1} ${U}. Unten steht ${n}: Teile in ${n} gleiche Teile. ${G1} : ${n} = ${e}.${a > 1 ? ` Oben steht ${a}: Nimm ${a} Teile. ${a} · ${e} = ${x}.` : ''} Das sind ${x} ${U}.`, { k: 'model', total: E, parts: Array(n).fill('') }, {
          fallen: [[e, 'schritt', `Das ist erst ein Teil. Oben steht ${a}.`], [G1 - x, 'begriff', 'Das ist der Rest. Gefragt ist der andere Teil.'], ...(fremd % n === 0 ? [[fremd / n * a, 'einheit', `Prüfe die Einheit: Wie viele ${U} hat ${E} genau?`]] : [])], schritte: [[`Wie viele ${U} hat ${E}?`, G1], [`Wie viel ist ein Teil? Rechne ${G1} : ${n}.`, e], ...(a > 1 ? [[`Wie viel sind ${a} solche Teile?`, x]] : [])]
        });
      }
    ]
  });

  Fertig('brueche.erweitern', {
    merk: 'Nimm oben und unten mit derselben Zahl mal. Der Bruch bleibt gleich groß.',
    clip: [
      ['{2/3} oder {4/6} Schokolade: Was ist mehr?', big('{2/3} oder {4/6}?')],
      ['Schau, wo die Farbe aufhört. An derselben Stelle!', { k: 'bars', rows: [[2, 3], [4, 6]] }],
      ['Jedes Drittel wird halbiert: doppelt so viele Stücke, doppelt so viele farbige.', { k: 'bars', rows: [[2, 3], [4, 6]] }],
      ['Darum: oben mal 2 und unten mal 2. Das heißt Erweitern.', big('{2 · 2/3 · 2} = [{4/6}]')],
      ['Jetzt sollen aus {2/3} Zwölftel werden. Was steht oben?', big('{2/3} = {?/12}'), { frage: ['11', '8'], ok: 1 }],
      ['Unten ist 3 mal 4 gleich 12. Also auch oben mal 4: 2 mal 4 ist 8.', big('{2 · 4/3 · 4} = [{8/12}]')],
      ['Mehr Stücke, aber gleich viel Schokolade: {2/3} = {8/12}.', { k: 'bars', rows: [[2, 3], [4, 6], [8, 12]] }]
    ],
    zeig: [
      ['Aus {3/4} sollen Zwölftel werden.', big('{3/4} = {?/12}')],
      ['Frag dich: 4 mal wie viel ist 12? Es ist mal 3.', big('4 · 3 = 12')],
      ['Oben machst du dasselbe: 3 mal 3 ist 9.', big('3 · 3 = 9')],
      ['{3/4} und {9/12} sind gleich viel. Du siehst es an der Farbe.', { k: 'bars', rows: [[3, 4], [9, 12]] }]
    ],
    anders: [
      ['Ein Kuchen hat 4 Streifen. 3 davon haben blauen Guss.', feld(4, 1, 3, { h: 4 })],
      ['Du schneidest zweimal quer durch alle Streifen: Jetzt gibt es drei Reihen.', feld(4, 3, [0, 1, 2, 4, 5, 6, 8, 9, 10], { h: 4 })],
      ['Es sind 12 Stücke, 9 davon blau. Der blaue Teil ist gleich groß geblieben.', big('{3/4} = {9/12}')]
    ],
    gen: [
      (s, r) => {
        const [a, n] = teilfremd(r, ...[[2, 4], [3, 6], [5, 12]][s - 1]), k = z(r, ...[[2, 3], [3, 5], [4, 9]][s - 1]);
        return zahl(`Welche Zahl fehlt oben? ${B(a, n)} = {?/${n * k}}`, a * k, '', `Mit welcher Zahl musst du ${n} malnehmen, damit ${n * k} herauskommt?`, `Unten wurde mal ${k} genommen: ${n} · ${k} = ${n * k}. Jedes Stück ist also in ${k} kleine geteilt. Dann sind es auch oben ${k}-mal so viele: ${a} · ${k} = ${a * k}.`, n * k <= 18 ? { k: 'tapbar', ref: [a, n], n: n * k } : big(`${B(a, n)} = {?/${n * k}}`), {
          fallen: [[a + n * k - n, 'operation', 'Du hast oben dazugezählt. Unten wurde malgenommen, also oben auch.'], [a, 'regel', 'Unten gibt es jetzt mehr Stücke. Dann brauchst du oben auch mehr.'], [k, 'schritt', 'Das ist die Zahl zum Malnehmen. Nimm sie jetzt noch mit der oberen Zahl mal.'], [n * k - a, 'operation', 'Hier wird nicht abgezogen. Schau, womit unten malgenommen wurde.']], schritte: [[`${n} mal wie viel ist ${n * k}?`, k], [`Mach oben dasselbe: ${a} · ${k}`, a * k]]
        });
      },
      (s, r) => {
        const [a, n] = teilfremd(r, ...[[3, 5], [4, 8], [5, 12]][s - 1], 2), k = z(r, ...[[2, 3], [3, 5], [4, 9]][s - 1]);
        return zahl(`Welche Zahl fehlt unten? ${B(a, n)} = {${a * k}/?}`, n * k, '', `Mit welcher Zahl musst du ${a} malnehmen, damit ${a * k} herauskommt?`, `Oben wurde mal ${k} genommen: ${a} · ${k} = ${a * k}. Jedes Stück ist also in ${k} kleine geteilt. Dann gibt es auch unten ${k}-mal so viele: ${n} · ${k} = ${n * k}.`, big(`${B(a, n)} = {${a * k}/?}`), {
          fallen: [[n + a * k - a, 'operation', 'Du hast unten dazugezählt. Oben wurde malgenommen, also unten auch.'], [n, 'regel', 'Oben sind es jetzt mehr Stücke. Dann ändert sich auch die Zahl unten.'], [k, 'schritt', 'Das ist die Zahl zum Malnehmen. Nimm sie jetzt noch mit der unteren Zahl mal.']], schritte: [[`${a} mal wie viel ist ${a * k}?`, k], [`Mach unten dasselbe: ${n} · ${k}`, n * k]]
        });
      },
      (s, r) => {
        const [a, n] = teilfremd(r, ...[[2, 5], [3, 7], [5, 12]][s - 1]), k = z(r, 2, 3 + s);
        return wahl(r, `Welcher Bruch ist genauso groß wie ${B(a, n)}?`, B(a * k, n * k), [[B(a + k, n + k), 'operation', 'Oben und unten wurde dazugezählt. Beim Erweitern wird malgenommen.'], r() < .5 ? [B(a * k, n), 'schritt', 'Hier wurde oben malgenommen, unten aber nicht.'] : [B(a, n * k), 'schritt', 'Hier wurde unten malgenommen, oben aber nicht.']], 'Oben und unten muss mit derselben Zahl malgenommen werden.', `Teile jedes Stück in ${k} kleine. Dann gibt es ${k}-mal so viele Stücke und ${k}-mal so viele farbige: ${B(a, n)} = ${B(a * k, n * k)}. Die Menge bleibt gleich.`, { k: 'bars', rows: [[a, n]] });
      }
    ]
  });

  Fertig('brueche.kuerzen', {
    merk: 'Teile oben und unten durch dieselbe Zahl, bis nichts mehr passt.',
    clip: [
      ['{8/12} vom Kuchen. Geht das mit kleineren Zahlen?', { k: 'bars', rows: [[8, 12]] }],
      ['Fass immer 2 Stücke zu einem zusammen. Dann sind es 4 von 6.', { k: 'bars', rows: [[8, 12], [4, 6]] }],
      ['Gerechnet: oben und unten durch 2 geteilt. Das heißt Kürzen.', big('{8 : 2/12 : 2} = [{4/6}]')],
      ['Geht es bei {4/6} noch kleiner?', big('{4/6}'), { frage: ['nein', 'ja'], ok: 1 }],
      ['Ja. 4 und 6 kannst du beide noch durch 2 teilen: {2/3}.', big('{4 : 2/6 : 2} = [{2/3}]')],
      ['Passt nur noch die 1 in beide? Dann bist du fertig.', { k: 'bars', rows: [[8, 12], [4, 6], [2, 3]] }],
      ['Schneller: gleich durch 4 teilen. Dann ist {8/12} so weit wie möglich gekürzt.', big('{8 : 4/12 : 4} = [{2/3}]')]
    ],
    zeig: [
      ['Wir kürzen {12/20} so weit wie möglich.', big('{12/20}')],
      ['Beide Zahlen sind gerade. Teile oben und unten durch 2.', big('{12/20} = {6/10}')],
      ['Beide sind immer noch gerade. Teile noch einmal durch 2.', big('{6/10} = {3/5}')],
      ['In 3 und 5 passt keine Zahl mehr außer 1. Fertig: {12/20} = {3/5}.', { k: 'bars', rows: [[12, 20], [3, 5]] }]
    ],
    anders: [
      ['Kürze {12/18} in einem Schritt. Schreib dazu die Teiler von 12 und von 18 auf.', { ...tab(['12', '1, 2, 3, 4, 6, 12'], ['18', '1, 2, 3, 6, 9, 18']), nohead: true }],
      ['Die größte Zahl, die in beiden Reihen steht, ist die 6. Teile oben und unten durch 6.', big(['12 : 6 = 2', '18 : 6 = 3'])],
      ['In 2 und 3 passt keine Zahl mehr außer 1. {12/18} ist so weit wie möglich gekürzt: {2/3}.', { k: 'bars', rows: [[12, 18], [2, 3]] }]
    ],
    gen: [
      (s, r) => {
        const [a, n] = teilfremd(r, ...[[2, 5], [3, 8], [5, 12]][s - 1]), k = z(r, ...[[2, 4], [3, 7], [6, 12]][s - 1]), A = a * k, M = n * k;
        return zahl(`Welche Zahl fehlt oben? ${B(A, M)} = {?/${n}}`, a, '', `Durch welche Zahl wurde unten geteilt? ${M} : ? = ${n}`, `Unten wurde durch ${k} geteilt: ${M} : ${k} = ${n}. Immer ${k} Stücke werden zu einem. Das gilt auch oben: ${A} : ${k} = ${a}.`, big(`${B(A, M)} = {?/${n}}`), {
          fallen: [[A - (M - n), 'operation', 'Du hast oben abgezogen. Unten wurde geteilt, also oben auch.'], [k, 'schritt', 'Das ist die Zahl, durch die geteilt wird. Teile jetzt noch oben dadurch.'], [A, 'regel', 'Unten gibt es weniger Stücke. Dann muss auch oben die Zahl kleiner werden.'], [n, 'ablesen', 'Diese Zahl steht schon unten. Gesucht ist die obere.']], schritte: [[`Durch welche Zahl wurde ${M} geteilt, damit ${n} herauskommt?`, k], [`Mach oben dasselbe: ${A} : ${k}`, a]]
        });
      },
      (s, r) => {
        const [a, n] = teilfremd(r, ...[[2, 5], [3, 8], [5, 12]][s - 1]), k = aus(r, [[2, 3, 5], [4, 6, 9], [8, 12, 15, 18]][s - 1]), A = a * k, M = n * k, oben = r() < .5, T = [2, 3, 4, 5, 6, 8, 9, 10, 12].filter(t => t < k && k % t === 0), x = oben ? a : n;
        return zahl(`Kürze ${B(A, M)} so weit wie möglich. Welche Zahl steht dann ${oben ? 'oben' : 'unten'}?`, x, '', 'Suche die größte Zahl, die in beide passt. Du darfst auch in mehreren Schritten kürzen.', `${k} ist die größte Zahl, die in ${A} und ${M} passt. Teile oben und unten dadurch: ${A} : ${k} = ${a} und ${M} : ${k} = ${n}. Mehr geht nicht: In ${a} und ${n} passt nur noch die 1.`, big(B(A, M)), {
          fallen: [...T.map(t => [(oben ? A : M) / t, 'schritt', 'Das ist ein guter Anfang. Es passt noch eine Zahl in beide. Kürze weiter.']), [oben ? n : a, 'ablesen', `Das ist die Zahl ${oben ? 'unten' : 'oben'}. Gefragt ist die Zahl ${oben ? 'oben' : 'unten'}.`], [k, 'begriff', 'Das ist die Zahl, durch die du kürzt. Teile jetzt noch.'], [oben ? A : M, 'regel', 'Hier lässt sich noch kürzen. Suche eine Zahl, die in beide passt.']], schritte: [[`Welche größte Zahl passt in ${A} und in ${M}?`, k], [`Teile ${oben ? 'oben' : 'unten'}: ${oben ? A : M} : ${k}`, x]]
        });
      },
      (s, r) => {
        const [a, n] = teilfremd(r, ...[[3, 7], [7, 12], [13, 27]][s - 1], 2), f = [], P = [[2, 3, 5], [2, 3, 5], [3, 7, 9]][s - 1]; while (f.length < 2) { const [c, d] = teilfremd(r, 2, [4, 7, 8][s - 1]), k = aus(r, P), t = B(c * k, d * k); if (!f.some(e => e[0] === t)) f.push([t, 'regel', `Hier passt noch eine Zahl in beide. Probiere es mit ${k}.`]); }
        return wahl(r, 'Welcher Bruch lässt sich nicht mehr kürzen?', B(a, n), f, 'Suche bei jedem Bruch eine Zahl, die oben und unten passt.', `Kürzen heißt: oben und unten durch dieselbe Zahl teilen. In ${a} und ${n} passt aber keine gemeinsame Zahl außer 1. Also geht hier nichts mehr.`, big('{? : ?/? : ?}'));
      }
    ]
  });

  Fertig('brueche.strahl', {
    merk: 'Unten: In so viele Schritte teilst du 0 bis 1. Oben: So viele Schritte gehst du.',
    clip: [
      ['Wo liegt {3/4} auf dem Zahlenstrahl?', { k: 'nl', min: 0, max: 1, marks: { 0.75: '?' } }],
      ['Zwischen 0 und 1 ist ganz viel Platz.', { k: 'nl', min: 0, max: 1, marks: {} }],
      ['Unten steht 4: Teile die Strecke von 0 bis 1 in 4 gleiche Schritte.', strahl(1, 4, {})],
      ['Wie viele Schritte gehst du von der 0 aus?', strahl(1, 4, { 0: 'Start' }), { frage: ['3 Schritte', '4 Schritte'], ok: 0 }],
      ['Oben steht 3. Drei Schritte, da ist es!', strahl(1, 4, { 0.75: '3/4' })],
      ['Für 4 Schritte stehen 5 Striche da. Zähl die Schritte, nicht die Striche.', strahl(1, 4, { 0.75: '3/4' })],
      ['Jetzt andersherum: 5 Schritte bis zur 1, 3 bis zum Punkt. Das ist {3/5}.', strahl(1, 5, { 0.6: '3/5' })]
    ],
    zeig: [
      ['Wir suchen {5/8} auf dem Zahlenstrahl.', { k: 'nl', min: 0, max: 1, marks: {} }],
      ['Unten steht 8. Teile das Stück von 0 bis 1 in 8 gleiche Schritte.', strahl(1, 8, {})],
      ['Oben steht 5. Gehe von der 0 aus 5 Schritte.', strahl(1, 8, { 0: 'Start', 0.625: '5/8' })],
      ['Probe: Die Mitte ist {4/8}. {5/8} liegt einen Schritt dahinter. Passt.', strahl(1, 8, { 0.5: '4/8', 0.625: '' })]
    ],
    anders: [
      ['Nimm einen Papierstreifen und falte ihn in 5 gleiche Teile.', feld(5, 1, 0, { h: 1.4 })],
      ['Färbe 3 Teile. Das sind {3/5} vom Streifen.', feld(5, 1, 3, { h: 1.4 })],
      ['Leg den Streifen an: links 0, rechts 1. Wo die Farbe aufhört, liegt {3/5}.', (f => ({ ...f, lab: [[1, .9, '0'], [9, .9, '1'], [5.8, 3.9, '3/5']], poly: f.poly.map(([p, c]) => [p.map(([x, y]) => [x, y < 0 ? y : y + 1.6]), c]), dash: [[[5.8, 1.3], [5.8, 3.4]]] }))(feld(5, 1, 3, { h: 1.4 }))]
    ],
    gen: [
      (s, r) => {
        const n = z(r, ...[[3, 5], [6, 10], [3, 6]][s - 1]), m = s === 3 ? 2 : 1; let k; do k = z(r, 1, n * m - 1); while (k === n || (s === 3 && k < 2) || 2 * k === n); const x = k / n;
        return bruch('Welcher Bruch gehört zum Fragezeichen?', k, n, 'Zähle zuerst, wie viele Schritte es von 0 bis 1 sind.', `Von 0 bis 1 sind es ${n} Schritte. Das Fragezeichen steht nach ${k} ${k === 1 ? 'Schritt' : 'Schritten'}: ${B(k, n)}${ggt(k, n) > 1 ? ` = ${br(k, n)}` : ''}.`, strahl(m, n, { [x]: '?' }), {
          fallen: [[(k + 1) / (n + 1), 'ablesen', 'Du hast die Striche gezählt. Zähle die Schritte dazwischen.'], [k / (n + 1), 'ablesen', 'Du hast unten die Striche gezählt. Zähle die Schritte von 0 bis 1.'], [(k + 1) / n, 'ablesen', 'Der Strich bei 0 zählt noch nicht. Der erste Schritt endet am nächsten Strich.'], ...(m > 1 ? [[k / (n * m), 'begriff', 'Unten zählen die Schritte von 0 bis 1, nicht bis zum Ende vom Strahl.']] : []), [(n - k) / n, 'ablesen', 'Du hast von der 1 aus gezählt. Starte bei der 0.']].filter(e => e[0] > 0), schritte: [['Wie viele Schritte sind es von 0 bis 1?', n], ['Wie viele Schritte sind es von 0 bis zum Fragezeichen?', k], ['Welcher Bruch ist das?', x]]
        });
      },
      (s, r) => {
        const [a, n] = teilfremd(r, ...[[3, 5, 2], [2, 5], [3, 6]][s - 1]), k = s === 1 ? 2 : z(r, 2, s === 2 ? 3 : 4), t = n * k > 12 ? 2 : k;
        return zahl(`Von 0 bis 1 sind es hier ${n * t} Schritte. ${s === 1 ? `${t} Schritte sind zusammen ${B(1, n)}. ` : ''}Wie viele Schritte gehst du bis ${B(a, n)}?`, a * t, '', `Teile die ${n * t} Schritte zuerst in ${n} gleiche Teile.`, `${B(1, n)} ist einer von ${n} gleichen Teilen der Strecke. Ein Teil hat ${n * t} : ${n} = ${t} Schritte. ${a > 1 ? `Für ${B(a, n)} gehst du ${a} Teile: ${a} · ${t} = ${a * t} Schritte.` : `Du gehst also ${t} Schritte.`}`, strahl(1, n * t, {}), { fallen: [[a, 'regel', `Hier ist ein Schritt kleiner als ${B(1, n)}. Wie viele Schritte gehören zu ${B(1, n)}?`], [t, 'schritt', `Das sind die Schritte bis ${B(1, n)}. Oben steht aber ${a}.`], [n * t - a * t, 'ablesen', 'Du hast von der 1 aus gezählt. Starte bei der 0.'], [n, 'begriff', 'Das ist die Zahl unten im Bruch. Gefragt sind die Schritte auf dem Strahl.']], schritte: [[`Wie viele Schritte sind es bis ${B(1, n)}? Rechne ${n * t} : ${n}.`, t], ...(a > 1 ? [[`Wie viele Schritte sind es bis ${B(a, n)}?`, a * t]] : [])] });
      },
      (s, r) => { const [a, n] = teilfremd(r, ...[[3, 5], [3, 5], [3, 5]][s - 1]), m = s === 3 ? 2 : 1, t = s === 2 ? 2 : 1, Z = s === 3 ? n + a : a; return { type: 'line', q: `Schiebe den Punkt auf ${B(Z, n)}.`, min: 0, max: m, steps: n * m * t, answer: Z * t, hint: t > 1 ? `Von 0 bis 1 sind es ${n * t} Schritte. ${t} davon sind ${B(1, n)}.` : `Von 0 bis 1 sind es ${n} Schritte. Einer davon ist ${B(1, n)}.`, why: t > 1 ? `Hier ist jeder Teil in ${t} Schritte geteilt. ${B(Z, n)} ist darum gleich viel wie ${B(Z * t, n * t)}. Das sind ${Z * t} Schritte von der 0 aus.` : `Ein Schritt ist ${B(1, n)}. Oben steht ${Z}: Du gehst ${Z === 1 ? '1 Schritt' : `${Z} Schritte`} von der 0 aus.${m > 1 ? ` Nach ${n} Schritten bist du bei der 1. Der Punkt liegt also dahinter.` : ''}` }; }
    ]
  });

  Fertig('brueche.vergleich', {
    merk: 'Mach die Stücke gleich groß. Dann vergleiche die Zahlen oben.',
    clip: [
      ['8 ist mehr als 4. Ist dann {1/8} mehr als {1/4}?', big('{1/8} oder {1/4}?')],
      ['Diese Pizza hat 8 Stücke. Eins ist noch da.', { k: 'pizza', n: 8, eaten: 7 }],
      ['Und hier waren es 4 Stücke. Wo bekommst du mehr?', { k: 'pizza', n: 4, eaten: 3 }, { frage: ['bei {1/8}', 'bei {1/4}'], ok: 1 }],
      ['Beim Viertel! Weniger Stücke heißt: größere Stücke.', { k: 'bars', rows: [[1, 8], [1, 4]] }],
      ['Sind die Stücke gleich groß, zählt oben: {5/8} ist mehr als {3/8}.', { k: 'bars', rows: [[5, 8], [3, 8]] }],
      ['{2/3} oder {3/5}? Gleich große Stücke: 3 und 5 passen beide in die 15.', big(['{2 · 5/3 · 5} = {10/15}', '{3 · 3/5 · 3} = {9/15}'])],
      ['10 ist mehr als 9. {2/3} gewinnt ganz knapp.', { k: 'bars', rows: [[2, 3], [10, 15], [3, 5], [9, 15]] }],
      ['Erst gleiche Stücke machen, dann oben vergleichen.', big(['{10/15} > {9/15}', '{2/3} > {3/5}'])]
    ],
    zeig: [
      ['Was ist größer: {3/4} oder {5/6}?', big('{3/4} oder {5/6}?')],
      ['Die Stücke sind verschieden groß. 4 und 6 passen beide in die 12. Nimm Zwölftel.', big(['4 · 3 = 12', '6 · 2 = 12'])],
      ['Erweitere beide auf Zwölftel.', big(['{3/4} = {9/12}', '{5/6} = {10/12}'])],
      ['10 Zwölftel sind mehr als 9 Zwölftel. Also ist {5/6} größer.', { k: 'bars', rows: [[3, 4], [5, 6]] }]
    ],
    anders: [
      ['Manchmal reicht ein Blick auf die Hälfte. Vergleiche {3/7} und {5/9}.', big('{3/7} oder {5/9}?')],
      ['Die Hälfte von 7 ist 3 und ein halbes. {3/7} liegt also unter der Hälfte.', { k: 'bars', rows: [[3, 7], [1, 2]] }],
      ['Die Hälfte von 9 ist 4 und ein halbes. {5/9} liegt darüber.', { k: 'bars', rows: [[5, 9], [1, 2]] }],
      ['Also ist {5/9} größer. Du musstest gar nicht erweitern.', big('{5/9} > {3/7}')]
    ],
    gen: [
      (s, r) => {
        let a, b, c, d; do {
          if (s === 1) { if (r() < .5) { b = d = z(r, 5, 9); a = z(r, 1, b - 1); c = z(r, 1, b - 1); } else { a = c = z(r, 1, 3); b = z(r, a + 1, 9); d = z(r, a + 1, 9); } }
          else { [a, b] = teilfremd(r, 2, s === 2 ? 6 : 12); if (r() < .22) { const k = z(r, 2, 4); c = a * k; d = b * k; } else [c, d] = teilfremd(r, 2, s === 2 ? 6 : 12); }
        } while ((a === c && b === d) || (s > 1 && b === d) || (s === 1 && a * d === c * b) || (s === 3 && a * d !== c * b && Math.abs(a / b - c / d) > .2));
        const l = a * d - c * b, h = kgv(b, d), G = 'Beide sind gleich groß', X = B(a, b), Y = B(c, d), T = [l > 0 ? X : l < 0 ? Y : G, ...(l ? [l > 0 ? Y : X, G] : [X, Y])];
        const satz = b === d ? 'Die Stücke sind gleich groß. Von welchen hast du mehr?' : a === c ? 'Überall sind es gleich viele Stücke. Wo sind die Stücke größer?' : 'Große Zahlen heißen nicht großer Bruch. Mach die Stücke zuerst gleich groß.';
        return wahl(r, `Was ist größer: ${X} oder ${Y}?`, T[0], [[T[1], 'regel', satz], [T[2], 'regel', T[2] === G ? 'Mach die Stücke gleich groß und vergleiche dann noch einmal.' : satz]], b === d ? 'Die Stücke sind gleich groß. Vergleiche oben.' : a === c ? 'Teilst du durch mehr Kinder, wird jedes Stück kleiner.' : `Bringe beide auf den Nenner ${h}.`, b === d ? `Beide zählen ${TEIL[b]}. Die Stücke sind also gleich groß. Dann zählt oben: ${Math.max(a, c)} ist mehr als ${Math.min(a, c)}. Darum gewinnt ${T[0]}.` : a === c ? `Weniger Stücke heißt: größere Stücke. Bei ${B(1, Math.min(b, d))} sind sie größer als bei ${B(1, Math.max(b, d))}. Oben steht beide Male ${a}. Darum gewinnt ${T[0]}.` : l ? 'Mach die Stücke gleich groß: ' + [[a, b], [c, d]].map(([p, q]) => q === h ? `${B(p, q)} bleibt` : `${B(p, q)} = ${B(p * h / q, h)}`).join(' und ') + `. Jetzt zählt oben: ${Math.max(a * h / b, c * h / d)} ist mehr als ${Math.min(a * h / b, c * h / d)}. Darum gewinnt ${T[0]}.` : `Erweitere ${X}: oben und unten mal ${d / b} ergibt ${Y}. Es ist derselbe Teil, nur in kleineren Stücken. Beide sind gleich groß.`, big(`${X} oder ${Y}?`));
      },
      (s, r) => {
        let a, b, c, d, h; do { [a, b] = teilfremd(r, ...[[2, 4], [3, 6], [4, 9]][s - 1]); [c, d] = teilfremd(r, ...[[3, 6], [4, 8], [6, 12]][s - 1]); h = kgv(b, d); } while (h === b || h === d || a * d === c * b || h > [12, 30, 72][s - 1] || h < 6); const x = a * h / b, y = c * h / d, m = Math.max(x, y);
        return zahl(`Erweitere ${B(a, b)} und ${B(c, d)} auf den Nenner ${h}. Welche Zahl steht beim größeren Bruch oben?`, m, '', `Womit musst du ${b} malnehmen, damit ${h} herauskommt? Und womit ${d}?`, `${B(a, b)}: oben und unten mal ${h / b} ergibt ${B(x, h)}. ${B(c, d)}: oben und unten mal ${h / d} ergibt ${B(y, h)}. Jetzt sind die Stücke gleich groß. Oben ist ${m} die größere Zahl.`, big([`${B(a, b)} = {?/${h}}`, `${B(c, d)} = {?/${h}}`]), {
          fallen: [[Math.min(x, y), 'ablesen', 'Das gehört zum kleineren Bruch. Gefragt ist der größere.'], [x > y ? a : c, 'schritt', 'Das ist die alte Zahl oben. Nimm sie noch mit derselben Zahl mal wie unten.'], [x > y ? h / b : h / d, 'schritt', 'Mit dieser Zahl erweiterst du. Nimm sie jetzt noch mit der oberen Zahl mal.'], [x > y ? a + h - b : c + h - d, 'operation', 'Du hast dazugezählt. Beim Erweitern wird malgenommen.']], schritte: [[`${B(a, b)} auf ${h} erweitert: Welche Zahl steht oben?`, x], [`${B(c, d)} auf ${h} erweitert: Welche Zahl steht oben?`, y], ['Welche der beiden Zahlen ist größer?', m]]
        });
      },
      (s, r) => {
        const f = []; let n = 0; const typ = s === 1 ? z(r, 0, 1) : 2, fest = z(r, 5, 9), oben = z(r, 1, 2); while (f.length < 3 && n++ < 500) { const [a, b] = typ === 0 ? [z(r, 1, fest - 1), fest] : typ === 1 ? [oben, z(r, oben + 1, 10)] : teilfremd(r, 2, s === 2 ? 6 : 10); if (f.every(([c, d]) => Math.abs(a / b - c / d) > (s === 1 ? .001 : s === 2 ? .12 : .06))) f.push([a, b]); }
        f.sort((p, q) => p[0] / p[1] - q[0] / q[1]); const t = f.map(e => B(...e));
        return { type: 'folge', q: `Ordne ${mische(r, t).join(', ')}. Tippe zuerst den kleinsten Bruch an.`, items: t, hint: typ === 0 ? 'Alle Stücke sind gleich groß. Vergleiche oben.' : typ === 1 ? 'Oben steht immer dasselbe. Wo sind die Stücke am kleinsten?' : 'Mach die Stücke gleich groß. Welcher Nenner passt für alle?', why: typ === 0 ? `Alle zählen ${TEIL[fest]}. Die Stücke sind also gleich groß. Dann entscheidet die Zahl oben: ${t.join(', ')}.` : typ === 1 ? `Oben steht immer ${oben}. Je größer die Zahl unten, desto kleiner die Stücke. Der größte Nenner kommt darum zuerst: ${t.join(', ')}.` : (H => f.every(e => e[1] === H) ? `Alle zählen ${TEIL[H]}. Die Stücke sind also gleich groß. Dann entscheidet die Zahl oben: ${t.join(', ')}.` : H <= 100 ? `Mach alle Stücke gleich groß, hier mit Nenner ${H}: ${f.map(([p, q]) => q === H ? B(p, q) : `${B(p, q)} = ${B(p * H / q, H)}`).join(', ')}. Jetzt zählt oben: ${f.map(([p, q]) => p * H / q).join(', ')}.` : `Vergleiche immer zwei, mit gleich großen Stücken: ${[0, 1].map(i => { const [p, q] = f[i], [u, v] = f[i + 1], h = kgv(q, v), e = (x, y) => y === h ? B(x, y) : `${B(x, y)} = ${B(x * h / y, h)}`; return `${e(p, q)} ist weniger als ${e(u, v)}`; }).join('. ')}. Also: ${t.join(', ')}.`)(f.reduce((v, e) => kgv(v, e[1]), 1)) };
      }
    ]
  });

  Fertig('brueche.gemischt', {
    merk: 'Zerlege jedes Ganze in Stücke. Dann zähl die übrigen Stücke dazu.',
    clip: [
      ['{7/4} Pizza? Gibt es so etwas?', big('{7/4}')],
      ['Klar! 4 Viertel sind eine ganze Pizza.', { k: 'pizza', n: 4, eaten: 0 }],
      ['Und wie viele Viertel bleiben dann noch?', big('7 − 4 = ?'), { frage: ['3 Viertel', '4 Viertel'], ok: 0 }],
      ['3 Viertel. Also eine ganze und {3/4}.', { k: 'bars', rows: [[4, 4], [3, 4]] }],
      ['Das schreibt man so: 1{3/4}.', big('{7/4} = 1{3/4}')],
      ['Jetzt andersherum: die gemischte Zahl 2{1/3}. Jedes Ganze hat 3 Drittel.', { k: 'bars', rows: [[3, 3], [3, 3], [1, 3]] }],
      ['2 mal 3 sind 6 Drittel. Dazu das eine Drittel: Das sind {7/3}.', big(['2 · 3 = 6', '6 + 1 = 7', '2{1/3} = [{7/3}]'])],
      ['{7/4}: Nimm Ganze heraus. 2{1/3}: Zerlege die Ganzen in Stücke.', big(['{7/4} = 1{3/4}', '2{1/3} = {7/3}'])]
    ],
    zeig: [
      ['Wie viele Fünftel sind 2{3/5}?', { k: 'bars', rows: [[5, 5], [5, 5], [3, 5]] }],
      ['Ein Ganzes hat 5 Fünftel. Zwei Ganze haben 10 Fünftel.', big('2 · 5 = 10')],
      ['Dazu kommen die 3 übrigen Fünftel.', big('10 + 3 = 13')],
      ['2{3/5} sind also {13/5}.', big('2{3/5} = {13/5}')],
      ['Zurück geht es mit Teilen: 13 durch 5 ist 2, Rest 3. Das sind wieder 2{3/5}.', big('13 : 5 = 2 Rest 3')]
    ],
    anders: [
      ['Geh auf dem Zahlenstrahl in Viertel-Schritten.', strahl(3, 4, { 0: 'Start' })],
      ['Nach 4 Schritten bist du bei 1, nach 8 Schritten bei 2.', strahl(3, 4, { 1: '4/4', 2: '8/4' })],
      ['Nach 9 Schritten stehst du ein Viertel hinter der 2: Das ist 2{1/4}.', strahl(3, 4, { 2.25: '9/4' })]
    ],
    gen: [
      (s, r) => {
        const [a, n] = teilfremd(r, ...[[2, 4], [3, 8], [6, 12]][s - 1]), N = TEIL[n] ? n : 10, A = TEIL[n] ? a : 7, g = z(r, ...[[2, 3], [2, 5], [4, 9]][s - 1]), x = g * N + A;
        return zahl(`Wie viele ${TEIL[N]} sind ${g}${B(A, N)}?`, x, TEIL[N], `Wie viele ${TEIL[N]} hat ein Ganzes?`, `Jedes Ganze hat ${N} ${TEIL[N]}. ${g} Ganze sind ${g} · ${N} = ${g * N} ${TEIL[N]}. ${A === 1 ? 'Dazu kommt das eine übrige' : `Dazu kommen die ${A} übrigen`}: ${g * N} + ${A} = ${x}. Das ist ${B(x, N)}.`, g <= 3 && N <= 8 ? { k: 'bars', rows: [...Array(g).fill([N, N]), [A, N]] } : big(`${g}${B(A, N)} = {?/${N}}`), {
          fallen: [[g + A, 'operation', `Die ${g} zählt Ganze, die ${A} zählt ${TEIL[N]}. Zerlege die Ganzen zuerst.`], [g * N, 'schritt', `Das sind die Ganzen. Es kommen noch ${TEIL[N]} dazu.`], [g * A, 'operation', `Nimm die Ganzen mal der unteren Zahl. So viele ${TEIL[N]} hat jedes.`], [g * A + N, 'vorrang', 'Oben und unten sind vertauscht. Ganze mal unten, dann plus oben.'], [N + A, 'schritt', 'Das wäre ein Ganzes und der Rest. Es sind aber mehr Ganze.']], schritte: [[`Wie viele ${TEIL[N]} hat ein Ganzes?`, N], [`Wie viele ${TEIL[N]} stecken in den Ganzen? Rechne ${g} · ${N}.`, g * N], [`Zähle die übrigen ${TEIL[N]} dazu.`, x]]
        });
      },
      (s, r) => {
        const [a, n] = teilfremd(r, ...[[2, 5], [3, 8], [5, 12]][s - 1], s === 1 ? 1 : 2), g = z(r, ...[[1, 3], [2, 5], [4, 9]][s - 1]), Z = g * n + a, rest = s === 3 || (s === 2 && r() < .5), x = rest ? a : g;
        return zahl(rest ? `${B(Z, n)} = ${g}{?/${n}}. Welche Zahl fehlt?` : `Wie viele Ganze stecken in ${B(Z, n)}?`, x, '', `${n} Stücke sind ein Ganzes. Wie oft passt die ${n} in die ${Z}?`, `Immer ${n} Stücke ergeben ein Ganzes. In ${Z} Stücken steckt das ${g === 1 ? 'einmal' : `${g}-mal`}: ${g} · ${n} = ${g * n}. ${a === 1 ? 'Übrig bleibt 1 Stück' : `Übrig bleiben ${a} Stücke`}. Also ${B(Z, n)} = ${g}${B(a, n)}.`, rest ? big(`${B(Z, n)} = ${g}{?/${n}}`) : g < 4 && n <= 8 ? { k: 'bars', rows: [[1, n]] } : big(B(Z, n)), {
          fallen: [[rest ? g : a, 'begriff', rest ? 'Das sind die Ganzen. Gefragt ist, was danach übrig bleibt.' : 'Das bleibt übrig. Gefragt sind die Ganzen.'], ...(rest ? [] : [[g + 1, 'rechnen', 'So viele Ganze passen nicht mehr hinein. Rechne noch einmal nach.']]), [Z - n, 'schritt', 'Du hast erst ein Ganzes herausgenommen. Es passen vielleicht noch mehr hinein.'], [Z, 'schritt', 'Das sind alle Stücke. Nimm die Ganzen heraus.']], schritte: rest ? [[`Wie viele Stücke stecken in ${g} Ganzen? Rechne ${g} · ${n}.`, g * n], [`Wie viele von den ${Z} Stücken bleiben übrig?`, a]] : [['Wie viele Stücke sind ein Ganzes?', n], [`Wie oft passt die ${n} ganz in die ${Z}?`, g]]
        });
      },
      (s, r) => {
        const n = z(r, ...[[2, 4], [3, 5], [4, 6]][s - 1]), m = s === 1 ? 2 : 3; let k; do k = z(r, n + 1, m * n - 1); while (k % n === 0); const g = Math.floor(k / n), a = k % n;
        return bruch('Welche Zahl liegt beim Fragezeichen? Schreibe einen Bruch oder zum Beispiel 1 1/8.', k, n, 'Zähle die Schritte von 0 bis 1. Dann weißt du, welche Stücke es sind.', `Ein Schritt ist ${B(1, n)}. Das Fragezeichen steht nach ${k} Schritten: ${B(k, n)} = ${g}${B(a, n)}${ggt(a, n) > 1 ? ` = ${g}${br(a, n)}` : ''}.`, strahl(m, n, { [k / n]: '?' }), {
          fallen: [[k / (m * n), 'begriff', 'Unten zählen die Schritte von 0 bis 1, nicht bis zum Ende vom Strahl.'], [a / n, 'schritt', `Das ist das letzte Stück. Du bist aber schon an der ${g} vorbei.`], [(k + 1) / n, 'ablesen', 'Der Strich bei 0 zählt noch nicht. Zähle die Schritte.'], [(k + 1) / (n + 1), 'ablesen', 'Du hast die Striche gezählt. Zähle die Schritte dazwischen.']], schritte: [['Wie viele Schritte sind es von 0 bis 1?', n], ['Wie viele Schritte sind es bis zum Fragezeichen?', k], ['Welcher Bruch ist das?', k / n]]
        });
      }
    ]
  });

  Fertig('brueche.massstab', {
    merk: '1 zu 100 heißt: 1 cm im Plan sind 100 cm in echt.',
    clip: [
      ['Dein ganzes Zimmer passt auf ein Blatt Papier!', { k: 'rects', plain: true, list: [{ w: 8, h: 6, lw: '4 cm', lh: '3 cm' }] }],
      ['Der Trick heißt Maßstab: 1 zu 100.', big('1 : 100')],
      ['1 cm im Plan sind 100 cm in echt.', big(['1 cm im Plan', '= 100 cm in echt'])],
      ['Im Plan ist die Wand 4 cm lang. Und in echt?', { k: 'model', total: '?', parts: ['1 cm', '1 cm', '1 cm', '1 cm'] }, { frage: ['40 m', '4 m'], ok: 1 }],
      ['4 mal 100 cm sind 400 cm. Das sind 4 Meter.', big('400 cm = [4 m]')],
      ['Jetzt andersherum: Die kurze Wand ist in echt 3 m lang. Und im Plan?', { k: 'rects', plain: true, list: [{ w: 8, h: 6, lw: '4 m', lh: '3 m' }] }],
      ['1 cm im Plan ist 1 m in echt. Für 3 m brauchst du also 3 cm.', big(['1 m → 1 cm', '3 m → [3 cm]'])],
      ['Andere Zahl, gleicher Weg: Bei 1 zu 500 ist 1 cm im Plan 500 cm in echt.', big(['1 : 500', '1 cm → 500 cm'])]
    ],
    zeig: [
      ['Karte im Maßstab 1 : 25 000. Ein Weg ist darauf 8 cm lang.', { k: 'model', total: '?', parts: Array(8).fill('1') }],
      ['1 cm auf der Karte sind 25 000 cm in echt.', big('1 cm → 25 000 cm')],
      ['100 cm sind 1 m. Also sind 25 000 cm gleich 250 m.', big('25 000 cm = 250 m')],
      ['8 cm sind 8-mal so viel.', big('8 · 250 m = 2 000 m')],
      ['2 000 m sind 2 km. So lang ist der Weg in echt.', big('2 000 m = 2 km')]
    ],
    anders: [
      ['Ein Modellauto im Maßstab 1 : 50 ist 9 cm lang.', big(['1 : 50', '9 cm'])],
      ['Stell 50 Modellautos hintereinander. So lang ist das echte Auto.', { k: 'model', total: 'echtes Auto', parts: ['9', '9', '9', '9', '…'] }],
      ['50 · 9 cm = 450 cm. Das sind 4 m und 50 cm. Das passt zu einem Auto.', big('450 cm = 4,50 m')]
    ],
    gen: [
      (s, r) => {
        const M = aus(r, [[100, 200, 500, 1000], [10000, 25000, 50000], [50000, 100000, 200000, 25000]][s - 1]), km = s === 3; let c; do c = z(r, 2, [9, 9, 14][s - 1]); while (km && c * M / 1000 % 50); const m = M / 100, x = km ? c * m / 1000 : c * m, u = km ? 'km' : 'm', was = s === 1 ? 'Plan' : 'Karte';
        return zahl(`${was === 'Plan' ? 'Ein Plan' : 'Eine Karte'} hat den Maßstab 1 : ${tsd(M)}. Eine Strecke ist darauf ${c} cm lang. Wie viele ${km ? 'Kilometer' : 'Meter'} sind das in echt?`, x, u, `1 cm sind in echt ${tsd(M)} cm. Wie viele Meter sind das?`, `Maßstab 1 : ${tsd(M)} heißt: 1 cm ${was === 'Plan' ? 'im Plan' : 'auf der Karte'} sind in echt ${tsd(M)} cm. Das sind ${tsd(m)} m, denn 100 cm sind 1 m. Bei ${c} cm: ${c} · ${tsd(m)} m = ${tsd(c * m)} m${km ? ` = ${de(x, 3)} km` : ''}.`, c < 9 ? { k: 'model', total: `? ${u}`, parts: Array(c).fill('1 cm') } : big(['1 : ' + tsd(M), `${c} cm → ? ${u}`]), {
          fallen: [[c * M, 'einheit', `Das sind Zentimeter. Gesucht sind ${km ? 'Kilometer' : 'Meter'}.`], ...(km ? [[c * m, 'einheit', 'Das sind Meter. Rechne noch in Kilometer um.']] : []), [x * 10, 'stelle', 'Eine Null zu viel. 100 cm sind 1 m, dabei fallen zwei Nullen weg.'], [x / 10, 'stelle', 'Eine Null zu wenig. 100 cm sind 1 m, dabei fallen genau zwei Nullen weg.'], [km ? m / 1000 : m, 'schritt', `Das ist erst 1 cm. Die Strecke ist aber ${c} cm lang.`]], schritte: [[`Wie viele Meter sind ${tsd(M)} cm?`, m], [`Wie viele Meter sind es bei ${c} cm?`, c * m], ...(km ? [['Wie viele Kilometer sind das?', x]] : [])]
        });
      },
      (s, r) => {
        const M = aus(r, [[100, 200], [10000, 25000, 50000], [25000, 50000, 100000, 200000]][s - 1]), m = M / 100; let c; do c = z(r, 2, [8, 9, 16][s - 1]); while (s === 3 ? c * m % 500 : s === 1 && (c * m < 2.5 || c * m > 8)); const w = c * m, km = s === 3, W = km ? w / 1000 : w, u = km ? 'km' : 'm';
        return zahl(`${s === 1 ? 'Ein Zimmer' : 'Ein Weg'} ist in echt ${zs(W)} ${u} lang. Wie lang ist ${s === 1 ? 'es im Plan' : 'er auf der Karte'} im Maßstab 1 : ${tsd(M)}?`, c, 'cm', `Wie viele Meter stecken in 1 cm auf ${s === 1 ? 'dem Plan' : 'der Karte'}?`, `1 cm ${s === 1 ? 'im Plan' : 'auf der Karte'} sind in echt ${tsd(M)} cm = ${zs(m)} m. ${km ? `${zs(W)} km sind ${tsd(w)} m. ` : ''}${m === 1 ? `Für jeden Meter brauchst du also 1 cm. Für ${zs(w)} m sind das ${c} cm.` : `Wie oft passen ${zs(m)} m in ${zs(w)} m? ${zs(w)} : ${zs(m)} = ${c}. So viele Zentimeter sind es ${s === 1 ? 'im Plan' : 'auf der Karte'}.`}`, big(['1 : ' + tsd(M), `${zs(W)} ${u} → ? cm`]), {
          fallen: [[c * 10, 'stelle', 'Eine Stelle verrutscht. Rechne zuerst aus, wie viele Meter 1 cm sind.'], [c * 100, 'einheit', 'Achte auf Meter und Zentimeter. Rechne beides in Meter um.'], [c / 10, 'stelle', 'Eine Stelle verrutscht. Rechne zuerst aus, wie viele Meter 1 cm sind.'], [w * 100, 'einheit', 'Das ist die echte Länge in Zentimetern. Auf dem Papier ist es viel kürzer.'], [m, 'schritt', 'So viele Meter ist 1 cm. Wie oft passt das in die ganze Länge?']], schritte: [[`Wie viele Meter sind 1 cm in echt? Rechne ${tsd(M)} : 100.`, m], ...(km ? [[`Wie viele Meter sind ${zs(W)} km?`, w]] : []), [`Wie oft ${m === 1 ? 'passt' : 'passen'} ${zs(m)} m in ${km ? 'diese Länge' : `${zs(w)} m`}?`, c]]
        });
      },
      (s, r) => {
        const M = aus(r, [[50, 100, 200, 500], [1000, 2000, 5000, 10000], [20000, 25000, 50000, 100000]][s - 1]), c = s === 3 ? aus(r, [4, 8]) : z(r, 2, 6), u = ['cm', 'm', 'km'][s - 1], f = [1, 100, 100000][s - 1], W = c * M / f;
        return zahl(`${c} cm auf ${s === 1 ? 'dem Plan' : 'der Karte'} sind in echt ${zs(W)} ${u}. Der Maßstab ist 1 : ?. Welche Zahl fehlt?`, M, '', s === 1 ? 'Wie viele Zentimeter gehören zu 1 cm?' : 'Rechne die echte Länge zuerst in Zentimeter um.', `${s > 1 ? `Beim Maßstab stehen beide Seiten in Zentimetern. ${zs(W)} ${u} sind ${tsd(c * M)} cm. So viel gehört zu ${c} cm.` : `Der Maßstab sagt, was in echt zu 1 cm im Plan gehört. Zu ${c} cm gehören ${tsd(c * M)} cm.`} Für 1 cm teilst du durch ${c}: ${tsd(c * M)} : ${c} = ${tsd(M)}. Also Maßstab 1 : ${tsd(M)}.`, big([`${c} cm → ${zs(W)} ${u}`, '1 : ?']), {
          fallen: [[c * M, 'schritt', `Das gehört zu ${c} cm. Der Maßstab sagt, was aus 1 cm wird.`], ...(s > 1 ? [[M / 100, 'einheit', 'Das sind Meter. Beim Maßstab stehen auf beiden Seiten Zentimeter.']] : []), ...(s === 3 ? [[M / 100000, 'einheit', 'Das sind Kilometer. Beim Maßstab stehen auf beiden Seiten Zentimeter.']] : []), [M * 10, 'stelle', 'Eine Null zu viel. Zähle die Nullen noch einmal.'], [M / 10, 'stelle', 'Eine Null zu wenig. Zähle die Nullen noch einmal.']], schritte: [...(s > 1 ? [[`Wie viele Zentimeter sind ${zs(W)} ${u}?`, c * M]] : []), [`Wie viele Zentimeter gehören zu 1 cm? Teile durch ${c}.`, M]]
        });
      }
    ]
  });

  // ---------- Umfrage ----------
  const LISTEN = [['Hund', 'Katze', 'Hase'], ['Bus', 'Fahrrad', 'zu Fuß'], ['Apfel', 'Birne', 'Kirsche'], ['Fußball', 'Tanzen', 'Schwimmen'], ['Rot', 'Blau', 'Grün'], ['Pizza', 'Nudeln', 'Suppe']];
  const strichliste = (L, v) => ({ k: 'strich', rows: L.map((n, i) => [n, v[i]]) }), gz = t => `„${t}“`;
  /** Punktmuster: Reihen aus Zeichen, b = blau, g = gelb, p = pink */
  const muster = (...rows) => { const f = Math.min(2, 9.6 / (1.1 * Math.max(...rows.map(z => z.length)))); return fig(rows.flatMap((z, i) => [...z].map((c, j) => kr(nah((j * 1.1 + .5) * f), nah((rows.length - i) * 1.1 * f), .42 * f, { b: 'blau', g: 'gelb', p: 'pink', n: 'green' }[c]))), { w: 11 }); };

  Fertig('umfrage.strich', {
    merk: 'Jedes Bündel mit Querstrich zählt 5. Zähle in Fünfern, dann den Rest.',
    clip: [
      ['Wer mag Hunde? Mit einer Strichliste zählst du mit.', strichliste(['Hund'], [2])],
      ['Für jedes Kind, das sich meldet, machst du einen Strich.', strichliste(['Hund'], [4])],
      ['Der fünfte Strich geht quer. So entsteht ein Bündel aus 5.', strichliste(['Hund'], [5])],
      ['Warum? Bündel zählst du schnell in Fünfern: 5, 10, 15.', strichliste(['Hund'], [15])],
      ['Zwei Bündel und noch 3 Striche. Wie viele sind das?', strichliste(['Hund'], [13]), { frage: ['5', '13'], ok: 1 }],
      ['Jedes Bündel zählt 5, nicht 1. Also 5, 10 und dann 11, 12, 13.', big('5 + 5 + 3 = [13]')],
      ['Zähle erst die Bündel in Fünfern, dann die einzelnen Striche.', strichliste(['Hund', 'Katze'], [13, 9])]
    ],
    zeig: [
      ['Jeder Strich ist ein Kind. Wie viele Kinder wurden gefragt?', strichliste(['Bus', 'Fahrrad'], [12, 8])],
      ['Bus: zwei Bündel und 2 einzelne Striche. Das sind 12.', big('5 + 5 + 2 = 12')],
      ['Fahrrad: ein Bündel und 3 einzelne Striche. Das sind 8.', big('5 + 3 = 8')],
      ['Beide Reihen zusammen: 12 + 8 = 20. Es wurden 20 Kinder gefragt.', big('12 + 8 = [20]')]
    ],
    anders: [
      ['Ein Bündel ist wie eine Hand: fünf Striche, fünf Finger.', strichliste(['Hund'], [18])],
      ['Drei Bündel sind drei Hände. Spring in Fünfern: 5, 10, 15.', { k: 'nl', min: 0, max: 20, step: 5, marks: { 5: '1 Hand', 10: '2', 15: '3' } }],
      ['Die 3 einzelnen Striche zählst du weiter: 16, 17, 18. Es sind 18 Striche.', { k: 'nl', min: 10, max: 20, marks: { 15: '15', 18: '18' } }]
    ],
    gen: [
      (s, r) => {
        const L = aus(r, LISTEN).slice(0, s === 1 ? 2 : 3), v = L.map(() => 0); L.forEach((_, i) => { do v[i] = z(r, ...[[6, 12], [8, 17], [11, 19]][s - 1]); while (v[i] % 5 === 0); }); const i = z(r, 0, L.length - 1), x = v[i], n = Math.floor(x / 5), q = x % 5;
        return zahl(`Wie viele Striche stehen bei ${gz(L[i])}?`, x, '', 'Jedes volle Bündel zählt 5. Zähle in Fünfern.', `Ein Bündel sind 4 Striche und der Querstrich, also 5. ${n === 1 ? '1 Bündel' : `${n} Bündel`}: ${n} · 5 = ${n * 5}. Dazu ${q === 1 ? 'kommt 1 einzelner Strich' : `kommen ${q} einzelne Striche`}: ${n * 5} + ${q} = ${x}.`, strichliste(L, v), {
          fallen: [[n + q, 'begriff', 'Ein Bündel zählt nicht 1, sondern 5.'], [n * 4 + q, 'ablesen', 'Der Querstrich zählt mit. Er ist der fünfte Strich.'], [n * 5, 'schritt', 'Das sind die vollen Bündel. Daneben stehen noch einzelne Striche.'], ...L.map((_, j) => [v[j], 'ablesen', 'Das ist eine andere Reihe. Schau noch einmal, welche gefragt ist.']).filter((_, j) => j !== i)], schritte: [['Wie viele volle Bündel siehst du?', n], ['Wie viele Striche sind in diesen Bündeln?', n * 5], ['Zähle die einzelnen Striche dazu.', x]]
        });
      },
      (s, r) => {
        const L = aus(r, LISTEN).slice(0, s === 1 ? 2 : 3), v = L.map(() => z(r, ...[[3, 9], [4, 13], [9, 19]][s - 1])), S = v.reduce((a, b) => a + b, 0), n = v.reduce((a, b) => a + Math.floor(b / 5) + b % 5, 0);
        return zahl('Jeder Strich steht für ein Kind. Wie viele Kinder wurden insgesamt gefragt?', S, 'Kinder', 'Zähle jede Reihe für sich. Dann rechne alles zusammen.', `Jeder Strich ist ein Kind. ${v.some(x => x >= 5) ? 'Ein Bündel mit Querstrich zählt 5. Zähle jede Reihe' : 'Zähle jede Reihe'}: ${L.map((t, i) => `${t} ${v[i]}`).join(', ')}. Alle Reihen zusammen: ${v.join(' + ')} = ${S} Kinder.`, strichliste(L, v), {
          fallen: [[n, 'begriff', 'Jedes Bündel zählt 5, nicht 1.'], [S - v[v.length - 1], 'schritt', 'Es fehlt noch eine Reihe.'], [v.reduce((a, b) => a + b - Math.floor(b / 5), 0), 'ablesen', 'Der Querstrich zählt mit. Er ist der fünfte Strich.'], [Math.max(...v), 'begriff', 'Das ist die längste Reihe. Gefragt sind alle Kinder zusammen.']], schritte: L.map((n, i) => [`Wie viele Striche stehen bei ${gz(n)}?`, v[i]]).concat([['Rechne alles zusammen.', S]])
        });
      },
      (s, r) => {
        const L = aus(r, LISTEN), v = [0, 0, 0]; do v.forEach((_, i) => v[i] = z(r, ...[[4, 11], [6, 16], [8, 19]][s - 1])); while (new Set(v).size < 3 || (s === 3 && 2 * v[0] === v[1] + v[2])); let [a, b] = mische(r, [0, 1, 2]); if (v[a] < v[b]) [a, b] = [b, a]; const d = v[a] - v[b];
        if (s === 3) { const S = v[0] + v[1] + v[2], x = S - v[a]; return zahl(`Wie viele Kinder haben nicht ${gz(L[a])} gewählt?`, x, 'Kinder', 'Welche Reihen gehören nicht dazu? Zähle die anderen.', `Nicht ${gz(L[a])} heißt: alle anderen Reihen. Das sind ${[0, 1, 2].filter(i => i !== a).map(i => gz(L[i])).join(' und ')}: ${v.filter((_, i) => i !== a).join(' + ')} = ${x} Kinder.`, strichliste(L, v), { fallen: [[v[a], 'ablesen', 'So viele haben genau das gewählt. Gefragt sind die anderen.'], [S, 'schritt', 'Das sind alle Kinder. Eine Reihe musst du weglassen.'], [v[b], 'schritt', 'Das ist erst eine der anderen Reihen. Es gibt noch eine.']], schritte: [...[0, 1, 2].filter(i => i !== a).map(i => [`Wie viele Striche stehen bei ${gz(L[i])}?`, v[i]]), ['Rechne diese beiden Zahlen zusammen.', x]] }); }
        return zahl(`Wie viele Striche hat ${gz(L[a])} mehr als ${gz(L[b])}?`, d, '', 'Zähle beide Reihen. Dann suche den Unterschied.', `${gz(L[a])} hat ${v[a]} Striche, ${gz(L[b])} hat ${v[b]}. „Mehr als“ fragt nach dem Unterschied. Darum ziehst du ab: ${v[a]} − ${v[b]} = ${d}.`, strichliste(L, v), { fallen: [[v[a], 'schritt', 'So lang ist die ganze Reihe. Gefragt ist, wie viele es mehr sind.'], [v[a] + v[b], 'operation', 'Du hast zusammengerechnet. Bei „mehr als“ suchst du den Unterschied.'], [v[b], 'ablesen', 'Das ist die kürzere Reihe. Gefragt ist der Unterschied.']], schritte: [[`Wie viele Striche stehen bei ${gz(L[a])}?`, v[a]], [`Wie viele Striche stehen bei ${gz(L[b])}?`, v[b]], ['Wie groß ist der Unterschied?', d]] });
      }
    ]
  });

  const DRAENGT = 'Diese Frage zeigt schon, welche Antwort gut ankommt.', ZWEI = 'Hier stecken zwei Fragen in einer. Worauf soll man antworten?', UNKLAR = 'Hier versteht jeder etwas anderes. Das kann man nicht vergleichen.', VORAUS = 'Diese Frage tut so, als wäre die Antwort schon klar.';
  const NEUTRAL = [[
    ['Schulessen', 'Wie schmeckt dir das Schulessen?', ['Das Schulessen ist lecker, oder?', DRAENGT], ['Warum schmeckt dir das Schulessen nicht?', VORAUS]],
    ['Hunde', 'Wie findest du Hunde?', ['Hunde sind toll, oder?', DRAENGT], ['Warum hast du Angst vor Hunden?', VORAUS]],
    ['Sport', 'Wie gern machst du Sport?', ['Du magst Sport doch auch, oder?', DRAENGT], ['Warum magst du keinen Sport?', VORAUS]],
    ['Musik', 'Welche Musik hörst du gern?', ['Du hörst sicher gern Pop, oder?', DRAENGT], ['Warum hörst du keinen Pop?', VORAUS]],
    ['Pausen', 'Wie lang sollte die Pause sein?', ['Die Pause ist viel zu kurz, oder?', DRAENGT], ['Warum willst du eine längere Pause?', VORAUS]]
  ], [
    ['Obst', 'An wie vielen Tagen pro Woche isst du Obst?', ['Isst du Obst und trinkst du Wasser?', ZWEI], ['Isst du oft Obst?', UNKLAR]],
    ['Lesen', 'Wie viele Bücher hast du dieses Jahr gelesen?', ['Liest du gern Bücher und Comics?', ZWEI], ['Liest du viel?', UNKLAR]],
    ['Schulweg', 'Wie viele Minuten dauert dein Schulweg?', ['Ist dein Schulweg lang und gefährlich?', ZWEI], ['Ist dein Schulweg lang?', UNKLAR]],
    ['Schlaf', 'Wie viele Stunden schläfst du in der Nacht?', ['Schläfst du lange und gut?', ZWEI], ['Schläfst du genug?', UNKLAR]],
    ['Geschwister', 'Wie viele Geschwister hast du?', ['Hast du Geschwister und Haustiere?', ZWEI], ['Hast du viele Geschwister?', UNKLAR]]
  ], [
    ['Handyzeit', 'Wie viele Minuten warst du gestern am Handy?', ['Wie viele Minuten verschwendest du am Handy?', DRAENGT], ['Bist du regelmäßig am Handy?', UNKLAR]],
    ['Hausaufgaben', 'Wie lange hast du gestern Hausaufgaben gemacht?', ['Wie lange quälst du dich mit Hausaufgaben?', DRAENGT], ['Machst du lange Hausaufgaben?', UNKLAR]],
    ['Taschengeld', 'Wie viel Taschengeld bekommst du im Monat?', ['Bekommst du genug Taschengeld und sparst du es?', ZWEI], ['Bekommst du wenig Taschengeld?', UNKLAR]],
    ['Fahrradhelm', 'Bei wie vielen von 10 Fahrten trägst du einen Helm?', ['Bist du so klug, einen Helm zu tragen?', DRAENGT], ['Trägst du meistens einen Helm?', UNKLAR]],
    ['Müll', 'Wie oft habt ihr letzte Woche Müll getrennt?', ['Trennt ihr brav euren Müll?', DRAENGT], ['Trennt ihr Müll und spart ihr Strom?', ZWEI]]
  ]];
  const STOERT = [['Sie drängt zu einer Antwort', 'Lies die Frage laut: Welche Antwort möchte sie hören?'], ['Sie fragt zwei Dinge auf einmal', 'Suche das Wort „und“. Wie viele Dinge werden gefragt?'], ['Ein Wort ist unklar', 'Gibt es ein Wort, das jeder anders versteht?']];
  const PROBLEM = [[
    ['Schokolade ist lecker, oder?', 0], ['Hast du ein Fahrrad und ein Handy?', 1], ['Schläfst du lange?', 2], ['Pizza mag jeder. Du auch?', 0], ['Magst du Mathe und Sport?', 1], ['Spielst du viel?', 2]
  ], [
    ['Findest du nicht auch, dass Regen nervt?', 0], ['Ist die Mensa sauber und leise?', 1], ['Kommst du manchmal zu spät?', 2], ['Alle finden den Zoo toll. Du auch?', 0], ['Magst du Hunde und Katzen?', 1], ['Wohnst du weit weg?', 2]
  ], [
    ['Wie sehr freust du dich über den schönen Schulhof?', 0], ['Fährst du gern und sicher Fahrrad?', 1], ['Schaust du regelmäßig Videos?', 2], ['Bist du auch für mehr Pausen?', 0], ['Ist das Buch spannend und leicht zu lesen?', 1], ['Hast du ein großes Zimmer?', 2]
  ]];
  Fertig('umfrage.frage', {
    merk: 'Gute Frage: Sie drängt nicht, fragt ein Ding und jeder versteht sie gleich.',
    clip: [
      ['Umfrage zu Hunden. Ist das eine gute Frage?', { k: 'zitat', t: 'Hunde sind toll, oder?' }],
      ['Sie drängt zum Ja. So zählst du zu viele Ja. Das Ergebnis stimmt nicht.', strichliste(['Ja', 'Nein'], [17, 2])],
      ['Welche Frage drängt nicht?', { k: 'reihe', rows: ['Hunde sind toll, ja?', 'Wie findest du Hunde?'] }, { frage: ['Hunde sind toll, ja?', 'Wie findest du Hunde?'], ok: 1 }],
      ['Hier fällt jede Antwort gleich leicht. Das ist fair.', { k: 'zitat', t: 'Wie findest du Hunde?' }],
      ['Frag immer ein Ding. Bei zweien ist unklar, wofür das Ja gilt.', { k: 'zitat', t: 'Magst du Hunde und Katzen?' }],
      ['„Oft“? Das versteht jeder anders. Frag lieber nach einer Zahl.', { k: 'reihe', rows: ['Gehst du oft raus?', 'An wie vielen Tagen?'] }],
      ['Bei den Antworten braucht jede Zahl genau einen Platz.', tab(['Tage pro Woche'], ['0 bis 2'], ['3 bis 5'], ['6 bis 7'])],
      ['Prüfe also: Drängt sie? Zwei Dinge? Unklares Wort?', { k: 'reihe', rows: ['drängt nicht', 'ein Ding', 'klar'] }]
    ],
    zeig: [
      ['Diese Frage soll besser werden.', { k: 'zitat', t: 'Isst du oft gesundes Obst und Gemüse?' }],
      ['Prüfung 1: Drängt sie? „Gesund“ klingt nach: Sag bitte Ja. Streich es.', { k: 'zitat', t: 'Isst du oft Obst und Gemüse?' }],
      ['Prüfung 2: Sind es zwei Dinge? Obst und Gemüse. Nimm eins davon.', { k: 'zitat', t: 'Isst du oft Obst?' }],
      ['Prüfung 3: Ist alles klar? „Oft“ heißt für jeden etwas anderes.', { k: 'zitat', t: 'An wie vielen Tagen pro Woche isst du Obst?' }],
      ['Jetzt noch die Antworten: ohne Lücke und ohne Doppelte.', { k: 'reihe', rows: ['0 Tage', '1 bis 3', '4 bis 7'] }]
    ],
    anders: [
      ['Mach einen Probelauf: Stell deine Frage vorher drei Kindern.', { k: 'zitat', t: 'Du machst doch viel Sport und isst gesund, oder?' }],
      ['Traut sich keins, Nein zu sagen? Dann drängt die Frage. Streich „doch“ und „oder“.', { k: 'zitat', t: 'Machst du viel Sport und isst du gesund?' }],
      ['Sagt eins: „Sport ja, gesund nein“? Dann waren es zwei Fragen. Nimm eine davon.', { k: 'zitat', t: 'Machst du viel Sport?' }],
      ['Fragt eins zurück: „Was heißt viel?“ Dann frag nach einer Zahl. Jetzt passt es.', { k: 'zitat', t: 'An wie vielen Tagen pro Woche machst du Sport?' }]
    ],
    gen: [
      (s, r) => {
        const [W, e] = aus(r, [['Wie viele Bücher hast du?', 'Bücher'], ['Wie viele Tage warst du krank?', 'Tage'], ['Wie viele Minuten brauchst du zur Schule?', 'Minuten'], ['Wie viele Stofftiere hast du?', 'Stofftiere']]), b = z(r, ...[[2, 5], [4, 9], [9, 15]][s - 1]), l = s === 3 ? z(r, 2, 5) : 1, dop = s === 2, a2 = dop ? b : b + l + 1, c = a2 + z(r, 3, 6), T = [`0 bis ${b}`, `${a2} bis ${c}`, `ab ${c + 1}`];
        const pic = tab([W], ...T.map(t => [t]));
        if (dop) return zahl('Diese Antworten stehen zur Wahl. Bei welcher Zahl könnte man zwei Antworten ankreuzen?', b, '', 'Schau, wo eine Antwort aufhört und die nächste anfängt.', `Jede Zahl braucht genau einen Platz. Die ${b} steckt aber in „${T[0]}“ und in „${T[1]}“. Besser: „${b + 1} bis ${c}“.`, pic, { fallen: [[c, 'ablesen', `Danach geht es erst bei ${c + 1} weiter. Diese Zahl gibt es einmal.`], [c + 1, 'ablesen', 'Diese Zahl passt nur zur letzten Antwort.'], [0, 'ablesen', 'Diese Zahl passt nur zur ersten Antwort.']], schritte: [['Bei welcher Zahl hört die erste Antwort auf?', b], ['Bei welcher Zahl fängt die zweite Antwort an?', a2], ['Welche Zahl steht also in beiden Antworten?', b]] });
        if (l === 1) return zahl('Diese Antworten stehen zur Wahl. Welche Zahl kann niemand ankreuzen?', b + 1, '', 'Gehe die Zahlen der Reihe nach durch: 0, 1, 2 und so weiter.', `Jede Zahl braucht einen Platz. Nach ${b} geht es aber erst bei ${a2} weiter. Für die ${b + 1} gibt es keine Antwort.`, pic, { fallen: [[b, 'ablesen', `Diese Zahl gehört noch zu „${T[0]}“.`], [a2, 'ablesen', `Diese Zahl gehört schon zu „${T[1]}“.`], [c, 'ablesen', `Diese Zahl gehört noch zu „${T[1]}“.`], [c + 1, 'ablesen', 'Ab hier gilt die letzte Antwort. Diese Zahl hat also einen Platz.']], schritte: [['Bei welcher Zahl hört die erste Antwort auf?', b], ['Welche Zahl kommt direkt danach?', b + 1]] });
        return zahl('Diese Antworten haben eine Lücke. Wie viele Zahlen kann niemand ankreuzen?', l, '', 'Schreibe die fehlenden Zahlen auf und zähle sie.', `Die erste Antwort endet bei ${b}. Die zweite fängt erst bei ${a2} an. Dazwischen fehlen ${Array.from({ length: l - 1 }, (_, i) => b + 1 + i).join(', ')} und ${b + l}. Das sind ${l} Zahlen.`, pic, { fallen: [[l + 1, 'rechnen', `Rechne nicht ${a2} − ${b}. Schreibe die fehlenden Zahlen auf und zähle.`], [b + 1, 'begriff', 'Das ist die erste Zahl, die fehlt. Gefragt ist, wie viele fehlen.'], [l - 1, 'rechnen', 'Zähle noch einmal: Die erste und die letzte fehlende Zahl zählen beide mit.']], schritte: [['Welche Zahl fehlt als erste?', b + 1], ['Welche Zahl fehlt als letzte?', b + l], ['Wie viele Zahlen sind das zusammen?', l]] });
      },
      (s, r) => { const [t, gut, ...f] = aus(r, NEUTRAL[s - 1]); return wahl(r, `Thema ${gz(t)}: Welche Frage ist fair und klar?`, gut, f.map(([x, w]) => [x, 'begriff', w]), 'Prüfe jede Frage: Drängt sie? Fragt sie zwei Dinge? Ist ein Wort unklar?', (K => `Diese Frage drängt nicht, fragt ein Ding und jeder versteht sie gleich. Die anderen: Eine ${K[f[0][1]]}, eine ${K[f[1][1]]}.`)({ [DRAENGT]: 'drängt zu einer Antwort', [VORAUS]: 'tut so, als wäre die Antwort schon klar', [ZWEI]: 'fragt zwei Dinge auf einmal', [UNKLAR]: 'hat ein unklares Wort' }), big(['Fair?', 'Klar?'])); },
      (s, r) => { const [t, i] = aus(r, PROBLEM[s - 1]); return wahl(r, 'Was stört an dieser Frage?', STOERT[i][0], [0, 1, 2].filter(j => j !== i).map(j => [STOERT[j][0], 'begriff', STOERT[j][1]]), 'Lies die Frage laut. Dann prüfe die drei Punkte der Reihe nach.', ['Die Frage zeigt schon, was man antworten soll. Neutral wäre: „Wie findest du …?“', 'Auf jedes der zwei Dinge kann man anders antworten. Mach zwei Fragen daraus.', 'Ein Wort versteht jeder anders. Frag lieber nach etwas, das man zählen oder messen kann.'][i], { k: 'zitat', t }); }
    ]
  });

  const WEN = [[
    ['Was isst die ganze Schule gern?', 'Ausgeloste Kinder aus allen Klassen', 'Alle, die gerade in der Mensa essen', 'Nur deine eigene Klasse'],
    ['Wie viele Kinder deiner Schule machen Sport?', 'Ausgeloste Kinder aus allen Klassen', 'Alle im Fußballverein', 'Deine drei besten Freunde'],
    ['Wie kommen die Kinder zur Schule?', 'Ausgeloste Kinder aus allen Klassen', 'Alle, die am Bus warten', 'Alle am Fahrradständer'],
    ['Wohin soll der Schulausflug gehen?', 'Ausgeloste Kinder aus allen Klassen', 'Alle, die gern wandern', 'Nur die Kinder der Klasse 5a']
  ], [
    ['Wie viele Leute in der Stadt lesen gern?', 'Ausgeloste Leute aus der ganzen Stadt', 'Leute in der Bücherei', 'Alle in deiner Straße'],
    ['Wie viele Leute im Ort haben ein Haustier?', 'Ausgeloste Leute aus dem ganzen Ort', 'Leute im Wartezimmer beim Tierarzt', 'Alle auf der Hundewiese'],
    ['Wie zufrieden sind die Gäste im Schwimmbad?', 'Jeder zehnte Gast am Ausgang', 'Gäste, die sich gerade beschweren', 'Kinder an der Rutsche'],
    ['Wann stehen Jugendliche samstags auf?', 'Ausgeloste Jugendliche, egal zu welcher Zeit', 'Jugendliche um 7 Uhr beim Bäcker', 'Jugendliche auf einer Nachtwanderung']
  ], [
    ['Wie lange sind Kinder am Tag online?', 'Ausgeloste Kinder, gefragt auf Papier', 'Alle, die online mitmachen', '1 000 Fans einer Spiele-Seite'],
    ['Wie gut schmeckt das neue Müsli?', 'Ausgeloste Leute aus dem Supermarkt', '500 Leute, die es schon oft kaufen', 'Die Angestellten der Müsli-Firma'],
    ['Soll der Ort einen Skatepark bauen?', 'Ausgeloste Leute aus jedem Alter', '300 Jugendliche mit Skateboard', 'Alle, die neben dem Platz wohnen'],
    ['Wie laut ist es in den Klassen?', 'Ausgeloste Klassen aus allen Stufen', 'Alle 5. Klassen', 'Klassen, die sich freiwillig melden']
  ]];
  Fertig('umfrage.stichprobe', {
    merk: 'Lose aus allen aus. Dann hat jeder die gleiche Chance.',
    clip: [
      ['Lieblingssport der Schule? Alle fragen dauert zu lang.', muster('bgpnbgpnb', 'gpbngbpng', 'pnbgnpgbn')],
      ['Also fragst du einen Teil. Aber welchen?', muster('bgpnb')],
      ['Im Fußballverein sagen fast alle Fußball. In der Schule ist es bunter.', strichliste(['Fußball', 'anderes'], [14, 1])],
      ['Und nur deine eigene Klasse? Passt sie zur ganzen Schule?', { k: 'model', total: 'ganze Schule', parts: ['deine Klasse', 'alle anderen Klassen'] }, { frage: ['ja, das sind viele', 'nein, andere fehlen'], ok: 1 }],
      ['Nein. Ältere mögen vielleicht anderes. Sie kommen gar nicht vor.', { k: 'model', total: 'ganze Schule', parts: ['gefragt', 'fehlen'] }],
      ['Besser: Lose Namen aus allen Klassen. So hat jedes Kind die gleiche Chance.', { k: 'reihe', rows: ['alle Namen', 'mischen', 'ziehen'] }],
      ['Die geloste Gruppe ist bunt gemischt, wie die ganze Schule.', muster('bgpn', 'npgb')]
    ],
    zeig: [
      ['600 Kinder sind an der Schule. Du kannst 60 fragen. Wen nimmst du?', { k: 'model', total: '600 Kinder, Klasse 5 bis 10', parts: ['5', '6', '7', '8', '9', '10'] }],
      ['Nimmst du nur einen Jahrgang, fehlen alle anderen.', muster('bbbbbb')],
      ['Besser: aus jedem der 6 Jahrgänge gleich viele.', big('60 : 6 = 10')],
      ['Lose in jedem Jahrgang 10 Kinder aus. Schreib alle Namen auf Zettel.', tab(['Jahrgang', 'gelost'], ['5', '10'], ['6', '10'], ['7', '10'], ['…', '10'])],
      ['Jetzt passt die kleine Gruppe zur ganzen Schule.', muster('bgpn', 'npgb')]
    ],
    anders: [
      ['Denk an einen Topf Suppe. Oben schwimmt nur das Grüne.', muster('nnnnnn', 'bbgbgg', 'gbgbbg')],
      ['Ein Löffel von ganz oben zeigt dir nur Grün. Das täuscht.', muster('nnn')],
      ['Rühr erst um! Dann ist in jedem Löffel von allem etwas.', muster('nbggnb', 'gnbbgn', 'bggnbn')],
      ['Umrühren heißt bei der Umfrage: auslosen.', { k: 'reihe', rows: ['alle Namen', 'mischen', 'ziehen'] }]
    ],
    gen: [
      (s, r) => { const [q, gut, a, b] = aus(r, WEN[s - 1]); return wahl(r, `${gz(q)} Wen fragst du am besten?`, gut, [[a, 'begriff', s === 3 ? 'Viele Leute allein reichen nicht. Fehlt hier eine Gruppe?' : 'Hier würden bestimmte Antworten viel zu oft vorkommen.'], [b, 'begriff', 'Hier haben viele andere gar keine Chance, gefragt zu werden.']], 'Bei wem hat jeder die gleiche Chance, gefragt zu werden?', 'So hat jeder die gleiche Chance, gefragt zu werden. Darum passt die kleine Gruppe zum Ganzen. Bei den anderen Antworten bleiben viele von vornherein draußen.', muster('bgpnbgpnb', 'gpbngbpng', 'pnbgnpgbn')); },
      (s, r) => {
        if (s === 1) { const j = z(r, 3, 6), n = z(r, 4, 12), x = j * n; return zahl(`Du lost aus jeder der ${j} Klassen ${n} Kinder aus. Wie viele Kinder fragst du insgesamt?`, x, 'Kinder', 'Aus jeder Klasse kommen gleich viele Kinder.', `Aus jeder Klasse kommen ${n} Kinder. Das passiert ${j}-mal, einmal für jede Klasse. Darum mal: ${j} · ${n} = ${x} Kinder.`, { k: 'model', total: '? Kinder', parts: Array(j).fill(`${n}`) }, { fallen: [[n, 'schritt', 'So viele sind es aus einer Klasse. Es sind aber mehrere Klassen.'], [j + n, 'operation', 'Jede Klasse schickt gleich viele Kinder. Welche Rechnung passt dazu?'], [x - n, 'rechnen', 'Da fehlt noch eine Klasse. Zähle noch einmal nach.']], schritte: [[`Wie viele Kinder kommen aus 2 Klassen?`, 2 * n], [`Wie viele kommen aus allen ${j} Klassen?`, x]] }); }
        if (s === 2) { const j = z(r, 4, 8), e = z(r, 4, 15), n = j * e, b = z(r, 1, 3), x = e * b; return zahl(`Eine Schule hat ${j} gleich große Jahrgänge. Du fragst ${n * b} Kinder, aus jedem Jahrgang gleich viele. Wie viele sind das pro Jahrgang?`, x, 'Kinder', `Verteile die ${n * b} Kinder gerecht auf ${j} Jahrgänge.`, `Alle ${j} Jahrgänge sind gleich groß. Darum bekommt jeder gleich viele Plätze. Teile: ${n * b} : ${j} = ${x} Kinder pro Jahrgang.`, { k: 'model', total: `${n * b} Kinder`, parts: Array(j).fill('?') }, { fallen: [[n * b, 'schritt', 'So viele sind es zusammen. Verteile sie auf die Jahrgänge.'], [n * b - j, 'operation', 'Hier wird gerecht verteilt. Welche Rechnung passt dazu?'], [x * 10, 'stelle', 'Eine Null zu viel. Mach die Probe mit Malnehmen.'], [j, 'ablesen', 'Das ist die Zahl der Jahrgänge.']], schritte: [['Auf wie viele Jahrgänge verteilst du?', j], [`Rechne ${n * b} : ${j}.`, x]] }); }
        const g = aus(r, [20, 25, 40, 50]), t = z(r, 3, g / 5) , k = aus(r, [4, 8, 10, 20]), G = g * k, x = t * k;
        return zahl(`Von ${g} ausgelosten Kindern haben ${t} einen Hund. Die Schule hat ${G} Kinder. Wie viele haben dort ungefähr einen Hund?`, x, 'Kinder', `Wie oft passt die kleine Gruppe in die ganze Schule?`, `Die ausgeloste Gruppe ist wie die Schule im Kleinen. Die Schule ist ${k}-mal so groß: ${G} : ${g} = ${k}. Also haben dort ungefähr ${k}-mal so viele einen Hund: ${k} · ${t} = ${x} Kinder.`, tab(['', 'gefragt', 'Schule'], ['alle', `${g}`, `${G}`], ['mit Hund', `${t}`, '…']), { fallen: [[k, 'schritt', 'So oft passt die Gruppe in die Schule. Rechne damit jetzt die Hunde aus.'], [G - g + t, 'operation', 'Du hast plus gerechnet. Die Schule ist aber ein Vielfaches der Gruppe.'], [G - x, 'begriff', 'Das wären die Kinder ohne Hund.'], [x * 10, 'stelle', 'Eine Null zu viel. Das wären sehr viele Hunde.']], schritte: [[`Wie oft passt die Gruppe in die Schule? Rechne ${G} : ${g}.`, k], ['Wie viele Kinder haben dann ungefähr einen Hund?', x]] });
      }
    ]
  });

  const JA = 'Ja, sie stimmt', NEIN = 'Nein, sie stimmt nicht', WEISS = 'Das kann man hier nicht prüfen';
  Fertig('umfrage.vermutung', {
    merk: 'Erst vermuten, dann zählen, dann vergleichen.',
    clip: [
      ['Mehr als die Hälfte hat ein Haustier. Wetten?', { k: 'zitat', t: 'Mehr als die Hälfte der Klasse hat ein Haustier.' }],
      ['Das ist erst eine Vermutung. Jetzt wird gezählt!', strichliste(['Haustier', 'kein Tier'], [14, 10])],
      ['14 Kinder haben ein Haustier, 10 haben keins. Das sind 24 Kinder.', big('14 + 10 = 24')],
      ['Ab wie vielen Kindern ist es mehr als die Hälfte?', { k: 'model', total: '24', parts: ['12', '12'] }, { frage: ['ab 12', 'ab 13'], ok: 1 }],
      ['12 ist genau die Hälfte. Ab 13 ist es mehr.', big('24 : 2 = 12')],
      ['14 ist mehr als 12. Die Vermutung stimmt!', big('14 > 12')],
      ['Bei 12 oder weniger hätte sie nicht gestimmt. Darum zählst du nach.', { k: 'reihe', rows: ['vermuten', 'zählen', 'vergleichen'] }]
    ],
    zeig: [
      ['So weit flogen die Papierflieger. Vermutung: Mehr als die Hälfte der Flüge ist mindestens 5 m weit.', { k: 'chart', labels: ['3 m', '4 m', '5 m', '6 m'], vals: [3, 6, 5, 2] }],
      ['Mindestens 5 m heißt: 5 m oder weiter. Das sind 5 + 2 = 7 Flüge.', big(['5 m oder 6 m:', '5 + 2 = [7]'])],
      ['Alle Flüge zusammen: 3 + 6 + 5 + 2 = 16. Die Hälfte von 16 ist 8.', big(['3 + 6 + 5 + 2 = 16', '16 : 2 = [8]'])],
      ['7 ist weniger als 8. Diesmal stimmt die Vermutung nicht.', big('7 < 8')],
      ['Das ist kein Fehler. Jetzt weißt du mehr als vorher.', { k: 'chart', labels: ['3 m', '4 m', '5 m', '6 m'], vals: [3, 6, 5, 2] }]
    ],
    anders: [
      ['Leg zwei Reihen: oben die Kinder mit Ja, unten alle anderen.', muster('bbbbbbb', 'ggggg')],
      ['Ist die Ja-Reihe länger, ist es mehr als die Hälfte. Ganz ohne Rechnen.', strichliste(['Ja', 'Nein'], [7, 5])],
      ['Sind beide Reihen gleich lang, ist es genau die Hälfte. Nicht mehr.', muster('bbbbbb', 'gggggg')]
    ],
    gen: [
      (s, r) => {
        const N = s === 1 ? 2 * z(r, 5, 12) : s === 2 ? z(r, 15, 40) : 4 * z(r, 4, 15), art = s === 3 ? 4 : 2, h = s === 3 ? N * 3 / 4 : N / 2, x = Math.floor(h) + 1;
        return zahl(`${gz(`Mehr als ${s === 3 ? '{3/4} der Kinder haben' : 'die Hälfte der Kinder hat'} ein Fahrrad.`)} Gefragt wurden ${N} Kinder. Ab wie vielen Kindern mit Fahrrad stimmt das?`, x, 'Kinder', s === 3 ? `Wie viel sind {3/4} von ${N}? Und wann ist es mehr?` : `Wie viel ist die Hälfte von ${N}? Und wann ist es mehr?`, s === 3 ? `{3/4} von ${N}: ${N} : 4 = ${N / 4} und 3 · ${N / 4} = ${h}. Mit ${h} Kindern sind es genau {3/4}, noch nicht mehr. Mehr ist es erst ab ${x} Kindern.` : N % 2 ? `Die Hälfte von ${N} liegt zwischen ${x - 1} und ${x}. Mit ${x - 1} Kindern bist du darunter, mit ${x} darüber. Also stimmt es ab ${x} Kindern.` : `${N} : 2 = ${de(h)} ist genau die Hälfte. Genau die Hälfte ist noch nicht mehr. Erst ab ${x} Kindern ist es mehr als die Hälfte.`, { k: 'model', total: `${N} Kinder`, parts: Array(art).fill('?') }, {
          fallen: [[Math.floor(h), 'begriff', h % 1 ? 'Das ist noch weniger als die Hälfte.' : `Das ist genau ${s === 3 ? 'der Anteil' : 'die Hälfte'}. Es soll aber mehr sein.`], ...(s === 3 ? [[N / 4, 'schritt', 'Das ist ein Viertel. Du brauchst drei davon.'], [N / 2 + 1, 'ablesen', 'Hier geht es um {3/4}, nicht um die Hälfte.']] : []), [N, 'begriff', 'Das wären alle Kinder. So viele müssen es nicht sein.'], [x + 1, 'rechnen', 'Es reicht schon ein Kind weniger.']], schritte: s === 2 && N % 2 ? [[`Wie viel ist die Hälfte von ${N - 1}?`, x - 1], ['Das ist noch weniger als die Hälfte. Wie viele Kinder sind eins mehr?', x]] : [[s === 3 ? `Wie viel sind {3/4} von ${N}?` : `Wie viel ist die Hälfte von ${N}?`, h], ['Wie viele Kinder sind genau eins mehr?', x]]
        });
      },
      (s, r) => {
        const p = z(r, 4, 7), W = [p - 2, p - 1, p, p + 1], v = [0, 0, 0, 0]; do v.forEach((_, i) => v[i] = z(r, 1, 6 + s)); while (Math.abs(2 * (v[2] + v[3]) - (v[0] + v[1] + v[2] + v[3])) > [9, 5, 3][s - 1]); const S = v[0] + v[1] + v[2] + v[3], t = v[2] + v[3], ja = 2 * t > S, M = s === 1 ? `Zu „${p} m oder weiter“ gehören ${p} m und ${p + 1} m.` : `Mindestens ${p} m heißt: ${p} m oder weiter.`;
        return wahl(r, `So weit flogen die Papierflieger. Vermutung: ${gz(`Mehr als die Hälfte der Flüge ist ${s === 1 ? `${p} m weit oder weiter` : `mindestens ${p} m weit`}.`)} Stimmt sie?`, ja ? JA : NEIN, [[ja ? NEIN : JA, 'begriff', 2 * t === S ? 'Genau die Hälfte ist noch nicht mehr als die Hälfte.' : `${M} Zähle beide Säulen zusammen.`], [WEISS, 'ablesen', 'Alle Zahlen stehen im Diagramm. Zähle zuerst, wie viele Flüge es sind.']], `${M} Wie viele sind das? Und wie viele sind es insgesamt?`, `Es zählen die Säulen bei ${p} m und ${p + 1} m: ${v[2]} + ${v[3]} = ${t} Flüge. Alle zusammen sind ${S}, die Hälfte ist ${de(S / 2)}. ${2 * t > S ? `${t} ist mehr. Die Vermutung stimmt.` : 2 * t === S ? `${t} ist genau die Hälfte, nicht mehr. Die Vermutung stimmt nicht.` : `${t} ist weniger. Die Vermutung stimmt nicht.`}`, { k: 'chart', labels: W.map(w => `${w} m`), vals: v });
      },
      (s, r) => {
        const n = s === 1 ? 4 : 5, p0 = z(r, 1, 4), v = Array.from({ length: n }, () => z(r, 1, 5 + 2 * s)), i = z(r, 1, n - 2), hoch = r() < .5, summe = v.filter((_, j) => hoch ? j >= i : j <= i).reduce((a, b) => a + b, 0), S = v.reduce((a, b) => a + b, 0), w = p0 + i, ohne = summe - v[i], W = hoch ? 'mindestens' : 'höchstens', X = s === 1 ? `${w} Tore oder ${hoch ? 'mehr' : 'weniger'}` : `${W} ${w} Tore`;
        return zahl(`Das Diagramm zeigt, wie viele Kinder wie viele Tore geschossen haben. Wie viele Kinder haben ${X}?`, summe, 'Kinder', s === 1 ? `Die Säule bei ${w} zählt mit. Dazu kommen alle Säulen ${hoch ? 'rechts' : 'links'} davon.` : hoch ? `Mindestens ${w} heißt: ${w} oder mehr.` : `Höchstens ${w} heißt: ${w} oder weniger.`, `${s === 1 ? `„${w} oder ${hoch ? 'mehr' : 'weniger'}“` : hoch ? `Mindestens ${w}` : `Höchstens ${w}`} heißt: Die ${w} zählt mit und alles ${hoch ? 'darüber' : 'darunter'}. Zähle diese Säulen zusammen: ${v.filter((_, j) => hoch ? j >= i : j <= i).join(' + ')} = ${summe} Kinder.`, { k: 'chart', labels: v.map((_, j) => `${p0 + j}`), vals: v }, {
          fallen: [[ohne, 'begriff', `Die ${w} gehört auch dazu.`], [v[i], 'begriff', `Das sind die Kinder mit genau ${w} Toren. ${hoch ? 'Mehr' : 'Weniger'} Tore zählen auch.`], [S - ohne, 'begriff', `Das ist die andere Seite. Lies noch einmal: ${X}.`], [S, 'schritt', 'Das sind alle Kinder. Nicht alle passen dazu.']], schritte: [[`Wie viele Kinder haben genau ${w} Tore?`, v[i]], [`Wie viele Kinder haben ${hoch ? 'mehr' : 'weniger'} als ${w} Tore?`, ohne], ['Rechne beides zusammen.', summe]]
        });
      }
    ]
  });

  // ---------- Symmetrien ----------
  const L4 = (a, b) => [[0, 0], [a, 0], [a, b], [0, b]], stern = (n, r = 2.6, q = 1.1) => Array.from({ length: 2 * n }, (_, i) => pol(0, 0, i % 2 ? q : r, 90 + i * 180 / n));
  /** p Ecken, v/h/d senkrechte, waagerechte, schräge Achsen, f typische falsche Anzahl mit Satz */
  const DIAG = 'Falte an der schrägen Linie: Die Ecken landen nicht aufeinander.';
  const FORM = {
    Rechteck: { p: L4(5, 3), v: 1, h: 1, d: 0, f: [4, DIAG] }, Quadrat: { p: L4(4, 4), v: 1, h: 1, d: 2, f: [2, 'Falte auch einmal von Ecke zu Ecke.'] },
    T: { p: [[0, 5], [4, 5], [4, 4], [2.5, 4], [2.5, 0], [1.5, 0], [1.5, 4], [0, 4]], v: 1, h: 0, d: 0, f: [2, 'Oben und unten sind verschieden. Falte es in Gedanken quer.'] },
    E: { p: [[0, 0], [3, 0], [3, 1], [1, 1], [1, 2], [3, 2], [3, 3], [1, 3], [1, 4], [3, 4], [3, 5], [0, 5]], v: 0, h: 1, d: 0, f: [2, 'Links und rechts sind verschieden. Falte es in Gedanken längs.'] },
    H: { p: [[0, 0], [1, 0], [1, 2], [3, 2], [3, 0], [4, 0], [4, 5], [3, 5], [3, 3], [1, 3], [1, 5], [0, 5]], v: 1, h: 1, d: 0, f: [1, 'Eine hast du. Dreh das Blatt und falte noch einmal anders.'] },
    U: { p: [[0, 0], [4, 0], [4, 5], [3, 5], [3, 1], [1, 1], [1, 5], [0, 5]], v: 1, h: 0, d: 0, f: [2, 'Oben und unten sind verschieden. Falte es in Gedanken quer.'] },
    F: { p: [[0, 0], [1, 0], [1, 2], [3, 2], [3, 3], [1, 3], [1, 4], [3, 4], [3, 5], [0, 5]], v: 0, h: 0, d: 0, f: [1, 'Probiere jede Faltlinie genau aus. Liegt wirklich alles aufeinander?'] },
    S: { p: [[0, 0], [3, 0], [3, 3], [1, 3], [1, 4], [3, 4], [3, 5], [0, 5], [0, 2], [2, 2], [2, 1], [0, 1]], v: 0, h: 0, d: 0, f: [1, 'Beim Falten landet der Bogen auf der falschen Seite. Probiere es genau.'], ps: 1 },
    Plus: { p: [[1, 0], [2, 0], [2, 1], [3, 1], [3, 2], [2, 2], [2, 3], [1, 3], [1, 2], [0, 2], [0, 1], [1, 1]].map(q => q.map(x => x * 1.5)), v: 1, h: 1, d: 2, f: [2, 'Falte auch einmal schräg.'] },
    Parallelogramm: { p: [[0, 0], [5, 0], [6.5, 3], [1.5, 3]], v: 0, h: 0, d: 0, f: [2, DIAG], ps: 1 },
    Raute: { p: [[0, 1.6], [3, 0], [6, 1.6], [3, 3.2]], v: 1, h: 1, d: 0, f: [4, 'Die Seitenmitten passen beim Falten nicht aufeinander. Prüfe jede Linie einzeln.'] },
    Drachen: { p: [[0, 3.4], [2, 0], [4, 3.4], [2, 5]], v: 1, h: 0, d: 0, f: [2, 'Oben und unten sind verschieden lang. Falte es in Gedanken quer.'] },
    Trapez: { p: [[0, 0], [6, 0], [4.5, 3], [1.5, 3]], v: 1, h: 0, d: 0, f: [2, 'Oben und unten sind verschieden lang. Falte es in Gedanken quer.'] },
    Dreieck: { p: [[0, 0], [4, 0], [2, 4.4]], v: 1, h: 0, d: 0, f: [3, 'Hier sind nur zwei Seiten gleich lang. Prüfe jede Ecke einzeln.'] },
    Dreieck3: { p: eck(3, 2.7), v: 1, h: 0, d: 2, f: [1, 'Alle drei Seiten sind gleich lang. Falte auch durch die anderen Ecken.'] },
    Schief: { p: [[0, 0], [6.4, 0], [1.4, 2.8]], v: 0, h: 0, d: 0, f: [1, 'Alle Seiten sind verschieden lang. Prüfe, ob beim Falten etwas übersteht.'] },
    Fünfeck: { p: eck(5, 2.5), v: 1, h: 0, d: 4, f: [1, 'Eine hast du. Falte auch durch die anderen Ecken.'] },
    Sechseck: { p: eck(6, 2.4), v: 1, h: 1, d: 4, f: [3, 'Es gibt Faltlinien durch Ecken und Faltlinien durch Seitenmitten.'] },
    Achteck: { p: eck(8, 2.4, 22.5), v: 1, h: 1, d: 6, f: [4, 'Es gibt Faltlinien durch Ecken und Faltlinien durch Seitenmitten.'] },
    Stern: { p: stern(5), v: 1, h: 0, d: 4, f: [1, 'Eine hast du. Falte auch durch die anderen Zacken.'] }
  };
  const mitteVon = p => { const x = p.map(q => q[0]), y = p.map(q => q[1]); return [(Math.min(...x) + Math.max(...x)) / 2, (Math.min(...y) + Math.max(...y)) / 2, Math.max(...y) - Math.min(...y), Math.max(...x) - Math.min(...x)]; };
  /** Rote Faltlinien: v, h, d (links unten nach rechts oben), g (andere Diagonale), oder Winkel durch den Mittelpunkt (0|0) */
  const falt = (n, was) => { const p = FORM[n].p, [mx, my, H, W] = mitteVon(p), e = .6, k = 1 + 1.2 / Math.hypot(W, H); return was === 'v' ? [[mx, my - H / 2 - e], [mx, my + H / 2 + e]] : was === 'h' ? [[mx - W / 2 - e, my], [mx + W / 2 + e, my]] : was === 'd' ? [[mx - W / 2 * k, my - H / 2 * k], [mx + W / 2 * k, my + H / 2 * k]] : was === 'g' ? [[mx - W / 2 * k, my + H / 2 * k], [mx + W / 2 * k, my - H / 2 * k]] : typeof was === 'number' ? [pol(0, 0, 3.1, was), pol(0, 0, 3.1, was + 180)] : was; };
  const formBild = (n, linien = [], c = 'blau', mehr = []) => fig([[FORM[n].p, c], ...mehr], { dash: linien.map(l => falt(n, l)) });
  const spiegelPkt = ([x, y], [[a, b], [c, d]]) => { const u = c - a, v = d - b, t = ((x - a) * u + (y - b) * v) / (u * u + v * v); return [nah(2 * (a + t * u) - x), nah(2 * (b + t * v) - y)]; };
  const gespiegelt = (n, l) => FORM[n].p.map(q => spiegelPkt(q, falt(n, l)));
  const GENAU = 'Falte in Gedanken: Welche Ecke landet auf welcher?', NICHT = 'Beide Teile sind vielleicht gleich groß. Aber liegen sie nach dem Falten aufeinander?';

  Fertig('symmetrie.achsen', {
    merk: 'Falte an der Linie. Liegt alles genau aufeinander, ist es eine Symmetrieachse.',
    clip: [
      ['Wo kannst du ein Rechteck falten, sodass alles passt?', formBild('Rechteck')],
      ['Links auf rechts: Die Hälften liegen genau aufeinander.', formBild('Rechteck', ['v'])],
      ['So eine Faltlinie heißt Symmetrieachse. Quer gibt es noch eine.', formBild('Rechteck', ['v', 'h'])],
      ['Und schräg, von Ecke zu Ecke? Passt das auch?', formBild('Rechteck', ['d']), { frage: ['ja', 'nein'], ok: 1 }],
      ['Nein. Gefaltet stehen zwei Ecken über. Das Rechteck hat 2 Achsen.', formBild('Rechteck', ['d'], 'blau', [[gespiegelt('Rechteck', 'd'), 'pink']])],
      ['Beim Quadrat sind alle Seiten gleich. Da passt auch schräg: 4 Achsen.', formBild('Quadrat', ['v', 'h', 'd', 'g'], 'gelb')],
      ['Also: in Gedanken falten. Liegt alles aufeinander, ist es eine Achse.', formBild('Dreieck', ['v'], 'green')]
    ],
    zeig: [
      ['Wie viele Symmetrieachsen hat diese Raute?', formBild('Raute')],
      ['Falte links auf rechts. Es passt: Achse 1.', formBild('Raute', ['v'])],
      ['Falte oben auf unten. Es passt: Achse 2.', formBild('Raute', ['v', 'h'])],
      ['Falte durch zwei Seitenmitten. Hier steht etwas über. Das zählt nicht.', formBild('Raute', [[[1.05, 2.64], [4.95, .56]]], 'blau', [[FORM.Raute.p.map(q => spiegelPkt(q, [[1.05, 2.64], [4.95, .56]])), 'pink']])],
      ['Die Raute hat genau 2 Symmetrieachsen.', formBild('Raute', ['v', 'h'], 'gelb')]
    ],
    anders: [
      ['Nimm einen Taschenspiegel und stell ihn auf die Linie.', formBild('T', ['v'])],
      ['Siehst du im Spiegel wieder das ganze T? Dann ist es eine Achse.', formBild('T', ['v'], 'gelb')],
      ['Stell ihn quer: Jetzt siehst du etwas anderes als ein T. Keine Achse.', formBild('T', ['h'])]
    ],
    gen: [
      (s, r) => {
        const n = aus(r, [['Rechteck', 'T', 'E', 'H', 'U', 'Dreieck', 'Trapez'], ['Quadrat', 'F', 'S', 'Raute', 'Drachen', 'Dreieck3', 'Parallelogramm', 'Plus'], ['Fünfeck', 'Sechseck', 'Achteck', 'Stern', 'Parallelogramm', 'Schief', 'S', 'Plus']][s - 1]), { v, h, d, f } = FORM[n], x = v + h + d, c = aus(r, ['blau', 'gelb', 'pink', 'green']);
        return zahl('Wie viele Symmetrieachsen hat diese Figur? Gibt es keine, schreibe 0.', x, '', 'Falte in Gedanken längs, quer und schräg. Zähle, wie oft es genau passt.', x === 0 ? 'Egal wie du faltest: Es steht immer etwas über. Darum hat die Figur keine Symmetrieachse.' : `Eine Achse ist eine Faltlinie, an der alles genau aufeinander liegt. Hier klappt das ${x === 1 ? `nur mit der ${v ? 'senkrechten' : h ? 'waagerechten' : 'schrägen'} Faltlinie` : [v && '1-mal senkrecht', h && '1-mal waagerecht', d && `${d}-mal schräg`].filter(Boolean).join(', ').replace(/, ([^,]*)$/, ' und $1')}. Das ${x === 1 ? 'ist 1 Achse' : `sind ${x} Achsen`}.`, formBild(n, [], c), {
          fallen: [[f[0], 'ablesen', f[1]], [x === 0 ? 4 : 0, 'begriff', 'Falte noch einmal in Gedanken und prüfe jede Ecke.'], [2 * x, 'begriff', 'Zähle jede Faltlinie einmal. Sie geht ganz durch die Figur.'], [x + 1, 'ablesen', 'Prüfe jede Faltlinie einzeln: Liegt wirklich alles aufeinander?']], schritte: [['Wie viele senkrechte Faltlinien passen?', v], ['Wie viele waagerechte Faltlinien passen?', h], ['Wie viele schräge Faltlinien passen?', d], ['Wie viele Achsen sind es zusammen?', x]]
        });
      },
      (s, r) => {
        const [n, l, ok] = aus(r, [[['T', 'v', 1], ['T', 'h', 0], ['E', 'h', 1], ['E', 'v', 0], ['Rechteck', 'v', 1], ['Rechteck', [[1.5, -.6], [1.5, 3.6]], 0], ['U', 'v', 1], ['U', 'h', 0]], [['Rechteck', 'd', 0], ['Quadrat', 'd', 1], ['Quadrat', 'g', 1], ['Parallelogramm', 'v', 0], ['Raute', 'h', 1], ['H', 'h', 1], ['F', 'h', 0], ['Rechteck', 'g', 0]], [['Parallelogramm', 'd', 0], ['Drachen', 'v', 1], ['Drachen', [[-.6, 3.4], [4.6, 3.4]], 0], ['Fünfeck', 18, 1], ['Sechseck', 30, 1], ['Sechseck', 15, 0], ['S', 'd', 0], ['Trapez', 'h', 0], ['Achteck', 45, 1]]][s - 1]);
        return wahl(r, 'Ist die rote Linie eine Symmetrieachse?', ok ? 'Ja' : 'Nein', [[ok ? 'Nein' : 'Ja', 'begriff', ok ? GENAU : NICHT]], 'Falte in Gedanken an der roten Linie. Steht etwas über?', ok ? 'Beim Falten an der roten Linie liegt alles genau aufeinander. Darum ist sie eine Symmetrieachse.' : 'Beim Falten an der roten Linie steht etwas über. Darum ist sie keine Symmetrieachse.', formBild(n, [l], aus(r, ['blau', 'gelb', 'green'])));
      }
    ]
  });

  const zellen = (r, w, h, n) => mische(r, Array.from({ length: w * h }, (_, i) => [i % w, Math.floor(i / w)])).slice(0, n), kst = n => n === 1 ? '1 Kästchen' : `${n} Kästchen`;
  const koord = (pts, poly = [], win = [0, 12, 0, 9]) => ({ k: 'plane', win, pts, ...(poly.length ? { poly } : {}) });
  Fertig('symmetrie.spiegeln', {
    merk: 'Geh senkrecht zur Achse und dahinter gleich viele Kästchen weiter.',
    clip: [
      ['Wie zeichnest du das Spiegelbild vom Dreieck?', gitter([[[[1, 1], [3, 1], [3, 4]], 'blau'], str([8, -5], [8, -6])], { dash: [[[4, 0], [4, 5]]] })],
      ['Die rote Linie ist der Spiegel, die Spiegelachse.', gitter([[[[1, 1], [3, 1], [3, 4]], 'blau'], str([8, -5], [8, -6])], { dash: [[[4, 0], [4, 5]]], lab: [[5.6, 4.6, 'Achse']] })],
      ['Im Spiegel gilt: Gehst du näher ran, kommt dein Bild näher.', gitter([pkt(3, 2, 'blau'), pkt(5, 2), str([8, -5], [8, -6])], { dash: [[[4, 0], [4, 5]]] })],
      ['P liegt 3 Kästchen vor der Achse. Und sein Spiegelpunkt?', gitter([pkt(1, 2, 'blau'), str([8, -5], [8, -6])], { dash: [[[4, 0], [4, 5]]], lab: [[1, 2.7, 'P']] }), { frage: ['3 dahinter', '6 dahinter'], ok: 0 }],
      ['3 davor, 3 dahinter. Geh senkrecht zur Achse, nicht schräg.', gitter([str([1, 2], [7, 2]), pkt(1, 2, 'blau'), pkt(7, 2)], { dash: [[[4, 0], [4, 5]]], lab: [[2.5, 2.6, '3'], [5.5, 2.6, '3']] })],
      ['Warum? Gefaltet liegt P dann genau auf seinem Spiegelpunkt.', gitter([[[[0, 0], [4, 0], [4, 5], [0, 5]], 'gelb'], [[[4, 0], [8, 0], [8, 5], [4, 5]], 'gelb'], str([1, 2], [7, 2]), pkt(1, 2, 'blau'), pkt(7, 2)], { dash: [[[4, 0], [4, 5]]], lab: [[1, 2.7, 'P']] })],
      ['So spiegelst du jede Ecke. Dann verbindest du sie.', gitter([[[[1, 1], [3, 1], [3, 4]], 'blau'], pkt(7, 1), pkt(5, 1), pkt(5, 4)], { dash: [[[4, 0], [4, 5]]] })],
      ['Fertig! Gleich groß, aber andersherum.', gitter([[[[1, 1], [3, 1], [3, 4]], 'blau'], [[[7, 1], [5, 1], [5, 4]], 'pink']], { dash: [[[4, 0], [4, 5]]] })]
    ],
    zeig: [
      ['Spiegle das Dreieck an der roten Linie.', gitter([[[[1, 1], [4, 2], [2, 4]], 'blau'], str([10, -5], [10, -6])], { dash: [[[5, 0], [5, 5]]] })],
      ['Nimm eine Ecke. Zähle bis zur Linie: 1 Kästchen. Dahinter wieder 1.', gitter([[[[1, 1], [4, 2], [2, 4]], 'blau'], pkt(6, 2), str([10, -5], [10, -6])], { dash: [[[5, 0], [5, 5]]] })],
      ['Nächste Ecke: 3 Kästchen davor, 3 dahinter.', gitter([[[[1, 1], [4, 2], [2, 4]], 'blau'], pkt(6, 2), pkt(8, 4), str([10, -5], [10, -6])], { dash: [[[5, 0], [5, 5]]] })],
      ['Letzte Ecke: 4 davor, 4 dahinter. Dann verbinden.', gitter([[[[1, 1], [4, 2], [2, 4]], 'blau'], [[[9, 1], [6, 2], [8, 4]], 'pink']], { dash: [[[5, 0], [5, 5]]] })]
    ],
    anders: [
      ['Mach einen Klecks Farbe auf ein Blatt.', gitter([kr(2.5, 2.5, 1, 'pink'), kr(1.4, 3.6, .4, 'pink'), str([10, -5], [10, -6])], { nogrid: true, dash: [[[5, 0], [5, 5]]] })],
      ['Falte an der Linie und drücke fest.', gitter([[[[1, 0], [5, 0], [5, 5], [1, 5]], 'gelb'], str([10, -5], [10, -6])], { nogrid: true, dash: [[[5, 0], [5, 5]]] })],
      ['Klapp auf: Der Abdruck ist gleich weit weg, auf der anderen Seite.', gitter([kr(2.5, 2.5, 1, 'pink'), kr(1.4, 3.6, .4, 'pink'), kr(7.5, 2.5, 1, 'pink'), kr(8.6, 3.6, .4, 'pink')], { nogrid: true, dash: [[[5, 0], [5, 5]]] })]
    ],
    gen: [
      (s, r) => {
        if (s === 3) {
          const senk = r() < .5, a = z(r, 3, senk ? 6 : 5), d = aus(r, [-3, -2, -1, 1, 2, 3]), q = z(r, 1, 7), p = a - d, x = a + d, P = senk ? [p, q] : [q, p];
          return zahl(`P(${P[0]} | ${P[1]}) wird an der ${senk ? 'senkrechten' : 'waagerechten'} Linie durch die ${a} gespiegelt. Wie heißt die ${senk ? 'erste' : 'zweite'} Zahl vom Spiegelpunkt?`, x, '', 'Wie viele Kästchen sind es von P bis zur Linie? Dahinter gehst du gleich weit.', `P ist ${kst(Math.abs(d))} von der Linie bei ${a} entfernt. Der Spiegelpunkt liegt gleich weit dahinter: ${a} ${d > 0 ? '+' : '−'} ${Math.abs(d)} = ${x}. Die andere Zahl bleibt ${q}.`, koord([[...P, 'P']], senk ? [[a, 0], [a, 9]] : [[0, a], [12, a]]), {
            fallen: [[p, 'begriff', 'Das ist noch der alte Punkt. Spring auf die andere Seite der Linie.'], [q, 'ablesen', 'Das ist die andere Zahl. Sie bleibt beim Spiegeln hier gleich.'], [a, 'schritt', 'Das liegt auf der Linie. Geh dahinter noch einmal gleich weit.'], [Math.abs(d), 'schritt', 'Das ist der Abstand zur Linie. Geh von der Linie aus so weit weiter.'], [2 * Math.abs(d), 'schritt', 'So weit sind beide Punkte voneinander weg. Gefragt ist, wo der neue Punkt liegt.']], schritte: [['Wie viele Kästchen sind es von P bis zur Linie?', Math.abs(d)], ['Wo landest du, wenn du von der Linie noch einmal so weit gehst?', x]]
          });
        }
        const d = z(r, 1, 4), y = z(r, 1, 4), D = s === 1 ? d : z(r, 5, 15);
        if (s === 1) return zahl('P wird an der roten Linie gespiegelt. Wie viele Kästchen sind es dann von P bis zum Spiegelpunkt?', 2 * d, 'Kästchen', 'Zähle von P bis zur Linie. Dahinter kommt noch einmal so viel.', `Der Spiegelpunkt liegt gleich weit hinter der Linie wie P davor. Also ${kst(d)} bis zur Linie und ${kst(d)} dahinter: ${d} + ${d} = ${2 * d}.`, gitter([pkt(5 - d, y, 'blau'), str([10, -5], [10, -6])], { dash: [[[5, 0], [5, y + 1.5]]], lab: [[5 - d, y + .7, 'P']] }), { fallen: [[d, 'schritt', 'Bis zur Linie stimmt es. Der Spiegelpunkt liegt aber noch dahinter.'], [2 * d + 1, 'ablesen', 'Zähle die Kästchen, nicht die Linien.'], [d + 1, 'ablesen', 'Zähle die Kästchen, nicht die Linien. Und geh dann noch über die rote Linie.']], schritte: [['Wie viele Kästchen sind es von P bis zur Linie?', d], ['Wie viele sind es bis zum Spiegelpunkt?', 2 * d]] });
        return zahl(`P und sein Spiegelpunkt sind ${2 * D} cm voneinander entfernt. Wie weit ist P von der Achse entfernt?`, D, 'cm', 'Die Achse liegt genau in der Mitte zwischen beiden Punkten.', `P und sein Spiegelpunkt sind gleich weit von der Achse weg. Die Achse teilt die ${2 * D} cm also in zwei gleiche Teile: ${2 * D} : 2 = ${D}. P ist ${D} cm entfernt.`, fig([str([-3, 0], [3, 0]), pkt(-3, 0, 'blau'), pkt(3, 0)], { dash: [[[0, -.5], [0, 1.8]]], lab: [[-3, .7, 'P'], [0, -1, `${2 * D} cm`]] }), { fallen: [[2 * D, 'ablesen', 'So weit sind beide Punkte auseinander. Die Achse liegt dazwischen.'], [4 * D, 'operation', 'Du hast verdoppelt. Die Achse liegt aber zwischen den Punkten.'], [2 * D - 2, 'operation', 'Hier wird nichts abgezogen. Teile den Weg gerecht auf beide Seiten auf.']], schritte: [['In wie viele gleiche Teile teilt die Achse den Weg?', 2], [`Wie lang ist ein Teil? Rechne ${2 * D} : 2.`, D]] });
      },
      (s, r) => {
        const sym = s === 1 ? 'v' : s === 2 ? 'h' : 'vh', w = 6, h = s === 1 ? 4 : 6, cells = s === 1 ? zellen(r, 3, 4, z(r, 3, 4)) : s === 2 ? zellen(r, 6, 3, z(r, 4, 6)) : zellen(r, 3, 3, z(r, 2, 4));
        return { type: 'mirror', q: s === 3 ? 'Ergänze das Muster. Es soll zu beiden roten Linien symmetrisch sein.' : 'Spiegle das Muster an der roten Linie.', w, h, sym, cells, hint: s === 3 ? 'Spiegle zuerst nach rechts. Dann spiegle die ganze obere Hälfte nach unten.' : 'Zähle bei jedem Kästchen, wie weit es von der Linie weg ist.', why: s === 3 ? 'Bei zwei Spiegellinien hat jedes Kästchen drei Spiegelbilder: rechts, unten und schräg gegenüber. So kommt es in jedem Viertel einmal vor.' : 'Das Spiegelbild liegt gleich weit hinter der Linie wie das Kästchen davor. Direkt an der Linie bleibt direkt an der Linie, weit weg bleibt weit weg.' };
      },
      (s, r) => {
        if (s === 1) { const [a, b, c] = aus(r, [[3, 4, 5], [5, 5, 6], [4, 5, 6], [5, 6, 7], [4, 6, 7], [6, 6, 5]]), k = z(r, 1, 2), t = [a * k, b * k, c * k], U = t[0] + t[1] + t[2]; return zahl(`Dieses Dreieck wird gespiegelt. Wie lang sind die drei Seiten vom Spiegelbild zusammen?`, U, 'cm', 'Ändert sich beim Spiegeln eine Seite?', `Das Spiegelbild ist gleich groß, nur andersherum. Jede Seite bleibt so lang, wie sie war: ${t.join(' + ')} = ${U}. Das sind ${U} cm.`, drei3(...t, { a: `${t[0]} cm`, b: `${t[1]} cm`, c: `${t[2]} cm` }), { fallen: [[2 * U, 'begriff', 'Das wären beide Dreiecke zusammen. Gefragt ist das Spiegelbild.'], [t[0] + t[1], 'schritt', 'Es fehlt noch eine Seite.'], [0, 'begriff', 'Das Spiegelbild hat auch Seiten. Sind sie anders als vorher?']], schritte: [[`Eine Seite ist ${t[2]} cm lang. Wie lang ist sie im Spiegelbild?`, t[2]], ['Rechne alle drei Seiten zusammen.', U]] }); }
        const a = z(r, 2, 4), b = z(r, 2, 4), B = kasten(5 - a, .5, a, b, 'blau');
        if (s === 2) return zahl('Spiegle das blaue Rechteck an der roten Linie. Wie viele Kästchen sind Rechteck und Spiegelbild zusammen?', 2 * a * b, 'Kästchen', 'Wie viele Kästchen hat das blaue Rechteck? Wie viele hat sein Spiegelbild?', `Das Rechteck hat ${a} · ${b} = ${a * b} Kästchen. Das Spiegelbild ist gleich groß, nur andersherum. Zusammen: 2 · ${a * b} = ${2 * a * b} Kästchen.`, gitter([kasten(5 - a, 1, a, b, 'blau'), str([10, -5], [10, -6])], { dash: [[[5, 0], [5, b + 1.8]]] }), { fallen: [[a * b, 'schritt', 'Das ist das blaue Rechteck. Das Spiegelbild kommt noch dazu.'], [2 * (a + b), 'begriff', 'Das ist der Umfang. Gefragt sind die Kästchen innen.'], [4 * (a + b), 'begriff', 'Das ist der Umfang. Gefragt sind die Kästchen innen.'], [2 * a + b, 'operation', 'Bei Kästchen in Reihen nimmst du mal.']], schritte: [['Wie viele Kästchen hat das blaue Rechteck?', a * b], ['Wie viele sind es mit dem Spiegelbild?', 2 * a * b]] });
        return zahl('Das blaue Rechteck ist die halbe Figur. Ergänze es an der roten Linie. Wie viele Kästchen lang ist der Umfang der ganzen Figur?', 2 * (2 * a + b), '', 'Wie breit ist die ganze Figur? Und wie hoch?', `Das Spiegelbild ist auch ${a} breit. Die ganze Figur ist also ${2 * a} breit und ${b} hoch. Die rote Linie liegt innen und zählt nicht. Umfang: 2 · (${2 * a} + ${b}) = ${2 * (2 * a + b)}.`, gitter([kasten(5 - a, 1, a, b, 'blau'), str([10, -5], [10, -6])], { dash: [[[5, 0], [5, b + 1.8]]] }), { fallen: [[4 * (a + b), 'begriff', 'Die Seite an der roten Linie liegt innen. Sie gehört nicht zum Umfang.'], [2 * (a + b), 'schritt', 'Das ist der Umfang der halben Figur. Ergänze sie zuerst.'], [2 * a * b, 'begriff', 'Das sind die Kästchen innen. Gefragt ist der Umfang.'], [2 * a + b, 'schritt', 'Das ist einmal breit und einmal hoch. Zum Umfang gehören vier Seiten.']], schritte: [['Wie breit ist die ganze Figur?', 2 * a], ['Wie hoch ist die ganze Figur?', b], ['Wie groß ist der ganze Umfang?', 2 * (2 * a + b)]] });
      }
    ]
  });

  const ARTEN = { a: 'Nur achsensymmetrisch', p: 'Nur punktsymmetrisch', b: 'Beides', k: 'Keins von beiden' }, artVon = n => { const f = FORM[n], A = f.v + f.h + f.d > 0, P = f.ps || (f.v && f.h) || false; return A && P ? 'b' : A ? 'a' : P ? 'p' : 'k'; };
  const kopie = (pts, pv, at, bis) => dial('copy', { pts, pv, done: 'Halbe Drehung: 180°' }, at, bis);
  const dreh2 = (n, o = [0, 0]) => FORM[n].p.map(([x, y]) => [nah(2 * o[0] - x), nah(2 * o[1] - y)]);
  Fertig('symmetrie.punkt', {
    merk: 'Am Punkt spiegeln: Geh von jeder Ecke durch den Punkt und dahinter gleich weit.',
    clip: [
      ['Dreh das S um den Punkt auf den Kopf. Was passiert?', fig([[FORM.S.p, 'blau'], pkt(1.5, 2.5)])],
      ['Es sieht aus wie vorher. Das S ist punktsymmetrisch.', fig([[FORM.S.p, 'gelb'], pkt(1.5, 2.5)])],
      ['Auf den Kopf heißt: halbe Drehung, also 180 Grad.', kopie(FORM.S.p, [1.5, 2.5], 0, 180)],
      ['Und das T? Sieht es auf dem Kopf aus wie vorher?', fig([[FORM.T.p, 'blau'], pkt(2, 2.5)]), { frage: ['ja', 'nein'], ok: 1 }],
      ['Nein, der Balken ist unten. Es ist nicht punktsymmetrisch.', fig([[dreh2('T', [2, 2.5]), 'pink'], pkt(2, 2.5)])],
      ['Falten kannst du es aber. Das heißt achsensymmetrisch.', formBild('T', ['v'])],
      ['Beim S: Geh von jeder Ecke durch den Punkt.', fig([[FORM.S.p, 'gelb'], pkt(1.5, 2.5), pkt(0, 0, 'blau')], { dash: [[[0, 0], [3, 5]]] })],
      ['Dahinter ist sie gleich weit weg. So spiegelst du am Punkt.', fig([[FORM.S.p, 'gelb'], pkt(1.5, 2.5), pkt(0, 0, 'blau'), pkt(3, 5, 'blau')], { dash: [[[0, 0], [3, 5]]] })]
    ],
    zeig: [
      ['Spiegle das Dreieck am Punkt Z.', gitter([[[[1, 1], [3, 1], [1, 3]], 'blau'], pkt(4, 3)], { lab: [[4.5, 3.5, 'Z']] })],
      ['Von dieser Ecke bis Z: 1 nach rechts, 2 nach oben.', gitter([[[[1, 1], [3, 1], [1, 3]], 'blau'], pkt(4, 3)], { dash: [[[3, 1], [4, 3]]], lab: [[4.5, 3.4, 'Z']] })],
      ['Hinter Z gehst du genau dasselbe noch einmal.', gitter([[[[1, 1], [3, 1], [1, 3]], 'blau'], pkt(4, 3), pkt(5, 5)], { dash: [[[3, 1], [5, 5]]], lab: [[4.6, 3.2, 'Z']] })],
      ['So findest du alle Ecken. Dann verbindest du sie.', gitter([[[[1, 1], [3, 1], [1, 3]], 'blau'], [[[7, 5], [5, 5], [7, 3]], 'pink'], pkt(4, 3)], { dash: [[[1, 1], [7, 5]], [[1, 3], [7, 3]]] })]
    ],
    anders: [
      ['Stich mit dem Zirkel in den Punkt und dreh das Blatt.', kopie([[0, 0], [2, 0], [0, 2]], [3, 2], 0, 90)],
      ['Nach einer halben Drehung liegt alles auf dem Kopf.', kopie([[0, 0], [2, 0], [0, 2]], [3, 2], 90, 180)],
      ['Genau dort landet auch dein Spiegelbild am Punkt. Beides ist dasselbe.', gitter([[[[1, 1], [3, 1], [1, 3]], 'blau'], [[[7, 5], [5, 5], [7, 3]], 'pink'], pkt(4, 3)])]
    ],
    gen: [
      (s, r) => {
        const n = aus(r, [['T', 'S', 'H', 'E', 'F', 'U', 'Rechteck'], ['Parallelogramm', 'Drachen', 'Raute', 'Trapez', 'Schief', 'Quadrat', 'Dreieck'], ['Fünfeck', 'Sechseck', 'Dreieck3', 'Stern', 'Parallelogramm', 'Plus', 'S', 'Achteck']][s - 1]), a = artVon(n), A = a === 'a' || a === 'b', P = a === 'p' || a === 'b';
        const satz = t => t === 'b' ? (A ? 'Dreh die Figur in Gedanken auf den Kopf. Sieht sie wirklich gleich aus?' : 'Falte die Figur in Gedanken. Liegt wirklich alles aufeinander?') : t === 'k' ? (A ? 'Falte die Figur einmal in Gedanken in der Mitte.' : 'Dreh die Figur einmal in Gedanken auf den Kopf.') : t === 'a' ? (A ? 'Das mit dem Falten stimmt. Dreh sie jetzt noch auf den Kopf.' : 'Falte die Figur in Gedanken. Liegt wirklich alles aufeinander?') : P ? 'Das mit dem Drehen stimmt. Falte sie jetzt noch in Gedanken.' : 'Dreh die Figur in Gedanken auf den Kopf. Sieht sie wirklich gleich aus?';
        return wahl(r, 'Ist diese Figur achsensymmetrisch, punktsymmetrisch, beides oder nichts davon?', ARTEN[a], mische(r, Object.keys(ARTEN).filter(t => t !== a)).slice(0, 2).map(t => [ARTEN[t], 'begriff', satz(t)]), 'Mach zwei Tests: Einmal falten. Einmal auf den Kopf drehen.', `Achsensymmetrisch heißt: Falten passt. Punktsymmetrisch heißt: Auf dem Kopf sieht sie gleich aus. Hier: Falten ${A ? 'passt' : 'passt nicht'}, Drehen ${P ? 'passt' : 'passt nicht'}. ${{ a: 'Also nur achsensymmetrisch.', p: 'Also nur punktsymmetrisch.', b: 'Also beides.', k: 'Also keins von beiden.' }[a]}`, formBild(n, [], aus(r, ['blau', 'gelb', 'pink', 'green'])));
      },
      (s, r) => {
        let a, b, u, v; do { a = z(r, 3, 6); b = z(r, 2, 5); u = z(r, -3, 3); v = s === 1 ? 0 : z(r, -2, 2); } while (!u || (s > 1 && (!v || Math.abs(u) === Math.abs(v)))); const P = [a - u, b - v], Q = [a + u, b + v], x1 = s === 1 || r() < .5, i = x1 ? 0 : 1, Z = [a, b], w = x1 ? 'erste' : 'zweite';
        if (s === 3) return zahl(`P(${P[0]} | ${P[1]}) wurde am Punkt Z gespiegelt und landet auf Q(${Q[0]} | ${Q[1]}). Wie heißt die ${w} Zahl von Z?`, Z[i], '', 'Z liegt genau in der Mitte zwischen P und Q.', `Beim Spiegeln am Punkt ist Z von P und Q gleich weit weg. Von ${Math.min(P[i], Q[i])} bis ${Math.max(P[i], Q[i])} sind es ${Math.abs(Q[i] - P[i])} Schritte. Die Hälfte ist ${Math.abs(Q[i] - P[i]) / 2}: ${Math.min(P[i], Q[i])} + ${Math.abs(Q[i] - P[i]) / 2} = ${Z[i]}.`, koord([[...P, 'P'], [...Q, 'Q']]), { fallen: [[Math.abs(Q[i] - P[i]), 'schritt', 'So weit sind P und Q auseinander. Geh von P aus die Hälfte davon.'], [Math.abs(u && (i ? v : u)), 'schritt', 'Das ist der halbe Weg. Zähle ihn von P aus weiter.'], [Z[1 - i], 'ablesen', 'Das ist die andere Zahl von Z. Schau noch einmal, welche gefragt ist.'], [P[i] + Q[i], 'schritt', 'Zusammengezählt ist gut. Jetzt fehlt noch das Halbieren.']], schritte: [[`Wie weit sind ${P[i]} und ${Q[i]} auseinander?`, Math.abs(Q[i] - P[i])], ['Wie viel ist die Hälfte davon?', Math.abs(Q[i] - P[i]) / 2], ['Welche Zahl liegt also in der Mitte?', Z[i]]] });
        return zahl(`Spiegle P(${P[0]} | ${P[1]}) am Punkt Z(${a} | ${b}). Wie heißt die ${w} Zahl vom Spiegelpunkt?`, Q[i], '', 'Wie kommst du von P nach Z? Geh denselben Weg noch einmal.', `Der Spiegelpunkt liegt hinter Z, gleich weit weg wie P. Von ${P[i]} bis ${Z[i]} ${Math.abs(Z[i] - P[i]) === 1 ? 'ist es 1 Schritt' : `sind es ${Math.abs(Z[i] - P[i])} Schritte`}. Geh von ${Z[i]} noch einmal so weit: ${Z[i]} ${Z[i] > P[i] ? '+' : '−'} ${Math.abs(Z[i] - P[i])} = ${Q[i]}.`, koord([[...P, 'P'], [a, b, 'Z']]), { fallen: [[Z[i], 'schritt', 'Das ist Z. Geh dahinter noch einmal gleich weit.'], [P[i], 'begriff', 'Das ist noch der alte Punkt P. Geh durch Z hindurch.'], [Q[1 - i], 'ablesen', 'Das ist die andere Zahl. Schau noch einmal, welche gefragt ist.'], [Math.abs(Z[i] - P[i]), 'schritt', 'So weit ist es von P bis Z. Geh von Z aus noch einmal so weit.']], schritte: [[`Wie viele Kästchen sind es von ${P[i]} bis ${Z[i]}?`, Math.abs(Z[i] - P[i])], ['Wo landest du, wenn du von Z aus so weit weitergehst?', Q[i]]] });
      },
      (s, r) => ({ type: 'mirror', q: 'Drehe das Muster um 180° um den roten Punkt.', w: s === 3 ? 6 : 4, h: s === 1 ? 4 : 5, sym: 'p', cells: s === 3 ? zellen(r, 3, 5, z(r, 4, 5)) : zellen(r, 2, s === 1 ? 4 : 5, z(r, 2, 4)), hint: 'Aus links wird rechts, und aus oben wird unten.', why: 'Eine Drehung um 180° stellt alles auf den Kopf. Jedes Kästchen landet genau gegenüber vom Punkt, gleich weit weg.' })
    ]
  });

  const rad = (n, c = 'blau', off = 90) => Array.from({ length: n }, (_, i) => { const a = off + i * 360 / n, w = Math.min(70, 300 / n); return [[[0, 0], pol(0, 0, 2.6, a), pol(0, 0, 1.7, a - w)], c]; });
  const DREH = { rad: (n, c) => fig(rad(n, c)), stern: (n, c) => fig([[stern(n, 2.6, n > 7 ? 1.7 : 1.2), c]]), eck: (n, c) => fig([[eck(n, 2.5), c]]) }, DNAME = { rad: 'Dieses Windrad hat', stern: 'Dieser Stern hat', eck: 'Dieses Vieleck hat' }, DTEIL = { rad: 'gleiche Flügel', stern: 'gleiche Zacken', eck: 'gleiche Ecken' };
  Fertig('symmetrie.drehen', {
    merk: 'Drehwinkel: Teile 360° durch die Zahl der gleichen Teile.',
    clip: [
      ['Wie weit musst du drehen, bis das Windrad gleich aussieht?', DREH.rad(4, 'pink')],
      ['Es hat 4 gleiche Flügel. Dreh einen Flügel auf den nächsten.', fig([...rad(4, 'gelb'), sek(0, 0, 1, 0, 90)])],
      ['Es sieht aus wie vorher. Das heißt drehsymmetrisch.', DREH.rad(4, 'gelb')],
      ['Vier solche Schritte sind eine ganze Runde: 360 Grad. Wie groß ist einer?', fig(['pink', 'gelb', 'blau', 'green'].map((c, i) => sek(0, 0, 2.6, i * 90, i * 90 + 90, c))), { frage: ['45 Grad', '90 Grad'], ok: 1 }],
      ['360 geteilt durch 4 sind 90 Grad. Das ist der Drehwinkel.', fig(['pink', 'gelb', 'blau', 'green'].map((c, i) => sek(0, 0, 2.6, i * 90, i * 90 + 90, c)), { lab: [45, 135, 225, 315].map(a => [...pol(0, 0, 1.6, a), '90°']) })],
      ['Bei 8 Zacken sind die Schritte kleiner: 360 : 8 = 45 Grad.', DREH.stern(8, 'blau')],
      ['Also: 360 Grad geteilt durch die Zahl der gleichen Teile.', big(['360° : 4 = 90°', '360° : 8 = 45°'])]
    ],
    zeig: [
      ['Um wie viel Grad musst du diesen Stern drehen, bis er wieder gleich aussieht?', DREH.stern(5, 'gelb')],
      ['Zähle die gleichen Zacken: Es sind 5.', fig([[stern(5, 2.6, 1.2), 'gelb']], { lab: eck(5, 3.1).map((p, i) => [...p, `${i + 1}`]) })],
      ['Eine ganze Runde hat 360°. Teile sie in 5 gleiche Schritte.', big('360° : 5 = 72°')],
      ['Nach 72° liegt Zacke 1 dort, wo vorher die nächste Zacke war.', fig([[stern(5, 2.6, 1.2), 'gelb'], sek(0, 0, 1.2, 18, 90)])]
    ],
    anders: [
      ['Denk an eine Pizza mit 6 gleichen Stücken.', { k: 'pizza', n: 6, eaten: 0 }],
      ['Dreh sie so weit, wie hier die Lücke ist. Sie sieht wieder gleich aus.', { k: 'pizza', n: 6, eaten: 1 }],
      ['Ein Stück ist der sechste Teil von 360°, also 60°.', big('360° : 6 = 60°')]
    ],
    gen: [
      (s, r) => {
        const n = aus(r, [[3, 4, 5, 6], [8, 9, 10, 12], [3, 4, 5, 6, 8, 9, 10, 12]][s - 1]), t = aus(r, n > 7 ? ['rad', 'stern'] : ['rad', 'stern', 'eck']), w = 360 / n, c = aus(r, ['blau', 'gelb', 'pink', 'green']);
        if (s === 3) return zahl(`Eine Figur sieht zum ersten Mal nach ${w}° Drehung wieder gleich aus. Wie viele gleiche Teile hat sie?`, n, 'Teile', `Wie oft passen ${w}° in eine ganze Runde?`, `Jeder Schritt dreht um ${w}°. Nach einer ganzen Runde von 360° ist die Figur wieder am Anfang. Es passen 360 : ${w} = ${n} Schritte hinein. So viele gleiche Teile hat sie.`, big([`${w}°`, '? Teile']), { fallen: [[w, 'ablesen', 'Das ist der Drehwinkel. Gefragt ist die Zahl der Teile.'], [180 / w, 'regel', 'Du hast mit einer halben Runde gerechnet. Eine ganze Runde hat 360°.'], [360 - w, 'operation', 'Hier wird geteilt: Wie oft passt der Winkel in die ganze Runde?'], [n - 1, 'rechnen', 'Knapp daneben. Der letzte Schritt bis zum Anfang zählt mit.']].filter(f => f[0] % 1 === 0), schritte: [['Wie viel Grad hat eine ganze Runde?', 360], [`Wie oft passen ${w}° hinein? Rechne 360 : ${w}.`, n]] });
        return zahl(`${DNAME[t]} ${n} ${DTEIL[t]}. Nach wie viel Grad Drehung sieht die Figur zum ersten Mal wieder gleich aus?`, w, '°', 'Eine ganze Runde hat 360°. Teile sie gerecht auf.', `Dreh ${{ rad: 'einen Flügel auf den nächsten', stern: 'eine Zacke auf die nächste', eck: 'eine Ecke auf die nächste' }[t]}. Dann sieht die Figur aus wie vorher. ${n} solche Schritte ergeben die ganze Runde von 360°. Ein Schritt: 360° : ${n} = ${w}°.`, DREH[t](n, c), { fallen: [[180 / n, 'regel', 'Du hast mit einer halben Runde gerechnet. Eine ganze Runde hat 360°.'], [360, 'begriff', 'Nach einer ganzen Runde passt es immer. Es klappt aber schon viel früher.'], [100 / n, 'regel', 'Eine ganze Runde hat 360°, nicht 100°.'], [360 - w, 'begriff', 'Das wäre fast eine ganze Runde. Gesucht ist die kleinste Drehung.'], [n * 10, 'operation', 'Mehr Teile heißt: Der Winkel wird kleiner. Welche Rechnung passt dazu?']].filter(f => f[0] * 1000 % 1 === 0), schritte: [['Wie viel Grad hat eine ganze Runde?', 360], [`Teile die Runde: 360 : ${n}`, w]] });
      },
      (s, r) => {
        const [n, ding, teil] = aus(r, [[[4, 'Windrad', 'Flügel'], [6, 'Rad', 'Speichen'], [8, 'Karussell', 'Sitze'], [12, 'Uhr', 'Stunden']], [[5, 'Glücksrad', 'Felder'], [9, 'Drehscheibe', 'Felder'], [10, 'Riesenrad', 'Gondeln'], [8, 'Karussell', 'Sitze']], [[12, 'Riesenrad', 'Gondeln'], [18, 'Riesenrad', 'Gondeln'], [20, 'Glücksrad', 'Felder'], [15, 'Karussell', 'Sitze'], [24, 'Zahnrad', 'Zähne']]][s - 1]), k = z(r, 2, Math.min(n - 1, s === 1 ? 3 : 7)), w = 360 / n, x = k * w;
        return zahl(`${ding === 'Uhr' ? 'Eine Uhr zeigt 12 Stunden. Der Zeiger wandert' : `${ding === 'Drehscheibe' ? 'Eine' : 'Ein'} ${ding} hat ${n} gleiche ${teil}. ${ding === 'Drehscheibe' ? 'Sie' : 'Es'} dreht sich`} ${k} ${teil} weiter. Wie viel Grad sind das?`, x, '°', `Wie viel Grad ist ein Schritt? Teile 360° durch ${n}.`, `Die ${n} ${teil} teilen die ganze Runde von 360° in gleiche Schritte. Ein Schritt: 360° : ${n} = ${w}°. ${k} Schritte: ${k} · ${w}° = ${x}°.`, n <= 12 ? DREH.rad(n, 'gelb') : big(`360° : ${n}`), { fallen: [[w, 'schritt', `Das ist erst ein Schritt. Es geht ${k} Schritte weiter.`], [360 - x, 'begriff', 'Das ist der Rest bis zur ganzen Runde.'], [x / 2, 'regel', 'Du hast mit einer halben Runde gerechnet. Eine ganze Runde hat 360°.'], [360 / k, 'operation', `Teile zuerst durch alle ${n}, dann nimm mal ${k}.`]].filter(f => f[0] * 1000 % 1 === 0), schritte: [[`Wie viel Grad ist ein Schritt? Rechne 360 : ${n}.`, w], [`Wie viel Grad sind ${k} Schritte?`, x]] });
      },
      (s, r) => {
        const n = aus(r, [[3, 4, 5, 6], [5, 6, 8, 9], [8, 9, 10, 12]][s - 1]), w = 360 / n, k = s === 1 ? 1 : z(r, 2, 3), t = n > 7 ? aus(r, ['rad', 'stern']) : aus(r, ['rad', 'stern', 'eck']), F = mische(r, [w / 2 * (2 * k - 1), w * k + w / 2, w * k + 10, w * k - 10].filter(x => x > 0 && x % 1 === 0 && x % w && x < 360)).filter((x, i, a) => a.indexOf(x) === i).slice(0, 2);
        return wahl(r, `Nach welcher Drehung sieht die Figur mit ${n} gleichen Teilen wieder genauso aus?`, `${w * k}°`, F.map(x => [`${x}°`, 'regel', `Ein Schritt ist 360° : ${n}. Passt dein Winkel genau in diese Schritte?`]), `Rechne zuerst einen Schritt aus: 360° : ${n}.`, `Die Figur passt nur nach ganzen Schritten wieder. Ein Schritt ist 360° : ${n} = ${w}°.${k > 1 ? ` ${k} Schritte sind ${k} · ${w}° = ${w * k}°.` : ''}${F.length ? ` ${F.length === 1 ? 'Beim anderen Winkel' : 'Bei den anderen Winkeln'} bleibt sie mitten im Schritt stehen.` : ''}`, DREH[t](n, aus(r, ['blau', 'gelb', 'pink'])));
      }
    ]
  });

  /** Viereck mit Längen an den Seiten */
  const VS = { Quadrat: L4(4, 4), Rechteck: L4(6, 3), Raute: [[0, 0], [4, 0], [5.6, 3.67], [1.6, 3.67]], Parallelogramm: [[0, 0], [5.4, 0], [7, 3], [1.6, 3]], Drachen: FORM.Drachen.p, Trapez: FORM.Trapez.p };
  const vs = (n, T = [], c = 'blau', ecken) => { const p = VS[n], [mx, my] = mitteVon(p); if (ecken) { const b = vierBild(p, ecken); return { ...b, poly: b.poly.map(([q, f]) => f ? [q, c] : [q]) }; } return fig([[p, c]], { lab: p.map((q, i) => { const e = p[(i + 1) % 4], X = (q[0] + e[0]) / 2, Y = (q[1] + e[1]) / 2, l = Math.hypot(X - mx, Y - my) || 1; return [nah(X + (X - mx) / l * (.75 + .17 * Math.max(0, `${T[i] || ''}`.length - 2))), nah(Y + (Y - my) / l * .6), T[i]]; }).filter(l => l[2]) }); };
  const weich = t => t.replace('Parallelogramm', 'Parallelo\u00adgramm'); // Trennstelle für schmale Antwortknöpfe
  const VNAME = {
    Quadrat: 'Sind alle vier Seiten gleich lang und alle Ecken wie beim Blatt Papier?', Rechteck: 'Hat es vier rechte Winkel?', Raute: 'Sind alle vier Seiten gleich lang?', Parallelogramm: 'Sind die Seiten gegenüber parallel?', Drachen: 'Liegen die gleich langen Seiten nebeneinander?', Trapez: 'Sind genau zwei Seiten parallel?'
  }, GENAUER = 'Das passt auch. Ein anderer Name sagt aber mehr: vier gleiche Seiten und vier rechte Winkel.';
  Fertig('symmetrie.vierecke', {
    merk: 'Prüfe der Reihe nach: Seiten gleich lang? Parallel? Rechte Winkel?',
    clip: [
      ['Vierecke erkennst du an Seiten und Winkeln.', fig([[VS.Quadrat, 'blau'], [VS.Raute.map(([x, y]) => [x + 5, y]), 'gelb']])],
      ['Quadrat: vier gleich lange Seiten, vier rechte Winkel.', fig([[VS.Quadrat, 'blau'], ...[[0, 0, 0], [4, 0, 90], [4, 4, 180], [0, 4, 270]].map(([x, y, a]) => sek(x, y, .8, a, a + 90))])],
      ['Schief gedrückt bleiben die Seiten gleich lang: Raute.', vs('Raute', ['4', '4', '4', '4'], 'gelb')],
      ['Rechteck: vier rechte Winkel, zwei Seiten länger.', vs('Rechteck', ['6', '3', '6', '3'], 'blau')],
      ['Schief gedrückt bleibt es gegenüber parallel: Parallelogramm.', vs('Parallelogramm', ['6', '3', '6', '3'], 'gelb')],
      ['Trapez: nur zwei Seiten parallel. Drachen: gleiche Seiten nebeneinander.', fig([[VS.Trapez, 'pink'], [VS.Drachen.map(([x, y]) => [x + 7, y - 1]), 'green']], { lab: [[3, 1.5, 'Trapez'], [9, 2.1, 'Drachen']] })],
      ['Gleich lange Seiten, kein rechter Winkel?', vs('Raute', ['4', '4', '4', '4'], 'pink'), { frage: ['Quadrat', 'Raute'], ok: 1 }],
      ['Raute! Prüfe erst die Seiten, dann die Winkel.', vs('Raute', [], 'pink', ['66°', '114°', '66°', '114°'])]
    ],
    zeig: [
      ['Wie heißt dieses Viereck ganz genau?', vs('Raute')],
      ['Seiten: Alle vier sind gleich lang. Also Quadrat oder Raute.', vs('Raute', ['4', '4', '4', '4'])],
      ['Winkel: Keine Ecke ist ein rechter Winkel wie beim Blatt Papier. Also kein Quadrat.', vs('Raute', [], 'gelb', ['66°', '114°', '66°', '114°'])],
      ['Also ist es eine Raute.', vs('Raute', ['4', '4', '4', '4'], 'green')]
    ],
    anders: [
      ['Ein Viereck kann mehrere Namen haben. Frag bei jedem Namen: Was verlangt er?', vs('Quadrat')],
      ['Rechteck verlangt vier rechte Winkel. Das Quadrat hat sie. Es ist also auch ein Rechteck.', fig([[VS.Quadrat, 'gelb'], ...[[0, 0, 0], [4, 0, 90], [4, 4, 180], [0, 4, 270]].map(([x, y, a]) => sek(x, y, .8, a, a + 90))])],
      ['Raute verlangt vier gleich lange Seiten. Die hat das Quadrat auch. Es ist auch eine Raute.', vs('Quadrat', ['4', '4', '4', '4'], 'pink')],
      ['Umgekehrt nicht: Hier sind nicht alle Seiten gleich lang. Der genaueste Name ist Rechteck.', vs('Rechteck', ['6', '3', '6', '3'], 'gelb')]
    ],
    gen: [
      (s, r) => {
        if (s === 1) {
          const [t, a, f, weil] = aus(r, [['Alle 4 Seiten sind gleich lang. Alle Winkel sind 90° groß.', 'Quadrat', ['Drachen', 'Parallelogramm'], 'Gleich lange Seiten und rechte Winkel zusammen hat nur das Quadrat.'], ['4 rechte Winkel. 2 Seiten sind lang, 2 Seiten sind kurz.', 'Rechteck', ['Quadrat', 'Raute'], 'Rechte Winkel, aber nicht alle Seiten gleich lang: Das ist ein Rechteck.'], ['4 gleich lange Seiten. Es gibt keinen rechten Winkel.', 'Raute', ['Quadrat', 'Rechteck'], 'Gleich lange Seiten, aber keine rechten Winkel: Das ist eine Raute.'], ['Gegenüber ist alles parallel. Kein rechter Winkel. 2 lange, 2 kurze Seiten.', 'Parallelogramm', ['Rechteck', 'Raute'], 'Gegenüber ist alles parallel: Das ist ein Parallelogramm. Ohne rechte Winkel ist es kein Rechteck. Mit verschieden langen Seiten ist es keine Raute.'], ['Nur 2 Seiten sind parallel. Die anderen 2 sind es nicht.', 'Trapez', ['Parallelogramm', 'Rechteck'], 'Beim Parallelogramm und beim Rechteck sind zweimal zwei Seiten parallel. Hier nur einmal. Das ist ein Trapez.']]);
          return wahl(r, `${t} Welcher Name passt am genauesten?`, weich(a), f.map(x => [weich(x), 'begriff', a === 'Quadrat' ? GENAUER : `Prüfe es: ${VNAME[x]}`]), 'Prüfe zuerst die Seiten, dann die Winkel.', weil, big(['Seiten?', 'Winkel?']));
        }
        if (s === 2) {
          const a = aus(r, Object.keys(VS)), u = z(r, 3, 9), w = u + z(r, 2, 5), T = { Quadrat: [u, u, u, u], Raute: [u, u, u, u], Rechteck: [w, u, w, u], Parallelogramm: [w, u, w, u], Drachen: [w, w, u, u], Trapez: [w, u, u + 1 === w ? u - 1 : u + 1, u] }[a], P = { Quadrat: ['Drachen', 'Trapez'], Raute: ['Quadrat', 'Rechteck'], Rechteck: ['Quadrat', 'Raute'], Parallelogramm: ['Rechteck', 'Raute'], Drachen: ['Raute', 'Parallelogramm'], Trapez: ['Parallelogramm', 'Rechteck'] }[a];
          return wahl(r, 'Welcher Name passt am genauesten zu diesem Viereck?', weich(a), P.map(x => [weich(x), 'begriff', a === 'Quadrat' && x === 'Drachen' ? GENAUER : `Prüfe es: ${VNAME[x]}`]), 'Welche Seiten sind gleich lang? Welche sind parallel? Gibt es rechte Winkel?', { Quadrat: 'Alle vier Seiten sind gleich lang, und alle Winkel sind rechte Winkel. Beides zusammen hat nur das Quadrat.', Raute: 'Alle vier Seiten sind gleich lang. Aber die Winkel sind keine rechten Winkel. Das ist eine Raute, kein Quadrat.', Rechteck: 'Alle Winkel sind rechte Winkel. Aber nicht alle Seiten sind gleich lang. Das ist ein Rechteck, kein Quadrat.', Parallelogramm: 'Gegenüber ist alles parallel: ein Parallelogramm. Es gibt keinen rechten Winkel, und nicht alle Seiten sind gleich lang. Also kein Rechteck und keine Raute.', Drachen: 'Je zwei gleich lange Seiten liegen nebeneinander. Gegenüber sind die Seiten verschieden lang. Das ist ein Drachen.', Trapez: 'Nur oben und unten sind die Seiten parallel. Die anderen zwei laufen schräg aufeinander zu. Das ist ein Trapez.' }[a], vs(a, T.map(String), aus(r, ['blau', 'gelb', 'pink'])));
        }
        const [ok, f1, w1, f2, w2] = aus(r, [
          ['Jedes Quadrat ist auch ein Rechteck.', 'Jedes Rechteck ist auch ein Quadrat.', 'Denk an ein langes, schmales Rechteck.', 'Jede Raute ist auch ein Quadrat.', 'Denk an eine schief gedrückte Raute.'],
          ['Jede Raute ist auch ein Parallelogramm.', 'Jedes Parallelogramm ist auch eine Raute.', 'Denk an ein Parallelogramm mit langen und kurzen Seiten.', 'Jeder Drachen ist auch eine Raute.', 'Denk an einen Drachen mit langen und kurzen Seiten.'],
          ['Jedes Rechteck ist auch ein Parallelogramm.', 'Jedes Parallelogramm ist auch ein Rechteck.', 'Denk an ein schiefes Parallelogramm.', 'Jedes Rechteck ist auch eine Raute.', 'Denk an ein langes, schmales Rechteck.'],
          ['Jedes Quadrat ist auch eine Raute.', 'Jede Raute ist auch ein Rechteck.', 'Denk an eine schief gedrückte Raute.', 'Jedes Rechteck ist auch ein Quadrat.', 'Denk an ein langes, schmales Rechteck.'],
          ['Jede Raute ist auch ein Drachen.', 'Jeder Drachen ist auch eine Raute.', 'Denk an einen Drachen mit langen und kurzen Seiten.', 'Jeder Drachen ist auch ein Quadrat.', 'Denk an einen Drachen am Himmel.']
        ]);
        return wahl(r, 'Welcher Satz stimmt immer?', ok, [[f1, 'begriff', w1], [f2, 'begriff', w2]], 'Suche zu jedem Satz ein Gegenbeispiel. Zeichne es auf.', { 'Jedes Quadrat ist auch ein Rechteck.': 'Ein Quadrat hat vier rechte Winkel. Mehr braucht ein Rechteck nicht.', 'Jede Raute ist auch ein Parallelogramm.': 'In der Raute sind die Seiten gegenüber parallel. Mehr braucht ein Parallelogramm nicht.', 'Jedes Rechteck ist auch ein Parallelogramm.': 'Im Rechteck sind die Seiten gegenüber parallel. Mehr braucht ein Parallelogramm nicht.', 'Jedes Quadrat ist auch eine Raute.': 'Ein Quadrat hat vier gleich lange Seiten. Mehr braucht eine Raute nicht.', 'Jede Raute ist auch ein Drachen.': 'In der Raute liegen gleich lange Seiten nebeneinander. Mehr braucht ein Drachen nicht.' }[ok]);
      },
      (s, r) => {
        const c = aus(r, ['blau', 'gelb', 'pink']);
        if (s === 3) { const a = aus(r, [60, 65, 70, 75, 55, 50, 80]), n = aus(r, ['Raute', 'Parallelogramm']), x = 180 - a; return zahl(`${n === 'Raute' ? 'In einer Raute' : 'In einem Parallelogramm'} sind Winkel gegenüber gleich groß. Einer hat ${a}°. Wie groß ist der Winkel daneben?`, x, '°', 'Alle vier Winkel sind zusammen 360°.', `Alle vier Winkel ergeben zusammen 360°. Zwei haben je ${a}°: 360° − 2 · ${a}° = ${360 - 2 * a}°. Der Rest gehört den zwei anderen. Sie sind gleich groß, also je ${x}°.`, vs(n, [], c, [`${a}°`, '?', '', '']), { fallen: [[a, 'begriff', 'So groß ist der Winkel gegenüber. Gefragt ist der direkt daneben.'], [360 - 2 * a, 'schritt', 'So groß sind die beiden anderen zusammen. Es sind zwei gleiche.'], [360 - a, 'schritt', 'Das ist der Rest für drei Winkel. Einen davon kennst du auch schon.'], [Math.abs(90 - a), 'regel', 'Zusammen sind zwei Nachbarn mehr als 90°. Starte bei 360°.']], schritte: [[`Zwei Winkel haben ${a}°. Wie viel ist das zusammen?`, 2 * a], ['Wie viel bleibt bis 360° übrig?', 360 - 2 * a], ['Wie groß ist einer der beiden anderen?', x]] }); }
        const vier = r() < .4, a = z(r, 4, 12), b = vier ? a : a + z(r, 1, 6), n = vier ? aus(r, ['Quadrat', 'Raute']) : aus(r, ['Rechteck', 'Parallelogramm', 'Drachen']), U = 2 * (a + b), T = n === 'Drachen' ? [b, b, a, a] : [b, a, b, a], cm = x => `${x} cm`, E = n === 'Raute' ? 'Diese Raute' : n === 'Drachen' ? 'Dieser Drachen' : `Dieses ${n}`;
        if (s === 1) return zahl(`Wie groß ist der Umfang ${n === 'Raute' ? 'dieser Raute' : n === 'Drachen' ? 'dieses Drachens' : `dieses ${n === 'Quadrat' ? 'Quadrats' : n === 'Rechteck' ? 'Rechtecks' : 'Parallelogramms'}`}?`, U, 'cm', vier ? 'Alle vier Seiten sind gleich lang.' : 'Immer zwei Seiten sind gleich lang.', vier ? `Umfang heißt: einmal außen herum. Alle vier Seiten sind ${a} cm lang: 4 · ${a} = ${U}. Der Umfang ist ${U} cm.` : `Umfang heißt: einmal außen herum. Jede Länge kommt zweimal vor: 2 · ${b} + 2 · ${a} = ${U}. Der Umfang ist ${U} cm.`, vs(n, vier ? [cm(a)] : n === 'Drachen' ? ['', cm(b), cm(a), ''] : [cm(b), cm(a)], c), { fallen: [[vier ? 2 * a : a + b, 'schritt', 'Ein Viereck hat vier Seiten. Es fehlen noch zwei.'], [a * b, 'operation', 'Du hast malgenommen. Für den Umfang zählst du die Seiten zusammen.'], [U - a, 'schritt', 'Es fehlt noch eine Seite.'], [a, 'schritt', 'Das ist erst eine Seite.']], schritte: vier ? [['Wie viele gleich lange Seiten gibt es?', 4], [`Rechne 4 · ${a}.`, U]] : [['Wie lang sind die beiden langen Seiten zusammen?', 2 * b], ['Wie lang sind die beiden kurzen Seiten zusammen?', 2 * a], ['Wie groß ist der ganze Umfang?', U]] });
        return vier ? zahl(`${E} hat den Umfang ${U} cm. Wie lang ist eine Seite?`, a, 'cm', 'Wie viele gleich lange Seiten gibt es?', `Der Umfang ist der Weg um alle vier Seiten. Sie sind gleich lang. Also teilst du gerecht durch 4: ${U} : 4 = ${a}. Eine Seite ist ${a} cm lang.`, vs(n, ['?', '?', '?', '?'], c), { fallen: [[U / 2, 'schritt', 'Du hast halbiert. Es sind aber vier gleiche Seiten.'], [U - 4, 'operation', 'Verteile den Umfang gerecht auf vier Seiten.'], [U * 4, 'operation', 'Der Umfang ist schon alles zusammen. Eine Seite ist kürzer.']], schritte: [['Wie viele gleich lange Seiten gibt es?', 4], [`Rechne ${U} : 4.`, a]] })
          : zahl(`${E} hat den Umfang ${U} cm. Wie lang ist die Seite mit dem Fragezeichen?`, a, 'cm', 'Immer zwei Seiten sind gleich lang. Zieh die bekannten zuerst ab.', `Die Seite mit ${b} cm gibt es zweimal. Zieh beide ab: ${U} − 2 · ${b} = ${2 * a}. Der Rest gehört zwei gleichen Seiten: ${2 * a} : 2 = ${a}. Das sind ${a} cm.`, vs(n, n === 'Drachen' ? ['', cm(b), '?', ''] : [cm(b), '?'], c), { fallen: [[U - b, 'schritt', 'Die lange Seite gibt es zweimal. Zieh sie noch einmal ab.'], [2 * a, 'schritt', 'Das sind beide kurzen Seiten zusammen. Gefragt ist eine.'], [U / 2, 'schritt', 'Das sind eine lange und eine kurze Seite zusammen.'], [b, 'ablesen', 'Das ist die lange Seite. Gefragt ist die kurze.']], schritte: [['Wie lang sind die beiden langen Seiten zusammen?', 2 * b], ['Wie viel bleibt für die beiden kurzen?', 2 * a], ['Wie lang ist eine kurze Seite?', a]] });
      }
    ]
  });

  const S3 = { g: 'gleichseitig', s: 'gleichschenklig', v: 'drei verschiedene Seiten' }, W3 = { sp: 'spitzwinklig', re: 'rechtwinklig', st: 'stumpfwinklig' };
  Fertig('symmetrie.dreiecke', {
    merk: 'Zähl die gleich langen Seiten: 2 heißt gleichschenklig, 3 heißt gleichseitig.',
    clip: [
      ['Dreiecke heißen nach ihren Seiten. Zähl die gleich langen!', drei3(7, 7, 4)],
      ['Alle drei gleich lang: Das Dreieck heißt gleichseitig.', drei(60, 60, { a: '5', b: '5', c: '5' })],
      ['Zwei Seiten gleich lang: Sie heißen Schenkel, das Dreieck gleichschenklig.', drei3(7, 7, 4, { a: '7', b: '7', c: '4' })],
      ['Die Seiten sind 6, 6 und 9 cm lang. Wie heißt es?', drei3(6, 6, 9, { a: '6 cm', b: '6 cm', c: '9 cm' }), { frage: ['gleichschenklig', 'gleichseitig'], ok: 0 }],
      ['Gleichschenklig. Gleichseitig wäre es erst bei drei gleichen.', big(['6 cm, 6 cm, 9 cm', 'gleichschenklig'])],
      ['Auch der größte Winkel gibt einen Namen. Über 90 Grad: stumpfwinklig.', drei(30, 35, { C: '115°' })],
      ['Also: Seiten zählen, dann den größten Winkel prüfen.', { k: 'reihe', rows: ['Seiten zählen', 'größten Winkel prüfen'] }]
    ],
    zeig: [
      ['Wie heißt dieses Dreieck?', drei3(5, 5, 8, { a: '5 cm', b: '5 cm', c: '8 cm' })],
      ['Seiten: Zwei sind gleich lang. Also ist es gleichschenklig.', big(['5 cm, 5 cm, 8 cm', 'gleichschenklig'])],
      ['Winkel: Der größte liegt gegenüber der längsten Seite. Gemessen hat er 106°.', drei3(5, 5, 8, { C: '106°' })],
      ['106° ist mehr als 90°. Es ist gleichschenklig und stumpfwinklig.', big('106° > 90°')]
    ],
    anders: [
      ['Bau es mit Strohhalmen. Drei gleich lange ergeben ein gleichseitiges Dreieck.', drei(60, 60)],
      ['Mach einen Halm kürzer. Zwei bleiben gleich lang: Es ist gleichschenklig.', drei3(6, 6, 3.4)],
      ['Falte es in der Mitte: Die gleichen Seiten liegen aufeinander. Die Winkel unten auch: Sie sind gleich groß.', formBild('Dreieck', ['v'], 'gelb')]
    ],
    gen: [
      (s, r) => {
        if (s === 1) {
          const t = aus(r, ['g', 's', 'v']); let a = z(r, 4, 9), b, c; do { [b, c] = t === 'g' ? [a, a] : t === 's' ? [a, z(r, 3, 12)] : [z(r, 4, 12), z(r, 4, 12)]; } while (t !== 'g' && (new Set([a, b, c]).size !== (t === 's' ? 2 : 3) || 2 * Math.max(a, b, c) >= .92 * (a + b + c)));
          const [x, y, w] = mische(r, [a, b, c]); return wahl(r, 'Welcher Name passt am genauesten zu diesem Dreieck?', S3[t], Object.keys(S3).filter(k => k !== t).map(k => [S3[k], 'begriff', 'Zähl noch einmal: Wie viele Seiten sind gleich lang?']), 'Vergleiche die drei Seitenlängen.', t === 'g' ? `Alle drei Seiten sind ${a} cm lang. Das heißt gleichseitig.` : t === 's' ? `Zwei Seiten sind gleich lang: ${a} cm und ${a} cm. Die dritte ist anders. Das heißt gleichschenklig.` : `${x} cm, ${y} cm und ${w} cm: Keine Seite ist so lang wie eine andere. Also hat das Dreieck drei verschiedene Seiten.`, drei3(x, y, w, { a: `${x} cm`, b: `${y} cm`, c: `${w} cm` }));
        }
        const t = aus(r, ['sp', 're', 'st']); let a, b, c, gl; do {
          a = 5 * z(r, 5, 24); b = 5 * z(r, 5, 24); if (s === 3 && r() < .5) b = a; c = 180 - a - b; gl = a === b || b === c || a === c;
        } while (c < 35 || (a === b && b === c) || (s === 2 && gl) || (t === 'sp' ? Math.max(a, b, c) > 80 : t === 're' ? Math.max(a, b, c) !== 90 : Math.max(a, b, c) < 100) || (t === 're' && gl && s === 3 && r() < .5));
        const m = Math.max(a, b, c), warum = `Der dritte Winkel hat 180° − ${a}° − ${b}° = ${c}°. Der größte hat ${m}°. ${t === 'sp' ? 'Das ist weniger als 90°, also spitzwinklig.' : t === 're' ? 'Das ist ein rechter Winkel, also rechtwinklig.' : 'Das ist mehr als 90°, also stumpfwinklig.'}`, F = 'Rechne den dritten Winkel aus. Dann schau auf den größten von allen dreien.';
        if (s === 2) return wahl(r, `Zwei Winkel sind ${a}° und ${b}° groß. Was für ein Dreieck ist es?`, W3[t], Object.keys(W3).filter(k => k !== t).map(k => [W3[k], 'begriff', F]), 'Alle drei Winkel sind zusammen 180°. Wie groß ist der dritte? Der größte gibt den Namen.', warum, drei(a, b, { A: `${a}°`, B: `${b}°`, C: '?' }));
        const u = k => k === 'sp' ? 're' : k === 're' ? 'st' : 'sp', name = (g, k) => `${g ? 'gleichschenklig' : 'verschiedene Seiten'}, ${W3[k]}`;
        return wahl(r, `Zwei Winkel sind ${a}° und ${b}° groß. Welche Beschreibung passt?`, name(gl, t), [[name(!gl, t), 'begriff', 'Gleiche Winkel gehören zu gleich langen Seiten. Wie viele Winkel sind gleich?'], [name(gl, u(t)), 'begriff', F]], 'Alle drei Winkel sind zusammen 180°. Bei zwei gleichen Winkeln sind auch zwei Seiten gleich lang.', `${warum} ${gl ? 'Zwei Winkel sind gleich. Dann sind auch zwei Seiten gleich lang.' : 'Alle Winkel sind verschieden. Dann sind es auch die Seiten.'}`, drei(a, b, { A: `${a}°`, B: `${b}°`, C: '?' }));
      },
      (s, r) => {
        if (s === 1) { const g = r() < .5, a = z(r, 4, 15); let b; do b = z(r, Math.ceil(a / 2), Math.min(18, 2 * a - 2)); while (b === a); const U = g ? 3 * a : 2 * a + b; return zahl(`Ein ${g ? 'gleichseitiges Dreieck hat Seiten von' : 'gleichschenkliges Dreieck hat zwei Schenkel von'} ${a} cm.${g ? '' : ` Die dritte Seite ist ${b} cm lang.`} Wie groß ist der Umfang?`, U, 'cm', g ? 'Wie viele Seiten sind gleich lang?' : 'Die beiden Schenkel sind gleich lang.', g ? `Gleichseitig heißt: Alle drei Seiten sind gleich lang, hier ${a} cm. Einmal außen herum: 3 · ${a} = ${U}. Der Umfang ist ${U} cm.` : `Gleichschenklig heißt: Die zwei Schenkel sind gleich lang. Einmal außen herum: 2 · ${a} + ${b} = ${U}. Der Umfang ist ${U} cm.`, g ? drei(60, 60, { a: '?', b: `${a} cm`, c: '?' }) : drei3(a, a, b, { a: '?', b: `${a} cm`, c: `${b} cm` }), { fallen: [[g ? 2 * a : a + b, 'schritt', 'Ein Dreieck hat drei Seiten. Es fehlt noch eine.'], [g ? a * a : a * b, 'operation', 'Du hast Seiten malgenommen. Für den Umfang zählst du sie zusammen.'], [g ? 4 * a : 2 * (a + b), 'ablesen', 'Das wären vier Seiten. Ein Dreieck hat drei.'], [g ? a : a + 2 * b, 'begriff', g ? 'Das ist erst eine Seite.' : 'Welche Seite gibt es zweimal? Lies noch einmal nach.']], schritte: g ? [['Wie viele gleich lange Seiten gibt es?', 3], [`Rechne 3 · ${a}.`, U]] : [['Wie lang sind beide Schenkel zusammen?', 2 * a], ['Wie groß ist der ganze Umfang?', U]] }); }
        const a = z(r, 5, 15 + 5 * s); let b; do b = z(r, Math.ceil(a / 2), Math.min(25, 2 * a - 2)); while (b === a); const U = 2 * a + b;
        if (s === 2) return zahl(`Ein gleichschenkliges Dreieck hat den Umfang ${U} cm. Die beiden Schenkel sind je ${a} cm lang. Wie lang ist die dritte Seite?`, b, 'cm', 'Zieh beide Schenkel vom Umfang ab.', `Der Umfang ist der Weg um alle drei Seiten. Die zwei Schenkel brauchen davon 2 · ${a} = ${2 * a}. Der Rest ist die dritte Seite: ${U} − ${2 * a} = ${b}. Das sind ${b} cm.`, drei3(a, a, b, { a: `${a} cm`, b: `${a} cm`, c: '?' }), { fallen: [[U - a, 'schritt', 'Es gibt zwei gleich lange Schenkel. Zieh auch den zweiten ab.'], [2 * a, 'schritt', 'Das sind die beiden Schenkel. Was fehlt noch bis zum ganzen Umfang?'], [a, 'begriff', 'Das ist ein Schenkel. Die dritte Seite ist anders lang.'], [b / 2, 'operation', 'Die dritte Seite gibt es einmal. Hier wird nicht halbiert.']], schritte: [['Wie lang sind beide Schenkel zusammen?', 2 * a], ['Wie viel fehlt bis zum ganzen Umfang?', b]] });
        return zahl(`Ein gleichschenkliges Dreieck hat den Umfang ${U} cm. Die Seite, die anders lang ist, hat ${b} cm. Wie lang ist ein Schenkel?`, a, 'cm', 'Zieh zuerst die bekannte Seite ab. Den Rest teilen sich zwei gleiche Seiten.', `Ohne die ${b} cm bleibt vom Umfang: ${U} − ${b} = ${2 * a}. Das gehört den zwei Schenkeln. Sie sind gleich lang, also teilst du durch 2: ${2 * a} : 2 = ${a}. Ein Schenkel hat ${a} cm.`, drei3(a, a, b, { a: '?', b: '?', c: `${b} cm` }), { fallen: [[2 * a, 'schritt', 'Das sind beide Schenkel zusammen. Gefragt ist einer.'], [U - 2 * b, 'begriff', 'Die bekannte Seite gibt es einmal. Gleich lang sind die beiden anderen.'], [U / 2, 'schritt', 'Zieh zuerst die bekannte Seite ab. Dann halbiere.'], [U / 3, 'begriff', 'Hier sind nicht alle drei Seiten gleich lang.']].filter(f => f[0] * 2 % 1 === 0), schritte: [['Wie viel bleibt für beide Schenkel zusammen?', 2 * a], ['Wie lang ist ein Schenkel?', a]] });
      }
    ]
  });

  const schieb = (P, u, v) => P.map(([x, y]) => [x + u, y + v]), DREI = [[[1, 1], [3, 1], [1, 3]], [[1, 1], [3, 1], [3, 2]], [[1, 2], [2, 1], [3, 3]], [[1, 1], [2, 1], [2, 3]]], weg = (u, v) => [u && `${Math.abs(u)} nach ${u > 0 ? 'rechts' : 'links'}`, v && `${Math.abs(v)} nach ${v > 0 ? 'oben' : 'unten'}`].filter(Boolean).join(' und ');
  Fertig('symmetrie.verschieben', {
    merk: 'Verschieben: Jede Ecke macht genau denselben Weg. Zähle von Ecke zu gleicher Ecke.',
    clip: [
      ['Schieb das Sofa, ohne es zu drehen. Wo landet es?', gitter([[[[0, 1], [3, 1], [3, 2], [1, 2], [1, 3], [0, 3]], 'blau'], str([8, -5], [8, -6])])],
      ['Schieb es 5 Kästchen nach rechts und 1 nach oben. Fang mit einer Ecke an.', gitter([[[[0, 1], [3, 1], [3, 2], [1, 2], [1, 3], [0, 3]], 'blau'], pkt(3, 1, 'gelb'), pkt(8, 2)], { dash: [[[3, 1], [8, 1]], [[8, 1], [8, 2]]] })],
      ['Jede andere Ecke macht genau denselben Weg. So bleibt die Form gleich.', gitter([[[[0, 1], [3, 1], [3, 2], [1, 2], [1, 3], [0, 3]], 'blau'], ...schieb([[0, 1], [3, 1], [3, 2], [1, 2], [1, 3], [0, 3]], 5, 1).map(([x, y]) => pkt(x, y))], { dash: [[[0, 3], [5, 4]], [[3, 1], [8, 2]]] })],
      ['Verbinde die neuen Ecken. Das Sofa ist verschoben.', gitter([[[[0, 1], [3, 1], [3, 2], [1, 2], [1, 3], [0, 3]], 'blau'], [[[5, 2], [8, 2], [8, 3], [6, 3], [6, 4], [5, 4]], 'pink']])],
      ['Wo zählst du die 5 Kästchen nach rechts ab?', gitter([[[[0, 1], [3, 1], [3, 2], [1, 2], [1, 3], [0, 3]], 'blau'], [[[5, 2], [8, 2], [8, 3], [6, 3], [6, 4], [5, 4]], 'pink']]), { frage: ['in der Lücke', 'von Ecke zu Ecke'], ok: 1 }],
      ['Die Lücke ist 2 breit. Von einer Ecke zur gleichen Ecke sind es 5.', gitter([[[[0, 1], [3, 1], [3, 2], [1, 2], [1, 3], [0, 3]], 'blau'], [[[5, 2], [8, 2], [8, 3], [6, 3], [6, 4], [5, 4]], 'pink'], pkt(0, 1, 'gelb'), pkt(5, 2, 'gelb')], { dash: [[[0, 1], [5, 1]], [[5, 1], [5, 2]]], lab: [[2.5, .5, '5']] })],
      ['Verschieben heißt also: Jede Ecke macht genau denselben Weg.', gitter([[[[0, 1], [3, 1], [3, 2], [1, 2], [1, 3], [0, 3]], 'blau'], [[[5, 2], [8, 2], [8, 3], [6, 3], [6, 4], [5, 4]], 'pink']], { dash: [[[0, 3], [5, 4]], [[3, 1], [8, 2]], [[0, 1], [5, 2]]] })]
    ],
    zeig: [
      ['Verschiebe das Dreieck 4 nach rechts und 2 nach oben.', gitter([[[[1, 1], [3, 1], [1, 3]], 'blau']])],
      ['Nimm eine Ecke und geh den Weg: 4 nach rechts, 2 nach oben.', gitter([[[[1, 1], [3, 1], [1, 3]], 'blau'], pkt(5, 3)], { dash: [[[1, 1], [5, 1]], [[5, 1], [5, 3]]] })],
      ['Mach dasselbe mit den anderen beiden Ecken.', gitter([[[[1, 1], [3, 1], [1, 3]], 'blau'], pkt(5, 3), pkt(7, 3), pkt(5, 5)])],
      ['Verbinden, fertig. Die Form ist gleich geblieben.', gitter([[[[1, 1], [3, 1], [1, 3]], 'blau'], [[[5, 3], [7, 3], [5, 5]], 'pink']])]
    ],
    anders: [
      ['Mit Zahlen geht es ohne Zeichnen. Schieb P(2 | 1) 4 nach rechts und 2 nach oben.', koord([[2, 1, 'P']])],
      ['4 nach rechts: Die erste Zahl wird um 4 größer.', big('2 + 4 = 6')],
      ['2 nach oben: Die zweite Zahl wird um 2 größer.', big('1 + 2 = 3')],
      ['P landet bei (6 | 3).', koord([[2, 1, 'P'], [6, 3, 'Ziel']])]
    ],
    gen: [
      (s, r) => {
        const g = s === 1 ? 1 : aus(r, [1, -1]), h = s === 1 ? 1 : g === 1 && s === 2 ? -1 : aus(r, [1, -1]); let x, y, u, v; do { u = g * z(r, 2, 6); v = h * z(r, 1, 5); x = z(r, 0, 10); y = z(r, 0, 8); } while (x + u < 0 || x + u > 10 || y + v < 0 || y + v > 8 || Math.abs(u) === Math.abs(v)); const i = r() < .5 ? 0 : 1, A = [x, y], Q = [x + u, y + v], w = [u, v][i], W = ['erste', 'zweite'][i];
        if (s === 3) return zahl(`Ein Punkt wurde ${weg(u, v)} verschoben. Jetzt liegt er bei (${Q[0]} | ${Q[1]}). Wie hieß vorher die ${W} Zahl?`, A[i], '', 'Geh den Weg rückwärts.', `Rückwärts wird aus dem Weg: ${weg(-u, -v)}. Die ${W} Zahl gehört zu ${i ? 'oben und unten' : 'rechts und links'}: ${Q[i]} ${w > 0 ? '−' : '+'} ${Math.abs(w)} = ${A[i]}. Vorher: (${x} | ${y}).`, koord([[...Q, 'Ziel']]), { fallen: [[Q[i] + w, 'vorzeichen', 'Du bist weiter in dieselbe Richtung gegangen. Du musst zurück.'], [Q[i], 'ablesen', 'Das ist das Ziel. Gefragt ist der Start.'], [A[1 - i], 'ablesen', 'Das ist die andere Zahl. Schau noch einmal, welche gefragt ist.'], [Q[i] - [u, v][1 - i], 'ablesen', 'Du hast den anderen Weg genommen. Was gehört zu links und rechts, was zu oben und unten?']], schritte: [[`Wie viele Kästchen musst du für die ${W} Zahl zurück?`, Math.abs(w)], [`Rechne ${Q[i]} ${w > 0 ? '−' : '+'} ${Math.abs(w)}.`, A[i]]] });
        return zahl(`P(${x} | ${y}) wird ${weg(u, v)} verschoben. Wie heißt danach die ${W} Zahl?`, Q[i], '', 'Rechts und links ändern die erste Zahl. Oben und unten ändern die zweite.', `Die ${W} Zahl sagt, wie weit der Punkt ${i ? 'oben' : 'rechts'} liegt. ${Math.abs(w)} nach ${i ? (w > 0 ? 'oben' : 'unten') : w > 0 ? 'rechts' : 'links'} macht sie um ${Math.abs(w)} ${w > 0 ? 'größer' : 'kleiner'}: ${A[i]} ${w > 0 ? '+' : '−'} ${Math.abs(w)} = ${Q[i]}. P landet bei (${Q[0]} | ${Q[1]}).`, koord([[x, y, 'P']]), { fallen: [[A[i] - w, 'vorzeichen', 'Du bist in die andere Richtung gegangen. Lies den Weg noch einmal.'], [A[i], 'ablesen', 'Das ist der Start. Gefragt ist, wo P danach liegt.'], [A[i] + [u, v][1 - i], 'ablesen', 'Du hast den anderen Weg genommen. Was ändert die erste Zahl, was die zweite?'], [Q[1 - i], 'ablesen', 'Das ist die andere Zahl. Schau noch einmal, welche gefragt ist.']], schritte: [[`Wie heißt die ${W} Zahl von P am Anfang?`, A[i]], [`Rechne ${A[i]} ${w > 0 ? '+' : '−'} ${Math.abs(w)}.`, Q[i]]] });
      },
      (s, r) => { const T = aus(r, DREI), neg = s > 1 && r() < .5, u = z(r, 2, 5), v = s === 1 ? 0 : z(r, 1, 3), S = neg ? schieb(T, 5, 3) : T, g = neg ? -1 : 1; return { type: 'punkte', q: `Verschiebe das Dreieck ${weg(g * u, g * v)}. Setze die drei neuen Ecken.`, win: [0, 9, 0, 7], poly: S, goal: schieb(S, g * u, g * v), hint: 'Nimm eine Ecke nach der anderen. Jede geht denselben Weg.', why: 'Beim Verschieben wandern alle Ecken gleich weit in dieselbe Richtung. Nur so bleibt die Form gleich und dreht sich nicht.' }; },
      (s, r) => {
        if (s === 3) { let A, B, u, v; do { A = [z(r, 0, 5), z(r, 0, 5)]; B = [z(r, 0, 5), z(r, 0, 5)]; u = z(r, 2, 5); v = z(r, -3, 3); } while (!v || A[1] + v < 0 || B[1] + v < 0 || A[1] + v > 8 || B[1] + v > 8 || (A[0] === B[0] || A[1] === B[1]) || (A[0] + u === B[0] && A[1] + v === B[1])); const i = r() < .5 ? 0 : 1, w = [u, v], x = B[i] + w[i], AA = [A[0] + u, A[1] + v], W = ['erste', 'zweite'][i]; return zahl(`Eine Figur wird verschoben. A(${A[0]} | ${A[1]}) landet bei (${AA[0]} | ${AA[1]}). B(${B[0]} | ${B[1]}) wandert mit. Wie heißt die ${W} Zahl von B danach?`, x, '', 'Welchen Weg ist A gegangen? B geht denselben.', `Von (${A[0]} | ${A[1]}) nach (${AA[0]} | ${AA[1]}) geht A ${weg(u, v)}. Beim Verschieben geht jeder Punkt denselben Weg. Also landet B bei (${B[0] + u} | ${B[1] + v}).`, koord([[...A, 'A'], [...B, 'B'], [...AA, 'neu']]), { fallen: [[AA[i], 'begriff', 'Dort ist A gelandet. B startet an einer anderen Stelle.'], [B[i] - w[i], 'vorzeichen', 'Richtig weit, aber in die falsche Richtung. In welche Richtung ging A?'], [B[i], 'schritt', 'Da liegt B vorher. Es wandert genauso weit wie A.'], [B[1 - i] + w[1 - i], 'ablesen', 'Das ist die andere Zahl. Schau noch einmal, welche gefragt ist.']], schritte: [[`Um wie viele Kästchen hat sich bei A die ${W} Zahl geändert?`, Math.abs(w[i])], [`Rechne ${B[i]} ${w[i] > 0 ? '+' : '−'} ${Math.abs(w[i])}.`, x]] }); }
        const b = z(r, 1, 3), l = z(r, 1, 3), u = b + l, h = z(r, 1, 3), v = s === 1 ? 0 : z(r, 1, 2), F = [[1, 1], [1 + b, 1], [1 + b, 1 + h], [1, 1 + h]].map((p, i) => i === 3 ? [1, 2 + h] : p);
        return zahl(`Blau wurde auf Pink verschoben. Wie viele Kästchen nach rechts?`, u, 'Kästchen', 'Such dir eine Ecke. Wo ist dieselbe Ecke in Pink?', `Zähle von einer Ecke zur gleichen Ecke in Pink. Die Lücke allein ist zu wenig: erst ${b} Kästchen Figur, dann ${l} Kästchen Lücke. ${b} + ${l} = ${u} Kästchen nach rechts.`, gitter([[F, 'blau'], [schieb(F, u, v), 'pink'], str([10, -5], [10, -6])]), { fallen: [[l, 'ablesen', 'Das ist die Lücke dazwischen. Zähle von einer Ecke zur gleichen Ecke.'], [u + b, 'ablesen', 'Du hast bis zur hinteren Kante gezählt. Nimm beide Male dieselbe Ecke.'], ...(v ? [[v, 'begriff', 'So weit geht es nach oben. Gefragt ist der Weg nach rechts.'], [u + v, 'begriff', 'Das ist der ganze Weg. Gefragt ist der Teil nach rechts.']] : [[u + 1, 'ablesen', 'Zähle die Kästchen, nicht die Linien.']])], schritte: [['Wie viele Kästchen breit ist die blaue Figur?', b], ['Wie viele Kästchen breit ist die Lücke bis Pink?', l], ['Wie weit ist es also von Ecke zu gleicher Ecke?', u]] });
      }
    ]
  });

  /** Kreis mit Strecken. st: [Winkel, Art 'r' | 'd' | 's' (Sehne), Name] */
  const kreisBild = (st = [], c = 'gelb') => fig([kr(0, 0, 2.7, c), ...st.map(([a, t]) => t === 'r' ? str([0, 0], pol(0, 0, 2.7, a)) : t === 'd' ? str(pol(0, 0, 2.7, a), pol(0, 0, 2.7, a + 180)) : str(pol(0, 0, 2.7, a - 45), pol(0, 0, 2.7, a + 45))), pkt(0, 0)], { lab: st.filter(q => q[2]).map(([a, t, n]) => t === 's' ? [...pol(0, 0, 1.45, a), n] : [...(([x, y]) => [x + .45 * Math.cos((a + 90) * G), y + .45 * Math.sin((a + 90) * G)])(pol(0, 0, 1.5, a)), n]) });
  Fertig('symmetrie.kreis', {
    merk: 'Der Durchmesser geht ganz durch die Mitte. Er ist zweimal der Radius.',
    clip: [
      ['Pizza, 30 cm. Aber was ist da 30 cm?', { k: 'pizza', n: 8, eaten: 0 }],
      ['Von Rand zu Rand, genau durch die Mitte: der Durchmesser.', kreisBild([[0, 'd', '30 cm']])],
      ['Von der Mitte bis zum Rand: der Radius.', kreisBild([[0, 'r', 'Radius']])],
      ['Wie lang ist er bei der 30er Pizza?', kreisBild([[0, 'r', '?']], 'pink'), { frage: ['60 cm', '15 cm'], ok: 1 }],
      ['15 cm! Zwei Radien ergeben einen Durchmesser.', kreisBild([[0, 'r', '15'], [180, 'r', '15']])],
      ['Der Radius ist überall gleich lang. Darum ist der Kreis so schön rund.', kreisBild([[0, 'r'], [60, 'r'], [120, 'r'], [180, 'r'], [240, 'r'], [300, 'r']], 'blau')]
    ],
    zeig: [
      ['Ein Teller hat den Durchmesser 24 cm. Wie groß ist sein Radius?', kreisBild([[0, 'd', '24 cm']])],
      ['Der Durchmesser geht von Rand zu Rand. In der Mitte ist Halbzeit.', kreisBild([[0, 'r', '?'], [180, 'r', '?']])],
      ['Also halbierst du.', big('24 : 2 = 12')],
      ['Der Radius ist 12 cm.', kreisBild([[0, 'r', '12 cm']], 'green')]
    ],
    anders: [
      ['Ein Hund ist an einem Pfahl festgebunden. Die Leine ist 3 m lang.', kreisBild([[30, 'r', '3 m']], 'green')],
      ['Er läuft einmal herum. Es entsteht ein Kreis mit Radius 3 m.', kreisBild([[30, 'r'], [100, 'r'], [170, 'r'], [240, 'r'], [310, 'r']], 'green')],
      ['Von einer Seite zur anderen sind es 3 m und noch einmal 3 m.', big('3 m + 3 m = 6 m')]
    ],
    gen: [
      (s, r) => {
        const vor = r() < .5; if (s < 3) { const R = s === 1 ? z(r, 2, 20) : rund(z(r, 11, 95) / 10 + (r() < .5 ? .05 : 0), 2), D = rund(2 * R, 2), x = vor ? D : R, g = vor ? R : D; return zahl(`Ein Kreis hat den ${vor ? 'Radius' : 'Durchmesser'} ${de(g, 2)} cm. Wie lang ist der ${vor ? 'Durchmesser' : 'Radius'}?`, x, 'cm', vor ? 'Der Durchmesser besteht aus zwei Radien.' : 'Der Radius geht nur bis zur Mitte.', vor ? `Der Durchmesser geht von Rand zu Rand durch die Mitte. Das sind zwei Radien hintereinander: 2 · ${de(R, 2)} = ${de(D, 2)}. Er ist ${de(D, 2)} cm lang.` : `Der Radius geht nur von der Mitte bis zum Rand. Das ist der halbe Durchmesser: ${de(D, 2)} : 2 = ${de(R, 2)}. Er ist ${de(R, 2)} cm lang.`, vor ? kreisBild([[0, 'r', `${de(R, 2)} cm`]]) : kreisBild([[0, 'd', `${de(D, 2)} cm`]]), { fallen: [[vor ? R / 2 : 2 * D, 'operation', vor ? 'Du hast halbiert. Der Durchmesser ist aber länger als der Radius.' : 'Du hast verdoppelt. Der Radius ist aber kürzer als der Durchmesser.'], [g, 'begriff', vor ? 'Das ist der Radius. Der Durchmesser geht ganz von Rand zu Rand.' : 'Das ist der Durchmesser. Der Radius geht nur bis zur Mitte.'], [rund(vor ? 3 * R : D * 3, 2), 'regel', 'Der Durchmesser ist genau zweimal so lang wie der Radius.']].filter(f => Math.abs(f[0] * 1000 - Math.round(f[0] * 1000)) < 1e-6), schritte: [['Wie viele Radien passen in einen Durchmesser?', 2], [vor ? `Rechne 2 · ${de(R, 2)}.` : `Rechne ${de(D, 2)} : 2.`, x]] }); }
        const R = z(r, 3, 12), a = 2 * R; return vor ? zahl(`Ein Kreis passt genau in ein Quadrat mit ${a} cm Seitenlänge. Wie lang ist sein Radius?`, R, 'cm', 'Wie breit ist der Kreis von Rand zu Rand?', `Der Kreis stößt links und rechts ans Quadrat. Sein Durchmesser ist also so lang wie die Seite: ${a} cm. Der Radius ist die Hälfte: ${a} : 2 = ${R}. Das sind ${R} cm.`, fig([[[[-2.7, -2.7], [2.7, -2.7], [2.7, 2.7], [-2.7, 2.7]], 'blau'], kr(0, 0, 2.7, 'gelb'), pkt(0, 0)], { lab: [[0, -3.3, `${a} cm`]] }), { fallen: [[a, 'schritt', 'Das ist der Durchmesser. Gefragt ist der Radius.'], [2 * a, 'operation', 'Der Radius ist kürzer als das Quadrat.'], [R / 2, 'schritt', 'Einmal halbieren reicht.']], schritte: [['Wie lang ist der Durchmesser?', a], ['Wie lang ist der Radius?', R]] })
          : zahl(`Ein Kreis mit dem Radius ${R} cm passt genau in ein Quadrat. Wie groß ist der Umfang vom Quadrat?`, 8 * R, 'cm', 'Wie lang ist eine Seite vom Quadrat?', `Der Kreis stößt links und rechts ans Quadrat. Eine Seite ist also so lang wie der Durchmesser: 2 · ${R} = ${a} cm. Vier Seiten: 4 · ${a} = ${8 * R} cm.`, fig([[[[-2.7, -2.7], [2.7, -2.7], [2.7, 2.7], [-2.7, 2.7]], 'blau'], kr(0, 0, 2.7, 'gelb'), str([0, 0], [2.7, 0]), pkt(0, 0)], { lab: [[1.4, .5, `${R} cm`]] }), { fallen: [[4 * R, 'begriff', 'Du hast mit dem Radius gerechnet. Die Seite ist so lang wie der Durchmesser.'], [a, 'schritt', 'Das ist eine Seite. Ein Quadrat hat vier.'], [2 * a, 'schritt', 'Das sind zwei Seiten. Es fehlen noch zwei.']], schritte: [['Wie lang ist der Durchmesser?', a], ['Wie lang ist eine Seite vom Quadrat?', a], ['Wie groß ist der ganze Umfang?', 8 * R]] });
      },
      (s, r) => {
        const n = z(r, 2, [3, 5, 5][s - 1]), R = z(r, ...[[2, 6], [3, 9], [4, 15]][s - 1]), l = 2 * R * n, d = Math.min(3, 9 / n), reihe = lab => fig(Array.from({ length: n }, (_, i) => kr(i * d, 0, d / 2, i % 2 ? 'pink' : 'gelb')), { lab });
        if (s === 3) return zahl(`${n} gleiche Kreise liegen dicht nebeneinander. Zusammen sind sie ${l} cm lang. Wie lang ist der Radius von einem Kreis?`, R, 'cm', 'Wie breit ist ein einzelner Kreis?', `Jeder Kreis ist einen Durchmesser breit. ${n} Kreise teilen sich die ${l} cm: ${l} : ${n} = ${2 * R}. Der Radius ist die Hälfte davon: ${2 * R} : 2 = ${R} cm.`, reihe([[(n - 1) * d / 2, -d / 2 - .7, `${l} cm`]]), { fallen: [[2 * R, 'schritt', 'Das ist der Durchmesser von einem Kreis. Gefragt ist der Radius.'], [l / 2, 'schritt', `Du hast halbiert. Es sind aber ${n} Kreise.`], [4 * R, 'operation', 'Der Radius ist kürzer als der Durchmesser. Du hast verdoppelt.']], schritte: [[`Wie breit ist ein Kreis? Rechne ${l} : ${n}.`, 2 * R], ['Wie lang ist der Radius?', R]] });
        return zahl(`${n} gleiche Kreise liegen dicht nebeneinander. Jeder hat den Radius ${R} cm. Wie lang ist die ganze Reihe?`, l, 'cm', 'Wie breit ist ein einzelner Kreis?', `Ein Kreis ist einen Durchmesser breit, also zwei Radien: 2 · ${R} = ${2 * R} cm. ${n} Kreise nebeneinander: ${n} · ${2 * R} = ${l} cm.`, reihe([[(n - 1) * d / 2, -d / 2 - .7, '? cm']]), { fallen: [[n * R, 'begriff', 'Du hast mit dem Radius gerechnet. Ein Kreis ist aber einen ganzen Durchmesser breit.'], [2 * R, 'schritt', 'Das ist erst ein Kreis. Es liegen mehrere nebeneinander.'], [2 * R + n, 'operation', 'Alle Kreise sind gleich breit. Dann nimmst du mal.']], schritte: [['Wie breit ist ein Kreis?', 2 * R], [`Wie lang sind ${n} Kreise?`, l]] });
      },
      (s, r) => {
        const [A, C, D] = mische(r, ['a', 'b', 'c']), w = 15 * z(r, 0, 11), was = s === 1 ? 'd' : aus(r, ['d', 'r']), namen = { r: A, d: C, s: D }, W = was === 'd' ? 'Durchmesser' : 'Radius';
        const satz = { r: 'Diese Strecke hört in der Mitte auf.', d: 'Diese Strecke geht von Rand zu Rand.', s: 'Diese Strecke geht nicht durch die Mitte.' }, g = z(r, 0, 1) * 180;
        const Q = s === 3 ? `Welche Strecke ist ${was === 'd' ? 'doppelt so lang wie der Radius' : 'halb so lang wie der Durchmesser'}?` : `Welche Strecke ist der ${W}?`;
        return wahl(r, Q, `Strecke ${namen[was]}`, Object.keys(namen).filter(k => k !== was).map(k => [`Strecke ${namen[k]}`, 'begriff', satz[k]]), was === 'd' ? 'Such die Strecke, die durch die Mitte geht und zweimal den Rand trifft.' : 'Such die Strecke von der Mitte bis zum Rand.', (s === 3 ? (was === 'd' ? 'Doppelt so lang wie der Radius ist der Durchmesser. ' : 'Halb so lang wie der Durchmesser ist der Radius. ') : '') + (was === 'd' ? `Der Durchmesser geht von Rand zu Rand, genau durch die Mitte. Das ist Strecke ${C}. Strecke ${D} geht an der Mitte vorbei.` : `Der Radius geht von der Mitte bis zum Rand. Das ist Strecke ${A}. Strecke ${C} geht weiter bis zum anderen Rand.`), kreisBild([[w, 'd', C], [w + 65 + g, 'r', A], [w + 270 - g, 's', D]].map(([a, t, n]) => t === 'd' ? [a + (g ? 0 : 180), t, n] : [a, t, n]), aus(r, ['gelb', 'blau', 'green'])));
      }
    ]
  });

  const senkBild = (T = {}, p) => fig([str([-3, 0], [3, 0]), ...(p ? [str([-3, 0], [0, p]), str([3, 0], [0, p]), pkt(0, p, 'gelb')] : []), pkt(-3, 0, 'blau'), pkt(3, 0, 'blau')], { dash: T.ohne ? [] : [[[0, T.u ? -.4 : -1], [0, 3.6]]], lab: [[-3.5, -.1, 'A'], [3.5, -.1, 'B'], ...(p ? [[.5, p + .4, 'P']] : []), ...(T.l ? [[-2.3, p / 2 + .4, T.l]] : []), ...(T.r ? [[2.3, p / 2 + .4, T.r]] : []), ...(T.u ? [[0, -.9, T.u]] : [])] });
  const halbBild = (a, T = {}, linie = true) => fig([sek(0, 0, 1.5, 0, a / 2, 'pink'), sek(0, 0, 1.5, a / 2, a, T.zwei === false ? 'pink' : 'gelb'), str([0, 0], [4.6, 0]), str([0, 0], pol(0, 0, 4.6, a))], { dash: linie ? [[[0, 0], pol(0, 0, 4.6, a / 2)]] : [], lab: [...(T.u ? [[...pol(0, 0, 2.4, a / 4), T.u]] : []), ...(T.o ? [[...pol(0, 0, 2.4, a * 3 / 4), T.o]] : []), ...(T.g ? [[...pol(0, 0, 2.3, a / 2), T.g]] : [])] });
  const zirkel = (x, R, a, b) => Array.from({ length: 14 }, (_, i) => [pol(x, 0, R, a + (b - a) * i / 14), pol(x, 0, R, a + (b - a) * (i + .6) / 14)]);
  const MS = 'Mittelsenkrechte', WH = 'Winkelhalbierende', KR = 'Kreis';
  Fertig('symmetrie.mitte', {
    merk: 'Gleich weit von zwei Punkten: Mittelsenkrechte. Von zwei Schenkeln: Winkelhalbierende.',
    clip: [
      ['Wo ist es zu A und zu B gleich weit?', senkBild({ ohne: 1 })],
      ['In der Mitte. Aber es gibt noch mehr Stellen.', fig([str([-3, 0], [3, 0]), pkt(-3, 0, 'blau'), pkt(3, 0, 'blau'), pkt(0, 0)], { lab: [[-3.5, -.1, 'A'], [3.5, -.1, 'B']] })],
      ['Geh von der Mitte senkrecht hoch zu P. Ist es von dort gleich weit?', senkBild({}, 2.6), { frage: ['ja', 'nein'], ok: 0 }],
      ['Ja. Falte an der roten Linie: A landet auf B. Beide Wege sind gleich.', senkBild({ l: '4', r: '4' }, 2.6)],
      ['Diese Linie geht senkrecht durch die Mitte: die Mittelsenkrechte.', senkBild()],
      ['Gleich weit von zwei Schenkeln? Falte sie aufeinander: Winkelhalbierende.', halbBild(60, { u: '30°', o: '30°' })],
      ['Zwei Punkte: Mittelsenkrechte. Zwei Schenkel: Winkelhalbierende.', tab(['zwei Punkte', 'Mittelsenkrechte'], ['zwei Schenkel', 'Winkelhalbierende'])]
    ],
    zeig: [
      ['Zeichne die Mittelsenkrechte von A und B.', senkBild({ ohne: 1 })],
      ['Stich den Zirkel in A. Nimm mehr als die halbe Strecke. Zieh einen Bogen.', fig([str([-3, 0], [3, 0]), pkt(-3, 0, 'blau'), pkt(3, 0, 'blau')], { dash: zirkel(-3, 4, -55, 55), lab: [[-3.5, -.1, 'A'], [3.5, -.1, 'B']] })],
      ['Stich in B, mit derselben Weite. Jede Kreuzung ist von A und B gleich weit weg.', fig([str([-3, 0], [3, 0]), pkt(-3, 0, 'blau'), pkt(3, 0, 'blau'), pkt(0, 2.646), pkt(0, -2.646)], { dash: [...zirkel(-3, 4, -55, 55), ...zirkel(3, 4, 125, 235)], lab: [[-3.5, -.1, 'A'], [3.5, -.1, 'B']] })],
      ['Verbinde die beiden Kreuzungen. Das ist die Mittelsenkrechte.', fig([str([-3, 0], [3, 0]), str([0, -3.4], [0, 3.4]), pkt(-3, 0, 'blau'), pkt(3, 0, 'blau'), pkt(0, 2.646), pkt(0, -2.646)], { lab: [[-3.5, -.1, 'A'], [3.5, -.1, 'B']] })]
    ],
    anders: [
      ['Ohne Zirkel: Male A und B auf ein Blatt.', senkBild({ ohne: 1 })],
      ['Falte so, dass A genau auf B liegt. Der Knick ist die Mittelsenkrechte.', senkBild()],
      ['Beim Winkel faltest du eine Seite auf die andere. Der Knick halbiert ihn.', halbBild(70)]
    ],
    gen: [
      (s, r) => {
        const h = z(r, 2, 8), a = h + z(r, 1, 6);
        if (s === 1) { const m = r() < .5; return m ? zahl(`P liegt auf der Mittelsenkrechten von A und B. Von P bis A sind es ${a} cm. Wie weit ist es von P bis B?`, a, 'cm', 'Falte an der roten Linie. Worauf landet A?', `Auf der Mittelsenkrechten ist jeder Punkt gleich weit von A und B entfernt. Falte an der Linie: A landet auf B. Also sind es auch bis B ${a} cm.`, senkBild({ l: `${a} cm`, r: '?' }, 2.6), { fallen: [[2 * a, 'begriff', 'Das wären beide Wege zusammen. Gefragt ist der Weg zu B.'], [a / 2, 'begriff', 'Hier wird nichts halbiert. Vergleiche die beiden Wege.']], schritte: [[`Falte an der roten Linie: A landet auf B. Wie lang ist also der Weg von P zu B?`, a]] }) : zahl(`Die Strecke von A nach B ist ${2 * a} cm lang. Wie weit ist es von A bis zur Mittelsenkrechten?`, a, 'cm', 'Die Mittelsenkrechte geht genau durch die Mitte.', `Die Mittelsenkrechte trifft die Strecke genau in der Mitte. Von A bis dorthin ist es die halbe Strecke: ${2 * a} : 2 = ${a}. Das sind ${a} cm.`, senkBild({ u: `${2 * a} cm` }), { fallen: [[2 * a, 'ablesen', 'Das ist die ganze Strecke. Die rote Linie liegt in der Mitte.'], [4 * a, 'operation', 'Du hast verdoppelt. Bis zur Mitte ist es kürzer.']], schritte: [['In wie viele gleiche Teile wird die Strecke geteilt?', 2], [`Rechne ${2 * a} : 2.`, a]] }); }
        const c = 2 * h, U = 2 * a + c, hoch = nah(Math.min(3.2, Math.max(1.5, 3 * Math.sqrt(a * a - h * h) / h)));
        if (s === 2) return zahl(`P liegt auf der Mittelsenkrechten von A und B. AP ist ${a} cm lang, AB ist ${c} cm lang. Wie groß ist der Umfang vom Dreieck ABP?`, U, 'cm', 'Wie lang ist der Weg von P zu B? Falte in Gedanken.', `P liegt auf der Mittelsenkrechten. Darum ist BP so lang wie AP, also ${a} cm. Umfang heißt alle drei Seiten: ${a} + ${a} + ${c} = ${U}. Das sind ${U} cm.`, senkBild({ l: `${a} cm`, u: `${c} cm` }, hoch), { fallen: [[a + c, 'schritt', 'Eine Seite fehlt noch: der Weg von P zu B.'], [2 * a, 'schritt', 'Die Seite von A nach B fehlt noch.'], [a + 2 * c, 'begriff', 'Gleich lang sind die beiden Wege zu P. Die Strecke unten gibt es einmal.'], [a * c, 'operation', 'Für den Umfang zählst du die Seiten zusammen.']], schritte: [['Wie lang ist der Weg von P zu B?', a], ['Wie groß ist der ganze Umfang?', U]] });
        return zahl(`P liegt auf der Mittelsenkrechten von A und B. AB ist ${c} cm lang, der Umfang vom Dreieck ABP ist ${U} cm. Wie lang ist AP?`, a, 'cm', 'Zwei Seiten sind gleich lang. Zieh zuerst die dritte ab.', `Zieh AB vom Umfang ab: ${U} − ${c} = ${2 * a}. Das bleibt für AP und BP. Beide sind gleich lang, weil P auf der Mittelsenkrechten liegt: ${2 * a} : 2 = ${a} cm.`, senkBild({ l: '?', u: `${c} cm` }, hoch), { fallen: [[2 * a, 'schritt', 'Das sind beide Wege zu P zusammen. Gefragt ist einer.'], [U / 2, 'schritt', 'Zieh zuerst die Strecke von A nach B ab.'], [U - 2 * c, 'begriff', 'Die Strecke von A nach B gibt es einmal. Gleich lang sind die Wege zu P.'], [h, 'begriff', 'Das ist die halbe Strecke unten. Gefragt ist der schräge Weg.']], schritte: [['Wie lang sind beide Wege zu P zusammen?', 2 * a], ['Wie lang ist einer davon?', a]] });
      },
      (s, r) => {
        if (s === 3) { const h = z(r, 25, 75), n = 180 - 2 * h, x = n + h; return zahl(`Die rote Linie halbiert den Winkel bei Pink und Gelb. Einer der beiden Teile hat ${h}°. Wie viel fehlt vom ganzen Winkel bis 180°?`, n, '°', 'Wie groß ist der ganze Winkel, also Pink und Gelb zusammen?', `Die Linie halbiert den Winkel. Beide Teile haben also ${h}°, der ganze Winkel 2 · ${h}° = ${2 * h}°. Bis 180° fehlen: 180° − ${2 * h}° = ${n}°.`, halbBild(2 * h, { u: `${h}°` }), { fallen: [[180 - h, 'schritt', 'Du hast mit dem halben Winkel gerechnet. Der ganze ist doppelt so groß.'], [2 * h, 'schritt', 'Das ist der ganze Winkel. Gefragt ist, was bis 180° fehlt.'], [360 - 2 * h, 'ablesen', 'Gefragt ist, was bis 180° fehlt, nicht bis 360°.']], schritte: [['Wie groß ist der ganze Winkel?', 2 * h], ['Wie viel fehlt bis 180°?', n]] }); }
        const h = s === 1 ? 5 * z(r, 4, 16) : z(r, 21, 79), vor = s === 1 ? true : r() < .5, H = vor && s === 2 && r() < .5 ? h + .5 : h, g = 2 * H;
        return vor ? zahl(`Die rote Linie halbiert den Winkel von ${de(g)}°. Wie groß ist jeder Teil?`, H, '°', 'Halbieren heißt: zwei gleich große Teile.', `Die Winkelhalbierende teilt den Winkel in zwei gleich große Teile. Jeder bekommt die Hälfte: ${de(g)}° : 2 = ${de(H)}°.`, halbBild(g, { u: '?', o: '?' }), { fallen: [[g, 'ablesen', 'Das ist der ganze Winkel. Gefragt ist ein Teil.'], [2 * g, 'operation', 'Du hast verdoppelt. Ein Teil ist aber kleiner als der ganze Winkel.'], [Math.abs(180 - g), 'begriff', 'Hier geht es nicht um 180°. Teile den Winkel in zwei gleiche Teile.']], schritte: [['In wie viele gleiche Teile wird der Winkel geteilt?', 2], [`Rechne ${de(g)} : 2.`, H]] })
          : zahl(`Die rote Linie halbiert einen Winkel. Ein Teil hat ${h}°. Wie groß ist der ganze Winkel?`, g, '°', 'Der andere Teil ist genauso groß.', `Die rote Linie teilt den Winkel in zwei gleich große Teile. Jeder hat ${h}°. Der ganze Winkel ist beides zusammen: 2 · ${h}° = ${g}°.`, halbBild(g, { u: `${h}°` }), { fallen: [[h, 'schritt', 'Das ist ein Teil. Der zweite kommt noch dazu.'], [h / 2, 'operation', 'Du hast halbiert. Der ganze Winkel ist aber größer als ein Teil.'], [180 - h, 'begriff', 'Hier geht es nicht um 180°. Wie groß ist der zweite Teil?']], schritte: [['Wie groß ist der andere Teil?', h], ['Wie groß ist der ganze Winkel?', g]] });
      },
      (s, r) => {
        if (r() < .3) {
          if (s === 1) { const x = 5 * z(r, 34, 46), y = 5 * z(r, 25, 31), R = 20 * z(r, 3, 5); return { type: 'ort', q: `Finde drei Stellen, die genau ${de(R / 40)} cm von A weg sind.`, k: 'kreis', r: R, pts: [[x, y]], solution: [[x + R, y], [x, y - R], [x - R, y]], hint: 'Geh im Bogen um A herum.', why: 'Alle Punkte mit demselben Abstand zu A liegen auf einem Kreis um A. Der Abstand ist sein Radius.' }; }
          if (s === 2) { const x = 10 * z(r, 7, 11), X = 400 - x + 10 * z(r, -2, 2), y = 10 * z(r, 12, 16), m = (x + X) / 2; return { type: 'ort', q: 'Finde drei Stellen, die von A und B gleich weit weg sind.', k: 'mitte', pts: [[x, y], [X, y]], solution: [[m, y], [m, y - 60], [m, y + 60]], hint: 'Starte genau in der Mitte zwischen A und B.', why: 'Gleich weit von A und B ist man nur auf der Mittelsenkrechten. Sie geht senkrecht durch die Mitte zwischen A und B.' }; }
          const w = 5 * z(r, 8, 14), S = [50, 235], p = (R, g) => [+(S[0] + R * Math.cos(g * G)).toFixed(1), +(S[1] - R * Math.sin(g * G)).toFixed(1)]; return { type: 'ort', q: 'Finde drei Stellen, die von beiden Schenkeln gleich weit weg sind.', k: 'winkel', pts: [S, p(320, 0), p(210, w)], solution: [p(80, w / 2), p(150, w / 2), p(220, w / 2)], hint: 'Bleib genau in der Mitte vom Winkel.', why: 'Gleich weit von beiden Schenkeln ist man nur auf der Winkelhalbierenden. Sie läuft genau in der Mitte vom Winkel.' };
        }
        const SATZ = { [MS]: 'Diese Linie gehört zu zwei Punkten. Sind hier zwei Punkte gegeben?', [WH]: 'Diese Linie gehört zu zwei Schenkeln. Gibt es hier einen Winkel?', [KR]: 'Beim Kreis geht es um einen Punkt und einen festen Abstand. Ist das hier gegeben?' };
        const [q, a, b, w] = aus(r, [[
          ['Ein Brunnen soll von zwei Häusern A und B gleich weit weg sein.', MS, 0], ['Eine Ziege ist mit 4 m Leine angebunden. Wo ist der Rand ihrer Wiese?', KR, 0], ['Du schneidest ein Tortenstück in zwei gleiche schmale Stücke.', WH, 0], ['Zwei Kinder A und B wollen gleich weit bis zum Treffpunkt laufen.', MS, 0], ['Ein Rasensprenger spritzt 5 m weit. Wo hört der nasse Rasen auf?', KR, 0]
        ], [
          ['Zwei Straßen kreuzen sich. Eine Lampe soll von beiden gleich weit weg sein.', WH, 0], ['Eine Haltestelle soll von zwei Schulen gleich weit weg sein.', MS, 0], ['Ein Funkmast reicht 10 km weit. Wo endet der Empfang?', KR, 0], ['Zwei Wände bilden eine Ecke. Der Ball rollt genau in der Mitte dazwischen.', WH, 0], ['Zwei Inseln A und B. Ein Schiff fährt immer gleich weit von beiden.', MS, 0]
        ], [
          ['Der Schatz liegt gleich weit von Eiche und Brunnen, und 20 m vom Zelt.', `${MS} und ${KR}`, `${WH} und ${KR}`, `Zwei ${MS}n`], ['Ein Baum: gleich weit von zwei Zäunen einer Ecke, und 6 m vom Haus.', `${WH} und ${KR}`, `${MS} und ${KR}`, `Zwei ${KR}e`], ['Ein Punkt soll 3 cm von A und 4 cm von B entfernt sein.', `Zwei ${KR}e`, `${MS} und ${KR}`, `Zwei ${MS}n`], ['Ein Punkt soll von A, B und C gleich weit weg sein.', `Zwei ${MS}n`, `Zwei ${KR}e`, `${WH} und ${KR}`]
        ]][s - 1]);
        const f = s < 3 ? [MS, WH, KR].filter(x => x !== a).map(x => [x, 'begriff', SATZ[x]]) : [[b, 'begriff', 'Lies beide Bedingungen einzeln. Geht es um Punkte, um Schenkel oder um einen festen Abstand?'], [w, 'begriff', 'Prüfe jede Bedingung für sich. Welche Linie gehört zu ihr?']];
        return wahl(r, `${q} Was hilft dir beim Zeichnen?`, a, f, 'Zwei Punkte? Zwei Schenkel? Oder ein Punkt mit festem Abstand?', s === 3 ? { [`${MS} und ${KR}`]: 'Gleich weit von zwei Punkten: Das ist die Mittelsenkrechte. Fester Abstand von einem Punkt: Das ist ein Kreis. Wo sich beide treffen, passt beides.', [`${WH} und ${KR}`]: 'Gleich weit von zwei Schenkeln: Das ist die Winkelhalbierende. Fester Abstand von einem Punkt: Das ist ein Kreis. Wo sich beide treffen, passt beides.', [`Zwei ${KR}e`]: 'Jeder feste Abstand ergibt einen Kreis: einer um A, einer um B. Wo sich die zwei Kreise treffen, stimmen beide Abstände.', [`Zwei ${MS}n`]: 'Gleich weit von A und B: eine Mittelsenkrechte. Gleich weit von B und C: noch eine. Wo sie sich treffen, ist es zu allen drei gleich weit.' }[a] : { [MS]: 'Hier gibt es zwei Punkte. Gleich weit von beiden ist man nur auf der Mittelsenkrechten. Sie geht senkrecht durch die Mitte dazwischen.', [WH]: 'Hier treffen sich zwei Linien und bilden einen Winkel. Genau in der Mitte dazwischen läuft die Winkelhalbierende. Dort ist es zu beiden Seiten gleich weit.', [KR]: 'Hier gibt es einen Punkt und einen festen Abstand. Alle Stellen, die genau so weit weg sind, bilden einen Kreis um den Punkt.' }[a], big(['Punkte?', 'Winkel?', 'Abstand?']));
      }
    ]
  });
})();
