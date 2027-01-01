// Grundschule (Klasse 1 bis 4): Bilder und Mitmach-Aufgaben. Plättchen, Zehnerstangen, Hundertertafel, Uhr, Geld, Würfelgebäude.
(() => {
  const { W, P, fmt, on, HEX, INK, picture } = Widgets;
  const LINE = '#c5d0ec', ROT = '#e5383b';
  const FARBE = { rot: ROT, blau: HEX.blau, gelb: HEX.gelb, pink: HEX.pink, green: HEX.green, gruen: HEX.green, lila: '#8b6fe8', orange: '#ff8a3d', weiss: '#fff', grau: '#aab4d4' };
  const hell = { rot: '#ffd9da', blau: '#d5e7ff', gelb: '#fff0c2', pink: '#ffdce8', green: '#d2f3e2', gruen: '#d2f3e2', lila: '#e6defc', orange: '#ffe2cc', weiss: '#fff', grau: '#eef2fd' };
  const col = c => FARBE[c] || HEX.blau;
  const f1 = v => +v.toFixed(1);
  const svg = (w, h, inner, label, cls = 'scene') => `<svg class="${cls}" viewBox="0 0 ${f1(w)} ${f1(h)}" role="img" aria-label="${label}" style="max-width:${Math.round(w * 1.3)}px">${inner}</svg>`;
  const txt = (x, y, t, gr = 18, o = '', farbe = INK) => `<text x="${f1(x)}" y="${f1(y)}" fill="${farbe}" style="font-size:${f1(gr)}px${o}">${t}</text>`;
  const kreuz = (x, y, r) => `<path d="M${f1(x - r)} ${f1(y - r)}L${f1(x + r)} ${f1(y + r)}M${f1(x + r)} ${f1(y - r)}L${f1(x - r)} ${f1(y + r)}" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`;
  const stern = (x, y, r) => 'M' + Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5 - Math.PI / 2, q = i % 2 ? r * .45 : r; return `${f1(x + q * Math.cos(a))} ${f1(y + q * Math.sin(a))}`; }).join('L') + 'Z';
  const eck = (x, y, r, n, dreh = -90) => 'M' + Array.from({ length: n }, (_, i) => { const a = (dreh + i * 360 / n) * Math.PI / 180; return `${f1(x + r * Math.cos(a))} ${f1(y + r * Math.sin(a))}`; }).join('L') + 'Z';

  // Kleine Dinge zum Zählen. r ist der halbe Platz, den ein Ding bekommt.
  const DING = {
    punkt: (x, y, r, c) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${c}" stroke="${INK}" stroke-width="2.5"/>`,
    ball: (x, y, r, c) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="#fff" stroke="${INK}" stroke-width="2.5"/><path d="${eck(x, y, r * .42, 5)}" fill="${INK}"/>`,
    stern: (x, y, r, c) => `<path d="${stern(x, y, r * 1.12)}" fill="${c}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`,
    herz: (x, y, r, c) => `<path d="M${f1(x)} ${f1(y + r * .95)}C${f1(x - r * 1.9)} ${f1(y - r * .2)} ${f1(x - r * .6)} ${f1(y - r * 1.45)} ${f1(x)} ${f1(y - r * .45)}C${f1(x + r * .6)} ${f1(y - r * 1.45)} ${f1(x + r * 1.9)} ${f1(y - r * .2)} ${f1(x)} ${f1(y + r * .95)}Z" fill="${c}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`,
    apfel: (x, y, r, c) => `<path d="M${f1(x)} ${f1(y - r * .75)}q${f1(r * .1)} ${f1(-r * .5)} ${f1(r * .45)} ${f1(-r * .55)}" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/><circle cx="${f1(x)}" cy="${f1(y + r * .12)}" r="${f1(r * .88)}" fill="${c}" stroke="${INK}" stroke-width="2.5"/>`,
    fisch: (x, y, r, c) => `<path d="M${f1(x + r * .45)} ${f1(y)}L${f1(x + r * 1.1)} ${f1(y - r * .6)}V${f1(y + r * .6)}Z" fill="${c}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="${f1(x - r * .15)}" cy="${f1(y)}" rx="${f1(r * .85)}" ry="${f1(r * .58)}" fill="${c}" stroke="${INK}" stroke-width="2.5"/><circle cx="${f1(x - r * .5)}" cy="${f1(y - r * .12)}" r="${f1(r * .13)}" fill="${INK}"/>`,
    haus: (x, y, r, c) => `<path d="M${f1(x - r * .8)} ${f1(y + r * .9)}V${f1(y - r * .1)}L${f1(x)} ${f1(y - r)}L${f1(x + r * .8)} ${f1(y - r * .1)}V${f1(y + r * .9)}Z" fill="${c}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`,
    baum: (x, y, r) => `<path d="M${f1(x)} ${f1(y + r)}V${f1(y)}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><circle cx="${f1(x)}" cy="${f1(y - r * .25)}" r="${f1(r * .72)}" fill="${HEX.green}" stroke="${INK}" stroke-width="2.5"/>`,
    schatz: (x, y, r) => kreuz(x, y, r * .7).replace(INK, ROT)
  };
  const ding = (was, x, y, r, c) => DING[was] ? DING[was](x, y, r, c) : txt(x, y + r * .45, was, Math.max(14, r * 1.3));

  // ---------- Plättchen ----------
  /** Zehner- oder Zwanzigerfeld. rot und blau: Anzahl der Plättchen, weg: so viele vom Ende sind durchgestrichen. */
  const feldSvg = (n, rot, blau, weg = 0, tap) => {
    const s = 30, L = 16, X = i => 6 + (i % 10) * s + (i % 10 > 4 ? L : 0), Y = i => 6 + Math.floor(i / 10) * (s + 4); let o = '';
    for (let i = 0; i < n; i++) {
      const da = i < rot + blau, aus = da && i >= rot + blau - weg;
      o += `<rect x="${X(i)}" y="${Y(i)}" width="${s}" height="${s}" fill="#fff" stroke="${INK}" stroke-width="2"${tap ? ` class="tap" data-i="${i}"` : ''}/>`;
      if (da) o += `<g${aus ? ' opacity=".4"' : ''} pointer-events="none"><circle cx="${X(i) + s / 2}" cy="${Y(i) + s / 2}" r="10.5" fill="${i < rot ? ROT : HEX.blau}" stroke="${INK}" stroke-width="2"/></g>${aus ? `<g pointer-events="none">${kreuz(X(i) + s / 2, Y(i) + s / 2, 9)}</g>` : ''}`;
    }
    return svg(12 + 10 * s + L, 12 + (n / 10) * (s + 4) - 4, o, `${n === 10 ? 'Zehnerfeld' : 'Zwanzigerfeld'}: ${rot} rote${blau ? ` und ${blau} blaue` : ''} Plättchen${weg ? `, ${weg} durchgestrichen` : ''}`);
  };
  /** Zwei Hände von vorn. n: so viele Finger sind gestreckt (0 bis 10), von links nach rechts gezählt; weg: so viele der gestreckten sind eingeklappt und blass. */
  P.hand = (p, el) => {
    const n = Math.max(0, Math.min(10, p.n || 0)), weg = p.weg || 0, HAUT = '#f6c9a0'; let o = '';
    [0, 1].forEach(h => {
      const x0 = 10 + h * 150, li = h === 0;
      for (let f = 0; f < 5; f++) {
        const nr = h * 5 + f, da = nr < n, blass = da && nr >= n - weg, dau = li ? f === 4 : f === 0;
        const fx = x0 + 8 + f * 24 + (dau ? (li ? 6 : -6) : 0), lang = dau ? 34 : [52, 62, 66, 58][li ? f : f - 1], hoch = da && !blass ? lang : 14, fy = (dau ? 104 : 84) - hoch;
        o += `<rect x="${fx}" y="${fy}" width="18" height="${hoch + 16}" rx="9" fill="${da && !blass ? HAUT : '#fff'}" stroke="${INK}" stroke-width="2.5"${blass ? ' stroke-dasharray="4 4"' : ''}/>`;
      }
      o += `<rect x="${x0 + (li ? 4 : 28)}" y="82" width="98" height="62" rx="20" fill="${HAUT}" stroke="${INK}" stroke-width="2.5"/>`;
    });
    el.innerHTML = svg(290, 152, o, `Zwei Hände: ${n - weg} Finger gestreckt${weg ? `, ${weg} wieder eingeklappt` : ''}`);
  };
  P.feld = (p, el) => { const rot = p.rot || 0, blau = p.blau || 0; el.innerHTML = feldSvg(p.n || (rot + blau > 10 ? 20 : 10), rot, blau, p.weg || 0); };

  /** Lose Dinge: n (eine Menge), gruppen: [3, 3, 3] (umrandet; rest: 2 legt 2 übrige in anderer Farbe gestrichelt daneben) oder feld: [Zeilen, Spalten]. was: punkt, stern, apfel, herz, ball, fisch. */
  P.punkte = (p, el) => {
    const was = p.was || 'punkt', c = col(p.c), r = 11, d = 30; let o = '', w, h, label;
    if (p.feld) {
      const [z, s] = p.feld; w = s * d + 12 + (p.spaltenstrich ? 8 : 0); h = z * d + 12 + (p.zeilenstrich ? 8 : 0);
      for (let i = 0; i < z; i++) for (let j = 0; j < s; j++) { const zwei = (p.zeilenstrich && i >= p.zeilenstrich) || (p.spaltenstrich && j >= p.spaltenstrich); o += ding(was, 6 + j * d + d / 2 + (p.spaltenstrich && j >= p.spaltenstrich ? 8 : 0), 6 + i * d + d / 2 + (p.zeilenstrich && i >= p.zeilenstrich ? 8 : 0), r, zwei ? col(p.c2 || 'gelb') : c); }
      if (p.zeilenstrich) o += `<path d="M2 ${6 + p.zeilenstrich * d + 4}H${w - 2}" stroke="${INK}" stroke-width="2.5" stroke-dasharray="6 6"/>`;
      if (p.spaltenstrich) o += `<path d="M${6 + p.spaltenstrich * d + 4} 2V${h - 2}" stroke="${INK}" stroke-width="2.5" stroke-dasharray="6 6"/>`;
      label = `Punktefeld mit ${z} Reihen zu je ${s}`;
    } else {
      const g = (p.gruppen || [p.n]).concat(p.gruppen && p.rest ? [p.rest] : []), box = !!p.gruppen, ueber = p.gruppen && p.rest ? g.length - 1 : -1, pro = Math.min(5, Math.max(...g, 1)), bw = pro * d + (box ? 14 : 0);
      const spalten = box ? Math.min(g.length, Math.max(1, Math.floor(340 / (bw + 10)))) : 1, zh = n => Math.max(1, Math.ceil(n / pro)) * d + (box ? 14 : 0), bh = Math.max(...g.map(zh));
      let rest = p.weg || 0; const gesamt = g.reduce((a, b) => a + b, 0); let k = 0;
      // Mit Rest hat jede Zeile ihre eigene Höhe (der Rest kann höher sein als eine Gruppe); sonst sind alle Kästen gleich hoch.
      const zeilen = Math.ceil(g.length / spalten), hoch = Array.from({ length: zeilen }, (_, z) => ueber >= 0 ? Math.max(...g.slice(z * spalten, (z + 1) * spalten).map(zh)) : bh), oben = hoch.map((_, z) => 4 + hoch.slice(0, z).reduce((a, b) => a + b + 10, 0));
      g.forEach((n, gi) => {
        const x0 = 4 + (gi % spalten) * (bw + 10), y0 = oben[Math.floor(gi / spalten)], je = pro;
        if (box) o += `<rect x="${x0}" y="${y0}" width="${bw}" height="${ueber >= 0 ? zh(n) : bh}" rx="12" fill="#fff" stroke="${INK}" stroke-width="2.5"${gi === ueber ? ' stroke-dasharray="6 6"' : ''}/>`;
        for (let i = 0; i < n; i++, k++) {
          const x = x0 + (box ? 7 : 0) + (i % je) * d + d / 2, y = y0 + (box ? 7 : 0) + Math.floor(i / je) * d + d / 2, aus = k >= gesamt - rest;
          o += `<g${aus ? ' opacity=".4"' : ''}>${ding(was, x, y, r, gi === ueber ? col(p.c2 || 'gelb') : p.c2 && i >= (p.teil ?? n) ? col(p.c2) : c)}</g>${aus ? kreuz(x, y, 9) : ''}`;
        }
      });
      w = 8 + spalten * (bw + 10) - 10; h = oben[zeilen - 1] + hoch[zeilen - 1] + 4;
      label = ueber >= 0 ? `${ueber} Gruppen: ${g.slice(0, -1).join(', ')}. Übrig: ${p.rest}` : box ? `${g.length} Gruppen: ${g.join(', ')}` : `${gesamt} Dinge${rest ? `, ${rest} durchgestrichen` : ''}`;
    }
    el.innerHTML = svg(w, h, o, label);
  };

  /** Würfelbilder: list: [3, 5] */
  const AUGEN = { 1: [5], 2: [1, 9], 3: [1, 5, 9], 4: [1, 3, 7, 9], 5: [1, 3, 5, 7, 9], 6: [1, 3, 4, 6, 7, 9] };
  P.wuerfel = (p, el) => { const NAME = { rot: 'Roter ', blau: 'Blauer ', gelb: 'Gelber ', green: 'Grüner ', gruen: 'Grüner ' }; el.innerHTML = `<div class="row">${p.list.map((n, i) => `<svg class="die gr" viewBox="0 0 40 40" role="img" aria-label="${(p.c && NAME[p.c[i]]) || ''}Würfel zeigt ${n}"><rect x="2" y="2" width="36" height="36" rx="8" fill="${(p.c && FARBE[p.c[i]]) || '#fff'}" stroke="${INK}" stroke-width="2.5"/>${AUGEN[n].map(a => `<circle cx="${10 + (a - 1) % 3 * 10}" cy="${10 + Math.floor((a - 1) / 3) * 10}" r="3.4" fill="${p.c && FARBE[p.c[i]] ? '#fff' : INK}"/>`).join('')}</svg>`).join('')}</div>`; };

  // ---------- Stellenwerte ----------
  /** Zehnersystem-Material: t Tausenderwürfel, h Hunderterplatten, z Zehnerstangen, e Einerwürfel */
  P.dienes = (p, el) => {
    const t = p.t || 0, h = p.h || 0, z = p.z || 0, e = p.e || 0, u = 6, H = 10 * u, SCHMAL = p.lab !== false ? 50 : 0; let o = '', x = 4; // SCHMAL: so breit ist der Platz einer Gruppe mindestens, damit sich die Beschriftungen nicht berühren
    const platte = (x, y) => { let g = `<rect x="${x}" y="${y}" width="${H}" height="${H}" fill="${hell.blau}" stroke="${INK}" stroke-width="2.5"/>`; for (let i = 1; i < 10; i++) g += `<path d="M${x + i * u} ${y}V${y + H}M${x} ${y + i * u}H${x + H}" stroke="${INK}" stroke-width=".6" opacity=".45"/>`; return g; };
    const stange = (x, y) => { let g = `<rect x="${x}" y="${y}" width="${u + 2}" height="${H}" fill="${hell.green}" stroke="${INK}" stroke-width="2"/>`; for (let i = 1; i < 10; i++) g += `<path d="M${x} ${y + i * u}H${x + u + 2}" stroke="${INK}" stroke-width=".7" opacity=".55"/>`; return g; };
    const zwei = Math.max(t, h) > 5 || z > 10, hoch = (zwei ? 2 * H + 10 : H) + (t ? 14 : 0), oben = t ? 14 : 0, bl = []; // bl: Mitte und Anzahl für die Beschriftung
    if (t) { const n = Math.min(t, 5) * (H + 20) - 8; for (let i = 0; i < t; i++) { const a = x + (i % 5) * (H + 20), b = oben + 4 + Math.floor(i / 5) * (H + 10); o += `<path d="M${a} ${b}l12 -12h${H}v${H}l-12 12" fill="${hell.gelb}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><rect x="${a}" y="${b}" width="${H}" height="${H}" fill="${hell.gelb}" stroke="${INK}" stroke-width="2.5"/>${txt(a + H / 2, b + H / 2 + 6, '1000', 17)}`; } bl.push([x + n / 2, t, 'T']); x += n + 24; }
    if (h) { const n = Math.min(h, 5) * (H + 6) - 6; for (let i = 0; i < h; i++) o += platte(x + (i % 5) * (H + 6), oben + 4 + Math.floor(i / 5) * (H + 10)); bl.push([x + n / 2, h, 'H']); x += n + 16; }
    if (z) { const je = zwei ? Math.ceil(z / 2) : z, n = je * (u + 8) - 6, pl = Math.max(n, SCHMAL), x1 = x + (pl - n) / 2; for (let i = 0; i < z; i++) o += stange(x1 + (i % je) * (u + 8), oben + 4 + Math.floor(i / je) * (H + 10)); bl.push([x + pl / 2, z, 'Z']); x += pl + 16; }
    if (e) { const sp = Math.ceil(e / 5), n = sp * (u + 6) - 2, pl = Math.max(n, SCHMAL), x1 = x + (pl - n) / 2; for (let i = 0; i < e; i++) o += `<rect x="${x1 + Math.floor(i / 5) * (u + 6)}" y="${oben + 4 + (i % 5) * (u + 6)}" width="${u + 3}" height="${u + 3}" fill="${hell.pink}" stroke="${INK}" stroke-width="2"/>`; bl.push([x + pl / 2, e, 'E']); x += pl + 16; }
    const w = Math.max(x - 8, 120), g = Math.min(19, Math.max(16, w / 17));
    if (p.lab !== false) for (const [mx, n, b] of bl) o += txt(mx, hoch + 8 + g, `${n} ${b}`, g);
    el.innerHTML = svg(w, hoch + (p.lab !== false ? g + 16 : 8), o, `${t ? `${t} Tausender, ` : ''}${h ? `${h} Hunderter, ` : ''}${z} Zehner, ${e} Einer`);
  };

  /** Hundertertafel. mark und mark2: farbige Zahlen, frage: Zahlen als „?“, leer: [leere Felder] oder true (nur Markiertes trägt eine Zahl), von/bis: nur diese Zeilen zeigen */
  P.tafel = (p, el) => {
    const r0 = Math.floor(((p.von || 1) - 1) / 10), r1 = Math.ceil((p.bis || 100) / 10), s = 34, in_ = (l, n) => (l || []).includes(n); let o = '';
    for (let r = r0; r < r1; r++) for (let c = 0; c < 10; c++) {
      const n = r * 10 + c + 1, x = 3 + c * s, y = 3 + (r - r0) * s, f = in_(p.frage, n);
      o += `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${f ? HEX.gelb : in_(p.mark, n) ? '#f9a8c4' : in_(p.mark2, n) ? '#a9d3ff' : '#fff'}" stroke="${INK}" stroke-width="1.5"/>`;
      if (f || !(p.leer === true ? !in_(p.mark, n) && !in_(p.mark2, n) : in_(p.leer, n))) o += txt(x + s / 2, y + s / 2 + 5.5, f ? '?' : n, 15);
    }
    el.innerHTML = svg(10 * s + 6, (r1 - r0) * s + 6, o, `Hundertertafel${p.mark?.length ? `, markiert: ${p.mark.join(', ')}` : ''}`);
  };

  /** Schriftliches Rechnen auf Kästchenpapier. rows: gleich lange Zeichenketten (mit Leerzeichen aufgefüllt), strich: Linie unter diesen Zeilen, klein: Zeilen für Überträge, mark: [[Zeile, Spalte]] */
  P.kaestchen = (p, el) => {
    const s = 30, n = Math.max(...p.rows.map(r => [...r].length)), z = p.rows.length; let o = `<rect x="2" y="2" width="${n * s}" height="${z * s}" fill="#fff"/>`;
    for (let i = 0; i <= n; i++) o += `<path d="M${2 + i * s} 2V${2 + z * s}" stroke="${LINE}" stroke-width="1.5"/>`;
    for (let j = 0; j <= z; j++) o += `<path d="M2 ${2 + j * s}H${2 + n * s}" stroke="${LINE}" stroke-width="1.5"/>`;
    for (const [j, i] of p.mark || []) o += `<rect x="${2 + i * s}" y="${2 + j * s}" width="${s}" height="${s}" fill="#ffd0e0"/>`;
    p.rows.forEach((r, j) => { const kl = (p.klein || []).includes(j); [...r].forEach((ch, i) => { if (ch !== ' ') o += txt(2 + i * s + (kl ? (p.kleinMitte ? s / 2 : s * .78) : s / 2), 2 + j * s + (kl ? s * .5 : s * .72), ch === '-' ? '−' : ch === '*' ? '·' : ch, kl ? 13 : 21, '', kl || ch === '?' ? ROT : INK); }); });
    for (const st of p.strich || []) { const [j, von, bis] = Array.isArray(st) ? st : [st, 0, n]; o += `<path d="M${2 + von * s} ${2 + (j + 1) * s}H${2 + bis * s}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`; } // strich: Zeile oder [Zeile, von Spalte, bis Spalte]
    el.innerHTML = svg(n * s + 4, z * s + 4, o, `Rechnung: ${p.rows.map(r => r.trim().replace(/\s+/g, '')).join(', ')}`);
  };

  // ---------- Uhr ----------
  const uhrSvg = (h, m, gr = 200) => {
    const at = (grad, r) => [100 + r * Math.sin(grad * Math.PI / 180), 100 - r * Math.cos(grad * Math.PI / 180)], [hx, hy] = at((h % 12 + m / 60) * 30, 46), [mx, my] = at(m * 6, 72); let o = `<circle cx="100" cy="100" r="95" fill="#fff" stroke="${INK}" stroke-width="5"/>`;
    for (let i = 0; i < 60; i++) { const [a, b] = at(i * 6, 90), [c, d] = at(i * 6, i % 5 ? 85 : 80); o += `<path d="M${f1(a)} ${f1(b)}L${f1(c)} ${f1(d)}" stroke="${INK}" stroke-width="${i % 5 ? 1.2 : 3}"/>`; }
    for (let i = 1; i <= 12; i++) { const [x, y] = at(i * 30, 66); o += txt(x, y + 6.5, i, 18); }
    o += `<path d="M100 100L${f1(mx)} ${f1(my)}" stroke="${HEX.blau}" stroke-width="5" stroke-linecap="round"/><path d="M100 100L${f1(hx)} ${f1(hy)}" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><circle cx="100" cy="100" r="6.5" fill="${HEX.gelb}" stroke="${INK}" stroke-width="3"/>`;
    return `<svg class="uhr" viewBox="0 0 200 200" role="img" aria-label="Uhr: ${h} Uhr${m ? ` ${m}` : ''}" style="--gr:${gr}px">${o}</svg>`;
  };
  const zwei = n => String(n).padStart(2, '0');
  /** Uhr mit Zeigern: h, m. digital: true zeigt eine Digitaluhr. list: [{ h, m, cap, digital }] zeigt mehrere nebeneinander. */
  P.uhr = (p, el) => {
    const L = p.list || [p], eine = u => u.digital ? `<div class="digi" role="img" aria-label="Digitaluhr: ${u.h} Uhr ${u.m || 0}">${zwei(u.h)}:${zwei(u.m || 0)}</div>` : uhrSvg(u.h, u.m || 0, L.length > 1 ? 130 : 210);
    el.innerHTML = `<div class="uhren n${L.length}">${L.map(u => `<figure>${eine(u)}${u.cap ? `<figcaption>${fmt(u.cap)}</figcaption>` : ''}</figure>`).join('')}</div>`;
  };

  // ---------- Geld ----------
  const GELD = { 1: ['1', 'ct', 15, '#d98a4e'], 2: ['2', 'ct', 17, '#d98a4e'], 5: ['5', 'ct', 19, '#d98a4e'], 10: ['10', 'ct', 18, '#f2c14e'], 20: ['20', 'ct', 20, '#f2c14e'], 50: ['50', 'ct', 22, '#f2c14e'], 100: ['1', '€', 21, '#e8ecf5', '#f2c14e'], 200: ['2', '€', 23, '#f2c14e', '#e8ecf5'],
    500: ['5', '€', 0, '#d9dee8'], 1000: ['10', '€', 0, '#f7b3ad'], 2000: ['20', '€', 0, '#a9c8f5'], 5000: ['50', '€', 0, '#f9c17a'], 10000: ['100', '€', 0, '#a8dbb0'] };
  const geldStueck = (v, x, y) => { const [z, e, r, c, ring] = GELD[v]; return r ? `<circle cx="${x}" cy="${y}" r="${r}" fill="${ring || c}" stroke="${INK}" stroke-width="2.5"/>${ring ? `<circle cx="${x}" cy="${y}" r="${r * .66}" fill="${c}" stroke="${INK}" stroke-width="1.2"/>` : ''}${txt(x, y + 1.5, z, 14)}${txt(x, y + 12, e, 9)}` : `<rect x="${x - 38}" y="${y - 22}" width="76" height="44" rx="5" fill="${c}" stroke="${INK}" stroke-width="2.5"/><rect x="${x - 32}" y="${y - 16}" width="64" height="32" rx="3" fill="none" stroke="${INK}" stroke-width="1" opacity=".5"/>${txt(x, y + 7, `${z} €`, 19)}`; };
  const geldBreite = v => GELD[v][2] ? 2 * GELD[v][2] + 8 : 84;
  const euro = c => c % 100 === 0 ? `${c / 100} €` : c < 100 ? `${c} ct` : `${Math.floor(c / 100)},${zwei(c % 100)} €`;
  const geldSvg = (list, tapAttr, eng) => {
    const zeilen = [[]]; let b = 0; for (const v of list) { const w = geldBreite(v); if (b + w > 330 && zeilen.at(-1).length) { zeilen.push([]); b = 0; } zeilen.at(-1).push(v); b += w; }
    let o = '', k = 0; const W0 = Math.max(eng ? 0 : 120, ...zeilen.map(z => z.reduce((a, v) => a + geldBreite(v), 0))) + 8;
    zeilen.forEach((z, j) => { let x = (W0 - z.reduce((a, v) => a + geldBreite(v), 0)) / 2; for (const v of z) { const w = geldBreite(v); o += `<g${tapAttr ? ` class="tap" data-i="${k}"` : ''}>${geldStueck(v, f1(x + w / 2), 28 + j * 54)}</g>`; x += w; k++; } });
    return svg(W0, zeilen.length * 54 + 2, o, list.length ? `Geld: ${list.map(euro).join(', ')}` : 'Noch kein Geld');
  };
  /** Münzen und Scheine. list: Werte in Cent, also 1, 2, 5, 10, 20, 50, 100, 200 und 500, 1000, 2000, 5000, 10000 für Scheine */
  P.geld = (p, el) => { el.innerHTML = geldSvg(p.list); };

  // ---------- Rechenstrich ----------
  /** Rechenstrich: Sprünge auf einem leeren Zahlenstrahl, nicht maßstäblich. von: Startzahl, spruenge: [20, 5] oder [-3, -4] (Minus springt nach links).
   *  frage: Nummer des Punktes, der als „?“ erscheint (0 = Start, true = Ziel). punkte: eigene Beschriftung der Punkte (z. B. Uhrzeiten), bogen: eigene Beschriftung der Sprünge. */
  P.sprung = (p, el) => {
    const werte = [p.von]; for (const d of p.spruenge) werte.push(werte.at(-1) + d);
    const roh = p.spruenge.map(d => Math.sqrt(Math.abs(d) || 1)), weit = roh.map(w => Math.max(w, Math.max(...roh) * .45)), lauf = [0]; p.spruenge.forEach((d, i) => lauf.push(lauf[i] + Math.sign(d || 1) * weit[i]));
    const lo = Math.min(...lauf), hi = Math.max(...lauf), W = 340, zahl = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ').replace('-', '−'), rand = Math.max(30, 5.6 * Math.max(...werte.map((w, i) => String(p.punkte?.[i] ?? zahl(w)).length))), X = v => rand + (v - lo) / (hi - lo || 1) * (W - 2 * rand), fr = p.frage === true ? werte.length - 1 : p.frage;
    let o = `<path d="M8 74H${W - 8}" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`;
    p.spruenge.forEach((d, i) => { const a = X(lauf[i]), b = X(lauf[i + 1]), m = (a + b) / 2, h = Math.min(46, 18 + Math.abs(b - a) * .28);
      o += `<path d="M${f1(a)} 70Q${f1(m)} ${f1(70 - h * 2)} ${f1(b)} 70" fill="none" stroke="${d < 0 ? ROT : HEX.blau}" stroke-width="3.5" stroke-linecap="round"/><path d="M${f1(b)} 70l${b > a ? -9 : 9} -3M${f1(b)} 70l${b > a ? -3 : 3} -9" stroke="${d < 0 ? ROT : HEX.blau}" stroke-width="3.5" stroke-linecap="round"/>${txt(m, 66 - h, p.bogen?.[i] ?? (d < 0 ? `− ${zahl(-d)}` : `+ ${zahl(d)}`), 17, '', d < 0 ? ROT : INK)}`; });
    werte.forEach((w, i) => { const x = X(lauf[i]), f = fr === i; o += `<path d="M${f1(x)} 66V82" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>${f ? `<rect x="${f1(x - 17)}" y="88" width="34" height="26" rx="7" fill="${HEX.gelb}" stroke="${INK}" stroke-width="2.5"/>` : ''}${txt(x, 107, f ? '?' : p.punkte?.[i] ?? zahl(w), 18)}`; });
    el.innerHTML = svg(W, 120, o, `Rechenstrich von ${p.punkte?.[0] ?? zahl(p.von)}: ${p.spruenge.map((d, i) => p.bogen?.[i] ?? (d < 0 ? `minus ${-d}` : `plus ${d}`)).join(', dann ')}`);
  };

  /** Zahlenstrahl-Ausschnitt für große Zahlen: von/bis, teile gleich große Schritte. zeige: welche Striche eine Zahl tragen, als Nummer (0 = Anfang) oder [Nummer, Text].
   *  marken: [[Nummer, Text]] setzt eine Raute auf den Strahl und den Text darüber („?“ wird ein gelbes Feld); Nummern dürfen auch zwischen zwei Strichen liegen (2.5). */
  P.strahl = (p, el) => {
    const n = p.teile || 10, W = 340, y = 62, zahl = v => { const t = String(Math.round(v)); return t.length > 4 ? t.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : t; };
    const zeige = (p.zeige || [0, n]).map(z => Array.isArray(z) ? z : [z, zahl(p.von + z * (p.bis - p.von) / n)]).sort((a, b) => a[0] - b[0]), marken = p.marken || [];
    const lang = Math.max(...zeige.map(([, t]) => String(t).length), 1), eng = Math.min(n, ...zeige.slice(1).map(([i], j) => i - zeige[j][0]));
    const passt = e => { let g = 16, r = 0; for (let k = 0; k < 3; k++) { r = Math.max(20, g * .3 * lang + 5); g = Math.min(16, e * (W - 2 * r) / n / (lang * .6 + .6)); } return [g, r]; };
    // Stehen die Zahlen zu dicht (kleiner als 12), wechseln sie zwischen zwei Zeilen: So bleibt die Schrift auch auf dem Handy lesbar.
    let [gr, rand] = passt(eng); const zwei = gr < 12 && zeige.length > 3; if (zwei) [gr, rand] = passt(eng * 2);
    const X = i => rand + i / n * (W - 2 * rand);
    let o = `<path d="M${f1(X(0))} ${y}H${f1(X(n))}" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`;
    for (let i = 0; i <= n; i++) { const h = zeige.some(([j]) => j === i) ? 11 : 6; o += `<path d="M${f1(X(i))} ${y - h}V${y + h}" stroke="${INK}" stroke-width="${h > 6 ? 3.5 : 2.5}" stroke-linecap="round"/>`; }
    zeige.forEach(([i, t], k) => { const tief = zwei && k % 2 === 1; if (tief) o += `<path d="M${f1(X(i))} ${y + 15}V${y + 31}" stroke="#b9c0cc" stroke-width="2" stroke-linecap="round"/>`; o += txt(X(i), y + (tief ? 50 : 32), t, gr); });
    for (const [i, t] of marken) { const x = X(i), br = Math.max(30, String(t).length * 10 + 12);
      o += `<path d="M${f1(x - 9)} ${y}L${f1(x)} ${y - 9}L${f1(x + 9)} ${y}L${f1(x)} ${y + 9}Z" fill="${HEX.pink}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>${t === '?' ? `<rect x="${f1(x - 17)}" y="${y - 50}" width="34" height="27" rx="7" fill="${HEX.gelb}" stroke="${INK}" stroke-width="2.5"/>` : ''}${t === '' || t == null ? '' : txt(Math.max(br / 2, Math.min(W - br / 2, x)), y - 30, t, 17)}`; }
    el.innerHTML = svg(W, zwei ? 124 : 108, o, `Zahlenstrahl von ${zahl(p.von)} bis ${zahl(p.bis)}`);
  };

  // ---------- Messen ----------
  /** Lineal mit einem Ding darauf. von/bis in cm (auch 4.5), max: Länge des Lineals, mm: Millimeterstriche zeigen */
  P.lineal = (p, el) => {
    const max = p.max || 10, u = 30, x0 = 16, X = c => x0 + c * u, von = p.von || 0; let o = `<rect x="${f1(X(von))}" y="8" width="${f1((p.bis - von) * u)}" height="20" rx="5" fill="${col(p.c || 'pink')}" stroke="${INK}" stroke-width="2.5"/><rect x="4" y="40" width="${max * u + 24}" height="46" rx="6" fill="${hell.gelb}" stroke="${INK}" stroke-width="2.5"/>`;
    for (let i = 0; i <= max * 10; i++) { if (i % 10 && !(p.mm || i % 5 === 0)) continue; o += `<path d="M${f1(X(i / 10))} 40v${i % 10 ? (i % 5 ? 7 : 11) : 16}" stroke="${INK}" stroke-width="${i % 10 ? 1 : 2}"/>`; if (i % 10 === 0) o += txt(X(i / 10), 76, i / 10, 15); }
    o += `<path d="M${f1(X(von))} 30V40M${f1(X(p.bis))} 30V40" stroke="${ROT}" stroke-width="2" stroke-dasharray="3 3"/>`;
    el.innerHTML = svg(max * u + 32, 90, o, `Lineal: Das Ding reicht von ${String(von).replace('.', ',')} bis ${String(p.bis).replace('.', ',')} Zentimeter`);
  };
  /** Messbecher. ml: Füllung, max: oberster Strich in ml, schritt: Abstand der beschrifteten Striche */
  P.becher = (p, el) => {
    const max = p.max || 1000, st = p.schritt || max / 4, Y = v => 180 - v / max * 150, klein = p.fein || st / (st % 4 ? 2 : 4); let o = `<path d="M60 20V180Q60 190 70 190H170Q180 190 180 180V20" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><rect x="62" y="${f1(Y(p.ml))}" width="116" height="${f1(188 - Y(p.ml))}" fill="#a9d3ff"/><path d="M60 20V180Q60 190 70 190H170Q180 190 180 180V20" fill="none" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
    for (let v = klein; v <= max + 1e-9; v += klein) { const gr = Math.abs(v / st - Math.round(v / st)) < 1e-9; o += `<path d="M180 ${f1(Y(v))}h${gr ? -26 : -14}" stroke="${INK}" stroke-width="${gr ? 2.5 : 1.5}"/>`; if (gr) o += txt(186, Y(v) + 5, max >= 1000 && v % 1000 === 0 ? `${v / 1000} l` : `${Math.round(v)} ml`, 15, ';text-anchor:start'); }
    el.innerHTML = svg(262, 196, o, `Messbecher mit ${p.ml} Millilitern`);
  };
  /** Balkenwaage. links, rechts: Text auf den Schalen. neig: -1 links schwerer, 0 gleich, 1 rechts schwerer */
  P.waage = (p, el) => {
    const n = p.neig || 0, dy = n * 16, schale = (x, y, t) => `<path d="M${x} ${y - 50}V${y}" stroke="${INK}" stroke-width="2.5"/><path d="M${x - 52} ${y}H${x + 52}L${x + 40} ${y + 16}H${x - 40}Z" fill="${hell.blau}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>${txt(x, y + 36, t, 17)}`;
    el.innerHTML = svg(320, 176, `<path d="M160 40V150M110 152H210" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M60 ${40 - dy}L260 ${40 + dy}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><circle cx="160" cy="40" r="8" fill="${HEX.gelb}" stroke="${INK}" stroke-width="3"/>${schale(60, 90 - dy, p.links)}${schale(260, 90 + dy, p.rechts)}`, `Waage: links ${p.links}, rechts ${p.rechts}. ${n < 0 ? 'Links ist schwerer.' : n > 0 ? 'Rechts ist schwerer.' : 'Beide Seiten sind gleich schwer.'}`);
  };

  // ---------- Formen und Lage ----------
  const FORM = {
    kreis: (c, s) => `<circle cx="0" cy="0" r="${s * .9}" ${c}/>`, oval: (c, s) => `<ellipse cx="0" cy="0" rx="${s}" ry="${s * .62}" ${c}/>`,
    quadrat: (c, s) => `<rect x="${-s * .82}" y="${-s * .82}" width="${s * 1.64}" height="${s * 1.64}" ${c}/>`, rechteck: (c, s) => `<rect x="${-s}" y="${-s * .6}" width="${s * 2}" height="${s * 1.2}" ${c}/>`,
    dreieck: (c, s) => `<path d="${eck(0, s * .12, s, 3)}" ${c}/>`, fuenfeck: (c, s) => `<path d="${eck(0, 0, s * .95, 5)}" ${c}/>`, sechseck: (c, s) => `<path d="${eck(0, 0, s * .95, 6, 0)}" ${c}/>`, achteck: (c, s) => `<path d="${eck(0, 0, s * .95, 8, 22.5)}" ${c}/>`,
    raute: (c, s) => `<path d="M0 ${-s}L${s * .68} 0L0 ${s}L${-s * .68} 0Z" ${c}/>`, stern: (c, s) => `<path d="${stern(0, 0, s)}" ${c}/>`, trapez: (c, s) => `<path d="M${-s} ${s * .6}L${-s * .5} ${-s * .6}H${s * .5}L${s} ${s * .6}Z" ${c}/>`,
    parallelogramm: (c, s) => `<path d="M${-s} ${s * .6}L${-s * .45} ${-s * .6}H${s}L${s * .45} ${s * .6}Z" ${c}/>`, halbkreis: (c, s) => `<path d="M${-s * .9} ${s * .4}A${s * .9} ${s * .9} 0 0 1 ${s * .9} ${s * .4}Z" ${c}/>`,
    drachen: (c, s) => `<path d="M0 ${-s}L${s * .62} ${-s * .3}L0 ${s}L${-s * .62} ${-s * .3}Z" ${c}/>`, ldreieck: (c, s) => `<path d="M${-s * .8} ${s * .7}V${-s * .7}L${s * .8} ${s * .7}Z" ${c}/>`,
    pfeil: (c, s) => `<path d="M${-s} ${-s * .3}H${s * .1}V${-s * .75}L${s} 0L${s * .1} ${s * .75}V${s * .3}H${-s}Z" ${c}/>`, frage: (c, s) => `<rect x="${-s * .82}" y="${-s * .82}" width="${s * 1.64}" height="${s * 1.64}" rx="8" fill="${HEX.gelb}" stroke="${INK}" stroke-width="3" stroke-dasharray="7 6"/>${txt(0, s * .3, '?', s * .95)}`
  };
  const FORMNAME = { kreis: 'Kreis', oval: 'Oval', quadrat: 'Quadrat', rechteck: 'Rechteck', dreieck: 'Dreieck', fuenfeck: 'Fünfeck', sechseck: 'Sechseck', achteck: 'Achteck', raute: 'Raute', stern: 'Stern', trapez: 'Trapez', parallelogramm: 'Parallelogramm', halbkreis: 'Halbkreis', drachen: 'Drachen', ldreieck: 'Dreieck', pfeil: 'Pfeil', frage: 'gesucht' };
  /** Flache Formen in einer Reihe. list: [{ f, c, cap, g (Größe, 1 = normal), d (Drehung in Grad) }]. f: kreis, dreieck, quadrat, rechteck, raute, fuenfeck, sechseck, achteck, stern, oval, trapez, parallelogramm, halbkreis, drachen, ldreieck, pfeil, frage */
  P.formen = (p, el) => {
    const L = p.list, n = L.length, pro = Math.min(n, p.pro || (n > 8 ? Math.ceil(n / 2) : n)), z = Math.ceil(n / pro), s = n <= 4 ? 34 : n <= 6 ? 26 : 20, d = s * 2.5, cap = L.some(x => x.cap), zh = d + (cap ? s * .9 + 6 : 0); let o = '';
    L.forEach((x, i) => { const cx = d / 2 + (i % pro) * d, cy = d / 2 + Math.floor(i / pro) * zh, st = `fill="${x.c === 'weiss' ? '#fff' : hell[x.c] && p.hell ? hell[x.c] : col(x.c)}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"`; o += `<g transform="translate(${f1(cx)} ${f1(cy)}) rotate(${x.d || 0})">${FORM[x.f](st, s * (x.g || 1))}</g>`; if (x.cap) o += txt(cx, cy + d / 2 + s * .55, x.cap, Math.min(Math.max(15, s * .62), (d - 4) / (String(x.cap).length * .58))); });
    el.innerHTML = svg(pro * d, z * zh + 2, o, `Formen: ${L.map(x => `${FORMNAME[x.f]}${x.cap ? ` ${x.cap}` : ''}`).join(', ')}`);
  };

  /** Kästchenfeld. w, h: Größe. zellen: [[x, y, Farbe]] (x von links, y von oben, ab 0). dinge: [[x, y, was, Farbe]]. achse: ['v', 3] senkrechte Spiegelachse nach Spalte 3, ['h', 2] waagerecht. namen: true beschriftet Spalten A, B, C und Zeilen 1, 2, 3. weg: [[x, y], …] Weg durch Feldmitten. */
  const rasterSvg = (p, tap, an) => {
    const s = Math.min(38, 330 / (p.w + (p.namen ? .8 : 0))), x0 = p.namen ? s * .8 : 3, y0 = p.namen ? s * .8 : 3, X = x => x0 + x * s, Y = y => y0 + y * s; let o = '';
    for (let y = 0; y < p.h; y++) for (let x = 0; x < p.w; x++) { const z = (p.zellen || []).find(q => q[0] === x && q[1] === y), ein = an?.has(`${x},${y}`); o += `<rect x="${f1(X(x))}" y="${f1(Y(y))}" width="${f1(s)}" height="${f1(s)}" fill="${ein ? col(p.c || 'blau') : z ? col(z[2] || 'blau') : '#fff'}" stroke="${z || ein ? INK : LINE}" stroke-width="${z || ein ? 2 : 1.5}"${tap && !z ? ` class="tap" data-c="${x},${y}"` : ''}/>`; }
    o += `<rect x="${f1(X(0))}" y="${f1(Y(0))}" width="${f1(p.w * s)}" height="${f1(p.h * s)}" fill="none" stroke="${INK}" stroke-width="2.5" pointer-events="none"/>`;
    if (p.namen) { for (let x = 0; x < p.w; x++) o += txt(X(x + .5), y0 - s * .22, 'ABCDEFGHIJ'[x], s * .45); for (let y = 0; y < p.h; y++) o += txt(x0 - s * .42, Y(y + .5) + s * .16, y + 1, s * .45); }
    if (p.weg) o += `<path d="M${p.weg.map(([x, y]) => `${f1(X(x + .5))} ${f1(Y(y + .5))}`).join('L')}" fill="none" stroke="${HEX.pink}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" pointer-events="none"/>`;
    for (const [x, y, was, c] of p.dinge || []) o += `<g pointer-events="none">${ding(was, X(x + .5), Y(y + .5), s * .32, col(c || 'gelb'))}</g>`;
    if (p.achse) { const [art, k] = p.achse; o += art === 'v' ? `<path d="M${f1(X(k))} ${f1(Y(0) - 3)}V${f1(Y(p.h) + 3)}" stroke="${ROT}" stroke-width="4" stroke-dasharray="9 6" pointer-events="none"/>` : `<path d="M${f1(X(0) - 3)} ${f1(Y(k))}H${f1(X(p.w) + 3)}" stroke="${ROT}" stroke-width="4" stroke-dasharray="9 6" pointer-events="none"/>`; }
    return svg(X(p.w) + 3, Y(p.h) + 3, o, p.label || `Kästchenfeld, ${p.w} breit und ${p.h} hoch`);
  };
  P.raster = (p, el) => { el.innerHTML = rasterSvg(p); };

  /** Würfelgebäude. plan: Höhen von oben gesehen, erste Zeile ist hinten: [[2, 1], [1, 0]] */
  P.bau = (p, el) => {
    const a = 24, b = 12, c = 26, Z = p.plan.length, S = Math.max(...p.plan.map(r => r.length)), H = Math.max(1, ...p.plan.flat()), f = col(p.c || 'gelb'), ox = Z * a + 4, oy = H * c + 4; let o = '', n = 0;
    const pt = (x, y, z) => `${f1(ox + (x - y) * a)} ${f1(oy + (x + y) * b - z * c)}`;
    for (let y = 0; y < Z; y++) for (let x = 0; x < S; x++) for (let z = 0; z < (p.plan[y][x] || 0); z++) { n++; o += `<path d="M${pt(x, y + 1, z)}L${pt(x + 1, y + 1, z)}L${pt(x + 1, y + 1, z + 1)}L${pt(x, y + 1, z + 1)}Z" fill="${f}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/><path d="M${pt(x + 1, y, z)}L${pt(x + 1, y + 1, z)}L${pt(x + 1, y + 1, z + 1)}L${pt(x + 1, y, z + 1)}Z" fill="${f}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/><path d="M${pt(x + 1, y, z)}L${pt(x + 1, y + 1, z)}L${pt(x + 1, y + 1, z + 1)}L${pt(x + 1, y, z + 1)}Z" fill="#000" opacity=".16"/><path d="M${pt(x, y, z + 1)}L${pt(x + 1, y, z + 1)}L${pt(x + 1, y + 1, z + 1)}L${pt(x, y + 1, z + 1)}Z" fill="${f}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/><path d="M${pt(x, y, z + 1)}L${pt(x + 1, y, z + 1)}L${pt(x + 1, y + 1, z + 1)}L${pt(x, y + 1, z + 1)}Z" fill="#fff" opacity=".28"/>`; }
    let hoch = H * c + (Z + S) * b + 8;
    if (p.vorn !== false) { const vy = oy + (S / 2 + Z) * b + 20; o += txt(Math.max(22, ox + (S / 2 - Z) * a - 6), vy, 'vorn', 14, '', '#5b6472'); hoch = Math.max(hoch, vy + 6); } // vorn ist die Seite unten links: die letzte Zeile im Bauplan
    el.innerHTML = svg((Z + S) * a + 8, hoch, o, `Würfelgebäude aus ${n} Würfeln, vorn ist unten links`);
  };

  // ---------- Mitmach-Aufgaben ----------
  /** Plättchen legen oder wegnehmen. { type: 'lege', n: 10 oder 20, start: so viele rote liegen schon, answer: so viele sollen am Ende liegen } */
  W.lege = (t, el) => {
    const n = t.n || 20, start = t.start || 0; let k = start;
    const d = document.createElement('div'), box = document.createElement('div'); el.append(d, box); picture(t.pic, d);
    const draw = () => { const weg = Math.max(0, start - k); box.innerHTML = `${feldSvg(n, start, Math.max(0, k - start), weg, true).replace('class="scene"', 'class="scene legefeld"')}<div class="steppers"><div class="stepper"><button data-d="-1" aria-label="Ein Plättchen weniger">−</button><span><b>${k}</b> ${k === 1 ? 'liegt' : 'liegen'}</span><button data-d="1" aria-label="Ein Plättchen mehr">+</button></div></div>`; };
    box.addEventListener('click', e => { const z = e.target.closest('[data-i]'), b = e.target.closest('button'); if (z) { const i = +z.dataset.i; k = i + 1 === k ? i : i + 1; draw(); } else if (b) { k = Math.max(0, Math.min(n, k + +b.dataset.d)); draw(); box.querySelector(`[data-d="${b.dataset.d}"]`).focus({ preventScroll: true }); } });
    draw();
    return { check: () => k === start ? { empty: start > t.answer ? 'Tippe ein Plättchen an, um es wegzunehmen.' : 'Tippe ins Feld, um Plättchen zu legen.' } : { ok: k === t.answer, v: k, msg: `Jetzt liegen ${k}. Das passt noch nicht.` }, reveal: () => { k = t.answer; draw(); } };
  };

  /** Uhr stellen. { type: 'uhr', h, m, schritt: 1, 5, 15, 30 oder 60 Minuten, start: [12, 0] }. Bei schritt 1 gibt es zwei Knopfpaare: 5 Minuten und 1 Minute. */
  W.uhr = (t, el) => {
    const st = t.schritt || 5, [h0, m0] = t.start || [12, 0]; let h = h0, m = m0, neu = false;
    const d = document.createElement('div'), box = document.createElement('div'); el.append(d, box); picture(t.pic, d);
    const draw = () => { box.innerHTML = `${uhrSvg(h, m, 220)}<div class="steppers"><div class="stepper"><button data-w="h" data-d="-1" aria-label="Eine Stunde zurück">−</button><span>Stunde</span><button data-w="h" data-d="1" aria-label="Eine Stunde vor">+</button></div>${st < 60 ? (st === 1 ? [5, 1] : [st]).map(w => `<div class="stepper"><button data-w="m" data-d="${-w}" aria-label="${w === 1 ? '1 Minute' : `${w} Minuten`} zurück">−</button><span>${st === 1 ? (w === 1 ? '1 Minute' : '5 Minuten') : 'Minuten'}</span><button data-w="m" data-d="${w}" aria-label="${w === 1 ? '1 Minute' : `${w} Minuten`} vor">+</button></div>`).join('') : ''}</div>`; };
    on(box, 'button', b => { neu = true; const dd = +b.dataset.d; if (b.dataset.w === 'h') h = (h - 1 + dd + 12) % 12 + 1; else { m += dd; if (m >= 60) { m -= 60; h = h % 12 + 1; } if (m < 0) { m += 60; h = (h + 10) % 12 + 1; } } draw(); box.querySelector(`[data-w="${b.dataset.w}"][data-d="${b.dataset.d}"]`).focus({ preventScroll: true }); });
    draw();
    return { check: () => !neu ? { empty: 'Stelle die Uhr mit + und −.' } : { ok: h % 12 === t.h % 12 && m === (t.m || 0), msg: 'Die Uhr zeigt noch eine andere Zeit.' }, reveal: () => { h = (t.h + 11) % 12 + 1; m = t.m || 0; neu = true; draw(); } };
  };

  /** Mit Münzen bezahlen. { type: 'zahle', betrag: 85 (Cent), muenzen: [50, 20, 10, 5], anzahl: genau so viele Stücke (optional) } */
  const wenigste = (betrag, muenzen) => { const best = [[]]; for (let b = 1; b <= betrag; b++) { best[b] = null; for (const m of muenzen) if (m <= b && best[b - m] && (!best[b] || best[b - m].length + 1 < best[b].length)) best[b] = [...best[b - m], m]; } return best[betrag]; };
  W.zahle = (t, el) => {
    let lage = [];
    const d = document.createElement('div'), box = document.createElement('div'); el.append(d, box); picture(t.pic, d);
    const draw = () => { box.innerHTML = `<div class="kasse"><div class="teller">${lage.length ? geldSvg(lage, true) : '<p class="note">Tippe unten auf das Geld.</p>'}</div><div class="geldwahl">${t.muenzen.map(v => `<button data-v="${v}" aria-label="${euro(v)} dazulegen">${geldSvg([v], false, true)}</button>`).join('')}</div></div>`; };
    box.addEventListener('click', e => { const b = e.target.closest('button[data-v]'), g = e.target.closest('[data-i]'); if (b) { if (lage.length < 14) lage.push(+b.dataset.v); lage.sort((a, c) => c - a); draw(); box.querySelector(`[data-v="${b.dataset.v}"]`).focus({ preventScroll: true }); } else if (g) { lage.splice(+g.dataset.i, 1); draw(); } });
    draw();
    return {
      check: () => { const s = lage.reduce((a, b) => a + b, 0); return !lage.length ? { empty: 'Tippe auf das Geld, um es hinzulegen.' } : s !== t.betrag ? { ok: false, v: s / 100, msg: `Das sind ${euro(s)}. Das passt noch nicht.` } : t.anzahl && lage.length !== t.anzahl ? { ok: false, msg: `Der Betrag stimmt. Nimm genau ${t.anzahl} Stücke.` } : { ok: true }; },
      reveal: () => { lage = t.solution ? [...t.solution] : wenigste(t.betrag, t.muenzen); draw(); }
    };
  };

  /** Kästchen anmalen. { type: 'male', w, h, zellen: [[x, y, Farbe]] (fest), answer: [[x, y], …] (genau diese) oder anzahl: so viele beliebige. achse, namen wie im Bild raster. } */
  W.male = (t, el) => {
    const an = new Set(), d = document.createElement('div'), box = document.createElement('div'); el.append(d, box); picture(t.pic, d);
    const draw = () => { box.innerHTML = rasterSvg(t, true, an); };
    box.addEventListener('click', e => { const z = e.target.closest('[data-c]'); if (!z) return; const k = z.dataset.c; an.has(k) ? an.delete(k) : an.add(k); draw(); });
    draw();
    return {
      check: () => { if (!an.size) return { empty: 'Tippe Kästchen an, um sie anzumalen.' }; if (t.answer) { const soll = new Set(t.answer.map(c => c.join())), gut = [...an].filter(k => soll.has(k)).length; return { ok: gut === soll.size && an.size === soll.size, msg: an.size > gut ? 'Ein Kästchen ist zu viel angemalt.' : `${gut} von ${soll.size} Kästchen stimmen.` }; } return { ok: an.size === t.anzahl, v: an.size, msg: `Du hast ${an.size} Kästchen angemalt. Das passt noch nicht.` }; },
      reveal: () => { an.clear(); if (t.answer) t.answer.forEach(c => an.add(c.join())); else for (let y = 0; y < t.h && an.size < t.anzahl; y++) for (let x = 0; x < t.w && an.size < t.anzahl; x++) if (!(t.zellen || []).some(q => q[0] === x && q[1] === y)) an.add(`${x},${y}`); draw(); }
    };
  };

  globalThis.Grund = { euro, wenigste };
})();
