// Labor: Koordinatensystem, Körper, Schieberegler-Experimente und weitere Aufgabentypen.
(() => {
  const { W, P, fmt, on, minus, HEX, INK, picture, calm } = Widgets;
  const M = Mathe, { FN, EQ, de } = M;
  const LINE = '#c5d0ec', TINT = { pink: '#ffdce8', blau: '#d5e7ff', gelb: '#fff0c2', green: '#d2f3e2' }, ROT = '#d92d3a';
  let uid = 0;
  const f1 = v => v.toFixed(1);
  const path = (pts, close) => 'M' + pts.map(p => p.map(f1).join(' ')).join('L') + (close ? 'Z' : '');
  const txt = (x, y, t, o = '') => `<text x="${f1(x)}" y="${f1(y)}" fill="${INK}" ${o}>${t}</text>`;
  const svg = (w, h, inner, label = '', cls = 'scene') => `<svg class="${cls}" viewBox="0 0 ${w} ${h}" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}>${inner}</svg>`;
  const at = (e, el) => { const s = el.querySelector('svg'), p = new DOMPoint(e.clientX, e.clientY).matrixTransform(s.getScreenCTM().inverse()); return [p.x, p.y]; };
  function drag(box, start, move, end) {
    let live = false;
    box.style.touchAction = 'none';
    box.addEventListener('pointerdown', e => { if (start && start(e) === false) return; live = true; box.setPointerCapture(e.pointerId); move(e); });
    box.addEventListener('pointermove', e => live && move(e));
    ['pointerup', 'pointercancel'].forEach(k => box.addEventListener(k, () => { if (live) { live = false; end && end(); } }));
  }
  const shuffle = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

  // ---------- Koordinatensystem ----------
  const PI_TXT = k => { const n = Math.round(k), s = n < 0 ? '−' : '', a = Math.abs(n); return !n ? '0' : a % 2 ? `${s}${a === 1 ? '' : a}π/2` : `${s}${a === 2 ? '' : a / 2}π`; };
  function plane(win, o = {}) {
    const [x0, x1, y0, y1, xs = 1, ys = 1] = win, free = o.pi || win.length > 4;
    let w = 440, h = free ? 300 : 440 * (y1 - y0) / (x1 - x0);
    if (h > 400) { w *= 400 / h; h = 400; }
    const sx = x => (x - x0) / (x1 - x0) * w, sy = y => h - (y - y0) / (y1 - y0) * h, id = 'c' + uid++;
    const xstep = o.pi ? Math.PI / 2 : xs, ax = Math.max(0, Math.min(h, sy(0))), ay = Math.max(0, Math.min(w, sx(0)));
    let g = '', n = '';
    for (let i = Math.ceil(x0 / xstep - 1e-9); i * xstep <= x1 + 1e-9; i++) {
      const X = sx(i * xstep); g += `M${f1(X)} 0V${f1(h)}`;
      if (i) n += txt(X, Math.min(ax + 19, h + 17), o.pi ? PI_TXT(i) : de(i * xs), 'class="tk"');
    }
    for (let i = Math.ceil(y0 / ys - 1e-9); i * ys <= y1 + 1e-9; i++) { const Y = sy(i * ys); g += `M0 ${f1(Y)}H${f1(w)}`; if (i) n += txt(ay - 8, Y + 5, de(i * ys), 'class="tk e"'); }
    const curve = (f, p, c = HEX.blau, dash = false) => {
      let d = '', pen = false;
      for (let i = 0; i <= 240; i++) {
        const x = x0 + (x1 - x0) * i / 240, y = FN[f](x, p);
        if (!Number.isFinite(y) || Math.abs(y) > 1e4) { pen = false; continue; }
        d += `${pen ? 'L' : 'M'}${f1(sx(x))} ${f1(Math.max(-900, Math.min(h + 900, sy(y))))}`; pen = true;
      }
      return `<path d="${d}" fill="none" stroke="${c}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" ${dash ? 'stroke-dasharray="3 11"' : ''}/>`;
    };
    const dot = (x, y, c = HEX.gelb, r = 9, name = '') => `<circle cx="${f1(sx(x))}" cy="${f1(sy(y))}" r="${r}" fill="${c}" stroke="${INK}" stroke-width="3"/>${name ? txt(sx(x) + 14, sy(y) - 12, name, 'style="text-anchor:start"') : ''}`;
    const draw = (inner, label = 'Koordinatensystem') => `<svg class="plane" viewBox="-34 -12 ${f1(w + 48)} ${f1(h + 34)}" style="max-width:${f1(w + 48)}px" role="img" aria-label="${label}"><rect width="${f1(w)}" height="${f1(h)}" fill="#fff"/><path d="${g}" stroke="${LINE}" stroke-width="1.5"/><path d="M0 ${f1(ax)}H${f1(w)}M${f1(ay)} 0V${f1(h)}" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>${n}<clipPath id="${id}"><rect x="-3" y="-3" width="${f1(w + 6)}" height="${f1(h + 6)}"/></clipPath><g clip-path="url(#${id})">${inner}</g></svg>`;
    return { w, h, sx, sy, curve, dot, draw, inv: ([X, Y]) => [x0 + X / w * (x1 - x0), y0 + (h - Y) / h * (y1 - y0)] };
  }
  const bg = (pl, t) => (t.fs || []).map(c => pl.curve(c.f, c.p, HEX[c.c] || HEX.blau, c.dash)).join('') + (t.pts || []).map(([x, y, n]) => pl.dot(x, y, HEX.gelb, 8, n)).join('')
    + (t.poly ? `<path d="${path(t.poly.map(([x, y]) => [pl.sx(x), pl.sy(y)]), true)}" fill="${HEX.pink}" fill-opacity=".25" stroke="${INK}" stroke-width="3"/>` : '')
    // Streckenzug eines Graphen: zart das Ganze, kräftig das Stück, um das es geht
    + [[t.zart, INK, 3, .28], [t.zug, HEX.blau, 5.5, 1]].map(([z, f, b, o]) => z ? `<path d="${path(z.map(([x, y]) => [pl.sx(x), pl.sy(y)]))}" fill="none" stroke="${f}" stroke-width="${b}" stroke-opacity="${o}" stroke-linejoin="round" stroke-linecap="round"/>` : '').join('');

  P.plane = (p, el) => { const pl = plane(p.win, p); el.innerHTML = pl.draw(bg(pl, p), p.label); };

  // Graph mit Reglern auf ein Ziel bringen oder Punkte ausgleichen
  W.graph = (t, el) => {
    let p = { ...t.p }, moved = false;
    const pl = plane(t.win, t);
    el.innerHTML = `<div class="gw"></div><div class="eq"></div><div class="sliders">${t.sl.map(([k, n, a, b, s]) => `<label><span>${n}</span><input type="range" min="${a}" max="${b}" step="${s}" value="${p[k]}" data-k="${k}" aria-label="${n}"><output></output></label>`).join('')}</div>`;
    const draw = () => {
      const res = t.fit ? t.pts.map(([x, y]) => `<path d="M${pl.sx(x)} ${pl.sy(y)}V${pl.sy(FN[t.f](x, p))}" stroke="${HEX.pink}" stroke-width="4"/>`).join('') : '';
      el.querySelector('.gw').innerHTML = pl.draw((t.goal && !t.fit && !t.blind ? pl.curve(t.f, t.goal, HEX.pink, true) : '') + res + pl.curve(t.f, p) + bg(pl, t), 'Koordinatensystem mit verstellbarem Graphen');
      el.querySelector('.eq').textContent = EQ[t.f](p) + (t.fit ? ` · Abweichung ${de(M.sse(t.pts, p), 1)}` : '');
      el.querySelectorAll('input').forEach(i => { i.value = p[i.dataset.k]; i.parentNode.querySelector('output').textContent = de(p[i.dataset.k]); });
    };
    el.addEventListener('input', e => { p[e.target.dataset.k] = +e.target.value; moved = true; draw(); });
    draw();
    return {
      check: () => {
        if (!moved) return { empty: 'Verschiebe die Regler unter dem Graphen.' };
        if (t.fit) { const b = M.sse(t.pts, t.goal); return { ok: M.sse(t.pts, p) <= b * 1.3 + .01, msg: 'Die pinken Abstände können zusammen noch deutlich kleiner werden.' }; }
        if (M.sameGraph(t.f, p, t.goal, t.win)) return { ok: true };
        const bad = t.sl.filter(([k]) => p[k] !== t.goal[k]);
        return { ok: false, msg: `Der Graph passt noch nicht. Achte auf „${bad[0][1]}“.` };
      },
      reveal: () => { p = { ...p, ...t.goal }; moved = true; draw(); }
    };
  };

  // Gerade durch zwei verschiebbare Punkte
  W.gerade = (t, el) => {
    const pl = plane(t.win), [x0, x1, y0, y1] = t.win; let h = t.start || [[-2, 0], [2, 0]], cur = 0, moved = false;
    el.innerHTML = '<div class="gw grab" tabindex="0" role="application" aria-label="Zwei Punkte der Geraden. Leertaste wechselt den Punkt, Pfeiltasten verschieben ihn."></div>';
    const gw = el.firstElementChild, lim = (v, a, b) => Math.max(a, Math.min(b, Math.round(v)));
    const cur2 = () => { const [[a, b], [c, d]] = h, m = (d - b) / (c - a); return { m, b: b - m * a }; };
    const draw = () => { gw.innerHTML = pl.draw(bg(pl, t) + pl.curve('lin', cur2()) + h.map(([x, y], i) => pl.dot(x, y, i === cur ? HEX.gelb : '#fff', 13)).join(''), 'Gerade durch zwei Punkte'); };
    const set = ([x, y]) => { const n = [lim(x, x0, x1), lim(y, y0, y1)]; if (n[0] !== h[1 - cur][0]) { h[cur] = n; moved = true; draw(); } };
    h = h.map(p => [...p]);
    drag(gw, e => { const q = at(e, gw), d = h.map(p => M.dist([pl.sx(p[0]), pl.sy(p[1])], q)); cur = d[0] < d[1] ? 0 : 1; }, e => set(pl.inv(at(e, gw))));
    gw.addEventListener('keydown', e => { const v = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (e.key === ' ') { cur = 1 - cur; draw(); } else if (v) set([h[cur][0] + v[0], h[cur][1] + v[1]]); else return; e.preventDefault(); });
    draw();
    return {
      check: () => {
        if (!moved) return { empty: 'Ziehe an den beiden Punkten.' };
        const c = cur2(), okM = Math.abs(c.m - t.goal.m) < 1e-9, okB = Math.abs(c.b - t.goal.b) < 1e-9;
        return { ok: okM && okB, msg: okM ? 'Die Steigung stimmt. Die Gerade liegt aber zu hoch oder zu tief.' : okB ? 'Der y-Achsenabschnitt stimmt. Die Steigung passt noch nicht.' : 'Die Gerade liegt noch nicht richtig.' };
      },
      reveal: () => { moved = true; const { m, b } = t.goal, xs = []; for (let x = Math.ceil(x0); x <= x1; x++) { const y = m * x + b; if (Math.abs(y - Math.round(y)) < 1e-9 && y >= y0 && y <= y1) xs.push([x, Math.round(y)]); } h = [xs[0], xs[xs.length - 1]]; draw(); }
    };
  };

  // Gitterpunkte antippen
  W.punkte = (t, el) => {
    const pl = plane(t.win); let got = [], cur = [Math.max(0, t.win[0]), Math.max(0, t.win[2])], keys = false;
    const max = t.max || t.goal.length, k = p => p.join();
    el.innerHTML = '<div class="gw tapgrid" tabindex="0" role="application" aria-label="Gitter. Pfeiltasten bewegen die Marke, Leertaste setzt einen Punkt."></div><p class="note"></p>';
    const gw = el.firstElementChild;
    const draw = () => { gw.innerHTML = pl.draw(bg(pl, t) + got.map(([x, y]) => pl.dot(x, y, HEX.pink, 11)).join('') + (keys ? pl.dot(...cur, 'none', 15) : '')); el.querySelector('.note').textContent = got.length ? got.map(([x, y]) => `(${minus(x)} | ${minus(y)})`).join('  ') : 'Tippe auf Kreuzungen im Gitter.'; };
    const tog = p => { const i = got.findIndex(q => k(q) === k(p)); i >= 0 ? got.splice(i, 1) : (got.length >= max && got.shift(), got.push(p)); draw(); };
    gw.addEventListener('click', e => { const [x, y] = pl.inv(at(e, gw)).map(Math.round); if (x >= t.win[0] && x <= t.win[1] && y >= t.win[2] && y <= t.win[3]) tog([x, y]); });
    gw.addEventListener('keydown', e => { const v = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (v) { cur = [Math.max(t.win[0], Math.min(t.win[1], cur[0] + v[0])), Math.max(t.win[2], Math.min(t.win[3], cur[1] + v[1]))]; keys = true; draw(); } else if (e.key === ' ') tog([...cur]); else return; e.preventDefault(); });
    draw();
    return {
      check: () => { if (!got.length) return { empty: 'Tippe auf eine Kreuzung im Gitter.' }; const w = got.find(p => !t.goal.some(q => k(q) === k(p))); return w ? { ok: false, msg: `Der Punkt (${minus(w[0])} | ${minus(w[1])}) gehört nicht dazu.` } : { ok: got.length === t.goal.length, msg: 'Bis hierher richtig. Es fehlt noch etwas.' }; },
      reveal: () => { got = t.goal.map(p => [...p]); draw(); }
    };
  };

  // ---------- Körper ----------
  const ring = (n, r, y, off = 0) => Array.from({ length: n }, (_, i) => { const a = 2 * Math.PI * i / n + off; return [r * Math.cos(a), y, r * Math.sin(a)]; });
  function prism(base, h) { const n = base.length, v = [...base.map(([x, z]) => [x, -h / 2, z]), ...base.map(([x, z]) => [x, h / 2, z])]; return { v, f: [[...Array(n).keys()], [...Array(n).keys()].map(i => i + n), ...base.map((_, i) => [i, (i + 1) % n, (i + 1) % n + n, i + n])] }; }
  const SOLID = {
    quader: (o) => ({ ...prism([[-o.a / 2, -o.c / 2], [o.a / 2, -o.c / 2], [o.a / 2, o.c / 2], [-o.a / 2, o.c / 2]], o.b), grid: o.grid && [o.a, o.b, o.c] }),
    dreiecksprisma: () => prism(ring(3, 1.5, 0, .5).map(p => [p[0], p[2]]), 2.6),
    prisma6: () => prism(ring(6, 1.4, 0).map(p => [p[0], p[2]]), 2.4),
    pyramide: () => ({ v: [[-1.4, -1.2, -1.4], [1.4, -1.2, -1.4], [1.4, -1.2, 1.4], [-1.4, -1.2, 1.4], [0, 1.5, 0]], f: [[0, 1, 2, 3], [0, 1, 4], [1, 2, 4], [2, 3, 4], [3, 0, 4]] }),
    zylinder: () => ({ ...prism(ring(40, 1.3, 0).map(p => [p[0], p[2]]), 2.6), round: true }),
    kegel: () => { const b = ring(40, 1.4, -1.2); return { v: [...b, [0, 1.5, 0]], f: [[...b.keys()], ...b.map((_, i) => [i, (i + 1) % 40, 40])], round: true }; }
  };
  const mix = (hex, k) => { const n = parseInt(hex.slice(1), 16), c = [n >> 16, n >> 8 & 255, n & 255].map(v => Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k))); return `rgb(${c})`; };
  function solidSvg(s, o, yaw, pitch = .42, color = HEX.blau) {
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    if (s === 'kugel') {
      const ell = Math.abs(Math.sin(pitch)) * 92;
      return svg(300, 230, `<circle cx="150" cy="115" r="92" fill="${mix(color, .35)}" stroke="${INK}" stroke-width="4"/><ellipse cx="150" cy="115" rx="92" ry="${f1(ell)}" fill="none" stroke="${INK}" stroke-width="2.5" stroke-dasharray="6 7" opacity=".6"/><path d="M58 115A92 ${f1(ell)} 0 0 0 242 115" fill="none" stroke="${INK}" stroke-width="3"/>${o.cap ? '' : `<path d="M150 115h92" stroke="${HEX.pink}" stroke-width="5"/><circle cx="150" cy="115" r="5" fill="${INK}"/>${txt(196, 106, 'r')}`}`, 'Kugel');
    }
    const b = SOLID[s](o), R = Math.max(...b.v.map(v => Math.hypot(...v))), k = 104 / R;
    const rot = ([x, y, z]) => { const a = x * cy + z * sy, c = -x * sy + z * cy; return [a, y * cp - c * sp, y * sp + c * cp]; };
    const q = b.v.map(rot), S = ([x, y]) => [150 + x * k, 115 - y * k];
    const F = b.f.map((f, fi) => {
      const [A, B, C] = f.map(i => q[i]), u = B.map((v, i) => v - A[i]), w = C.map((v, i) => v - B[i]);
      let n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
      const mid = [0, 1, 2].map(i => f.reduce((s, j) => s + q[j][i], 0) / f.length), l = Math.hypot(...n) || 1;
      if (n[0] * mid[0] + n[1] * mid[1] + n[2] * mid[2] < 0) n = n.map(v => -v);
      n = n.map(v => v / l);
      return { f, vis: n[2] > 1e-6, light: .22 + .4 * n[1] + .18 * n[0], cap: f.length > 4 || !b.round, fi };
    });
    let out = F.filter(f => f.vis).map(f => { const c = mix(color, Math.max(-.25, Math.min(.72, f.light + .12))); return `<path d="${path(f.f.map(i => S(q[i])), true)}" fill="${c}" ${b.round ? `stroke="${c}" stroke-width="1"` : ''}/>`; }).join('');
    if (b.grid) for (const f of F.filter(f => f.vis)) {
      const [p0, p1, p2, p3] = f.f.map(i => b.v[i]), len = (a, c) => Math.round(Math.hypot(...a.map((v, i) => v - c[i]))), mixp = (a, c, t) => a.map((v, i) => v + (c[i] - v) * t);
      const nu = len(p0, p1), nv = len(p1, p2); let d = '';
      for (let i = 1; i < nu; i++) d += path([S(rot(mixp(p0, p1, i / nu))), S(rot(mixp(p3, p2, i / nu)))]);
      for (let i = 1; i < nv; i++) d += path([S(rot(mixp(p1, p2, i / nv))), S(rot(mixp(p0, p3, i / nv)))]);
      out += `<path d="${d}" stroke="${INK}" stroke-width="1.6" fill="none" opacity=".7"/>`;
    }
    const edges = new Map();
    F.forEach(f => f.f.forEach((a, i) => { const c = f.f[(i + 1) % f.f.length], key = Math.min(a, c) + '-' + Math.max(a, c); edges.set(key, [...(edges.get(key) || []), f]); }));
    let hid = '', vis = '';
    for (const [key, [f, g]] of edges) {
      const [a, c] = key.split('-').map(Number), seg = path([S(q[a]), S(q[c])]), hard = !b.round || f.cap || g.cap;
      if (f.vis !== g.vis || (hard && f.vis)) vis += seg; else if (hard) hid += seg;
    }
    return svg(300, 230, `${out}<path d="${hid}" fill="none" stroke="${INK}" stroke-width="2" stroke-dasharray="${b.round ? '2 5' : '6 7'}" opacity=".55"/><path d="${vis}" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`, 'Körper zum Drehen');
  }
  function turntable(el, get) {
    let yaw = .55, pitch = .42, last;
    const draw = () => { el.innerHTML = get(yaw, pitch); };
    el.classList.add('grab');
    drag(el, e => { last = [e.clientX, e.clientY]; }, e => { yaw += (e.clientX - last[0]) * .012; pitch = Math.max(-1.5, Math.min(1.5, pitch + (e.clientY - last[1]) * .012)); last = [e.clientX, e.clientY]; draw(); });
    el.tabIndex = 0; el.setAttribute('aria-label', 'Körper, mit den Pfeiltasten drehbar');
    el.addEventListener('keydown', e => { const v = { ArrowLeft: [-.2, 0], ArrowRight: [.2, 0], ArrowUp: [0, -.2], ArrowDown: [0, .2] }[e.key]; if (!v) return; e.preventDefault(); yaw += v[0]; pitch = Math.max(-1.5, Math.min(1.5, pitch + v[1])); draw(); });
    draw(); return draw;
  }
  P.solid = (p, el) => {
    const L = p.list || [p];
    el.innerHTML = `<div class="solids">${L.map(s => `<figure><div></div>${s.cap ? `<figcaption>${fmt(s.cap)}</figcaption>` : ''}</figure>`).join('')}</div><p class="note">Ziehe, um zu drehen.</p>`;
    el.querySelectorAll('figure>div').forEach((d, i) => turntable(d, (y, x) => solidSvg(L[i].s, L[i], y, x, HEX[L[i].c] || HEX.blau)));
  };
  W.box = (t, el) => {
    let v = [...t.start], moved = false; const N = ['Länge', 'Höhe', 'Breite'];
    el.innerHTML = `<div class="bx"></div><div class="eq"></div><div class="steppers">${N.map((n, i) => `<div class="stepper"><button data-i="${i}" data-d="-1" aria-label="${n} kleiner">−</button><span>${n} <b></b></span><button data-i="${i}" data-d="1" aria-label="${n} größer">+</button></div>`).join('')}</div>`;
    const vol = () => v[0] * v[1] * v[2], sur = () => 2 * (v[0] * v[1] + v[1] * v[2] + v[0] * v[2]);
    const turn = turntable(el.querySelector('.bx'), (y, x) => solidSvg('quader', { a: v[0], b: v[1], c: v[2], grid: true }, y, x, HEX.green));
    const draw = () => { turn(); el.querySelectorAll('.stepper b').forEach((b, i) => { b.textContent = v[i]; }); el.querySelector('.eq').textContent = t.silent ? '' : [t.goal.vol && `Volumen ${vol()}`, t.goal.surf && `Oberfläche ${sur()}`].filter(Boolean).join(' · '); };
    on(el, '.stepper button', b => { const i = +b.dataset.i; v[i] = Math.max(1, Math.min(6, v[i] + +b.dataset.d)); moved = true; draw(); });
    draw();
    return {
      check: () => {
        if (!moved) return { empty: 'Verändere den Quader mit + und −.' };
        if (t.goal.vol && vol() !== t.goal.vol) return { ok: false, msg: `Dein Quader besteht aus ${vol()} Würfeln.` };
        if (t.goal.surf && sur() !== t.goal.surf) return { ok: false, msg: `Die Oberfläche hat gerade ${sur()} Quadrate.` };
        if (t.goal.cube && !(v[0] === v[1] && v[1] === v[2])) return { ok: false, msg: 'Bei einem Würfel sind alle Kanten gleich lang.' };
        return { ok: true };
      },
      reveal: () => { v = [...t.solution]; moved = true; draw(); }
    };
  };

  // Würfelnetz ergänzen
  W.netz = (t, el) => {
    const w = t.w || 5, h = t.h || 4, key = c => c.join(), fix = new Set(t.given.map(key)); let add = [];
    const draw = () => { let s = ''; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const k = `${x},${y}`; s += fix.has(k) ? '<i class="on"></i>' : `<button data-c="${k}" aria-pressed="${add.includes(k)}" aria-label="Spalte ${x + 1}, Reihe ${y + 1}"></button>`; } el.innerHTML = `<div class="mirror net" style="--w:${w}">${s}</div><p class="note">Noch ${6 - fix.size - add.length} von ${6 - fix.size} Quadraten frei</p>`; };
    on(el, 'button', b => { const k = b.dataset.c; add = add.includes(k) ? add.filter(a => a !== k) : [...add, k].slice(-(6 - fix.size)); draw(); el.querySelector(`[data-c="${k}"]`).focus({ preventScroll: true }); });
    draw();
    return {
      check: () => fix.size + add.length < 6 ? { empty: 'Ein Würfel hat 6 Seiten. Ergänze noch Quadrate.' } : { ok: M.isCubeNet([...fix, ...add].map(s => s.split(',').map(Number))), msg: 'Beim Falten liegen zwei Quadrate übereinander, oder eines hängt nicht fest.' },
      reveal: () => { add = t.solution.map(key); draw(); }
    };
  };

  // ---------- Schieberegler-Experimente: draw(v, o) liefert [svg, Text] ----------
  /** Wert nahe einer Grenze G: so viele Stellen, dass er nicht fälschlich wie G aussieht */
  const nah = (n, G) => { let d = 2; while (d < 6 && Math.abs(n - G) > 1e-9 && +n.toFixed(d) === G) d++; return de(n, d); };
  const V = {
    ngon: { min: 3, max: 60, step: 1, start: 4, name: 'Ecken', draw(n) { const p = Array.from({ length: n }, (_, i) => { const a = 2 * Math.PI * i / n - Math.PI / 2; return [130 + 105 * Math.cos(a), 118 + 105 * Math.sin(a)]; }); return [svg(260, 236, `<circle cx="130" cy="118" r="105" fill="${TINT.gelb}" stroke="${HEX.pink}" stroke-width="4"/><path d="${path(p, true)}" fill="${HEX.blau}" fill-opacity=".35" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/><path d="M25 118H235" stroke="${INK}" stroke-width="2.5" stroke-dasharray="6 6"/>${txt(130, 110, 'd')}`, `Kreis mit ${n}-Eck`), `${n} Ecken: Umfang : d = ${de(n * Math.sin(Math.PI / n), 4)}`]; } },
    pyth: { min: 1, max: 12, step: 1, start: 2, name: 'Kathete b', draw(b, o) { const a = o.a || 3, k = 250 / (a + b + Math.max(a, 1)), s = 250 / Math.max(a + b + a, a + b + b), X = x => 20 + (x + a) * s, Y = y => 10 + (a + b - y) * s, q = pts => path(pts.map(([x, y]) => [X(x), Y(y)]), true), c2 = a * a + b * b, c = Math.sqrt(c2); return [svg(20 + (2 * a + b) * s + 20, 20 + (a + 2 * b) * s, `<path d="${q([[0, 0], [b, 0], [b, -b], [0, -b]])}" fill="${HEX.gelb}" stroke="${INK}" stroke-width="3"/><path d="${q([[0, 0], [-a, 0], [-a, a], [0, a]])}" fill="${HEX.pink}" fill-opacity=".7" stroke="${INK}" stroke-width="3"/><path d="${q([[b, 0], [0, a], [a, a + b], [a + b, b]])}" fill="${HEX.blau}" fill-opacity=".55" stroke="${INK}" stroke-width="3"/><path d="${q([[0, 0], [b, 0], [0, a]])}" fill="#fff" stroke="${INK}" stroke-width="4"/>${txt(X(b / 2), Y(-b / 2) + 6, b * b)}${txt(X(-a / 2), Y(a / 2) + 6, a * a)}${txt(X((a + b) / 2), Y((a + b) / 2) + 6, c2)}`, 'Rechtwinkliges Dreieck mit Quadraten an den Seiten'), `${a}² + ${b}² = ${c2}, also c ${Number.isInteger(c) ? '=' : '≈'} ${de(c)}`]; } },
    grow: { min: 0, max: 10, step: 1, start: 0, name: 'Schritte', draw(n, o) { const L = i => o.a + o.d * i, E = i => (o.e ?? o.a) * o.q ** i, top = Math.max(L(n), E(n), 1), bw = 34; let s = ''; for (let i = 0; i <= n; i++) { const x = 8 + i * bw; s += `<rect x="${x}" y="${f1(180 - 165 * L(i) / top)}" width="14" height="${f1(165 * L(i) / top)}" fill="${HEX.gelb}" stroke="${INK}" stroke-width="2"/><rect x="${x + 14}" y="${f1(180 - 165 * E(i) / top)}" width="14" height="${f1(165 * E(i) / top)}" fill="${HEX.blau}" stroke="${INK}" stroke-width="2"/>${txt(x + 14, 198, i, 'style="font-size:13px"')}`; } return [svg(390, 204, s + `<path d="M4 180H386" stroke="${INK}" stroke-width="3.5"/>`, 'Säulen: lineares und exponentielles Wachstum'), `Gelb: ${de(L(n), 1)}   Blau: ${de(E(n), 1)}`]; } },
    iter: { min: 0, max: 12, step: 1, start: 0, name: 'Schritte', draw(n, o) { const G = o.G || 0, f = i => G + (o.a - G) * o.q ** i, top = o.top || Math.max(o.a, G) * 1.15, X = i => 40 + i * 28, Y = v => 190 - 172 * v / top; let s = `<path d="M40 8V190H386" fill="none" stroke="${INK}" stroke-width="3.5"/><path d="M40 ${f1(Y(G))}H386" stroke="${ROT}" stroke-width="3.5" stroke-dasharray="9 7"/>${G ? txt(16, Y(G) + 6, de(G), 'style="font-size:15px"') : ''}`; for (let i = 0; i <= n; i++) s += (i ? `<path d="M${X(i - 1)} ${f1(Y(f(i - 1)))}L${X(i)} ${f1(Y(f(i)))}" stroke="${HEX.blau}" stroke-width="4"/>` : ''); for (let i = 0; i <= n; i++) s += `<circle cx="${X(i)}" cy="${f1(Y(f(i)))}" r="7" fill="${i === n ? HEX.gelb : '#fff'}" stroke="${INK}" stroke-width="3"/>`; return [svg(392, 200, s, 'Folge von Punkten mit gestrichelter Grenze'), `${o.xl || 'Schritt'} ${n}: ${nah(f(n), G)} ${o.u || ''}`]; } },
    shear: { min: 0, max: 100, step: 5, start: 0, name: 'Dreieck verschieben', draw(v, o) { const { g = 6, h = 4, s = 2 } = o, k = 34, X = x => 14 + x * k, Y = y => 12 + (h - y) * k, m = g * v / 100, q = p => path(p.map(([x, y]) => [X(x), Y(y)]), true); return [svg(28 + (g + s) * k, 46 + h * k, `<path d="${q([[s, 0], [g, 0], [g + s, h], [s, h]])}" fill="${HEX.green}" fill-opacity=".6" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/><path d="${q([[m, 0], [s + m, 0], [s + m, h]])}" fill="${HEX.gelb}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>${txt(X(s + 1.5), Y(h / 2) + 6, `h = ${h}`)}${txt(X(g / 2 + s * v / 100), Y(0) + 24, `g = ${g}`)}`, 'Parallelogramm wird zum Rechteck'), o.still ? '' : v === 100 ? `Rechteck: ${g} · ${h} = ${g * h}` : '<span class="tu">Schiebe das gelbe Dreieck ganz nach rechts.</span>']; } },
    copy: { min: 0, max: 180, step: 10, start: 0, name: 'Kopie drehen', draw(v, o) { const pts = o.pts, pv = o.pv, k = o.k || 30, r = v * Math.PI / 180, all = [...pts, ...pts.map(([x, y]) => [2 * pv[0] - x, 2 * pv[1] - y])], xm = Math.max(...all.map(p => p[0])), ym = Math.max(...all.map(p => p[1])), X = x => 34 + x * k, Y = y => 40 + (ym - y) * k, S = p => path(p.map(([x, y]) => [X(x), Y(y)]), true), c = pts.map(([x, y]) => { const a = x - pv[0], b = y - pv[1]; return [pv[0] + a * Math.cos(r) - b * Math.sin(r), pv[1] + a * Math.sin(r) + b * Math.cos(r)]; }); return [svg(68 + xm * k, 96 + ym * k, `<path d="${S(c)}" fill="${HEX.gelb}" stroke="${INK}" stroke-width="3" stroke-linejoin="round" ${v < 180 ? 'opacity=".7"' : ''}/><path d="${S(pts)}" fill="${HEX.pink}" fill-opacity=".8" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/><circle cx="${X(pv[0])}" cy="${Y(pv[1])}" r="7" fill="#fff" stroke="${INK}" stroke-width="3"/>${(o.lab || []).map(([x, y, t]) => txt(X(x), Y(y), t)).join('')}`, 'Figur mit gedrehter Kopie'), v === 180 ? o.done : '<span class="tu">Drehe die gelbe Kopie bis zum Anschlag.</span>']; } },
    split: { min: 1, max: 13, step: 1, start: 7, name: 'Schnitt', draw(v, o) { const { a = 7, b = 14 } = o, k = 24; let g = ''; for (let i = 1; i < b; i++) g += `M${14 + i * k} 34V${34 + a * k}`; for (let i = 1; i < a; i++) g += `M14 ${34 + i * k}H${14 + b * k}`; return [svg(28 + b * k, 48 + a * k, `<rect x="14" y="34" width="${v * k}" height="${a * k}" fill="${HEX.blau}" fill-opacity=".6"/><rect x="${14 + v * k}" y="34" width="${(b - v) * k}" height="${a * k}" fill="${HEX.gelb}"/><path d="${g}" stroke="#fff" stroke-width="1.5" opacity=".7"/><rect x="14" y="34" width="${b * k}" height="${a * k}" fill="none" stroke="${INK}" stroke-width="3.5"/><path d="M${14 + v * k} 26V${42 + a * k}" stroke="${INK}" stroke-width="5"/>${txt(14 + v * k / 2, 24, v)}${txt(14 + (v + b) * k / 2, 24, b - v)}`, 'Zerlegtes Rechteck'), o.still ? `${a} · ${b} = ${a} · ${v} + ${a} · ${b - v}` : `${a} · ${b} = ${a} · ${v} + ${a} · ${b - v} = ${a * v} + ${a * (b - v)}`]; } },
    trig: { min: 5, max: 85, step: 5, start: 20, name: 'Winkel', draw(v, o) { const r = v * Math.PI / 180, x = 40 + 220 * Math.cos(r), y = 250 - 220 * Math.sin(r); return [svg(300, 274, `<path d="M260 250A220 220 0 0 0 40 30" fill="none" stroke="${LINE}" stroke-width="3"/><path d="M40 250H${f1(x)}V${f1(y)}Z" fill="${TINT.gelb}" stroke="none"/><path d="M40 250H${f1(x)}" stroke="${HEX.blau}" stroke-width="7"/><path d="M${f1(x)} 250V${f1(y)}" stroke="${HEX.pink}" stroke-width="7"/><path d="M40 250L${f1(x)} ${f1(y)}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M80 250A40 40 0 0 0 ${f1(40 + 40 * Math.cos(r))} ${f1(250 - 40 * Math.sin(r))}" fill="none" stroke="${INK}" stroke-width="3"/>${txt(40 + 110 * Math.cos(r) - 14, 250 - 110 * Math.sin(r) - 10, '1')}`, `Rechtwinkliges Dreieck, Winkel ${v} Grad`), `${v}°: <span class="cp">sin ${de(Math.sin(r))}</span> <span class="cb">cos ${de(Math.cos(r))}</span> tan ${de(Math.tan(r))}`]; } },
    kreis: { min: 0, max: 360, step: 5, start: 0, name: 'Winkel', draw(v, o) { const r = v * Math.PI / 180, x = 95 + 72 * Math.cos(r), y = 100 - 72 * Math.sin(r), f = o.cos ? Math.cos : Math.sin; let d = ''; for (let i = 0; i <= v; i += 3) d += `${i ? 'L' : 'M'}${f1(200 + i * .6)} ${f1(100 - 72 * f(i * Math.PI / 180))}`; const e = [200 + v * .6, 100 - 72 * f(r)]; return [svg(444, 200, `<circle cx="95" cy="100" r="72" fill="#fff" stroke="${INK}" stroke-width="3"/><path d="M12 100H436M95 16V184M200 16V184" stroke="${INK}" stroke-width="2"/><path d="M200 28H416M200 172H416" stroke="${LINE}" stroke-width="2" stroke-dasharray="5 5"/><path d="M95 100L${f1(x)} ${f1(y)}" stroke="${INK}" stroke-width="4"/><path d="${o.cos ? `M95 100H${f1(x)}` : `M${f1(x)} 100V${f1(y)}`}" stroke="${HEX.pink}" stroke-width="7" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${HEX.pink}" stroke-width="5"/>${o.cos ? '' : `<path d="M${f1(x)} ${f1(y)}L${e.map(f1).join(' ')}" stroke="${INK}" stroke-width="1.5" stroke-dasharray="4 5"/>`}<circle cx="${f1(x)}" cy="${f1(y)}" r="9" fill="${HEX.gelb}" stroke="${INK}" stroke-width="3"/><circle cx="${f1(e[0])}" cy="${f1(e[1])}" r="7" fill="${HEX.gelb}" stroke="${INK}" stroke-width="3"/>${[90, 180, 270, 360].map(a => txt(200 + a * .6, 194, a + '°', 'style="font-size:12px"')).join('')}`, 'Einheitskreis und Graph'), `${o.cos ? 'cos' : 'sin'}(${v}°) = ${de(f(r))}${o.rad ? ` · Bogenmaß ${de(r)}` : ''}`]; } },
    neun: { min: 1, max: 8, step: 1, start: 1, name: 'Anzahl Neunen', draw(n) { const c = '0,' + '9'.repeat(n), l = n === 1 ? '0' : '0,' + '9'.repeat(n - 1); let t = ''; for (let i = 0; i <= 10; i++) t += `M${30 + i * 34} ${i % 10 ? 62 : 52}V${i % 10 ? 78 : 88}`; return [svg(400, 122, `<path d="M30 70H370" stroke="${INK}" stroke-width="5"/><path d="${t}" stroke="${INK}" stroke-width="3"/><circle cx="336" cy="70" r="12" fill="${HEX.pink}" stroke="${INK}" stroke-width="3"/>${txt(30, 112, l, 'style="font-size:14px;text-anchor:start"')}${txt(370, 112, '1')}${txt(336, 42, c, 'style="font-size:15px"')}`, 'Vergrößerter Zahlenstrahl kurz vor der 1'), `Abstand zur 1: 0,${'0'.repeat(n - 1)}1`]; } },
    kehr: { min: .25, max: 10, step: .25, start: 1, name: 'x', draw(v) { const pl = plane([0, 10, 0, 5, 2, 1]); return [pl.draw(pl.curve('inv', { a: 1 }) + pl.dot(v, 1 / v, HEX.gelb, 11), 'Graph von 1 durch x'), `x = ${de(v)}: 1 : x = ${de(1 / v, 3)}`]; } },
    skal: { min: 1, max: 4, step: .5, start: 1, name: 'Streckfaktor k', draw(k, o) { const { w = 3, h = 2 } = o, u = 24, X = 14, H = h * 4 * u + 14; let g = ''; for (let i = 1; i < w * k; i++) g += `M${X + i * u} ${H - h * k * u}V${H}`; for (let i = 1; i < h * k; i++) g += `M${X} ${H - i * u}H${X + w * k * u}`; return [svg(28 + w * 4 * u, H + 12, `<rect x="${X}" y="${H - h * k * u}" width="${w * k * u}" height="${h * k * u}" fill="${HEX.blau}" fill-opacity=".45"/><rect x="${X}" y="${H - h * u}" width="${w * u}" height="${h * u}" fill="${HEX.gelb}"/><path d="${g}" stroke="${INK}" opacity=".35" stroke-width="1.5"/><rect x="${X}" y="${H - h * k * u}" width="${w * k * u}" height="${h * k * u}" fill="none" stroke="${INK}" stroke-width="3.5"/>`, `Rechteck, gestreckt mit Faktor ${de(k)}`), `Seiten ${de(w * k)} und ${de(h * k)}, Fläche ${de(w * h * k * k)}`]; } },
    anti: { min: 1, max: 12, step: 1, start: 1, name: 'Anzahl', draw(v, o) { const { G = 24, a = 'Personen', b = 'Stunden' } = o, X = x => 34 + x * 28, Y = y => 196 - y * 180 / G; let d = ''; for (let x = 1; x <= 12; x += .25) d += `${d ? 'L' : 'M'}${f1(X(x))} ${f1(Y(G / x))}`; return [svg(390, 210, `<rect x="34" y="${f1(Y(G / v))}" width="${v * 28}" height="${f1(196 - Y(G / v))}" fill="${HEX.gelb}" stroke="${INK}" stroke-width="3"/><path d="${d}" fill="none" stroke="${HEX.blau}" stroke-width="4" stroke-dasharray="3 8" stroke-linecap="round"/><path d="M34 8V196H384" fill="none" stroke="${INK}" stroke-width="3.5"/><circle cx="${X(v)}" cy="${f1(Y(G / v))}" r="9" fill="${HEX.pink}" stroke="${INK}" stroke-width="3"/>`, 'Antiproportionaler Zusammenhang'), `${v} ${v === 1 && a === 'Personen' ? 'Person' : a}: ${de(G / v)} ${b}${o.still ? '' : ` (Produkt ${G})`}`]; } },
    prop: { min: 0, max: 10, step: 1, start: 1, name: 'Menge', draw(v, o) { const { k = 1.5, a = 'kg', b = '€', fix = 0 } = o, X = x => 40 + x * 33, top = fix + 10 * k, Y = y => 190 - y * 170 / top; return [svg(392, 210, `<path d="M${X(0)} ${f1(Y(fix))}L${X(10)} ${f1(Y(top))}" stroke="${HEX.blau}" stroke-width="5"/><path d="M${X(v)} 190V${f1(Y(fix + k * v))}H40" fill="none" stroke="${HEX.pink}" stroke-width="3" stroke-dasharray="6 5"/><path d="M40 8V190H384" fill="none" stroke="${INK}" stroke-width="3.5"/><circle cx="${X(v)}" cy="${f1(Y(fix + k * v))}" r="10" fill="${HEX.gelb}" stroke="${INK}" stroke-width="3"/>`, 'Zuordnung als Gerade'), `${v} ${a} → ${b === '€' && !Number.isInteger(fix + k * v) ? (fix + k * v).toFixed(2).replace('.', ',') : de(fix + k * v)} ${b}`]; } },
    heron: { min: 0, max: 5, step: 1, start: 0, name: 'Schritte', draw(n, o) { const A = o.A || 2; let x = A; for (let i = 0; i < n; i++) x = (x + A / x) / 2; const y = A / x, s = Math.min(320 / A, 165 / Math.sqrt(A)); return [svg(360, 200, `<rect x="20" y="${f1(180 - y * s)}" width="${f1(x * s)}" height="${f1(y * s)}" fill="${HEX.green}" fill-opacity=".6" stroke="${INK}" stroke-width="4"/>`, 'Rechteck, das zum Quadrat wird'), `${de(x, 6)} · ${de(y, 6)} ${Math.abs(+x.toFixed(6) * +y.toFixed(6) - A) < 1e-12 ? '=' : '≈'} ${A}`]; } },
    fuell: { min: 0, max: 3, step: 1, start: 0, name: 'Kegel umfüllen', draw(n) { const y = 180 - 44 * n; return [svg(360, 210, `<path d="M40 48L90 180L140 48" fill="${n < 3 ? TINT.blau : '#fff'}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><ellipse cx="90" cy="48" rx="50" ry="13" fill="${n < 3 ? HEX.blau : '#fff'}" stroke="${INK}" stroke-width="4"/>${n ? `<path d="M220 ${y}V180A50 13 0 0 0 320 180V${y}Z" fill="${TINT.blau}"/><ellipse cx="270" cy="${y}" rx="50" ry="13" fill="${HEX.blau}" stroke="${INK}" stroke-width="2"/>` : ''}<path d="M220 48V180A50 13 0 0 0 320 180V48" fill="none" stroke="${INK}" stroke-width="4"/><ellipse cx="270" cy="48" rx="50" ry="13" fill="none" stroke="${INK}" stroke-width="4"/>`, 'Kegel wird in Zylinder gefüllt'), `${n}-mal umgeschüttet${n === 3 ? ': voll' : ''}`]; } },
    torte: { min: 4, max: 40, step: 2, start: 4, name: 'Stücke', draw(n) { const R = 78, a = Math.PI / n, w = R * Math.sin(a), hh = R * Math.cos(a); let c = '', s = ''; for (let i = 0; i < n; i++) { const p = 2 * a * i, q = p + 2 * a, col = i % 2 ? HEX.blau : HEX.gelb; c += `<path d="M85 90L${f1(85 + R * Math.cos(p))} ${f1(90 + R * Math.sin(p))}A${R} ${R} 0 0 1 ${f1(85 + R * Math.cos(q))} ${f1(90 + R * Math.sin(q))}Z" fill="${col}" stroke="${INK}" stroke-width="1.5"/>`; const x = 190 + w + i * w; s += i % 2 ? `<path d="M${f1(x)} ${f1(90 + hh / 2)}L${f1(x - w)} ${f1(90 - hh / 2)}A${R} ${R} 0 0 1 ${f1(x + w)} ${f1(90 - hh / 2)}Z" fill="${col}" stroke="${INK}" stroke-width="1.5"/>` : `<path d="M${f1(x)} ${f1(90 - hh / 2)}L${f1(x - w)} ${f1(90 + hh / 2)}A${R} ${R} 0 0 0 ${f1(x + w)} ${f1(90 + hh / 2)}Z" fill="${col}" stroke="${INK}" stroke-width="1.5"/>`; } return [svg(478, 180, c + s, 'Kreis in Stücke zerlegt und nebeneinandergelegt'), n >= 24 ? 'Fast ein Rechteck: Breite π · r, Höhe r' : 'Mehr Stücke machen den Rand glatter.']; } },
    parallel: { min: 25, max: 155, step: 5, start: 60, name: 'Winkel', draw(v, o) { const r = v * Math.PI / 180, dx = 60 / Math.tan(r), A = [180 - dx * .75, 145], B = [180 + dx * .75, 55], L = 34, wedge = ([x, y], a, b, c) => `<path d="M${f1(x)} ${y}L${f1(x + L * Math.cos(a))} ${f1(y - L * Math.sin(a))}A${L} ${L} 0 0 0 ${f1(x + L * Math.cos(b))} ${f1(y - L * Math.sin(b))}Z" fill="${c}"/>`, ends = [A, B].map(([x, y]) => wedge([x, y], 0, r, HEX.gelb) + wedge([x, y], Math.PI, Math.PI + r, HEX.gelb) + wedge([x, y], r, Math.PI, '#f7a3c0') + wedge([x, y], Math.PI + r, 2 * Math.PI, '#f7a3c0')).join(''), u = 1.35; return [svg(360, 200, `${ends}<path d="M10 145H350M10 55H350" stroke="${INK}" stroke-width="4"/><path d="M${f1(180 - dx * u)} ${100 + 60 * u}L${f1(180 + dx * u)} ${100 - 60 * u}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>${txt(338, 136, 'g')}${txt(338, 46, 'h')}`, 'Zwei Parallelen mit Schnittgerade'), o.quiet ? `Gelb: ${v}°` : `Gelb: ${v}°   Pink: ${180 - v}°`]; } },
    bogen: { min: 0, max: 360, step: 15, start: 60, name: 'Mittelpunktswinkel', draw(v, o) { const R = 88, r = v * Math.PI / 180, x = 120 + R * Math.cos(r), y = 105 - R * Math.sin(r), full = v === 360; return [svg(240, 210, `<circle cx="120" cy="105" r="${R}" fill="#fff" stroke="${LINE}" stroke-width="4"/>${full ? `<circle cx="120" cy="105" r="${R}" fill="${TINT.gelb}" stroke="${HEX.pink}" stroke-width="7"/>` : `<path d="M120 105H${120 + R}A${R} ${R} 0 ${v > 180 ? 1 : 0} 0 ${f1(x)} ${f1(y)}Z" fill="${TINT.gelb}" stroke="${INK}" stroke-width="3"/><path d="M${120 + R} 105A${R} ${R} 0 ${v > 180 ? 1 : 0} 0 ${f1(x)} ${f1(y)}" fill="none" stroke="${HEX.pink}" stroke-width="7"/>`}`, 'Kreisausschnitt'), o.still ? '' : `${v}° von 360° = ${de(v / 3.6, 1)} %${o.rad ? ` · Bogenmaß ${de(r)}` : ''}`]; } },
    schatten: { min: 1, max: 11, step: .5, start: 1, name: 'Abstand des Stabs', draw(v, o) { const { hs = 2, D = 12, H = 6 } = o, k = 27, X = x => 20 + x * k, Y = y => 186 - y * k, ok = Math.abs(v - hs * D / H) < .01; return [svg(370, 204, `<path d="M${X(D)} ${Y(H)}L${X(0)} ${Y(0)}" stroke="${HEX.gelb}" stroke-width="5" stroke-dasharray="10 7"/><path d="M6 186H364" stroke="${INK}" stroke-width="4"/><path d="M${X(D)} 186V${Y(H)}" stroke="${HEX.green}" stroke-width="12" stroke-linecap="round"/><circle cx="${X(D)}" cy="${Y(H)}" r="7" fill="${INK}"/><path d="M${X(v)} 186V${Y(hs)}" stroke="${HEX.pink}" stroke-width="8" stroke-linecap="round"/><circle cx="${X(v)}" cy="${Y(hs)}" r="8" fill="${ok ? HEX.gelb : '#fff'}" stroke="${INK}" stroke-width="3"/>${txt(X(D) - 24, Y(H / 2), '?')}`, 'Baum, Stab und Lichtstrahl'), `Der ${hs} m hohe Stab steht ${de(v)} m von der Schattenspitze entfernt.${ok ? ' Die Schatten enden am selben Punkt.' : ''}`]; } }
  };
  const bindView = (el, name, o, v, cb) => {
    const w = V[name], D = { ...w, ...(o || {}) };
    el.innerHTML = `<div class="vw"></div><div class="eq small"></div><input class="slim" type="range" min="${D.min}" max="${D.max}" step="${D.step}" aria-label="${D.name}"><p class="note">${D.name}</p>`;
    const inp = el.querySelector('input'), set = x => { inp.value = x; const [s, t] = w.draw(+inp.value, o || {}); el.querySelector('.vw').innerHTML = s; el.querySelector('.eq').innerHTML = t; };
    inp.addEventListener('input', () => { set(+inp.value); cb && cb(+inp.value); }); set(v ?? D.start); return { set, get: () => +inp.value };
  };
  P.dial = (p, el) => { bindView(el, p.v, p.o, p.at); };
  W.dial = (t, el) => {
    let moved = false; const c = bindView(el, t.v, t.o, t.start, () => { moved = true; });
    return {
      check: () => { const v = c.get(); if (!moved) return { empty: 'Bewege den Regler.' }; if (t.any) return { ok: t.any.includes(v), msg: 'Das ist noch nicht die richtige Stelle.' }; return { ok: v >= t.goal[0] && v <= t.goal[1], msg: v < t.goal[0] ? '<span class="tu">Schiebe den Regler noch weiter nach rechts.</span>' : 'Das ist zu weit. Schiebe den Regler zurück.' }; },
      reveal: () => { moved = true; c.set(t.any ? t.any[0] : t.goal[0]); }
    };
  };

  // ---------- Ortslinien entdecken ----------
  W.ort = (t, el) => {
    const f = M.LOCUS[t.k], need = t.need || 3; let p = [...(t.start || [70, 60])], marks = [], done = false;
    const near = q => Math.abs(f(q, t)) <= (t.tol || 5);
    el.innerHTML = '<div class="gw grab" tabindex="0" role="application" aria-label="Punkt P, mit den Pfeiltasten verschiebbar"></div><div class="eq small"></div><p class="note"></p>';
    const gw = el.firstElementChild, A = t.pts, L = 'ABC';
    const base = {
      kreis: () => '', mitte: () => `<path d="${path(A)}" stroke="${INK}" stroke-width="3" opacity=".35"/>`,
      thales: () => `<path d="${path([A[0], A[1], p], true)}" fill="${TINT.gelb}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`,
      winkel: () => `<path d="${path([A[1], A[0], A[2]])}" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
      umkreis: () => `<path d="${path(A, true)}" fill="${TINT.gelb}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>${A.map(a => `<path d="${path([p, a])}" stroke="${HEX.blau}" stroke-width="3" stroke-dasharray="6 5"/>`).join('')}`,
      parabel: () => `<path d="M0 ${t.leit}H400" stroke="${ROT}" stroke-width="4"/><path d="${path([p, A[0]])}M${f1(p[0])} ${f1(p[1])}V${t.leit}" stroke="${HEX.blau}" stroke-width="3" stroke-dasharray="6 5"/>`
    }[t.k];
    const cm = v => de(v / 40, 1);
    const read = () => t.k === 'thales' ? `Winkel bei P: ${Math.round(M.angleAt(p, ...A))}°` : t.k === 'winkel' ? `Abstände: ${cm(M.rayDist(p, A[0], A[1]))} und ${cm(M.rayDist(p, A[0], A[2]))}` : t.k === 'parabel' ? `Zum Punkt ${cm(M.dist(p, A[0]))} · zur Geraden ${cm(Math.abs(t.leit - p[1]))}` : A.map((a, i) => `P${L[i]} = ${cm(M.dist(p, a))}`).join(' · ');
    const full = () => {
      const st = `fill="none" stroke="${HEX.green}" stroke-width="6" stroke-linecap="round"`;
      if (t.k === 'kreis') return `<circle cx="${A[0][0]}" cy="${A[0][1]}" r="${t.r}" ${st}/>`;
      if (t.k === 'thales') return `<circle cx="${(A[0][0] + A[1][0]) / 2}" cy="${(A[0][1] + A[1][1]) / 2}" r="${M.dist(...A) / 2}" ${st}/>`;
      if (t.k === 'umkreis') return `<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${f1(M.dist(p, A[0]))}" ${st}/>`;
      if (t.k === 'mitte') { const m = [(A[0][0] + A[1][0]) / 2, (A[0][1] + A[1][1]) / 2], d = [A[1][1] - A[0][1], A[0][0] - A[1][0]], l = 400 / Math.hypot(...d); return `<path d="${path([[m[0] - d[0] * l, m[1] - d[1] * l], [m[0] + d[0] * l, m[1] + d[1] * l]])}" ${st}/>`; }
      if (t.k === 'winkel') { const u = [1, 2].map(i => { const d = M.dist(A[0], A[i]); return [(A[i][0] - A[0][0]) / d, (A[i][1] - A[0][1]) / d]; }), s = [u[0][0] + u[1][0], u[0][1] + u[1][1]], l = 420 / Math.hypot(...s); return `<path d="${path([A[0], [A[0][0] + s[0] * l, A[0][1] + s[1] * l]])}" ${st}/>`; }
      const [fx, fy] = A[0], g = t.leit; let d = []; for (let x = 0; x <= 400; x += 8) d.push([x, ((x - fx) ** 2 + fy * fy - g * g) / (2 * (fy - g))]); return `<path d="${path(d)}" ${st}/>`;
    };
    const draw = () => {
      gw.innerHTML = svg(400, 280, `<rect width="400" height="280" rx="14" fill="#fff"/>${base()}${done ? full() : ''}${marks.map(m => `<circle cx="${f1(m[0])}" cy="${f1(m[1])}" r="7" fill="${HEX.green}" stroke="${INK}" stroke-width="2"/>`).join('')}${A.map((a, i) => `<circle cx="${a[0]}" cy="${a[1]}" r="6" fill="${INK}"/>${txt(a[0] + (a[0] > 340 ? -16 : 14), a[1] + (a[1] > 150 ? 22 : -10), L[i])}`).join('')}<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="13" fill="${near(p) ? HEX.green : HEX.gelb}" stroke="${INK}" stroke-width="3.5"/>${txt(p[0], p[1] - 19, 'P')}`, 'Zeichenfläche mit Punkt P');
      el.querySelector('.eq').textContent = read(); el.querySelector('.note').textContent = need > 1 ? `${marks.length} von ${need} Stellen gefunden` : 'Grün heißt: Hier passt es.';
    };
    const drop = () => { if (near(p) && marks.every(m => M.dist(m, p) > 38) && marks.length < need) marks.push([...p]); draw(); };
    const mv = q => { p = [Math.max(14, Math.min(386, q[0])), Math.max(14, Math.min(266, q[1]))]; draw(); };
    drag(gw, null, e => mv(at(e, gw)), drop);
    gw.addEventListener('keydown', e => { const v = { ArrowLeft: [-6, 0], ArrowRight: [6, 0], ArrowUp: [0, -6], ArrowDown: [0, 6] }[e.key]; if (!v) return; e.preventDefault(); mv([p[0] + v[0], p[1] + v[1]]); drop(); });
    draw();
    return {
      check: () => { if (marks.length >= need) { done = true; if (need === 1) p = [...marks[0]]; draw(); return { ok: true }; } return marks.length ? { ok: false, msg: `Du hast ${marks.length} von ${need} Stellen. Suche weiter.` } : { empty: 'Ziehe P, bis der Punkt grün wird, und lass ihn dort los.' }; },
      reveal: () => { marks = t.solution.map(q => [...q]); p = [...marks[marks.length - 1]]; done = true; draw(); }
    };
  };

  // ---------- Tabellen, Bäume, Karten ----------
  const blank = v => typeof v === 'string' && v[0] === '?';
  const cell = (v, n) => blank(v) ? `<input class="num" ${/^\?[\d.]+$/.test(v) ? 'inputmode="decimal"' : ''} data-a="${v.slice(1)}" autocomplete="off" aria-label="Lücke ${n}">` : `<b>${fmt(typeof v === 'number' ? minus(v) : /^\d+\/\d+$/.test(v) ? `{${v}}` : v)}</b>`;
  function gaps(el) {
    const all = [...el.querySelectorAll('input[data-a]')];
    all.forEach(i => i.addEventListener('input', () => i.classList.remove('bad')));
    return {
      check: () => {
        const v = all.map(i => /^-?\d+\/\d+$/.test(i.dataset.a) || /[/%:]/.test(i.value) ? M.parseValue(i.value) : Logic.parseNumber(i.value));
        if (v.some(x => x === null)) return { empty: 'Fülle alle Lücken mit Zahlen.' };
        const bad = all.filter((i, k) => !M.near(v[k], M.parseValue(i.dataset.a), +i.dataset.tol || 0));
        all.forEach(i => i.classList.toggle('bad', bad.includes(i)));
        return { ok: !bad.length, msg: bad.length === 1 ? 'Ein Feld stimmt noch nicht.' : `${bad.length} Felder stimmen noch nicht.` };
      },
      reveal: () => all.forEach(i => { i.value = i.dataset.a.replace('.', ','); i.classList.remove('bad'); })
    };
  }
  const table = t => { let n = 0; return `<div class="tabw"><table class="tab">${t.rows.map((r, i) => `<tr>${r.map((c, j) => { const tag = (i === 0 && !t.nohead) || j === 0 ? 'th' : 'td'; return `<${tag}>${c === '' ? '' : cell(c, blank(c) ? ++n : 0)}</${tag}>`; }).join('')}</tr>`).join('')}</table></div>`; };
  W.tabelle = (t, el) => { const d = document.createElement('div'); el.append(d); picture(t.pic, d); el.insertAdjacentHTML('beforeend', table(t)); return gaps(el); };
  P.tabelle = (p, el) => { el.innerHTML = table(p); };
  function tree(t) {
    const leaves = []; t.tree.forEach(b => b.kids ? b.kids.forEach(k => leaves.push([b, k])) : leaves.push([b, null]));
    const N = leaves.length, two = t.tree.some(b => b.kids), Y = i => (i + .5) / N * 100, x1 = two ? 38 : 60, x2 = 72; let li = 0, n = 0, lines = '', html = `<i class="nd" style="left:3%;top:50%"></i>`;
    const lab = (x, y, v, c = '') => `<span class="tl ${c}" style="left:${x}%;top:${y}%">${cell(v, blank(v) ? ++n : 0)}</span>`;
    for (const b of t.tree) {
      const ks = b.kids || [null], ys = ks.map(() => Y(li++)), y = ys.reduce((a, c) => a + c, 0) / ys.length;
      lines += `M3 50L${x1} ${y}`; html += lab((3 + x1) / 2, (50 + y) / 2, b.p) + `<span class="tn${b.n.length > 2 ? ' lang' : ''}" style="left:${x1}%;top:${y}%">${b.n}</span>`;
      if (b.end !== undefined) html += lab(x1 + 24, y, b.end, 'schluss');
      (b.kids || []).forEach((k, i) => { lines += `M${x1} ${y}L${x2} ${ys[i]}`; html += lab(x1 + (x2 - x1) * .56, y + (ys[i] - y) * .56, k.p) + `<span class="tn${k.n.length > 2 ? ' lang' : ''}" style="left:${x2}%;top:${ys[i]}%">${k.n}</span>`; if (k.end !== undefined) html += lab(88, ys[i], k.end, 'schluss'); });
    }
    return `<div class="tree" style="height:${Math.max(230, N * 86)}px"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${lines}" fill="none" stroke="${INK}" stroke-width="3" vector-effect="non-scaling-stroke"/></svg>${html}</div>`;
  }
  W.baum = (t, el) => { el.innerHTML = tree(t); return gaps(el); };
  P.baum = (p, el) => { el.innerHTML = tree(p); };

  // Karten zuordnen
  W.paare = (t, el) => {
    const n = t.pairs.length, left = t.pairs.map((_, i) => i), right = (r => r.every((v, i) => v === i) ? r.reverse() : r)(shuffle(left)), col = [HEX.gelb, '#f7a3c0', '#a9d3ff', '#8fdcb6', '#d9c8ff']; let sel = null, link = {};
    const draw = () => {
      const c = (s, i) => { const k = s === 'l' ? i : Object.keys(link).find(a => link[a] === i); return k !== undefined && link[k] !== undefined ? `background:${col[k]}` : ''; };
      el.innerHTML = `<div class="pairs">${[0, 1].map(s => `<div>${(s ? right : left).map(i => `<button class="card" data-s="${s ? 'r' : 'l'}" data-i="${i}" aria-pressed="${sel && sel[0] === (s ? 'r' : 'l') && sel[1] === i ? 'true' : 'false'}" style="${c(s ? 'r' : 'l', i)}">${fmt(t.pairs[i][s])}</button>`).join('')}</div>`).join('')}</div>`;
    };
    on(el, 'button', b => {
      const s = b.dataset.s, i = +b.dataset.i;
      if (sel && sel[0] !== s) { const l = s === 'l' ? i : sel[1], r = s === 'r' ? i : sel[1]; for (const k in link) if (link[k] === r) delete link[k]; link[l] = r; sel = null; }
      else sel = sel && sel[1] === i ? null : [s, i];
      draw(); el.querySelector(`[data-s="${s}"][data-i="${i}"]`).focus({ preventScroll: true });
    });
    draw();
    return {
      check: () => { const got = Object.keys(link).length; if (got < n) return { empty: 'Tippe links eine Karte an und dann rechts die passende.' }; const ok = Object.entries(link).filter(([a, b]) => t.pairs[a][1] === t.pairs[b][1]).length; return { ok: ok === n, msg: `${ok} von ${n} Paaren stimmen.` }; },
      reveal: () => { link = Object.fromEntries(left.map(i => [i, i])); sel = null; draw(); }
    };
  };
  // Karten in die richtige Reihenfolge tippen
  W.folge = (t, el) => {
    const n = t.items.length; let mix = shuffle([...Array(n).keys()]), got = []; if (mix.every((v, i) => v === i)) mix.reverse();
    const d = document.createElement('div'), box = document.createElement('div'); el.append(d, box); picture(t.pic, d);
    const draw = () => { box.innerHTML = `<div class="order">${mix.map(i => { const k = got.indexOf(i); return `<button class="card${k >= 0 ? ' sel' : ''}" data-i="${i}"><i>${k >= 0 ? k + 1 : ''}</i><span>${fmt(t.items[i])}</span></button>`; }).join('')}</div>`; };
    on(box, 'button', b => { const i = +b.dataset.i, k = got.indexOf(i); k >= 0 ? got.splice(k) : got.push(i); draw(); box.querySelector(`[data-i="${i}"]`).focus({ preventScroll: true }); });
    draw();
    return {
      check: () => { if (got.length < n) return { empty: 'Tippe die Karten der Reihe nach an.' }; const k = got.findIndex((v, i) => t.items[v] !== t.items[i]); return { ok: k < 0, msg: `Bis Platz ${k} stimmt es. Platz ${k + 1} passt noch nicht.` }; },
      reveal: () => { got = [...Array(n).keys()]; draw(); }
    };
  };
  // Malfeld: Terme in ein zerlegtes Rechteck legen
  W.malfeld = (t, el) => {
    const n = t.top.length * t.left.length, cards = shuffle([...new Set([...t.cells, ...(t.extra || [])])]); let put = Array(n).fill(null), sel = null;
    const draw = () => { el.innerHTML = `<div class="malfeld" style="--c:${t.top.length}"><span></span>${t.top.map(x => `<b>${fmt(x)}</b>`).join('')}${t.left.map((l, r) => `<b>${fmt(l)}</b>${t.top.map((_, c) => { const i = r * t.top.length + c; return `<button data-p="${i}" class="t${i % 4}" aria-label="Feld ${i + 1}${put[i] ? ': ' + put[i] : ''}">${put[i] ? fmt(put[i]) : ''}</button>`; }).join('')}`).join('')}</div><div class="tools">${cards.map((c, i) => `<button class="tool" data-k="${i}" aria-pressed="${sel === i}">${fmt(c)}</button>`).join('')}</div>`; };
    on(el, 'button', b => { if (b.dataset.k) { sel = +b.dataset.k; draw(); el.querySelector(`[data-k="${sel}"]`).focus({ preventScroll: true }); } else { const i = +b.dataset.p; if (sel === null) put[i] = null; else put[i] = cards[sel]; draw(); el.querySelector(`[data-p="${i}"]`).focus({ preventScroll: true }); } });
    draw();
    return {
      check: () => put.includes(null) ? { empty: 'Wähle unten eine Karte und tippe dann auf ein Feld.' } : { ok: put.every((v, i) => v === t.cells[i]), msg: `${put.filter((v, i) => v === t.cells[i]).length} von ${n} Feldern stimmen.` },
      reveal: () => { put = [...t.cells]; draw(); }
    };
  };
  // Prozentstreifen
  W.streifen = (t, el) => {
    let v = 0;
    el.innerHTML = `<div class="pbar"><div class="fill"></div><span class="l">0 %</span><span class="r">100 %</span></div><div class="pscale"><b>0</b><b>${t.max} ${t.unit}</b></div><div class="eq"></div><input class="slim" type="range" min="0" max="100" step="${t.step || 5}" value="0" aria-label="Prozent">`;
    const inp = el.querySelector('input'), bar = el.querySelector('.pbar');
    const draw = () => { inp.value = v; el.querySelector('.fill').style.width = v + '%'; el.querySelector('.eq').textContent = t.hide === 'w' ? `${v} %` : t.hide === 'p' ? `${de(t.max * v / 100)} ${t.unit}` : `${v} % sind ${de(t.max * v / 100)} ${t.unit}`; };
    drag(bar, null, e => { const r = bar.getBoundingClientRect(), s = t.step || 5; v = Math.max(0, Math.min(100, Math.round((e.clientX - r.left) / r.width * 100 / s) * s)); draw(); });
    inp.addEventListener('input', () => { v = +inp.value; draw(); }); draw();
    return { check: () => !v ? { empty: 'Ziehe im Streifen nach rechts.' } : { ok: v === t.goal, msg: v < t.goal ? 'Das ist noch zu wenig.' : 'Das ist zu viel.' }, reveal: () => { v = t.goal; draw(); } };
  };
  // Bruch mal Bruch als Fläche
  W.bruchmal = (t, el) => {
    const [[a, b], [c, d]] = [t.a, t.b]; let r = 0, s = 0;
    const draw = () => { let h = ''; for (let y = 0; y < b; y++) for (let x = 0; x < d; x++) h += `<i class="${y < r ? 'ro' : ''}${x < s ? ' co' : ''}"></i>`; el.querySelector('.bm').innerHTML = h; el.querySelectorAll('.stepper b').forEach((e, i) => { e.innerHTML = fmt(i ? `{${s}/${d}}` : `{${r}/${b}}`); }); el.querySelector('.note').textContent = r && s ? `Doppelt gefärbt: ${r * s} von ${b * d} Feldern` : 'Stelle beide Brüche ein.'; };
    el.innerHTML = `<div class="bm" style="--c:${d}"></div><p class="note"></p><div class="steppers">${['Reihen', 'Spalten'].map((n, i) => `<div class="stepper"><button data-i="${i}" data-d="-1" aria-label="Weniger ${n}">−</button><span>${n} <b></b></span><button data-i="${i}" data-d="1" aria-label="Mehr ${n}">+</button></div>`).join('')}</div>`;
    on(el, 'button', e => { if (e.dataset.i === '0') r = Math.max(0, Math.min(b, r + +e.dataset.d)); else s = Math.max(0, Math.min(d, s + +e.dataset.d)); draw(); });
    draw();
    return { check: () => !r && !s ? { empty: 'Stelle mit + die Reihen und Spalten ein.' } : { ok: r === a && s === c, msg: r === a ? 'Die Reihen stimmen. Prüfe die Spalten.' : 'Prüfe zuerst, wie viele Reihen gefärbt sein sollen.' }, reveal: () => { r = a; s = c; draw(); } };
  };
  // Zwei Lösungen in beliebiger Reihenfolge
  W.loesungen = (t, el) => {
    const d = document.createElement('div'); el.append(d); picture(t.pic, d);
    el.insertAdjacentHTML('beforeend', `<div class="numrow">${t.answer.map((_, i) => `<span>x${'₁₂'[i]} =</span><input class="num" autocomplete="off" aria-label="Lösung ${i + 1}">`).join('')}</div><p class="note">Die Reihenfolge ist egal.</p>`);
    const inp = [...el.querySelectorAll('input.num')], so = a => [...a].sort((x, y) => x - y);
    return {
      check: () => { const v = inp.map(i => Logic.parseNumber(i.value)); if (v.includes(null)) return { empty: 'Trage beide Lösungen ein.' }; const g = so(v), w = so(t.answer); return { ok: g.every((x, i) => x === w[i]), msg: v.some(x => w.includes(x)) ? 'Eine Lösung stimmt schon.' : 'Beide Werte passen noch nicht. Setze sie zur Probe ein.' }; },
      reveal: () => inp.forEach((i, k) => { i.value = minus(t.answer[k]); })
    };
  };

  // ---------- Weitere Grafiken ----------
  P.big = (p, el) => { const l = Math.max(4, ...[].concat(p.t).map(x => String(x).replace(/\{([^/}]+)\/([^}]+)\}/g, (_, a, b) => a.length > b.length ? a : b).replace(/\^\{([^}]+)\}/g, '$1').replace(/[[\]]/g, '').replace(/√\((.*)\)/, '√$1').length)); el.innerHTML = `<div class="bigf" style="--l:${l}">${[].concat(p.t).map(x => `<div>${fmt(x).replace(/\[([^\]]+)\]/g, '<mark>$1</mark>')}</div>`).join('')}</div>`; };
  P.figur = (p, el) => { // Polygone im Kästchengitter: poly = [[Punkte, Farbe]], lab = [[x, y, Text]]
    const all = p.poly.flatMap(q => q[0]), xm = Math.max(...all.map(q => q[0])) + 1, ym = Math.max(...all.map(q => q[1] + 1), ...(p.lab || []).map(q => q[1] + 1)), k = Math.min(34, 380 / xm), X = x => x * k + k / 2, Y = y => (ym - y) * k; let g = '';
    if (!p.nogrid) { for (let i = 0; i <= xm; i++) g += `M${X(i)} ${k / 2}V${Y(-.5)}`; for (let i = 0; i <= ym; i++) g += `M0 ${Y(i)}H${X(xm + .5)}`; }
    const hw = t => String(t).length * 5.2 + 5, re = Math.max(X(xm + .5), ...(p.lab || []).map(([x, , t]) => X(x) + hw(t))), li = Math.max(0, ...(p.lab || []).map(([x, , t]) => hw(t) - X(x))); // Platz für lange Beschriftungen am Rand
    el.innerHTML = svg(Math.ceil(re + li), Y(-1) + 4, `<g transform="translate(${f1(li)} 0)"><path d="${g}" stroke="${LINE}" stroke-width="1.5"/>${p.poly.map(([q, c]) => `<path d="${path(q.map(([x, y]) => [X(x), Y(y)]), true)}" fill="${TINT[c || 'gelb']}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`).join('')}${(p.dash || []).map(q => `<path d="${path(q.map(([x, y]) => [X(x), Y(y)]))}" fill="none" stroke="${ROT}" stroke-width="3.5" stroke-dasharray="7 6"/>`).join('')}${(p.lab || []).map(([x, y, t]) => txt(X(x), Y(y) + 6, t)).join('')}</g>`, p.label || 'Figur');
  };
  P.torte = (p, el) => { // Kreisdiagramm: [[Name, Anteil in Prozent, Farbe]], oder n gleiche Stücke, davon f gefärbt
    if (p.n) p = { list: Array.from({ length: p.n }, (_, i) => ['', 100 / p.n, i < p.f ? 'gelb' : '#fff']) };
    let a = -Math.PI / 2, namen = ''; const s = p.list.map(([n, v, c]) => { const b = a + v / 50 * Math.PI, m = (a + b) / 2, r = `<path d="M110 110L${f1(110 + 100 * Math.cos(a))} ${f1(110 + 100 * Math.sin(a))}A100 100 0 ${v > 50 ? 1 : 0} 1 ${f1(110 + 100 * Math.cos(b))} ${f1(110 + 100 * Math.sin(b))}Z" fill="${HEX[c] || c}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`; namen += txt(110 + 62 * Math.cos(m), 116 + 62 * Math.sin(m), n, 'style="font-size:16px"'); a = b; return r; }).join('') + namen;
    el.innerHTML = svg(220, 220, s, 'Kreisdiagramm' + p.list.map(x => x[0] && ` ${x[0]}`).join(''), 'wheel');
  };
  P.dreieck = (p, el) => { // Ecken frei wählbar, Beschriftung an Seiten (a,b,c) und Winkeln (A,B,C)
    const [A, B, C] = p.pts, mid = [A, B, C].reduce((s, q) => [s[0] + q[0] / 3, s[1] + q[1] / 3], [0, 0]), m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], S = p.s || {};
    // Seitenbeschriftung senkrecht zur Seite nach außen, lange Texte rücken weiter ab
    const seite = (u, v, t) => { const l = M.dist(u, v), q = m(u, v); let n = [(v[1] - u[1]) / l, (u[0] - v[0]) / l]; if ((mid[0] - q[0]) * n[0] + (mid[1] - q[1]) * n[1] > 0) n = [-n[0], -n[1]]; const d = 12 + Math.abs(n[0]) * String(t).length * 5.4 + Math.abs(n[1]) * 9; return [q[0] + n[0] * d, q[1] + n[1] * d + 6]; };
    const sq = p.r ? (() => { const Q = { A, B, C }[p.r], o = [A, B, C].filter(x => x !== Q).map(x => { const l = M.dist(x, Q); return [(x[0] - Q[0]) / l * 20, (x[1] - Q[1]) / l * 20]; }); return `<path d="${path([[Q[0] + o[0][0], Q[1] + o[0][1]], [Q[0] + o[0][0] + o[1][0], Q[1] + o[0][1] + o[1][1]], [Q[0] + o[1][0], Q[1] + o[1][1]]])}" fill="none" stroke="${INK}" stroke-width="2.5"/>`; })() : '';
    // Winkelbeschriftung auf der Winkelhalbierenden, bei spitzen Winkeln weiter innen
    const inn = (q, r, w) => { const e = [r, w].map(x => { const l = M.dist(x, q); return [(x[0] - q[0]) / l, (x[1] - q[1]) / l]; }), v = [e[0][0] + e[1][0], e[0][1] + e[1][1]], l = Math.hypot(...v) || 1, d = Math.min(70, Math.max(26, 15 / Math.max(.18, Math.sqrt(Math.max(0, 1 - l * l / 4))) + 10)); return [q[0] + v[0] / l * d, q[1] + v[1] / l * d + 6]; };
    const lab = [['c', A, B], ['a', B, C], ['b', A, C]].filter(([k]) => S[k]).map(([k, u, v]) => [...seite(u, v, S[k]), S[k], '']).concat([['A', A, B, C], ['B', B, A, C], ['C', C, A, B]].filter(([k]) => S[k]).map(([k, q, r, w]) => [...inn(q, r, w), S[k], 'style="font-size:16px"']));
    const MP = m(A, B), R = M.dist(A, B) / 2, ecke = [A, B, C].map((q, i) => { if (!p.ecken) return null; const v = [q[0] - mid[0], q[1] - mid[1]], l = Math.hypot(...v); return [q[0] + v[0] / l * 17, q[1] + v[1] / l * 17 + 6, p.ecken[i], 'style="font-size:17px"']; }).filter(Boolean);
    lab.push(...ecke); if (p.m) lab.push([MP[0], MP[1] + 26, 'M', 'style="font-size:17px"']);
    const bogen = p.bogen ? `<path d="M${A.join(' ')}A${R} ${R} 0 0 1 ${B.join(' ')}" fill="none" stroke="${INK}" stroke-width="3" stroke-dasharray="6 6" opacity=".5"/>` : '', mc = p.m ? `<path d="${path([MP, C])}" stroke="${HEX.pink}" stroke-width="4"/><circle cx="${MP[0]}" cy="${MP[1]}" r="6" fill="${HEX.pink}" stroke="${INK}" stroke-width="2.5"/>` : '';
    const ys = [A, B, C].map(q => q[1]).concat(p.bogen ? MP[1] - R : [], lab.flatMap(l => [l[1] - 18, l[1] + 4])), xs = [A, B, C].map(q => q[0]).concat(lab.flatMap(l => [l[0] - l[2].length * 6, l[0] + l[2].length * 6])), x0 = Math.min(...xs) - 8, y0 = Math.min(...ys) - 8;
    const W0 = Math.max(...xs) + 8 - x0, w = Math.max(300, W0), h = Math.max(...ys) + 8 - y0;
    el.innerHTML = svg(Math.ceil(w), Math.ceil(h), `<g transform="translate(${f1((w - W0) / 2 - x0)} ${f1(-y0)})"><path d="${path([A, B, C], true)}" fill="${TINT.blau}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>${bogen}${mc}${sq}${lab.map(l => txt(l[0], l[1], l[2], l[3])).join('')}</g>`, 'Dreieck ' + Object.values(S).join(', '));
  };
  P.linien = (p, el) => { // besondere Linien im Dreieck
    const A = [40, 210], B = [330, 210], C = [130, 40], m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], foot = (q, a, b) => { const d = [b[0] - a[0], b[1] - a[1]], t = ((q[0] - a[0]) * d[0] + (q[1] - a[1]) * d[1]) / (d[0] ** 2 + d[1] ** 2); return [a[0] + d[0] * t, a[1] + d[1] * t]; };
    const T = { a: 'Höhe', b: 'Seitenhalbierende', c: 'Mittelsenkrechte', d: 'Winkelhalbierende' }, a = M.dist(B, C), b = M.dist(A, C);
    const L = { a: [C, foot(C, A, B)], b: [C, m(A, B)], c: [[m(A, B)[0], 226], [m(A, B)[0], 30]], d: [C, [A[0] + (B[0] - A[0]) * b / (a + b), 210]] }, seg = L[p.l];
    el.innerHTML = svg(360, 236, `<path d="${path([A, B, C], true)}" fill="${TINT.gelb}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/><path d="${path(seg)}" stroke="${HEX.pink}" stroke-width="6" stroke-linecap="round"/>${txt(24, 226, 'A')}${txt(348, 226, 'B')}${txt(130, 28, 'C')}`, 'Dreieck mit einer besonderen Linie');
  };
  P.gross = (p, el) => { // Gesetz der großen Zahlen: relative Häufigkeit gegen Wahrscheinlichkeit
    const c = p.out.map(() => 0), tr = []; let n = 0;
    const step = () => { let r = Math.random(), i = 0; while (i < p.out.length - 1 && (r -= p.out[i][1]) > 0) i++; c[i]++; n++; };
    const draw = () => {
      const q = p.out[p.i || 0][1], Y = v => 130 - 120 * v / Math.min(1, q * 2.4), W0 = 340;
      const ln = tr.length > 1 ? `<path d="${path(tr.map((v, i) => [40 + W0 * i / (tr.length - 1), Math.max(6, Y(v))]))}" fill="none" stroke="${HEX.blau}" stroke-width="4" stroke-linejoin="round"/>` : '';
      el.innerHTML = `${svg(392, 144, `<path d="M40 8V130H384" fill="none" stroke="${INK}" stroke-width="3.5"/>${p.secret ? '' : `<path d="M40 ${f1(Y(q))}H384" stroke="${ROT}" stroke-width="3" stroke-dasharray="8 6"/>`}${ln}`, 'Verlauf der relativen Häufigkeit')}<div class="lln">${p.out.map(([l], i) => `<span><b>${l}</b>${c[i]}-mal<br>${n ? de(c[i] / n * 100, 1) : 0} %</span>`).join('')}</div><div class="tools">${[1, 10, 1000].map(k => `<button class="tool" data-n="${k}">${k}×</button>`).join('')}</div><p class="note">${n} Versuche. Die Linie zeigt „${p.out[p.i || 0][0]}“.</p>`;
    };
    on(el, 'button', b => { const k = +b.dataset.n; for (let i = 0; i < k; i++) { step(); if (k < 100 || i % 20 === 0) tr.push(c[p.i || 0] / n); } if (tr.length > 400) tr.splice(0, tr.length, ...tr.filter((_, i) => i % 2)); draw(); el.querySelector(`[data-n="${k}"]`).focus({ preventScroll: true }); }); draw();
  };
  P.reihe = (p, el) => { el.innerHTML = `<div class="seq">${p.rows.map(r => `<div class="${r.includes('?') ? 'ask' : ''}">${fmt(r)}</div>`).join('')}</div>`; };
  P.strich = (p, el) => { el.innerHTML = `<div class="tally">${p.rows.map(([n, v]) => `<div><b>${n}</b><span>${Array.from({ length: Math.ceil(v / 5) }, (_, i) => { const k = Math.min(5, v - i * 5); return `<svg viewBox="0 0 44 34" aria-hidden="true"><path d="${[0, 1, 2, 3].filter(j => j < k).map(j => `M${7 + j * 9} 4V30`).join('')}${k === 5 ? 'M2 27L40 7' : ''}" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/></svg>`; }).join('')}</span></div>`).join('')}</div>`; };

  P.zitat = (p, el) => { el.innerHTML = `<p class="bubble solo">${p.t}</p>`; };
  P.stichprobe = (p, el) => { // 60 Kinder, ein Teil davon treibt Sport (blau)
    const k = shuffle([...Array(60)].map((_, i) => i < 24)); let pick = [];
    const draw = () => { const n = pick.filter(i => k[i]).length; el.innerHTML = `<div class="crowd">${k.map((s, i) => `<i class="${s ? 'b' : ''}${pick.includes(i) ? ' p' : ''}"></i>`).join('')}</div><div class="tools"><button class="tool">Zufällig 10 ziehen</button></div><p class="note">${pick.length ? `In der Stichprobe: ${n} von 10 blau. In der ganzen Schule: 40 %.` : 'Blau treibt regelmäßig Sport.'}</p>`; };
    on(el, 'button', () => { pick = shuffle([...Array(60).keys()]).slice(0, 10); draw(); el.querySelector('button').focus({ preventScroll: true }); }); draw();
  };

  globalThis.Labor = { V, SOLID };
})();
