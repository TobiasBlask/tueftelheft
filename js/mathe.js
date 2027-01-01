// Reine Mathematik für die neuen Bausteine, ohne Oberfläche und in Node testbar.
(() => {
  const FN = {
    lin: (x, p) => p.m * x + p.b,
    par: (x, p) => p.a * (x - p.d) ** 2 + p.e,
    fac: (x, p) => p.a * (x - p.m) * (x - p.n),
    exp: (x, p) => p.a * p.b ** x + (p.c || 0),
    sin: (x, p) => p.a * Math.sin(p.b * (x - p.c)) + p.d,
    inv: (x, p) => p.a / x
  };
  const de = (n, d = 2) => String(+n.toFixed(d)).replace('-', '−').replace('.', ',');
  const plus = n => !n ? '' : n > 0 ? ` + ${de(n)}` : ` − ${de(-n)}`;
  const shift = (v, n) => !n ? v : `(${v}${plus(-n)})`;
  const coef = (a, dot = '') => a === 1 ? '' : a === -1 ? '−' : de(a) + dot;
  const EQ = {
    lin: p => `y = ${p.m ? coef(p.m) + 'x' + plus(p.b) : de(p.b)}`,
    par: p => `y = ${p.a ? coef(p.a, ' · ') + shift('x', p.d) + '²' + plus(p.e) : de(p.e)}`,
    fac: p => `y = ${coef(p.a, ' · ')}${p.m ? shift('x', p.m) : 'x'} · ${p.n ? shift('x', p.n) : 'x'}`,
    exp: p => `y = ${coef(p.a, ' · ')}${de(p.b)}ˣ${plus(p.c || 0)}`,
    sin: p => { const sh = p.c ? shift('x', p.c) : 'x'; return `y = ${coef(p.a, ' · ')}sin(${p.b === 1 ? sh.replace(/^\(|\)$/g, '') : de(p.b) + ' · ' + sh})${plus(p.d)}`; },
    inv: p => `y = ${de(p.a)} : x`
  };

  // Zwei Funktionen sind gleich, wenn sie im ganzen Fenster dieselben Werte haben (so gilt auch m ↔ n in der faktorisierten Form).
  function sameGraph(f, p, q, [x0, x1]) {
    for (let i = 0; i <= 40; i++) { const x = x0 + (x1 - x0) * (i + .37) / 41; if (Math.abs(FN[f](x, p) - FN[f](x, q)) > 1e-6) return false; }
    return true;
  }
  const sse = (pts, p) => pts.reduce((s, [x, y]) => s + (y - p.m * x - p.b) ** 2, 0);
  function regression(pts) {
    const n = pts.length, mx = pts.reduce((s, p) => s + p[0], 0) / n, my = pts.reduce((s, p) => s + p[1], 0) / n;
    const m = pts.reduce((s, [x, y]) => s + (x - mx) * (y - my), 0) / pts.reduce((s, [x]) => s + (x - mx) ** 2, 0);
    return { m, b: my - m * mx };
  }

  // Würfelnetz: Der Würfel rollt über das Netz. Jede Seite muss genau einmal unten liegen.
  function isCubeNet(cells) {
    if (cells.length !== 6) return false;
    const key = c => c.join(), all = new Set(cells.map(key)), seen = new Map();
    const go = (x, y, [t, b, n, s, e, w]) => {
      if (!all.has(key([x, y])) || seen.has(key([x, y]))) return;
      seen.set(key([x, y]), b);
      go(x + 1, y, [w, e, n, s, t, b]); go(x - 1, y, [e, w, n, s, b, t]);
      go(x, y - 1, [s, n, t, b, e, w]); go(x, y + 1, [n, s, b, t, e, w]);
    };
    go(...cells[0], [0, 1, 2, 3, 4, 5]);
    return seen.size === 6 && new Set(seen.values()).size === 6;
  }

  // „3/4“, „1 1/2“, „0,75“, „75 %“
  function parseValue(text) {
    const t = String(text).trim().replace(/[−–]/g, '-').replace(/,/g, '.').replace(/\s*%$/, '%');
    let m = t.match(/^(-?)(?:(\d+)\s+)?(\d+)\s*[/:]\s*(\d+)$/);
    if (m) return +m[4] ? (m[1] ? -1 : 1) * ((+m[2] || 0) + m[3] / m[4]) : null;
    m = t.match(/^(-?\s*\d+(?:\.\d+)?)(%?)$/);
    return m ? Number(m[1].replace(/\s/g, '')) / (m[2] ? 100 : 1) : null;
  }
  const near = (a, b, tol = 0) => a !== null && Math.abs(a - b) <= tol + 1e-9;

  // Ortslinien: Wie weit ist Punkt P von der gesuchten Eigenschaft entfernt? (Pixel oder Grad)
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const angleAt = (p, a, b) => { const u = Math.atan2(a[1] - p[1], a[0] - p[0]), v = Math.atan2(b[1] - p[1], b[0] - p[0]); let d = Math.abs(u - v) * 180 / Math.PI; return d > 180 ? 360 - d : d; };
  const lineDist = (p, a, b) => Math.abs((b[0] - a[0]) * (a[1] - p[1]) - (a[0] - p[0]) * (b[1] - a[1])) / dist(a, b);
  // Abstand zum Strahl von a durch b: hinter a zählt der Abstand zu a
  const rayDist = (p, a, b) => (p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1]) < 0 ? dist(p, a) : lineDist(p, a, b);
  const LOCUS = {
    kreis: (p, o) => dist(p, o.pts[0]) - o.r,
    mitte: (p, o) => dist(p, o.pts[0]) - dist(p, o.pts[1]),
    thales: (p, o) => 2 * (angleAt(p, o.pts[0], o.pts[1]) - 90),
    winkel: (p, o) => rayDist(p, o.pts[0], o.pts[1]) - rayDist(p, o.pts[0], o.pts[2]),
    umkreis: (p, o) => { const d = o.pts.map(q => dist(p, q)); return Math.max(...d) - Math.min(...d); },
    parabel: (p, o) => dist(p, o.pts[0]) - Math.abs(o.leit - p[1])
  };

  globalThis.Mathe = { FN, EQ, de, plus, sameGraph, sse, regression, isCubeNet, parseValue, near, dist, angleAt, lineDist, rayDist, LOCUS };
})();
