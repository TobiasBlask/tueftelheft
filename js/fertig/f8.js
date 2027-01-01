// Fertigkeiten Klasse 7 und 8: Dreiecke, Flächen und Prismen, Gleichungen, lineare Funktionen, Gleichungssysteme, Baumdiagramme
(() => {
  const { z, aus, mische, ggt, rund, mi, kl, br, brT, zahl, wahl, big, tab, welt } = Werk;
  const de = (n, d = 4) => Werk.de(n, d);
  const eu = n => Number.isInteger(rund(n)) ? `${rund(n)}` : n.toFixed(2).replace('.', ',');
  const dial = (v, o, at, bis) => ({ k: 'dial', v, o, at, ...(bis === undefined ? {} : { bis }) }), model = (total, ...parts) => ({ k: 'model', total: `${total}`, parts: parts.map(String) }), waage = (...s) => ({ k: 'scale', s });
  // Ein unsichtbarer Punkt rechts schafft Platz, wenn eine Beschriftung über den Rand ragt
  const fig = (poly, lab = [], dash = [], x) => { const L = lab.map(([a, b, t]) => [r2(a), r2(b), t]), rand = Math.max(0, ...L.map(([a, , t]) => a + t.length * .16 - 1.4)), innen = Math.max(...poly.flatMap(q => q[0].map(p => p[0]))); return { k: 'figur', nogrid: true, poly: rand > innen ? [...poly, [[[r2(rand), 0]]]] : poly, lab: L, dash, ...x }; };
  const neben = t => .3 + t.length * .145;
  const r2 = v => rund(v, 2), GRAD = Math.PI / 180, sin = w => Math.sin(w * GRAD), cos = w => Math.cos(w * GRAD), arc = v => Math.acos(v) / GRAD;

  // ---------- Bilder für Dreiecke ----------
  // Spitze C zu den Winkeln bei A und B, wenn AB die Länge 1 hat
  const spitze = (al, be) => { const b = sin(be) / sin(al + be); return [b * cos(al), b * sin(al)]; };
  /** Dreieck in echter Form. s: Beschriftung, x: { dreh, ecken, r, … } */
  const dr = (al, be, s, { dreh = 0, ...x } = {}) => {
    const q = [[0, 0], [1, 0], spitze(al, be)].map(([a, b]) => [a * cos(dreh) - b * sin(dreh), a * sin(dreh) + b * cos(dreh)]), xs = q.map(p => p[0]), ys = q.map(p => p[1]);
    const x0 = Math.min(...xs), y0 = Math.min(...ys), f = Math.min(240 / (Math.max(...xs) - x0), 165 / (Math.max(...ys) - y0));
    return { k: 'dreieck', pts: q.map(([a, b]) => [rund(60 + (a - x0) * f, 1), rund(200 - (b - y0) * f, 1)]), s, ...x };
  };
  const winkel = (a, b, c) => [arc((b * b + c * c - a * a) / (2 * b * c)), arc((a * a + c * c - b * b) / (2 * a * c))];
  const drS = (a, b, c, s, x) => dr(...winkel(a, b, c), s, x);
  // C auf dem Halbkreis über AB (Winkel bei A = al), f < 1: innen, f > 1: außen
  const halb = (al, s, x = {}, f = 1) => ({ k: 'dreieck', pts: [[60, 190], [300, 190], [rund(180 + 120 * f * cos(2 * al), 1), rund(190 - 120 * f * sin(2 * al), 1)]], bogen: true, s, ...x });
  // Beschriftungen in Figuren: außen an der Seite und innen im Winkel
  const mitte = P => [P.reduce((s, p) => s + p[0], 0) / P.length, P.reduce((s, p) => s + p[1], 0) / P.length];
  const seite = (p, q, m, t, d = .65) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), c = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; let n = [(q[1] - p[1]) / l, (p[0] - q[0]) / l]; if ((m[0] - c[0]) * n[0] + (m[1] - c[1]) * n[1] > 0) n = [-n[0], -n[1]]; return [r2(c[0] + n[0] * d), r2(c[1] + n[1] * d), t]; };
  const innen = (p, q, w, t) => { const e = [q, w].map(a => { const l = Math.hypot(a[0] - p[0], a[1] - p[1]); return [(a[0] - p[0]) / l, (a[1] - p[1]) / l]; }), v = [e[0][0] + e[1][0], e[0][1] + e[1][1]], l = Math.hypot(...v), d = Math.min(3.4, Math.max(.9, .5 / Math.max(.15, Math.sqrt(1 - l * l / 4)) + .3)); return [r2(p[0] + v[0] / l * d), r2(p[1] + v[1] / l * d), t]; };
  /** Dreieck mit einer Linie aus C: 'w' Winkelhalbierende, 's' Seitenhalbierende, 'h' Höhe. s: { A, B, C, links, D, AD, DB } */
  const mitLinie = (al, be, art, s = {}) => {
    const [cx, cy] = spitze(al, be), f = Math.min(9, 6 / cy), A = [.7, 0], B = [.7 + f, 0], C = [r2(.7 + cx * f), r2(cy * f)], a = sin(al), b = sin(be);
    const D = [r2({ w: .7 + f * b / (a + b), s: .7 + f / 2, h: C[0] }[art]), 0], lab = [[.3, -.5, 'A'], [B[0] + .4, -.5, 'B'], [C[0], C[1] + .4, 'C']];
    if (s.A) lab.push(innen(A, B, C, s.A)); if (s.B) lab.push(innen(B, A, C, s.B)); if (s.C) lab.push(innen(C, A, B, s.C)); if (s.links) lab.push(innen(C, A, D, s.links)); if (s.D) lab.push(innen(D, A, C, s.D));
    if (s.AD) lab.push([(A[0] + D[0]) / 2, -.6, s.AD]); if (s.DB) lab.push([(D[0] + B[0]) / 2, -.6, s.DB]); if (s.M) lab.push([D[0], -.6, s.M]);
    return fig([[[A, B, C]]], lab, [[C, D]]);
  };
  /** Drei Stäbe untereinander, der längste unten */
  const staebe = (a, b, c) => { const f = 9 / c; return fig([[[[0, 2.7], [r2(a * f), 2.7]]], [[[0, 1.35], [r2(b * f), 1.35]]], [[[0, 0], [9, 0]], 'pink']], [[r2(Math.max(.9, a * f / 2)), 3.1, `${de(a)} cm`], [r2(Math.max(.9, b * f / 2)), 1.75, `${de(b)} cm`], [4.5, .4, `${de(c)} cm`]]); };
  const staebeOhne = (a, b) => fig([[[[0, 1], [r2(9 * a / b), 1]]], [[[0, 0], [9, 0]]]], [[r2(4.5 * a / b), 1.6, `${a} cm`], [4.5, -.7, `${b} cm`]]);
  /** Zwei deckungsgleiche Dreiecke, das zweite gespiegelt oder auf dem Kopf */
  const zwillinge = (a, b, c, s, t, kopf) => {
    const [al, be] = winkel(a, b, c), q = spitze(al, be), f = Math.min(4.3, 4.6 / q[1]), x = q[0] * f, h = r2(q[1] * f), o = 1.9 + f;
    const P = [[.7, 0], [.7 + f, 0], [r2(.7 + x), h]], Q = kopf ? [[o + f, h], [o, h], [r2(o + f - x), 0]] : [[o + f, 0], [o, 0], [r2(o + f - x), h]];
    const text = (T, l) => { const m = mitte(T), [A, B, C] = T, e = []; if (l.a) e.push(seite(B, C, m, l.a)); if (l.b) e.push(seite(A, C, m, l.b)); if (l.c) e.push(seite(A, B, m, l.c)); if (l.A) e.push(innen(A, B, C, l.A)); if (l.B) e.push(innen(B, A, C, l.B)); if (l.C) e.push(innen(C, A, B, l.C)); return e; };
    return fig([[P], [Q, 'pink']], [...text(P, s), ...text(Q, t)]);
  };
  /** Wiese von oben mit Punkten [x, y, Name] und roten Linien */
  const WIESE = [[0, 0], [10, 0], [10, 6.4], [0, 6.4]], punkt = ([x, y]) => [[x - .17, y - .17], [x + .17, y - .17], [x + .17, y + .17], [x - .17, y + .17]];
  // Kreis aus kurzen Strichen, weil gestrichelte Linienzüge sonst gefüllt würden
  const kreis = (x, y, r) => Array.from({ length: 40 }, (_, i) => [9 * i, 9 * i + 5].map(w => [r2(x + r * cos(w)), r2(y + r * sin(w))]));
  const karte = (pkt, linien = [], mehr = []) => fig([[WIESE, 'green'], ...mehr, ...pkt.map(p => [punkt(p), 'pink'])], pkt.map(([x, y, n]) => [x, r2(y - .85), n]), linien);

  // ---------- Terme und Geraden schreiben ----------
  const ax = (a, x = 'x') => a === 1 ? x : a === -1 ? `−${x}` : `${mi(a)}${x}`, pl = b => !b ? '' : b > 0 ? ` + ${mi(b)}` : ` − ${mi(-b)}`, T = (a, b, x) => a ? ax(a, x) + pl(b) : mi(b);
  const lin = (m, b, c) => ({ f: 'lin', p: { m, b }, c }), ebene = (win, fs = [], pts = []) => ({ k: 'plane', win, fs, pts }), P5 = [-5, 5, -5, 5];
  const zeile = (l, r) => `${l} = ${r}`;

  // ---------- Dreiecke ----------
  Fertig('dreiecke.gibtes', {
    merk: 'Die zwei kurzen Seiten müssen zusammen länger sein als die lange.',
    clip: [
      ['Drei Stäbe. Wird daraus immer ein Dreieck?', staebe(3, 4, 9)],
      ['Leg den langen Stab hin. Klapp die kurzen von beiden Enden hoch.', fig([[[[0, 0], [2, 2.24]]], [[[9, 0], [6, 2.65]]], [[[0, 0], [9, 0]], 'pink']], [[1.9, .8, '3 cm'], [6.6, .8, '4 cm'], [4.5, -.7, '9 cm']])],
      ['Treffen sie sich?', fig([[[[0, 0], [2.8, 1.08]]], [[[9, 0], [5.2, 1.25]]], [[[0, 0], [9, 0]], 'pink']], [[4, 1.7, '?'], [4.5, -.7, '9 cm']]), { frage: ['ja', 'nein'], ok: 1 }],
      ['Nein! 3 und 4 sind zusammen 7. Bis 9 bleibt eine Lücke.', fig([[[[0, .7], [3, .7]]], [[[5, .7], [9, .7]]], [[[0, 0], [9, 0]], 'pink']], [[1.5, 1.3, '3 cm'], [7, 1.3, '4 cm'], [4, 1.3, 'Lücke'], [4.5, -.7, '9 cm']], [[[3, .7], [5, .7]]])],
      ['Mit 5 statt 3 sind es genau 9. Die Stäbe liegen flach. Kein Dreieck.', fig([[[[0, .7], [5, .7]]], [[[5, .7], [9, .7]]], [punkt([5, .7]), 'pink'], [[[0, 0], [9, 0]], 'pink']], [[2.5, 1.3, '5 cm'], [7, 1.3, '4 cm'], [4.5, -.7, '9 cm']])],
      ['Nimm 6 statt 3. Jetzt reicht es: 6 und 4 sind mehr als 9.', drS(4, 6, 9, { a: '4 cm', b: '6 cm', c: '9 cm' })],
      ['Merk dir: kurz plus kurz ist mehr als lang.', big(['kurz + kurz', '> lang'])]
    ],
    zeig: [
      ['Gibt es ein Dreieck mit 5 cm, 7 cm und 10 cm?', staebe(5, 7, 10)],
      ['Suche die längste Seite. Das sind 10 cm.', big(['5  7  [10]'])],
      ['Nimm die beiden kurzen zusammen: 5 + 7 = 12.', big('5 + 7 = 12')],
      ['12 ist mehr als 10. Die Seiten treffen sich, das Dreieck gibt es.', drS(5, 7, 10, { a: '5 cm', b: '7 cm', c: '10 cm' })]
    ],
    anders: [
      ['Geradeaus ist immer der kürzeste Weg. Von A nach B sind es 10 Schritte.', fig([[[[0, 0], [9, 0]]]], [[.2, -.7, 'A'], [8.8, -.7, 'B'], [4.5, .6, '10 Schritte']])],
      ['Ein Dreieck ist ein Umweg über die Ecke C. Er ist länger: hier 7 + 5 = 12 Schritte.', drS(5, 7, 10, { a: '5', b: '7', c: '10' }, { ecken: 'ABC' })],
      ['Ein Umweg mit 3 + 4 = 7 Schritten wäre kürzer als geradeaus. So ein Dreieck gibt es nicht.', big(['3 + 4 = 7', '7 < 10'])]
    ],
    gen: [
      (s, r) => {
        const a = z(r, 2, 3 + 2 * s), b = z(r, a, a + 2 + s), art = aus(r, s === 1 ? ['ja', 'kurz'] : ['ja', 'kurz', 'flach']), c = art === 'ja' ? z(r, b, a + b - 1) : art === 'flach' ? a + b : a + b + z(r, 1, 3), ja = art === 'ja', L = s === 1 ? [a, b, c] : mische(r, [a, b, c]);
        const J = 'Ja, das geht', K = 'Nein, die kurzen reichen nicht';
        return wahl(r, `Kannst du aus Seiten mit ${L[0]} cm, ${L[1]} cm und ${L[2]} cm ein Dreieck bauen?`, ja ? J : K, [ja ? [K, 'rechnen', 'Rechne die beiden kurzen Seiten zusammen. Vergleiche dann mit der langen.'] : [J, 'regel', art === 'flach' ? 'Schau genau: Die kurzen sind zusammen gleich lang wie die lange. Was passiert dann?' : 'Nicht aus allen drei Seiten wird ein Dreieck. Prüfe, ob die kurzen sich treffen.']],
          'Suche die längste Seite. Nimm die beiden anderen zusammen.', `${a} + ${b} = ${a + b}. Das ist ${ja ? 'mehr als' : art === 'flach' ? 'genauso viel wie' : 'weniger als'} ${c}. ${ja ? 'Die kurzen Seiten treffen sich.' : art === 'flach' ? 'Die Seiten liegen flach aufeinander.' : 'Zwischen den kurzen Seiten bleibt eine Lücke.'}`, staebe(a, b, c));
      },
      (s, r) => {
        const a = z(r, 3, 4 + s), b = a + z(r, 1, 3 + s), g = a + b - 1, k = b - a + 1;
        if (s === 1) return zahl(`Ein Dreieck hat Seiten mit ${a} cm und ${b} cm. Die dritte Seite ist eine ganze Zahl von cm lang. Wie lang kann sie höchstens sein?`, g, 'cm', 'Die dritte Seite muss kürzer sein als die beiden anderen zusammen.', `${a} + ${b} = ${a + b}. Bei ${a + b} cm wäre alles flach. Also höchstens ${g} cm.`, staebeOhne(a, b), { fallen: [[a + b, 'begriff', 'Bei dieser Länge liegen alle Seiten flach aufeinander. Es entsteht kein Dreieck.'], [b, 'regel', 'Die dritte Seite darf auch länger sein als die beiden anderen.']], schritte: [['Wie lang sind die beiden Seiten zusammen?', a + b], ['Welche ganze Zahl ist genau 1 kleiner?', g]] });
        if (s === 2) return zahl(`Ein Dreieck hat Seiten mit ${a} cm und ${b} cm. Die dritte Seite ist eine ganze Zahl von cm lang. Wie lang muss sie mindestens sein?`, k, 'cm', `Zusammen mit der ${a} cm langen Seite muss sie länger sein als ${b} cm.`, `${b} − ${a} = ${b - a}. Mit ${b - a} cm wäre alles flach, denn ${a} + ${b - a} = ${b}. Also mindestens ${k} cm.`, staebeOhne(a, b), { fallen: [[b - a, 'begriff', 'Bei dieser Länge liegen alle Seiten flach aufeinander. Es entsteht kein Dreieck.'], [1, 'regel', 'Probiere es aus: Reichen die beiden kurzen Seiten dann über die lange?'], [g, 'ablesen', 'Das ist die größte mögliche Länge. Gesucht ist die kleinste.']], schritte: [[`Wie viel fehlt der ${a} cm langen Seite bis ${b} cm?`, b - a], ['Welche ganze Zahl ist genau 1 größer?', k]] });
        return zahl(`Ein Dreieck hat Seiten mit ${a} cm und ${b} cm. Die dritte Seite ist eine ganze Zahl von cm lang. Wie viele Längen passen für sie?`, 2 * a - 1, '', 'Finde zuerst die kleinste und die größte mögliche Länge.', `Länger als ${b} − ${a} = ${b - a} und kürzer als ${a} + ${b} = ${a + b}: Es passen ${k} cm bis ${g} cm. Das sind ${2 * a - 1} Längen.`, staebeOhne(a, b), { fallen: [[2 * a - 2, 'rechnen', 'Zähle die erste und die letzte Länge beide mit.'], [2 * a + 1, 'begriff', 'Zwei deiner Längen ergeben ein flaches Dreieck. Sie zählen nicht.'], [g, 'ablesen', 'Manche Längen sind auch zu kurz. Suche die kleinste mögliche.']], schritte: [['Wie lang ist die dritte Seite mindestens?', k], ['Wie lang ist sie höchstens?', g], [`Wie viele Zahlen sind es von ${k} bis ${g}?`, 2 * a - 1]] });
      }
    ]
  });
  // Zwei Seiten mit festem Winkel: Die dritte Seite (gestrichelt) liegt damit fest
  const GELENK = fig([[[[.7, 0], [6.7, 0]]], [[[.7, 0], [3.27, 3.06]]]], [[3.7, -.65, 'S'], [1.35, 2.05, 'S'], [2, .55, 'W']], [[[3.27, 3.06], [6.7, 0]]]);
  Fertig('dreiecke.kongruenz', {
    merk: 'Mit SSS, SWS, WSW oder SsW kann jeder nur ein einziges Dreieck bauen.',
    clip: [
      ['Dein Dreieck soll jemand nachbauen. Was sagst du?', dr(55, 65, { a: '?', b: '?', c: '?', A: '?', B: '?', C: '?' })],
      ['Kongruent heißt: Ausgeschnitten passen sie genau aufeinander.', zwillinge(3, 4, 5, {}, {}, true)],
      ['Drei Seiten reichen. Die Stäbe passen nur auf eine Art: SSS.', drS(5, 6, 7, { a: 'S', b: 'S', c: 'S' })],
      ['Zwei Seiten und der Winkel dazwischen: SWS.', GELENK],
      ['Eine Seite und beide Winkel daran: WSW.', fig([[[[.7, 0], [6.7, 0]]], [punkt([4.56, 4.6]), 'pink']], [[3.7, -.65, 'S'], [1.8, .5, 'W'], [5.65, .6, 'W']], [[[.7, 0], [5.33, 5.52]], [[6.7, 0], [4.13, 5.52]]])],
      ['Und drei Winkel? Baut dann jeder dasselbe?', dr(50, 65, { A: 'W', B: 'W', C: 'W' }), { frage: ['ja', 'nein'], ok: 1 }],
      ['Nein! Gleiche Form, andere Größe. Eine Seite muss dabei sein.', fig([[[[0, 0], [3, 0], [1, 2]]], [[[4, 0], [10, 0], [6, 4]], 'pink']])],
      ['Auch SsW geht: zwei Seiten und der Winkel gegenüber der längeren.', drS(6.9, 6, 4, { B: 'W', b: 'S', c: 's' })]
    ],
    zeig: [
      ['Von diesem Dreieck kennst du zwei Seiten und einen Winkel. Welcher Kongruenzsatz passt?', drS(6.9, 6, 4, { B: '60°', b: '6 cm', c: '4 cm' }, { ecken: 'ABC' })],
      ['Zwei Seiten und ein Winkel: Das ist SWS oder SsW. Es kommt darauf an, wo der Winkel liegt.', big(['[SWS] oder', '[SsW]?'])],
      ['Die beiden Seiten treffen sich bei A. Der Winkel liegt aber bei B. Also ist es nicht SWS.', drS(6.9, 6, 4, { B: '60°', b: '6 cm', c: '4 cm' }, { ecken: 'ABC' })],
      ['Der Winkel liegt gegenüber der Seite mit 6 cm. Das ist die längere. Also passt SsW.', big(['[S]sW', 'W gegenüber', 'von S'])],
      ['Ohne Bild hilft dir das: α liegt bei A, gegenüber von Seite a. Genauso β und b, γ und c.', dr(55, 65, { a: 'a', b: 'b', c: 'c', A: 'α', B: 'β', C: 'γ' }, { ecken: 'ABC' })]
    ],
    anders: [
      ['Schraube drei Latten an den Enden zusammen. Nichts wackelt: Drei Seiten legen das Dreieck fest.', drS(5, 6, 7, { a: 'Latte', b: 'Latte', c: 'Latte' })],
      ['Zwei Latten mit Scharnier klappen auf und zu. Stell den Winkel fest, dann liegt die dritte Seite fest.', GELENK],
      ['Vier Latten ergeben ein Viereck. Das lässt sich schief drücken. Darum baut man Brücken aus Dreiecken.', fig([[[[0, 0], [4, 0], [4, 4], [0, 4]]], [[[5.5, 0], [9.5, 0], [11.2, 3.6], [7.2, 3.6]], 'pink']])]
    ],
    gen: [
      (s, r) => {
        const art = aus(r, [['SSS', 'SWS', 'WSW'], ['SSS', 'SWS', 'WSW', 'SsW'], ['SSS', 'SWS', 'WSW', 'SsW', 'WWW']][s - 1]), i = s === 1 ? 0 : z(r, 0, 2), G = ['α', 'β', 'γ'], E = ['A', 'B', 'C'], S = ['a', 'b', 'c'];
        let al, be, w, sl; // Winkel und Seiten in Grundlage: bekannt sind c, b, α (SWS), c, α, β (WSW), b, c, β mit b > c (SsW), alle Seiten (SSS)
        if (art === 'SSS') { const a = z(r, 5, 9), b = z(r, 5, 9), c = z(r, Math.max(5, Math.abs(a - b) + 2), Math.min(10, a + b - 2)); [al, be] = winkel(a, b, c); sl = [a, b, c]; w = []; }
        else if (art === 'SWS') { const b = z(r, 4, 8), c = z(r, 5, 9), W = 5 * z(r, 8, 20), a = Math.sqrt(b * b + c * c - 2 * b * c * cos(W)); [al, be] = winkel(a, b, c); sl = [0, b, c]; w = [W]; }
        else if (art === 'SsW') { const c = z(r, 3, 6), b = c + z(r, 1, 3), W = 5 * z(r, 8, 18), a = c * cos(W) + Math.sqrt(b * b - (c * sin(W)) ** 2); [al, be] = winkel(a, b, c); sl = [0, b, c]; w = [0, W]; }
        else { al = 5 * z(r, 7, 14); be = 5 * z(r, 7, 14); sl = art === 'WSW' ? [0, 0, z(r, 4, 9)] : []; w = art === 'WSW' ? [al, be] : [al, be, 180 - al - be]; }
        const ang = [al, be, 180 - al - be], von = j => (j - i + 3) % 3, lab = {}, teile = [];
        sl.forEach((v, j) => { if (v) { const n = S[(j + i) % 3]; lab[n] = `${v} cm`; teile.push(`${n} = ${v} cm`); } }); w.forEach((v, j) => { if (v) { const k = (j + i) % 3; lab[E[k]] = `${v}°`; teile.push(`${G[k]} = ${v}°`); } });
        const liste = s === 1 ? teile : mische(r, teile), kein = 'Keiner, eine Länge fehlt', richtig = art === 'WWW' ? kein : art;
        const why = { SSS: 'Du kennst drei Seiten. Das ist SSS.', SWS: 'Du kennst zwei Seiten und den Winkel dazwischen. Das ist SWS.', WSW: 'Du kennst eine Seite und beide Winkel daran. Das ist WSW.', SsW: 'Du kennst zwei Seiten und den Winkel gegenüber der längeren. Das ist SsW.', WWW: 'Drei Winkel legen die Form fest, aber nicht die Größe.' }[art];
        const alle = { SSS: ['SSS', 'ablesen', 'SSS braucht drei Seiten. Zähle, wie viele Seiten du kennst.'], SWS: ['SWS', 'ablesen', art === 'SsW' ? 'Bei SWS liegt der Winkel zwischen den beiden Seiten. Schau, wo er hier liegt.' : 'SWS braucht zwei Seiten und einen Winkel. Zähle noch einmal.'], SsW: ['SsW', 'ablesen', art === 'SWS' ? 'Bei SsW liegt der Winkel gegenüber der längeren Seite. Schau, wo er hier liegt.' : 'SsW braucht zwei Seiten und einen Winkel. Zähle noch einmal.'], WSW: ['WSW', 'ablesen', 'WSW braucht eine Seite und zwei Winkel. Zähle noch einmal.'], kein: [kein, 'begriff', 'Schau noch einmal hin: Eine Länge ist dabei.'] };
        const nah = { SWS: 'SsW', SsW: 'SWS' }[art], rest = mische(r, Object.keys(alle).filter(k => k !== art && (s === 3 || k !== 'kein') && (s > 1 || k !== 'SsW')));
        const falsch = art === 'WWW' ? [alle.WSW, alle.SSS] : (s > 1 && nah ? [nah, ...rest.filter(k => k !== nah)] : rest).slice(0, 2).map(k => alle[k]);
        return wahl(r, `Du kennst ${liste[0]}, ${liste[1]} und ${liste[2]}. Welcher Kongruenzsatz passt?`, richtig, falsch, s > 1 && nah ? 'Wo liegt der Winkel? α liegt gegenüber von a, β gegenüber von b und γ gegenüber von c.' : 'Zähle Seiten und Winkel. α ist der Winkel bei A, β der bei B und γ der bei C.', why, s === 3 ? big(liste) : dr(ang[von(0)], ang[von(1)], lab, { ecken: 'ABC' }));
      },
      (s, r) => {
        if (s === 3) { let al = z(r, 35, 60), be = z(r, 62, 80), c = 6, ga = 180 - al - be; const a = c * sin(al) / sin(ga), b = c * sin(be) / sin(ga);
          return zahl('Die beiden Dreiecke sind kongruent. Wie groß ist der Winkel mit dem Fragezeichen?', ga, '°', 'Welcher Winkel ist es im gelben Dreieck? Alle drei zusammen sind 180°.', `Kongruente Dreiecke haben gleiche Winkel. Das Fragezeichen passt auf den dritten Winkel vom gelben Dreieck. Alle drei sind zusammen 180°: 180° − ${al}° − ${be}° = ${ga}°.`, zwillinge(a, b, c, { A: `${al}°`, B: `${be}°` }, { C: '?' }, true), { fallen: [[al, 'ablesen', 'Dreh das pinke Dreieck in Gedanken. Welche Ecke liegt dann auf dem Fragezeichen?'], [be, 'ablesen', 'Dreh das pinke Dreieck in Gedanken. Welche Ecke liegt dann auf dem Fragezeichen?'], [al + be, 'schritt', 'Das sind die beiden bekannten Winkel zusammen. Es fehlt noch ein Schritt.']], schritte: [['Wie groß sind die beiden bekannten Winkel zusammen?', al + be], ['Wie viel fehlt bis 180°?', ga]] }); }
        const [a, b, c] = aus(r, [[4, 7, 8], [5, 8, 9], [4, 6, 7], [5, 9, 10], [6, 9, 11], [7, 10, 12], [5, 7, 9]]), f = aus(r, ['a', 'b', 'c']), w = { a, b, c }, t = {}; t[f] = '?'; if (s === 1) for (const k of ['a', 'b', 'c']) if (k !== f && Object.keys(t).length < 2) t[k] = `${w[k]}`;
        return zahl('Die beiden Dreiecke sind kongruent. Alle Längen sind in cm. Wie lang ist die Seite mit dem Fragezeichen?', w[f], 'cm', 'Dreh oder klapp das pinke Dreieck in Gedanken auf das gelbe.', `Kongruent heißt: Die Dreiecke passen genau aufeinander. Das Fragezeichen steht an der ${{ a: 'kürzesten', b: 'mittleren', c: 'längsten' }[f]} Seite. Im gelben Dreieck hat sie ${w[f]} cm.`, zwillinge(a, b, c, { a: `${a}`, b: `${b}`, c: `${c}` }, t, s === 2), { fallen: ['a', 'b', 'c'].filter(k => k !== f).map(k => [w[k], 'ablesen', 'Diese Seite liegt an einer anderen Stelle. Vergleiche: Ist es die kurze, die mittlere oder die lange?']) });
      }
    ]
  });
  Fertig('dreiecke.schenkel', {
    merk: 'Zwei gleich lange Seiten: Die Winkel an der dritten Seite sind gleich groß.',
    clip: [
      ['Zwei gleich lange Seiten: Ein Winkel verrät dir alle!', dr(70, 70, { C: '40°', A: '?', B: '?', a: '5 cm', b: '5 cm' })],
      ['Falte es in der Mitte. Die gleich langen Seiten liegen aufeinander.', mitLinie(70, 70, 'h')],
      ['Die Winkel an der dritten Seite auch. Sie sind also gleich groß.', dr(70, 70, { A: '●', B: '●', a: '5 cm', b: '5 cm' })],
      ['Alle drei zusammen sind 180°. An der Spitze sind 40°, für unten bleiben 140°.', big(['180° − 40°', '= [140°]'])],
      ['Wie groß ist ein Winkel unten?', dr(70, 70, { C: '40°', A: '?', B: '?' }), { frage: ['140°', '70°'], ok: 1 }],
      ['70°! Die 140° gehören beiden. Jeder bekommt die Hälfte.', dr(70, 70, { C: '40°', A: '70°', B: '70°' })],
      ['Neues Dreieck: Unten sind zweimal 50°, also 100°. Oben bleiben 80°.', dr(50, 50, { C: '80°', A: '50°', B: '50°' })]
    ],
    zeig: [
      ['Zwei Seiten sind gleich lang. An der Spitze sind es 100°. Wie groß ist ein Winkel unten?', dr(40, 40, { C: '100°', A: '?', a: 's', b: 's' })],
      ['Alle drei Winkel sind zusammen 180°. Für die beiden unten bleiben 180° − 100° = 80°.', big(['180° − 100°', '= 80°'])],
      ['Die beiden Winkel unten sind gleich groß. Also teilst du durch 2: 80° : 2 = 40°.', big('80° : 2 = 40°')],
      ['Jeder Winkel unten ist 40° groß. Probe: 100° + 40° + 40° = 180°.', dr(40, 40, { C: '100°', A: '40°', B: '40°' })]
    ],
    anders: [
      ['Zwei Seiten sind gleich lang, oben sind 40°. Zieh eine Linie von der Spitze genau nach unten.', mitLinie(70, 70, 'h', { C: '40°' })],
      ['Es entstehen zwei gleiche Hälften. Aus den 40° oben werden zweimal 20°.', mitLinie(70, 70, 'h', { links: '20°' })],
      ['Jede Hälfte hat unten einen rechten Winkel. Für die Ecke außen bleibt 180° − 90° − 20° = 70°.', mitLinie(70, 70, 'h', { links: '20°', A: '70°' })]
    ],
    gen: [
      (s, r) => {
        const oben = s === 1 || r() < .5, sp = s === 3 ? 2 * z(r, 12, 65) + 1 : 2 * z(r, 10, 65), ba = rund((180 - sp) / 2), lab = oben ? { C: `${sp}°`, A: '?' } : { A: `${de(ba)}°`, C: '?' }, dreh = s === 1 ? 0 : aus(r, [0, 90, -90, 180]);
        return zahl(`Zwei Seiten sind gleich lang. Wie groß ist der Winkel mit dem Fragezeichen?`, oben ? ba : sp, '°', oben ? 'Die beiden Winkel an der dritten Seite sind gleich groß.' : 'Den bekannten Winkel gibt es zweimal.', oben ? `Alle drei Winkel sind zusammen 180°. Für die zwei gleichen bleiben 180° − ${sp}° = ${180 - sp}°. Jeder bekommt die Hälfte: ${180 - sp}° : 2 = ${de(ba)}°.` : `Die Winkel an der dritten Seite sind gleich groß. Den bekannten gibt es also zweimal: 2 · ${de(ba)}° = ${de(2 * ba)}°. Bis 180° fehlen 180° − ${de(2 * ba)}° = ${sp}°.`, dr(ba, ba, { ...lab, a: 's', b: 's' }, { dreh }), {
          fallen: oben ? [[180 - sp, 'schritt', 'Das sind beide Winkel zusammen. Gesucht ist einer davon.'], [sp, 'begriff', 'Gleich groß sind die beiden Winkel an der dritten Seite. Der bekannte liegt zwischen den gleichen Seiten.'], [rund(sp / 2), 'schritt', 'Du hast den bekannten Winkel halbiert. Fang mit den 180° an.']] : [[rund(180 - ba), 'schritt', 'Den bekannten Winkel gibt es zweimal. Zieh ihn noch einmal ab.'], [ba, 'begriff', 'Gleich groß sind die beiden Winkel an der dritten Seite. Gefragt ist der zwischen den gleichen Seiten.'], [rund((180 - ba) / 2), 'begriff', 'Der bekannte Winkel liegt an der dritten Seite. Es gibt ihn dort zweimal.']],
          schritte: oben ? [['Wie viel Grad bleiben für die beiden gleichen Winkel zusammen?', 180 - sp], ['Wie groß ist einer davon?', ba]] : [['Wie groß sind die beiden gleichen Winkel zusammen?', 2 * ba], ['Wie viel Grad bleiben bis 180°?', sp]]
        });
      },
      (s, r) => {
        if (s < 3) { const d = 5 * z(r, 5, 11), sp = 180 - 2 * d, vor = s === 1; return zahl(vor ? `Ein Zeltdach ist vorne ein Dreieck mit zwei gleich langen Seiten. Unten links sind es ${d}°. Wie groß ist der Winkel unten rechts?` : `Ein Hausgiebel hat zwei gleich lange Dachseiten. Oben an der Spitze sind es ${sp}°. Wie groß ist der Winkel unten links?`, d, '°', vor ? 'Klapp das Dreieck in Gedanken in der Mitte zusammen.' : 'Zieh erst die Spitze von 180° ab.', vor ? `Die Winkel an der dritten Seite sind gleich groß. Unten rechts sind es auch ${d}°.` : `Alle drei Winkel sind zusammen 180°. Für unten bleiben 180° − ${sp}° = ${2 * d}°. Die zwei Winkel unten sind gleich groß: ${2 * d}° : 2 = ${d}°.`, dr(d, d, vor ? { A: `${d}°`, B: '?' } : { C: `${sp}°`, A: '?' }), { fallen: vor ? [[sp, 'ablesen', 'Das ist der Winkel an der Spitze. Gefragt ist der unten rechts.'], [180 - d, 'schritt', 'Denk an die beiden gleich langen Seiten. Was heißt das für die Winkel unten?']] : [[2 * d, 'schritt', 'Das sind beide Winkel unten zusammen. Gesucht ist einer.'], [sp, 'begriff', 'Gleich groß sind die beiden Winkel unten, nicht der an der Spitze.']], ...(vor ? {} : { schritte: [['Wie viel Grad bleiben für unten zusammen?', 2 * d], ['Wie groß ist einer davon?', d]] }) }); }
        const oben = r() < .5, k = aus(r, oben ? [1, 2, 3, 4, 7, 8] : [2, 4]), x = oben ? 180 / (k + 2) : 180 / (2 * k + 1), mal = k === 1 ? 'genauso groß wie' : `${k}-mal so groß wie`;
        return zahl(oben ? `Zwei Seiten sind gleich lang. Der Winkel an der Spitze ist ${mal} ein Winkel unten. Wie groß ist ein Winkel unten?` : `Zwei Seiten sind gleich lang. Jeder Winkel unten ist ${mal} der an der Spitze. Wie groß ist der an der Spitze?`, x, '°', 'Zähle, wie oft x im ganzen Dreieck steckt. Alles zusammen sind 180°.', oben ? `Ein Winkel unten ist x. Unten liegen zwei davon, an der Spitze ${k === 1 ? 'noch ein x' : `${k}x`}. Das sind ${k + 2}x, und alle Winkel zusammen sind 180°. Also x = 180° : ${k + 2} = ${x}°.` : `Der Winkel an der Spitze ist x. Unten liegen zweimal ${k}x. Das sind ${2 * k + 1}x, und alle Winkel zusammen sind 180°. Also x = 180° : ${2 * k + 1} = ${x}°.`, dr(oben ? x : k * x, oben ? x : k * x, oben ? { A: 'x', B: 'x', C: k === 1 ? 'x' : `${k}x` } : { A: `${k}x`, C: 'x' }), { fallen: [[rund(180 / (k + 1), 3), 'ablesen', 'Unten liegen zwei Winkel. Zähle beide mit.'], [k * x, 'schritt', 'Das ist der größere Winkel. Gefragt ist der kleinere.'], ...(oben ? [] : [[rund(180 / (k + 2), 3), 'ablesen', 'Den großen Winkel gibt es zweimal.']])], schritte: [['Wie viele x stecken im ganzen Dreieck?', oben ? k + 2 : 2 * k + 1], ['Wie groß ist ein x?', x]] });
      }
    ]
  });
  // Beweis zum Thales: M ist mit C verbunden, gleich große Winkel tragen dasselbe Zeichen
  const THALES = (() => { const A = [.5, 0], B = [9.5, 0], M = [5, 0], C = [r2(5 + 4.5 * cos(70)), r2(4.5 * sin(70))]; return fig([[[A, B, C]], [[M, C]]], [[.1, -.6, 'A'], [9.9, -.6, 'B'], [5, -.65, 'M'], [C[0] + .3, C[1] + .45, 'C'], innen(A, B, C, '●'), innen(C, A, M, '●'), innen(B, A, C, '○'), innen(C, M, B, '○')], Array.from({ length: 20 }, (_, i) => [9 * i, 9 * i + 5].map(w => [r2(5 + 4.5 * cos(w)), r2(4.5 * sin(w))]))); })();
  // Ein Punkt innen und einer außen: Innen ist der Winkel größer, außen kleiner
  const LAGE = fig([[[[.5, 0], [9.5, 0]]], [[[.5, 0], [5, 2.2]], 'pink'], [[[5, 2.2], [9.5, 0]], 'pink'], [[[.5, 0], [5, 6.4]], 'blau'], [[[5, 6.4], [9.5, 0]], 'blau']], [[.1, -.6, 'A'], [9.9, -.6, 'B'], [5, 1.2, 'größer'], [5, 6.9, 'kleiner']], Array.from({ length: 20 }, (_, i) => [9 * i, 9 * i + 5].map(w => [r2(5 + 4.5 * cos(w)), r2(4.5 * sin(w))])));
  Fertig('dreiecke.thales', {
    merk: 'Liegt C auf dem Halbkreis über AB, ist bei C immer ein rechter Winkel.',
    clip: [
      ['Schieb C auf dem Halbkreis. Der Winkel bei C bleibt gleich!', halb(45, {}, { ecken: 'ABC' })],
      ['Warum? Von M bis A, B und C ist es gleich weit.', halb(35, {}, { ecken: 'ABC', m: true })],
      ['Zwei gleichschenklige Dreiecke: Die Winkel von A und B liegen auch bei C.', THALES],
      ['Alle vier zusammen sind 180°. Die zwei bei C sind die Hälfte: 90°.', big(['● ● ○ ○ = 180°', '● ○ = [90°]'])],
      ['Liegt C innen, ist der Winkel größer, außen kleiner.', LAGE],
      ['Zurück auf den Halbkreis. Bei A sind 35°. Und bei B?', halb(35, { A: '35°', B: '?' }, { ecken: 'ABC' }), { frage: ['145°', '55°'], ok: 1 }],
      ['55°! Bei C sind 90°: der Satz des Thales. Für A und B bleiben 90°.', halb(35, { A: '35°', B: '55°' }, { r: 'C', ecken: 'ABC' })]
    ],
    zeig: [
      ['C liegt auf dem Halbkreis über AB. Bei A sind es 28°. Wie groß ist der Winkel bei B?', halb(28, { A: '28°', B: '?' }, { ecken: 'ABC' })],
      ['Auf dem Halbkreis ist bei C ein rechter Winkel. Das sind 90°.', halb(28, { A: '28°', B: '?' }, { r: 'C', ecken: 'ABC' })],
      ['Alle drei Winkel sind zusammen 180°. Für A und B bleiben 180° − 90° = 90°.', big('180° − 90° = 90°')],
      ['Bei B sind es 90° − 28° = 62°.', halb(28, { A: '28°', B: '62°' }, { r: 'C', ecken: 'ABC' })]
    ],
    anders: [
      ['Steck bei A und B je eine Nadel ein. Schieb die Ecke von einem Blatt Papier dazwischen.', halb(45, {}, { ecken: 'ABC', r: 'C' })],
      ['Beide Blattkanten berühren die Nadeln. Verschieb das Blatt: Die Ecke C wandert auf einem Halbkreis.', halb(28, {}, { ecken: 'ABC', r: 'C' })],
      ['Die Blattecke hat immer 90°. Darum ist auf dem Halbkreis überall ein rechter Winkel.', halb(64, {}, { ecken: 'ABC', r: 'C' })]
    ],
    gen: [
      (s, r) => {
        const a = s === 1 ? 5 * z(r, 4, 14) : z(r, 19, 71);
        if (s < 3) { const vonB = s === 2 && r() < .5, x = vonB ? 90 - a : a; return zahl(`C liegt auf dem Halbkreis über AB. Wie groß ist der Winkel bei ${vonB ? 'A' : 'B'}?`, 90 - x, '°', 'Was weißt du über den Winkel bei C?', `C liegt auf dem Halbkreis. Darum ist bei C ein rechter Winkel, also 90°. Alle drei Winkel sind zusammen 180°: 180° − 90° − ${x}° = ${90 - x}°.`, halb(a, vonB ? { B: `${x}°`, A: '?' } : { A: `${x}°`, B: '?' }, { ecken: 'ABC' }), { fallen: [[180 - x, 'schritt', 'Der Winkel bei C fehlt noch. Auf dem Halbkreis ist er besonders.'], [x, 'regel', 'Gleich groß sind die Winkel hier nicht. Schau zuerst auf C.'], [90, 'ablesen', 'So groß ist der Winkel bei C. Gefragt ist ein anderer.']], schritte: [['Wie groß ist der Winkel bei C?', 90], [`Wie viel Grad bleiben für ${vonB ? 'A' : 'B'}?`, 90 - x]] }); }
        const w = 180 - 2 * a;
        return zahl(`C liegt auf dem Halbkreis, M ist die Mitte von AB. Im Dreieck AMC ist der Winkel bei M ${w}° groß. Wie groß ist der Winkel bei A?`, a, '°', 'MA und MC sind beide Radien. Was für ein Dreieck ist AMC?', `MA und MC sind Radien, also gleich lang. Darum sind die Winkel bei A und C gleich groß. Für beide bleiben 180° − ${w}° = ${180 - w}°. Einer ist die Hälfte: ${a}°.`, halb(a, { A: '?' }, { ecken: 'ABC', m: true }), { fallen: [[180 - w, 'schritt', 'Das sind zwei gleiche Winkel zusammen. Gefragt ist einer davon.'], [90 - a, 'ablesen', 'Das ist der Winkel bei B. Gefragt ist der bei A.'], [w, 'ablesen', 'Das ist der Winkel bei M. Gefragt ist der bei A.']], schritte: [['Wie viel Grad bleiben im Dreieck AMC für A und C zusammen?', 180 - w], ['Beide sind gleich groß. Wie groß ist einer?', a]] });
      },
      (s, r) => {
        const lage = aus(r, ['innen', 'auf', 'aussen']), f = { innen: aus(r, [.5, .6, .7]), auf: 1, aussen: aus(r, [1.3, 1.4]) }[lage], al = z(r, 32, 58), T = { innen: 'größer als 90°', auf: 'genau 90°', aussen: 'kleiner als 90°' }, W = { innen: 'innerhalb vom', auf: 'genau auf dem', aussen: 'außerhalb vom' };
        const S = { innen: 'Rück P in Gedanken bis an die Strecke AB. Wird der Winkel dabei kleiner oder größer?', auf: 'Genau 90° gibt es an einer besonderen Stelle. Liegt P dort?', aussen: 'Zieh P in Gedanken weit nach oben. Was passiert mit dem Winkel?' };
        return wahl(r, s === 1 ? `P liegt ${W[lage]} Halbkreis über AB. Wie groß ist der Winkel bei P?` : 'Schau dir die Lage von P an. Was gilt für den Winkel bei P?', T[lage], mische(r, Object.keys(T).filter(k => k !== lage)).map(k => [T[k], k === 'auf' ? 'regel' : 'ablesen', k === 'auf' ? S.auf : S[lage === 'auf' ? 'auf' : lage].replace('Liegt P dort?', 'Schau, wo P liegt.')]), 'Auf dem Halbkreis sind es genau 90°. Liegt P weiter innen oder weiter außen?', { innen: 'Auf dem Halbkreis sind es genau 90°. P liegt weiter innen, näher an AB. Dort klappt der Winkel weiter auf. Er ist größer als 90°.', auf: 'Auf dem Halbkreis ist der Winkel genau 90°. Das ist der Satz des Thales.', aussen: 'Auf dem Halbkreis sind es genau 90°. P liegt weiter außen. Dort wird der Winkel spitzer. Er ist kleiner als 90°.' }[lage], halb(al, {}, { ecken: 'ABP' }, f));
      },
      (s, r) => {
        const m = s === 1 ? z(r, 2, 9) : s === 2 ? z(r, 5, 19) / 2 : z(r, 21, 79) / 10, hin = s === 1 || r() < .5, l = rund(2 * m);
        return zahl(hin ? `C liegt auf dem Halbkreis, M ist die Mitte von AB. Die Strecke MC ist ${de(m)} cm lang. Wie lang ist AB?` : `C liegt auf dem Halbkreis, M ist die Mitte von AB. AB ist ${de(l)} cm lang. Wie lang ist MC?`, hin ? l : m, 'cm', 'MA, MB und MC gehen alle vom Mittelpunkt zum Kreis.', hin ? `M ist der Mittelpunkt vom Halbkreis. MA, MB und MC sind darum gleich lang. AB besteht aus MA und MB: 2 · ${de(m)} cm = ${de(l)} cm.` : `M ist der Mittelpunkt vom Halbkreis. MC ist darum so lang wie MA. Und MA ist die Hälfte von AB: ${de(l)} cm : 2 = ${de(m)} cm.`, halb(z(r, 25, 65), {}, { ecken: 'ABC', m: true }), { fallen: hin ? [[m, 'begriff', 'So lang ist ein Radius. AB geht über den ganzen Kreis.'], [rund(m / 2), 'operation', 'AB ist länger als MC, nicht kürzer.']] : [[l, 'begriff', 'So lang ist der ganze Durchmesser. MC reicht von der Mitte bis zum Rand.'], [rund(2 * l), 'operation', 'MC ist kürzer als AB, nicht länger.']] });
      }
    ]
  });
  const LINIE = { a: 'Höhe', b: 'Seitenhalbierende', c: 'Mittelsenkrechte', d: 'Winkelhalbierende' };
  Fertig('dreiecke.linien', {
    merk: 'Frag die Linie: Triffst du die Mitte, stehst du senkrecht oder teilst du den Winkel?',
    clip: [
      ['Vier Linien sehen fast gleich aus. Erkennst du sie?', fig([[[[.7, 0], [9.7, 0], [3.64, 5.09]]]], [[.3, -.5, 'A'], [10.1, -.5, 'B'], [3.64, 5.49, 'C']], [[[3.64, 5.09], [3.64, 0]], [[3.64, 5.09], [4.53, 0]], [[3.64, 5.09], [5.2, 0]], [[5.2, 5.2], [5.2, -.4]]])],
      ['Diese geht von C zur Mitte der Seite: die Seitenhalbierende.', { k: 'linien', l: 'b' }],
      ['Diese geht von C senkrecht zur Seite: die Höhe. So hoch liegt C.', { k: 'linien', l: 'a' }],
      ['Diese steht senkrecht in der Mitte. Wie heißt sie?', { k: 'linien', l: 'c' }, { frage: ['Winkelhalbierende', 'Mittelsenkrechte'], ok: 1 }],
      ['Mittelsenkrechte! Der Name sagt schon beides.', big(['Mitte', '+ senkrecht'])],
      ['Und diese teilt den Winkel bei C: die Winkelhalbierende.', { k: 'linien', l: 'd' }],
      ['Frag jede Linie: Triffst du die Mitte? Stehst du senkrecht?', tab(['Linie', 'Mitte', 'senkrecht'], ['Seitenhalb.', 'ja', 'nein'], ['Höhe', 'nein', 'ja'], ['Mittelsenkr.', 'ja', 'ja'], ['Winkelhalb.', 'nein', 'nein'])]
    ],
    zeig: [
      ['Wie heißt die pinke Linie? Stell ihr drei Fragen.', { k: 'linien', l: 'a' }],
      ['Geht sie durch eine Ecke? Ja, durch C. Die Mittelsenkrechte geht hier nicht durch C.', { k: 'linien', l: 'a' }],
      ['Trifft sie die Mitte von AB? Nein, sie landet weiter links. Die Seitenhalbierende ist es nicht.', fig([[[[.7, 0], [9.7, 0], [3.64, 5.09]]], [punkt([5.2, 0]), 'pink']], [[.3, -.5, 'A'], [10.1, -.5, 'B'], [3.64, 5.49, 'C'], [5.2, -.75, 'Mitte']], [[[3.64, 5.09], [3.64, 0]]])],
      ['Steht sie senkrecht auf AB? Ja. Durch die Ecke und senkrecht zur Seite: Das ist die Höhe.', { k: 'linien', l: 'a' }]
    ],
    anders: [
      ['Falte ein Papierdreieck. Seite CA auf Seite CB: Der Knick ist die Winkelhalbierende.', { k: 'linien', l: 'd' }],
      ['Falte Ecke A auf Ecke B: Der Knick ist die Mittelsenkrechte.', { k: 'linien', l: 'c' }],
      ['Falte AB auf sich selbst, bis der Knick durch C geht: Das ist die Höhe.', { k: 'linien', l: 'a' }],
      ['Verbinde C mit der Mitte von AB. Das ist die Seitenhalbierende.', { k: 'linien', l: 'b' }]
    ],
    gen: [
      (s, r) => {
        const l = aus(r, ['a', 'b', 'c', 'd']), W = { a: 'Sie geht durch C und trifft AB im rechten Winkel.', b: 'Sie verbindet C mit der Mitte von AB.', c: 'Sie steht in der Mitte von AB senkrecht und geht nicht durch C.', d: 'Sie teilt den Winkel bei C in zwei gleiche Teile.' };
        const F = { a: 'Die Höhe geht durch eine Ecke und trifft die Seite im rechten Winkel. Prüfe beides.', b: 'Die Seitenhalbierende geht durch eine Ecke und durch die Mitte der Seite. Prüfe beides.', c: 'Die Mittelsenkrechte steht senkrecht in der Mitte der Seite. Prüfe beides.', d: 'Die Winkelhalbierende teilt einen Winkel in zwei gleiche Teile. Prüfe das.' };
        const X = [['Der Mittelpunkt vom Umkreis ist von allen drei Ecken gleich weit weg. Welche Linien treffen sich dort?', 'c', 'Auf einer Mittelsenkrechten bist du von zwei Ecken gleich weit weg. Wo sich die Mittelsenkrechten treffen, gilt das für alle drei Ecken.'], ['Der Mittelpunkt vom Inkreis ist von allen drei Seiten gleich weit weg. Welche Linien treffen sich dort?', 'd', 'Auf einer Winkelhalbierenden bist du von zwei Seiten gleich weit weg. Wo sich die Winkelhalbierenden treffen, gilt das für alle drei Seiten.'], ['Ein Pappdreieck balanciert auf einem Stift, genau im Schwerpunkt. Welche Linien treffen sich dort?', 'b', 'Denk dir das Dreieck aus Streifen, parallel zu AB. Die Seitenhalbierende von C trifft jeden Streifen in der Mitte. Auf ihr kippt es darum nicht. Alle drei treffen sich im Schwerpunkt.'], ['Du brauchst die Linie, mit der du die Fläche vom Dreieck berechnest. Welche ist das?', 'a', 'Die Fläche ist Grundseite mal Höhe durch 2. Die Höhe misst senkrecht, wie weit die Ecke von der Grundseite weg ist.']];
        if (s === 3 && r() < .6) { const [q, k, why] = aus(r, X), n = x => x === 'a' ? 'Höhen' : LINIE[x] + 'n', N = k === 'a' ? x => LINIE[x] : n; return wahl(r, q, N(k), mische(r, Object.keys(LINIE).filter(x => x !== k)).slice(0, 2).map(x => [N(x), 'begriff', F[x].replace(' Prüfe beides.', '').replace(' Prüfe das.', '')]), 'Überlege, was jede Linie besonders macht.', why, k === 'a' ? null : dr(60, 45, {}, { ecken: 'ABC' })); }
        const text = s > 1 && r() < .5;
        return wahl(r, text ? `Welche Linie ist das? ${W[l]}` : 'Wie heißt die pinke Linie?', LINIE[l], mische(r, Object.keys(LINIE).filter(x => x !== l)).slice(0, 2).map(x => [LINIE[x], 'begriff', F[x]]), 'Prüfe: Mitte der Seite? Rechter Winkel? Geht sie durch C?', text ? { a: 'Durch die Ecke und senkrecht zur Seite: Das ist die Höhe. Die Mittelsenkrechte steht auch senkrecht, aber in der Mitte der Seite.', b: 'Von der Ecke zur Mitte der Seite: Die Linie halbiert die Seite. Darum heißt sie Seitenhalbierende.', c: 'Der Name sagt beides: Mitte und senkrecht. Das ist die Mittelsenkrechte. Die Höhe steht auch senkrecht, geht aber durch die Ecke.', d: 'Die Linie halbiert den Winkel. Darum heißt sie Winkelhalbierende. Die Seitenhalbierende halbiert dagegen die Seite.' }[l] : { a: 'Die Linie geht durch C und steht senkrecht auf AB. Durch die Ecke und senkrecht zur Seite: Das ist die Höhe.', b: 'Die Linie geht von C zur Mitte von AB. Sie halbiert also die Seite. Darum heißt sie Seitenhalbierende.', c: 'Die Linie steht senkrecht auf AB, genau in der Mitte. Durch C geht sie nicht. Mitte und senkrecht: Das ist die Mittelsenkrechte.', d: 'Die Linie teilt den Winkel bei C in zwei gleiche Teile. Sie halbiert den Winkel. Darum heißt sie Winkelhalbierende.' }[l], text ? dr(z(r, 55, 68), z(r, 35, 46), {}, { ecken: 'ABC' }) : { k: 'linien', l });
      },
      (s, r) => {
        if (s === 1) { if (r() < .5) { const l = z(r, 4, 20) / 2, c = rund(2 * l); return zahl(`Die rote Linie ist eine Seitenhalbierende. AB ist ${de(c)} cm lang. Wie lang ist AM?`, l, 'cm', 'Wo trifft eine Seitenhalbierende die Seite?', `Eine Seitenhalbierende trifft die Seite genau in der Mitte. M teilt AB also in zwei gleiche Stücke: ${de(c)} cm : 2 = ${de(l)} cm.`, mitLinie(z(r, 50, 70), z(r, 35, 50), 's', { M: 'M' }), { fallen: [[c, 'ablesen', 'So lang ist die ganze Seite. Gefragt ist das Stück von A bis M.'], [rund(2 * c), 'operation', 'Das Stück AM ist kürzer als AB.']] }); }
          const h = z(r, 20, 55), al = z(r, 45, 180 - 2 * h - 30 > 75 ? 75 : Math.max(46, 180 - 2 * h - 25)), be = 180 - 2 * h - al; return zahl(`Die rote Linie ist eine Winkelhalbierende. Der ganze Winkel bei C ist ${2 * h}° groß. Wie groß ist der linke Teil?`, h, '°', 'Halbieren heißt: in zwei gleiche Teile teilen.', `Die Winkelhalbierende teilt den Winkel bei C in zwei gleich große Teile. Der linke Teil ist die Hälfte: ${2 * h}° : 2 = ${h}°.`, mitLinie(al, be, 'w', { links: '?' }), { fallen: [[2 * h, 'ablesen', 'So groß ist der ganze Winkel. Gefragt ist ein Teil.'], [90, 'begriff', 'Ein rechter Winkel gehört zur Höhe. Hier wird der Winkel bei C geteilt.']] }); }
        if (s === 2) { const al = z(r, 35, 75), be = z(r, 35, 75); return zahl(`Die rote Linie ist die Höhe. Der Winkel bei A ist ${al}° groß. Wie groß ist der Winkel oben links bei C?`, 90 - al, '°', 'Die Höhe trifft AB im rechten Winkel. Schau auf das linke Dreieck.', `Die Höhe steht senkrecht auf AB. Im linken Dreieck ist unten also ein rechter Winkel. Alle drei Winkel sind zusammen 180°: 180° − 90° − ${al}° = ${90 - al}°.`, mitLinie(al, be, 'h', { A: `${al}°`, links: '?' }), { fallen: [[180 - al, 'schritt', 'Unten an der Höhe liegt auch noch ein Winkel. Wie groß ist er?'], [al, 'regel', 'Die beiden Winkel sind nicht gleich groß. Rechne im linken Dreieck.'], [rund((180 - al) / 2), 'begriff', 'Die beiden anderen Winkel sind nicht gleich groß. Unten an der Höhe liegt ein rechter Winkel.']], schritte: [['Wie groß ist der Winkel unten zwischen Höhe und AB?', 90], ['Wie viel Grad bleiben im linken Dreieck?', 90 - al]] }); }
        const h = z(r, 20, 45), al = z(r, 40, Math.min(75, 180 - 2 * h - 30)), be = 180 - 2 * h - al, d = 180 - al - h;
        return zahl(`Die rote Linie halbiert den Winkel bei C. Er ist ${2 * h}° groß, der bei A ist ${al}°. Wie groß ist der Winkel mit dem Fragezeichen?`, d, '°', 'Halbiere zuerst den Winkel bei C. Rechne dann im linken Dreieck.', `Im linken Dreieck liegt nur der halbe Winkel bei C: ${2 * h}° : 2 = ${h}°. Alle drei Winkel dort sind zusammen 180°: 180° − ${al}° − ${h}° = ${d}°.`, mitLinie(al, be, 'w', { A: `${al}°`, D: '?' }), { fallen: [[180 - al - 2 * h, 'schritt', 'Du hast mit dem ganzen Winkel bei C gerechnet. Im linken Dreieck liegt davon die Hälfte.'], [90, 'begriff', 'Ein rechter Winkel gehört zur Höhe. Diese Linie halbiert den Winkel.'], [180 - d, 'ablesen', 'Das ist der Winkel rechts daneben.']], schritte: [['Wie groß ist die Hälfte vom Winkel bei C?', h], ['Wie viel Grad bleiben im linken Dreieck?', d]] });
      }
    ]
  });
  Fertig('dreiecke.orte', {
    merk: 'Gleich weit von einem Punkt: Kreis. Gleich weit von zwei Punkten: Mittelsenkrechte.',
    clip: [
      ['Der Schatz liegt genau 3 Schritte vom Baum weg. Aber wo?', karte([[3, 3.2, 'Baum']])],
      ['Überall auf diesem Kreis könnte er sein.', karte([[3, 3.2, 'Baum']], kreis(3, 3.2, 2.25))],
      ['Zweiter Hinweis: 4 Schritte vom Brunnen.', karte([[3, 3.2, 'Baum'], [6.75, 3.2, 'Brunnen']], [...kreis(3, 3.2, 2.25), ...kreis(6.75, 3.2, 3)])],
      ['An wie vielen Stellen passen beide Hinweise?', karte([[3, 3.2, 'Baum'], [6.75, 3.2, 'Brunnen']], [...kreis(3, 3.2, 2.25), ...kreis(6.75, 3.2, 3)]), { frage: ['an 1 Stelle', 'an 2 Stellen'], ok: 1 }],
      ['An 2 Stellen! Dort schneiden sich die Kreise.', karte([[3, 3.2, 'Baum'], [6.75, 3.2, 'Brunnen'], [4.35, 5, ''], [4.35, 1.4, '']], [...kreis(3, 3.2, 2.25), ...kreis(6.75, 3.2, 3)])],
      ['Zu kleine Kreise treffen sich nicht. Dann passt keine Stelle.', karte([[3, 3.2, 'Baum'], [6.75, 3.2, 'Brunnen']], [...kreis(3, 3.2, .6), ...kreis(6.75, 3.2, .7)])],
      ['Neuer Hinweis: gleich weit von Baum und Brunnen. Die Mittelsenkrechte!', karte([[3, 3.2, 'Baum'], [6.75, 3.2, 'Brunnen'], [4.88, 5.3, '']], [[[4.88, .1], [4.88, 6.3]]], [[[[3, 3.2], [4.88, 5.3]]], [[[4.88, 5.3], [6.75, 3.2]]]])],
      ['Jeder Hinweis gibt eine Linie. Such dort, wo sie sich schneiden.', karte([[3, 3.2, 'Baum'], [6.75, 3.2, 'Brunnen'], [4.88, 4.44, ''], [4.88, 1.96, '']], [...kreis(3, 3.2, 2.25), [[4.88, .1], [4.88, 6.3]]])]
    ],
    zeig: [
      ['Ein Schatz liegt 3 m von A und 4 m von B. Zwischen A und B sind 5 m. Wie viele Stellen passen?', karte([[2.7, 3.2, 'A'], [6.7, 3.2, 'B']])],
      ['3 m von A: Das ist ein Kreis um A. 4 m von B: Das ist ein Kreis um B.', karte([[2.7, 3.2, 'A'], [6.7, 3.2, 'B']], [...kreis(2.7, 3.2, 2.4), ...kreis(6.7, 3.2, 3.2)])],
      ['Reichen die Kreise bis zueinander? 3 + 4 = 7 ist mehr als 5. Sie überlappen sich.', big(['3 + 4 = 7', '7 > 5'])],
      ['Sie schneiden sich zweimal: einmal über der Strecke AB, einmal darunter. Es sind 2 Stellen.', karte([[2.7, 3.2, 'A'], [6.7, 3.2, 'B'], [4.14, 5.12, ''], [4.14, 1.28, '']], [...kreis(2.7, 3.2, 2.4), ...kreis(6.7, 3.2, 3.2)])],
      ['Mit 1 m und 2 m wäre es anders: 1 + 2 = 3 ist weniger als 5. Die Kreise treffen sich nicht.', fig([[WIESE, 'green'], [punkt([2.7, 3.2]), 'pink'], [punkt([6.7, 3.2]), 'pink']], [[2.7, 4.5, 'A'], [6.7, 5.3, 'B']], [...kreis(2.7, 3.2, .8), ...kreis(6.7, 3.2, 1.6)])]
    ],
    anders: [
      ['Bind einen Hund an einen Pfahl. Mit straffer Leine läuft er im Kreis.', karte([[5, 3.2, 'Pfahl']], kreis(5, 3.2, 2.7))],
      ['Zwei Freunde rufen dich. Du willst zu beiden gleich weit haben. Geh auf der Linie in der Mitte.', karte([[2.6, 3.2, 'Ali'], [7.4, 3.2, 'Bea']], [[[5, .1], [5, 6.3]]])],
      ['Egal wo du auf der Linie stehst: Beide Wege sind gleich lang. Das ist die Mittelsenkrechte.', karte([[2.6, 1.8, 'Ali'], [7.4, 1.8, 'Bea'], [5, 5, '']], [[[5, .1], [5, 6.3]], [[2.6, 1.8], [5, 5]], [[5, 5], [7.4, 1.8]]])],
      ['Zwei Wege treffen sich. Willst du von beiden gleich weit weg sein, geh auf der Winkelhalbierenden.', karte([], [[[1, .6], [8.6, 4.35]]], [[[[1, .6], [9.6, .6]]], [[[1, .6], [5.3, 6.2]]]])]
    ],
    gen: [
      (s, r) => {
        const O = { K: 'Kreis', M: 'Mittelsenkrechte', W: 'Winkelhalbierende', P: 'Parallele zur Linie' }, n = z(r, 3, 9);
        const L = [['K', `Eine Ziege ist an einem ${n} m langen Seil angebunden. Welche Linie begrenzt ihr Futter?`, karte([[5, 3.2, 'Pfahl']]), `Am straffen Seil ist die Ziege überall ${n} m vom Pfahl weg. Gleich weit von einem Punkt: Das ist ein Kreis.`], ['K', `Ein Rasensprenger spritzt in alle Richtungen genau ${n} m weit. Welche Linie begrenzt den nassen Rasen?`, karte([[5, 3.2, 'Sprenger']]), `Der Rand vom nassen Rasen ist überall ${n} m vom Sprenger weg. Gleich weit von einem Punkt: Das ist ein Kreis.`],
          ['M', `Zwei Dörfer liegen ${n} km auseinander. Ein Brunnen soll von beiden gleich weit weg sein. Auf welcher Linie liegt er?`, karte([[2.5, 3.2, 'Dorf A'], [7.5, 3.2, 'Dorf B']]), 'Gleich weit von zwei Punkten: Das ist die Mittelsenkrechte. Sie steht senkrecht in der Mitte zwischen den beiden Dörfern.'], ['M', `Ali und Bea stehen ${n} m auseinander. Du willst zu beiden gleich weit haben. Auf welcher Linie stehst du?`, karte([[2.5, 2.4, 'Ali'], [7.2, 4, 'Bea']]), 'Gleich weit von zwei Punkten: Das ist die Mittelsenkrechte. Sie steht senkrecht in der Mitte zwischen Ali und Bea.'],
          ['W', 'Zwei Wände treffen sich in einer Ecke. Ein Roboter fährt immer gleich weit von beiden Wänden. Auf welcher Linie?', karte([], [], [[[[1, .6], [9.4, .6]]], [[[1, .6], [5, 6.1]]]]), 'Die Wände sind zwei Linien, die sich treffen. Gleich weit von beiden bist du auf der Linie, die den Winkel halbiert. Das ist die Winkelhalbierende.'], ['P', `Ein Boot fährt immer genau ${n} m neben dem geraden Ufer her. Welche Linie fährt es?`, karte([], [], [[[[0, .9], [10, .9]]]]), `Das Ufer ist eine gerade Linie. Wer überall ${n} m Abstand hält, fährt genauso gerade daneben her. Das ist eine Parallele.`]];
        const [k, q, pic, why] = aus(r, s === 1 ? L.slice(0, 4) : L), S = { K: 'Ein Kreis hat einen Mittelpunkt. Gibt es hier genau einen Punkt, zu dem der Abstand gleich bleibt?', M: 'Die Mittelsenkrechte gehört zu zwei Punkten. Gibt es hier zwei Punkte?', W: 'Die Winkelhalbierende gehört zu zwei Linien, die sich treffen. Gibt es die hier?', P: 'Die Parallele gehört zu einer geraden Linie. Gibt es die hier?' };
        return wahl(r, q, O[k], mische(r, Object.keys(O).filter(x => x !== k)).slice(0, 2).map(x => [O[x], 'begriff', S[x]]), 'Gleich weit wovon? Von einem Punkt, von zwei Punkten oder von Linien?', why, pic);
      },
      (s, r) => {
        const d = z(r, 5, 6 + 2 * s), art = aus(r, [['weit', 'zwei'], ['weit', 'zwei', 'eins'], ['weit', 'zwei', 'eins', 'drin']][s - 1]); let a, b;
        if (art === 'weit') { a = z(r, 1, d - 3); b = z(r, 1, d - a - 1); } else if (art === 'eins') { a = z(r, 1, d - 1); b = d - a; } else if (art === 'drin') { b = z(r, 1, 3); a = d + b + z(r, 1, 3); } else { a = z(r, 3, d - 1); b = z(r, d - a + 1, d - 1); }
        const n = { weit: 0, zwei: 2, eins: 1, drin: 0 }[art];
        return zahl(`Der Schatz liegt ${a} m von A und ${b} m von B. Zwischen A und B sind ${d} m. An wie vielen Stellen kann er liegen?`, n, '', 'Denk dir einen Kreis um A und einen um B. Reichen sie bis zueinander?', { weit: `Der Schatz liegt auf einem Kreis um A und auf einem um B. Zusammen reichen sie ${a} + ${b} = ${a + b} m weit. Das ist weniger als ${d} m. Die Kreise treffen sich nicht.`, zwei: `Der Schatz liegt auf einem Kreis um A und auf einem um B. ${a} + ${b} = ${a + b} ist mehr als ${d}. Die Kreise überlappen und schneiden sich zweimal: über und unter AB.`, eins: `Der Schatz liegt auf einem Kreis um A und auf einem um B. Zusammen reichen sie genau ${a} + ${b} = ${d} m weit. Sie berühren sich an einer Stelle zwischen A und B.`, drin: `Von B aus sind es bis zum Kreis um A mindestens ${a - d} m. Das ist mehr als ${b} m. Der Kreis um B liegt ganz im Kreis um A. Sie treffen sich nicht.` }[art], karte([[2.8, 3.2, 'A'], [7.2, 3.2, 'B']]), {
          fallen: n === 2 ? [[1, 'ablesen', 'Eine Stelle hast du. Schau auch auf die andere Seite der Linie AB.'], [0, 'rechnen', `Vergleiche ${a} + ${b} mit ${d}. Reichen die Kreise bis zueinander?`]] : [[2, 'regel', art === 'drin' ? 'Zeichne es auf. Kommt der kleine Kreis bis an den großen heran?' : `Zwei Stellen gibt es nicht immer. Vergleiche ${a} + ${b} mit ${d}.`], [n ? 0 : 1, 'rechnen', art === 'drin' ? 'Zeichne es auf. Berühren sich die beiden Kreise wirklich?' : `Vergleiche ${a} + ${b} noch einmal genau mit ${d}.`]],
          schritte: art === 'drin' ? [['Wie weit ist B vom Kreis um A mindestens entfernt?', a - d], ['An wie vielen Stellen treffen sich die Kreise?', n]] : [['Wie weit reichen beide Kreise zusammen?', a + b], [`Vergleiche mit ${d}. An wie vielen Stellen treffen sie sich?`, n]]
        });
      },
      (s, r) => {
        const p = z(r, 4, 9 + s), h = z(r, 2, p - 1), c = 2 * h;
        if (s === 1) return zahl(`P liegt auf der Mittelsenkrechten von A und B. PA ist ${p} cm lang, AB ist ${c} cm lang. Wie lang ist PB?`, p, 'cm', 'Was gilt für alle Punkte auf der Mittelsenkrechten?', `Auf der Mittelsenkrechten ist jeder Punkt von A und B gleich weit weg. PB ist also so lang wie PA: ${p} cm.`, dr(...Array(2).fill(arc(h / p)), { b: `${p} cm`, a: '?', c: `${c} cm` }, { ecken: 'ABP' }), { fallen: [[c, 'ablesen', 'So lang ist AB. Gefragt ist der Weg von P nach B.'], [h, 'begriff', 'Das ist die Hälfte von AB. Gefragt ist der Weg von P nach B.'], [2 * p, 'schritt', 'Das sind PA und PB zusammen.']] });
        if (s === 2) return zahl(`P liegt auf der Mittelsenkrechten von A und B. PA ist ${p} cm lang, AB ist ${c} cm lang. Wie groß ist der Umfang vom Dreieck ABP?`, 2 * p + c, 'cm', 'Wie lang ist PB? P ist von A und B gleich weit weg.', `Auf der Mittelsenkrechten ist P von A und B gleich weit weg. PB ist also auch ${p} cm lang. Der Umfang ist alle drei Seiten zusammen: ${p} + ${p} + ${c} = ${2 * p + c}. Das sind ${2 * p + c} cm.`, dr(...Array(2).fill(arc(h / p)), { b: `${p} cm`, c: `${c} cm` }, { ecken: 'ABP' }), { fallen: [[p + c, 'schritt', 'Eine Seite fehlt noch. Wie lang ist PB?'], [rund(p * c), 'formel', 'Für den Umfang rechnest du die Seiten zusammen.']], schritte: [['Wie lang ist PB?', p], ['Wie lang sind alle drei Seiten zusammen?', 2 * p + c]] });
        const u = 2 * p + c; return zahl(`P ist von A und B gleich weit weg. AB ist ${c} cm lang. Der Umfang vom Dreieck ABP ist ${u} cm. Wie lang ist PA?`, p, 'cm', 'PA und PB sind gleich lang. Zieh zuerst AB vom Umfang ab.', `Der Umfang ist AB, PA und PB zusammen. Ohne AB bleiben ${u} − ${c} = ${2 * p} für PA und PB. Beide sind gleich lang: ${2 * p} : 2 = ${p}. PA ist ${p} cm lang.`, dr(...Array(2).fill(arc(h / p)), { b: '?', c: `${c} cm` }, { ecken: 'ABP' }), { fallen: [[2 * p, 'schritt', 'Das sind PA und PB zusammen. Gefragt ist eine Strecke.'], [rund(u / 3, 3), 'regel', 'Nicht alle drei Seiten sind gleich lang. AB kennst du schon.'], [rund(u / 2), 'schritt', 'Zieh zuerst AB ab. Dann halbierst du.']], schritte: [['Wie lang sind PA und PB zusammen?', 2 * p], ['Wie lang ist PA?', p]] });
      }
    ]
  });

  // ---------- Flächen und Prismen ----------
  /** Figur auf Bildgröße bringen. pts: { Name: [x, y] } in echten Maßen, bau(P, f) liefert [Polygone, Beschriftung, Linien] */
  const passt = (alle, bau, B = 9, H = 5.6) => { const x0 = Math.min(...alle.map(p => p[0])), y0 = Math.min(...alle.map(p => p[1])), f = Math.min(B / (Math.max(...alle.map(p => p[0])) - x0), H / (Math.max(...alle.map(p => p[1])) - y0)); return fig(...bau((x, y) => [r2((x - x0) * f + .5), r2((y - y0) * f)], f)); };
  const pgr = (g, h, s, l = {}, x) => passt([[0, 0], [g + s, h]], P => { const V = [P(0, 0), P(g, 0), P(g + s, h), P(s, h)], m = mitte(V), L = []; if (l.g) L.push(seite(V[0], V[1], m, l.g)); if (l.s) L.push(seite(V[1], V[2], m, l.s, .95)); if (l.h) { const [a, b] = P(s, h / 2); L.push([a + neben(l.h), b, l.h]); } if (l.f) { const [a, b] = P(g / 2 + s * .75, h / 2); L.push([a + 1, b, l.f]); } return [[[V]], L, l.h ? [[P(s, 0), P(s, h)]] : []]; }, 8);
  /** Dreieck mit Grundseite g, Höhe h, Fußpunkt der Höhe bei x (auch außerhalb) */
  const dreh = (g, h, x, l = {}) => passt([[0, 0], [g, 0], [x, h]], P => { const V = [P(0, 0), P(g, 0), P(x, h)], m = mitte(V), L = [], D = [], F = P(x, 0); if (l.g) L.push([(V[0][0] + V[1][0]) / 2, -.65, l.g]); if (l.links) L.push(seite(V[0], V[2], m, l.links, .95)); if (l.rechts) L.push(seite(V[1], V[2], m, l.rechts, .95)); if (l.h) { D.push([F, V[2]]); if (x > g) D.push([V[1], F]); const e = x > g || g - x >= x ? 1 : -1; L.push([F[0] + e * neben(l.h), V[2][1] * (x > g ? .4 : .2), l.h]); } if (l.f) L.push([m[0], m[1] - .1, l.f]); return [[[V]], L, D]; }, 8, 5);
  const trapez = (a, c, h, x, l = {}) => passt([[0, 0], [a, 0], [x, h], [x + c, h]], P => { const V = [P(0, 0), P(a, 0), P(x + c, h), P(x, h)], m = mitte(V), L = []; if (l.a) L.push(seite(V[0], V[1], m, l.a)); if (l.c) L.push(seite(V[2], V[3], m, l.c, .4)); if (l.s) L.push(seite(V[1], V[2], m, l.s, .95)); if (l.h) L.push([P(x, 0)[0] + neben(l.h), V[2][1] * .42, l.h]); if (l.f) L.push([m[0] + .7, m[1], l.f]); return [[[V]], L, l.h ? [[P(x, 0), P(x, h)]] : []]; }, 8);
  // Rechtwinklige Dreiecke mit glatten Seiten: waagerechtes Stück, Höhe, schräge Seite
  const TRIPEL = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13]], KLEIN = [[1.5, 2, 2.5], [2, 1.5, 2.5], [2.5, 6, 6.5], [4.5, 6, 7.5], [3.6, 4.8, 6]];

  Fertig('vielecke.parallelogramm', {
    merk: 'Grundseite mal Höhe. Die Höhe steht senkrecht, die schräge Seite zählt nicht.',
    clip: [
      ['Ein Parallelogramm. Wie groß ist seine Fläche?', pgr(6, 4, 3, { g: '6', s: '5' })],
      ['Schneide links ein Dreieck ab.', dial('shear', { s: 3, still: true }, 0)],
      ['Schieb es nach rechts.', dial('shear', { s: 3, still: true }, 0, 100)],
      ['Es wird ein Rechteck: 6 breit, 4 hoch. Wie groß war das Parallelogramm?', fig([[[[3, 0], [9, 0], [9, 4], [3, 4]], 'green']], [[6, -.65, '6'], [9.6, 2, '4'], [.9, 2.4, '5']], [[[0, 0], [3, 0]], [[0, 0], [3, 4]]]), { frage: ['6 · 5 = 30', '6 · 4 = 24'], ok: 1 }],
      ['24, so groß wie das Rechteck. Nichts kam dazu, nichts ging weg.', dial('shear', { s: 3 }, 0, 100)],
      ['6 ist die Grundseite. 4 ist die Höhe: Sie steht senkrecht darauf.', pgr(6, 4, 3, { g: 'Grundseite 6', h: 'Höhe 4' })],
      ['Achtung: Die schräge Seite mit 5 brauchst du nicht.', pgr(6, 4, 3, { g: '6', h: '4', s: '5' })],
      ['Also: Fläche gleich Grundseite mal Höhe.', big(['Grundseite', '· Höhe'])]
    ],
    zeig: [
      ['Wie groß ist dieses Parallelogramm?', pgr(7, 4, 3, { g: '7 cm', h: '4 cm', s: '5 cm' })],
      ['Suche die Grundseite. Sie liegt unten: 7 cm.', pgr(7, 4, 3, { g: '7 cm' })],
      ['Suche die Höhe. Sie steht senkrecht auf der Grundseite: 4 cm.', pgr(7, 4, 3, { g: '7 cm', h: '4 cm' })],
      ['Grundseite mal Höhe: 7 · 4 = 28. Die Fläche ist 28 cm². Die 5 cm brauchst du nicht.', big('7 · 4 = 28 cm²')]
    ],
    anders: [
      ['Leg einen Stapel Papier vor dich. Von vorne siehst du ein Rechteck.', fig([[[[0, 0], [6, 0], [6, 4], [0, 4]]]])],
      ['Schieb den Stapel schräg. Jetzt ist es ein Parallelogramm.', fig([[[[0, 0], [6, 0], [8.5, 4], [2.5, 4]]]])],
      ['Kein Blatt ist weg. Der Stapel ist genauso breit und genauso hoch. Also ist die Fläche gleich.', fig([[[[0, 0], [4, 0], [4, 4], [0, 4]]], [[[5, 0], [9, 0], [11, 4], [7, 4]], 'pink']])]
    ],
    gen: [
      (s, r) => {
        const [x, h, l] = s === 1 ? [aus(r, [1, 2, 3]), z(r, 2, 6), 0] : aus(r, s === 2 ? TRIPEL : KLEIN), g = s === 1 ? z(r, 4, 9) : s === 2 ? z(r, x + 3, 14) : z(r, Math.ceil(2 * x) + 3, 13) / 2, A = rund(g * h);
        return zahl('Wie groß ist die Fläche vom Parallelogramm?', A, 'cm²', l ? 'Zwei Seiten und eine Höhe. Welche Länge steht senkrecht auf der Grundseite?' : 'Verwandle es in Gedanken in ein Rechteck.', `Schneide links das Dreieck ab und setz es rechts an. Dann ist es ein Rechteck, ${de(g)} cm breit und ${de(h)} cm hoch. Also Grundseite mal Höhe: ${de(g)} · ${de(h)} = ${de(A)}.${l ? ' Die schräge Seite brauchst du nicht.' : ''}`, pgr(g, h, x, { g: `${de(g)} cm`, h: `${de(h)} cm`, ...(l ? { s: `${de(l)} cm` } : {}) }), { fallen: [...(l ? [[rund(g * l), 'formel', `Die ${de(l)} cm sind die schräge Seite. Du brauchst die Höhe.`], [rund(2 * (g + l)), 'formel', 'Das ist der Umfang. Gefragt ist die Fläche.']] : [[g + h, 'operation', 'Für die Fläche nimmst du mal, nicht plus.'], [2 * (g + h), 'formel', 'So rechnest du einen Umfang. Gefragt ist die Fläche.']]), [rund(A / 2), 'formel', 'Halbieren gehört zum Dreieck. Beim Parallelogramm bleibt alles ganz.']] });
      },
      (s, r) => {
        if (s === 1) { const g = z(r, 4, 12), h = z(r, 2, 6); return zahl(`Ein Beet hat die Form von einem Parallelogramm. Die Grundseite ist ${g} m lang, die Höhe ${h} m. Wie groß ist das Beet?`, g * h, 'm²', 'Welche beiden Längen brauchst du für die Fläche?', `Ein Parallelogramm ist so groß wie ein Rechteck mit derselben Grundseite und Höhe. Also Grundseite mal Höhe: ${g} · ${h} = ${g * h}. Das Beet ist ${g * h} m² groß.`, pgr(g, h, 1.5, { g: `${g} m`, h: `${h} m` }), { fallen: [[g + h, 'operation', 'Für die Fläche nimmst du mal, nicht plus.'], [2 * (g + h), 'formel', 'So rechnest du einen Umfang. Gefragt ist die Fläche.'], [g * h / 2, 'formel', 'Halbieren gehört zum Dreieck.']] }); }
        if (s === 2) { const n = z(r, 4, 12), g = aus(r, [2.5, 3]), h = aus(r, [4, 5]), l = h + .5; return zahl(`${n} schräge Parkplätze: Jeder ist unten ${de(g)} m breit und ${h} m tief. Die schräge Linie ist ${de(l)} m lang. Wie viel m² sind es zusammen?`, rund(n * g * h), 'm²', 'Rechne zuerst einen Parkplatz aus. Die Tiefe ist die Höhe.', `Ein Platz ist ein Parallelogramm: Breite mal Tiefe, ${de(g)} · ${h} = ${de(g * h)}. Die schräge Linie zählt nicht. Alle ${n} Plätze: ${n} · ${de(g * h)} = ${de(n * g * h)} m².`, pgr(g, h, 2.1, { g: `${de(g)} m`, h: `${h} m`, s: `${de(l)} m` }), { fallen: [[rund(g * h), 'schritt', `Das ist ein Parkplatz. Gefragt sind alle ${n}.`], [rund(n * g * l), 'formel', `Die ${de(l)} m sind die schräge Linie. Du brauchst die Tiefe.`]], schritte: [['Wie viel m² hat ein Parkplatz?', rund(g * h)], [`Wie viel m² haben ${n} Parkplätze?`, rund(n * g * h)]] }); }
        const g = z(r, 5, 15) / 2, h = 2 * z(r, 1, 3), p = z(r, 4, 15), A = rund(g * h); return zahl(`Ein Sonnensegel ist ein Parallelogramm: Grundseite ${de(g)} m, Höhe ${h} m. 1 m² Stoff kostet ${p} €. Was kostet der Stoff?`, rund(A * p), '€', 'Rechne zuerst die Fläche aus.', `Zuerst die Fläche, Grundseite mal Höhe: ${de(g)} · ${h} = ${de(A)} m². Jeder m² kostet ${p} €. Also ${de(A)} · ${p} € = ${eu(A * p)} €.`, pgr(g, h, 1.5, { g: `${de(g)} m`, h: `${h} m` }), { fallen: [[A, 'schritt', 'Das ist die Fläche. Gefragt ist der Preis.'], [rund(A * p / 2), 'formel', 'Halbieren gehört zum Dreieck. Dieses Segel hat vier Ecken.'], [rund((g + h) * p), 'operation', 'Für die Fläche nimmst du mal, nicht plus.']], schritte: [['Wie groß ist die Fläche in m²?', A], ['Was kostet der Stoff?', rund(A * p)]] });
      }
    ]
  });
  Fertig('vielecke.dreieck', {
    merk: 'Ein Dreieck ist ein halbes Parallelogramm: Grundseite mal Höhe, dann die Hälfte.',
    clip: [
      ['Wie groß ist ein Dreieck? Ein Trick mit einer Kopie hilft.', dreh(6, 4, 2, { g: '6 cm', h: '4 cm' })],
      ['Nimm eine Kopie und dreh sie.', dial('copy', { pts: [[0, 0], [6, 0], [2, 4]], pv: [4, 2], k: 22, done: 'Zwei Dreiecke' }, 0, 90)],
      ['Leg sie an. Zwei Dreiecke, ein Parallelogramm.', dial('copy', { pts: [[0, 0], [6, 0], [2, 4]], pv: [4, 2], k: 22, done: '6 · 4 = 24' }, 90, 180)],
      ['Zusammen sind das 6 mal 4, also 24. Und ein Dreieck?', dial('copy', { pts: [[0, 0], [6, 0], [2, 4]], pv: [4, 2], k: 22, done: '6 · 4 = 24' }, 180), { frage: ['12', '24'], ok: 0 }],
      ['12! Denn es ist genau die Hälfte.', big('6 · 4 : [2] = 12')],
      ['Die Höhe steht immer senkrecht auf der Grundseite.', dreh(6, 4, 4.5, { g: '6 cm', h: '4 cm' })],
      ['Also: Grundseite mal Höhe, dann die Hälfte.', { k: 'reihe', rows: ['Grundseite', '· Höhe', ': 2', 'Fläche'] }]
    ],
    zeig: [
      ['Wie groß ist dieses Dreieck?', dreh(10, 6, 3, { g: '10 cm', h: '6 cm' })],
      ['Die Grundseite ist 10 cm lang, die Höhe 6 cm.', big(['Grundseite 10', 'Höhe 6'])],
      ['Grundseite mal Höhe: 10 · 6 = 60. So groß ist das Parallelogramm aus zwei Dreiecken.', big('10 · 6 = 60')],
      ['Das Dreieck ist die Hälfte davon: 60 : 2 = 30. Die Fläche ist 30 cm².', big('60 : 2 = 30 cm²')]
    ],
    anders: [
      ['Zeichne ein Rechteck um ein Dreieck. Es ist 10 cm breit und 6 cm hoch, also 60 cm² groß.', fig([[[[0, 0], [9, 0], [9, 5.4], [0, 5.4]], 'blau'], [[[0, 0], [9, 0], [2.7, 5.4]]]], [[4.5, -.65, '10 cm'], [9.9, 2.7, '6 cm']], [[[2.7, 0], [2.7, 5.4]]])],
      ['Die Höhe teilt es in zwei Rechtecke. In jedem ist genau die Hälfte gelb.', fig([[[[0, 0], [2.7, 0], [2.7, 5.4], [0, 5.4]], 'blau'], [[[2.7, 0], [9, 0], [9, 5.4], [2.7, 5.4]], 'blau'], [[[0, 0], [2.7, 0], [2.7, 5.4]]], [[[2.7, 0], [9, 0], [2.7, 5.4]]]])],
      ['Also ist das Dreieck halb so groß wie das Rechteck: 60 : 2 = 30 cm².', big('60 : 2 = 30')]
    ],
    gen: [
      (s, r) => {
        let g, h, x, l = 0;
        if (s === 1) { h = z(r, 2, 6); g = h % 2 ? 2 * z(r, 2, 5) : z(r, 4, 10); x = z(r, 1, g - 1); } else if (s === 2) { [x, h, l] = aus(r, TRIPEL); g = x + z(r, 2, 8); } else { [x, h, l] = aus(r, KLEIN); if (r() < .5) { g = rund(x + z(r, 3, 9) / 2); } else { g = z(r, 3, 5); x = rund(g + x); l = 0; } }
        const A = rund(g * h / 2);
        return zahl('Wie groß ist die Fläche vom Dreieck?', A, 'cm²', x > g ? 'Die Höhe darf auch außen liegen. Sie steht senkrecht auf der Grundseite.' : 'Ein Dreieck ist ein halbes Parallelogramm.', `Zwei solche Dreiecke ergeben ein Parallelogramm. Das ist Grundseite mal Höhe groß: ${de(g)} · ${de(h)} = ${de(rund(g * h))}. Ein Dreieck ist die Hälfte: ${de(A)}.${l ? ' Die schräge Seite brauchst du nicht.' : x > g ? ' Das gilt auch, wenn die Höhe außen liegt.' : ''}`, dreh(g, h, x, { g: `${de(g)} cm`, h: `${de(h)} cm`, ...(l ? { links: `${de(l)} cm` } : {}) }), { fallen: [[rund(g * h), 'schritt', 'So groß ist das ganze Parallelogramm. Das Dreieck ist ein Teil davon.'], ...(l ? [[rund(g * l / 2), 'formel', `Die ${de(l)} cm sind eine schräge Seite. Du brauchst die Höhe.`]] : []), [rund(g + h), 'operation', 'Für die Fläche nimmst du mal, nicht plus.']], schritte: [['Was ist Grundseite mal Höhe?', rund(g * h)], ['Wie groß ist die Hälfte davon?', A]] });
      },
      (s, r) => {
        const [a, b, c] = s === 1 ? aus(r, [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10]]) : s === 2 ? aus(r, [[5, 12, 13], [9, 12, 15], [12, 5, 13], [8, 15, 17], [12, 16, 20]]) : aus(r, KLEIN), A = rund(a * b / 2), q = s === 1 ? 0 : aus(r, [0, 90, 180, 35]), pic = dr(90, arc(a / c), { c: `${de(a)} cm`, b: `${de(b)} cm`, a: `${de(c)} cm` }, { dreh: q, r: 'A' });
        return zahl('Wie groß ist die Fläche vom rechtwinkligen Dreieck?', A, 'cm²', 'Welche beiden Seiten stehen senkrecht aufeinander?', `Die zwei Seiten am rechten Winkel stehen senkrecht aufeinander. Eine ist die Grundseite, die andere die Höhe. Also ${de(a)} · ${de(b)} = ${de(rund(a * b))}, davon die Hälfte: ${de(A)}.`, pic, { fallen: [[rund(a * b), 'schritt', 'So groß ist das ganze Rechteck. Das Dreieck ist ein Teil davon.'], [rund(a * c / 2), 'formel', 'Diese beiden Seiten stehen nicht senkrecht aufeinander. Suche den rechten Winkel.'], [rund(b * c / 2), 'formel', 'Diese beiden Seiten stehen nicht senkrecht aufeinander. Suche den rechten Winkel.'], [rund(a + b + c), 'formel', 'Das ist der Umfang. Gefragt ist die Fläche.']], schritte: [['Nimm die Seiten am rechten Winkel mal. Was kommt heraus?', rund(a * b)], ['Wie groß ist die Hälfte davon?', A]] });
      },
      (s, r) => {
        const g = 2 * z(r, 5, 12), h = z(r, 15, 30), n = z(r, 5, 20), A = g * h / 2;
        if (s === 1) return zahl(`Ein dreieckiger Wimpel ist oben ${g} cm breit und ${h} cm lang. Wie viel Stoff ist das?`, A, 'cm²', 'Die Länge vom Wimpel ist die Höhe vom Dreieck.', `Die Breite ist die Grundseite, die Länge die Höhe. ${g} · ${h} = ${g * h} wäre ein ganzes Rechteck. Das Dreieck ist die Hälfte davon: ${A} cm².`, dr(arc(g / 2 / Math.hypot(g / 2, h)), arc(g / 2 / Math.hypot(g / 2, h)), { c: `${g} cm` }, { dreh: 180 }), { fallen: [[g * h, 'schritt', 'Das wäre ein Rechteck. Der Wimpel ist ein Dreieck.'], [g + h, 'operation', 'Für die Fläche nimmst du mal, nicht plus.']], schritte: [['Was ist Breite mal Länge?', g * h], ['Wie groß ist die Hälfte?', A]] });
        if (s === 2) return zahl(`Für eine Girlande brauchst du ${n} dreieckige Wimpel. Jeder ist ${g} cm breit und ${h} cm lang. Wie viel Stoff ist das zusammen?`, n * A, 'cm²', 'Rechne zuerst einen Wimpel aus.', `Zuerst ein Wimpel. Er ist ein Dreieck, also Breite mal Länge und davon die Hälfte: ${g} · ${h} : 2 = ${A}. Dann alle ${n}: ${n} · ${A} = ${n * A} cm².`, dr(arc(g / 2 / Math.hypot(g / 2, h)), arc(g / 2 / Math.hypot(g / 2, h)), { c: `${g} cm` }, { dreh: 180 }), { fallen: [[A, 'schritt', `Das ist ein Wimpel. Gefragt sind alle ${n}.`], [n * g * h, 'schritt', 'So viel wäre es bei Rechtecken. Ein Dreieck ist halb so groß.']], schritte: [['Wie viel Stoff braucht ein Wimpel in cm²?', A], [`Wie viel brauchen ${n} Wimpel?`, n * A]] });
        const b = z(r, 4, 9) / 2, H = z(r, 3, 8), p = 2 * z(r, 6, 20), F = rund(b * H / 2); return zahl(`Ein Segel ist ein Dreieck: unten ${de(b)} m breit und ${H} m hoch. 1 m² Segeltuch kostet ${p} €. Was kostet das Tuch?`, rund(F * p), '€', 'Rechne zuerst die Fläche vom Segel aus.', `Zuerst die Fläche. Das Segel ist ein Dreieck, also Breite mal Höhe und davon die Hälfte: ${de(b)} · ${H} : 2 = ${de(F)} m². Jeder m² kostet ${p} €: ${de(F)} · ${p} € = ${eu(F * p)} €.`, dr(90, arc(b / Math.hypot(b, H)), { c: `${de(b)} m`, b: `${H} m` }, { r: 'A' }), { fallen: [[rund(b * H * p), 'schritt', 'Das wäre ein ganzes Rechteck. Das Segel ist ein Dreieck.'], [F, 'schritt', 'Das ist die Fläche. Gefragt ist der Preis.']], schritte: [['Wie groß ist das Segel in m²?', F], ['Was kostet das Tuch?', rund(F * p)]] });
      }
    ]
  });
  Fertig('vielecke.trapez', {
    merk: 'Beide parallelen Seiten zusammen, mal Höhe, dann die Hälfte.',
    clip: [
      ['Ein Trapez: oben kurz, unten lang. Wie groß ist die Fläche?', trapez(5, 2, 3, 1, { a: '5', c: '2', h: '3' })],
      ['Oben und unten sind parallel. Nimm eine Kopie und dreh sie um.', dial('copy', { pts: [[0, 0], [5, 0], [3, 3], [1, 3]], pv: [4, 1.5], k: 19, done: '7 breit, 3 hoch' }, 0, 90)],
      ['Leg sie an. Es wird ein Parallelogramm.', dial('copy', { pts: [[0, 0], [5, 0], [3, 3], [1, 3]], pv: [4, 1.5], k: 19, done: '? breit, 3 hoch' }, 90, 180)],
      ['Wie breit ist es unten?', dial('copy', { pts: [[0, 0], [5, 0], [3, 3], [1, 3]], pv: [4, 1.5], lab: [[2.5, -.6, '5'], [6, -.6, '2']], done: '? breit, 3 hoch' }, 180), { frage: ['5 mal 2', '5 plus 2'], ok: 1 }],
      ['5 plus 2 sind 7. Mal Höhe 3 sind 21.', big('(5 + 2) · 3 = 21')],
      ['Ein Trapez ist die Hälfte: 10,5.', big('21 : [2] = 10,5')],
      ['Also: beide parallelen Seiten zusammen, mal Höhe, dann halbieren.', { k: 'reihe', rows: ['5 + 2', '· 3', ': 2', '10,5'] }]
    ],
    zeig: [
      ['Wie groß ist dieses Trapez?', trapez(8, 4, 5, 2, { a: '8 cm', c: '4 cm', h: '5 cm' })],
      ['Nimm die beiden parallelen Seiten zusammen: 8 + 4 = 12.', big('8 + 4 = 12')],
      ['Mal Höhe: 12 · 5 = 60. So groß sind zwei Trapeze zusammen.', big('12 · 5 = 60')],
      ['Davon die Hälfte: 60 : 2 = 30. Das Trapez ist 30 cm² groß.', big('60 : 2 = 30 cm²')]
    ],
    anders: [
      ['Wie groß ist dieses Trapez? Mach ein Rechteck daraus. Wie breit ist es in der Mitte?', fig([[[[0, 0], [8, 0], [6, 5], [2, 5]]]], [[4, 2.9, '?'], [4, -.65, '8 cm'], [4, 5.4, '4 cm']], [[[1, 2.5], [7, 2.5]]])],
      ['Unten 8 cm, oben 4 cm. In der Mitte liegt der Wert genau dazwischen: 6 cm.', fig([[[[0, 0], [8, 0], [6, 5], [2, 5]]]], [[4, 2.9, '6 cm'], [4, -.65, '8 cm'], [4, 5.4, '4 cm']], [[[1, 2.5], [7, 2.5]]])],
      ['Was unten übersteht, passt oben in die Ecken. Das Rechteck ist 6 cm breit und 5 cm hoch.', fig([[[[1, 0], [7, 0], [7, 5], [1, 5]], 'blau'], [[[0, 0], [8, 0], [6, 5], [2, 5]]]], [[4, -.65, '6 cm'], [8.6, 2.5, '5 cm']])],
      ['6 · 5 = 30. Das Trapez ist 30 cm² groß.', big('6 · 5 = 30 cm²')]
    ],
    gen: [
      (s, r) => {
        let a, c, h, x, l = 0;
        if (s === 1) { c = z(r, 2, 4); a = c + 2 * z(r, 1, 3); h = z(r, 2, 6); x = (a - c) / 2; } else if (s === 2) { let k; [k, h, l] = aus(r, [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10]]); c = z(r, 3, 8); x = z(r, 1, 3); a = c + k + x; } else { h = z(r, 5, 13) / 2; c = z(r, 5, 11) / 2; a = c + z(r, 3, 9) / 2; x = (a - c) / 2; }
        if (s === 2 && (a + c) * h % 2) { a++; x++; }
        const A = rund((a + c) * h / 2);
        return zahl('Wie groß ist die Fläche vom Trapez?', A, 'cm²', 'Nimm zuerst die beiden parallelen Seiten zusammen.', `Zwei solche Trapeze ergeben ein Parallelogramm. Es ist ${de(a)} + ${de(c)} = ${de(rund(a + c))} cm breit und ${de(h)} cm hoch: ${de(rund(a + c))} · ${de(h)} = ${de(rund((a + c) * h))}. Ein Trapez ist die Hälfte: ${de(A)}.`, trapez(a, c, h, x, { a: `${de(a)} cm`, c: `${de(c)} cm`, h: `${de(h)} cm`, ...(l ? { s: `${l} cm` } : {}) }), { fallen: [[rund(2 * A), 'schritt', 'So groß sind zwei Trapeze zusammen. Ein Schritt fehlt noch.'], [rund(a * h), 'formel', 'Du hast mit der langen Seite gerechnet. Oben ist das Trapez schmaler.'], [rund(a * c * h / 2), 'operation', 'Die beiden parallelen Seiten nimmst du zusammen, nicht mal.'], ...(l ? [[rund((a + c) * l / 2), 'formel', `Die ${l} cm sind eine schräge Seite. Du brauchst die Höhe.`]] : [])], schritte: [['Wie lang sind beide parallelen Seiten zusammen?', rund(a + c)], ['Was ergibt das mal Höhe?', rund((a + c) * h)], ['Wie groß ist die Hälfte?', A]] });
      },
      (s, r) => {
        const c = z(r, 3, 8), a = c + 2 * z(r, 1, 3), h = s === 1 ? z(r, 3, 6) : 2 * z(r, 2, 4), A = (a + c) * h / 2, bild = trapez(a, c, h, (a - c) / 2, { a: `${a} m`, c: `${c} m`, h: `${h} m` });
        if (s < 3) return zahl(s === 1 ? `Eine Dachseite ist ein Trapez: unten ${a} m, oben ${c} m, Höhe ${h} m. Wie groß ist sie?` : `Eine Wiese ist ein Trapez. Zwei parallele Seiten sind ${a} m und ${c} m lang, ihr Abstand ist ${h} m. Wie groß ist sie?`, A, 'm²', s === 1 ? 'Unten und oben sind die parallelen Seiten.' : 'Der Abstand der parallelen Seiten ist die Höhe.', `${s === 1 ? '' : 'Der Abstand ist die Höhe vom Trapez. '}Zwei solche Trapeze ergeben ein Parallelogramm, ${a} + ${c} = ${a + c} m breit: ${a + c} · ${h} = ${(a + c) * h}. ${s === 1 ? 'Die Dachseite' : 'Die Wiese'} ist die Hälfte: ${A} m².`, s === 1 ? bild : big([`${a} m und ${c} m`, `Abstand ${h} m`]), { fallen: [[2 * A, 'schritt', 'Ein Schritt fehlt noch. Denk an die beiden gleichen Trapeze.'], [a * h, 'formel', 'Du hast mit der langen Seite gerechnet. Die andere Seite ist kürzer.'], [a + c + h, 'operation', 'Für die Fläche brauchst du auch mal.']], schritte: [['Wie lang sind beide parallelen Seiten zusammen?', a + c], ['Was ergibt das mal Höhe?', (a + c) * h], ['Wie groß ist die Hälfte?', A]] });
        const p = z(r, 20, 60); return zahl(`Eine Dachseite ist ein Trapez: unten ${a} m, oben ${c} m, Höhe ${h} m. 1 m² Dach kostet ${p} €. Was kostet die Dachseite?`, A * p, '€', 'Rechne zuerst die Fläche aus.', `Zuerst die Fläche: beide parallelen Seiten zusammen, mal Höhe, dann die Hälfte. (${a} + ${c}) · ${h} : 2 = ${A} m². Jeder m² kostet ${p} €: ${A} · ${p} € = ${A * p} €.`, bild, { fallen: [[2 * A * p, 'schritt', 'Die Fläche ist doppelt so groß geworden. Denk an die Hälfte.'], [A, 'schritt', 'Das ist die Fläche. Gefragt ist der Preis.'], [a * h * p, 'formel', 'Du hast mit der langen Seite gerechnet. Oben ist das Dach schmaler.']], schritte: [['Wie lang sind beide parallelen Seiten zusammen?', a + c], ['Wie groß ist die Fläche in m²?', A], ['Was kostet die Dachseite?', A * p]] });
      }
    ]
  });
  Fertig('vielecke.hoehe', {
    merk: 'Rückwärts: Fläche durch die bekannte Länge teilen. Beim Dreieck vorher verdoppeln.',
    clip: [
      ['Fläche 20, Grundseite 8. Wie hoch ist dieses Dreieck?', fig([[[[.5, 0], [8.5, 0], [3.5, 5]]]], [[4.5, -.65, '8 cm'], [3.05, 1, '?'], [5.3, 1.3, '20 cm²']], [[[3.5, 0], [3.5, 5]]])],
      ['Rechne rückwärts! Vorwärts war: 8 mal Höhe, dann halbieren.', { k: 'reihe', rows: ['Höhe', '· 8', ': 2', '20'] }],
      ['Rückwärts von 20: Was kommt zuerst?', { k: 'reihe', rows: ['20', '?', '?', 'Höhe'] }, { frage: ['verdoppeln', 'halbieren'], ok: 0 }],
      ['Verdoppeln! Aus 20 werden 40. Das ganze Parallelogramm.', pgr(8, 5, 3, { g: '8 cm', f: '40' })],
      ['Dann durch 8: Die Höhe ist 5 cm.', big('40 : 8 = [5]')],
      ['Probe: 8 mal 5 sind 40, die Hälfte ist 20. Passt!', dreh(8, 5, 3, { g: '8 cm', h: '5 cm' })],
      ['Beim Parallelogramm wird nicht halbiert. Du teilst sofort: 45 durch 9 sind 5.', pgr(9, 5, 3, { g: '9 cm', h: '?', f: '45 cm²' })]
    ],
    zeig: [
      ['Ein Dreieck ist 27 cm² groß. Die Höhe ist 6 cm lang. Wie lang ist die Grundseite?', dreh(9, 6, 3, { g: '?', h: '6 cm' })],
      ['Vorwärts hieße es: Grundseite mal 6, dann halbieren. Rückwärts fängst du hinten an.', { k: 'reihe', rows: ['Grundseite', '· 6', ': 2', '27'] }],
      ['Mach zuerst das Halbieren rückgängig. Verdopple: 2 · 27 = 54.', big('2 · 27 = 54')],
      ['54 ist Grundseite mal Höhe. Teile durch die Höhe: 54 : 6 = 9.', big('54 : 6 = 9')],
      ['Die Grundseite ist 9 cm lang. Probe: 9 · 6 : 2 = 27.', dreh(9, 6, 3, { g: '9 cm', h: '6 cm' })]
    ],
    anders: [
      ['Ein Dreieck bedeckt 20 Kästchen und ist unten 8 Kästchen breit. Wie hoch ist es?', { k: 'rects', list: [{ w: 8, h: 1, lw: '8', lh: '1' }] }],
      ['Das Rechteck um das Dreieck hat doppelt so viele Kästchen: 40.', { k: 'rects', plain: true, list: [{ w: 8, h: 5, lw: '8', lh: '?', mid: '40' }] }],
      ['Wie viele Reihen mit 8 ergeben 40? Es sind 5. So hoch ist auch das Dreieck.', { k: 'rects', list: [{ w: 8, h: 5, lw: '8', lh: '5' }] }]
    ],
    gen: [
      (s, r) => {
        const d = s > 1, h0 = s === 3 ? z(r, 5, 17) / 2 : z(r, 3, 9), g0 = s === 1 ? z(r, 3, 12) : s === 2 ? (h0 % 2 ? 2 * z(r, 2, 6) : z(r, 4, 12)) : 2 * z(r, 2, 7), A = rund(d ? g0 * h0 / 2 : g0 * h0), hoch = r() < .6, x = hoch ? h0 : g0, y = hoch ? g0 : h0, F = d ? 'Dreieck' : 'Parallelogramm';
        const pic = d ? dreh(g0, h0, r2(g0 * .35), { g: hoch ? `${de(g0)} cm` : '?', h: hoch ? '?' : `${de(h0)} cm` }) : pgr(g0, h0, 2, { g: hoch ? `${de(g0)} cm` : '?', h: hoch ? '?' : `${de(h0)} cm` });
        return zahl(`Das ${F} ist ${de(A)} cm² groß. ${hoch ? `Die Grundseite ist ${de(g0)} cm lang. Wie lang ist die Höhe?` : `Die Höhe ist ${de(h0)} cm lang. Wie lang ist die Grundseite?`}`, x, 'cm', d ? 'Das Dreieck ist die Hälfte. Wie groß wäre das ganze Parallelogramm?' : 'Vorwärts rechnest du Grundseite mal Höhe. Jetzt geht es zurück.', d ? `Das Dreieck ist ein halbes Parallelogramm. Das ganze hat 2 · ${de(A)} = ${de(2 * A)} cm². Das ist Grundseite mal Höhe. Teile durch die ${hoch ? 'Grundseite' : 'Höhe'}: ${de(2 * A)} : ${de(y)} = ${de(x)}.` : `Die Fläche ist Grundseite mal Höhe. Rückwärts teilst du die Fläche durch die ${hoch ? 'Grundseite' : 'Höhe'}: ${de(A)} : ${de(y)} = ${de(x)}. Probe: ${de(g0)} · ${de(h0)} = ${de(A)}.`, pic, { fallen: d ? [[rund(A / y, 3), 'schritt', 'Beim Dreieck wurde halbiert. Mach das zuerst rückgängig.'], [rund(A / y / 2, 3), 'operation', 'Rückwärts wird aus Halbieren etwas anderes. Überlege noch einmal.'], [rund(2 * A), 'schritt', 'Das ist das ganze Parallelogramm. Teile jetzt noch durch die bekannte Länge.'], [rund(A - y), 'operation', 'Rückwärts von mal ist geteilt, nicht minus.']] : [[rund(A - y), 'operation', 'Rückwärts von mal ist geteilt, nicht minus.'], [rund(2 * A / y, 3), 'formel', 'Verdoppeln gehört zum Dreieck. Hier hast du ein Parallelogramm.'], [rund(A * y), 'operation', 'Die Fläche kennst du schon. Rechne rückwärts.']], ...(d ? { schritte: [['Wie groß wäre das ganze Parallelogramm in cm²?', 2 * A], [`Teile durch ${de(y)}. Was kommt heraus?`, x]] } : {}) });
      },
      (s, r) => {
        if (s < 3) { const g = 2 * z(r, 3, 5 + s), h = z(r, 2, 6), A = g * h / 2; return zahl(`Ein Giebel ist ein Dreieck mit ${A} m² Fläche. Unten ist er ${g} m breit. Wie hoch ist er?`, h, 'm', 'Vorwärts wird am Ende halbiert. Mach das zuerst rückgängig.', `Der Giebel ist ein halbes Rechteck. Das ganze Rechteck hat 2 · ${A} = ${2 * A} m². Das ist Breite mal Höhe. Teile durch die Breite: ${2 * A} : ${g} = ${h}. Er ist ${h} m hoch.`, dreh(g, h, g / 2, { g: `${g} m`, h: '?' }), { fallen: [[rund(A / g, 3), 'schritt', 'Beim Dreieck wurde halbiert. Mach das zuerst rückgängig.'], [2 * A, 'schritt', 'Das ist das ganze Rechteck. Teile jetzt noch durch die Breite.'], [Math.abs(A - g), 'operation', 'Rückwärts von mal ist geteilt, nicht minus.']], schritte: [['Verdopple die Fläche. Was kommt heraus?', 2 * A], [`Teile durch ${g}. Wie hoch ist der Giebel?`, h]] }); }
        const c = z(r, 2, 6), a = c + 2 * z(r, 1, 4), h = z(r, 3, 9), A = (a + c) * h / 2; return zahl(`Ein Trapez ist ${de(A)} cm² groß. Die parallelen Seiten sind ${a} cm und ${c} cm lang. Wie lang ist die Höhe?`, h, 'cm', 'Verdopple zuerst. Teile dann durch beide parallelen Seiten zusammen.', `Vorwärts: beide Seiten zusammen, mal Höhe, dann halbieren. Rückwärts zuerst verdoppeln: 2 · ${de(A)} = ${2 * A}. Dann durch ${a} + ${c} = ${a + c} teilen: ${2 * A} : ${a + c} = ${h}.`, trapez(a, c, h, (a - c) / 2, { a: `${a} cm`, c: `${c} cm`, h: '?' }), { fallen: [[rund(A / (a + c), 3), 'schritt', 'Beim Trapez wurde halbiert. Mach das zuerst rückgängig.'], [rund(2 * A / a, 3), 'formel', 'Teile durch beide parallelen Seiten zusammen, nicht durch eine.']], schritte: [['Verdopple die Fläche. Was kommt heraus?', 2 * A], ['Wie lang sind beide parallelen Seiten zusammen?', a + c], ['Teile. Wie lang ist die Höhe?', h]] });
      }
    ]
  });
  // Haus aus Rechteck und Dreieck, Rechteck mit fehlender Ecke, Drachen
  const haus = (a, b, h, l) => passt([[0, 0], [a, b + h]], P => [[[[P(0, 0), P(a, 0), P(a, b), P(0, b)]], [[P(0, b), P(a, b), P(a / 2, b + h)], 'pink']], [[P(a / 2, 0)[0], -.65, l[0]], [P(a, 0)[0] + neben(l[1]), P(0, b / 2)[1], l[1]], ...(l[2] ? [[P(a / 2, 0)[0] + neben(l[2]), P(0, b + h * .15)[1] + .1, l[2]]] : [])], [[P(a / 2, b), P(a / 2, b + h)]]], 6.5, 6.4);
  const ecke = (a, b, x, y, l) => passt([[0, 0], [a, b]], P => [[[[P(0, 0), P(a, 0), P(a, b - y), P(a - x, b), P(0, b)]]], [[P(a / 2, 0)[0], -.65, l[0]], [P(0, 0)[0] + neben(l[1]), P(0, b / 2)[1], l[1]], [P(a - x / 2, 0)[0], P(0, b)[1] + .35, l[2]], [P(a, 0)[0] + neben(l[3]), P(0, b - y / 2)[1], l[3]]], [[P(a - x, b), P(a, b)], [P(a, b - y), P(a, b)]]], 7.6, 5.4);
  const drachen = (g, h, k, l) => passt([[0, 0], [g, h + k]], P => [[[[P(0, k), P(g, k), P(g / 2, k + h)]], [[P(0, k), P(g, k), P(g / 2, 0)], 'pink']], [[P(g, 0)[0] + neben(l[0]), P(0, k)[1], l[0]], [P(g / 2, 0)[0] + neben(l[1]), P(0, k + h * .25)[1], l[1]], [P(g / 2, 0)[0] + neben(l[2]), P(0, k * .7)[1], l[2]]], [[P(g / 2, k), P(g / 2, k + h)], [P(g / 2, k), P(g / 2, 0)]]], 8, 7);
  Fertig('vielecke.zusammen', {
    merk: 'Zerschneide die Figur in Rechtecke und Dreiecke. Rechne jedes Teil einzeln.',
    clip: [
      ['Wie groß ist diese Fläche? Dafür gibt es keine Formel.', passt([[0, 0], [6, 7]], P => [[[[P(0, 0), P(6, 0), P(6, 4), P(3, 7), P(0, 4)]]]], 6.5, 6.4)],
      ['Ein Schnitt, und du siehst zwei bekannte Formen.', haus(6, 4, 3, ['6', '4', '3'])],
      ['Unten ein Rechteck: 6 mal 4 sind 24.', big('6 · 4 = 24')],
      ['Oben ein Dreieck, 6 breit und 3 hoch. Wie groß?', dreh(6, 3, 3, { g: '6', h: '3' }), { frage: ['18', '9'], ok: 1 }],
      ['9! Beim Dreieck wird halbiert.', big('6 · 3 : [2] = 9')],
      ['Alles zusammen: 24 plus 9 sind 33.', big('24 + 9 = [33]')],
      ['Also: zerschneiden, jedes Teil einzeln rechnen, dann zusammenzählen.', big(['Rechteck', '+ Dreieck'])]
    ],
    zeig: [
      ['Wie groß ist diese Figur? Alle Längen sind in cm.', haus(8, 5, 4, ['8', '5', '4'])],
      ['Zerschneide sie. Unten liegt ein Rechteck: 8 · 5 = 40.', big('8 · 5 = 40')],
      ['Oben sitzt ein Dreieck mit Grundseite 8 und Höhe 4: 8 · 4 : 2 = 16.', big('8 · 4 : 2 = 16')],
      ['Zusammen: 40 + 16 = 56. Die Figur ist 56 cm² groß.', big('40 + 16 = 56 cm²')]
    ],
    anders: [
      ['Wie groß ist die gelbe Figur? Füll sie auf: Zeichne ein Rechteck um sie.', passt([[0, 0], [6, 7]], P => [[[[P(0, 0), P(6, 0), P(6, 7), P(0, 7)], 'blau'], [[P(0, 0), P(6, 0), P(6, 4), P(3, 7), P(0, 4)]]], [[P(3, 0)[0], -.65, '6'], [P(6, 0)[0] + .5, P(0, 3.5)[1], '7']]], 6.5, 6.4)],
      ['Das große Rechteck hat 6 · 7 = 42. Das ist zu viel.', big('6 · 7 = 42')],
      ['Zwei blaue Ecken gehören nicht dazu. Jede ist 3 breit und 3 hoch: 3 · 3 : 2 = 4,5.', passt([[0, 0], [6, 7]], P => [[[[P(0, 0), P(6, 0), P(6, 7), P(0, 7)], 'blau'], [[P(0, 0), P(6, 0), P(6, 4), P(3, 7), P(0, 4)]]], [[P(1.5, 0)[0], P(0, 7)[1] + .35, '3'], [P(0, 0)[0] - .45, P(0, 5.5)[1], '3'], [P(4.5, 0)[0], P(0, 7)[1] + .35, '3'], [P(6, 0)[0] + .45, P(0, 5.5)[1], '3']]], 6.5, 6.4)],
      ['Zieh beide ab: 42 − 2 · 4,5 = 33. So groß ist die Figur.', big('42 − 9 = 33')]
    ],
    gen: [
      (s, r) => {
        const e = s === 1 ? 'cm' : 'm', a = s === 3 ? 2 * z(r, 3, 6) + 1 : 2 * z(r, 2, 5), b = s === 1 ? z(r, 2, 5) : z(r, 3, 8), h = s === 3 ? 2 * z(r, 1, 4) + (r() < .5 ? .5 : 0) : z(r, 2, 5), R = a * b, D = rund(a * h / 2), A = rund(R + D);
        return zahl(s === 1 ? 'Die Figur besteht aus einem Rechteck und einem Dreieck. Wie groß ist die ganze Fläche?' : 'So sieht eine Hauswand mit Giebel aus. Wie groß ist die ganze Wand?', A, `${e}²`, 'Rechne Rechteck und Dreieck einzeln aus.', `Zerschneide die Figur. Unten ist ein Rechteck: ${a} · ${b} = ${R}. Oben ist ein Dreieck, also die Hälfte von ${a} · ${de(h)}: ${de(D)}. Zähl beide Teile zusammen: ${R} + ${de(D)} = ${de(A)} ${e}².`, haus(a, b, h, [`${a} ${e}`, `${b} ${e}`, `${de(h)} ${e}`]), { fallen: [[rund(R + a * h), 'schritt', 'Beim Dreieck fehlt noch das Halbieren.'], [rund((R + a * h) / 2), 'vorrang', 'Halbiert wird das Dreieck, nicht die ganze Figur.'], [R, 'schritt', 'Das ist das Rechteck. Das Dreieck kommt noch dazu.'], [D, 'schritt', 'Das ist das Dreieck. Das Rechteck kommt noch dazu.']], schritte: [['Wie groß ist das Rechteck?', R], ['Wie groß ist das Dreieck?', D], ['Wie groß ist beides zusammen?', A]] });
      },
      (s, r) => {
        const x = 2 * z(r, 1, 1 + s), y = z(r, 2, 1 + s), a = x + z(r, 3, 4 + 2 * s), b = y + z(r, 2, 3 + s), n = s === 3 ? 4 : 1, W = s === 3 ? a + x : a, H = s === 3 ? b + y : b, R = W * H, D = x * y / 2, A = R - n * D;
        const pic = s === 3 ? passt([[0, 0], [W, H]], P => [[[[P(x, 0), P(W - x, 0), P(W, y), P(W, H - y), P(W - x, H), P(x, H), P(0, H - y), P(0, y)]]], [[P(W / 2, 0)[0], -.65, `${W} cm`], [P(0, 0)[0] + neben(`${H} cm`), P(0, H / 2)[1], `${H} cm`], [P(W - x / 2, 0)[0], P(0, H)[1] + .35, `${x} cm`], [P(W, 0)[0] + neben(`${y} cm`), P(0, H - y / 2)[1], `${y} cm`]], [[0, 0, x, 0], [0, 0, 0, y], [W - x, 0, W, 0], [W, 0, W, y], [W - x, H, W, H], [W, H - y, W, H], [0, H, x, H], [0, H - y, 0, H]].map(([p, q, u, v]) => [P(p, q), P(u, v)])], 7.6, 5.4) : ecke(a, b, x, y, [`${a} cm`, `${b} cm`, `${x} cm`, `${y} cm`]);
        return zahl(s === 3 ? `Von einem Rechteck (${W} cm mal ${H} cm) sind vier gleiche Ecken abgeschnitten. Wie groß ist der Rest?` : `Von einem Rechteck (${a} cm mal ${b} cm) ist eine Ecke abgeschnitten. Wie groß ist der Rest?`, A, 'cm²', 'Rechne das ganze Rechteck aus. Zieh dann ab, was fehlt.', n === 4 ? `Rechne erst das ganze Rechteck: ${W} · ${H} = ${R}. Jede Ecke ist ein Dreieck: ${x} · ${y} : 2 = ${D}. Vier Ecken fehlen, also zieh 4 · ${D} = ${4 * D} ab: ${R} − ${4 * D} = ${A}.` : `Rechne erst das ganze Rechteck: ${W} · ${H} = ${R}. Die Ecke ist ein Dreieck: ${x} · ${y} : 2 = ${D}. Sie fehlt, also zieh sie ab: ${R} − ${D} = ${A}.`, pic, { fallen: [[R - n * x * y, 'schritt', 'Eine Ecke ist ein Dreieck. Da fehlt noch das Halbieren.'], [R, 'schritt', 'Das ist das ganze Rechteck. Zieh noch ab, was fehlt.'], [R + n * D, 'operation', 'Hier fehlt etwas. Der Rest ist kleiner als das Rechteck.'], ...(n === 4 ? [[R - D, 'ablesen', 'Es fehlt mehr als eine Ecke. Zähle nach.']] : [])], schritte: [['Wie groß ist das ganze Rechteck?', R], ['Wie groß ist eine abgeschnittene Ecke?', D], ['Wie groß ist der Rest?', A]] });
      },
      (s, r) => {
        const h = z(r, 2, 3 + s), k = h + z(r, 1, 1 + s), g = 2 * z(r, Math.ceil((h + k) * .4), Math.ceil((h + k) * .6)), A = g * (h + k) / 2, [d, e] = [g * h / 2, g * k / 2], E = s === 1 ? 'cm' : 'dm';
        return zahl(s === 1 ? 'Die Figur besteht aus zwei Dreiecken. Wie groß ist sie?' : `Ein Drachen ist ${g} dm breit. Oben sind es ${h} dm bis zur Spitze, unten ${k} dm. Wie viel Stoff ist das?`, A, `${E}²`, 'Beide Dreiecke haben dieselbe Grundseite in der Mitte.', `Das sind zwei Dreiecke mit derselben Grundseite, ${g} ${E}. Bei jedem: Grundseite mal Höhe, davon die Hälfte. Oben: ${g} · ${h} : 2 = ${d}. Unten: ${g} · ${k} : 2 = ${e}. Zusammen ${A} ${E}².`, drachen(g, h, k, [`${g} ${E}`, `${h} ${E}`, `${k} ${E}`]), { fallen: [[2 * A, 'schritt', 'Bei beiden Dreiecken fehlt noch das Halbieren.'], [d, 'schritt', 'Das ist das obere Dreieck. Das untere kommt noch dazu.'], [e, 'schritt', 'Das ist das untere Dreieck. Das obere kommt noch dazu.']], schritte: [['Wie groß ist das obere Dreieck?', d], ['Wie groß ist das untere Dreieck?', e], ['Wie groß ist beides zusammen?', A]] });
      }
    ]
  });
  const PRISMA = { k: 'solid', s: 'dreiecksprisma' };
  // Liegendes Prisma: vorne das Dreieck, nach hinten die Länge
  const ZELT = fig([[[[.5, 0], [4.5, 0], [2.5, 3.2]]], [[[4.5, 0], [9.5, 1.8], [7.5, 5], [2.5, 3.2]], 'pink']], [[2.5, -.65, 'Grundfläche'], [7.7, .15, 'Höhe vom Prisma']]);
  Fertig('vielecke.prisma', {
    merk: 'Erst die Grundfläche, dann mal Höhe. Beim liegenden Prisma ist die Grundfläche vorne.',
    clip: [
      ['Diese Schachtel ist ein Prisma. Wie viel passt hinein?', PRISMA],
      ['Prisma heißt: Boden und Deckel sind gleich.', { k: 'solid', list: [{ s: 'dreiecksprisma' }, { s: 'prisma6', c: 'green' }] }],
      ['Der Boden heißt Grundfläche. Hier: 4 mal 3, dann die Hälfte. Das sind 6 cm².', dreh(4, 3, 0, { g: '4 cm', h: '3 cm' })],
      ['Füll sie Schicht für Schicht. Eine 1 cm hohe Schicht fasst 6 cm³.', big(['6 cm² · 1 cm', '= 6 cm³'])],
      ['Es sind 10 Schichten. Wie viel passt hinein?', { k: 'reihe', rows: ['6', '6', '6', '…', '?'] }, { frage: ['6 plus 10', '6 mal 10'], ok: 1 }],
      ['6 mal 10! 60 Kubikzentimeter.', big('6 · 10 = [60] cm³')],
      ['Also: Grundfläche mal Höhe. Das gilt für jedes Prisma.', big(['Grundfläche', '· Höhe'])],
      ['Liegt es wie ein Zelt, ist die Grundfläche vorne.', ZELT]
    ],
    zeig: [
      ['Ein Prisma steht auf diesem Dreieck. Es ist 8 cm hoch. Wie groß ist das Volumen?', dreh(6, 5, 2, { g: '6 cm', h: '5 cm' })],
      ['Rechne zuerst die Grundfläche aus. Das Dreieck hat 6 · 5 : 2 = 15 cm².', big('6 · 5 : 2 = 15')],
      ['Achtung, es gibt zwei Höhen: 5 cm gehören zum Dreieck, 8 cm zum Prisma.', big(['Dreieck: 5 cm', 'Prisma: [8 cm]'])],
      ['Grundfläche mal Höhe vom Prisma: 15 · 8 = 120.', big('15 · 8 = 120')],
      ['Das Volumen ist 120 cm³. Hochzahl 3, weil es ein Raum ist.', PRISMA]
    ],
    anders: [
      ['Ein Quader ist 4 cm lang, 3 cm breit und 10 cm hoch. Hinein passen 4 · 3 · 10 = 120 cm³.', { k: 'solid', s: 'quader', a: 2, b: 5, c: 1.5 }],
      ['Schneide ihn von oben gerade durch, von Ecke zu Ecke. Es entstehen zwei gleiche Prismen.', fig([[[[0, 0], [6, 0], [0, 4.5]]], [[[6, 0], [6, 4.5], [0, 4.5]], 'pink']], [[3, -.65, '4 cm'], [6.9, 2.2, '3 cm']])],
      ['Jedes Prisma bekommt die Hälfte: 120 : 2 = 60 cm³. Sein Boden ist ein Dreieck.', big('120 : 2 = 60')]
    ],
    gen: [
      (s, r) => {
        const h = z(r, 3, 6 + 3 * s);
        if (s === 1) { const G = z(r, 6, 20); return zahl(`Die Grundfläche von einem Prisma ist ${G} cm² groß. Es ist ${h} cm hoch. Wie groß ist das Volumen?`, G * h, 'cm³', `Denk an ${h} Schichten. Jede ist 1 cm hoch.`, `Die Grundfläche ist ${G} cm² groß. Eine 1 cm hohe Schicht darauf fasst also ${G} cm³. Das Prisma hat ${h} solche Schichten: ${G} · ${h} = ${G * h}.`, { k: 'solid', s: 'prisma6', c: 'green' }, { fallen: [[G + h, 'operation', `Es sind ${h} gleiche Schichten. Welche Rechenart passt dazu?`], [rund(G * h / 2), 'formel', 'Die Grundfläche ist schon fertig ausgerechnet. Hier wird nichts halbiert.'], [2 * G + h, 'formel', 'Gefragt ist, wie viel hineinpasst. Denk an die Schichten.']] }); }
        if (s === 2) { const a = 2 * z(r, 2, 5), b = z(r, 3, 9), G = a * b / 2; return zahl(`Ein Prisma steht auf diesem rechtwinkligen Dreieck. Es ist ${h} cm hoch. Wie groß ist das Volumen?`, G * h, 'cm³', 'Rechne zuerst die Fläche vom Dreieck aus.', `Zuerst die Grundfläche. Das Dreieck ist rechtwinklig: ${a} · ${b} : 2 = ${G} cm². Darauf liegen ${h} Schichten, jede 1 cm hoch. Also mal Höhe: ${G} · ${h} = ${G * h}.`, dr(90, arc(a / Math.hypot(a, b)), { c: `${a} cm`, b: `${b} cm` }, { r: 'A' }), { fallen: [[a * b * h, 'schritt', 'Das wäre ein ganzer Quader. Unten liegt aber ein Dreieck.'], [G, 'schritt', 'Das ist die Fläche unten. Die Höhe fehlt noch.'], [G + h, 'operation', `Es sind ${h} gleiche Schichten. Welche Rechenart passt dazu?`]], schritte: [['Wie groß ist das Dreieck unten?', G], ['Wie groß ist das Volumen?', G * h]] }); }
        const c = z(r, 2, 6), a = c + 2 * z(r, 1, 4), t = z(r, 3, 8), G = (a + c) * t / 2; return zahl(`Ein Prisma steht auf diesem Trapez. Es ist ${h} cm hoch. Wie groß ist das Volumen?`, rund(G * h), 'cm³', 'Rechne zuerst die Fläche vom Trapez aus.', `Zuerst die Grundfläche. Das ist das Trapez: (${a} + ${c}) · ${t} : 2 = ${de(G)} cm². Jede 1 cm hohe Schicht fasst so viele cm³. Es sind ${h} Schichten: ${de(G)} · ${h} = ${de(G * h)}.`, trapez(a, c, t, (a - c) / 2, { a: `${a} cm`, c: `${c} cm`, h: `${t} cm` }), { fallen: [[2 * G * h, 'schritt', 'Beim Trapez fehlt noch das Halbieren.'], [a * t * h, 'formel', 'Das wäre ein Quader. Oben ist das Trapez schmaler.'], [G, 'schritt', 'Das ist die Fläche vom Trapez. Die Höhe vom Prisma fehlt noch.']], schritte: [['Wie lang sind beide parallelen Seiten zusammen?', a + c], ['Wie groß ist das Trapez?', G], ['Wie groß ist das Volumen?', rund(G * h)]] });
      },
      (s, r) => {
        if (s < 3) { const b = s === 1 ? 2 : aus(r, [1.6, 1.8, 2.4, 3]), h = s === 1 ? z(r, 1, 2) : aus(r, [1, 1.5, 2]), l = s === 1 ? z(r, 2, 6) : aus(r, [2, 3, 4, 5]), G = rund(b * h / 2), V = rund(G * l); return zahl(`Ein Zelt ist vorne ein Dreieck: ${de(b)} m breit und ${de(h)} m hoch. Es ist ${l} m lang. Wie viel Luft passt hinein?`, V, 'm³', 'Das Zelt ist ein liegendes Prisma. Das Dreieck ist die Grundfläche.', `Das Dreieck vorne ist die Grundfläche: ${de(b)} · ${de(h)} : 2 = ${de(G)} m². Das Zelt liegt, darum ist seine Länge die Höhe vom Prisma: ${de(G)} · ${l} = ${de(V)}. Es passen ${de(V)} m³ Luft hinein.`, dreh(b, h, b / 2, { g: `${de(b)} m`, h: `${de(h)} m` }), { fallen: [[rund(b * h * l), 'schritt', 'So viel passt in einen Quader. Vorne ist aber ein Dreieck.'], [G, 'schritt', 'Das ist die Fläche vorne. Die Länge fehlt noch.']], schritte: [['Wie groß ist das Dreieck vorne in m²?', G], ['Wie viel m³ passen in das Zelt?', V]] }); }
        const c = 2 * z(r, 6, 9), a = c + 2 * z(r, 1, 3), t = aus(r, [10, 15, 20]), l = aus(r, [40, 60, 80, 100]), G = (a + c) * t / 2, V = G * l; return zahl(`Ein Blumenkasten ist vorne ein Trapez: oben ${a} cm, unten ${c} cm, ${t} cm hoch. Er ist ${l} cm lang. Wie viel Liter Erde passen hinein?`, rund(V / 1000), 'Liter', 'Rechne das Volumen in cm³ aus. 1 Liter sind 1000 cm³.', `Das Trapez vorne ist die Grundfläche: (${a} + ${c}) · ${t} : 2 = ${G} cm². Mal Länge: ${G} · ${l} = ${V} cm³. 1000 cm³ sind 1 Liter, also sind es ${de(V / 1000, 3)} Liter.`, passt([[0, 0], [a, t]], P => [[[[P((a - c) / 2, 0), P((a + c) / 2, 0), P(a, t), P(0, t)]]], [[P(a / 2, 0)[0], -.65, `${c} cm`], [P(a / 2, 0)[0], P(0, t)[1] + .35, `${a} cm`], [P((a - c) / 2, 0)[0] + 1, P(0, t * .45)[1], `${t} cm`]], [[P((a - c) / 2, 0), P((a - c) / 2, t)]]], 7, 5), { fallen: [[V, 'einheit', 'Das sind cm³. Gefragt sind Liter.'], [rund(2 * V / 1000), 'schritt', 'Beim Trapez fehlt noch das Halbieren.'], [rund(V / 100), 'einheit', '1 Liter sind 1000 cm³, nicht 100.']], schritte: [['Wie groß ist das Trapez vorne in cm²?', G], ['Wie groß ist das Volumen in cm³?', V], ['Wie viele Liter sind das?', rund(V / 1000)]] });
      }
    ]
  });
  /** Netz vom Prisma mit rechtwinkligem Dreieck (Seiten a, b, c). deckel: mit den beiden Dreiecken */
  const netz = (a, b, c, h, deckel = true) => { const u = deckel ? a : 0; return passt([[0, 0], [a + b + c, h + 2 * u]], P => [[[[P(0, u), P(a, u), P(a, u + h), P(0, u + h)]], [[P(a, u), P(a + b, u), P(a + b, u + h), P(a, u + h)], 'pink'], [[P(a + b, u), P(a + b + c, u), P(a + b + c, u + h), P(a + b, u + h)], 'blau'], ...(deckel ? [[[P(a, u + h), P(a + b, u + h), P(a, u + h + a)], 'green'], [[P(a, u), P(a + b, u), P(a, 0)], 'green']] : [])], [[P(a / 2, 0)[0], P(0, u)[1] + .3, de(a)], [P(a + b / 2, 0)[0], P(0, u)[1] + .3, de(b)], [P(a + b + c / 2, 0)[0], P(0, u)[1] + .3, de(c)], [P(a + b + c, 0)[0] + neben(`h = ${de(h)}`), P(0, u + h / 2)[1], `h = ${de(h)}`]]], 7.6, 7); };
  Fertig('vielecke.oberflaeche', {
    merk: 'Oberfläche vom Prisma: Mantel plus Boden plus Deckel. Mantel ist Umfang mal Höhe.',
    clip: [
      ['Wie viel Papier brauchst du für diese Schachtel?', PRISMA],
      ['Klapp sie auf. Außen herum liegen drei Rechtecke.', netz(3, 4, 5, 8, false)],
      ['Zusammen sind sie 3 + 4 + 5 = 12 breit. Das ist der Umfang vom Boden.', big('3 + 4 + 5 = 12')],
      ['Mal Höhe 8 sind das 96. Dieses lange Rechteck heißt Mantel.', big(['12 · 8 = [96]', 'Mantel'])],
      ['Fehlt noch etwas?', netz(3, 4, 5, 8, false), { frage: ['Nein, fertig', 'Ja, die Deckel'], ok: 1 }],
      ['Oben und unten! Zwei rechtwinklige Dreiecke, jedes 3 · 4 : 2 = 6.', netz(3, 4, 5, 8)],
      ['Mantel plus zwei Dreiecke: 96 plus 6 plus 6 sind 108.', big('96 + 2 · 6 = [108]')],
      ['Also: Umfang mal Höhe, dazu Boden und Deckel.', big(['Mantel', '+ Boden', '+ Deckel'])]
    ],
    zeig: [
      ['Wie groß ist die Oberfläche von diesem Prisma? Alle Längen sind in cm.', netz(3, 4, 5, 10)],
      ['Außen herum: Die drei Rechtecke sind zusammen 3 + 4 + 5 = 12 cm breit.', big('3 + 4 + 5 = 12')],
      ['Mal Höhe: 12 · 10 = 120 cm². Das ist der Mantel.', netz(3, 4, 5, 10, false)],
      ['Die Dreiecke sind rechtwinklig. Eins hat 3 · 4 : 2 = 6 cm². Du brauchst zwei: 12 cm².', big('2 · 6 = 12')],
      ['Zusammen: 120 + 12 = 132. Die Oberfläche ist 132 cm² groß.', big('120 + 12 = 132')]
    ],
    anders: [
      ['Pack eine Dose mit sechs Ecken ein. Jede Seite ist 5 cm breit, die Dose ist 10 cm hoch.', { k: 'solid', s: 'prisma6', c: 'green' }],
      ['Wickle Papier einmal außen herum. Es ist 6 · 5 = 30 cm lang und 10 cm hoch: 300 cm².', { k: 'rects', plain: true, list: [{ w: 9, h: 3, lw: '30', lh: '10', mid: '300 cm²' }] }],
      ['Deckel und Boden sind gleich groß, hier je 65 cm². Zusammen: 300 + 65 + 65 = 430 cm².', big(['300 + 65 + 65', '= 430 cm²'])]
    ],
    gen: [
      (s, r) => {
        const [a, b, c] = aus(r, s === 1 ? [[3, 4, 5], [6, 8, 10]] : [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17]]), h = z(r, 4, 8 + 2 * s);
        if (s < 3) { const U = a + b + c, M = U * h, G = a * b / 2, O = M + 2 * G; if (s === 1) return zahl('So sieht der Mantel von einem Prisma aus. Alle Längen sind in cm. Wie groß ist der Mantel?', M, 'cm²', 'Die drei Rechtecke bilden zusammen ein langes Rechteck.', `Nebeneinander sind die drei Rechtecke ${a} + ${b} + ${c} = ${U} breit. Das ist wie ein einziges Rechteck, ${U} breit und ${h} hoch: ${U} · ${h} = ${M}.`, netz(a, b, c, h, false), { fallen: [[U, 'schritt', 'So breit ist das lange Rechteck. Die Höhe fehlt noch.'], [U + h, 'operation', 'Für eine Fläche nimmst du mal, nicht plus.'], [G * h, 'formel', 'Das ist das Volumen. Gefragt ist die Fläche außen herum.'], [a * h, 'schritt', 'Das ist ein Rechteck. Es sind drei.']], schritte: [['Wie breit sind alle drei Rechtecke zusammen?', U], ['Wie groß ist der Mantel?', M]] });
          return zahl(`Ein Prisma ist ${h} cm hoch. Unten liegt ein rechtwinkliges Dreieck: ${a} cm, ${b} cm und ${c} cm. Wie groß ist die Oberfläche?`, O, 'cm²', 'Mantel und zwei Dreiecke. Rechne alles einzeln aus.', `Der Mantel ist Umfang mal Höhe: (${a} + ${b} + ${c}) · ${h} = ${M}. Boden und Deckel sind zwei gleiche Dreiecke, jedes ${a} · ${b} : 2 = ${G}. Zusammen: ${M} + 2 · ${G} = ${O}.`, netz(a, b, c, h), { fallen: [[M, 'schritt', 'Das ist der Mantel. Was fehlt oben und unten?'], [M + G, 'schritt', 'Ein Dreieck hast du dabei. Wie viele gibt es?'], [M + 2 * a * b, 'schritt', 'Beim Dreieck fehlt noch das Halbieren.'], [G * h, 'formel', 'Das ist das Volumen. Gefragt ist die Oberfläche.']], schritte: [['Wie groß ist der Umfang vom Dreieck?', U], ['Wie groß ist der Mantel?', M], ['Wie groß ist ein Dreieck?', G], ['Wie groß ist die ganze Oberfläche?', O]] }); }
        const U = 2 * a + 2 * c, M = U * h, G = a * b, O = M + 2 * G; return zahl(`Ein Prisma ist ${h} cm hoch. Unten liegt dieses Dreieck. Die beiden schrägen Seiten sind gleich lang. Wie groß ist die Oberfläche?`, O, 'cm²', 'Umfang mal Höhe gibt den Mantel. Dazu kommen zwei Dreiecke.', `Der Mantel ist Umfang mal Höhe: (${2 * a} + ${c} + ${c}) · ${h} = ${M}. Boden und Deckel sind zwei gleiche Dreiecke, jedes ${2 * a} · ${b} : 2 = ${G}. Zusammen: ${M} + 2 · ${G} = ${O}.`, dreh(2 * a, b, a, { g: `${2 * a} cm`, h: `${b} cm`, links: `${c} cm` }), { fallen: [[M, 'schritt', 'Das ist der Mantel. Was fehlt oben und unten?'], [M + G, 'schritt', 'Ein Dreieck hast du dabei. Wie viele gibt es?'], [M + 4 * G, 'schritt', 'Beim Dreieck fehlt noch das Halbieren.'], [(2 * a + c) * h + 2 * G, 'ablesen', 'Die schräge Seite gibt es zweimal.'], [G * h, 'formel', 'Das ist das Volumen. Gefragt ist die Oberfläche.']], schritte: [['Wie groß ist der Umfang vom Dreieck?', U], ['Wie groß ist der Mantel?', M], ['Wie groß ist ein Dreieck?', G], ['Wie groß ist die ganze Oberfläche?', O]] });
      },
      (s, r) => {
        const U = z(r, 12, 20 + 3 * s), G = z(r, 6, Math.min(15 + 5 * s, Math.floor(U * U * .07))), h = z(r, 3, 5 + 2 * s), M = U * h, O = M + 2 * G;
        if (s < 3) return zahl(`Eine Schachtel ist ein Prisma. Ihr Boden ist ${G} cm² groß und hat ${U} cm Umfang. Sie ist ${h} cm hoch. Wie viel Pappe braucht sie?`, O, 'cm²', 'Umfang mal Höhe gibt den Mantel. Was fehlt dann noch?', `Der Mantel geht außen herum. Er ist Umfang mal Höhe: ${U} · ${h} = ${M}. Boden und Deckel sind gleich groß: 2 · ${G} = ${2 * G}. Zusammen: ${M} + ${2 * G} = ${O} cm² Pappe.`, { k: 'solid', s: 'prisma6', c: 'green' }, { fallen: [[M, 'schritt', 'Das ist der Mantel. Boden und Deckel fehlen noch.'], [M + G, 'schritt', 'Der Boden ist dabei. Was ist mit dem Deckel?'], [G * h, 'formel', 'Das ist das Volumen. Gefragt ist die Pappe außen herum.'], [G * h + 2 * G, 'formel', 'Für den Mantel brauchst du den Umfang vom Boden, nicht seine Fläche.']], schritte: [['Wie groß ist der Mantel?', M], ['Wie groß sind Boden und Deckel zusammen?', 2 * G], ['Wie groß ist alles zusammen?', O]] });
        return zahl(`Ein Prisma hat eine Oberfläche von ${O} cm². Sein Boden ist ${G} cm² groß und hat ${U} cm Umfang. Wie hoch ist es?`, h, 'cm', 'Zieh zuerst Boden und Deckel ab. Dann bleibt der Mantel.', `Die Oberfläche ist Mantel plus Boden plus Deckel. Ohne Boden und Deckel bleibt der Mantel: ${O} − 2 · ${G} = ${M}. Er ist Umfang mal Höhe, also ${M} : ${U} = ${h}.`, { k: 'solid', s: 'prisma6', c: 'green' }, { fallen: [[M, 'schritt', 'Das ist der Mantel. Teile ihn noch durch den Umfang.'], [rund((O - G) / U, 3), 'schritt', 'Den Boden hast du abgezogen. Oben gibt es noch den Deckel.'], [rund(O / U, 3), 'schritt', 'In der Oberfläche stecken auch Boden und Deckel.']], schritte: [['Wie groß sind Boden und Deckel zusammen?', 2 * G], ['Wie groß ist der Mantel?', M], ['Wie hoch ist das Prisma?', h]] });
      }
    ]
  });

  // ---------- Gleichungen ----------
  // Waage, solange alles klein und nichtnegativ ist, sonst die Gleichung in groß
  const GL = (a, b, c, d) => a >= 0 && b >= 0 && c >= 0 && d >= 0 && a + c <= 7 && b <= 12 && d <= 12 ? waage(a, b, c, d) : big(T(a, b).length + T(c, d).length > 13 ? [T(a, b), `= ${T(c, d)}`] : zeile(T(a, b), T(c, d)));
  Fertig('gleichungen.probe', {
    merk: 'Setz die Zahl für x ein. Kommt links und rechts dasselbe heraus, stimmt sie.',
    clip: [
      ['Eine Gleichung ist ein Rätsel: Welche Zahl ist x?', big('3x + 2 = 14')],
      ['Die Lösung ist die Zahl, bei der links und rechts gleich viel herauskommt.', waage(3, 2, 0, 14)],
      ['Jemand rät: x ist 5. Prüf es! Setz für x die 5 ein.', big(['3x + 2 = 14', '3 · [5] + 2'])],
      ['3 mal 5 plus 2 sind 17. Rechts steht 14. Ist 5 die Lösung?', tab(['links', 'rechts'], ['3 · 5 + 2', '14'], ['17', '14']), { frage: ['ja', 'nein'], ok: 1 }],
      ['Nein. 17 ist nicht 14. Mit 5 stimmt die Gleichung nicht.', big(['links: [17]', 'rechts: [14]'])],
      ['Probier 4: 3 mal 4 plus 2 sind 14. Rechts steht auch 14.', big('3 · [4] + 2 = 14')],
      ['Beide Seiten sind gleich. 4 ist die Lösung. Dieses Prüfen heißt Probe.', tab(['links', 'rechts'], ['14', '14'])]
    ],
    zeig: [
      ['Ist x = 3 die Lösung von 4x + 1 = 2x + 7?', big(['4x + 1 = 2x + 7', 'x = 3'])],
      ['Setz links für x die 3 ein. 4x heißt 4 mal x: 4 · 3 + 1 = 12 + 1 = 13.', big(['links:', '4 · [3] + 1 = 13'])],
      ['Setz rechts auch die 3 ein: 2 · 3 + 7 = 6 + 7 = 13.', big(['rechts:', '2 · [3] + 7 = 13'])],
      ['Links 13, rechts 13. Beide Seiten sind gleich, also ist x = 3 die Lösung.', tab(['links', 'rechts'], ['13', '13'])]
    ],
    anders: [
      ['Ist x = 4 die Lösung von 3x + 2 = 14? Denk an eine Waage: In jeder Kiste x liegt gleich viel.', waage(3, 2, 0, 14)],
      ['Pack in jede Kiste 4 Gewichte. Links liegen dann 4 + 4 + 4 + 2 = 14.', model('14', 4, 4, 4, 2)],
      ['Rechts liegen auch 14. Die Waage steht gerade. Mit 5 in jeder Kiste würde sie kippen.', tab(['in jeder Kiste', 'links', 'rechts'], ['4', '14', '14'], ['5', '17', '14'])]
    ],
    gen: [
      (s, r) => {
        const x = s === 3 ? -z(r, 2, 6) : z(r, 2, 4 + 2 * s), a = z(r, 2, 4 + s), b = s === 1 ? z(r, 1, 9) : z(r, 1, 9) * (r() < .5 ? -1 : 1), w = a * x + b, l = T(a, b);
        return zahl(`Setze x = ${mi(x)} ein. Was kommt bei ${l} heraus?`, w, '', `${a}x heißt ${a} mal x. Rechne das zuerst.`, `Zwischen ${a} und x steht ein unsichtbares Mal. Setz für x die Zahl ${mi(x)} ein. ${x < 0 ? 'Punkt vor Strich, und plus mal minus ergibt minus' : 'Punkt vor Strich'}: ${a} · ${kl(x)}${pl(b)} = ${mi(a * x)}${pl(b)} = ${mi(w)}.`, big([l, `x = ${mi(x)}`]), { sign: s > 1, fallen: [...(x > 0 ? [[+`${a}${x}` + b, 'begriff', `${a}x heißt nicht „${a}${x}“. Zwischen ${a} und x steht ein unsichtbares Mal.`]] : [[-a * x + b, 'vorzeichen', 'Plus mal minus ergibt minus.']]), [a + x + b, 'operation', `${a}x heißt ${a} mal x, nicht ${a} plus x.`], [a * (x + b), 'vorrang', 'Punkt vor Strich: Rechne zuerst das Mal.'], [a * x - b, 'vorzeichen', `Schau auf das Rechenzeichen vor der ${Math.abs(b)}.`]], schritte: [[`Was ist ${a} · ${kl(x)}?`, a * x], [`Und jetzt noch ${b > 0 ? 'plus' : 'minus'} ${Math.abs(b)}?`, w]] });
      },
      (s, r) => {
        const x = z(r, 2, 5 + 2 * s) * (s === 3 && r() < .5 ? -1 : 1), a = z(r, 2, 4 + s), c = s === 3 ? z(r, 1, a - 1) : 0, b = z(r, 1, 9) * (s > 1 && r() < .5 ? -1 : 1), d = (a - c) * x + b, da = [x], w = n => `Setz ${mi(n)} ein: Links kommt ${mi(a * n + b)} heraus, rechts ${c ? 'kommt' : 'steht'} ${mi(c * n + d)}.`;
        const falsch = [[d - b, 'schritt'], [x + 1, 'rechnen'], [x - 1, 'rechnen'], [-x, 'vorzeichen']].filter(([n]) => !da.includes(n) && da.push(n)).slice(0, 4), wahlen = [falsch[0], aus(r, falsch.slice(1))];
        return wahl(r, `Welche Zahl löst die Gleichung ${zeile(T(a, b), T(c, d))}?`, `x = ${mi(x)}`, wahlen.map(([n, art]) => [`x = ${mi(n)}`, art, w(n)]), 'Setze jede Zahl für x ein. Wann sind beide Seiten gleich?', `Setz ${mi(x)} für x ein. Links: ${a} · ${kl(x)}${pl(b)} = ${mi(a * x + b)}. ${!c ? `Rechts steht auch ${mi(d)}.` : c === 1 && !d ? `Rechts steht x, also auch ${mi(x)}.` : `Rechts: ${c === 1 ? mi(x) : `${c} · ${kl(x)}`}${pl(d)} = ${mi(c * x + d)}.`} Beide Seiten sind gleich. Also ist x = ${mi(x)} die Lösung.`, big(T(a, b).length + T(c, d).length > 13 ? [T(a, b), `= ${T(c, d)}`] : zeile(T(a, b), T(c, d))));
      },
      (s, r) => {
        const x = z(r, 2, 5 + s) * (s === 3 && r() < .5 ? -1 : 1), a = z(r, 3, 4 + s), c = s === 1 ? 0 : z(r, 1, a - 1), b = z(r, 1, 9), ok = r() < .5, d = (a - c) * x + b + (ok ? 0 : aus(r, [-2, -1, 1, 2, 3])), L = a * x + b, R = c * x + d, J = 'Ja, beide Seiten sind gleich', K = 'Nein, sie sind verschieden';
        return wahl(r, `Ist x = ${mi(x)} die Lösung von ${zeile(T(a, b), T(c, d))}?`, ok ? J : K, [[ok ? K : J, 'rechnen', 'Rechne beide Seiten noch einmal einzeln aus. Vergleiche dann.']], 'Rechne erst die linke Seite aus, dann die rechte.', `Setz ${mi(x)} für x ein. Links: ${a} · ${kl(x)} + ${b} = ${mi(L)}. ${!c ? `Rechts steht ${mi(R)}.` : c === 1 && !d ? `Rechts steht x, also ${mi(R)}.` : `Rechts: ${c === 1 ? mi(x) : `${c} · ${kl(x)}`}${pl(d)} = ${mi(R)}.`} ${ok ? 'Beide Seiten sind gleich. Also stimmt die Lösung.' : 'Die Seiten sind verschieden. Also ist es keine Lösung.'}`, big([`links: ${T(a, b)}`, `rechts: ${T(c, d)}`]));
      }
    ]
  });
  Fertig('gleichungen.einfach', {
    merk: 'Bring x allein auf eine Seite: Mach das Gegenteil, und zwar auf beiden Seiten.',
    clip: [
      ['Wie viel steckt in der Kiste x?', waage(1, 3, 0, 7)],
      ['Kiste und 3 Gewichte wiegen so viel wie 7. Kurz: x + 3 = 7.', waage(1, 3, 0, 7)],
      ['Du willst x allein. Links nimmst du 3 weg. Was machst du rechts?', big(['x + 3 = 7', '[− 3]']), { frage: ['nichts', 'auch 3 weg'], ok: 1 }],
      ['Auch 3 weg. Sonst kippt die Waage. Jetzt siehst du: x ist 4.', waage(1, 0, 0, 4)],
      ['Neue Gleichung: 5x = 20. Fünf gleiche Kisten wiegen zusammen 20.', model('20', 'x', 'x', 'x', 'x', 'x')],
      ['Das Gegenteil von mal 5 ist geteilt durch 5. Eine Kiste wiegt 4.', big(['5x = 20', '[: 5]', 'x = 4'])],
      ['Plus und minus, mal und geteilt: immer das Gegenteil, immer beide Seiten.', tab(['bei x steht', 'du rechnest'], ['+ 3', '− 3'], ['· 5', ': 5'])]
    ],
    zeig: [
      ['Wir lösen x − 5 = 8.', big('x − 5 = 8')],
      ['Bei x steht minus 5. Das Gegenteil ist plus 5.', big(['x − 5 = 8', '[+ 5]'])],
      ['Rechne auf beiden Seiten plus 5. Links bleibt x allein, rechts steht 8 + 5 = 13.', big(['x = 8 + 5', 'x = 13'])],
      ['Probe: 13 − 5 = 8. Das stimmt. Die Lösung ist x = 13.', big('[13] − 5 = 8')]
    ],
    anders: [
      ['Lies x − 5 = 8 als Rätsel: Von einer Zahl gehst du 5 Schritte nach links und landest bei 8.', big('[?] − 5 = 8')],
      ['Lauf den Weg rückwärts: von der 8 wieder 5 Schritte nach rechts.', { k: 'nl', min: 6, max: 15, marks: { 8: 'Ziel' } }],
      ['Du landest bei 13. Dort bist du gestartet, also ist x = 13.', { k: 'nl', min: 6, max: 15, marks: { 8: 'Ziel', 13: 'x' } }]
    ],
    gen: [
      (s, r) => {
        const art = aus(r, [['+', '·'], ['−', ':', '·'], ['+', '−', '·', ':', 'neg']][s - 1]), a = z(r, 2, [9, 12, 15][s - 1]), m = z(r, 2, 6 + s), V = s === 3 && r() < .6 ? -1 : 1, S = { sign: s === 3 };
        if (art === '+') { const x = z(r, 2, 6 + 4 * s) * V, b = x + a; return zahl(`Löse x + ${a} = ${mi(b)}.`, x, '= x', `Was ist das Gegenteil von plus ${a}?`, `Bei x steht plus ${a}. Nimm auf beiden Seiten ${a} weg. Dann bleibt die Waage gerade und x steht allein: x = ${mi(b)} − ${a} = ${mi(x)}.`, GL(1, a, 0, b), { ...S, fallen: [[b + a, 'operation', `Das Gegenteil von plus ${a} ist nicht noch einmal plus.`], [a - b, 'vorzeichen', 'Die Zahlen stimmen. Achte auf die Reihenfolge beim Abziehen.'], [b, 'schritt', `Neben x steht noch plus ${a}. Räum das weg.`]] }); }
        if (art === '−') { const x = z(r, 3, 8 + 5 * s) * V, b = x - a; return zahl(`Löse x − ${a} = ${mi(b)}.`, x, '= x', `Was ist das Gegenteil von minus ${a}?`, `Bei x steht minus ${a}. Das Gegenteil ist plus ${a}. Rechne es auf beiden Seiten, dann bleiben sie gleich und x steht allein: x = ${mi(b)} + ${a} = ${mi(x)}.`, big(`x − ${a} = ${mi(b)}`), { sign: s === 3 || b < 0, fallen: [[b - a, 'operation', `Das Gegenteil von minus ${a} ist nicht noch einmal minus.`], [b, 'schritt', `Neben x steht noch minus ${a}. Räum das weg.`]] }); }
        if (art === '·') { const x = z(r, 2, 5 + 3 * s) * V, b = m * x; return zahl(`Löse ${m}x = ${mi(b)}.`, x, '= x', `${m}x heißt ${m} mal x. Was ist das Gegenteil von mal?`, `${m}x heißt ${m} mal x. Das Gegenteil von mal ${m} ist geteilt durch ${m}. Teile beide Seiten, dann bleibt links ein x: x = ${mi(b)} : ${m} = ${mi(x)}.`, b > 0 && m <= 6 ? model(b, ...Array(m).fill('x')) : big(`${m}x = ${mi(b)}`), { ...S, fallen: [[b - m, 'operation', `Zwischen ${m} und x steht ein Mal. Das Gegenteil davon ist nicht minus.`], [b * m, 'operation', 'Das Gegenteil von mal ist nicht noch einmal mal.'], [-x, 'vorzeichen', 'Die Zahl stimmt. Schau noch einmal auf das Vorzeichen.']] }); }
        if (art === ':') { const b = z(r, 2, 5 + 2 * s) * V, x = m * b; return zahl(`Löse x : ${m} = ${mi(b)}.`, x, '= x', 'Was ist das Gegenteil von geteilt?', `x wurde durch ${m} geteilt. Das Gegenteil ist mal ${m}. Rechne es auf beiden Seiten, dann steht x allein: x = ${mi(b)} · ${m} = ${mi(x)}.`, big(`x : ${m} = ${mi(b)}`), { ...S, fallen: [[rund(b / m, 3), 'operation', 'Das Gegenteil von geteilt ist nicht noch einmal geteilt.'], [b + m, 'operation', 'Das Gegenteil von geteilt ist nicht plus.'], [-x, 'vorzeichen', 'Die Zahl stimmt. Schau noch einmal auf das Vorzeichen.']] }); }
        const x = z(r, 2, 9) * V, b = -m * x; return zahl(`Löse −${m}x = ${mi(b)}.`, x, '= x', `Teile beide Seiten durch −${m}. Achte auf die Vorzeichen.`, `−${m}x heißt −${m} mal x. Teile darum beide Seiten durch −${m}. ${x > 0 ? 'Minus durch minus ergibt plus' : 'Plus durch minus ergibt minus'}: x = ${mi(b)} : (−${m}) = ${mi(x)}.`, big(`−${m}x = ${mi(b)}`), { ...S, fallen: [[-x, 'vorzeichen', `Du hast durch ${m} geteilt. Vor dem x steht aber auch ein Minus.`], [b + m, 'operation', `Zwischen −${m} und x steht ein Mal. Das Gegenteil ist geteilt.`]] });
      },
      (s, r) => {
        const w = welt(r);
        if (s === 1) { const x = z(r, 5, 20), a = z(r, 3, 12), dazu = r() < .5, b = dazu ? x + a : x; return dazu ? zahl(`Du hast schon einige ${w.sammeln}. ${a} kommen dazu. Jetzt sind es ${b}. Wie viele waren es am Anfang?`, x, '', 'Schreib x für den Anfang. Was passiert mit x?', `Der Anfang ist x. ${a} kommen dazu, dann sind es ${b}: x + ${a} = ${b}. Nimm die ${a} auf beiden Seiten wieder weg: x = ${b} − ${a} = ${x}.`, model(b, 'x', a), { fallen: [[b + a, 'operation', `Die ${a} sind in den ${b} schon dabei. Geh zurück zum Anfang.`]] }) : zahl(`Du verschenkst ${a} ${w.sammeln}. Danach hast du noch ${b}. Wie viele waren es am Anfang?`, x + a, '', 'Schreib x für den Anfang. Was passiert mit x?', `Der Anfang ist x. ${a} gehen weg, dann bleiben ${b}: x − ${a} = ${b}. Leg die ${a} auf beiden Seiten wieder dazu: x = ${b} + ${a} = ${x + a}.`, model('x', a, b), { fallen: [[Math.abs(b - a), 'operation', 'Am Anfang waren es mehr als jetzt. Mach das Verschenken rückgängig.']] }); }
        if (s === 2) { const m = z(r, 3, 8), b = z(r, 4, 12), teil = r() < .5; return teil ? zahl(`Du verteilst ${w.dinge} gerecht auf ${m} ${w.kisten}. Überall sind ${b} drin. Wie viele waren es am Anfang?`, m * b, '', 'Schreib x für den Anfang. x wurde geteilt.', `Der Anfang ist x. Verteilt auf ${m} sind es je ${b}: x : ${m} = ${b}. Das Gegenteil von geteilt ist mal. Rechne es auf beiden Seiten: x = ${b} · ${m} = ${m * b}.`, model('x', ...Array(m).fill(b)), { fallen: [[b + m, 'operation', 'Das Gegenteil von geteilt ist nicht plus.'], [b, 'schritt', `So viele sind pro ${w.kiste}. Gefragt sind alle.`]] }) : zahl(`${m} ${w.kisten} sind gleich voll. Zusammen sind es ${m * b} ${w.dinge}. Wie viele sind es pro ${w.kiste}?`, b, '', `Schreib x für den Inhalt. Es sind ${m}-mal x.`, `Der Inhalt ist x. ${m}-mal x sind zusammen ${m * b}: ${m}x = ${m * b}. Teile beide Seiten durch ${m}, dann bleibt ein x: x = ${m * b} : ${m} = ${b}.`, model(m * b, ...Array(m).fill('x')), { fallen: [[m * b - m, 'operation', 'x kommt mehrmals vor. Das Gegenteil von mal ist nicht minus.'], [m * m * b, 'operation', 'Alle zusammen kennst du schon. Du suchst einen Teil davon.']] }); }
        const n = z(r, 3, 8), p = z(r, 7, 29) / 10, k = z(r, 5, 25) / 10, G = rund(n * p), art = r() < .5; return art ? zahl(`${n} gleiche Hefte kosten zusammen ${eu(G)} €. Was kostet ein Heft?`, p, '€', `Schreib x für den Preis. Dann ist ${n}x der ganze Preis.`, `Ein Heft kostet x. ${n} Hefte kosten ${n}x, also ${n}x = ${eu(G)}. Teile beide Seiten durch ${n}: x = ${eu(G)} : ${n} = ${eu(p)}. Ein Heft kostet ${eu(p)} €.`, model(`${eu(G)} €`, ...Array(n).fill('x')), { sign: true, fallen: [[rund(G - n), 'operation', 'x kommt mehrmals vor. Das Gegenteil von mal ist nicht minus.'], [rund(p * 10), 'stelle', 'Das Komma ist verrutscht. Überschlag: Was kostet ein Heft ungefähr?'], [rund(p / 10), 'stelle', 'Das Komma ist verrutscht. Überschlag: Was kostet ein Heft ungefähr?']] })
          : zahl(`In der Nacht fällt die Temperatur um ${de(k + 3)} Grad. Am Morgen sind es ${mi(rund(p - k))} °C. Wie warm war es am Abend?`, rund(p + 3), '°C', 'Schreib x für den Abend. Was passiert mit x?', `Die Temperatur am Abend ist x. In der Nacht fällt sie um ${de(k + 3)}: x − ${de(k + 3)} = ${mi(rund(p - k))}. Rechne auf beiden Seiten plus ${de(k + 3)}: x = ${mi(rund(p - k))} + ${de(k + 3)} = ${de(rund(p + 3))}. Es waren ${de(rund(p + 3))} °C.`, big([`x − ${de(k + 3)}`, `= ${mi(rund(p - k))}`]), { sign: true, fallen: [[rund(p - 2 * k - 3), 'operation', 'Am Abend war es wärmer als am Morgen. Mach das Fallen rückgängig.']] });
      }
    ]
  });
  Fertig('gleichungen.zwei', {
    merk: 'Erst die einzelne Zahl wegräumen, dann durch die Zahl vor dem x teilen. Immer auf beiden Seiten.',
    clip: [
      ['Zwei Kisten und ein Gewicht. Wie schwer ist eine Kiste?', waage(2, 1, 0, 7)],
      ['Was räumst du zuerst weg?', big('2x + 1 = 7'), { frage: ['das Gewicht', 'eine Kiste'], ok: 0 }],
      ['Das Gewicht. Eine Kiste geht nicht: Rechts liegt keine. Also beide Seiten minus 1.', waage(2, 0, 0, 6)],
      ['Zwei Kisten wiegen 6. Teile beide Seiten durch 2.', big(['2x = 6', '[: 2]'])],
      ['Eine Kiste wiegt 3. Probe: 2 mal 3 plus 1 sind 7.', big(['x = 3', '2 · [3] + 1 = 7'])],
      ['Mit x wurde erst mal 2 gerechnet, dann plus 1. Rückwärts kommt das Letzte zuerst weg.', { k: 'reihe', rows: ['x', '· 2', '+ 1', '7'] }],
      ['Wie beim Ausziehen: erst die Schuhe, dann die Socken.', { k: 'reihe', rows: ['2x + 1', '− 1', ': 2', 'x'] }]
    ],
    zeig: [
      ['Wir lösen 3x + 4 = 19.', model('19', 'x', 'x', 'x', 4)],
      ['Die 4 steht allein. Zieh sie auf beiden Seiten ab: 19 − 4 = 15.', big('3x = 15')],
      ['Drei gleiche x sind 15. Teile beide Seiten durch 3.', model('15', 'x', 'x', 'x')],
      ['x = 5. Probe: 3 · 5 + 4 = 19.', big('x = 5')]
    ],
    anders: [
      ['Löse 3x + 4 = 19. Schreib auf, was mit x passiert: erst mal 3, dann plus 4.', { k: 'reihe', rows: ['x', '· 3', '+ 4', '19'] }],
      ['Lauf den Weg rückwärts. Fang bei 19 an und mach überall das Gegenteil.', { k: 'reihe', rows: ['19', '− 4', ': 3', 'x'] }],
      ['19 − 4 = 15 und 15 : 3 = 5. Also ist x = 5.', { k: 'reihe', rows: ['19', '15', '5'] }]
    ],
    gen: [
      (s, r) => {
        const x = z(r, 2, 4 + 2 * s) * (s === 3 && r() < .5 ? -1 : 1), a = z(r, 2, 3 + s) * (s === 3 && r() < .5 ? -1 : 1), b = z(r, 1, [6, 12, 15][s - 1]) * (s > 1 && r() < .6 ? -1 : 1), c = a * x + b, g = b > 0 ? 'minus' : 'plus', B = Math.abs(b);
        return zahl(`Löse ${zeile(T(a, b), mi(c))}.`, x, '= x', `Räum zuerst die ${B} weg. Was ist das Gegenteil von ${b > 0 ? 'plus' : 'minus'} ${B}?`, `Mit x wurde erst mal ${kl(a)} gerechnet, dann ${b > 0 ? 'plus' : 'minus'} ${B}. Rückwärts kommt das Letzte zuerst weg: beide Seiten ${g} ${B}, also ${ax(a)} = ${mi(a * x)}. Dann beide durch ${kl(a)}: x = ${mi(x)}.`, GL(a, b, 0, c), { sign: s === 3, fallen: [[a * x, 'schritt', `Das ist ${ax(a)}. Du suchst ein x allein.`], [rund((c + b) / a, 3), 'vorzeichen', `Die ${B} hat ein ${b > 0 ? 'Plus' : 'Minus'} davor. Mach auf beiden Seiten das Gegenteil.`], [rund(c / a - b, 3), 'vorrang', `Wenn du zuerst teilst, musst du auch die ${B} teilen. Räum sie lieber zuerst weg.`], [-x, 'vorzeichen', 'Die Zahl stimmt. Schau noch einmal auf das Vorzeichen.'], [a * x - a, 'operation', `Zwischen ${mi(a)} und x steht ein Mal. Das Gegenteil ist geteilt.`]], schritte: [[`Beide Seiten ${g} ${B}. Was steht rechts?`, a * x], [`Teile durch ${mi(a)}. Wie groß ist x?`, x]] });
      },
      (s, r) => {
        const w = welt(r);
        if (s === 1) { const a = z(r, 2, 4), x = z(r, 4, 10), b = z(r, 2, 8), c = a * x + b; return zahl(`${a} ${w.kisten} sind gleich voll. Daneben liegen noch ${b} ${w.dinge}. Zusammen sind es ${c}. Wie viele sind es pro ${w.kiste}?`, x, '', `Nimm zuerst die ${b} weg, die daneben liegen.`, `Pro ${w.kiste} sind es x. Also ${a}x + ${b} = ${c}. Nimm auf beiden Seiten die ${b} weg: ${a}x = ${a * x}. Teile dann beide Seiten durch ${a}: x = ${x}.`, model(c, ...Array(a).fill('x'), b), { fallen: [[a * x, 'schritt', `So viele sind in allen zusammen. Gefragt ist der Inhalt pro ${w.kiste}.`], [rund(c / a, 3), 'schritt', `Die ${b} liegen daneben. Nimm sie zuerst weg.`]], schritte: [[`Wie viele bleiben ohne die ${b}?`, a * x], [`Verteile sie auf ${a}. Wie viele sind es pro ${w.kiste}?`, x]] }); }
        if (s === 2) { const g = z(r, 3, 6), k = aus(r, [2, 3]), x = z(r, 4, 15), c = g + k * x; return zahl(`Ein Taxi kostet ${g} € Grundpreis und ${k} € pro Kilometer. Die Fahrt kostet ${c} €. Wie viele Kilometer waren es?`, x, 'km', `Zieh zuerst den Grundpreis ab. Schreib x für die Kilometer.`, `x sind die Kilometer: ${k}x + ${g} = ${c}. Zieh auf beiden Seiten den Grundpreis ab: ${k}x = ${k * x}. Teile dann beide Seiten durch ${k}: x = ${x}. Es waren ${x} km.`, model(`${c} €`, `${g} €`, 'Kilometer'), { fallen: [[k * x, 'schritt', 'Das sind die Euro für die Kilometer. Gefragt sind die Kilometer.'], [rund(c / k, 3), 'schritt', 'Der Grundpreis hängt nicht von den Kilometern ab. Zieh ihn zuerst ab.'], [c * k + g, 'operation', 'Der ganze Preis ist schon bekannt. Rechne rückwärts.']], schritte: [['Wie viel Euro bleiben ohne den Grundpreis?', k * x], [`Ein Kilometer kostet ${k} €. Wie viele Kilometer sind das?`, x]] }); }
        const k = z(r, 3, 8), x = z(r, 3, 9), c = z(r, 4, 20), G = c + k * x; return zahl(`Du hast ${G} € gespart. Jede Woche gibst du ${k} € aus. Nach wie vielen Wochen sind noch ${c} € da?`, x, 'Wochen', `Schreib x für die Wochen. Dann hast du noch ${G} − ${k}x.`, `x sind die Wochen: ${G} − ${k}x = ${c}. Von ${G} € bis ${c} € fehlen ${k * x} €. So viel hast du ausgegeben: ${k}x = ${k * x}. Teile durch ${k}: x = ${x}. Es sind ${x} Wochen.`, model(`${G} €`, `${c} €`, `${k}x`), { sign: true, fallen: [[k * x, 'schritt', 'So viel Geld ist ausgegeben. Gefragt sind die Wochen.'], [rund(G / k, 3), 'schritt', `Es soll nicht alles weg sein. ${c} € bleiben übrig.`], [rund((G + c) / k, 3), 'vorzeichen', `Die ${c} € sind ein Teil von den ${G} €. Zieh sie ab.`]], schritte: [['Wie viel Euro hast du ausgegeben?', k * x], [`Jede Woche sind es ${k} €. Wie viele Wochen sind das?`, x]] });
      }
    ]
  });
  Fertig('gleichungen.beide', {
    merk: 'Nimm auf beiden Seiten gleich viele x weg, bis nur noch eine Seite x hat.',
    clip: [
      ['x steht links und rechts. Wie bekommst du eine Seite frei?', waage(3, 1, 1, 7)],
      ['Alle Kisten wiegen gleich. Nimm links und rechts eine weg.', big(['3x + 1 = x + 7', '[− x]'])],
      ['Links waren es 3 Kisten, eine ist weg. Was bleibt von 3x?', big('3x − x = ?'), { frage: ['2x', '3'], ok: 0 }],
      ['2x. Drei Kisten minus eine sind zwei Kisten. Rechts liegt keine mehr.', waage(2, 1, 0, 7)],
      ['Weiter wie gewohnt: 1 weg, dann durch 2. Also x = 3.', big(['2x + 1 = 7', '2x = 6', 'x = [3]'])],
      ['Probe: Links kommt 10 heraus, rechts auch.', tab(['links', 'rechts'], ['3 · 3 + 1', '3 + 7'], ['10', '10'])],
      ['Merk dir: gleich viele x auf beiden Seiten weg, bis nur eine Seite x hat.', big(['3x + 1 = x + 7', '2x + 1 = 7'])]
    ],
    zeig: [
      ['Wir lösen 5x + 2 = 3x + 10.', waage(5, 2, 3, 10)],
      ['Rechts sind weniger x. Nimm auf beiden Seiten 3x weg.', waage(2, 2, 0, 10)],
      ['Nimm auf beiden Seiten 2 weg.', waage(2, 0, 0, 8)],
      ['Teile beide Seiten durch 2. Also x = 4.', waage(1, 0, 0, 4)],
      ['Probe: 5 · 4 + 2 = 22 und 3 · 4 + 10 = 22. Also stimmt x = 4.', tab(['links', 'rechts'], ['22', '22'])]
    ],
    anders: [
      ['Löse 5x + 2 = 3x + 10. Probier Zahlen aus und schau, wann beide Seiten gleich sind.', tab(['x', '5x + 2', '3x + 10'], ['1', '7', '13'], ['2', '12', '16'])],
      ['Der Abstand schrumpft: erst 6, dann 4. Mit jedem Schritt werden es 2 weniger.', tab(['x', '5x + 2', '3x + 10'], ['3', '17', '19'], ['4', '22', '22'])],
      ['Bei x = 4 treffen sich beide. Als Bild kreuzen sich dort zwei Geraden.', ebene([0, 7, 0, 32, 1, 4], [lin(5, 2), lin(3, 10, 'pink')], [[4, 22]])]
    ],
    gen: [
      (s, r) => {
        const x = z(r, 2, 4 + s) * (s === 3 && r() < .5 ? -1 : 1), n = z(r, 2, 2 + s), c = s === 3 ? aus(r, [1, 2, 3, 4, 5, -1, -2, -3, -4].filter(k => k + n)) : z(r, 1, 1 + s), a = c + n, b = z(r, 1, s === 1 ? 5 : 12) * (s > 1 && r() < .5 ? -1 : 1), d = n * x + b;
        const dreh = s > 1 && r() < .4, L = dreh ? [c, d, a, b] : [a, b, c, d], B = Math.abs(b);
        return zahl(`Löse ${zeile(T(L[0], L[1]), T(L[2], L[3]))}.`, x, '= x', c > 0 ? `Nimm auf beiden Seiten ${ax(c)} weg.` : `Rechne auf beiden Seiten plus ${ax(-c)}.`, `Auf beiden Seiten stehen x. ${c > 0 ? `Zieh überall ${ax(c)} ab` : `Rechne überall plus ${ax(-c)}`}, dann bleibt die Gleichung richtig und nur eine Seite hat noch x: ${dreh ? zeile(mi(d), T(n, b)) : zeile(T(n, b), mi(d))}. Dann ${b > 0 ? 'minus' : 'plus'} ${B}: ${ax(n)} = ${mi(n * x)}. Durch ${n}: x = ${mi(x)}.`, GL(...L), { sign: s === 3, fallen: [...(a + c ? [[rund((d - b) / (a + c), 3), 'vorzeichen', c > 0 ? 'Auf beiden Seiten kommen x weg. Zieh sie ab, zähl sie nicht zusammen.' : `Vor ${ax(-c)} steht ein Minus. Das Gegenteil davon ist plus.`]] : []), [n * x, 'schritt', `Das ist ${ax(n)}. Teile noch durch ${n}.`], [rund((d + b) / n, 3), 'vorzeichen', `Schau auf das Rechenzeichen vor der ${B}. Mach auf beiden Seiten das Gegenteil.`], [-x, 'vorzeichen', 'Die Zahl stimmt. Schau noch einmal auf das Vorzeichen.']], schritte: [[`Eine Seite hat ${ax(a)}, die andere ${ax(c)}. Um wie viele x unterscheiden sie sich?`, n], [`Jetzt steht da ${T(n, b)} = ${mi(d)}. Wie viel ist ${ax(n)}?`, n * x], ['Wie groß ist x?', x]] });
      },
      (s, r) => {
        const x = z(r, 3, 6 + 2 * s), c = z(r, 2, 4 + s), n = z(r, 1, 1 + s), a = c + n, b = 5 * z(r, 1, 3 + s), d = b + n * x;
        const [k, h, i, A, B] = aus(r, s < 3 ? [[`Ada hat ${b} € und spart jede Woche ${a} €. Ben hat ${d} € und spart jede Woche ${c} €. Nach wie vielen Wochen haben beide gleich viel?`, 'Schreib x für die Wochen. Stell für Ada und Ben je einen Term auf.', 'Wochen', 'Ada', 'Ben']] : [[`Zwei Pflanzen: Eine ist ${b} cm hoch und wächst ${a} cm pro Woche, die andere ${d} cm und ${c} cm. Wann sind sie gleich hoch?`, 'Schreib x für die Wochen. Stell für jede Pflanze einen Term auf.', 'Wochen', 'Pflanze 1', 'Pflanze 2'], [`Verleih A: ${b} € plus ${a} € pro Tag. Verleih B: ${d} € plus ${c} € pro Tag. Bei wie vielen Tagen kosten beide gleich viel?`, 'Schreib x für die Tage. Stell für jeden Verleih einen Term auf.', 'Tage', 'Verleih A', 'Verleih B']]);
        return zahl(k, x, i, h, `x sind die ${i}. Beide sollen gleich sein: ${T(a, b)} = ${T(c, d)}. Nimm auf beiden Seiten ${ax(c)} weg: ${T(n, b)} = ${d}. Dann minus ${b}: ${n > 1 ? `${ax(n)} = ${n * x}, also ` : ''}x = ${x}. Es sind ${x} ${i}.`, tab(['', 'Start', `pro ${i === 'Tage' ? 'Tag' : 'Woche'}`], [A, `${b}`, `+ ${a}`], [B, `${d}`, `+ ${c}`]), { sign: s === 3, fallen: [[d - b, 'schritt', `So groß ist der Unterschied am Anfang. Um wie viel schrumpft er pro ${i === 'Tage' ? 'Tag' : 'Woche'}?`], [rund((d - b) / (a + c), 3), 'vorzeichen', 'Beide wachsen gleichzeitig. Der Abstand schrumpft um den Unterschied.'], [rund((d - b) / a, 3), 'schritt', `Bei ${B} kommt auch etwas dazu: + ${c} pro ${i === 'Tage' ? 'Tag' : 'Woche'}.`]], schritte: [['Wie groß ist der Unterschied am Anfang?', d - b], [`Um wie viel schrumpft er pro ${i === 'Tage' ? 'Tag' : 'Woche'}?`, n], [`Nach wie vielen ${i === 'Tage' ? 'Tagen' : 'Wochen'} ist er weg?`, x]] });
      }
    ]
  });
  const FACH = { 2: 'Doppelte', 3: 'Dreifache', 4: 'Vierfache', 5: 'Fünffache', 6: 'Sechsfache' };
  Fertig('gleichungen.text', {
    merk: 'Nenne das Gesuchte x. Übersetze dann Satz für Satz in Rechenzeichen.',
    clip: [
      ['Aus einem Satz wird eine Gleichung. Wort für Wort!', { k: 'zitat', t: 'Das Dreifache einer Zahl, vermehrt um 4, ergibt 19.' }],
      ['Das Dreifache einer Zahl, vermehrt um 4, ergibt 19. Welche Zahl ist das?', { k: 'zitat', t: 'Das Dreifache einer Zahl, vermehrt um 4, ergibt 19.' }],
      ['Die unbekannte Zahl heißt x.', big('eine Zahl = [x]')],
      ['Das Dreifache ist 3x. Was heißt „vermehrt um 4“?', big('3x ?'), { frage: ['mal 4', 'plus 4'], ok: 1 }],
      ['Plus 4, denn „vermehrt“ heißt: Es wird mehr. „Ergibt“ ist das Gleichheitszeichen.', big('3x [+ 4] [=] 19')],
      ['Jetzt lösen: minus 4, dann durch 3.', big(['3x + 4 = 19', '3x = 15', 'x = [5]'])],
      ['Die Zahl ist 5. Probe am Satz: Das Dreifache ist 15, plus 4 sind 19.', model('19', 5, 5, 5, 4)]
    ],
    zeig: [
      ['Mia ist 4 Jahre älter als Ben. Zusammen sind sie 28 Jahre alt. Wie alt ist Ben?', model('28', 'Ben', 'Mia')],
      ['Gesucht ist Bens Alter. Das nennen wir x. Mia ist dann x + 4.', big(['Ben: x', 'Mia: x + 4'])],
      ['Zusammen heißt plus: x + x + 4 = 28.', model('28', 'x', 'x', 4)],
      ['Minus 4: 2x = 24. Geteilt durch 2: x = 12.', big('x = 12')],
      ['Ben ist 12, Mia ist 16. Probe: 12 + 16 = 28.', big('12 + 16 = 28')]
    ],
    anders: [
      ['Mia ist 4 Jahre älter als Ben. Zusammen sind sie 28. Mal einen Streifen: Mias Teil ist um 4 länger.', model('28', 'Ben', 'Ben', 4)],
      ['Schneide die 4 ab. Dann bleiben 24 für zwei gleiche Teile.', model('24', 'Ben', 'Ben')],
      ['Ein Teil ist 12. So alt ist Ben, ganz ohne x.', model('24', 12, 12)]
    ],
    gen: [
      (s, r) => {
        const k = z(r, 2, 6), b = z(r, 2, 9), x = z(r, 3, 9), W = r() < .5, zuerst = s > 1 && r() < .5, o = W ? '+' : '−', c = zuerst ? k * (W ? x + b : x - b) : W ? k * x + b : k * x - b;
        if (c <= 0) return Werk.zahl(`Das ${FACH[k]} einer Zahl ergibt ${k * x}. Wie heißt die Zahl?`, x, '', `Schreib ${k}x für das ${FACH[k]}.`, `Das ${FACH[k]} heißt ${k} mal die Zahl. Also ${k}x = ${k * x}. Teile beide Seiten durch ${k}: x = ${x}.`, model(k * x, ...Array(k).fill('x')), { fallen: [[k * k * x, 'operation', `${k * x} ist schon das ${FACH[k]}. Rechne zurück.`]] });
        const A = `${k}x ${o} ${b} = ${c}`, B = `${k} · (x ${o} ${b}) = ${c}`, D = `x ${W ? '−' : '+'} ${b} = ${c} · ${k}`, E = `${k}x ${W ? '−' : '+'} ${b} = ${c}`;
        const q = zuerst ? (W ? `Addiere ${b} zu einer Zahl. Nimm das Ergebnis mal ${k}. Du erhältst ${c}.` : `Zieh ${b} von einer Zahl ab. Nimm das Ergebnis mal ${k}. Du erhältst ${c}.`) : W ? `Das ${FACH[k]} einer Zahl, vermehrt um ${b}, ergibt ${c}.` : `Das ${FACH[k]} einer Zahl, vermindert um ${b}, ergibt ${c}.`;
        return wahl(r, `${q} Welche Gleichung passt?`, zuerst ? B : A, zuerst ? [[A, 'vorrang', `Hier wird das ganze Ergebnis mal ${k} genommen, nicht x allein.`], [D, 'operation', `Lies noch einmal, was mit der ${b} passiert.`]] : [[B, 'vorrang', `Mal ${k} gilt hier für die Zahl allein. Die ${b} kommt erst danach.`], [E, 'operation', `Lies noch einmal, was mit der ${b} passiert.`]], 'Übersetze Stück für Stück. Was passiert mit der Zahl zuerst?', zuerst ? `Zuerst wird ${b} ${W ? 'addiert' : 'abgezogen'}: x ${o} ${b}. Dann wird das ganze Ergebnis mal ${k} genommen. Die Klammer hält es zusammen: ${B}.` : `Das ${FACH[k]} einer Zahl ist ${k}x. „${W ? 'Vermehrt' : 'Vermindert'} um ${b}“ heißt ${W ? 'plus' : 'minus'} ${b}. „Ergibt“ ist das Gleichheitszeichen: ${A}.`, big(['Zahl: x']));
      },
      (s, r) => {
        const k = z(r, 2, 3 + s), b = z(r, 2, 6 + 2 * s), x = z(r, b > 6 ? 4 : 3, 6 + 3 * s), W = s === 1 || r() < .5, c = W ? k * x + b : k * x - b;
        if (c <= 0 || s === 3) { const y = z(r, 5, 20), S = 3 * y + 3, art = r() < .5 || k < 3, d = (k - 1) * x; return art ? zahl(`Drei Zahlen folgen direkt aufeinander, zum Beispiel 4, 5, 6. Ihre Summe ist ${S}. Wie heißt die kleinste?`, y, '', 'Nenne die kleinste x. Dann heißen die anderen x + 1 und x + 2.', `Die kleinste ist x, die anderen sind x + 1 und x + 2. Zusammen: 3x + 3 = ${S}. Nimm auf beiden Seiten 3 weg: 3x = ${3 * y}. Teile durch 3: x = ${y}.`, model(S, 'x', 'x + 1', 'x + 2'), { fallen: [[y + 1, 'ablesen', 'Das ist die mittlere Zahl. Gefragt ist die kleinste.'], [y + 2, 'ablesen', 'Das ist die größte Zahl. Gefragt ist die kleinste.'], [3 * y, 'schritt', 'Das ist 3x. Teile noch durch 3.']], schritte: [['Alle drei zusammen sind 3x + 3. Wie viel ist dann 3x?', 3 * y], ['Wie groß ist x?', y]] }) : zahl(`Das ${FACH[k]} einer Zahl ist um ${d} größer als die Zahl selbst. Wie heißt die Zahl?`, x, '', `Nenne die Zahl x. „Um ${d} größer als die Zahl“ heißt: x + ${d}.`, `Die Zahl ist x, das ${FACH[k]} ist ${k}x. Es ist um ${d} größer: ${k}x = x + ${d}. Nimm auf beiden Seiten ein x weg: ${ax(k - 1)} = ${d}${k > 2 ? `. Teile durch ${k - 1}: x = ${x}` : ''}.`, big(`${k}x = x + ${d}`), { fallen: [[rund(d / k, 3), 'schritt', `Die Zahl selbst steht auf der anderen Seite. Nimm links und rechts ein x weg.`], [rund(d / (k + 1), 3), 'vorzeichen', 'Nimm auf beiden Seiten ein x weg, nicht dazu.'], ...(k > 2 ? [[d, 'schritt', `Das ist ${ax(k - 1)}. Du suchst ein x allein.`]] : [])], schritte: [['Nimm auf beiden Seiten ein x weg. Wie viele x bleiben links?', k - 1], ['Wie groß ist x?', x]] }); }
        return zahl(`Das ${FACH[k]} einer Zahl, ${W ? 'vermehrt' : 'vermindert'} um ${b}, ergibt ${c}. Wie heißt die Zahl?`, x, '', `Schreib zuerst die Gleichung: ${k}x ${W ? '+' : '−'} … = …`, `Das ${FACH[k]} ist ${k}x. ${W ? 'Vermehrt' : 'Vermindert'} um ${b}: ${k}x ${W ? '+' : '−'} ${b} = ${c}. Rechne auf beiden Seiten ${W ? 'minus' : 'plus'} ${b}: ${k}x = ${k * x}. Teile durch ${k}: x = ${x}.`, W && k < 6 ? model(c, ...Array(k).fill('x'), b) : big(`${k}x ${W ? '+' : '−'} ${b} = ${c}`), { fallen: [[k * x, 'schritt', `Das ist das ${FACH[k]}. Gefragt ist die Zahl selbst.`], [rund((W ? c + b : c - b) / k, 3), 'vorzeichen', `Mach „${W ? 'vermehrt' : 'vermindert'}“ rückgängig: Nimm das Gegenteil.`], [rund(c / k, 3), 'schritt', `Räum zuerst die ${b} weg.`]], schritte: [[`Räum die ${b} weg. Wie viel ist ${k}x?`, k * x], ['Wie heißt die Zahl?', x]] });
      },
      (s, r) => {
        const x = z(r, 6, 14), d = z(r, 2, 6);
        if (s === 1) return zahl(`Mia ist ${d} Jahre älter als Ben. Zusammen sind sie ${2 * x + d} Jahre alt. Wie alt ist Ben?`, x, 'Jahre', `Nenne Bens Alter x. Dann ist Mia x + ${d}.`, `Ben ist x, Mia x + ${d}. Zusammen heißt plus: x + x + ${d} = ${2 * x + d}. Nimm auf beiden Seiten ${d} weg: 2x = ${2 * x}. Teile durch 2: x = ${x}. Ben ist ${x} Jahre alt.`, model(2 * x + d, 'x', 'x', d), { fallen: [[x + d, 'ablesen', 'So alt ist Mia. Gefragt ist Ben.'], [rund(x + d / 2), 'schritt', `Beide sind nicht gleich alt. Nimm zuerst die ${d} Jahre weg.`], [2 * x, 'schritt', 'Das ist 2x, also zweimal Ben.']], schritte: [[`Nimm Mias ${d} Jahre extra weg. Wie viele Jahre bleiben?`, 2 * x], ['Das sind zwei gleiche Teile. Wie alt ist Ben?', x]] });
        if (s === 2) return zahl(`Ein Rechteck ist ${d} cm länger als breit. Sein Umfang ist ${4 * x + 2 * d} cm. Wie breit ist es?`, x, 'cm', `Nenne die Breite x. Dann ist die Länge x + ${d}. Der Umfang hat vier Seiten.`, `Der Umfang hat zwei Breiten x und zwei Längen x + ${d}. Das sind 4x + ${2 * d} = ${4 * x + 2 * d}. Nimm auf beiden Seiten ${2 * d} weg: 4x = ${4 * x}. Teile durch 4: x = ${x}. Es ist ${x} cm breit.`, { k: 'rects', plain: true, list: [{ w: 7, h: 4, lw: `x + ${d}`, lh: 'x' }] }, { fallen: [[x + d, 'ablesen', 'So lang ist das Rechteck. Gefragt ist die Breite.'], [rund((4 * x + d) / 4, 3), 'schritt', `Zwei Seiten sind länger. Die ${d} cm kommen also zweimal vor.`], [2 * x, 'schritt', 'Zähle alle vier Seiten. Wie viele x sind es?']], schritte: [[`Zwei lange Seiten haben je ${d} cm extra. Wie viel ist das zusammen?`, 2 * d], ['Zieh das vom Umfang ab. Wie viel ist 4x?', 4 * x], ['Wie breit ist das Rechteck?', x]] });
        const e = 2 * z(r, 1, 3), S = 4 * x + e; return zahl(`Ada, Ben und Cem haben zusammen ${S} €. Ben hat ${e} € mehr als Ada. Cem hat doppelt so viel wie Ada. Wie viel hat Ada?`, x, '€', `Nenne Adas Geld x. Ben hat x + ${e}, Cem hat 2x.`, `Ada hat x, Ben x + ${e}, Cem 2x. Zusammen sind das 4x + ${e} = ${S}. Nimm auf beiden Seiten ${e} weg: 4x = ${4 * x}. Teile durch 4: x = ${x}. Ada hat ${x} €.`, model(`${S} €`, 'x', `x + ${e}`, '2x'), { fallen: [[x + e, 'ablesen', 'So viel hat Ben. Gefragt ist Ada.'], [2 * x, 'ablesen', 'So viel hat Cem. Gefragt ist Ada.'], [rund((S - e) / 3, 3), 'schritt', 'Cem hat zwei x. Zähle alle x noch einmal.'], [rund(S / 4, 3), 'schritt', `Bens ${e} € extra müssen zuerst weg.`]], schritte: [['Wie viele x haben alle drei zusammen?', 4], [`Nimm Bens ${e} € extra weg. Wie viel Euro bleiben?`, 4 * x], ['Wie viel hat Ada?', x]] });
      }
    ]
  });
  Fertig('gleichungen.klammer', {
    merk: 'Nimm die Zahl vor der Klammer mit jedem Teil in der Klammer mal. Löse dann wie gewohnt.',
    clip: [
      ['Eine Gleichung mit Klammer. Wie kommst du an das x?', big('3 · (x + 2) = 18')],
      ['3 mal Klammer heißt: Der Inhalt x + 2 ist dreimal da.', model('18', 'x + 2', 'x + 2', 'x + 2')],
      ['Zähl nach: x ist dreimal da. Und wie oft ist die 2 da?', model('18', 'x', 2, 'x', 2, 'x', 2), { frage: ['einmal', 'dreimal'], ok: 1 }],
      ['Dreimal, in jedem Teil eine. 3 mal 2 sind 6. Also 3x + 6 = 18.', big(['3 · (x + 2) = 18', '3x + [6] = 18'])],
      ['Weiter wie gewohnt: minus 6, dann durch 3. x ist 4.', big(['3x + 6 = 18', '3x = 12', 'x = [4]'])],
      ['Probe: 4 plus 2 sind 6. 3 mal 6 sind 18. Das stimmt.', big(['3 · ([4] + 2)', '= 3 · 6 = 18'])],
      ['Merk dir: Die Zahl davor besucht jeden in der Klammer.', big('3 · [x] + 3 · [2]')]
    ],
    zeig: [
      ['Wir lösen 4 · (x − 3) = 2x + 8.', big(['4 · (x − 3)', '= 2x + 8'])],
      ['Löse zuerst die Klammer auf: 4 · x − 4 · 3 = 4x − 12.', big('4x − 12 = 2x + 8')],
      ['Nimm auf beiden Seiten 2x weg.', big('2x − 12 = 8')],
      ['Rechne auf beiden Seiten plus 12, dann geteilt durch 2.', big(['2x = 20', 'x = 10'])],
      ['Probe: 4 · (10 − 3) = 4 · 7 = 28 und 2 · 10 + 8 = 28. Also stimmt x = 10.', tab(['links', 'rechts'], ['28', '28'])]
    ],
    anders: [
      ['Lies 3 · (x + 2) = 18 als drei gleiche Tüten. In jeder sind x und 2 Bonbons.', model('18', 'x + 2', 'x + 2', 'x + 2')],
      ['Drei Tüten haben 18. Eine Tüte hat dann 6.', model('6', 'x', 2)],
      ['x und 2 sind 6. Also ist x = 4. So geht es auch ohne Auflösen.', big('x = 4')]
    ],
    gen: [
      (s, r) => {
        const x = z(r, 2, 6 + s) * (s === 3 && r() < .4 ? -1 : 1), a = z(r, 2, 4 + s), b = z(r, 1, 5 + s) * (r() < .5 ? -1 : 1), S = { sign: s === 3 }, K = `(x${pl(b)})`;
        if (s === 1) { const y = b < 0 ? x - b : x, c = a * (y + b); return zahl(`Löse ${a} · ${K} = ${c}.`, y, '= x', `Nimm die ${a} mit jedem Teil in der Klammer mal.`, `Die ${a} gilt für jeden Teil in der Klammer: ${a} · x und ${a} · ${kl(b)}. Das gibt ${T(a, a * b)} = ${c}. Dann beide Seiten ${b > 0 ? 'minus' : 'plus'} ${Math.abs(a * b)}: ${a}x = ${a * y}. Durch ${a}: x = ${y}.`, a <= 4 ? model(c, ...Array(a).fill(`x${pl(b)}`)) : big(`${a} · ${K} = ${c}`), { fallen: [[rund((c - b) / a, 3), 'regel', `Die ${a} wurde mit x malgenommen, aber nicht mit der ${Math.abs(b)}.`], [y + b, 'schritt', 'Das ist der Wert der ganzen Klammer. Du suchst x allein.'], [y + 2 * b, 'vorzeichen', `Schau auf das Rechenzeichen vor der ${Math.abs(b)}. Mach das Gegenteil.`], [a * y, 'schritt', `Das ist ${a}x. Teile noch durch ${a}.`]], schritte: [[`Was ist ${a} · ${kl(b)}?`, a * b], [`Jetzt steht da ${T(a, a * b)} = ${c}. Wie viel ist ${a}x?`, a * y], ['Wie groß ist x?', y]] }); }
        if (s === 2 || r() < .5) { const n = z(r, 1, a - 1), c = a - n, d = n * x + a * b; return zahl(`Löse ${a} · ${K} = ${T(c, d)}.`, x, '= x', `Löse zuerst die Klammer auf: Nimm die ${a} mit jedem Teil darin mal.`, `Löse die Klammer auf, ${a} mal jeden Teil: ${T(a, a * b)} = ${T(c, d)}. Nimm auf beiden Seiten ${ax(c)} weg: ${T(n, a * b)} = ${mi(d)}. Dann ${b > 0 ? 'minus' : 'plus'} ${Math.abs(a * b)}: ${n > 1 ? `${ax(n)} = ${mi(n * x)}, also ` : ''}x = ${mi(x)}.`, big([`${a} · ${K}`, `= ${T(c, d)}`]), { ...S, fallen: [[rund((d - b) / n, 3), 'regel', `Die ${a} wurde mit x malgenommen, aber nicht mit der ${Math.abs(b)}.`], ...(n > 1 ? [[n * x, 'schritt', `Das ist ${n}x. Teile noch durch ${n}.`]] : []), [rund((d + a * b) / n, 3), 'vorzeichen', 'Schau nach dem Auflösen auf das Rechenzeichen. Mach dann das Gegenteil.'], [-x, 'vorzeichen', 'Die Zahl stimmt. Schau noch einmal auf das Vorzeichen.']], schritte: [[`Was ist ${a} · ${kl(b)}?`, a * b], [`Nimm auf beiden Seiten ${ax(c)} weg. Wie viele x bleiben?`, n], [`Jetzt steht da ${T(n, a * b)} = ${mi(d)}. Wie groß ist x?`, x]] }); }
        const e = z(r, 10, 30), c = e - a * (x + b); return zahl(`Löse ${e} − ${a} · ${K} = ${mi(c)}.`, x, '= x', 'Das Minus vor der Klammer dreht jedes Vorzeichen in der Klammer um.', `Das Minus gilt für jeden Teil der Klammer: −${a} · x und −${a} · ${kl(b)} = ${mi(-a * b)}. Also ${e} − ${a}x${pl(-a * b)} = ${mi(c)}. ${e - a * b ? `Links sind die Zahlen zusammen ${mi(e - a * b)}. Beide Seiten ${e - a * b > 0 ? 'minus' : 'plus'} ${Math.abs(e - a * b)}` : 'Die Zahlen links heben sich auf'}: −${a}x = ${mi(-a * x)}. Durch −${a}: x = ${mi(x)}.`, big([`${e} − ${a} · ${K}`, `= ${mi(c)}`]), { ...S, fallen: [[rund((e + a * b - c) / a, 3), 'vorzeichen', 'Minus gilt auch für den zweiten Teil in der Klammer. Dreh dort das Zeichen um.'], [rund((e - b - c) / a, 3), 'regel', `Die ${a} gilt auch für die ${Math.abs(b)} in der Klammer.`], [-x, 'vorzeichen', 'Die Zahl stimmt. Schau noch einmal auf das Vorzeichen.']], schritte: [[`Zieh auf beiden Seiten ${e} ab. Was steht rechts?`, c - e], [`Teile durch −${a}. Wie groß ist die Klammer?`, x + b], [`Die Klammer ist x${pl(b)}. Wie groß ist x?`, x]] });
      },
      (s, r) => {
        const a = z(r, 2, 5 + s), b = z(r, 2, 9), m = r() < .5 ? 1 : -1, K = `(x${pl(m * b)})`;
        if (s < 3) return wahl(r, `Löse die Klammer auf: ${a} · ${K}`, T(a, m * a * b), [[T(a, m * b), 'regel', `Die ${a} gilt auch für die ${b} in der Klammer.`], [T(a, -m * a * b), 'vorzeichen', `Schau auf das Rechenzeichen vor der ${b}.`]], `Nimm die ${a} mit jedem Teil in der Klammer mal.`, `${a} mal Klammer heißt: Der Inhalt ist ${a}-mal da. Also ${a}-mal x und ${a}-mal die ${b}: ${a} · ${b} = ${a * b}. Das Zeichen dazwischen bleibt ${m > 0 ? 'plus' : 'minus'}: ${T(a, m * a * b)}.`, model(`${a} · ${K}`, ...Array(Math.min(a, 3)).fill(`x${pl(m * b)}`), ...(a > 3 ? ['…'] : [])));
        const e = z(r, 5, 20); return wahl(r, `Löse die Klammer auf: ${e} − ${a} · ${K}`, `${e} − ${a}x${pl(-m * a * b)}`, [[`${e} − ${a}x${pl(m * a * b)}`, 'vorzeichen', 'Das Minus gilt auch für den zweiten Teil in der Klammer.'], [`${e} − ${a}x${pl(-m * b)}`, 'regel', `Die ${a} gilt auch für die ${b} in der Klammer.`]], `Nimm −${a} mit jedem Teil in der Klammer mal.`, `Vor der Klammer steht −${a}. Nimm es mit jedem Teil mal: −${a} · x = −${a}x und −${a} · ${kl(m * b)} = ${mi(-m * a * b)}. ${m < 0 ? 'Minus mal minus ergibt plus.' : 'Minus mal plus ergibt minus.'} Also ${e} − ${a}x${pl(-m * a * b)}.`, big(`${e} − ${a} · ${K}`));
      },
      (s, r) => {
        if (s === 1) { const n = z(r, 3, 6), b = z(r, 1, 4), x = z(r, 2, 9); return zahl(`${n} Kinder zahlen je den Eintritt und ${b} € für den Bus. Zusammen sind das ${n * (x + b)} €. Wie viel kostet der Eintritt für ein Kind?`, x, '€', `Nenne den Eintritt x. Ein Kind zahlt x + ${b}.`, `Ein Kind zahlt x + ${b}. Alle ${n} zahlen ${n} · (x + ${b}) = ${n * (x + b)}. Teile beide Seiten durch ${n}: x + ${b} = ${x + b}. Nimm dann ${b} weg: x = ${x}. Der Eintritt kostet ${x} €.`, model(`${n * (x + b)} €`, ...Array(n).fill('?')), { fallen: [[x + b, 'schritt', 'So viel zahlt ein Kind insgesamt. Der Bus ist noch dabei.'], [rund((n * (x + b) - b) / n, 3), 'regel', `Jedes Kind zahlt den Bus. Das Busgeld kommt also mehrmals vor.`]], schritte: [['Wie viel zahlt ein Kind insgesamt?', x + b], [`Zieh die ${b} € für den Bus ab. Was bleibt?`, x]] }); }
        const b = z(r, 2, 6), x = z(r, s === 2 ? 9 : 5, 13), k = s === 2 ? 2 : 3; return zahl(`Tom ist x Jahre alt. In ${b} Jahren ist er ${k === 2 ? 'halb so alt' : 'ein Drittel so alt'} wie seine Tante. Sie ist dann ${k * (x + b)}. Wie alt ist Tom heute?`, x, 'Jahre', `In ${b} Jahren ist Tom x + ${b}. Mal ${k} ist das Alter der Tante.`, `Die Tante ist ${k}-mal so alt wie Tom in ${b} Jahren: ${k} · (x + ${b}) = ${k * (x + b)}. Teile beide Seiten durch ${k}: x + ${b} = ${x + b}. Dann minus ${b}: x = ${x}. Tom ist heute ${x} Jahre alt.`, big([`${k} · (x + ${b})`, `= ${k * (x + b)}`]), { sign: s === 3, fallen: [[x + b, 'schritt', `So alt ist Tom in ${b} Jahren. Gefragt ist heute.`], [rund((k * (x + b) - b) / k, 3), 'regel', `Mal ${k} gilt für die ganze Klammer, auch für die ${b}.`]], schritte: [[`Wie alt ist Tom in ${b} Jahren?`, x + b], ['Wie alt ist er heute?', x]] });
      }
    ]
  });
  Fertig('gleichungen.verhaeltnis', {
    merk: 'Nimm oben mit derselben Zahl mal wie unten. Oder rechne beide Seiten mal die Zahl unter x.',
    clip: [
      ['Für 4 Gläser Limo brauchst du 3 Zitronen. Und für 12 Gläser?', tab(['Gläser', '4', '12'], ['Zitronen', '3', 'x'])],
      ['Pro Glas ist es immer gleich viel Zitrone. Darum gilt: x durch 12 ist 3 durch 4.', big('{x/12} = {3/4}')],
      ['Unten wird aus 4 eine 12. Das ist mal 3. Was machst du oben?', big(['{x/12} = {3/4}', '4 · [3] = 12']), { frage: ['auch mal 3', 'plus 8'], ok: 0 }],
      ['Auch mal 3. Dreimal so viele Gläser brauchen dreimal so viele Zitronen: 9.', tab(['Gläser', '4', '12'], ['Zitronen', '3', '9'])],
      ['Passt keine glatte Zahl? x wird durch 12 geteilt. Rechne beide Seiten mal 12.', big(['{x/12} = {3/4}', '[· 12]'])],
      ['x ist 3 mal 12 geteilt durch 4. Das sind wieder 9 Zitronen.', big(['x = {3/4} · 12', '= 36 : 4 = [9]'])]
    ],
    zeig: [
      ['Wir lösen {x/6} = {5/2}.', big('{x/6} = {5/2}')],
      ['x wird durch 6 geteilt. Das Gegenteil ist mal 6.', big(['{x/6} = {5/2}', '[· 6]'])],
      ['Rechne auf beiden Seiten mal 6. Links bleibt x, rechts steht {5/2} · 6 = 5 · 6 : 2.', big('x = 5 · 6 : 2')],
      ['5 · 6 = 30 und 30 : 2 = 15. Also x = 15.', big('x = 15')],
      ['Probe: 15 : 6 = 2,5 und 5 : 2 = 2,5. Also stimmt x = 15.', tab(['links', 'rechts'], ['2,5', '2,5'])]
    ],
    anders: [
      ['Auf 2 Becher Sirup kommen 5 Becher Wasser. Wie viel Wasser brauchst du für 6 Becher Sirup?', tab(['Sirup', '2', '6'], ['Wasser', '5', '…'])],
      ['Rechne erst herunter auf 1 Becher Sirup: 5 geteilt durch 2 sind 2,5 Becher Wasser.', tab(['Sirup', '2', '1'], ['Wasser', '5', '2,5'])],
      ['Dann hoch auf 6 Becher: 6 · 2,5 = 15 Becher Wasser. Das ist der Dreisatz, ganz ohne x.', tab(['Sirup', '2', '1', '6'], ['Wasser', '5', '2,5', '15'])]
    ],
    gen: [
      (s, r) => {
        let p, q; do { p = z(r, 1, 5 + s); q = z(r, 2, 6 + s); } while (ggt(p, q) > 1 || p === q); const f = s === 1 ? z(r, 2, 5) : z(r, 3, 8), g = s === 1 ? 1 : aus(r, [2, 3].filter(n => n !== f)), x = p * f, b = q * f, c = p * g, d = q * g, unten = s === 3 && r() < .6;
        if (unten) return zahl(`Löse {${x}/x} = {${c}/${d}}.`, b, '= x', 'x steht unten. Dreh beide Brüche um, dann steht x oben.', `Zwei gleiche Brüche bleiben gleich, wenn du beide umdrehst: {x/${x}} = {${d}/${c}}. Jetzt steht x oben. Rechne beide Seiten mal ${x}: x = ${d} · ${x} : ${c} = ${b}.`, big(`{${x}/x} = {${c}/${d}}`), { fallen: [[rund(c * x / d, 3), 'regel', 'x steht unten, nicht oben. Dreh beide Brüche um.'], [d + x - c, 'operation', `Von ${c} auf ${x} sind es plus ${x - c}. Gleich bleibt ein Verhältnis aber mit mal, nicht mit plus.`]], schritte: [['Dreh um. Was steht rechts jetzt oben?', d], [`Was ist ${d} · ${x}?`, d * x], [`Teile durch ${c}. Wie groß ist x?`, b]] });
        return zahl(`Löse {x/${b}} = {${c}/${d}}.`, x, '= x', s === 1 ? `Wie kommst du unten von ${d} auf ${b}? Mach oben dasselbe.` : `Rechne beide Seiten mal ${b}.`, s === 1 ? `Unten wird aus ${d} eine ${b}. Das ist mal ${f}. Der Bruch bleibt nur gleich, wenn du oben auch mal ${f} rechnest: ${c} · ${f} = ${x}.` : `x wird durch ${b} geteilt. Das Gegenteil ist mal ${b}, auf beiden Seiten: x = {${c}/${d}} · ${b} = ${c} · ${b} : ${d} = ${x}.`, big(`{x/${b}} = {${c}/${d}}`), { fallen: [[c + b - d, 'operation', `Von ${d} auf ${b} sind es plus ${b - d}. Gleich bleibt ein Verhältnis aber mit mal, nicht mit plus.`], [c, 'regel', 'Unten hat sich die Zahl geändert. Dann muss sich auch oben etwas ändern.'], [rund(b * d / c, 3), 'operation', 'Oben und unten sind vertauscht. Nimm beide Seiten mal die Zahl unter x.']], schritte: s === 1 ? [[`Mit welcher Zahl wird aus ${d} eine ${b}?`, f], [`Oben genauso: Was ist ${c} · ${f}?`, x]] : [[`Was ist ${c} · ${b}?`, c * b], [`Teile durch ${d}. Wie groß ist x?`, x]] });
      },
      (s, r) => {
        if (s === 1) { const a = 1, b = z(r, 2, 6), n = z(r, 2, 9); return zahl(`Für Saftschorle nimmst du auf ${a} Glas Saft ${b} Gläser Wasser. Wie viel Wasser brauchst du für ${n} Gläser Saft?`, n * b, 'Gläser', 'Das Verhältnis bleibt gleich. Wie viel mal so viel Saft ist es?', `Zu jedem Glas Saft gehören ${b} Gläser Wasser. Bei ${n} Gläsern Saft ist das ${n}-mal so viel: ${n} · ${b} = ${n * b} Gläser Wasser.`, tab(['Saft', '1', `${n}`], ['Wasser', `${b}`, '…']), { fallen: [[n + b - 1, 'operation', 'Zu jedem Glas Saft kommt wieder gleich viel Wasser. Das ist mal, nicht plus.'], [n + b, 'operation', 'Zu jedem Glas Saft kommt wieder gleich viel Wasser. Das ist mal, nicht plus.'], [n * (b + 1), 'ablesen', 'Das sind Saft und Wasser zusammen. Gefragt ist das Wasser.']] }); }
        if (s === 2) { const p = aus(r, [2, 4, 5]), e = 25 * z(r, 2, 5), n = z(r, 3, 12) + (r() < .5 ? 1 : 0), m = n === p ? n + 1 : n; return zahl(`Für ${p} Personen brauchst du ${p * e} g Nudeln. Wie viel Gramm brauchst du für ${m} Personen?`, m * e, 'g', 'Jede Person bekommt gleich viel. Wie viel Gramm sind das für eine Person?', `Pro Person ist es immer gleich viel: {x/${m}} = {${p * e}/${p}}, und das sind ${e} g. Rechne beide Seiten mal ${m}: x = ${e} · ${m} = ${m * e}. Du brauchst ${m * e} g.`, tab(['Personen', `${p}`, `${m}`], ['Nudeln', `${p * e} g`, 'x']), { fallen: [[p * e + m - p, 'operation', 'Jede Person braucht eine ganze Portion, nicht 1 g. Rechne mit mal und geteilt.'], [e, 'schritt', 'So viel braucht eine Person. Gefragt sind mehr.'], [p * e * m, 'schritt', `${p * e} g reichen schon für ${p} Personen. Rechne erst eine Person aus.`]], schritte: [['Wie viel Gramm braucht eine Person?', e], [`Wie viel brauchen ${m} Personen?`, m * e]] }); }
        let a, b; do { a = z(r, 2, 5); b = z(r, a + 1, 7); } while (ggt(a, b) > 1); const t = 5 * z(r, 1, 8), S = (a + b) * t, gr = r() < .5; return zahl(`Ada und Ben teilen ${S} € im Verhältnis ${a} : ${b}. Ada bekommt den ${a}er-Anteil. Wie viel bekommt ${gr ? 'Ben' : 'Ada'}?`, (gr ? b : a) * t, '€', 'Zähle alle Teile zusammen. Wie viel ist ein Teil wert?', `Das Verhältnis ${a} : ${b} heißt: Ada bekommt ${a} gleiche Teile, Ben ${b}. Das sind ${a + b} Teile. Ein Teil ist ${S} € : ${a + b} = ${t} €. ${gr ? 'Ben' : 'Ada'} bekommt ${gr ? b : a} · ${t} € = ${(gr ? b : a) * t} €.`, model(`${S} €`, `Ada: ${a}`, `Ben: ${b}`), { fallen: [[t, 'schritt', 'So viel ist ein Teil wert. Wie viele Teile sind es?'], [(gr ? a : b) * t, 'ablesen', `Das bekommt ${gr ? 'Ada' : 'Ben'}. Gefragt ist ${gr ? 'Ben' : 'Ada'}.`], [rund(S / (gr ? b : a), 3), 'regel', 'Teile durch alle Teile zusammen, nicht durch einen Anteil.'], [S / 2, 'begriff', 'Das wäre halb und halb. Die Anteile sind aber verschieden groß.']], schritte: [['Wie viele Teile sind es zusammen?', a + b], ['Wie viel Euro ist ein Teil wert?', t], [`Wie viel bekommt ${gr ? 'Ben' : 'Ada'}?`, (gr ? b : a) * t]] });
      }
    ]
  });

  // ---------- Lineare Funktionen ----------
  const ger = (m, b) => `y = ${T(m, b)}`, pkt = (x, y) => `(${mi(x)} | ${mi(y)})`, art = (type, q, hint, why, x) => Bau.T(type, q, hint, why, x);
  // Fenster von 0 bis X und 0 bis Y mit glatten Schritten auf den Achsen
  const rand = (X, Y) => { const s = v => [1, 2, 5, 10, 20, 25, 50, 100, 200, 500].find(k => v / k <= 6) || 1000, a = s(X), b = s(Y); return [0, Math.ceil(X / a) * a, 0, Math.ceil(Y / b) * b, a, b]; };
  Fertig('linear.wert', {
    merk: 'Setz die Zahl für x ein. Erst malnehmen, dann plus oder minus.',
    clip: [
      ['Eine Funktion ist eine Maschine. Zahl rein, Zahl raus!', { k: 'reihe', rows: ['rein', 'Maschine', 'raus'] }],
      ['Diese rechnet mal 3, dann plus 2. Rein geht x, heraus kommt y.', { k: 'reihe', rows: ['x', '· 3', '+ 2', 'y'] }],
      ['Kurz geschrieben: y = 3x + 2. Wirf eine 4 hinein. Was kommt heraus?', big(['y = 3x + 2', 'x = [4]']), { frage: ['14', '18'], ok: 0 }],
      ['3 mal 4 sind 12. Dann plus 2: 14. Wer zuerst 4 plus 2 rechnet, landet bei 18.', big(['y = 3 · [4] + 2', '= 12 + 2 = 14'])],
      ['Zu x = 4 gehört der Funktionswert y = 14. Als Punkt: 4 nach rechts, 14 hoch.', { ...ebene([0, 6, 0, 20, 1, 4], [lin(3, 2)], [[4, 14]]), zart: [[0, 0], [4, 0], [4, 14]] }],
      ['Jede Zahl gibt einen Punkt. Alle liegen auf einer Geraden.', ebene([0, 6, 0, 20, 1, 4], [lin(3, 2)], [[1, 5], [2, 8], [3, 11], [4, 14]])]
    ],
    zeig: [
      ['Wie groß ist y = −2x + 9 bei x = 3?', big('y = −2x + 9')],
      ['Setz 3 für x ein: −2 · 3 + 9.', big('y = −2 · [3] + 9')],
      ['Mal kommt zuerst: −2 · 3 = −6.', big('y = −6 + 9')],
      ['−6 + 9 = 3. Der Punkt (3 | 3) liegt auf der Geraden.', ebene([0, 6, 0, 10, 1, 2], [lin(-2, 9)], [[3, 3, '(3 | 3)']])]
    ],
    anders: [
      ['Wie groß ist y = −2x + 9 bei x = 3? Fang bei x = 0 an: Dort ist y = 9.', tab(['x', '0', '1', '2', '3'], ['y', '9', '…', '…', '…'])],
      ['Vor dem x steht −2. Mit jedem Schritt nach rechts wird y um 2 kleiner.', tab(['x', '0', '1', '2', '3'], ['y', '9', '7', '5', '…'])],
      ['Noch ein Schritt, und du bist bei x = 3 und y = 3. Das geht ganz ohne Einsetzen.', tab(['x', '0', '1', '2', '3'], ['y', '9', '7', '5', '3'])]
    ],
    gen: [
      (s, r) => {
        const m = z(r, 2, 4 + s) * (s > 1 && r() < .5 ? -1 : 1), b = z(r, 1, 9) * (s > 1 && r() < .5 ? -1 : 1), x = z(r, 2, 6 + s) * (s === 3 && r() < .6 ? -1 : 1), y = m * x + b;
        return zahl(`Wie groß ist y bei x = ${mi(x)}?`, y, '= y', 'Setz die Zahl für x ein. Rechne zuerst das Mal.', `Die Funktion rechnet mit x zuerst mal ${kl(m)}, dann ${b > 0 ? 'plus' : 'minus'} ${Math.abs(b)}. Für x = ${mi(x)}: y = ${mi(m)} · ${kl(x)}${pl(b)}${m < 0 && x < 0 ? '. Minus mal minus ergibt plus, also' : m < 0 ? '. Minus mal plus ergibt minus, also' : x < 0 ? '. Plus mal minus ergibt minus, also' : ' ='} ${mi(m * x)}${pl(b)} = ${mi(y)}.`, big([ger(m, b), `x = ${mi(x)}`]), { sign: s > 1, fallen: [[m * (x + b), 'vorrang', 'Punkt vor Strich: Rechne zuerst das Mal.'], [m + x + b, 'operation', `${mi(m)}x heißt ${mi(m)} mal x, nicht plus x.`], [-m * x + b, 'vorzeichen', 'Schau auf die Vorzeichen beim Malnehmen.'], [m * x - b, 'vorzeichen', `Schau auf das Rechenzeichen vor der ${Math.abs(b)}.`]], schritte: [[`Was ist ${mi(m)} · ${kl(x)}?`, m * x], [`Und jetzt noch ${b > 0 ? 'plus' : 'minus'} ${Math.abs(b)}?`, y]] });
      },
      (s, r) => {
        const m = s === 3 ? aus(r, [.5, 1.5, -.5, -1.5, 2.5]) : z(r, 2, 5) * (s === 2 && r() < .6 ? -1 : 1), b = z(r, 1, 8), k = s === 3 ? 2 : 1, xs = s === 1 ? [0, 1, 2, 3] : s === 2 ? [0, 2, 4, 5] : [-2, 0, 2, 6], l = s === 1 ? [2, 3] : [1, 2, 3], Y = xs.map(x => m * x + b);
        return art('tabelle', `Fülle die Tabelle zu ${ger(m, b)} aus.`, 'Setz jede Zahl von oben für x ein.', `Jede Zahl oben ist ein x. Die Funktion macht daraus y: erst mal ${kl(m)}, dann plus ${b}. Zum Beispiel x = ${xs[2]}: ${mi(m)} · ${xs[2]} + ${b} = ${mi(m * xs[2])} + ${b} = ${mi(Y[2])}.`, { rows: [['x', ...xs.map(mi)], ['y', ...Y.map((y, i) => l.includes(i) || (k === 2 && i === 0) ? `?${y}` : mi(y))]] });
      },
      (s, r) => {
        const m = z(r, 2, 4 + s) * (s === 3 && r() < .5 ? -1 : 1), b = z(r, 1, 9), x = z(r, 2, 6 + s), y = m * x + b;
        return zahl(`Bei welchem x ist y = ${mi(y)}?`, x, '= x', `Schreib ${mi(y)} für y. Dann löst du eine Gleichung.`, `Jetzt ist y bekannt und x gesucht. Schreib ${mi(y)} für y: ${mi(y)} = ${T(m, b)}. Beide Seiten minus ${b}: ${ax(m)} = ${mi(m * x)}. Dann beide durch ${kl(m)}: x = ${x}.`, big([ger(m, b), `y = ${mi(y)}`]), { sign: s === 3, fallen: [[m * y + b, 'begriff', `${mi(y)} ist schon das Ergebnis y. Du suchst das x davor.`], [m * x, 'schritt', `Das ist ${ax(m)}. Teile noch durch ${mi(m)}.`], [rund((y + b) / m, 3), 'vorzeichen', `Vor der ${b} steht ein Plus. Mach das Gegenteil.`]], schritte: [[`Zieh von ${mi(y)} die ${b} ab. Was bleibt?`, m * x], [`Teile durch ${mi(m)}. Wie groß ist x?`, x]] });
      }
    ]
  });
  Fertig('linear.steigung', {
    merk: 'Geh von Punkt zu Punkt: hoch geteilt durch rechts. Abwärts heißt minus.',
    clip: [
      ['Wie steil ist eine Gerade? Das sagt eine Zahl: die Steigung.', ebene([0, 6, 0, 8], [lin(2, 1)])],
      ['Geh einen Schritt nach rechts. Hier geht es dabei 2 hoch. Die Steigung ist 2.', { ...ebene([0, 6, 0, 8], [lin(2, 1)], [[1, 3], [2, 5]]), poly: [[1, 3], [2, 3], [2, 5]] }],
      ['Du darfst auch weiter gehen: 2 nach rechts, dann geht es 4 hoch.', { ...ebene([0, 6, 0, 8], [lin(2, 1)], [[1, 3], [3, 7]]), poly: [[1, 3], [3, 3], [3, 7]] }],
      ['Wie viel ist das pro Schritt nach rechts? Was rechnest du?', big(['rechts: 2', 'hoch: 4']), { frage: ['4 : 2', '2 : 4'], ok: 0 }],
      ['4 geteilt durch 2 ist wieder 2. Die Steigung m ist hoch geteilt durch rechts.', big(['hoch : rechts', 'm = 4 : 2 = [2]'])],
      ['Bergab zählt hoch als minus: 3 nach rechts, 3 nach unten. −3 : 3 = −1.', { ...ebene([0, 6, 0, 8], [lin(-1, 7, 'pink')], [[1, 6], [4, 3]]), poly: [[1, 6], [4, 6], [4, 3]] }]
    ],
    zeig: [
      ['Wie groß ist die Steigung dieser Geraden?', ebene(P5, [lin(.5, 1)])],
      ['Such zwei Punkte auf Kreuzungen, zum Beispiel (0 | 1) und (4 | 3).', ebene(P5, [lin(.5, 1)], [[0, 1], [4, 3]])],
      ['Vom ersten zum zweiten: 4 nach rechts und 2 nach oben.', { ...ebene(P5, [lin(.5, 1)], [[0, 1], [4, 3]]), poly: [[0, 1], [4, 1], [4, 3]] }],
      ['Hoch geteilt durch rechts: 2 : 4 = 0,5. Die Steigung ist 0,5.', big('2 : 4 = 0,5')]
    ],
    anders: [
      ['Auf einem Straßenschild steht 12 %. Auch das ist eine Steigung.', big('12 %')],
      ['Es bedeutet: Auf 100 m nach rechts geht es 12 m nach oben.', dreh(9, 2, 9, { g: '100 m', h: '12 m' })],
      ['Hoch geteilt durch rechts: 12 : 100 = 0,12. Das sind 12 Hundertstel, also 12 %.', big(['12 : 100 = 0,12', '0,12 = [12 %]'])]
    ],
    gen: [
      (s, r) => {
        let q, p, x, y; do { q = s === 1 ? 1 : z(r, 2, s === 2 ? 3 : 4); p = z(r, 1, s === 1 ? 4 : 5) * (s > 1 && r() < .5 ? -1 : 1); x = z(r, -4, 4 - q); y = z(r, -4, 4); } while (Math.abs(y + p) > 4 || ggt(Math.abs(p), q) > 1 && s === 3);
        const m = p / q, H = Math.abs(p), g = ggt(H, q), f = q / g > 1;
        return zahl(`Wie groß ist die Steigung dieser Geraden?${f ? (q / g === 3 ? ' Schreibe einen Bruch.' : ' Schreibe einen Bruch oder eine Dezimalzahl.') : ''}`, m, '', 'Geh vom linken zum rechten Punkt. Wie weit nach rechts, wie weit hoch oder runter?', `Steigung heißt: hoch geteilt durch rechts. Von Punkt zu Punkt geht es ${q} nach rechts und ${H} nach ${p > 0 ? 'oben' : 'unten'}.${p < 0 ? ' Nach unten zählt als minus.' : ''} Also ${mi(p)} : ${q} = ${p < 0 ? '−' : ''}${br(H, q)}.`, ebene(P5, [lin(m, y - m * x)], [[x, y], [x + q, y + p]]), { sign: true, frac: f, ...(f ? { show: `${p < 0 ? '−' : ''}${brT(H, q)}` } : {}), fallen: [[-m, 'vorzeichen', `Von links nach rechts geht es ${p > 0 ? 'bergauf' : 'bergab'}. Welches Vorzeichen passt?`], ...(q > 1 ? [[p, 'schritt', `Das gilt für ${q} Schritte nach rechts. Wie viel ist es pro Schritt?`]] : []), ...(H !== q ? [[q / p, 'formel', 'Hoch und rechts sind vertauscht. Hoch kommt zuerst.']] : [])], schritte: [['Wie weit gehst du nach rechts?', q], [`Wie weit geht es dabei ${p > 0 ? 'nach oben' : 'nach unten'}?`, H], [`Teile. ${p > 0 ? 'Es geht bergauf.' : 'Es geht bergab, also mit Minus.'} Wie groß ist m?`, m]] });
      },
      (s, r) => {
        const L = 100 * z(r, 1, 5), p = s === 1 ? z(r, 3, 12) : z(r, 5, 25), H = rund(L * p / 100);
        if (s < 3) return zahl(`Eine Straße steigt auf ${L} m nach rechts um ${H} m an. Wie groß ist die Steigung in Prozent?`, p, '%', 'Prozent heißt: Wie viel Meter hoch pro 100 m nach rechts?', `Steigung ist hoch geteilt durch rechts: ${H} : ${L} = ${de(p / 100)}. Das sind ${p} Hundertstel, also ${p} %. Pro 100 m geht es ${p} m hoch.`, dreh(9, 2, 9, {}), { fallen: [[H, 'schritt', L > 100 ? `Das gilt für ${L} m. Wie viel ist es pro 100 m?` : 'Rechne hoch geteilt durch rechts.'], [rund(p / 100), 'einheit', 'Als Dezimalzahl ist das gut. Gefragt sind Prozent.'], [rund(L / H, 3), 'formel', 'Hoch und rechts sind vertauscht. Hoch kommt zuerst.']] });
        return zahl(`Auf einem Schild steht ${p} % Steigung. Wie viele Meter geht es auf ${L} m nach rechts hinauf?`, H, 'm', `${p} % heißt: ${p} m hoch pro 100 m nach rechts.`, L === 100 ? `Pro 100 m nach rechts geht es ${p} m hinauf. Die Strecke ist genau 100 m lang. Also geht es ${de(H)} m hinauf.` : `Pro 100 m nach rechts geht es ${p} m hinauf. ${L} m sind ${L / 100}-mal so lang. Also ${L / 100} · ${p} m = ${de(H)} m. Es geht ${de(H)} m hinauf.`, dreh(9, 2, 9, {}), { fallen: [[p, 'schritt', L > 100 ? `Das sind die Meter pro 100 m. Die Strecke ist länger.` : 'Rechne Prozent von der Strecke.'], [L * p, 'einheit', 'Prozent heißt Hundertstel. Teile noch durch 100.']] });
      },
      (s, r) => {
        const H = [.5, 1, 2, 3], m = aus(r, H) * (s > 1 && r() < .6 ? -1 : 1), b = m > 0 ? z(r, -3, 0) : z(r, 0, 3), o = Math.abs(m) === 1 ? 2 * m : 1 / m, S = v => `m = ${mi(rund(v, 2))}`, d = Math.abs(m) === 3 ? m / 3 : o, W = `Pro Schritt nach rechts geht es ${de(Math.abs(m))} ${m > 0 ? 'hoch' : 'runter'}.`;
        return wahl(r, 'Welche Steigung hat diese Gerade?', S(m), [[S(-m), 'vorzeichen', 'Schau von links nach rechts. Geht es bergauf oder bergab?'], [S(d), 'ablesen', 'Geh genau 1 Schritt nach rechts. Wie weit musst du hoch oder runter?']], 'Geh 1 Schritt nach rechts. Wie weit musst du dann hoch oder runter?', `${Math.abs(m) === .5 ? `Auf 2 Schritte nach rechts geht es 1 ${m > 0 ? 'hoch' : 'runter'}. Hoch geteilt durch rechts: 1 : 2 = 0,5.` : `Auf 1 Schritt nach rechts geht es ${Math.abs(m)} ${m > 0 ? 'hoch' : 'runter'}. Hoch geteilt durch rechts: ${Math.abs(m)} : 1 = ${Math.abs(m)}.`}${m < 0 ? ' Bergab zählt als minus.' : ''} Also ${S(m)}.`, ebene(P5, [lin(m, b)]));
      }
    ]
  });
  Fertig('linear.achse', {
    merk: 'Such die Stelle x = 0. Dort startet die Gerade auf der y-Achse.',
    clip: [
      ['Wo startet diese Gerade?', ebene([-1, 6, -1, 8], [lin(1, 3)])],
      ['Schau auf die senkrechte Achse. Dort ist x gleich 0.', ebene([-1, 6, -1, 8], [lin(1, 3)], [[0, 3]])],
      ['Die Gerade trifft sie bei 3. Diese Zahl heißt b, der y-Achsenabschnitt.', big(['b = [3]', 'y-Achsenabschnitt'])],
      ['Neue Gerade: y = 2x + 5. Wo startet sie?', big('y = 2x + 5'), { frage: ['bei 2', 'bei 5'], ok: 1 }],
      ['Bei 5! Setz 0 für x ein, dann bleibt die 5 übrig.', big('2 · 0 + [5] = 5')],
      ['Beim Taxi ist das der Grundpreis: Du zahlst ihn schon bei 0 km.', dial('prop', { k: 2, fix: 5, a: 'km' }, 6, 0)],
      ['Merk dir: Der Start b ist die Zahl ohne x. Die Zahl vor dem x ist die Steigung.', big(['y = 2x + [5]', 'Start b = 5'])]
    ],
    zeig: [
      ['Wo schneidet y = 2x − 3 die y-Achse?', big('y = 2x − 3')],
      ['Auf der y-Achse ist x = 0. Setz 0 ein.', big('y = 2 · [0] − 3')],
      ['2 · 0 = 0, es bleibt −3.', big('y = −3')],
      ['Die Gerade startet bei −3. Der Punkt heißt (0 | −3).', ebene(P5, [lin(2, -3)], [[0, -3, '(0 | −3)']])]
    ],
    anders: [
      ['Denk an ein Taxi: 4 € beim Einsteigen, dann 2 € pro Kilometer.', tab(['km', '0', '1', '2'], ['€', '4', '6', '8'])],
      ['Bei 0 km zahlst du genau die 4 €. Das ist der Start.', dial('prop', { k: 2, fix: 4, a: 'km' }, 0)],
      ['In y = 2x + 4 steht der Start hinten ohne x.', big('y = 2x + [4]')]
    ],
    gen: [
      (s, r) => {
        const m = s === 1 ? aus(r, [1, 2, -1]) : aus(r, [.5, -.5, 2, -2, 3, -1]), b = z(r, 1, 4) * (s > 1 && r() < .6 ? -1 : 1), x0 = rund(-b / m, 2), ganz = Number.isInteger(x0) && x0 !== b;
        return zahl('Bei welcher Zahl schneidet die Gerade die y-Achse?', b, '= b', 'Die y-Achse ist die senkrechte Achse. Lies dort ab.', `Auf der y-Achse ist x = 0. Die Gerade trifft die Achse ${b > 0 ? 'über' : 'unter'} der 0, bei ${mi(b)}. Dort startet sie. Also b = ${mi(b)}.`, ebene(P5, [lin(m, b)]), { sign: true, fallen: [...(ganz ? [[x0, 'ablesen', 'Das ist die waagerechte Achse. Gesucht ist die senkrechte.']] : []), [-b, 'vorzeichen', 'Liegt der Punkt über oder unter der 0?'], [m, 'begriff', 'So steil ist die Gerade. Gefragt ist, wo sie startet.']] });
      },
      (s, r) => {
        const m = z(r, 2, 9) * (r() < .4 ? -1 : 1), b = z(r, 1, 12) * (r() < .5 ? -1 : 1), dreht = s > 1 && r() < .5;
        if (s < 3) return zahl(`Wo schneidet y = ${dreht ? `${mi(b)}${m > 0 ? ' + ' : ' − '}${Math.abs(m)}x` : T(m, b)} die y-Achse?`, b, '= b', 'Auf der y-Achse ist x = 0. Setz 0 für x ein.', `Die y-Achse liegt bei x = 0. Mit 0 fällt der Teil mit x weg: ${mi(m)} · 0 = 0. Übrig bleibt die Zahl ohne x. Also b = ${mi(b)}.`, big(dreht ? `y = ${mi(b)}${m > 0 ? ' + ' : ' − '}${Math.abs(m)}x` : ger(m, b)), { sign: true, fallen: [[m, 'begriff', 'Das ist die Zahl vor dem x, also die Steigung. Gesucht ist der Start.'], [-b, 'vorzeichen', 'Das Rechenzeichen davor gehört zur Zahl dazu.'], [m + b, 'rechnen', 'Das ist y bei x = 1. Auf der y-Achse ist x aber 0.']] });
        const k = z(r, 2, 4) * (r() < .5 ? -1 : 1), x = z(r, 2, 5), y = k * x + b; return zahl(`Eine Gerade hat die Steigung ${mi(k)} und geht durch ${pkt(x, y)}. Wo schneidet sie die y-Achse?`, b, '= b', `Setz den Punkt in y = ${ax(k)} + b ein.`, `Der Punkt liegt auf der Geraden. Also passt er in die Gleichung: ${mi(y)} = ${mi(k)} · ${x} + b = ${mi(k * x)} + b. Beide Seiten ${k > 0 ? 'minus' : 'plus'} ${Math.abs(k * x)}: b = ${mi(b)}.`, big([`y = ${ax(k)} + b`, pkt(x, y)]), { sign: true, fallen: [[y, 'ablesen', `Das ist y bei x = ${x}. Geh noch ${x} Schritte zurück bis x = 0.`], [y + k * x, 'vorzeichen', 'Du gehst zurück zur Achse. Nimm das Gegenteil.'], [y - k, 'schritt', `Das ist ein Schritt zurück. Bis zur Achse sind es ${x}.`]], schritte: [[`Was ist ${mi(k)} · ${x}?`, k * x], [`${mi(y)} = ${mi(k * x)} + b. Wie groß ist b?`, b]] });
      },
      (s, r) => {
        const m = z(r, 2, 5), b = z(r, 2, 9) * (s === 1 ? 1 : 5), w = s < 3 ? z(r, 2, 4) : z(r, 3, 6), y = b + m * w;
        if (s < 3) { const xs = [1, 2, 3]; return zahl('Die Tabelle gehört zu einer Geraden. Wie groß ist y bei x = 0?', b, '= y', 'Um wie viel wächst y pro Schritt? Geh einen Schritt zurück.', `Von x = 1 zu x = 2 wächst y um ${m}. Bei einer Geraden ist jeder Schritt gleich groß. Geh von x = 1 einen Schritt zurück: ${b + m} − ${m} = ${b}.`, tab(['x', '0', ...xs.map(String)], ['y', '…', ...xs.map(x => `${b + m * x}`)]), { fallen: [[m, 'begriff', 'So viel kommt pro Schritt dazu. Gefragt ist der Wert bei 0.'], [b + m, 'ablesen', 'Das steht bei x = 1. Geh noch einen Schritt zurück.'], [0, 'begriff', 'Nicht jede Gerade geht durch den Ursprung. Geh einen Schritt zurück.']], schritte: [['Wie viel kommt pro Schritt dazu?', m], ['Geh von x = 1 einen Schritt zurück. Wie groß ist y?', b]] }); }
        return zahl(`Eine Pflanze wächst jede Woche ${m} cm. Nach ${w} Wochen ist sie ${y} cm hoch. Wie hoch war sie am Anfang?`, b, 'cm', 'Geh die Wochen zurück bis 0.', `In ${w} Wochen kamen ${w} · ${m} = ${w * m} cm dazu. Zieh das ab, dann bist du bei Woche 0: ${y} − ${w * m} = ${b}. Am Anfang war sie ${b} cm hoch.`, tab(['Woche', '0', `${w}`], ['cm', '…', `${y}`]), { fallen: [[y - m, 'schritt', `Das ist eine Woche zurück. Es waren ${w}.`], [w * m, 'schritt', 'So viel ist sie gewachsen. Wie hoch war sie davor?'], [y + w * m, 'operation', 'Am Anfang war sie kleiner. Rechne zurück.']], schritte: [[`Wie viele cm kamen in ${w} Wochen dazu?`, w * m], ['Wie hoch war sie am Anfang?', b]] });
      }
    ]
  });
  Fertig('linear.gleichung', {
    merk: 'Lies Start b und Steigung m ab. Die Steigung kommt vor das x, der Start dahinter: y = m · x + b.',
    clip: [
      ['Zu jeder Geraden gehört eine Gleichung. Du liest sie ab.', ebene(P5, [lin(2, -1)])],
      ['Erst der Start auf der y-Achse: Hier ist es −1. Das ist b.', ebene(P5, [lin(2, -1)], [[0, -1]])],
      ['Dann die Steigung: 1 Schritt nach rechts, 2 hoch. Das ist m.', { ...ebene(P5, [lin(2, -1)], [[0, -1], [1, 1]]), poly: [[0, -1], [1, -1], [1, 1]] }],
      ['Jeder Schritt nach rechts bringt 2 dazu. Nach x Schritten sind das 2 mal x.', tab(['x', '0', '1', '2', '3'], ['y', '−1', '1', '3', '5'])],
      ['Das kommt zum Start −1 dazu. Wie heißt also die Gleichung?', big(['Start: −1', 'pro Schritt: + 2']), { frage: ['y = 2x − 1', 'y = −1x + 2'], ok: 0 }],
      ['y = 2x − 1. Die Steigung steht vor dem x, der Start steht dahinter.', big('y = [2]x [− 1]')],
      ['Allgemein schreibt man: y = m mal x plus b.', big(['y = m · x + b', '[m] Steigung', '[b] Start'])]
    ],
    zeig: [
      ['Wie heißt die Gleichung dieser Geraden?', ebene(P5, [lin(-1, 3)])],
      ['Start: Die Gerade schneidet die y-Achse bei 3. Also b = 3.', ebene(P5, [lin(-1, 3)], [[0, 3]])],
      ['1 nach rechts, 1 nach unten. Also m = −1.', { ...ebene(P5, [lin(-1, 3)], [[0, 3], [1, 2]]), poly: [[0, 3], [1, 3], [1, 2]] }],
      ['Setz ein in y = m · x + b: y = −1 · x + 3. Kurz schreibt man y = −x + 3.', big(['y = −1 · x + 3', 'y = −x + 3'])]
    ],
    anders: [
      ['Zu einer Geraden gehört diese Tabelle. Wie heißt die Gleichung?', tab(['x', '0', '1', '2', '3'], ['y', '3', '2', '1', '0'])],
      ['Unter der 0 steht 3. Das ist der Start, die Zahl am Ende.', big('y = … + [3]')],
      ['Mit jedem Schritt wird y um 1 kleiner. Die Steigung ist −1, also y = −x + 3.', big('y = [−x] + 3')]
    ],
    gen: [
      (s, r) => {
        let m, b; do { m = (s === 3 ? aus(r, [.5, 1.5, 2, 1, 3]) : z(r, 1, 3)) * (s > 1 && r() < .5 ? -1 : 1); b = z(r, 1, 4) * (s > 1 && r() < .5 ? -1 : 1); } while (m === b);
        const f = r() < .5 ? [ger(-m, b), 'vorzeichen', 'Schau von links nach rechts. Geht es bergauf oder bergab?'] : [ger(m, -b), 'vorzeichen', 'Schau noch einmal, wo die Gerade die y-Achse trifft.'];
        return wahl(r, 'Welche Gleichung gehört zu dieser Geraden?', ger(m, b), [[ger(b, m), 'begriff', 'Start und Steigung sind vertauscht. Vor dem x steht die Steigung.'], f], 'Lies zuerst ab, wo die Gerade die y-Achse trifft.', `Die Gerade trifft die y-Achse bei ${mi(b)}. Das ist der Start b. Pro Schritt nach rechts geht es ${de(Math.abs(m))} ${m > 0 ? 'hoch' : 'runter'}. Also m = ${mi(m)}. m kommt vor das x, b dahinter: ${ger(m, b)}.${m === 1 ? ' Statt 1x schreibt man nur x.' : m === -1 ? ' Statt −1x schreibt man −x.' : ''}`, ebene(P5, [lin(m, b)], [[0, b]]));
      },
      (s, r) => { let m, b; do { m = s === 3 ? aus(r, [.5, -.5, 1.5, -1.5, -2]) : aus(r, s === 1 ? [1, 2] : [-1, -2, 3, 2]); b = z(r, s === 1 ? 0 : -3, 3); } while (Math.abs(b + m) > 5); return art('gerade', `Ziehe die Gerade zu ${ger(m, b)}.`, `Starte auf der y-Achse bei ${mi(b)}. Geh dann nach rechts und ${m > 0 ? 'nach oben' : 'nach unten'}.`, `${b ? `Die Zahl ohne x ist der Start: Die Gerade trifft die y-Achse bei ${mi(b)}.` : 'Hinter dem x steht keine Zahl. Die Gerade startet also bei 0.'} ${Math.abs(m) === 1 ? (m > 0 ? 'Vor dem x steht keine Zahl, das heißt 1 mal x:' : 'Vor dem x steht nur ein Minus, das heißt −1 mal x:') : 'Die Zahl vor dem x ist die Steigung:'} Pro ${Math.abs(m) % 1 ? `2 Schritte nach rechts geht es ${Math.abs(2 * m)}` : `Schritt nach rechts geht es ${Math.abs(m)}`} nach ${m > 0 ? 'oben' : 'unten'}.`, { win: P5, goal: { m, b } }); },
      (s, r) => {
        const m = z(r, 2, 4 + s) * (s > 1 && r() < .5 ? -1 : 1), b = z(r, 1, 9) * (s > 1 && r() < .5 ? -1 : 1), x = z(r, 3, 6), steil = s === 1 || r() < .5, xs = [0, 1, 2];
        if (s < 3) return zahl(`Die Tabelle gehört zu y = m · x + b. Wie groß ist ${steil ? 'm' : 'b'}?`, steil ? m : b, `= ${steil ? 'm' : 'b'}`, steil ? 'm sagt, wie sich y pro Schritt ändert.' : 'b steht dort, wo x = 0 ist.', steil ? `Von x = 0 zu x = 1 ist es ein Schritt. Dabei geht y von ${mi(b)} auf ${mi(b + m)}. Das sind ${m > 0 ? `${m} mehr` : `${-m} weniger`}. Diese Änderung pro Schritt ist die Steigung: m = ${mi(m)}.` : `b ist der Start, also y bei x = 0. Dort fällt m · x weg, denn m · 0 = 0. Unter x = 0 steht ${mi(b)}. Also b = ${mi(b)}.`, tab(['x', ...xs.map(String)], ['y', ...xs.map(k => mi(b + m * k))]), { sign: true, fallen: [[steil ? b : m, 'begriff', steil ? 'Das ist der Wert bei x = 0, also b.' : 'So viel ändert sich pro Schritt. Das ist m.'], [steil ? -m : -b, 'vorzeichen', steil ? 'Wird y größer oder kleiner?' : 'Schau auf das Vorzeichen in der Tabelle.'], [b + m, 'ablesen', 'Das steht bei x = 1.']] });
        const y = m * x + b; return wahl(r, `Welche Gerade geht durch ${pkt(x, y)}?`, ger(m, b), [[ger(m, -b), 'vorzeichen', `Setz ${x} ein: ${mi(m)} · ${x}${pl(-b)} ist ${mi(m * x - b)}.`], [ger(-m, b), 'vorzeichen', `Setz ${x} ein: ${mi(-m)} · ${x}${pl(b)} ist ${mi(-m * x + b)}.`]], `Setz ${x} für x ein. Es muss ${mi(y)} herauskommen.`, `Ein Punkt liegt auf der Geraden, wenn beim Einsetzen sein y herauskommt. Setz ${x} für x ein: ${mi(m)} · ${x}${pl(b)} = ${mi(y)}. Das ist das y vom Punkt. Bei den anderen passt es nicht.`, big(`P ${pkt(x, y)}`));
      }
    ]
  });
  Fertig('linear.nullstelle', {
    merk: 'Setz y = 0 und löse nach x auf. Dort trifft die Gerade die x-Achse.',
    clip: [
      ['Wann ist die Kerze abgebrannt?', ebene([0, 12, 0, 24, 2, 4], [lin(-2, 20)])],
      ['Start bei 20 cm, jede Stunde 2 cm weniger. Das ist y = −2x + 20.', big(['y = −2x + 20', 'x: Stunden', 'y: Höhe'])],
      ['Abgebrannt heißt: Höhe 0. Was gilt dann?', ebene([0, 12, 0, 24, 2, 4], [lin(-2, 20)], [[0, 20]]), { frage: ['x = 0', 'y = 0'], ok: 1 }],
      ['y = 0, denn y ist die Höhe. Bei x = 0 fängt die Kerze erst an.', big(['x: Stunden', '[y]: Höhe = [0]'])],
      ['Schreib 0 für y: 0 = −2x + 20. Plus 2x auf beiden Seiten: 2x = 20.', big(['[0] = −2x + 20', '2x = 20', 'x = [10]'])],
      ['x ist 10. Nach 10 Stunden ist sie weg.', ebene([0, 12, 0, 24, 2, 4], [lin(-2, 20)], [[10, 0]])],
      ['Dort trifft die Gerade die x-Achse. Diese Stelle heißt Nullstelle.', ebene([0, 12, 0, 24, 2, 4], [lin(-2, 20)], [[10, 0, 'x = 10']])]
    ],
    zeig: [
      ['Wo ist die Nullstelle von y = 3x − 6?', big('y = 3x − 6')],
      ['Auf der x-Achse ist y = 0. Schreib 0 für y.', big('0 = 3x − 6')],
      ['Rechne auf beiden Seiten plus 6: 6 = 3x.', big('3x = 6')],
      ['Teile durch 3: x = 2. Die Gerade schneidet die x-Achse bei 2.', ebene(P5, [lin(3, -6)], [[2, 0]])]
    ],
    anders: [
      ['Wo ist die Nullstelle von y = 3x − 6? Lauf von der y-Achse los: Du startest bei −6.', tab(['x', '0', '1', '2'], ['y', '−6', '…', '…'])],
      ['Jeder Schritt bringt dich 3 nach oben. Nach dem ersten bist du bei −3.', tab(['x', '0', '1', '2'], ['y', '−6', '−3', '…'])],
      ['Nach 2 Schritten bist du bei 0. Also ist die Nullstelle 2.', tab(['x', '0', '1', '2'], ['y', '−6', '−3', '0'])]
    ],
    gen: [
      (s, r) => {
        const m = z(r, 2, 4 + s) * (s > 1 && r() < .5 ? -1 : 1), x = (s === 3 && Math.abs(m) !== 3 && Math.abs(m) !== 7 && Math.abs(m) !== 6 && m % 2 === 0 ? z(r, 1, 9) + .5 : z(r, 1, 5 + s)) * (s > 1 && r() < .5 ? -1 : 1), b = -m * x, w = r() < .5;
        return zahl(w ? `Bei welchem x schneidet ${ger(m, b)} die x-Achse?` : `Wo ist die Nullstelle von ${ger(m, b)}?`, x, '= x', 'Auf der x-Achse ist y = 0. Löse dann nach x auf.', `An der Nullstelle trifft die Gerade die x-Achse. Dort ist y = 0, also 0 = ${T(m, b)}. Rechne auf beiden Seiten ${b > 0 ? 'minus' : 'plus'} ${mi(Math.abs(b))}. Dann steht da ${mi(-b)} = ${ax(m)}. Teile beide durch ${kl(m)}: x = ${mi(x)}.`, big([ger(m, b), 'y = 0']), { sign: true, fallen: [[b, 'begriff', 'Das ist der Schnitt mit der y-Achse. Dort ist x = 0, nicht y.'], [-x, 'vorzeichen', `Bring die ${mi(Math.abs(b))} auf die andere Seite. Achte dabei auf das Vorzeichen.`], [-b, 'schritt', `Das ist ${ax(m)}. Teile noch durch ${mi(m)}.`], [-b - m, 'operation', `Zwischen ${mi(m)} und x steht ein Mal. Das Gegenteil ist geteilt.`]], schritte: [[`Setz y = 0. Wie viel ist dann ${ax(m)}?`, -b], [`Teile durch ${mi(m)}. Wie groß ist x?`, x]] });
      },
      (s, r) => {
        const m = s === 3 ? 5 * z(r, 2, 5) : z(r, 2, 3), x = z(r, 4, 6 + 2 * s), b = m * x, [q, e, h] = aus(r, s < 3 ? [[`Eine Kerze ist ${b} cm hoch. Jede Stunde brennen ${m} cm ab. Nach wie vielen Stunden ist sie weg?`, 'Stunden', 'Höhe']] : [[`Im Tank sind ${b} Liter. Pro Minute fließen ${m} Liter ab. Nach wie vielen Minuten ist er leer?`, 'Minuten', 'Füllung'], [`Ein Ballon schwebt in ${b} m Höhe. Pro Minute sinkt er um ${m} m. Nach wie vielen Minuten ist er am Boden?`, 'Minuten', 'Höhe']]);
        return zahl(q, x, e, `Schreib die ${h} als y = ${b} − ${m}x. Wann ist sie 0?`, `Die ${h} ist y = ${b} − ${m}x. Am Ende ist sie 0, also 0 = ${b} − ${m}x. Beide Seiten plus ${m}x: ${m}x = ${b}. Teile durch ${m}: x = ${x}. Es dauert ${x} ${e}.`, ebene(rand(x * 1.25, b * 1.1), [lin(-m, b)]), { fallen: [[b, 'begriff', 'Das ist der Wert am Anfang. Gesucht ist die Zeit bis 0.'], [b - m, 'operation', `Das ist der Wert nach 1 Schritt. Wie viele Schritte passen in ${b}?`], [b * m, 'operation', `Wie oft passt ${m} in ${b}? Das ist geteilt, nicht mal.`]] });
      },
      (s, r) => { const x = z(r, 1, 4) * (s > 1 && r() < .5 ? -1 : 1), m = aus(r, s === 3 ? [.5, -.5, 2, -2] : [1, -1, 2, -2].filter(k => k > 0 || s > 1)), b = -m * x; return zahl('Lies die Nullstelle ab. Bei welchem x ist y = 0?', x, '= x', 'Such die Stelle, an der die Gerade die waagerechte Achse trifft.', `Die x-Achse ist die waagerechte Achse. Überall auf ihr ist y = 0. Die Gerade trifft sie ${x > 0 ? 'rechts' : 'links'} von der 0, bei x = ${mi(x)}.`, ebene(P5, [lin(m, b)]), { sign: true, fallen: [...(Math.abs(b) <= 5 ? [[b, 'ablesen', 'Das ist die senkrechte Achse. Gesucht ist die waagerechte.']] : []), [-x, 'vorzeichen', 'Liegt der Punkt rechts oder links von der 0?']] }); }
    ]
  });
  Fertig('linear.zweipunkte', {
    merk: 'Erst die Steigung aus beiden Punkten, dann einen Punkt einsetzen für b.',
    clip: [
      ['Zwei Punkte, eine Gerade. Welche Gleichung hat sie?', ebene([0, 6, 0, 9], [], [[1, 2, 'P'], [3, 8, 'Q']])],
      ['P liegt bei (1 | 2), Q bei (3 | 8). Von P nach Q: 2 nach rechts, 6 nach oben.', { ...ebene([0, 6, 0, 9], [], [[1, 2, 'P'], [3, 8, 'Q']]), poly: [[1, 2], [3, 2], [3, 8]] }],
      ['6 geteilt durch 2 ist 3. Das ist die Steigung. Also y = 3x + b.', big(['m = 6 : 2 = 3', 'y = [3]x + b'])],
      ['Jetzt fehlt b. P liegt auf der Geraden: Setz x = 1 und y = 2 ein.', big(['y = 3x + b', '[2] = 3 · [1] + b'])],
      ['Da steht 2 = 3 + b. Wie groß ist b?', big('2 = 3 + b'), { frage: ['−1', '5'], ok: 0 }],
      ['Minus 3 auf beiden Seiten: b ist −1. Die Gerade heißt y = 3x − 1.', big(['2 − 3 = b', 'b = [−1]', 'y = 3x − 1'])],
      ['Probe mit Q: 3 mal 3 minus 1 ist 8. Q liegt auch darauf.', ebene([-1, 6, -2, 9], [lin(3, -1)], [[1, 2, 'P'], [3, 8, 'Q'], [0, -1]])]
    ],
    zeig: [
      ['Welche Gerade geht durch P (2 | 1) und Q (6 | 9)?', ebene([0, 8, 0, 10, 2, 2], [], [[2, 1, 'P'], [6, 9, 'Q']])],
      ['Steigung: Höhenunterschied durch Schritte nach rechts. (9 − 1) : (6 − 2) = 8 : 4 = 2.', big('m = 8 : 4 = 2')],
      ['Setz P in y = 2x + b ein: 1 = 2 · 2 + b.', big('1 = 4 + b')],
      ['Also b = −3. Die Gerade heißt y = 2x − 3.', big('y = 2x − 3')],
      ['Probe mit Q: 2 · 6 − 3 = 9. Das stimmt.', big('2 · 6 − 3 = 9')]
    ],
    anders: [
      ['Eine Gerade geht durch (2 | 1) und (6 | 9). Schreib beide in eine Tabelle und füll die Lücken.', tab(['x', '2', '3', '4', '5', '6'], ['y', '1', '…', '…', '…', '9'])],
      ['Von 1 bis 9 sind es 8, verteilt auf 4 Schritte. Jeder Schritt bringt 2.', tab(['x', '2', '3', '4', '5', '6'], ['y', '1', '3', '5', '7', '9'])],
      ['Geh nach links bis x = 0: 1, −1, −3. Der Start ist −3, also y = 2x − 3.', tab(['x', '0', '1', '2'], ['y', '−3', '−1', '1'])]
    ],
    gen: [
      (s, r) => {
        let m, x1, d, b; do { m = (s === 3 ? aus(r, [.5, 1.5, 2.5, 3, 4]) : z(r, 1, 3 + s)) * (s > 1 && r() < .5 ? -1 : 1); x1 = s === 3 ? z(r, -4, 2) : z(r, 1, 3); d = 2 * z(r, 1, s === 1 ? 1 : 2); b = s === 1 ? z(r, 0, 4) : z(r, -5, 6); } while (!Number.isInteger(m * x1 + b)); const x2 = x1 + d, y1 = m * x1 + b, y2 = m * x2 + b, D = y2 - y1;
        return zahl(`Eine Gerade geht durch P ${pkt(x1, y1)} und Q ${pkt(x2, y2)}. Wie groß ist ihre Steigung?`, m, '= m', 'Höhenunterschied geteilt durch Schritte nach rechts.', `Von P nach Q geht es ${mi(x2)} − ${kl(x1)} = ${d} nach rechts. Dabei ändert sich y um ${mi(y2)} − ${kl(y1)} = ${mi(D)}. Die Steigung ist hoch geteilt durch rechts: ${mi(D)} : ${d} = ${mi(m)}.`, s === 1 ? ebene(rand(x2 + 1, y2 + 1), [], [[x1, y1, 'P'], [x2, y2, 'Q']]) : tab(['x', mi(x1), mi(x2)], ['y', mi(y1), mi(y2)]), { sign: true, fallen: [[D, 'schritt', `So groß ist der Höhenunterschied. Teile noch durch die ${d} Schritte.`], [-m, 'vorzeichen', 'Wird y von P nach Q größer oder kleiner?'], [rund(d / D, 3), 'formel', 'Hoch und rechts sind vertauscht. Hoch kommt zuerst.']], schritte: [['Wie viele Schritte geht es von P nach Q nach rechts?', d], ['Um wie viel ändert sich y dabei?', D], ['Teile. Wie groß ist m?', m]] });
      },
      (s, r) => {
        const m = z(r, 2, 3 + s) * (s > 1 && r() < .5 ? -1 : 1), x1 = z(r, 1, 3), d = z(r, 2, 4), b = z(r, 1, 7) * (s > 1 && r() < .6 ? -1 : 1), x2 = x1 + d, y1 = m * x1 + b, y2 = m * x2 + b;
        return zahl(`Eine Gerade y = m · x + b geht durch P ${pkt(x1, y1)} und Q ${pkt(x2, y2)}. Wie groß ist b?`, b, '= b', 'Rechne zuerst die Steigung aus. Setz dann P ein.', `Zuerst die Steigung: ${d} nach rechts, und y ändert sich um ${mi(y2 - y1)}. Also m = ${mi(y2 - y1)} : ${d} = ${mi(m)}. P liegt auf der Geraden: ${mi(y1)} = ${mi(m)} · ${x1} + b = ${mi(m * x1)} + b. Also b = ${mi(b)}.`, tab(['x', '0', `${x1}`, `${x2}`], ['y', 'b', mi(y1), mi(y2)]), { sign: true, fallen: [[m, 'begriff', 'Das ist die Steigung m. Gesucht ist noch b.'], [y1, 'ablesen', `Das ist y bei x = ${x1}. b steht bei x = 0.`], [y1 + m * x1, 'vorzeichen', 'Du gehst zurück bis x = 0. Nimm das Gegenteil.']], schritte: [['Wie groß ist die Steigung m?', m], [`Was ist ${mi(m)} · ${x1}?`, m * x1], [`${mi(y1)} = ${mi(m * x1)} + b. Wie groß ist b?`, b]] });
      },
      (s, r) => {
        const m = z(r, 2, 3 + s) * (s > 1 && r() < .5 ? -1 : 1), b = z(r, 1, 6) * (r() < .5 ? -1 : 1), x1 = z(r, 1, 3), x2 = x1 + z(r, 1, 3), y1 = m * x1 + b, y2 = m * x2 + b;
        return wahl(r, `Welche Gerade geht durch ${pkt(x1, y1)} und ${pkt(x2, y2)}?`, ger(m, b), [[ger(m, -b), 'vorzeichen', `Setz ${x1} ein. Kommt wirklich ${mi(y1)} heraus?`], [ger(-m, y1 + m * x1), 'vorzeichen', `Der erste Punkt passt. Setz auch ${x2} ein.`]], 'Setz beide Punkte ein. Beide müssen passen.', `Setz die x-Werte ein: ${mi(m)} · ${x1}${pl(b)} = ${mi(y1)} und ${mi(m)} · ${x2}${pl(b)} = ${mi(y2)}. Beide Male kommt das y vom Punkt heraus. Bei den anderen Geraden passt höchstens ein Punkt.`, tab(['x', `${x1}`, `${x2}`], ['y', mi(y1), mi(y2)]));
      }
    ]
  });
  Fertig('linear.modell', {
    merk: 'Such zwei Zahlen im Text: den Start und das, was pro Schritt passiert.',
    clip: [
      ['Was kostet die Taxifahrt? Eine Gerade verrät es.', ebene([0, 10, 0, 30, 2, 5], [lin(2, 4)])],
      ['Dieses Taxi: 4 € beim Einsteigen, dann 2 € pro Kilometer.', dial('prop', { k: 2, fix: 4, a: 'km' }, 0, 3)],
      ['x sind die Kilometer, y ist der Preis. Welche Zahl gehört vor das x?', big('y = [?]x + …'), { frage: ['4 € Start', '2 € pro km'], ok: 1 }],
      ['Die 2! Denn die kommt mit jedem Kilometer dazu. Die 4 zahlst du einmal.', big('y = [2]x + 4')],
      ['10 Kilometer? 2 mal 10 plus 4 sind 24 €.', dial('prop', { k: 2, fix: 4, a: 'km' }, 3, 10)],
      ['Pro kommt vor das x, einmalig kommt nach hinten.', big(['[pro] …: m', '[einmal]: b'])]
    ],
    zeig: [
      ['Ein Tank hat 80 Liter. Pro Minute fließen 5 Liter ab. Wie viel ist nach 6 Minuten drin?', ebene([0, 18, 0, 90, 3, 15], [lin(-5, 80)])],
      ['Der Start ist 80. Pro Minute ändert sich die Menge um −5.', big(['Start: 80', 'pro Minute: −5'])],
      ['Die Gleichung heißt y = −5x + 80.', big('y = −5x + 80')],
      ['Setz 6 ein: −5 · 6 + 80 = 50. Es sind noch 50 Liter.', ebene([0, 18, 0, 90, 3, 15], [lin(-5, 80)], [[6, 50]])]
    ],
    anders: [
      ['Ein Tank hat 80 Liter. Pro Minute fließen 5 ab. Wie viel ist nach 6 Minuten drin? Schreib eine Tabelle.', tab(['Minute', '0', '1', '2', '3'], ['Liter', '80', '75', '70', '65'])],
      ['Nach 6 Minuten sind 6-mal 5 Liter weg. Das sind 30.', model('80', 'noch da', 30)],
      ['80 − 30 = 50 Liter. Die Gleichung y = −5x + 80 macht genau dasselbe.', model('80', 50, 30)]
    ],
    gen: [
      (s, r) => {
        const [m, b, q, e, was] = aus(r, [[z(r, 2, 3), z(r, 3, 6), 'Ein Taxi kostet # € Grundpreis und @ € pro Kilometer.', 'Kilometer', '€'], [z(r, 3, 9), z(r, 5, 15), 'Ein Leihrad kostet # € Gebühr und @ € pro Stunde.', 'Stunden', '€'], [z(r, 2, 6), z(r, 8, 25), 'Eine Pflanze ist # cm hoch und wächst @ cm pro Woche.', 'Wochen', 'cm']]), x = z(r, 4, 7 + 2 * s), y = m * x + b, Q = q.replace('#', b).replace('@', m), pic = ebene(rand(x * 1.3, y * 1.3), [lin(m, b)]);
        if (s === 1 || (s === 2 && r() < .5)) return zahl(`${Q} ${was === '€' ? `Was kosten ${x} ${e}?` : `Wie hoch ist sie nach ${x} Wochen?`}`, y, was, 'Was ist einmal da? Was kommt jedes Mal dazu?', `${b} ${was} sind der Start. Pro ${e.replace(/n$/, '')} kommen ${m} ${was} dazu. Also y = ${T(m, b)}. Für x = ${x}: ${m} · ${x} + ${b} = ${y} ${was}.`, big([`Start: ${b}`, `jedes Mal: ${m}`]), { fallen: [[m * x, 'schritt', `Das kommt dazu. Der Start mit ${b} ${was} fehlt noch.`], [b * x + m, 'begriff', 'Start und Zuwachs sind vertauscht. Was kommt jedes Mal dazu?'], [(m + b) * x, 'vorrang', `Der Start zählt einmal, nicht ${x}-mal.`]], schritte: [[`Was ist ${x} · ${m}?`, x * m], [`Rechne den Start dazu. Wie viel ${was} sind es?`, y]] });
        return zahl(`${Q} ${was === '€' ? `Du zahlst ${y} €. Wie viele ${e} waren es?` : `Nach wie vielen Wochen ist sie ${y} cm hoch?`}`, x, e, `Zieh zuerst den Start ab.`, `${b} ${was} sind der Start, pro ${e.replace(/n$/, '')} kommen ${m} dazu: ${y} = ${T(m, b)}. Zieh auf beiden Seiten den Start ab: ${m}x = ${m * x}. Teile durch ${m}: x = ${x} ${e}.`, pic, { fallen: [[m * x, 'schritt', `So viel kam dazu. Teile noch durch ${m}.`], [rund(y / m, 3), 'schritt', `Der Start mit ${b} ${was} ist noch dabei. Zieh ihn zuerst ab.`], [m * y + b, 'begriff', `${y} ist schon das Ergebnis. Rechne rückwärts.`]], schritte: [['Wie viel bleibt ohne den Start?', m * x], [`Teile durch ${m}. Wie viele ${e} sind es?`, x]] });
      },
      (s, r) => {
        const m = z(r, 2, 6), b = 10 * z(r, 2, 8), ab = s > 1 && r() < .6, [q, h] = ab ? aus(r, [[`Im Tank sind ${b} Liter. Pro Minute fließen ${m} Liter ab.`, 'Minuten'], [`Eine Kerze ist ${b} mm hoch. Pro Stunde brennen ${m} mm ab.`, 'Stunden']]) : aus(r, [[`In der Spardose sind ${b} €. Jede Woche kommen ${m} € dazu.`, 'Wochen'], [`Im Becken sind ${b} Liter. Pro Minute laufen ${m} Liter dazu.`, 'Minuten']]), M = ab ? -m : m;
        if (s < 3) return wahl(r, `${q} Welche Gleichung passt? x steht für die ${h}.`, ger(M, b), [[ger(ab ? -b : b, m), 'begriff', `Start und Änderung sind vertauscht. ${b} ist einmal da.`], [ger(-M, b), 'vorzeichen', ab ? 'Es wird weniger. Welches Vorzeichen passt?' : 'Es wird mehr. Welches Vorzeichen passt?']], 'Was ist am Anfang da? Was ändert sich pro Schritt?', `${b} sind einmal da, am Anfang. Das kommt nach hinten. Pro ${h.replace(/n$/, '')} ${ab ? `werden es ${m} weniger` : `kommen ${m} dazu`}. Das kommt ${ab ? 'mit Minus ' : ''}vor das x: ${ger(M, b)}.`, big([`Start: ${b}`, `pro Schritt: ${ab ? '−' : '+'} ${m}`]));
        return wahl(r, `${q} Dazu passt ${ger(M, b)}. Was bedeutet die ${mi(M)}?`, ab ? `Pro Schritt werden es ${m} weniger` : `Pro Schritt kommen ${m} dazu`, [[`Am Anfang sind es ${m}`, 'begriff', `Setz x = 0 ein. Dann bleibt ${b} übrig.`], [`Nach ${m} Schritten ist ${ab ? 'es zu Ende' : 'es voll'}`, 'begriff', 'Die Zahl vor dem x sagt, was in einem Schritt passiert.']], 'Die Zahl vor dem x heißt Steigung. Was macht sie pro Schritt?', `Die Zahl vor dem x wird mit x malgenommen. Sie wirkt also bei jedem Schritt neu: Pro ${h.replace(/n$/, '')} ${ab ? `werden es ${m} weniger` : `kommen ${m} dazu`}. Der Start ist die ${b}.`, big(ger(M, b)));
      },
      (s, r) => {
        const x = z(r, 3, 5 + 2 * s), c = z(r, 1, 2 + s), n = z(r, 1, 3), a = c + n, b = z(r, 1, 6), d = b + n * x, lang = r() < .5, X = lang ? x + z(r, 2, 4) : x - z(r, 1, 2), A = a * X + b, B = c * X + d;
        return s < 3 ? wahl(r, `Verleih Blau: ${b} € plus ${a} € pro Stunde. Verleih Pink: ${d} € plus ${c} € pro Stunde. Welcher ist bei ${X} Stunden günstiger?`.replace(' 1 Stunden', ' 1 Stunde'), A < B ? 'Verleih Blau' : 'Verleih Pink', [[A < B ? 'Verleih Pink' : 'Verleih Blau', 'rechnen', `Rechne für beide den Preis bei ${X} ${X === 1 ? 'Stunde' : 'Stunden'} aus. Vergleiche dann.`]], `Rechne für beide: Preis pro Stunde mal ${X}, dann plus Start.`, `Der Preis ist Stundenpreis mal Stunden, plus Start. Blau: ${a} · ${X} + ${b} = ${A} €. Pink: ${c} · ${X} + ${d} = ${B} €. ${A < B ? 'Blau' : 'Pink'} ist günstiger.`, tab(['', 'Start', 'pro Std.'], ['Blau', `${b} €`, `${a} €`], ['Pink', `${d} €`, `${c} €`]))
          : zahl(`Verleih Blau: ${b} € plus ${a} € pro Stunde. Verleih Pink: ${d} € plus ${c} € pro Stunde. Bei wie vielen Stunden kosten beide gleich viel?`, x, 'Stunden', 'Stell beide Gleichungen auf und setz sie gleich.', `Blau kostet ${T(a, b)}, Pink ${T(c, d)}. Gleich viel heißt: ${T(a, b)} = ${T(c, d)}. Nimm auf beiden Seiten ${ax(c)} und ${b} weg: ${ax(n)} = ${d - b}${n > 1 ? `. Also x = ${x}` : ''}. Das sind ${x} Stunden.`, ebene(rand(x * 1.4, (a * x + b) * 1.4), [lin(a, b), lin(c, d, 'pink')]), { fallen: [[d - b, 'schritt', 'So viel Euro liegen am Anfang dazwischen. Wie schnell holt Blau das auf?'], [rund((d - b) / (a + c), 3), 'vorzeichen', 'Beide werden pro Stunde teurer. Es zählt der Unterschied.'], [a * x + b, 'ablesen', 'Das ist der Preis an dieser Stelle. Gefragt sind die Stunden.']], schritte: [['Wie groß ist der Unterschied beim Start in €?', d - b], ['Um wie viel € schrumpft er pro Stunde?', n], ['Bei wie vielen Stunden ist er weg?', x]] });
      }
    ]
  });
  // Punktwolke, die um eine Gerade schwankt. Die Abweichungen heben sich auf.
  const wolke = (r, m, b) => { let e; do e = mische(r, [.6, -.6, .3, -.3, .5, -.5]); while (Math.abs(e.reduce((n, v, i) => n + v * (i - 2.5), 0)) > 1); return [.5, 1.5, 2.5, 3.5, 4.5, 5.5].map((x, i) => [x, r2(Math.max(.2, m * x + b + e[i]))]); };
  Fertig('linear.ausgleich', {
    merk: 'Leg die Gerade mitten durch die Wolke: ungefähr gleich viele Punkte oben und unten.',
    clip: [
      ['Eine Pflanze wächst. Wie hoch ist sie wohl in Woche 7?', tab(['Woche', '1', '2', '…', '6'], ['cm', '1,6', '2,1', '…', '5,8'])],
      ['Jeder Punkt ist ein Messwert. Sie liegen nicht genau auf einer Geraden.', ebene([0, 8, 0, 8], [], [[1, 1.6], [2, 2.1], [3, 3.6], [4, 3.9], [5, 5.4], [6, 5.8]])],
      ['Aber du siehst einen Trend: Es geht bergauf.', ebene([0, 8, 0, 8], [], [[1, 1.6], [2, 2.1], [3, 3.6], [4, 3.9], [5, 5.4], [6, 5.8]])],
      ['Leg eine Gerade durch die Punktwolke. Welche passt besser?', ebene([0, 8, 0, 8], [lin(.9, .6), lin(.9, 2.2, 'pink')], [[1, 1.6], [2, 2.1], [3, 3.6], [4, 3.9], [5, 5.4], [6, 5.8]]), { frage: ['die blaue', 'die pinke'], ok: 0 }],
      ['Die blaue. Sie liegt mittendrin: drei Punkte darüber, drei darunter.', ebene([0, 8, 0, 8], [lin(.9, .6)], [[1, 1.6], [2, 2.1], [3, 3.6], [4, 3.9], [5, 5.4], [6, 5.8]])],
      ['Über Pink liegt kein einziger Punkt. Sie ist zu hoch.', ebene([0, 8, 0, 8], [lin(.9, 2.2, 'pink')], [[1, 1.6], [2, 2.1], [3, 3.6], [4, 3.9], [5, 5.4], [6, 5.8]])],
      ['Sie heißt Ausgleichsgerade. Verlängere sie: Woche 7, etwa 7 cm.', { ...ebene([0, 8, 0, 8], [lin(.9, .6)], [[1, 1.6], [2, 2.1], [3, 3.6], [4, 3.9], [5, 5.4], [6, 5.8], [7, 6.9]]), zart: [[7, 0], [7, 6.9], [0, 6.9]] }]
    ],
    zeig: [
      ['Sechs Pflanzen, gemessen nach 1 bis 6 Wochen. Welche Gerade passt?', ebene([0, 7, 0, 7], [], [[1, 1.4], [2, 2.6], [3, 2.8], [4, 4.3], [5, 4.6], [6, 6]])],
      ['Leg ein Lineal so, dass ungefähr gleich viele Punkte darüber und darunter liegen.', ebene([0, 7, 0, 7], [lin(.9, .5)], [[1, 1.4], [2, 2.6], [3, 2.8], [4, 4.3], [5, 4.6], [6, 6]])],
      ['Lies die Gleichung ab: Start bei etwa 0,5 und pro Woche etwa 0,9 hoch.', big('y = 0,9x + 0,5')],
      ['Schätze für Woche 7: 0,9 · 7 + 0,5 = 6,8. Es ist eine Schätzung, kein sicherer Wert.', big('0,9 · 7 + 0,5 = 6,8')]
    ],
    anders: [
      ['Halte einen Faden über die Punkte. Stell dir vor: Jeder Punkt zieht am Faden.', ebene([0, 7, 0, 7], [lin(0, 3.6, 'pink')], [[1, 1.4], [2, 2.6], [3, 2.8], [4, 4.3], [5, 4.6], [6, 6]])],
      ['Links ziehen die Punkte nach unten, rechts nach oben. Der Faden dreht sich.', ebene([0, 7, 0, 7], [lin(.5, 1.9, 'pink')], [[1, 1.4], [2, 2.6], [3, 2.8], [4, 4.3], [5, 4.6], [6, 6]])],
      ['Er kommt zur Ruhe, wenn alle Abstände zusammen klein sind. Das ist die Ausgleichsgerade.', ebene([0, 7, 0, 7], [lin(.9, .5)], [[1, 1.4], [2, 2.6], [3, 2.8], [4, 4.3], [5, 4.6], [6, 6]])]
    ],
    gen: [
      (s, r) => {
        const auf = r() < .6, m = auf ? aus(r, [.7, .8, .9, 1]) : -aus(r, [.6, .7, .8]), b = auf ? .8 : 5.8, v = s === 1 ? 2.2 : 1.5;
        const c = m * 3 + b, h = auf ? (c + v + 3 * m > 8 ? -1 : 1) : -1, A = [[m, b], [m, b + h * v], [s === 3 ? m * .3 : -m, c - 3 * (s === 3 ? m * .3 : -m)]], N = i => `die ${['blaue', 'pinke', 'grüne'][i]} Gerade`, o = mische(r, [0, 1, 2]), C = ['blue', 'pink', 'green'];
        return wahl(r, 'Welche Gerade passt am besten zu den Punkten?', N(o[0]), [[N(o[1]), 'ablesen', 'Zähle die Punkte darüber und darunter. Auf beiden Seiten sollen etwa gleich viele sein.'], [N(o[2]), 'ablesen', s === 3 ? 'Schau auf den Anfang und das Ende der Wolke. Ist die Gerade so steil wie die Wolke?' : 'Schau auf den Trend: Geht die Wolke bergauf oder bergab?']], 'Die Gerade soll mitten durch die Wolke gehen und genauso steil sein.', `Die ${['blaue', 'pinke', 'grüne'][o[0]]} Gerade ist so steil wie die Wolke. Darüber und darunter liegen etwa gleich viele Punkte. Von den anderen liegt eine ganz daneben, die andere ist falsch geneigt.`, ebene([0, 6, 0, 8], A.map(([m, b], i) => lin(m, b, C[o[i]])), wolke(r, m, b)));
      },
      (s, r) => {
        const m = s === 1 ? z(r, 2, 5) : z(r, 11, 48) / 10, b = z(r, 5, 30), x = z(r, 7, 10 + 2 * s), y = rund(m * x + b), [q, e] = aus(r, [['Zu Messwerten einer Pflanze passt', 'cm'], ['Zu den Messwerten beim Erwärmen von Wasser passt', '°C']]);
        if (s < 3) return zahl(`${q} die Gerade y = ${T(m, b)}. Welchen Wert sagt sie für x = ${x} voraus?`, y, e, 'Setz x in die Gleichung ein.', `Die Gerade fasst die Messwerte zusammen. Für x = ${x} sagt sie: ${de(m)} · ${x} + ${b} = ${de(rund(m * x))} + ${b} = ${de(y)} ${e}. Das ist eine Schätzung, kein sicherer Wert.`, big(ger(m, b)), { fallen: [[rund(m * x), 'schritt', `Die ${b} vom Start fehlt noch.`], [rund(m * (x + b)), 'vorrang', 'Punkt vor Strich: Rechne zuerst das Mal.'], [rund(m + x + b), 'operation', `${de(m)}x heißt ${de(m)} mal x.`]], schritte: [[`Was ist ${de(m)} · ${x}?`, rund(m * x)], [`Und jetzt noch plus ${b}?`, y]] });
        const d = z(r, 5, 30) / 10 * (r() < .5 ? -1 : 1); return zahl(`Die Ausgleichsgerade heißt ${ger(m, b)}. Bei x = ${x} wurde ${de(rund(y + d))} gemessen. Um wie viel weicht das vom Wert der Geraden ab?`, Math.abs(d), '', 'Rechne zuerst aus, was die Gerade sagt.', `Die Gerade sagt für x = ${x}: ${de(m)} · ${x} + ${b} = ${de(y)}. Gemessen wurde ${de(rund(y + d))}. Die Abweichung ist der Unterschied: ${d > 0 ? `${de(rund(y + d))} − ${de(y)}` : `${de(y)} − ${de(rund(y + d))}`} = ${de(Math.abs(d))}.`, big([ger(m, b), `gemessen: ${de(rund(y + d))}`]), { fallen: [[y, 'schritt', 'Das sagt die Gerade. Vergleiche mit dem Messwert.'], [rund(y + y + d), 'operation', 'Ein Abstand ist ein Unterschied. Zieh ab.'], [rund(Math.abs(y + d - m * x)), 'schritt', `In der Gleichung steht noch plus ${b}.`]], schritte: [[`Was sagt die Gerade bei x = ${x}?`, y], ['Wie weit ist der Messwert davon weg?', Math.abs(d)]] });
      },
      (s, r) => {
        const xs = [1, 2, 3, 4], m = z(r, 2, 6), b = z(r, 3, 12), l = r() < .5, ys = xs.map(x => b + m * x * (l ? 1 : x));
        return wahl(r, s === 1 ? 'Liegen die Punkte aus dieser Tabelle auf einer Geraden?' : 'Ist dieser Zusammenhang linear? Linear heißt: Die Punkte liegen auf einer Geraden.', l ? 'Ja, y wächst immer um gleich viel' : 'Nein, der Zuwachs wird größer', [[l ? 'Nein, der Zuwachs wird größer' : 'Ja, y wächst immer um gleich viel', 'ablesen', 'Schreib auf, wie viel von Spalte zu Spalte dazukommt.']], 'Um wie viel wächst y von Spalte zu Spalte?', `Auf einer Geraden wächst y mit jedem Schritt um gleich viel. Hier kommen ${ys[1] - ys[0]}, ${ys[2] - ys[1]} und ${ys[3] - ys[2]} dazu. ${l ? 'Das ist immer gleich, also eine Gerade.' : 'Das wird immer mehr, also keine Gerade.'}`, tab(['x', ...xs.map(String)], ['y', ...ys.map(String)]));
      }
    ]
  });

  // ---------- Gleichungssysteme ----------
  // Zwei Gleichungen untereinander, eine im Term mit x und y
  const xy = (a, b) => `${ax(a)} ${b < 0 ? '−' : '+'} ${ax(Math.abs(b), 'y')}`, sys = (...g) => big(g), M37 = [0, 7, 0, 7];
  /** Zwei Geraden, die sich in einem Gitterpunkt treffen */
  const kreuz = (r, s) => { let x, y, m, n; const H = s === 1 ? [1, 2, -1, 0] : [1, 2, 3, -1, -2, .5, -.5]; do { x = z(r, 1, 5); y = z(r, 1, 6); m = aus(r, H); n = aus(r, H); } while (m === n || m % 1 && x % 2 || n % 1 && x % 2 || x === y || (s === 1 && m && n && Math.abs(m) === 2 && Math.abs(n) === 2)); return { x, y, m, n, b: y - m * x, c: y - n * x }; };
  Fertig('lgs.schnitt', {
    merk: 'Such den Punkt, der auf beiden Geraden liegt. Seine zwei Zahlen sind die Lösung.',
    clip: [
      ['Zwei Gleichungen mit x und y. Welches Paar löst beide?', sys('y = x + 1', 'y = −x + 5')],
      ['Zeichne y = x + 1 als Gerade. Jeder Punkt darauf löst sie.', ebene(M37, [lin(1, 1)], [[1, 2, '(1 | 2)']])],
      ['Genauso bei Pink: y = −x + 5. Welcher Punkt löst beide Gleichungen?', ebene(M37, [lin(1, 1), lin(-1, 5, 'pink')]), { frage: ['der Treffpunkt', 'jeder Punkt auf Blau'], ok: 0 }],
      ['Der Treffpunkt. Nur er liegt auf beiden Geraden: der Schnittpunkt.', ebene(M37, [lin(1, 1), lin(-1, 5, 'pink')], [[2, 3]])],
      ['Lies ihn ab: 2 nach rechts, 3 nach oben. x = 2, y = 3.', { ...ebene(M37, [lin(1, 1), lin(-1, 5, 'pink')], [[2, 3, '(2 | 3)']]), zart: [[2, 0], [2, 3], [0, 3]] }],
      ['Probe: 2 + 1 = 3 und −2 + 5 = 3. Beides stimmt.', sys('2 + 1 = [3]', '−2 + 5 = [3]')],
      ['Zwei solche Gleichungen heißen Gleichungssystem. Der Schnittpunkt löst es.', sys('y = x + 1', 'y = −x + 5', '[x = 2, y = 3]')]
    ],
    zeig: [
      ['Welche Zahlen x und y lösen beide Gleichungen? y = 2x − 1 und y = −x + 5.', sys('y = 2x − 1', 'y = −x + 5')],
      ['Zeichne beide Geraden in ein Bild.', ebene(M37, [lin(2, -1), lin(-1, 5, 'pink')])],
      ['Such den Kreuzungspunkt. Er liegt 2 nach rechts und 3 nach oben.', ebene(M37, [lin(2, -1), lin(-1, 5, 'pink')], [[2, 3, '(2 | 3)']])],
      ['Probe: 2 · 2 − 1 = 3 und −2 + 5 = 3. Also x = 2 und y = 3.', sys('x = 2', 'y = 3')]
    ],
    anders: [
      ['Wo schneiden sich y = 2x − 1 und y = −x + 5? Schreib für beide eine Tabelle.', tab(['x', '0', '1', '2', '3'], ['2x − 1', '−1', '1', '3', '5'], ['−x + 5', '5', '4', '3', '2'])],
      ['Such die Spalte, in der beide gleich sind. Das ist x = 2.', tab(['x', '2'], ['2x − 1', '3'], ['−x + 5', '3'])],
      ['Beide ergeben dort 3. Also ist y = 3.', sys('x = 2', 'y = 3')]
    ],
    gen: [
      (s, r) => {
        const { x, y, m, n, b, c } = kreuz(r, s), wx = r() < .5;
        return zahl(`Wo treffen sich die beiden Geraden? Wie groß ist ${wx ? 'x' : 'y'}?`, wx ? x : y, `= ${wx ? 'x' : 'y'}`, wx ? 'x liest du unten ab: Wie weit nach rechts?' : 'y liest du an der Seite ab: Wie weit nach oben?', `Nur der Treffpunkt liegt auf beiden Geraden. Geh von ihm gerade nach ${wx ? 'unten zur x-Achse' : 'links zur y-Achse'}. Dort steht die ${wx ? x : y}. Der Punkt ist (${x} | ${y}), also ${wx ? `x = ${x}` : `y = ${y}`}.`, ebene(M37, [lin(m, b), lin(n, c, 'pink')]), { fallen: [[wx ? y : x, 'ablesen', `Das ist ${wx ? 'y' : 'x'}. Gefragt ist ${wx ? 'x' : 'y'}.`], ...(b > 0 && b !== c ? [[b, 'ablesen', 'Dort startet die blaue Gerade. Gesucht ist der Treffpunkt.']] : [[(wx ? x : y) + 1, 'ablesen', 'Knapp daneben. Geh vom Treffpunkt gerade zur Achse.']])] });
      },
      (s, r) => { const { x, y, m, n, b, c } = kreuz(r, s); return art('punkte', `Tippe auf die Lösung von ${ger(m, b)} und ${ger(n, c)}.`, 'Die Lösung liegt auf beiden Geraden.', m && n ? `Eine Lösung muss zu beiden Gleichungen passen. Das tut nur der Punkt, in dem sich die Geraden kreuzen: (${x} | ${y}). Setz x = ${x} in beide ein: Beide Male kommt ${y} heraus.` : `Eine Lösung muss zu beiden Gleichungen passen. Das tut nur der Kreuzungspunkt (${x} | ${y}). Die Gleichung y = ${y} sagt schon: y ist ${y}. Setz x = ${x} in die andere ein: Auch dort kommt ${y} heraus.`, { win: M37, fs: [lin(m, b), lin(n, c, 'pink')], goal: [[x, y]], max: 1 }); },
      (s, r) => {
        let x, y, m, n; do { x = z(r, 1, 4 + s) * (s === 3 && r() < .4 ? -1 : 1); m = z(r, 1, 1 + s); n = -z(r, 1, 1 + s); y = z(r, 1, 9); } while (x === y); const b = y - m * x, c = y - n * x, eins = [x + 1, m * (x + 1) + b], zwei = [x + 1, n * (x + 1) + c];
        return wahl(r, `Welcher Punkt löst beide Gleichungen? ${ger(m, b)} und ${ger(n, c)}`, pkt(x, y), [[pkt(...eins), 'schritt', 'In die erste Gleichung passt er. Setz ihn auch in die zweite ein.'], [pkt(...zwei), 'schritt', 'In die zweite Gleichung passt er. Setz ihn auch in die erste ein.']], 'Setz jeden Punkt in beide Gleichungen ein.', `Eine Lösung muss in beide Gleichungen passen. Setz x = ${mi(x)} ein: ${mi(m)} · ${kl(x)}${pl(b)} = ${mi(y)} und ${mi(n)} · ${kl(x)}${pl(c)} = ${mi(y)}. Beide ergeben das y vom Punkt. Die anderen passen nur in eine.`, sys(ger(m, b), ger(n, c)));
      }
    ]
  });
  Fertig('lgs.anzahl', {
    merk: 'Verschieden steil: eine Lösung. Gleich steil, anderer Start: keine. Alles gleich: unendlich viele.',
    clip: [
      ['Treffen sich zwei Geraden immer genau einmal?', ebene(P5, [lin(1, 0), lin(-1, 2, 'pink')])],
      ['Meistens ja. Verschieden steile Geraden kreuzen sich einmal: eine Lösung.', ebene(P5, [lin(1, 0), lin(-1, 2, 'pink')], [[1, 1]])],
      ['Neue Geraden: Sie sind gleich steil. Vor dem x steht beide Male die 2.', sys('y = [2]x + 2', 'y = [2]x − 2')],
      ['Verlängere sie in Gedanken. Wie oft treffen sie sich?', ebene(P5, [lin(2, 2), lin(2, -2, 'pink')]), { frage: ['nie', 'irgendwann'], ok: 0 }],
      ['Nie! Der Abstand bleibt immer gleich. Sie sind parallel: keine Lösung.', ebene(P5, [lin(2, 2), lin(2, -2, 'pink')], [[0, 2], [0, -2]])],
      ['Gleich steil und gleicher Start: Sie liegen aufeinander.', ebene(P5, [lin(2, 2)])],
      ['Dann passt jeder Punkt. Unendlich viele Lösungen!', ebene(P5, [lin(2, 2)], [[-3, -4], [-2, -2], [0, 2], [1, 4]])]
    ],
    zeig: [
      ['Wie viele Lösungen haben y = 3x + 1 und y = 3x − 4?', sys('y = 3x + 1', 'y = 3x − 4')],
      ['Vergleich die Zahlen vor dem x. Beide sind 3, also gleich steil.', sys('y = [3]x + 1', 'y = [3]x − 4')],
      ['Vergleich den Start. 1 und −4 sind verschieden.', sys('y = 3x + [1]', 'y = 3x − [4]')],
      ['Gleich steil, anderer Start: Die Geraden sind parallel. Es gibt keine Lösung.', ebene(P5, [lin(3, 1), lin(3, -4, 'pink')])]
    ],
    anders: [
      ['Zwei Läufer sind gleich schnell. Blau hat 5 m Vorsprung.', tab(['Sekunde', '0', '1', '2'], ['Blau', '5', '8', '11'], ['Pink', '0', '3', '6'])],
      ['Der Vorsprung bleibt 5 m. Pink holt Blau nie ein: keine Lösung.', ebene([0, 5, 0, 20, 1, 5], [lin(3, 5), lin(3, 0, 'pink')])],
      ['Läuft Pink schneller, holt Pink Blau genau einmal ein: eine Lösung.', ebene([0, 5, 0, 20, 1, 5], [lin(3, 5), lin(5, 0, 'pink')])]
    ],
    gen: [
      (s, r) => {
        const fall = z(r, 0, 2), m = z(r, 1, 3 + s) * (r() < .5 ? -1 : 1), b = z(r, 1, 6) * (r() < .5 ? -1 : 1), O = ['Keine', 'Eine', 'Unendlich viele']; let n = m, c = b; if (fall === 0) c = r() < .5 ? -b : b + z(r, 1, 3) * (b > 0 ? 1 : -1); if (fall === 1) { n = r() < .5 ? -m : m + 1 || 2; if (r() < .5) c = -b; }
        const k = z(r, 2, 3), zweite = s === 1 ? ger(n, c) : s === 2 ? `y = ${mi(c)}${n > 0 ? ' + ' : ' − '}${ax(Math.abs(n))}` : `${k}y = ${T(k * n, k * c)}`;
        const satz = { 0: 'Parallel sind sie bei gleicher Steigung und verschiedenem Start. Vergleiche beides.', 1: 'Genau einmal treffen sie sich bei verschiedener Steigung. Vergleiche die Zahlen vor dem x.', 2: 'Aufeinander liegen sie, wenn Steigung und Start gleich sind. Vergleiche beides.' };
        return wahl(r, `Wie viele Lösungen haben ${ger(m, b)} und ${zweite}?`, O[fall], [0, 1, 2].filter(i => i !== fall).map(i => [O[i], 'begriff', satz[i]]), s === 3 ? `Teile die zweite Gleichung zuerst durch ${k}. Vergleiche dann.` : 'Vergleiche erst die Zahlen vor dem x, dann den Start.', `${s === 2 ? `Sortiere die zweite um: ${ger(n, c)}. ` : s === 3 ? `Teile die zweite durch ${k}: ${ger(n, c)}. ` : ''}${[`Beide haben die Steigung ${mi(m)}, sind also gleich steil. Der Start ist verschieden: ${mi(b)} und ${mi(c)}. Solche Geraden sind parallel und treffen sich nie.`, `Die Steigungen sind verschieden: ${mi(m)} und ${mi(n)}. Verschieden steile Geraden kreuzen sich genau einmal. Also gibt es eine Lösung.`, `Steigung ${mi(m)} und Start ${mi(b)} sind bei beiden gleich. Es ist zweimal dieselbe Gerade. Jeder Punkt darauf passt in beide Gleichungen.`][fall]}`, sys(ger(m, b), zweite));
      },
      (s, r) => {
        const m = z(r, 2, 6 + s) * (s > 1 && r() < .5 ? -1 : 1), b = z(r, 1, 9), c = -z(r, 1, 9), k = z(r, 2, 3), alle = s > 1 && r() < .5;
        if (alle) return zahl(`Die Geraden ${ger(m, b)} und ${k === 2 ? '2y' : '3y'} = ${ax(k * m)} + c sollen aufeinander liegen. Wie groß ist c?`, k * b, '= c', `Nimm die erste Gleichung mal ${k}. Vergleiche dann.`, `Aufeinander liegen sie nur, wenn beide Gleichungen dasselbe sagen. Nimm die erste auf beiden Seiten mal ${k}: ${k}y = ${T(k * m, k * b)}. Vergleiche mit der zweiten: c = ${k * b}.`, sys(ger(m, b), `${k}y = ${ax(k * m)} + c`), { sign: true, fallen: [[b, 'schritt', `Links steht ${k}y. Dann muss auch rechts alles mal ${k} genommen werden.`], [k * m, 'begriff', 'Das ist die Zahl vor dem x. Gesucht ist die Zahl ohne x.'], [k + b, 'operation', `Von y zu ${k}y ist es mal, nicht plus.`]] });
        return zahl(`Für welches m haben ${ger(m, b)} und y = m · x − ${-c} keine Lösung?`, m, '= m', 'Keine Lösung heißt: Die Geraden sind parallel.', `Ohne Lösung treffen sich die Geraden nie. Das geht nur, wenn sie gleich steil sind. Also muss vor dem x dieselbe Zahl stehen: m = ${mi(m)}. Der Start ist verschieden: ${b} und ${mi(c)}.`, sys(ger(m, b), `y = m · x − ${-c}`), { sign: true, fallen: [[-m, 'vorzeichen', 'Mit umgedrehtem Vorzeichen kreuzen sie sich. Parallel heißt gleich steil.'], [b, 'begriff', 'Das ist der Start der ersten Geraden. m sagt, wie steil sie ist.'], [c, 'begriff', 'Das ist der Start der zweiten Geraden. m sagt, wie steil sie ist.']] });
      },
      (s, r) => {
        const fall = z(r, 0, 2), O = ['Keine', 'Eine', 'Unendlich viele']; let m, b, n, c;
        // Der Kreuzungspunkt muss gut im Bild liegen
        do { m = aus(r, s === 1 ? [1, -1, .5] : [1, 2, -1, -2, .5, -.5]); b = z(r, 1, 3); n = fall === 1 ? aus(r, [-m, m > 0 ? 0 : 1]) : m; c = fall === 0 ? b - z(r, 3, 5) : fall === 1 ? z(r, -2, 1) : b; } while (fall === 1 && Math.max(Math.abs((c - b) / (m - n)), Math.abs(m * (c - b) / (m - n) + b)) > 4);
        return wahl(r, fall === 2 ? 'Zwei Gleichungen ergeben dieselbe Gerade. Wie viele Lösungen gibt es?' : 'Wie viele Lösungen hat dieses Gleichungssystem?', O[fall], [0, 1, 2].filter(i => i !== fall).map(i => [O[i], 'ablesen', ['Eine Lösung ist ein Punkt, der auf beiden Geraden liegt. Gibt es hier so einen?', 'Zähle die gemeinsamen Punkte der Geraden.', 'Dafür müssten beide Geraden genau aufeinander liegen.'][i]]), 'Wie viele Punkte liegen auf beiden Geraden?', ['Eine Lösung ist ein Punkt auf beiden Geraden. Diese Geraden sind gleich steil. Ihr Abstand bleibt immer gleich. Sie treffen sich nie, also gibt es keine Lösung.', 'Eine Lösung ist ein Punkt auf beiden Geraden. Diese Geraden sind verschieden steil. Sie kreuzen sich genau einmal. Nur dieser eine Punkt liegt auf beiden.', 'Beide Gleichungen ergeben dieselbe Gerade. Jeder Punkt darauf passt also in beide Gleichungen. Eine Gerade hat unendlich viele Punkte.'][fall], ebene(P5, fall === 2 ? [lin(m, b)] : [lin(m, b), lin(n, c, 'pink')]));
      }
    ]
  });
  Fertig('lgs.gleichsetzen', {
    merk: 'Steht bei beiden y = davor? Setz die rechten Seiten gleich, löse nach x auf und setz x ein.',
    clip: [
      ['Den Treffpunkt findest du auch ohne Zeichnen!', ebene([0, 6, 0, 9], [lin(2, -1), lin(1, 3, 'pink')])],
      ['Beide Gleichungen fangen mit y = an. Sie sagen, wie groß y ist.', sys('[y] = 2x − 1', '[y] = x + 3')],
      ['Am Treffpunkt haben beide dasselbe y. Was darfst du dann schreiben?', sys('[y] = 2x − 1', '[y] = x + 3'), { frage: ['2x − 1 = x + 3', '2x − 1 + x + 3 = 0'], ok: 0 }],
      ['Beide rechten Seiten sind gleich! Jetzt steht da nur noch x.', big('2x − 1 = x + 3')],
      ['Minus x auf beiden Seiten: x − 1 = 3. Plus 1: x ist 4.', big(['2x − 1 = x + 3', 'x − 1 = 3', 'x = [4]'])],
      ['Setz 4 in y = x + 3 ein: y ist 7. Der Treffpunkt ist (4 | 7).', ebene([0, 6, 0, 9], [lin(2, -1), lin(1, 3, 'pink')], [[4, 7, '(4 | 7)']])],
      ['Probe mit der anderen Gleichung: 2 mal 4 minus 1 ist auch 7.', big('2 · [4] − 1 = 7')]
    ],
    zeig: [
      ['Löse y = 3x − 2 und y = x + 6.', sys('y = 3x − 2', 'y = x + 6')],
      ['Setz die rechten Seiten gleich.', big('3x − 2 = x + 6')],
      ['Minus x und plus 2: 2x = 8. Also x = 4.', big(['2x = 8', 'x = 4'])],
      ['Setz x = 4 in eine Gleichung ein: y = 4 + 6 = 10.', big('y = 4 + 6 = 10')],
      ['Probe mit der anderen: 3 · 4 − 2 = 10. Die Lösung ist (4 | 10).', big('(4 | 10)')]
    ],
    anders: [
      ['Zwei Konten: Blau startet mit 2 € Schulden und bekommt 3 € pro Woche. Pink hat 6 € und bekommt 1 €.', tab(['Woche', '0', '1', '2'], ['Blau: 3x − 2', '−2', '1', '4'], ['Pink: x + 6', '6', '7', '8'])],
      ['Am Anfang fehlen Blau 8. Jede Woche holt Blau 2 auf.', tab(['Woche', '0', '1', '2'], ['Abstand', '8', '6', '4'])],
      ['8 : 2 = 4. Nach 4 Wochen ist der Abstand weg, also x = 4.', tab(['Woche', '3', '4'], ['Abstand', '2', '0'])]
    ],
    gen: [
      (s, r) => {
        let x, m, n, y, b, c; do { x = z(r, 1, 4 + s) * (s === 3 && r() < .5 ? -1 : 1); m = z(r, 2, 3 + s); n = z(r, 1, 3) * (s > 1 && r() < .5 ? -1 : 1); b = z(r, 1, 9) * (s > 1 || r() < .4 ? -1 : 1); y = m * x + b; c = y - n * x; } while (m <= n || !c || Math.abs(c) > 40); const d = m - n, R = c - b, wy = r() < .45;
        const S = [[`Setz gleich und sammle alle x links. Wie viele x sind es?`, d], [`Bring die Zahlen nach rechts. Jetzt steht da ${ax(d)} = …`, R], ['Wie groß ist x?', x]];
        if (wy) return zahl(`Löse ${ger(m, b)} und ${ger(n, c)}. Wie groß ist y?`, y, '= y', 'Setz die rechten Seiten gleich. Berechne x und setz es dann ein.', `Beide rechten Seiten sind y, also gleich: ${T(m, b)} = ${T(n, c)}. Sammle die x links und die Zahlen rechts: ${ax(d)} = ${mi(R)}${d > 1 ? `, x = ${mi(x)}` : ''}. Setz x ein: y = ${mi(m)} · ${kl(x)}${pl(b)} = ${mi(y)}.`, sys(ger(m, b), ger(n, c)), { sign: true, fallen: [[x, 'schritt', 'Das ist x. Setz es noch in eine Gleichung ein.'], [m * x, 'schritt', `In der ersten Gleichung steht noch ${b > 0 ? 'plus' : 'minus'} ${Math.abs(b)}.`], [-y, 'vorzeichen', 'Die Zahl stimmt. Schau noch einmal auf das Vorzeichen.']], schritte: [[`Setz gleich. Sammle die x links und die Zahlen rechts. Jetzt steht da ${ax(d)} = …`, R], S[2], [`Setz x = ${mi(x)} in ${ger(m, b)} ein. Wie groß ist y?`, y]] });
        return zahl(`Löse ${ger(m, b)} und ${ger(n, c)}. Wie groß ist x?`, x, '= x', 'Beide rechten Seiten sind gleich y. Setz sie gleich.', `Am Treffpunkt haben beide dasselbe y. Darum: ${T(m, b)} = ${T(n, c)}. Beide Seiten ${n > 0 ? 'minus' : 'plus'} ${ax(Math.abs(n))} und ${b > 0 ? 'minus' : 'plus'} ${Math.abs(b)}: ${ax(d)} = ${mi(R)}${d > 1 ? `. Geteilt durch ${d}: x = ${mi(x)}` : ''}.`, sys(ger(m, b), ger(n, c)), { sign: true, fallen: [[y, 'ablesen', 'Das ist y. Gefragt ist x.'], ...(d > 1 ? [[R, 'schritt', `Das ist ${ax(d)}. Teile noch durch ${d}.`]] : []), [-x, 'vorzeichen', 'Die Zahl stimmt. Schau noch einmal auf das Vorzeichen.'], [rund((c + b) / d, 3), 'vorzeichen', `Bring die ${Math.abs(b)} auf die andere Seite. Mach dabei das Gegenteil.`]], schritte: S });
      },
      (s, r) => {
        const m = z(r, 2, 6), n = aus(r, [1, 2, 3, 4, 5].filter(k => k !== m)), b = z(r, 1, 9) * (r() < .5 ? -1 : 1), c = z(r, 10, 15);
        return wahl(r, `${ger(m, b)} und ${ger(n, c)}: Welche Gleichung entsteht beim Gleichsetzen?`, zeile(T(m, b), T(n, c)), [[zeile(T(m, b), '0'), 'regel', 'Das ist die Nullstelle der ersten Geraden. Die zweite fehlt.'], [zeile(T(m + n, b + c), 'y'), 'regel', 'Hier wurden beide zusammengezählt. Am Treffpunkt sind sie aber gleich.']], 'Beide rechten Seiten sind y. Schreib ein Gleichheitszeichen dazwischen.', `Beide Gleichungen sagen, wie groß y ist. Am Treffpunkt ist es dasselbe y. Also sind dort auch die rechten Seiten gleich: ${zeile(T(m, b), T(n, c))}. Zusammengezählt wären es 2y, nicht y.`, sys(ger(m, b), ger(n, c)));
      },
      (s, r) => {
        const x = z(r, 3, 6 + 2 * s), n = z(r, 2, 4), d = z(r, 1, 1 + s), b = z(r, 2, 9), c = b + d * x, m = n + d, wy = s > 1 && r() < .5, y = m * x + b;
        return zahl(`Verleih Blau: ${b} € plus ${m} € pro Stunde. Verleih Pink: ${c} € plus ${n} € pro Stunde. ${wy ? 'Bei welchem Preis sind beide gleich teuer?' : 'Bei wie vielen Stunden sind beide gleich teuer?'}`, wy ? y : x, wy ? '€' : 'Stunden', 'Schreib für beide eine Gleichung mit x Stunden. Setz sie gleich.', `Blau kostet ${T(m, b)}, Pink ${T(n, c)}. Gleich teuer heißt: ${T(m, b)} = ${T(n, c)}. Nimm auf beiden Seiten ${ax(n)} und ${b} weg: ${ax(d)} = ${c - b}${d > 1 ? `, also x = ${x}` : ''}. ${wy ? `Einsetzen: ${m} · ${x} + ${b} = ${y} €.` : `Nach ${x} Stunden kosten beide ${y} €.`}`, ebene(rand(x * 1.4, y * 1.3), [lin(m, b), lin(n, c, 'pink')]), { fallen: [[wy ? x : y, 'ablesen', wy ? 'Das sind die Stunden. Gefragt ist der Preis.' : 'Das ist der Preis. Gefragt sind die Stunden.'], [c - b, 'schritt', 'So groß ist der Unterschied am Anfang. Wie viel schrumpft er pro Stunde?'], [rund((c - b) / (m + n), 3), 'vorzeichen', 'Beide werden pro Stunde teurer. Es zählt der Unterschied.']], schritte: [['Wie groß ist der Unterschied am Anfang in €?', c - b], ['Um wie viel € schrumpft er pro Stunde?', d], ['Bei wie vielen Stunden ist er weg?', x], ...(wy ? [['Was kosten dann beide?', y]] : [])] });
      }
    ]
  });
  Fertig('lgs.einsetzen', {
    merk: 'Du weißt, was y ist? Dann schreib es in Klammern an die Stelle von y.',
    clip: [
      ['Zwei Unbekannte sind eine zu viel. Wirf eine raus!', sys('y = 3x', 'x + y = 12')],
      ['Oben steht: y ist dasselbe wie 3x.', big('[y] = [3x]')],
      ['Also darfst du y austauschen. Was wird aus x + y?', model('12', 'x', 'y'), { frage: ['x + 3', 'x + 3x'], ok: 1 }],
      ['x plus 3x, denn y ist das ganze 3x, nicht nur die 3. Das sind 4x.', model('12', 'x', 'x', 'x', 'x')],
      ['4x sind 12, also ist x gleich 3.', big('x = [3]')],
      ['Und y? 3 mal 3 ist 9. Probe: 3 plus 9 sind 12.', model('12', 3, 9)],
      ['Merk dir: Tausch y gegen seinen Term. Längere Terme kommen in Klammern.', big(['y = [2x + 1]', '3x + y', '3x + [(2x + 1)]'])]
    ],
    zeig: [
      ['Löse y = 2x + 1 und 3x + y = 16.', sys('y = 2x + 1', '3x + y = 16')],
      ['Tausch y aus. Setz eine Klammer: 3x + (2x + 1) = 16.', big(['3x + (2x + 1)', '= 16'])],
      ['Fass zusammen: 5x + 1 = 16.', big('5x + 1 = 16')],
      ['Minus 1, dann durch 5: x = 3.', big(['5x = 15', 'x = 3'])],
      ['Setz x = 3 ein: y = 2 · 3 + 1 = 7. Probe: 9 + 7 = 16.', big('(3 | 7)')]
    ],
    anders: [
      ['Löse y = 2x + 1 und 3x + y = 16 mit Streifen: y besteht aus zwei x und einer 1.', model('y', 'x', 'x', 1)],
      ['3x und y zusammen sind 16. Leg für y seinen Streifen hin.', model('16', 'x', 'x', 'x', 'x', 'x', 1)],
      ['Ohne die 1 bleiben 15 für fünf gleiche Teile. Ein Teil ist 3.', model('15', 3, 3, 3, 3, 3)]
    ],
    gen: [
      (s, r) => {
        let a, b, c, d, x, y, e; do { x = z(r, 1, 5 + s) * (s === 3 && r() < .4 ? -1 : 1); a = z(r, 2, 3 + s); b = s === 1 ? 0 : z(r, 1, 7) * (r() < .5 ? -1 : 1); c = z(r, 1, 2 + s); d = s === 3 ? aus(r, [-1, 2, 3]) : 1; y = a * x + b; e = c * x + d * y; } while (c + d * a === 0 || c + d === 0 || !y); const g = c + d * a, wy = r() < .35, V = `${ax(c)} ${d < 0 ? '−' : '+'} ${Math.abs(d) > 1 ? `${Math.abs(d)} · ` : ''}(${T(a, b)})`, R = e - d * b;
        const S = [[`Tausch y aus und fass zusammen. Wie viele x sind es?${g < 0 ? ' Achte auf das Vorzeichen.' : ''}`, g], ...(b ? [[`Jetzt steht da ${T(g, d * b)} = ${mi(e)}. Wie viel ist ${ax(g)}?`, R]] : []), ['Wie groß ist x?', x]];
        return zahl(`Löse ${ger(a, b)} und ${xy(c, d)} = ${mi(e)}. Wie groß ist ${wy ? 'y' : 'x'}?`, wy ? y : x, `= ${wy ? 'y' : 'x'}`, `Schreib ${b ? `(${T(a, b)})` : ax(a)} an die Stelle von y.`, `y ist dasselbe wie ${T(a, b)}. Tausch es aus: ${b || d !== 1 ? V : `${ax(c)} + ${ax(a)}`} = ${mi(e)}. ${d === 1 ? 'Fass zusammen' : d < 0 ? 'Das Minus gilt für die ganze Klammer' : `Die ${d} gilt für die ganze Klammer`}: ${T(g, d * b)} = ${mi(e)}.${b && g !== 1 ? ` Dann ${ax(g)} = ${mi(R)} und` : ' Also'} x = ${mi(x)}.${wy ? ` Einsetzen: y = ${mi(a)} · ${kl(x)}${pl(b)} = ${mi(y)}.` : ''}`, sys(ger(a, b), `${xy(c, d)} = ${mi(e)}`), { sign: s > 1, fallen: [[wy ? x : y, 'ablesen', wy ? 'Das ist x. Setz es noch in die erste Gleichung ein.' : 'Das ist y. Gefragt ist x.'], ...(b && !wy ? [[rund((e + d * b) / g, 3), 'vorzeichen', `Schau auf das Rechenzeichen vor der ${Math.abs(b)}. Mach das Gegenteil.`]] : []), ...(Math.abs(d) > 1 && b && !wy ? [[rund((e - b) / g, 3), 'regel', `Die ${d} vor dem y gilt für die ganze Klammer.`]] : []), [rund(e / (c + d), 3), 'regel', 'y ist nicht dasselbe wie x. Tausch y gegen den ganzen Term aus.']], schritte: wy ? [...S, [`Setz x = ${mi(x)} in ${ger(a, b)} ein. Wie groß ist y?`, y]] : S });
      },
      (s, r) => {
        const a = z(r, 2, 6), b = z(r, 2, 9) * (r() < .5 ? -1 : 1), c = z(r, 2, 6), d = s === 1 ? 1 : s === 2 ? z(r, 2, 4) : -z(r, 1, 3), e = z(r, 10, 40), D = Math.abs(d), v = d < 0 ? '−' : '+', k = D > 1 ? `${D} · ` : '';
        return wahl(r, `${ger(a, b)} und ${xy(c, d)} = ${e}: Was entsteht beim Einsetzen?`, `${ax(c)} ${v} ${k}(${T(a, b)}) = ${e}`, [d === 1 ? [`${ax(c)} + ${ax(a)} = ${e}`, 'schritt', `Zu y gehört auch die ${Math.abs(b)}. Nimm den ganzen Term.`] : [`${ax(c)} ${v} ${ax(D * a)}${pl(b)} = ${e}`, 'regel', d < 0 ? 'Das Minus gilt für den ganzen Term. Ohne Klammer trifft es den hinteren Teil nicht.' : 'Die Zahl vor y gilt für den ganzen Term. Ohne Klammer trifft sie den hinteren Teil nicht.'], [`${c} · (${T(a, b)}) ${v} ${ax(D, 'y')} = ${e}`, 'regel', 'Der Term steht für y, nicht für x. Schau, wohin er gehört.']], 'Ersetze y durch den ganzen Term. Setz eine Klammer darum.', `y ist dasselbe wie ${T(a, b)}. Also kommt der ganze Term an die Stelle von y. Die Klammer hält ihn zusammen. ${d === 1 ? `Auch die ${Math.abs(b)} gehört zu y.` : `Was vor der Klammer steht, gilt für beide Teile, auch für die ${Math.abs(b)}.`}`, sys(ger(a, b), `${xy(c, d)} = ${e}`));
      },
      (s, r) => {
        const x = z(r, 3, 8 + s), k = z(r, 2, 2 + s), b = s === 1 ? 0 : z(r, 2, 6), y = k * x + b, S = x + y, F = { 2: 'doppelt', 3: 'dreimal', 4: 'viermal', 5: 'fünfmal' }[k];
        return zahl(`Ein Seil (${S} m) wird zerschnitten. Das lange Stück ist ${F} so lang wie das kurze${b ? ` und noch ${b} m dazu` : ''}. Wie lang ist das kurze?`, x, 'm', `Kurzes Stück x, langes Stück y = ${T(k, b)}. Setz y in x + y = ${S} ein.`, `Das kurze Stück ist x. Das lange ist dann ${T(k, b)}. Zusammen: x + ${T(k, b)} = ${S}. Fass zusammen: ${T(k + 1, b)} = ${S}.${b ? ` Ohne die ${b}: ${k + 1}x = ${S - b}.` : ''} Teile durch ${k + 1}: x = ${x}. Es ist ${x} m lang.`, model(`${S} m`, 'x', b ? `${k}x + ${b}` : `${k}x`), { fallen: [[y, 'ablesen', 'Das ist das lange Stück. Gefragt ist das kurze.'], [rund(S / k, 3), 'schritt', `Das kurze Stück zählt auch mit. Es sind ${k + 1} gleiche Teile.`], ...(b ? [[rund(S / (k + 1), 3), 'schritt', `Die ${b} m extra müssen zuerst weg.`]] : [])], schritte: [...(b ? [[`Nimm die ${b} m extra weg. Wie viel Meter bleiben?`, S - b]] : []), ['Wie viele gleiche Teile sind das?', k + 1], ['Wie lang ist ein Teil?', x]] });
      }
    ]
  });
  Fertig('lgs.sach', {
    merk: 'Zwei Dinge fehlen: Nenne sie x und y. Jeder Satz im Text gibt eine Gleichung.',
    clip: [
      ['10 Tiere, 28 Beine. Wie viele Kaninchen sind es?', big(['10 Tiere', '28 Beine'])],
      ['Hühner sind x, Kaninchen sind y. Zusammen sind es 10 Tiere: x + y = 10.', sys('x + y = 10')],
      ['Ein Huhn hat 2 Beine, ein Kaninchen 4. Welche Gleichung zählt die 28 Beine?', tab(['', 'Anzahl', 'Beine je Tier'], ['Hühner', 'x', '2'], ['Kaninchen', 'y', '4']), { frage: ['2x + 4y = 28', '4x + 2y = 28'], ok: 0 }],
      ['2x + 4y = 28. Denn x Hühner haben 2x Beine, y Kaninchen 4y.', sys('x + y = 10', '2x + 4y = 28')],
      ['Aus der ersten: x = 10 − y. Setz das in die zweite ein.', big(['x = [10 − y]', '2 · [(10 − y)] + 4y', '= 28'])],
      ['Klammer auflösen: 20 + 2y = 28. Also 2y = 8 und y = 4.', big(['20 − 2y + 4y = 28', '20 + 2y = 28', 'y = [4]'])],
      ['4 Kaninchen, 6 Hühner. Probe: 16 plus 12 sind 28.', tab(['', 'Tiere', 'Beine'], ['Kaninchen', '4', '16'], ['Hühner', '6', '12'])]
    ],
    zeig: [
      ['7 Karten kosten 44 €. Kinder zahlen 5 €, Erwachsene 8 €. Wie viele Erwachsene sind dabei?', tab(['', 'Preis'], ['Kind', '5 €'], ['Erwachsene', '8 €'])],
      ['Kinder x, Erwachsene y. Die Anzahl gibt die erste Gleichung.', sys('x + y = 7', '…')],
      ['Das Geld gibt die zweite Gleichung.', sys('x + y = 7', '5x + 8y = 44')],
      ['Aus der ersten: x = 7 − y. Einsetzen: 5 · (7 − y) + 8y = 44.', big(['35 − 5y + 8y', '= 44'])],
      ['35 + 3y = 44, also 3y = 9 und y = 3. Es sind 3 Erwachsene und 4 Kinder.', tab(['', 'Anzahl', '€'], ['Kinder', '4', '20'], ['Erwachsene', '3', '24'])]
    ],
    anders: [
      ['7 Karten kosten 44 €. Kinder zahlen 5 €, Erwachsene 8 €. Probier es mit einer Tabelle: erst 0 Erwachsene.', tab(['Erwachsene', '0', '1', '2'], ['Kinder', '7', '6', '5'], ['€', '35', '38', '41'])],
      ['Tauschst du ein Kind gegen einen Erwachsenen, kommen 3 € dazu.', big('+ 3 €')],
      ['Von 35 € bis 44 € fehlen 9 €. Das sind 3 Tausche, also 3 Erwachsene.', tab(['Erwachsene', '2', '3'], ['Kinder', '5', '4'], ['€', '41', '44'])]
    ],
    gen: [
      (s, r) => {
        const x = z(r, 3, 5 + 2 * s), y = z(r, 2, 4 + 2 * s), N = x + y;
        const [p, q, F, A, B, e, was, tausch] = aus(r, s === 1 ? [[2, 4, `Im Stall sind ${N} Tiere mit zusammen # Beinen: Hühner und Kaninchen.`, 'Hühner', 'Kaninchen', 'Beine', 'Tiere', 'ein Huhn gegen ein Kaninchen: 2 Beine mehr'], [2, 3, `Auf dem Hof stehen ${N} Fahrzeuge: Fahrräder und Dreiräder. Zusammen haben sie # Räder.`, 'Fahrräder', 'Dreiräder', 'Räder', 'Fahrzeuge', 'ein Fahrrad gegen ein Dreirad: 1 Rad mehr']] : [[5, 8, `${N} Kinokarten kosten zusammen # €. Kinder zahlen 5 €, Erwachsene 8 €.`, 'Kinder', 'Erwachsene', '€', 'Karten', 'ein Kind gegen einen Erwachsenen: 3 € mehr'], [4, 10, `Auf dem Parkplatz stehen ${N} Fahrzeuge: Autos (4 Räder) und Laster (10 Räder). Zusammen: # Räder.`, 'Autos', 'Laster', 'Räder', 'Fahrzeuge', 'ein Auto gegen einen Laster: 6 Räder mehr'], [1, 2, `Auf dem Tisch liegen ${N} Münzen: Ein-Euro-Stücke und Zwei-Euro-Stücke. Zusammen sind es # €.`, 'Ein-Euro-Stücke', 'Zwei-Euro-Stücke', '€', 'Münzen', 'ein Ein-Euro-Stück gegen ein Zwei-Euro-Stück: 1 € mehr']]), G = p * x + q * y, D = G - p * N;
        return zahl(`${F.replace('#', G)} Wie viele ${B} sind es?`, y, '', `Tu so, als wären es ${N} ${A}. Wie viele ${e} fehlen dann noch?`, `Nur ${A}: Das wären ${p * N} ${e}. Es fehlen ${D}. Tausch ${tausch}. Bei y Tauschen: ${p * N} + ${ax(q - p, 'y')} = ${G}. Also y = ${q - p > 1 ? `${D} : ${q - p} = ` : ''}${y}. Es sind ${y} ${B}.`, sys(`x + y = ${N}`, `${ax(p)} + ${ax(q, 'y')} = ${G}`), { fallen: [[x, 'ablesen', `Das ist die andere Gruppe. Gefragt sind ${B}.`], [D, 'schritt', `So viele ${e} fehlen. Wie viele bringt jeder Tausch dazu?`], [rund(G / q, 3), 'schritt', `Es sind nicht alle gleich. Auch ${A} sind dabei.`], [rund(D / q, 3), 'schritt', `Beim Tauschen kommen nicht ${q} dazu. ${p} ${p === 1 ? 'war' : 'waren'} schon da.`]], schritte: [[`${N} ${A}: Wie viele ${e} wären das?`, p * N], [`Wie viele ${e} fehlen bis ${G}?`, D], [`Tausch ${tausch}. Wie oft musst du tauschen?`, y]] });
      },
      (s, r) => {
        const y = z(r, 2, 6 + 4 * s), d = z(r, 1, 6 + s), x = y + d, S = x + y, gr = r() < .5;
        if (s === 1) return zahl(`Zwei Zahlen haben die Summe ${S} und die Differenz ${d}. Wie heißt die ${gr ? 'größere' : 'kleinere'}?`, gr ? x : y, '', 'Schreib x + y und x − y untereinander und zähl beide zusammen.', `Zähl beide Gleichungen zusammen, links und rechts. Dabei heben sich + y und − y auf: 2x = ${S} + ${d} = ${S + d}, also x = ${x}. Dann y = ${S} − ${x} = ${y}. Die ${gr ? 'größere' : 'kleinere'} Zahl ist ${gr ? x : y}.`, sys(`x + y = ${S}`, `x − y = ${d}`), { fallen: [[gr ? y : x, 'ablesen', `Das ist die ${gr ? 'kleinere' : 'größere'} Zahl. Gefragt ist die andere.`], [S - d, 'schritt', 'Das ist zweimal die kleinere Zahl. Halbiere noch.'], [S + d, 'schritt', 'Das ist zweimal die größere Zahl. Halbiere noch.'], [S / 2, 'schritt', `So wären beide gleich groß. Sie unterscheiden sich aber um ${d}.`]], schritte: [['Summe plus Differenz: Wie viel ist 2x?', S + d], ['Wie heißt die größere Zahl?', x], ...(gr ? [] : [['Wie heißt die kleinere?', y]])] });
        const n = z(r, 2, 4), m = z(r, 1, n - 1), A = z(r, 3, 6 + s) / 2, B0 = z(r, 3, 7) / 2, B = B0 === A ? A - .5 : B0, g1 = rund(n * A + m * B), g2 = rund(n * A + (m + 1) * B);
        return zahl(`${n} Eis und ${m} ${m === 1 ? 'Limo' : 'Limos'} kosten ${eu(g1)} €. ${n} Eis und ${m + 1} Limos kosten ${eu(g2)} €. Was kostet ein Eis?`, A, '€', 'Vergleiche beide Rechnungen. Was ist beim zweiten Mal dazugekommen?', `Die Rechnungen unterscheiden sich nur um eine Limo. Sie kostet also ${eu(g2)} − ${eu(g1)} = ${eu(B)} €. Zieh ${m === 1 ? 'die Limo' : `die ${m} Limos`} von der ersten ab: ${n} Eis kosten ${eu(g1 - m * B)} €. Ein Eis kostet ${eu(A)} €.`, sys(`${n}x + ${ax(m, 'y')} = ${eu(g1)}`, `${n}x + ${m + 1}y = ${eu(g2)}`), { fallen: [[B, 'ablesen', 'So viel kostet eine Limo. Gefragt ist das Eis.'], [rund(n * A), 'schritt', `Das kosten ${n} Eis. Gefragt ist eins.`], [rund(g1 / (n + m), 3), 'begriff', 'So wären Eis und Limo gleich teuer. Vergleiche die beiden Rechnungen.']], schritte: [['Was kostet eine Limo?', B], [`Was kosten ${n} Eis allein?`, rund(n * A)], ['Was kostet ein Eis?', A]] });
      },
      (s, r) => {
        const x = z(r, 3, 9), y0 = z(r, 2, 8), y = y0 === x ? x - 1 : y0, N = x + y, p = s === 1 ? 2 : 3, q = s === 1 ? 5 : 7, G = p * x + q * y;
        return wahl(r, `Stifte kosten je ${p} €, Blöcke je ${q} €. Du kaufst ${N} Teile für ${G} €. x zählt Stifte, y Blöcke. Welche Gleichungen passen?`, `x + y = ${N} und ${p}x + ${q}y = ${G}`, [[`x + y = ${G} und ${p}x + ${q}y = ${N}`, 'begriff', 'Anzahl und Preis sind vertauscht. x + y zählt die Teile.'], [`x + y = ${N} und ${q}x + ${p}y = ${G}`, 'begriff', `x steht für die Stifte. Was kostet ein Stift?`]], 'Eine Gleichung zählt die Teile, die andere das Geld.', `x + y zählt die Teile: x + y = ${N}. Beim Geld zählt jeder Stift ${p} € und jeder Block ${q} €: ${p}x + ${q}y = ${G}. Die ${p} gehört zum x, denn x sind die Stifte.`, tab(['', 'Preis'], ['Stift x', `${p} €`], ['Block y', `${q} €`]));
      }
    ]
  });

  // ---------- Mehrstufige Zufallsversuche ----------
  /** Baum mit zwei Stufen. p: Brüche als Texte, ende: Werte an den vier Pfaden */
  const zweig = (n, p, kids, end) => ({ n, p, ...(kids ? { kids } : {}), ...(end === undefined ? {} : { end }) });
  const baum2 = ([a, b], [p, q], [aa, ab, ba, bb], e = []) => ({ k: 'baum', tree: [zweig(a, p, [zweig(a, aa, 0, e[0]), zweig(b, ab, 0, e[1])]), zweig(b, q, [zweig(a, ba, 0, e[2]), zweig(b, bb, 0, e[3])])] });
  /** Urne mit a roten und b blauen Kugeln, mit oder ohne Zurücklegen */
  const urne = (a, b, mit, e) => { const N = a + b, M = mit ? N : N - 1; return baum2(['rot', 'blau'], [`${a}/${N}`, `${b}/${N}`], mit ? [`${a}/${N}`, `${b}/${N}`, `${a}/${N}`, `${b}/${N}`] : [`${a - 1}/${M}`, `${b}/${M}`, `${a}/${M}`, `${b - 1}/${M}`], e); };
  const kuk = (a, b, c = ' und') => `${a} rote${c} ${b} blaue ${b === 1 ? 'Kugel' : 'Kugeln'}`;
  // 25 Kästchen: links 3 Spalten Rot, rechts 2 Spalten Blau. Zweiter Zug: oben 3 Reihen Rot, unten 2 Reihen Blau
  const quadrat = treffer => fig(Array.from({ length: 25 }, (_, i) => { const x = i % 5, y = Math.floor(i / 5); return [[[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]], treffer && x < 3 && y < 2 ? 'gelb' : x < 3 ? 'pink' : 'blau']; }), [[1.5, -.65, 'rot'], [4, -.65, 'blau'], [5 + neben('rot'), 3.4, 'rot'], [5 + neben('blau'), .9, 'blau']]);
  const kugeln = (a, b) => ({ k: 'balls', red: a, blue: b }), q3 = (a, b) => `{${a}/${b}}`;
  /** Bruch als Antwort. fallen und schritte mit [Zähler, Nenner] oder Zahl */
  const bruch = (q, a, b, hint, why, pic, { fallen = [], schritte, ...x } = {}) => { const w = v => Array.isArray(v) ? v[0] / v[1] : v; return zahl(`${q} Antworte als Bruch.`, a / b, '', hint, why, pic, { frac: true, show: brT(a, b), fallen: fallen.map(([v, ...f]) => [w(v), ...f]), ...(schritte ? { schritte: [...schritte, ['Schreibe das als Bruch.', a / b]] } : {}), ...x }); };
  const gek = (a, b) => ggt(a, b) > 1 ? ` = ${br(a, b)}` : '';
  Fertig('baum.aeste', {
    merk: 'Alle Äste an einer Gabel ergeben zusammen 1. Fehlt einer, ergänze bis 1.',
    clip: [
      ['Zweimal ziehen. Was kann passieren? Ein Baum zeigt es.', kugeln(3, 2)],
      ['Erster Zug: Rot oder Blau. Das sind zwei Äste an einer Gabel.', { k: 'baum', tree: [zweig('rot', '…'), zweig('blau', '…')] }],
      ['An den Ast kommt die Wahrscheinlichkeit. Rot: 3 von 5.', { k: 'baum', tree: [zweig('rot', '3/5'), zweig('blau', '…')] }],
      ['Was gehört an den blauen Ast?', { k: 'baum', tree: [zweig('rot', '3/5'), zweig('blau', '…')] }, { frage: ['{2/3}', '{2/5}'], ok: 1 }],
      ['Zwei Fünftel! 2 von allen 5 Kugeln sind blau. Zusammen sind die Äste 1.', { k: 'baum', tree: [zweig('rot', '3/5'), zweig('blau', '2/5')] }],
      ['Kugel zurück! Alles ist wie am Anfang. Jeder Ast bekommt dieselbe Gabel.', urne(3, 2, true)],
      ['Jeder Weg bis ans Ende ist ein Pfad. 2 Äste, dann je 2: Das sind 4 Pfade.', urne(3, 2, true, ['1', '2', '3', '4'])]
    ],
    zeig: [
      ['Im Beutel sind 4 rote und 3 blaue Kugeln. Du ziehst zweimal und legst zurück. Wie sieht der Baum aus?', kugeln(4, 3)],
      ['Erster Zug: 4 von 7 Kugeln sind rot, 3 von 7 sind blau. Probe: {4/7} + {3/7} = 1.', { k: 'baum', tree: [zweig('rot', '4/7'), zweig('blau', '3/7')] }],
      ['Die Kugel kommt zurück. Beim zweiten Zug sind wieder alle 7 da. An jede Gabel kommen dieselben Brüche.', baum2(['rot', 'blau'], ['4/7', '3/7'], ['…', '…', '…', '…'])],
      ['Fertig ist der Baum: 3 Gabeln, 4 Pfade. An jeder Gabel ergeben die Äste zusammen 1.', urne(4, 3, true)]
    ],
    anders: [
      ['Im Beutel sind 3 rote und 2 blaue Kugeln. Stell dir 50 Kinder vor. Jedes zieht einmal.', kugeln(3, 2)],
      ['3 von 5 Kugeln sind rot. Also ziehen etwa 30 der 50 Kinder Rot und 20 Blau.', { k: 'baum', tree: [zweig('rot', '30'), zweig('blau', '20')] }],
      ['Alle legen zurück und ziehen noch einmal. Jede Gruppe teilt sich wieder genauso auf.', baum2(['rot', 'blau'], ['30', '20'], ['18', '12', '12', '8'])],
      ['An keiner Gabel geht ein Kind verloren: 18 + 12 = 30 und 12 + 8 = 20. Darum ergeben die Äste zusammen 1.', big(['18 + 12 = 30', '12 + 8 = 20'])]
    ],
    gen: [
      (s, r) => {
        const a = z(r, 2, 6), b = z(r, 1, 6), N = a + b, B = (v, l) => (l ? '?' : '') + `${v}/${N}`, L = s === 1 ? [0, 1, 1, 0, 0, 1] : s === 2 ? [0, 1, 1, 1, 0, 1] : [1, 1, 1, 1, 1, 1];
        const t = baum2(['rot', 'blau'], [B(a, L[0]), B(b, L[1])], [B(a, L[2]), B(b, L[3]), B(a, L[4]), B(b, L[5])]);
        return art('baum', `${kuk(a, b)}. Du ziehst zweimal und legst jedes Mal zurück. Ergänze den Baum.`, 'Nach dem Zurücklegen ist der Beutel wieder wie am Anfang.', `Im Beutel sind ${N} Kugeln, ${a} davon rot und ${b} blau. Also steht an Rot ${q3(a, N)} und an Blau ${q3(b, N)}. Nach dem Zurücklegen sind wieder alle ${N} da. Darum hat jede Gabel dieselben Brüche.`, { tree: t.tree });
      },
      (s, r) => {
        if (s === 2) { const p = 5 * z(r, 3, 17), q = 100 - p; return zahl(`Ein Wurf trifft mit ${p} %. Welche Prozentzahl gehört an den Ast „daneben“?`, q, '%', 'Beide Äste ergeben zusammen 100 %.', `Jeder Wurf trifft oder geht daneben. Etwas anderes gibt es nicht. Zusammen sind das alle Würfe, also 100 %. Für „daneben“ bleibt der Rest: 100 % − ${p} % = ${q} %.`, { k: 'baum', tree: [zweig('Treffer', `${p} %`), zweig('daneben', '…')] }, { fallen: [[p, 'begriff', 'Das steht am anderen Ast. Beide zusammen ergeben 100 %.'], [100, 'begriff', '100 % haben beide Äste zusammen.'], [100 + p, 'operation', 'Der fehlende Ast ist der Rest bis 100 %.']] }); }
        const N = aus(r, s === 1 ? [5, 7, 9] : [7, 8, 9, 10, 12]), a = z(r, 1, N - 3), b = s === 1 ? 0 : z(r, 1, N - a - 1), c = N - a - b;
        return bruch(s === 1 ? `An einer Gabel steht an einem Ast ${q3(a, N)}. Was gehört an den anderen?` : `Eine Gabel hat drei Äste. An zweien stehen ${q3(a, N)} und ${q3(b, N)}. Was gehört an den dritten?`, c, N, 'Alle Äste an einer Gabel ergeben zusammen 1.', `Irgendein Ast kommt immer dran. Zusammen sind die Äste darum das Ganze, also ${q3(N, N)}. ${a + b === 1 ? '1 Teil ist' : `${a + b} Teile sind`} schon vergeben${b ? ` (${a} + ${b})` : ''}. Es fehlen ${N} − ${a + b} = ${c}, also ${q3(c, N)}${gek(c, N)}.`, { k: 'baum', tree: [zweig('A', `${a}/${N}`), ...(b ? [zweig('B', `${b}/${N}`)] : []), zweig(b ? 'C' : 'B', '…')] }, { fallen: [[[a + b, N], 'begriff', b ? 'Das sind die beiden bekannten Äste zusammen. Gesucht ist der Rest bis 1.' : 'Das steht schon am ersten Ast. Gesucht ist der Rest bis 1.'], [c, 'schritt', `So viele Teile fehlen. Ein Teil ist {1/${N}}. Schreib es als Bruch.`]], schritte: [[`1 sind ${N} von ${N} Teilen. Wie viele Teile fehlen noch?`, c]] });
      },
      (s, r) => {
        const w = s === 1 ? [['Münze', 2]] : [['Münze', 2], ['Würfel', 6], ['Glücksrad mit 3 Farben', 3], ['Glücksrad mit 4 Farben', 4]], [A, a] = aus(r, w), [B, b] = s === 3 ? aus(r, w.filter(x => x[0] !== A)) : [A, a], n = s === 1 ? z(r, 2, 5) : 2, x = s === 3 ? a * b : a ** n;
        const V = { Münze: 'wirfst eine Münze', Würfel: 'wirfst einen Würfel' }, t = q => V[q] || `drehst ein ${q}`;
        return zahl(s === 3 ? `Du ${t(A)}. Danach ${t(B).split(' ')[0]} du ${t(B).split(' ').slice(1).join(' ')}. Wie viele Pfade hat der Baum?` : `Du ${t(A)} ${n}-mal${s === 1 ? '' : ' hintereinander'}. Wie viele Pfade hat der Baum?`, x, 'Pfade', 'Jeder Ast bekommt eine neue Gabel. Wie viele Enden gibt es dann?', s === 3 ? `Zuerst gibt es ${a} Äste. An jedem davon hängt eine neue Gabel mit ${b} Ästen. Du hast also ${a}-mal ${b} Enden: ${a} · ${b} = ${x} Pfade.` : `An jeder Gabel gibt es ${a} Äste. An jedem Ende wächst beim nächsten Mal wieder so eine Gabel. Die Zahl der Enden wird also jedes Mal ${a}-mal so groß: ${Array(n).fill(a).join(' · ')} = ${x} Pfade.`, big(s === 3 ? [`erst ${a} Äste`, `dann je ${b}`] : [`pro Gabel ${a} Äste`, `${n} ${A[0] === 'G' ? 'Drehungen' : 'Würfe'}`]), { fallen: [[s === 3 ? a + b : a * n, 'operation', s === 3 ? 'Jeder Ast verzweigt sich neu. Dann nimmst du mal, nicht plus.' : 'Jeder Ast verzweigt sich neu. Nimm die Zahl der Äste mit sich selbst mal.'], [a, 'schritt', 'So viele Äste hat die erste Gabel. Danach geht es weiter.'], ...(n > 2 ? [[a ** (n - 1), 'schritt', 'Ein Wurf fehlt noch.']] : [])] });
      }
    ]
  });
  Fertig('baum.pfad', {
    merk: 'Lauf den Pfad entlang und nimm jede Zahl mal, an der du vorbeikommst.',
    clip: [
      ['Zweimal Rot, mit Zurücklegen. Wie wahrscheinlich ist das?', kugeln(3, 2)],
      ['Im Baum ist das der oberste Pfad: Rot, dann wieder Rot.', urne(3, 2, true)],
      ['Denk an 25 Kinder. {3/5} davon ziehen Rot: 15.', { k: 'baum', tree: [zweig('rot', '15'), zweig('blau', '10')] }],
      ['Von den 15 ziehen wieder {3/5} Rot. Wie viele sind das?', baum2(['rot', 'blau'], ['15', '10'], ['…', '…', '…', '…']), { frage: ['9 Kinder', '15 Kinder'], ok: 0 }],
      ['9 Kinder! {3/5} von den 15, nicht von allen. Das sind 9 von 25.', baum2(['rot', 'blau'], ['15', '10'], ['9', '6', '6', '4'])],
      ['Ein Anteil vom Anteil, das ist mal: {3/5} mal {3/5} ist {9/25}.', big('{3/5} · {3/5} = {9/25}')],
      ['Also: Lauf den Pfad entlang und nimm die Brüche an den Ästen mal.', urne(3, 2, true, ['9/25'])]
    ],
    zeig: [
      ['Eine rote und 3 blaue Kugeln. Du ziehst zweimal mit Zurücklegen. Wie wahrscheinlich ist erst Blau, dann Rot?', kugeln(1, 3)],
      ['Such den Pfad im Baum: vom Start zuerst zu Blau, von dort weiter zu Rot.', urne(1, 3, true)],
      ['An diesen zwei Ästen stehen {3/4} und {1/4}. Nimm sie mal: Zähler mal Zähler, Nenner mal Nenner.', big('{3/4} · {1/4} = {3/16}')],
      ['Die Wahrscheinlichkeit für erst Blau, dann Rot ist {3/16}.', urne(1, 3, true, [undefined, undefined, '3/16'])]
    ],
    anders: [
      ['Zweimal ziehen aus 3 roten und 2 blauen Kugeln. Mal ein Quadrat: 3 von 5 Streifen sind rot.', fig([[[[0, 0], [3, 0], [3, 5], [0, 5]], 'pink'], [[[3, 0], [5, 0], [5, 5], [3, 5]], 'blau']], [[1.5, 2.4, 'rot'], [4, 2.4, 'blau'], [1.5, -.65, '3'], [4, -.65, '2']])],
      ['Das war der erste Zug. Für den zweiten teilst du die Höhe genauso: 3 Reihen Rot, 2 Reihen Blau.', quadrat()],
      ['Erst Rot, dann Blau: Das sind 3 · 2 = 6 von 25 Kästchen, also {6/25}. Genau wie {3/5} · {2/5}.', quadrat(true)]
    ],
    gen: [
      (s, r) => {
        const a = z(r, 1, 3 + s), b = z(r, 1, 3 + s), N = a + b, [f, g] = [r() < .5, r() < .5], u = f ? a : b, v = g ? a : b, F = k => k ? 'Rot' : 'Blau';
        return bruch(s < 3 ? `${kuk(a, b)}. Du ziehst zweimal mit Zurücklegen. Wie wahrscheinlich ist ${f === g ? `zweimal ${F(f)}` : `erst ${F(f)}, dann ${F(g)}`}?` : `${kuk(a, b)}. Du ziehst dreimal mit Zurücklegen. Wie wahrscheinlich ist dreimal ${F(f)}?`, s < 3 ? u * v : u ** 3, s < 3 ? N * N : N ** 3, s < 3 ? 'Such den Pfad im Baum. Welche Brüche stehen an seinen Ästen?' : 'Der Baum zeigt nur zwei Züge. Beim dritten Zug stehen dieselben Brüche.', s < 3 ? `Lauf den Pfad entlang. Erster Ast: ${q3(u, N)} aller Versuche. Zweiter Ast: nur ${q3(v, N)} davon. Ein Anteil vom Anteil ist mal: ${q3(u, N)} · ${q3(v, N)} = ${q3(u * v, N * N)}${gek(u * v, N * N)}.` : `Der Pfad hat drei Äste. An jedem steht ${q3(u, N)}. Jedes Mal passt nur dieser Anteil von dem, was noch dabei ist. Darum mal: ${q3(u, N)} · ${q3(u, N)} · ${q3(u, N)} = ${q3(u ** 3, N ** 3)}${gek(u ** 3, N ** 3)}.`, urne(a, b, true), { fallen: s < 3 ? [...(u + v < 2 * N ? [[[u + v, N], 'operation', 'Entlang des Pfads nimmst du mal, nicht plus.']] : []), [[u, N], 'schritt', 'Das ist der erste Zug allein. Der zweite kommt noch dazu.'], [[u * v, N], 'rechnen', 'Nimm auch die Nenner mal, genau wie die Zähler.']] : [[[3 * u, N], 'operation', 'Entlang des Pfads nimmst du mal, nicht plus.'], [[u * u, N * N], 'schritt', 'Das sind zwei Züge. Es sind drei.'], [[u, N], 'schritt', 'Das ist ein Zug. Es sind drei.']], schritte: s < 3 ? [[`Zähler mal Zähler: Was ist ${u} · ${v}?`, u * v], [`Nenner mal Nenner: Was ist ${N} · ${N}?`, N * N]] : [[`Zähler: Was ist ${u} · ${u} · ${u}?`, u ** 3], [`Nenner: Was ist ${N} · ${N} · ${N}?`, N ** 3]] });
      },
      (s, r) => {
        const p = 10 * z(r, s === 1 ? 5 : 2, 9), q = s === 1 ? p : 10 * z(r, 3, 9), k = rund(p * q / 100), tr = s === 3 ? rund(p * (100 - q) / 100) : k;
        const Q = s === 1 ? `Lea trifft den Korb mit ${p} %. Wie wahrscheinlich trifft sie zweimal hintereinander?` : s === 2 ? `Der Bus ist mit ${p} % pünktlich, die Bahn mit ${q} %, egal was der Bus macht. Wie wahrscheinlich sind beide pünktlich?` : `Der Bus ist mit ${p} % pünktlich, die Bahn mit ${q} %, egal was der Bus macht. Wie wahrscheinlich ist nur der Bus pünktlich?`, b = s === 3 ? 100 - q : q;
        return zahl(Q, tr, '%', s === 3 ? 'Welche Prozentzahl gehört zu „Bahn nicht pünktlich“? Dann mal rechnen.' : `Rechne ${b} % von ${p} %. Das ist mal.`, `${s === 3 ? `Die Bahn ist mit 100 % − ${q} % = ${b} % nicht pünktlich, egal was der Bus macht. Gesucht sind ${b} % von den ${p} %, bei denen der Bus pünktlich ist. Das ist mal` : s === 2 ? `Der Bus ist mit ${p} % pünktlich. Die Bahn ist es mit ${q} %, egal was der Bus macht. Also auch bei ${q} % von den ${p} %. Ein Anteil vom Anteil ist mal` : `Beim ersten Wurf trifft sie mit ${p} %. Nur bei ${p} % davon trifft sie auch beim zweiten. Ein Anteil vom Anteil ist mal`}: ${de(p / 100)} · ${de(b / 100)} = ${de(tr / 100)}. Das sind ${de(tr)} %.`, s === 1 ? baum2(['ja', 'nein'], [`${p} %`, `${100 - p} %`], [`${p} %`, `${100 - p} %`, `${p} %`, `${100 - p} %`]) : tab(['pünktlich', 'ja', 'nein'], ['Bus', `${p} %`, `${100 - p} %`], ['Bahn', `${q} %`, `${100 - q} %`]), { fallen: [[p + b, 'operation', 'Mehr als eine Sache soll klappen. Das wird seltener, also mal statt plus.'], [p * b, 'einheit', 'Prozent heißt Hundertstel. Rechne mit Dezimalzahlen.'], ...(s === 3 ? [[k, 'ablesen', 'Hier wären beide pünktlich. Die Bahn soll aber zu spät sein.']] : [])], schritte: s === 3 ? [['Mit wie viel % ist die Bahn nicht pünktlich?', b], [`Wie viel sind ${b} % von ${p} %?`, tr]] : [['Stell dir 100 Versuche vor. Wie oft klappt das Erste?', p], [`Bei ${b} % davon klappt auch das Zweite. Wie oft ist das?`, tr]] });
      },
      (s, r) => {
        const n = s === 3 ? 3 : 2, w = r() < .5, A = aus(r, s === 1 ? ['eine 6', 'eine 1', 'eine 4'] : ['eine 6', 'eine gerade Zahl', 'eine Zahl über 4', 'eine 5 oder 6', 'keine 6']), g = { 'eine gerade Zahl': 3, 'eine Zahl über 4': 2, 'eine 5 oder 6': 2, 'keine 6': 5 }[A] || 1, G = ggt(g, 6), [a, b] = [g / G, 6 / G];
        return bruch(`Du würfelst ${n}-mal. Wie wahrscheinlich ist jedes Mal ${A}?`, a ** n, b ** n, `Schreib den Bruch für einen Wurf auf. Nimm ${n === 2 ? 'zwei' : 'drei'} davon mal.`, `Bei einem Wurf ${g === 1 ? 'passt 1' : `passen ${g}`} von 6 Zahlen: ${q3(g, 6)}${G > 1 ? ` = ${q3(a, b)}` : ''}. Beim nächsten Wurf klappt es wieder nur bei diesem Anteil davon. Darum mal: ${Array(n).fill(q3(a, b)).join(' · ')} = ${q3(a ** n, b ** n)}.`, { k: 'reihe', rows: Array(n).fill('?') }, { fallen: [[[n * a, b], 'operation', 'Alles soll nacheinander klappen. Dann nimmst du mal, nicht plus.'], [[a, b], 'schritt', `Das ist ein Wurf. Es sind ${n}.`], [[a, n * b], 'rechnen', 'Nimm den ganzen Bruch mit sich selbst mal.']], schritte: [['Wie viele von 6 Zahlen passen bei einem Wurf?', g], [`Zähler: Was ist ${Array(n).fill(g).join(' · ')}?`, g ** n], [`Nenner: Was ist ${Array(n).fill(6).join(' · ')}?`, 6 ** n]] });
      }
    ]
  });
  Fertig('baum.summe', {
    merk: 'Such alle passenden Pfade. Entlang rechnest du mal, dann zählst du die Pfade zusammen.',
    clip: [
      ['Zwei gleiche Farben ziehen. Wie wahrscheinlich ist das?', urne(3, 2, true)],
      ['Such zuerst die Pfade, die passen: Rot, Rot und Blau, Blau.', urne(3, 2, true, ['passt', undefined, undefined, 'passt'])],
      ['Entlang jedes Pfads mal: Rot, Rot hat {9/25}. Blau, Blau hat {4/25}.', urne(3, 2, true, ['9/25', undefined, undefined, '4/25'])],
      ['Beide Pfade passen. Was machst du mit den Brüchen?', big('{9/25}  [?]  {4/25}'), { frage: ['mal', 'plus'], ok: 1 }],
      ['Plus! 9 von 25 und noch 4 von 25. Zusammen sind es 13 von 25.', big('{9/25} + {4/25} = {13/25}')],
      ['Mal würde verkleinern. Zwei Pfade sind aber mehr als einer.', big(['{13/25} ist mehr', 'als {9/25}'])],
      ['Entlang des Pfads: mal. Mehrere Pfade: plus.', big(['entlang: [mal]', 'Pfade: [plus]'])]
    ],
    zeig: [
      ['3 rote und 2 blaue Kugeln. Du ziehst zweimal mit Zurücklegen. Wie wahrscheinlich ist genau einmal Rot?', kugeln(3, 2)],
      ['Es passen zwei Pfade: erst Rot, dann Blau und erst Blau, dann Rot.', big(['rot, blau', 'blau, rot'])],
      ['Jeder Pfad einzeln, mal rechnen: {3/5} · {2/5} = {6/25} und {2/5} · {3/5} = {6/25}.', urne(3, 2, true, [undefined, '6/25', '6/25'])],
      ['Beide Pfade zusammenzählen: {6/25} + {6/25} = {12/25}. So wahrscheinlich ist genau einmal Rot.', big('{6/25} + {6/25} = {12/25}')]
    ],
    anders: [
      ['3 rote und 2 blaue Kugeln, mit Zurücklegen. Lass 25 Kinder je zweimal ziehen und zähle.', baum2(['rot', 'blau'], ['15', '10'], ['9', '6', '6', '4'])],
      ['Genau einmal Rot haben 6 Kinder mit Rot, Blau und 6 Kinder mit Blau, Rot.', big('6 + 6 = 12')],
      ['Das sind 12 von 25 Kindern, also {12/25}. Kinder zählst du zusammen, darum auch die Pfade.', big('{12/25}')]
    ],
    gen: [
      (s, r) => {
        const a = z(r, 1, 3 + s), b = z(r, 1, 3 + s), N = a + b, gl = r() < .5, [x, y] = gl ? [a * a, b * b] : [a * b, a * b], Z = x + y, M = N * N;
        return bruch(`${kuk(a, b)}. Du ziehst zweimal mit Zurücklegen. Wie wahrscheinlich ${gl ? 'sind zwei gleiche Farben' : 'ist genau einmal Rot'}?`, Z, M, 'Welche Pfade passen? Rechne jeden entlang mal. Dann zähl sie zusammen.', `Es passen zwei Pfade. Entlang mal gerechnet hat ${gl ? 'Rot, Rot' : 'Rot, Blau'} ${q3(x, M)} und ${gl ? 'Blau, Blau' : 'Blau, Rot'} ${q3(y, M)}. Beide Pfade zählen, darum plus: ${q3(x, M)} + ${q3(y, M)} = ${q3(Z, M)}${gek(Z, M)}.`, urne(a, b, true, s === 1 ? [a * a, a * b, a * b, b * b].map(v => `${v}/${M}`) : []), { fallen: [[[x, M], 'schritt', 'Das ist ein Pfad. Es passt noch ein zweiter.'], [[y, M], 'schritt', 'Das ist ein Pfad. Es passt noch ein zweiter.'], [[x * y, M * M], 'operation', 'Verschiedene Pfade zählst du zusammen. Mal rechnest du entlang des Pfads.'], [[M - Z, M], 'ablesen', gl ? 'Das sind die Pfade mit zwei verschiedenen Farben.' : 'Das sind die Pfade mit zwei gleichen Farben.']], schritte: [[`Pfad ${gl ? 'Rot, Rot' : 'Rot, Blau'}: Der Nenner ist ${M}. Wie groß ist der Zähler?`, x], [`Pfad ${gl ? 'Blau, Blau' : 'Blau, Rot'}: Wie groß ist der Zähler?`, y], ['Wie viel sind beide Zähler zusammen?', Z]] });
      },
      (s, r) => {
        const p = 10 * z(r, 5, 9), q = s === 1 ? p : 10 * z(r, 2, 9), u = rund(p * (100 - q) / 100), v = rund((100 - p) * q / 100), beide = rund(p * q / 100), Z = rund(u + v);
        return zahl(s === 1 ? `Lea trifft den Korb mit ${p} %. Sie wirft zweimal. Wie wahrscheinlich trifft sie genau einmal?` : `Ampel 1 ist mit ${p} % grün, Ampel 2 mit ${q} %, egal was Ampel 1 zeigt. Wie wahrscheinlich ist genau eine grün?`, Z, '%', 'Genau einmal: Nur das Erste klappt oder nur das Zweite. Das sind zwei Pfade.', `Zwei Pfade passen. Entlang rechnest du mal. Ja, nein: ${de(p / 100)} · ${de((100 - q) / 100)} = ${de(u / 100)}. Nein, ja: ${de((100 - p) / 100)} · ${de(q / 100)} = ${de(v / 100)}. Beide Pfade zählen, darum plus: ${de(u / 100)} + ${de(v / 100)} = ${de(Z / 100)}. Das sind ${de(Z)} %.`, baum2(['ja', 'nein'], [`${p} %`, `${100 - p} %`], [`${q} %`, `${100 - q} %`, `${q} %`, `${100 - q} %`]), { fallen: [[u, 'schritt', 'Das ist ein Pfad. Es kann auch andersherum passieren.'], [v, 'schritt', 'Das ist ein Pfad. Es kann auch andersherum passieren.'], [beide, 'ablesen', 'Hier klappt es zweimal. Gefragt ist genau einmal.'], [rund(beide + Z), 'begriff', 'Hier ist „zweimal“ mit dabei. Gefragt ist genau einmal.']], schritte: [['Pfad „erst ja, dann nein“: Wie viel % sind das?', u], ['Pfad „erst nein, dann ja“: Wie viel % sind das?', v], ['Wie viel ist das zusammen?', Z]] });
      },
      (s, r) => {
        const S = s === 1 ? aus(r, [2, 3, 11, 12]) : s === 2 ? z(r, 3, 6) : z(r, 7, 11), n = 6 - Math.abs(S - 7), L = Array.from({ length: 6 }, (_, i) => i + 1).filter(i => S - i >= 1 && S - i <= 6).map(i => `${i} und ${S - i}`);
        return bruch(`Du wirfst zwei Würfel. Wie wahrscheinlich ist die Summe ${S}?`, n, 36, 'Schreib alle passenden Paare auf. Achte auf die Reihenfolge.', n === 1 ? `Zwei Würfel zeigen 6 · 6 = 36 Paare. Alle sind gleich wahrscheinlich, jedes hat {1/36}. Zur Summe ${S} passt nur eins: ${L[0]}. Also {1/36}.` : n > 4 ? `Zwei Würfel zeigen 6 · 6 = 36 Paare, jedes hat {1/36}. Es passen ${n}, von ${L[0]} bis ${L[n - 1]}. Vertauschte Paare zählen einzeln. Zusammen ${q3(n, 36)}${gek(n, 36)}.` : `Zwei Würfel zeigen 6 · 6 = 36 Paare, jedes hat {1/36}. Es passen: ${L.join(', ')}. Vertauschte Paare zählen einzeln. Zusammen ${q3(n, 36)}${gek(n, 36)}.`, { k: 'reihe', rows: ['?', '+', '?', '=', `${S}`] }, { fallen: [[[1, 11], 'begriff', 'Nicht alle Summen sind gleich wahrscheinlich. Zähle die Paare.'], ...(n > 1 ? [[[Math.ceil(n / 2), 36], 'schritt', 'Der erste und der zweite Würfel sind verschieden. Zähle auch die vertauschten Paare.']] : []), [[n, 12], 'schritt', 'Bei zwei Würfeln gibt es 6 · 6 Paare, nicht 6 + 6.']], schritte: [['Wie viele Paare gibt es bei zwei Würfeln insgesamt?', 36], [`Wie viele Paare haben die Summe ${S}?`, n]] });
      }
    ]
  });
  Fertig('baum.ohne', {
    merk: 'Ohne Zurücklegen: Zähl vor jedem Zug neu, was noch da ist. Dann erst den Bruch schreiben.',
    clip: [
      ['Ziehen ohne Zurücklegen. Was ändert sich am Baum?', kugeln(3, 2)],
      ['Erster Zug Rot: 3 von 5.', { k: 'baum', tree: [zweig('rot', '3/5'), zweig('blau', '2/5')] }],
      ['Die rote ist weg. Schau, was noch da ist.', kugeln(2, 2)],
      ['Wie wahrscheinlich ist jetzt wieder Rot?', kugeln(2, 2), { frage: ['{2/4}', '{3/5}'], ok: 0 }],
      ['2 von 4! Eine rote fehlt. Die zweite Gabel bekommt neue Zahlen.', { k: 'baum', tree: [zweig('rot', '3/5', [zweig('rot', '2/4'), zweig('blau', '2/4')]), zweig('blau', '2/5')] }],
      ['Nach Blau sind noch alle 3 roten da: Rot hat dann {3/4}.', urne(3, 2, false)],
      ['Zweimal Rot: {3/5} mal {2/4}. Das sind {6/20}.', urne(3, 2, false, ['6/20'])],
      ['Also: Zähl vor jedem Zug neu, was noch da ist.', big(['vor jedem Zug:', '[neu zählen]'])]
    ],
    zeig: [
      ['4 rote und 2 blaue Bonbons. Du nimmst zwei und isst sie. Wie wahrscheinlich ist zweimal Rot?', kugeln(4, 2)],
      ['Beim ersten Bonbon sind 4 von 6 rot.', big('{4/6}')],
      ['Jetzt fehlt ein rotes. Es sind noch 3 rote von 5.', kugeln(3, 2)],
      ['Entlang des Pfads mal: {4/6} · {3/5} = {12/30}.', urne(4, 2, false, ['12/30'])],
      ['Gekürzt ist das {2/5}, also 40 %.', big('{12/30} = {2/5}')]
    ],
    anders: [
      ['4 rote und 2 blaue Bonbons, du nimmst zwei. Gib ihnen Nummern: Rot ist 1 bis 4, Blau ist 5 und 6.', { k: 'reihe', rows: ['1', '2', '3', '4', '5', '6'] }],
      ['Für das erste hast du 6 Möglichkeiten, für das zweite noch 5. Das sind 30 Paare.', big('6 · 5 = 30')],
      ['Zwei rote: erst 4, dann 3 Möglichkeiten. Das sind 12 von 30 Paaren, also {12/30} = {2/5}.', big('4 · 3 = [12]')]
    ],
    gen: [
      (s, r) => {
        const a = z(r, 2, 3 + s), b = z(r, 2, 3 + s), N = a + b, erst = r() < .5, dann = r() < .5, o = dann ? (erst ? a - 1 : a) : (erst ? b : b - 1);
        return bruch(`${kuk(a, b)}. Zuerst ziehst du ${erst ? 'Rot' : 'Blau'} und legst nicht zurück. Wie wahrscheinlich ist dann ${dann ? 'Rot' : 'Blau'}?`, o, N - 1, 'Was ist jetzt noch im Beutel? Zähle neu.', `Eine ${erst ? 'rote' : 'blaue'} Kugel ist weg. Es bleiben ${N - 1} Kugeln. ${erst === dann ? `${dann ? 'Rote' : 'Blaue'} gibt es nur noch ${o}` : `Alle ${o} ${dann ? 'roten' : 'blauen'} sind noch da`}. Also ${q3(o, N - 1)}${gek(o, N - 1)}.`, kugeln(a, b), { fallen: [[[dann ? a : b, N], 'schritt', 'So war es vor dem ersten Zug. Eine Kugel fehlt jetzt.'], [[o, N], 'schritt', `Der Zähler stimmt. Insgesamt sind es aber nur noch ${N - 1} Kugeln.`], ...(erst === dann ? [[[o + 1, N - 1], 'schritt', `Es wurde schon eine ${dann ? 'rote' : 'blaue'} gezogen. Dann sind es weniger.`]] : [])], schritte: [['Wie viele Kugeln sind noch da?', N - 1], [`Wie viele davon sind ${dann ? 'rot' : 'blau'}?`, o]] });
      },
      (s, r) => {
        const a = z(r, 2, 3 + s), b = z(r, 2, 3 + s), N = a + b, M = N * (N - 1), art2 = s === 1 ? 0 : z(r, 0, 2), F = r() < .5, u = F ? a : b, v = F ? b : a;
        const [Q, Z, W, f] = [[`zweimal ${F ? 'Rot' : 'Blau'}`, u * (u - 1), `${q3(u, N)} · ${q3(u - 1, N - 1)}`, [[u * u, N * N], 'schritt', 'So wäre es mit Zurücklegen. Hier fehlt beim zweiten Zug eine Kugel.']], [`erst ${F ? 'Rot, dann Blau' : 'Blau, dann Rot'}`, u * v, `${q3(u, N)} · ${q3(v, N - 1)}`, [[u * v, N * N], 'schritt', 'So wäre es mit Zurücklegen. Beim zweiten Zug sind es insgesamt weniger Kugeln.']], ['zwei gleiche Farben', a * (a - 1) + b * (b - 1), `${q3(a * (a - 1), M)} + ${q3(b * (b - 1), M)}`, [[a * a + b * b, N * N], 'schritt', 'So wäre es mit Zurücklegen. Hier fehlt beim zweiten Zug eine Kugel.']]][art2];
        return bruch(`${kuk(a, b)}. Du ziehst zwei ohne Zurücklegen. Wie wahrscheinlich ${art2 === 2 ? 'sind' : 'ist'} ${Q}?`, Z, M, art2 === 2 ? 'Zwei Pfade passen. Beim zweiten Zug fehlt immer eine Kugel.' : 'Beim zweiten Zug fehlt eine Kugel. Dann mal entlang des Pfads.', art2 === 2 ? `Zwei Pfade passen. Beim zweiten Zug fehlt eine Kugel der ersten Farbe. Rot, Rot: ${q3(a, N)} · ${q3(a - 1, N - 1)} = ${q3(a * (a - 1), M)}. Blau, Blau: ${q3(b, N)} · ${q3(b - 1, N - 1)} = ${q3(b * (b - 1), M)}. Zusammen ${q3(Z, M)}${gek(Z, M)}.` : `Erster Zug: ${u} von ${N} sind ${F ? 'rot' : 'blau'}. ${art2 ? `Danach ist eine Kugel weg, aber alle ${v} ${F ? 'blauen' : 'roten'} sind noch da: ${v} von ${N - 1}` : `Danach fehlt eine davon: noch ${u - 1} von ${N - 1}`}. Entlang des Pfads mal: ${W} = ${q3(Z, M)}${gek(Z, M)}.`, s === 1 ? urne(a, b, false) : kugeln(a, b), { fallen: [f, ...(art2 === 2 ? [[[a * (a - 1), M], 'schritt', 'Das ist zweimal Rot. Zweimal Blau passt auch.'], [[b * (b - 1), M], 'schritt', 'Das ist zweimal Blau. Zweimal Rot passt auch.']] : [[[u, N], 'schritt', 'Das ist der erste Zug allein. Der zweite kommt noch dazu.']])], schritte: art2 === 2 ? [[`Der Nenner ist ${N} · ${N - 1} = ${M}. Zähler für zweimal Rot: Was ist ${a} · ${a - 1}?`, a * (a - 1)], [`Zähler für zweimal Blau: Was ist ${b} · ${b - 1}?`, b * (b - 1)], ['Wie viel sind beide Zähler zusammen?', Z]] : [[`Nenner: Was ist ${N} · ${N - 1}?`, M], [`Zähler: Was ist ${u} · ${art2 ? v : u - 1}?`, Z]] });
      },
      (s, r) => {
        if (s === 1) { const a = z(r, 2, 5), b = z(r, 2, 5), N = a + b, M = N - 1; return wahl(r, `${a} rote, ${b} blaue Kugeln, ohne Zurücklegen. Erst kam Rot. Welche Zahlen stehen an der nächsten Gabel?`, `Rot ${q3(a - 1, M)}, Blau ${q3(b, M)}`, [[`Rot ${q3(a, N)}, Blau ${q3(b, N)}`, 'schritt', 'So war es am Anfang. Eine rote Kugel ist jetzt weg.'], [`Rot ${q3(a, M)}, Blau ${q3(b - 1, M)}`, 'ablesen', 'Welche Farbe wurde gezogen? Diese Farbe wird weniger.']], 'Eine rote Kugel ist weg. Zähle, was noch da ist.', `Die gezogene rote Kugel fehlt jetzt. Es bleiben ${a === 2 ? 'eine' : a - 1} rote und ${b} blaue, zusammen ${M}. Darum ist der Nenner ${M}. Nur Rot wird weniger, Blau bleibt bei ${b}.`, kugeln(a, b)); }
        const n = z(r, 4, 8), m = z(r, 3, n), N = n + m, M = N * (N - 1), beide = s === 2; return bruch(`${n} Mädchen und ${m} Jungen losen zwei Kinder aus. Wie wahrscheinlich ${beide ? 'sind beide Mädchen' : 'ist genau ein Mädchen dabei'}?`, beide ? n * (n - 1) : 2 * n * m, M, beide ? 'Beim zweiten Los fehlt schon ein Mädchen.' : 'Es gibt zwei Pfade: Mädchen, Junge und Junge, Mädchen.', beide ? `Erstes Los: ${n} von ${N} sind Mädchen. Danach fehlt ein Mädchen: noch ${n - 1} von ${N - 1}. Beides soll klappen, also mal: ${q3(n, N)} · ${q3(n - 1, N - 1)} = ${q3(n * (n - 1), M)}${gek(n * (n - 1), M)}.` : `Mädchen, Junge: ${q3(n, N)} · ${q3(m, N - 1)} = ${q3(n * m, M)}. Junge, Mädchen: ${q3(m, N)} · ${q3(n, N - 1)} ist genauso viel. Beide Pfade zählen: 2 · ${q3(n * m, M)} = ${q3(2 * n * m, M)}${gek(2 * n * m, M)}.`, tab(['Mädchen', 'Jungen'], [`${n}`, `${m}`]), { fallen: beide ? [[[n * n, N * N], 'schritt', 'Ein Kind kann nicht zweimal gelost werden. Beim zweiten Los sind es weniger.'], [[n, N], 'schritt', 'Das ist das erste Los. Das zweite kommt noch dazu.']] : [[[n * m, M], 'schritt', 'Das ist ein Pfad. Es geht auch andersherum.'], [[2 * n * m, N * N], 'schritt', 'Ein Kind kann nicht zweimal gelost werden. Beim zweiten Los sind es weniger.']], schritte: beide ? [[`Nenner: Was ist ${N} · ${N - 1}?`, M], [`Zähler: Was ist ${n} · ${n - 1}?`, n * (n - 1)]] : [[`Nenner: Was ist ${N} · ${N - 1}?`, M], [`Zähler für einen Pfad: Was ist ${n} · ${m}?`, n * m], ['Wie viel ist das bei zwei Pfaden?', 2 * n * m]] });
      }
    ]
  });
  Fertig('baum.mindestens', {
    merk: 'Bei „mindestens einmal“: Rechne aus, dass es nie klappt. Zieh das von 1 ab.',
    clip: [
      ['Mindestens eine Sechs in zwei Würfen. Wie wahrscheinlich?', big(['1. Wurf: ?', '2. Wurf: ?'])],
      ['Mindestens eine heißt: eine oder zwei. Drei Pfade passen.', baum2(['6', 'keine'], ['1/6', '5/6'], ['1/6', '5/6', '1/6', '5/6'], ['ja', 'ja', 'ja', 'nein'])],
      ['Nur ein Pfad passt nicht. Was rechnest du schneller aus?', big(['3 Pfade: ja', '1 Pfad: nein']), { frage: ['die drei „ja“', 'das eine „nein“'], ok: 1 }],
      ['Das eine Nein! Nie eine Sechs: {5/6} mal {5/6} ist {25/36}.', big('{5/6} · {5/6} = {25/36}')],
      ['Einer der vier Pfade passiert sicher. Zusammen ergeben sie 1.', big('[ja] + {25/36} = 1')],
      ['Der Rest bis 1 ist die Antwort: {11/36}.', big('1 − {25/36} = {11/36}')],
      ['Merk dir: 1 minus „nie“.', big('1 − [nie]')]
    ],
    zeig: [
      ['Lea trifft mit 80 %. Sie wirft zweimal. Wie wahrscheinlich trifft sie mindestens einmal?', baum2(['ja', 'nein'], ['80 %', '20 %'], ['80 %', '20 %', '80 %', '20 %'])],
      ['Das Gegenteil ist: Sie trifft nie. Ein Wurf geht mit 20 % daneben.', big('nie = [nein, nein]')],
      ['Zweimal daneben: 0,2 · 0,2 = 0,04. Das sind 4 %.', big('0,2 · 0,2 = 0,04')],
      ['Der Rest ist „mindestens einmal“: 100 % − 4 % = 96 %.', big('100 % − 4 % = 96 %')]
    ],
    anders: [
      ['Lea trifft mit 80 %. Lass sie 100-mal je zwei Würfe machen. Der erste Wurf geht 20-mal daneben.', { k: 'baum', tree: [zweig('ja', '80'), zweig('nein', '20')] }],
      ['Bei diesen 20 geht auch der zweite Wurf in 4 Fällen daneben.', baum2(['ja', 'nein'], ['80', '20'], ['64', '16', '16', '4'])],
      ['Nur in diesen 4 Fällen trifft sie nie. In den anderen 96 von 100 trifft sie mindestens einmal: 96 %.', model('100', 96, 4)]
    ],
    gen: [
      (s, r) => {
        const rad = (N, a) => [N, a, `Ein Rad hat ${N} gleiche Felder, ${['', '1 ist', '2 sind', '3 sind'][a]} golden. Du drehst`, 'Gold'], M5 = [2, 1, 'Du wirfst eine Münze', 'Kopf'], W6 = [3, 1, 'Du würfelst', 'eine 5 oder 6'];
        const [N, a, ding, was] = aus(r, s === 1 ? [M5, rad(3, 1), rad(4, 1), rad(5, 1), rad(5, 2)] : s === 2 ? [[6, 1, 'Du würfelst', 'eine 6'], [6, 1, 'Du würfelst', 'eine 1'], W6, rad(5, 2), rad(8, 3)] : [M5, W6, rad(4, 1), rad(5, 1), rad(5, 2)]), n = s === 3 ? 3 : 2, q = N - a, M = N ** n, Q = q ** n, kopf = `${ding} ${n}-mal.`;
        return bruch(`${kopf} Wie wahrscheinlich ist mindestens einmal ${was}?`, M - Q, M, `Rechne zuerst aus: ${n}-mal nacheinander klappt es nicht.`, `„Nie“ ist nur ein Pfad: ${Array(n).fill(q3(q, N)).join(' · ')} = ${q3(Q, M)}. Alle anderen Pfade passen. Alle Pfade zusammen sind 1. Also bleibt: 1 − ${q3(Q, M)} = ${q3(M - Q, M)}${gek(M - Q, M)}.`, s === 1 ? baum2(['ja', 'nein'], [`${a}/${N}`, `${q}/${N}`], [`${a}/${N}`, `${q}/${N}`, `${a}/${N}`, `${q}/${N}`]) : { k: 'baum', tree: [zweig('ja', `${a}/${N}`), zweig('nein', `${q}/${N}`)] }, { fallen: [[[Q, M], 'schritt', 'Das ist „nie“. Zieh es noch von 1 ab.'], ...(n * a < N ? [[[n * a, N], 'operation', 'Zusammenzählen passt hier nicht. „Zweimal“ würde doppelt zählen.']] : []), [[a ** n, M], 'begriff', `Das ist „jedes Mal“. Gefragt ist mindestens einmal.`]], schritte: [[`„Nie“, Nenner: Was ist ${Array(n).fill(N).join(' · ')}?`, M], [`„Nie“, Zähler: Was ist ${Array(n).fill(q).join(' · ')}?`, Q], [`Wie viele Teile fehlen bis ${M}?`, M - Q]] });
      },
      (s, r) => {
        const p = s === 2 ? aus(r, [50, 60, 70, 80, 90]) : aus(r, [10, 20, 30, 40, 50]), q = 100 - p, n = s === 3 ? 3 : 2, p2 = s === 2 ? aus(r, [60, 70, 80, 90].filter(k => k !== p)) : p, q2 = 100 - p2, nie = s === 3 ? rund(q ** 3 / 1e4) : rund(q * q2 / 100), Z = rund(100 - nie);
        return zahl(s === 2 ? `Wecker A klingelt mit ${p} %, Wecker B mit ${p2} %, egal was A macht. Wie wahrscheinlich klingelt mindestens einer?` : `Ein Torwart hält jeden Schuss mit ${p} %. Es kommen ${n} Schüsse. Wie wahrscheinlich hält er mindestens einen?`, Z, '%', 'Rechne zuerst aus, dass es nie klappt. Dann von 100 % abziehen.', `${s === 2 ? `A klingelt mit ${q} % nicht. B klingelt mit ${q2} % nicht, egal was A macht. Keiner klingelt` : `Ein Schuss geht mit ${q} % ins Tor. Der Torwart hält keinen`}: ${s === 3 ? Array(3).fill(de(q / 100)).join(' · ') : `${de(q / 100)} · ${de(q2 / 100)}`} = ${de(nie / 100)}, also ${de(nie)} %. Sonst ${s === 2 ? 'klingelt mindestens einer' : 'hält er mindestens einen'}: 100 % − ${de(nie)} % = ${de(Z)} %.`, s === 2 ? tab(['klingelt', 'ja', 'nein'], ['A', `${p} %`, `${q} %`], ['B', `${p2} %`, `${q2} %`]) : { k: 'baum', tree: [zweig('hält', `${p} %`), zweig('Tor', `${q} %`)] }, { fallen: [[nie, 'schritt', 'Das ist „nie“. Zieh es noch von 100 % ab.'], [s === 3 ? 3 * p : p + p2, 'operation', 'Zusammenzählen passt hier nicht. Klappt es mehrmals, würde es doppelt zählen.'], [s === 3 ? rund(p ** 3 / 1e4) : rund(p * p2 / 100), 'begriff', 'Das ist „jedes Mal“. Gefragt ist mindestens einmal.']], schritte: [s === 2 ? ['Mit wie viel % klingelt A nicht?', q] : ['Mit wie viel % hält er einen Schuss nicht?', q], ['Wie viel % sind „nie“?', nie], ['Wie viel fehlt bis 100 %?', Z]] });
      },
      (s, r) => {
        const n = s === 1 ? 2 : z(r, 3, 5), [A, G, F] = aus(r, [['mindestens eine Sechs', 'keine Sechs', 'genau eine Sechs'], ['mindestens ein Treffer', 'kein Treffer', 'genau ein Treffer'], ['mindestens einmal Kopf', 'niemals Kopf', 'genau einmal Kopf'], ['mindestens ein Tor', 'kein Tor', 'genau ein Tor'], ['mindestens ein Gewinn', 'kein Gewinn', 'genau ein Gewinn']]);
        return wahl(r, `Was ist das Gegenteil von „${A}“ bei ${n} Versuchen?`, G, [[F, 'begriff', 'Das gehört zu „mindestens eins“ dazu. Das Gegenteil hat damit nichts gemeinsam.'], [`${n}-mal`, 'begriff', `Auch ${n}-mal ist „mindestens eins“. Was bleibt dann übrig?`]], 'Mindestens eins heißt: 1 oder mehr. Was bleibt übrig?', `Bei ${n} Versuchen klappt es 0-mal bis ${n}-mal. Zu „${A}“ gehört alles ab 1-mal. Das Gegenteil ist der Rest. Das ist nur 0-mal, also: ${G}.`, tab(['Anzahl', '0', '1', n === 2 ? '2' : `2 bis ${n}`], ['passt?', '…', 'ja', 'ja']));
      }
    ]
  });
  Fertig('baum.prognose', {
    merk: 'Wahrscheinlichkeit mal Anzahl der Versuche. So oft erwartest du es ungefähr.',
    clip: [
      ['100 Kinder ziehen zweimal. Wie viele ziehen zweimal Rot?', kugeln(3, 2)],
      ['Erster Zug: {3/5} von 100 Kindern ziehen Rot. Das sind 60.', { k: 'baum', tree: [zweig('rot', '60'), zweig('blau', '40')] }],
      ['Alle legen zurück. Von den 60 ziehen wieder {3/5} Rot: Du erwartest 36.', baum2(['rot', 'blau'], ['60', '40'], ['36', '24', '24', '16'])],
      ['Kürzer: Pfad mal Anzahl. {9/25} von 100 sind auch 36.', big(['{3/5} · {3/5} = {9/25}', '{9/25} · 100 = 36'])],
      ['Ziehen in echt genau 36 Kinder zweimal Rot?', big('genau 36 ?'), { frage: ['Ja, genau 36', 'Nein, ungefähr 36'], ok: 1 }],
      ['Nein, ungefähr! 33 oder 40 sind normal. Nur 10 wären auffällig.', tab(['gezählt', 'Urteil'], ['33', 'normal'], ['40', 'normal'], ['10', 'auffällig'])],
      ['Also: Wahrscheinlichkeit mal Anzahl. So oft erwartest du es ungefähr.', big('{9/25} · 100 ≈ 36')]
    ],
    zeig: [
      ['2 rote, 1 blaue Kugel. 90 Kinder ziehen zweimal mit Zurücklegen. Wie viele ziehen erst Rot, dann Blau?', kugeln(2, 1)],
      ['Erst der Pfad: {2/3} · {1/3} = {2/9}.', urne(2, 1, true, [undefined, '2/9'])],
      ['Dann {2/9} von 90: 90 : 9 = 10 und 10 · 2 = 20.', big('90 : 9 · 2 = 20')],
      ['Probe am Baum: 60 Kinder ziehen zuerst Rot. Ein Drittel davon zieht dann Blau: 20.', baum2(['rot', 'blau'], ['60', '30'], ['40', '20', '20', '10'])],
      ['Du erwartest ungefähr 20 Kinder. Genau 20 müssen es nicht sein.', big('≈ 20 Kinder')]
    ],
    anders: [
      ['Ein Rad gewinnt bei Blau: 1 von 4 Feldern. Statt zu rechnen kannst du drehen und zählen.', { k: 'wheel', cells: ['blau', 'gelb', 'gelb', 'gelb'] }],
      ['Bei 20 Drehungen kommen vielleicht 7 Gewinne. Das sind 35 %, weit weg von 25 %.', tab(['gedreht', 'Gewinne', 'Anteil'], ['20', '7', '35 %'])],
      ['Bei 2000 Drehungen sind es etwa 506 Gewinne, also 25,3 %. Je mehr Versuche, desto näher an {1/4}.', tab(['gedreht', 'Gewinne', 'Anteil'], ['20', '7', '35 %'], ['200', '46', '23 %'], ['2000', '506', '25,3 %'])],
      ['Darum passt die Vorhersage bei vielen Versuchen am besten: {1/4} von 2000 sind 500.', big('{1/4} · 2000 = 500')]
    ],
    gen: [
      (s, r) => {
        const a = z(r, 1, 1 + s), b = z(r, 1, 1 + s) + (s === 1 ? 1 : 0), N = a + b, [f, g] = [r() < .5, r() < .5], u = f ? a : b, v = g ? a : b, F = k => k ? 'Rot' : 'Blau';
        if (s === 1) { const k = 10 * z(r, 2, 12), G = k * N, x = u * k; return zahl(`Im Beutel: ${kuk(a, b)}. Du ziehst ${G}-mal mit Zurücklegen. Wie oft erwartest du ${F(f)}?`, x, '-mal', `Welcher Anteil ist ${f ? 'rot' : 'blau'}? Nimm diesen Teil von ${G}.`, `${u} von ${N} Kugeln ${u === 1 ? 'ist' : 'sind'} ${f ? 'rot' : 'blau'}. Das ist der Anteil ${q3(u, N)}. Diesen Anteil erwartest du auch bei den Zügen. ${q3(u, N)} von ${G}: ${G} : ${N} = ${k}${u > 1 ? `, mal ${u} sind ${x}` : ''}. Ungefähr ${x}. Genau ${x} müssen es nicht sein.`, kugeln(a, b), { fallen: [[G - x, 'ablesen', `Das ist die andere Farbe. Gefragt ist ${F(f)}.`], [k, 'schritt', `Das gilt für eine einzelne Kugel. Wie viele sind ${f ? 'rot' : 'blau'}?`], [G / 2, 'begriff', 'So wäre es, wenn beide Farben gleich oft da sind.']], schritte: [[`Teile ${G} durch alle ${N} Kugeln. Was kommt heraus?`, k], [`${u} davon ${u === 1 ? 'passt' : 'passen'}. Wie oft ist das?`, x]] }); }
        const k = z(r, 2, 10), G = k * N * N, x = u * v * k; return zahl(`${kuk(a, b)}. ${G} Kinder ziehen zweimal mit Zurücklegen. Bei wie vielen erwartest du ${f === g ? `zweimal ${F(f)}` : `erst ${F(f)}, dann ${F(g)}`}?`, x, 'Kinder', 'Schick alle Kinder durch den Baum. Teile sie an jeder Gabel auf.', `Erster Zug: ${q3(u, N)} von ${G} Kindern ziehen ${F(f)}. Das sind ${u * k * N}. Von diesen ziehen ${q3(v, N)} dann ${F(g)}: ${x} Kinder. So viele erwartest du ungefähr.`, urne(a, b, true), { fallen: [[u * k * N, 'schritt', 'Das ist der erste Zug. Danach teilt sich die Gruppe noch einmal.'], ...(v > 1 ? [[u * k, 'schritt', `Beim zweiten Zug passen ${v} Kugeln, nicht eine.`]] : [])], schritte: [[`Wie viele Kinder ziehen zuerst ${F(f)}?`, u * k * N], [`Wie viele davon ziehen dann ${F(g)}?`, x]] });
      },
      (s, r) => {
        const E = aus(r, [50, 60, 80, 120]), nah = r() < .5, d = nah ? z(r, 2, 6) : Math.round(E * .6) + z(r, 0, 5), P = r() < .5 ? 1 : -1, x = E + P * d, G = 4 * E, J = 'Das passt, kleine Abweichungen sind normal', K = 'Das ist auffällig, ich prüfe das Rad';
        return wahl(r, `Ein Rad soll mit {1/4} gewinnen. Bei ${G} Drehungen gab es ${x} Gewinne. Was sagst du dazu?`, nah ? J : K, [[nah ? K : J, 'begriff', nah ? `Rechne aus, was du erwartest. Wie weit liegt ${x} davon weg?` : `Rechne aus, was du erwartest. Ist ${x} noch in der Nähe?`], ['Es muss genau ein Viertel sein', 'begriff', 'Der Zufall trifft fast nie genau die Vorhersage. Er schwankt.']], `Wie viele Gewinne erwartest du bei ${G} Drehungen?`, `Erwartet sind {1/4} von ${G}, also ${E} Gewinne. ${nah ? `${x} liegt nah dran. Genau ${E} kommt selten heraus, kleine Abweichungen sind normal.` : `${x} liegt sehr weit weg. So stark schwankt der Zufall bei ${G} Drehungen fast nie. Darum lohnt es sich, das Rad zu prüfen.`}`, { k: 'wheel', cells: ['blau', 'gelb', 'gelb', 'gelb'] });
      },
      (s, r) => {
        const p = 5 * z(r, 2, 12), G = 20 * z(r, 3, 15), x = rund(G * p / 100);
        if (s < 3) return zahl(`Bei einem Los gewinnst du mit ${p} %. Es werden ${G} Lose verkauft. Wie viele Gewinne erwartest du?`, x, 'Gewinne', `Wahrscheinlichkeit mal Anzahl: Wie viel sind ${p} % von ${G}?`, `Von je 100 Losen gewinnen etwa ${p}. Bei ${G} Losen erwartest du darum ${p} % von ${G}: ${de(p / 100)} · ${G} = ${de(x)}. Ungefähr ${de(x)} Gewinne. Genau ${de(x)} müssen es nicht sein.`, big(`${p} % von ${G}`), { fallen: [[G - x, 'ablesen', 'Das sind die Nieten. Gefragt sind die Gewinne.'], [p, 'begriff', `${p} gilt für 100 Lose. Hier sind es ${G}.`], [p * G, 'einheit', 'Prozent heißt Hundertstel. Teile noch durch 100.']] });
        const q = aus(r, [10, 20, 25, 40, 50]), y = q * z(r, 2, 9) / 5, n = y * 100 / q; return zahl(`Ein Los gewinnt mit ${q} %. Du möchtest ungefähr ${y} Gewinne. Wie viele Lose brauchst du dafür?`, n, 'Lose', `${y} Gewinne sind ${q} % von allen Losen. Wie viele sind 100 %?`, `Etwa ${q} % der Lose gewinnen. Die ${y} Gewinne sollen also ${q} % von allen Losen sein. Rückwärts von mal ist geteilt: ${y} : ${de(q / 100)} = ${n}. Probe: ${q} % von ${n} sind ${y}.`, tab([`${q} %`, `${y} Lose`], ['100 %', '…']), { fallen: [[rund(y * q / 100), 'operation', `Das wären ${q} % von ${y}. Gesucht ist die ganze Menge.`], [n - y, 'schritt', 'Das sind die Nieten. Gefragt sind alle Lose.'], [y * q, 'operation', 'Hier wurde malgenommen. Rechne rückwärts von mal.']], schritte: [...(q === 10 ? [] : [[`${q} % sind ${y} Lose. Wie viele Lose sind ${q === 25 ? 50 : 10} %?`, q === 25 ? 2 * y : rund(y * 10 / q)]]), ['Wie viele Lose sind 100 %?', n]] });
      }
    ]
  });
})();
