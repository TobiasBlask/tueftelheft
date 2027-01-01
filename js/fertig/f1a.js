// Fertigkeiten Klasse 1: Zahlen bis 20, Formen
(() => {
  const { z, aus, mische, zahl, wahl, big, tab } = Werk, { T } = Bau;

  // ---------- Bilder ----------
  const DINGE = { punkt: 'Punkte', stern: 'Sterne', apfel: 'Äpfel', herz: 'Herzen', ball: 'Bälle', fisch: 'Fische' }, ARTEN = Object.keys(DINGE), SACHE = ARTEN.filter(w => w !== 'punkt');
  const TON = { punkt: 'blau', stern: 'gelb', apfel: 'rot', herz: 'pink', ball: 'weiss', fisch: 'orange' };
  const NAMEN = ['Mia', 'Ben', 'Ali', 'Lena', 'Noah', 'Ida', 'Emil', 'Sara'];
  const JA = 'Ja, das stimmt', NEIN = 'Nein, das stimmt nicht';
  const gross = t => t[0].toUpperCase() + t.slice(1);
  /** Zehnerfeld (ab 11 Plättchen Zwanzigerfeld) mit roten und blauen Plättchen */
  const feld = (rot, blau = 0, x) => ({ k: 'feld', rot, blau, ...x });
  /** n Dinge in Fünferreihen */
  const pk = (n, was = 'punkt', x) => ({ k: 'punkte', n, was, c: TON[was], ...x });
  /** Dinge in Kästen: gr([5, 3]) */
  const gr = (gruppen, was = 'punkt', x) => ({ k: 'punkte', gruppen, was, c: TON[was], ...x });
  /** Zwei gleiche Reihen mit einer gestrichelten Linie dazwischen: das Doppelte von n */
  const dbl = n => ({ k: 'punkte', feld: [2, n], zeilenstrich: 1, c: 'orange', c2: 'orange', ...(n > 5 ? { spaltenstrich: 5 } : {}) });
  const wf = (...list) => ({ k: 'wuerfel', list });
  const model = (total, ...parts) => ({ k: 'model', total: `${total}`, parts: parts.map(String) });
  const reihe = (...rows) => ({ k: 'reihe', rows: rows.map(String) });
  const nl = (max, marks = {}) => ({ k: 'nl', min: 0, max, step: 1, marks });
  const dienes = (zehner, einer = 0) => ({ k: 'dienes', z: zehner, e: einer });
  const fo = (...list) => ({ k: 'formen', list }), F = (f, c, x) => ({ f, c, ...x });
  /** Häuser mit Hausnummern, eines davon rot */
  const haeuser = (nummern, rot) => ({ k: 'raster', w: nummern.length, h: 2, label: `Häuser mit den Nummern ${nummern.join(', ')}`, dinge: nummern.flatMap((n, i) => [[i, 0, 'haus', n === rot ? 'rot' : 'gelb'], [i, 1, `${n}`]]) });
  /** Zahlenstrahl von 0 bis max. zahlen: diese Striche sind lang und beschriftet. marken: [[Zahl, Text], …] bekommen eine Raute. */
  const strahl = (max, zahlen, marken = []) => ({ k: 'strahl', von: 0, bis: max, teile: max, zeige: zahlen, marken });
  const FUENFER = [0, 5, 10, 15, 20];

  // ---------- Zählen und vergleichen ----------
  Fertig('zahlen20.zaehlen', {
    merk: 'Zähle jedes Ding genau einmal. Bei der letzten Zahl weißt du: So viele sind es.',
    clip: [
      ['Mia hat Äpfel gepflückt. Wie viele sind es?', pk(6, 'apfel', { c: 'gelb' })],
      ['Sie tippt jeden Apfel an und zählt: 1, 2, 3.', pk(6, 'apfel', { teil: 3, c2: 'gelb' })],
      ['Weiter: 4, 5, 6. Jeder Apfel hat eine Zahl.', pk(6, 'apfel')],
      ['Die letzte Zahl ist die 6. Es sind 6 Äpfel.', big('1 2 3 4 5 [6]')],
      ['Ben zählt einen Apfel doppelt. Stimmt seine Zahl?', pk(6, 'apfel'), { frage: ['Ja', 'Nein'], ok: 1 }],
      ['Nein. Er kommt bis 7. Das ist 1 zu viel.', big('1 2 3 4 5 6 [7]')],
      ['Darum: Jedes Ding nur einmal antippen.', pk(6, 'apfel')]
    ],
    zeig: [
      ['Wie viele Sterne sind das? Wir zählen zusammen.', pk(8, 'stern', { c: 'grau' })],
      ['Fang oben an. Zähle die obere Reihe: 1, 2, 3, 4, 5.', pk(8, 'stern', { teil: 5, c2: 'grau' })],
      ['Jetzt die untere Reihe. Zähle weiter: 6, 7, 8.', pk(8, 'stern')],
      ['Die letzte Zahl ist die 8. Es sind 8 Sterne.', big('8')]
    ],
    anders: [
      ['Beim Zählen verrutscht man manchmal. Dann hilft Durchstreichen.', pk(8, 'stern')],
      ['Die 3 Sterne unten sind gezählt und durchgestrichen. Zähle oben weiter: 4, 5 …', pk(8, 'stern', { weg: 3 })],
      ['Alle sind durchgestrichen. Die letzte Zahl war die 8. Keiner wurde doppelt gezählt.', pk(8, 'stern', { weg: 8 })]
    ],
    gen: [
      // Bild: Dinge zählen
      (s, r) => {
        const n = z(r, ...[[2, 5], [5, 8], [7, 10]][s - 1]), was = aus(r, ARTEN);
        return zahl(`Wie viele ${DINGE[was]} siehst du?`, n, '', 'Tippe jedes Ding einmal an und zähle mit.', n > 5 ? `In der oberen Reihe sind 5. Unten zählst du weiter bis ${n}. Es sind ${n} ${DINGE[was]}.` : `Zähle der Reihe nach bis ${n}. Die letzte Zahl ist die ${n}. So viele sind es.`, pk(n, was),
          { fallen: [[n + 1, 'ablesen', 'Das ist 1 zu viel. Vielleicht hast du ein Ding doppelt gezählt.'], [n - 1, 'ablesen', 'Das ist 1 zu wenig. Vielleicht hast du ein Ding übersprungen.']].filter(([v]) => v <= 10) });
      },
      // Zahlenreihe mit Lücke, vorwärts und rückwärts
      (s, r) => {
        const rueck = s === 3, a = rueck ? z(r, 6, 10) : z(r, ...(s === 1 ? [1, 3] : [2, 6])), folge = Array.from({ length: 5 }, (_, i) => rueck ? a - i : a + i), i = z(r, 1, 3), x = folge[i];
        return zahl(`${aus(r, NAMEN)} zählt ${rueck ? 'rückwärts' : 'vorwärts'}. Welche Zahl fehlt?`, x, '', rueck ? 'Rückwärts wird jede Zahl 1 kleiner. Schau auf die Zahl vor der Lücke.' : 'Zähle leise mit. Schau auf die Zahl vor der Lücke.', `${rueck ? 'Rückwärts' : 'Vorwärts'} heißt es: ${folge.join(', ')}. In die Lücke gehört die ${x}.`, reihe(...folge.map((n, k) => k === i ? '?' : n)),
          { fallen: rueck ? [[x + 1, 'ablesen', `Die ${x + 1} steht schon vor der Lücke. Rückwärts wird es 1 kleiner.`], [x - 1, 'ablesen', `Die ${x - 1} kommt erst nach der Lücke. Zähle noch einmal rückwärts.`]] : [[x + 1, 'ablesen', `Die ${x + 1} kommt erst nach der Lücke. Zähle noch einmal mit.`], [x - 1, 'ablesen', `Die ${x - 1} steht schon vor der Lücke. Danach kommt die nächste Zahl.`]] });
      },
      // Mitmachen: so viele Plättchen legen
      (s, r) => {
        const n = z(r, ...[[2, 5], [4, 8], [6, 10]][s - 1]);
        return T('lege', `Lege ${n} Plättchen ins Feld.`, 'Tippe ein Kästchen nach dem anderen an. Zähle laut mit.', n > 5 ? `Vor der Lücke liegen 5, dahinter ${n - 5}. Zusammen sind es ${n} Plättchen.` : `Zähle nach: 1 bis ${n}. Es liegen ${n} Plättchen.`,
          { n: 10, answer: n, fallen: [[n + 1, 'ablesen', 'Das ist 1 zu viel. Nimm ein Plättchen wieder weg.'], [n - 1, 'ablesen', 'Es fehlt noch 1 Plättchen. Zähle noch einmal nach.']].filter(([v]) => v >= 1 && v <= 10) });
      },
      // Fehler finden: Hat das Kind richtig gezählt?
      (s, r) => {
        const n = z(r, ...[[3, 5], [5, 8], [7, 10]][s - 1]), was = aus(r, ARTEN), d = aus(r, n === 10 ? [0, -1] : [0, 0, 1, -1]), name = aus(r, NAMEN), O = ['Ja, das stimmt', 'Nein, es sind mehr', 'Nein, es sind weniger'], ri = d === 0 ? 0 : d > 0 ? 2 : 1;
        const satz = i => i === 0 ? `Zähle noch einmal nach. Es sind nicht ${n + d}.` : ri === 0 ? 'Zähle noch einmal nach. Tippe dabei jedes Ding genau einmal an.' : i === 1 ? 'Es sind nicht mehr. Zähle jedes Ding nur einmal.' : 'Es sind nicht weniger. Vielleicht hast du ein Ding übersprungen.';
        return wahl(r, `${name} sagt: Das sind ${n + d} ${DINGE[was]}. Stimmt das?`, O[ri], [0, 1, 2].filter(i => i !== ri).map(i => [O[i], 'ablesen', satz(i)]), 'Zähle selbst nach. Tippe jedes Ding nur einmal an.', `Es sind ${n} ${DINGE[was]}. ${d === 0 ? `${name} hat richtig gezählt.` : d > 0 ? `${name} hat wohl ein Ding doppelt gezählt.` : `${name} hat wohl ein Ding übersprungen.`}`, pk(n, was));
      }
    ]
  });

  const AUGE = ['', 'Ein Punkt in der Mitte: Das ist die 1.', 'Zwei Punkte in zwei Ecken: Das ist die 2.', 'Drei Punkte schräg in einer Reihe: Das ist die 3.', 'In jeder Ecke ein Punkt: Das ist die 4.', 'In jeder Ecke ein Punkt und einer in der Mitte: Das ist die 5.', 'Zwei Reihen mit je 3 Punkten: Das ist die 6.'];
  Fertig('zahlen20.blick', {
    merk: 'Bis zur Lücke sind es 5. Dann schau nur noch auf den Rest.',
    clip: [
      ['Beim Würfeln zählst du nicht. Du siehst die 5 sofort.', wf(5)],
      ['Die Punkte liegen immer gleich. Darum geht das.', wf(4, 5, 6)],
      ['Das ist ein Zehnerfeld. Bis zur Lücke sind es immer 5.', feld(5)],
      ['Bis zur Lücke ist alles voll. Dahinter liegen 2. Wie viele sind es?', feld(7), { frage: ['6', '7'], ok: 1 }],
      ['7. Denn 5 und 2 sind 7.', feld(5, 2)],
      ['Ein volles Feld sind 10.', feld(10)],
      ['1 Platz leer? Dann ist es 1 weniger: 9.', feld(9)]
    ],
    zeig: [
      ['Wie viele Plättchen liegen hier? Wir zählen nicht einzeln.', feld(8)],
      ['Bis zur Lücke ist alles voll. Das sind immer 5. Die musst du nicht zählen.', feld(5, 3)],
      ['Nach der Lücke liegen 3. So wenige siehst du auf einen Blick.', feld(5, 3)],
      ['5 und 3 sind 8. Es liegen 8 Plättchen.', big(['5 und 3', '8'])]
    ],
    anders: [
      ['Schau diesmal auf die leeren Plätze. Es sind 2.', feld(8)],
      ['Ein volles Feld hat 10 Plättchen.', feld(10)],
      ['2 fehlen. Zähle von 10 zurück: 9, 8. Es liegen 8 Plättchen.', feld(10, 0, { weg: 2 })]
    ],
    gen: [
      // Zehnerfeld auf einen Blick
      (s, r) => {
        const n = z(r, ...[[2, 6], [5, 8], [6, 10]][s - 1]);
        return zahl('Wie viele Plättchen liegen im Feld?', n, '', n > 5 ? 'Bis zur Lücke ist alles voll. Das sind 5. Wie viele liegen dahinter?' : n === 5 ? 'Schau auf die Lücke. Ist bis dorthin alles voll?' : 'Bis zur Lücke passen 5. Wie viele Plätze sind davor leer?',
          n === 10 ? 'Das Feld ist ganz voll. 5 und 5 sind 10.' : n > 5 ? `Vor der Lücke liegen 5, dahinter ${n - 5}. 5 und ${n - 5} sind ${n}.` : n === 5 ? 'Bis zur Lücke ist genau alles voll. Das sind 5.' : `Bis zur Lücke ist Platz für 5. Davor ${n === 4 ? 'ist 1 Platz' : `sind ${5 - n} Plätze`} leer. Also liegen dort ${n}.`, feld(n),
          { fallen: [...(n > 5 ? [[n - 5, 'schritt', 'Das sind nur die Plättchen nach der Lücke. Davor liegen noch 5.'], [10 - n, 'ablesen', 'Das sind die leeren Plätze. Gesucht sind die Plättchen.']] : [[5 - n, 'ablesen', 'Das sind die leeren Plätze vor der Lücke. Gesucht sind die Plättchen.']]), [n + 1, 'ablesen', 'Das ist 1 zu viel. Schau noch einmal genau hin.'], [n - 1, 'ablesen', 'Das ist 1 zu wenig. Schau noch einmal genau hin.']].filter(([v]) => v > 0 && v <= 10) });
      },
      // Würfelbilder
      (s, r) => {
        if (s === 1) { const a = z(r, 1, 6); return zahl('Welche Zahl zeigt der Würfel?', a, '', 'Du kennst das Bild vom Spielen. Wie viele Punkte sind es?', AUGE[a], wf(a), { fallen: [...(a === 5 ? [[4, 'ablesen', 'Schau in die Mitte. Dort liegt noch ein Punkt.']] : a === 4 ? [[5, 'ablesen', 'In der Mitte liegt hier kein Punkt. Zähle nur die Punkte in den Ecken.']] : []), [a + 1, 'ablesen', 'Das ist 1 zu viel. Schau das Würfelbild noch einmal an.'], [a - 1, 'ablesen', 'Das ist 1 zu wenig. Schau das Würfelbild noch einmal an.']].filter(([v]) => v > 0) }); }
        const a = s === 2 ? z(r, 1, 5) : z(r, 2, 6), b = s === 2 ? z(r, 1, Math.min(6, 7 - a)) : z(r, Math.max(1, 7 - a), Math.min(6, 10 - a));
        return zahl('Wie viele Punkte zeigen beide Würfel zusammen?', a + b, '', 'Merk dir den ersten Würfel. Zähle beim zweiten weiter.', `Der erste Würfel zeigt ${a}, der zweite ${b}. Zusammen sind es ${a + b} Punkte.`, wf(a, b),
          { fallen: [[a, 'schritt', 'Das ist nur der erste Würfel. Der zweite kommt dazu.'], [b, 'schritt', 'Das ist nur der zweite Würfel. Der erste kommt dazu.'], [a + b + 1, 'rechnen', 'Das ist 1 zu viel. Zähle vom ersten Würfel aus weiter.'], [a + b - 1, 'rechnen', 'Das ist 1 zu wenig. Zähle vom ersten Würfel aus weiter.']].filter(([v]) => v <= 10) });
      },
      // Mitmachen: geschickt legen
      (s, r) => {
        if (s === 1) { const n = z(r, 3, 5); return T('lege', `Lege ${n} Plättchen.`, n === 5 ? 'Bis zur Lücke passen 5. Bleibt davor ein Platz leer?' : 'Bis zur Lücke passen 5. Wie viele Plätze bleiben davor leer?', n === 5 ? 'Bis zur Lücke ist jetzt alles voll. Das sind 5.' : `Vor der Lücke ${n === 4 ? 'bleibt 1 Platz' : `bleiben ${5 - n} Plätze`} leer. Also liegen dort ${n}.`, { n: 10, answer: n, fallen: [[n + 1, 'ablesen', 'Das ist 1 zu viel. Nimm ein Plättchen wieder weg.'], [n - 1, 'ablesen', 'Es fehlt noch 1 Plättchen.']] }); }
        const n = z(r, ...(s === 2 ? [6, 8] : [7, 10]));
        return T('lege', `Bis zur Lücke liegen schon 5. Lege weiter bis ${n}.`, `Wie viele fehlen von 5 bis ${n}? So viele legst du hinter die Lücke.`, `5 und ${n - 5} sind ${n}. Nach der Lücke ${n === 6 ? 'liegt' : 'liegen'} jetzt ${n - 5} Plättchen.`, { n: 10, start: 5, answer: n, fallen: [[n + 1, 'ablesen', 'Das ist 1 zu viel. Nimm ein Plättchen wieder weg.'], [n - 1, 'ablesen', 'Es fehlt noch 1 Plättchen.']].filter(([v]) => v > 5 && v <= 10) });
      }
    ]
  });

  Fertig('zahlen20.vergleich', {
    merk: 'Die offene Seite zeigt zur größeren Zahl, die Spitze zur kleineren.',
    clip: [
      ['Mia hat 5 Sticker. Ben hat 3. Wer hat mehr?', gr([5, 3], 'stern')],
      ['Leg sie untereinander. Bei Mia bleiben 2 übrig. Mia hat mehr.', gr([5, 3], 'stern')],
      ['5 ist größer als 3. Dafür gibt es ein Zeichen.', big('5 > 3')],
      ['Die offene Seite ist weit. Sie zeigt zur größeren Zahl.', big('5 [>] 3')],
      ['Die Spitze ist eng. Sie zeigt zur kleineren Zahl.', big('5 [>] 3')],
      ['Jetzt 2 und 6. Wohin zeigt die offene Seite?', big('2 ▢ 6'), { frage: ['zur 2', 'zur 6'], ok: 1 }],
      ['Zur 6. Du liest: 2 ist kleiner als 6.', big('2 < 6')],
      ['Beide haben 4? Das Zeichen heißt: ist gleich.', big('4 = 4')]
    ],
    zeig: [
      ['Vergleiche 4 und 7. Welches Zeichen passt?', big('4 ▢ 7')],
      ['Lege beide Zahlen mit Plättchen. Erst 4, darunter 7.', gr([4, 7])],
      ['Bei der 7 bleiben Plättchen übrig. Also ist 7 die größere Zahl.', gr([4, 7])],
      ['Die offene Seite zeigt zur 7. Die Spitze zeigt zur 4.', big('4 [<] 7')],
      ['Du liest der Reihe nach: 4 ist kleiner als 7.', big('4 < 7')]
    ],
    anders: [
      ['Denk ans Zählen. Die 4 kommt früher dran als die 7.', nl(10, { 4: '4', 7: '7' })],
      ['Später beim Zählen heißt: größer. Also ist 7 größer als 4.', big('7 > 4')],
      ['Andersherum gelesen: 4 ist kleiner als 7. Beides stimmt.', big('4 < 7')]
    ],
    gen: [
      // Bild: Wer hat mehr, wer weniger?
      (s, r) => {
        const [A, B] = mische(r, NAMEN), was = aus(r, SACHE), max = [5, 8, 10][s - 1], a = z(r, 2, max); let b = z(r, 2, max);
        while (s === 1 ? Math.abs(a - b) < 2 : s === 2 && a === b) b = z(r, 2, max);
        const wenig = s > 1 && r() < .5, G = 'beide gleich viele', ri = a === b ? G : (a > b) !== wenig ? A : B, hi = Math.max(a, b), lo = Math.min(a, b);
        const satz = o => a === b ? 'Zähle beide noch einmal. Hat wirklich ein Kind mehr als das andere?' : o === G ? `${a} und ${b} sind nicht gleich viele. Wo bleiben Dinge übrig?` : wenig ? `${o} hat mehr. Die Frage ist: Wer hat weniger?` : `${o} hat weniger. Die Frage ist: Wer hat mehr?`;
        return wahl(r, `${A} hat ${a} ${DINGE[was]}. ${B} hat ${b}. Wer hat ${wenig ? 'weniger' : 'mehr'}?`, ri, [A, B, G].filter(o => o !== ri).map(o => [o, o === G || a === b ? 'ablesen' : 'begriff', satz(o)]), `Der erste Kasten gehört ${A}. Der zweite gehört ${B}.`, a === b ? `Beide haben ${a}. Das sind gleich viele: ${a} = ${b}.` : `${hi} ist größer als ${lo}: ${hi} > ${lo}. Also hat ${a > b ? A : B} mehr und ${a > b ? B : A} weniger.`, gr([a, b], was));
      },
      // Das richtige Zeichen wählen
      (s, r) => {
        const max = [5, 8, 10][s - 1], a = z(r, 1, max); let b = z(r, 1, max);
        while (s === 1 ? Math.abs(a - b) < 2 : a === b && (s === 2 || r() < .6)) b = z(r, 1, max);
        const O = { '<': `${a} < ${b}`, '>': `${a} > ${b}`, '=': `${a} = ${b}` }, ri = a < b ? '<' : a > b ? '>' : '=', hi = Math.max(a, b), lo = Math.min(a, b);
        const satz = k => a === b ? 'Schau beide Zahlen genau an. Ist wirklich eine größer als die andere?' : k === '=' ? `Gleich heißt: genau so viele. ${a} und ${b} sind aber verschieden.` : `Die offene Seite muss zur größeren Zahl zeigen. Das ist hier die ${hi}.`;
        return wahl(r, `Vergleiche ${a} und ${b}. Was stimmt?`, O[ri], Object.keys(O).filter(k => k !== ri).map(k => [O[k], k === '=' || a === b ? 'begriff' : 'regel', satz(k)]), 'Welche Zahl ist größer? Dorthin zeigt die offene Seite.', a === b ? `Beide Zahlen sind gleich groß. Darum passt: ${a} = ${b}.` : `${lo} ist kleiner als ${hi}. Die offene Seite zeigt zur ${hi}: ${O[ri]}.`, s === 3 ? big(`${a} ▢ ${b}`) : gr([a, b]));
      },
      // Die größere oder kleinere Zahl nennen
      (s, r) => {
        if (s === 3) {
          const [a, b, c] = mische(r, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]), kl = r() < .5, l = [a, b, c].sort((x, y) => x - y), x = kl ? l[0] : l[2];
          return zahl(`Welche Zahl ist am ${kl ? 'kleinsten' : 'größten'}: ${a}, ${b} oder ${c}?`, x, '', kl ? 'Welche Zahl kommt beim Zählen zuerst dran?' : 'Welche Zahl kommt beim Zählen zuletzt dran?', `Der Größe nach: ${l.join(', ')}. Am ${kl ? 'kleinsten' : 'größten'} ist die ${x}.`, reihe(a, b, c),
            { fallen: [[kl ? l[2] : l[0], 'begriff', kl ? 'Das ist die größte Zahl. Gesucht ist die kleinste.' : 'Das ist die kleinste Zahl. Gesucht ist die größte.'], [l[1], 'ablesen', 'Diese Zahl liegt in der Mitte. Vergleiche noch einmal alle drei.']] });
        }
        const max = s === 1 ? 5 : 10, a = z(r, 1, max); let b = z(r, 1, max); while (a === b) b = z(r, 1, max);
        const kl = s === 2 && r() < .5, hi = Math.max(a, b), lo = Math.min(a, b);
        return zahl(`Welche Zahl ist ${kl ? 'kleiner' : 'größer'}: ${a} oder ${b}?`, kl ? lo : hi, '', kl ? 'Welche Zahl kommt beim Zählen früher dran?' : 'Welche Zahl kommt beim Zählen später dran?', `Beim Zählen kommt die ${lo} vor der ${hi}. Also ist ${hi} größer und ${lo} kleiner.`, s === 1 ? gr([a, b]) : nl(10, { [a]: `${a}`, [b]: `${b}` }),
          { fallen: [[kl ? hi : lo, 'begriff', kl ? 'Das ist die größere Zahl. Gesucht ist die kleinere.' : 'Das ist die kleinere Zahl. Gesucht ist die größere.']] });
      },
      // Fehler finden: Stimmt der Vergleich?
      (s, r) => {
        const max = [5, 10, 10][s - 1], a = z(r, 1, max); let b = z(r, 1, max); while (a === b && (s < 3 || r() < .7)) b = z(r, 1, max);
        const k = a === b ? aus(r, ['=', '=', '<', '>']) : aus(r, s === 3 ? ['<', '>', '<', '>', '='] : ['<', '>']), wahr = k === '<' ? a < b : k === '>' ? a > b : a === b, hi = Math.max(a, b), lo = Math.min(a, b);
        const why = a === b ? `Beide Zahlen sind gleich groß. Richtig ist: ${a} = ${b}.` : `${lo} ist kleiner als ${hi}. ${k === '=' ? 'Das Zeichen für gleich passt hier nicht' : `Die offene Seite ${wahr ? `zeigt zur ${hi}` : `muss zur ${hi} zeigen`}`}. Richtig ist: ${a} ${a < b ? '<' : '>'} ${b}.`;
        return wahl(r, `${aus(r, NAMEN)} schreibt: ${a} ${k} ${b}. Stimmt das?`, wahr ? JA : NEIN, [wahr ? [NEIN, 'regel', a === b ? 'Doch. Beide Zahlen sind gleich groß.' : `Doch. Die offene Seite zeigt zur größeren Zahl, zur ${hi}.`] : [JA, k === '=' || a === b ? 'begriff' : 'regel', a === b ? 'Beide Zahlen sind gleich groß. Dann passt nur das Zeichen für gleich.' : k === '=' ? `Gleich heißt: genau so viele. ${a} und ${b} sind verschieden.` : `Die offene Seite muss zur größeren Zahl zeigen. Das ist hier die ${hi}.`]], k === '=' ? 'Gleich heißt: genau so viele. Sind beide Zahlen gleich groß?' : 'Such die größere Zahl. Zeigt die offene Seite dorthin?', why, big(`${a} ${k} ${b}`));
      }
    ]
  });

  Fertig('zahlen20.nachbarn', {
    merk: 'Der Vorgänger ist 1 kleiner. Der Nachfolger ist 1 größer.',
    clip: [
      ['Emil wohnt in Haus 5. Wer wohnt daneben?', haeuser([4, 5, 6], 5)],
      ['Davor steht Haus 4. Die 4 kommt vor der 5.', haeuser([4, 5, 6], 4)],
      ['Die Zahl davor heißt Vorgänger. Sie ist 1 kleiner.', big('[4] 5 6')],
      ['Nach der 5 kommt die 6. Sie heißt Nachfolger und ist 1 größer.', big('4 5 [6]')],
      ['Welche Zahl ist der Nachfolger von 8?', reihe(8, '?'), { frage: ['7', '9'], ok: 1 }],
      ['Die 9. Der Vorgänger von 8 ist die 7.', big('[7] 8 [9]')],
      ['Die 8 hat zwei Nachbarn: 7 und 9.', nl(10, { 7: '7', 8: '8', 9: '9' })]
    ],
    zeig: [
      ['Wir suchen die Nachbarn von 7.', nl(10, { 7: '7' })],
      ['Der Vorgänger kommt direkt davor. Zähle: 5, 6, 7. Es ist die 6.', nl(10, { 6: '6', 7: '7' })],
      ['Der Nachfolger kommt direkt danach. Zähle: 7, 8. Es ist die 8.', nl(10, { 7: '7', 8: '8' })],
      ['Die Nachbarn von 7 sind 6 und 8.', big('[6] 7 [8]')]
    ],
    anders: [
      ['Lege 7 Plättchen ins Feld.', feld(7)],
      ['Nimm 1 weg. Es bleiben 6. Das ist der Vorgänger: 1 weniger.', feld(7, 0, { weg: 1 })],
      ['Lege stattdessen 1 dazu. Jetzt sind es 8. Das ist der Nachfolger: 1 mehr.', feld(7, 1)]
    ],
    gen: [
      // Vorgänger oder Nachfolger nennen
      (s, r) => {
        const nach = s === 1 || r() < (s === 2 ? .35 : .5), n = nach ? z(r, ...(s === 3 ? [5, 9] : [1, 8])) : z(r, ...(s === 3 ? [1, 10] : [2, 9])), x = nach ? n + 1 : n - 1;
        return zahl(`Welche Zahl ist der ${nach ? 'Nachfolger' : 'Vorgänger'} von ${n}?`, x, '', nach ? 'Der Nachfolger kommt beim Zählen direkt danach.' : 'Der Vorgänger kommt beim Zählen direkt davor.', nach ? `Nach der ${n} kommt die ${x}. Der Nachfolger ist 1 größer.` : n === 1 ? 'Vor der 1 kommt die 0. Die 0 heißt: Es ist nichts da.' : `Vor der ${n} kommt die ${x}. Der Vorgänger ist 1 kleiner.`, nach ? reihe(n, '?') : reihe('?', n),
          { fallen: [[nach ? n - 1 : n + 1, 'begriff', nach ? `Das ist der Vorgänger. Der Nachfolger kommt nach der ${n}.` : `Das ist der Nachfolger. Der Vorgänger kommt vor der ${n}.`], [n, 'schritt', `Das ist die Zahl selbst. Geh 1 ${nach ? 'weiter' : 'zurück'}.`], [nach ? n + 2 : n - 2, 'rechnen', 'Das ist 2 entfernt. Der Nachbar ist nur 1 entfernt.']].filter(([v]) => v >= 0 && v <= 10) });
      },
      // Mitmachen: 1 dazulegen oder 1 wegnehmen
      (s, r) => {
        const nach = s === 1 || r() < .5, n = z(r, ...[[1, 5], [3, 8], [6, 9]][s - 1]) + (s === 3 && !nach ? 1 : 0), x = nach ? n + 1 : n - 1;
        return T('lege', `Hier ${n === 1 ? 'liegt 1' : `liegen ${n}`} Plättchen. Mach daraus den ${nach ? 'Nachfolger' : 'Vorgänger'} von ${n}.`, nach ? 'Der Nachfolger ist 1 größer. Legst du dazu oder nimmst du weg?' : 'Der Vorgänger ist 1 kleiner. Legst du dazu oder nimmst du weg?', nach ? `1 Plättchen dazu: Aus ${n} wird ${x}. Das ist der Nachfolger.` : `1 Plättchen weg: Aus ${n} wird ${x}. Das ist der Vorgänger.`,
          { n: 10, start: n, answer: x, fallen: [[nach ? n - 1 : n + 1, 'begriff', nach ? 'Du hast 1 weggenommen. Das ist der Vorgänger. Der Nachfolger ist 1 größer.' : 'Du hast 1 dazugelegt. Das ist der Nachfolger. Der Vorgänger ist 1 kleiner.'], [nach ? n + 2 : n - 2, 'rechnen', 'Das ist 1 zu weit. Der Nachbar ist nur 1 entfernt.']].filter(([v]) => v >= 0 && v <= 10) });
      },
      // Geschichte: ein Feld vor, ein Feld zurück, die Zahl dazwischen
      (s, r) => {
        if (s === 3) { const a = z(r, 1, 8); return zahl(`Welche Zahl liegt zwischen ${a} und ${a + 2}?`, a + 1, '', `Zähle von ${a} aus weiter. Welche Zahl kommt vor der ${a + 2}?`, `Beim Zählen heißt es: ${a}, ${a + 1}, ${a + 2}. Dazwischen liegt die ${a + 1}.`, reihe(a, '?', a + 2), { fallen: [[a, 'ablesen', `Die ${a} steht schon da. Gesucht ist die Zahl dazwischen.`], [a + 2, 'ablesen', `Die ${a + 2} steht schon da. Gesucht ist die Zahl dazwischen.`], [a + 3, 'ablesen', 'Diese Zahl kommt erst danach. Gesucht ist die Zahl dazwischen.']].filter(([v]) => v <= 10) }); }
        const vor = s === 1, n = vor ? z(r, 1, 8) : z(r, 2, 10), x = vor ? n + 1 : n - 1;
        return zahl(`Eine Spielfigur steht auf Feld ${n}. Sie geht 1 Feld ${vor ? 'vor' : 'zurück'}. Auf welchem Feld steht sie jetzt?`, x, '', vor ? 'Vor heißt: Die Zahl wird 1 größer.' : 'Zurück heißt: Die Zahl wird 1 kleiner.', vor ? `1 Feld vor: Nach der ${n} kommt die ${x}. Das ist der Nachfolger von ${n}.` : `1 Feld zurück: Vor der ${n} kommt die ${x}. Das ist der Vorgänger von ${n}.`, nl(10, { [n]: 'hier' }),
          { fallen: [[vor ? n - 1 : n + 1, 'begriff', vor ? 'Das ist 1 Feld zurück. Vor heißt: Die Zahl wird größer.' : 'Das ist 1 Feld vor. Zurück heißt: Die Zahl wird kleiner.'], [n, 'schritt', 'Dort steht die Figur am Anfang. Sie geht noch 1 Feld.']].filter(([v]) => v <= 10) });
      },
      // Begriffe unterscheiden
      (s, r) => {
        const n = z(r, ...[[2, 5], [3, 8], [2, 9]][s - 1]), nach = r() < .5, m = nach ? n + 1 : n - 1;
        if (s === 3) return zahl(`Die ${n} ist der ${nach ? 'Vorgänger' : 'Nachfolger'} von einer Zahl. Von welcher?`, m, '', nach ? `Die ${n} steht direkt vor der gesuchten Zahl.` : `Die ${n} steht direkt nach der gesuchten Zahl.`, nach ? `Nach der ${n} kommt die ${m}. Also ist ${n} der Vorgänger von ${m}.` : `Vor der ${n} kommt die ${m}. Also ist ${n} der Nachfolger von ${m}.`, nach ? reihe(n, '?') : reihe('?', n),
          { fallen: [[nach ? n - 1 : n + 1, 'begriff', nach ? `Die ${n - 1} kommt vor der ${n}. Gesucht ist die Zahl nach der ${n}.` : `Die ${n + 1} kommt nach der ${n}. Gesucht ist die Zahl vor der ${n}.`], [n, 'schritt', 'Das ist die Zahl selbst. Gesucht ist ihr Nachbar.']] });
        return wahl(r, `Ist die ${m} der Vorgänger oder der Nachfolger von ${n}?`, nach ? 'der Nachfolger' : 'der Vorgänger', [[nach ? 'der Vorgänger' : 'der Nachfolger', 'begriff', nach ? `Die ${m} kommt nach der ${n}. Der Vorgänger kommt davor.` : `Die ${m} kommt vor der ${n}. Der Nachfolger kommt danach.`]], `Kommt die ${m} beim Zählen vor oder nach der ${n}?`, nach ? `Die ${m} kommt direkt nach der ${n}. Also ist sie der Nachfolger.` : `Die ${m} kommt direkt vor der ${n}. Also ist sie der Vorgänger.`, big(nach ? `${n} [${m}]` : `[${m}] ${n}`));
      }
    ]
  });

  // ---------- Zahlen zerlegen ----------
  Fertig('zahlen20.zerlegen', {
    merk: 'Eine Zahl kannst du in zwei Teile zerlegen. Zusammen bleiben es gleich viele.',
    clip: [
      ['Sara versteckt 5 Murmeln in zwei Händen.', pk(5)],
      ['In einer Hand sind 2. In der anderen sind 3.', pk(5, 'punkt', { teil: 2, c2: 'gelb' })],
      ['Keine Murmel ist weg. Zusammen sind es immer noch 5.', pk(5, 'punkt', { teil: 2, c2: 'gelb' })],
      ['Das heißt zerlegen: Die 5 hat zwei Teile, 2 und 3.', model(5, 2, 3)],
      ['Sie schiebt eine rüber: 1 und 4. Wieder 5.', pk(5, 'punkt', { teil: 1, c2: 'gelb' })],
      ['In einer Hand sind 4. Wie viele sind in der anderen?', model(5, 4, '?'), { frage: ['1', '2'], ok: 0 }],
      ['1. Denn 4 und 1 sind zusammen 5.', pk(5, 'punkt', { teil: 4, c2: 'gelb' })],
      ['Ein Teil wird größer, der andere kleiner.', big(['1 und 4', '2 und 3', '3 und 2', '4 und 1'])]
    ],
    zeig: [
      ['Wir zerlegen die 6. Lege 6 rote Plättchen.', feld(6)],
      ['Dreh 2 Plättchen um. Ihre Rückseite ist blau. Jetzt sind 4 rot und 2 blau.', feld(4, 2)],
      ['Es sind immer noch 6. Du siehst: 6 ist 4 und 2.', model(6, 4, 2)],
      ['Dreh noch eins um: 3 rot und 3 blau. Auch 3 und 3 sind 6.', feld(3, 3)]
    ],
    anders: [
      ['Wir schreiben die Zerlegungen der 6 untereinander. Der erste Teil ist erst 1.', tab(['6 ist', 'und'], ['1', '5'], ['2', '4'], ['3', '3'], ['4', '2'], ['5', '1'])],
      ['Der erste Teil wird immer 1 größer. Der zweite wird immer 1 kleiner.', tab(['6 ist', 'und'], ['1', '5'], ['2', '4'], ['3', '3'], ['4', '2'], ['5', '1'])],
      ['So vergisst du keine. Jedes Mal sind es zusammen 6.', big(['1 und 5', '2 und 4', '3 und 3', '4 und 2', '5 und 1'])]
    ],
    gen: [
      // Der fehlende Teil
      (s, r) => {
        const n = z(r, ...[[3, 5], [5, 8], [7, 10]][s - 1]), a = z(r, 1, n - 1), b = n - a;
        return zahl(`${n} ist ${a} und ▢. Welche Zahl fehlt?`, b, '', s === 1 ? 'Rot ist der erste Teil. Wie viele sind blau?' : `Zähle von ${a} weiter bis ${n}. Wie viele Schritte sind das?`, `${a} und ${b} sind zusammen ${n}. Also fehlt die ${b}.`, s === 1 ? feld(a, b) : model(n, a, '?'),
          { fallen: [[n + a, 'operation', `Du hast ${n} und ${a} zusammengezählt. Die ${n} ist aber schon das Ganze.`], [n, 'ablesen', `${n} ist die ganze Zahl. Gesucht ist nur der zweite Teil.`], [a, 'ablesen', `${a} ist der erste Teil. Gesucht ist der zweite.`], [b + 1, 'rechnen', `Knapp daneben. ${a} und ${b + 1} wären schon ${n + 1}.`], [b - 1, 'rechnen', `Knapp daneben. ${a} und ${b - 1} sind erst ${n - 1}.`]].filter(([v]) => v > 0 && v <= 10) });
      },
      // Bild deuten: Welche Zerlegung liegt da?
      (s, r) => {
        const n = z(r, ...[[3, 5], [5, 8], [7, 10]][s - 1]), a = z(r, 1, n - 1), b = n - a, O = (x, y) => `in ${x} und ${y}`;
        return wahl(r, `Hier liegen ${n} Plättchen. Wie ist die ${n} zerlegt?`, O(a, b), [[O(a, n), 'ablesen', `${n} sind alle zusammen. Die blauen sind nur ein Teil davon.`], [O(a + 1, b), 'ablesen', 'Zähle die roten Plättchen noch einmal.']], 'Zähle erst die roten Plättchen. Dann die blauen.', `${a} ${a === 1 ? 'ist' : 'sind'} rot und ${b} ${b === 1 ? 'ist' : 'sind'} blau. Die ${n} ist in ${a} und ${b} zerlegt.`, feld(a, b));
      },
      // Geschichte mit zwei Farben
      (s, r) => {
        const n = z(r, ...[[3, 5], [5, 8], [7, 10]][s - 1]), a = z(r, 1, n - 1), b = n - a, [was, f1, f2, c1, c2] = aus(r, [['apfel', 'rot', 'gelb', 'rot', 'gelb'], ['fisch', 'orange', 'blau', 'orange', 'blau'], ['stern', 'gelb', 'blau', 'gelb', 'blau'], ['herz', 'rot', 'rosa', 'rot', 'pink']]), name = aus(r, NAMEN);
        return zahl(`${name} hat ${n} ${DINGE[was]}. ${a} ${a === 1 ? 'ist' : 'sind'} ${f1}. Der Rest ist ${f2}. Wie viele sind ${f2}?`, b, '', 'Es gibt zwei Teile. Einen Teil kennst du schon.', `${n} ist ${a} und ${b}. Also ${b === 1 ? 'ist' : 'sind'} ${b} ${f2}.`, s === 3 ? model(n, a, '?') : pk(n, was, { c: c1, teil: a, c2 }),
          { fallen: [[n + a, 'operation', `Es kommen keine dazu. Die ${n} wird in zwei Teile zerlegt.`], [n, 'ablesen', `${n} sind alle zusammen. Gesucht ist nur ein Teil.`], [a, 'ablesen', `So viele sind ${f1}. Gesucht sind die anderen.`], [b + 1, 'rechnen', `Knapp daneben. ${a} und ${b + 1} wären schon ${n + 1}.`], [b - 1, 'rechnen', `Knapp daneben. ${a} und ${b - 1} sind erst ${n - 1}.`]].filter(([v]) => v > 0 && v <= 10) });
      },
      // Mitmachen: den zweiten Teil dazulegen
      (s, r) => {
        const n = z(r, ...[[3, 5], [5, 8], [7, 10]][s - 1]), a = z(r, 1, n - 1), b = n - a;
        return T('lege', `${n} ist ${a} und ▢. Lege die fehlenden Plättchen dazu.`, `${a === 1 ? '1 rotes liegt' : `${a} rote liegen`} schon. Lege blaue dazu. Zusammen sollen es ${n} sein.`, `Du hast ${b} ${b === 1 ? 'blaues' : 'blaue'} dazugelegt. ${n} ist ${a} und ${b}.`,
          { n: 10, start: a, answer: n, pic: model(n, a, '?'), fallen: [[n + 1, 'ablesen', `Das ist 1 zu viel. Zusammen sollen es ${n} sein.`], [n - 1, 'ablesen', `Es fehlt noch 1 Plättchen. Zusammen sollen es ${n} sein.`], [a + n, 'operation', `Du hast ${n} dazugelegt. Zusammen sollen es ${n} sein.`]].filter(([v]) => v > a && v <= 10) });
      },
      // Welche Zerlegung passt?
      (s, r) => {
        const n = z(r, ...[[3, 5], [5, 8], [7, 10]][s - 1]), a = z(r, 1, n - 1), b = n - a, O = (x, y) => `${x} und ${y}`, f = mische(r, [[a, b + 1], [a + 1, b + 1], ...(b > 1 ? [[a, b - 1]] : []), ...(a > 1 ? [[a - 1, b - 1 || 1]] : [])].filter(([x, y]) => x + y !== n)).slice(0, 2);
        return wahl(r, `Welche Zerlegung passt zur ${n}?`, O(a, b), f.map(([x, y]) => [O(x, y), 'rechnen', `${x} und ${y} sind zusammen ${x + y}, nicht ${n}.`]), `Lege in Gedanken beide Teile zusammen. Es müssen ${n} werden.`, `${a} und ${b} sind zusammen ${n}. Darum passt diese Zerlegung.`, pk(n));
      }
    ]
  });

  Fertig('zahlen20.zehn', {
    merk: 'Partner zur 10: 1 und 9, 2 und 8, 3 und 7, 4 und 6, 5 und 5.',
    clip: [
      ['In den Karton passen 10 Eier.', feld(10)],
      ['7 Eier sind drin. Wie viele Plätze sind leer?', feld(7)],
      ['3 sind leer. 7 und 3 sind zusammen 10.', feld(7, 3)],
      ['7 und 3 füllen den Karton. Sie heißen Partner zur 10.', model(10, 7, 3)],
      ['Jetzt sind 6 Eier drin. Welche Zahl ist der Partner?', feld(6), { frage: ['4', '5'], ok: 0 }],
      ['Die 4. Denn 6 und 4 sind zusammen 10.', feld(6, 4)],
      ['Es gibt nur 5 Paare. Sie helfen dir später beim Rechnen.', big(['1 und 9', '2 und 8', '3 und 7', '4 und 6', '5 und 5'])]
    ],
    zeig: [
      ['Welche Zahl ist der Partner von 8?', model(10, 8, '?')],
      ['Lege 8 Plättchen ins Zehnerfeld. Vor der Lücke 5, dahinter 3.', feld(8)],
      ['Am Ende sind noch 2 Plätze leer. Fülle sie mit blauen Plättchen.', feld(8, 2)],
      ['8 und 2 sind 10. Der Partner von 8 ist die 2.', model(10, 8, 2)]
    ],
    anders: [
      ['Du hast 10 Finger. An jeder Hand sind 5.', { k: 'hand', n: 10 }],
      ['Streck 8 Finger aus. 2 Finger bleiben unten.', { k: 'hand', n: 8 }],
      ['8 und 2 sind 10. Deine Hände zeigen dir jeden Partner zur 10.', big(['8 und 2', '10'])]
    ],
    gen: [
      // Wie viele fehlen bis 10?
      (s, r) => {
        const a = s === 1 ? z(r, 5, 9) : z(r, 1, 9), b = 10 - a;
        return zahl(s === 3 ? `${a} und ▢ sind 10. Welche Zahl fehlt?` : `Im Feld ${a === 1 ? 'liegt 1' : `liegen ${a}`} Plättchen. Wie viele fehlen bis 10?`, b, '', s === 3 ? `Stell dir das Zehnerfeld vor. ${a === 1 ? '1 Platz ist' : `${a} Plätze sind`} voll.` : a >= 5 ? 'Bis zur Lücke ist alles voll. Schau auf die leeren Plätze dahinter.' : 'Nach der Lücke sind alle 5 Plätze leer. Dazu kommen die leeren Plätze davor.', `${a} und ${b} sind zusammen 10. ${a} und ${b} sind Partner zur 10.`, s === 3 ? model(10, a, '?') : feld(a),
          { fallen: [[a, 'ablesen', s === 3 ? `Das ist die ${a} selbst. Gesucht ist ihr Partner zur 10.` : `${a} ${a === 1 ? 'liegt' : 'liegen'} schon da. Gesucht sind die leeren Plätze.`], ...(a < 5 && s < 3 ? [[5 - a, 'schritt', 'Das sind nur die leeren Plätze vor der Lücke. Dahinter sind noch 5 leer.']] : []), [10, 'ablesen', s === 3 ? '10 sind beide Zahlen zusammen. Gesucht ist nur der fehlende Teil.' : '10 sind alle Plätze zusammen. Gesucht sind nur die leeren.'], [b + 1, 'rechnen', `Knapp daneben. ${a} und ${b + 1} wären schon 11.`], [b - 1, 'rechnen', `Knapp daneben. ${a} und ${b - 1} sind erst 9.`]].filter(([v]) => v > 0) });
      },
      // Mitmachen: den Partner legen
      (s, r) => {
        const a = s === 1 ? z(r, 5, 9) : z(r, 1, 9), b = 10 - a;
        return T('lege', `${a} und ▢ sind 10. Lege die fehlende Zahl mit Plättchen.`, `Stell dir das Zehnerfeld vor. ${a === 1 ? '1 Platz ist' : `${a} Plätze sind`} voll. Wie viele sind leer?`, `${a} und ${b} sind zusammen 10. Der Partner von ${a} ist die ${b}.`,
          { n: 10, answer: b, pic: model(10, a, '?'), fallen: [[a, 'ablesen', `Das ist die ${a} selbst. Gesucht ist ihr Partner.`], [10, 'schritt', 'Das ist die ganze 10. Gesucht ist nur der fehlende Teil.'], [b + 1, 'rechnen', `Das ist 1 zu viel. ${a} und ${b + 1} wären schon 11.`], [b - 1, 'rechnen', `Es fehlt noch 1. ${a} und ${b - 1} sind erst 9.`]].filter(([v]) => v > 0 && v !== b) });
      },
      // Welches Paar ergibt 10?
      (s, r) => {
        const O = (x, y) => `${x} und ${y}`, hint = 'Partner zur 10 füllen zusammen genau ein Zehnerfeld.', daneben = (x, y) => x + y > 10 ? `${x} und ${y} sind schon 11. Das ist 1 zu viel.` : `${x} und ${y} sind erst 9. Es fehlt noch 1.`;
        if (s === 2) { // Stimmt das Paar? Ohne Feld, nur die zwei Zahlen
          const a = z(r, 1, 9), b = 10 - a, y = b + aus(r, b === 9 ? [0, 0, -1] : b === 1 ? [0, 0, 1] : [0, 0, 1, -1]), wahr = y === b;
          return wahl(r, `${aus(r, NAMEN)} sagt: ${a} und ${y} sind Partner zur 10. Stimmt das?`, wahr ? JA : NEIN, [wahr ? [NEIN, 'rechnen', `Doch. ${a} und ${y} füllen zusammen genau ein Zehnerfeld.`] : [JA, 'rechnen', daneben(a, y)]], hint, wahr ? `${a} und ${b} sind zusammen 10. Sie füllen genau ein Zehnerfeld.` : `${a} und ${y} sind zusammen ${a + y}. Der Partner von ${a} ist die ${b}.`, big(O(a, y)));
        }
        if (s === 3) { // Drei Zahlenkarten: Welche zwei gehören zusammen?
          const a = aus(r, [1, 2, 3, 4, 6, 7, 8, 9]), b = 10 - a, x = aus(r, [a + 1, a - 1, b + 1, b - 1].filter(v => v >= 1 && v <= 9 && v !== a && v !== b)), [k1, k2, k3] = mische(r, [a, b, x]), paare = [[k1, k2], [k1, k3], [k2, k3]], ri = paare.find(p => !p.includes(x));
          return wahl(r, 'Zwei von diesen Zahlen sind Partner zur 10. Welche?', O(...ri), paare.filter(p => p !== ri).map(([p, q]) => [O(p, q), 'rechnen', `${p} und ${q} sind zusammen ${p + q}, nicht 10.`]), hint, `${ri[0]} und ${ri[1]} sind zusammen 10. Die ${x} passt zu keiner von beiden.`, reihe(k1, k2, k3));
        }
        const a = z(r, 1, 9), b = 10 - a, f = mische(r, [[a, b + 1], ...(b > 1 ? [[a, b - 1]] : []), ...(a > 1 ? [[a - 1, b]] : []), [a + 1, b]]).slice(0, 2);
        return wahl(r, 'Welche zwei Zahlen sind Partner zur 10?', O(a, b), f.map(([x, y]) => [O(x, y), 'rechnen', daneben(x, y)]), hint, `${a} und ${b} sind zusammen 10. Sie füllen genau ein Zehnerfeld.`, feld(a, b));
      },
      // Geschichten
      (s, r) => {
        const a = z(r, 1, 9), b = 10 - a, name = aus(r, NAMEN), [q, why, pic, da] = aus(r, [
          [`${name} kegelt. Von 10 Kegeln ${a === 1 ? 'fällt einer' : `fallen ${a}`} um. Wie viele stehen noch?`, `${a} und ${b} sind zusammen 10. Also ${b === 1 ? 'steht noch 1 Kegel' : `stehen noch ${b} Kegel`}.`, pk(10, 'punkt', { weg: a }), `So viele sind umgefallen. Gesucht sind die anderen Kegel.`],
          [`In den Karton passen 10 Eier. ${a === 1 ? '1 ist' : `${a} sind`} drin. Wie viele passen noch hinein?`, `${a} und ${b} sind zusammen 10. Es ${b === 1 ? 'passt noch 1 Ei' : `passen noch ${b} Eier`} hinein.`, feld(a), `So viele sind schon drin. Gesucht sind die leeren Plätze.`],
          [`Der kleine Bus hat 10 Plätze. ${a === 1 ? '1 Kind sitzt' : `${a} Kinder sitzen`} schon. Wie viele Plätze sind frei?`, `${a} und ${b} sind zusammen 10. Es ${b === 1 ? 'ist noch 1 Platz' : `sind noch ${b} Plätze`} frei.`, feld(a), `So viele Plätze sind besetzt. Gesucht sind die freien.`],
          [`Du hast 10 Finger. ${a === 1 ? 'Einen streckst' : `${a} streckst`} du aus. Wie viele bleiben unten?`, `${a} und ${b} sind zusammen 10. Also ${b === 1 ? 'bleibt 1 Finger' : `bleiben ${b} Finger`} unten.`, { k: 'hand', n: a }, `So viele sind ausgestreckt. Gesucht sind die anderen.`]]);
        return zahl(q, b, '', `Welche Zahl ist der Partner von ${a} zur 10?`, why, s === 3 ? model(10, a, '?') : pic,
          { fallen: [[a, 'ablesen', da], [10, 'ablesen', '10 sind alle zusammen. Gesucht ist nur ein Teil davon.'], [b + 1, 'rechnen', `Knapp daneben. ${a} und ${b + 1} wären schon 11.`], [b - 1, 'rechnen', `Knapp daneben. ${a} und ${b - 1} sind erst 9.`]].filter(([v]) => v > 0) });
      }
    ]
  });

  // ---------- Bis 20 ----------
  const WORT = { 11: 'elf', 12: 'zwölf', 13: 'dreizehn', 14: 'vierzehn', 15: 'fünfzehn', 16: 'sechzehn', 17: 'siebzehn', 18: 'achtzehn', 19: 'neunzehn', 20: 'zwanzig' };
  const ZE = tab(['Z', 'E'], ['1', '3']);
  Fertig('zahlen20.bis20', {
    merk: 'Zahlen über 10 sind 1 Zehner und ein paar Einer. 14 ist 10 und 4.',
    clip: [
      ['Lena hat 13 Stifte. Einzeln zählen dauert lange.', pk(13)],
      ['Sie bindet 10 zusammen. Das Bündel heißt Zehner.', dienes(1)],
      ['3 Stifte bleiben einzeln. Das sind 3 Einer.', dienes(1, 3)],
      ['1 Zehner und 3 Einer sind 13. Vorn steht der Zehner.', ZE],
      ['1 Zehner und 6 Einer. Welche Zahl ist das?', dienes(1, 6), { frage: ['16', '61'], ok: 0 }],
      ['16. Die 1 vorn ist der Zehner. Dann kommen die 6 Einer.', big('[1]6')],
      ['Du sagst sechzehn. Du schreibst aber zuerst die 1.', big(['sechzehn', '[1]6'])],
      ['Noch ein Zehner? 2 Zehner und 0 Einer sind 20.', dienes(2)]
    ],
    zeig: [
      ['Wir legen 17 Plättchen ins Zwanzigerfeld.', feld(10, 7)],
      ['Die obere Reihe ist voll. Das sind 10, also 1 Zehner.', feld(10, 0, { n: 20 })],
      ['Unten liegen noch 7. Das sind 7 Einer.', feld(10, 7)],
      ['10 und 7 sind 17. Du schreibst erst die 1, dann die 7.', tab(['Z', 'E'], ['1', '7'])]
    ],
    anders: [
      ['Hör auf das Wort: siebzehn. Da stecken sieben und zehn drin.', big(['siebzehn', '7 und 10'])],
      ['Also ist siebzehn 10 und 7. Das sind 1 Zehner und 7 Einer.', dienes(1, 7)],
      ['Nur elf und zwölf verraten nichts. 11 ist 10 und 1. 12 ist 10 und 2.', tab(['elf', '10 und 1'], ['zwölf', '10 und 2'])]
    ],
    gen: [
      // Bild: Welche Zahl liegt da?
      (s, r) => {
        const n = z(r, ...[[11, 15], [13, 19], [11, 20]][s - 1]), e = n - 10, stangen = s === 3 || (s === 2 && r() < .5);
        return zahl('Welche Zahl zeigt das Bild?', n, '', stangen ? 'Eine lange Stange ist 1 Zehner. Die kleinen Würfel sind Einer.' : 'Die obere Reihe ist voll. Das ist 1 Zehner. Wie viele liegen unten?', n === 20 ? '2 Zehner sind 20. Einer gibt es keine.' : `1 Zehner und ${e} Einer: 10 und ${e} sind ${n}.`, stangen ? (n === 20 ? dienes(2) : dienes(1, e)) : feld(10, e),
          { fallen: n === 20 ? [[2, 'stelle', 'Das sind die 2 Zehner. Jeder Zehner zählt 10.'], [12, 'stelle', 'Jeder Zehner zählt 10. Wie viel sind 10 und 10?'], [10, 'schritt', 'Das ist nur 1 Zehner. Es sind 2.']] : [[e * 10 + 1, 'stelle', 'Zahlendreher. Schreibe erst den Zehner, dann die Einer.'], [e, 'schritt', `Das sind nur die Einer. Dazu kommt 1 Zehner: 10 und ${e}.`], [1 + e, 'stelle', `Der Zehner zählt 10, nicht 1. Wie viel sind 10 und ${e}?`], [n + 1, 'ablesen', 'Knapp daneben. Zähle die Einer noch einmal.'], [n - 1, 'ablesen', 'Knapp daneben. Zähle die Einer noch einmal.']] });
      },
      // Zehner und Einer zusammensetzen und trennen
      (s, r) => {
        const e = z(r, 1, 9), n = 10 + e;
        if (s === 3 && r() < .5) return zahl(`Wie viele Einer hat die ${n}?`, e, '', 'Die Einer stehen hinten. Vorn steht der Zehner.', `${n} ist 1 Zehner und ${e} Einer. Die ${e} hinten ${e === 1 ? 'ist der Einer' : 'sind die Einer'}.`, tab(['Z', 'E'], ['1', '▢']), { fallen: [[1, 'stelle', 'Die 1 vorn ist der Zehner. Die Einer stehen hinten.'], [n, 'schritt', `${n} ist die ganze Zahl. Nimm den Zehner weg. Was bleibt?`], [10, 'begriff', 'Das ist der Zehner. Gesucht sind die Einer.']] });
        if (s === 3) return zahl(`${n} ist 10 und ▢. Welche Zahl fehlt?`, e, '', `Nimm von der ${n} den Zehner weg. Was bleibt übrig?`, `${n} ist 1 Zehner und ${e} Einer. Also ist ${n} gleich 10 und ${e}.`, model(n, 10, '?'), { fallen: [[1, 'stelle', 'Die 1 vorn ist der Zehner, also die 10. Gesucht sind die Einer.'], [n, 'schritt', `${n} ist die ganze Zahl. Gesucht ist der Teil neben der 10.`], [10, 'begriff', 'Die 10 steht schon da. Gesucht ist der andere Teil.']] });
        return zahl(s === 1 ? `1 Zehner und ${e} Einer. Welche Zahl ist das?` : `Wie viel sind 10 und ${e} zusammen?`, n, '', s === 1 ? 'Der Zehner steht vorn. Die Einer stehen hinten.' : 'Die 10 ist 1 Zehner. Wie viele Einer kommen dazu?', `10 und ${e} sind ${n}. Du schreibst erst die 1 für den Zehner, dann die ${e}.`, s === 1 ? dienes(1, e) : model('?', 10, e),
          { fallen: [[e * 10 + 1, 'stelle', 'Zahlendreher. Schreibe erst den Zehner, dann die Einer.'], [1 + e, 'stelle', `Der Zehner zählt 10, nicht 1. Wie viel sind 10 und ${e}?`], [e, 'schritt', `Das sind nur die Einer. Dazu kommt noch der Zehner.`], [n + 1, 'rechnen', `Knapp daneben. Zähle von 10 aus ${e} weiter.`], [n - 1, 'rechnen', `Knapp daneben. Zähle von 10 aus ${e} weiter.`]] });
      },
      // Mitmachen: im Zwanzigerfeld legen
      (s, r) => {
        const n = z(r, ...[[11, 15], [13, 19], [11, 20]][s - 1]), e = n - 10, voll = s < 3;
        return T('lege', voll ? `Oben liegt schon 1 Zehner. Lege weiter bis ${n}.` : `Lege ${n} Plättchen.`, voll ? `${n} ist 10 und wie viele Einer? So viele legst du unten hin.` : 'Mach zuerst die obere Reihe voll. Das ist 1 Zehner.', n === 20 ? '20 sind 2 Zehner. Beide Reihen sind voll.' : `${n} ist 1 Zehner und ${e} Einer. Oben liegen 10, unten ${e}.`,
          { n: 20, start: voll ? 10 : 0, answer: n, fallen: [...(voll ? [] : n === 20 ? [[10, 'schritt', 'Das ist erst 1 Zehner. 20 sind 2 Zehner.']] : [[e, 'schritt', `${e === 1 ? 'Das ist nur der eine Einer' : `Das sind nur die ${e} Einer`}. Der Zehner fehlt noch.`], [10, 'schritt', 'Das ist der Zehner. Jetzt fehlen noch die Einer.']]), [n + 1, 'ablesen', 'Das ist 1 zu viel. Nimm ein Plättchen wieder weg.'], [n - 1, 'ablesen', 'Es fehlt noch 1 Plättchen.']].filter(([v]) => v > (voll ? 10 : 0) && v <= 20 && v !== n) });
      },
      // Zahlwort hören, Zahl schreiben
      (s, r) => {
        const n = aus(r, [[13, 14, 15, 16], [11, 12, 17, 18, 19], [11, 12, 13, 14, 15, 16, 17, 18, 19, 20]][s - 1]), e = n - 10, w = WORT[n];
        return zahl(`Schreibe als Zahl: ${w}`, n, '', n === 20 ? 'Zwanzig sind 2 Zehner. Einer gibt es keine.' : n < 13 ? 'Elf und zwölf sind besondere Wörter. Beide haben einen Zehner.' : 'Du hörst zuerst die Einer. Geschrieben wird aber zuerst der Zehner.', n === 20 ? 'Zwanzig sind 2 Zehner und 0 Einer. Du schreibst 20.' : n < 13 ? `${gross(w)} ist 10 und ${e}. Du schreibst ${n}.` : `${gross(w)} ist 10 und ${e}. Du schreibst erst die 1, dann die ${e}: ${n}.`, big(w),
          { fallen: n === 20 ? [[12, 'begriff', 'Das ist zwölf. Zwanzig ist größer: Es hat mehr als einen Zehner.'], [2, 'stelle', 'Das sind nur die 2 Zehner. Wie viele Einer hat zwanzig? Schreibe sie dahinter.']] : n === 12 ? [[20, 'begriff', 'Das ist zwanzig. Zwölf hat nur einen Zehner. Dazu kommen noch Einer.'], [21, 'stelle', 'Zahlendreher. Schreibe erst den Zehner, dann die Einer.'], [2, 'stelle', 'Das sind nur die Einer. Vorn fehlt noch der Zehner.']] : n === 11 ? [[1, 'stelle', 'Das ist nur ein Einer. Elf hat auch einen Zehner.'], [12, 'begriff', 'Das ist zwölf. Elf ist um 1 kleiner als zwölf.']] : [[e * 10 + 1, 'stelle', 'Zahlendreher. Schreibe erst den Zehner, dann die Einer.'], [e, 'stelle', 'Das sind nur die Einer. Vorn fehlt noch der Zehner.']] });
      }
    ]
  });

  Fertig('zahlen20.strahl', {
    merk: 'Am Zahlenstrahl stehen die Zahlen der Reihe nach. Nach rechts werden sie größer.',
    clip: [
      ['Beim Hüpfspiel liegen Zahlen in einer Reihe.', strahl(10, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10])],
      ['So eine Reihe heißt Zahlenstrahl. Er fängt bei 0 an.', strahl(20, [0])],
      ['Jeder Strich ist eine Zahl. Immer 1 mehr.', strahl(20, [0, 1, 2, 3])],
      ['Lange Striche helfen beim Suchen: 5, 10, 15, 20.', strahl(20, FUENFER)],
      ['Das Fragezeichen steht 2 Striche nach der 10. Welche Zahl?', strahl(20, [0, 10, 20], [[12, '?']]), { frage: ['8', '12'], ok: 1 }],
      ['Die 12. Nach rechts wird es größer.', strahl(20, [0, 10, 20], [[12, 12]])],
      ['Nach links wird es kleiner. Dort steht die 8.', strahl(20, [0, 10, 20], [[8, 8]])]
    ],
    zeig: [
      ['Welche Zahl gehört zum Fragezeichen?', strahl(20, FUENFER, [[14, '?']])],
      ['Such einen langen Strich in der Nähe. Hier ist es die 15.', strahl(20, [15], [[14, '?']])],
      ['Das Fragezeichen steht einen Strich links davon. Links heißt: 1 weniger.', strahl(20, [15], [[14, '?']])],
      ['1 weniger als 15 ist 14. Zum Fragezeichen gehört die 14.', strahl(20, FUENFER, [[14, 14]])]
    ],
    anders: [
      ['Du hüpfst von der 0 bis zum Fragezeichen. Jeder Strich ist 1 Hüpfer.', strahl(20, FUENFER, [[0, 'Start'], [14, '?']])],
      ['Nach 10 Hüpfern bist du bei der 10. Dann sind es noch 4 Hüpfer.', { k: 'sprung', von: 0, spruenge: [10, 4], bogen: ['10 Hüpfer', '4 Hüpfer'] }],
      ['14 Hüpfer von der 0: Du landest auf der 14. So weit ist die 14 von der 0 weg.', strahl(20, FUENFER, [[14, 14]])]
    ],
    gen: [
      // Zahl am Punkt ablesen
      (s, r) => {
        const max = s === 1 ? 10 : 20, zahlen = s === 1 ? [0, 5, 10] : s === 2 ? FUENFER : [0, 10, 20]; let n = z(r, 1, max - 1); while (zahlen.includes(n)) n = z(r, 1, max - 1);
        const b = zahlen.reduce((x, y) => Math.abs(y - n) < Math.abs(x - n) ? y : x), d = Math.abs(n - b), str = d === 1 ? 'einen Strich' : `${d} Striche`;
        return zahl('Welche Zahl gehört zum Fragezeichen?', n, '', 'Such eine Zahl in der Nähe. Zähle von dort die Striche bis zum Fragezeichen.', n > b ? `Das Fragezeichen steht ${str} rechts von der ${b}. Rechts wird es größer: Es ist die ${n}.` : `Das Fragezeichen steht ${str} links von der ${b}. Links wird es kleiner: Es ist die ${n}.`, strahl(max, zahlen, [[n, '?']]),
          { fallen: [[2 * b - n, 'ablesen', n > b ? 'Nach rechts werden die Zahlen größer. Du hast rückwärts gezählt.' : 'Nach links werden die Zahlen kleiner. Du hast vorwärts gezählt.'], [n + 1, 'ablesen', 'Knapp daneben. Zähle die Striche noch einmal.'], [n - 1, 'ablesen', 'Knapp daneben. Zähle die Striche noch einmal.']].filter(([v]) => v >= 0 && v <= max) });
      },
      // Mitmachen: Punkt auf die Zahl schieben
      (s, r) => {
        const max = s === 1 ? 10 : 20, n = s === 3 ? z(r, 11, 19) : z(r, 1, max - 1);
        return T('line', `Schiebe den Punkt auf die ${n}.`, n > 10 ? 'Such zuerst die 10. Die Zahl liegt rechts davon.' : 'Fang bei der 0 an. Nach rechts werden die Zahlen größer.', n === 1 ? 'Von der 0 aus ist es 1 Strich bis zur 1.' : n > 10 ? `Von der 10 aus ${n === 11 ? 'ist es 1 Strich' : `sind es ${n - 10} Striche`} nach rechts bis zur ${n}.` : `Von der 0 aus sind es ${n} Striche bis zur ${n}.`, { min: 0, max, steps: max, answer: n });
      },
      // Hüpfen: nach rechts und nach links
      (s, r) => {
        const max = s === 1 ? 10 : 20, k = s, rechts = r() < .5, n = rechts ? z(r, 1, max - k) : z(r, k + 1, max), v = rechts ? 1 : -1, x = n + v * k, weg = Array.from({ length: k }, (_, i) => n + v * (i + 1));
        return zahl(`Du stehst auf der ${n}. Hüpfe ${k === 1 ? 'einen Strich' : `${k} Striche`} nach ${rechts ? 'rechts' : 'links'}. Wo landest du?`, x, '', rechts ? 'Nach rechts werden die Zahlen größer. Zähle jeden Hüpfer mit.' : 'Nach links werden die Zahlen kleiner. Zähle jeden Hüpfer mit.', k === 1 ? `Einen Strich ${rechts ? 'rechts' : 'links'} von der ${n} steht die ${x}. Dort landest du.` : `Von der ${n} aus hüpfst du auf: ${weg.join(', ')}. Du landest auf der ${x}.`, strahl(max, max === 10 ? [0, 5, 10] : FUENFER, [[n, 'du']]),
          { fallen: [[n - v * k, 'begriff', rechts ? 'Du bist nach links gehüpft. Rechts werden die Zahlen größer.' : 'Du bist nach rechts gehüpft. Links werden die Zahlen kleiner.'], k > 1 ? [x - v, 'rechnen', `Du hast die ${n} mitgezählt. Der erste Hüpfer landet schon auf der ${n + v}.`] : [n, 'schritt', 'Dort stehst du am Anfang. Hüpfe noch einen Strich.']].filter(([f]) => f >= 0 && f <= 20), ...(k > 1 ? { schritte: [['Wo landest du nach dem ersten Hüpfer?', n + v], ['Und wo landest du am Ende?', x]] } : {}) });
      },
      // Nachbarn bis 20
      (s, r) => {
        const nach = s === 1 || r() < .5, n = s === 1 ? z(r, 10, 14) : s === 2 ? z(r, 12, 18) : aus(r, nach ? [9, 10, 19, 15] : [10, 11, 20, 16]), x = nach ? n + 1 : n - 1;
        return zahl(`Welche Zahl kommt direkt ${nach ? 'nach' : 'vor'} der ${n}?`, x, '', nach ? 'Geh am Zahlenstrahl einen Strich nach rechts.' : 'Geh am Zahlenstrahl einen Strich nach links.', nach ? `Einen Strich rechts von der ${n} steht die ${x}. Sie ist 1 größer.` : `Einen Strich links von der ${n} steht die ${x}. Sie ist 1 kleiner.`, strahl(20, [n], [[x, '?']]),
          { fallen: [[nach ? n - 1 : n + 1, 'begriff', nach ? `Das ist die Zahl vor der ${n}. Gesucht ist die Zahl danach.` : `Das ist die Zahl nach der ${n}. Gesucht ist die Zahl davor.`], [nach ? n + 2 : n - 2, 'rechnen', 'Das ist 2 Striche entfernt. Gesucht ist der Strich direkt daneben.'], [n, 'schritt', `Das ist die ${n} selbst. Geh noch einen Strich.`]].filter(([v]) => v >= 0 && v <= 20) });
      }
    ]
  });

  const STORY = [['apfel', 'Äpfel'], ['ball', 'Bälle'], ['stern', 'Sticker'], ['punkt', 'Murmeln']];
  Fertig('zahlen20.doppelt', {
    merk: 'Verdoppeln: dieselbe Zahl noch einmal dazu. Halbieren: in zwei gleiche Teile teilen.',
    clip: [
      ['Ida hält 3 Kekse vor den Spiegel.', pk(3, 'punkt', { c: 'orange' })],
      ['Im Spiegel sind noch einmal 3. Zusammen sind es 6.', dbl(3)],
      ['Das heißt verdoppeln: dieselbe Zahl noch einmal dazu.', big(['3 und 3', '6'])],
      ['Verdopple die 4. Wie viele sind es?', dbl(4), { frage: ['6', '8'], ok: 1 }],
      ['8. Denn 4 und 4 sind 8.', big(['4 und 4', '8'])],
      ['Andersherum: 2 Kinder teilen 8 Kekse gerecht.', pk(8, 'punkt', { c: 'orange' })],
      ['Jedes bekommt 4. Zwei gleiche Teile: Das heißt halbieren.', gr([4, 4], 'punkt', { c: 'orange' })]
    ],
    zeig: [
      ['Verdopple die 6. Lege zuerst 6 Plättchen in eine Reihe.', { k: 'punkte', feld: [1, 6], c: 'orange' }],
      ['Lege dieselbe Zahl noch einmal darunter. Das sind 6 und 6.', { k: 'punkte', feld: [2, 6], zeilenstrich: 1, c: 'orange', c2: 'orange' }],
      ['Zähle geschickt. Die beiden Fünfer sind 10. Dazu kommen 1 und 1, also 2.', dbl(6)],
      ['10 und 2 sind 12. Das Doppelte von 6 ist 12.', big(['6 und 6', '12'])]
    ],
    anders: [
      ['Halbieren ist gerecht teilen. 8 Kekse: einer für dich, einer für mich.', gr([1, 1], 'punkt', { c: 'orange' })],
      ['Immer abwechselnd. Am Ende sind alle 8 verteilt. Jeder hat 4.', gr([4, 4], 'punkt', { c: 'orange' })],
      ['Die Hälfte von 8 ist 4. Probe: 4 und 4 sind wieder 8.', big(['8', '4 und 4'])]
    ],
    gen: [
      // Verdoppeln
      (s, r) => {
        const n = z(r, ...[[1, 5], [4, 7], [6, 10]][s - 1]);
        return zahl(`Verdopple die ${n}. Wie viel ist das?`, 2 * n, '', `Verdoppeln heißt: ${n} und noch einmal ${n}.`, n > 5 ? `${n} und ${n}: 5 und 5 sind 10, ${n - 5} und ${n - 5} sind ${2 * n - 10}. Zusammen sind es ${2 * n}.` : `${n} und noch einmal ${n} sind ${2 * n}.`, s === 3 ? big(`${n} und ${n}`) : dbl(n),
          { fallen: [[n + 1, 'begriff', 'Du hast nur 1 dazugezählt. Verdoppeln heißt: die ganze Zahl noch einmal.'], [n + 2, 'begriff', `Du hast 2 dazugezählt. Verdoppeln heißt: ${n} und noch einmal ${n}.`], [n, 'schritt', `Das ist die Zahl selbst. Nimm noch einmal ${n} dazu.`], [2 * n + 1, 'rechnen', `Knapp daneben. Zähle noch einmal: ${n} und ${n}.`], [2 * n - 1, 'rechnen', `Knapp daneben. Zähle noch einmal: ${n} und ${n}.`]].filter(([v]) => v <= 20) });
      },
      // Halbieren
      (s, r) => {
        const h = z(r, ...[[1, 5], [3, 7], [6, 10]][s - 1]), n = 2 * h;
        return zahl(`Halbiere die ${n}. Wie viel ist die Hälfte?`, h, '', `Teile in zwei gleiche Teile. Welche Zahl ergibt verdoppelt ${n}?`, `${h} und ${h} sind ${n}. Also ist die Hälfte von ${n} die ${h}.`, s === 1 ? dbl(h) : s === 2 ? pk(n, 'punkt', { c: 'orange' }) : model(n, '?', '?'),
          { fallen: [[n - 2, 'begriff', 'Du hast 2 weggenommen. Halbieren heißt: in zwei gleiche Teile teilen.'], [2 * n, 'begriff', `Das ist das Doppelte. Die Hälfte ist kleiner als ${n}.`], [n - 1, 'begriff', 'Du hast 1 weggenommen. Halbieren heißt: in zwei gleiche Teile teilen.'], [h + 1, 'rechnen', `Probe: ${h + 1} und ${h + 1} sind ${2 * h + 2}. Das ist mehr als ${n}.`], [h - 1, 'rechnen', `Probe: ${h - 1} und ${h - 1} sind ${2 * h - 2}. Das ist weniger als ${n}.`]].filter(([v]) => v > 0 && v <= 20) });
      },
      // Geschichten: doppelt so viele, gerecht teilen
      (s, r) => {
        const [A, B] = mische(r, NAMEN), [was, dinge] = aus(r, STORY);
        if (r() < .5) { const n = z(r, ...[[2, 4], [3, 6], [5, 10]][s - 1]); return zahl(`${A} hat ${n} ${dinge}. ${B} hat doppelt so viele. Wie viele hat ${B}?`, 2 * n, '', `Doppelt so viele heißt: ${n} und noch einmal ${n}.`, `${n} und ${n} sind ${2 * n}. ${B} hat ${2 * n} ${dinge}.`, pk(n, was), { fallen: [[n, 'schritt', `So viele hat ${A}. ${B} hat doppelt so viele.`], [n + 2, 'begriff', `Du hast 2 dazugezählt. Doppelt heißt: ${n} und noch einmal ${n}.`], [n + 1, 'begriff', `Du hast 1 dazugezählt. Doppelt heißt: ${n} und noch einmal ${n}.`]] }); }
        const h = z(r, ...[[2, 4], [4, 6], [6, 10]][s - 1]), n = 2 * h;
        return zahl(`${A} und ${B} teilen ${n} ${dinge} gerecht. Wie viele bekommt jedes Kind?`, h, '', 'Gerecht heißt: Beide bekommen gleich viele. Das ist die Hälfte.', `${h} und ${h} sind ${n}. Jedes Kind bekommt ${h} ${dinge}.`, pk(n, was), { fallen: [[n, 'schritt', `${n} sind alle zusammen. Jedes Kind bekommt nur die Hälfte.`], [n - 2, 'begriff', 'Du hast 2 weggenommen. Teile in zwei gleiche Teile.'], [2 * n, 'begriff', 'Das ist das Doppelte. Beim Teilen bekommt jedes Kind weniger.'], [h + 1, 'rechnen', `Probe: ${h + 1} und ${h + 1} sind ${2 * h + 2}. Das ist mehr als ${n}.`], [h - 1, 'rechnen', `Probe: ${h - 1} und ${h - 1} sind ${2 * h - 2}. Das ist weniger als ${n}.`]].filter(([v]) => v > 0 && v <= 20) });
      },
      // Mitmachen: noch einmal so viele dazulegen
      (s, r) => {
        const a = z(r, ...[[2, 4], [4, 6], [6, 10]][s - 1]);
        return T('lege', `Hier liegen ${a} Plättchen. Verdopple: Lege noch einmal so viele dazu.`, 'Am Ende sollen es gleich viele blaue wie rote sein.', `${a} rote und ${a} blaue sind zusammen ${2 * a}. Das Doppelte von ${a} ist ${2 * a}.`,
          { n: a > 5 ? 20 : 10, start: a, answer: 2 * a, fallen: [[a + 1, 'begriff', 'Verdoppeln heißt nicht 1 dazu. Lege genauso viele blaue wie rote.'], [a + 2, 'begriff', 'Du hast 2 dazugelegt. Es sollen so viele blaue sein wie rote.'], [2 * a - 1, 'ablesen', 'Es fehlt noch 1 blaues Plättchen.'], [2 * a + 1, 'ablesen', 'Das ist 1 blaues Plättchen zu viel.']].filter(([v], i, l) => v !== 2 * a && v <= 20 && l.findIndex(e => e[0] === v) === i) });
      }
    ]
  });

  // ---------- Wo ist was? ----------
  const SACHEN = { ball: ['der', 'Ball'], apfel: ['der', 'Apfel'], fisch: ['der', 'Fisch'], stern: ['der', 'Stern'], haus: ['das', 'Haus'], baum: ['der', 'Baum'] }, SART = Object.keys(SACHEN), SF = { apfel: 'rot', fisch: 'blau', stern: 'orange', haus: 'pink' };
  const der = w => SACHEN[w].join(' '), Der = w => gross(der(w)), den = w => `${SACHEN[w][0] === 'der' ? 'den' : 'das'} ${SACHEN[w][1]}`, dem = w => `dem ${SACHEN[w][1]}`, vom = w => `vom ${SACHEN[w][1]}`;
  /** Kästchenfeld mit Dingen: [[x, y, was], …] */
  const ort = (w, h, dinge, x) => ({ k: 'raster', w, h, dinge: dinge.map(([a, b, was]) => [a, b, was, SF[was]]), ...x });
  const kreuz = (...gelb) => ort(3, 3, [[1, 0, 'ball'], [1, 1, 'stern'], [1, 2, 'fisch'], [0, 1, 'haus'], [2, 1, 'apfel']], { zellen: gelb.map(([x, y]) => [x, y, 'gelb']) });
  const zeile = (...gelb) => ort(3, 1, [[0, 0, 'apfel'], [1, 0, 'haus'], [2, 0, 'ball']], { zellen: gelb.map(x => [x, 0, 'gelb']) });
  /** Daumen und Zeigefinger beider Hände von hinten: links ein richtiges L, rechts ein gespiegeltes */
  const haende = (l, r) => ({ k: 'raster', w: 5, h: 3, label: 'Zwei Winkel aus Kästchen: links ein richtiges L, rechts ein gespiegeltes L', zellen: [[0, 0, l], [0, 1, l], [0, 2, l], [1, 2, l], [4, 0, r], [4, 1, r], [4, 2, r], [3, 2, r]] });
  Fertig('formen1.lage', {
    merk: 'Über heißt weiter oben, unter heißt weiter unten. Links ist die Seite deiner linken Hand.',
    clip: [
      ['Ben sucht den Ball im Regal. Wo liegt er?', kreuz()],
      ['Der Ball liegt über dem Stern. Also weiter oben.', kreuz([1, 0])],
      ['Der Fisch liegt unter dem Stern. Also weiter unten.', kreuz([1, 2])],
      ['Links vom Stern steht das Haus. Dort ist deine linke Hand.', kreuz([0, 1])],
      ['Rechts vom Stern liegt der Apfel.', kreuz([2, 1])],
      ['Was liegt rechts vom Stern: das Haus oder der Apfel?', kreuz(), { frage: ['das Haus', 'der Apfel'], ok: 1 }],
      ['Der Apfel. Rechts ist bei deiner rechten Hand.', kreuz([2, 1])],
      ['Der Stern liegt zwischen Haus und Apfel.', kreuz([1, 1])]
    ],
    zeig: [
      ['Was ist links neben dem Haus? Wir suchen zusammen.', zeile()],
      ['Finde zuerst das Haus. Es steht in der Mitte.', zeile(1)],
      ['Links ist die Seite von deiner linken Hand. Geh vom Haus dorthin.', zeile(1)],
      ['Dort liegt der Apfel. Der Apfel ist links neben dem Haus.', zeile(0)]
    ],
    anders: [
      ['Streck bei beiden Händen Daumen und Zeigefinger aus. Schau auf deine Handrücken.', haende('gelb', 'gelb')],
      ['Eine Hand zeigt ein richtiges L. Das ist die linke Hand. L wie links.', haende('gelb', 'grau')],
      ['Halte die linke Hand neben das Bild. Sie ist auf der Seite vom Apfel. Der Apfel ist links.', zeile(0)]
    ],
    gen: [
      // Was ist über, unter, links, rechts von …?
      (s, r) => {
        const [m, a, b, c, d] = mische(r, SART); // m Mitte, a oben, b unten, c links, d rechts
        if (s === 1) {
          const oben = r() < .5, ganz = r() < .4, ri = oben ? a : b, fa = oben ? b : a;
          return wahl(r, ganz ? `Was ist ganz ${oben ? 'oben' : 'unten'}?` : `Was ist ${oben ? 'über' : 'unter'} ${dem(m)}?`, der(ri), [[der(fa), 'begriff', oben ? `${Der(fa)} ist unten. Die Frage ist: Was ist oben?` : `${Der(fa)} ist oben. Die Frage ist: Was ist unten?`], ...(ganz ? [[der(m), 'ablesen', `${Der(m)} ist in der Mitte.`]] : [])], ganz ? `Schau an den ${oben ? 'oberen' : 'unteren'} Rand vom Bild.` : `Such zuerst ${den(m)}. ${oben ? 'Über heißt: weiter oben.' : 'Unter heißt: weiter unten.'}`, ganz ? `${Der(ri)} ist ganz ${oben ? 'oben' : 'unten'}. ${Der(m)} ist in der Mitte. ${Der(fa)} ist ganz ${oben ? 'unten' : 'oben'}.` : `${Der(ri)} ist ${oben ? 'über' : 'unter'} ${dem(m)}. ${Der(fa)} ist ${oben ? 'darunter' : 'darüber'}.`, ort(3, 3, [[1, 0, a], [1, 1, m], [1, 2, b]]));
        }
        if (s === 2) {
          const links = r() < .5, ri = links ? c : d, fa = links ? d : c;
          return wahl(r, `Was ist ${links ? 'links' : 'rechts'} ${vom(m)}?`, der(ri), [[der(fa), 'begriff', `${Der(fa)} ist ${links ? 'rechts' : 'links'}. ${links ? 'Links' : 'Rechts'} ist die andere Seite.`]], `${links ? 'Links' : 'Rechts'} ist die Seite von deiner ${links ? 'linken' : 'rechten'} Hand.`, `${Der(ri)} ist ${links ? 'links' : 'rechts'} ${vom(m)}. ${Der(fa)} ist auf der anderen Seite.`, ort(3, 1, [[0, 0, c], [1, 0, m], [2, 0, d]]));
        }
        const pic = ort(3, 3, [[1, 0, a], [1, 1, m], [1, 2, b], [0, 1, c], [2, 1, d]]), pos = { [a]: `über ${dem(m)}`, [b]: `unter ${dem(m)}`, [c]: `links ${vom(m)}`, [d]: `rechts ${vom(m)}` };
        if (r() < .25) { const quer = r() < .5, [p, q] = quer ? [c, d] : [a, b], f = quer ? [a, b] : [c, d]; return wahl(r, `Was ist zwischen ${dem(p)} und ${dem(q)}?`, der(m), f.map(x => [der(x), 'begriff', `${Der(x)} ist am Rand vom Bild. Zwischen heißt: genau in der Mitte von beiden.`]), 'Zwischen heißt: in der Mitte von beiden Dingen.', `${Der(m)} ist in der Mitte. ${gross(der(p))} ist auf der einen Seite, ${der(q)} auf der anderen.`, pic); }
        const [ri, gegen, quer] = aus(r, [[c, d, a], [d, c, b], [a, b, c], [b, a, d]]);
        return wahl(r, `Was ist ${pos[ri]}?`, der(ri), [gegen, quer].map(x => [der(x), 'begriff', `${Der(x)} ist ${pos[x]}. Die Frage ist: Was ist ${pos[ri]}?`]), ri === c || ri === d ? `${ri === c ? 'Links' : 'Rechts'} ist die Seite von deiner ${ri === c ? 'linken' : 'rechten'} Hand.` : `Such zuerst ${den(m)}. ${ri === a ? 'Über heißt: weiter oben.' : 'Unter heißt: weiter unten.'}`, `${Der(ri)} ist ${pos[ri]}. ${Der(gegen)} ist ${pos[gegen]}.`, pic);
      },
      // Wo ist das Ding?
      (s, r) => {
        const was = aus(r, SART), eins = r() < .5, zwei = r() < .5;
        if (s === 1) return wahl(r, `Wo ist ${der(was)}?`, eins ? 'oben' : 'unten', [[eins ? 'unten' : 'oben', 'begriff', 'Das ist genau die andere Richtung. Zeig mit dem Finger auf das Ding.']], 'Ist das Ding nah am oberen Rand oder am unteren Rand?', `${Der(was)} ist ${eins ? 'oben' : 'unten'}, nah am ${eins ? 'oberen' : 'unteren'} Rand vom Bild.`, ort(3, 3, [[z(r, 0, 2), eins ? 0 : 2, was]]));
        if (s === 2) return wahl(r, `Wo ist ${der(was)}?`, eins ? 'links' : 'rechts', [[eins ? 'rechts' : 'links', 'begriff', 'Das ist genau die andere Seite. Welche Hand ist näher am Ding?']], 'Links ist die Seite von deiner linken Hand.', `${Der(was)} ist ${eins ? 'links' : 'rechts'}. Das ist die Seite von deiner ${eins ? 'linken' : 'rechten'} Hand.`, ort(3, 3, [[eins ? 0 : 2, z(r, 0, 2), was]]));
        const O = (o, l) => `${o ? 'oben' : 'unten'} ${l ? 'links' : 'rechts'}`;
        return wahl(r, `Wo ist ${der(was)}?`, O(eins, zwei), [[O(eins, !zwei), 'begriff', `${eins ? 'Oben' : 'Unten'} stimmt. Aber links und rechts sind vertauscht.`], [O(!eins, zwei), 'begriff', `${zwei ? 'Links' : 'Rechts'} stimmt. Aber oben und unten sind vertauscht.`]], 'Schau erst: oben oder unten? Dann: links oder rechts?', `${Der(was)} ist ${eins ? 'oben' : 'unten'} und auf der ${zwei ? 'linken' : 'rechten'} Seite. Also: ${O(eins, zwei)}.`, ort(3, 3, [[zwei ? 0 : 2, eins ? 0 : 2, was]]));
      },
      // Mitmachen: das Kästchen daneben anmalen
      (s, r) => {
        const was = aus(r, SART), g = s === 3 ? 4 : 3, x = s === 3 ? z(r, 1, 2) : 1, y = s === 3 ? z(r, 1, 2) : 1;
        const [wo, dx, dy, hint, why] = aus(r, [[`über ${dem(was)}`, 0, -1, 'Über heißt: weiter oben.', 'Über heißt: 1 Kästchen weiter nach oben.'], [`unter ${dem(was)}`, 0, 1, 'Unter heißt: weiter unten.', 'Unter heißt: 1 Kästchen weiter nach unten.'], [`links neben ${dem(was)}`, -1, 0, 'Links ist die Seite von deiner linken Hand.', 'Links neben heißt: 1 Kästchen weiter zur linken Hand.'], [`rechts neben ${dem(was)}`, 1, 0, 'Rechts ist die Seite von deiner rechten Hand.', 'Rechts neben heißt: 1 Kästchen weiter zur rechten Hand.']].slice(...(s === 1 ? [0, 2] : s === 2 ? [2, 4] : [0, 4])));
        return T('male', `Male das Kästchen ${s === 3 ? 'direkt ' : ''}${wo} an.`, hint, `${why} Dort ist das Kästchen ${wo}.`, { w: g, h: g, dinge: [[x, y, was, SF[was]]], answer: [[x + dx, y + dy]] });
      },
      // Zählen auf einer Seite
      (s, r) => {
        const mitte = aus(r, ['haus', 'baum']), links = r() < .5, PL = { ball: 'Bälle', apfel: 'Äpfel', fisch: 'Fische', stern: 'Sterne' }, [k1, k2] = mische(r, Object.keys(PL)), seite = links ? 'links' : 'rechts', Seite = gross(seite);
        if (s < 3) {
          const [a, b] = aus(r, s === 1 ? [[1, 3], [3, 1], [1, 2], [2, 1]] : [[2, 4], [4, 2], [1, 5], [5, 1], [2, 3], [3, 2]]), n = links ? a : b, o = links ? b : a;
          return zahl(`Wie viele ${PL[k1]} sind ${seite} ${vom(mitte)}?`, n, '', `Such zuerst ${den(mitte)}. Zähle dann nur auf der ${links ? 'linken' : 'rechten'} Seite.`, `${Seite} ${vom(mitte)} zählst du ${n}. Auf der anderen Seite ${o === 1 ? 'ist es 1' : `sind es ${o}`}.`, ort(a + b + 1, 1, [...Array.from({ length: a }, (_, i) => [i, 0, k1]), [a, 0, mitte], ...Array.from({ length: b }, (_, i) => [a + 1 + i, 0, k1])]),
            { fallen: [[o, 'begriff', `So viele sind auf der anderen Seite. ${Seite} ist die Seite deiner ${links ? 'linken' : 'rechten'} Hand.`], [a + b, 'ablesen', `Das sind alle ${PL[k1]} zusammen. Gesucht sind nur die ${seite} ${vom(mitte)}.`]] });
        }
        let L, R, n, o, alle; do { L = Array.from({ length: 3 }, () => aus(r, [k1, k2])); R = Array.from({ length: 3 }, () => aus(r, [k1, k2])); const zl = L.filter(x => x === k1).length, zr = R.filter(x => x === k1).length; n = links ? zl : zr; o = links ? zr : zl; alle = 3; } while (n < 1 || n === o || n === alle);
        return zahl(`Wie viele ${PL[k1]} sind ${seite} ${vom(mitte)}?`, n, '', `Such zuerst ${den(mitte)}. Zähle auf der ${links ? 'linken' : 'rechten'} Seite nur die ${PL[k1]}.`, `${Seite} ${vom(mitte)} sind 3 Dinge. ${n === 1 ? `Nur 1 davon ist ein ${SACHEN[k1][1]}` : `Davon sind ${n} ${PL[k1]}`}.`, ort(7, 1, [...L.map((w, i) => [i, 0, w]), [3, 0, mitte], ...R.map((w, i) => [4 + i, 0, w])]),
          { fallen: [[o, 'begriff', `So viele ${PL[k1]} sind auf der anderen Seite. ${Seite} ist die Seite deiner ${links ? 'linken' : 'rechten'} Hand.`], [alle, 'ablesen', `Du hast alle Dinge ${seite} gezählt. Gesucht sind nur die ${PL[k1]}.`], [n + o, 'ablesen', `Das sind alle ${PL[k1]} im Bild. Gesucht sind nur die ${seite} ${vom(mitte)}.`]] });
      }
    ]
  });

  // ---------- Formen und Körper ----------
  const FARBEN = ['rot', 'blau', 'gelb', 'green', 'pink', 'lila', 'orange'], ART3 = ['Kreis', 'Dreieck', 'Viereck'], PL3 = { Kreis: 'Kreise', Dreieck: 'Dreiecke', Viereck: 'Vierecke' };
  const FORM3 = [{ f: 'dreieck' }, { f: 'ldreieck' }, { f: 'dreieck', d: 180 }, { f: 'ldreieck', d: 90 }, { f: 'dreieck', d: 90 }], FORM4 = [{ f: 'quadrat' }, { f: 'rechteck' }, { f: 'rechteck', d: 90 }, { f: 'raute' }, { f: 'trapez' }, { f: 'parallelogramm' }, { f: 'drachen' }, { f: 'trapez', d: 180 }];
  /** Eine Form der Art Kreis, Dreieck oder Viereck. Stufe 1 zeigt nur die bekannten Grundformen. */
  const form = (r, art, s) => ({ ...(art === 'Kreis' ? { f: 'kreis', ...(s > 1 ? { g: aus(r, [.65, .8, 1]) } : {}) } : aus(r, (art === 'Dreieck' ? FORM3 : FORM4).slice(0, s === 1 ? (art === 'Dreieck' ? 1 : 2) : 99))), c: aus(r, FARBEN) });
  const LEGENDE = fo(F('kreis', 'rot', { cap: 'Kreis' }), F('dreieck', 'gelb', { cap: 'Dreieck' }), F('rechteck', 'blau', { cap: 'Viereck' }));
  const formFalle = (gewaehlt, richtig) => gewaehlt === 'Kreis' ? 'Ein Kreis ist rund und hat keine Ecke. Hier gibt es Ecken.' : richtig === 'Kreis' ? `Ein ${gewaehlt} hat Ecken. Hier ist alles rund.` : gewaehlt === 'Dreieck' ? 'Ein Dreieck hat nur 3 Ecken. Hier sind es 4.' : 'Ein Viereck hat 4 Ecken. Hier sind es nur 3.';
  const SCHIEF = ['trapez', 'parallelogramm', 'raute', 'drachen'];
  const formWarum = (art, p) => art === 'Kreis' ? 'Die Form ist überall rund. Sie hat keine Ecke. Das ist ein Kreis.' : art === 'Dreieck' ? `Die Form hat 3 Ecken. Darum ist sie ein Dreieck.${p.d || p.f === 'ldreieck' ? ' Sie darf auch gedreht sein.' : ''}` : `Die Form hat 4 Ecken. Darum ist sie ein Viereck.${SCHIEF.includes(p.f) ? ' Sie darf auch schief sein.' : ''}`;
  Fertig('formen1.formen', {
    merk: 'Ein Kreis ist rund. Ein Dreieck hat 3 Ecken. Ein Viereck hat 4 Ecken.',
    clip: [
      ['Pizza, Dach und Fenster. Jedes hat eine andere Form.', fo(F('kreis', 'orange'), F('dreieck', 'rot'), F('quadrat', 'blau'))],
      ['Die Pizza ist rund, ohne Ecke. Das ist ein Kreis.', fo(F('kreis', 'orange'))],
      ['Das Dach hat 3 Ecken. Darum heißt es Dreieck.', fo(F('dreieck', 'rot'))],
      ['Das Fenster hat 4 Ecken. Darum heißt es Viereck.', fo(F('quadrat', 'blau'))],
      ['Zähle die Ecken. Ist das ein Dreieck oder ein Viereck?', fo(F('ldreieck', 'green')), { frage: ['Dreieck', 'Viereck'], ok: 0 }],
      ['Ein Dreieck. Auch diese Form hat 3 Ecken.', fo(F('dreieck', 'rot'), F('ldreieck', 'green'), F('dreieck', 'gelb', { d: 180 }))],
      ['Gedreht oder schief: Zähle immer die Ecken.', fo(F('trapez', 'lila'), F('rechteck', 'blau', { d: 90 }), F('raute', 'pink'))]
    ],
    zeig: [
      ['Welche Form ist das? Wir zählen die Ecken.', fo(F('trapez', 'lila'))],
      ['Fahr mit dem Finger am Rand entlang. Bei jeder Ecke sagst du eine Zahl.', fo(F('trapez', 'lila'))],
      ['1, 2, 3, 4. Die Form hat 4 Ecken.', big('1 2 3 [4]')],
      ['4 Ecken heißt: Es ist ein Viereck. Auch wenn es schief aussieht.', fo(F('trapez', 'lila', { cap: 'Viereck' }))]
    ],
    anders: [
      ['Leg die Form mit Stäbchen nach. Für ein Dreieck brauchst du 3 Stäbchen.', fo(F('dreieck', 'weiss'))],
      ['Für ein Viereck brauchst du 4 Stäbchen. Jedes Stäbchen ist eine Seite.', fo(F('quadrat', 'weiss'), F('trapez', 'weiss'))],
      ['Einen Kreis kannst du so nicht legen. Er hat keine gerade Seite.', fo(F('kreis', 'weiss'))]
    ],
    gen: [
      // Form benennen
      (s, r) => {
        const art = aus(r, ART3), p = form(r, art, s);
        return wahl(r, 'Welche Form ist das?', art, ART3.filter(a => a !== art).map(a => [a, 'begriff', formFalle(a, art)]), 'Fahr mit dem Finger am Rand entlang. Wie viele Ecken findest du?', formWarum(art, p), fo(p));
      },
      // Ecken zählen
      (s, r) => {
        const [f, e] = aus(r, [[['Dreieck', 3], ['Viereck', 4]], [['Dreieck', 3], ['Viereck', 4], ['Kreis', 0]], [['Dreieck', 3], ['Viereck', 4], ['Kreis', 0], ['fuenfeck', 5], ['sechseck', 6]]][s - 1]);
        return zahl('Wie viele Ecken hat die Form?', e, 'Ecken', e ? 'Leg den Finger auf eine Ecke. Zähle von dort einmal ganz herum.' : 'Fahr mit dem Finger am Rand entlang. Stößt du irgendwo an eine Ecke?', e ? `Einmal herum gezählt sind es ${e} Ecken.${e < 5 ? ` Die Form ist ein ${f}.` : ''}` : 'Ein Kreis ist überall rund. Er hat keine Ecke. Das sind 0 Ecken.', fo(PL3[f] ? form(r, f, s) : F(f, aus(r, FARBEN))),
          { fallen: e ? [[e + 1, 'ablesen', 'Das ist 1 zu viel. Vielleicht hast du die erste Ecke doppelt gezählt.'], [e - 1, 'ablesen', 'Eine Ecke fehlt noch. Zähle einmal ganz herum.']] : [[1, 'begriff', 'Ein Kreis hat keine Ecke. Er ist überall rund.'], [4, 'begriff', 'Ein Kreis hat keine Ecke. Er ist überall rund.']] });
      },
      // Formen einer Art zählen
      (s, r) => {
        const m = [5, 6, 8][s - 1], ziel = aus(r, s === 3 ? ['Dreieck', 'Viereck'] : ART3); let liste; const n = a => liste.filter(x => x === a).length;
        do liste = Array.from({ length: m }, () => aus(r, ART3)); while (n(ziel) < 1 || n(ziel) > m - 2 || ART3.some(a => a !== ziel && n(a) === n(ziel)));
        const k = n(ziel), andere = ART3.filter(a => a !== ziel);
        return zahl(`Wie viele ${PL3[ziel]} siehst du?`, k, '', ziel === 'Kreis' ? 'Ein Kreis ist rund und hat keine Ecke.' : ziel === 'Dreieck' ? 'Ein Dreieck hat 3 Ecken. Es darf auch gedreht sein.' : 'Ein Viereck hat 4 Ecken. Es darf auch schief sein.', ziel === 'Kreis' ? (k === 1 ? 'Nur eine Form ist rund. Das ist der Kreis.' : `${k} Formen sind rund. Das sind die Kreise.`) : k === 1 ? `Nur eine Form hat ${ziel === 'Dreieck' ? 3 : 4} Ecken. Das ist das ${ziel}.` : `${k} Formen haben ${ziel === 'Dreieck' ? 3 : 4} Ecken. Das sind die ${PL3[ziel]}.`, fo(...liste.map(a => form(r, a, s))),
          { fallen: [...andere.map(a => [n(a), 'begriff', `So viele ${PL3[a]} sind es. Gesucht sind die ${PL3[ziel]}.`]), [m, 'ablesen', `Das sind alle Formen zusammen. Gesucht sind nur die ${PL3[ziel]}.`], [k + 1, 'ablesen', 'Knapp daneben. Schau jede Form einzeln an.'], [k - 1, 'ablesen', 'Knapp daneben. Schau jede Form einzeln an.']].filter(([v]) => v > 0) });
      },
      // Formen im Alltag und Rätsel
      (s, r) => {
        const ALLTAG = [['ein Teller', 'Kreis'], ['eine Münze', 'Kreis'], ['ein Rad', 'Kreis'], ['eine Pizza', 'Kreis'], ['ein Buch', 'Viereck'], ['eine Tür', 'Viereck'], ['ein Blatt Papier', 'Viereck'], ['ein Handy', 'Viereck'], ['ein Zelt von vorn', 'Dreieck'], ['ein Segel am Boot', 'Dreieck'], ['ein Warnschild an der Straße', 'Dreieck']];
        const RAETSEL = [['Ich bin rund. Ich habe keine Ecke. Wer bin ich?', 'Kreis'], ['Ich habe 3 Ecken. Wer bin ich?', 'Dreieck'], ['Ich habe 4 Ecken. Wer bin ich?', 'Viereck'], ['Ich habe 3 gerade Seiten. Wer bin ich?', 'Dreieck'], ['Ich habe 4 gerade Seiten. Wer bin ich?', 'Viereck']];
        if (s === 3 && r() < .6) { const [q, art] = aus(r, RAETSEL); return wahl(r, q, art, ART3.filter(a => a !== art).map(a => [a, 'begriff', a === 'Kreis' ? 'Ein Kreis ist rund. Er hat keine Ecke und keine gerade Seite.' : `Ein ${a} hat ${a === 'Dreieck' ? 3 : 4} Ecken und ${a === 'Dreieck' ? 3 : 4} Seiten.`]), 'Schau die drei Formen an. Zähle Ecken und Seiten.', art === 'Kreis' ? 'Nur der Kreis ist rund und hat keine Ecke.' : `Ein ${art} hat ${art === 'Dreieck' ? 3 : 4} Ecken und ${art === 'Dreieck' ? 3 : 4} gerade Seiten.`, LEGENDE); }
        const [ding, art] = aus(r, s === 1 ? ALLTAG.slice(0, 8) : ALLTAG);
        return wahl(r, `Welche Form hat ${ding}?`, art, ART3.filter(a => a !== art).map(a => [a, 'begriff', a === 'Kreis' ? `Ein Kreis ist rund. ${gross(ding)} hat aber Ecken.` : art === 'Kreis' ? `Ein ${a} hat Ecken. ${gross(ding)} ist aber rund.` : `Ein ${a} hat ${a === 'Dreieck' ? 3 : 4} Ecken. Zähle die Ecken in Gedanken nach.`]), 'Stell dir das Ding vor. Ist es rund? Oder hat es Ecken?', art === 'Kreis' ? `${gross(ding)} ist rund und hat keine Ecke. Die Form ist ein Kreis.` : `${gross(ding)} hat ${art === 'Dreieck' ? 3 : 4} Ecken. Die Form ist ein ${art}.`, LEGENDE);
      }
    ]
  });

  /** Rechteck aus Kästchen, b breit und h hoch, mit einem Kästchen Rand */
  const block = (b, h, c = 'blau') => ({ k: 'raster', w: b + 2, h: h + 2, label: `Rechteck aus Kästchen, ${b} breit und ${h} hoch`, zellen: Array.from({ length: b * h }, (_, i) => [1 + i % b, 1 + Math.floor(i / b), c]) });
  const QLEGENDE = fo(F('quadrat', 'gelb', { cap: 'Quadrat' }), F('rechteck', 'blau', { cap: 'Rechteck' }), F('dreieck', 'rot', { cap: 'Dreieck' }));
  Fertig('formen1.quadrat', {
    merk: 'Ein Rechteck hat 4 Ecken wie ein Blatt Papier. Beim Quadrat sind alle 4 Seiten gleich lang.',
    clip: [
      ['Eine Tür und ein Fenster. Beide sind Vierecke.', fo(F('rechteck', 'orange', { d: 90 }), F('quadrat', 'blau'))],
      ['Ihre Ecken sind wie beim Blatt Papier. Solche Vierecke heißen Rechtecke.', fo(F('rechteck', 'orange', { d: 90 }), F('quadrat', 'blau'))],
      ['Die Tür hat 2 lange und 2 kurze Seiten.', block(2, 4, 'orange')],
      ['Beim Fenster sind alle Seiten gleich lang. Es heißt Quadrat.', block(3, 3)],
      ['4 breit und 2 hoch. Ist das ein Quadrat?', block(4, 2, 'gelb'), { frage: ['Ja', 'Nein'], ok: 1 }],
      ['Nein. 4 und 2 sind nicht gleich.', block(4, 2, 'gelb')],
      ['Ein Quadrat ist ein besonderes Rechteck: alle Seiten gleich lang.', fo(F('quadrat', 'blau', { cap: 'Quadrat' }), F('rechteck', 'gelb', { cap: 'Rechteck' }))]
    ],
    zeig: [
      ['Ist das ein Quadrat? Wir messen die Seiten mit Kästchen.', block(4, 3, 'green')],
      ['Zähle die Kästchen unten entlang: Die Form ist 4 breit.', block(4, 3, 'green')],
      ['Zähle die Kästchen an der Seite hoch: Die Form ist 3 hoch.', block(4, 3, 'green')],
      ['4 und 3 sind nicht gleich. Es ist kein Quadrat. Es ist ein Rechteck.', fo(F('rechteck', 'green', { cap: 'Rechteck' }))]
    ],
    anders: [
      ['Dreh ein Quadrat auf die Seite. Es sieht genauso aus wie vorher.', fo(F('quadrat', 'blau'), F('quadrat', 'blau', { d: 90 }))],
      ['Dreh ein Rechteck auf die Seite. Erst liegt es, dann steht es.', fo(F('rechteck', 'gelb'), F('rechteck', 'gelb', { d: 90 }))],
      ['Daran erkennst du das Quadrat: Es ist so breit wie hoch.', block(3, 3)]
    ],
    gen: [
      // Quadrat oder nicht? Mit Kästchen messen
      (s, r) => {
        const [b, h] = r() < .5 ? aus(r, [[[2, 2], [3, 3]], [[2, 2], [3, 3], [4, 4]], [[4, 4], [5, 5]]][s - 1]) : aus(r, [[[4, 1], [1, 4], [5, 2], [2, 5], [4, 2]], [[3, 2], [2, 3], [4, 3], [3, 4], [2, 4]], [[5, 4], [4, 5], [5, 3], [3, 5]]][s - 1]), q = b === h;
        return wahl(r, 'Ist das ein Quadrat?', q ? 'Ja' : 'Nein', [q ? ['Nein', 'begriff', `Doch. Die Form ist ${b} breit und ${h} hoch. Alle Seiten sind gleich lang.`] : ['Ja', 'begriff', `Beim Quadrat sind alle Seiten gleich lang. Hier sind es ${b} und ${h}.`]], 'Zähle die Kästchen: Wie breit ist die Form? Wie hoch ist sie?', q ? `Die Form ist ${b} breit und ${h} hoch. Alle Seiten sind gleich lang. Das ist ein Quadrat.` : `Die Form ist ${b} breit und ${h} hoch. Das ist nicht gleich. Es ist ein Rechteck, aber kein Quadrat.`, block(b, h, aus(r, ['blau', 'gelb', 'green', 'orange'])));
      },
      // Mitmachen: ein Quadrat fertig malen
      (s, r) => {
        // Die blaue Seite liegt am Rand vom Feld (unten, oben, links oder rechts). So gibt es nur eine Lösung.
        const n = s === 1 ? 2 : s === 2 ? z(r, 2, 3) : 3, quer = r() < .5, rand = z(r, 0, 1), o = z(r, 0, 1), x0 = quer ? o : rand, y0 = quer ? rand : o, fest = ([x, y]) => (quer ? y : x) === (rand ? n : 0);
        const alle = Array.from({ length: n * n }, (_, i) => [x0 + i % n, y0 + Math.floor(i / n)]);
        return T('male', 'Eine Seite ist schon blau. Male das Quadrat fertig.', `Die blaue Seite ist ${n} Kästchen lang. Wie ${quer ? 'hoch' : 'breit'} muss das Quadrat dann sein?`, `Beim Quadrat sind alle Seiten gleich lang. Die Seite ist ${n} lang. Also ist das Quadrat ${n} breit und ${n} hoch.`,
          { w: n + 1, h: n + 1, zellen: alle.filter(fest).map(([x, y]) => [x, y, 'blau']), answer: alle.filter(c => !fest(c)) });
      },
      // Quadrate unter anderen Formen zählen
      (s, r) => {
        const m = [4, 6, 7][s - 1], q = z(r, 1, Math.max(2, m - 3)), re = z(r, 1, m - q - 1), liste = mische(r, [...Array.from({ length: q }, () => F('quadrat', aus(r, FARBEN), s > 1 ? { g: aus(r, [.65, 1]) } : {})), ...Array.from({ length: re }, () => F('rechteck', aus(r, FARBEN), { d: aus(r, [0, 90]) })), ...Array.from({ length: m - q - re }, () => F(aus(r, ['dreieck', 'kreis']), aus(r, FARBEN)))]);
        return zahl('Wie viele Quadrate siehst du?', q, '', 'Beim Quadrat sind alle 4 Seiten gleich lang. Es darf groß oder klein sein.', `${q === 1 ? 'Eine Form hat' : `${q} Formen haben`} 4 gleich lange Seiten. Das ${q === 1 ? 'ist das Quadrat' : 'sind die Quadrate'}.`, fo(...liste),
          { fallen: [[q + re, 'begriff', 'Du hast alle Rechtecke gezählt. Beim Quadrat sind alle 4 Seiten gleich lang.'], [re, 'begriff', 'So viele Rechtecke haben lange und kurze Seiten. Gesucht sind die Quadrate.'], [m, 'ablesen', 'Das sind alle Formen zusammen. Gesucht sind nur die Quadrate.'], [q + 1, 'ablesen', 'Knapp daneben. Schau jede Form einzeln an.'], [q - 1, 'ablesen', 'Knapp daneben. Auch kleine Quadrate zählen mit.']].filter(([v]) => v > 0) });
      },
      // Rätsel und Dinge aus dem Alltag
      (s, r) => {
        const Q = 'Quadrat', R = 'Rechteck', qf = 'Beim Quadrat sind alle Seiten gleich lang. Hier gibt es lange und kurze Seiten.', rf = 'Stimmt fast. Alle 4 Seiten sind gleich lang. Wie heißt so ein Rechteck genauer?', df = 'Ein Dreieck hat nur 3 Ecken. Hier sind es 4.';
        const ALLTAG = [['eine Tür', R], ['ein Geldschein', R], ['ein Lineal', R], ['ein Fußballfeld', R], ['ein Handtuch', R], ['ein Kästchen im Rechenheft', Q], ['ein Feld auf dem Schachbrett', Q], ['eine Seite vom Spielwürfel', Q]];
        // Ein Quadrat ist auch ein Rechteck. Darum fragt jede Aufgabe nach dem genauen Namen.
        const RAETSEL = [['Ich habe 4 Ecken. Alle meine Seiten sind gleich lang. Wer bin ich genau?', Q], ['Ich habe 4 Ecken. Ich habe 2 lange und 2 kurze Seiten. Wer bin ich genau?', R], ['Ich bin so breit wie hoch. Ich habe 4 Ecken. Wer bin ich genau?', Q], ['Ich bin ein Viereck. Ich bin breiter als hoch. Wer bin ich genau?', R]];
        const [q, art] = s === 1 || (s === 2 && r() < .5) ? (([d, a]) => [`Welche Form hat ${d}? Sag es ganz genau.`, a])(aus(r, ALLTAG)) : aus(r, RAETSEL);
        return wahl(r, q, art, [[art === Q ? R : Q, 'begriff', art === Q ? rf : qf], ['Dreieck', 'begriff', df]], 'Vergleiche die Seiten: Sind alle gleich lang? Oder gibt es lange und kurze?', art === Q ? 'Alle 4 Seiten sind gleich lang. Das ist ein Quadrat.' : 'Es gibt 2 lange und 2 kurze Seiten. Das ist ein Rechteck.', QLEGENDE);
      },
      // Seitenlänge vom Quadrat
      (s, r) => {
        const n = z(r, ...[[2, 3], [3, 5], [3, 5]][s - 1]), hoch = s === 3;
        return zahl(hoch ? `Ein Quadrat ist ${n} Kästchen hoch. Wie viele Kästchen ist es breit?` : `Ein Quadrat ist ${n} Kästchen breit. Wie viele Kästchen ist es hoch?`, n, '', `Gelb ist nur die ${hoch ? 'linke' : 'untere'} Seite. Beim Quadrat sind alle Seiten gleich lang.`, `Beim Quadrat sind alle Seiten gleich lang. Es ist ${n} breit und ${n} hoch.`,
          // Das Bild zeigt nur eine Seite in einem größeren Feld. So lässt sich die Antwort nicht abzählen.
          { k: 'raster', w: n + 1, h: n + 1, zellen: Array.from({ length: n }, (_, i) => hoch ? [0, i + 1, 'gelb'] : [i, n, 'gelb']) },
          { fallen: [[1, 'ablesen', 'Gelb ist nur eine Seite vom Quadrat. Die anderen Seiten sind genauso lang.'], [n + 1, 'ablesen', 'So groß ist das ganze Feld. Das Quadrat ist so hoch wie breit.'], [4, 'begriff', '4 Ecken hat jedes Quadrat. Gesucht ist die Länge der Seite.'], [2 * n, 'rechnen', 'Das sind zwei Seiten zusammen. Gesucht ist nur eine Seite.'], [n - 1, 'regel', 'Beim Quadrat sind alle Seiten genau gleich lang.']] });
      }
    ]
  });

  const KOERPER = ['Würfel', 'Quader', 'Kugel', 'Zylinder'], PARTNER = { Würfel: 'Quader', Quader: 'Würfel', Kugel: 'Zylinder', Zylinder: 'Kugel' }, KPL = { Würfel: 'Würfel', Quader: 'Quader', Kugel: 'Kugeln', Zylinder: 'Zylinder' }, rund = a => a === 'Kugel' || a === 'Zylinder';
  /** Bild von einem Körper. Die Kugel braucht immer eine Beschriftung, sonst wird ihr Radius eingezeichnet. */
  const koerper = (r, art, cap) => ({ ...(art === 'Würfel' ? { s: 'quader', a: 2, b: 2, c: 2 } : art === 'Quader' ? { s: 'quader', ...aus(r, [{ a: 3, b: 1.5, c: 2 }, { a: 2, b: 3, c: 1.5 }, { a: 4, b: 1.5, c: 2.5 }]) } : { s: art === 'Kugel' ? 'kugel' : 'zylinder', c: aus(r, ['gelb', 'pink', 'green', 'blau']) }), cap });
  const koerperBild = (r, arten) => ({ k: 'solid', list: arten.map(a => koerper(r, a, a)) });
  const koerperFalle = (g, ri) => rund(g) !== rund(ri) ? (rund(ri) ? 'Hier ist es rund. Würfel und Quader haben Ecken.' : 'Hier gibt es Ecken. Kugel und Zylinder sind rund.') : g === 'Kugel' ? 'Eine Kugel ist überall rund. Hier sind oben und unten flache Seiten.' : g === 'Zylinder' ? 'Ein Zylinder hat zwei flache Seiten. Hier ist alles rund.' : g === 'Würfel' ? 'Beim Würfel sind alle Seiten gleich groß. Hier sind manche länger.' : 'Stimmt fast. Hier sind alle Seiten gleich groß. Wie heißt so ein Quader genauer?';
  const KWARUM = { Würfel: 'hat Ecken. Alle Seiten sind gleich groß. Das ist ein Würfel.', Quader: 'hat Ecken. Manche Seiten sind länger als andere. Das ist ein Quader.', Kugel: 'ist überall rund und hat keine Ecke. Das ist eine Kugel.', Zylinder: 'ist rund. Oben und unten ist eine flache Seite. Das ist ein Zylinder.' };
  /** Drei Antworten: der richtige Körper, sein Doppelgänger und ein weiterer */
  const dreiK = (r, art) => { const dritter = aus(r, KOERPER.filter(x => x !== art && x !== PARTNER[art])); return KOERPER.filter(a => a === art || a === PARTNER[art] || a === dritter); };
  Fertig('formen1.koerper', {
    merk: 'Würfel und Quader haben Ecken. Kugel und Zylinder sind rund.',
    clip: [
      ['Ein Ball, eine Dose, ein Karton. Das sind Körper.', { k: 'solid', list: [{ s: 'kugel', c: 'pink', cap: 'Ball' }, { s: 'zylinder', c: 'green', cap: 'Dose' }, { s: 'quader', a: 3, b: 1.5, c: 2, cap: 'Karton' }] }],
      ['Körper sind nicht flach. Du kannst sie anfassen.', { k: 'solid', list: [{ s: 'kugel', c: 'pink', cap: 'Ball' }, { s: 'zylinder', c: 'green', cap: 'Dose' }, { s: 'quader', a: 3, b: 1.5, c: 2, cap: 'Karton' }] }],
      ['Der Ball ist überall rund. Er rollt überall hin. Eine Kugel.', { k: 'solid', s: 'kugel', c: 'pink', cap: 'Kugel' }],
      ['Die Dose ist rund, oben und unten flach. Ein Zylinder.', { k: 'solid', s: 'zylinder', c: 'green', cap: 'Zylinder' }],
      ['Der Karton hat Ecken. Er rollt nicht. Das ist ein Quader.', { k: 'solid', s: 'quader', a: 3, b: 1.5, c: 2, cap: 'Quader' }],
      ['Alle Seiten gleich groß? Dann ist es ein Würfel.', { k: 'solid', s: 'quader', a: 2, b: 2, c: 2, cap: 'Würfel' }],
      ['Eine Orange: Ist das eine Kugel oder ein Zylinder?', { k: 'solid', s: 'kugel', c: 'gelb', cap: 'Orange' }, { frage: ['Kugel', 'Zylinder'], ok: 0 }],
      ['Eine Kugel. Sie ist überall rund.', { k: 'solid', list: [{ s: 'quader', a: 2, b: 2, c: 2, cap: 'Würfel' }, { s: 'quader', a: 3, b: 1.5, c: 2, cap: 'Quader' }, { s: 'kugel', c: 'pink', cap: 'Kugel' }, { s: 'zylinder', c: 'green', cap: 'Zylinder' }] }]
    ],
    zeig: [
      ['Eine Dose Mais. Welcher Körper ist das? Wir prüfen zwei Dinge.', { k: 'solid', s: 'zylinder', c: 'gelb', cap: 'Dose' }],
      ['Erstens: Hat die Dose Ecken? Nein. Sie ist rund.', { k: 'solid', list: [{ s: 'kugel', c: 'pink', cap: 'Kugel' }, { s: 'zylinder', c: 'green', cap: 'Zylinder' }] }],
      ['Zweitens: Ist sie überall rund? Nein. Oben und unten ist sie flach.', { k: 'solid', s: 'zylinder', c: 'gelb', cap: 'Dose' }],
      ['Rund mit zwei flachen Seiten: Die Dose ist ein Zylinder.', { k: 'solid', s: 'zylinder', c: 'gelb', cap: 'Zylinder' }]
    ],
    anders: [
      ['Drück die Körper in feuchten Sand. Welche Form bleibt im Sand?', { k: 'solid', list: [{ s: 'quader', a: 2, b: 2, c: 2, cap: 'Würfel' }, { s: 'quader', a: 3, b: 1.5, c: 2, cap: 'Quader' }, { s: 'zylinder', c: 'green', cap: 'Zylinder' }, { s: 'kugel', c: 'pink', cap: 'Kugel' }] }],
      ['Würfel und Quader stempeln ein Viereck. Ihre Seiten sind flach und haben Ecken.', fo(F('quadrat', 'gelb', { cap: 'Würfel' }), F('rechteck', 'blau', { cap: 'Quader' }))],
      ['Der Zylinder stempelt einen Kreis. Die Kugel macht nur eine kleine Mulde.', fo(F('kreis', 'green', { cap: 'Zylinder' }), F('kreis', 'pink', { cap: 'Kugel', g: .25 }))]
    ],
    gen: [
      // Körper benennen
      (s, r) => {
        const art = aus(r, KOERPER), o = s === 1 ? KOERPER.filter(a => a === art || rund(a) !== rund(art)) : dreiK(r, art);
        return wahl(r, 'Welcher Körper ist das genau?', art, o.filter(a => a !== art).map(a => [a, 'begriff', koerperFalle(a, art)]), 'Hat der Körper Ecken? Oder ist er rund?', `Der Körper ${KWARUM[art]}`, { k: 'solid', ...koerper(r, art, '?') });
      },
      // Körper im Alltag
      (s, r) => {
        const DING = { Kugel: ['Ein Fußball', 'Eine Murmel', 'Eine Orange', 'Eine Erbse'], Zylinder: ['Eine Dose', 'Eine Kerze', 'Eine Rolle Klopapier', 'Ein Klebestift'], Quader: ['Ein Schuhkarton', 'Ein dickes Buch', 'Ein Ziegelstein', 'Ein Schrank'], Würfel: ['Ein Spielwürfel', 'Ein Zauberwürfel', 'Ein Eiswürfel'] };
        const art = aus(r, KOERPER), ding = s === 1 ? DING[art][0] : aus(r, DING[art]), o = dreiK(r, art);
        return wahl(r, `${ding}. Welcher Körper ist das genau?`, art, o.filter(a => a !== art).map(a => [a, 'begriff', koerperFalle(a, art)]), 'Stell dir das Ding vor. Hat es Ecken? Oder ist es rund?', `${ding} ${KWARUM[art]}`, koerperBild(r, o));
      },
      // Rätsel: Wer bin ich?
      (s, r) => {
        const RAETSEL = { Kugel: ['Ich bin überall rund. Ich habe keine Ecke. Wer bin ich genau?', 'Ich sehe aus wie ein Ball. Wer bin ich genau?', 'Ich rolle in jede Richtung. Wer bin ich genau?'], Zylinder: ['Ich bin rund. Oben und unten bin ich flach. Wer bin ich genau?', 'Ich sehe aus wie eine Dose. Wer bin ich genau?', 'Ich kann rollen. Ich kann auch stehen. Wer bin ich genau?'], Würfel: ['Ich habe Ecken. Alle meine Seiten sind gleich groß. Wer bin ich genau?'], Quader: ['Ich habe Ecken. Manche Seiten von mir sind länger als andere. Wer bin ich genau?', 'Ich habe Ecken. Ich sehe aus wie ein Schuhkarton. Wer bin ich genau?'] };
        const art = aus(r, KOERPER), o = dreiK(r, art);
        return wahl(r, aus(r, RAETSEL[art]), art, o.filter(a => a !== art).map(a => [a, 'begriff', koerperFalle(a, art)]), 'Schau die Körper im Bild an. Welcher passt zum Rätsel?', `${art === 'Kugel' ? 'Die Kugel' : `Der ${art}`} ${KWARUM[art].replace(/ Das ist .*$/, '')} Nur ${art === 'Kugel' ? 'sie' : 'er'} passt zum Rätsel.`, koerperBild(r, o));
      },
      // Körper einer Art zählen
      (s, r) => {
        const m = s === 1 ? 3 : 4, ziel = aus(r, s === 1 ? ['Kugel', 'Würfel'] : KOERPER), p = PARTNER[ziel]; let liste; const n = a => liste.filter(x => x === a).length;
        /* Ein Würfel ist auch ein Quader. Darum steht neben gesuchten Quadern kein Würfel. */ const ohne = s === 1 || ziel === 'Quader';
        do liste = Array.from({ length: m }, () => aus(r, ohne ? KOERPER.filter(a => a !== p) : KOERPER)); while (n(ziel) < 1 || n(ziel) === m || (!ohne && n(p) < 1));
        const k = n(ziel);
        return zahl(`Wie viele ${KPL[ziel]} siehst du?`, k, '', rund(ziel) ? (ziel === 'Kugel' ? 'Eine Kugel ist überall rund.' : 'Ein Zylinder ist rund. Oben und unten ist er flach.') : ziel === 'Würfel' ? 'Beim Würfel sind alle Seiten gleich groß.' : 'Beim Quader sind manche Seiten länger als andere.', `${k === 1 ? 'Es ist 1' : `Es sind ${k}`}. ${ziel === 'Kugel' ? 'Nur die Kugel ist überall rund.' : ziel === 'Zylinder' ? 'Nur der Zylinder ist rund und hat zwei flache Seiten.' : ziel === 'Würfel' ? 'Nur beim Würfel sind alle Seiten gleich groß.' : 'Nur beim Quader sind manche Seiten länger als andere.'}`, { k: 'solid', list: liste.map((a, i) => koerper(r, a, 'ABCD'[i])) },
          { fallen: [[k + n(p), 'begriff', ziel === 'Kugel' ? 'Du hast auch die Zylinder gezählt. Nur die Kugel ist überall rund.' : ziel === 'Zylinder' ? 'Du hast auch die Kugeln gezählt. Der Zylinder hat zwei flache Seiten.' : ziel === 'Würfel' ? 'Du hast auch die Quader gezählt. Beim Würfel sind alle Seiten gleich groß.' : 'Du hast auch die Würfel gezählt. Beim Quader sind manche Seiten länger.'], [m, 'ablesen', `Das sind alle Körper zusammen. Gesucht sind nur die ${KPL[ziel]}.`], [k + 1, 'ablesen', 'Knapp daneben. Schau jeden Körper einzeln an.'], [k - 1, 'ablesen', 'Knapp daneben. Schau jeden Körper einzeln an.']].filter(([v]) => v > 0) });
      }
    ]
  });

  // ---------- Muster ----------
  const MFARBE = [['rot', 'Rot'], ['blau', 'Blau'], ['gelb', 'Gelb'], ['green', 'Grün']], MFORM = [['kreis', 'Kreis', 'rot'], ['dreieck', 'Dreieck', 'gelb'], ['quadrat', 'Viereck', 'blau']];
  /** Muster aus einem Stück wie 'AAB'. farbe: Perlen in Farben, sonst Formen. bild(i) und name(i) geben das Teil an Stelle i. */
  const muster = (r, stueck, farbe) => { const sorten = mische(r, farbe ? MFARBE : MFORM), an = i => sorten[stueck.charCodeAt(i % stueck.length) - 65]; return { bild: i => farbe ? F('kreis', an(i)[0]) : F(an(i)[0], an(i)[2]), name: i => an(i)[1], namen: [...new Set(stueck)].map(ch => sorten[ch.charCodeAt(0) - 65][1]), ein: i => farbe ? an(i)[1] : `ein ${an(i)[1]}`, stueck: [...stueck].map((_, i) => an(i)[1]).join(', '), l: stueck.length }; };
  const kette = (m, n, x = {}) => ({ k: 'formen', list: Array.from({ length: n }, (_, i) => x[i] || m.bild(i)), pro: n });
  const PERLE = { r: F('kreis', 'rot'), b: F('kreis', 'blau') }, QU = F('quadrat', 'gelb'), DR = F('dreieck', 'blau'), FRAGE = { f: 'frage' };
  const perlen = t => ({ k: 'formen', list: [...t].map(c => c === '?' ? FRAGE : PERLE[c]), pro: t.length });
  Fertig('formen1.muster', {
    merk: 'Im Muster kommt ein Stück immer wieder. Such dieses Stück. So geht es weiter.',
    clip: [
      ['Noah fädelt eine Kette: rot, blau, rot, blau.', perlen('rbrb')],
      ['Das ist ein Muster. Ein Stück kommt immer wieder.', perlen('rbrbrb')],
      ['Das Stück ist: rot, blau. So geht es immer weiter.', perlen('rb')],
      ['Welche Perle kommt als Nächstes: rot oder blau?', perlen('rbrbrb?'), { frage: ['rot', 'blau'], ok: 0 }],
      ['Rot. Nach blau kommt immer rot.', perlen('rbrbrbr')],
      ['Muster gibt es auch mit Formen: Kreis, Kreis, Dreieck.', fo(F('kreis', 'rot'), F('kreis', 'rot'), DR, F('kreis', 'rot'), F('kreis', 'rot'), DR)],
      ['Sag ein Muster laut. So hörst du das nächste Teil.', fo(F('kreis', 'rot'), F('kreis', 'rot'), DR, F('kreis', 'rot'), F('kreis', 'rot'), DR, FRAGE)]
    ],
    zeig: [
      ['Wie geht das Muster weiter? Wir suchen das Stück. Es kommt immer wieder.', { k: 'formen', list: [QU, QU, DR, QU, QU, DR, QU, FRAGE], pro: 8 }],
      ['Sag es laut: Viereck, Viereck, Dreieck. Viereck, Viereck, Dreieck.', { k: 'formen', list: [QU, QU, DR, QU, QU, DR, QU, FRAGE], pro: 8 }],
      ['Das Stück hat 3 Teile: Viereck, Viereck, Dreieck.', fo(QU, QU, DR)],
      ['Das dritte Stück fängt mit einem Viereck an. Danach kommt noch ein Viereck.', { k: 'formen', list: [QU, QU, DR, QU, QU, DR, QU, QU], pro: 8 }]
    ],
    anders: [
      ['Mach aus dem Muster Bewegung. Viereck heißt klatschen. Dreieck heißt stampfen.', fo(QU, DR)],
      ['Klatsch, klatsch, stampf. Klatsch, klatsch, stampf. Klatsch …', { k: 'formen', list: [QU, QU, DR, QU, QU, DR, QU, FRAGE], pro: 8 }],
      ['Dein Körper merkt: Jetzt kommt noch ein Klatsch. Also fehlt ein Viereck.', big(['klatsch klatsch stampf', 'klatsch [klatsch] stampf'])]
    ],
    gen: [
      // Wie geht es weiter?
      (s, r) => {
        const st = aus(r, [['AB'], ['AAB', 'ABB', 'ABC'], ['AABB', 'AAAB', 'ABAC', 'ABBC']][s - 1]), farbe = r() < .5, m = muster(r, st, farbe), L = m.l === 2 ? z(r, 5, 6) : m.l === 3 ? z(r, 6, 7) : 8, ri = m.name(L);
        return wahl(r, farbe ? 'Welche Farbe kommt als Nächstes?' : 'Welche Form kommt als Nächstes?', ri, m.namen.filter(n => n !== ri).map(n => [n, 'regel', n === m.name(L - 1) ? 'Das ist dasselbe wie direkt davor. Sag das Muster noch einmal laut.' : 'Sag das Muster vom Anfang laut. So hörst du das nächste Teil.']), 'Sag das Muster laut. Welches Stück kommt immer wieder?', `Immer wieder kommt: ${m.stueck}. Darum kommt als Nächstes ${m.ein(L)}.`, kette(m, L + 1, { [L]: FRAGE }));
      },
      // Was fehlt in der Mitte?
      (s, r) => {
        const st = aus(r, [['AB'], ['AAB', 'ABB', 'ABC'], ['AABB', 'AAAB', 'ABAC', 'ABBC']][s - 1]), farbe = r() < .5, m = muster(r, st, farbe), n = m.l === 2 ? 6 : m.l === 3 ? z(r, 7, 8) : 9, p = z(r, m.l, n - 2), ri = m.name(p);
        return wahl(r, farbe ? 'Welche Farbe fehlt im Muster?' : 'Welche Form fehlt im Muster?', ri, m.namen.filter(x => x !== ri).map(x => [x, 'regel', 'Sag das Muster vom Anfang laut. An der Lücke hörst du das fehlende Teil.']), 'Schau auf den Anfang. Welches Stück kommt immer wieder?', `Immer wieder kommt: ${m.stueck}. In die Lücke gehört ${m.ein(p)}.`, kette(m, n, { [p]: FRAGE }));
      },
      // Wie lang ist das Stück?
      (s, r) => {
        const st = aus(r, [['AB', 'ABC'], ['AAB', 'ABB'], ['AABB', 'AAAB', 'ABAC']][s - 1]), farbe = r() < .5, m = muster(r, st, farbe), n = m.l === 2 ? 6 : m.l === 3 ? z(r, 6, 8) : 8, sorten = m.namen.length;
        return zahl('Ein Stück kommt immer wieder. Wie viele Teile hat es?', m.l, '', 'Wo fängt das Muster wieder von vorn an?', `Das Stück ist: ${m.stueck}. Das sind ${m.l} Teile. Dann fängt das Muster von vorn an.`, kette(m, n),
          { fallen: [[sorten, 'begriff', `Es gibt ${sorten} verschiedene ${farbe ? 'Farben' : 'Formen'}. Zähle im Stück aber jedes Teil, auch gleiche.`], [n, 'ablesen', 'Das sind alle Teile zusammen. Das Stück ist kürzer.'], [m.l + 1, 'ablesen', 'Knapp daneben. Sag das Muster laut und achte auf den Neuanfang.'], [m.l - 1, 'ablesen', 'Knapp daneben. Sag das Muster laut und achte auf den Neuanfang.']] });
      },
      // Fehler finden
      (s, r) => {
        const st = aus(r, [['AB'], ['AB', 'ABC'], ['AAB', 'ABB', 'ABC']][s - 1]), farbe = r() < .5, m = muster(r, st, farbe), n = m.l === 2 ? (s === 1 ? 6 : 8) : 9, p = z(r, n === 8 ? 4 : m.l, n - 2); let q = p + 1; /* Der Fehler steht nie im ersten Stück: Dort hört das Kind das Muster. Bei 8 Teilen aus zwei Sorten steht er erst nach zwei ganzen Stücken. Sonst passte auch ein Vierer-Stück wie rot, blau, blau, blau mit dem Fehler weiter hinten. */ while (m.name(q) === m.name(p)) q++;
        const bild = kette(m, n, { [p]: m.bild(q) });
        // Stufe 1: Unter jedem Teil steht seine Nummer. So sucht das Kind nur den Fehler und zählt nicht noch die Stelle ab.
        if (s === 1) return zahl('Ein Teil passt nicht ins Muster. Welche Nummer hat es?', p + 1, '', 'Sag das Muster vom Anfang laut. Wo stolperst du?', `Immer wieder kommt: ${m.stueck}. Bei Nummer ${p + 1} müsste ${m.ein(p)} stehen.`, { ...bild, list: bild.list.map((t, i) => ({ ...t, cap: `${i + 1}` })) },
          { fallen: [[p + 2, 'ablesen', 'Knapp daneben. Sag das Muster laut und zeig auf jedes Teil.'], [p, 'ablesen', 'Knapp daneben. Sag das Muster laut und zeig auf jedes Teil.']] });
        return zahl('Ein Teil passt nicht ins Muster. An welcher Stelle steht es? Zähle von links.', p + 1, '', 'Sag das Muster vom Anfang laut. Wo stolperst du?', `Immer wieder kommt: ${m.stueck}. An Stelle ${p + 1} müsste ${m.ein(p)} stehen.`, bild,
          { fallen: [[p + 2, 'ablesen', 'Knapp daneben. Zähle die Stelle noch einmal von links.'], [p, 'ablesen', 'Knapp daneben. Zähle die Stelle noch einmal von links.'], [n - p, 'ablesen', 'Du hast von rechts gezählt. Zähle von links.']] });
      }
    ]
  });
})();
