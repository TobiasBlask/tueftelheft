// Interaktive Aufgaben. Jede Funktion bekommt (Aufgabe, Element) und liefert { check, reveal }.
(() => {
  const L = Logic;
  const HEX = { blau: '#2f7de1', gelb: '#ffc933', pink: '#f0588c', green: '#2fae74' };
  const INK = '#1b2559';
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sleep = ms => new Promise(r => setTimeout(r, calm() ? 0 : ms));
  const frac = (a, b) => `<span class="frac" role="img" aria-label="${a} durch ${b === '?' ? 'unbekannt' : b}"><span>${a}</span><span>${b}</span></span>`;
  // √(…) und √9 mit Strich über allem, was unter der Wurzel steht. Die Klammern bleiben im Text, aber unsichtbar.
  const RADIKAL = '<svg viewBox="0 0 10 20" preserveAspectRatio="none" aria-hidden="true"><path d="M.6 12.4L3 11l3.2 8L10 .8" vector-effect="non-scaling-stroke"/></svg>';
  const wurzel = t => {
    let o = ''; for (let i = 0; i < t.length; i++) {
      if (t[i] !== '√') { o += t[i]; continue; }
      let n = 0, j = i + 1; if (t[j] === '(') { for (; j < t.length; j++) { if (t[j] === '(') n++; if (t[j] === ')' && !--n) break; } if (j < t.length) { o += `<span class="wurzel"><i>√(</i>${RADIKAL}<span>${wurzel(t.slice(i + 2, j))}</span><i>)</i></span>`; i = j; continue; } o += '√'; continue; }
      const z = /^(\d+(?: \d{3}(?!\d))*(?:,\d+)?|[a-zA-Z]²?(?![\p{L}\d])|\{[^/}]+\/[^}]+\})/u.exec(t.slice(j)); if (!z) { o += '√'; continue; } o += `<span class="wurzel"><i>√</i>${RADIKAL}<span>${z[0]}</span></span>`; i += z[0].length;
    } return o;
  };
  const fmt = t => (String(t).includes('√') ? wurzel(String(t)) : String(t)).replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u202f').replace(/(\d|\?) (€|%|°|[kcdm]?m[²³]?|[mk]?g|ml|l|kB|h|s|min|km\/h)(?![\wäöüß²³])/g, '$1\u00a0$2').replace(/ ([·:=≈+−×]) (?=[\d(x{])/g, '\u00a0$1 ').replace(/([·:+−×]) (?=[\wäöü²³]{1,4}[.,?!]?(?:\s[A-ZÄÖÜ]|$))/g, '$1\u00a0').replace(/\^\{([^}]+)\}/g, '<sup>$1</sup>').replace(/\{([^/}]+)\/([^}]+)\}/g, (_, a, b) => frac(a, b));
  const on = (el, sel, fn) => el.addEventListener('click', e => { const b = e.target.closest(sel); if (b && el.contains(b) && !b.disabled) fn(b); });

  // ---------- Bausteine ----------
  const robotSvg = (cls = '') => `<svg class="robot ${cls}" viewBox="0 0 40 40" aria-hidden="true"><rect x="7" y="9" width="26" height="25" rx="7" fill="${INK}"/><path d="M20 1l6 8H14z" fill="${HEX.pink}"/><circle cx="15" cy="17" r="3.4" fill="#fff"/><circle cx="25" cy="17" r="3.4" fill="#fff"/><circle cx="15" cy="16" r="1.5" fill="${INK}"/><circle cx="25" cy="16" r="1.5" fill="${INK}"/><rect x="3" y="15" width="4" height="13" rx="2" fill="#7f8bb8"/><rect x="33" y="15" width="4" height="13" rx="2" fill="#7f8bb8"/></svg>`;
  const flagSvg = `<svg class="flag" viewBox="0 0 40 40" aria-hidden="true"><path d="M12 35V6" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><path d="M13 7l19 6-19 8z" fill="${HEX.green}"/></svg>`;
  const CMD = { F: ['↑', 'Vor'], L: ['↺', 'Links drehen'], R: ['↻', 'Rechts drehen'] };
  const chip = c => `<span class="chip" title="${CMD[c][1]}" aria-label="${CMD[c][1]}">${CMD[c][0]}</span>`;

  function board(t) {
    let cells = '';
    for (let y = 0; y < t.h; y++) for (let x = 0; x < t.w; x++) {
      const wall = t.walls && t.walls.some(([a, b]) => a === x && b === y);
      const goal = t.goal && t.goal[0] === x && t.goal[1] === y;
      cells += `<i class="cell${wall ? ' wall' : ''}" data-c="${x},${y}">${goal ? flagSvg : ''}</i>`;
    }
    return `<div class="board" style="--w:${t.w};--h:${t.h}" role="img" aria-label="Spielfeld, ${t.w} mal ${t.h} Felder">${cells}<div class="bot">${robotSvg()}</div></div>`;
  }
  function placeBot(el, p, turn) {
    el.querySelector('.bot').style.transform = `translate(${p.x * 100}%, ${p.y * 100}%) rotate(${(turn ?? p.dir) * 90}deg)`;
  }

  function bar(n, filled, tap) {
    return `<div class="bar" style="--n:${n}">${Array.from({ length: n }, (_, i) => tap
      ? `<button class="seg" data-i="${i}" aria-pressed="false" aria-label="Stück ${i + 1} von ${n}"></button>`
      : `<span class="seg${i < filled ? ' on' : ''}"></span>`).join('')}</div>`;
  }
  const setSeg = (b, v) => { b.classList.toggle('on', v); b.setAttribute('aria-pressed', v); };

  function wheelSvg(cells, tap) {
    const n = cells.length, pt = (i, r) => { const a = i / n * 2 * Math.PI - Math.PI / 2; return `${(100 + r * Math.cos(a)).toFixed(2)} ${(100 + r * Math.sin(a)).toFixed(2)}`; };
    return `<svg class="wheel" viewBox="0 0 200 200">${cells.map((c, i) => `<path d="M100 100L${pt(i, 94)}A94 94 0 0 1 ${pt(i + 1, 94)}Z" fill="${HEX[c]}" stroke="${INK}" stroke-width="3" stroke-linejoin="round" data-i="${i}" ${tap ? `class="tap" role="button" tabindex="0" aria-label="Feld ${i + 1}: ${c}"` : ''}/>`).join('')}<circle cx="100" cy="100" r="13" fill="#fff" stroke="${INK}" stroke-width="3" pointer-events="none"/></svg>`;
  }

  function scaleHtml(s) {
    const pan = (x, n) => `<div class="pan"><div class="load">${'<span class="xbox">x</span>'.repeat(x)}${'<span class="unit"></span>'.repeat(n)}${!x && !n ? '<span class="zero">0</span>' : ''}</div></div>`;
    return `<div class="scale" role="img" aria-label="Waage: ${eq(s)}">${pan(s[0], s[1])}${pan(s[2], s[3])}<div class="beam"></div><div class="stand"></div></div>`;
  }
  const side = (x, n) => [x ? (x === 1 ? 'x' : x + 'x') : '', n ? n : ''].filter(Boolean).join(' + ') || '0';
  const eq = s => `${side(s[0], s[1])} = ${side(s[2], s[3])}`;

  // Schaltung als Baum: links die Schalter, rechts die Lampe
  function circuit(expr, inp, blind) {
    const NAMES = { and: 'UND', or: 'ODER', not: 'NICHT' };
    const depth = e => typeof e === 'string' ? 0 : 1 + Math.max(...e.slice(1).map(depth));
    const D = depth(expr), gapX = 112, gapY = 66, X = d => 40 + d * gapX;
    let row = 0, wires = '', nodes = '';
    const live = e => !blind && L.evalGate(e, inp);
    const wire = (a, b, lit) => { const m = (a[0] + b[0]) / 2; wires += `<path d="M${a[0]} ${a[1]}H${m}V${b[1]}H${b[0]}" fill="none" stroke="${lit ? '#f5a800' : '#a9b3d3'}" stroke-width="${lit ? 6 : 4}" stroke-linejoin="round"/>`; };
    function draw(e) {
      if (typeof e === 'string') {
        const y = 36 + row++ * gapY, v = !!inp[e];
        nodes += `<g class="tap" role="switch" tabindex="0" aria-checked="${v}" aria-label="Schalter ${e}" data-k="${e}"><rect x="${X(0) - 34}" y="${y - 24}" width="68" height="48" rx="24" fill="${v ? HEX.gelb : '#fff'}" stroke="${INK}" stroke-width="3"/><circle cx="${X(0) + (v ? 11 : -11)}" cy="${y}" r="17" fill="${INK}"/><text x="${X(0) + (v ? 11 : -11)}" y="${y + 6}" fill="#fff">${e}</text></g>`;
        return [X(0) + 34, y, e];
      }
      const kids = e.slice(1).map(draw), d = depth(e), y = kids.reduce((s, k) => s + k[1], 0) / kids.length;
      kids.forEach((k, i) => wire(k, [X(d) - 34, y + (kids.length > 1 ? (i ? 10 : -10) : 0)], live(e[i + 1]) || (typeof e[i + 1] === 'string' && inp[e[i + 1]])));
      nodes += `<g><rect x="${X(d) - 34}" y="${y - 23}" width="68" height="46" rx="10" fill="#fff" stroke="${INK}" stroke-width="3"/><text x="${X(d)}" y="${y + 5}" fill="${INK}" style="font-size:15px">${NAMES[e[0]]}</text></g>`;
      return [X(d) + 34, y, e];
    }
    const out = draw(expr), lit = live(expr), lx = X(D + 1) - 20;
    wire(out, [lx - 26, out[1]], lit);
    const lamp = `<g class="lamp">${lit ? `<circle cx="${lx}" cy="${out[1]}" r="38" fill="${HEX.gelb}" opacity=".35"/>` : ''}<circle cx="${lx}" cy="${out[1]}" r="26" fill="${blind ? '#e7ebf8' : lit ? HEX.gelb : '#fff'}" stroke="${INK}" stroke-width="3"/>${blind ? `<text x="${lx}" y="${out[1] + 7}" fill="${INK}" style="font-size:20px">?</text>` : `<path d="M${lx - 9} ${out[1] + 6}l5-13 4 9 4-9 5 13" fill="none" stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`}</g>`;
    return `<svg class="circuit" viewBox="0 0 ${lx + 46} ${Math.max(row * gapY + 8, 92)}" style="max-width:${(lx + 46) * 1.25}px">${wires}${nodes}${lamp}</svg>`;
  }
  // Tippen oder Leertaste/Enter auf SVG-Elementen, Fokus bleibt nach dem Neuzeichnen erhalten
  function tapSvg(el, attr, fn) {
    const go = e => {
      const b = e.target.closest('.tap'); if (!b) return;
      if (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault(); const v = b.getAttribute(attr); fn(v);
      if (e.type === 'keydown') el.querySelector(`.tap[${attr}="${v}"]`)?.focus();
    };
    el.addEventListener('click', go); el.addEventListener('keydown', go);
  }

  const minus = n => String(+n.toFixed(2)).replace('-', '−').replace('.', ',');
  const ticks = (min, max, steps) => Array.from({ length: steps + 1 }, (_, i) => { const v = min + i * (max - min) / steps, whole = Number.isInteger(v); return `<i class="${whole ? 'big' : ''}${v === 0 && min < 0 ? ' null' : ''}" style="left:${i / steps * 100}%">${whole ? `<b>${minus(v)}</b>` : ''}</i>`; }).join('');
  function angleSvg(a, grip) {
    const r = a * Math.PI / 180, q = R => [160 + R * Math.cos(r), 168 - R * Math.sin(r)], [x, y] = q(136), [cx, cy] = q(52);
    return `<svg class="angle" viewBox="0 0 320 190" ${grip ? 'aria-hidden="true"' : 'role="img" aria-label="Ein Winkel"'}><path d="M160 168H212A52 52 0 0 0 ${cx} ${cy}Z" fill="${HEX.pink}" opacity=".55"/><path d="M160 168H300M160 168L${x} ${y}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><circle cx="160" cy="168" r="7" fill="${INK}"/>${grip ? `<circle cx="${x}" cy="${y}" r="15" fill="${HEX.gelb}" stroke="${INK}" stroke-width="4"/>` : ''}</svg>`;
  }

  // ---------- Aufgaben ----------
  const W = {
    choice(t, el) {
      let pick = null;
      const pic = document.createElement('div'); el.append(pic); picture(t.sim ? { k: 'sim' } : t.pic, pic);
      const box = document.createElement('div'); const kurz = t.options.every(o => o.length < 16); box.className = 'options' + (kurz ? ' short' : '') + (kurz && t.options.some(o => o.length >= 12) ? ' lang' : ''); box.setAttribute('role', 'radiogroup'); el.append(box);
      box.innerHTML = t.options.map((o, i) => `<button class="option" role="radio" aria-checked="false" data-i="${i}">${fmt(o)}</button>`).join('');
      const set = i => { pick = i; box.querySelectorAll('button').forEach((b, j) => b.setAttribute('aria-checked', j === i)); };
      on(box, 'button', b => set(+b.dataset.i));
      return {
        check: () => pick === null ? { empty: 'Tippe zuerst eine Antwort an.' } : { ok: pick === t.answer, v: t.options[pick], msg: 'Das passt noch nicht.' },
        reveal: () => set(t.answer)
      };
    },

    number(t, el) {
      const pic = document.createElement('div'); el.append(pic); picture(t.pic, pic);
      const pre = t.unit === '= x';
      el.insertAdjacentHTML('beforeend', `<div class="numrow">${pre ? '<span>x =</span>' : ''}${t.sign ? '<button class="tool" aria-label="Vorzeichen wechseln">±</button>' : ''}<input class="num" ${t.frac ? 'placeholder="z. B. 3/4"' : 'inputmode="decimal"'} autocomplete="off" aria-label="Deine Antwort">${t.unit && !pre ? `<span>${t.unit}</span>` : ''}</div>`);
      const inp = el.querySelector('.num');
      if (t.sign) el.querySelector('.numrow button').onclick = () => { inp.value = /^\s*[-−–]/.test(inp.value) ? inp.value.replace(/^\s*[-−–]\s*/, '') : '−' + inp.value.trim(); inp.focus(); };
      return {
        check: () => { const v = t.frac ? Mathe.parseValue(inp.value) : L.parseNumber(inp.value); return v === null ? { empty: t.frac ? 'Schreibe einen Bruch wie 3/4 oder eine Zahl in das Feld.' : 'Schreibe eine Zahl in das Feld.' } : { ok: Mathe.near(v, t.answer, t.tol), v, msg: `${inp.value.trim()} ist es noch nicht.` }; },
        reveal: () => { inp.value = t.show || Mathe.de(t.answer, 6); }
      };
    },

    hundred(t, el) {
      let n = 0;
      el.innerHTML = `<div class="hundred tap100">${'<i></i>'.repeat(100)}</div><div class="eq"></div><input class="slim" type="range" min="0" max="100" value="0" aria-label="Gefärbte Kästchen">`;
      const cells = [...el.querySelectorAll('.hundred i')], inp = el.querySelector('input'), box = el.querySelector('.hundred');
      const draw = () => { cells.forEach((c, i) => c.classList.toggle('on', i < n)); el.querySelector('.eq').textContent = `${n} von 100`; inp.value = n; };
      let drag = false;
      const move = e => { const r = box.getBoundingClientRect(), cl = v => Math.max(0, Math.min(9, Math.floor(v * 10))); n = cl((e.clientX - r.left) / r.width) * 10 + cl((e.clientY - r.top) / r.height) + 1; draw(); };
      box.addEventListener('pointerdown', e => { drag = true; box.setPointerCapture(e.pointerId); move(e); });
      box.addEventListener('pointermove', e => drag && move(e));
      ['pointerup', 'pointercancel'].forEach(k => box.addEventListener(k, () => { drag = false; }));
      inp.addEventListener('input', () => { n = +inp.value; draw(); }); draw();
      return {
        check: () => !n ? { empty: 'Tippe oder ziehe im Feld, um Kästchen zu färben.' } : { ok: n === t.target, msg: `${n} von 100 Kästchen sind zu ${n < t.target ? 'wenig' : 'viel'}.` },
        reveal: () => { n = t.target; draw(); }
      };
    },

    mirror(t, el) {
      const key = (x, y) => `${x},${y}`, given = new Set(t.cells.map(c => key(...c))), want = L.mirrorCells(t).map(c => key(...c));
      const free = (x, y) => t.sym === 'h' ? y >= t.h / 2 : t.sym === 'vh' ? x >= t.w / 2 || y >= t.h / 2 : x >= t.w / 2;
      let html = '';
      for (let y = 0; y < t.h; y++) for (let x = 0; x < t.w; x++) html += free(x, y) ? `<button data-c="${key(x, y)}" aria-pressed="false" aria-label="Spalte ${x + 1}, Reihe ${y + 1}"></button>` : `<i class="${given.has(key(x, y)) ? 'on' : ''}"></i>`;
      el.innerHTML = `<div class="mirror" style="--w:${t.w}">${html}${t.sym.includes('v') ? '<span class="axv"></span>' : ''}${t.sym.includes('h') ? '<span class="axh"></span>' : ''}${t.sym === 'p' ? '<span class="axp"></span>' : ''}</div>`;
      const all = [...el.querySelectorAll('button')], got = () => all.filter(b => b.getAttribute('aria-pressed') === 'true').map(b => b.dataset.c);
      on(el, 'button', b => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'));
      return {
        check: () => {
          const g = got(), wrong = g.filter(c => !want.includes(c)).length;
          return !g.length ? { empty: 'Tippe auf die leeren Kästchen.' } : wrong ? { ok: false, msg: wrong === 1 ? 'Ein Kästchen liegt falsch.' : `${wrong} Kästchen liegen falsch.` } : { ok: g.length === want.length, msg: 'Alles richtig bis hierher, aber es fehlt noch etwas.' };
        },
        reveal: () => all.forEach(b => b.setAttribute('aria-pressed', want.includes(b.dataset.c)))
      };
    },

    angle(t, el) {
      let a = 20, drag = false, moved = false;
      const draw = () => { el.querySelector('.aw').innerHTML = angleSvg(a, true); if (t.read) el.querySelector('.eq').textContent = a + '°'; el.querySelector('input').value = a; };
      el.innerHTML = `<div class="aw"></div>${t.read ? '<div class="eq"></div>' : ''}<input class="slim" type="range" min="5" max="175" step="5" aria-label="Winkel">`;
      const aw = el.querySelector('.aw');
      const move = e => {
        const r = aw.querySelector('svg').getBoundingClientRect(), k = r.width / 320;
        const d = Math.atan2(r.top + 168 * k - e.clientY, e.clientX - r.left - 160 * k) * 180 / Math.PI;
        a = Math.max(5, Math.min(175, Math.round((d < -90 ? 180 : d) / 5) * 5)); moved = true; draw();
      };
      aw.addEventListener('pointerdown', e => { drag = true; aw.setPointerCapture(e.pointerId); move(e); });
      aw.addEventListener('pointermove', e => drag && move(e));
      ['pointerup', 'pointercancel'].forEach(n => aw.addEventListener(n, () => { drag = false; }));
      el.querySelector('input').addEventListener('input', e => { a = +e.target.value; moved = true; draw(); });
      draw();
      return {
        check: () => !moved ? { empty: 'Ziehe am gelben Punkt.' } : { ok: a >= t.lo && a <= t.hi, msg: `Dein Winkel hat ${a}°. Er ist zu ${a < t.lo ? 'klein' : 'groß'}.` },
        reveal: () => { a = t.solution; moved = true; draw(); }
      };
    },

    pick(t, el) {
      el.innerHTML = `<div class="nums">${Array.from({ length: t.n }, (_, i) => `<button aria-pressed="false" data-v="${i + 1}">${i + 1}</button>`).join('')}</div>`;
      const all = [...el.querySelectorAll('button')], got = () => all.filter(b => b.getAttribute('aria-pressed') === 'true').map(b => +b.dataset.v);
      on(el, 'button', b => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'));
      return {
        check: () => got().length ? L.checkPick(t.answer, got()) : { empty: 'Tippe die passenden Zahlen an.' },
        reveal: () => all.forEach(b => b.setAttribute('aria-pressed', t.answer.includes(+b.dataset.v)))
      };
    },

    stacks(t, el) {
      let v = [...t.start], hand = 0; const MAX = 10;
      const draw = () => {
        el.innerHTML = `<div class="stacks">${v.map((n, i) => `<div><div class="tower">${'<i></i>'.repeat(n)}</div><b>${t.labels[i]}: ${n}</b><div class="pm"><button data-i="${i}" data-d="-1" aria-label="${t.labels[i]}: einen Klotz weg" ${n ? '' : 'disabled'}>−</button><button data-i="${i}" data-d="1" aria-label="${t.labels[i]}: einen Klotz dazu" ${n >= MAX || (t.goal.level && !hand) ? 'disabled' : ''}>+</button></div></div>`).join('')}</div>${t.goal.level ? `<div class="hand" aria-live="polite">In der Hand: ${'<i></i>'.repeat(hand) || '0'}</div>` : ''}`;
      };
      on(el, 'button', b => { const { i, d } = b.dataset; v[i] += +d; hand -= +d; draw(); const x = el.querySelector(`[data-i="${i}"][data-d="${d}"]`); if (!x.disabled) x.focus({ preventScroll: true }); });
      draw();
      return {
        check: () => t.goal.level && hand ? { empty: 'Lege zuerst alle Klötze aus der Hand ab.' } : v.join() === t.start.join() ? { empty: 'Verändere die Säulen mit + und −.' } : L.checkStacks(t.goal, v),
        reveal: () => { v = [...t.solution]; hand = 0; draw(); }
      };
    },

    fraction(t, el) {
      el.innerHTML = `<div class="bars">${t.ref ? bar(t.ref[1], t.ref[0]) : ''}${bar(t.parts, 0, true)}</div>`;
      const segs = [...el.querySelectorAll('button.seg')];
      on(el, '.seg', b => setSeg(b, !b.classList.contains('on')));
      const count = () => segs.filter(s => s.classList.contains('on')).length;
      return {
        check: () => !count() ? { empty: 'Tippe auf die Stücke, um sie zu färben.' } : { ok: count() === t.target, msg: `Du hast ${count()} von ${t.parts} Stücken gefärbt.` },
        reveal: () => segs.forEach((s, i) => setSeg(s, i < t.target))
      };
    },

    line(t, el) {
      const pos = i => i / t.steps * 100, start = t.start || 0;
      el.innerHTML = `<div class="nline${t.steps > 8 ? ' dense' : ''}${t.steps > 8 && Math.abs(t.max) >= 100 ? ' eng' : ''}"><div class="axis">${ticks(t.min, t.max, t.steps)}<span class="walk"></span>${t.start ? `<span class="origin" style="left:${pos(start)}%"></span>` : ''}<span class="dot"></span></div><input type="range" min="0" max="${t.steps}" value="${start}" aria-label="Punkt auf dem Zahlenstrahl"></div>`;
      const r = el.querySelector('input');
      const draw = () => { el.querySelector('.dot').style.left = pos(+r.value) + '%'; const k = el.querySelector('.walk').style; k.left = pos(Math.min(+r.value, start)) + '%'; k.width = pos(Math.abs(+r.value - start)) + '%'; r.setAttribute('aria-valuetext', t.start ? minus(t.min + r.value * (t.max - t.min) / t.steps) : `${r.value} von ${t.steps} Schritten`); };
      r.addEventListener('input', draw); draw();
      return {
        check: () => +r.value === start ? { empty: 'Ziehe den Punkt an die richtige Stelle.' } : { ok: +r.value === t.answer, msg: +r.value < t.answer ? 'Der Punkt muss weiter nach rechts.' : 'Der Punkt muss weiter nach links.' },
        reveal: () => { r.value = t.answer; draw(); }
      };
    },

    rect(t, el) {
      const GW = 10, GH = 8; let w = 2, h = 1, drag = false;
      el.innerHTML = `<div class="gridwrap"><div class="gridpad"><div class="sel"><span class="lw"></span><span class="lh"></span><b class="grip"></b></div></div></div>
        <div class="steppers">${[['w', 'Länge'], ['h', 'Breite']].map(([k, n]) => `<div class="stepper"><button data-k="${k}" data-d="-1" aria-label="${n} kleiner">−</button><span>${n} <b data-v="${k}"></b></span><button data-k="${k}" data-d="1" aria-label="${n} größer">+</button></div>`).join('')}</div>`;
      const pad = el.querySelector('.gridpad'), sel = el.querySelector('.sel');
      const clamp = (v, m) => Math.max(1, Math.min(m, v));
      const draw = () => {
        sel.style.width = w / GW * 100 + '%'; sel.style.height = h / GH * 100 + '%';
        el.querySelector('.lw').textContent = w; el.querySelector('.lh').textContent = h;
        el.querySelector('[data-v=w]').textContent = w; el.querySelector('[data-v=h]').textContent = h;
      };
      const move = e => { const r = pad.getBoundingClientRect(); w = clamp(Math.ceil((e.clientX - r.left) / r.width * GW), GW); h = clamp(Math.ceil((e.clientY - r.top) / r.height * GH), GH); draw(); };
      pad.addEventListener('pointerdown', e => { drag = true; pad.setPointerCapture(e.pointerId); move(e); });
      pad.addEventListener('pointermove', e => drag && move(e));
      ['pointerup', 'pointercancel'].forEach(n => pad.addEventListener(n, () => { drag = false; }));
      on(el, '.stepper button', b => { if (b.dataset.k === 'w') w = clamp(w + +b.dataset.d, GW); else h = clamp(h + +b.dataset.d, GH); draw(); });
      draw();
      return { check: () => L.checkRect(t.goal, w, h), reveal: () => { [w, h] = t.solution; draw(); } };
    },

    wheel(t, el) {
      let cells = Array(t.n).fill(t.colors[0]);
      const count = c => cells.filter(x => x === c).length;
      const draw = () => { el.innerHTML = wheelSvg(cells, true) + `<div class="legend">${t.colors.map(c => `<span><i style="background:${HEX[c]}"></i>${c[0].toUpperCase() + c.slice(1)}: <b>${count(c)}</b></span>`).join('')}</div>`; };
      tapSvg(el, 'data-i', i => { cells[i] = t.colors[(t.colors.indexOf(cells[i]) + 1) % t.colors.length]; draw(); });
      draw();
      return {
        check: () => ({ ok: Object.entries(t.goal).every(([c, n]) => count(c) === n), msg: `Gerade sind ${count('blau')} von ${t.n} Feldern blau.` }),
        reveal: () => { cells = Array(t.n).fill('gelb'); let i = 0; for (const c of t.colors.slice(1)) for (let k = 0; k < (t.goal[c] || 0); k++) cells[i++] = c; draw(); }
      };
    },

    balance(t, el) {
      let hist = [t.s];
      const cur = () => hist[hist.length - 1];
      const draw = () => {
        const s = cur();
        el.innerHTML = `${scaleHtml(s)}<div class="eq">${eq(s)}</div><div class="tools">${L.BALANCE_OPS.map(o => `<button class="tool" data-op="${o.id}" ${o.can(s) ? '' : 'disabled'} aria-label="Beide Seiten ${o.label}">${o.label}</button>`).join('')}<button class="tool soft" data-op="undo" ${hist.length > 1 ? '' : 'disabled'}>Zurück</button></div><p class="note">Jeder Knopf wirkt auf beide Seiten.</p>`;
      };
      on(el, '.tool', b => {
        const id = b.dataset.op;
        if (id === 'undo') hist.pop(); else hist.push(L.BALANCE_OPS.find(o => o.id === id).run(cur()));
        draw();
        const again = el.querySelector(`[data-op=${id}]`); if (again && !again.disabled) again.focus({ preventScroll: true });
      });
      draw();
      return {
        check: () => hist.length === 1 ? { empty: 'Probiere die Knöpfe unter der Waage aus.' } : { ok: L.balanceSolved(cur()), msg: 'x steht noch nicht allein.' },
        reveal: async () => { hist = [t.s]; draw(); for (const id of L.solveBalance(t.s)) { await sleep(350); hist.push(L.BALANCE_OPS.find(o => o.id === id).run(cur())); draw(); } }
      };
    },

    gates(t, el) {
      const inp = { ...(t.init || {}) }; let blind = !!t.blind;
      const draw = () => { el.innerHTML = circuit(t.expr, inp, blind); };
      tapSvg(el, 'data-k', k => { inp[k] = !inp[k]; blind = !!t.blind; draw(); });
      draw();
      return {
        check: () => { blind = false; draw(); return L.checkGate(t, inp); },
        reveal: () => {
          const keys = [...new Set([t.expr].flat(9).filter(x => /^[A-Z]$/.test(x)))];
          for (let m = 0; m < 2 ** keys.length; m++) { keys.forEach((k, i) => { inp[k] = !!(m >> i & 1); }); if (L.checkGate(t, inp).ok) break; }
          blind = false; draw();
        }
      };
    },

    robot(t, el) {
      let prog = [], rep = 1, busy = false;
      el.innerHTML = `${board(t)}<div class="program" aria-live="polite"></div><div class="tools">${Object.entries(CMD).map(([k, [s, n]]) => `<button class="tool cmd" data-c="${k}"><b>${s}</b>${n}</button>`).join('')}<button class="tool soft" data-c="del">Löschen</button></div>`;
      const home = () => placeBot(el, t.start);
      const draw = () => {
        el.querySelector('.program').innerHTML = `<div class="slots">${Array.from({ length: t.max }, (_, i) => prog[i] ? chip(prog[i]) : '<span class="slot"></span>').join('')}</div>${t.repeat ? `<div class="stepper"><button data-r="-1" aria-label="Weniger Wiederholungen">−</button><span><b>${rep}</b>-mal</span><button data-r="1" aria-label="Mehr Wiederholungen">+</button></div>` : ''}`;
        el.querySelectorAll('.cmd').forEach(b => { b.disabled = prog.length >= t.max; });
        el.querySelector('.soft').disabled = !prog.length;
      };
      on(el, 'button', b => {
        if (busy) return;
        if (b.dataset.r) rep = Math.max(1, Math.min(9, rep + +b.dataset.r));
        else if (b.dataset.c === 'del') prog.pop();
        else prog.push(b.dataset.c);
        home(); draw();
      });
      home(); draw();
      async function play() {
        busy = true;
        const res = L.runRobot(t, prog, rep); let turn = t.start.dir;
        for (let i = 0; i < res.path.length; i++) {
          if (i) { const d = (res.path[i].dir - res.path[i - 1].dir + 4) % 4; turn += d === 3 ? -1 : d; }
          placeBot(el, res.path[i], turn); await sleep(280);
        }
        if (res.crashed) { const b = el.querySelector('.robot'); b.classList.remove('bump'); void b.getBoundingClientRect(); b.classList.add('bump'); await sleep(350); }
        busy = false; return res;
      }
      return {
        check: async () => {
          if (!prog.length) return { empty: 'Baue zuerst ein Programm aus den Befehlen.' };
          const r = await play();
          return { ok: r.ok, msg: r.crashed ? 'Rums! Da ging es nicht weiter.' : 'Der Roboter ist noch nicht auf dem Feld mit der Fahne stehen geblieben.' };
        },
        reveal: async () => { prog = [...t.solution]; rep = t.solRepeat || 1; draw(); await play(); }
      };
    }
  };

  // ---------- Grafiken zu Fragen ----------
  const PIP = { 1: [5], 2: [1, 9], 3: [1, 5, 9], 4: [1, 3, 7, 9], 5: [1, 3, 5, 7, 9], 6: [1, 3, 4, 6, 7, 9] };
  const die = (n, c = '#fff', p = INK) => `<svg class="die" viewBox="0 0 40 40" role="img" aria-label="Würfel ${n}"><rect x="2" y="2" width="36" height="36" rx="8" fill="${c}" stroke="${INK}" stroke-width="2.5"/>${PIP[n].map(i => `<circle cx="${10 + (i - 1) % 3 * 10}" cy="${10 + Math.floor((i - 1) / 3) * 10}" r="3.4" fill="${p}"/>`).join('')}</svg>`;
  const face = (c, mood = 1) => `<svg class="face" viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="27" fill="${c}" stroke="${INK}" stroke-width="3"/><circle cx="21" cy="26" r="3.5" fill="${INK}"/><circle cx="39" cy="26" r="3.5" fill="${INK}"/><path d="M20 39q10 ${mood ? 8 : -6} 20 0" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/></svg>`;

  const P = {
    pizza(p, el) {
      const c = i => { const a = i / p.n * 2 * Math.PI - Math.PI / 2; return [100 + 90 * Math.cos(a), 100 + 90 * Math.sin(a)]; };
      el.innerHTML = `<svg class="wheel" viewBox="0 0 200 200" role="img" aria-label="Pizza mit ${p.n} Stücken, ${p.eaten} fehlen">${Array.from({ length: p.n }, (_, i) => { const [a, b] = c(i), [d, e] = c(i + 1), m = (i + .5) / p.n * 2 * Math.PI - Math.PI / 2, gone = i < p.eaten; return `<path d="M100 100L${a} ${b}A90 90 0 0 1 ${d} ${e}Z" fill="${gone ? 'none' : HEX.gelb}" stroke="${INK}" stroke-width="3" stroke-linejoin="round" ${gone ? 'stroke-dasharray="5 6" opacity=".45"' : ''}/>${gone ? '' : `<circle cx="${100 + 60 * Math.cos(m)}" cy="${100 + 60 * Math.sin(m)}" r="9" fill="${HEX.pink}"/>`}`; }).join('')}</svg>`;
    },
    bars(p, el) { el.innerHTML = `<div class="bars labeled">${p.rows.map(([a, b]) => `<div>${frac(a, b)}${bar(b, a)}</div>`).join('')}</div>`; },
    tapbar(p, el) {
      el.innerHTML = `<div class="bars">${bar(p.ref[1], p.ref[0])}${bar(p.n, 0, true)}</div>`;
      on(el, 'button.seg', b => setSeg(b, !b.classList.contains('on')));
    },
    turn(p, el) {
      let d = 0;
      el.innerHTML = `<div class="turn">${robotSvg('big')}<button class="tool">↻ Rechts drehen</button></div>`;
      on(el, 'button', () => { d += 90; el.querySelector('.robot').style.transform = `rotate(${d}deg)`; });
    },
    map(p, el) {
      el.innerHTML = `${board(p)}<div class="program"><div class="slots">${[...p.prog].map(chip).join('')}</div>${p.times ? `<b>${p.times}-mal</b>` : ''}</div>`;
      placeBot(el, p);
    },
    rects(p, el) {
      el.innerHTML = `<div class="rects" style="--sw:${p.list.reduce((a, r) => a + r.w, 0)};--mh:${Math.max(...p.list.map(r => r.h))};--n:${p.list.length}">${p.list.map(r => `<div class="srect${p.fence ? ' fence' : ''}${p.plain ? ' plain' : ''}" style="--w:${r.w};--h:${r.h}"><span class="lw">${r.lw ?? ''}</span><span class="lh">${r.lh ?? ''}</span>${r.mid ? `<b>${r.mid}</b>` : ''}</div>`).join('')}</div>`;
    },
    double(p, el) {
      let two = false;
      const draw = () => { el.innerHTML = `<div class="rects"><div class="srect" style="--w:${two ? p.w * 2 : p.w};--h:${p.h}"></div></div><div class="tools"><button class="tool">${two ? 'Halbieren' : 'Länge verdoppeln'}</button></div>`; };
      on(el, 'button', () => { two = !two; draw(); el.querySelector('button').focus({ preventScroll: true }); }); draw();
    },
    dice(p, el) { el.innerHTML = `<div class="row">${[1, 2, 3, 4, 5, 6].map(n => die(n)).join('')}</div>`; },
    wheel(p, el) { el.innerHTML = wheelSvg(p.cells); },
    coins(p, el) { el.innerHTML = `<div class="row">${'<span class="coin">K</span>'.repeat(5)}<span class="coin ask">?</span></div>`; },
    balls(p, el) { el.innerHTML = `<div class="bag">${`<i style="background:#e5383b"></i>`.repeat(p.red)}${`<i style="background:${HEX.blau}"></i>`.repeat(p.blue)}</div>`; },
    matrix(p, el) {
      const six = [1, 2, 3, 4, 5, 6];
      el.innerHTML = `<div class="matrix"><span></span>${six.map(n => die(n, HEX.blau, '#fff')).join('')}${six.map(r => die(r, HEX.pink, '#fff') + six.map(b => `<button aria-pressed="false" aria-label="Rot ${r}, Blau ${b}"></button>`).join('')).join('')}</div><p class="note">Tippe Felder an, um sie zu markieren.</p>`;
      on(el, 'button', b => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'));
    },
    hundreds(p, el) { el.innerHTML = `<div class="hpair">${p.list.map(([l, n]) => `<div><div class="hundred">${Array.from({ length: 100 }, (_, i) => `<i class="${n.length ? ['', 'halb', 'on'][(i % 10 < n[1]) + (i < n[0] * 10)] : i < n ? 'on' : ''}"></i>`).join('')}</div><b>${l}</b></div>`).join('')}</div>`; },
    fold(p, el) {
      const poly = (n, r, off) => Array.from({ length: n }, (_, i) => { const a = (off + i * 360 / n) * Math.PI / 180; return [r * Math.cos(a), r * Math.sin(a)]; });
      const pts = { square: poly(4, 85, 45), tri: poly(3, 85, -90), hex: poly(6, 82, 0), rect: [[-85, -45], [85, -45], [85, 45], [-85, 45]] }[p.shape];
      let a = p.spin ? 0 : 20;
      el.innerHTML = `<div></div><input class="slim" type="range" min="0" max="${p.spin ? 180 : 175}" step="5" value="${a}" aria-label="${p.spin ? 'Sechseck drehen' : 'Linie drehen'}"><p class="note"></p>`;
      const move = p.spin
        ? ([x, y]) => { const r = a * Math.PI / 180; return [x * Math.cos(r) - y * Math.sin(r), x * Math.sin(r) + y * Math.cos(r)]; }
        : ([x, y]) => { const r = -2 * a * Math.PI / 180; return [x * Math.cos(r) + y * Math.sin(r), x * Math.sin(r) - y * Math.cos(r)]; };
      const draw = () => {
        const im = pts?.map(move), fits = !pts || im.every(q => pts.some(o => Math.hypot(o[0] - q[0], o[1] - q[1]) < 1));
        const shape = (P, st) => P ? `<path d="M${P.map(q => q.map(v => v.toFixed(1)).join(' ')).join('L')}Z" ${st}/>` : `<circle r="80" ${st}/>`;
        const r = a * Math.PI / 180, X = 105 * Math.cos(r), Y = -105 * Math.sin(r);
        el.firstElementChild.innerHTML = `<svg class="wheel" viewBox="-110 -110 220 220" aria-hidden="true">${shape(pts, `fill="${fits ? '#8fdcb6' : '#fff0c2'}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"`)}${shape(im, `fill="${HEX.pink}" fill-opacity="${fits ? 0 : .25}" stroke="${HEX.pink}" stroke-width="3" stroke-dasharray="6 6" stroke-linejoin="round"`)}${p.spin ? `<circle r="6" fill="${INK}"/>` : `<path d="M${-X} ${-Y}L${X} ${Y}" stroke="#d92d3a" stroke-width="4" stroke-dasharray="11 7"/>`}</svg>`;
        el.querySelector('.note').textContent = p.spin ? (a ? `Um ${a}° gedreht: ${fits ? 'passt genau.' : 'passt nicht.'}` : 'Schiebe den Regler, um das Sechseck zu drehen.') : fits ? 'Passt genau: Das ist eine Symmetrieachse.' : 'Pink ist das Spiegelbild. Hier passt es nicht.';
      };
      el.querySelector('input').addEventListener('input', e => { a = +e.target.value; draw(); }); draw();
    },
    letters(p, el) {
      let d = 0;
      el.innerHTML = `<div class="row">${p.list.map(l => `<span class="letter"><i>${l}</i></span>`).join('')}</div><div class="tools"><button class="tool">Um 180° drehen</button></div>`;
      on(el, 'button', () => { d += 180; el.querySelectorAll('.letter i').forEach(i => { i.style.transform = `rotate(${d}deg)`; }); });
    },
    flip(p, el) {
      let r = 0, m = 1;
      const P = 'M-100 45L-40 -45L100 -45L40 45Z';
      el.innerHTML = `<svg class="scene" viewBox="-130 -75 260 150" role="img" aria-label="Parallelogramm"><path d="${P}" fill="#fff0c2" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path class="flipper" d="${P}" fill="${HEX.pink}" fill-opacity=".3" stroke="${HEX.pink}" stroke-width="4" stroke-dasharray="7 6" stroke-linejoin="round"/></svg><div class="tools"><button class="tool" data-a="r">Um 180° drehen</button><button class="tool" data-a="m">Spiegeln</button></div>`;
      on(el, 'button', b => { if (b.dataset.a === 'r') { r += 180; m = 1; } else m = -m; el.querySelector('.flipper').style.transform = `rotate(${r}deg) scaleX(${m})`; });
    },
    quads(p, el) {
      const q = (d, l) => `<figure><svg viewBox="0 0 110 90" aria-hidden="true"><path d="${d}" fill="#fff0c2" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></svg><figcaption>${l}</figcaption></figure>`;
      el.innerHTML = `<div class="quads">${q('M8 20H102V70H8Z', 'Rechteck')}${q('M55 6L98 45L55 84L12 45Z', 'Raute')}${q('M30 18H78L102 72H8Z', 'Trapez')}</div>`;
    },
    angle(p, el) { el.innerHTML = angleSvg(p.a, false); },
    clock(p, el) {
      const at = (d, r) => [100 + r * Math.sin(d * Math.PI / 180), 100 - r * Math.cos(d * Math.PI / 180)];
      const [hx, hy] = at(p.h * 30, 48), [ax, ay] = at(0, 34), [bx, by] = at(p.h * 30, 34);
      el.innerHTML = `<svg class="wheel" viewBox="0 0 200 200" role="img" aria-label="Uhr, ${p.h} Uhr"><circle cx="100" cy="100" r="94" fill="#fff" stroke="${INK}" stroke-width="4"/><path d="M100 100L${ax} ${ay}A34 34 0 0 1 ${bx} ${by}Z" fill="${HEX.pink}" opacity=".55"/>${Array.from({ length: 12 }, (_, i) => { const [x, y] = at((i + 1) * 30, 76); return `<text x="${x}" y="${y + 6}" fill="${INK}" style="font-size:17px">${i + 1}</text>`; }).join('')}<path d="M100 100V36M100 100L${hx} ${hy}" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><circle cx="100" cy="100" r="7" fill="${HEX.gelb}" stroke="${INK}" stroke-width="3"/></svg>`;
    },
    adj(p, el) {
      const r = p.a * Math.PI / 180, q = R => [160 + R * Math.cos(r), 140 - R * Math.sin(r)], [x, y] = q(130), [cx, cy] = q(46);
      el.innerHTML = `<svg class="scene" viewBox="0 0 320 160" role="img" aria-label="Zwei Winkel auf einer Geraden: ${p.a} Grad und unbekannt"><path d="M160 140H206A46 46 0 0 0 ${cx} ${cy}Z" fill="${HEX.gelb}"/><path d="M160 140L${cx} ${cy}A46 46 0 0 0 114 140Z" fill="${HEX.pink}" opacity=".6"/><path d="M10 140H310M160 140L${x} ${y}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><text x="230" y="118" fill="${INK}" style="font-size:22px">${p.a}°</text><text x="104" y="88" fill="${INK}" style="font-size:26px">?</text></svg>`;
    },
    tri(p, el) {
      const A = [70, 175], B = [270, 175]; let x = 170;
      const deg = (v, w) => Math.atan2(v, w) * 180 / Math.PI;
      const draw = () => {
        const C = p.known ? [157, 24.5] : [x, 60], h = 175 - C[1];
        const a = Math.round(deg(h, C[0] - A[0])), b = Math.round(deg(h, B[0] - C[0])), lab = p.known || [a + '°', b + '°', 180 - a - b + '°'];
        el.querySelector('div').innerHTML = `<svg class="scene" viewBox="0 0 340 215" role="img" aria-label="Dreieck mit den Winkeln ${lab.join(', ')}"><path d="M${A}L${B}L${C}Z" fill="#ffdce8" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><text x="${A[0]}" y="204" fill="${INK}" style="font-size:21px">${lab[0]}</text><text x="${B[0]}" y="204" fill="${INK}" style="font-size:21px">${lab[1]}</text><text x="${C[0] + (p.known ? 26 : 0)}" y="${C[1] - (p.known ? -4 : 12)}" fill="${INK}" style="font-size:21px">${lab[2]}</text></svg>`;
      };
      el.innerHTML = `<div></div>${p.known ? '' : '<input class="slim" type="range" min="24" max="316" value="170" aria-label="Spitze des Dreiecks verschieben">'}`;
      el.querySelector('input')?.addEventListener('input', e => { x = +e.target.value; draw(); }); draw();
    },
    nl(p, el) {
      const step = p.step || 1, n = (p.max - p.min) / step;
      el.innerHTML = `<div class="nline dense still"><div class="axis">${ticks(p.min, p.max, n)}${Object.entries(p.marks).map(([v, name]) => `<span class="flagmark" style="left:${(v - p.min) / (p.max - p.min) * 100}%"><b>${name}</b></span>`).join('')}</div></div>`;
    },
    saw(p, el) {
      let len = 3;
      const row = n => { const full = Math.floor(n / len), rest = n % len; return `<div class="plank"><span>${n} cm</span><div style="width:${n / p.b * 100}%">${`<i style="flex:${len}"></i>`.repeat(full)}${rest ? `<i class="rest" style="flex:${rest}">${rest}</i>` : ''}</div></div>`; };
      const draw = () => { el.innerHTML = `${row(p.a)}${row(p.b)}<div class="steppers"><div class="stepper"><button data-d="-1" aria-label="Stücke kürzer">−</button><span>Stück <b>${len}</b> cm</span><button data-d="1" aria-label="Stücke länger">+</button></div></div><p class="note">Pink ist der Rest.</p>`; };
      on(el, 'button', b => { const d = b.dataset.d; len = Math.max(1, Math.min(12, len + +d)); draw(); el.querySelector(`[data-d="${d}"]`).focus({ preventScroll: true }); }); draw();
    },
    blink(p, el) {
      const N = 30;
      el.innerHTML = '<div></div><input class="slim" type="range" min="0" max="30" value="0" aria-label="Zeit in Sekunden"><p class="note"></p>';
      const draw = () => {
        const s = +el.querySelector('input').value;
        const row = (k, c) => `<div class="blinks">${Array.from({ length: N + 1 }, (_, i) => `<i style="${i % k === 0 && i <= s ? `background:${c}` : ''}" class="${i % k === 0 && i <= s ? 'on' : ''}${i === s ? ' now' : ''}"></i>`).join('')}</div>`;
        el.firstElementChild.innerHTML = row(p.a, HEX.gelb) + row(p.b, HEX.blau); el.querySelector('.note').textContent = `${s} Sekunden`;
      };
      el.querySelector('input').addEventListener('input', draw); draw();
    },
    digits(p, el) { el.innerHTML = `<div class="digits">${p.list.map(s => `<div>${[...s].map(d => `<b>${d}</b>`).join('<span>+</span>')}<span>=</span><em>?</em></div>`).join('')}</div>`; },
    arrange(p, el) {
      let c = 4;
      const draw = () => { el.innerHTML = `<div class="arrange">${p.list.map(n => `<div class="${n % c === 0 && n > c ? 'fit' : ''}"><div style="grid-template-columns:repeat(${c},1fr);width:${c * 20}px">${'<i></i>'.repeat(n)}</div><b>${n}</b></div>`).join('')}</div><div class="steppers"><div class="stepper"><button data-d="-1" aria-label="Weniger pro Reihe">−</button><span><b>${c}</b> pro Reihe</span><button data-d="1" aria-label="Mehr pro Reihe">+</button></div></div>`; };
      on(el, 'button', b => { const d = b.dataset.d; c = Math.max(2, Math.min(7, c + +d)); draw(); el.querySelector(`[data-d="${d}"]`).focus({ preventScroll: true }); }); draw();
    },
    factors(p, el) {
      const n = (x, y, t, c) => `<circle cx="${x}" cy="${y}" r="23" fill="${c}" stroke="${INK}" stroke-width="3.5"/><text x="${x}" y="${y + 7}" fill="${INK}" style="font-size:20px">${t}</text>`;
      el.innerHTML = `<svg class="scene" viewBox="0 0 320 200" role="img" aria-label="36 zerlegt in 4 mal 9, die nächste Ebene fehlt"><path d="M160 28L90 98M160 28L230 98M90 98L55 170M90 98L125 170M230 98L195 170M230 98L265 170" stroke="${INK}" stroke-width="4"/>${n(160, 28, 36, HEX.gelb)}${n(90, 98, 4, '#fff')}${n(230, 98, 9, '#fff')}${[55, 125, 195, 265].map(x => n(x, 170, '?', '#ffdce8')).join('')}</svg>`;
    },
    chart(p, el) {
      let d = p.vals.map((v, i) => [v, p.labels[i]]), sorted = false; const max = p.max || 10;
      const draw = () => { el.innerHTML = `<div class="chart" role="img" aria-label="${d.map(([v, l]) => `${l}: ${v ?? 'unbekannt'}`).join(', ')}">${d.map(([v, l]) => `<div><span>${v ?? '?'}</span><i class="${v === null ? 'ask' : ''}" style="height:calc((100% - 64px) * ${(v ?? max) / max})"></i><b>${l}</b></div>`).join('')}</div>${p.sort ? `<div class="tools"><button class="tool" ${sorted ? 'disabled' : ''}>Der Größe nach sortieren</button></div>` : ''}`; };
      on(el, 'button', () => { d.sort((a, b) => a[0] - b[0]); sorted = true; draw(); }); draw();
    },
    axis(p, el) {
      let zero = false;
      const draw = () => { const lo = zero ? 0 : p.base, hi = 100; el.innerHTML = `<div class="axwrap"><div class="ylab"><span>${hi}</span><span>${lo}</span></div><div class="chart">${p.vals.map((v, i) => `<div><i style="height:calc((100% - 32px) * ${(v - lo) / (hi - lo)})"></i><b>${'AB'[i]}</b></div>`).join('')}</div></div><div class="tools"><button class="tool">${zero ? 'Achse bei 90 beginnen' : 'Achse bei 0 beginnen'}</button></div>`; };
      on(el, 'button', () => { zero = !zero; draw(); el.querySelector('button').focus({ preventScroll: true }); }); draw();
    },
    scale(p, el) { el.innerHTML = scaleHtml(p.s) + `<div class="eq">${eq(p.s)}</div>`; },
    model(p, el) { el.innerHTML = `<div class="model"><div class="total">${p.total}</div><div class="parts">${p.parts.map(x => `<span class="${x.includes('x') ? 'mx' : ''}">${x}</span>`).join('')}</div></div>`; },
    circuit(p, el) { const inp = {}; const d = () => { el.innerHTML = circuit(p.expr, inp); }; tapSvg(el, 'data-k', k => { inp[k] = !inp[k]; d(); }); d(); },
    combos(p, el) {
      const v = [0, 0, 0], seen = new Set(['000']);
      const draw = () => { el.innerHTML = `<div class="row">${v.map((x, i) => `<button class="bigswitch" role="switch" aria-checked="${!!x}" aria-label="Schalter ${'ABC'[i]}" data-i="${i}"><i>${'ABC'[i]}</i></button>`).join('')}</div><div class="found">${[...seen].map(s => `<span>${[...s].map(c => `<i class="${c === '1' ? 'on' : ''}"></i>`).join('')}</span>`).join('')}</div><p class="note">Jede neue Stellung wird gesammelt.</p>`; };
      on(el, 'button', b => { const i = b.dataset.i; v[i] ^= 1; seen.add(v.join('')); draw(); el.querySelector(`[data-i="${i}"]`).focus({ preventScroll: true }); }); draw();
    },
    talk(p, el) { el.innerHTML = `<div class="talk"><div>${face(HEX.gelb)}<b>Ada</b></div><div>${face('#a9d3ff')}<b>Ben</b></div><p class="bubble">Wir lügen beide.</p></div>`; },
    street(p, el) { el.innerHTML = `<svg class="scene" viewBox="0 0 320 150" role="img" aria-label="Verdeckter Himmel über einer trockenen Straße"><rect x="2" y="2" width="316" height="82" rx="14" fill="#e7ebf8" stroke="${INK}" stroke-width="3" stroke-dasharray="7 7"/><text x="160" y="57" fill="${INK}" style="font-size:38px">?</text><rect x="2" y="100" width="316" height="46" rx="8" fill="#7f8bb8" stroke="${INK}" stroke-width="3"/><path d="M20 123h280" stroke="#fff" stroke-width="5" stroke-dasharray="26 18"/></svg><p class="note">Der Himmel ist verdeckt. Die Straße ist trocken.</p>`; },
    kids(p, el) {
      const done = Array(10).fill(true);
      const draw = () => { const all = done.every(Boolean); el.innerHTML = `<div class="kids">${done.map((d, i) => `<button data-i="${i}" aria-pressed="${d}" aria-label="Kind ${i + 1}: Hausaufgaben ${d ? 'gemacht' : 'nicht gemacht'}">${face(d ? HEX.gelb : '#dfe4f3', d)}</button>`).join('')}</div><p class="note">„Alle haben sie gemacht“ ist gerade <b>${all ? 'wahr' : 'falsch'}</b>. Tippe Kinder an.</p>`; };
      on(el, 'button', b => { const i = b.dataset.i; done[i] = !done[i]; draw(); el.querySelector(`[data-i="${i}"]`).focus({ preventScroll: true }); }); draw();
    },
    sim(p, el) {
      const c = Array(13).fill(0); let last = [3, 5];
      const roll = () => 1 + Math.floor(Math.random() * 6);
      const draw = () => { const m = Math.max(1, ...c), n = c.reduce((a, b) => a + b, 0); el.innerHTML = `<div class="hist" role="img" aria-label="Häufigkeiten: ${c.slice(2).map((v, i) => `${i + 2}: ${v}`).join(', ')}">${c.slice(2).map((v, i) => `<div><i style="height:calc((100% - 36px) * ${v / m})"></i><b>${i + 2}</b></div>`).join('')}</div><div class="tools">${die(last[0], HEX.pink, '#fff')}${die(last[1], HEX.blau, '#fff')}<button class="tool" data-n="1">1 Wurf</button><button class="tool" data-n="1000">1000 Würfe</button></div><p class="note">${n} Würfe</p>`; };
      on(el, 'button', b => { const n = b.dataset.n; for (let i = 0; i < n; i++) { last = [roll(), roll()]; c[last[0] + last[1]]++; } draw(); el.querySelector(`[data-n="${n}"]`).focus({ preventScroll: true }); }); draw();
    }
  };
  function picture(p, el) { el.className = 'pic'; if (p) P[p.k](p, el); else el.remove(); }

  globalThis.Widgets = { make: (t, el) => W[t.type](t, el), fmt, P, W, on, sleep, calm, minus, HEX, INK, tapSvg, picture };
})();
