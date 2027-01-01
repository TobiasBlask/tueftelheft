// Fertigkeiten Klasse 3 und 4: Einmaleins und Teilen (mal3), Daten und Zufall (daten4)
(() => {
  const { z, aus, mische, zahl, wahl, big, tab, welt } = Werk, { T } = Bau;

  // ---------- Bilder ----------
  /** Punktefeld mit zl Reihen zu je sp Punkten */
  const pf = (zl, sp, x) => ({ k: 'punkte', feld: [zl, sp], ...x });
  /** Umrandete Gruppen. Mit { rest: n } liegen n übrige Dinge gestrichelt und andersfarbig daneben. */
  const gr = (g, x) => ({ k: 'punkte', gruppen: g, ...x });
  const reihe = (...rows) => ({ k: 'reihe', rows: rows.map(String) });
  const model = (total, ...parts) => ({ k: 'model', total: `${total}`, parts: parts.map(String) });
  const saeulen = (labels, vals, x) => ({ k: 'chart', labels, vals, max: Math.max(10, ...vals.map(v => v ?? 0)), ...x });
  /** Zerlegtes Rechteck (Malfeld). cols und rows: [[Text, Breite im Bild], …], mitte: Texte in den Feldern */
  const rechteck = (cols, rows, mitte) => { const poly = [], lab = []; let y = 0; rows.forEach(([t, h], j) => { lab.push([.6, y + h / 2, t]); let x = 1.4; cols.forEach(([, w], i) => { poly.push([[[x, y], [x + w, y], [x + w, y + h], [x, y + h]], (i + j) % 2 ? 'gelb' : 'blau']); if (mitte) lab.push([x + w / 2, y + h / 2, mitte[j][i]]); x += w; }); y += h; }); let x = 1.4; cols.forEach(([t, w]) => { lab.push([x + w / 2, y + .5, t]); x += w; }); return { k: 'figur', nogrid: true, label: 'Zerlegtes Rechteck', poly, lab }; };
  const malfeld = (a, z0, e, m) => rechteck([[`${z0}`, 5], [`${e}`, 2.2]], [[`${a}`, 2.6]], m && [m.map(String)]);
  /** Baum zum Zählen. A: Äste, B: Zweige. x.nur: nur dieser Ast hat Zweige, x.num: Enden durchzählen, x.fehlt: [i, j] ist ein Fragezeichen, x.enden: Texte an den Enden */
  const ast = (n, kids, end) => ({ n, p: '', ...(kids ? { kids } : {}), ...(end === undefined ? {} : { end }) });
  const baum = (A, B, x = {}) => ({ k: 'baum', tree: A.map((a, i) => ast(a, x.nur !== undefined && i !== x.nur ? null : B.map((b, j) => ast(x.fehlt && x.fehlt[0] === i && x.fehlt[1] === j ? '?' : b, null, x.num ? `${i * B.length + j + 1}` : x.enden ? x.enden[i][j] : undefined)))) });

  const summe = v => v.reduce((a, b) => a + b, 0);
  const versch = (r, n, u, o) => { const v = []; while (v.length < n) { const x = z(r, u, o); if (!v.includes(x)) v.push(x); } return v; };
  const NAMEN = ['Ali', 'Mia', 'Ben', 'Lena', 'Noah', 'Ida', 'Emil', 'Sara'];

  // ---------- Einmaleins: von der Kernaufgabe zur neuen Aufgabe ----------
  // a · b = k · b und noch d · b dazu (bei 9: 10 · b und eine Reihe weg)
  const HILF = { 3: [2, 1], 4: [2, 2], 6: [5, 1], 7: [5, 2], 8: [4, 4], 9: [10, -1] };
  const feldZu = (a, b) => a === 9 ? pf(10, b, { zeilenstrich: 9 }) : pf(a, b, { zeilenstrich: HILF[a][0] });
  const wegZu = (a, b) => { const [k, d] = HILF[a]; return a === 9 ? `10 · ${b} = ${10 * b}. Eine Reihe weg: ${10 * b} − ${b} = ${9 * b}.` : k === d ? `${k} · ${b} = ${k * b}. Das Doppelte: ${k * b} + ${k * b} = ${a * b}.` : `${k} · ${b} = ${k * b} und ${d} · ${b} = ${d * b}. Zusammen: ${k * b} + ${d * b} = ${a * b}.`; };
  const tippZu = (a, b) => a === 9 ? 'Denk dir eine zehnte Reihe dazu. Was musst du danach wieder wegnehmen?' : a === 4 || a === 8 ? `Rechne zuerst ${a / 2} · ${b}. Was machst du dann mit dem Ergebnis?` : `Du kennst ${HILF[a][0]} · ${b}. Wie viele Reihen fehlen noch?`;
  const fallenZu = (a, b) => {
    const [k, d] = HILF[a], p = a * b, kern = k * b;
    return [
      a === 9 ? [kern, 'schritt', `Das ist 10 · ${b}. Nimm noch eine Reihe mit ${b} weg.`] : k === d ? [kern, 'schritt', `Das ist erst ${k} · ${b}. Verdopple noch.`] : [kern, 'schritt', `Das ist erst ${k} · ${b}. Es ${d === 1 ? 'fehlt noch eine Reihe' : `fehlen noch ${d} Reihen`} mit ${b}.`],
      ...(a === 9 ? [[kern - 1, 'regel', `Nimm eine ganze Reihe mit ${b} weg, nicht nur 1.`], [kern - 9, 'regel', `Weg muss eine Reihe mit ${b}, nicht 9.`], [kern + b, 'operation', `9 Reihen sind weniger als 10 Reihen. Zieh die ${b} ab.`]]
        : k === d ? [[kern + b, 'rechnen', `Das ist ${k + 1} · ${b}. Für ${a} · ${b} brauchst du ${k} · ${b} zweimal.`], [kern + k, 'regel', `Es kommen ${k} Reihen mit je ${b} dazu, nicht nur ${k}.`]]
          : [[kern + d, 'regel', `Es ${d === 1 ? 'kommt eine ganze Reihe' : `kommen ${d} ganze Reihen`} mit ${b} dazu, nicht nur ${d}.`], ...(kern + a === p + b ? [] : [[kern + a, 'regel', `Dazu kommt ${d} · ${b}, nicht ${a}.`]])]),
      [p + b, 'rechnen', `Das ist ${a + 1} · ${b}. Du bist eine Reihe zu weit.`], [p - b, 'rechnen', `Das ist ${a - 1} · ${b}. Es fehlt noch eine Reihe.`], [a + b, 'operation', `Du hast plus gerechnet. ${a} · ${b} heißt: ${a} Reihen mit je ${b}.`]
    ];
  };
  /** Ausrechnen über die Kernaufgabe */
  const malGen = liste => (s, r) => {
    const a = aus(r, liste), b0 = s === 1 ? z(r, 2, 5) : z(r, 6, 9), b = s === 3 && b0 === a ? (a === 9 ? 8 : a + 1) : b0, p = a * b, [k, d] = HILF[a];
    const schritte = a === 9 ? [[`Wie viel ist 10 · ${b}?`, 10 * b], [`Nimm eine Reihe mit ${b} weg. Wie viel bleibt?`, p]]
      : a === 8 ? [[`Wie viel ist 2 · ${b}?`, 2 * b], [`Verdopple: Wie viel ist 4 · ${b}?`, 4 * b], [`Verdopple noch einmal: Wie viel ist 8 · ${b}?`, p]]
        : k === d ? [[`Wie viel ist ${k} · ${b}?`, k * b], [`Verdopple ${k * b}. Wie viel ist das?`, p]]
          : d === 1 ? [[`Wie viel ist ${k} · ${b}?`, k * b], [`Dazu kommt noch eine Reihe mit ${b}. Wie viel ist es zusammen?`, p]]
            : [[`Wie viel ist ${k} · ${b}?`, k * b], [`Wie viel ist ${d} · ${b}?`, d * b], ['Zähle beides zusammen.', p]];
    return zahl(s === 3 ? `Wie viel ist ${b} · ${a}? Die Tauschaufgabe ${a} · ${b} hat dasselbe Ergebnis.` : `Wie viel ist ${a} · ${b}?`, p, '', tippZu(a, b), wegZu(a, b), feldZu(a, b), { fallen: fallenZu(a, b), schritte });
  };
  /** Welche Rechnung führt von der Kernaufgabe weiter? Stufe 3 bekommt eine eigene Aufgabe. */
  const hilfGen = (liste, stufe3) => (s, r) => {
    if (s === 3) return stufe3(r);
    const a = aus(r, liste), b = s === 1 ? z(r, 3, 5) : z(r, 6, 9), [k, d] = HILF[a], kern = k * b;
    const richtig = a === 9 ? `${kern} − ${b}` : k === d ? `${kern} + ${kern}` : `${kern} + ${d * b}`;
    const falsch = a === 9 ? [[`${kern} − 9`, 'regel', `Weg muss eine Reihe mit ${b}, nicht 9.`], [`${kern} − 1`, 'regel', 'Eine ganze Reihe muss weg, nicht nur 1 Punkt.'], [`${kern} + ${b}`, 'operation', 'Das wären 11 Reihen. 9 Reihen sind eine weniger als 10.']]
      : k === d ? [[`${kern} + ${b}`, 'regel', `Das wäre ${k + 1} · ${b}. Für ${a} · ${b} brauchst du ${k} · ${b} zweimal.`], [`${kern} + ${k}`, 'regel', `Es kommen ${k} Reihen mit je ${b} dazu, nicht nur ${k} Punkte.`], [`${kern} + ${a}`, 'regel', `Dazu kommt noch einmal ${k} · ${b}, nicht ${a}.`]]
        : [[`${kern} + ${d}`, 'regel', `Es ${d === 1 ? 'kommt eine ganze Reihe' : `kommen ${d} ganze Reihen`} dazu, nicht nur ${d === 1 ? '1 Punkt' : `${d} Punkte`}.`], [`${kern} + ${a}`, 'regel', `Dazu kommt ${d} · ${b}, nicht ${a}.`], [`${kern} + ${kern}`, 'regel', `Das wäre ${2 * k} · ${b}. Gesucht ist ${a} · ${b}.`]];
    return wahl(r, `Du weißt: ${k} · ${b} = ${kern}. Wie rechnest du weiter bis ${a} · ${b}?`, richtig, mische(r, falsch), 'Schau auf das Punktefeld: Welche Reihen fehlen noch oder sind zu viel?', wegZu(a, b), feldZu(a, b));
  };
  /** Lücke in einer Einmaleinsreihe */
  const reihenGen = liste => (s, r) => {
    const a = aus(r, liste), i = s === 1 ? z(r, 3, 5) : s === 2 ? z(r, 6, 9) : z(r, 4, 9), rueck = s === 3, nach = rueck ? `Zähl noch einmal nach: Von ${(i + 1) * a} aus geht es genau ${a} zurück.` : `Zähl noch einmal nach: Von ${(i - 1) * a} aus geht es genau ${a} weiter.`;
    return zahl(`Die Reihe mit ${a}${rueck ? ', rückwärts' : ''}. Welche Zahl gehört in die Lücke?`, i * a, '', 'Wie groß ist der Schritt von einer Zahl zur nächsten?',
      rueck ? `Rückwärts geht es immer ${a} zurück: ${(i + 1) * a} − ${a} = ${i * a}. Das ist ${i} · ${a}.` : `Es geht immer ${a} weiter: ${(i - 1) * a} + ${a} = ${i * a}. Das ist ${i} · ${a}.`, rueck ? { k: 'sprung', von: (i + 1) * a, spruenge: [-a, -a, -a], frage: 1 } : { k: 'sprung', von: (i - 2) * a, spruenge: [a, a, a], frage: 2 },
      { fallen: [[i * a + 1, 'rechnen', nach], [i * a - 1, 'rechnen', nach], [(i + 1) * a, 'ablesen', `${(i + 1) * a} steht schon in der Reihe. Gesucht ist die Zahl in der Lücke.`], [(i - 1) * a, 'ablesen', `${(i - 1) * a} steht schon in der Reihe. Gesucht ist die Zahl in der Lücke.`]] });
  };
  const SCHWER = [[6, 6], [6, 7], [6, 8], [7, 7], [6, 9], [7, 8], [7, 9], [8, 8], [8, 9], [9, 9]];

  Fertig('mal3.reihen', {
    merk: 'Mal 4: mal 2 verdoppeln. Mal 6: mal 5 und eine Reihe dazu. Mal 3: mal 2 und eine Reihe dazu.',
    clip: [
      ['4 Reihen Stühle, in jeder 7. Wie viele Stühle sind das?', pf(4, 7)],
      ['2 · 7 = 14 kennst du. Das sind die oberen 2 Reihen.', pf(4, 7, { zeilenstrich: 2 })],
      ['Unten sind noch einmal 2 Reihen. Also das Doppelte: 14 + 14 = 28.', big(['2 · 7 = 14', '4 · 7 = 28'])],
      ['Und 6 · 7? Du kennst 5 · 7 = 35. Eine Reihe fehlt. Was rechnest du?', pf(6, 7, { zeilenstrich: 5 }), { frage: ['35 + 7', '35 + 6'], ok: 0 }],
      ['Die Reihe hat 7 Stühle: 35 + 7 = 42. Also 6 · 7 = 42.', big(['5 · 7 = 35', '1 · 7 = 7', '6 · 7 = 42'])],
      ['3 · 7 geht genauso: 2 · 7 und eine Reihe dazu. 14 + 7 = 21.', pf(3, 7, { zeilenstrich: 2 })],
      ['Die Kernaufgaben mal 2 und mal 5 helfen dir bei jeder neuen Aufgabe.', tab(['neu', 'so hilft die Kernaufgabe'], ['mal 3', 'mal 2, eine Reihe dazu'], ['mal 4', 'mal 2 verdoppeln'], ['mal 6', 'mal 5, eine Reihe dazu'])]
    ],
    zeig: [
      ['Wir multiplizieren 6 mit 8. Multiplizieren heißt malnehmen: 6 · 8, also 6 Reihen mit je 8.', pf(6, 8)],
      ['Die Kernaufgabe 5 · 8 = 40 kennst du. Das sind die 5 Reihen über dem Strich.', pf(6, 8, { zeilenstrich: 5 })],
      ['Unter dem Strich liegt noch 1 Reihe mit 8 Punkten: 1 · 8 = 8.', pf(6, 8, { zeilenstrich: 5 })],
      ['Beide Teile zusammen: 40 + 8 = 48. Also ist 6 · 8 = 48.', big(['5 · 8 = 40', '1 · 8 = 8', '6 · 8 = 48'])]
    ],
    anders: [
      ['Färbe auf der Hundertertafel die Reihe mit 2: 2, 4, 6, 8 und so weiter.', { k: 'tafel', mark2: [2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30], bis: 30 }],
      ['Jede zweite Zahl davon gehört zur Reihe mit 4: 4, 8, 12, 16. Die Sprünge sind doppelt so groß.', { k: 'tafel', mark: [4, 8, 12, 16, 20, 24, 28], mark2: [2, 6, 10, 14, 18, 22, 26, 30], bis: 30 }],
      ['7 Sprünge mit 2 landen bei 14. 7 Sprünge mit 4 landen beim Doppelten: 28.', { k: 'sprung', von: 0, spruenge: [4, 4, 4, 4, 4, 4, 4] }]
    ],
    gen: [
      malGen([3, 4, 6]),
      hilfGen([3, 4, 6], r => {
        const a = aus(r, [3, 4, 6]), b = z(r, 4, 8), p = a * b;
        return zahl(`Du weißt: ${a} · ${b} = ${p}. Wie viel ist dann ${a} · ${b + 1}?`, p + a, '', `Im Feld wird jede der ${a} Reihen um 1 Punkt länger.`, `Jede der ${a} Reihen bekommt 1 Punkt dazu: ${p} + ${a} = ${p + a}.`, pf(a, b + 1, { spaltenstrich: b }),
          { fallen: [[p + b + 1, 'regel', `Es kommen ${a} Punkte dazu, in jeder Reihe einer. Nicht ${b + 1}.`], [p + 1, 'regel', `Nicht nur 1 Punkt: Jede der ${a} Reihen wird um 1 länger.`], [p + b, 'regel', `Es kommen ${a} Punkte dazu, in jeder Reihe einer. Nicht ${b}.`]] });
      }),
      reihenGen([3, 4, 6])
    ]
  });

  Fertig('mal3.schwer', {
    merk: 'Mal 9: mal 10 und eine Reihe weg. Mal 8: mal 4 verdoppeln. Mal 7: mal 5 plus mal 2.',
    clip: [
      ['Auf dem Blech: 9 Reihen mit je 6 Brötchen. Wie viele?', pf(9, 6)],
      ['Denk dir eine zehnte Reihe dazu. 10 · 6 = 60, das kennst du.', pf(10, 6, { zeilenstrich: 9 })],
      ['Die zehnte Reihe ist zu viel. Nimm 6 wieder weg: 60 − 6 = 54.', big(['10 · 6 = 60', '9 · 6 = 54'])],
      ['8 · 6 schaffst du mit Verdoppeln: 2 · 6 = 12, 4 · 6 = 24. Und 8 · 6?', tab(['2 · 6', '4 · 6', '8 · 6'], ['12', '24', '▢']), { frage: ['48', '36'], ok: 0 }],
      ['24 + 24 = 48. Mal 8 heißt: dreimal verdoppeln.', pf(8, 6, { zeilenstrich: 4 })],
      ['Bei 7 · 6 teilst du in 5 Reihen und 2 Reihen: 30 + 12 = 42.', pf(7, 6, { zeilenstrich: 5 })],
      ['Mal 9, mal 8, mal 7: Jede Aufgabe führt zurück auf eine Kernaufgabe.', tab(['neu', 'so hilft die Kernaufgabe'], ['mal 9', 'mal 10, eine Reihe weg'], ['mal 8', 'mal 4 verdoppeln'], ['mal 7', 'mal 5 und mal 2'])]
    ],
    zeig: [
      ['Wir rechnen 9 · 7. Das sind 9 Reihen mit je 7 Punkten.', pf(9, 7)],
      ['Leg in Gedanken eine zehnte Reihe dazu. 10 · 7 = 70 kennst du.', pf(10, 7, { zeilenstrich: 9 })],
      ['Die zehnte Reihe hat 7 Punkte. Sie ist zu viel und muss wieder weg.', big('70 − 7')],
      ['70 − 7 = 63. Also ist 9 · 7 = 63.', big(['10 · 7 = 70', '9 · 7 = 63'])]
    ],
    anders: [
      ['Schau dir die Ergebnisse der Reihe mit 9 an. Fällt dir etwas auf?', tab(['1 · 9', '2 · 9', '3 · 9', '4 · 9', '5 · 9'], ['9', '18', '27', '36', '45'])],
      ['Von Zahl zu Zahl: ein Zehner mehr, ein Einer weniger. Denn plus 9 ist plus 10 minus 1.', big(['27 + 10 = 37', '37 − 1 = 36'])],
      ['Darum ergeben die beiden Ziffern zusammen immer 9. Probe für 7 · 9 = 63: 6 + 3 = 9.', big(['7 · 9 = [6][3]', '6 + 3 = 9'])]
    ],
    gen: [
      malGen([7, 8, 9]),
      hilfGen([7, 8, 9], r => {
        const i = z(r, 0, 9), [x, y] = SCHWER[i], N = x * y, f = mische(r, SCHWER.filter((_, j) => j !== i).sort((p, q) => Math.abs(p[0] * p[1] - N) - Math.abs(q[0] * q[1] - N)).slice(0, 3)).slice(0, 2);
        return wahl(r, `Welche Aufgabe hat das Ergebnis ${N}?`, `${x} · ${y}`, f.map(([u, v]) => [`${u} · ${v}`, 'rechnen', `${u} · ${v} = ${u * v}, nicht ${N}.`]), 'Rechne jede Aufgabe über eine Kernaufgabe aus.', `${x} · ${y} = ${N}. Die anderen: ${f.map(([u, v]) => `${u} · ${v} = ${u * v}`).join(' und ')}.`, big(`▢ · ▢ = ${N}`));
      }),
      reihenGen([7, 8, 9])
    ]
  });

  Fertig('mal3.quadrat', {
    merk: 'Eine Zahl mal sich selbst ergibt eine Quadratzahl: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100.',
    clip: [
      ['Lena legt ein Quadrat: 3 Reihen, in jeder 3 Plättchen.', pf(3, 3)],
      ['Gleich viele Reihen wie Spalten: 3 · 3 = 9 Plättchen.', pf(3, 3)],
      ['Eine Zahl mal sich selbst ergibt eine Quadratzahl. 9 ist eine Quadratzahl.', big('3 · 3 = [9]')],
      ['Das nächste Quadrat hat 4 Reihen mit je 4. Wie viele Plättchen?', pf(4, 4), { frage: ['8', '16'], ok: 1 }],
      ['4 · 4 = 16. Nicht 4 + 4: Es sind 4 Reihen mit je 4.', big('4 · 4 = [16]')],
      ['So gehen die Quadratzahlen weiter bis 10 · 10 = 100.', reihe(1, 4, 9, 16, 25, 36, 49, 64, 81, 100)],
      ['Sie helfen dir: 7 · 7 = 49. Dann ist 8 · 7 eine Reihe mehr, also 56.', pf(8, 7, { zeilenstrich: 7 })]
    ],
    zeig: [
      ['Wir suchen die Quadratzahl zu 6. Lege ein Quadrat: 6 Reihen mit je 6 Plättchen.', pf(6, 6)],
      ['Teile das Feld: 5 Reihen über dem Strich, 1 Reihe darunter.', pf(6, 6, { zeilenstrich: 5 })],
      ['5 · 6 = 30 und 1 · 6 = 6. Zusammen sind es 36 Plättchen.', big(['5 · 6 = 30', '1 · 6 = 6'])],
      ['6 · 6 = 36. Also ist 36 eine Quadratzahl.', big('6 · 6 = [36]')]
    ],
    anders: [
      ['Lass ein Quadrat wachsen. Aus 2 · 2 wird 3 · 3, wenn du außen einen Winkel anlegst.', pf(3, 3, { zeilenstrich: 2, spaltenstrich: 2 })],
      ['Der Winkel hat 5 Plättchen: 4 + 5 = 9. Der nächste Winkel hat 7: 9 + 7 = 16.', pf(4, 4, { zeilenstrich: 3, spaltenstrich: 3 })],
      ['Beide Seiten werden um 1 länger. Darum hat jeder Winkel 2 mehr: plus 3, plus 5, plus 7, plus 9.', { k: 'sprung', von: 1, spruenge: [3, 5, 7, 9] }]
    ],
    gen: [
      (s, r) => {
        if (s === 3) { const n = z(r, 3, 10), N = n * n; return zahl(`▢ · ▢ = ${N}. In beiden Kästchen steht dieselbe Zahl. Welche?`, n, '', `Probiere: Welche Zahl mal sich selbst kommt in die Nähe von ${N}?`, `${n} · ${n} = ${N}. Also steht in beiden Kästchen die ${n}.`, big(`▢ · ▢ = ${N}`), { fallen: [...(N % 2 ? [] : [[N / 2, 'operation', `Du hast ${N} halbiert. Gesucht ist die Zahl, die mal sich selbst ${N} ergibt.`]]), ...(n < 10 ? [[n + 1, 'rechnen', `${n + 1} · ${n + 1} = ${(n + 1) * (n + 1)}. Das ist zu groß.`]] : []), [n - 1, 'rechnen', `${n - 1} · ${n - 1} = ${(n - 1) * (n - 1)}. Das ist zu klein.`]] }); }
        const n = s === 1 ? z(r, 2, 5) : z(r, 6, 10), N = n * n;
        return zahl(aus(r, [`Wie heißt die Quadratzahl ${n} · ${n}?`, `Ein Quadrat aus Plättchen hat ${n} Reihen mit je ${n}. Wie viele Plättchen sind es?`]), N, '', n === 10 ? '10 · 10 sind 10 Zehner. Wie viel ist das?' : n > 5 ? `Du kennst 5 · ${n}. Wie viele Reihen fehlen noch?` : `Zähle ${n}-mal die ${n} zusammen.`, n === 10 ? '10 · 10 sind 10 Zehner. Und 10 Zehner sind 100.' : n > 5 ? `5 · ${n} = ${5 * n} und ${n - 5} · ${n} = ${(n - 5) * n}. Zusammen: ${n} · ${n} = ${N}.` : `${Array(n).fill(n).join(' + ')} = ${N}. Also ist ${n} · ${n} = ${N}.`, pf(n, n, n > 5 && n < 10 ? { zeilenstrich: 5 } : {}),
          { fallen: [[2 * n, 'operation', `Das ist ${n} + ${n}. Gemeint ist ${n} mal ${n}: ${n} Reihen mit je ${n}.`], [n * (n - 1), 'rechnen', `Das ist ${n - 1} · ${n}. Es fehlt noch eine Reihe.`], [n * (n + 1), 'rechnen', `Das ist ${n + 1} · ${n}. Das ist eine Reihe zu viel.`]] });
      },
      (s, r) => {
        if (s === 3) {
          const n = z(r, 4, 9), N = n * n, lo = aus(r, [10, 20, 30, 40, 50, 60, 70, 80, 90].filter(x => x > (n - 1) * (n - 1) && x < N)), hi = aus(r, [20, 30, 40, 50, 60, 70, 80, 90, 110, 120].filter(x => x > N && x < (n + 1) * (n + 1)));
          return zahl(`Welche Quadratzahl liegt zwischen ${lo} und ${hi}?`, N, '', 'Geh die Quadratzahlen der Reihe nach durch: 1 · 1, 2 · 2, 3 · 3 …', `${n} · ${n} = ${N}. Davor kommt ${(n - 1) * (n - 1)}, danach ${(n + 1) * (n + 1)}. Nur ${N} liegt zwischen ${lo} und ${hi}.`, big(`${lo} < ▢ · ▢ < ${hi}`), { fallen: [[(n - 1) * (n - 1), 'ablesen', `${(n - 1) * (n - 1)} ist kleiner als ${lo}. Nimm die nächste Quadratzahl.`], [(n + 1) * (n + 1), 'ablesen', `${(n + 1) * (n + 1)} ist größer als ${hi}. Nimm die Quadratzahl davor.`], [n, 'schritt', `${n} ist die Zahl, die du mit sich selbst multiplizierst. Die Quadratzahl ist ${n} · ${n}.`]] });
        }
        const n = s === 1 ? z(r, 3, 5) : z(r, 6, 10), N = n * n, quad = x => Number.isInteger(Math.sqrt(x));
        const falsch = [[2 * n, 'begriff', `${2 * n} ist ${n} + ${n}. Eine Quadratzahl ist eine Zahl mal sich selbst.`], [n * (n + 1), 'begriff', `${n * (n + 1)} ist ${n} · ${n + 1}. Bei einer Quadratzahl sind beide Zahlen gleich.`], [n * (n - 1), 'begriff', `${n * (n - 1)} ist ${n - 1} · ${n}. Bei einer Quadratzahl sind beide Zahlen gleich.`]].filter(f => !quad(f[0]) && f[0] <= 100).map(([w, a, t]) => [`${w}`, a, t]);
        const f2 = mische(r, falsch).filter((f, i, l) => l.findIndex(g => g[0] === f[0]) === i).slice(0, 2); // dieselben zwei Zahlen für Auswahl und Bild
        return wahl(r, 'Welche Zahl ist eine Quadratzahl?', `${N}`, f2, 'Welche der Zahlen kannst du als Quadrat aus Plättchen legen?', `${N} = ${n} · ${n}. Die anderen Zahlen lassen sich nicht als Zahl mal sich selbst schreiben.`, reihe(...[N, ...f2.map(f => +f[0])].sort((x, y) => x - y)));
      },
      (s, r) => {
        const n = s === 1 ? z(r, 2, 5) : s === 2 ? z(r, 6, 9) : z(r, 5, 9), N = n * n;
        if (s === 3) return zahl(`Du weißt: ${n} · ${n} = ${N}. Wie viel ist dann ${n - 1} · ${n}?`, N - n, '', `${n - 1} · ${n} ist eine Reihe weniger als ${n} · ${n}.`, `Eine Reihe mit ${n} fällt weg: ${N} − ${n} = ${N - n}.`, pf(n, n, { zeilenstrich: n - 1 }), { fallen: [[N - (n - 1), 'regel', `Es fällt eine Reihe mit ${n} weg, nicht ${n - 1}.`], [N - 1, 'regel', `Es fällt eine ganze Reihe mit ${n} weg, nicht nur 1 Plättchen.`], [N + n, 'operation', `${n - 1} Reihen sind weniger als ${n} Reihen. Zieh die ${n} ab.`]] });
        return zahl(`Du weißt: ${n} · ${n} = ${N}. Wie viel ist dann ${n + 1} · ${n}?`, N + n, '', `${n + 1} · ${n} ist eine Reihe mehr als ${n} · ${n}.`, `Eine Reihe mit ${n} kommt dazu: ${N} + ${n} = ${N + n}.`, pf(n + 1, n, { zeilenstrich: n }), { fallen: [[N + n + 1, 'regel', `Es kommt eine Reihe mit ${n} dazu, nicht ${n + 1}.`], [N + 1, 'regel', `Es kommt eine ganze Reihe mit ${n} dazu, nicht nur 1 Plättchen.`], [(n + 1) * (n + 1), 'ablesen', `Das ist ${n + 1} · ${n + 1}. Gefragt ist ${n + 1} · ${n}.`], [N - n, 'operation', `${n + 1} Reihen sind mehr als ${n} Reihen. Zähl die ${n} dazu.`]] });
      }
    ]
  });

  // ---------- Teilen ----------
  Fertig('mal3.teilen', {
    merk: 'Beim Teilen fragst du: Wie oft passt die Zahl hinein? Die Malaufgabe gibt die Antwort.',
    clip: [
      ['24 Kekse, immer 6 auf einen Teller. Wie viele Teller?', { k: 'punkte', n: 24, c: 'gelb' }],
      ['Das schreibst du so: 24 : 6. Teilen heißt auch dividieren.', big('24 : 6 = ?')],
      ['Frag umgekehrt: Wie oft passt die 6 in die 24?', gr([6, 6, 6, 6], { c: 'gelb' })],
      ['Welche Malaufgabe hilft dir dabei?', big('▢ · 6 = 24'), { frage: ['4 · 6 = 24', '6 · 6 = 36'], ok: 0 }],
      ['4 · 6 = 24. Also ist 24 : 6 = 4. Es werden 4 Teller.', pf(4, 6, { c: 'gelb' })],
      ['Zu jeder Malaufgabe gehören zwei Geteiltaufgaben.', big(['4 · 6 = 24', '24 : 6 = 4', '24 : 4 = 6'])],
      ['Zur Probe rechnest du zurück: 4 · 6 = 24. Stimmt.', big(['24 : 6 = 4', '4 · 6 = 24'])]
    ],
    zeig: [
      ['Wir dividieren 56 durch 8. Gefragt ist: Wie oft passt die 8 in die 56?', big('56 : 8 = ?')],
      ['Denk an die Reihe mit 8. Welche Malaufgabe hat das Ergebnis 56?', big('▢ · 8 = 56')],
      ['5 · 8 = 40 ist zu wenig. 6 · 8 = 48 auch. 7 · 8 = 56 passt.', reihe(40, 48, 56)],
      ['7 · 8 = 56, also ist 56 : 8 = 7. Probe: 7 Reihen mit je 8 sind 56.', pf(7, 8, { zeilenstrich: 5 })]
    ],
    anders: [
      ['Nimm von 24 immer wieder 6 weg. Zähle mit, wie oft das geht.', { k: 'sprung', von: 24, spruenge: [-6] }],
      ['24 − 6 = 18, dann 12, dann 6, dann 0. Das waren 4 Sprünge.', { k: 'sprung', von: 24, spruenge: [-6, -6, -6, -6] }],
      ['4-mal konntest du 6 wegnehmen. Also ist 24 : 6 = 4.', big('24 : 6 = 4')]
    ],
    gen: [
      (s, r) => {
        const d = s === 1 ? z(r, 3, 6) : s === 2 ? z(r, 6, 9) : z(r, 4, 9), q = s === 1 ? z(r, 2, 5) : s === 2 ? z(r, 3, 9) : z(r, 4, 9), N = d * q;
        if (s === 3 && r() < .5) return zahl(`▢ : ${d} = ${q}. Welche Zahl wurde geteilt?`, N, '', 'Rechne rückwärts. Welche Rechenart macht das Teilen rückgängig?', `${q} · ${d} = ${N}. Probe: ${N} : ${d} = ${q}.`, big(`▢ : ${d} = ${q}`), { fallen: [[q + d, 'operation', 'Du hast plus gerechnet. Die Umkehrung vom Teilen ist das Malnehmen.'], [(q + 1) * d, 'rechnen', `Das ist ${q + 1} · ${d}. Gesucht ist ${q} · ${d}.`], [(q - 1) * d, 'rechnen', `Das ist ${q - 1} · ${d}. Gesucht ist ${q} · ${d}.`]] });
        if (s === 3) return zahl(`${N} : ▢ = ${q}. Durch welche Zahl wurde geteilt?`, d, '', `Welche Zahl mal ${q} ergibt ${N}?`, `${d} · ${q} = ${N}. Also ist ${N} : ${d} = ${q}.`, big(`${N} : ▢ = ${q}`), { fallen: [[N - q, 'operation', `Du hast ${q} abgezogen. Gesucht ist die Zahl, die mal ${q} genau ${N} ergibt.`], [q, 'ablesen', `${q} ist das Ergebnis. Gesucht ist die Zahl, durch die geteilt wird.`], [d + 1, 'rechnen', `${d + 1} · ${q} = ${(d + 1) * q}. Das ist mehr als ${N}.`], [d - 1, 'rechnen', `${d - 1} · ${q} = ${(d - 1) * q}. Das ist weniger als ${N}.`]] });
        return zahl(`Wie viel ist ${N} : ${d}?`, q, '', `Welche Zahl mal ${d} ergibt ${N}?`, `${q} · ${d} = ${N}. Also ist ${N} : ${d} = ${q}.`, s === 1 ? gr(Array(q).fill(d)) : big(`▢ · ${d} = ${N}`),
          { fallen: [[N - d, 'operation', `Du hast ${d} abgezogen. Gefragt ist, wie oft die ${d} in die ${N} passt.`], [q + 1, 'rechnen', `${q + 1} · ${d} = ${(q + 1) * d}. Das ist mehr als ${N}.`], [q - 1, 'rechnen', `${q - 1} · ${d} = ${(q - 1) * d}. Das ist weniger als ${N}.`], [d, 'ablesen', `Durch die ${d} wird geteilt. Gesucht ist, wie oft sie in die ${N} passt.`]] });
      },
      (s, r) => {
        const d = s === 1 ? z(r, 3, 6) : z(r, 6, 9), q = s === 1 ? z(r, 2, 5) : z(r, 3, 9), N = d * q;
        if (s === 3) return wahl(r, `Welche Geteiltaufgabe gehört zu ${q} · ${d} = ${N}?`, `${N} : ${d} = ${q}`, [[`${d} : ${q} = ${N}`, 'begriff', `Geteilt wird die größte Zahl, also die ${N}. Sie steht vorne.`], [`${N} : ${q + 1} = ${d}`, 'rechnen', `Probe: ${d} · ${q + 1} = ${d * (q + 1)}. Das ist nicht ${N}.`]], 'Die drei Zahlen der Malaufgabe kommen alle wieder vor. Welche wird geteilt?', `${q} · ${d} = ${N}. Rückwärts: ${N} : ${d} = ${q} und ${N} : ${q} = ${d}.`, pf(q, d));
        return wahl(r, `Welche Malaufgabe hilft dir bei ${N} : ${d}?`, `${q} · ${d} = ${N}`, [[`${q + 1} · ${d} = ${(q + 1) * d}`, 'rechnen', `Diese Aufgabe stimmt, aber ihr Ergebnis ist ${(q + 1) * d} und nicht ${N}.`], [`${N} − ${d} = ${N - d}`, 'operation', 'Zum Teilen gehört eine Malaufgabe, keine Minusaufgabe.']], `Gesucht ist die Malaufgabe mit ${d}, deren Ergebnis ${N} ist.`, `${q} · ${d} = ${N}. Also passt die ${d} genau ${q}-mal in die ${N}.`, big(`${N} : ${d} = ?`));
      },
      (s, r) => {
        let [d, q] = versch(r, 2, s === 1 ? 3 : 4, s === 1 ? 6 : 9); const N = d * q;
        if (s === 1) return zahl(`Du weißt: ${q} · ${d} = ${N}. Wie viel ist ${N} : ${d}?`, q, '', 'Die Geteiltaufgabe ist die Malaufgabe rückwärts.', `${q} · ${d} = ${N}. Also passt die ${d} genau ${q}-mal in die ${N}.`, pf(q, d), { fallen: [[d, 'ablesen', `Durch die ${d} wird geteilt. Das Ergebnis ist die andere Zahl der Malaufgabe.`], [N - d, 'operation', `Du hast ${d} abgezogen. Gefragt ist, wie oft die ${d} in die ${N} passt.`]] });
        if (s === 2) return zahl(`▢ · ${d} = ${N}. Welche Zahl fehlt?`, q, '', `Wie oft passt die ${d} in die ${N}?`, `${N} : ${d} = ${q}. Probe: ${q} · ${d} = ${N}.`, big(`▢ · ${d} = ${N}`), { fallen: [[N - d, 'operation', `Du hast ${d} abgezogen. Gesucht ist die Zahl, die mal ${d} genau ${N} ergibt.`], [q + 1, 'rechnen', `${q + 1} · ${d} = ${(q + 1) * d}. Das ist mehr als ${N}.`], [q - 1, 'rechnen', `${q - 1} · ${d} = ${(q - 1) * d}. Das ist weniger als ${N}.`]] });
        return zahl(`Du weißt: ${N} : ${d} = ${q}. Wie viel ist dann ${N + d} : ${d}?`, q + 1, '', `${N + d} ist genau ${d} mehr als ${N}. Wie oft passt die ${d} jetzt hinein?`, `${N + d} ist ${N} und noch eine ${d}. Die ${d} passt also einmal öfter hinein: ${q} + 1 = ${q + 1}.`, big([`${N} : ${d} = ${q}`, `${N + d} : ${d} = ?`]), { fallen: [[q + d, 'regel', `Es kommt genau eine ${d} dazu. Also passt die ${d} nur einmal öfter hinein.`], [q, 'schritt', `${q} gilt für ${N}. Jetzt sind es ${d} mehr.`]] });
      }
    ]
  });

  Fertig('mal3.rest', {
    merk: 'Suche die Malaufgabe, die gerade noch passt. Was übrig bleibt, ist der Rest.',
    clip: [
      ['17 Äpfel. In jede Tüte kommen genau 5.', { k: 'punkte', n: 17, was: 'apfel', c: 'rot' }],
      ['3 Tüten werden voll. Das sind 3 · 5 = 15 Äpfel.', gr([5, 5, 5], { was: 'apfel', c: 'rot' })],
      ['2 Äpfel bleiben übrig. Für eine Tüte reichen sie nicht.', gr([5, 5, 5], { was: 'apfel', c: 'rot', rest: 2 })],
      ['Was übrig bleibt, heißt Rest. Du schreibst: 17 : 5 = 3 Rest 2.', big('17 : 5 = 3 Rest 2')],
      ['Und 14 : 4? Die 4 passt 3-mal, das sind 12. Wie groß ist der Rest?', gr([4, 4, 4], { rest: 2 }), { frage: ['Rest 2', 'Rest 3'], ok: 0 }],
      ['14 − 12 = 2. Also 14 : 4 = 3 Rest 2.', big('14 : 4 = 3 Rest 2')],
      ['7 Äpfel übrig? Dann wird noch eine Tüte voll.', gr([5, 5], { was: 'apfel', c: 'rot', rest: 7 })],
      ['Darum ist der Rest immer kleiner als die Zahl, durch die du teilst.', gr([5, 5, 5], { was: 'apfel', c: 'rot', rest: 2 })]
    ],
    zeig: [
      ['Wir rechnen 38 : 7. Wie oft passt die 7 in die 38?', big('38 : 7 = ?')],
      ['Geh die Reihe mit 7 entlang: 28, 35, 42. Die 42 ist schon zu groß.', { k: 'sprung', von: 28, spruenge: [7, 7] }],
      ['5 · 7 = 35 passt gerade noch. Die 7 passt also 5-mal.', big('5 · 7 = 35')],
      ['Von 35 bis 38 fehlen 3. Das ist der Rest: 38 − 35 = 3.', { k: 'sprung', von: 35, spruenge: [3] }],
      ['38 : 7 = 5 Rest 3. Probe: 5 · 7 + 3 = 38.', big('38 : 7 = 5 Rest 3')]
    ],
    anders: [
      ['Spring von der 0 in Fünfern auf die 17 zu. Nach 3 Sprüngen bist du bei 15.', { k: 'sprung', von: 0, spruenge: [5, 5, 5] }],
      ['Ein vierter Fünfersprung würde bei 20 landen. Das ist zu weit, denn du willst zur 17.', { k: 'sprung', von: 0, spruenge: [5, 5, 5, 5] }],
      ['Von 15 bis 17 fehlt nur noch ein Sprung mit 2. Das ist der Rest: 17 : 5 = 3 Rest 2.', { k: 'sprung', von: 0, spruenge: [5, 5, 5, 2] }]
    ],
    gen: [
      (s, r) => {
        const d = s === 1 ? z(r, 3, 5) : z(r, 6, 9), q = s === 3 ? z(r, 6, 9) : z(r, 2, 5), rest = z(r, 1, d - 1), N = d * q + rest;
        return zahl(s === 2 ? `${N} : ${d} = ${q} Rest ▢. Wie groß ist der Rest?` : `Wie groß ist der Rest bei ${N} : ${d}?`, rest, '', s === 2 ? `Wie viel ist ${q} · ${d}? Wie viel fehlt dann noch bis ${N}?` : `Welche Zahl aus der Reihe mit ${d} liegt knapp unter ${N}?`, `${q} · ${d} = ${q * d}. Bis ${N} ${rest === 1 ? 'fehlt' : 'fehlen'} ${rest}. Also ${N} : ${d} = ${q} Rest ${rest}.`, s === 1 ? gr(Array(q).fill(d), { rest }) : big(`${N} : ${d} = ${s === 2 ? q : '▢'} Rest ▢`),
          { fallen: [[q, 'begriff', `${q}-mal passt die ${d} hinein. Gefragt ist, was danach übrig bleibt.`], [rest + d, 'regel', `${rest + d} ist größer als ${d}. Da passt die ${d} noch einmal hinein.`], [d - rest, 'rechnen', `Du bist bis ${(q + 1) * d} gegangen. Das ist mehr als ${N}. Geh zurück zu ${q * d}.`], [0, 'schritt', `${q} · ${d} = ${q * d} und nicht ${N}. Es bleibt etwas übrig.`]],
            schritte: [[`Wie oft passt die ${d} ganz in die ${N}?`, q], [`Wie viel ist ${q} · ${d}?`, q * d], [`Wie viel fehlt von ${q * d} bis ${N}?`, rest]] });
      },
      (s, r) => {
        const d = s === 1 ? z(r, 3, 5) : z(r, 6, 9), q = s === 3 ? z(r, 6, 9) : z(r, 2, 5), rest = z(r, 1, d - 1), N = d * q + rest;
        return wahl(r, `Wie viel ist ${N} : ${d}?`, `${q} Rest ${rest}`, mische(r, [[`${q - 1} Rest ${rest + d}`, 'regel', `Der Rest ${rest + d} ist größer als ${d}. Die ${d} passt noch einmal hinein.`], [`${q}`, 'schritt', `${q} · ${d} = ${q * d}. Das ist weniger als ${N}. Es bleibt noch etwas übrig.`], [`${q + 1} Rest ${d - rest}`, 'rechnen', `${q + 1} · ${d} = ${(q + 1) * d}. Das ist schon mehr als ${N}.`]]),
          `Welche Zahl aus der Reihe mit ${d} liegt knapp unter ${N}?`, `${q} · ${d} = ${q * d}. Bis ${N} ${rest === 1 ? 'fehlt' : 'fehlen'} ${rest}. Also ${N} : ${d} = ${q} Rest ${rest}.`, s === 1 ? gr(Array(q).fill(d), { rest }) : big(`${N} : ${d} = ?`));
      },
      (s, r) => {
        const d = s === 1 ? z(r, 3, 6) : z(r, 4, 9), q = z(r, 2, 9);
        if (s === 1) { const r1 = z(r, 1, d - 1), r2 = z(r, 1, d - 1), a = q * d + r1, b = (q + 1) * d - r2 === a ? q * d - r2 : (q + 1) * d - r2, rst = n => `${n} : ${d} = ${Math.floor(n / d)} Rest ${n % d}.`; return wahl(r, 'Bei welcher Aufgabe bleibt kein Rest?', `${q * d} : ${d}`, [[`${a} : ${d}`, 'rechnen', rst(a)], [`${b} : ${d}`, 'rechnen', rst(b)]], `Welche der Zahlen steht in der Reihe mit ${d}?`, `${q} · ${d} = ${q * d}. Die ${d} passt genau ${q}-mal hinein, nichts bleibt übrig.`, reihe(...[q * d, a, b].sort((x, y) => x - y))); }
        if (s === 2) { const nie = aus(r, [d, d + 1]), [x, y] = versch(r, 2, 1, d - 1); return wahl(r, `Du teilst durch ${d}. Welcher Rest kann dabei nie herauskommen?`, `Rest ${nie}`, [x, y].map(v => [`Rest ${v}`, 'regel', `Rest ${v} gibt es: ${d + v} : ${d} = 1 Rest ${v}.`]), `Stell dir Gruppen mit je ${d} vor. Wie viele können höchstens übrig bleiben?`, `Bleiben ${nie} übrig, passt die ${d} noch einmal hinein. Der Rest ist also höchstens ${d - 1}.`, big(`▢ : ${d} = ▢ Rest ?`)); }
        const rest = z(r, 1, d - 1), N = q * d + rest;
        return zahl(`▢ : ${d} = ${q} Rest ${rest}. Welche Zahl wurde geteilt?`, N, '', `Die ${d} passt ${q}-mal hinein, und dann bleibt noch etwas übrig.`, `${q} · ${d} = ${q * d}. Dazu kommt der Rest: ${q * d} + ${rest} = ${N}.`, big(`▢ : ${d} = ${q} Rest ${rest}`), { fallen: [[q * d, 'schritt', `Das ist ${q} · ${d}. Der Rest ${rest} kommt noch dazu.`], [q + d + rest, 'operation', `Nicht alles zusammenzählen: erst ${q} · ${d}, dann den Rest dazu.`], [q * d - rest, 'operation', 'Der Rest bleibt übrig. Er kommt dazu, er geht nicht weg.'], [q * rest + d, 'ablesen', `Die ${d} passt ${q}-mal hinein. Rechne ${q} · ${d} und dann plus ${rest}.`]], schritte: [[`Wie viel ist ${q} · ${d}?`, q * d], [`Zähle den Rest ${rest} dazu. Welche Zahl ist es?`, N]] });
      }
    ]
  });

  // ---------- Zehnerzahlen und Zerlegen ----------
  Fertig('mal3.zehner', {
    merk: 'Rechne die kleine Einmaleinsaufgabe und denk in Zehnern: 3 · 40 sind 12 Zehner, also 120.',
    clip: [
      ['3 Schachteln mit je 40 Schrauben. Wie viele Schrauben?', model('?', 40, 40, 40)],
      ['40 sind 4 Zehner. 3 mal 4 Zehner sind 12 Zehner.', { k: 'dienes', z: 12 }],
      ['12 Zehner sind 120. Also ist 3 · 40 = 120.', { k: 'dienes', h: 1, z: 2 }],
      ['Die kleine Aufgabe 3 · 4 = 12 hilft. Das Ergebnis wird zehnmal so groß.', big(['3 · 4 = 12', '3 · 40 = 120'])],
      ['Wie viel ist dann 6 · 70?', big(['6 · 7 = 42', '6 · 70 = ?']), { frage: ['420', '42'], ok: 0 }],
      ['6 · 7 = 42, also 42 Zehner: 420. Teilen geht genauso.', big(['6 · 7 = 42', '6 · 70 = 420'])],
      ['240 : 6: Das sind 24 Zehner geteilt durch 6, also 4 Zehner. Das sind 40.', big(['24 : 6 = 4', '240 : 6 = 40'])]
    ],
    zeig: [
      ['Wir rechnen 7 · 80. Die 80 sind 8 Zehner.', { k: 'dienes', z: 8 }],
      ['Rechne zuerst die kleine Aufgabe: 7 · 8 = 56.', big('7 · 8 = 56')],
      ['Es sind also 56 Zehner. 50 Zehner sind 500, dazu 6 Zehner: 560.', { k: 'dienes', h: 5, z: 6 }],
      ['7 · 80 = 560. Das Ergebnis ist zehnmal so groß wie 7 · 8.', big(['7 · 8 = 56', '7 · 80 = 560'])]
    ],
    anders: [
      ['Denk an Geld: 40 € sind 4 Zehnerscheine.', { k: 'geld', list: [1000, 1000, 1000, 1000] }],
      ['3 Kinder haben je 40 €. Das sind 3 · 4 = 12 Zehnerscheine.', model('12 Scheine', '4 Scheine', '4 Scheine', '4 Scheine')],
      ['12 Zehnerscheine sind 120 €, so viel wie ein Hunderter und 2 Zehner. Also ist 3 · 40 = 120.', { k: 'geld', list: [10000, 1000, 1000] }]
    ],
    gen: [
      (s, r) => {
        const a = s === 1 ? z(r, 2, 5) : z(r, 3, 9), b = s === 1 ? z(r, 2, 5) : z(r, 3, 9), p = a * b;
        if (s === 3) {
          const art = z(r, 0, 2);
          if (art === 0) { const [x, h] = aus(r, [[2, 2], [3, 2], [4, 2], [2, 3], [3, 3], [2, 4], [2, 5], [5, 2]]); return zahl(`Wie viel ist ${x} · ${h}00?`, x * h * 100, '', `${h}00 sind ${h} Hunderter. Rechne zuerst ${x} · ${h}.`, `${x} · ${h} = ${x * h}. Es sind ${x * h} Hunderter, also ${x * h * 100}.`, model('?', ...Array(x).fill(h * 100)), { fallen: [[x * h * 10, 'stelle', `Das wären ${x * h} Zehner. ${h}00 sind aber ${h} Hunderter, nicht ${h} Zehner.`], [x * h, 'stelle', `Das ist ${x} · ${h}. Es sind aber ${h} Hunderter: Das Ergebnis wird hundertmal so groß.`], [x + h * 100, 'operation', `Du hast plus gerechnet. Die ${h}00 kommt ${x}-mal vor.`]] }); }
          if (art === 1) return zahl(`▢ · ${b}0 = ${p * 10}. Welche Zahl fehlt?`, a, '', `${p * 10} sind ${p} Zehner, ${b}0 sind ${b} Zehner.`, `${a} · ${b} = ${p}, also ist ${a} · ${b}0 = ${p * 10}.`, big(`▢ · ${b}0 = ${p * 10}`), { fallen: [[a * 10, 'stelle', `${a * 10} · ${b}0 wäre viel mehr als ${p * 10}. Die Zehner stecken schon in der ${b}0.`], [p * 10 - b * 10, 'operation', `Du hast abgezogen. Gesucht ist die Zahl, die mal ${b}0 genau ${p * 10} ergibt.`]] });
          return zahl(`Wie viel ist ${b}0 · ${a}?`, p * 10, '', `Das ist die Tauschaufgabe zu ${a} · ${b}0. Rechne zuerst ${a} · ${b}.`, `${b} · ${a} = ${p}. Es sind ${p} Zehner, also ${p * 10}.`, big([`${b} · ${a} = ${p}`, `${b}0 · ${a} = ?`]), { fallen: [[p, 'stelle', `Das ist ${b} · ${a}. Es sind aber ${b} Zehner: Das Ergebnis wird zehnmal so groß.`], [p * 100, 'stelle', `Eine Null zu viel. Es sind ${p} Zehner, nicht ${p} Hunderter.`], [b * 10 + a, 'operation', `Du hast plus gerechnet. Die ${b}0 wird mit ${a} multipliziert.`]] });
        }
        return zahl(`Wie viel ist ${a} · ${b}0?`, p * 10, '', `${b}0 sind ${b} Zehner. Welche kleine Aufgabe hilft dir?`, `${a} · ${b} = ${p}. Es sind ${p} Zehner, also ${p * 10}.`, a <= 6 ? model('?', ...Array(a).fill(b * 10)) : big([`${a} · ${b} = ?`, `${a} · ${b}0 = ?`]),
          { fallen: [[p, 'stelle', `Das ist ${a} · ${b}. Es sind aber ${b} Zehner: Das Ergebnis wird zehnmal so groß.`], [p * 100, 'stelle', `Eine Null zu viel. Es sind ${p} Zehner, nicht ${p} Hunderter.`], [a + b * 10, 'operation', `Du hast plus gerechnet. Die ${b}0 kommt ${a}-mal vor.`]], schritte: [[`Wie viel ist ${a} · ${b}?`, p], [`${p} Zehner: Welche Zahl ist das?`, p * 10]] });
      },
      (s, r) => {
        const d = s === 1 ? z(r, 2, 5) : z(r, 3, 9), q = s === 1 ? z(r, 2, 5) : z(r, 3, 9), p = d * q, N = p * 10;
        if (s === 3) {
          const art = z(r, 0, 2);
          if (art === 0) return zahl(`Wie viel ist ${N} : ${d}0?`, q, '', `Frag: Wie oft passt ${d}0 in ${N}? Denk an ${p} Zehner und ${d} Zehner.`, `${q} · ${d}0 = ${N}. Also passt ${d}0 genau ${q}-mal in ${N}.`, big([`${p} : ${d} = ?`, `${N} : ${d}0 = ?`]), { fallen: [[q * 10, 'stelle', `Probe: ${q * 10} · ${d}0 wäre viel mehr als ${N}. Die ${d}0 passt viel seltener hinein.`], [N - d * 10, 'operation', `Du hast ${d}0 abgezogen. Gefragt ist, wie oft ${d}0 in ${N} passt.`]] });
          if (art === 1) { const [x, h] = aus(r, [[2, 2], [3, 2], [4, 2], [2, 3], [3, 3], [2, 4], [2, 5], [5, 2]]); return zahl(`Wie viel ist ${x * h * 100} : ${x}?`, h * 100, '', `${x * h * 100} sind ${x * h} Hunderter. Teile sie durch ${x}.`, `${x * h} : ${x} = ${h}. Es sind ${h} Hunderter, also ${h * 100}.`, model(x * h * 100, ...Array(x).fill('?')), { fallen: [[h, 'stelle', `Das ist ${x * h} : ${x}. Geteilt werden aber Hunderter. Das Ergebnis sind auch Hunderter.`], [h * 10, 'stelle', `Das wären ${h} Zehner. Geteilt werden aber Hunderter, nicht Zehner.`]] }); }
          return zahl(`▢ : ${d} = ${q}0. Welche Zahl wurde geteilt?`, N, '', `Rechne rückwärts: ${q}0 mal ${d}.`, `${q} · ${d} = ${p}. Es sind ${p} Zehner, also ${N}. Probe: ${N} : ${d} = ${q}0.`, big(`▢ : ${d} = ${q}0`), { fallen: [[p, 'stelle', `Das ist ${q} · ${d}. Es sind aber ${q} Zehner: Das Ergebnis wird zehnmal so groß.`], [q * 10 + d, 'operation', 'Du hast plus gerechnet. Die Umkehrung vom Teilen ist das Malnehmen.']] });
        }
        return zahl(`Wie viel ist ${N} : ${d}?`, q * 10, '', `${N} sind ${p} Zehner. Welche kleine Aufgabe hilft dir?`, `${p} : ${d} = ${q}. Es sind ${q} Zehner, also ${q * 10}.`, d <= 6 ? model(N, ...Array(d).fill('?')) : big([`${p} : ${d} = ?`, `${N} : ${d} = ?`]),
          { fallen: [[q, 'stelle', `Das ist ${p} : ${d}. Geteilt werden aber ${p} Zehner. Das Ergebnis sind auch Zehner.`], [q * 100, 'stelle', `Eine Null zu viel. Es sind ${q} Zehner, nicht ${q} Hunderter.`], [N - d, 'operation', `Du hast ${d} abgezogen. Gefragt ist, wie oft die ${d} in ${N} passt.`]], schritte: [[`Wie viele Zehner sind ${N}?`, p], [`Wie viel ist ${p} : ${d}?`, q], [`${q} Zehner: Welche Zahl ist das?`, q * 10]] });
      },
      (s, r) => {
        const [a, b] = aus(r, [[5, 2], [5, 4], [5, 6], [5, 8], [2, 5], [4, 5], [6, 5], [8, 5]]), p = a * b;
        if (s === 1) return zahl(`Achtung, Nullen: Wie viel ist ${a} · ${b}0?`, p * 10, '', `Rechne zuerst ${a} · ${b}. Das Ergebnis hat schon selbst eine Null.`, `${a} · ${b} = ${p}. Es sind ${p} Zehner, also ${p * 10}. Eine Null kommt von der ${p}, eine von den Zehnern.`, big([`${a} · ${b} = ${p}`, `${a} · ${b}0 = ?`]), { fallen: [[p, 'stelle', `${a} · ${b} = ${p} hat schon eine Null. Für die Zehner kommt noch eine Null dazu.`], [p * 100, 'stelle', `Eine Null zu viel. Es sind ${p} Zehner, nicht ${p} Hunderter.`]] });
        if (s === 2) return zahl(`Achtung, Nullen: Wie viel ist ${p * 10} : ${a}?`, b * 10, '', `${p * 10} sind ${p} Zehner. Rechne zuerst ${p} : ${a}.`, `${p} : ${a} = ${b}. Es sind ${b} Zehner, also ${b * 10}.`, big([`${p} : ${a} = ${b}`, `${p * 10} : ${a} = ?`]), { fallen: [[b, 'stelle', `Das ist ${p} : ${a}. Geteilt werden aber ${p} Zehner. Das Ergebnis sind auch Zehner.`], [b * 100, 'stelle', `Eine Null zu viel. Es sind ${b} Zehner, nicht ${b} Hunderter.`]] });
        return wahl(r, 'Welche Rechnung stimmt?', `${a} · ${b}0 = ${p * 10}`, [[`${a} · ${b}0 = ${p}`, 'stelle', `${p} ist ${a} · ${b}. Bei ${b}0 sind es aber ${p} Zehner.`], [`${a} · ${b}0 = ${p * 100}`, 'stelle', `Eine Null zu viel. Es sind ${p} Zehner, nicht ${p} Hunderter.`]], `Rechne ${a} · ${b} und denk dann in Zehnern.`, `${a} · ${b} = ${p}. Es sind ${p} Zehner, also ${p * 10}.`, big(`${a} · ${b}0 = ?`));
      }
    ]
  });

  Fertig('mal3.halbmal', {
    merk: 'Zerlege die große Zahl in Zehner und Einer. Nimm beide Teile mal und addiere.',
    clip: [
      ['Im Kino: 4 Reihen mit je 23 Sitzen. Wie viele Sitze?', pf(4, 23)],
      ['23 ist 20 und 3. Teile das Feld: links 4 · 20, rechts 4 · 3.', pf(4, 23, { spaltenstrich: 20 })],
      ['4 · 20 = 80. Das kennst du von den Zehnerzahlen.', malfeld(4, 20, 3, ['80', '?'])],
      ['Wie viel ist der rechte Teil, 4 · 3?', malfeld(4, 20, 3, ['80', '?']), { frage: ['12', '7'], ok: 0 }],
      ['Beide Teile zusammen: 80 + 12 = 92. Also ist 4 · 23 = 92.', malfeld(4, 20, 3, ['80', '12'])],
      ['Als Tabelle geschrieben heißt das Malkreuz: oben 20 und 3, links die 4.', tab(['·', '20', '3'], ['4', '80', '12'])],
      ['So schreibst du es auf: erst die Zehner, dann die Einer, dann addieren.', big(['4 · 20 = 80', '4 · 3 = 12', '4 · 23 = 92'])]
    ],
    zeig: [
      ['Wir rechnen 7 · 34. Zerlege 34 in 30 und 4.', malfeld(7, 30, 4)],
      ['Linker Teil: 7 · 30. Die kleine Aufgabe 7 · 3 = 21 hilft: 210.', malfeld(7, 30, 4, ['210', '?'])],
      ['Rechter Teil: 7 · 4 = 28.', malfeld(7, 30, 4, ['210', '28'])],
      ['Addiere beide Teile: 210 + 28 = 238. Also ist 7 · 34 = 238.', big(['7 · 30 = 210', '7 · 4 = 28', '7 · 34 = 238'])]
    ],
    anders: [
      ['Lege 23 mit Material: 2 Zehnerstangen und 3 Einer.', { k: 'dienes', z: 2, e: 3 }],
      ['Jetzt 4-mal so viel: 4 · 2 = 8 Zehnerstangen und 4 · 3 = 12 Einer.', { k: 'dienes', z: 8, e: 12 }],
      ['10 Einer tauschst du in eine Stange. Dann sind es 9 Zehner und 2 Einer: 92.', { k: 'dienes', z: 9, e: 2 }]
    ],
    gen: [
      (s, r) => {
        const a = s === 1 ? z(r, 2, 4) : s === 2 ? z(r, 3, 6) : z(r, 6, 9), Z = s === 1 ? z(r, 1, 3) : s === 2 ? z(r, 1, 5) : z(r, 2, 9), E = s === 1 ? z(r, 2, Math.min(4, Math.floor(9 / a))) : z(r, 2, 9), n = Z * 10 + E, t1 = a * Z * 10, t2 = a * E;
        return zahl(s === 3 ? `Rechne ${a} · ${n}.` : `Rechne ${a} · ${n}. Zerlege ${n} in ${Z * 10} und ${E}.`, a * n, '', s === 3 ? `Zerlege ${n} in Zehner und Einer. Rechne beide Teile einzeln.` : `Rechne erst ${a} · ${Z * 10}, dann ${a} · ${E}.`, `${a} · ${Z * 10} = ${t1} und ${a} · ${E} = ${t2}. Zusammen: ${t1} + ${t2} = ${a * n}.`, malfeld(a, Z * 10, E, ['?', '?']),
          { fallen: [[t1 + E, 'schritt', `Auch die ${E} wird mit ${a} multipliziert, nicht nur die ${Z * 10}.`], [a * Z + t2, 'stelle', `Die ${Z} in ${n} steht für ${Z * 10}. Rechne ${a} · ${Z * 10}.`], [t1, 'schritt', `Das ist erst ${a} · ${Z * 10}. Es fehlt noch ${a} · ${E}.`]], schritte: [[`Wie viel ist ${a} · ${Z * 10}?`, t1], [`Wie viel ist ${a} · ${E}?`, t2], [`Addiere beide Teile: ${t1} + ${t2}`, a * n]] });
      },
      (s, r) => {
        if (s === 3) { const a = z(r, 2, 4), H = a === 4 ? 1 : z(r, 1, 2), Z = z(r, 1, 4), E = z(r, 2, 5), n = H * 100 + Z * 10 + E; return T('malfeld', `Rechne ${a} · ${n} im Malfeld. Lege in jedes Feld das passende Teilergebnis.`, 'Jedes Feld ist die Zahl links mal die Zahl oben.', `${a} · ${H * 100} = ${a * H * 100}, ${a} · ${Z * 10} = ${a * Z * 10} und ${a} · ${E} = ${a * E}. Zusammen ist ${a} · ${n} = ${a * n}.`, { top: [`${H * 100}`, `${Z * 10}`, `${E}`], left: [`${a}`], cells: [`${a * H * 100}`, `${a * Z * 10}`, `${a * E}`], extra: [...new Set([a * H * 10, a * Z, a * E * 10, a + E, a * Z * 10 + a * E, a * (Z + 1) * 10])].filter(x => ![a * H * 100, a * Z * 10, a * E].includes(x)).slice(0, 2).map(String) }); }
        const a = s === 1 ? z(r, 2, 5) : z(r, 4, 9), Z = s === 1 ? z(r, 1, 4) : z(r, 2, 9), E = s === 1 ? z(r, 2, 5) : z(r, 3, 9), n = Z * 10 + E;
        return T('malfeld', `Rechne ${a} · ${n} im Malfeld. Lege in jedes Feld das passende Teilergebnis.`, 'Jedes Feld ist die Zahl links mal die Zahl oben.', `${a} · ${Z * 10} = ${a * Z * 10} und ${a} · ${E} = ${a * E}. Zusammen ist ${a} · ${n} = ${a * n}.`, { top: [`${Z * 10}`, `${E}`], left: [`${a}`], cells: [`${a * Z * 10}`, `${a * E}`], extra: [...new Set([a * Z, a + E, a * E * 10, a + Z * 10, a * (Z + 1) * 10, a * E + a])].filter(x => ![a * Z * 10, a * E].includes(x)).slice(0, 2).map(String) });
      },
      (s, r) => {
        const a = z(r, 3, 9), Z = z(r, 2, 9), E = s === 1 ? z(r, 2, 4) : z(r, 5, 9), n = Z * 10 + E;
        if (s === 3) { const m = Z * 10 - 1, h = a * Z * 10; return zahl(`Rechne geschickt: ${a} · ${m}. Die Aufgabe ${a} · ${Z * 10} hilft.`, h - a, '', `${m} ist 1 weniger als ${Z * 10}. Was ist bei ${a} · ${Z * 10} also zu viel?`, `${a} · ${Z * 10} = ${h}. Das ist ${a}-mal eine 1 zu viel: ${h} − ${a} = ${h - a}.`, big([`${a} · ${Z * 10} = ${h}`, `${a} · ${m} = ?`]), { fallen: [[h - 1, 'regel', `Es ist ${a}-mal eine 1 zu viel. Zieh ${a} ab, nicht 1.`], [h + a, 'operation', `${m} ist kleiner als ${Z * 10}. Das Ergebnis wird kleiner: Zieh die ${a} ab.`], [h, 'schritt', `Das ist ${a} · ${Z * 10}. Jetzt noch ${a} abziehen.`]], schritte: [[`Wie viel ist ${a} · ${Z * 10}?`, h], [`Zieh ${a} ab. Wie viel bleibt?`, h - a]] }); }
        return wahl(r, `Welche Zerlegung passt zu ${a} · ${n}?`, `${a} · ${Z * 10} + ${a} · ${E}`, [[`${a} · ${Z * 10} + ${E}`, 'schritt', `Auch die ${E} wird mit ${a} multipliziert.`], [`${a} · ${Z} + ${a} · ${E}`, 'stelle', `Die ${Z} in ${n} steht für ${Z} Zehner, also für ${Z * 10}.`]], `Zerlege ${n} in Zehner und Einer. Beide Teile werden mit ${a} multipliziert.`, `${n} = ${Z * 10} + ${E}. Also ist ${a} · ${n} = ${a} · ${Z * 10} + ${a} · ${E}.`, malfeld(a, Z * 10, E));
      }
    ]
  });

  Fertig('mal3.halbgeteilt', {
    merk: 'Zerlege die große Zahl in zwei Teile, die sich gut teilen lassen. Teile beide und addiere.',
    clip: [
      ['96 Karten für 4 Kinder. Wie viele bekommt jedes?', model(96, '?', '?', '?', '?')],
      ['96 : 4 steht in keiner Einmaleinsreihe. Also zerlegen wir die 96.', big('96 : 4 = ?')],
      ['Nimm erst 80 Karten. 8 Zehner lassen sich gut durch 4 teilen: 80 : 4 = 20.', model(80, 20, 20, 20, 20)],
      ['Wie viele Karten sind jetzt noch übrig?', big('96 − 80 = ?'), { frage: ['16', '6'], ok: 0 }],
      ['16 sind übrig. 16 : 4 = 4. Jedes Kind bekommt noch 4 dazu.', model(16, 4, 4, 4, 4)],
      ['20 + 4 = 24. Also ist 96 : 4 = 24.', big(['80 : 4 = 20', '16 : 4 = 4', '96 : 4 = 24'])],
      ['Zerlege immer so, dass sich beide Teile gut teilen lassen.', model(96, 80, 16)]
    ],
    zeig: [
      ['Wir dividieren 84 durch 6. Suche eine Zehnerzahl, die sich gut durch 6 teilen lässt.', big('84 : 6 = ?')],
      ['60 passt: 60 : 6 = 10. Von 84 bleiben dann noch 24 übrig.', model(84, 60, 24)],
      ['Auch 24 lässt sich durch 6 teilen: 24 : 6 = 4.', big(['60 : 6 = 10', '24 : 6 = 4'])],
      ['Addiere die Teilergebnisse: 10 + 4 = 14. Also ist 84 : 6 = 14.', big('84 : 6 = 14')],
      ['Probe mit Malnehmen: 14 · 6 = 60 + 24 = 84. Stimmt.', malfeld(6, 10, 4, ['60', '24'])]
    ],
    anders: [
      ['Stell dir 96 Plättchen in 4 gleich langen Reihen vor. Wie lang ist eine Reihe?', pf(4, 24)],
      ['20 Spalten brauchen 4 · 20 = 80 Plättchen. Dann sind noch 16 übrig.', pf(4, 24, { spaltenstrich: 20 })],
      ['16 Plättchen reichen für 4 weitere Spalten. Jede Reihe hat 20 + 4 = 24 Plättchen.', malfeld(4, 20, 4, ['80', '16'])]
    ],
    gen: [
      (s, r) => {
        const hundert = s === 3 && r() < .3, d = s === 1 ? z(r, 2, 5) : s === 2 ? z(r, 3, 8) : hundert ? z(r, 3, 8) : z(r, 3, 9), Z = hundert ? 10 : s === 1 ? 1 : s === 2 ? z(r, 1, 3) : z(r, 2, 9), e = z(r, 2, 9), q = Z * 10 + e, N = d * q, t1 = d * Z * 10, t2 = d * e;
        return zahl(s === 1 ? `Rechne ${N} : ${d}. Zerlege ${N} in ${t1} und ${t2}.` : `Rechne ${N} : ${d}.`, q, '', s === 1 ? `Rechne erst ${t1} : ${d}, dann ${t2} : ${d}.` : `Zerlege ${N}: zuerst ${t1}, dann das, was übrig bleibt.`, `${t1} : ${d} = ${Z * 10} und ${t2} : ${d} = ${e}. Zusammen: ${Z * 10} + ${e} = ${q}.`, s === 1 ? model(N, t1, t2) : s === 2 ? model(N, t1, '?') : big(`${N} : ${d} = ?`),
          { fallen: [[Z * 10, 'schritt', `Das ist erst ${t1} : ${d}. Es fehlt noch ${t2} : ${d}.`], [+`${Z * 10}${e}`, 'stelle', `Die Teilergebnisse ${Z * 10} und ${e} werden addiert, nicht hintereinander geschrieben.`], [Z + e, 'stelle', `${t1} : ${d} ist ${Z * 10}, nicht ${Z}.`], ...(hundert ? [[10 + e, 'stelle', `${t1} : ${d} ist 100, nicht 10. Das Ergebnis hat drei Stellen.`]] : [])],
            schritte: [[`Wie viel ist ${t1} : ${d}?`, Z * 10], [`Wie viel bleibt von ${N}, wenn ${t1} weg sind?`, t2], [`Wie viel ist ${t2} : ${d}?`, e], [`Addiere die Teilergebnisse: ${Z * 10} + ${e}`, q]] });
      },
      (s, r) => {
        let d, Z, e, N, t1, t2, schlecht;
        do { d = aus(r, [3, 4, 6, 7, 8, 9]); Z = s === 1 ? 1 : z(r, 1, 4); e = z(r, 2, 9); N = d * (Z * 10 + e); t1 = d * Z * 10; t2 = d * e; schlecht = [...new Set([N - N % 10, t1 + 10, t1 - 10, 50, 100])].filter(x => x > 0 && x < N && x % d); } while (N > (s === 1 ? 100 : 400) || schlecht.length < 2 || N % 10 === 0);
        if (s === 3) return zahl(`${N} : ${d} = ${t1} : ${d} + ▢ : ${d}. Welche Zahl fehlt?`, t2, '', `Die beiden Teile ergeben zusammen ${N}.`, `${N} − ${t1} = ${t2}. Also: ${N} : ${d} = ${t1} : ${d} + ${t2} : ${d}.`, model(N, t1, '?'), { fallen: [[N % 10, 'regel', `${t1} + ${N % 10} ergibt nicht ${N}. Was bleibt von ${N}, wenn ${t1} weg sind?`], [e, 'schritt', `${e} ist schon ein Teilergebnis. Gesucht ist die Zahl, die noch geteilt wird.`], [N, 'ablesen', `${N} ist die ganze Zahl. Gesucht ist der Teil neben ${t1}.`]] });
        const f = [...new Set(schlecht)].slice(0, 2);
        return wahl(r, `Welche Zerlegung hilft dir bei ${N} : ${d}?`, `${t1} + ${N - t1}`, f.map(x => [`${x} + ${N - x}`, 'regel', `${x} : ${d} geht nicht auf. Suche eine Zehnerzahl, die sich durch ${d} teilen lässt.`]), `Beide Teile sollen sich ohne Rest durch ${d} teilen lassen.`, `${t1} : ${d} = ${Z * 10} und ${t2} : ${d} = ${e}. Beide Teile gehen auf.`, big(`${N} : ${d} = ?`));
      },
      (s, r) => {
        const Z = s === 1 ? 2 * z(r, 1, 4) : s === 2 ? 2 * z(r, 1, 4) + 1 : z(r, 1, 9), E = 2 * z(r, 1, 4), H = s === 3 ? aus(r, [1, 3, 5, 7]) : 0, N = H * 100 + Z * 10 + (s === 3 ? 0 : E), ans = N / 2;
        if (s === 3) { const g = (H - 1) * 100, rest = N - g; return zahl(`Halbiere ${N}.`, ans, '', `Zerlege ${N} in ${g ? `${g} und ${rest}` : `100 und ${rest - 100}`}. Halbiere beide Teile.`, g ? `${g} : 2 = ${g / 2} und ${rest} : 2 = ${rest / 2}. Zusammen: ${ans}.` : `100 : 2 = 50 und ${rest - 100} : 2 = ${(rest - 100) / 2}. Zusammen: ${ans}.`, model(N, '?', '?'), { fallen: [[ans - 50, 'schritt', H === 1 ? 'Auch der eine Hunderter wird halbiert. Das sind 50 mehr.' : `${H} Hunderter lassen sich nicht glatt halbieren. Ein Hunderter bleibt übrig. Seine Hälfte, die 50, fehlt noch.`], [N * 2, 'operation', 'Halbieren heißt durch 2 teilen, nicht verdoppeln.']] }); }
        const g = s === 1 ? Z * 10 : (Z - 1) * 10, rest = N - g;
        return zahl(`Halbiere ${N}. Das ist ${N} : 2.`, ans, '', `Zerlege ${N} in ${g} und ${rest}. Halbiere beide Teile.`, `${g} : 2 = ${g / 2} und ${rest} : 2 = ${rest / 2}. Zusammen: ${g / 2} + ${rest / 2} = ${ans}.`, model(N, g, rest), { fallen: [...(s === 2 ? [[Math.floor(Z / 2) * 10 + E / 2, 'schritt', `${Z} Zehner lassen sich nicht glatt halbieren. Ein Zehner bleibt übrig: Das sind 5 mehr.`]] : []), [g / 2, 'schritt', `Das ist erst die Hälfte von ${g}. Die Hälfte von ${rest} kommt noch dazu.`], [N * 2, 'operation', 'Halbieren heißt durch 2 teilen, nicht verdoppeln.']], schritte: [[`Wie viel ist ${g} : 2?`, g / 2], [`Wie viel ist ${rest} : 2?`, rest / 2], ['Addiere beide Hälften.', ans]] });
      }
    ]
  });

  // ---------- Sachaufgaben ----------
  const VOLL = [
    { d: [4, 5], t: (N, d) => `${N} Kinder wollen Boot fahren. In ein Boot passen ${d}. Wie viele Boote brauchen sie?`, e: 'Boote', eins: 'ein Boot' },
    { d: [3, 4, 5], t: (N, d) => `${N} Kinder zelten. In ein Zelt passen ${d}. Wie viele Zelte brauchen sie?`, e: 'Zelte', eins: 'ein Zelt' },
    { d: [3, 4], t: (N, d) => `${N} Kinder fahren zum Turnier. In ein Auto passen ${d} Kinder. Wie viele Autos braucht man?`, e: 'Autos', eins: 'ein Auto' },
    { d: [6, 10], t: (N, d) => `${N} Eier sollen in Schachteln. In eine Schachtel passen ${d}. Wie viele Schachteln braucht man?`, e: 'Schachteln', eins: 'eine Schachtel' },
    { d: [6, 8], t: (N, d) => `${N} Leute wollen auf den Berg. In eine Gondel passen ${d}. Wie viele Gondeln müssen fahren?`, e: 'Gondeln', eins: 'eine Gondel' },
    { d: [7, 8, 9], t: (N, d) => `${N} Bücher kommen ins Regal. Auf ein Brett passen ${d}. Wie viele Bretter braucht man?`, e: 'Bretter', eins: 'ein Brett' },
    { d: [6, 7, 8], t: (N, d) => `${N} Kinder essen in der Mensa. An einen Tisch passen ${d}. Wie viele Tische braucht man?`, e: 'Tische', eins: 'ein Tisch' }
  ];
  const TEILE = [
    { t: (N, d) => `${N} Brötchen werden in Tüten zu je ${d} gepackt.`, voll: 'Wie viele Tüten werden voll?', uebrig: 'Wie viele Brötchen bleiben übrig?', e: ['Tüten', 'Brötchen'] },
    { t: (N, d) => `Mia hat ${N} €. Ein Comic kostet ${d} €.`, voll: 'Wie viele Comics kann sie höchstens kaufen?', uebrig: 'Sie kauft so viele wie möglich. Wie viel Geld bleibt übrig?', e: ['Comics', '€'] },
    { t: (N, d) => `${N} Kinder bilden Gruppen mit je ${d} Kindern.`, voll: 'Wie viele volle Gruppen gibt es?', uebrig: 'Wie viele Kinder bleiben übrig?', e: ['Gruppen', 'Kinder'] },
    { t: (N, d) => `Ein Band ist ${N} cm lang. Ida schneidet Stücke mit je ${d} cm ab.`, voll: 'Wie viele ganze Stücke bekommt sie?', uebrig: 'Wie viele cm Band bleiben am Ende übrig?', e: ['Stücke', 'cm'] },
    { t: (N, d) => `${N} Sticker werden gerecht an ${d} Kinder verteilt.`, voll: 'Wie viele Sticker bekommt jedes Kind?', uebrig: 'Wie viele Sticker bleiben übrig?', e: ['Sticker', 'Sticker'] }
  ];
  const jede = w => `${w.in.startsWith('in der') ? 'in jeder' : 'in jedem'} ${w.kiste}`;

  Fertig('mal3.sach', {
    merk: 'Rechne erst aus. Dann lies die Frage noch einmal: Was bedeutet der Rest in der Geschichte?',
    clip: [
      ['22 Kinder wollen Boot fahren. In ein Boot passen 4.', big(['22 Kinder', '4 in ein Boot'])],
      ['22 : 4 = 5 Rest 2. Also sind 5 Boote voll, 2 Kinder warten.', gr([4, 4, 4, 4, 4], { rest: 2 })],
      ['Wie viele Boote brauchen sie, damit alle mitfahren?', gr([4, 4, 4, 4, 4], { rest: 2 }), { frage: ['5 Boote', '6 Boote'], ok: 1 }],
      ['6 Boote. Auch die 2 Kinder brauchen ein Boot. Hier rundest du auf.', big(['5 Boote voll', '+ 1 Boot für den Rest'])],
      ['Andere Frage: Wie viele Boote sind voll? Nur 5. Der Rest zählt nicht.', gr([4, 4, 4, 4, 4])],
      ['Und wie viele sitzen im letzten Boot? 2. Der Rest ist die Antwort.', gr([2])],
      ['Also: erst rechnen, dann fragen: Was bedeutet der Rest?', tab(['Frage', 'Antwort'], ['Boote für alle?', '6'], ['volle Boote?', '5'], ['im letzten Boot?', '2'])]
    ],
    zeig: [
      ['30 Muffins sollen gebacken werden. Auf ein Blech passen 8. Wie viele Bleche braucht man?', big(['30 Muffins', '8 auf ein Blech'])],
      ['Gleiche Gruppen bilden heißt teilen: 30 : 8. Die 8 passt 3-mal, denn 3 · 8 = 24.', gr([8, 8, 8], { c: 'gelb', rest: 6, c2: 'blau' })],
      ['30 − 24 = 6. Also 30 : 8 = 3 Rest 6. Drei Bleche sind voll, 6 Muffins liegen noch da.', big('30 : 8 = 3 Rest 6')],
      ['Auch die 6 Muffins müssen in den Ofen. Sie brauchen ein viertes Blech.', gr([8, 8, 8, 6], { c: 'gelb' })],
      ['Antwort: Man braucht 4 Bleche. Das letzte Blech ist nicht ganz voll.', big('3 + 1 = 4 Bleche')]
    ],
    anders: [
      ['Rechne ohne Teilen: Schreib auf, wie viele Plätze 1, 2, 3 und mehr Boote haben.', tab(['Boote', '1', '2', '3', '4', '5', '6'], ['Plätze', '4', '8', '12', '16', '20', '24'])],
      ['Bei 5 Booten sind es 20 Plätze. Das reicht nicht für 22 Kinder.', big('20 < 22')],
      ['Bei 6 Booten sind es 24 Plätze. Das reicht, und 2 Plätze bleiben frei.', big('24 > 22')]
    ],
    gen: [
      (s, r) => {
        const c = aus(r, s === 1 ? VOLL.slice(0, 3) : VOLL.slice(3)), d = aus(r, c.d), q = s === 1 ? z(r, 2, 5) : s === 2 ? z(r, 3, 8) : z(r, 5, 9), rest = s === 3 && r() < .25 ? 0 : z(r, 1, d - 1), N = q * d + rest, a = rest ? q + 1 : q;
        return zahl(c.t(N, d), a, c.e, `Rechne ${N} : ${d}. Bleibt etwas übrig? Was passiert damit?`, rest ? `${N} : ${d} = ${q} Rest ${rest}. ${q} ${c.e} sind voll. Für den Rest kommt noch ${c.eins} dazu: ${q + 1}.` : `${N} : ${d} = ${q}. Es geht genau auf, nichts bleibt übrig. Also ${q} ${c.e}.`, s === 1 ? gr(Array(q).fill(d), { rest }) : model(N, d, d, d, '…'),
          { fallen: rest ? [[q, 'schritt', `${q} ${c.e} reichen nur für ${q * d}. Der Rest braucht auch noch Platz.`], [rest, 'begriff', `${rest} ist der Rest. Gefragt ist die Zahl der ${c.e}.`]] : [[q + 1, 'regel', `${N} : ${d} geht genau auf. Nichts bleibt übrig, also kommt auch nichts dazu.`]],
            schritte: [[`Wie oft passt die ${d} ganz in die ${N}?`, q], ['Wie viele bleiben dann übrig?', rest], [`Wie viele ${c.e} sind es also?`, a]] });
      },
      (s, r) => {
        const c = aus(r, TEILE), d = s === 1 ? z(r, 3, 5) : z(r, 6, 9), q = s === 1 ? z(r, 2, 5) : s === 2 ? z(r, 2, 6) : z(r, 6, 9), rest0 = z(r, 1, d - 1), voll = r() < .5, rest = !voll && rest0 === 1 && c.e[1] === 'Kinder' ? 2 : rest0, N = q * d + rest; // „1 Kinder“ vermeiden
        return voll
          ? zahl(`${c.t(N, d)} ${c.voll}`, q, c.e[0], `Wie oft passt die ${d} ganz in die ${N}? Was passiert hier mit dem Rest?`, `${N} : ${d} = ${q} Rest ${rest}. Die ${d} passt ${q}-mal ganz hinein. Der Rest zählt hier nicht mit.`, big(`${N} : ${d} = ▢ Rest ▢`), { fallen: [[q + 1, 'regel', `${q + 1} · ${d} = ${(q + 1) * d}. Das ist mehr als ${N}. Der Rest reicht nicht für ein weiteres Mal.`], [rest, 'begriff', `${rest} ${rest === 1 ? 'bleibt' : 'bleiben'} übrig. Gefragt ist, wie oft die ${d} in die ${N} passt.`]] })
          : zahl(`${c.t(N, d)} ${c.uebrig}`, rest, c.e[1], `Rechne erst aus, wie oft die ${d} in die ${N} passt. Was bleibt danach?`, `${N} : ${d} = ${q} Rest ${rest}. Denn ${q} · ${d} = ${q * d}. Von ${N} ${rest === 1 ? 'bleibt' : 'bleiben'} dann ${rest} übrig.`, big(`${N} : ${d} = ▢ Rest ▢`), { fallen: [[q, 'begriff', `${q}-mal passt die ${d} in die ${N}. Gefragt ist, was danach übrig bleibt.`], [d - rest, 'rechnen', `So viel fehlt bis ${(q + 1) * d}. Übrig bleibt, was nach ${q} · ${d} = ${q * d} noch da ist.`]], schritte: [[`Wie oft passt die ${d} ganz in die ${N}?`, q], [`Wie viel ist ${q} · ${d}?`, q * d], [`Wie viel bleibt von ${N} übrig?`, rest]] });
      },
      (s, r) => {
        const w = welt(r), a = s === 1 ? z(r, 2, 5) : z(r, 3, 9), b = (s === 1 ? z(r, 2, 5) : s === 2 ? z(r, 6, 9) : z(r, 2, 9)) * (s === 3 ? 10 : 1), N = a * b, art = z(r, 0, 2), zehn = s === 3 ? b / 10 : 0;
        if (art === 0) return zahl(`${a} ${w.kisten}, ${jede(w)} sind ${b} ${w.dinge}. Wie viele ${w.dinge} sind es zusammen?`, N, w.dinge, 'Überall ist gleich viel drin. Welche Rechenart passt dazu?', `Die ${b} kommt ${a}-mal vor. Das ist eine Malaufgabe: ${a} · ${b} = ${N}.`, model('?', ...Array(Math.min(a, 6)).fill(b), ...(a > 6 ? ['…'] : [])), { fallen: [[a + b, 'operation', `Die ${b} kommt ${a}-mal vor. Das ist eine Malaufgabe, keine Plusaufgabe.`], ...(zehn ? [[a * zehn, 'stelle', `Das ist ${a} · ${zehn}. Es sind aber ${zehn} Zehner: ${a} · ${b} ist zehnmal so groß.`]] : [])] });
        if (art === 1) return zahl(`${N} ${w.dinge} werden verpackt, ${jede(w)} sind ${b}. Wie viele ${w.kisten} werden voll?`, a, w.kisten, `Frag: Wie oft passt die ${b} in die ${N}?`, `Gleiche Gruppen bilden heißt teilen: ${N} : ${b} = ${a}. Probe: ${a} · ${b} = ${N}.`, model(N, b, ...(a > 2 ? [b] : []), '…'), { fallen: [[N - b, 'operation', `Du hast ${b} abgezogen. Gefragt ist, wie oft die ${b} in die ${N} passt.`], ...(zehn ? [[a * 10, 'stelle', `Probe: ${a * 10} · ${b} wäre viel mehr als ${N}.`]] : []), [b, 'ablesen', `${b} sind ${jede(w)}. Gefragt ist die Zahl der ${w.kisten}.`]] });
        return zahl(`${N} ${w.dinge} werden gerecht auf ${a} ${w.kisten} verteilt. Wie viele ${w.dinge} sind ${jede(w)}?`, b, w.dinge, 'Gerecht verteilen: Welche Rechenart ist das?', `Verteilen heißt teilen: ${N} : ${a} = ${b}. Probe: ${a} · ${b} = ${N}.`, model(N, ...Array(Math.min(a, 6)).fill('?'), ...(a > 6 ? ['…'] : [])), { fallen: [[N - a, 'operation', 'Verteilen heißt teilen, nicht abziehen.'], ...(zehn ? [[zehn, 'stelle', `Das ist ${a * zehn} : ${a}. Verteilt werden aber ${a * zehn} Zehner. Das Ergebnis sind auch Zehner.`]] : []), [a, 'ablesen', `${a} ist die Zahl der ${w.kisten}. Gefragt ist, wie viele ${w.dinge} ${jede(w)} sind.`]] });
      }
    ]
  });

  // ---------- Daten ----------
  const UMFR = [
    { t: 'Die 4a wählt ihr Lieblingstier.', l: ['Hund', 'Katze', 'Pferd', 'Hase'] },
    { t: 'Die 4b wählt ihr Ausflugsziel.', l: ['Zoo', 'Wald', 'Museum', 'Bad'] },
    { t: 'Die 4c wählt ihren Lieblingssport.', l: ['Fußball', 'Turnen', 'Judo', 'Tanzen'] },
    { t: 'Die 3a wählt ihr Lieblingsobst.', l: ['Apfel', 'Banane', 'Birne', 'Kiwi'] }
  ];
  const AUSFLUG = saeulen(['Zoo', 'Wald', 'Museum', 'Bad'], [9, 5, 3, 7]);

  Fertig('daten4.saeulen', {
    merk: 'Lies ab, rechne nach und prüfe: Sagt das Diagramm das wirklich?',
    clip: [
      ['Die 4a hat abgestimmt: Wohin geht der Ausflug?', AUSFLUG],
      ['Ein Säulendiagramm: Jede Säule ist ein Ziel. Je höher, desto mehr Stimmen.', AUSFLUG],
      ['Oben steht die genaue Zahl: 9 Kinder wollen in den Zoo.', saeulen(['Zoo'], [9])],
      ['Ali sagt: Mehr als die Hälfte will in den Zoo. Stimmt das?', AUSFLUG, { frage: ['stimmt', 'stimmt nicht'], ok: 1 }],
      ['Rechne nach: Zusammen sind es 24 Kinder. Die Hälfte ist 12.', big(['9 + 5 + 3 + 7 = 24', 'Hälfte: 12'])],
      ['Der Zoo hat nur 9. Höchste Säule heißt nicht: mehr als die Hälfte.', big('9 < 12')],
      ['Lies ab, rechne nach und glaub erst dann, was jemand sagt.', AUSFLUG]
    ],
    zeig: [
      ['Die 4c wählt ihren Lieblingssport. Ben sagt: Fußball hat doppelt so viele Stimmen wie Judo.', saeulen(['Fußball', 'Turnen', 'Judo', 'Tanzen'], [8, 6, 4, 2])],
      ['Lies beide Säulen ab. Über Fußball steht 8, über Judo steht 4.', saeulen(['Fußball', 'Judo'], [8, 4])],
      ['Rechne nach: Das Doppelte von 4 ist 2 · 4 = 8.', big('2 · 4 = 8')],
      ['Fußball hat genau 8 Stimmen. Bens Aussage stimmt.', big('8 = 8')]
    ],
    anders: [
      ['Schreib die Zahlen aus dem Diagramm in eine Tabelle.', tab(['Ziel', 'Stimmen'], ['Zoo', '9'], ['Wald', '5'], ['Museum', '3'], ['Bad', '7'])],
      ['In der Tabelle rechnest du in Ruhe: alle zusammen 24, die Hälfte davon 12.', tab(['Ziel', 'Stimmen'], ['Zoo', '9'], ['alle anderen', '15'], ['zusammen', '24'])],
      ['Oder ordne die Säulen der Größe nach. Dann siehst du die Reihenfolge sofort.', saeulen(['Zoo', 'Wald', 'Museum', 'Bad'], [9, 5, 3, 7], { sort: true })]
    ],
    gen: [
      (s, r) => {
        const c = aus(r, UMFR), n = s === 1 ? 3 : 4, l = c.l.slice(0, n), v = versch(r, n, s === 1 ? 2 : 3, s === 1 ? 12 : 9), sum = summe(v), pic = saeulen(l, v), max = Math.max(...v);
        if (s === 1) { let [i, j] = mische(r, [0, 1, 2]); if (v[i] < v[j]) [i, j] = [j, i]; return zahl(`${c.t} Wie viele Stimmen mehr hat „${l[i]}“ als „${l[j]}“?`, v[i] - v[j], '', 'Lies beide Säulen ab. Wie groß ist der Unterschied?', `${l[i]}: ${v[i]}. ${l[j]}: ${v[j]}. Der Unterschied ist ${v[i]} − ${v[j]} = ${v[i] - v[j]}.`, pic, { fallen: [[v[i], 'schritt', `${v[i]} Stimmen hat ${l[i]} insgesamt. Gefragt ist der Unterschied zu ${l[j]}.`], [v[i] + v[j], 'operation', '„Wie viele mehr“ fragt nach dem Unterschied, nicht nach beiden zusammen.']], schritte: [[`Welche Zahl steht über „${l[i]}“?`, v[i]], [`Welche Zahl steht über „${l[j]}“?`, v[j]], ['Wie groß ist der Unterschied?', v[i] - v[j]]] }); }
        if (s === 2) {
          const i = z(r, 0, n - 1);
          return r() < .5
            ? zahl(`${c.t} Jedes Kind hat eine Stimme. Wie viele Kinder haben abgestimmt?`, sum, 'Kinder', 'Jede Säule zählt mit.', `${v.join(' + ')} = ${sum}.`, pic, { fallen: [[max, 'ablesen', 'Das ist nur die höchste Säule. Zähle alle Säulen zusammen.'], [n, 'ablesen', 'Das ist die Zahl der Säulen. Gefragt sind die Stimmen, die oben stehen.'], [sum - v[n - 1], 'schritt', 'Eine Säule fehlt noch. Es sind vier.']] })
            : zahl(`${c.t} Wie viele Kinder haben nicht „${l[i]}“ gewählt?`, sum - v[i], 'Kinder', 'Welche Säulen gehören dazu und welche nicht?', `Ohne ${l[i]}: ${v.filter((_, k) => k !== i).join(' + ')} = ${sum - v[i]}.`, pic, { fallen: [[v[i], 'ablesen', `So viele haben ${l[i]} gewählt. Gefragt sind alle anderen.`], [sum, 'schritt', `Das sind alle Stimmen. Die Säule ${l[i]} gehört nicht dazu.`]] });
        }
        const K = sum + z(r, 2, 5);
        return zahl(`${c.t} In der Klasse sind ${K} Kinder. Jedes darf einmal wählen. Wie viele haben nicht abgestimmt?`, K - sum, 'Kinder', 'Zähle zuerst alle Säulen zusammen.', `${v.join(' + ')} = ${sum} Kinder haben abgestimmt. ${K} − ${sum} = ${K - sum} fehlen.`, pic, { fallen: [[sum, 'schritt', `${sum} Kinder haben abgestimmt. Wie viele fehlen bis ${K}?`], [K - max, 'ablesen', 'Du hast nur die höchste Säule abgezogen. Zähle erst alle Säulen zusammen.']], schritte: [['Wie viele Stimmen zeigen alle Säulen zusammen?', sum], [`Wie viele fehlen bis ${K}?`, K - sum]] });
      },
      (s, r) => {
        const c = aus(r, UMFR), n = s === 1 ? 3 : 4, l = c.l.slice(0, n), wer = aus(r, NAMEN), v = versch(r, n, 2, 9), art = s === 3 && r() < .4 ? 'offen' : aus(r, ['mehr', 'doppelt', 'zusammen', 'anzahl']);
        const JA = 'Das stimmt.', NEIN = 'Das stimmt nicht.', OFFEN = 'Das zeigt das Diagramm nicht.';
        let satz, wahr, grund, tipp;
        if (art === 'offen') {
          const top = v.indexOf(Math.max(...v)), grund2 = 'Das Diagramm zeigt nur die Stimmen von dieser einen Wahl. Mehr steht nicht drin.';
          satz = aus(r, [`Die Mädchen haben öfter ${l[top]} gewählt als die Jungen.`, `Nächstes Jahr gewinnt wieder ${l[top]}.`, `In der Nachbarklasse gewinnt auch ${l[top]}.`]);
          return wahl(r, `${c.t} ${wer} sagt: „${satz}“ Stimmt das?`, OFFEN, [[JA, 'ablesen', grund2], [NEIN, 'ablesen', grund2]], 'Was wurde gezählt? Steht die Antwort wirklich im Diagramm?', `${grund2} Ob die Aussage stimmt, kann man hier nicht ablesen.`, saeulen(l, v));
        }
        if (art === 'mehr') { const top = v.indexOf(Math.max(...v)); if (r() < .5) { const kl = mische(r, [2, 3, 4, 5]); v.forEach((_, k) => { if (k !== top) v[k] = kl.pop(); }); v[top] = summe(v) - v[top] + z(r, 1, 3); } const rest = summe(v) - v[top]; satz = `Mehr als die Hälfte hat ${l[top]} gewählt.`; wahr = v[top] > rest; grund = `${l[top]} hat ${v[top]} Stimmen, alle anderen zusammen ${rest}. Das ist ${wahr ? 'mehr als' : v[top] === rest ? 'genau' : 'weniger als'} die Hälfte.`; tipp = `Vergleiche die Säule ${l[top]} mit allen anderen Säulen zusammen.`; }
        else if (art === 'doppelt') { const [i, j] = mische(r, [...Array(n).keys()]); if (r() < .5) { v[j] = z(r, 2, 6); v[i] = 2 * v[j]; } satz = `${l[i]} hat doppelt so viele Stimmen wie ${l[j]}.`; wahr = v[i] === 2 * v[j]; grund = `Das Doppelte von ${v[j]} ist ${2 * v[j]}. ${l[i]} hat ${v[i]}.`; tipp = `Lies beide Säulen ab. Was ist das Doppelte von ${v[j]}?`; }
        else if (art === 'zusammen') { const o = [...Array(n).keys()].sort((x, y) => v[x] - v[y]), [a, b] = o, g = o[n - 1]; satz = `${l[a]} und ${l[b]} haben zusammen mehr Stimmen als ${l[g]}.`; wahr = v[a] + v[b] > v[g]; grund = `${v[a]} + ${v[b]} = ${v[a] + v[b]}. ${l[g]} hat ${v[g]}${v[a] + v[b] === v[g] ? ', also gleich viele' : ''}.`; tipp = 'Zähle die beiden Säulen zusammen und vergleiche dann.'; }
        else { const sum = summe(v), M = r() < .5 ? sum : aus(r, [sum - Math.min(...v), sum + 10, Math.max(...v)]); satz = `Es wurden ${M} Stimmen abgegeben.`; wahr = M === sum; grund = `${v.join(' + ')} = ${sum}.`; tipp = 'Zähle alle Säulen zusammen.'; }
        return wahl(r, `${c.t} ${wer} sagt: „${satz}“ Stimmt das?`, wahr ? JA : NEIN, [[wahr ? NEIN : JA, wahr ? 'rechnen' : 'ablesen', s === 3 ? `Rechne noch einmal nach. ${tipp}` : grund], ...(s === 3 ? [[OFFEN, 'ablesen', `Doch, das lässt sich nachrechnen. ${tipp}`]] : [])], tipp, `${grund} Die Aussage stimmt${wahr ? '' : ' nicht'}.`, saeulen(l, v));
      },
      (s, r) => {
        const c = aus(r, UMFR), n = s === 3 ? 4 : 3, l = c.l.slice(0, n), v = versch(r, n, 3, 9), i = z(r, 0, n - 1), d = (s === 1 ? 3 : s === 2 ? 2 : 1) * (v[i] > 5 ? -1 : 1), w = v.map((x, k) => k === i ? x + d : x);
        return wahl(r, `Gezählt: ${l.map((x, k) => `${x} ${v[k]}`).join(', ')}. Welche Säule ist falsch gezeichnet?`, l[i], mische(r, l.filter((_, k) => k !== i)).slice(0, 2).map(x => { const k = l.indexOf(x); return [x, 'ablesen', `${x}: gezählt ${v[k]}, gezeichnet ${w[k]}. Das passt.`]; }), 'Vergleiche jede Säule mit der gezählten Zahl.', `${l[i]} wurde ${v[i]}-mal gezählt. Die Säule zeigt aber ${w[i]}.`, saeulen(l, w));
      }
    ]
  });

  const TABS = [
    { t: 'Punkte beim Sportfest', z: ['Mia', 'Ben', 'Ida'], s: ['Lauf', 'Sprung', 'Wurf'], u: [3, 10],
      zelle: (a, b) => `Wie viele Punkte holt ${a} im ${b}?`, zeile: a => `Wie viele Punkte holt ${a} insgesamt?`, spalte: b => `Wie viele Punkte holen alle drei Kinder zusammen im ${b}?`, mehr: (a, b) => `Wie viele Punkte hat ${a} insgesamt mehr als ${b}?`,
      zBest: a => `${a} hat insgesamt die meisten Punkte.`, sBest: b => `Im ${b} gab es zusammen die meisten Punkte.`, cBest: (a, b) => `Im ${b} holt ${a} mehr Punkte als die anderen Kinder.` },
    { t: 'Ausgeliehene Bücher', z: ['4a', '4b', '4c'], s: ['Mo', 'Di', 'Mi'], lang: ['Montag', 'Dienstag', 'Mittwoch'], u: [4, 15],
      zelle: (a, b) => `Wie viele Bücher leiht die ${a} am ${b} aus?`, zeile: a => `Wie viele Bücher leiht die ${a} an allen drei Tagen zusammen aus?`, spalte: b => `Wie viele Bücher werden am ${b} insgesamt ausgeliehen?`, mehr: (a, b) => `Wie viele Bücher leiht die ${a} insgesamt mehr aus als die ${b}?`,
      zBest: a => `Die ${a} leiht insgesamt die meisten Bücher aus.`, sBest: b => `Am ${b} werden die meisten Bücher ausgeliehen.`, cBest: (a, b) => `Am ${b} leiht die ${a} mehr Bücher aus als die anderen Klassen.` },
    { t: 'Verkaufte Kuchenstücke', z: ['Apfel', 'Schoko', 'Käse'], s: ['Fr', 'Sa', 'So'], lang: ['Freitag', 'Samstag', 'Sonntag'], u: [5, 18],
      zelle: (a, b) => `Wie viele Stücke ${a}kuchen werden am ${b} verkauft?`, zeile: a => `Wie viele Stücke ${a}kuchen werden an allen drei Tagen verkauft?`, spalte: b => `Wie viele Kuchenstücke werden am ${b} insgesamt verkauft?`, mehr: (a, b) => `Wie viele Stücke ${a}kuchen werden insgesamt mehr verkauft als ${b}kuchen?`,
      zBest: a => `Vom ${a}kuchen werden insgesamt die meisten Stücke verkauft.`, sBest: b => `Am ${b} werden die meisten Stücke verkauft.`, cBest: (a, b) => `Am ${b} wird vom ${a}kuchen mehr verkauft als von den anderen.` }
  ];
  /** Zufällige Tabelle mit 3 Zeilen und 3 Spalten: alle Summen verschieden, in jeder Spalte ein klarer Bester */
  const tafel = (r, c) => {
    let m, zs, ss; const eins = v => new Set(v).size === v.length;
    do { m = [0, 1, 2].map(() => [0, 1, 2].map(() => z(r, ...c.u))); zs = m.map(summe); ss = [0, 1, 2].map(j => m[0][j] + m[1][j] + m[2][j]); } while (!eins(zs) || !eins(ss) || ![0, 1, 2].every(j => eins(m.map(x => x[j]))) || !m.every(eins));
    return { m, zs, ss, S: c.lang || c.s, bild: (x = m, mehr) => tab(['', ...c.s, ...(mehr ? ['zusammen'] : [])], ...x.map((row, i) => [c.z[i], ...row])) };
  };
  const SPORT = [['', 'Lauf', 'Sprung', 'Wurf'], ['Mia', 6, 8, 5], ['Ben', 9, 4, 8], ['Ida', 8, 7, 7]];

  Fertig('daten4.tabellen', {
    merk: 'Zeile und Spalte führen zur richtigen Zahl. Zum Vergleichen zählst du Zeilen oder Spalten zusammen.',
    clip: [
      ['Sportfest: Wer hat die meisten Punkte geholt?', tab(...SPORT)],
      ['In jeder Zeile steht ein Kind, in jeder Spalte eine Sportart.', tab(...SPORT)],
      ['Mias Sprung steht dort, wo Zeile Mia und Spalte Sprung sich treffen: 8.', tab(['', 'Sprung'], ['Mia', 8])],
      ['Wer ist im Lauf am besten? Schau nur die Spalte Lauf an.', tab(['', 'Lauf'], ['Mia', 6], ['Ben', 9], ['Ida', 8]), { frage: ['Ben', 'Ida'], ok: 0 }],
      ['Ben mit 9 Punkten. Für den Gesamtsieg zählst du jede Zeile zusammen.', tab(['', 'Lauf', 'Sprung', 'Wurf', 'zusammen'], ['Mia', 6, 8, 5, 19], ['Ben', 9, 4, 8, 21], ['Ida', 8, 7, 7, 22])],
      ['Ida gewinnt mit 22 Punkten. Dabei war sie nirgends die Beste.', tab(['', 'zusammen'], ['Mia', 19], ['Ben', 21], ['Ida', 22])],
      ['Erst Zeile und Spalte finden, dann rechnen.', tab(...SPORT)]
    ],
    zeig: [
      ['Die Bücherei zählt: Wie viele Bücher leiht die 4b an allen drei Tagen aus?', tab(['', 'Mo', 'Di', 'Mi'], ['4a', 12, 7, 9], ['4b', 8, 14, 6], ['4c', 10, 5, 11])],
      ['Such die Zeile 4b. Alles andere brauchst du jetzt nicht.', tab(['', 'Mo', 'Di', 'Mi'], ['4b', 8, 14, 6])],
      ['Zähle die drei Zahlen der Zeile zusammen: 8 + 14 + 6.', big('8 + 14 + 6')],
      ['8 + 14 = 22 und 22 + 6 = 28. Die 4b leiht 28 Bücher aus.', big('8 + 14 + 6 = 28')]
    ],
    anders: [
      ['Deck ab, was du nicht brauchst. Für „Wer ist im Wurf am besten?“ bleibt nur eine Spalte.', tab(['', 'Wurf'], ['Mia', 5], ['Ben', 8], ['Ida', 7])],
      ['Für „Wie viele Punkte hat Ida?“ bleibt nur eine Zeile: 8 + 7 + 7 = 22.', tab(['', 'Lauf', 'Sprung', 'Wurf'], ['Ida', 8, 7, 7])],
      ['Die Summen kannst du auch als Säulen zeichnen. Dann siehst du den Sieg auf einen Blick.', saeulen(['Mia', 'Ben', 'Ida'], [19, 21, 22], { max: 25 })]
    ],
    gen: [
      (s, r) => {
        const c = aus(r, TABS), { m, zs, ss, S, bild } = tafel(r, c), [i, i2] = mische(r, [0, 1, 2]), [j, j2] = mische(r, [0, 1, 2]);
        if (s === 1) return zahl(`${c.t}. ${c.zelle(c.z[i], S[j])}`, m[i][j], '', `Such die Zeile ${c.z[i]} und die Spalte ${S[j]}. Wo treffen sie sich?`, `In der Zeile ${c.z[i]} und der Spalte ${S[j]} steht ${m[i][j]}.`, bild(), { fallen: [[m[i][j2], 'ablesen', `Das steht in der Spalte ${S[j2]}. Gefragt ist die Spalte ${S[j]}.`], [m[i2][j], 'ablesen', `Das steht in der Zeile ${c.z[i2]}. Gefragt ist die Zeile ${c.z[i]}.`]] });
        if (s === 2) return r() < .5
          ? zahl(`${c.t}. ${c.zeile(c.z[i])}`, zs[i], '', `Zähle alle Zahlen der Zeile ${c.z[i]} zusammen.`, `Zeile ${c.z[i]}: ${m[i].join(' + ')} = ${zs[i]}.`, bild(), { fallen: [[ss[j], 'ablesen', `Du hast eine Spalte zusammengezählt. Gefragt ist die Zeile ${c.z[i]}.`], [zs[i] - m[i][2], 'schritt', 'In der Zeile stehen drei Zahlen. Eine fehlt noch.'], [zs[i2], 'ablesen', `Das ist die Zeile ${c.z[i2]}. Gefragt ist die Zeile ${c.z[i]}.`]] })
          : zahl(`${c.t}. ${c.spalte(S[j])}`, ss[j], '', `Zähle alle Zahlen der Spalte ${S[j]} zusammen.`, `Spalte ${S[j]}: ${m.map(x => x[j]).join(' + ')} = ${ss[j]}.`, bild(), { fallen: [[zs[i], 'ablesen', `Du hast eine Zeile zusammengezählt. Gefragt ist die Spalte ${S[j]}.`], [ss[j] - m[2][j], 'schritt', 'In der Spalte stehen drei Zahlen. Eine fehlt noch.'], [ss[j2], 'ablesen', `Das ist die Spalte ${S[j2]}. Gefragt ist die Spalte ${S[j]}.`]] });
        const [a, b] = zs[i] > zs[i2] ? [i, i2] : [i2, i];
        return zahl(`${c.t}. ${c.mehr(c.z[a], c.z[b])}`, zs[a] - zs[b], '', 'Rechne erst beide Zeilen zusammen. Vergleiche dann die Summen.', `${c.z[a]}: ${m[a].join(' + ')} = ${zs[a]}. ${c.z[b]}: ${m[b].join(' + ')} = ${zs[b]}. Unterschied: ${zs[a] - zs[b]}.`, bild(), { fallen: [[zs[a], 'schritt', `Das ist die Summe der Zeile ${c.z[a]}. Zieh noch die Summe der Zeile ${c.z[b]} ab.`], [zs[a] + zs[b], 'operation', '„Wie viele mehr“ fragt nach dem Unterschied, nicht nach beiden zusammen.']], schritte: [[`Wie viel ergibt die Zeile ${c.z[a]} zusammen?`, zs[a]], [`Wie viel ergibt die Zeile ${c.z[b]} zusammen?`, zs[b]], ['Wie groß ist der Unterschied?', zs[a] - zs[b]]] });
      },
      (s, r) => {
        const c = aus(r, TABS), { m, zs, ss, S, bild } = tafel(r, c), top = v => v.indexOf(Math.max(...v));
        if (s === 1) { const j = z(r, 0, 2), sp = m.map(x => x[j]), b = top(sp); return wahl(r, `${c.t}. Welche Aussage stimmt?`, c.cBest(c.z[b], S[j]), [0, 1, 2].filter(k => k !== b).map(k => [c.cBest(c.z[k], S[j]), 'ablesen', `Spalte ${S[j]}: Bei ${c.z[k]} steht ${sp[k]}. In der Spalte gibt es eine größere Zahl.`]), `Schau nur die Spalte ${S[j]} an. Wo steht die größte Zahl?`, `In der Spalte ${S[j]} ist ${sp[b]} die größte Zahl. Sie steht in der Zeile ${c.z[b]}.`, bild()); }
        if (s === 2) { const b = top(zs); return wahl(r, `${c.t}. Welche Aussage stimmt?`, c.zBest(c.z[b]), [0, 1, 2].filter(k => k !== b).map(k => [c.zBest(c.z[k]), 'rechnen', `Zeile ${c.z[k]}: ${zs[k]}. Eine andere Zeile ergibt mehr.`]), 'Zähle für jede Zeile alle drei Zahlen zusammen.', `Die Zeilen ergeben: ${c.z.map((x, k) => `${x} ${zs[k]}`).join(', ')}. Die größte Summe hat die Zeile ${c.z[b]}.`, bild()); }
        const b = top(ss); return wahl(r, `${c.t}. Welche Aussage stimmt?`, c.sBest(S[b]), [0, 1, 2].filter(k => k !== b).map(k => [c.sBest(S[k]), 'rechnen', `Spalte ${S[k]}: ${ss[k]}. Eine andere Spalte ergibt mehr.`]), 'Zähle für jede Spalte alle drei Zahlen zusammen.', `Die Spalten ergeben: ${S.map((x, k) => `${x} ${ss[k]}`).join(', ')}. Die größte Summe hat die Spalte ${S[b]}.`, bild());
      },
      (s, r) => {
        const c = aus(r, TABS), { m, zs } = tafel(r, c), kopf = ['', ...c.s, 'zusammen'], luecke = m.map(() => z(r, 0, 2));
        if (s === 3) return T('tabelle', `${c.t}. In jeder Zeile fehlt eine Zahl. Ergänze sie.`, 'Zähle die beiden bekannten Zahlen zusammen. Wie viel fehlt bis zur Summe?', `${c.z[0]}: Die bekannten Zahlen ergeben ${zs[0] - m[0][luecke[0]]}. Bis ${zs[0]} fehlen ${m[0][luecke[0]]}.`, { rows: [kopf, ...m.map((row, i) => [c.z[i], ...row.map((x, j) => j === luecke[i] ? `?${x}` : x), zs[i]])] });
        return T('tabelle', `${c.t}. Rechne die Zeilen zusammen und fülle die Lücken.`, 'Zähle die drei Zahlen einer Zeile zusammen.', `${c.z[0]}: ${m[0].join(' + ')} = ${zs[0]}. Die anderen Zeilen gehen genauso.`, { rows: [kopf, ...m.map((row, i) => [c.z[i], ...row, s === 1 && i === 2 ? zs[i] : `?${zs[i]}`])] });
      }
    ]
  });

  // ---------- Zufall ----------
  const rad = (r, g, n) => ({ k: 'wheel', cells: mische(r, [...Array(g).fill('gelb'), ...Array(n - g).fill('blau')]) });
  const wege = S => 6 - Math.abs(S - 7);
  const SUMMEN = tab(['+', 1, 2, 3, 4, 5, 6], ...[1, 2, 3, 4, 5, 6].map(i => [i, ...[1, 2, 3, 4, 5, 6].map(j => i + j)]));
  // [Aussage, Antwort, Begründung, Würfelbild]
  const WURF = [
    [['Die Summe ist 1.', 'unmöglich', 'Der kleinste Wurf ist 1 + 1 = 2. Kleiner geht es nicht.', [1, 1]], ['Die Summe ist 13.', 'unmöglich', 'Der größte Wurf ist 6 + 6 = 12. Mehr geht nicht.', [6, 6]], ['Die Summe ist 7.', 'möglich', 'Die 7 kommt vor, zum Beispiel bei 3 + 4. Aber nicht bei jedem Wurf.', [3, 4]], ['Die Summe ist mindestens 2.', 'sicher', 'Der kleinste Wurf ist 1 + 1 = 2. Kleiner geht es nie.', [1, 1]], ['Die Summe ist 12.', 'möglich', '6 + 6 = 12. Das ist selten, aber es kommt vor.', [6, 6]], ['Die Summe ist höchstens 12.', 'sicher', 'Der größte Wurf ist 6 + 6 = 12. Mehr geht nie.', [6, 6]]],
    [['Beide Würfel zeigen dieselbe Zahl.', 'möglich', 'Zweimal dieselbe Zahl, zum Beispiel 4 und 4, kommt vor. Aber nicht bei jedem Wurf.', [4, 4]], ['Die Summe ist kleiner als 13.', 'sicher', 'Der größte Wurf ist 6 + 6 = 12. Das ist immer kleiner als 13.', [6, 6]], ['Die Summe ist größer als 12.', 'unmöglich', 'Der größte Wurf ist 6 + 6 = 12. Mehr geht nicht.', [6, 6]], ['Die Summe ist eine gerade Zahl.', 'möglich', '2 + 2 = 4 ist gerade, 2 + 3 = 5 ist ungerade. Beides kommt vor.', [2, 3]], ['Die Summe ist größer als 1.', 'sicher', 'Der kleinste Wurf ist 1 + 1 = 2. Das ist immer größer als 1.', [1, 1]], ['Die Summe ist kleiner als 2.', 'unmöglich', 'Der kleinste Wurf ist 1 + 1 = 2. Kleiner geht es nicht.', [1, 1]]],
    [['Der Unterschied der beiden Zahlen ist 6.', 'unmöglich', 'Der größte Unterschied ist 6 − 1 = 5.', [6, 1]], ['Der Unterschied der beiden Zahlen ist höchstens 5.', 'sicher', 'Der größte Unterschied ist 6 − 1 = 5. Mehr geht nie.', [6, 1]], ['Beide Zahlen malgenommen ergeben 7.', 'unmöglich', '7 geht nur als 1 · 7. Eine 7 hat aber kein Würfel.', [1, 6]], ['Beide Zahlen malgenommen ergeben 36.', 'möglich', '6 · 6 = 36. Das klappt nur mit zwei Sechsen, aber es kommt vor.', [6, 6]], ['Beide Würfel zeigen dieselbe Zahl, und die Summe ist ungerade.', 'unmöglich', 'Zwei gleiche Zahlen ergeben immer eine gerade Summe, zum Beispiel 3 + 3 = 6.', [3, 3]], ['Die Summe ist größer als jede der beiden Zahlen.', 'sicher', 'Zu jeder Zahl kommt mindestens 1 dazu. Die Summe ist also immer größer.', [2, 5]]]
  ];

  Fertig('daten4.chance', {
    merk: 'Chance heißt: gute von allen. Zähle immer beides, die guten und alle zusammen.',
    clip: [
      ['Schulfest: Wer eine rote Kugel zieht, gewinnt.', { k: 'balls', red: 3, blue: 5 }],
      ['Im Beutel sind 8 Kugeln, 3 davon rot. Deine Chance: 3 von 8.', { k: 'balls', red: 3, blue: 5 }],
      ['Im zweiten Beutel sind 5 von 8 rot. Mehr rote, also bessere Chance.', { k: 'balls', red: 5, blue: 3 }],
      ['Dritter Beutel: 3 rote, aber nur 5 Kugeln. Besser als 3 von 8?', { k: 'balls', red: 3, blue: 2 }, { frage: ['ja, besser', 'nein, gleich'], ok: 0 }],
      ['Ja. Gleich viele rote, aber weniger blaue dazwischen.', tab(['Beutel', 'rot', 'blau', 'alle'], ['1', 3, 5, 8], ['3', 3, 2, 5])],
      ['Zähle darum immer beides: die roten und alle zusammen.', big(['rote von allen', '3 von 5'])],
      ['Ist genau die Hälfte rot, sind Gewinnen und Verlieren gleich wahrscheinlich.', { k: 'balls', red: 4, blue: 4 }]
    ],
    zeig: [
      ['Zwei Glücksräder. Bei Gelb gewinnst du. Welches Rad drehst du lieber?', { k: 'wheel', cells: ['gelb', 'blau', 'blau', 'blau', 'gelb', 'blau', 'blau', 'blau'] }],
      ['Rad A hat 8 gleich große Felder, 2 davon sind gelb. Die Chance ist 2 von 8.', { k: 'wheel', cells: ['gelb', 'blau', 'blau', 'blau', 'gelb', 'blau', 'blau', 'blau'] }],
      ['Rad B hat 4 Felder, 2 davon sind gelb. Die Chance ist 2 von 4. Das ist die Hälfte.', { k: 'wheel', cells: ['gelb', 'blau', 'gelb', 'blau'] }],
      ['Beide haben 2 gelbe Felder. Bei Rad B stören aber nur 2 blaue, bei Rad A 6.', tab(['Rad', 'gelb', 'blau', 'alle'], ['A', 2, 6, 8], ['B', 2, 2, 4])],
      ['Rad B ist besser: 2 von 4 schlägt 2 von 8.', big(['2 von 4', 'ist besser als', '2 von 8'])]
    ],
    anders: [
      ['Vergleiche in jedem Beutel rot mit blau. Hier: 3 rote, 5 blaue. Verlieren ist wahrscheinlicher.', { k: 'balls', red: 3, blue: 5 }],
      ['Hier: 3 rote, 2 blaue. Es gibt mehr rote als blaue. Gewinnen ist wahrscheinlicher.', { k: 'balls', red: 3, blue: 2 }],
      ['Der zweite Beutel ist besser, obwohl in beiden 3 rote Kugeln liegen.', tab(['Beutel', 'rot', 'blau'], ['A', 3, 5], ['B', 3, 2])]
    ],
    gen: [
      (s, r) => {
        if (s === 1) { const [a, b] = versch(r, 2, 2, 7); return zahl(`Im Beutel sind ${a} rote und ${b} blaue Kugeln. Die Chance auf Rot ist ${a} von ▢. Welche Zahl fehlt?`, a + b, '', '„Von“ meint alle Kugeln im Beutel.', `${a} + ${b} = ${a + b} Kugeln sind im Beutel. Die Chance auf Rot ist ${a} von ${a + b}.`, { k: 'balls', red: a, blue: b }, { fallen: [[b, 'begriff', `${b} sind nur die blauen. „Von“ meint alle Kugeln zusammen.`], [a, 'ablesen', `${a} sind die roten. Gesucht sind alle Kugeln zusammen.`]] }); }
        if (s === 2) { const n = aus(r, [6, 8, 10, 12]), g = z(r, 1, n - 1); return zahl(`Ein Glücksrad hat ${n} gleich große Felder. ${g === 1 ? '1 ist' : `${g} sind`} gelb, der Rest ist blau. Die Chance auf Blau ist ▢ von ${n}.`, n - g, '', 'Wie viele Felder sind nicht gelb?', `${n} − ${g} = ${n - g} Felder sind blau. Die Chance auf Blau ist ${n - g} von ${n}.`, rad(r, g, n), { fallen: [[g, 'ablesen', `${g === 1 ? '1 Feld ist' : `${g} Felder sind`} gelb. Gefragt ist Blau.`], [n, 'begriff', `${n} sind alle Felder. Vorne steht nur die Zahl der blauen.`]] }); }
        const [b, a] = versch(r, 2, 2, 8).sort((x, y) => x - y);
        return zahl(`Im Beutel sind ${a} rote und ${b} blaue Kugeln. Wie viele blaue müssen dazu, damit Rot und Blau gleiche Chancen haben?`, a - b, '', 'Gleiche Chancen heißt: gleich viele rote wie blaue.', `Es sollen ${a} blaue sein, ${b === 1 ? '1 ist' : `${b} sind`} schon da. ${a} − ${b} = ${a - b} ${a - b === 1 ? 'muss' : 'müssen'} dazu.`, { k: 'balls', red: a, blue: b }, { fallen: [[a, 'schritt', `Am Ende sollen es ${a} blaue sein. ${b === 1 ? '1 liegt' : `${b} liegen`} aber schon im Beutel.`], [a + b, 'operation', `${a + b} Kugeln sind jetzt im Beutel. Gefragt ist, wie viele blaue noch fehlen.`]] });
      },
      (s, r) => {
        let a1, n1, a2, n2, gut, f, tipp, why;
        const frage = () => `Beutel A: ${a1} von ${n1} Kugeln ${a1 === 1 ? 'ist' : 'sind'} rot. Beutel B: ${a2} von ${n2}. Bei welchem Beutel ist die Chance auf Rot größer?`, B = k => `Beutel ${'AB'[k]}`, GL = 'gleich groß';
        if (s === 1) { n1 = n2 = z(r, 5, 10); [a1, a2] = versch(r, 2, 1, n1 - 1); const g = a1 > a2 ? 0 : 1; gut = B(g); f = [[B(1 - g), 'ablesen', `In ${B(1 - g)} sind weniger rote. Beide Beutel haben aber ${n1} Kugeln.`], [GL, 'begriff', `Beide haben ${n1} Kugeln, aber verschieden viele rote.`]]; tipp = 'Beide Beutel sind gleich voll. Wo sind mehr rote drin?'; why = `Beide haben ${n1} Kugeln. ${Math.max(a1, a2)} rote sind mehr als ${Math.min(a1, a2)} rote. Also ${B(g)}.`; }
        else if (s === 2) { a1 = a2 = z(r, 2, 5); [n1, n2] = versch(r, 2, a1 + 1, a1 + 7); const g = n1 < n2 ? 0 : 1; gut = B(g); f = [[B(1 - g), 'regel', `Mehr Kugeln heißt hier nur: mehr blaue. Beide Beutel haben ${a1} rote.`], [GL, 'regel', `Gleich viele rote, ja. Aber in ${B(1 - g)} liegen mehr blaue dazwischen.`]]; tipp = 'Beide haben gleich viele rote. Wo sind weniger blaue drin?'; why = `Beide haben ${a1} rote. In ${B(g)} ${Math.min(n1, n2) - a1 === 1 ? 'ist nur 1 blaue' : `sind nur ${Math.min(n1, n2) - a1} blaue`}, im anderen ${Math.max(n1, n2) - a1}. Also ${B(g)}.`; }
        else if (r() < .35) { [a1, a2] = versch(r, 2, 1, 6); n1 = 2 * a1; n2 = 2 * a2; gut = GL; f = [0, 1].map(k => [B(k), 'regel', 'Zähle nach: In beiden Beuteln ist genau die Hälfte rot.']); tipp = 'Vergleiche in jedem Beutel: Sind mehr rote oder mehr blaue drin?'; why = `${a1} von ${n1} und ${a2} von ${n2}: Beide Male ist genau die Hälfte rot. Die Chancen sind gleich groß.`; }
        else { const ao = z(r, 2, 4), bo = z(r, 1, ao - 1), au = ao + z(r, 1, 2), bu = au + z(r, 1, 4), g = z(r, 0, 1); [a1, n1, a2, n2] = g === 0 ? [ao, ao + bo, au, au + bu] : [au, au + bu, ao, ao + bo]; gut = B(g); f = [[B(1 - g), 'regel', `${B(1 - g)} hat mehr rote, aber noch mehr blaue. Dort ist weniger als die Hälfte rot.`], [GL, 'regel', 'In einem Beutel ist mehr als die Hälfte rot, im anderen weniger als die Hälfte.']]; tipp = 'Vergleiche in jedem Beutel: Sind mehr rote oder mehr blaue drin?'; why = `${B(g)}: ${ao} rote, ${bo} blaue, also mehr als die Hälfte rot. ${B(1 - g)}: ${au} rote, ${bu} blaue, weniger als die Hälfte.`; }
        return wahl(r, frage(), gut, f, tipp, why, tab(['Beutel', 'rot', 'blau', 'alle'], ['A', a1, n1 - a1, n1], ['B', a2, n2 - a2, n2]));
      },
      (s, r) => {
        const feld = { colors: ['gelb', 'blau'] }, tipp = 'Tippe ein Feld an, dann wechselt es die Farbe. Zähle die blauen Felder.';
        if (s === 1) { const n = aus(r, [4, 6, 8]), k = z(r, 1, n - 1); return T('wheel', `Färbe das Glücksrad so, dass die Chance auf Blau ${k} von ${n} ist.`, tipp, `${k} von ${n} Feldern ${k === 1 ? 'ist' : 'sind'} blau. Also ist die Chance auf Blau ${k} von ${n}.`, { n, ...feld, goal: { blau: k } }); }
        if (s === 2) { const n = aus(r, [4, 6, 8, 10]); return T('wheel', `Das Rad hat ${n} Felder. Färbe es so, dass Blau und Gelb gleiche Chancen haben.`, 'Gleiche Chancen heißt: gleich viele Felder für jede Farbe.', `Die Hälfte von ${n} ist ${n / 2}. Mit ${n / 2} blauen und ${n / 2} gelben Feldern sind die Chancen gleich.`, { n, ...feld, goal: { blau: n / 2 } }); }
        const n = aus(r, [6, 8, 10]), g = z(r, 1, n / 2 - 1);
        return T('wheel', `Das Rad hat ${n} Felder. Die Chance auf Gelb soll ${g} von ${n} sein. Färbe alle anderen Felder blau.`, 'Wie viele Felder bleiben gelb? Alle anderen werden blau.', `${g === 1 ? '1 Feld bleibt' : `${g} Felder bleiben`} gelb. ${n} − ${g} = ${n - g} Felder werden blau.`, { n, ...feld, goal: { blau: n - g } });
      }
    ]
  });

  Fertig('daten4.wuerfel', {
    merk: 'Zwei Würfel haben 36 Möglichkeiten. Die Summe 7 hat die meisten Wege, nämlich 6.',
    clip: [
      ['Zwei Würfel. Ben wettet auf die Summe 12, Mia auf die 7.', { k: 'wuerfel', list: [6, 6] }],
      ['Für die 12 müssen beide Würfel 6 zeigen. Das ist nur ein Weg.', { k: 'wuerfel', list: [6, 6] }],
      ['Für die 7 gibt es mehr: 1 und 6, 2 und 5, 3 und 4.', tab(['Würfel 1', 1, 2, 3], ['Würfel 2', 6, 5, 4])],
      ['Zählt 3 und 4 anders als 4 und 3?', tab(['roter Würfel', 3, 4], ['blauer Würfel', 4, 3]), { frage: ['ja, zwei Wege', 'nein, ein Weg'], ok: 0 }],
      ['Ja, es sind zwei verschiedene Würfel. So hat die 7 sogar 6 Wege.', tab(['rot', 1, 2, 3, 4, 5, 6], ['blau', 6, 5, 4, 3, 2, 1])],
      ['Die Tabelle hat 6 · 6 = 36 Felder, eins für jeden Wurf. Die 7 ist am häufigsten.', SUMMEN],
      ['6 von 36 für die 7, nur 1 von 36 für die 12. Mia wettet klüger.', big(['7: 6 von 36', '12: 1 von 36'])]
    ],
    zeig: [
      ['Wie viele Wege gibt es für die Summe 5? Geh die Zahlen des roten Würfels der Reihe nach durch.', big('rot + blau = 5')],
      ['Rot 1 braucht Blau 4. Rot 2 braucht Blau 3. Rot 3 braucht Blau 2. Rot 4 braucht Blau 1.', tab(['rot', 1, 2, 3, 4], ['blau', 4, 3, 2, 1])],
      ['Rot 5 und Rot 6 sind schon zu groß. Dazu gibt es keine passende blaue Zahl.', tab(['rot', 5, 6], ['blau', '–', '–'])],
      ['Es sind 4 Wege. Die Chance auf die Summe 5 ist 4 von 36.', big('4 von 36')]
    ],
    anders: [
      ['Zähle für jede Summe die Wege und zeichne Säulen. Es entsteht eine Treppe.', { k: 'chart', labels: ['2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'], vals: [1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1], max: 6 }],
      ['Die Treppe steigt bis zur 7 und fällt dann wieder. Die 7 steht in der Mitte.', { k: 'chart', labels: ['6', '7', '8'], vals: [5, 6, 5], max: 6 }],
      ['Bei der 7 findet jede rote Zahl einen Partner. Bei der 8 bleibt die rote 1 allein.', tab(['rot', 1, 2, 3, 4, 5, 6], ['blau für 7', 6, 5, 4, 3, 2, 1], ['blau für 8', '–', 6, 5, 4, 3, 2])]
    ],
    gen: [
      (s, r) => {
        const halb = w => Math.ceil(w / 2);
        if (s === 1) { const S = z(r, 2, 12), w = wege(S); return zahl(`Die Tabelle zeigt alle Summen von zwei Würfeln. Wie oft steht die ${S} darin?`, w, '', w === 1 ? `Suche die ${S} in der Tabelle. Zähle jedes Feld, in dem sie steht.` : `Die ${S} steht schräg in einer Linie. Zähle jedes Feld.`, `Die ${S} steht ${w}-mal in der Tabelle. Es gibt also ${w === 1 ? '1 Weg' : `${w} Wege`} für die Summe ${S}.`, SUMMEN, { fallen: [...(w > 1 ? [[halb(w), 'ablesen', `Zähle auch die andere Hälfte: ${Math.max(1, S - 6)} + ${S - Math.max(1, S - 6)} und ${S - Math.max(1, S - 6)} + ${Math.max(1, S - 6)} stehen in verschiedenen Feldern.`]] : []), [S, 'ablesen', `${S} ist die Summe selbst. Gefragt ist, wie oft sie in der Tabelle steht.`], [w + 1, 'ablesen', w === 1 ? `Ein Feld zu viel. Suche die ${S} noch einmal in der ganzen Tabelle.` : 'Ein Feld zu viel. Zähle noch einmal entlang der schrägen Linie.']] }); }
        if (s === 2) { const S = z(r, 3, 11), w = wege(S), erste = Math.max(1, S - 6), letzte = Math.min(6, S - 1); return zahl(`Du wirfst einen roten und einen blauen Würfel. Wie viele Wege gibt es für die Summe ${S}?`, w, '', 'Geh die roten Zahlen von 1 bis 6 durch. Welche blaue Zahl passt jeweils?', `${Array.from({ length: w }, (_, i) => `${erste + i} + ${S - erste - i}`).join(', ')}: Das sind ${w} Wege.`, { k: 'wuerfel', list: [erste, S - erste], c: ['rot', 'blau'] }, { fallen: [[halb(w), 'ablesen', `${erste} + ${S - erste} und ${S - erste} + ${erste} zählen einzeln: Rot und Blau sind verschiedene Würfel.`], ...(S > 7 ? [[S - 1, 'regel', `Ein Würfel hat höchstens 6 Augen. 1 + ${S - 1} geht nicht.`]] : []), ...(S !== 7 ? [[6, 'regel', 'Nicht zu jeder roten Zahl gibt es eine passende blaue.']] : [])], schritte: [['Welche ist die kleinste rote Zahl, die klappt?', erste], ['Welche ist die größte rote Zahl, die klappt?', letzte], ['Wie viele rote Zahlen klappen also?', w]] }); }
        const [q, a, why, fallen] = aus(r, [
          ['Bei wie vielen der 36 Möglichkeiten zeigen beide Würfel dieselbe Zahl?', 6, 'Zu jeder Zahl von 1 bis 6 gibt es genau einen solchen Wurf: 1 und 1, 2 und 2, bis 6 und 6. Das sind 6.', [[1, 'schritt', 'Das ist nur ein Wurf, zum Beispiel 3 und 3. Das geht auch mit den anderen Zahlen.'], [12, 'ablesen', '3 und 3 gibt es nur einmal. Da lässt sich nichts tauschen.']]],
          ['Bei wie vielen der 36 Möglichkeiten ist die Summe mindestens 10?', 6, 'Summe 10: 3 Wege. Summe 11: 2 Wege. Summe 12: 1 Weg. Zusammen 6.', [[3, 'begriff', 'Das ist nur die Summe 10. Auch 11 und 12 zählen mit.'], [5, 'schritt', 'Eine Summe fehlt noch. Zähle 10, 11 und 12.']]],
          ['Bei wie vielen der 36 Möglichkeiten ist die Summe mindestens 11?', 3, 'Summe 11: 5 + 6 und 6 + 5. Summe 12: 6 + 6. Zusammen 3.', [[2, 'begriff', 'Das ist nur die Summe 11. Auch die 12 zählt mit.'], [1, 'ablesen', '„Mindestens 11“ heißt: 11 oder mehr. Die 11 gehört dazu.']]],
          ['Bei wie vielen der 36 Möglichkeiten ist die Summe höchstens 4?', 6, 'Summe 2: 1 Weg. Summe 3: 2 Wege. Summe 4: 3 Wege. Zusammen 6.', [[3, 'begriff', 'Das ist nur die Summe 4. Auch 2 und 3 zählen mit.'], [4, 'ablesen', '4 ist die Summe. Gefragt ist die Zahl der Wege.']]],
          ['Bei wie vielen der 36 Möglichkeiten ist die Summe höchstens 3?', 3, 'Summe 2: 1 + 1. Summe 3: 1 + 2 und 2 + 1. Zusammen 3.', [[2, 'ablesen', '1 + 2 und 2 + 1 sind zwei Wege für die 3. Die Summe 2 zählt auch mit.'], [1, 'begriff', 'Das ist nur die Summe 2. Auch die 3 zählt mit.']]],
          ['Bei wie vielen der 36 Möglichkeiten zeigt mindestens ein Würfel eine 6?', 11, '6 Felder in der Zeile der 6 und 6 in der Spalte der 6. Das Feld 6 und 6 ist doppelt: 6 + 6 − 1 = 11.', [[12, 'ablesen', '6 und 6 steht in der Zeile und in der Spalte. Zähle es nur einmal.'], [6, 'schritt', 'Das ist nur ein Würfel. Auch der andere kann die 6 zeigen.']]]
        ]);
        return zahl(`Zwei Würfel. ${q}`, a, '', 'Suche in der Tabelle. Links steht der eine Würfel, oben der andere.', why, SUMMEN, { fallen });
      },
      (s, r) => {
        if (s === 3) { const S = aus(r, [2, 3, 4, 5, 6, 8, 9, 10, 11, 12]), w = wege(S), n = S < 7 ? S + 1 : S - 1; return zahl(`Zwei Würfel: Die Summe ${S} hat ${w === 1 ? '1 Weg' : `${w} Wege`}. Welche andere Summe hat genauso viele?`, 14 - S, '', 'Die Zahl der Wege steigt bis zur 7 und fällt dann wieder, wie eine Treppe.', `Die Treppe ist auf beiden Seiten gleich: ${S} und ${14 - S} liegen gleich weit von der 7 entfernt. Beide haben ${w === 1 ? '1 Weg' : `${w} Wege`}.`, { k: 'chart', labels: ['2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'], vals: [1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1], max: 6 }, { fallen: [[n, 'rechnen', `Die ${n} hat einen Weg mehr als die ${S}.`], [2 * S, 'regel', 'Verdoppeln hilft hier nicht. Suche die Säule, die genauso hoch ist.'], [7, 'ablesen', 'Die 7 hat 6 Wege. Das ist mehr als jede andere Summe.']] }); }
        const l = mische(r, [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]), L = s === 1 ? [7, ...l.filter(e => e !== 7)] : l.filter(e => e !== 7), W = [L[0]]; for (const e of L) if (W.length < 3 && W.every(t => wege(t) !== wege(e))) W.push(e);
        W.sort((x, y) => wege(y) - wege(x)); const [best, ...rest] = W, wort = e => wege(e) === 1 ? 'nur 1 Weg' : `${wege(e)} Wege`;
        return wahl(r, 'Zwei Würfel werden geworfen. Auf welche Summe wettest du?', `Summe ${best}`, rest.map(e => [`Summe ${e}`, 'regel', `Für die ${e} gibt es ${wort(e)}. Eine der anderen Summen hat mehr.`]), 'Auf wie viele Arten kann jede Summe entstehen?', `${W.map(e => `Summe ${e}: ${wort(e)}`).join(', ')}. Die ${best} kommt am häufigsten.`, s === 1 ? SUMMEN : big([...W].sort((x, y) => x - y).map(e => `Summe ${e}: ? Wege`)));
      },
      (s, r) => {
        const [satz, a, grund, bild] = aus(r, WURF[s - 1]);
        return wahl(r, `Du wirfst zwei Würfel. „${satz}“ Ist das sicher, möglich oder unmöglich?`, a, ['sicher', 'möglich', 'unmöglich'].filter(x => x !== a).map(x => [x, 'begriff', grund]), s === 1 || /(kleinste|größte) Wurf/.test(grund) ? 'Überlege: Was ist der kleinste und was der größte Wurf?' : 'Probiere ein paar Würfe aus. Findest du ein Beispiel oder ein Gegenbeispiel?', `${grund} Also ist es ${a}.`, { k: 'wuerfel', list: bild });
      }
    ]
  });

  // ---------- Kombinieren ----------
  const KOMBI = [
    { a: 'Gefäße', A: ['Waffel', 'Becher', 'Glas', 'Schale'], b: 'Sorten', B: ['Vanille', 'Schoko', 'Erdbeere', 'Zitrone'], was: 'verschiedene Eis' },
    { a: 'T-Shirts', A: ['rot', 'blau', 'grün', 'gelb'], b: 'Hosen', B: ['kurz', 'lang', 'weit', 'eng'], was: 'verschiedene Outfits' },
    { a: 'Hauptgerichte', A: ['Nudeln', 'Pizza', 'Suppe', 'Reis'], b: 'Nachtische', B: ['Eis', 'Obst', 'Pudding', 'Kuchen'], was: 'verschiedene Menüs' },
    { a: 'Brote', A: ['Toast', 'Brötchen', 'Brezel', 'Fladen'], b: 'Beläge', B: ['Käse', 'Wurst', 'Ei', 'Honig'], was: 'verschiedene belegte Brote' }
  ];
  const EIS = [['Waffel', 'Becher'], ['Vanille', 'Schoko', 'Erdbeere']];
  const KZ = ['K', 'Z'], FARBEN = ['rot', 'blau', 'gelb'];
  const muenze2 = { k: 'baum', tree: KZ.map(a => ast(a, KZ.map(b => ast(b, null, `${a} ${b}`)))) };
  const muenzeRad = baum(KZ, FARBEN), radMuenze = baum(FARBEN, KZ), rad2 = baum(FARBEN, FARBEN, { nur: 0 });
  // [Frage, Antwort, Tipp, Erklärung, Bild, Fallen]
  const ZUFALLSBAUM = [
    [
      ['Eine Münze wird zweimal geworfen: K ist Kopf, Z ist Zahl. Wie viele Ergebnisse zeigt der Baum?', 4, 'Jedes Ende des Baums ist ein Ergebnis.', 'K K, K Z, Z K und Z Z: Der Baum hat 4 Enden. Rechnung: 2 · 2 = 4.', muenze2, [[3, 'regel', 'K Z und Z K sind zwei verschiedene Ergebnisse. Die Reihenfolge zählt.'], [2, 'schritt', 'Das sind nur die Äste vom ersten Wurf. Zähle die Enden.']]],
      ['Erst wird eine Münze geworfen, dann ein Glücksrad mit 3 Farben gedreht. Wie viele Ergebnisse gibt es?', 6, 'Jedes Ende des Baums ist ein Ergebnis.', 'An jedem der 2 Äste hängen 3 Zweige: 2 · 3 = 6 Ergebnisse.', muenzeRad, [[5, 'operation', '2 + 3 ist zu wenig. An jedem der 2 Äste hängen 3 Zweige.'], [3, 'schritt', 'Das sind die Zweige an einem Ast. Es gibt 2 Äste.']]],
      ['Erst wird ein Glücksrad mit 3 Farben gedreht, dann eine Münze geworfen. Wie viele Ergebnisse gibt es?', 6, 'Jedes Ende des Baums ist ein Ergebnis.', 'An jedem der 3 Äste hängen 2 Zweige: 3 · 2 = 6 Ergebnisse.', radMuenze, [[5, 'operation', '3 + 2 ist zu wenig. An jedem der 3 Äste hängen 2 Zweige.'], [2, 'schritt', 'Das sind die Zweige an einem Ast. Es gibt 3 Äste.']]],
      ['Der Baum zeigt zwei Würfe mit einer Münze. Wie viele Wege beginnen mit Kopf (K)?', 2, 'Folge dem Ast K. Wie viele Zweige hängen daran?', 'Am Ast K hängen 2 Zweige: K K und K Z.', muenze2, [[1, 'schritt', 'Am Ast K hängt mehr als ein Zweig. Jeder Zweig ist ein eigener Weg.'], [4, 'ablesen', 'Das sind alle Wege. Gefragt sind nur die, die mit K beginnen.']]]
    ],
    [
      ['Eine Münze wird zweimal geworfen. Bei wie vielen Ergebnissen kommt genau einmal Kopf (K)?', 2, 'Geh alle 4 Enden durch. Wo steht genau ein K?', 'K Z und Z K haben genau ein K. Das sind 2 Ergebnisse.', muenze2, [[1, 'regel', 'K Z und Z K sind verschiedene Wege durch den Baum. Zähle jeden einzeln.'], [3, 'begriff', 'Bei K K kommt Kopf zweimal. Das ist nicht genau einmal.']]],
      ['Eine Münze wird zweimal geworfen. Bei wie vielen Ergebnissen kommt mindestens einmal Kopf (K)?', 3, 'Mindestens einmal heißt: einmal oder zweimal.', 'K K, K Z und Z K haben mindestens ein K. Nur Z Z hat keins. Das sind 3.', muenze2, [[2, 'begriff', 'Auch K K zählt: Mindestens einmal heißt einmal oder öfter.'], [4, 'ablesen', 'Z Z hat gar kein K. Dieses Ende zählt nicht mit.']]],
      ['Eine Münze wird zweimal geworfen. Bei wie vielen Ergebnissen kommt zweimal dasselbe?', 2, 'Geh alle 4 Enden durch. Wo stehen zwei gleiche Buchstaben?', 'K K und Z Z: Das sind 2 Ergebnisse.', muenze2, [[1, 'schritt', 'Nicht nur K K. Es gibt noch ein Ende mit zwei gleichen Buchstaben.'], [4, 'ablesen', 'Bei K Z und Z K sind die Würfe verschieden.']]],
      ['Erst Münze, dann Glücksrad mit 3 Farben. Bei wie vielen Ergebnissen zeigt die Münze Kopf (K)?', 3, 'Folge dem Ast K. Wie viele Zweige hängen daran?', 'Am Ast K hängen 3 Zweige: K mit rot, K mit blau, K mit gelb.', muenzeRad, [[1, 'schritt', 'Am Ast K hängt mehr als ein Zweig. Jeder Zweig ist ein eigenes Ergebnis.'], [6, 'ablesen', 'Das sind alle Ergebnisse. Die Hälfte davon beginnt mit Z.']]]
    ],
    [
      ['Ein Glücksrad mit 3 Farben wird zweimal gedreht. Der Baum ist nur am ersten Ast fertig. Wie viele Ergebnisse gibt es?', 9, 'An jeden der 3 Äste gehören gleich viele Zweige.', 'An jedem der 3 Äste hängen 3 Zweige: 3 · 3 = 9 Ergebnisse.', rad2, [[6, 'operation', '3 + 3 ist zu wenig. An jedem der 3 Äste hängen 3 Zweige.'], [5, 'ablesen', 'So viele Enden siehst du gerade. An zwei Ästen fehlen noch je 3 Zweige.']]],
      ['Ein Glücksrad mit 3 Farben wird zweimal gedreht. Bei wie vielen der 9 Ergebnisse kommt zweimal dieselbe Farbe?', 3, 'An jedem Ast gibt es genau einen Zweig mit derselben Farbe.', 'Rot und rot, blau und blau, gelb und gelb: Das sind 3 Ergebnisse.', rad2, [[1, 'schritt', 'Nicht nur rot und rot. Das geht auch mit den anderen Farben.'], [6, 'begriff', 'Das sind die Ergebnisse mit zwei verschiedenen Farben.']]],
      ['Ein Glücksrad mit 3 Farben wird zweimal gedreht. Bei wie vielen der 9 Ergebnisse kommen zwei verschiedene Farben?', 6, 'An jedem Ast gibt es 2 Zweige mit einer anderen Farbe.', 'An jedem der 3 Äste haben 2 Zweige eine andere Farbe: 3 · 2 = 6.', rad2, [[3, 'begriff', 'Das sind die Ergebnisse mit zweimal derselben Farbe.'], [9, 'ablesen', 'Das sind alle Ergebnisse. Rot und rot gehört zum Beispiel nicht dazu.']]],
      ['Erst Glücksrad mit 3 Farben, dann Münze. Bei wie vielen Ergebnissen kommt kein Rot vor?', 4, 'Lass den Ast rot weg. Was bleibt?', 'Ohne den Ast rot bleiben 2 Äste mit je 2 Zweigen: 2 · 2 = 4.', radMuenze, [[2, 'schritt', 'Es bleiben 2 Äste, und an jedem hängen 2 Zweige.'], [5, 'rechnen', 'Am Ast rot hängen 2 Zweige. Beide fallen weg, nicht nur einer.']]]
    ]
  ];

  Fertig('daten4.baum', {
    merk: 'Jeder Weg durch den Baum ist eine Möglichkeit. Zähle die Enden oder rechne Äste mal Zweige.',
    clip: [
      ['Eis: Waffel oder Becher? Vanille, Schoko oder Erdbeere?', big(['Waffel oder Becher', 'Vanille, Schoko, Erdbeere'])],
      ['Wie viele Eis gibt es? Ein Baumdiagramm ordnet das.', baum(EIS[0], [], { nur: -1 })],
      ['Erste Entscheidung: Waffel oder Becher. Das sind 2 Äste.', baum(EIS[0], [], { nur: -1 })],
      ['An jeden Ast kommen 3 Zweige für die Sorten. Wie viele Enden hat der Baum?', baum(...EIS), { frage: ['5', '6'], ok: 1 }],
      ['6 Enden. Jeder Weg vom Anfang bis zu einem Ende ist ein Eis.', baum(...EIS, { num: true })],
      ['Du kannst auch rechnen: 2 Äste mit je 3 Zweigen, 2 · 3 = 6.', big('2 · 3 = 6')],
      ['Mit 4 Sorten hätte jeder Ast 4 Zweige: 2 · 4 = 8.', baum(EIS[0], [...EIS[1], 'Zitrone'])]
    ],
    zeig: [
      ['Lena hat 3 T-Shirts: rot, blau, grün. Dazu 2 Hosen: kurz und lang. Wie viele Outfits gibt es?', big(['3 T-Shirts', '2 Hosen'])],
      ['Zeichne für jedes T-Shirt einen Ast. Das sind 3 Äste.', baum(['rot', 'blau', 'grün'], [], { nur: -1 })],
      ['An jeden Ast kommen 2 Zweige: einer für die kurze und einer für die lange Hose.', baum(['rot', 'blau', 'grün'], ['kurz', 'lang'])],
      ['Zähle die Enden: 6. Oder rechne 3 Äste mal 2 Zweige: 3 · 2 = 6 Outfits.', baum(['rot', 'blau', 'grün'], ['kurz', 'lang'], { num: true })]
    ],
    anders: [
      ['Statt eines Baums hilft auch eine Tabelle: T-Shirts in die Zeilen, Hosen in die Spalten.', tab(['', 'kurz', 'lang'], ['rot', '', ''], ['blau', '', ''], ['grün', '', ''])],
      ['Jedes Feld ist ein Outfit, zum Beispiel rotes T-Shirt mit langer Hose.', tab(['', 'kurz', 'lang'], ['rot', '1', '2'], ['blau', '3', '4'], ['grün', '5', '6'])],
      ['3 Zeilen mit je 2 Feldern: Das ist ein Feld wie beim Malnehmen. 3 · 2 = 6.', pf(3, 2)]
    ],
    gen: [
      (s, r) => {
        const c = aus(r, KOMBI);
        if (s === 1) { const [na, nb] = aus(r, [[2, 2], [2, 3], [3, 2]]); return zahl(`${na} ${c.a} und ${nb} ${c.b}: Der Baum zeigt alle Möglichkeiten. Wie viele sind es?`, na * nb, '', 'Jedes Ende des Baums ist eine Möglichkeit.', `An jedem der ${na} Äste hängen ${nb} Zweige. Das sind ${na} · ${nb} = ${na * nb} Enden.`, baum(c.A.slice(0, na), c.B.slice(0, nb)), { fallen: [[na + nb, 'operation', `${na} + ${nb} ist zu wenig. An jedem der ${na} Äste hängen ${nb} Zweige.`], [nb, 'schritt', `Das sind die Zweige an einem Ast. Es gibt ${na} Äste.`], [na, 'schritt', `Das sind nur die Äste. Zähle die Enden ganz rechts.`]] }); }
        if (s === 2) { const na = z(r, 3, 4), nb = z(r, 2, 4); return zahl(`${na} ${c.a}, ${nb} ${c.b}. Der Baum ist nur am ersten Ast fertig. Wie viele Enden hat der ganze Baum?`, na * nb, '', 'An jeden Ast gehören gleich viele Zweige wie an den ersten.', `Jeder der ${na} Äste bekommt ${nb} Zweige: ${na} · ${nb} = ${na * nb} Enden.`, baum(c.A.slice(0, na), c.B.slice(0, nb), { nur: 0 }), { fallen: [[na + nb, 'operation', `${na} + ${nb} ist zu wenig. An jedem der ${na} Äste hängen ${nb} Zweige.`], [nb + na - 1, 'ablesen', `So viele Enden siehst du gerade. An den anderen Ästen fehlen noch je ${nb} Zweige.`], [nb, 'schritt', `Das sind die Zweige am ersten Ast. Es gibt ${na} Äste.`]], schritte: [['Wie viele Zweige hängen am ersten Ast?', nb], ['Wie viele Äste gibt es am Anfang?', na], ['Jeder Ast bekommt gleich viele Zweige. Wie viele Enden sind es?', na * nb]] }); }
        const na = z(r, 2, 5), nb = z(r, 3, 6), N = na * nb;
        return r() < .5
          ? zahl(`Es gibt ${na} ${c.a} und ${nb} ${c.b}. Wie viele ${c.was} kann man zusammenstellen?`, N, '', 'Stell dir den Baum vor: Wie viele Äste, wie viele Zweige an jedem Ast?', `Der Baum hat ${na} Äste mit je ${nb} Zweigen: ${na} · ${nb} = ${N}.`, big([`${na} ${c.a}`, `${nb} ${c.b}`]), { fallen: [[na + nb, 'operation', `${na} + ${nb} ist zu wenig. Zu jedem der ${na} ${c.a} passen alle ${nb} ${c.b}.`], [nb, 'schritt', `Das sind die Möglichkeiten für eins der ${c.a}. Es gibt aber ${na}.`]] })
          : zahl(`Ein Baum hat ${N} Enden. Am Anfang gibt es ${na} Äste, an jedem hängen gleich viele Zweige. Wie viele Zweige hat ein Ast?`, nb, '', `${na} mal wie viel ergibt ${N}?`, `${na} · ${nb} = ${N}. Also hängen an jedem Ast ${nb} Zweige.`, model(`${N} Enden`, ...Array(na).fill('?')), { fallen: [[N - na, 'operation', `Du hast abgezogen. Gesucht ist die Zahl, die mal ${na} genau ${N} ergibt.`], [N, 'ablesen', `${N} sind alle Enden zusammen. Gefragt sind die Zweige an einem Ast.`]] });
      },
      (s, r) => {
        const c = aus(r, KOMBI), [na, nb] = s === 1 ? [2, 2] : s === 2 ? aus(r, [[2, 3], [3, 2]]) : aus(r, [[2, 4], [4, 2], [3, 3]]), A = c.A.slice(0, na), B = c.B.slice(0, nb), i = z(r, 0, na - 1), j = z(r, 0, nb - 1), name = (x, y) => `${A[x]} und ${B[y]}`;
        const i2 = (i + 1 + z(r, 0, na - 2)) % na, j2 = (j + 1 + z(r, 0, nb - 2)) % nb;
        return wahl(r, `${c.a} und ${c.b}: Im Baum fehlt ein Zweig. Welche Möglichkeit fehlt noch?`, name(i, j), [[name(i, j2), 'ablesen', `Diesen Weg gibt es schon: Ast ${A[i]}, Zweig ${B[j2]}.`], [name(i2, j), 'ablesen', `Diesen Weg gibt es schon: Ast ${A[i2]}, Zweig ${B[j]}.`]], 'An jedem Ast hängen dieselben Zweige. Vergleiche die Äste.', `Am Ast ${A[i]} fehlt der Zweig ${B[j]}. ${na === 2 ? 'Am anderen Ast' : 'An den anderen Ästen'} hängt er.`, baum(A, B, { fehlt: [i, j] }));
      },
      (s, r) => { const [q, a, tipp, why, bild, fallen] = aus(r, ZUFALLSBAUM[s - 1]); return zahl(q, a, '', tipp, why, bild, { fallen }); }
    ]
  });

  const TRIOS = [['Ali', 'Bea', 'Cem'], ['Ida', 'Kim', 'Leo'], ['Mia', 'Noah', 'Ole'], ['Sara', 'Tom', 'Uli']];
  const perms = ([a, b, c]) => [[a, b, c], [a, c, b], [b, a, c], [b, c, a], [c, a, b], [c, b, a]];
  const F6 = [[3, 'schritt', 'Jedes der 3 kann am Anfang stehen. Danach gibt es aber jedes Mal 2 Reihenfolgen.'], [9, 'regel', '3 · 3 gilt nur, wenn etwas doppelt vorkommen darf. Hier ist alles nur einmal da.'], [5, 'rechnen', 'Fast. Geh mit System vor: Halte den Anfang fest und tausche den Rest.']];
  const F2 = [[6, 'ablesen', '6 wären es ohne festen Platz. Hier ist ein Platz schon vergeben.'], [3, 'rechnen', 'Ein Platz ist fest. Nur die beiden anderen tauschen. Schreibe ihre Reihenfolgen auf.'], [1, 'schritt', 'Die beiden anderen können auch noch die Plätze tauschen. Das ergibt mehr als eine Reihenfolge.']];
  const F12 = [[7, 'operation', 'Zu jedem der 4 Ersten gibt es 3 Zweite. Das ist 4 · 3, nicht 4 + 3.'], [16, 'regel', 'Wer Erster ist, kann nicht auch Zweiter sein. Für Platz 2 bleiben nur 3.'], [8, 'rechnen', 'Für Platz 1 gibt es 4 Möglichkeiten, für Platz 2 dann noch 3: 4 · 3.']];
  const F24 = [[12, 'schritt', '4 · 3 = 12 gilt für die ersten beiden Plätze. Für Platz 3 gibt es noch 2 Möglichkeiten.'], [16, 'regel', '4 · 4 gilt nur, wenn etwas doppelt vorkommen darf. Hier ist alles nur einmal da.'], [10, 'operation', 'Die Möglichkeiten werden malgenommen, nicht zusammengezählt: 4 · 3 · 2 · 1.']];
  const S24 = [['Wie viele Möglichkeiten gibt es für Platz 1?', 4], ['Wie viele bleiben dann für Platz 2?', 3], ['Wie viel ist 4 · 3 · 2 · 1?', 24]];
  // [Frage, Antwort, Tipp, Erklärung, Bild, Fallen, Schritte]
  const ORDNEN = [
    [
      ['Ali, Bea und Cem stellen sich in eine Reihe. Wie viele Reihenfolgen gibt es?', 6, 'Halte den ersten Platz fest. Wie viele Reihenfolgen gibt es dann?', '3 Kinder können vorne stehen. Dahinter gibt es jedes Mal 2 Reihenfolgen: 3 · 2 = 6.', reihe('Ali', 'Bea', 'Cem'), F6],
      ['Aus den Ziffernkarten 2, 5 und 8 legst du dreistellige Zahlen. Jede Karte einmal. Wie viele Zahlen gibt es?', 6, 'Halte die erste Karte fest. Wie viele Zahlen gibt es dann?', 'Mit der 2 vorne: 258 und 285. Genauso mit 5 und mit 8 vorne: 3 · 2 = 6.', reihe(2, 5, 8), F6],
      ['Ein Turm aus einem roten, einem blauen und einem gelben Stein. Wie viele verschiedene Türme gibt es?', 6, 'Halte den untersten Stein fest. Wie viele Türme gibt es dann?', '3 Steine können unten liegen. Darüber gibt es jedes Mal 2 Reihenfolgen: 3 · 2 = 6.', { k: 'tabelle', nohead: true, rows: [['oben', 'gelb'], ['Mitte', 'blau'], ['unten', 'rot']] }, F6],
      ['Ali, Bea und Cem stellen sich in eine Reihe. Ali steht immer vorne. Wie viele Reihenfolgen gibt es?', 2, 'Nur die beiden anderen können noch die Plätze tauschen.', 'Ali, Bea, Cem oder Ali, Cem, Bea. Das sind 2 Reihenfolgen.', reihe('Ali', '?', '?'), F2],
      ['Ziffernkarten 3, 6 und 9: Die 9 liegt immer ganz hinten. Wie viele dreistellige Zahlen kannst du legen?', 2, 'Nur die beiden anderen Karten können noch die Plätze tauschen.', '369 oder 639. Das sind 2 Zahlen.', reihe('?', '?', 9), F2],
      ['Drei Bücher stehen nebeneinander im Regal. Auf wie viele Arten kannst du sie ordnen?', 6, 'Halte das erste Buch fest. Wie viele Reihenfolgen gibt es dann?', '3 Bücher können links stehen. Daneben gibt es jedes Mal 2 Reihenfolgen: 3 · 2 = 6.', reihe('A', 'B', 'C'), F6]
    ],
    [
      ['Ida, Kim, Leo und Mia stellen sich in eine Reihe. Ida steht immer vorne. Wie viele Reihenfolgen gibt es?', 6, 'Ida steht fest. Es bleiben 3 Kinder für 3 Plätze.', 'Hinter Ida ordnen sich 3 Kinder. Dafür gibt es 3 · 2 = 6 Reihenfolgen.', reihe('Ida', '?', '?', '?'), [[24, 'ablesen', '24 wären es ohne festen Platz. Hier steht Ida immer vorne.'], [3, 'schritt', 'Jedes der 3 kann auf Platz 2. Dahinter gibt es jedes Mal noch 2 Reihenfolgen.'], [4, 'rechnen', 'Ida steht fest. Es ordnen sich nur die 3 anderen: 3 · 2.']]],
      ['4 Kinder laufen um die Wette. Wie viele Möglichkeiten gibt es für Platz 1 und Platz 2?', 12, 'Wie viele können Erste werden? Wie viele bleiben dann für Platz 2?', 'Für Platz 1 gibt es 4 Kinder, für Platz 2 dann noch 3: 4 · 3 = 12.', tab(['Platz 1', 'Platz 2'], ['4 Kinder', '▢']), F12, [['Wie viele Kinder können Erste werden?', 4], ['Wie viele bleiben dann für Platz 2?', 3], ['Wie viel ist 4 · 3?', 12]]],
      ['Ali, Bea und Cem laufen um die Wette. Wie viele Möglichkeiten gibt es für Platz 1 und Platz 2?', 6, 'Wie viele können Erste werden? Wie viele bleiben dann für Platz 2?', 'Für Platz 1 gibt es 3 Kinder, für Platz 2 dann noch 2: 3 · 2 = 6.', tab(['Platz 1', 'Platz 2'], ['3 Kinder', '▢']), [[5, 'operation', 'Zu jedem der 3 Ersten gibt es 2 Zweite. Das ist 3 · 2, nicht 3 + 2.'], [9, 'regel', 'Wer Erster ist, kann nicht auch Zweiter sein. Für Platz 2 bleiben nur 2.'], [3, 'schritt', 'Das sind nur die Möglichkeiten für Platz 1. Platz 2 kommt noch dazu.']]],
      ['4 Perlen auf einer Schnur: Die rote ist immer vorne, die blaue immer hinten. Wie viele Reihenfolgen gibt es?', 2, 'Zwei Plätze sind vergeben. Wie viele Perlen können noch tauschen?', 'Nur die 2 Perlen in der Mitte können die Plätze tauschen. Das sind 2 Reihenfolgen.', reihe('rot', '?', '?', 'blau'), [[6, 'ablesen', '6 wären es, wenn nur eine Perle feststeht. Hier stehen zwei fest.'], [4, 'rechnen', 'Nur die beiden Perlen in der Mitte können tauschen. Schreibe ihre Reihenfolgen auf.'], [24, 'ablesen', '24 wären es ohne feste Plätze. Hier sind zwei Plätze vergeben.']]],
      ['Aus den Ziffernkarten 1, 4, 6 und 7 legst du zweistellige Zahlen. Jede Karte höchstens einmal. Wie viele gibt es?', 12, 'Wie viele Karten können vorne liegen? Wie viele bleiben für hinten?', 'Vorne kann jede der 4 Karten liegen, hinten dann noch 3: 4 · 3 = 12.', reihe(1, 4, 6, 7), [[7, 'operation', 'Zu jeder der 4 Karten vorne gibt es 3 Karten für hinten. Das ist 4 · 3, nicht 4 + 3.'], [16, 'regel', 'Jede Karte gibt es nur einmal. Liegt sie vorne, bleiben für hinten nur 3.'], [8, 'rechnen', 'Vorne gibt es 4 Möglichkeiten, hinten dann noch 3: 4 · 3.']]]
    ],
    [
      ['Ida, Kim, Leo und Mia stellen sich in eine Reihe. Wie viele Reihenfolgen gibt es?', 24, 'Halte das erste Kind fest. Für die 3 anderen kennst du die Zahl schon.', '4 Kinder können vorne stehen. Dahinter gibt es jedes Mal 6 Reihenfolgen: 4 · 6 = 24.', reihe('Ida', 'Kim', 'Leo', 'Mia'), F24, S24],
      ['Aus den Ziffernkarten 1, 3, 5 und 7 legst du vierstellige Zahlen. Jede Karte einmal. Wie viele Zahlen gibt es?', 24, 'Halte die erste Karte fest. Für die 3 anderen kennst du die Zahl schon.', 'Vorne kann jede der 4 Karten liegen. Dahinter gibt es jedes Mal 6 Reihenfolgen: 4 · 6 = 24.', reihe(1, 3, 5, 7), F24, S24],
      ['5 Kinder laufen um die Wette. Wie viele Möglichkeiten gibt es für Platz 1 und Platz 2?', 20, 'Wie viele können Erste werden? Wie viele bleiben dann für Platz 2?', 'Für Platz 1 gibt es 5 Kinder, für Platz 2 dann noch 4: 5 · 4 = 20.', tab(['Platz 1', 'Platz 2'], ['5 Kinder', '▢']), [[9, 'operation', 'Zu jedem der 5 Ersten gibt es 4 Zweite. Das ist 5 · 4, nicht 5 + 4.'], [25, 'regel', 'Wer Erster ist, kann nicht auch Zweiter sein. Für Platz 2 bleiben nur 4.'], [10, 'rechnen', 'Ali vor Bea und Bea vor Ali sind zwei verschiedene Ergebnisse. Zähle beide.']]],
      ['5 Wagen einer Spielzeugbahn: Die Lok ist vorne, der rote Wagen direkt dahinter. Wie viele Reihenfolgen gibt es?', 6, 'Zwei Plätze sind vergeben. Es bleiben 3 Wagen für 3 Plätze.', 'Die letzten 3 Wagen ordnen sich frei. Dafür gibt es 3 · 2 = 6 Reihenfolgen.', reihe('Lok', 'rot', '?', '?', '?'), [[24, 'ablesen', '24 wären es, wenn nur die Lok feststeht. Hier stehen zwei Wagen fest.'], [3, 'schritt', 'Jeder der 3 kann als Nächster kommen. Dahinter gibt es noch je 2 Reihenfolgen.'], [5, 'ablesen', '5 ist die Zahl der Wagen. Gefragt sind die Reihenfolgen.']]],
      ['4 Kinder stellen sich in eine Reihe. Emil will nicht vorne stehen. Wie viele Reihenfolgen gibt es?', 18, 'Vorne kann eins der 3 anderen Kinder stehen. Dahinter ordnen sich die übrigen 3.', 'Für vorne gibt es 3 Kinder. Dahinter ordnen sich jedes Mal 3 Kinder auf 6 Arten: 3 · 6 = 18.', reihe('?', '?', '?', '?'), [[24, 'ablesen', '24 sind alle Reihenfolgen. 6 davon haben Emil vorne und fallen weg.'], [6, 'schritt', 'Das sind die Reihenfolgen mit einem festen Kind vorne. Vorne können aber 3 Kinder stehen.'], [12, 'rechnen', 'Vorne gibt es 3 Möglichkeiten, dahinter jedes Mal 6: 3 · 6.']], [['Wie viele Kinder dürfen vorne stehen?', 3], ['Auf wie viele Arten ordnen sich die 3 Kinder dahinter?', 6], ['Wie viel ist 3 · 6?', 18]]]
    ]
  ];
  Fertig('daten4.reihenfolge', {
    merk: 'Halte den Anfang fest und ändere nur den Rest. So findest du alle Möglichkeiten genau einmal.',
    clip: [
      ['Ali, Bea und Cem stellen sich für ein Foto in eine Reihe.', reihe('Ali', 'Bea', 'Cem')],
      ['Wie viele Reihenfolgen gibt es? Geh mit System vor.', reihe('?', '?', '?')],
      ['Ali steht vorne. Dahinter: Bea, Cem oder Cem, Bea. Das sind 2.', tab(['Platz 1', 'Platz 2', 'Platz 3'], ['Ali', 'Bea', 'Cem'], ['Ali', 'Cem', 'Bea'])],
      ['Jetzt steht Bea vorne. Wie viele Reihenfolgen gibt es mit ihr?', reihe('Bea', '?', '?'), { frage: ['2', '3'], ok: 0 }],
      ['Wieder 2. Und mit Cem vorne sind es noch einmal 2.', tab(['Platz 1', 'Platz 2', 'Platz 3'], ['Bea', 'Ali', 'Cem'], ['Bea', 'Cem', 'Ali'], ['Cem', 'Ali', 'Bea'], ['Cem', 'Bea', 'Ali'])],
      ['3 Kinder können vorne stehen, jedes Mal gibt es 2: 3 · 2 = 6.', big('3 · 2 = 6')],
      ['Mit System vergisst du keine Reihenfolge und zählst keine doppelt.', tab(['Ali vorne', 'Bea vorne', 'Cem vorne'], ['A B C', 'B A C', 'C A B'], ['A C B', 'B C A', 'C B A'])]
    ],
    zeig: [
      ['Aus den Ziffernkarten 1, 2 und 3 legen wir alle dreistelligen Zahlen. Jede Karte kommt einmal vor.', reihe(1, 2, 3)],
      ['Die 1 liegt vorne. Dahinter geht 2, 3 oder 3, 2. Das gibt 123 und 132.', reihe(123, 132)],
      ['Die 2 liegt vorne: 213 und 231. Die 3 liegt vorne: 312 und 321.', reihe(213, 231, 312, 321)],
      ['3 Karten können vorne liegen, jedes Mal gibt es 2 Zahlen: 3 · 2 = 6 Zahlen.', tab(['1 vorne', '2 vorne', '3 vorne'], ['123', '213', '312'], ['132', '231', '321'])]
    ],
    anders: [
      ['Denk an die Plätze. Für Platz 1 kannst du aus 3 Kindern wählen.', tab(['Platz 1', 'Platz 2', 'Platz 3'], ['3 Kinder', '▢', '▢'])],
      ['Für Platz 2 sind noch 2 Kinder übrig. Für Platz 3 bleibt nur 1.', tab(['Platz 1', 'Platz 2', 'Platz 3'], ['3 Kinder', '2 Kinder', '1 Kind'])],
      ['Der Baum zeigt es: 3 Äste, an jedem 2 Zweige, dann steht der Rest fest. 3 · 2 · 1 = 6.', { k: 'baum', tree: ['A', 'B', 'C'].map((a, _, alle) => ast(a, alle.filter(b => b !== a).map(b => ast(b, null, `${a} ${b} ${alle.find(c => c !== a && c !== b)}`)))) }]
    ],
    gen: [
      (s, r) => { const [q, a, tipp, why, bild, fallen, schritte] = aus(r, ORDNEN[s - 1]); return zahl(q, a, '', tipp, why, bild, { fallen, ...(schritte ? { schritte } : {}) }); },
      (s, r) => {
        if (s === 3) {
          const k = versch(r, 3, 1, 9).sort((x, y) => x - y), alle = perms(k).map(p => +p.join('')), fehlt = aus(r, alle), da = mische(r, alle.filter(x => x !== fehlt)), vorn = Math.floor(fehlt / 100);
          return zahl(`Aus den Karten ${k[0]}, ${k[1]} und ${k[2]} wurden fünf Zahlen gelegt. Jede Karte kommt einmal vor. Welche Zahl fehlt?`, fehlt, '', 'Ordne die Zahlen: Welche Karte liegt vorne? Zu jedem Anfang gehören 2 Zahlen.', `Mit der ${vorn} vorne gibt es ${alle.filter(x => Math.floor(x / 100) === vorn).join(' und ')}. In der Liste fehlt ${fehlt}.`, reihe(...da), { fallen: [[da[0], 'ablesen', `${da[0]} steht schon in der Liste.`], [da[1], 'ablesen', `${da[1]} steht schon in der Liste.`], [vorn * 100 + vorn * 10 + fehlt % 10, 'regel', 'Jede Karte gibt es nur einmal. Eine Ziffer darf nicht doppelt vorkommen.']] });
        }
        const t = aus(r, TRIOS), b = t.map(x => x[0]), alle = perms(b).map(p => p.join(' ')), fehlt = aus(r, alle), da = alle.filter(x => x !== fehlt), liste = s === 1 ? da : mische(r, da), f = mische(r, da).slice(0, 2);
        return wahl(r, `${t[0]} (${b[0]}), ${t[1]} (${b[1]}) und ${t[2]} (${b[2]}) stehen in einer Reihe. Eine Reihenfolge fehlt in der Liste. Welche?`, fehlt, f.map(x => [x, 'ablesen', `${x} steht schon in der Liste.`]), 'Ordne: Wer steht vorne? Zu jedem Anfang gehören 2 Reihenfolgen.', `Mit ${fehlt[0]} vorne gibt es ${alle.filter(x => x[0] === fehlt[0]).join(' und ')}. In der Liste fehlt ${fehlt}.`, reihe(...liste));
      }
    ]
  });
})();
