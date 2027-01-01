// Fertigkeiten Klasse 9: Vierfeldertafel, Pythagoras, Ähnlichkeit, Parabeln, quadratische Gleichungen, Kreis
(() => {
  const { z, aus, mische, ggt, rund, de, mi, kl, zahl, wahl, big, tab } = Werk, { EQ } = Mathe;
  const dial = (v, o, at, bis) => ({ k: 'dial', v, o, at, ...(bis === undefined ? {} : { bis }) });
  const par = (a, d, e, c) => ({ f: 'par', p: { a, d, e }, c }), lin = (m, b, c) => ({ f: 'lin', p: { m, b }, c }), ebene = (win, fs, pts, x) => ({ k: 'plane', win, fs, ...(pts ? { pts } : {}), ...x });
  const nl = (min, max, step, marks) => ({ k: 'nl', min, max, step, marks }), reihe = (...rows) => ({ k: 'reihe', rows }), rechteck = (w, h, lw, lh, mid) => ({ k: 'rects', plain: true, list: [{ w, h, lw, lh, mid }] });
  const kacheln = (w, h, lw, lh) => ({ k: 'rects', list: [{ w, h, lw, lh }] });
  const tsdQ = Werk.tsd;
  const w2 = x => Math.sqrt(x), eins = x => rund(x, 1);
  /** Rechtwinkliges Dreieck, maßstäblich: b waagerecht, h senkrecht. s: a = unten, b = links, c = schräg */
  const recht = (b, h, s) => { const k = Math.min(220 / b, 160 / h); return { k: 'dreieck', pts: [[70, 20], [70 + b * k, 20 + h * k], [70, 20 + h * k]], r: 'C', s }; };

  // ---------- Vierfeldertafeln ----------
  const VF = [
    { r: ['Sport', 'kein Sport'], c: ['Musik', 'keine'], zeile: 'Wie viel Prozent der Jugendlichen mit Sport machen auch Musik?', spalte: 'Wie viel Prozent der Jugendlichen mit Musik machen auch Sport?', beide: 'Wie viel Prozent aller Jugendlichen machen Sport und Musik?', rand: 'Wie viel Prozent aller Jugendlichen machen Musik?' },
    { r: ['Klasse 9', 'Klasse 10'], c: ['Brille', 'keine'], zeile: 'Wie viel Prozent der Jugendlichen aus Klasse 9 tragen eine Brille?', spalte: 'Wie viel Prozent der Jugendlichen mit Brille sind aus Klasse 9?', beide: 'Wie viel Prozent aller Jugendlichen sind aus Klasse 9 und tragen eine Brille?', rand: 'Wie viel Prozent aller Jugendlichen tragen eine Brille?' },
    { r: ['Bus', 'kein Bus'], c: ['pünktlich', 'zu spät'], zeile: 'Wie viel Prozent der Jugendlichen mit Bus kommen pünktlich?', spalte: 'Wie viel Prozent der Pünktlichen kommen mit dem Bus?', beide: 'Wie viel Prozent aller Jugendlichen kommen mit dem Bus und sind pünktlich?', rand: 'Wie viel Prozent aller Jugendlichen kommen pünktlich?' },
    { r: ['Hund', 'kein Hund'], c: ['Katze', 'keine'], zeile: 'Wie viel Prozent der Familien mit Hund haben auch eine Katze?', spalte: 'Wie viel Prozent der Familien mit Katze haben auch einen Hund?', beide: 'Wie viel Prozent aller Familien haben Hund und Katze?', rand: 'Wie viel Prozent aller Familien haben eine Katze?' }
  ];
  const vier = (v, a, b, c, d, m = {}) => { const f = (k, x) => k in m ? m[k] : x; return tab(['', ...v.c, 'gesamt'], [v.r[0], f('a', a), f('b', b), f('R', a + b)], [v.r[1], f('c', c), f('d', d), f('S', c + d)], ['gesamt', f('C', a + c), f('D', b + d), f('N', a + b + c + d)]); };
  const SM = VF[0], KB = VF[1], L = '…';
  Fertig('vierfeld.ergaenzen', {
    merk: 'Zwei Zahlen einer Zeile oder Spalte verraten die dritte: Feld plus Feld ergibt „gesamt“.',
    clip: [
      ['Eine Tabelle voller Lücken. Du füllst sie alle!', vier(SM, 15, 45, 20, 20, { b: L, c: L, d: L, S: L, D: L })],
      ['100 Jugendliche, zwei Fragen: Machst du Sport? Machst du Musik?', big(['100 Jugendliche', 'Sport? Musik?'])],
      ['Zeile Sport: 15 machen auch Musik. Bei „gesamt“ steht die Summe: 60.', tab(['', 'Musik', 'keine', 'gesamt'], ['Sport', 15, L, 60])],
      ['Wie viele machen Sport, aber keine Musik?', { k: 'model', total: '60', parts: ['15', '?'] }, { frage: ['75', '45'], ok: 1 }],
      ['15 und die Lücke ergeben zusammen 60. Also 60 minus 15: Das sind 45.', big('15 + [45] = 60')],
      ['Die Spalte Musik geht genauso: 35 minus 15 sind 20.', tab(['', 'Musik'], ['Sport', 15], ['kein Sport', 20], ['gesamt', 35])],
      ['So füllst du jede Vierfeldertafel: Summe minus das bekannte Feld.', vier(SM, 15, 45, 20, 20)]
    ],
    zeig: [
      ['100 Jugendliche: 60 machen Sport, 35 Musik, 15 beides. Die Punkte sind Lücken.', vier(SM, 15, 45, 20, 20, { b: L, c: L, d: L, S: L, D: L })],
      ['Zeile Sport: 15 + Lücke = 60. Also 60 − 15 = 45.', vier(SM, 15, 45, 20, 20, { c: L, d: L, S: L, D: L })],
      ['Spalte Musik: 15 + Lücke = 35. Also 35 − 15 = 20.', vier(SM, 15, 45, 20, 20, { d: L, S: L, D: L })],
      ['Am Rand: 100 − 60 = 40 ohne Sport und 100 − 35 = 65 ohne Musik.', vier(SM, 15, 45, 20, 20, { d: L })],
      ['Das letzte Feld: 40 − 20 = 20. Die Probe in der Spalte: 45 + 20 = 65.', vier(SM, 15, 45, 20, 20)]
    ],
    anders: [
      ['100 Leute stehen in einer Halle. Links stehen die 60 mit Sport, rechts die 40 ohne.', { k: 'model', total: '100', parts: ['60', '40'] }],
      ['Alle mit Musik heben die Hand. Links sind das 15 Leute.', { k: 'model', total: 'links: 60', parts: ['Hand: 15', '?'] }],
      ['Niemand verschwindet. Links lassen also 45 Leute die Hand unten.', big('15 + [45] = 60')]
    ],
    gen: [
      (s, r) => {
        const v = aus(r, VF), k = [1, 2, 4][s - 1], [a, b, c, d] = [z(r, 3, 12) * k, z(r, 3, 12) * k, z(r, 3, 12) * k, z(r, 3, 12) * k], R = a + b, C = a + c, S = c + d, n = R + S, q = 'Welche Zahl gehört in das Feld mit dem Fragezeichen?';
        if (s === 1) return zahl(q, b, '', 'Schau in die Zeile mit dem Fragezeichen. Zwei Zahlen kennst du dort schon.', `Feld plus Feld ergibt „gesamt“. In der Zeile gilt: ${a} + Lücke = ${R}. Die Lücke ist der Rest: ${R} − ${a} = ${b}.`, vier(v, a, b, c, d, { b: ' ?' }), { fallen: [[R + a, 'operation', `${R} ist schon die Summe der Zeile. Das Feld muss kleiner sein.`], [c, 'ablesen', 'Du bist in eine andere Zeile gerutscht. Bleib in der Zeile mit dem Fragezeichen.']] });
        if (s === 2) return zahl(q, c, '', 'In der Zeile fehlt noch zu viel. Schau in die Spalte.', `In der Zeile fehlen zwei Zahlen. In der Spalte fehlt nur eine: ${a} + Lücke = ${C}. Die Lücke ist der Rest: ${C} − ${a} = ${c}.`, vier(v, a, b, c, d, { c: ' ?', d: L, D: L }), { fallen: [[C + a, 'operation', `${C} ist schon die Summe der Spalte. Das Feld muss kleiner sein.`], [b, 'ablesen', 'Diese Zahl steht schon in einem anderen Feld. Gesucht ist das Feld mit dem Fragezeichen.'], ...(S > a ? [[S - a, 'ablesen', `Die ${a} steht in einer anderen Zeile. Vergleiche nur Zahlen aus einer Spalte.`]] : [])] });
        return zahl(q, d, '', 'Fülle zuerst andere Lücken. Suche eine Zeile oder Spalte, in der schon zwei Zahlen stehen.', `Rechne immer dort, wo nur eine Zahl fehlt. Spalte „gesamt“: ${n} − ${R} = ${S}. Spalte „${v.c[0]}“: ${C} − ${a} = ${c}. Jetzt die Zeile „${v.r[1]}“: ${S} − ${c} = ${d}.`, vier(v, a, b, c, d, { b: L, c: L, d: ' ?', S: L, D: L }), {
          fallen: [[S, 'schritt', 'Das ist die Summe der ganzen Zeile. Davon geht noch das Feld links daneben ab.'], [c, 'schritt', 'Das ist das Feld links daneben. Ein Schritt fehlt noch.'], ...(n - R - C > 0 ? [[n - R - C, 'begriff', `Dabei ist das Feld mit ${a} zweimal abgezogen worden.`]] : [])],
          schritte: [[`Wie groß ist die Summe der Zeile „${v.r[1]}“?`, S], [`Welche Zahl steht im Feld „${v.r[1]}, ${v.c[0]}“?`, c], ['Welche Zahl bleibt für das Feld mit dem Fragezeichen?', d]]
        });
      },
      (s, r) => {
        const k = [1, 2, 5][s - 1], [a, b, c, d] = [z(r, 3, 9) * k, z(r, 4, 14) * k, z(r, 4, 14) * k, z(r, 3, 12) * k], R = a + b, C = a + c, n = R + c + d, v = { r: ['Sport', 'kein Sport'], c: ['Musik', 'keine'] }, t = `${n} Jugendliche: ${R} machen Sport, ${C} machen Musik, ${a} machen beides. `, m = { b: L, c: L, d: L, S: L, D: L };
        const fb = [a + b + c, 'begriff', 'Das sind alle, die Sport oder Musik machen. Gefragt sind weniger.'];
        if (s === 1) return zahl(`${t}Wie viele machen Sport, aber keine Musik?`, b, '', 'Alle mit Sport stehen in einer Zeile. Ein Teil davon macht auch Musik.', `Von den ${R} mit Sport machen ${a} auch Musik. Die sind nicht gefragt. Zieh sie ab: ${R} − ${a} = ${b}.`, vier(v, a, b, c, d, m), { fallen: [[R, 'begriff', `Unter den ${R} sind auch die, die zusätzlich Musik machen.`], [n - C, 'ablesen', 'Das sind alle ohne Musik. Einige davon machen auch keinen Sport.'], fb] });
        if (s === 2) return zahl(`${t}Wie viele machen Musik, aber keinen Sport?`, c, '', 'Alle mit Musik stehen in einer Spalte. Ein Teil davon macht auch Sport.', `Von den ${C} mit Musik machen ${a} auch Sport. Die sind nicht gefragt. Zieh sie ab: ${C} − ${a} = ${c}.`, vier(v, a, b, c, d, m), { fallen: [[C, 'begriff', `Unter den ${C} sind auch die, die zusätzlich Sport machen.`], [n - R, 'ablesen', 'Das sind alle ohne Sport. Einige davon machen auch keine Musik.'], [b, 'ablesen', 'Das ist umgekehrt: Sport, aber keine Musik.']] });
        return zahl(`${t}Wie viele machen weder Sport noch Musik?`, d, '', 'Gesucht ist das Feld „kein Sport, keine Musik“. Fülle zuerst die Felder daneben.', `Ohne Sport sind ${n} − ${R} = ${c + d}. Davon machen ${C} − ${a} = ${c} Musik. Der Rest macht beides nicht: ${c + d} − ${c} = ${d}.`, vier(v, a, b, c, d, m), {
          fallen: [...(n - R - C > 0 ? [[n - R - C, 'begriff', 'Wer beides macht, ist hier zweimal abgezogen worden.']] : []), [n - R, 'schritt', 'Das sind alle ohne Sport. Einige davon machen aber Musik.'], [n - C, 'schritt', 'Das sind alle ohne Musik. Einige davon machen aber Sport.']],
          schritte: [['Wie viele machen keinen Sport?', n - R], ['Wie viele machen Musik, aber keinen Sport?', c], ['Wie viele machen also gar nichts davon?', d]]
        });
      }
    ]
  });
  Fertig('vierfeld.anteil', {
    merk: 'Prozent von allen: Teile die Zahl im Feld durch die Gesamtzahl unten rechts.',
    clip: [
      ['12 Leute tragen eine Brille. Ist das viel?', big('12')],
      ['Kommt drauf an: 12 von wie vielen?', big(['12 von 20?', '12 von 500?'])],
      ['Die Tafel zeigt beides: unten die 12 mit Brille, unten rechts alle 50.', vier(KB, 5, 15, 7, 23)],
      ['12 von 50. Wie viel Prozent sind das?', big('{12/50} = ?'), { frage: ['12 %', '24 %'], ok: 1 }],
      ['Verdopple beides: 24 von 100. Also 24 %, nicht 12 %.', big(['{12/50} = {24/100}', '= [24 %]'])],
      ['Ein Feld innen geht genauso: Klasse 9 mit Brille sind 5 von 50, also 10 %.', vier(KB, 5, 15, 7, 23)],
      ['Für Prozent von allen teilst du immer durch die Zahl unten rechts.', big('{Feld/Gesamtzahl}')]
    ],
    zeig: [
      ['Wie viel Prozent aller Jugendlichen sind in Klasse 10 und tragen keine Brille?', vier(KB, 5, 15, 7, 23)],
      ['Zeile Klasse 10, Spalte keine: Dort steht 23.', tab(['', 'Brille', 'keine'], ['Klasse 10', 7, 23])],
      ['Unten rechts steht die Gesamtzahl 50. Der Anteil ist also 23 von 50.', big('{23/50}')],
      ['Verdopple oben und unten: 46 von 100. Das sind 46 %.', { k: 'hundreds', list: [['46 %', 46]] }]
    ],
    anders: [
      ['Alle 50 Jugendlichen zusammen sind 100 %. Wie viel Prozent ist dann eine Person?', tab(['Leute', 50, 1, 12], ['Prozent', '100 %', L, L])],
      ['Teile durch 50: Eine Person ist 2 %.', tab(['Leute', 50, 1, 12], ['Prozent', '100 %', '2 %', L])],
      ['12 tragen eine Brille. Das sind 12 · 2 % = 24 %.', { k: 'hundreds', list: [['24 %', 24]] }]
    ],
    gen: [
      (s, r) => {
        const v = aus(r, VF), n = aus(r, [[100], [50, 200], [80, 150, 250, 400]][s - 1]); let a, b, c, d; do { a = z(r, n / 10, n * .4); } while (a * 100 % n); b = z(r, n / 10, n * .3); c = z(r, n / 10, n - a - b - n / 20 | 0); d = n - a - b - c; const p = a * 100 / n, R = a + b;
        return zahl(v.beide, p, '%', 'Das Ganze sind alle zusammen. Diese Zahl steht unten rechts.', `„Von allen“ heißt: Das Ganze ist die Gesamtzahl unten rechts, also ${n}. Im Feld stehen ${a}. Das sind ${a} von ${n}: {${a}/${n}} = ${p} %.`, vier(v, a, b, c, d), {
          fallen: [[eins(a / R * 100), 'begriff', `Hier war das Ganze nur die Zeile mit ${R}. Gefragt ist der Anteil von allen.`], [eins(a / (a + c) * 100), 'begriff', `Hier war das Ganze nur die Spalte mit ${a + c}. Gefragt ist der Anteil von allen.`], [a, 'einheit', `Das ist die Anzahl. Gesucht ist, wie viel Prozent von ${n} das sind.`], [eins(R / n * 100), 'ablesen', 'Das ist der Anteil der ganzen Zeile. Gesucht ist ein einzelnes Feld.']],
          schritte: [[`Welche Zahl steht im Feld „${v.r[0]}, ${v.c[0]}“?`, a], ['Wie viele sind es insgesamt?', n], [`Wie viel Prozent sind ${a} von ${n}?`, p]]
        });
      },
      (s, r) => {
        const v = aus(r, VF), n = aus(r, [[50, 100], [200, 20], [40, 80, 250]][s - 1]); let C; do { C = z(r, n * .2 | 0, n * .7 | 0); } while (C * 100 % n || C < 4); const a = z(r, 1, C - 1), c = C - a, b = z(r, 1, n - C - 1), d = n - C - b, p = C * 100 / n;
        return zahl(v.rand, p, '%', `Zähle zuerst alle in der Spalte „${v.c[0]}“ zusammen.`, `Zur Spalte „${v.c[0]}“ gehören beide Felder: ${a} + ${c} = ${C}. Das Ganze sind alle ${n} unten rechts. Also ${C} von ${n}: {${C}/${n}} = ${p} %.`, vier(v, a, b, c, d, { C: L, D: L }), {
          fallen: [[eins(a / n * 100), 'schritt', `Das ist erst ein Teil der Spalte „${v.c[0]}“. Darunter stehen noch mehr.`], [C, 'einheit', `Das ist die Anzahl. Gesucht ist, wie viel Prozent von ${n} das sind.`], [eins((a + b) / n * 100), 'ablesen', 'Du hast die Zeile genommen. Gefragt ist die Spalte.'], [100 - p, 'ablesen', 'Das ist der Anteil der anderen Spalte.']],
          schritte: [[`Wie viele stehen insgesamt in der Spalte „${v.c[0]}“?`, C], ['Wie viele sind es insgesamt?', n], [`Wie viel Prozent sind ${C} von ${n}?`, p]]
        });
      }
    ]
  });
  Fertig('vierfeld.bedingt', {
    merk: 'Prozent von einer Gruppe: Halte die anderen zu und teile durch die Summe der Gruppe.',
    clip: [
      ['15 Jugendliche sind 15 %, 25 % und 60 %. Wie das?', big(['15 Jugendliche', '15 %, 25 %, 60 %?'])],
      ['Die 15 machen Sport und Musik. Von allen 100 sind das 15 %.', vier(SM, 15, 45, 10, 30)],
      ['Neue Frage: Wie viel Prozent von denen mit Sport machen Musik?', big(['von denen', 'mit [Sport]'])],
      ['Halte die Zeile „kein Sport“ zu. Was ist jetzt das Ganze?', tab(['', 'Musik', 'keine', 'gesamt'], ['Sport', 15, 45, 60]), { frage: ['100', '60'], ok: 1 }],
      ['Die 60 mit Sport! 15 von 60 ist ein Viertel, also 25 %.', big(['{15/60} = {1/4}', '= [25 %]'])],
      ['Von denen mit Musik? Dann zählt ihre Spalte: 15 von 25 sind 60 %.', tab(['', 'Musik'], ['Sport', 15], ['kein Sport', 10], ['gesamt', 25])],
      ['Frag darum immer zuerst: Prozent von wem?', big('% von [wem]?')]
    ],
    zeig: [
      ['Frage: Wie viel Prozent der Klasse 10 tragen eine Brille?', vier(KB, 8, 12, 6, 24)],
      ['Gefragt ist nach Klasse 10. Halte die Zeile „Klasse 9“ zu. Es bleiben 30 Leute.', tab(['', 'Brille', 'keine', 'gesamt'], ['Klasse 10', 6, 24, 30])],
      ['Diese 30 sind jetzt das Ganze. 6 davon tragen eine Brille.', big('{6/30} = {1/5}')],
      ['Ein Fünftel sind 20 %.', { k: 'hundreds', list: [['20 %', 20]] }]
    ],
    anders: [
      ['Als Baum: Erst teilst du nach Klassen auf, dann nach Brille (B) oder keine (k).', { k: 'baum', tree: [{ n: '9', p: '20', kids: [{ n: 'B', p: '8' }, { n: 'k', p: '12' }] }, { n: '10', p: '30', kids: [{ n: 'B', p: '6' }, { n: 'k', p: '24' }] }] }],
      ['Stell dich an die Gabel hinter der 10. Dort starten 30 Leute. 6 davon gehen zu B.', { k: 'model', total: 'Klasse 10: 30', parts: ['B: 6', 'k: 24'] }],
      ['6 von 30 ist jeder Fünfte. Das sind 20 %.', { k: 'bars', rows: [[1, 5]] }]
    ],
    gen: [
      (s, r) => {
        const v = aus(r, VF), G = aus(r, [[20, 50], [25, 40, 60], [80, 120, 150]][s - 1]); let x; do { x = z(r, G * .1 | 0, G * .9 | 0); } while (x * 100 % G || x < 2 || x * 2 === G); const y = G - x, u = z(r, 3, G), w = z(r, 3, G), p = x * 100 / G, quer = s > 1 && r() < .6, n = G + u + w;
        const [a, b, c, d] = quer ? [x, u, y, w] : [x, y, u, w], wo = quer ? `Spalte „${v.c[0]}“` : `Zeile „${v.r[0]}“`;
        return zahl(quer ? v.spalte : v.zeile, p, '%', `Das Ganze ist jetzt die ${wo}. Halte alles andere zu.`, `Gefragt ist nur nach der ${wo}. Ihre Summe ist das Ganze: ${s === 3 ? `${x} + ${y} = ${G}` : G}. Davon sind es ${x}. Also ${x} von ${G}: {${x}/${G}} = ${p} %.`, vier(v, a, b, c, d, s === 3 ? { [quer ? 'C' : 'R']: L } : {}), {
          fallen: [[eins(x / n * 100), 'begriff', `Hier waren alle ${n} das Ganze. Gefragt ist aber nach einer Gruppe.`], [eins(x / (x + u) * 100), 'begriff', 'Hier ist die andere Gruppe das Ganze. Lies nach, von wem die Prozente sind.'], [eins(100 - p), 'ablesen', 'Das ist der andere Teil der Gruppe.'], [x, 'einheit', `Das ist die Anzahl. Gesucht ist, wie viel Prozent von ${G} das sind.`]],
          schritte: [[`Wie viele sind es zusammen in der ${wo}?`, G], [`Welche Zahl steht im Feld „${v.r[0]}, ${v.c[0]}“?`, x], [`Wie viel Prozent sind ${x} von ${G}?`, p]]
        });
      },
      (s, r) => {
        const kl9 = aus(r, [[10, 20], [20, 40], [25, 50]][s - 1]), gr = kl9 * aus(r, [2, 3]), art = r(), passt = (p, q) => kl9 * p % 100 === 0 && gr * q % 100 === 0 && kl9 * p < gr * q && (art < .2 ? p === q : art < .45 ? p < q : p > q); let p, q, i = 0; do { p = 10 * z(r, 1, 9); q = art < .2 ? p : 10 * z(r, 1, 9); i++; } while (i < 500 && !passt(p, q)); if (!passt(p, q)) p = q = 40;
        const x = kl9 * p / 100, y = gr * q / 100, dreh = r() < .5, [A, B] = dreh ? [[y, gr], [x, kl9]] : [[x, kl9], [y, gr]], kn = dreh ? 'In Klasse 10' : 'In Klasse 9', gn = dreh ? 'In Klasse 9' : 'In Klasse 10', gl = 'In beiden gleich', ok = p === q ? gl : p > q ? kn : gn;
        const nach = 'Rechne für jeden Jahrgang aus, wie viel Prozent eine Brille tragen.', falsch = [gn, kn, gl].filter(t => t !== ok).map(t => t === gn ? [t, 'begriff', 'Dort sind es mehr Leute mit Brille. Aber der Jahrgang ist auch viel größer.'] : [t, 'rechnen', nach]);
        return wahl(r, 'In welchem Jahrgang ist der Anteil mit Brille größer?', ok, falsch, 'Vergleiche nicht die Anzahlen. Teile jede Anzahl durch die Größe des Jahrgangs.', `Die Jahrgänge sind verschieden groß. Darum zählt der Anteil, nicht die Anzahl. Klasse 9: {${A[0]}/${A[1]}} = ${dreh ? q : p} %. Klasse 10: {${B[0]}/${B[1]}} = ${dreh ? p : q} %.${p === q ? ' Beide Anteile sind gleich.' : ` Der Anteil ist ${ok.replace('In', 'in')} größer.`}`, vier(KB, A[0], A[1] - A[0], B[0], B[1] - B[0]), { schritte: [['Wie viel Prozent aus Klasse 9 tragen eine Brille?', dreh ? q : p], ['Wie viel Prozent aus Klasse 10 tragen eine Brille?', dreh ? p : q]] });
      }
    ]
  });
  Fertig('vierfeld.umdrehen', {
    merk: 'Sammle alle Äste mit demselben Ende. Ihre Summe ist das neue Ganze, durch das du teilst.',
    clip: [
      ['Dein Spamfilter schlägt Alarm. Wie oft hat er recht?', big('Alarm!')],
      ['100 Mails: 10 sind Spam, 90 sind echt.', { k: 'baum', tree: [{ n: 'Spam', p: '10' }, { n: 'echt', p: '90' }] }],
      ['Alarm (!) gibt es bei 9 Spam-Mails. Und bei 9 echten.', { k: 'baum', tree: [{ n: 'Spam', p: '10', kids: [{ n: '!', p: '9' }, { n: 'ok', p: '1' }] }, { n: 'echt', p: '90', kids: [{ n: '!', p: '9' }, { n: 'ok', p: '81' }] }] }],
      ['Es gibt Alarm. Wie wahrscheinlich ist es Spam?', big('Alarm → Spam?'), { frage: ['90 %', '50 %'], ok: 1 }],
      ['Alarm gibt es 9 plus 9, also 18-mal. 9 davon sind Spam!', big(['9 + 9 = 18', '{9/18} = [50 %]'])],
      ['Die 90 % gehören zur anderen Richtung: 9 von 10 Spam-Mails geben Alarm.', big(['Spam → Alarm:', '{9/10} = 90 %'])],
      ['Dreh den Baum um: erst Alarm, dann Spam oder echt. Alarm ist das Ganze.', { k: 'baum', tree: [{ n: '!', p: '18', kids: [{ n: 'Spam', p: '9' }, { n: 'echt', p: '9' }] }, { n: 'ok', p: '82', kids: [{ n: 'Spam', p: '1' }, { n: 'echt', p: '81' }] }] }]
    ],
    zeig: [
      ['Maschine A baut 60 Teile, B baut 40. Bei A sind 3 defekt (d), bei B 12.', { k: 'baum', tree: [{ n: 'A', p: '60', kids: [{ n: 'd', p: '3' }, { n: 'ok', p: '57' }] }, { n: 'B', p: '40', kids: [{ n: 'd', p: '12' }, { n: 'ok', p: '28' }] }] }],
      ['Ein Teil ist defekt. Wie wahrscheinlich kommt es von A?', big('defekt → A?')],
      ['Sammle alle defekten Teile: 3 + 12 = 15. Sie sind jetzt das Ganze.', tab(['', 'A', 'B', 'gesamt'], ['defekt', 3, 12, 15])],
      ['3 von 15 kommen von A. Das ist ein Fünftel, also 20 %.', big(['{3/15} = {1/5}', '= [20 %]'])]
    ],
    anders: [
      ['Maschine A hat 3 defekte Teile gebaut, Maschine B 12. Lege alle 15 in eine Kiste: A rot, B blau.', { k: 'balls', red: 3, blue: 12 }],
      ['Die heilen Teile sind nicht in der Kiste. Sie zählen hier nicht mit.', { k: 'model', total: 'Kiste: 15', parts: ['A: 3', 'B: 12'] }],
      ['Du greifst blind hinein. 3 von 15 Teilen sind rot. Also ist es zu 20 % von A.', big('{3/15} = {1/5}')]
    ],
    gen: [
      (s, r) => {
        let x, y, GA, GB, ra, rb, i = 0;
        if (s < 3) { const S = aus(r, [[10, 20], [20, 25, 50]][s - 1]); x = z(r, 2, S - 2); if (x * 2 === S) x--; y = S - x; const viel = n => 10 * z(r, Math.ceil(n * .4), Math.ceil(n * .4) + 8); GA = viel(x); GB = viel(y); }
        else do { GA = 100 * z(r, 1, 6); GB = 100 * z(r, 1, 6); ra = aus(r, [2, 3, 4, 5, 6, 8, 10]); rb = aus(r, [2, 3, 4, 5, 6, 8, 10]); x = GA * ra / 100; y = GB * rb / 100; i++; } while (i < 900 && (x * 100 % (x + y) || x === y || ra === rb));
        const S = x + y, p = 100 * x / S;
        const q = s < 3 ? 'Maschine A und Maschine B bauen Teile. Ein Teil ist defekt (d). Wie viel Prozent der defekten Teile kommen von A?' : `A baut ${GA} Teile, ${ra} % sind defekt. B baut ${GB} Teile, ${rb} % sind defekt. Wie viel Prozent der defekten Teile sind von A?`;
        return zahl(q, p, '%', 'Um welche Teile geht es nur? Zähle sie zuerst zusammen.', s < 3 ? `Gefragt ist nur nach den defekten Teilen. Sie sind das neue Ganze: ${x} + ${y} = ${S}. Davon kommen ${x} von A: {${x}/${S}} = ${p} %.` : `Erst die Anzahlen. A: ${ra} % von ${GA} sind ${x}. B: ${rb} % von ${GB} sind ${y}. Alle defekten Teile sind das neue Ganze: ${x} + ${y} = ${S}. Davon ${x} von A: {${x}/${S}} = ${p} %.`, { k: 'baum', tree: s < 3 ? [{ n: 'A', p: `${GA}`, kids: [{ n: 'd', p: `${x}` }, { n: 'ok', p: `${GA - x}` }] }, { n: 'B', p: `${GB}`, kids: [{ n: 'd', p: `${y}` }, { n: 'ok', p: `${GB - y}` }] }] : [{ n: 'A', p: `${GA}`, kids: [{ n: 'd', p: `${ra} %` }, { n: 'ok', p: `${100 - ra} %` }] }, { n: 'B', p: `${GB}`, kids: [{ n: 'd', p: `${rb} %` }, { n: 'ok', p: `${100 - rb} %` }] }] }, {
          fallen: [[eins(x / GA * 100), 'begriff', 'So viel Prozent der Teile von A sind defekt. Gefragt ist umgekehrt: Wie viele der defekten sind von A?'], [eins(GA / (GA + GB) * 100), 'begriff', 'So viel baut A von allen Teilen. Gefragt sind aber die defekten Teile.'], [eins(100 - p), 'ablesen', 'Das ist der Anteil von Maschine B.'], [x, 'einheit', `Das ist die Anzahl. Gesucht ist, wie viel Prozent der defekten Teile das sind.`]],
          schritte: [...(s < 3 ? [] : [['Wie viele defekte Teile kommen von A?', x], ['Wie viele defekte Teile kommen von B?', y]]), ['Wie viele Teile sind insgesamt defekt?', S], ['Wie viel Prozent davon kommen von A?', p]]
        });
      },
      (s, r) => {
        const k = [1, 2, 5][s - 1], a = z(r, 5, 9) * k, b = z(r, 1, 4) * k, c = z(r, 2, 9) * k, d = z(r, 20, 60) * k;
        return { type: 'baum', q: `Spam: ${a}-mal Alarm (!), ${b}-mal nicht. Echte Mails: ${c}-mal Alarm, ${d}-mal nicht. Drehe den Baum um.`, tree: [{ n: '!', p: `?${a + c}`, kids: [{ n: 'Spam', p: `?${a}` }, { n: 'echt', p: `${c}` }] }, { n: 'ok', p: `?${b + d}`, kids: [{ n: 'Spam', p: `${b}` }, { n: 'echt', p: `?${d}` }] }], hint: 'Vorn steht jetzt Alarm oder ok. Zähle dafür Spam und echte Mails zusammen.', why: `Vorn steht jetzt Alarm oder ok. Zu Alarm gehören Spam und echte Mails: ${a} + ${c} = ${a + c}. Ohne Alarm: ${b} + ${d} = ${b + d}. Die Zahlen hinten bleiben gleich.`, schritte: [['Wie oft gibt es insgesamt Alarm?', a + c], ['Wie oft gibt es keinen Alarm?', b + d]] };
      }
    ]
  });

  // ---------- Pythagoras ----------
  const TR = [[[3, 4, 5], [6, 8, 10], [9, 12, 15], [5, 12, 13], [12, 16, 20]], [[8, 15, 17], [20, 21, 29], [7, 24, 25], [15, 20, 25], [10, 24, 26]]];
  const tripel = (r, s) => { const [a, b, c] = aus(r, TR[s - 1]); return r() < .5 ? [a, b, c] : [b, a, c]; };
  const RUND1 = ' Runde auf eine Stelle nach dem Komma.', keinQ = n => !Number.isInteger(w2(n));
  /** Gerundete Zahl: exakter Wert x, Fallen werden mitgerundet */
  const genau = (q, x, einheit, hint, why, pic, { fallen = [], schritte }) => zahl(q + RUND1, rund(x, 3), einheit, hint, why, pic, { tol: .06, show: de(x, 1), fallen: fallen.map(([a, ...m]) => [eins(a), ...m]), schritte: [...schritte.slice(0, -1), [schritte.at(-1), eins(x)]] });
  /** Rechteck mit Diagonale */
  const diag = (w, h, u, l, d) => { const k = Math.min(8 / w, 5 / h), W = w * k, H = h * k; return { k: 'figur', nogrid: true, poly: [[[[0, 0], [W, 0], [W, H]]], [[[0, 0], [W, H], [0, H]], 'blau']], lab: [[W / 2, -.6, u], [W + .9, H / 2, l], [W * .3, H * .72, d]] }; };
  /** Gleichschenkliges Dreieck mit Höhe */
  const schenkel = (g, h, u, l, d) => { const k = Math.min(8 / g, 5 / h), W = g * k, H = h * k; return { k: 'figur', nogrid: true, poly: [[[[1.5, 0], [1.5 + W, 0], [1.5 + W / 2, H]]]], dash: [[[1.5 + W / 2, 0], [1.5 + W / 2, H]]], lab: [[1.5 + W / 2, -.6, u], [1.5 + W * .22 - .9, H / 2 + .3, l], [1.5 + W / 2 + .34 + .16 * d.length, H * .35, d]] }; };
  const Q3 = (P, Q, R) => ({ k: 'plane', win: P, pts: Q, ...(R ? { poly: R } : {}) });
  /** Beweisbild: vier Dreiecke (3, 4, 5) im Rahmen. art 1: Quadrat an der Hypotenuse frei, 2 und 3: die zwei Katheten-Quadrate frei */
  const rahmen = art => ({ k: 'figur', poly: [[[[0, 0], [7, 0], [7, 7], [0, 7]], 'gelb'], ...(art === 1 ? [[[0, 0], [4, 0], [0, 3]], [[4, 0], [7, 0], [7, 4]], [[7, 4], [7, 7], [3, 7]], [[3, 7], [0, 7], [0, 3]]] : [[[3, 0], [7, 0], [7, 3]], [[3, 0], [7, 3], [3, 3]], [[0, 3], [3, 3], [3, 7]], [[0, 3], [3, 7], [0, 7]]]).map(q => [q, 'blau'])], lab: art === 1 ? [[3.5, 3.3, '?']] : art === 3 ? [[1.5, 1.3, '9'], [5, 4.8, '16']] : [], label: 'Vier gleiche Dreiecke in einem Quadrat' });
  /** Treppenstufe: rechter Winkel unten rechts. s: b = unten, a = rechts, c = schräg */
  const stufe = s => ({ k: 'dreieck', pts: [[60, 185], [280, 20], [280, 185]], r: 'C', s });
  const ZELT = { k: 'dreieck', pts: [[60, 180], [300, 180], [180, 20]], s: { c: '6 m', a: '5 m', b: '5 m' } };
  /** Karton im Schrägbild mit Diagonale am Boden und Diagonale durch den Raum */
  const KARTON = { k: 'figur', nogrid: true, poly: [[[[0, 0], [4, 0], [4, 2.4], [0, 2.4]], 'gelb'], [[[0, 2.4], [4, 2.4], [5.6, 3.5], [1.6, 3.5]], 'blau'], [[[4, 0], [5.6, 1.1], [5.6, 3.5], [4, 2.4]], 'blau']], dash: [[[0, 0], [5.6, 1.1]], [[0, 0], [5.6, 3.5]]], lab: [[3.6, .25, '1'], [2.4, 1.95, '2']], label: 'Karton mit Diagonale am Boden und schräg durch den Raum' };

  Fertig('pythagoras.wurzel', {
    merk: 'Die Wurzel fragt: Welche Zahl mal sich selbst ergibt das? Nicht halbieren, sondern probieren.',
    clip: [
      ['49 Kacheln bilden ein Quadrat. Wie lang ist eine Seite?', kacheln(7, 7, '?', '?')],
      ['Gesucht ist eine Zahl, die mal sich selbst 49 ergibt.', big('? · ? = 49')],
      ['Diese Zahl heißt Wurzel aus 49. Welche ist es?', big('√49 = ?'), { frage: ['24,5', '7'], ok: 1 }],
      ['Nicht die Hälfte! 7 mal 7 ist 49. Also ist die Wurzel aus 49 gleich 7.', big(['7 · 7 = 49', '√49 = [7]'])],
      ['Wurzel 20 geht nicht glatt auf: 4 mal 4 ist 16, 5 mal 5 ist schon 25.', nl(0, 36, 4, { 16: '4²', 20: '20', 25: '5²' })],
      ['Also liegt Wurzel 20 zwischen 4 und 5.', big('4 < √20 < 5')]
    ],
    zeig: [
      ['Wir suchen √64. Welche Zahl mal sich selbst ergibt 64?', big('? · ? = 64')],
      ['Probiere die 7: 7 · 7 = 49. Das ist zu klein.', kacheln(7, 7, '7', '7')],
      ['Probiere die 8: 8 · 8 = 64. Das passt genau.', kacheln(8, 8, '8', '8')],
      ['Also ist √64 = 8.', big('√64 = 8')]
    ],
    anders: [
      ['Ein Quadrat ist 8 cm breit. Quadrieren führt von der Seite zur Fläche.', reihe('Seite 8', '↓  · 8', 'Fläche 64')],
      ['Die Wurzel geht den Weg zurück: von der Fläche zur Seite.', reihe('Fläche 64', '↓  √', 'Seite 8')],
      ['Darum heben sich beide auf: √64 = 8, denn 8² = 64.', big(['8² = 64', '√64 = 8'])]
    ],
    gen: [
      (s, r) => {
        const n0 = z(r, ...[[3, 12], [11, 20], [2, 13]][s - 1]), n = s === 3 && n0 === 10 ? 14 : n0, art = s < 3 ? 1 : aus(r, [.1, 10]), x = rund(n * art), q = rund(x * x), t = de(q, 4);
        return zahl(`Wie viel ist √${art === 10 ? q : t}?`, x, '', art === 1 ? `Welche Zahl mal sich selbst ergibt ${t}? Probiere ein paar Zahlen aus.` : `Denk an ${n} · ${n} = ${n * n}. Wohin gehört dann das Komma oder die Null?`, art === 1 ? `Die Wurzel fragt: Welche Zahl mal sich selbst ergibt ${t}? Das ist ${de(x)}, denn ${de(x)} · ${de(x)} = ${t}.` : art === 10 ? `${n} · ${n} = ${n * n}. ${t} hat zwei Nullen mehr als ${n * n}. Jede der beiden gleichen Zahlen bekommt eine davon: ${de(x)} · ${de(x)} = ${t}. Also ist √${t} = ${de(x)}.` : `${n} · ${n} = ${n * n}. ${t} hat zwei Stellen nach dem Komma. Jede der beiden gleichen Zahlen bringt eine mit: ${de(x)} · ${de(x)} = ${t}. Also ist √${t} = ${de(x)}.`, big(`√${t}`), {
          fallen: [[rund(q / 2), 'operation', `Das ist die Hälfte. Gesucht ist eine Zahl, die mal sich selbst ${t} ergibt.`], ...(art === .1 ? [[rund(x / 10), 'stelle', `${de(x / 10, 3)} · ${de(x / 10, 3)} ist viel kleiner als ${t}. Prüfe das Komma.`], [n, 'stelle', `${n} · ${n} ist ${n * n}. Da fehlt noch das Komma.`]] : art === 10 ? [[n, 'stelle', `${n} · ${n} ist erst ${n * n}. Prüfe die Nullen.`], [n * 100, 'stelle', `${n * 100} · ${n * 100} ist viel größer als ${t}. Prüfe die Nullen.`]] : [])]
        });
      },
      (s, r) => {
        const x = s < 3 ? z(r, ...[[3, 10], [11, 18]][s - 1]) : aus(r, [1.5, 2.5, 3.5, 1.2, 1.1, 4.5, 1.4, .5, 1.3, 1.6, .9, .8]), A = rund(x * x), was = aus(r, s === 3 ? ['Beet'] : x < 6 ? ['Beet', 'Zimmer'] : ['Grundstück', 'Spielfeld']);
        return zahl(`Ein quadratisches ${was} ist ${de(A, 4)} m² groß. Wie lang ist eine Seite?`, x, 'm', 'Alle Seiten sind gleich lang. Seite mal Seite ergibt die Fläche.', `Die Fläche ist Seite mal Seite. Du suchst also die Zahl, die mal sich selbst ${de(A, 4)} ergibt. Das ist die Wurzel: ${de(x)} · ${de(x)} = ${de(A, 4)}. Eine Seite ist ${de(x)} m lang.`, rechteck(5, 5, '?', '?', `${de(A, 4)} m²`), { fallen: [[rund(A / 4), 'formel', 'Durch 4 teilst du beim Umfang. Hier kennst du aber die Fläche.'], [rund(A / 2), 'operation', 'Halbieren hilft hier nicht. Welche Zahl mal sich selbst ergibt die Fläche?']] });
      },
      (s, r) => {
        const n = z(r, ...[[3, 7], [6, 12], [11, 19]][s - 1]), q = n * n + z(r, 1, 2 * n);
        return zahl(`√${q} liegt zwischen zwei ganzen Zahlen. Wie heißt die kleinere davon?`, n, '', `Probiere: Welche Zahl mal sich selbst bleibt gerade noch unter ${q}?`, `${n} · ${n} = ${n * n} ist kleiner als ${q}. ${n + 1} · ${n + 1} = ${(n + 1) ** 2} ist schon größer. Also liegt √${q} zwischen ${n} und ${n + 1}. Die kleinere Zahl ist ${n}.`, big(`? < √${q} < ?`), {
          fallen: [[n + 1, 'ablesen', `Rechne deine Zahl mal sich selbst. Das ist schon mehr als ${q}.`], [n * n, 'schritt', 'Das ist die Quadratzahl. Gesucht ist die Zahl, die du dafür quadrierst.'], [Math.floor(q / 2), 'operation', 'Halbieren hilft hier nicht. Suche eine Zahl mal sich selbst.']],
          schritte: [[`Welche Quadratzahl liegt direkt unter ${q}?`, n * n], [`Welche Zahl ergibt mal sich selbst ${n * n}?`, n]]
        });
      }
    ]
  });
  Fertig('pythagoras.hypo', {
    merk: 'Nur mit rechtem Winkel: beide Katheten quadrieren, addieren, dann die Wurzel ziehen.',
    clip: [
      ['Quer durch den Park! Wie viel Weg sparst du?', recht(4, 3, { a: '4 km', b: '3 km', c: '?' })],
      ['Die Wege am rechten Winkel heißen Katheten, der Weg quer Hypotenuse.', recht(4, 3, { a: 'Kathete', b: 'Kathete', c: 'Hypotenuse' })],
      ['Setz an jede Seite ein Quadrat. Die zwei kleinen ergeben das große!', dial('pyth', { a: 3, max: 8 }, 1, 4)],
      ['3 mal 3 ist 9, 4 mal 4 ist 16. Zusammen 25. Und nun?', big(['3² + 4²', '= 9 + 16 = 25']), { frage: ['Wurzel ziehen', 'halbieren'], ok: 0 }],
      ['25 ist die Fläche des großen Quadrats. Die Seite ist die Wurzel: 5.', kacheln(5, 5, '5', '5')],
      ['Quer 5 Kilometer, außen herum 3 plus 4. Du sparst 2 Kilometer.', big(['3 + 4 = 7', '7 − 5 = [2]'])],
      ['Satz des Pythagoras: a² + b² = c². Nur mit rechtem Winkel!', recht(4, 3, { a: 'a', b: 'b', c: 'c' })]
    ],
    zeig: [
      ['Die Katheten sind 6 cm und 8 cm lang. Gesucht ist die Hypotenuse gegenüber vom rechten Winkel.', recht(8, 6, { a: '8 cm', b: '6 cm', c: '?' })],
      ['Quadriere beide Katheten: 6 · 6 = 36 und 8 · 8 = 64.', tab(['Kathete', 6, 8], ['Quadrat', 36, 64])],
      ['Addiere: 36 + 64 = 100. So groß ist das Quadrat an der Hypotenuse.', big('36 + 64 = [100]')],
      ['√100 = 10, denn 10 · 10 = 100. Die Hypotenuse ist 10 cm lang.', recht(8, 6, { a: '8 cm', b: '6 cm', c: '10 cm' })]
    ],
    anders: [
      ['Vier gleiche Dreiecke mit den Katheten 3 und 4 liegen in einem Rahmen. In der Mitte bleibt ein Quadrat frei.', rahmen(1)],
      ['Seine Seite ist die Hypotenuse. Wie groß ist es? Schieb die Dreiecke zu zwei Rechtecken zusammen.', rahmen(2)],
      ['Jetzt bleiben zwei Quadrate frei: 3 · 3 = 9 und 4 · 4 = 16 Kästchen.', rahmen(3)],
      ['Der freie Platz bleibt gleich. Das Quadrat an der Hypotenuse hat also 9 + 16 = 25 Kästchen, seine Seite ist 5.', big(['9 + 16 = 25', '√25 = [5]'])]
    ],
    gen: [
      (s, r) => {
        const f = q => [[q[0] + q[1], 'formel', 'Du hast die Längen addiert. Quer ist es aber kürzer als außen herum.'], [rund(q[0] ** 2 + q[1] ** 2), 'schritt', 'Das ist das Quadrat der Hypotenuse. Ein Schritt fehlt noch.'], [rund((q[0] ** 2 + q[1] ** 2) / 2), 'operation', 'Halbieren hilft hier nicht. Welche Zahl mal sich selbst ergibt die Summe?']];
        if (s < 3) {
          const [a, b, c] = tripel(r, s);
          return zahl(`Die Katheten sind ${a} cm und ${b} cm lang. Wie lang ist die Hypotenuse?`, c, 'cm', 'Quadriere beide Katheten und addiere die Ergebnisse.', `Die zwei Quadrate an den Katheten ergeben zusammen das Quadrat an der Hypotenuse: ${a}² + ${b}² = ${a * a} + ${b * b} = ${c * c}. Seine Seite ist die Wurzel: √${c * c} = ${c} cm.`, recht(b, a, { a: `${b} cm`, b: `${a} cm`, c: '?' }), { fallen: f([a, b]), schritte: [[`Wie viel ist ${a}²?`, a * a], [`Wie viel ist ${b}²?`, b * b], ['Wie viel ist das zusammen?', c * c], [`Wie viel ist √${c * c}?`, c]] });
        }
        let a, b; do { a = z(r, 2, 11); b = z(r, 2, 11); } while (!keinQ(a * a + b * b) || a > 2.5 * b || b > 2.5 * a); const q = a * a + b * b, c = w2(q);
        return genau(`Die Katheten sind ${a} cm und ${b} cm lang. Wie lang ist die Hypotenuse?`, c, 'cm', 'Quadriere beide Katheten und addiere die Ergebnisse.', `Die zwei Quadrate an den Katheten ergeben zusammen das Quadrat an der Hypotenuse: ${a}² + ${b}² = ${a * a} + ${b * b} = ${q}. Seine Seite ist die Wurzel: √${q} ≈ ${de(c, 1)} cm.`, recht(b, a, { a: `${b} cm`, b: `${a} cm`, c: '?' }), { fallen: f([a, b]), schritte: [[`Wie viel ist ${a}²?`, a * a], [`Wie viel ist ${b}²?`, b * b], ['Wie viel ist das zusammen?', q], `Wie viel ist √${q}, gerundet?`] });
      },
      (s, r) => {
        const [a, b, c] = aus(r, [[[30, 40, 50], [60, 80, 100], [50, 120, 130], [90, 120, 150], [15, 20, 25], [12, 16, 20], [24, 32, 40], [18, 24, 30], [20, 48, 52], [120, 160, 200]], [[60, 80, 100], [45, 60, 75], [30, 40, 50], [75, 100, 125], [36, 48, 60], [24, 32, 40], [27, 36, 45], [18, 24, 30], [33, 44, 55], [42, 56, 70]], [[30, 40, 50], [60, 80, 100], [50, 120, 130], [90, 120, 150], [80, 150, 170], [150, 200, 250], [45, 60, 75], [100, 240, 260], [120, 160, 200], [70, 240, 250], [160, 300, 340]]][s - 1]), u = s === 2 ? 'cm' : 'm';
        const F = [a * a + b * b, 'schritt', 'Das ist erst das Quadrat der Länge. Ein Schritt fehlt noch.'];
        if (s < 3) return zahl(s === 1 ? `Eine Wiese ist ${b} m lang und ${a} m breit. Wie lang ist der Weg quer von Ecke zu Ecke?` : `Ein Bildschirm ist ${b} cm breit und ${a} cm hoch. Wie lang ist die Diagonale?`, c, u, `${s === 1 ? 'Der Weg quer' : 'Die Diagonale'} teilt das Rechteck in zwei rechtwinklige Dreiecke.`, `Die Ecke des Rechtecks ist ein rechter Winkel. ${s === 1 ? 'Der Weg quer' : 'Die Diagonale'} ist die Hypotenuse: ${a}² + ${b}² = ${tsdQ(c * c)}. Die Wurzel gibt die Länge: √${tsdQ(c * c)} = ${c}. Das sind ${c} ${u}.`, diag(b, a, `${b} ${u}`, `${a} ${u}`, '?'), { fallen: [[a + b, 'formel', 'Das ist der Weg am Rand entlang. Quer ist es kürzer.'], F, [a * b, 'formel', 'Das ist der Flächeninhalt. Gesucht ist eine Länge.']], schritte: [[`Wie viel ist ${a}²?`, a * a], [`Wie viel ist ${b}²?`, b * b], ['Wie viel ist das zusammen?', c * c], [s === 1 ? 'Wie lang ist also der Weg quer?' : 'Wie lang ist also die Diagonale?', c]] });
        return zahl(`Eine Wiese ist ${b} m lang und ${a} m breit. Wie viele Meter sparst du, wenn du quer statt am Rand entlang gehst?`, a + b - c, 'm', 'Berechne beide Wege. Der Weg quer ist eine Hypotenuse.', `Am Rand gehst du beide Seiten: ${a} + ${b} = ${a + b} m. Quer gehst du die Hypotenuse: ${a}² + ${b}² = ${tsdQ(c * c)}, √${tsdQ(c * c)} = ${c} m. Du sparst ${a + b} − ${c} = ${a + b - c} m.`, diag(b, a, `${b} m`, `${a} m`, '?'), { fallen: [[c, 'schritt', 'So lang ist der Weg quer. Gefragt ist, wie viel du sparst.'], [a + b, 'schritt', 'So lang ist der Weg am Rand. Vergleiche ihn mit dem Weg quer.']], schritte: [['Wie lang ist der Weg am Rand?', a + b], [`Wie viel ist ${a}² + ${b}²?`, c * c], ['Wie lang ist der Weg quer?', c], ['Wie viel sparst du?', a + b - c]] });
      }
    ]
  });
  Fertig('pythagoras.kathete', {
    merk: 'Kathete gesucht: Hypotenuse quadrieren, das andere Quadrat abziehen, Wurzel ziehen.',
    clip: [
      ['Eine 5-Meter-Leiter. Wie hoch reicht sie?', recht(3, 4, { c: '5 m' })],
      ['Unten steht sie 3 Meter von der Wand weg.', recht(3, 4, { c: '5 m', a: '3 m', b: '?' })],
      ['Wand und Boden bilden den rechten Winkel. Die Leiter ist die Hypotenuse.', recht(3, 4, { c: 'Hypotenuse', a: 'Kathete', b: 'Kathete' })],
      ['Ihr Quadrat ist 25. Darin stecken 9 vom Boden und das Quadrat der Höhe.', { k: 'model', total: '5 · 5 = 25', parts: ['3 · 3 = 9', '?'] }],
      ['Wie findest du das fehlende Quadrat?', big('9 + ? = 25'), { frage: ['25 + 9', '25 − 9'], ok: 1 }],
      ['Minus! Nimm vom Ganzen den Teil weg: 25 minus 9 sind 16.', big('25 − 9 = [16]')],
      ['Wurzel 16 ist 4. Die Leiter reicht 4 Meter hoch!', recht(3, 4, { c: '5 m', a: '3 m', b: '4 m' })],
      ['Kathete gesucht? Quadrate abziehen statt addieren.', big(['5² − 3² = 4²', 'c² − a² = b²'])]
    ],
    zeig: [
      ['Die Hypotenuse ist 13 cm lang, eine Kathete 5 cm. Gesucht ist die andere Kathete.', recht(12, 5, { a: '?', b: '5 cm', c: '13 cm' })],
      ['Quadriere beide: 13 · 13 = 169 und 5 · 5 = 25.', tab(['Seite', 13, 5], ['Quadrat', 169, 25])],
      ['Zieh vom Quadrat der Hypotenuse ab: 169 − 25 = 144.', big('169 − 25 = [144]')],
      ['√144 = 12, denn 12 · 12 = 144. Die Kathete ist 12 cm lang.', recht(12, 5, { a: '12 cm', b: '5 cm', c: '13 cm' })]
    ],
    anders: [
      ['Schreib den Satz des Pythagoras auf. Setz ein, was du kennst: Kathete 3, Hypotenuse 5.', big(['a² + b² = c²', '3² + b² = 5²'])],
      ['Rechne die Quadrate aus: 9 + b² = 25.', big('9 + b² = 25')],
      ['Zieh auf beiden Seiten 9 ab. Dann steht b² allein: b² = 16.', big(['9 + b² = 25', 'b² = 25 − 9 = [16]'])],
      ['Welche Zahl mal sich selbst ergibt 16? Die 4. Also ist b = 4.', recht(3, 4, { a: '3', b: '4', c: '5' })]
    ],
    gen: [
      (s, r) => {
        const hint = 'Das Quadrat der Hypotenuse ist das Ganze. Davon geht das Quadrat der bekannten Kathete ab.';
        if (s < 3) {
          const [a, b, c] = tripel(r, s);
          return zahl(`Die Hypotenuse ist ${c} cm lang, eine Kathete ${a} cm. Wie lang ist die andere Kathete?`, b, 'cm', hint, `Im Quadrat der Hypotenuse stecken die Quadrate beider Katheten. Nimm das bekannte weg: ${c}² − ${a}² = ${c * c} − ${a * a} = ${b * b}. Die Seite dazu ist die Wurzel: √${b * b} = ${b} cm.`, recht(b, a, { a: '?', b: `${a} cm`, c: `${c} cm` }), {
            fallen: [[eins(w2(c * c + a * a)), 'formel', 'Du hast die Quadrate addiert. Dann wäre die Kathete länger als die Hypotenuse.'], [c - a, 'operation', 'Du hast die Längen abgezogen. Quadriere sie vorher.'], [b * b, 'schritt', 'Das ist das Quadrat der Kathete. Ein Schritt fehlt noch.']],
            schritte: [[`Wie viel ist ${c}²?`, c * c], [`Wie viel ist ${a}²?`, a * a], ['Wie viel bleibt beim Abziehen?', b * b], [`Wie viel ist √${b * b}?`, b]]
          });
        }
        let a, c; do { c = z(r, 6, 14); a = z(r, 3, c - 2); } while (!keinQ(c * c - a * a) || a < .35 * c); const q = c * c - a * a, b = w2(q);
        return genau(`Die Hypotenuse ist ${c} cm lang, eine Kathete ${a} cm. Wie lang ist die andere?`, b, 'cm', hint, `Im Quadrat der Hypotenuse stecken die Quadrate beider Katheten. Nimm das bekannte weg: ${c}² − ${a}² = ${c * c} − ${a * a} = ${q}. Die Seite dazu ist die Wurzel: √${q} ≈ ${de(b, 1)} cm.`, recht(b, a, { a: '?', b: `${a} cm`, c: `${c} cm` }), {
          fallen: [[w2(c * c + a * a), 'formel', 'Du hast die Quadrate addiert. Dann wäre die Kathete länger als die Hypotenuse.'], [c - a, 'operation', 'Du hast die Längen abgezogen. Quadriere sie vorher.'], [q, 'schritt', 'Das ist das Quadrat der Kathete. Ein Schritt fehlt noch.']],
          schritte: [[`Wie viel ist ${c}²?`, c * c], [`Wie viel ist ${a}²?`, a * a], ['Wie viel bleibt beim Abziehen?', q], `Wie viel ist √${q}, gerundet?`]
        });
      },
      (s, r) => {
        const [a, h, c] = aus(r, [[[30, 40, 50], [40, 30, 50], [60, 80, 100], [80, 60, 100], [45, 60, 75], [60, 45, 75], [36, 48, 60], [48, 36, 60], [24, 32, 40], [32, 24, 40], [28, 96, 100]], [[2.5, 6, 6.5], [1.5, 3.6, 3.9], [1, 2.4, 2.6], [.7, 2.4, 2.5], [1.4, 4.8, 5], [2, 4.8, 5.2], [1.2, 3.5, 3.7], [.9, 4, 4.1], [1.6, 6.3, 6.5], [1.8, 8, 8.2], [1.1, 6, 6.1]], [[4, 3, 5], [6, 2.5, 6.5], [2.4, 1.8, 3], [3.6, 1.5, 3.9], [4.8, 2, 5.2], [3.2, 2.4, 4], [4.5, 2.8, 5.3], [4, 4.2, 5.8], [5.6, 3.3, 6.5], [6, 3.2, 6.8], [5.2, 3.9, 6.5]]][s - 1]), Q = rund(c * c), P = rund(a * a), H = rund(h * h), dt = x => x >= 1000 ? tsdQ(x) : de(x, 4);
        const q = s === 1 ? `Deine Drachenschnur ist ${c} m lang und straff gespannt. Der Drachen schwebt über einem Punkt ${a} m vor dir. Wie hoch fliegt er?` : s === 2 ? `Eine ${de(c)} m lange Leiter steht unten ${de(a)} m von der Wand weg. Wie hoch reicht sie?` : `Ein Hausgiebel ist unten ${de(2 * a)} m breit. Beide Dachschrägen sind ${de(c)} m lang. Wie hoch ist der Giebel?`;
        const ganz = c * c - 4 * a * a;
        return zahl(q, h, 'm', s === 3 ? 'Die Höhe teilt den Giebel in zwei gleiche rechtwinklige Dreiecke.' : `Die ${s === 1 ? 'Schnur' : 'Leiter'} ist die längste Seite im rechtwinkligen Dreieck.`, `${s === 3 ? `Die Höhe trifft die Mitte. Die halbe Breite ist ${de(a)} m. Die Schräge ist die Hypotenuse` : `Die ${s === 1 ? 'Schnur' : 'Leiter'} ist die Hypotenuse, die Höhe eine Kathete. Also Quadrate abziehen`}: ${de(c)}² − ${de(a)}² = ${dt(Q)} − ${dt(P)} = ${dt(H)}. √${dt(H)} = ${de(h)}. Das sind ${de(h)} m.`, s === 3 ? schenkel(2 * a, h, `${de(2 * a)} m`, `${de(c)} m`, '?') : recht(a, h, { a: `${de(a)} m`, b: '?', c: `${de(c)} m` }), {
          fallen: [...(s === 3 && ganz > 0 ? [[eins(w2(ganz)), 'ablesen', 'Du hast die ganze Breite genommen. Bis zur Mitte ist es die Hälfte.']] : []), [eins(w2(Q + P)), 'formel', 'Du hast die Quadrate addiert. Die Höhe muss aber kürzer sein als die Schräge.'], [rund(c - a), 'operation', 'Du hast die Längen abgezogen. Quadriere sie vorher.'], [H, 'schritt', 'Das ist das Quadrat der Höhe. Ein Schritt fehlt noch.']],
          schritte: [...(s === 3 ? [['Wie breit ist der halbe Giebel?', a]] : []), [`Wie viel ist ${de(c)}²?`, Q], [`Wie viel bleibt, wenn du ${de(a)}² abziehst?`, H], [`Wie viel ist √${dt(H)}?`, h]]
        });
      }
    ]
  });
  Fertig('pythagoras.umkehrung', {
    merk: 'Quadriere alle drei Seiten. Ergeben die zwei kleinen Quadrate das größte? Dann rechtwinklig.',
    clip: [
      ['Rechter Winkel ohne Geodreieck? Ein Seil genügt!', big('3, 4, 5')],
      ['Teile das Seil in 12 gleiche Stücke. Spann sie als 3, 4 und 5.', { k: 'model', total: '12', parts: ['3', '4', '5'] }],
      ['Rechne nach: 9 plus 16 sind 25. Und 5 mal 5 ist auch 25.', big(['3² + 4² = 25', '5² = 25'])],
      ['Die Quadrate passen. Also liegt gegenüber der 5 ein rechter Winkel!', recht(4, 3, { a: '4', b: '3', c: '5' })],
      ['Neues Dreieck: 4, 5 und 7. 16 plus 25 sind 41. Rechtwinklig?', big(['4² + 5² = 41', '7² = ?']), { frage: ['ja', 'nein'], ok: 1 }],
      ['Nein! 7 mal 7 ist 49, nicht 41.', { k: 'dreieck', pts: [[60, 170], [270, 170], [184.3, 86]], s: { a: '4', b: '5', c: '7' } }],
      ['Zwei kleine Quadrate addieren, mit dem größten vergleichen. So prüfst du.', tab(['Seite', 4, 5, 7], ['Quadrat', 16, 25, 49])]
    ],
    zeig: [
      ['Ein Dreieck hat die Seiten 8, 15 und 17. Ist es rechtwinklig?', big('8, 15, 17')],
      ['Quadriere alle drei Seiten.', tab(['Seite', 8, 15, 17], ['Quadrat', 64, 225, 289])],
      ['Addiere die beiden kleinen Quadrate: 64 + 225 = 289.', big('64 + 225 = [289]')],
      ['Das größte Quadrat ist auch 289. Also ist das Dreieck rechtwinklig.', recht(15, 8, { a: '15', b: '8', c: '17' })]
    ],
    anders: [
      ['Halte zwei Stifte an einer Ecke zusammen. Einer ist 3 lang, einer 4.', { k: 'angle', a: 50 }],
      ['Klappst du sie auf, rücken die Spitzen auseinander. Bei 90° sind sie genau 5 voneinander weg.', { k: 'angle', a: 90 }],
      ['Klappst du weiter, sind es mehr als 5. Der Abstand 5 gehört also allein zum rechten Winkel.', { k: 'angle', a: 130 }]
    ],
    gen: [
      (s, r) => {
        const T = s < 3 ? TR[s - 1] : [[20, 21, 29], [9, 40, 41], [12, 35, 37], [18, 24, 30], [16, 30, 34], [15, 36, 39]]; let [a, b, c] = aus(r, T); const ja = r() < .45; if (!ja) { const i = z(r, 0, 2); if (i === 0) c += aus(r, [-1, 1]); else if (i === 1) b += 1; else a += 1; if (a === b) c++; if (b >= c) c = b + 1; if (a * a + b * b === c * c) c++; }
        const S = a * a + b * b, C = c * c, eq = S === C;
        return wahl(r, `Ein Dreieck hat die Seiten ${a} cm, ${b} cm und ${c} cm. Ist es rechtwinklig?`, eq ? 'Ja' : 'Nein', [[eq ? 'Nein' : 'Ja', 'rechnen', `Rechne ${a}² + ${b}² aus und vergleiche genau mit ${c}².`]], 'Quadriere alle Seiten. Addiere die beiden kleinen Quadrate.', `Ergeben die zwei kleinen Quadrate zusammen das größte? Dann ist es rechtwinklig, sonst nicht. ${tsdQ(a * a)} + ${tsdQ(b * b)} = ${tsdQ(S)}. Das größte ist ${c}² = ${tsdQ(C)}. ${eq ? 'Das passt, also rechtwinklig.' : 'Das passt nicht, also nicht rechtwinklig.'}`, tab(['Seite', a, b, c], ['Quadrat', '…', '…', '…']), { schritte: [[`Wie viel ist ${a}² + ${b}²?`, S], [`Wie viel ist ${c}²?`, C]] });
      },
      (s, r) => {
        const [a, b, c] = s < 3 ? tripel(r, s) : aus(r, [[1.5, 2, 2.5], [.6, .8, 1], [.9, 1.2, 1.5], [1.2, 1.6, 2], [2.4, 1.8, 3], [.5, 1.2, 1.3], [1, 2.4, 2.6], [.8, 1.5, 1.7], [2.1, 2.8, 3.5], [.7, 2.4, 2.5], [1.5, 3.6, 3.9]]), u = s < 3 ? 'dm' : 'm', S = rund(a * a + b * b);
        return zahl(`Zwei Latten bilden eine Ecke. Sie sind ${de(a)} ${u} und ${de(b)} ${u} lang. Wie weit sind die freien Enden bei rechtem Winkel auseinander?`, c, u, 'Die Latten sind die Katheten. Gesucht ist die Hypotenuse zwischen den freien Enden.', `Der rechte Winkel liegt zwischen den Latten. Ihre Quadrate ergeben zusammen das Quadrat des Abstands: ${de(a)}² + ${de(b)}² = ${de(S, 4)}. Die Wurzel daraus: √${de(S, 4)} = ${de(c)}. Das sind ${de(c)} ${u}.`, recht(b, a, { a: `${de(b)} ${u}`, b: `${de(a)} ${u}`, c: '?' }), {
          fallen: [[rund(a + b), 'formel', 'So weit wäre es, wenn die Latten in einer Linie liegen.'], [S, 'schritt', 'Das ist das Quadrat der Länge. Ein Schritt fehlt noch.'], [eins(w2(Math.abs(b * b - a * a))), 'operation', 'Hier wurde abgezogen. Gesucht ist aber die längste Seite.']],
          schritte: [[`Wie viel ist ${de(a)}² + ${de(b)}²?`, S], [`Wie viel ist √${de(S, 4)}?`, c]]
        });
      },
      (s, r) => {
        const [a, b, c] = aus(r, s < 3 ? TR[s - 1] : TR.flat()), t = (x, y, w) => `${x}, ${y} und ${w}`, vgl = (x, y, w) => `Rechne nach: ${x}² + ${y}² ergibt nicht ${w}².`, f = [[a, b, c + 1], [a, b + 1, c + 2], [a + 1, b, c]].filter(([x, y, w]) => x * x + y * y !== w * w && x < y && y < w);
        const g = mische(r, f).slice(0, 2);
        return wahl(r, 'Welche drei Seiten ergeben ein rechtwinkliges Dreieck?', t(a, b, c), g.map(e => [t(...e), 'rechnen', vgl(...e)]), 'Addiere die Quadrate der beiden kürzeren Seiten. Vergleiche mit dem größten Quadrat.', `Prüfe: Ergeben die zwei kleinen Quadrate das größte? Bei ${a}, ${b} und ${c} ja: ${a * a} + ${b * b} = ${c * c}, und ${c}² ist auch ${c * c}. Bei den anderen geht es nicht auf.`, big('a² + b² = c²?'));
      }
    ]
  });
  Fertig('pythagoras.gesetze', {
    merk: 'Bei mal und geteilt darf alles unter eine Wurzel, bei plus und minus nicht.',
    clip: [
      ['Wurzel 9 plus Wurzel 16. Ist das Wurzel 25?', big('√9 + √16')],
      ['Nein! 3 plus 4 sind 7. Wurzel 25 ist aber 5.', big(['√9 + √16 = 7', '√(9 + 16) = 5'])],
      ['Mit mal klappt es: Wurzel 4 mal Wurzel 9 ist 2 mal 3, also 6.', big('√4 · √9 = 2 · 3')],
      ['Unter einer Wurzel: 4 mal 9 ist 36. Wurzel 36 ist auch 6!', big('√(4 · 9) = √36')],
      ['Bei mal darf alles unter eine Wurzel. Was ist Wurzel 2 mal Wurzel 8?', big('√2 · √8 = ?'), { frage: ['16', '4'], ok: 1 }],
      ['2 mal 8 ist 16. Wurzel 16 ist 4.', big(['√2 · √8 = √16', '= [4]'])],
      ['Rückwärts: Wurzel 12 ist Wurzel 4 mal Wurzel 3, also 2 mal Wurzel 3.', big(['√12 = √4 · √3', '= [2] · √3'])],
      ['Mal und geteilt ja, plus und minus nein.', big(['mal, geteilt: ja', 'plus, minus: nein'])]
    ],
    zeig: [
      ['Wir rechnen √3 · √12. Einzeln sind beide Wurzeln krumm.', big('√3 · √12')],
      ['Bei mal darf beides unter eine Wurzel.', big('√(3 · 12)')],
      ['Rechne unter der Wurzel: 3 · 12 = 36.', big('√36')],
      ['√36 = 6, denn 6 · 6 = 36. Also ist √3 · √12 = 6.', big('√3 · √12 = 6')]
    ],
    anders: [
      ['Die Wurzel aus 36 ist die Zahl, die mal sich selbst 36 ergibt. Teste, ob √4 · √9 das schafft.', big('? · ? = 36')],
      ['Zweimal hintereinander: √4 · √9 · √4 · √9. Sortiere um: √4 · √4 = 4 und √9 · √9 = 9.', big(['√4 · √9 · √4 · √9', '= 4 · 9 = 36'])],
      ['Es kommt 36 heraus. Also ist √4 · √9 wirklich √36. Das klappt mit allen Zahlen.', big('√4 · √9 = √36')],
      ['Bei geteilt genauso: √36 : √4 = 6 : 2 = 3, und √(36 : 4) = √9 = 3.', big(['√36 : √4 = 3', '√(36 : 4) = 3'])]
    ],
    gen: [
      (s, r) => {
        if (s === 2) {
          const [a, b] = aus(r, [[50, 2], [48, 3], [75, 3], [98, 2], [72, 2], [80, 5], [45, 5], [108, 3], [63, 7], [147, 3], [125, 5], [128, 2]]), q = a / b, x = w2(q);
          return zahl(`Wie viel ist √${a} : √${b}?`, x, '', 'Bei geteilt darfst du beide Zahlen unter eine Wurzel schreiben.', `√${a} und √${b} sind einzeln krumm. Bei geteilt darf aber beides unter eine Wurzel: √(${a} : ${b}) = √${q}. Das geht glatt auf: √${q} = ${x}, denn ${x} · ${x} = ${q}.`, big(`√${a} : √${b}`), { fallen: [[q, 'schritt', `${q} steht noch unter der Wurzel. Ein Schritt fehlt.`], [rund(q / 2), 'operation', 'Halbieren ist nicht Wurzelziehen. Welche Zahl mal sich selbst passt?']], schritte: [[`Wie viel ist ${a} : ${b}?`, q], [`Wie viel ist √${q}?`, x]] });
        }
        const [a, b] = mische(r, aus(r, s === 1 ? [[2, 8], [3, 12], [2, 18], [5, 20], [2, 32], [3, 27]] : [[6, 24], [5, 45], [7, 28], [6, 54], [8, 18], [12, 27], [8, 50], [10, 40]])), q = a * b, x = w2(q);
        return zahl(`Wie viel ist √${a} · √${b}?`, x, '', 'Bei mal darfst du beide Zahlen unter eine Wurzel schreiben.', `√${a} und √${b} sind einzeln krumm. Bei mal darf aber beides unter eine Wurzel: √(${a} · ${b}) = √${q}. Das geht glatt auf: √${q} = ${x}, denn ${x} · ${x} = ${q}.`, big(`√${a} · √${b}`), { fallen: [[q, 'schritt', `${q} steht noch unter der Wurzel. Ein Schritt fehlt.`], [rund(q / 2), 'operation', 'Halbieren ist nicht Wurzelziehen. Welche Zahl mal sich selbst passt?'], [a + b, 'operation', 'Hier wird malgenommen, nicht addiert.']], schritte: [[`Wie viel ist ${a} · ${b}?`, q], [`Wie viel ist √${q}?`, x]] });
      },
      (s, r) => {
        const m = aus(r, [2, 3, 5, 6, 7]), k = z(r, ...[[2, 3], [4, 6], [7, 10]][s - 1]), n = k * k * m;
        return zahl(`√${n} = ? · √${m}. Welche Zahl gehört vor die Wurzel?`, k, '', `Zerlege ${n} in eine Quadratzahl mal ${m}.`, `Such die Quadratzahl, die in ${n} steckt: ${n} = ${k * k} · ${m}. Bei mal darfst du die Wurzel aufteilen: √${n} = √${k * k} · √${m}. √${k * k} ist ${k}. Also √${n} = ${k} · √${m}.`, big(`√${n} = ? · √${m}`), { fallen: [[k * k, 'schritt', `Das passt vor dem Wurzelziehen: ${n} = ${k * k} · ${m}. Vor die Wurzel kommt die Wurzel davon.`], [rund(n / 2), 'operation', 'Halbieren hilft hier nicht. Suche eine Quadratzahl, die in der Zahl steckt.']], schritte: [[`Wie viel ist ${n} : ${m}?`, k * k], [`Wie viel ist √${k * k}?`, k]] });
      },
      (s, r) => {
        if (s === 1) { const a = z(r, 2, 10), b0 = z(r, 2, 9), b = b0 >= a ? b0 + 1 : b0, S = a * a + b * b; return zahl(`Wie viel ist √${a * a} + √${b * b}?`, a + b, '', 'Bei plus ziehst du jede Wurzel einzeln.', `Bei plus darf nicht alles unter eine Wurzel. Zieh jede einzeln: √${a * a} = ${a} und √${b * b} = ${b}. Dann addieren: ${a} + ${b} = ${a + b}. √(${a * a} + ${b * b}) = √${S} wäre kleiner.`, big(`√${a * a} + √${b * b}`), { fallen: [[eins(w2(S)), 'regel', 'Hier stand beides unter einer Wurzel. Bei plus geht das nicht.'], [S, 'schritt', 'Du hast die Zahlen addiert. Zieh zuerst die Wurzeln.']], schritte: [[`Wie viel ist √${a * a}?`, a], [`Wie viel ist √${b * b}?`, b], ['Wie viel ist das zusammen?', a + b]] }); }
        const [a0, b0, c] = aus(r, TR[0].concat([[8, 15, 17]])), [a, b] = mische(r, [a0, b0]);
        if (s === 2) return zahl(`Wie viel ist √(${a * a} + ${b * b})?`, c, '', 'Rechne zuerst aus, was unter der Wurzel steht.', `Bei plus darfst du die Wurzel nicht aufteilen. Rechne erst unter der Wurzel: ${a * a} + ${b * b} = ${c * c}. Dann die Wurzel: √${c * c} = ${c}. Einzeln käme ${a} + ${b} = ${a + b} heraus, das ist falsch.`, big(`√(${a * a} + ${b * b})`), { fallen: [[a + b, 'regel', 'Du hast jede Zahl einzeln gewurzelt. Bei plus unter der Wurzel geht das nicht.'], [c * c, 'schritt', 'Das steht noch unter der Wurzel. Ein Schritt fehlt.']], schritte: [[`Wie viel ist ${a * a} + ${b * b}?`, c * c], [`Wie viel ist √${c * c}?`, c]] });
        return zahl(`Wie viel ist √(${c * c} − ${a * a})?`, b, '', 'Rechne zuerst aus, was unter der Wurzel steht.', `Bei minus darfst du die Wurzel nicht aufteilen. Rechne erst unter der Wurzel: ${c * c} − ${a * a} = ${b * b}. Dann die Wurzel: √${b * b} = ${b}. Einzeln käme ${c} − ${a} = ${c - a} heraus, das ist falsch.`, big(`√(${c * c} − ${a * a})`), { fallen: [[c - a, 'regel', 'Du hast jede Zahl einzeln gewurzelt. Bei minus unter der Wurzel geht das nicht.'], [b * b, 'schritt', 'Das steht noch unter der Wurzel. Ein Schritt fehlt.']], schritte: [[`Wie viel ist ${c * c} − ${a * a}?`, b * b], [`Wie viel ist √${b * b}?`, b]] });
      }
    ]
  });
  const AB = [[1, 1, 'A'], [5, 4, 'B']], F7 = [0, 7, 0, 6];
  Fertig('pythagoras.abstand', {
    merk: 'Wie weit zur Seite, wie weit nach oben? Das sind die Katheten. Dann Pythagoras.',
    clip: [
      ['Wie weit ist es von A nach B, ganz direkt?', Q3(F7, AB)],
      ['Zeichne eine Treppenstufe: erst nach rechts, dann nach oben.', Q3(F7, AB, [[1, 1], [5, 1], [5, 4]])],
      ['Die Stufe hat einen rechten Winkel. Der direkte Weg ist die Hypotenuse.', stufe({ b: 'Kathete', a: 'Kathete', c: 'Hypotenuse' })],
      ['4 nach rechts, 3 nach oben. Wie lang ist die Schräge?', stufe({ b: '4', a: '3', c: '?' }), { frage: ['7', '5'], ok: 1 }],
      ['Nicht 7, das ist der Umweg. 16 plus 9 sind 25, und die Wurzel ist 5.', big(['4² + 3² = 25', '√25 = [5]'])],
      ['Mit Minus zählst du genauso: Von −1 bis 3 sind es 4 nach rechts.', Q3([-3, 5, -3, 4], [[-1, -1, 'A'], [3, 2, 'B']], [[-1, -1], [3, -1], [3, 2]])],
      ['Immer gleich: Stufe zeichnen, Katheten zählen, Pythagoras.', stufe({ b: '4', a: '3', c: '5' })]
    ],
    zeig: [
      ['Wie weit sind A(1 | 2) und B(7 | 10) voneinander entfernt?', Q3([0, 9, 0, 11], [[1, 2, 'A'], [7, 10, 'B']])],
      ['Zeichne die Stufe. Nach rechts: 7 − 1 = 6. Nach oben: 10 − 2 = 8.', Q3([0, 9, 0, 11], [[1, 2, 'A'], [7, 10, 'B']], [[1, 2], [7, 2], [7, 10]])],
      ['Das sind die Katheten. Pythagoras: 6² + 8² = 36 + 64 = 100.', big('36 + 64 = 100')],
      ['√100 = 10. Der Abstand ist 10.', big('√100 = [10]')]
    ],
    anders: [
      ['Denk an einen Stadtplan. Das Taxi fährt 4 Blöcke nach Osten und 3 nach Norden.', Q3(F7, AB, [[1, 1], [5, 1], [5, 4]])],
      ['Das Taxi fährt also 7 Blöcke.', big('4 + 3 = 7')],
      ['Eine Taube fliegt direkt. √(16 + 9) = √25 = 5 Blöcke. Das ist kürzer.', big('5 < 7')]
    ],
    gen: [
      (s, r) => {
        const [p, q, c] = s === 1 ? aus(r, [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10]]) : s === 2 ? aus(r, [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10]]) : aus(r, [[5, 12, 13], [12, 5, 13], [8, 15, 17], [6, 8, 10], [9, 12, 15], [12, 9, 15]]);
        const x1 = s === 1 ? z(r, 0, 2) : -z(r, 1, s === 2 ? Math.min(4, p - 1) : p - 1), y1 = s === 1 ? z(r, 0, 2) : -z(r, 0, s === 2 ? Math.min(4, q - 1) : q - 1), ab = s === 3 && r() < .5, x2 = x1 + p, [ya, yb] = ab ? [y1 + q, y1] : [y1, y1 + q];
        const fx = Math.abs(x2 + x1), fy = Math.abs(ya + yb), pic = s === 3 ? big([`A(${mi(x1)} | ${mi(ya)})`, `B(${mi(x2)} | ${mi(yb)})`]) : Q3(s === 1 ? [0, x2 + 1, 0, yb + 1] : [x1 - 1, x2 + 1, y1 - 1, yb + 1], [[x1, ya, 'A'], [x2, yb, 'B']]);
        return zahl(`Wie weit ist A(${mi(x1)} | ${mi(ya)}) von B(${mi(x2)} | ${mi(yb)}) entfernt?`, c, 'Einheiten', 'Zeichne die Stufe. Wie weit nach rechts? Wie weit nach oben oder unten? Das sind die Katheten.', `Nach rechts: von ${mi(x1)} bis ${mi(x2)} sind es ${p}. Nach ${ab ? 'unten' : 'oben'}: von ${mi(ya)} bis ${mi(yb)} sind es ${q}. Das sind die Katheten. Der direkte Weg ist die Hypotenuse: √(${p * p} + ${q * q}) = √${c * c} = ${c}.`, pic, {
          fallen: [[p + q, 'formel', 'So weit gehst du an den Kästchen entlang. Der direkte Weg ist kürzer.'], [c * c, 'schritt', 'Das ist das Quadrat des Abstands. Ein Schritt fehlt noch.'], ...(s > 1 ? [[eins(w2(fx * fx + fy * fy)), 'vorzeichen', `Achte auf das Minus: Von ${mi(x1)} bis ${mi(x2)} gehst du über die 0 hinweg.`]] : [])],
          schritte: [['Wie viele Schritte sind es nach rechts?', p], [`Wie viele Schritte sind es nach ${ab ? 'unten' : 'oben'}?`, q], [`Wie viel ist ${p}² + ${q}²?`, c * c], ['Wie groß ist also der Abstand?', c]]
        });
      },
      (s, r) => {
        if (s < 3) {
          const [a, b, c] = tripel(r, 1), k = s === 1 ? 1 : aus(r, [1, 2]), x = a * k * (s > 1 && r() < .6 ? -1 : 1), y = b * k * (s > 1 && r() < .6 ? -1 : 1);
          return zahl(`Wie weit ist P(${mi(x)} | ${mi(y)}) vom Punkt (0 | 0) entfernt?`, c * k, 'Einheiten', 'Die beiden Koordinaten sagen dir schon, wie lang die Katheten sind.', `Vom Punkt (0 | 0) aus gehst du ${Math.abs(x)} zur Seite und ${Math.abs(y)} nach ${y < 0 ? 'unten' : 'oben'}. Das sind die Katheten.${x < 0 || y < 0 ? ' Ein Minus fällt beim Quadrieren weg.' : ''} ${kl(x)}² + ${kl(y)}² = ${x * x} + ${y * y} = ${c * c * k * k}. √${c * c * k * k} = ${c * k}.`, big(`P(${mi(x)} | ${mi(y)})`), { fallen: [[Math.abs(x) + Math.abs(y), 'formel', 'So weit gehst du an den Kästchen entlang. Der direkte Weg ist kürzer.'], [c * c * k * k, 'schritt', 'Das ist das Quadrat des Abstands. Ein Schritt fehlt noch.'], [eins(w2(Math.abs(x * x - y * y))), 'vorzeichen', 'Ein Quadrat ist nie negativ. Beide Quadrate werden addiert.']], schritte: [[`Wie viel ist ${kl(x)}²?`, x * x], [`Wie viel ist ${kl(y)}²?`, y * y], ['Wie viel ist das zusammen?', c * c * k * k], ['Wie groß ist also der Abstand?', c * k]] });
        }
        let p, q; do { p = z(r, 2, 9); q = z(r, 2, 9); } while (!keinQ(p * p + q * q)); const x1 = z(r, -4, 3), y1 = z(r, -4, 3), Q = p * p + q * q;
        return genau(`Wie weit ist A(${mi(x1)} | ${mi(y1)}) von B(${mi(x1 + p)} | ${mi(y1 + q)}) entfernt?`, w2(Q), 'Einheiten', 'Zähle zuerst: Wie weit nach rechts? Wie weit nach oben?', `Nach rechts: von ${mi(x1)} bis ${mi(x1 + p)} sind es ${p}. Nach oben: von ${mi(y1)} bis ${mi(y1 + q)} sind es ${q}. Das sind die Katheten. Der direkte Weg ist die Hypotenuse: √(${p * p} + ${q * q}) = √${Q} ≈ ${de(w2(Q), 1)}.`, big([`A(${mi(x1)} | ${mi(y1)})`, `B(${mi(x1 + p)} | ${mi(y1 + q)})`]), { fallen: [[p + q, 'formel', 'So weit gehst du an den Kästchen entlang. Der direkte Weg ist kürzer.'], [Q, 'schritt', 'Das ist das Quadrat des Abstands. Ein Schritt fehlt noch.']], schritte: [['Wie viele Schritte sind es nach rechts?', p], ['Wie viele Schritte sind es nach oben?', q], [`Wie viel ist ${p}² + ${q}²?`, Q], `Wie viel ist √${Q}, gerundet?`] });
      }
    ]
  });
  Fertig('pythagoras.anwenden', {
    merk: 'Kein rechter Winkel zu sehen? Zeichne eine Höhe oder Diagonale ein. Achte auf halbe Strecken.',
    clip: [
      ['Ein Zelt: 6 Meter breit, die Schrägen 5 Meter. Wie hoch?', ZELT],
      ['Zeichne die Höhe ein. Sie steht senkrecht: Da ist ein rechter Winkel!', schenkel(6, 4, '6 m', '5 m', '?')],
      ['Die Höhe trifft die Mitte. Wie lang ist die untere Kathete?', recht(3, 4, { a: '?', b: 'Höhe', c: '5 m' }), { frage: ['6 m', '3 m'], ok: 1 }],
      ['3 Meter, die Hälfte. Die Schräge ist die Hypotenuse: 25 minus 9 sind 16.', big('5² − 3² = [16]')],
      ['Wurzel 16 ist 4. Das Zelt ist 4 Meter hoch.', schenkel(6, 4, '6 m', '5 m', '4 m')],
      ['Im Karton rechnest du zweimal: erst die Diagonale am Boden, dann schräg hoch.', KARTON],
      ['Such immer zuerst den rechten Winkel.', recht(3, 4, { a: '3 m', b: '4 m', c: '5 m' })]
    ],
    zeig: [
      ['Ein Dreieck ist unten 12 cm breit. Beide Schrägen sind 10 cm lang. Wie hoch ist es?', schenkel(12, 8, '12 cm', '10 cm', '?')],
      ['Die Höhe steht senkrecht und halbiert die untere Seite: 12 : 2 = 6.', recht(6, 8, { a: '6 cm', b: '?', c: '10 cm' })],
      ['Die Schräge mit 10 cm ist die Hypotenuse. Also abziehen: 100 − 36 = 64.', big('100 − 36 = [64]')],
      ['√64 = 8. Das Dreieck ist 8 cm hoch.', schenkel(12, 8, '12 cm', '10 cm', '8 cm')]
    ],
    anders: [
      ['Ein Dreieck hat zwei 10 cm lange Seiten und unten 12 cm. Schneide es aus und falte es in der Mitte.', schenkel(12, 8, '12 cm', '10 cm', '')],
      ['Die Hälften liegen genau aufeinander. Unten bleiben 6 cm.', recht(6, 8, { a: '6 cm', c: '10 cm' })],
      ['Die Faltlinie ist die Höhe. Sie ist 8 cm lang, denn 36 + 64 = 100.', recht(6, 8, { a: '6 cm', b: '8 cm', c: '10 cm' })]
    ],
    gen: [
      (s, r) => {
        if (s < 3) {
          const [a, h, c] = tripel(r, s), g = 2 * a, v = c * c - g * g;
          return zahl(`Ein Dreieck ist unten ${g} cm breit. Die beiden anderen Seiten sind je ${c} cm lang. Wie hoch ist es?`, h, 'cm', 'Die Höhe steht senkrecht und teilt die untere Seite in der Mitte.', `Die Höhe teilt das Dreieck in zwei rechtwinklige Hälften. Unten bleibt ${g} : 2 = ${a}. Die Schräge ist die Hypotenuse, also abziehen: ${c}² − ${a}² = ${h * h}. √${h * h} = ${h} cm.`, schenkel(g, h, `${g} cm`, `${c} cm`, '?'), {
            fallen: [...(v > 0 ? [[eins(w2(v)), 'ablesen', 'Du hast die ganze untere Seite genommen. Bis zur Mitte ist es die Hälfte.']] : []), [eins(w2(c * c + a * a)), 'formel', 'Du hast die Quadrate addiert. Die Höhe muss aber kürzer sein als die Schräge.'], [c - a, 'operation', 'Du hast die Längen abgezogen. Quadriere sie vorher.'], [h * h, 'schritt', 'Das ist das Quadrat der Höhe. Ein Schritt fehlt noch.']],
            schritte: [['Wie lang ist die Hälfte der unteren Seite?', a], [`Wie viel ist ${c}² − ${a}²?`, h * h], ['Wie hoch ist also das Dreieck?', h]]
          });
        }
        const a = z(r, 3, 12), g = 2 * a, q = 3 * a * a, h = w2(q);
        return genau(`Ein gleichseitiges Dreieck hat ${g} cm lange Seiten. Wie hoch ist es?`, h, 'cm', 'Die Höhe steht senkrecht und teilt die untere Seite in der Mitte.', `Die Höhe teilt das Dreieck in zwei rechtwinklige Hälften. Unten bleibt ${g} : 2 = ${a}. Die Seite mit ${g} cm ist die Hypotenuse, also abziehen: ${g}² − ${a}² = ${q}. √${q} ≈ ${de(h, 1)} cm.`, schenkel(g, h, `${g} cm`, `${g} cm`, '?'), { fallen: [[w2(5) * a, 'formel', 'Du hast die Quadrate addiert. Die Höhe muss aber kürzer sein als die Seite.'], [a, 'schritt', 'Das ist die halbe Seite. Damit rechnest du jetzt weiter.'], [q, 'schritt', 'Das ist das Quadrat der Höhe. Ein Schritt fehlt noch.']], schritte: [['Wie lang ist die Hälfte der unteren Seite?', a], [`Wie viel ist ${g}² − ${a}²?`, q], `Wie viel ist √${q}, gerundet?`] });
      },
      (s, r) => {
        const [x, y, h, d] = aus(r, [[[2, 1, 2, 3], [2, 2, 1, 3], [6, 3, 2, 7], [6, 2, 3, 7], [3, 2, 6, 7], [4, 4, 2, 6], [4, 2, 4, 6], [6, 6, 3, 9], [6, 3, 6, 9], [4, 4, 7, 9]], [[8, 4, 1, 9], [8, 1, 4, 9], [7, 4, 4, 9], [9, 6, 2, 11], [9, 2, 6, 11], [6, 2, 9, 11], [7, 6, 6, 11], [6, 6, 7, 11], [8, 8, 4, 12], [8, 4, 8, 12]], [[12, 4, 3, 13], [12, 3, 4, 13], [14, 5, 2, 15], [14, 2, 5, 15], [12, 6, 4, 14], [12, 4, 6, 14], [10, 10, 5, 15], [10, 5, 10, 15], [11, 10, 2, 15], [11, 2, 10, 15]]][s - 1]), G = x * x + y * y;
        return zahl(`Ein Karton ist ${x} dm lang, ${y} dm breit und ${h} dm hoch. Wie lang ist der längste Stab, der schräg hineinpasst?`, d, 'dm', 'Erst die Diagonale am Boden: Länge² + Breite². Dann mit der Höhe noch einmal Pythagoras.', `Am Boden ist die Diagonale eine Hypotenuse. Ihr Quadrat: ${x}² + ${y}² = ${G}. Sie steht senkrecht zur Höhe. Darum noch einmal Pythagoras: ${G} + ${h * h} = ${d * d}. √${d * d} = ${d}. Der Stab ist ${d} dm lang.`, { k: 'solid', s: 'quader', a: x, b: h, c: y }, {
          fallen: [[x + y + h, 'formel', 'Das ist der Weg an den Kanten entlang. Schräg ist es kürzer.'], [eins(w2(G)), 'schritt', 'Das ist die Diagonale am Boden. Es geht aber noch nach oben.'], [d * d, 'schritt', 'Das ist das Quadrat der Länge. Ein Schritt fehlt noch.']],
          schritte: [[`Wie viel ist ${x}² + ${y}²?`, G], [`Wie viel ist es, wenn noch ${h}² dazukommt?`, d * d], ['Wie lang ist also der Stab?', d]]
        });
      },
      (s, r) => {
        const [a, b, c] = tripel(r, s === 3 ? 2 : s), e = 2 * a, f = 2 * b, m = 4 * c;
        const fall = [[eins(w2(e * e + f * f)), 'ablesen', 'Du hast die ganzen Diagonalen genommen. Vom Mittelpunkt aus ist es jeweils die Hälfte.'], [a + b, 'formel', 'Du hast die halben Diagonalen addiert. Die Seite ist kürzer.'], [c * c, 'schritt', 'Das ist das Quadrat der Seite. Ein Schritt fehlt noch.']], W = Math.min(8 / f, 5 / e), X = f * W / 2, Y = e * W / 2;
        const pic = { k: 'figur', nogrid: true, poly: [[[[0, Y], [X, 0], [2 * X, Y], [X, 2 * Y]]]], dash: [[[0, Y], [2 * X, Y]], [[X, 0], [X, 2 * Y]]] }, basis = [['Wie lang ist die Hälfte der ersten Diagonale?', a], ['Wie lang ist die Hälfte der zweiten Diagonale?', b]];
        if (s < 3) return zahl(`Eine Raute hat ${e} cm und ${f} cm lange Diagonalen. Sie schneiden sich senkrecht in der Mitte. Wie lang ist eine Seite?`, c, 'cm', 'Die Diagonalen halbieren sich und stehen senkrecht aufeinander. Rechne mit den Hälften.', `Die Diagonalen teilen die Raute in vier rechtwinklige Dreiecke. Die Katheten sind die Hälften, ${a} cm und ${b} cm. Die Seite ist die Hypotenuse: ${a}² + ${b}² = ${c * c}. √${c * c} = ${c} cm.`, pic, { fallen: fall, schritte: [...basis, [`Wie viel ist ${a}² + ${b}²?`, c * c], ['Wie lang ist also eine Seite?', c]] });
        return zahl(`Eine Raute hat ${e} cm und ${f} cm lange Diagonalen. Wie groß ist ihr Umfang?`, m, 'cm', 'Berechne zuerst eine Seite. Die Diagonalen stehen senkrecht aufeinander.', `Die Diagonalen schneiden sich senkrecht in der Mitte. Ihre Hälften ${a} und ${b} sind Katheten, die Seite ist die Hypotenuse: √(${a}² + ${b}²) = √${c * c} = ${c} cm. Vier gleiche Seiten: 4 · ${c} = ${m} cm.`, pic, { fallen: [[c, 'schritt', 'Das ist eine Seite. Gefragt ist der ganze Umfang.'], [eins(4 * w2(e * e + f * f)), 'ablesen', 'Du hast die ganzen Diagonalen genommen. Vom Mittelpunkt aus ist es jeweils die Hälfte.'], [e + f, 'formel', 'Das sind die Diagonalen zusammen. Gefragt ist der Weg am Rand.']], schritte: [...basis, ['Wie lang ist eine Seite?', c], ['Wie groß ist der Umfang?', m]] });
      }
    ]
  });

  // ---------- Ähnlichkeit ----------
  /** Zwei ähnliche rechtwinklige Dreiecke nebeneinander, das zweite ist k-mal so groß. q = Höhe durch Breite */
  const zwei = (k, u1, h1, u2, h2, q = .7) => { const a = 7 / (1 + k) / Math.max(1, q), b = k * a, o = a + 2.4; return { k: 'figur', nogrid: true, poly: [[[[0, 0], [a, 0], [a, q * a]]], [[[o, 0], [o + b, 0], [o + b, q * b]], 'blau']], lab: [[a / 2, -.6, u1], [a + .8, q * a / 2, h1], [o + b / 2, -.6, u2], [o + b + .8, q * b / 2, h2]].filter(l => l[2] !== '') }; };
  /** Kleines Dreieck im großen, gemeinsame Spitze links. p = Lage der kleinen Senkrechten (0 bis 1) */
  const strahl = (p, uk, hk, ug, hg) => ({ k: 'figur', nogrid: true, poly: [[[[0, 0], [9, 0], [9, 5.4]], 'blau'], [[[0, 0], [9 * p, 0], [9 * p, 5.4 * p]]]], lab: [[4.5 * p, -.6, uk], [9 * p - .55, 2.7 * p - .1, hk], [ug[1] === 'rest' ? 4.5 + 4.5 * p : 7, -.6, ug[0]], [9.75, 2.6, hg]] });
  /** Kleines und gestrecktes Quadrat, Seiten im Verhältnis k, nur mit Flächen beschriftet */
  const quadrate = (k, t) => { const a = 6.5 / (1 + k), b = k * a, o = Math.max(a, 1.4) + 1.6; return { k: 'figur', nogrid: true, poly: [[[[.3, 0], [.3 + a, 0], [.3 + a, a], [.3, a]]], [[[o, 0], [o + b, 0], [o + b, b], [o, b]], 'blau']], lab: [[.3 + Math.max(a, 1.4) / 2, -.6, t], [o + b / 2, b / 2, '?']], label: 'Kleine und gestreckte Figur' }; };
  const zweiR = (a, b, c, d) => { const m = Math.max(a, b, c, d), f = m > 7 ? 7 / m : 1; return { k: 'rects', plain: f !== 1, list: [{ w: rund(a * f, 2), h: rund(b * f, 2), lw: de(a), lh: de(b) }, { w: rund(c * f, 2), h: rund(d * f, 2), lw: de(c), lh: de(d) }] }; };
  /** Zwei Dreiecke mit denselben Winkeln, das zweite doppelt so groß */
  const dreiW = () => ({ k: 'figur', nogrid: true, poly: [[[[.8, 0], [3.4, 0], [3.4, 1.5]]], [[[5.2, 0], [10.4, 0], [10.4, 3]], 'blau']], lab: [[.8, -.6, '30°'], [3.4, -.6, '90°'], [3.4, 1.75, '60°'], [5.2, -.6, '30°'], [10.4, -.6, '90°'], [10.4, 3.25, '60°']], label: 'Zwei Dreiecke mit gleichen Winkeln' });
  Fertig('aehnlich.erkennen', {
    merk: 'Ähnlich: gleiche Winkel und jede Seite mal dieselbe Zahl. Prüfe mit neu durch alt.',
    clip: [
      ['Foto vergrößern: Wann bleibt es unverzerrt?', kacheln(3, 2, '3', '2')],
      ['Es ist 3 breit und 2 hoch. Nimm beide Seiten mal 2.', dial('skal', { w: 3, h: 2 }, 1, 2)],
      ['6 breit, 4 hoch. Gleiche Form: Die Bilder sind ähnlich.', big(['3 [· 2] = 6', '2 [· 2] = 4'])],
      ['Jetzt beide Seiten plus 2: 5 breit, 4 hoch. Ähnlich?', zweiR(3, 2, 5, 4), { frage: ['ja', 'nein'], ok: 1 }],
      ['Nein. Neu durch alt: 5 : 3 ist etwa 1,67, aber 4 : 2 ist 2.', big(['5 : 3 ≈ 1,67', '4 : 2 = 2'])],
      ['Ähnliche Figuren haben auch gleiche Winkel. Bei Dreiecken reicht das als Test.', dreiW()],
      ['Ähnlich heißt: gleiche Winkel, jede Seite mal dieselbe Zahl.', zweiR(3, 2, 6, 4)]
    ],
    zeig: [
      ['Sind die Rechtecke 6 × 4 und 15 × 10 ähnlich? Dann wurde jede Seite mit derselben Zahl malgenommen.', zweiR(6, 4, 15, 10)],
      ['Lange Seiten: Teile neu durch alt. 15 : 6 = 2,5.', big('15 : 6 = [2,5]')],
      ['Kurze Seiten: wieder neu durch alt. 10 : 4 = 2,5.', big('10 : 4 = [2,5]')],
      ['Beide Male 2,5. Jede Seite ist 2,5-mal so lang. Die Rechtecke sind ähnlich.', big(['6 [· 2,5] = 15', '4 [· 2,5] = 10'])]
    ],
    anders: [
      ['Lege das Rechteck 3 × 2 in die Ecke. Zeichne seine Diagonale und verlängere sie.', ebene([0, 7, 0, 5], [lin(2 / 3, 0)], [[3, 2, '3 × 2']], { poly: [[0, 0], [3, 0], [3, 2], [0, 2]] })],
      ['Das Rechteck 6 × 4 hat seine Ecke genau auf dieser Linie. Es hat dieselbe Form: ähnlich.', ebene([0, 7, 0, 5], [lin(2 / 3, 0)], [[3, 2], [6, 4, '6 × 4']], { poly: [[0, 0], [6, 0], [6, 4], [0, 4]] })],
      ['Das Rechteck 5 × 4 hat seine Ecke neben der Linie. Es hat eine andere Form: nicht ähnlich.', ebene([0, 7, 0, 5], [lin(2 / 3, 0)], [[3, 2], [5, 4, '5 × 4']], { poly: [[0, 0], [5, 0], [5, 4], [0, 4]] })]
    ],
    gen: [
      (s, r) => {
        const [a, b] = aus(r, [[[3, 2], [4, 3], [5, 2], [4, 1], [5, 3]], [[6, 4], [8, 5], [7, 4], [9, 6], [5, 4]], [[4, 6], [6, 10], [8, 6], [10, 4], [12, 8]]][s - 1]), k = s === 1 ? z(r, 2, 3) : s === 2 ? z(r, 3, 5) : aus(r, [1.5, 2.5, .5]), A = a * k, B = b * k, t = (x, y) => `${de(x)} × ${de(y)}`;
        const falsch = [...(b + A - a > 0 ? [[t(A, b + A - a), 'regel', 'Hier wurde zu beiden Seiten gleich viel dazugezählt oder abgezogen. Ähnlich heißt: mal dieselbe Zahl.']] : []), [t(A, b), 'regel', 'Hier hat sich eine Seite allein geändert. Das Bild wäre verzerrt.'], [t(A, B + 1), 'rechnen', 'Teile die passenden Seiten durcheinander. Es muss beide Male dasselbe herauskommen.']];
        return wahl(r, `Welches Rechteck ist ähnlich zu einem ${t(a, b)}-Rechteck?`, t(A, B), falsch, 'Teile neu durch alt, für beide Seiten. Vergleiche die Ergebnisse.', `Ähnlich heißt: jede Seite mal dieselbe Zahl. Teile darum neu durch alt: ${de(A)} : ${a} = ${de(k)} und ${de(B)} : ${b} = ${de(k)}. Beide Male dieselbe Zahl, also ähnlich.`, rechteck(a * 6 / Math.max(a, b), b * 6 / Math.max(a, b), `${a}`, `${b}`));
      },
      (s, r) => {
        const st = [10, 5, 1][s - 1], w = () => st * z(r, Math.ceil(35 / st), Math.floor(80 / st)); let a, b, c; do { a = w(); b = w(); c = 180 - a - b; } while (c < 20 || a === b || b === c || a === c);
        const ja = r() < .5; let d = c; if (!ja) do { d = c + st * aus(r, [-2, -1, 1, 2]); } while (d === a || d === b || d < 15 || 180 - b - d === a);
        return wahl(r, `Dreieck 1 hat die Winkel ${a}° und ${b}°. Dreieck 2 hat die Winkel ${b}° und ${d}°. Sind sie ähnlich?`, ja ? 'Ja' : 'Nein', [[ja ? 'Nein' : 'Ja', 'rechnen', 'Rechne in beiden Dreiecken den dritten Winkel aus. Vergleiche dann alle drei.']], 'In jedem Dreieck ergeben die drei Winkel zusammen 180°. Rechne jeweils den dritten aus.', `Der dritte Winkel ist der Rest bis 180°. Dreieck 1: ${a}°, ${b}°, ${c}°. Dreieck 2: ${b}°, ${d}°, ${180 - b - d}°. ${ja ? 'Beide haben dieselben drei Winkel. Bei Dreiecken reicht das: ähnlich.' : 'Nicht alle Winkel stimmen überein, also nicht ähnlich.'}`, tab(['', 'Winkel', 'Winkel', 'dritter'], ['1', `${a}°`, `${b}°`, '…'], ['2', `${b}°`, `${d}°`, '…']), { schritte: [['Wie groß ist der dritte Winkel in Dreieck 1?', c], ['Wie groß ist der dritte Winkel in Dreieck 2?', 180 - b - d]] });
      },
      (s, r) => {
        const [a, b] = aus(r, [[[2, 3], [3, 4], [2, 5], [3, 5]], [[4, 6], [5, 8], [6, 9], [4, 7]], [[4, 6], [6, 10], [8, 12], [2, 5]]][s - 1]), k = s === 1 ? z(r, 2, 4) : s === 2 ? z(r, 3, 6) : aus(r, [1.5, 2.5, 3.5]), A = a * k, B = b * k;
        return zahl(`Zwei Rechtecke sind ähnlich: ${a} × ${b} und ${de(A)} × ?. Wie lang ist die fehlende Seite?`, B, '', 'Wievielmal so lang ist die erste Seite geworden?', `Ähnlich heißt: jede Seite mal dieselbe Zahl. Die erste Seite verrät sie: ${de(A)} : ${a} = ${de(k)}. Also auch die zweite Seite mal ${de(k)}: ${b} · ${de(k)} = ${de(B)}.`, tab(['', '1. Seite', '2. Seite'], ['alt', a, b], ['neu', de(A), '…']), { fallen: [[b + A - a, 'regel', 'Hier wurde addiert. Bei ähnlichen Figuren wird malgenommen.'], [k, 'schritt', 'So viel Mal so lang ist die Seite geworden. Jetzt fehlt noch die zweite Seite.']], schritte: [[`Wie viel ist ${de(A)} : ${a}?`, k], [`Wie viel ist ${b} · ${de(k)}?`, B]] });
      }
    ]
  });
  Fertig('aehnlich.faktor', {
    merk: 'Streckfaktor = neue Länge geteilt durch alte Länge. Über 1 wird es größer, unter 1 kleiner.',
    clip: [
      ['Ein Foto wird zum Poster. Wievielmal so breit wird es?', { k: 'rects', plain: true, list: [{ w: 1.5, h: .9, lw: 'Foto', lh: '' }, { w: 6, h: 3.6, lw: 'Poster', lh: '' }] }],
      ['Das Foto ist 10 Zentimeter breit, das Poster 40 Zentimeter.', { k: 'rects', plain: true, list: [{ w: 1.5, h: .9, lw: '10 cm', lh: '' }, { w: 6, h: 3.6, lw: '40 cm', lh: '' }] }],
      ['10 mal welche Zahl ergibt 40? Wie rechnest du sie aus?', big('10 [· ?] = 40'), { frage: ['10 : 40', '40 : 10'], ok: 1 }],
      ['Neu durch alt: 40 durch 10 ist 4. Diese Zahl heißt Streckfaktor.', big(['40 : 10 = [4]', 'Streckfaktor 4'])],
      ['Jede Länge wird 4-mal so lang. Aus 6 Zentimetern Höhe werden 24.', { k: 'rects', plain: true, list: [{ w: 1.5, h: .9, lw: '10 cm', lh: '6 cm' }, { w: 6, h: 3.6, lw: '40 cm', lh: '24 cm' }] }],
      ['Zurück zum Foto: wieder neu durch alt. 10 durch 40 ist 0,25.', big(['10 : 40 = [0,25]', 'Streckfaktor 0,25'])],
      ['Streckfaktor über 1 vergrößert, unter 1 verkleinert.', nl(0, 5, 1, { '0.25': 'Foto', 4: 'Poster' })]
    ],
    zeig: [
      ['Eine Strecke ist 6 cm lang. Im vergrößerten Bild ist sie 15 cm lang. Wie groß ist der Streckfaktor?', zwei(2.5, '6', '', '15', '')],
      ['Der Streckfaktor sagt, mit welcher Zahl die 6 malgenommen wurde. Teile dafür neu durch alt.', big('6 [· ?] = 15')],
      ['15 : 6 = 2,5. Der Streckfaktor ist 2,5. Man schreibt kurz: k = 2,5.', big(['15 : 6 = [2,5]', 'k = 2,5'])],
      ['Probe: 6 · 2,5 = 15. Es passt. Der Streckfaktor ist 2,5.', big('6 · 2,5 = 15')]
    ],
    anders: [
      ['Denk an einen Kopierer. Bei 100 % bleibt jede Länge gleich: Aus 6 cm werden 6 cm.', big(['100 %', '6 cm → 6 cm'])],
      ['Bei 200 % wird alles doppelt so lang: Aus 6 cm werden 12 cm. Du willst aber 15 cm.', big(['200 %', '6 cm → 12 cm'])],
      ['Es fehlen noch 3 cm. Das ist eine halbe 6. Die 6 passt also zweieinhalbmal in die 15.', { k: 'model', total: '15', parts: ['6', '6', '3'] }],
      ['Du stellst 250 % ein. Als Zahl ist das 2,5. Das ist der Streckfaktor.', big('250 % = 2,5')]
    ],
    gen: [
      (s, r) => {
        const [k, a] = s === 1 ? [z(r, 2, 6), z(r, 2, 9)] : s === 2 ? aus(r, [[1.5, 4], [1.5, 6], [1.5, 10], [2.5, 4], [2.5, 6], [2.5, 8], [1.2, 5], [1.2, 10], [3.5, 2], [3.5, 4], [1.25, 8]]) : aus(r, [[.5, 8], [.5, 14], [.25, 8], [.25, 12], [.2, 10], [.2, 15], [.75, 8], [.75, 12], [.4, 10], [.4, 5], [.6, 10]]), b = rund(a * k);
        return zahl(`Eine Strecke ist ${a} cm lang, im Bild ist sie ${de(b)} cm lang. Wie groß ist der Streckfaktor?`, k, '', 'Teile die neue Länge durch die alte Länge.', `Gesucht ist die Zahl, mit der ${a} malgenommen wurde. Darum teilst du neu durch alt: ${de(b)} : ${a} = ${de(k)}. Probe: ${a} · ${de(k)} = ${de(b)}.${k < 1 ? ' Unter 1, weil das Bild kleiner ist.' : ''}`, zwei(k, `${a}`, '', de(b), ''), { fallen: [[rund(a / b, 2), 'begriff', 'Das ist der Weg zurück, vom Bild zum Original. Teile neu durch alt.'], [rund(Math.abs(b - a)), 'operation', 'Das ist der Unterschied. Beim Strecken wird malgenommen.']] });
      },
      (s, r) => {
        if (s === 1) { const k = z(r, 3, 8), a = aus(r, [10, 12, 15, 20]); return zahl(`Ein Foto ist ${a} cm breit. Als Poster ist es ${a * k} cm breit. Wievielmal so breit ist das Poster?`, k, '-mal', 'Wie oft passt das Foto nebeneinander in das Poster?', `Gesucht ist die Zahl, mit der die Breite des Fotos malgenommen wurde. Teile neu durch alt: ${a * k} : ${a} = ${k}. Probe: ${a} · ${k} = ${a * k}. Das Poster ist ${k}-mal so breit.`, zwei(k > 5 ? 5 : k, `${a}`, '', `${a * k}`, ''), { fallen: [[a * k - a, 'operation', 'Das ist der Unterschied in Zentimetern. Gefragt ist, wievielmal so breit.'], [rund(1 / k, 2), 'begriff', 'Das ist der Weg zurück, vom Poster zum Foto.']] }); }
        const [m, M] = s === 2 ? aus(r, [[10, 4], [20, 4], [8, 4], [16, 4], [25, 5], [10, 5], [20, 5], [5, 4], [5, 5], [4, 4]]) : aus(r, [[9, 3.6], [18, 3.6], [6, 4.2], [10, 4.5], [12, 4.8], [15, 4.5], [9, 4.5], [8, 3.6], [7, 4.2], [11, 4.4], [16, 4.8]]), k = rund(M * 100 / m);
        return zahl(`Ein Modellauto ist ${m} cm lang. Das echte Auto ist ${de(M)} m lang. Wievielmal so lang ist das echte Auto?`, k, '-mal', 'Rechne zuerst beide Längen in Zentimeter um.', `Vergleichen geht nur in derselben Einheit: ${de(M)} m = ${rund(M * 100)} cm. Dann neu durch alt: ${rund(M * 100)} : ${m} = ${k}. Das echte Auto ist ${k}-mal so lang.`, tab(['Modell', 'echt'], [`${m} cm`, `${de(M)} m`]), { fallen: [[rund(M / m, 2), 'einheit', 'Eine Länge steht in Metern, die andere in Zentimetern. Rechne erst um.'], [rund(M * 10 / m, 2), 'einheit', '1 m sind 100 cm. Prüfe die Umrechnung.'], [rund(m / M, 2), 'einheit', 'Teile neu durch alt und nimm beide Längen in Zentimetern.'], [M * 100 - m, 'operation', 'Das ist der Unterschied. Gefragt ist, wievielmal so lang.']], schritte: [[`Wie viele Zentimeter sind ${de(M)} m?`, rund(M * 100)], [`Wie viel ist ${rund(M * 100)} : ${m}?`, k]] });
      }
    ]
  });
  Fertig('aehnlich.seite', {
    merk: 'Erst den Streckfaktor suchen, dann die passende Seite damit malnehmen.',
    clip: [
      ['Zwei ähnliche Dreiecke, eine Seite fehlt. Wie lang ist sie?', zwei(3, '5', '4', '15', '?', .8)],
      ['Ähnlich heißt: jede Seite mal dieselbe Zahl.', tab(['', 'unten', 'rechts'], ['klein', 5, 4], ['groß', 15, '?'])],
      ['Unten wird aus 5 eine 15. Was wurde gerechnet?', zwei(3, '5', '', '15', '', .8), { frage: ['mal 3', 'plus 10'], ok: 0 }],
      ['Mal 3, denn 15 durch 5 ist 3. Plus 10 würde die Form verzerren.', big(['15 : 5 = [3]', 'Streckfaktor 3'])],
      ['Der Streckfaktor 3 gilt auch rechts: 4 mal 3 sind 12.', big('4 [· 3] = 12')],
      ['Steckt das kleine im großen Dreieck: gleiche Winkel, gleiche Rechnung.', strahl(1 / 3, '5', '4', ['15 insgesamt'], '12')],
      ['Erst Streckfaktor aus einem Paar, dann die gesuchte Seite malnehmen.', zwei(3, '5', '4', '15', '12', .8)]
    ],
    zeig: [
      ['Die beiden Dreiecke sind ähnlich. Beim großen fehlt rechts eine Länge.', zwei(1.5, '6', '4', '9', '?')],
      ['Such ein Paar, bei dem du beide Längen kennst: unten 6 und 9. Teile neu durch alt.', tab(['', 'unten', 'rechts'], ['klein', 6, 4], ['groß', 9, '?'])],
      ['9 : 6 = 1,5. Der Streckfaktor ist 1,5. Er gilt für jede Seite.', big('9 : 6 = [1,5]')],
      ['Nimm die passende Seite mal 1,5: 4 · 1,5 = 6. Die fehlende Seite ist 6 lang.', zwei(1.5, '6', '4', '9', '6')]
    ],
    anders: [
      ['Zwei ähnliche Dreiecke: Das kleine ist 4 breit und 3 hoch. Das große ist 10 breit. Wie hoch ist es?', zwei(2.5, '4', '3', '10', '?', .75)],
      ['Schau nur in das kleine Dreieck: Die Höhe ist drei Viertel der Breite.', { k: 'bars', rows: [[3, 4]] }],
      ['Ähnliche Figuren haben dieselbe Form. Auch im großen ist die Höhe drei Viertel der Breite.', { k: 'model', total: '10', parts: ['2,5', '2,5', '2,5', '2,5'] }],
      ['Ein Viertel von 10 ist 2,5. Drei Viertel sind 7,5. Das große Dreieck ist 7,5 hoch.', recht(4, 3, { a: '10', b: '7,5' })]
    ],
    gen: [
      (s, r) => {
        const k = s === 1 ? z(r, 2, 4) : aus(r, s === 2 ? [1.5, 2.5, 3.5] : [1.5, 2, 2.5, 3]); let a, b; do { a = z(r, 2, 6) * (s > 1 ? 2 : 1); b = z(r, 2, 8) * (s > 1 ? 2 : 1); } while (a === b || b > 1.6 * a || b < .4 * a); const A = a * k, B = b * k, q = b / a;
        if (s < 3) return zahl(`Die Dreiecke sind ähnlich. Aus ${a} cm werden ${de(A)} cm. Was wird aus ${b} cm?`, B, 'cm', 'Mit welcher Zahl wurde die erste Seite malgenommen?', `Ähnlich heißt: Jede Seite wird mit derselben Zahl malgenommen. Das ist der Streckfaktor: ${de(A)} : ${a} = ${de(k)}. Er gilt auch für die andere Seite: ${b} · ${de(k)} = ${de(B)} cm.`, zwei(k, `${a}`, `${b}`, de(A), '?', q), { fallen: [[b + A - a, 'operation', 'Hier wurde addiert. Beim Strecken wird malgenommen.'], [k, 'schritt', 'Das ist der Streckfaktor. Jetzt fehlt noch die gesuchte Seite.'], [rund(b / k, 2), 'operation', 'Hier wurde geteilt. Die Seite wird aber länger.']], schritte: [[`Wie groß ist der Streckfaktor? Rechne ${de(A)} : ${a}.`, k], [`Wie viel ist ${b} · ${de(k)}?`, B]] });
        return zahl(`Die Dreiecke sind ähnlich. Das große hat unten ${de(A)} cm und rechts ${de(B)} cm. Das kleine hat unten ${a} cm. Und rechts?`, b, 'cm', 'Wievielmal so groß ist das große Dreieck? Rechne dann rückwärts.', `Streckfaktor vom kleinen zum großen Dreieck: ${de(A)} : ${a} = ${de(k)}. Gesucht ist eine Seite im kleinen. Darum gehst du rückwärts und teilst: ${de(B)} : ${de(k)} = ${b} cm.`, zwei(k, `${a}`, '?', de(A), de(B), q), { fallen: [[rund(B * k, 2), 'operation', 'Hier wurde malgenommen. Die gesuchte Seite gehört aber zum kleinen Dreieck.'], ...(B - A + a > 0 ? [[rund(B - A + a), 'operation', 'Hier wurde abgezogen. Zwischen klein und groß wird malgenommen oder geteilt.']] : []), [k, 'schritt', 'Das ist der Streckfaktor. Jetzt fehlt noch die gesuchte Seite.']], schritte: [[`Wie groß ist der Streckfaktor? Rechne ${de(A)} : ${a}.`, k], [`Wie viel ist ${de(B)} : ${de(k)}?`, b]] });
      },
      (s, r) => {
        const k = s === 1 ? z(r, 2, 4) : aus(r, s === 2 ? [1.5, 2.5, 3.5, 3] : [1.5, 2.5, 2, 3]); let a, h; do { a = 2 * z(r, 2, 6); h = 2 * z(r, 1, 5) + (s === 1 ? 1 : 0); } while (h > a || h < .3 * a); const A = a * k, H = h * k, rest = A - a;
        const f = [[h + rest, 'operation', 'Hier wurde addiert. Die Dreiecke sind ähnlich, also wird malgenommen.'], [k, 'schritt', 'Das ist der Streckfaktor. Jetzt fehlt noch die Strecke.']];
        if (s < 3) return zahl('Das kleine Dreieck steckt im großen. Die senkrechten Strecken sind parallel. Wie lang ist die große?', H, '', `Vergleiche die unteren Strecken: Wievielmal so lang ist ${de(A)} wie ${a}?`, `Die parallelen Strecken machen gleiche Winkel. Darum sind die Dreiecke ähnlich. Streckfaktor unten: ${de(A)} : ${a} = ${de(k)}. Er gilt auch senkrecht: ${h} · ${de(k)} = ${de(H)}.`, strahl(1 / k, `${a}`, `${h}`, [`${de(A)} insgesamt`], '?'), { fallen: f, schritte: [[`Wie viel ist ${de(A)} : ${a}?`, k], [`Wie viel ist ${h} · ${de(k)}?`, H]] });
        return zahl('Das kleine Dreieck steckt im großen. Die senkrechten Strecken sind parallel. Wie lang ist die große?', H, '', 'Wie lang ist die untere Strecke insgesamt, von der Spitze aus?', `Das große Dreieck beginnt auch an der Spitze. Unten ist es ${a} + ${de(rest)} = ${de(A)} lang. Streckfaktor: ${de(A)} : ${a} = ${de(k)}. Er gilt auch senkrecht: ${h} · ${de(k)} = ${de(H)}.`, strahl(1 / k, `${a}`, `${h}`, [de(rest), 'rest'], '?'), { fallen: [[rund(h * rest / a, 2), 'ablesen', `Die ${de(rest)} ist erst das hintere Stück. Miss von der Spitze bis zum Ende.`], ...f], schritte: [['Wie lang ist die untere Strecke insgesamt?', A], [`Wie viel ist ${de(A)} : ${a}?`, k], [`Wie viel ist ${h} · ${de(k)}?`, H]] });
      }
    ]
  });
  Fertig('aehnlich.flaeche', {
    merk: 'Seiten mal k, Fläche mal k · k. Die Figur wächst in zwei Richtungen.',
    clip: [
      ['Doppelt so breit, doppelt so hoch. Doppelt so viel Platz?', dial('skal', { w: 2, h: 2 }, 1)],
      ['Schau genau hin, wie das Quadrat wächst.', dial('skal', { w: 2, h: 2 }, 1, 2)],
      ['Wie oft passt das kleine in das große?', dial('skal', { w: 2, h: 2, min: 2, max: 2 }, 2), { frage: ['2-mal', '4-mal'], ok: 1 }],
      ['Viermal! 2 nebeneinander und 2 übereinander.', big('2 · 2 = [4]')],
      ['Dreimal so lang: 3 nebeneinander, 3 übereinander. Also 9-mal so groß.', dial('skal', { w: 2, h: 2 }, 2, 3)],
      ['Zwei Richtungen wachsen. Beim Streckfaktor k wird die Fläche k mal k so groß.', big(['Seiten · k', 'Fläche · k · k'])],
      ['Streckfaktor 3: Ein Foto mit 5 Quadratzentimetern wird 9 mal 5, also 45 groß.', big(['5 cm² [· 9]', '= 45 cm²'])]
    ],
    zeig: [
      ['Ein Rechteck ist 6 cm² groß. Jede Seite wird 3-mal so lang. Wie groß ist es dann?', dial('skal', { w: 3, h: 2 }, 1)],
      ['Es wird 3-mal so breit und 3-mal so hoch. Das kleine Rechteck passt 3 · 3 = 9-mal hinein.', dial('skal', { w: 3, h: 2 }, 3)],
      ['Streckfaktor 3 heißt für die Fläche: mal 3 · 3, also mal 9.', big('3 · 3 = [9]')],
      ['6 · 9 = 54. Das neue Rechteck ist 54 cm² groß.', big(['6 cm² · 9', '= [54 cm²]'])]
    ],
    anders: [
      ['Rechne es an einem Rechteck nach: 4 cm breit und 2 cm hoch. Die Fläche ist 4 · 2 = 8 cm².', kacheln(4, 2, '4 cm', '2 cm')],
      ['Jede Seite wird 3-mal so lang: 12 cm breit und 6 cm hoch. Die Fläche ist 12 · 6 = 72 cm².', { k: 'rects', plain: true, list: [{ w: 6, h: 3, lw: '12 cm', lh: '6 cm', mid: '72 cm²' }] }],
      ['72 : 8 = 9. Die Fläche ist 9-mal so groß, nicht 3-mal. Jede Seite bringt ihre eigene 3 mit.', big(['(4 · 3) · (2 · 3)', '= 8 · [3 · 3]'])]
    ],
    gen: [
      (s, r) => {
        const k = s === 1 ? z(r, 2, 4) : s === 2 ? z(r, 5, 8) : aus(r, [1.5, 2.5, .5, 3.5, 1.2]), A = s === 3 ? 4 * z(r, 2, 8) : z(r, 3, 12), Q = rund(k * k), E = rund(A * Q);
        return zahl(`Eine Figur ist ${A} cm² groß. Jede Seite wird ${de(k)}-mal so lang. Wie groß ist die Fläche dann?`, E, 'cm²', 'Die Figur wird breiter und höher. Beides ändert die Fläche.', `Die Figur wird ${de(k)}-mal so breit und ${de(k)}-mal so hoch. Beide Richtungen zählen: ${de(k)} · ${de(k)} = ${de(Q)}. Die Fläche wird ${de(Q)}-mal so groß: ${A} · ${de(Q)} = ${de(E)} cm².`, k <= 4 ? quadrate(k, `${A} cm²`) : big(`Seiten · ${de(k)}`), { fallen: [[rund(A * k), 'formel', 'So wächst die Figur nur in eine Richtung. Sie wird aber breiter und höher.'], [rund(A * 2 * k), 'rechnen', 'Hier wurde der Streckfaktor verdoppelt. Er wird aber mit sich selbst malgenommen.'], [Q, 'schritt', 'So viel Mal so groß wird die Fläche. Jetzt fehlt noch das Ergebnis.']], schritte: [[`Wievielmal so groß wird die Fläche? Rechne ${de(k)} · ${de(k)}.`, Q], [`Wie groß ist die Fläche dann? Rechne ${A} · ${de(Q)}.`, E]] });
      },
      (s, r) => {
        const k = z(r, 2, [7, 7, 6][s - 1]);
        if (s === 1) return zahl(`Die Fläche ${aus(r, ['eines Fotos', 'eines Logos'])} ist ${k * k}-mal so groß geworden. Die Form bleibt gleich. Wievielmal so lang ist jede Seite?`, k, '-mal', 'Die Fläche wächst mit k · k. Welche Zahl mal sich selbst passt hier?', `Die Fläche wächst in zwei Richtungen, also mit Faktor mal Faktor. Gesucht ist die Zahl, die mal sich selbst ${k * k} ergibt: ${k} · ${k} = ${k * k}. Jede Seite ist ${k}-mal so lang.`, reihe('Seiten · ?', `Fläche · ${k * k}`), { fallen: [[k * k, 'begriff', 'So wächst die Fläche. Die Seiten wachsen weniger stark.'], [k * k / 2, 'operation', 'Halbieren hilft hier nicht. Welche Zahl mal sich selbst passt?']] });
        if (s === 2) { const A = z(r, 2, 9); return zahl(`Eine Fläche wächst von ${A} cm² auf ${A * k * k} cm². Die Form bleibt gleich. Wievielmal so lang ist jede Seite?`, k, '-mal', 'Wievielmal so groß ist die Fläche? Denk dann an beide Richtungen.', `Die Fläche ist ${A * k * k} : ${A} = ${k * k}-mal so groß. Sie wächst in zwei Richtungen, also mit Faktor mal Faktor: ${k} · ${k} = ${k * k}. Jede Seite ist ${k}-mal so lang.`, reihe(`${A} cm²`, '→', `${A * k * k} cm²`), { fallen: [[k * k, 'schritt', 'So viel Mal so groß ist die Fläche. Gefragt ist die Seitenlänge.'], [k * k / 2, 'operation', 'Halbieren hilft hier nicht. Welche Zahl mal sich selbst passt?']], schritte: [[`Wie viel ist ${A * k * k} : ${A}?`, k * k], [`Welche Zahl mal sich selbst ergibt ${k * k}?`, k]] }); }
        const w = r() < .5 ? 'Würfel' : 'Quader'; return zahl(`Bei einem ${w} wird jede Kante ${k}-mal so lang. Wievielmal so groß wird sein Volumen?`, k ** 3, '-mal', `Der ${w} wächst in drei Richtungen: Länge, Breite und Höhe.`, `Der ${w} wird ${k}-mal so lang, ${k}-mal so breit und ${k}-mal so hoch. Jede Richtung bringt ihren Faktor mit: ${k} · ${k} · ${k} = ${k ** 3}. Das Volumen wird ${k ** 3}-mal so groß.`, w === 'Würfel' ? { k: 'solid', s: 'quader', a: k, b: k, c: k, grid: true } : { k: 'solid', s: 'quader', a: 3, b: 2, c: 2 }, { fallen: [[k * k, 'schritt', `So wächst eine Seitenfläche. Der ${w} wächst auch noch in die Höhe.`], [3 * k, 'rechnen', 'Hier wurde mal 3 gerechnet. Es sind aber drei gleiche Faktoren.'], [k, 'begriff', 'So wachsen die Kanten. Das Volumen wächst stärker.']], schritte: [[`Wie viel ist ${k} · ${k}?`, k * k], [`Wie viel ist das noch einmal mal ${k}?`, k ** 3]] });
      }
    ]
  });
  Fertig('aehnlich.hoehe', {
    merk: 'Gleiche Sonne, ähnliche Dreiecke: Ist der Schatten 3-mal so lang, ist die Höhe 3-mal so groß.',
    clip: [
      ['Wie hoch ist der Baum? Ohne hochzuklettern!', dial('schatten', {}, 1)],
      ['Stell einen 2-Meter-Stab so auf, dass die Schatten zusammen enden.', dial('schatten', {}, 1, 4)],
      ['Die Sonne scheint auf beide gleich schräg: zwei ähnliche Dreiecke.', strahl(1 / 3, 'Stab', '', ['Baum'], '')],
      ['Der Stab wirft 4 Meter Schatten, der Baum 12 Meter.', tab(['', 'Stab', 'Baum'], ['Schatten', '4 m', '12 m'], ['Höhe', '2 m', L])],
      ['Der Baumschatten ist 3-mal so lang. Wie hoch ist der Baum?', big('12 : 4 = [3]'), { frage: ['6 m', '10 m'], ok: 0 }],
      ['6 Meter. Im ähnlichen Dreieck ist auch die Höhe 3-mal so lang.', big('3 · 2 m = [6 m]')],
      ['Schatten vergleichen, dann die Höhe mit demselben Faktor malnehmen.', strahl(1 / 3, '4 m', '2', ['12 m insgesamt'], '6 m')]
    ],
    zeig: [
      ['Ein 1,5 m hoher Stab wirft 2 m Schatten. Ein Turm wirft zur selben Zeit 20 m Schatten. Wie hoch ist er?', tab(['', 'Stab', 'Turm'], ['Schatten', '2 m', '20 m'], ['Höhe', '1,5 m', L])],
      ['Die Sonne scheint auf beide gleich schräg. Darum sind die Dreiecke ähnlich.', strahl(.3, 'Stab', '', ['Turm'], '')],
      ['Vergleiche die Schatten: 20 : 2 = 10. Der Turmschatten ist 10-mal so lang.', big('20 : 2 = [10]')],
      ['Dann ist der Turm auch 10-mal so hoch: 10 · 1,5 m = 15 m.', big(['10 · 1,5 m', '= [15 m]'])]
    ],
    anders: [
      ['Miss zuerst dich selbst. Du bist 1,50 m groß, dein Schatten ist 3 m lang.', recht(3, 1.5, { a: '3 m', b: '1,5 m' })],
      ['Dein Schatten ist doppelt so lang wie du. Zur selben Zeit gilt das für alles, was senkrecht steht.', big('Schatten = 2 · Höhe')],
      ['Der Baumschatten ist 12 m lang. Der Baum ist also halb so hoch: 6 m.', recht(12, 6, { a: '12 m', b: '6 m' })]
    ],
    gen: [
      (s, r) => {
        const [h, d, k] = s === 1 ? [z(r, 1, 3), z(r, 2, 5), z(r, 3, 7)] : s === 2 ? [aus(r, [1.5, 2.5, 1.2, 1.8]), z(r, 2, 4), z(r, 4, 10)] : [aus(r, [1.6, 1.8, 1.4, 1.2]), 2, aus(r, [7.5, 12.5, 4.5, 6.5, 8.5])], D = d * k, H = rund(h * k), was = aus(r, s === 1 ? ['Baum', 'Mast'] : ['Turm', 'Baum']), n = s === 3 ? `Jemand ist ${de(h, 2)} m groß und wirft ${d} m Schatten.` : `Ein ${de(h)} m hoher Stab wirft ${d} m Schatten.`;
        return zahl(`${n} Ein ${was} wirft zur selben Zeit ${de(D)} m Schatten. Wie hoch ist der ${was}?`, H, 'm', 'Wievielmal so lang ist der große Schatten?', `Die Sonne scheint auf beide gleich schräg: ähnliche Dreiecke. Der Schatten ist ${de(D)} : ${d} = ${de(k)}-mal so lang. Dann ist auch die Höhe ${de(k)}-mal so groß: ${de(k)} · ${de(h)} m = ${de(H)} m.`, tab(['', s === 3 ? 'Mensch' : 'Stab', was], ['Schatten', `${d} m`, `${de(D)} m`], ['Höhe', `${de(h)} m`, L]), { fallen: [[k, 'schritt', 'So viel Mal so lang ist der Schatten. Jetzt fehlt noch die Höhe.'], [rund(h + D - d), 'operation', 'Hier wurde addiert. Bei ähnlichen Dreiecken wird malgenommen.'], [rund(D * d / h, 2), 'formel', 'Schatten und Höhe sind vertauscht. Vergleiche Schatten mit Schatten.'], [D, 'begriff', 'So lang ist der Schatten. Gefragt ist die Höhe.']], schritte: [[`Wie viel ist ${de(D)} : ${d}?`, k], [`Wie viel ist ${de(k)} · ${de(h)}?`, H]] });
      },
      (s, r) => {
        const h = s === 1 ? z(r, 1, 3) : s === 2 ? aus(r, [1.5, 2, 2.5]) : 2, d = z(r, Math.max(2, Math.ceil(h)), 5), k = s === 3 ? aus(r, [2.5, 3, 3.5, 4]) : z(r, 3, 6), D = d * k, H = rund(h * k), p = 1 / k;
        if (s < 3) return zahl(`Die Schatten von Stab und Baum enden am selben Punkt. Der Stab ist ${de(h)} m hoch. Wie hoch ist der Baum?`, H, 'm', 'Vergleiche die Abstände bis zum gemeinsamen Schattenende.', `Ein Sonnenstrahl streift beide Spitzen: ähnliche Dreiecke. Der Baum steht ${D} : ${d} = ${k}-mal so weit vom Schattenende weg. Also ist er auch ${k}-mal so hoch: ${k} · ${de(h)} m = ${de(H)} m.`, strahl(p, `${d} m`, de(h), [`${D} m insgesamt`], '?'), { fallen: [[k, 'schritt', 'So viel Mal so weit steht der Baum weg. Jetzt fehlt noch die Höhe.'], [rund(h + D - d), 'operation', 'Hier wurde addiert. Bei ähnlichen Dreiecken wird malgenommen.']], schritte: [[`Wie viel ist ${D} : ${d}?`, k], [`Wie viel ist ${k} · ${de(h)}?`, H]] });
        return zahl(`Ein ${h} m hoher Stab steht ${d} m vor dem Schattenende, der Baum ${de(D - d)} m hinter dem Stab. Wie hoch ist der Baum?`, H, 'm', 'Wie weit ist der Baum vom Schattenende weg?', `Miss vom Schattenende aus: Der Baum ist ${d} + ${de(D - d)} = ${de(D)} m weg. Das ist ${de(D)} : ${d} = ${de(k)}-mal so weit wie der Stab. Also ist er auch ${de(k)}-mal so hoch: ${de(k)} · ${h} m = ${de(H)} m.`, strahl(p, `${d} m`, `${h}`, [`${de(D - d)} m`, 'rest'], '?'), { fallen: [[rund(h * (D - d) / d, 2), 'ablesen', 'Du hast ab dem Stab gemessen. Miss vom Schattenende bis zum Baum.'], [k, 'schritt', 'So viel Mal so weit steht der Baum weg. Jetzt fehlt noch die Höhe.'], [rund(h + D - d), 'operation', 'Hier wurde addiert. Bei ähnlichen Dreiecken wird malgenommen.']], schritte: [['Wie weit ist der Baum vom Schattenende weg?', D], [`Wie viel ist ${de(D)} : ${d}?`, k], [`Wie viel ist ${de(k)} · ${h}?`, H]] });
      }
    ]
  });

  // ---------- Parabeln ----------
  const mz = (n, v = '') => `${n < 0 ? '−' : '+'} ${Math.abs(n) === 1 && v ? '' : de(Math.abs(n), 4)}${v}`;
  /** ax² + bx + c als Text */
  const poly = (a, b, c) => `${a === 1 ? '' : a === -1 ? '−' : mi(a)}x²${b ? ' ' + mz(b, 'x') : ''}${c ? ' ' + mz(c) : ''}`;
  /** (x − d) als Text */
  const kla = d => d ? `(x ${mz(-d)})` : 'x';
  const sp = (a, d, e) => EQ.par({ a, d, e }).replace(/(\d) · x²/, '$1x²'), pt = (x, y) => `(${mi(x)} | ${mi(y)})`;
  const V0 = { sign: true };
  Fertig('parabel.wert', {
    merk: 'Erst quadrieren, dann malnehmen, zuletzt plus oder minus.',
    clip: [
      ['Bei y = x² rechnest du x mal x. Probier x = −3!', big(['y = x²', 'x = [−3]'])],
      ['Minus 3 mal minus 3: Minus mal minus ist plus. Also 9!', big(['(−3)² = (−3) · (−3)', '= [9]'])],
      ['Bei x = 3 kommt auch 9 heraus. Alle solchen Punkte bilden eine Kurve: die Parabel.', ebene([-4, 4, 0, 10, 1, 1], [par(1, 0, 0)], [[-3, 9], [3, 9]])],
      ['Neue Funktion: y = 2x². Setz x = 3 ein. Was kommt heraus?', big(['y = 2x²', '2 · 3² = ?']), { frage: ['36', '18'], ok: 1 }],
      ['Erst 3 mal 3 sind 9. Dann mal 2: 18!', big('2 · [9] = 18')],
      ['Das Quadrat gehört nur zum x, nicht zur 2.', big('2x² = 2 · x · x')],
      ['Steht noch plus 1 dahinter, kommt das zuletzt: 18 plus 1 sind 19.', big(['y = 2x² + 1', '18 + 1 = [19]'])]
    ],
    zeig: [
      ['Wie groß ist y bei x = −3, wenn y = 2x² − 5 gilt? Einsetzen heißt: Für x schreibst du die Zahl.', big(['y = 2x² − 5', 'x = [−3]'])],
      ['Setz die −3 in Klammern ein. So wird das Minus mit quadriert: 2 · (−3)² − 5.', big('2 · [(−3)]² − 5')],
      ['Zuerst das Quadrat: (−3) · (−3) = 9. Minus mal minus ist plus.', big('2 · [9] − 5')],
      ['Dann mal 2: Das sind 18. Zuletzt minus 5: Bei x = −3 ist y = 13.', big(['18 − 5 = [13]', 'y = 13'])]
    ],
    anders: [
      ['Leg eine Wertetabelle für y = x² an: Jedes x wird mit sich selbst malgenommen.', tab(['x', -2, -1, 0, 1, 2], ['y', 4, 1, 0, 1, 4])],
      ['Bei y = 2x² wird jedes Quadrat danach verdoppelt. Aus 4 wird 8.', tab(['x', -2, -1, 0, 1, 2], ['y', 8, 2, 0, 2, 8])],
      ['Bei y = 2x² + 1 kommt am Ende noch 1 dazu. Aus 8 wird 9. Die Reihenfolge: Quadrat, mal, plus.', tab(['x', -2, -1, 0, 1, 2], ['y', 9, 3, 1, 3, 9])]
    ],
    gen: [
      (s, r) => {
        const x = s === 1 ? z(r, 3, 9) : z(r, 3, 7) * (s === 2 || r() < .6 ? -1 : 1), a = s === 1 ? 1 : s === 2 ? z(r, 2, 4) : aus(r, [-1, -2, 2, 3, .5]), b = s === 3 ? aus(r, [-4, -3, -2, 2, 3, 4]) : 0, c = z(r, 1, 9) * (s > 1 && r() < .5 ? -1 : 1), Q = x * x, y = rund(a * Q + b * x + c), t = poly(a, b, c);
        const mal = `${a === 1 ? '' : a === -1 ? '−' : `${mi(a)} · `}`;
        return zahl(`y = ${t}. Wie groß ist y bei x = ${mi(x)}?`, y, '', x < 0 ? 'Setz die negative Zahl in Klammern ein. Quadriere zuerst.' : 'Setz die Zahl für x ein. Quadriere zuerst.', `${a === 1 || a === -1 ? 'Hoch 2 heißt mal sich selbst' : 'Das Quadrat gehört nur zum x'}: ${kl(x)}² = ${kl(x)} · ${kl(x)} = ${Q}${x < 0 ? ', denn minus mal minus ist plus' : ''}. ${a === 1 ? '' : a === -1 ? `Das Minus vor x² wird nicht mitquadriert: −${Q}. ` : `Dann mal ${mi(a)}: ${mi(a * Q)}. `}${b ? `Dazu ${mi(b)} · ${kl(x)} = ${mi(b * x)}. Zusammen: ${mi(a * Q)} ${mz(b * x)} ${mz(c)} = ${mi(y)}.` : `Zuletzt ${c < 0 ? 'minus' : 'plus'} ${Math.abs(c)}: ${mi(a * Q)} ${mz(c)} = ${mi(y)}.`}`, big(`y = ${t}`), { ...V0,
          fallen: [[rund(a * 2 * x + b * x + c), 'rechnen', 'Hoch 2 heißt mal sich selbst, nicht mal 2.'], ...(a !== 1 && a !== -1 ? [[rund(a * a * Q + b * x + c), 'vorrang', 'Das Quadrat gehört zum x. Die Zahl davor wird nicht mitquadriert.']] : []), ...(x < 0 ? [[rund(-a * Q + b * x + c), 'vorzeichen', 'Minus mal minus ergibt plus. Prüfe dein Quadrat.']] : []), ...(b ? [[rund(a * Q - b * x + c), 'vorzeichen', `Prüfe das Vorzeichen bei ${mi(b)} · ${kl(x)}.`]] : []), [rund(a * Q), 'schritt', 'Das ist erst der Teil mit x². Der Rest der Gleichung fehlt noch.']],
          schritte: [[`Wie viel ist ${kl(x)}²?`, Q], ...(a === 1 ? [] : [[a === -1 ? 'Davor steht ein Minus. Was wird aus dem Quadrat?' : `Wie viel ist ${mi(a)} · ${Q}?`, rund(a * Q)]]), ...(b ? [[`Wie viel ist ${mi(b)} · ${kl(x)}?`, b * x]] : []), ['Wie groß ist y insgesamt?', y]] });
      },
      (s, r) => {
        const x = z(r, 3, 5 + s) * (s > 1 && r() < .7 ? -1 : 1), a = s === 3 ? aus(r, [2, 3, -1]) : 1, c = z(r, 1, 6) * (r() < .5 ? -1 : 1), y = a * x * x + c;
        return wahl(r, `Welcher Punkt liegt auf der Parabel y = ${poly(a, 0, c)}?`, pt(x, y), [[pt(x, a * 2 * x + c), 'rechnen', 'Hier wurde mal 2 gerechnet. Hoch 2 heißt mal sich selbst.'], x < 0 ? [pt(x, -a * x * x + c), 'vorzeichen', 'Minus mal minus ergibt plus. Prüfe das Quadrat.'] : [pt(x, a * x * x - c), 'vorzeichen', 'Schau auf das Vorzeichen der letzten Zahl.']], `Setz x = ${mi(x)} ein. Kommt die zweite Zahl heraus?`, `Ein Punkt liegt auf der Parabel, wenn sein x eingesetzt genau sein y ergibt. Hier: ${a === 1 ? '' : a === -1 ? '−' : `${a} · `}${kl(x)}² ${mz(c)} = ${mi(a * x * x)} ${mz(c)} = ${mi(y)}. Das passt nur zu ${pt(x, y)}.`, big(`y = ${poly(a, 0, c)}`));
      }
    ]
  });
  Fertig('parabel.scheitel', {
    merk: 'Scheitel ablesen: x macht die Klammer 0, y ist die Zahl dahinter.',
    clip: [
      ['Diese Parabel hat einen tiefsten Punkt: den Scheitel.', ebene([-2, 6, -1, 7], [par(1, 2, 1)], [[2, 1, 'S']])],
      ['Du findest ihn ohne Zeichnen, aus der Gleichung.', big('y = (x − 2)² + 1')],
      ['Ein Quadrat wird nie negativ. Am kleinsten ist es, wenn es 0 ist.', big(['(x − 2)²', 'am kleinsten: [0]'])],
      ['Für welches x ist die Klammer 0?', big('x − 2 = 0'), { frage: ['x = 2', 'x = −2'], ok: 0 }],
      ['Bei x = 2, denn 2 minus 2 ist 0. Dann bleibt y = 0 plus 1, also 1.', big(['(2 − 2)² + 1', '= 0 + 1 = [1]'])],
      ['Der Scheitel ist der Punkt (2 | 1). Tiefer geht es nicht.', ebene([-2, 6, -1, 7], [par(1, 2, 1)], [[1, 2], [2, 1, 'S'], [3, 2]])],
      ['Neue Gleichung: (x + 3)² − 2. Die Klammer ist 0 bei x = −3.', big(['y = (x + 3)² − 2', '−3 + 3 = [0]'])],
      ['Dahinter steht −2. Scheitel: S(−3 | −2).', big(['y = (x + 3)² − 2', 'S(−3 | −2)'])]
    ],
    zeig: [
      ['Wo liegt der Scheitel von y = (x + 4)² − 3? Der Scheitel ist der tiefste Punkt der Parabel.', big('y = (x + 4)² − 3')],
      ['Das Quadrat ist nie negativ. Am kleinsten ist es bei 0. Wann ist x + 4 = 0? Bei x = −4.', big('−4 + 4 = [0]')],
      ['Setz x = −4 ein: y = 0 − 3 = −3. Kleiner kann y nicht werden.', big('0² − 3 = [−3]')],
      ['Der Scheitel ist S(−4 | −3).', ebene([-8, 0, -4, 4], [par(1, -4, -3)], [[-4, -3, 'S']])]
    ],
    anders: [
      ['Such den tiefsten Punkt von y = (x − 2)² + 1 mit einer Tabelle. Setz der Reihe nach Zahlen ein.', tab(['x', 0, 1, 2, 3, 4], ['y', 5, 2, 1, 2, 5])],
      ['Die Werte fallen bis 1 und steigen dann wieder. Der kleinste Wert steht bei x = 2.', tab(['x', 1, 2, 3], ['y', 2, 1, 2])],
      ['Links und rechts davon stehen dieselben Zahlen. Die Mitte ist der Scheitel S(2 | 1).', ebene([-1, 5, 0, 6], [par(1, 2, 1)], [[1, 2], [2, 1, 'S'], [3, 2]])]
    ],
    gen: [
      (s, r) => {
        const a = s === 1 ? 1 : s === 2 ? aus(r, [1, 2, 3, -1]) : aus(r, [-2, .5, -.5, 4, -3]); let d = z(r, 1, 7) * (r() < .5 ? -1 : 1), e = z(r, 1, 8) * (s > 1 && r() < .5 ? -1 : 1); if (Math.abs(d) === Math.abs(e)) e += e > 0 ? 1 : -1; const nx = r() < .65, t = sp(a, d, e);
        const why = `Das Quadrat ist nie negativ. Am kleinsten ist es 0. Genau dort liegt der Scheitel: bei x = ${mi(d)}, denn ${d < 0 ? `${mi(d)} + ${-d}` : `${d} − ${d}`} = 0. Dann bleibt nur die Zahl dahinter: y = ${mi(e)}. Scheitel: ${pt(d, e)}.`;
        return nx ? zahl(`${t}. Wie heißt die x-Koordinate des Scheitels?`, d, '', 'Für welches x wird die Klammer 0?', why, big(t), { ...V0, fallen: [[-d, 'vorzeichen', 'Setz deine Zahl ein. Wird die Klammer dann wirklich 0?'], [e, 'begriff', 'Das ist die y-Koordinate. Gesucht ist x.'], ...(a !== 1 ? [[a, 'begriff', 'Diese Zahl macht die Parabel schmal oder weit. Der Scheitel steckt in der Klammer.']] : [])] })
          : zahl(`${t}. Wie heißt die y-Koordinate des Scheitels?`, e, '', 'Am Scheitel ist die Klammer 0. Was bleibt dann übrig?', why, big(t), { ...V0, fallen: [[-e, 'vorzeichen', 'Die Zahl hinter der Klammer behält ihr Vorzeichen.'], [d, 'begriff', 'Das ist die x-Koordinate. Gesucht ist y.'], [-d, 'begriff', 'Diese Zahl steht in der Klammer. Sie gehört zu x.']] });
      },
      (s, r) => {
        const a = s === 1 ? 1 : aus(r, s === 2 ? [1, -1, 2] : [-1, 2, .5, -.5, -2]), d = z(r, 1, 3) * (r() < .5 ? -1 : 1), e = z(r, 1, 2) * (r() < .5 ? -1 : 1), f = s === 3 ? [[EQ.par({ a: -a, d, e }), 'vorzeichen', 'Schau, wohin die Parabel offen ist: nach oben oder nach unten.']] : [[EQ.par({ a, d, e: -e }), 'vorzeichen', 'Lies die Höhe des Scheitels noch einmal ab.']];
        return wahl(r, 'Welche Gleichung gehört zu dieser Parabel?', EQ.par({ a, d, e }), [[EQ.par({ a, d: -d, e }), 'vorzeichen', 'Setz das x vom Scheitel ein. Die Klammer muss dann 0 werden.'], ...f], 'Lies zuerst den Scheitel ab. Bei seinem x ist die Klammer 0.', `Lies den Scheitel ab: ${pt(d, e)}. Bei x = ${mi(d)} muss die Klammer 0 sein. Das schafft nur ${kla(d)}. Dahinter steht die Höhe ${mi(e)}.${s < 3 ? '' : a > 0 ? ' Nach oben offen: kein Minus davor.' : ' Nach unten offen: Minus davor.'}`, ebene([-5, 5, -5, 5], [par(a, d, e)]));
      }
    ]
  });
  const M4 = [-4, 4, -1, 6], U4 = [-4, 4, -6, 1];
  Fertig('parabel.form', {
    merk: 'a über 1: schmal. a zwischen 0 und 1: weit. Minus davor: nach unten offen.',
    clip: [
      ['Schmal, weit oder umgedreht: Was macht die Zahl vor x²?', ebene([-4, 4, -5, 5], [par(3, 0, 0, 'pink'), par(.5, 0, 0, 'green'), par(-1, 0, 0)])],
      ['Bei y = x² hat x = 1 die Höhe 1 und x = 2 die Höhe 4.', ebene(M4, [par(1, 0, 0)], [[0, 0, 'S'], [1, 1], [2, 4]])],
      ['Bei y = 3x² wird jede Höhe verdreifacht: schmal.', ebene(M4, [{ ...par(1, 0, 0, 'gelb'), dash: true }, par(3, 0, 0)], [[1, 3]])],
      ['Bei y = 0,5x² wird jede Höhe halbiert: weit.', ebene(M4, [{ ...par(1, 0, 0, 'gelb'), dash: true }, par(.5, 0, 0)], [[1, .5], [2, 2]])],
      ['Bei y = −x² bekommt jede Höhe ein Minus. Was passiert?', big(['y = −x²', '1 → −1', '4 → −4']), { frage: ['wird ganz flach', 'öffnet nach unten'], ok: 1 }],
      ['Nach unten offen: Aus 4 wird −4. Der Scheitel S liegt jetzt oben.', ebene(U4, [par(-1, 0, 0)], [[0, 0, 'S'], [1, -1], [2, -4]])],
      ['Die Zahl vor x² heißt a. Ein Schritt rechts vom Scheitel geht es a hoch.', ebene(M4, [par(2, 0, 0)], [[0, 0, 'S'], [1, 2, 'a = 2']])]
    ],
    zeig: [
      ['Diese Parabel gehört zu y = a · x². Wie groß ist a?', ebene([-3, 3, -1, 9], [par(2, 0, 0)], [[0, 0, 'S']])],
      ['Bei x = 1 ist y = a · 1² = a. Geh also vom Scheitel einen Schritt nach rechts.', ebene([-3, 3, -1, 9], [par(2, 0, 0)], [[0, 0, 'S'], [1, 0]])],
      ['Von dort geht es 2 nach oben bis zur Kurve. Ginge es nach unten, wäre a negativ.', ebene([-3, 3, -1, 9], [par(2, 0, 0)], [[0, 0, 'S'], [1, 2]])],
      ['Also ist a = 2. Die Parabel gehört zu y = 2x². Probe: Bei x = 2 ist y = 2 · 4 = 8.', ebene([-3, 3, -1, 9], [par(2, 0, 0)], [[1, 2], [2, 8]])]
    ],
    anders: [
      ['Denk an Gefäße. Ein Sektglas ist schmal: Dazu passt ein großes a, zum Beispiel 3.', ebene(M4, [par(3, 0, 0)])],
      ['Eine Schüssel ist weit: Dazu passt ein a zwischen 0 und 1, zum Beispiel 0,3.', ebene(M4, [par(.3, 0, 0)])],
      ['Stülpst du die Schüssel um, wird sie ein Hügel: Dazu passt ein negatives a, zum Beispiel −0,3.', ebene(U4, [par(-.3, 0, 0)])]
    ],
    gen: [
      (s, r) => {
        const a = s === 1 ? z(r, 1, 4) : s === 2 ? aus(r, [-1, -2, -3, 2, 3]) : aus(r, [.5, -.5, -2, 2, -1]), h = Math.abs(a) < 1, d = s === 1 ? 0 : z(r, -2, 1), e = s === 1 ? z(r, 0, 2) : a > 0 ? z(r, -2, 1) : z(r, -1, 2), n = h ? 2 : 1, x = d + n, y = e + a * n * n;
        const win = a > 0 ? [-4, 4, Math.min(-1, e - 1), Math.max(5, y + 1)] : [-4, 4, Math.min(-5, y - 1), Math.max(1, e + 1)];
        const form = EQ.par({ a: 1, d, e }).replace('y = ', '');
        return zahl(`Die Parabel gehört zu y = a · ${form}. Wie groß ist a?`, a, '', h ? 'Geh vom Scheitel zum anderen Punkt. Wie weit geht es hoch oder runter? Teile das durch das Quadrat der Schritte.' : 'Geh vom Scheitel einen Schritt nach rechts. Wie weit geht es hoch oder runter?', h ? `Zwei Schritte rechts vom Scheitel ist das Quadrat 2² = 4. Bis dorthin ändert sich die Höhe um a · 4. Es geht ${de(Math.abs(a * 4))} ${a > 0 ? 'hoch' : `runter, das ist ${mi(a * 4)}`}. Also ist a = ${mi(a * 4)} : 4 = ${mi(a)}.` : `Einen Schritt rechts vom Scheitel ist das Quadrat 1² = 1. Bis dorthin ändert sich die Höhe um a · 1, also um a. Es geht ${Math.abs(a)} ${a > 0 ? `hoch. Also ist a = ${a}.` : `runter. Runter heißt minus: a = ${mi(a)}.`}`, ebene(win, [par(a, d, e)], [[d, e], [x, y]]), { ...V0, fallen: [[-a, 'vorzeichen', a > 0 ? 'Die Parabel ist nach oben offen. Was heißt das für das Vorzeichen?' : 'Die Parabel ist nach unten offen. Was heißt das für das Vorzeichen?'], ...(h ? [[a * 4, 'ablesen', 'Du bist zwei Schritte nach rechts gegangen. Teile die Höhe noch durch 2².'], [a * 2, 'rechnen', 'Bei zwei Schritten teilst du durch 2 · 2, nicht durch 2.']] : []), [y, 'ablesen', 'Das ist die Höhe des Punkts. Zähle ab dem Scheitel.']] });
      },
      (s, r) => {
        const L0 = [[.5, 1, 3], [.25, 2, 4], [.5, 2, 5], [1, 2, 3], [.2, 1, 2], [.5, 2, 4], [.25, 1, 3], [.2, .5, 2], [.5, 1.5, 3], [1, 3, 5]], [x, y, w] = aus(r, L0), vz = () => s === 1 ? 1 : r() < .5 ? -1 : 1, t = v => EQ.par({ a: v, d: s === 3 ? z(r, -3, 3) : 0, e: s === 1 ? 0 : z(r, -4, 4) }), eng = r() < .5, L1 = [x, y, w].map(v => { const q = v * vz(); return [v, q, t(q)]; }), ok = eng ? L1[2] : L1[0];
        return wahl(r, `Welche Parabel ist am ${eng ? 'schmalsten' : 'weitesten'}?`, ok[2], L1.filter(v => v !== ok).map(v => [v[2], v[1] < 0 || ok[1] < 0 ? 'regel' : 'begriff', v[1] < 0 || ok[1] < 0 ? 'Das Minus klappt die Parabel um. Für die Breite zählt die Zahl ohne Vorzeichen.' : `Vergleiche die Zahlen vor x². Eine ${eng ? 'große' : 'kleine'} Zahl macht die Parabel ${eng ? 'schmal' : 'weit'}.`]), 'Schau auf die Zahl vor dem Quadrat. Das Vorzeichen spielt für die Breite keine Rolle.', `Vom Scheitel aus wird jede Höhe mit der Zahl vor dem Quadrat malgenommen. ${eng ? 'Groß heißt steil, also schmal' : 'Klein heißt flach, also weit'}. ${L1.some(v => v[1] < 0) ? 'Ohne Vorzeichen' : 'Die Zahlen'}: ${[x, y, w].map(v => de(v)).join('; ')}.${[x, y, w].includes(1) ? ' Steht keine Zahl davor, ist es 1.' : ''} ${eng ? `Am größten ist ${de(w)}.` : `Am kleinsten ist ${de(x)}.`}`, ebene(M4, [par(.3, 0, 0, 'green'), par(3, 0, 0, 'pink')]));
      }
    ]
  });
  Fertig('parabel.nullform', {
    merk: 'Setz jede Klammer auf 0: Das sind die Nullstellen. Der Scheitel liegt genau in der Mitte.',
    clip: [
      ['Wo trifft die Parabel die x-Achse? Die Gleichung verrät es.', big(['y =', '(x − 1) · (x − 5)'])],
      ['Auf der x-Achse ist y = 0. Diese Stellen heißen Nullstellen.', ebene([-1, 7, -5, 5], [par(1, 3, -4)])],
      ['Ein Produkt ist 0, wenn ein Faktor 0 ist. Wann ist x − 5 gleich 0?', big(['(x − 1) · [(x − 5)]', '= 0']), { frage: ['x = 5', 'x = −5'], ok: 0 }],
      ['Bei x = 5, denn 5 minus 5 ist 0. Die andere Klammer ist 0 bei x = 1.', big(['5 − 5 = [0]', '1 − 1 = [0]'])],
      ['Die Nullstellen sind 1 und 5. Dort trifft die Kurve die x-Achse.', ebene([-1, 7, -5, 5], [par(1, 3, -4)], [[1, 0, '1'], [5, 0, '5']])],
      ['Die Parabel ist symmetrisch. Der Scheitel liegt in der Mitte, bei x = 3.', ebene([-1, 7, -5, 5], [par(1, 3, -4)], [[1, 0], [5, 0], [3, -4, 'S']])]
    ],
    zeig: [
      ['Wo schneidet y = (x + 2) · (x − 4) die x-Achse? Dort ist y = 0. Diese Stellen heißen Nullstellen.', big(['y =', '(x + 2) · (x − 4)'])],
      ['Ein Produkt ist 0, wenn ein Faktor 0 ist. Erste Klammer: x + 2 = 0 bei x = −2.', big('−2 + 2 = [0]')],
      ['Zweite Klammer: x − 4 = 0 bei x = 4.', big('4 − 4 = [0]')],
      ['Die Nullstellen sind −2 und 4. Der Scheitel liegt in der Mitte, bei x = 1.', ebene([-4, 6, -10, 4, 1, 2], [par(1, 1, -9)], [[-2, 0], [4, 0], [1, -9, 'S']])]
    ],
    anders: [
      ['Such die Nullstellen von y = (x − 1) · (x − 5) mit einer Tabelle. Setz der Reihe nach Zahlen ein.', tab(['x', 0, 1, 2, 3], ['y', 5, 0, -3, -4])],
      ['Bei x = 1 kommt 0 heraus, denn die erste Klammer ist 0. Weiter rechts noch einmal bei x = 5.', tab(['x', 3, 4, 5, 6], ['y', -4, -3, 0, 5])],
      ['Die 0 steht bei x = 1 und bei x = 5. Genau diese Zahlen machen eine Klammer zu 0.', ebene([-1, 7, -5, 5], [par(1, 3, -4)], [[1, 0], [5, 0]])]
    ],
    gen: [
      (s, r) => {
        let m = z(r, 1, 8) * (s > 1 && r() < .5 ? -1 : 1), n = z(r, 1, 8) * (s > 1 && r() < .6 ? -1 : 1); while (Math.abs(m) === Math.abs(n)) n += n < 0 ? -1 : 1; const a = s === 3 ? aus(r, [2, 3, -1, .5]) : 1, g = r() < .5, x = g ? Math.max(m, n) : Math.min(m, n), y = m + n - x, v = `${a === 1 ? '' : a === -1 ? '−' : `${de(a)} · `}${kla(m)} · ${kla(n)}`;
        return zahl(`Wie heißt die ${g ? 'größere' : 'kleinere'} Nullstelle von y = ${v}?`, x, '= x', 'Setz jede Klammer auf 0. Vergleiche dann beide Nullstellen.', `Nullstelle heißt: y = 0. Ein Produkt wird nur 0, wenn ein Faktor 0 ist. ${kla(m)} ist 0 bei x = ${mi(m)}, ${kla(n)} bei x = ${mi(n)}.${a === 1 ? '' : ' Was davor steht, wird nie 0.'} Die ${g ? 'größere' : 'kleinere'} Zahl ist ${mi(x)}.`, big(['y =', v]), { ...V0, fallen: [[-x, 'vorzeichen', 'Setz deine Zahl ein. Wird eine Klammer wirklich 0?'], [y, 'ablesen', `Das ist auch eine Nullstelle, aber die ${g ? 'kleinere' : 'größere'}.`], [-y, 'vorzeichen', 'Setz deine Zahl ein. Wird eine Klammer wirklich 0?']], schritte: [[`Für welches x ist ${kla(m).slice(1, -1)} = 0?`, m], [`Für welches x ist ${kla(n).slice(1, -1)} = 0?`, n], [`Welche der beiden Zahlen ist ${g ? 'größer' : 'kleiner'}?`, x]] });
      },
      (s, r) => {
        const h = s === 3 ? z(r, 1, 5) + .5 : z(r, 1, 4), mi0 = s === 1 ? h + z(r, 0, 4) : z(r, -4, 4) + (s === 3 ? .5 : 0), m = mi0 - h, n = mi0 + h, v = `${kla(m)} · ${kla(n)}`;
        return zahl(`Bei welchem x liegt der Scheitel von y = ${v}?`, mi0, '= x', 'Der Scheitel liegt genau in der Mitte zwischen den Nullstellen.', `Die Parabel ist symmetrisch: Links und rechts vom Scheitel sieht sie gleich aus. Die Nullstellen ${mi(m)} und ${mi(n)} liegen also gleich weit weg. Mitte: (${mi(m)} ${mz(n)}) : 2 = ${mi(mi0)}.`, big(['y =', v]), { ...V0, fallen: [[m + n, 'schritt', 'Das ist die Summe der Nullstellen. Die Mitte ist die Hälfte davon.'], [-mi0, 'vorzeichen', 'Prüfe die Vorzeichen der Nullstellen. Wann wird jede Klammer 0?'], [h, 'rechnen', 'Das ist der halbe Abstand. Gesucht ist die Stelle in der Mitte.'], [2 * h, 'rechnen', 'So weit liegen die Nullstellen auseinander. Gesucht ist die Mitte.']], schritte: [['Wie heißt die kleinere Nullstelle?', m], ['Wie heißt die größere Nullstelle?', n], ['Welche Zahl liegt genau in der Mitte?', mi0]] });
      },
      (s, r) => {
        let m = z(r, 1, 6) * (s > 1 && r() < .5 ? -1 : 1), n = z(r, 0, 7) * (s > 1 && r() < .6 ? -1 : 1); while (m === n) n++; n = n || 0; if (m === n) n = 7; const v = `${s === 3 ? `${aus(r, [2, 3, 5])} · ` : ''}${n ? kla(m) : 'x'} · ${n ? kla(n) : kla(m)}`;
        return { type: 'loesungen', q: `Welche beiden Nullstellen hat y = ${v}?`, answer: [m, n], hint: 'Ein Produkt ist 0, wenn ein Faktor 0 ist.', why: `Nullstelle heißt: y = 0. Mal 0 ergibt immer 0. Anders wird ein Produkt nie 0. Also muss ein Faktor 0 sein.${s === 3 ? ' Die Zahl davor kann das nicht.' : ''} ${n ? `${kla(m)} ist 0 bei x = ${mi(m)}, ${kla(n)} bei x = ${mi(n)}` : `Der Faktor x ist 0 bei x = 0, ${kla(m)} bei x = ${mi(m)}`}.`, pic: big(['y =', v]) };
      }
    ]
  });
  /** (x + d)² als Flächenbild: Quadrat x², zwei Streifen, Ecke */
  const flaechenbild = (d, ecke, streifen = `${d}x`) => ({ k: 'figur', nogrid: true, poly: [[[[1, 0], [5, 0], [5, 4], [1, 4]]], [[[5, 0], [7, 0], [7, 4], [5, 4]], 'blau'], [[[1, 4], [5, 4], [5, 6], [1, 6]], 'blau'], ...(ecke === null ? [] : [[[[5, 4], [7, 4], [7, 6], [5, 6]], 'pink']])], lab: [[3, 2, 'x²'], [6, 2, streifen], [3, 5, streifen], ...(ecke ? [[6, 5, ecke]] : []), [3, -.5, 'x'], [6, -.5, `${d}`]] });
  Fertig('parabel.normalform', {
    merk: 'Quadrat, doppeltes Produkt, Quadrat. Danach die Zahlen zusammenfassen.',
    clip: [
      ['Wie schreibst du (x + 3)² − 4 ohne Klammer?', big(['y = (x + 3)² − 4', 'y = x² + …'])],
      ['(x + 3)² ist ein Quadrat mit der Seitenlänge x plus 3.', flaechenbild(3, '', '')],
      ['Viele schreiben dafür x² + 9. Fehlt da etwas?', flaechenbild(3, '9', '?'), { frage: ['ja, zwei Streifen', 'nein, nichts'], ok: 0 }],
      ['Ja. Jeder Streifen ist 3 mal x groß. Zusammen 6x: das doppelte Produkt.', flaechenbild(3, '9')],
      ['Also ist (x + 3)² gleich x² + 6x + 9. Das ist die erste binomische Formel.', big(['(x + 3)²', '= x² [+ 6x] + 9'])],
      ['Jetzt noch die −4 dahinter: 9 minus 4 sind 5.', big(['x² + 6x + 9 [− 4]', '= x² + 6x [+ 5]'])],
      ['Fertig ist die Normalform: y = x² + 6x + 5. Dieselbe Parabel, ohne Klammer.', big(['(x + 3)² − 4', '= [x² + 6x + 5]'])]
    ],
    zeig: [
      ['Wir schreiben y = (x − 2)² + 1 ohne Klammer. Zuerst wird (x − 2)² ausmultipliziert.', big('(x − 2)² + 1')],
      ['Vorn steht x². Dann das doppelte Produkt: 2 · x · 2 = 4x. In der Klammer steht Minus, also −4x.', big('x² [− 4x] …')],
      ['Am Ende steht das Quadrat der 2: 2 · 2 = 4. Es ist immer positiv.', big('x² − 4x [+ 4]')],
      ['Jetzt kommt die 1 von hinten dazu: 4 + 1 = 5. Fertig: y = x² − 4x + 5.', big(['x² − 4x + 4 [+ 1]', '= x² − 4x [+ 5]'])]
    ],
    anders: [
      ['Stimmt (x + 3)² = x² + 9? Mach die Probe mit einer Zahl, zum Beispiel x = 1.', big(['(x + 3)²', '= x² + 9 ?'])],
      ['Links: (1 + 3)² = 4² = 16. Rechts: 1² + 9 = 10. Das ist nicht gleich. Es fehlt etwas.', big('16 ≠ 10')],
      ['Mit dem doppelten Produkt 6x: 1 + 6 + 9 = 16. Jetzt stimmt es. Also (x + 3)² = x² + 6x + 9.', big('1 [+ 6] + 9 = 16')]
    ],
    gen: [
      (s, r) => {
        const d = z(r, s === 1 ? 2 : 1, 4 + 2 * s) * (s > 1 && r() < .6 ? 1 : -1), a = s === 3 ? aus(r, [2, 3, -1, -2]) : 1; let e = z(r, 1, 9) * (s > 1 && r() < .5 ? -1 : 1); if (a * d * d + e === 0) e += Math.sign(e); const b = -2 * a * d, c = a * d * d + e, t = sp(a, d, e), vorn = r() < .45, why = vorn ? `${kla(d)}² heißt ${kla(d)} · ${kla(d)}. Dabei entsteht ${mi(-d)} · x zweimal. Das ist das doppelte Produkt: 2 · ${kl(-d)} = ${mi(-2 * d)}.${a === 1 ? ` Vor dem x steht ${mi(b)}.` : a === -1 ? ` Das Minus vor der Klammer dreht das Vorzeichen: ${mi(b)}.` : ` Die ${mi(a)} vor der Klammer gilt auch dafür: ${mi(a)} · ${kl(-2 * d)} = ${mi(b)}.`}` : `Ohne x bleibt aus der Klammer das Quadrat: ${kl(-d)} · ${kl(-d)} = ${d * d}.${a === 1 ? '' : a === -1 ? ` Das Minus vor der Klammer macht daraus −${d * d}.` : ` Die ${mi(a)} davor gilt auch dafür: ${mi(a)} · ${d * d} = ${mi(a * d * d)}.`} Dann kommt die Zahl von hinten dazu: ${mi(a * d * d)} ${mz(e)} = ${mi(c)}.`;
        if (vorn) return zahl(`Multipliziere aus: ${t}. Welche Zahl steht dann vor dem x?`, b, '', a === 1 ? 'Das doppelte Produkt: zweimal die Zahl in der Klammer.' : 'Multipliziere erst die Klammer aus. Nimm dann alles mal die Zahl davor.', why, big([t, 'y = … + ?x + …']), { ...V0, fallen: [[-a * d, 'schritt', 'Den Streifen gibt es zweimal. Verdopple noch.'], [-b, 'vorzeichen', 'Schau auf das Vorzeichen in der Klammer.'], ...(a !== 1 ? [[-2 * d, 'schritt', `Die Zahl ${mi(a)} vor der Klammer gehört auch noch dazu.`]] : []), [a * d * d, 'begriff', 'Das ist das Quadrat. Es steht ohne x.']], schritte: [['Welche Zahl steht vor x, wenn du die Klammer quadrierst?', -2 * d], ...(a !== 1 ? [[`Wie viel ist das mal ${kl(a)}?`, b]] : [])] });
        return zahl(`Multipliziere aus: ${t}. Welche Zahl steht dann am Ende ohne x?`, c, '', a === 1 ? 'Quadriere die Zahl in der Klammer. Denk dann an die Zahl dahinter.' : 'Quadriere die Zahl in der Klammer. Nimm das mal die Zahl davor. Denk dann an die Zahl dahinter.', why, big([t, 'y = … + ?']), { ...V0, fallen: [[e, 'schritt', 'Auch aus der Klammer kommt eine Zahl ohne x. Quadriere sie.'], [a * d * d, 'schritt', 'Die Zahl hinter der Klammer fehlt noch.'], [-a * d * d + e, 'vorzeichen', 'Prüfe das Vorzeichen vom Quadrat.'], ...(a !== 1 ? [[d * d + e, 'vorrang', `Auch das Quadrat wird mal ${mi(a)} genommen.`]] : [])], schritte: [[`Wie viel ist ${Math.abs(d)}²?`, d * d], ...(a !== 1 ? [[`Wie viel ist ${kl(a)} · ${d * d}?`, a * d * d]] : []), [`Wie viel ist ${mi(a * d * d)} ${mz(e)}?`, c]] });
      },
      (s, r) => {
        const D = z(r, 3, 6 + s) * (r() < .5 ? -1 : 1), e = s === 1 ? 0 : z(r, 1, 8) * (r() < .5 ? -1 : 1), c = D * D + e;
        return wahl(r, `Was ist dasselbe wie ${sp(1, D, e).replace('y = ', '')}?`, poly(1, -2 * D, c), [[poly(1, 0, c), 'formel', 'Es fehlt das doppelte Produkt, also die zwei Streifen.'], [poly(1, -D, c), 'schritt', 'Den Streifen gibt es zweimal. In der Mitte steht das Doppelte.']], 'Quadrat, doppeltes Produkt, Quadrat.', `${kla(D)}² heißt ${kla(D)} · ${kla(D)}. Das gibt x², zweimal ${mi(-D)} · x und ${kl(-D)} · ${kl(-D)} = ${D * D}. Zusammen: ${poly(1, -2 * D, D * D)}.${e ? ` Mit ${mz(e)} dahinter: ${poly(1, -2 * D, c)}.` : ''}`, big(sp(1, D, e).replace('y = ', '')));
      }
    ]
  });
  Fertig('parabel.ergaenzen', {
    merk: 'Zahl vor x halbieren, in die Klammer setzen, Quadrat der Hälfte hinten abziehen.',
    clip: [
      ['Eine Parabel ohne Klammer: Wo ist ihr Scheitel versteckt?', big(['y = x² + 6x + 5', 'Scheitel?'])],
      ['Den Scheitel zeigt die Form mit Klammer. Leg x² und 6x als Fläche.', flaechenbild(3, null)],
      ['Die 6x werden zwei Streifen mit je 3x. Was fehlt zum ganzen Quadrat?', flaechenbild(3, '?'), { frage: ['eine Ecke mit 9', 'eine Ecke mit 6'], ok: 0 }],
      ['Die Ecke ist 3 mal 3, also 9. Mit ihr wäre es genau (x + 3)².', flaechenbild(3, '9')],
      ['Du hast aber 5 statt 9. Das sind 4 zu wenig.', big(['x² + 6x [+ 9] − 4', '= (x + 3)² − 4'])],
      ['Also y = (x + 3)² − 4. Der Scheitel ist S(−3 | −4).', ebene([-7, 1, -5, 5], [par(1, -3, -4)], [[-3, -4, 'S']])],
      ['Zahl vor x halbieren, das gibt die Klammer. Ihr Quadrat hinten abziehen.', reihe('6 : 2 = 3', '3 · 3 = 9', '5 − 9 = −4')]
    ],
    zeig: [
      ['Wir bringen y = x² − 8x + 10 in die Scheitelpunktform. Dann kannst du den Scheitel ablesen.', big('x² − 8x + 10')],
      ['Halbiere die Zahl vor x: −8 : 2 = −4. In die Klammer kommt x − 4.', big('(x − 4)²')],
      ['(x − 4)² ist x² − 8x + 16. Die 16 ist zu viel, also ziehst du sie wieder ab.', big('(x − 4)² [− 16] + 10')],
      ['−16 + 10 = −6. Fertig: y = (x − 4)² − 6.', big('(x − 4)² − 6')],
      ['Die Klammer ist 0 bei x = 4. Der Scheitel ist S(4 | −6).', ebene([-1, 9, -7, 5], [par(1, 4, -6)], [[4, -6, 'S']])]
    ],
    anders: [
      ['Prüfe y = x² + 6x + 5 mit einer Tabelle. Setz die Zahlen von −5 bis −1 ein.', tab(['x', -5, -4, -3, -2, -1], ['y', 0, -3, -4, -3, 0])],
      ['Die Werte sind spiegelbildlich. In der Mitte steht der kleinste: −4 bei x = −3.', ebene([-7, 1, -5, 5], [par(1, -3, -4)], [[-5, 0], [-4, -3], [-3, -4, 'S'], [-2, -3], [-1, 0]])],
      ['Der Scheitel ist S(−3 | −4). Das passt zur Form mit Klammer: y = (x + 3)² − 4.', big(['S(−3 | −4)', 'y = (x + 3)² − 4'])]
    ],
    gen: [
      (s, r) => {
        const h = s === 3 ? aus(r, [-1.5, -2.5, 1.5, 2.5, .5, -.5, -4, 5, -6, 7, -7]) : z(r, s === 1 ? 2 : 1, s === 1 ? 12 : 7) * (s === 2 && r() < .5 ? -1 : 1), p = 2 * h, H = rund(h * h);
        if (s === 1) return zahl(`x² + ${p}x + ? = (x + ${h})². Welche Zahl fehlt?`, H, '', `Die Ecke ist ${h} breit und ${h} hoch.`, `Die ${p}x sind zwei Streifen mit je ${h}x. Zum ganzen Quadrat (x + ${h})² fehlt nur noch die Ecke. Ihre Fläche: ${h} · ${h} = ${H}.`, flaechenbild(h, '?'), { fallen: [[h, 'schritt', 'So breit ist die Ecke. Gesucht ist ihre Fläche.'], [p, 'begriff', 'Das sind die beiden Streifen zusammen. Gesucht ist die Ecke.'], [p * p, 'schritt', 'Halbiere zuerst, dann quadriere.'], [2 * h * h, 'rechnen', 'Rechne die Zahl in der Klammer mal sich selbst.']] });
        let q = z(r, 1, 12) * (r() < .5 ? -1 : 1); if (q === H) q++; const e = rund(q - H);
        return zahl(`${poly(1, p, q)} = ${kla(-h)}² + ?. Welche Zahl gehört ans Ende?`, e, '', 'Die Klammer bringt ihr eigenes Quadrat mit. Das musst du wieder abziehen.', `${kla(-h)}² ist ausmultipliziert ${poly(1, p, H)}. Am Ende soll aber ${mi(q)} stehen, nicht ${de(H, 4)}. Darum ziehst du ${de(H, 4)} wieder ab: ${mi(q)} − ${de(H, 4)} = ${mi(e)}.`, big([poly(1, p, q), `= ${kla(-h)}² + ?`]), { ...V0, fallen: [[q, 'schritt', `Die Klammer bringt schon ${de(H, 4)} mit. Das ist noch zu viel.`], [rund(q + H), 'vorzeichen', `Die ${de(H, 4)} ist schon in der Klammer. Sie wird abgezogen, nicht addiert.`], [-H, 'schritt', `Die ${mi(q)} vom Anfang fehlt noch.`], [rund(-e), 'vorzeichen', 'Prüfe das Vorzeichen. Mach die Probe mit x = 0.']], schritte: [[`Wie viel ist ${kl(h)}²?`, H], [`Wie viel ist ${mi(q)} − ${de(H, 4)}?`, e]] });
      },
      (s, r) => {
        const d = s === 1 ? z(r, 1, 8) : s === 2 ? -z(r, 1, 9) : aus(r, [2.5, -1.5, 3.5, -2.5, 6, -8, 1.5, -4.5]), p = -2 * d, q = z(r, 1, 15), tx = poly(1, p, q);
        return zahl(`Bei welchem x liegt der Scheitel von y = ${tx}?`, d, '= x', 'Halbiere die Zahl vor x. So kommst du zur Klammer.', `Die ${mi(p)} vor x gehört zu zwei Streifen. Darum halbieren: ${mi(p)} : 2 = ${mi(-d)}. Die Klammer heißt ${kla(d)}. Der Scheitel liegt dort, wo sie 0 ist: bei x = ${mi(d)}.`, big(`y = ${tx}`), { ...V0, fallen: [[-d, 'vorzeichen', 'Das steht in der Klammer. Für welches x wird sie 0?'], [-p, 'schritt', 'Halbiere noch: Die Zahl vor x teilt sich auf zwei Streifen auf.'], [p, 'schritt', 'Halbiere die Zahl vor x. Frag dann, wann die Klammer 0 wird.'], [q, 'begriff', 'Das ist der Wert bei x = 0, nicht der Scheitel.']], schritte: [[`Wie viel ist ${mi(p)} : 2?`, -d], [`Für welches x ist ${kla(d).slice(1, -1)} = 0?`, d]] });
      }
    ]
  });
  const ZA = { f: 'fac', p: { a: -1, m: 0, n: 10 } }, ZW = [0, 10, 0, 30, 2, 5];
  Fertig('parabel.optimum', {
    merk: 'Das Größte oder Kleinste sitzt im Scheitel. Bei zwei Nullstellen liegt er genau dazwischen.',
    clip: [
      ['20 Meter Zaun. Welches Rechteck hat am meisten Platz?', { k: 'rects', plain: true, fence: true, list: [{ w: 7, h: 4, lw: '?', lh: '?' }] }],
      ['Rundherum 20 Meter: Länge und Breite sind zusammen 10 Meter.', big(['Länge + Breite', '= 20 : 2 = [10]'])],
      ['Schmal und lang: 9 mal 1 sind 9 Quadratmeter.', rechteck(9, 1, '9', '1')],
      ['7 mal 3 sind schon 21. Geht es noch besser?', kacheln(7, 3, '7', '3'), { frage: ['ja', 'nein'], ok: 0 }],
      ['Ja: 5 mal 5 sind 25. Danach wird es wieder kleiner.', tab(['Breite', 4, 5, 6], ['Länge', 6, 5, 4], ['Fläche', 24, 25, 24])],
      ['Breite x, Länge 10 minus x: Die Fläche ist eine Parabel, nach unten offen.', ebene(ZW, [ZA], [[3, 21], [5, 25], [7, 21]])],
      ['Sie ist 0 bei Breite 0 und 10. Der Scheitel liegt in der Mitte: das Größte.', ebene(ZW, [ZA], [[0, 0], [10, 0], [5, 25, 'S']])]
    ],
    zeig: [
      ['An einer Hauswand entsteht ein Gehege. Für drei Seiten gibt es 12 m Zaun. Wie groß wird es höchstens?', { k: 'figur', nogrid: true, poly: [[[[0, 3], [8, 3], [8, 3.6], [0, 3.6]], 'pink'], [[[1, 0], [7, 0], [7, 3], [1, 3]], 'green']], lab: [[4, 1.5, 'Gehege'], [.4, 1.5, 'x'], [7.6, 1.5, 'x'], [4, -.6, '12 − 2x']] }],
      ['Zwei Seiten sind x lang. Für die dritte bleiben 12 − 2x. Die Fläche ist x · (12 − 2x).', big(['Fläche =', 'x · (12 − 2x)'])],
      ['Die Fläche ist 0 bei x = 0 und bei x = 6, denn 12 − 2 · 6 = 0. Das sind die Nullstellen.', ebene([0, 7, 0, 20, 1, 5], [{ f: 'fac', p: { a: -2, m: 0, n: 6 } }], [[0, 0], [6, 0]])],
      ['Der Scheitel liegt in der Mitte: x = 3. Dort ist die Fläche am größten.', ebene([0, 7, 0, 20, 1, 5], [{ f: 'fac', p: { a: -2, m: 0, n: 6 } }], [[0, 0], [6, 0], [3, 18, 'S']])],
      ['3 · (12 − 6) = 3 · 6 = 18. Mehr als 18 m² gehen nicht.', big('3 · 6 = [18]')]
    ],
    anders: [
      ['Ein Gehege an der Hauswand, 12 m Zaun für drei Seiten. Zwei Seiten sind x lang, die dritte bekommt den Rest.', { k: 'figur', nogrid: true, poly: [[[[0, 3], [8, 3], [8, 3.6], [0, 3.6]], 'pink'], [[[1, 0], [7, 0], [7, 3], [1, 3]], 'green']], lab: [[4, 1.5, 'Gehege'], [.4, 1.5, 'x'], [7.6, 1.5, 'x'], [4, -.6, 'Rest']] }],
      ['Probiere x = 1 bis 5 durch. Bei x = 2 bleibt der Rest 12 − 4 = 8. Die Fläche ist dann 2 · 8 = 16.', tab(['x', 1, 2, 3, 4, 5], ['Rest', 10, 8, 6, 4, 2], ['m²', 10, 16, 18, 16, 10])],
      ['Die Flächen steigen bis 18 und fallen dann genauso wieder.', { k: 'chart', labels: ['1', '2', '3', '4', '5'], vals: [10, 16, 18, 16, 10] }],
      ['Alles ist spiegelbildlich. Das Größte steht in der Mitte: 18 m² bei x = 3.', big(['x = 3', 'Fläche 18 m²'])]
    ],
    gen: [
      (s, r) => {
        if (s < 3) {
          const k = s === 1 ? z(r, 2, 12) : aus(r, [13, 14, 15, 20, 25, 30, 1.5, 2.5, 3.5, 4.5, 5.5, 7.5]), U = 4 * k, A = rund(k * k);
          return zahl(`Mit ${U} m Zaun wird ein Rechteck eingezäunt. Wie groß kann die Fläche höchstens werden?`, A, 'm²', `Länge und Breite sind zusammen ${de(U / 2)} m. Probiere verschiedene Paare aus.`, `Länge und Breite sind zusammen ${de(U / 2)} m. Breite x, Länge ${de(U / 2)} − x: Die Fläche x · (${de(U / 2)} − x) ist 0 bei x = 0 und x = ${de(U / 2)}. Der Scheitel liegt genau dazwischen: x = ${de(k)}. Größte Fläche: ${de(k)} · ${de(k)} = ${de(A, 4)} m².`, { k: 'rects', plain: true, fence: true, list: [{ w: 7, h: 4, lw: 'Länge', lh: '?' }] }, { fallen: [[U * U / 4, 'schritt', `Länge und Breite sind zusammen ${de(U / 2)} m, nicht jede einzeln.`], [k, 'schritt', 'Das ist eine Seitenlänge. Gefragt ist die Fläche.'], [rund(U / 2 - 1), 'rechnen', 'So ein schmales Rechteck hat wenig Platz. Probiere andere Seiten.'], [U, 'begriff', 'Das ist die Länge vom Zaun. Gefragt ist die Fläche.']], schritte: [['Wie lang sind Länge und Breite zusammen?', U / 2], ['Wie lang ist jede Seite, wenn beide gleich sind?', k], ['Wie groß ist dann die Fläche?', A]] });
        }
        const x = z(r, 3, 12), U = 4 * x, A = 2 * x * x;
        return zahl(`Ein Rechteck grenzt an eine Hauswand. Für die anderen drei Seiten gibt es ${U} m Zaun. Wie groß kann die Fläche höchstens werden?`, A, 'm²', `Zwei Seiten sind x lang, eine ist ${U} − 2x lang. Wo liegt der Scheitel?`, `Die Fläche x · (${U} − 2x) ist 0 bei x = 0 und x = ${2 * x}. Das Größte sitzt im Scheitel, genau dazwischen: x = ${x}. Die dritte Seite ist ${U} − ${2 * x} = ${2 * x} m. Fläche: ${x} · ${2 * x} = ${A} m².`, { k: 'figur', nogrid: true, poly: [[[[0, 3], [8, 3], [8, 3.6], [0, 3.6]], 'pink'], [[[1, 0], [7, 0], [7, 3], [1, 3]], 'green']], lab: [[4, 1.5, '?'], [.4, 1.5, 'x'], [7.6, 1.5, 'x'], [4, -.6, `${U} − 2x`]] }, { fallen: [[x * x, 'ablesen', 'So wäre es mit Zaun an allen vier Seiten. An der Wand sparst du eine Seite.'], [x, 'schritt', 'Das ist das beste x. Gefragt ist die Fläche.'], [eins((U / 3) ** 2), 'regel', 'Drei gleiche Seiten sind hier nicht am besten. Rechne mit dem Scheitel.']], schritte: [[`x · (${U} − 2x) ist 0 bei x = 0. Bei welchem x noch?`, 2 * x], ['Welches x liegt in der Mitte?', x], [`Wie lang ist dann die Seite ${U} − 2x?`, 2 * x], ['Wie groß ist die Fläche?', A]] });
      },
      (s, r) => {
        if (s === 1) {
          const d = z(r, 1, 4), a = aus(r, [-.5, -1, -.2]); let e = Math.ceil(-a * d * d) + z(r, 0, 4); if (d === e) e++; const t = sp(a, d, e), wo = r() < .4;
          return zahl(wo ? `Ein Ball fliegt auf der Bahn ${t} (in Metern). Bei welchem x ist er am höchsten?` : `Ein Ball fliegt auf der Bahn ${t} (in Metern). Wie hoch steigt er höchstens?`, wo ? d : e, wo ? '= x' : 'm', 'Der höchste Punkt ist der Scheitel. Dort ist die Klammer 0.', `Das Quadrat ist nie negativ. Mit dem Minus davor wird also immer etwas abgezogen. Am wenigsten ist das 0: bei x = ${d}. Dort bleibt y = ${e}. ${wo ? `Am höchsten ist der Ball bei x = ${d}.` : `Höher als ${e} m kommt der Ball nicht.`}`, big(t), { fallen: [wo ? [e, 'begriff', 'So hoch steigt der Ball. Gefragt ist die Stelle x.'] : [d, 'begriff', 'Das ist die Stelle x. Gefragt ist die Höhe.'], [rund(a * d * d + e), 'begriff', 'So hoch ist er bei x = 0. Gesucht ist der höchste Punkt.']] });
        }
        if (s === 2) {
          const n = 2 * z(r, 2, 6), a = aus(r, [.5, .25, 1]), h = n / 2, H = rund(a * h * h);
          return zahl(`Ein Wasserstrahl folgt y = ${a === 1 ? '' : `${de(a)} · `}x · (${n} − x), in Metern. Wie hoch spritzt er?`, H, 'm', 'Der höchste Punkt liegt in der Mitte zwischen den Nullstellen.', `y ist 0 bei x = 0 und bei x = ${n}. Dort ist der Strahl am Boden. Am höchsten ist er genau dazwischen: x = ${h}. Einsetzen: ${a === 1 ? '' : `${de(a)} · `}${h} · (${n} − ${h}) = ${a === 1 ? '' : `${de(a)} · `}${h} · ${h} = ${de(H, 4)}. Er spritzt ${de(H, 4)} m hoch.`, big(['y =', `${a === 1 ? '' : `${de(a)} · `}x · (${n} − x)`]), { fallen: [[h, 'schritt', 'Das ist die Stelle x in der Mitte. Setz sie noch ein.'], [n, 'begriff', 'So weit spritzt er. Gefragt ist die Höhe.'], ...(a !== 1 ? [[h * h, 'schritt', `Die ${de(a)} vor dem x fehlt noch.`]] : [])], schritte: [['Bei welchem x landet der Strahl wieder?', n], ['Welches x liegt in der Mitte?', h], ['Wie groß ist y dort?', H]] });
        }
        const t = aus(r, [1, 2, 3, .5, 1.5, 2.5]), v = 10 * t, H = rund(5 * t * t), wo = r() < .4;
        return zahl(`Ein Ball hat nach t Sekunden die Höhe h = ${v}t − 5t², in Metern. ${wo ? 'Nach wie vielen Sekunden ist er am höchsten?' : 'Wie hoch steigt er höchstens?'}`, wo ? t : H, wo ? 's' : 'm', 'Wann ist die Höhe 0? Der höchste Punkt liegt genau dazwischen.', `Klammere t aus: h = t · (${v} − 5t). Das ist 0 bei t = 0 und bei t = ${de(2 * t)}, denn ${v} − 5 · ${de(2 * t)} = 0. Am höchsten ist der Ball genau dazwischen: ${wo ? `nach ${de(t)} s.` : `bei t = ${de(t)}. Einsetzen: ${v} · ${de(t)} − 5 · ${de(t)}² = ${de(H)} m.`}`, big(`h = ${v}t − 5t²`), { fallen: wo ? [[2 * t, 'schritt', 'Dann landet er schon wieder. Am höchsten ist er in der Mitte.'], [H, 'begriff', 'So hoch steigt er. Gefragt ist die Zeit.']] : [[t, 'schritt', 'Das ist die Zeit bis zum höchsten Punkt. Setz sie noch ein.'], [2 * t, 'begriff', 'Dann landet er. Gefragt ist die größte Höhe.'], [rund(v * t), 'schritt', 'Der Teil mit 5t² fehlt noch.']], schritte: [['Nach wie vielen Sekunden landet er?', 2 * t], ['Welche Zeit liegt genau in der Mitte?', t], ...(wo ? [] : [['Wie hoch ist er dann?', H]])] });
      }
    ]
  });

  // ---------- Quadratische Gleichungen ----------
  const beide = (q, a, b, hint, why, pic, schritte) => ({ type: 'loesungen', q, answer: [a, b], hint, why, pic: pic || big(q.replace(/^Löse |\.$/g, '')), ...(schritte ? { schritte } : {}) });
  Fertig('quadgl.wurzel', {
    merk: 'Wurzel ziehen und an beide Lösungen denken: plus und minus.',
    clip: [
      ['x² = 16. Viele finden nur eine der zwei Lösungen!', big('x² = 16')],
      ['Zieh die Wurzel: 4 mal 4 ist 16. Also passt x = 4.', big(['√(16) = [4]', '4 · 4 = 16'])],
      ['Gibt es noch eine zweite Zahl?', big('? · ? = 16'), { frage: ['ja, −4', 'nein'], ok: 0 }],
      ['−4 mal −4 ist auch 16!', nl(-6, 6, 2, { '-4': '−4', 4: '4' })],
      ['Die Kurve y = x² zeigt es: Höhe 16 kommt zweimal vor.', ebene([-6, 6, 0, 24, 2, 4], [par(1, 0, 0), lin(0, 16, 'pink')], [[-4, 16], [4, 16]])],
      ['Und x² = −4? Unmöglich. Ein Quadrat ist nie negativ.', ebene([-4, 4, -5, 5], [par(1, 0, 0), lin(0, -4, 'pink')])],
      ['Neue Gleichung: (x − 2)² = 9. Die Klammer ist 3 oder −3.', big(['(x − 2)² = 9', 'x − 2 = [3]', 'x − 2 = [−3]'])],
      ['Also x = 5 oder x = −1. Immer gilt: Wurzel ziehen, an plus und minus denken.', big(['2 + 3 = [5]', '2 − 3 = [−1]'])]
    ],
    zeig: [
      ['Wir lösen 2x² − 18 = 0. Das Ziel: x² soll allein stehen.', big('2x² − 18 = 0')],
      ['Rechne auf beiden Seiten plus 18. Dann steht da 2x² = 18.', big('2x² = 18')],
      ['Teile beide Seiten durch 2: x² = 9.', big('x² = 9')],
      ['Zieh die Wurzel: 3 · 3 = 9. Aber auch (−3) · (−3) = 9. Also x = 3 oder x = −3.', nl(-5, 5, 1, { '-3': '−3', 3: '3' })],
      ['Probe mit −3: 2 · (−3)² − 18 = 18 − 18 = 0. Die Lösungen sind 3 und −3.', big('2 · 9 − 18 = [0]')]
    ],
    anders: [
      ['Welche Zahlen ergeben quadriert 9? Leg eine Tabelle mit Quadraten an.', tab(['x', 0, 1, 2, 3], ['x²', 0, 1, 4, 9])],
      ['Bei den negativen Zahlen kommen dieselben Quadrate wieder, denn minus mal minus ist plus.', tab(['x', -3, -2, -1, 0], ['x²', 9, 4, 1, 0])],
      ['Die 9 steht zweimal da: bei 3 und bei −3. Das sind die beiden Lösungen von x² = 9.', big(['3 · 3 = 9', '(−3) · (−3) = 9'])]
    ],
    gen: [
      (s, r) => {
        const n = z(r, 3, s === 1 ? 12 : 9), a = s === 1 ? 1 : z(r, 2, 5), c = s === 2 ? z(r, 1, 20) * (r() < .5 ? -1 : 1) : 0, Q = n * n, A = a * Q, minus = r() < .4, x = minus ? -n : n;
        const gl = s === 1 ? `x² = ${Q}` : s === 2 ? `x² ${mz(c)} = ${mi(Q + c)}` : `${a}x² − ${A} = 0`, weg = s === 1 ? '' : s === 2 ? `Bring x² allein auf eine Seite: x² = ${mi(Q + c)} ${mz(-c)} = ${Q}. ` : `Bring x² allein auf eine Seite: ${a}x² = ${A}, geteilt durch ${a} ist x² = ${Q}. `;
        return zahl(`Wie heißt die ${minus ? 'negative' : 'positive'} Lösung von ${gl}?`, x, '= x', s === 1 ? `Welche Zahl mal sich selbst ergibt ${Q}?` : 'Stelle erst um, bis x² allein steht.', s === 1 ? `Gesucht ist eine Zahl, die mal sich selbst ${Q} ergibt. Es gibt zwei: ${n} · ${n} = ${Q} und (−${n}) · (−${n}) = ${Q}, denn minus mal minus ist plus. Die ${minus ? 'negative' : 'positive'} Lösung ist ${mi(x)}.` : `${weg}Zwei Zahlen ergeben quadriert ${Q}: ${n} und −${n}, denn minus mal minus ist plus. Die ${minus ? 'negative' : 'positive'} Lösung ist ${mi(x)}.`, big(gl), { ...V0, fallen: [[-x, 'vorzeichen', `Das ist auch eine Lösung. Gefragt ist die ${minus ? 'negative' : 'positive'}.`], [minus ? -Q / 2 : Q / 2, 'operation', 'Halbieren macht das Quadrat nicht rückgängig. Zieh die Wurzel.'], ...(s === 1 ? [] : [[Q, 'schritt', 'So groß ist x². Jetzt fehlt noch die Wurzel.']])], schritte: [...(s === 1 ? [] : [['Wie groß ist x²?', Q]]), [`Wie viel ist √${Q}?`, n], ...(minus ? [['Wie heißt die negative Zahl dazu?', -n]] : [])] });
      },
      (s, r) => {
        if (s === 1) { const n = z(r, 2, 12); return beide(`Löse x² − ${n * n} = 0.`, n, -n, 'Bring die Zahl auf die andere Seite. Denk an beide Lösungen.', `Bring die Zahl nach rechts: x² = ${n * n}. Zwei Zahlen ergeben quadriert ${n * n}: ${n} · ${n} = ${n * n} und (−${n}) · (−${n}) = ${n * n}, denn minus mal minus ist plus. Also x = ${n} oder x = −${n}.`, null, [['Wie groß ist x²?', n * n], ['Wie heißt die positive Lösung?', n]]); }
        const n = z(r, 2, 8); let d = z(r, 1, 7) * (r() < .5 ? -1 : 1); const a = s === 2 ? 1 : z(r, 2, 4), gl = `${a === 1 ? '' : `${a} · `}${kla(d)}² = ${a * n * n}`;
        return beide(`Löse ${gl}.`, d + n, d - n, `Die Klammer kann positiv oder negativ sein.${a === 1 ? '' : ` Teile zuerst durch ${a}.`}`, `${a === 1 ? '' : `Teile durch ${a}: ${kla(d)}² = ${n * n}. `}Sowohl ${n} als auch −${n} ergeben quadriert ${n * n}. Die Klammer kann also beides sein. ${kla(d).slice(1, -1)} = ${n} gibt x = ${mi(d + n)}. ${kla(d).slice(1, -1)} = −${n} gibt x = ${mi(d - n)}.`, null, [['Welche positive Zahl kann die Klammer sein?', n], ['Welches x gehört dazu?', d + n], [`Und welches x, wenn die Klammer −${n} ist?`, d - n]]);
      },
      (s, r) => {
        const n = z(r, 2, 4 + 2 * s), d = z(r, 1, 3 + 2 * s) * (s > 1 && r() < .5 ? -1 : 1), g = s === 1 || r() < .5, x = g ? d + n : d - n, gl = `${kla(d)}² = ${n * n}`;
        return zahl(`Wie heißt die ${g ? 'größere' : 'kleinere'} Lösung von ${gl}?`, x, '= x', `Welche beiden Zahlen ergeben quadriert ${n * n}? So groß kann die Klammer sein.`, `Sowohl ${n} als auch −${n} ergeben quadriert ${n * n}. Die Klammer kann also beides sein. ${kla(d).slice(1, -1)} = ${n} gibt x = ${mi(d + n)}. ${kla(d).slice(1, -1)} = −${n} gibt x = ${mi(d - n)}. Die ${g ? 'größere' : 'kleinere'} Lösung ist ${mi(x)}.`, big(gl), { ...V0, fallen: [[g ? d - n : d + n, 'ablesen', `Das ist auch eine Lösung, aber die ${g ? 'kleinere' : 'größere'}.`], [g ? n : -n, 'schritt', 'So groß ist die Klammer. Löse jetzt noch nach x auf.'], [g ? n - d : -n - d, 'vorzeichen', `Prüfe das Vorzeichen: In der Klammer steht ${kla(d).slice(1, -1)}.`], [d + n * n, 'schritt', 'Zieh zuerst die Wurzel, dann rechne weiter.']], schritte: [[`Wie viel ist √${n * n}?`, n], [`Für welches x ist ${kla(d).slice(1, -1)} = ${g ? n : `−${n}`}?`, x]] });
      }
    ]
  });
  Fertig('quadgl.ausklammern', {
    merk: 'Steht rechts 0 und in jedem Teil ein x: x ausklammern. Eine Lösung ist dann 0.',
    clip: [
      ['Wer hier durch x teilt, verliert eine Lösung!', big('x² = 5x')],
      ['Geteilt durch x bleibt x = 5. Aber 0 passt auch!', big(['5² = 5 · 5', '0² = 5 · 0'])],
      ['Besser: Bring alles auf eine Seite.', big('x² − 5x = 0')],
      ['Was steckt in beiden Teilen?', big('x · x − 5 · x'), { frage: ['eine 5', 'ein x'], ok: 1 }],
      ['Ein x! Zieh es vor die Klammer.', big('[x] · (x − 5) = 0')],
      ['Ein Produkt ist nur dann 0, wenn ein Faktor 0 ist: das x oder die Klammer.', big(['[x] = 0', 'oder [x − 5] = 0'])],
      ['Die Klammer ist 0 bei x = 5. Zwei Lösungen: 0 und 5.', nl(-1, 7, 1, { 0: '0', 5: '5' })]
    ],
    zeig: [
      ['Wir lösen 2x² + 6x = 0. Rechts steht 0, und in jedem Teil steckt ein x.', big('2x² + 6x = 0')],
      ['2x² ist 2x · x, und 6x ist 6 · x. Zieh das x vor die Klammer.', big('[x] · (2x + 6) = 0')],
      ['Ein Produkt ist 0, wenn ein Faktor 0 ist. Der erste Faktor ist x. Also ist x = 0 eine Lösung.', big('[0] · (2x + 6) = 0')],
      ['Oder die Klammer ist 0: 2x + 6 = 0. Dann ist 2x = −6, also x = −3.', big(['2x + 6 = 0', 'x = [−3]'])],
      ['Probe mit −3: 2 · 9 + 6 · (−3) = 18 − 18 = 0. Die Lösungen sind 0 und −3.', ebene([-5, 2, -6, 6, 1, 2], [par(2, -1.5, -4.5)], [[-3, 0], [0, 0]])]
    ],
    anders: [
      ['Zeichne y = x² − 5x als Kurve. Die Lösungen von x² − 5x = 0 sind die Stellen auf der x-Achse.', ebene([-2, 7, -7, 5], [par(1, 2.5, -6.25)])],
      ['Setz 0 ein: 0² − 5 · 0 = 0. Jeder Teil hat ein x, darum geht die Kurve durch (0 | 0).', ebene([-2, 7, -7, 5], [par(1, 2.5, -6.25)], [[0, 0]])],
      ['Die zweite Stelle liegt bei 5, denn 5² − 5 · 5 = 0. Die Lösungen sind 0 und 5.', ebene([-2, 7, -7, 5], [par(1, 2.5, -6.25)], [[0, 0], [5, 0]])]
    ],
    gen: [
      (s, r) => {
        const x = (s === 3 ? z(r, 1, 7) + aus(r, [0, .5]) : z(r, 2, s === 1 ? 12 : 9)) * (s > 1 && r() < .5 ? -1 : 1), a = s === 1 ? 1 : x % 1 ? 2 * z(r, 1, 3) : z(r, 2, 5), b = -a * x, um = s === 3 && r() < .5, gl = um ? `${mi(a)}x² = ${mi(-b)}x` : `${a === 1 ? '' : a}x² ${mz(b, 'x')} = 0`;
        return zahl(`Eine Lösung von ${gl} ist 0. Wie heißt die andere?`, x, '= x', um ? 'Bring alles auf eine Seite. Zieh dann x vor die Klammer.' : 'Zieh x vor die Klammer. Wann ist die Klammer 0?', `${um ? `Bring alles nach links: ${mi(a)}x² ${mz(b, 'x')} = 0. Zieh x` : 'In beiden Teilen steckt ein x. Zieh es'} vor die Klammer: x · (${a === 1 ? '' : a}x ${mz(b)}) = 0. ${a === 1 ? 'Ein Produkt ist nur 0, wenn ein Faktor 0 ist: x selbst oder die Klammer' : 'Ein Faktor muss 0 sein: x oder die Klammer'}. ${a === 1 ? `Die Klammer ist 0 bei x = ${mi(x)}.` : `${a}x ${mz(b)} = 0 heißt ${a}x = ${mi(-b)}, also x = ${mi(x)}.`}`, big(gl), { ...V0, fallen: [[-x, 'vorzeichen', 'Setz deine Zahl ein. Wird die Klammer wirklich 0?'], ...(a !== 1 ? [[-b, 'schritt', `Teile noch durch die ${a} vor dem x.`], [b, 'schritt', `Prüfe das Vorzeichen und teile noch durch die ${a}.`]] : []), [0, 'ablesen', 'Die 0 kennst du schon. Gesucht ist die andere Lösung.']], schritte: a === 1 ? [[`Für welches x ist x ${mz(b)} = 0?`, x]] : [[`${a}x ${mz(b)} = 0. Wie groß ist dann ${a}x?`, -b], [`Wie viel ist ${mi(-b)} : ${a}?`, x]] });
      },
      (s, r) => {
        const x = z(r, 1, 10) * (r() < .5 ? -1 : 1), a = s === 1 ? 1 : z(r, 2, 6), b = -a * x, gl = s === 3 ? `${a}x² = ${mi(-b)}x` : `${a === 1 ? '' : a}x² ${mz(b, 'x')} = 0`;
        return beide(`Löse ${s === 3 && -b === 1 ? gl.replace('1x', 'x') : gl}.`, 0, x, s === 3 ? 'Bring alles auf eine Seite. Zieh dann x vor die Klammer.' : 'In jedem Teil steckt ein x. Zieh es vor die Klammer.', `${s === 3 ? `Teile nicht durch x, sonst fehlt die Lösung 0. Alles nach links: ${a}x² ${mz(b, 'x')} = 0. Vor` : 'In beiden Teilen steckt ein x. Zieh es vor'} die Klammer: x · (${a === 1 ? '' : a}x ${mz(b)}) = 0. ${s === 3 ? 'Ein Faktor muss 0 sein' : 'Ein Produkt ist nur 0, wenn ein Faktor 0 ist'}: x = 0 oder ${a === 1 ? '' : a}x ${mz(b)} = 0, also x = ${mi(x)}.`, null, [['Wie heißt die Lösung, die du sofort siehst?', 0], ['Für welches x wird die Klammer 0?', x]]);
      }
    ]
  });
  Fertig('quadgl.faktoren', {
    merk: 'Ein Produkt ist 0, wenn ein Faktor 0 ist. Setz jede Klammer auf 0.',
    clip: [
      ['Zwei Zahlen malgenommen ergeben 0. Was weißt du sofort?', big('? · ? = 0')],
      ['Mindestens eine davon muss 0 sein!', big('[0] · ? = 0')],
      ['Hier sind es zwei Klammern. Die erste ist 0 bei x = 3.', big('[(x − 3)] · (x + 2) = 0')],
      ['Und wann ist die zweite 0?', big('x + 2 = 0'), { frage: ['x = 2', 'x = −2'], ok: 1 }],
      ['Bei −2! Zwei Lösungen: 3 und −2.', nl(-4, 5, 1, { '-2': '−2', 3: '3' })],
      ['Achtung: Das geht nur, wenn rechts eine 0 steht.', big(['(…) · (…) = [0]', 'nicht: … = 6'])]
    ],
    zeig: [
      ['Wir lösen (x − 4) · (2x + 6) = 0. Ein Produkt ist 0, wenn ein Faktor 0 ist.', big(['(x − 4) · (2x + 6)', '= 0'])],
      ['Erste Klammer: x − 4 = 0. Das stimmt bei x = 4.', big('[4] − 4 = 0')],
      ['Zweite Klammer: 2x + 6 = 0. Dann ist 2x = −6.', big(['2x + 6 = 0', '2x = −6'])],
      ['Geteilt durch 2: x = −3. Die Lösungen sind 4 und −3.', nl(-5, 5, 1, { '-3': '−3', 4: '4' })]
    ],
    anders: [
      ['Löse 3 · (x − 1) = 0. Denk an ein Rechteck: Länge mal Breite ist die Fläche.', kacheln(5, 3, 'x − 1', '3')],
      ['Hat es die Fläche 0, dann ist eine Seite 0 lang. Die 3 ist es nicht.', big('(x − 1) · 3 = 0')],
      ['Also ist die Seite x − 1 gleich 0. Das stimmt bei x = 1.', big('[1] − 1 = 0')],
      ['Sind beide Seiten Klammern, kann jede die 0 sein. Bei (x − 1) · (x − 4) = 0 passen 1 und 4.', big(['(x − 1) · (x − 4)', '= 0'])]
    ],
    gen: [
      (s, r) => {
        if (s === 3) {
          const x = (z(r, 1, 7) + aus(r, [0, .5])) * (r() < .6 ? -1 : 1), m = [1, 2, 3, 4, 5, 6, 7, 8].filter(v => v !== x)[z(r, 0, 6)], a = x % 1 ? 2 : z(r, 2, 5), b = -a * x, gl = `(x − ${m}) · (${a}x ${mz(b)}) = 0`;
          return zahl(`Eine Lösung von ${gl} ist ${m}. Wie heißt die andere?`, x, '= x', 'Setz die zweite Klammer auf 0.', `Ein Produkt ist nur 0, wenn ein Faktor 0 ist. Die erste Klammer ist 0 bei x = ${m}. Die zweite liefert die andere Lösung: ${a}x ${mz(b)} = 0 heißt ${a}x = ${mi(-b)}, also x = ${mi(x)}.`, big(gl), { ...V0, fallen: [[m, 'ablesen', `Die ${m} kennst du schon. Gesucht ist die andere Lösung.`], [-b, 'schritt', `So groß ist ${a}x. Teile noch durch ${a}.`], [b, 'vorzeichen', `Prüfe das Vorzeichen. Teile danach durch ${a}.`], [-x, 'vorzeichen', 'Setz deine Zahl ein. Wird die Klammer wirklich 0?']], schritte: [[`${a}x ${mz(b)} = 0. Wie groß ist dann ${a}x?`, -b], [`Wie viel ist ${mi(-b)} : ${a}?`, x]] });
        }
        let m = z(r, 1, 9) * (s > 1 && r() < .5 ? -1 : 1), n = z(r, 1, 9) * (s > 1 && r() < .6 ? -1 : 1); while (Math.abs(m) === Math.abs(n)) n += n < 0 ? -1 : 1; const g = r() < .5, x = g ? Math.max(m, n) : Math.min(m, n), y = m + n - x, gl = `${kla(m)} · ${kla(n)} = 0`;
        return zahl(`Wie heißt die ${g ? 'größere' : 'kleinere'} Lösung von ${gl}?`, x, '= x', 'Setz jede Klammer auf 0. Vergleiche dann beide Lösungen.', `Ein Produkt wird nur 0, wenn ein Faktor 0 ist. Also muss eine Klammer 0 sein: ${kla(m)} bei x = ${mi(m)}, ${kla(n)} bei x = ${mi(n)}. Die ${g ? 'größere' : 'kleinere'} Lösung ist ${mi(x)}.`, big(gl), { ...V0, fallen: [[-x, 'vorzeichen', 'Setz deine Zahl ein. Wird eine Klammer wirklich 0?'], [y, 'ablesen', `Das ist auch eine Lösung, aber die ${g ? 'kleinere' : 'größere'}.`], [-y, 'vorzeichen', 'Setz deine Zahl ein. Wird eine Klammer wirklich 0?'], [m * n, 'operation', 'Du musst nichts malnehmen. Frag: Wann wird eine Klammer 0?']], schritte: [[`Für welches x ist ${kla(m).slice(1, -1)} = 0?`, m], [`Für welches x ist ${kla(n).slice(1, -1)} = 0?`, n], [`Welche der beiden Zahlen ist ${g ? 'größer' : 'kleiner'}?`, x]] });
      },
      (s, r) => {
        let m = z(r, 1, 9) * (s > 1 && r() < .5 ? -1 : 1), n = z(r, 1, 9) * (s > 1 && r() < .6 ? -1 : 1); while (m === n) n += n < 0 ? -1 : 1; const v = s === 3 ? `${z(r, 2, 6)} · ` : '';
        return beide(`Löse ${v}${kla(m)} · ${kla(n)} = 0.`, m, n, 'Ein Produkt ist 0, wenn ein Faktor 0 ist.', `Mal 0 ergibt immer 0. Anders wird ein Produkt nie 0. Also muss eine Klammer 0 sein.${s === 3 ? ` Die ${parseInt(v)} davor ist nie 0.` : ''} ${kla(m)} ist 0 bei x = ${mi(m)}, ${kla(n)} bei x = ${mi(n)}.`, null, [[`Für welches x ist ${kla(m).slice(1, -1)} = 0?`, m], [`Für welches x ist ${kla(n).slice(1, -1)} = 0?`, n]]);
      }
    ]
  });
  const PQ = 'x = −{p/2} ± √(({p/2})² − q)';
  Fertig('quadgl.formel', {
    merk: 'Erst x² + px + q = 0 herstellen, dann p und q mit Vorzeichen einsetzen.',
    clip: [
      ['Die pq-Formel findet alle Lösungen!', big(PQ)],
      ['Vorn steht nur x². p ist die Zahl vor x, q die Zahl ohne x.', big('x² + [p]x + [q] = 0')],
      ['Bei x² − 6x + 5 = 0 ist p = −6 und q = 5. Das Minus gehört zu p.', big(['x² − 6x + 5 = 0', 'p = [−6] und q = [5]'])],
      ['Vorn steht minus p Halbe. Was ist das hier?', big('−{p/2} = −{−6/2} = ?'), { frage: ['−3', '3'], ok: 1 }],
      ['Die 3! Minus mal minus ergibt plus.', big(['−{−6/2} = −(−3)', '= [3]'])],
      ['Unter der Wurzel: −3 mal −3 sind 9. Minus q, also minus 5: 4.', big(['x = 3 ± √((−3)² − 5)', 'x = 3 ± √4'])],
      ['Wurzel 4 ist 2. Einmal plus, einmal minus: 5 und 1.', big(['3 + 2 = [5]', '3 − 2 = [1]'])],
      ['Die Kurve trifft die Achse bei 1 und 5. Die 3 ist genau die Mitte.', ebene([-1, 7, -5, 5], [par(1, 3, -4)], [[1, 0, '1'], [3, 0, '3'], [5, 0, '5']])]
    ],
    zeig: [
      ['Wir lösen x² + 4x − 5 = 0 mit der pq-Formel. p ist die Zahl vor x, q die Zahl ohne x.', big(['x² + 4x − 5 = 0', 'p = [4] und q = [−5]'])],
      ['Die Formel beginnt mit minus p Halbe. Die Hälfte von 4 ist 2, also steht vorn −2.', big('x = [−2] ± √…')],
      ['Unter der Wurzel steht p Halbe zum Quadrat minus q: 2² − (−5) = 4 + 5 = 9.', big('x = −2 ± [√9]')],
      ['√9 = 3. Einmal plus, einmal minus: −2 + 3 = 1 und −2 − 3 = −5.', big(['−2 + 3 = [1]', '−2 − 3 = [−5]'])],
      ['Die Lösungen sind 1 und −5. Probe mit 1: 1 + 4 − 5 = 0.', ebene([-7, 3, -10, 5, 1, 2], [par(1, -2, -9)], [[-5, 0], [1, 0]])]
    ],
    anders: [
      ['Die Lösungen von x² − 6x + 5 = 0 sind die Stellen, an denen diese Parabel die x-Achse trifft.', ebene([-1, 7, -5, 5], [par(1, 3, -4)])],
      ['Ihr Scheitel liegt bei x = 3. Das ist minus p Halbe, denn p ist −6.', ebene([-1, 7, -5, 5], [par(1, 3, -4)], [[3, -4, 'S']])],
      ['Die Parabel ist symmetrisch: Von der 3 geht es nach links und rechts gleich weit bis zur Achse.', ebene([-1, 7, -5, 5], [par(1, 3, -4)], [[1, 0], [3, 0], [5, 0]])],
      ['Dieser Schritt ist die Wurzel aus der Formel: 9 − 5 = 4, und √4 = 2. Also 3 − 2 = 1 und 3 + 2 = 5.', nl(0, 6, 1, { 1: '1', 3: '3', 5: '5' })]
    ],
    gen: [
      (s, r) => {
        const halb = s === 3 && r() < .5; let M, w; do { M = z(r, s === 1 ? 2 : -6, s === 1 ? 7 : 6) + (halb ? .5 : 0); w = z(r, 1, s === 1 ? 4 : 6) + (halb ? .5 : 0); } while (!M || Math.abs(M) === w || (s === 1 && M - w < 1)); const p = -2 * M, q = rund(M * M - w * w), D = w * w, g = r() < .6, x = g ? M + w : M - w, gl = `${poly(1, p, q)} = 0`;
        return zahl(`Wie heißt die ${g ? 'größere' : 'kleinere'} Lösung von ${gl}?`, x, '= x', `Hier ist p = ${mi(p)} und q = ${mi(q)}. Setz beides in die pq-Formel ein.`, `p = ${mi(p)}, q = ${mi(q)}. Mitte der Lösungen: −p : 2 = ${mi(M)}. Beide liegen gleich weit weg: √((p : 2)² − q) = √(${de(M * M, 4)} − ${kl(q)}) = √${de(D, 4)} = ${de(w)}. Also ${mi(M)} + ${de(w)} = ${mi(M + w)} und ${mi(M)} − ${de(w)} = ${mi(M - w)}. Die ${g ? 'größere' : 'kleinere'} ist ${mi(x)}.`, big([gl, PQ]), { ...V0, fallen: [[g ? M - w : M + w, 'ablesen', `Das ist auch eine Lösung, aber die ${g ? 'kleinere' : 'größere'}.`], [-x, 'vorzeichen', 'Vor p Halbe steht in der Formel ein Minus. Prüfe das Vorzeichen.'], [g ? w - M : -M - w, 'vorzeichen', 'Vor p Halbe steht in der Formel ein Minus. Prüfe das Vorzeichen.'], [rund(g ? M + D : M - D), 'schritt', 'Zieh erst die Wurzel, dann rechne plus oder minus.'], [M, 'schritt', 'Das ist die Mitte. Die Wurzel fehlt noch.']], schritte: [[`Wie viel ist −p : 2? Hier ist p = ${mi(p)}.`, M], ['Wie viel steht unter der Wurzel?', D], ['Wie viel ist die Wurzel daraus?', w], [`Wie heißt die ${g ? 'größere' : 'kleinere'} Lösung?`, x]] });
      },
      (s, r) => {
        const p = 2 * z(r, s === 1 ? 2 : 1, 4 + s) * (s > 1 && r() < .5 ? -1 : 1), H = p * p / 4, wn = z(r, 0, 5) + (s === 3 ? aus(r, [0, 2, 3]) : 0), q = H - wn * wn || (H > 1 ? H - 1 : -3), D = H - q, gl = `${poly(1, p, q)} = 0`;
        return zahl(`${gl}: Welche Zahl steht in der pq-Formel unter der Wurzel?`, D, '', `Quadriere die Hälfte von p. Zieh dann q ab. Hier ist q = ${mi(q)}.`, `Unter der Wurzel steht: die Hälfte von p zum Quadrat, minus q. Die Hälfte von ${mi(p)} ist ${mi(p / 2)}, quadriert ${H}. Dann q abziehen: ${H} − ${kl(q)} = ${D}.${q < 0 ? ' Minus eine negative Zahl heißt plus.' : ''}`, big([gl, PQ]), { ...V0, fallen: [[H + q, 'vorzeichen', `q wird abgezogen. Achte auf das Vorzeichen von ${mi(q)}.`], [p * p - q, 'schritt', 'Halbiere p, bevor du quadrierst.'], [H, 'schritt', 'Das ist das Quadrat von p Halbe. Das q fehlt noch.'], [-H - q, 'vorzeichen', 'Das Quadrat von p Halbe ist immer positiv.']], schritte: [[`Wie viel ist ${mi(p)} : 2?`, p / 2], [`Wie viel ist ${kl(p / 2)}²?`, H], [`Wie viel ist ${H} − ${kl(q)}?`, D]] });
      },
      (s, r) => {
        let m, n; do { m = z(r, 1, s === 1 ? 8 : 5 + s) * (s > 1 && r() < .5 ? -1 : 1); n = z(r, 1, s === 1 ? 8 : 5 + s) * (s > 1 && r() < .6 ? -1 : 1); } while (m === n || m === -n || (s < 3 && (m + n) % 2)); const a = s === 3 ? z(r, 2, 4) : 1, p = -(m + n), q = m * n, gl = `${poly(a, a * p, a * q)} = 0`, M = (m + n) / 2, w = Math.abs(m - n) / 2;
        return beide(`Löse ${gl}.`, m, n, a === 1 ? `Hier ist p = ${mi(p)} und q = ${mi(q)}.` : `Teile zuerst die ganze Gleichung durch ${a}.`, `${a === 1 ? `p = ${mi(p)}, q = ${mi(q)}. Mitte der Lösungen: −p : 2 = ${mi(M)}. Beide liegen gleich weit weg: √((p : 2)² − q)` : `Teile durch ${a}, dann steht vorn nur x²: ${poly(1, p, q)} = 0. p = ${mi(p)}, q = ${mi(q)}. Mitte: −p : 2 = ${mi(M)}. Beide Lösungen liegen gleich weit weg: √((p : 2)² − q)`} = √(${de(M * M, 4)} − ${kl(q)}) = √${de(w * w, 4)} = ${de(w)}. Also ${a === 1 ? `${mi(M)} + ${de(w)} = ${mi(M + w)} und ${mi(M)} − ${de(w)} = ${mi(M - w)}` : `${mi(M + w)} und ${mi(M - w)}`}.`, null, [['Wie viel ist −p : 2?', M], ['Wie viel steht unter der Wurzel?', w * w], ['Wie heißt die größere Lösung?', M + w], ['Wie heißt die kleinere Lösung?', M - w]]);
      }
    ]
  });
  Fertig('quadgl.anzahl', {
    merk: 'Zahl unter der Wurzel positiv: zwei Lösungen. Null: eine. Negativ: keine.',
    clip: [
      ['Manche Gleichungen haben gar keine Lösung!', big('x² + 2 = 0')],
      ['Die pq-Formel verrät es: Schau auf die Zahl unter der Wurzel.', big(['x = … ± √[?]', '? = ({p/2})² − q'])],
      ['x² − 4x + 3 = 0: Unter der Wurzel steht 2 mal 2 minus 3, also 1. Zwei Lösungen!', ebene([-1, 5, -2, 5], [par(1, 2, -1)], [[1, 0, '1'], [3, 0, '3']])],
      ['x² + 4x + 4 = 0: Dort steht 2 mal 2 minus 4, also 0.', big('√(2² − 4) = √0'), { frage: ['zwei Lösungen', 'eine Lösung'], ok: 1 }],
      ['Eine! Plus 0 und minus 0 ist dasselbe. Die Kurve berührt nur.', ebene([-6, 2, -2, 6], [par(1, -2, 0)], [[-2, 0, '−2']])],
      ['x² + 2 = 0 hat kein einzelnes x: p = 0. Dort steht 0 minus 2.', big(['p = 0 und q = 2', '√(0² − 2) = √[−2]'])],
      ['Aus −2 gibt es keine Wurzel. Keine Lösung! Die Kurve schwebt.', ebene([-4, 4, -2, 7], [par(1, 0, 2)])]
    ],
    zeig: [
      ['Wie viele Lösungen hat x² + 2x + 5 = 0? Das verrät die Zahl unter der Wurzel der pq-Formel.', big('x² + 2x + 5 = 0')],
      ['Hier ist p = 2 und q = 5. Die Hälfte von p ist 1.', big('p = 2, q = 5')],
      ['Unter der Wurzel steht p Halbe zum Quadrat minus q: 1² − 5 = −4.', big('√([−4])')],
      ['Aus −4 gibt es keine Wurzel, denn kein Quadrat ist negativ. Keine Lösung: Die Kurve trifft die Achse nicht.', ebene([-5, 3, -1, 8], [par(1, -1, 4)])]
    ],
    anders: [
      ['Lösungen sind die Stellen, wo die Parabel die x-Achse trifft. Schau auf den Scheitel, ihren tiefsten Punkt.', ebene([-4, 4, -3, 6], [par(1, 0, -1)], [[0, -1, 'S']])],
      ['Liegt der Scheitel unter der Achse, muss die Kurve zweimal hindurch: zwei Lösungen.', ebene([-4, 4, -3, 6], [par(1, 0, -1)], [[-1, 0], [0, -1, 'S'], [1, 0]])],
      ['Liegt der Scheitel genau auf der Achse, berührt die Kurve sie dort: eine Lösung.', ebene([-4, 4, -3, 6], [par(1, 0, 0)], [[0, 0, 'S']])],
      ['Liegt er über der Achse, kommt die Kurve nie bis zu ihr herunter: keine Lösung.', ebene([-4, 4, -3, 6], [par(1, 0, 1)], [[0, 1, 'S']])]
    ],
    gen: [
      (s, r) => {
        const h = z(r, 1, 2 + 2 * s) * (r() < .5 ? -1 : 1), H = h * h, n = z(r, 0, 2), k = z(r, 1, 3 + 2 * s), q0 = H + [k, 0, -k][n], q = q0 || -1, D = H - q, m = D < 0 ? 0 : D ? 2 : 1, W = ['Keine', 'Eine', 'Zwei'], a = s === 3 ? z(r, 1, 3) : 1, gl = `${poly(a, 2 * a * h, a * q)} = 0`;
        const satz = { Keine: 'Keine gäbe es, wenn unter der Wurzel eine negative Zahl steht. Rechne sie aus.', Eine: 'Eine gäbe es, wenn unter der Wurzel genau 0 steht. Rechne sie aus.', Zwei: 'Zwei gäbe es, wenn unter der Wurzel eine positive Zahl steht. Rechne sie aus.' };
        return wahl(r, `Wie viele Lösungen hat ${gl}?`, W[m], W.filter((_, i) => i !== m).map(t => [t, 'rechnen', satz[t]]), a > 1 ? `Teile zuerst durch ${a}. Rechne dann die Zahl unter der Wurzel aus.` : 'Rechne die Zahl unter der Wurzel aus. Schau dann auf ihr Vorzeichen.', `${a > 1 ? `Teile erst durch ${a}: ${poly(1, 2 * h, q)} = 0. ` : ''}Unter der Wurzel steht (p : 2)² − q = ${H} − ${kl(q)} = ${mi(D)}. ${['Das ist negativ. Kein Quadrat ist negativ, also gibt es keine Wurzel und keine Lösung.', 'Die Wurzel aus 0 ist 0. Plus 0 und minus 0 ergeben dasselbe: nur eine Lösung.', 'Das ist positiv. Die Wurzel wird einmal addiert und einmal abgezogen: zwei Lösungen.'][m]}`, big([gl, PQ]), { schritte: [[`${a > 1 ? `Nach dem Teilen durch ${a} ist` : 'Hier ist'} p = ${mi(2 * h)}. Wie viel ist p Halbe zum Quadrat?`, H], [`q ist ${mi(q)}. Wie viel ist ${H} − ${kl(q)}?`, D]] });
      },
      (s, r) => {
        const h = z(r, 2, s === 2 ? 9 : 11), H = h * h;
        if (s < 3) { const p = 2 * h * (s === 2 && r() < .5 ? -1 : 1), gl = `x² ${mz(p, 'x')} + q = 0`; return zahl(`${gl} soll genau eine Lösung haben. Wie groß ist q?`, H, '', 'Unter der Wurzel muss genau 0 stehen.', `Plus und minus die Wurzel ergeben nur dann dasselbe, wenn die Wurzel 0 ist. Also (p : 2)² − q = 0. Dann ist q genau so groß wie (p : 2)²: ${kl(p / 2)}² = ${H}.`, big([gl, PQ]), { fallen: [[h, 'schritt', 'Das ist p Halbe. Quadriere noch.'], [p * p, 'schritt', 'Halbiere p, bevor du quadrierst.'], [Math.abs(p), 'begriff', 'Das ist die Zahl vor x. q hängt vom Quadrat der Hälfte ab.']], schritte: [[`Wie viel ist ${mi(p)} : 2?`, p / 2], ['Wie viel ist das zum Quadrat?', H]] }); }
        const gl = `x² + px + ${H} = 0`; return zahl(`${gl} soll genau eine Lösung haben. Wie heißt das positive p?`, 2 * h, '', 'Unter der Wurzel muss genau 0 stehen. Was ist dann p Halbe zum Quadrat?', `Plus und minus die Wurzel ergeben nur dann dasselbe, wenn die Wurzel 0 ist. Also (p : 2)² − ${H} = 0. Dann ist (p : 2)² = ${H}, also p : 2 = ${h} oder −${h}. Gefragt ist das positive p: 2 · ${h} = ${2 * h}.`, big([gl, PQ]), { fallen: [[h, 'schritt', 'Das ist p Halbe. Gesucht ist das ganze p.'], [2 * H, 'schritt', 'Zieh erst die Wurzel, dann verdopple.'], [H, 'begriff', 'Das ist q. Gesucht ist p.']], schritte: [[`(p : 2)² = ${H}. Wie viel ist p : 2?`, h], ['Wie groß ist p?', 2 * h]] });
      }
    ]
  });
  Fertig('quadgl.sach', {
    merk: 'Nenn das Gesuchte x, stell die Gleichung auf, prüf beide Lösungen am Text.',
    clip: [
      ['Dieses Beet ist minus 8 Meter breit. Moment mal!', big('x = −8')],
      ['Ein Beet ist 3 Meter länger als breit und 40 Quadratmeter groß.', rechteck(8, 5, '3 m länger', '?', '40 m²')],
      ['Wie breit ist es? Nenn die Breite x. Dann ist die Länge x plus 3.', rechteck(8, 5, 'x + 3', 'x', '40 m²')],
      ['Welche Rechnung ergibt die 40?', big('… = 40'), { frage: ['x · (x + 3)', 'x + x + 3'], ok: 0 }],
      ['Länge mal Breite! Multiplizier aus und bring die 40 nach links.', big(['x · (x + 3) = 40', 'x² + 3x − 40 = 0'])],
      ['Die pq-Formel liefert 5 und −8. Eine Breite von −8 gibt es nicht.', nl(-10, 6, 2, { '-8': '−8', 5: '5' })],
      ['Probe: 5 mal 8 sind 40. Das Beet ist 5 Meter breit.', kacheln(8, 5, '8', '5')]
    ],
    zeig: [
      ['Ein Garten ist 4 m länger als breit und 60 m² groß. Wie breit ist er?', rechteck(8, 5, '4 m länger', '?', '60 m²')],
      ['Nenn die Breite x. Die Länge ist dann x + 4. Länge mal Breite: x · (x + 4) = 60.', rechteck(8, 5, 'x + 4', 'x', '60 m²')],
      ['Multiplizier aus und bring die 60 herüber: x² + 4x − 60 = 0. Also p = 4 und q = −60.', big(['x² + 4x = 60', 'x² + 4x − 60 = 0'])],
      ['pq-Formel: x = −2 ± √(4 + 60) = −2 ± 8. Das ergibt 6 und −10.', big(['x = −2 ± 8', '6 und −10'])],
      ['Eine Breite ist nie negativ. Der Garten ist 6 m breit. Probe: 6 · 10 = 60.', rechteck(8, 5, '10 m', '6 m', '60 m²')]
    ],
    anders: [
      ['Ein Garten ist 4 m länger als breit und 60 m² groß. Probiere Breiten durch: Die Länge ist immer 4 m mehr.', tab(['Breite', 3, 4, 5], ['Länge', 7, 8, 9], ['Fläche', 21, 32, 45])],
      ['45 ist noch zu klein. Also einen Meter breiter.', tab(['Breite', 5, 6, 7], ['Länge', 9, 10, 11], ['Fläche', 45, 60, 77])],
      ['Bei 6 m passt es: 6 · 10 = 60. Probieren klappt bei glatten Zahlen. Die pq-Formel findet jede Lösung.', big('6 · 10 = [60]')]
    ],
    gen: [
      (s, r) => {
        const d = s === 1 ? 2 * z(r, 1, 3) : s === 2 ? 2 * z(r, 1, 6) : 2 * z(r, 0, 5) + 1, x = s === 1 ? z(r, 2, 8) : z(r, 4, 14), A = x * (x + d), h = d / 2, w = x + h, was = aus(r, s > 1 ? ['Garten'] : x < 3 ? ['Beet'] : x < 6 ? ['Beet', d < 6 ? 'Zimmer' : 'Garten'] : ['Garten']), er = was === 'Garten';
        return zahl(`Ein ${was} ist ${d} m länger als breit und ${A} m² groß. Wie breit ist ${er ? 'er' : 'es'}?`, x, 'm', `Nenn die Breite x. Dann ist x · (x + ${d}) = ${A}.`, `Fläche ist Länge mal Breite: x · (x + ${d}) = ${A}. Umgestellt: x² + ${d === 1 ? '' : d}x − ${A} = 0. pq-Formel: x = −${de(h)} ± √(${de(h * h)} + ${A}) = −${de(h)} ± ${de(w)}, also ${x} oder −${x + d}. Eine Breite ist nie negativ: ${x} m.`, rechteck(8, 5, `x + ${d}`, 'x', `${A} m²`), { fallen: [[x + d, 'ablesen', 'So lang ist die lange Seite. Gefragt ist die Breite.'], [rund(A / d, 2), 'operation', `${d} m ist der Unterschied der Seiten, nicht eine Seite.`], [eins(w2(A)), 'regel', 'So wäre es bei einem Quadrat. Hier sind die Seiten verschieden.'], [w, 'schritt', 'Das ist der Wert der Wurzel. Davon geht noch p Halbe ab.']], schritte: [[`x² + ${d === 1 ? '' : d}x − ${A} = 0. Wie viel ist p : 2?`, h], ['Wie viel steht unter der Wurzel?', rund(h * h + A)], ['Wie viel ist die Wurzel daraus?', w], [`Wie breit ist ${er ? 'er' : 'es'} also?`, x]] });
      },
      (s, r) => {
        if (s === 1) { const t = aus(r, [1, 2, 3, 4, 5, 6, 1.2, 1.4, 1.6, 2.4]), v = rund(5 * t); return zahl(`Ein Ball hat nach t Sekunden die Höhe h = ${v}t − 5t², in Metern. Nach wie vielen Sekunden landet er?`, t, 's', 'Am Boden ist h = 0. Zieh t vor die Klammer.', `Landen heißt: h = 0. In beiden Teilen steckt ein t: t · (${v} − 5t) = 0. Ein Faktor muss 0 sein. t = 0 ist der Abwurf. Die Klammer ist 0 bei t = ${v} : 5 = ${de(t)}. Er landet nach ${de(t)} s.`, big(`${v}t − 5t² = 0`), { fallen: [[rund(t / 2), 'begriff', 'Dann ist der Ball ganz oben. Gefragt ist die Landung.'], [v, 'schritt', `Du hast ${v} − 5t = 0. Teile noch durch 5.`], [0, 'ablesen', 'Bei 0 wird er abgeworfen. Gesucht ist die andere Lösung.']], schritte: [[`${v} − 5t = 0. Wie groß ist 5t?`, v], ['Wie groß ist t?', t]] }); }
        if (s === 2) { const t = aus(r, [2, 3, 4, 1.5, 2.5, 1.2, 1.4, 1.6, 1.8, 2.2, 3.5]), H = rund(5 * t * t, 2); return zahl(`Ein Stein fällt von einer ${de(H)} m hohen Brücke. Seine Höhe ist h = ${de(H)} − 5t², t in Sekunden. Wann ist er unten?`, t, 's', 'Unten ist h = 0. Stell nach t² um.', `Unten heißt: h = 0. Dann ist 5t² = ${de(H)}. Geteilt durch 5: t² = ${de(t * t)}. Zwei Zahlen ergeben das quadriert: ${de(t)} und −${de(t)}. Eine negative Zeit gibt es hier nicht. Also ${de(t)} s.`, big(`${de(H)} − 5t² = 0`), { fallen: [[rund(t * t), 'schritt', 'So groß ist t². Zieh noch die Wurzel.'], [H, 'begriff', 'Das ist die Höhe der Brücke. Gefragt ist die Zeit.'], [eins(w2(H)), 'schritt', 'Teile erst durch 5, dann zieh die Wurzel.']], schritte: [['Wie groß ist t²?', rund(t * t)], ['Wie groß ist t?', t]] }); }
        const T = z(r, 2, 5), S = z(r, 1, T - 1), v = 5 * (T - S), H = 5 * T * S;
        return zahl(`Ein Ball fliegt von einem ${H} m hohen Turm: h = −5t² + ${v}t + ${H}. Nach wie vielen Sekunden landet er?`, T, 's', 'Am Boden ist h = 0. Teile dann die Gleichung durch −5.', `Landen heißt: h = 0. Teile durch −5, dann steht vorn nur t²: t² − ${T - S === 1 ? '' : T - S}t − ${T * S} = 0. pq-Formel: t = ${de((T - S) / 2)} ± √(${de((T - S) ** 2 / 4)} + ${T * S}) = ${de((T - S) / 2)} ± ${de((T + S) / 2)}, also ${T} oder −${S}. Eine negative Zeit passt nicht: ${T} s.`, big(`−5t² + ${v}t + ${H} = 0`), { fallen: [[S, 'vorzeichen', 'Setz deine Zahl ein. Ist die Höhe dann wirklich 0?'], [(T - S) / 2, 'begriff', 'Dann ist der Ball ganz oben. Gefragt ist die Landung.'], [T - S, 'begriff', 'Dann ist er wieder auf Turmhöhe. Er fällt noch weiter.']], schritte: [[`t² − ${T - S === 1 ? '' : T - S}t − ${T * S} = 0. Wie viel ist −p : 2?`, (T - S) / 2], ['Wie viel ist die Wurzel in der pq-Formel?', (T + S) / 2], ['Wie heißt die positive Lösung?', T]] });
      },
      (s, r) => {
        const x = z(r, ...[[2, 12], [5, 16], [6, 16]][s - 1]);
        if (s === 1) return zahl(`Eine positive Zahl und ihr Quadrat ergeben zusammen ${x * x + x}. Wie heißt die Zahl?`, x, '', `Nenn die Zahl x. Dann ist x² + x = ${x * x + x}.`, `Bring alles nach links: x² + x − ${x * x + x} = 0. pq-Formel: x = −0,5 ± √(0,25 + ${x * x + x}) = −0,5 ± ${de(x + .5)}, also ${x} oder −${x + 1}. Gesucht ist die positive Zahl. Probe: ${x} + ${x * x} = ${x * x + x}.`, big(`x² + x = ${x * x + x}`), { fallen: [[x * x, 'ablesen', 'Das ist das Quadrat der Zahl. Gesucht ist die Zahl selbst.'], [rund((x * x + x) / 2), 'operation', 'Die beiden Teile sind nicht gleich groß. Ein Teil ist das Quadrat.'], [x + 1, 'vorzeichen', 'Mach die Probe: Zahl plus Quadrat.']], schritte: [[`x² + x − ${x * x + x} = 0. Wie viel ist p : 2?`, .5], ['Wie viel ist die Wurzel in der pq-Formel?', x + .5], ['Wie heißt die positive Lösung?', x]] });
        const k = s === 2 ? 1 : 2, P = x * (x + k), y = s === 3 ? x + k : x;
        return zahl(s === 2 ? `Zwei aufeinanderfolgende natürliche Zahlen haben das Produkt ${P}. Wie heißt die kleinere?` : `Zwei natürliche Zahlen unterscheiden sich um 2. Ihr Produkt ist ${P}. Wie heißt die größere?`, y, '', `Nenn die kleinere Zahl x. Dann ist die größere x + ${k}.`, `Multiplizier aus und bring alles nach links: x² + ${k === 1 ? '' : k}x − ${P} = 0. pq-Formel: x = −${de(k / 2)} ± √(${de(k * k / 4)} + ${P}) = −${de(k / 2)} ± ${de(x + k / 2)}, also ${x} oder −${x + k}. Eine natürliche Zahl ist nie negativ. Die Zahlen sind ${x} und ${x + k}.`, big(`x · (x + ${k}) = ${P}`), { fallen: [[s === 2 ? x + 1 : x, 'ablesen', `Das ist die ${s === 2 ? 'größere' : 'kleinere'} Zahl. Lies die Frage noch einmal.`], [rund(P / 2), 'operation', 'Halbieren passt zu einer Summe. Hier steht ein Produkt.'], [eins(w2(P)), 'regel', 'So wäre es bei zwei gleichen Zahlen. Such ganze Zahlen in der Nähe.']], schritte: [[`x² + ${k === 1 ? '' : k}x − ${P} = 0. Wie viel ist p : 2?`, k / 2], ['Wie viel ist die Wurzel in der pq-Formel?', x + k / 2], ['Wie heißt die positive Lösung?', x], ...(s === 3 ? [['Wie heißt die größere Zahl?', y]] : [])] });
      }
    ]
  });

  // ---------- Kreis ----------
  const PI = Math.PI;
  const rand = (x, y, R, von = 0, bis = 360) => { const n = Math.max(2, Math.round((bis - von) / 6)); return Array.from({ length: n + 1 }, (_, i) => { const a = (von + (bis - von) * i / n) * PI / 180; return [rund(x + R * Math.cos(a), 3), rund(y + R * Math.sin(a), 3)]; }); };
  /** Kreis mit gestricheltem Radius oder Durchmesser */
  const kreisR = t => ({ k: 'figur', nogrid: true, poly: [[rand(3, 2.6, 2.4), 'blau']], dash: [[[3, 2.6], [5.4, 2.6]]], lab: [[4.1, 3, t]], label: 'Kreis mit Radius' });
  const kreisD = t => ({ k: 'figur', nogrid: true, poly: [[rand(3, 2.6, 2.4), 'blau']], dash: [[[.6, 2.6], [5.4, 2.6]]], lab: [[3, 3, t]], label: 'Kreis mit Durchmesser' });
  const kreisT = t => ({ k: 'figur', nogrid: true, poly: [[rand(3, 2.6, 2.4), 'blau']], lab: [[3, 2.6, t]], label: 'Kreis' });
  /** Ausschnitt mit Winkel w, tw am Winkel, tr am Radius */
  const sektor = (w, tw, tr) => { const m = w / 2 * PI / 180; return { k: 'figur', nogrid: true, poly: [[rand(3, 2.6, 2.4), 'blau'], [[[3, 2.6], ...rand(3, 2.6, 2.4, 0, w)]]], lab: [[rund(3 + 1.5 * Math.cos(m), 2), rund(2.6 + 1.5 * Math.sin(m), 2), tw], ...(tr ? [[4.2, 2.1, tr]] : [])], label: 'Kreisausschnitt' }; };
  /** Gerundete Kreisaufgabe: 3,14 statt π wird auch angenommen */
  const pz = (q, x, einheit, hint, why, pic, { fallen = [], schritte }) => zahl(q + RUND1, rund(x, 3), einheit, hint, why, pic, { tol: rund(.06 + .0006 * x, 3), show: de(x, 1), fallen: fallen.map(([a, ...m]) => [eins(a), ...m]).filter(([a]) => Math.abs(a - x) > .11 + .0006 * x), schritte: [...schritte.slice(0, -1), [schritte.at(-1), eins(x)]] });
  const bruch = w => { const g = ggt(w, 360); return `{${w / g}/${360 / g}}`; };
  /** Sechseck aus sechs gleichseitigen Dreiecken im Kreis: jede Seite ist so lang wie der Radius */
  const SECHS = { k: 'figur', nogrid: true, poly: [[rand(3, 2.6, 2.4), 'gelb'], ...[0, 1, 2, 3, 4, 5].map(i => [[[3, 2.6], ...rand(3, 2.6, 2.4, 60 * i, 60 * i + 60).filter((_, j, l) => !j || j === l.length - 1)], i % 2 ? 'blau' : 'pink'])], lab: [[3, 4.3, 'r'], [2.72, 3.5, 'r'], [3.28, 3.5, 'r']], label: 'Sechseck aus sechs gleichseitigen Dreiecken im Kreis' };
  Fertig('kreis.umfang', {
    merk: 'Umfang ist π mal Durchmesser, also gut dreimal quer durch. Den Radius verdoppelst du zuerst.',
    clip: [
      ['Wie weit kommt dein Rad mit einer Umdrehung?', kreisD('70 cm')],
      ['Dabei rollt der ganze Rand ab: der Umfang.', dial('bogen', { still: true }, 0, 360)],
      ['Sechs gleichseitige Dreiecke im Kreis: Außen liegen 6 Radien, also 3 Durchmesser.', SECHS],
      ['Der Kreis liegt außen. Wie viele Durchmesser ist sein Umfang lang?', dial('ngon', { min: 6, max: 6 }, 6), { frage: ['genau 3', 'etwas mehr als 3'], ok: 1 }],
      ['Etwas mehr: Bögen sind länger. Bei jedem Kreis ist es Pi, rund 3,14.', dial('ngon', {}, 6, 60)],
      ['Umfang ist Pi mal Durchmesser. Dein Rad: Pi mal 70, rund 220 Zentimeter.', big(['U = π · d', 'π · 70 ≈ [220] cm'])],
      ['Kennst du den Radius? Verdopple ihn zuerst.', big(['d = 2 · r', 'U = π · d'])]
    ],
    zeig: [
      ['Ein Kreis hat 4 cm Radius. Wie lang ist sein Rand?', kreisR('4 cm')],
      ['Der Durchmesser geht ganz quer durch: 2 · 4 = 8 cm.', kreisD('8 cm')],
      ['Umfang ist π mal Durchmesser: U = π · 8.', big('U = π · 8')],
      ['Mit π ≈ 3,14 sind das rund 25,1 cm. So lang ist der Rand.', big('U ≈ [25,1] cm')]
    ],
    anders: [
      ['Miss an runden Dingen nach: mit dem Maßband einmal außen herum und einmal quer durch.', tab(['in cm', 'Dose', 'Teller', 'Reifen'], ['herum', '31,4', '62,8', '188,4'], ['quer', '10', '20', '60'])],
      ['Teile jedes Mal „herum“ durch „quer“. Es kommt immer 3,14 heraus.', tab(['', 'Dose', 'Teller', 'Reifen'], ['herum : quer', '3,14', '3,14', '3,14'])],
      ['Darum gilt bei jedem Kreis: Umfang = 3,14 · Durchmesser. Diese Zahl heißt π.', big('U = π · d')]
    ],
    gen: [
      (s, r) => {
        if (s === 3) {
          const [n, lo, hi, u] = aus(r, [['Rad', 12, 14, 5], ['Einrad', 8, 10, 5], ['Rollerrad', 4, 5, 5]]), d = z(r, lo, hi) * u, k = z(r, 2, 10) * 5, x = PI * d * k / 100;
          return pz(`Ein ${n} hat ${d} cm Durchmesser. Wie viele Meter rollt es bei ${k} Umdrehungen?`, x, 'm', 'Eine Umdrehung ist einmal der Umfang.', `Bei einer Umdrehung rollt einmal der ganze Rand ab: π · ${d} cm. Bei ${k} Umdrehungen ist es ${k}-mal so weit: π · ${tsdQ(d * k)} cm. Das sind π · ${de(d * k / 100)} m, also rund ${de(x, 1)} m.`, kreisD(`${d} cm`), { fallen: [[PI * d * k, 'einheit', 'Das sind Zentimeter. Rechne noch in Meter um.'], [PI * d / 100, 'schritt', `Das ist eine Umdrehung. Es sind ${k}.`], [2 * PI * d * k / 100, 'begriff', 'Du kennst schon den Durchmesser. Verdoppeln ist hier nicht nötig.'], [d * k / 100, 'formel', 'Hier fehlt noch die Zahl π.']], schritte: [[`Wie viel ist ${d} · ${k}?`, d * k], [`Wie viele Meter sind ${d * k} cm?`, rund(d * k / 100)], 'Nimm das mal π. Wie weit ist es rund?'] });
        }
        const v = s === 1 ? z(r, 2, 30) : aus(r, [z(r, 2, 15), z(r, 3, 19) / 2]), d = s === 1 ? v : 2 * v;
        return pz(s === 1 ? `Ein Kreis hat ${v} cm Durchmesser. Wie groß ist sein Umfang?` : `Ein Kreis hat ${de(v)} cm Radius. Wie groß ist sein Umfang?`, PI * d, 'cm', s === 1 ? 'Umfang = π · Durchmesser.' : 'Der Durchmesser ist doppelt so lang wie der Radius. Bestimme ihn zuerst.', s === 1 ? `Der Rand ist bei jedem Kreis π-mal so lang wie der Durchmesser, also gut dreimal so lang. π · ${de(d)} ≈ ${de(PI * d, 1)} cm.` : `Der Rand ist π-mal so lang wie der Durchmesser. Der geht ganz quer durch, also zwei Radien weit: 2 · ${de(v)} = ${de(d)}. Dann π · ${de(d)} ≈ ${de(PI * d, 1)} cm.`, s === 1 ? kreisD(`${v} cm`) : kreisR(`${de(v)} cm`), { fallen: s === 1 ? [[2 * PI * d, 'begriff', 'Verdoppelt wird der Radius. Hier kennst du schon den Durchmesser.'], [PI * d * d / 4, 'formel', 'Das ist die Fläche. Gesucht ist der Weg außen herum.'], [3 * d, 'rechnen', 'Fast. Nimm π statt 3.']] : [[PI * v, 'begriff', 'Hier steht der Radius. Nimm den Durchmesser mal π.'], [PI * v * v, 'formel', 'Das ist die Fläche. Gesucht ist der Weg außen herum.'], [3 * d, 'rechnen', 'Fast. Nimm π statt 3.']], schritte: [...(s === 1 ? [] : [['Wie groß ist der Durchmesser?', d]]), 'Nimm den Durchmesser mal π. Wie groß ist der Umfang?'] });
      },
      (s, r) => {
        if (s < 3) { const [wo, lo, hi, dm] = aus(r, s === 1 ? [['Ein runder Tisch', 6, 16, 'dm'], ['Ein runder Teich', 3, 12, 'm'], ['Ein Trampolin', 2, 5, 'm']] : [['Ein runder Brunnen', 2, 5, 'm'], ['Ein Kreisverkehr', 8, 20, 'm'], ['Ein Zirkuszelt', 10, 24, 'm']]), v = z(r, lo, hi), d = s === 1 ? v : 2 * v; return zahl(`${wo} hat ${v} ${dm} ${s === 1 ? 'Durchmesser' : 'Radius'}. Wie lang ist der Rand etwa? Rechne mit π ≈ 3.`, 3 * d, dm, s === 1 ? 'Einmal herum ist rund dreimal quer durch.' : 'Quer durch sind es zwei Radien.', s === 1 ? `Der Rand ist π-mal so lang wie der Durchmesser. Mit π ≈ 3 rechnest du 3 · ${d} = ${3 * d}. Der Rand ist etwa ${3 * d} ${dm} lang.` : `Der Rand ist π-mal so lang wie der Durchmesser. Der ist doppelt so lang wie der Radius: 2 · ${v} = ${d}. Mit π ≈ 3: 3 · ${d} = ${3 * d}. Der Rand ist etwa ${3 * d} ${dm} lang.`, s === 1 ? kreisD(`${v} ${dm}`) : kreisR(`${v} ${dm}`), { fallen: s === 1 ? [[6 * v, 'begriff', 'Du kennst schon den Durchmesser. Verdoppeln ist hier nicht nötig.'], [2 * v, 'formel', 'Einmal herum ist länger als zweimal quer. Nimm 3 für π.']] : [[3 * v, 'begriff', 'Hier steht der Radius. Quer durch ist es doppelt so weit.'], [3 * v * v, 'formel', 'Das ist die Fläche. Gesucht ist der Rand.']], schritte: [...(s === 1 ? [] : [['Wie groß ist der Durchmesser?', d]]), ['Wie viel ist der Durchmesser mal 3?', 3 * d]] }); }
        const R = z(r, 2, 15), w = z(r, 1, 4), D = 2 * (R + w);
        return zahl(`Ein Teich hat ${R} m Radius. Ein Zaun steht ringsum mit ${w} m Abstand. Wie lang ist er etwa? Rechne mit π ≈ 3.`, 3 * D, 'm', 'Wie groß ist der Radius vom Zaun?', `Der Zaun ist ein größerer Kreis. Sein Radius: ${R} + ${w} = ${R + w} m. Sein Durchmesser ist doppelt so lang: ${D} m. Mit π ≈ 3: 3 · ${D} = ${3 * D}. Der Zaun ist etwa ${3 * D} m lang.`, kreisR(`${R} m`), { fallen: [[6 * R, 'schritt', 'Das ist der Rand vom Teich. Der Zaun steht weiter außen.'], [3 * (R + w), 'begriff', 'Das ist mit dem Radius gerechnet. Nimm den Durchmesser.'], [3 * (2 * R + w), 'schritt', 'Der Abstand kommt auf beiden Seiten dazu.']], schritte: [['Wie groß ist der Radius vom Zaun?', R + w], ['Wie groß ist der Durchmesser vom Zaun?', D], ['Wie viel ist das mal 3?', 3 * D]] });
      }
    ]
  });
  const quad4 = n => ({ k: 'figur', poly: [[rand(4, 4, 3), 'blau'], ...[[4, 4], [1, 4], [1, 1], [4, 1]].slice(0, n).map(([x, y]) => [[[x, y], [x + 3, y], [x + 3, y + 3], [x, y + 3]], 'pink'])], lab: [[5.5, 5.5, 'r · r']], label: 'Kreis und Quadrate mit der Seite r' });
  Fertig('kreis.flaeche', {
    merk: 'Radius mal Radius, dann mal π. Kennst du den Durchmesser, halbiere ihn zuerst.',
    clip: [
      ['Wie groß ist die Fläche einer Pizza? Ein Trick hilft!', kreisT('?')],
      ['Schneid sie in Stücke und leg sie abwechselnd hin.', dial('torte', {}, 4)],
      ['Je mehr Stücke, desto glatter wird es. Fast ein Rechteck!', dial('torte', { max: 22 }, 4, 22)],
      ['Die Höhe ist ein Radius. Und die Breite?', dial('torte', { min: 22, max: 22 }, 22), { frage: ['der ganze Rand', 'der halbe Rand'], ok: 1 }],
      ['Der halbe Rand! Die Hälfte der Bögen liegt oben, die andere unten.', dial('torte', { min: 8, max: 8 }, 8)],
      ['Der ganze Rand ist Pi mal d, also 2 mal Pi mal r. Der halbe: Pi mal r.', big(['ganz: 2 · π · r', 'halb: [π · r]'])],
      ['Breite mal Höhe ist Pi mal r mal r.', big('A = π · r · r')],
      ['Bei 3 Zentimetern Radius: Pi mal 9, rund 28,3.', big('π · 9 ≈ [28,3] cm²')]
    ],
    zeig: [
      ['Ein Kreis hat 10 cm Durchmesser. Wie groß ist seine Fläche?', kreisD('10 cm')],
      ['Du brauchst den Radius: 10 : 2 = 5 cm.', kreisR('5 cm')],
      ['Radius mal Radius: 5 · 5 = 25.', big('5 · 5 = [25]')],
      ['Mal π: Das sind rund 78,5 cm².', big('π · 25 ≈ [78,5]')]
    ],
    anders: [
      ['Leg ein Quadrat an den Kreis. Seine Seite ist der Radius.', quad4(1)],
      ['Vier solche Quadrate sind mehr als der Kreis. Die Ecken stehen über.', quad4(4)],
      ['Etwas mehr als drei Quadrate füllen ihn. Genau sind es π Quadrate.', big('A = π · r²')]
    ],
    gen: [
      (s, r) => {
        if (s === 3) { const i = z(r, 1, 7), R = i + z(r, 1, 5), x = PI * (R * R - i * i); return pz(`Ein Ring hat außen ${R} cm Radius und innen ${i} cm Radius. Wie groß ist seine Fläche?`, x, 'cm²', 'Nimm den großen Kreis und zieh das Loch ab.', `Der Ring ist der große Kreis ohne das Loch. Großer Kreis: π · ${R} · ${R} = π · ${R * R}. Loch: π · ${i} · ${i} = π · ${i * i}. Zieh ab: π · ${R * R - i * i} ≈ ${de(x, 1)} cm².`, { k: 'figur', nogrid: true, poly: [[rand(3, 2.6, 2.4), 'gelb'], [rand(3, 2.6, 1.3), 'blau']], lab: [[3, 2.6, 'Loch']], label: 'Kreisring' }, { fallen: [[PI * (R - i) ** 2, 'vorrang', 'Quadriere jeden Radius für sich. Zieh erst danach ab.'], [PI * R * R, 'schritt', 'Das ist der ganze Kreis. Das Loch muss noch weg.'], [PI * (R * R + i * i), 'operation', 'Das Loch gehört nicht dazu. Zieh es ab.'], [2 * PI * (R - i), 'formel', 'Bei der Fläche rechnest du Radius mal Radius.']], schritte: [[`Wie viel ist ${R}²?`, R * R], [`Wie viel ist ${i}²?`, i * i], ['Wie viel ist der Unterschied?', R * R - i * i], 'Nimm das mal π. Wie groß ist die Fläche?'] }); }
        const v = s === 1 ? z(r, 2, 12) : 2 * z(r, 2, 12), R = s === 1 ? v : v / 2;
        return pz(`Ein Kreis hat ${v} cm ${s === 1 ? 'Radius' : 'Durchmesser'}. Wie groß ist seine Fläche?`, PI * R * R, 'cm²', s === 1 ? 'Rechne Radius mal Radius, dann mal π.' : 'Halbiere zuerst den Durchmesser.', s === 1 ? `Umgelegte Tortenstücke ergeben fast ein Rechteck. Breite: der halbe Rand, π · ${R}. Höhe: der Radius, ${R}. Darum ist die Fläche π · ${R} · ${R} = π · ${R * R} ≈ ${de(PI * R * R, 1)} cm².` : `Du brauchst den Radius, also den halben Durchmesser: ${v} : 2 = ${R}. Der Kreis ist so groß wie π Quadrate mit dieser Seite: π · ${R} · ${R} = π · ${R * R} ≈ ${de(PI * R * R, 1)} cm².`, s === 1 ? kreisR(`${v} cm`) : kreisD(`${v} cm`), { fallen: [...(s === 1 ? [] : [[PI * v * v, 'begriff', 'Hier steht der Durchmesser. Halbiere ihn zuerst.']]), [2 * PI * R, 'formel', 'Das ist der Rand. Gesucht ist die Fläche innen.'], [R * R, 'schritt', 'Das ist ein Quadrat. Nimm es noch mal π.'], [PI * PI * R * R, 'vorrang', 'Quadriere den Radius, nicht das π.']], schritte: [...(s === 1 ? [] : [['Wie groß ist der Radius?', R]]), [`Wie viel ist ${R} · ${R}?`, R * R], 'Nimm das mal π. Wie groß ist die Fläche?'] });
      },
      (s, r) => {
        if (s === 3) { const [k, wort] = aus(r, [[2, 'doppelt'], [3, 'dreimal'], [4, 'viermal'], [5, 'fünfmal'], [10, 'zehnmal'], [6, 'sechsmal']]), was = aus(r, ['Pizza', 'Torte', 'Zielscheibe']); return zahl(`Der Radius einer ${was} wird ${wort} so groß. Wievielmal so groß wird die Fläche?`, k * k, '-mal', 'Probiere es mit Radius 1 und dem neuen Radius aus.', `In der Fläche π · r · r steckt der Radius zweimal. Aus r · r wird ${k}r · ${k}r = ${k * k} · r · r. Die Fläche wird also ${k * k}-mal so groß, nicht ${k}-mal.`, big(`r → ${k} · r`), { fallen: [[k, 'regel', 'Der Kreis wird in beide Richtungen größer, nicht in eine.'], [2 * k, 'rechnen', 'Rechne mal sich selbst, nicht mal 2.'], [k * k * k, 'begriff', 'Das wäre ein Rauminhalt. Eine Fläche hat zwei Richtungen.']], schritte: [['Wie viel ist r · r bei r = 1?', 1], [`Wie viel ist r · r bei r = ${k}?`, k * k]] }); }
        const v = s === 1 ? z(r, 2, 12) : 2 * z(r, 2, 10), R = s === 1 ? v : v / 2, was = aus(r, R < 5 ? ['rundes Beet', 'runder Teich'] : ['runder Teich', 'runder Platz']);
        return zahl(`Ein ${was} hat ${v} m ${s === 1 ? 'Radius' : 'Durchmesser'}. Wie groß ist die Fläche etwa? Rechne mit π ≈ 3.`, 3 * R * R, 'm²', s === 1 ? 'Rechne Radius mal Radius. Das passt gut dreimal in den Kreis.' : 'Du brauchst den Radius, nicht den Durchmesser.', `${s === 1 ? '' : `Erst der Radius, der halbe Durchmesser: ${v} : 2 = ${R}. `}Ein Quadrat mit der Seite r ist ${R} · ${R} = ${R * R} m² groß. Der Kreis ist so groß wie π solche Quadrate, also etwa 3: 3 · ${R * R} m² = ${3 * R * R} m².`, s === 1 ? kreisR(`${v} m`) : kreisD(`${v} m`), { fallen: [...(s === 1 ? [] : [[3 * v * v, 'begriff', 'Hier steht der Durchmesser. Halbiere ihn zuerst.']]), [6 * R, 'formel', 'Das ist der Rand. Gesucht ist die Fläche.'], [9 * R * R, 'vorrang', 'Quadriere den Radius, nicht die 3.'], [R * R, 'schritt', 'Das ist ein Quadrat. Nimm es noch mal 3.']], schritte: [...(s === 1 ? [] : [['Wie groß ist der Radius?', R]]), [`Wie viel ist ${R} · ${R}?`, R * R], ['Wie viel ist das mal 3?', 3 * R * R]] });
      }
    ]
  });
  Fertig('kreis.radius', {
    merk: 'Rückwärts: erst durch π teilen. Beim Umfang dann halbieren, bei der Fläche die Wurzel ziehen.',
    clip: [
      ['Wie dick ist dieser Baum? Ganz ohne Säge!', kreisD('?')],
      ['Leg ein Band herum. Es ist 157 Zentimeter lang.', big('U = 157 cm')],
      ['Der Umfang war Pi mal d. Wie kommst du zurück?', big(['d [· π] = U', 'U [?] = d']), { frage: ['mal Pi', 'geteilt durch Pi'], ok: 1 }],
      ['Geteilt, das kehrt das Malnehmen um: 157 durch Pi ist rund 50.', big('157 : π ≈ [50] cm')],
      ['Der Baum ist 50 Zentimeter dick, sein Radius 25.', kreisD('50 cm')],
      ['Neue Aufgabe: Fläche 28,3. Sie war Pi mal r mal r. Durch Pi: r mal r ist 9.', big(['A = π · r · r', '28,3 : π ≈ [9]'])],
      ['Dann die Wurzel ziehen: Der Radius ist 3.', big(['r · r = 9', 'r = √9 = [3]'])],
      ['Rückwärts heißt: den letzten Schritt zuerst umkehren.', big(['U → : π → : 2 → r', 'A → : π → √ → r'])]
    ],
    zeig: [
      ['Ein Kreis hat 78,5 cm² Fläche. Wie groß ist sein Radius?', kreisT('78,5 cm²')],
      ['Die Fläche ist π · r · r. Zuletzt kam „mal π“. Teile darum zuerst durch π.', big('78,5 : π ≈ [25]')],
      ['Jetzt weißt du: r · r ist rund 25.', big('r · r ≈ 25')],
      ['Zieh die Wurzel: 5 · 5 = 25. Der Radius ist rund 5 cm.', kreisR('5 cm')]
    ],
    anders: [
      ['Du kannst auch probieren. Gesucht ist der Radius zur Fläche 50,3 cm². Mit r = 3: π · 9 ≈ 28,3. Zu klein.', tab(['r', '3', '5', '4'], ['π · r · r', '28,3', '…', '…'])],
      ['Mit r = 5: π · 25 ≈ 78,5. Zu groß. Der Radius liegt also zwischen 3 und 5.', tab(['r', '3', '5', '4'], ['π · r · r', '28,3', '78,5', '…'])],
      ['Mit r = 4: π · 16 ≈ 50,3. Das passt. Der Radius ist rund 4 cm.', tab(['r', '3', '5', '4'], ['π · r · r', '28,3', '78,5', '50,3'])]
    ],
    gen: [
      (s, r) => {
        const R = z(r, s === 3 ? 3 : 2, 6 + 3 * s), gd = s === 1 && r() < .5;
        if (s === 1) return zahl(`Ein Kreis hat den Umfang ${2 * R} · π cm, kurz ${2 * R}π cm. Wie groß ist sein ${gd ? 'Durchmesser' : 'Radius'}?`, gd ? 2 * R : R, 'cm', 'Die Zahl vor dem π wird mit π malgenommen. Der Umfang ist π · d. Was ist dann d?', `Der Umfang ist immer π mal Durchmesser. Hier steht ${2 * R} · π. Die Zahl vor dem π ist also der Durchmesser: ${2 * R} cm.${gd ? '' : ` Der Radius ist die Hälfte: ${2 * R} : 2 = ${R} cm.`}`, kreisT(`U = ${2 * R}π`), { fallen: gd ? [[R, 'begriff', 'Das ist der Radius. Gefragt ist der Durchmesser.'], [4 * R, 'operation', 'Teile durch π. Mehr ist nicht nötig.']] : [[2 * R, 'begriff', 'Das ist der Durchmesser. Gefragt ist der Radius.'], [4 * R, 'operation', 'Vom Durchmesser zum Radius halbierst du.']], schritte: [['Teile durch π. Wie groß ist der Durchmesser?', 2 * R], ...(gd ? [] : [['Wie groß ist der Radius?', R]])] });
        if (s === 2) return zahl(`Ein Kreis hat die Fläche ${R * R}π cm². Wie groß ist sein Radius?`, R, 'cm', 'Die Zahl vor dem π wird mit π malgenommen. Die Fläche ist π · r · r. Was ist dann r · r?', `Die Fläche ist immer π · r · r. Hier steht ${R * R} · π. Also ist r · r = ${R * R}. Welche Zahl mal sich selbst ergibt ${R * R}? Die Wurzel: r = ${R} cm.`, kreisT(`A = ${R * R}π`), { fallen: [[R * R, 'schritt', 'So groß ist r · r. Zieh noch die Wurzel.'], [R * R / 2, 'operation', 'Halbieren passt zum Umfang. Bei der Fläche ziehst du die Wurzel.'], [2 * R, 'begriff', 'Das ist der Durchmesser. Gefragt ist der Radius.']], schritte: [['Wie groß ist r · r?', R * R], ['Wie groß ist r?', R]] });
        const vonA = r() < .5;
        return vonA ? zahl(`Ein Kreis hat die Fläche ${R * R}π cm². Sein Umfang ist ?π cm. Welche Zahl gehört vor das π?`, 2 * R, '', 'Bestimme zuerst den Radius.', `Der Radius verbindet beides. Fläche π · r · r = ${R * R}π heißt r · r = ${R * R}, also r = ${R}. Der Umfang ist π mal Durchmesser: 2 · ${R} = ${2 * R}. Vor dem π steht ${2 * R}.`, kreisT(`A = ${R * R}π`), { fallen: [[R, 'schritt', 'Das ist der Radius. Beim Umfang brauchst du den Durchmesser.'], [R * R, 'begriff', 'So groß ist r · r. Gesucht ist der Umfang.'], [2 * R * R, 'schritt', 'Zieh erst die Wurzel, dann verdopple.']], schritte: [['Wie groß ist r · r?', R * R], ['Wie groß ist r?', R], ['Wie groß ist der Durchmesser?', 2 * R]] })
          : zahl(`Ein Kreis hat den Umfang ${2 * R}π cm. Seine Fläche ist ?π cm². Welche Zahl gehört vor das π?`, R * R, '', 'Bestimme zuerst den Radius.', `Der Radius verbindet beides. Umfang π · d = ${2 * R}π heißt d = ${2 * R}, also r = ${2 * R} : 2 = ${R}. Die Fläche ist π · r · r: ${R} · ${R} = ${R * R}. Vor dem π steht ${R * R}.`, kreisT(`U = ${2 * R}π`), { fallen: [[4 * R * R, 'begriff', 'Quadriere den Radius, nicht den Durchmesser.'], [R, 'schritt', 'Das ist der Radius. Quadriere ihn noch.'], [2 * R, 'begriff', 'Das ist der Durchmesser. Gesucht ist die Fläche.']], schritte: [['Wie groß ist der Durchmesser?', 2 * R], ['Wie groß ist der Radius?', R], ['Wie viel ist r · r?', R * R]] });
      },
      (s, r) => {
        if (s === 1) { const U = z(r, 25, 99), was = aus(r, ['Baumstamm', 'Topf', 'Eimer']); return pz(`Um einen runden ${was} passt ein Band von ${U} cm. Wie groß ist der Durchmesser?`, U / PI, 'cm', 'Der Umfang ist π · d. Rechne rückwärts.', `Das Band ist der Umfang, also π mal Durchmesser. Teilen kehrt das Malnehmen um: ${U} : π ≈ ${de(U / PI, 1)}. Quer durch sind es rund ${de(U / PI, 1)} cm, weniger als außen herum.`, kreisT(`U = ${U} cm`), { fallen: [[U * PI, 'operation', 'Quer durch ist es kürzer als außen herum. Teile durch π.'], [U / PI / 2, 'begriff', 'Das ist der Radius. Gefragt ist der Durchmesser.'], [U / 2, 'formel', 'Halbieren reicht nicht. Teile durch π.']], schritte: ['Wie viel ist der Umfang geteilt durch π?'] }); }
        const A = z(r, s === 2 ? 10 : 30, s === 2 ? 90 : 400), R = w2(A / PI), gd = s === 3, x = gd ? 2 * R : R;
        return pz(`Ein Kreis hat die Fläche ${A} cm². Wie groß ist sein ${gd ? 'Durchmesser' : 'Radius'}?`, x, 'cm', 'Teile durch π. Dann kennst du r · r.', `Die Fläche ist π · r · r. Kehr zuerst das Malnehmen mit π um: ${A} : π ≈ ${de(A / PI, 2)}. Das ist r · r. Die Wurzel daraus: r ≈ ${de(R, gd ? 2 : 1)} cm.${gd ? ` Der Durchmesser ist doppelt so lang: rund ${de(x, 1)} cm.` : ''}`, kreisT(`${A} cm²`), { fallen: [[A / PI, 'schritt', 'So groß ist r · r. Zieh noch die Wurzel.'], [w2(A), 'schritt', 'Teile zuerst durch π, dann zieh die Wurzel.'], [gd ? R : 2 * R, 'begriff', gd ? 'Das ist der Radius. Gefragt ist der Durchmesser.' : 'Das ist der Durchmesser. Gefragt ist der Radius.'], [A / PI / 2, 'operation', 'Halbieren passt zum Umfang. Bei der Fläche ziehst du die Wurzel.']], schritte: [gd ? 'Teile durch π, zieh die Wurzel, verdopple. Was kommt heraus?' : 'Teile durch π und zieh die Wurzel. Was kommt heraus?'] });
      }
    ]
  });
  const WK = [[[90, 180, 60], [90, 60, 120, 180, 45]], [[45, 120, 30, 72, 270], [40, 30, 72, 36, 270]], [[36, 40, 80, 100, 150, 210, 240], [20, 50, 80, 100, 140, 200, 300]]];
  Fertig('kreis.bogen', {
    merk: 'Erst der ganze Rand, dann der Anteil: Winkel durch 360.',
    clip: [
      ['Wie viel knuspriger Rand hängt an deinem Pizzastück?', sektor(60, '60°', '15 cm')],
      ['Das Randstück heißt Bogen. Zum Stück gehört der Winkel 60 Grad an der Spitze.', { ...sektor(60, '60°'), dash: [rand(3, 2.6, 2.4, 0, 60)] }],
      ['Der ganze Rand wäre 2 mal Pi mal 15, rund 94 Zentimeter.', kreisR('15 cm')],
      ['Dein Stück hat 60 von 360 Grad. Welcher Anteil ist das?', big('60 von 360'), { frage: ['ein Drittel', 'ein Sechstel'], ok: 1 }],
      ['Ein Sechstel! Sechs solche Stücke füllen den Kreis.', { k: 'torte', n: 6, f: 1 }],
      ['94 geteilt durch 6 sind rund 16 Zentimeter Rand.', big('94 : 6 ≈ [16] cm')],
      ['Ganzer Rand mal Anteil. So geht es bei jedem Winkel.', big(['b = 2 · π · r', '· {Winkel/360}'])]
    ],
    zeig: [
      ['Der Radius ist 8 cm, der Winkel 90°. Wie lang ist der Bogen?', sektor(90, '90°', '8 cm')],
      ['Der ganze Umfang: 2 · π · 8, das sind rund 50,3 cm.', big('2 · π · 8 ≈ 50,3')],
      ['90 von 360 Grad sind {1/4}.', big('{90/360} = [{1/4}]')],
      ['50,3 : 4 ist rund 12,6. Der Bogen ist rund 12,6 cm lang.', big('50,3 : 4 ≈ [12,6]')]
    ],
    anders: [
      ['Denk an eine Uhr. Der große Zeiger ist 10 cm lang.', kreisR('10 cm')],
      ['In einer Stunde läuft seine Spitze einmal rundherum: rund 62,8 cm.', dial('bogen', { still: true }, 15, 360)],
      ['In einer Viertelstunde schafft sie ein Viertel davon: rund 15,7 cm.', big('62,8 : 4 = [15,7]')]
    ],
    gen: [
      (s, r) => {
        const w = aus(r, WK[s - 1][0]), R = z(r, 2, 6 + 4 * s), x = PI * R * w / 180;
        return pz(`Ein Kreis hat ${R} cm Radius. Wie lang ist der Bogen zu ${w}°?`, x, 'cm', 'Wie lang wäre der ganze Rand? Welcher Teil davon ist es?', `Der Bogen ist ein Teil vom ganzen Rand. Ganzer Rand: 2 · π · ${R} = π · ${2 * R}. Der Anteil ist ${w}° von 360°, also ${bruch(w)}. ${bruch(w)} von π · ${2 * R} sind rund ${de(x, 1)} cm.`, sektor(w, `${w}°`, w > 270 ? '' : `${R} cm`), { fallen: [[2 * PI * R, 'schritt', `Das ist der ganze Rand. Du brauchst den Teil für ${w}°.`], [x / 2, 'begriff', 'Hier steht der Radius. Für den ganzen Rand brauchst du den Durchmesser.'], [PI * R * R * w / 360, 'formel', 'Das ist die Fläche vom Stück. Gesucht ist der Rand.']], schritte: [['Wie groß ist der Durchmesser?', 2 * R], 'Nimm ihn mal π und mal den Anteil. Wie lang ist der Bogen?'] });
      },
      (s, r) => {
        const w = aus(r, WK[s - 1][1]), g = ggt(w, 360), U = s === 3 ? aus(r, [12, 18, 24, 36, 72, 90, 120, 180].filter(u => u * w % 360 === 0)) : 360 / g * z(r, 2, s === 1 ? 9 : 5), b = U * w / 360;
        if (s < 3) return zahl(`Ein Kreis hat ${U} cm Umfang. Wie lang ist der Bogen zu ${w}°?`, b, 'cm', `Welcher Teil von 360° sind ${w}°?`, `Der Bogen hat am Rand denselben Anteil wie der Winkel an 360°. ${w}° sind ${bruch(w)} davon. ${bruch(w)} von ${U} cm: ${U} : ${360 / g}${w / g > 1 ? ` · ${w / g}` : ''} = ${b} cm.`, sektor(w, `${w}°`), { fallen: [[U - b, 'begriff', 'Das ist der Rest vom Rand. Gesucht ist der Bogen am gelben Stück.'], [rund(U * w / 180), 'regel', 'Der ganze Kreis hat 360°, nicht 180°.'], ...(w / g > 1 ? [[U * g / 360, 'schritt', `Der Anteil ist ${bruch(w)}. Nimm noch mal ${w / g}.`]] : []), [rund(U / w, 2), 'operation', 'Der Winkel ist nicht der Teiler. Rechne aus, wie oft er in 360° passt.']], schritte: [[`Wie viel sind ${g}°, also ${g === 180 ? 'die Hälfte' : `der ${360 / g}. Teil`} von ${U} cm?`, U * g / 360], ...(w / g > 1 ? [[`Wie viel ist das mal ${w / g}?`, b]] : [])] });
        return zahl(`Ein Kreis hat ${U} cm Umfang. Ein Bogen ist ${b} cm lang. Wie groß ist sein Winkel?`, w, '°', 'Welcher Teil vom ganzen Rand ist der Bogen?', `Der Winkel hat an 360° denselben Anteil wie der Bogen am ganzen Rand. ${b} von ${U} sind ${bruch(w)}. ${bruch(w)} von 360°: 360° : ${360 / g}${w / g > 1 ? ` · ${w / g}` : ''} = ${w}°.`, big(['ganz: ' + U + ' cm', 'Bogen: ' + b + ' cm']), { fallen: [[360 - w, 'begriff', 'Das ist der Winkel vom restlichen Kreis.'], [w / 2, 'regel', 'Der ganze Kreis hat 360°, nicht 180°.'], [rund(b / U * 100, 1), 'einheit', 'Das ist der Anteil in Prozent. Gefragt ist der Winkel in Grad.']], schritte: [[`Wie viel Grad gehören zu 1 cm? Rechne 360 : ${U}.`, 360 / U], [`Wie viel Grad sind es dann bei ${b} cm?`, w]] });
      }
    ]
  });
  Fertig('kreis.ausschnitt', {
    merk: 'Erst die ganze Kreisfläche, dann der Anteil: Winkel durch 360.',
    clip: [
      ['Ein Viertel der Riesenpizza oder eine ganze kleine?', sektor(90, '1/4', '20 cm')],
      ['Die Riesenpizza hat 20 Zentimeter Radius. Ganz: Pi mal 20 mal 20, rund 1257.', big('π · 20 · 20 ≈ 1257')],
      ['Dein Stück ist ein Kreisausschnitt: 90 von 360 Grad. Was rechnest du?', sektor(90, '90°', '20 cm'), { frage: ['1257 : 4', '1257 : 90'], ok: 0 }],
      ['Durch 4, denn 90 passt 4-mal in 360. Das Stück hat rund 314 Quadratzentimeter.', big(['{90/360} = {1/4}', '1257 : 4 ≈ [314]'])],
      ['Die kleine Pizza hat 10 Zentimeter Radius: Pi mal 10 mal 10, auch rund 314!', big('π · 10 · 10 ≈ [314]')],
      ['Gleich viel Pizza! Merk dir: ganze Kreisfläche mal Anteil.', big(['A = π · r²', '· {Winkel/360}'])]
    ],
    zeig: [
      ['Der Radius ist 6 cm, der Winkel 120°. Wie groß ist die gelbe Fläche?', sektor(120, '120°', '6 cm')],
      ['Der ganze Kreis: π · 6 · 6, das sind rund 113,1 cm².', big('π · 36 ≈ 113,1')],
      ['120 von 360 Grad sind {1/3}.', big('{120/360} = [{1/3}]')],
      ['113,1 : 3 = 37,7. Das Stück ist rund 37,7 cm² groß.', big('113,1 : 3 = [37,7]')]
    ],
    anders: [
      ['Eine Torte ist oben 200 cm² groß. Wie viel hat ein Stück mit 45°?', { k: 'torte', list: [['45°', 12.5, 'gelb'], ['', 87.5, '#fff']] }],
      ['Wie oft passen 45° in 360°? Genau 8-mal.', { k: 'torte', list: Array.from({ length: 8 }, (_, i) => ['', 12.5, i % 2 ? 'blau' : 'gelb']) }],
      ['Also teilst du durch 8: 200 : 8 = 25 cm².', big('200 : 8 = [25]')]
    ],
    gen: [
      (s, r) => {
        const w = aus(r, WK[s - 1][0]), R = z(r, 2, 6 + 2 * s), x = PI * R * R * w / 360;
        return pz(`Ein Kreis hat ${R} cm Radius. Wie groß ist der Ausschnitt mit ${w}°?`, x, 'cm²', 'Wie groß wäre der ganze Kreis? Welcher Teil davon ist es?', `Der Ausschnitt ist ein Teil vom ganzen Kreis. Ganzer Kreis: π · ${R} · ${R} = π · ${R * R}. Der Anteil ist ${w}° von 360°, also ${bruch(w)}. ${bruch(w)} von π · ${R * R} sind rund ${de(x, 1)} cm².`, sektor(w, `${w}°`, w > 270 ? '' : `${R} cm`), { fallen: [[PI * R * R, 'schritt', `Das ist der ganze Kreis. Du brauchst den Teil für ${w}°.`], [PI * R * w / 180, 'formel', 'Das ist die Länge vom Bogen. Gesucht ist die Fläche.'], [R * R * w / 360, 'schritt', 'Hier fehlt noch das π.'], [2 * x, 'regel', 'Der ganze Kreis hat 360°, nicht 180°.']], schritte: [[`Wie viel ist ${R} · ${R}?`, R * R], 'Nimm das mal π und mal den Anteil. Wie groß ist das Stück?'] });
      },
      (s, r) => {
        const w = aus(r, WK[s - 1][1]), g = ggt(w, 360), n = 360 / g, was = aus(r, ['Eine Pizza', 'Eine Torte', 'Ein runder Käse']), A = s === 3 ? aus(r, (was === 'Ein runder Käse' ? [72, 90, 120, 180] : [450, 720, 900]).filter(u => u * w % 360 === 0)) : n * z(r, Math.ceil(150 / n), Math.floor(600 / n)), b = A * w / 360;
        if (s < 3) return zahl(`${was} ist ${A} cm² groß. Wie groß ist ein Stück mit ${w}°?`, b, 'cm²', `Welcher Teil von 360° sind ${w}°?`, `Das Stück hat an der Fläche denselben Anteil wie sein Winkel an 360°. ${w}° sind ${bruch(w)} davon. ${bruch(w)} von ${A} cm²: ${A} : ${n}${w / g > 1 ? ` · ${w / g}` : ''} = ${b} cm².`, sektor(w, `${w}°`), { fallen: [[A - b, 'begriff', 'Das ist der Rest. Gesucht ist das gelbe Stück.'], [rund(A * w / 180), 'regel', 'Der ganze Kreis hat 360°, nicht 180°.'], ...(w / g > 1 ? [[A * g / 360, 'schritt', `Der Anteil ist ${bruch(w)}. Nimm noch mal ${w / g}.`]] : []), [rund(A / w, 2), 'operation', 'Der Winkel ist nicht der Teiler. Rechne aus, wie oft er in 360° passt.']], schritte: [[`Wie viel ist ${g === 180 ? 'die Hälfte' : `der ${360 / g}. Teil`} von ${A} cm²?`, A * g / 360], ...(w / g > 1 ? [[`Wie viel ist das mal ${w / g}?`, b]] : [])] });
        return zahl(`${was} ist ${A} cm² groß. Ein Stück davon hat ${b} cm². Wie groß ist sein Winkel?`, w, '°', 'Welcher Teil der ganzen Fläche ist das?', `Der Winkel hat an 360° denselben Anteil wie das Stück an der ganzen Fläche. ${b} von ${A} sind ${bruch(w)}. ${bruch(w)} von 360°: 360° : ${n}${w / g > 1 ? ` · ${w / g}` : ''} = ${w}°.`, big(['ganz: ' + A + ' cm²', 'Stück: ' + b + ' cm²']), { fallen: [[360 - w, 'begriff', 'Das ist der Winkel vom Rest.'], [w / 2, 'regel', 'Der ganze Kreis hat 360°, nicht 180°.'], [rund(b / A * 100, 1), 'einheit', 'Das ist der Anteil in Prozent. Gefragt ist der Winkel in Grad.']], schritte: [[`Wie viel Grad gehören zu 1 cm²? Rechne 360 : ${A}.`, 360 / A], [`Wie viel Grad sind es dann bei ${b} cm²?`, w]] });
      }
    ]
  });
  /** Winkel in Grad als Vielfaches von π */
  const piB = (w, halb = 180) => { const g = ggt(w, halb), p = w / g, q = halb / g, o = p === 1 ? 'π' : `${p}π`; return q === 1 ? o : `{${o}/${q}}`; };
  Fertig('kreis.bogenmass', {
    merk: '180° sind π. Alles andere rechnest du daraus aus.',
    clip: [
      ['Winkel kannst du mit einem Faden messen!', kreisR('1')],
      ['Leg ihn um einen Kreis mit Radius 1. Je größer der Winkel, desto länger der Bogen.', dial('bogen', { still: true }, 0, 360)],
      ['Die Länge dieses Bogens heißt Bogenmaß. Der ganze Rand ist 2 mal Pi mal 1: 2 Pi.', big(['2 · π · 1', '360° = [2π]'])],
      ['Wie lang ist dann der halbe Rand?', dial('bogen', { min: 180, max: 180 }, 180), { frage: ['2π', 'π'], ok: 1 }],
      ['Genau Pi! 180 Grad haben also das Bogenmaß Pi.', big('180° = [π]')],
      ['90 Grad sind die Hälfte davon: Pi Halbe.', sektor(90, '90°')],
      ['Und 60 Grad ein Drittel: Pi Drittel.', reihe('180° = π', '90° = {π/2}', '60° = {π/3}')]
    ],
    zeig: [
      ['Wie groß sind 45° im Bogenmaß?', sektor(45, '45°')],
      ['Du weißt: 180° sind π.', big('180° = π')],
      ['45° passen 4-mal in 180°. Also ist es ein Viertel von π.', big('45° = [{π/4}]')],
      ['Als Kommazahl: 3,14 : 4 ist rund 0,79.', big('{π/4} ≈ 0,79')]
    ],
    anders: [
      ['Schneid einen Faden ab, genau so lang wie der Radius.', kreisR('r')],
      ['Leg ihn auf den Rand. Der Winkel dazu hat das Bogenmaß 1.', sektor(57.3, '1', 'r')],
      ['Das sind rund 57°. Für den halben Kreis brauchst du π Fäden.', big('180 : π ≈ 57')]
    ],
    gen: [
      (s, r) => {
        const w = aus(r, [[90, 60, 45, 30, 36, 20, 18, 15, 12, 10], [120, 135, 150, 270, 108, 72, 144, 162, 54, 126], [40, 75, 210, 225, 300, 315, 100, 80, 50, 140, 160, 200]][s - 1]), f1 = [piB(w, 360), 'regel', 'Zu 360° gehört 2π. Zu π gehören 180°.'], f2 = w * 2 <= 360 ? [piB(w * 2), 'rechnen', 'Rechne nach: Wie oft passt der Winkel in 180°?'] : [piB(360 - w), 'begriff', 'Das ist der Winkel vom Rest. Miss den gelben Winkel.'];
        return wahl(r, `Wie groß sind ${w}° im Bogenmaß?`, piB(w), [f1, f2], '180° sind π. Welcher Teil davon ist der Winkel?', `Der halbe Rand beim Radius 1 ist π lang. Darum gehört zu 180° das Bogenmaß π. ${w}° sind ${piB(w).replace(/(\d)π/, '$1').replace('π', '1')} von 180°. Also ist es ${piB(w).replace(/(\d)π/, '$1').replace('π', '1')} von π: ${piB(w)}.`, sektor(w, w < 25 ? '' : `${w}°`), { schritte: [[`Wie viel ist ${w} : 180? Runde auf zwei Stellen.`, rund(w / 180, 2)]] });
      },
      (s, r) => {
        const w = aus(r, [[90, 60, 45, 30, 36, 20, 18, 15, 12, 10], [120, 135, 150, 270, 240, 72, 108, 54, 126, 216], [40, 75, 210, 225, 300, 315, 100, 80, 144, 162]][s - 1]), t = piB(w), g = ggt(w, 180), p = w / g, q = 180 / g;
        return zahl(`Ein Winkel hat das Bogenmaß ${t}. Wie viel Grad sind das?`, w, '°', 'Setz für π die 180° ein.', `Zu π gehören 180°, der halbe Kreis. ${t} heißt also: ${p === 1 ? '' : `${p} mal `}180° geteilt durch ${q}. ${p === 1 ? '' : `${p} · `}180° : ${q} = ${w}°.`, big(`${t} = ?`), { fallen: [[2 * w, 'regel', 'Zu π gehören 180°, nicht 360°.'], ...(p > 1 ? [[g, 'schritt', `Das ist ein Teil. Nimm noch mal ${p}.`]] : []), [Math.abs(180 - w), 'begriff', 'Das ist der Unterschied zu 180°. Gesucht ist der Winkel selbst.'], [q, 'ablesen', 'Das steht unter dem Bruchstrich. Teile 180 durch diese Zahl.']], schritte: [[`Wie viel ist 180 : ${q}?`, g], ...(p > 1 ? [[`Wie viel ist das mal ${p}?`, w]] : [])] });
      },
      (s, r) => {
        const w = s === 1 ? aus(r, [90, 60, 45, 30, 36, 20, 18, 15, 12, 10]) : s === 2 ? 5 * z(r, 3, 50) : z(r, 11, 350), zu = s > 1 && r() < .4, b = w * PI / 180;
        if (zu) { const B = s === 2 ? z(r, 2, 12) / 2 : z(r, 3, 60) / 10, x = B * 180 / PI; return pz(`Ein Winkel hat das Bogenmaß ${de(B)}. Wie viel Grad sind das?`, x, '°', 'Zu π gehören 180°. Wie viel Grad gehören zu 1?', `Zum Bogenmaß π gehören 180°. Zum Bogenmaß 1 gehören also 180° : π, rund 57,3°. Das nimmst du mal ${de(B)}: ${de(B)} · 180° : π ≈ ${de(x, 1)}°.`, big(`${de(B)} = ? °`), { fallen: [[B * 360 / PI, 'regel', 'Zu π gehören 180°, nicht 360°.'], [B * PI / 180, 'operation', 'So rechnest du von Grad ins Bogenmaß. Hier geht es zurück.'], [B * 180, 'schritt', 'Teile noch durch π.']], schritte: [[`Wie viel ist ${de(B)} · 180?`, rund(B * 180)], 'Teile durch π. Wie viel Grad sind es?'] }); }
        return zahl(`Schreibe ${w}° als Bogenmaß. Runde auf zwei Stellen nach dem Komma.`, rund(b, 2), '', 'Zu 180° gehört π, also rund 3,14.', `Zu 180° gehört das Bogenmaß π. Zu 1° gehört also π : 180. Das nimmst du mal ${w}: ${w} : 180 · π ≈ ${de(b)}.`, sektor(w, w < 25 ? '' : `${w}°`), { tol: .011, fallen: [[rund(b / 2, 2), 'regel', 'Teile durch 180, nicht durch 360.'], [rund(w / 180, 2), 'schritt', 'Hier fehlt noch das π.'], [rund(180 / w * PI, 2), 'operation', 'Der Winkel wird durch 180 geteilt, nicht umgekehrt.']], schritte: [[`Wie viel ist ${w} · π, geteilt durch 180? Runde auf zwei Stellen.`, rund(b, 2)]] });
      }
    ]
  });
})();
