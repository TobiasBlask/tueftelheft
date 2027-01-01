// Fertigkeiten Klasse 6: Bruchrechnung, Dezimalzahlen, Daten
(() => {
  const { z, aus, mische, ggt, kgv, rund, de, tsd, br, brT, zahl, wahl, big, tab, welt } = Werk;

  // ---------- Kleine Helfer ----------
  const d6 = x => de(x, 6), bruch = (a, b) => `{${a}/${b}}`, bars = (...rows) => ({ k: 'bars', rows }), hun = (...list) => ({ k: 'hundreds', list });
  const pizza = (n, eaten) => ({ k: 'pizza', n, eaten }), reihe = (...rows) => ({ k: 'reihe', rows }), model = (total, ...parts) => ({ k: 'model', total, parts });
  const saeulen = (labels, vals) => ({ k: 'chart', labels, vals, max: Math.max(10, ...vals.map(v => v ?? 0)) });
  const geld = x => x.toFixed(2).replace('.', ','), eur = x => `${geld(x)} €`;
  /** Bruch, dahinter falls möglich gekürzt */
  const gek = (t, n) => ggt(t, n) > 1 ? `${bruch(t, n)} = ${br(t, n)}` : bruch(t, n);
  /** Als gemischte Zahl, wenn mehr als ein Ganzes */
  const gem = (a, b) => { const g = ggt(a, b), p = a / g, q = b / g, h = Math.floor(p / q); return q === 1 ? `${p}` : h ? `${h} ${bruch(p % q, q)}` : bruch(p, q); };
  /** Denkfehler mit brauchbarer Zahl behalten */
  const fal = (...l) => l.filter(([a]) => Number.isFinite(a) && a > 0).map(([a, art, satz]) => [rund(a, 9), art, satz]);
  /** Zahlenstrahl mit genau n Abschnitten, auch bei krummen Grenzen */
  const strahl = (min, max, n, marks) => { let step = (max - min) / n; if ((max - min) / step < n) step = (max - min) / (n + 1e-9); return { k: 'nl', min, max, step, marks }; };
  /** Rechteck aus b Reihen und d Spalten, a Reihen und c Spalten davon blau */
  const feld = (a, b, c, d) => ({ k: 'figur', nogrid: true, label: `${b} Reihen mit je ${d} Feldern`, poly: Array.from({ length: b * d }, (_, i) => { const x = i % d, y = Math.floor(i / d); return [[[x, b - 1 - y], [x + 1, b - 1 - y], [x + 1, b - y], [x, b - y]], y < a && x < c ? 'blau' : 'gelb']; }) });
  /** Zufälliger gekürzter echter Bruch mit Nenner aus [u, o] */
  const echt = (r, u, o, min = 1) => { let a, b; do { b = z(r, u, o); a = z(r, min, Math.max(min, b - 1)); } while (a >= b || ggt(a, b) > 1); return [a, b]; };
  const summe = v => v.reduce((a, b) => a + b, 0);

  // ================= Rechnen mit Brüchen =================
  Fertig('bruchrechnen.gleich', {
    merk: 'Gleich große Stücke? Dann zähl die Stücke. Der Nenner bleibt.',
    clip: [
      ['{2/8} + {3/8}. Kommen da 5 Sechzehntel heraus?', bars([2, 8], [3, 8])],
      ['Eine Pizza hat 8 Stücke. Du isst 2 davon.', pizza(8, 2)],
      ['Dann isst du noch 3. Welcher Teil ist weg?', big(['2 Achtel', '+ 3 Achtel']), { frage: ['{5/16}', '{5/8}'], ok: 1 }],
      ['{5/8}! Du zählst die Stücke: 2 + 3 = 5. Es sind immer noch Achtel.', pizza(8, 5)],
      ['Der Nenner unten sagt, wie groß ein Stück ist. Darum bleibt die 8.', big(['{2/8} + {3/8}', '= {2 + 3/8} = {5/8}'])],
      ['Und 5 Sechzehntel? Die sind halb so groß wie Achtel. Das wäre viel weniger.', bars([5, 8], [5, 16])],
      ['Minus geht genauso: {5/8} − {2/8} = {3/8}.', bars([5, 8], [2, 8], [3, 8])]
    ],
    zeig: [
      ['Wir rechnen {2/7} + {3/7}. Beide Streifen haben gleich große Stücke.', bars([2, 7], [3, 7])],
      ['Zähl die gefärbten Stücke: 2 und 3 sind 5.', big('2 + 3 = 5')],
      ['Ein Stück ist immer noch ein Siebtel. Der Nenner bleibt 7.', bars([5, 7])],
      ['Das Ergebnis ist {5/7}.', big('{2/7} + {3/7} = {5/7}')]
    ],
    anders: [
      ['2 Äpfel und 3 Äpfel sind 5 Äpfel. Das Wort bleibt gleich.', big(['2 Äpfel', '+ 3 Äpfel', '= 5 Äpfel'])],
      ['2 Siebtel und 3 Siebtel sind 5 Siebtel. Auch hier bleibt das Wort gleich.', big(['2 Siebtel', '+ 3 Siebtel', '= 5 Siebtel'])],
      ['Probe: {5/7} ist mehr als {3/7}. {5/14} wäre weniger. Beim Plus muss es mehr werden.', bars([5, 7], [3, 7], [5, 14])]
    ],
    gen: [
      (s, r) => {
        const n = z(r, ...[[4, 8], [5, 10], [7, 12]][s - 1]);
        if (s === 3) {
          const eins = r() < .5, a = eins ? z(r, 1, n - 3) : z(r, 2, n - 1), c = eins ? z(r, 1, n - 1 - a) : z(r, 2, n - 1), e = eins ? 0 : z(r, 1, Math.min(n, a + c) - 1), t = eins ? n - a - c : a + c - e;
          return eins
            ? zahl(`Wie viel ist 1 − ${bruch(a, n)} − ${bruch(c, n)}?`, t / n, '', `Schreibe die 1 als Bruch mit dem Nenner ${n}.`, `Ein Ganzes sind ${n} Stücke: 1 = ${bruch(n, n)}. Jetzt sind alle Stücke gleich groß. Zähl sie: ${n} − ${a} − ${c} = ${t}. Der Nenner bleibt ${n}: ${gek(t, n)}.`, bars([a, n], [c, n]), { frac: true, show: brT(t, n), fallen: fal([(a + c) / n, 'schritt', 'Das ist der Teil, der weggeht. Gefragt ist, was von der 1 übrig bleibt.'], [(n - a + c) / n, 'vorzeichen', 'Beide Brüche werden abgezogen, auch der zweite.']), schritte: [[`1 = {?/${n}}. Welche Zahl steht oben?`, n], [`Rechne ${n} − ${a} − ${c}.`, t], ['Wie heißt das Ergebnis als Bruch?', t / n]] })
            : zahl(`Wie viel ist ${bruch(a, n)} + ${bruch(c, n)} − ${bruch(e, n)}?`, t / n, '', 'Alle Stücke sind gleich groß. Rechne mit den Zählern.', `Die Zähler zählen die Stücke: ${a} + ${c} − ${e} = ${t}. Der Nenner sagt, wie groß ein Stück ist. Das ändert sich nicht, er bleibt ${n}: ${gek(t, n)}.`, bars([a, n], [c, n], [e, n]), { frac: true, show: brT(t, n), fallen: fal([(a + c + e) / n, 'vorzeichen', 'Vor dem dritten Bruch steht ein Minus.'], [(a + c) / n, 'schritt', 'Ein Bruch fehlt noch. Es geht noch etwas weg.'], [t / (3 * n), 'regel', 'Die Stücke bleiben gleich groß. Der Nenner ändert sich nicht.']), schritte: [[`Rechne zuerst ${a} + ${c}.`, a + c], [`Zieh jetzt ${e} ab.`, t], ['Wie heißt das Ergebnis als Bruch?', t / n]] });
        }
        const minus = r() < .5, a = minus ? z(r, 2, n - 1) : z(r, 1, s === 1 ? n - 2 : n - 1), c = minus ? z(r, 1, a - 1) : z(r, 1, s === 1 ? n - 1 - a : n - 1), t = minus ? a - c : a + c;
        return zahl(`Wie viel ist ${bruch(a, n)} ${minus ? '−' : '+'} ${bruch(c, n)}?`, t / n, '', 'Die Stücke sind gleich groß. Wie viele sind es?', `Oben steht, wie viele Stücke es sind: ${a} ${minus ? '−' : '+'} ${c} = ${t}. Unten steht, wie groß ein Stück ist. Das ändert sich nicht, der Nenner bleibt ${n}: ${gek(t, n)}.`, bars([a, n], [c, n]), {
          frac: true, show: brT(t, n), fallen: fal([minus ? NaN : t / (2 * n), 'regel', 'Die Stücke bleiben gleich groß. Der Nenner wird nicht mitgerechnet.'], [(minus ? a + c : a - c) / n, 'vorzeichen', `Schau auf das Rechenzeichen. Hier steht ein ${minus ? 'Minus' : 'Plus'}.`], [t, 'schritt', 'Das ist die Anzahl der Stücke. Wie groß ist ein Stück? Schreib den Nenner dazu.']),
          schritte: [[`Wie viele Stücke sind es? Rechne ${a} ${minus ? '−' : '+'} ${c}.`, t], ['Welcher Nenner steht unten?', n], ['Wie heißt das Ergebnis als Bruch?', t / n]]
        });
      },
      (s, r) => {
        const n = z(r, ...[[4, 6], [6, 10], [8, 12]][s - 1]), a = z(r, 3, n - 1), c = z(r, 1, a - 1), t = a - c;
        const q = aus(r, [`Eine Flasche ist zu ${bruch(a, n)} voll. Du trinkst ${bruch(c, n)} der Flasche aus. Wie voll ist sie jetzt?`, `Auf dem Blech sind noch ${bruch(a, n)} vom Kuchen. Dann werden ${bruch(c, n)} des ganzen Kuchens gegessen. Wie viel ist noch da?`, `Ein Akku ist zu ${bruch(a, n)} voll. Ein Spiel verbraucht ${bruch(c, n)} der vollen Ladung. Wie voll ist der Akku danach?`]);
        return zahl(q, t / n, '', 'Wird es mehr oder weniger? Dann zähl die Stücke.', `Es geht etwas weg, also minus. Alle Stücke sind gleich groß, du zählst nur: ${a} − ${c} = ${t}. Der Nenner bleibt ${n}. Übrig: ${gek(t, n)}.`, bars([a, n]), { frac: true, show: brT(t, n), fallen: fal([(a + c) / n, 'operation', 'Es wird weniger, nicht mehr. Welche Rechenart passt?'], [c / n, 'ablesen', 'Das ist der Teil, der weg ist. Gefragt ist, was bleibt.'], [t, 'schritt', 'Das ist die Anzahl der Stücke. Schreib noch dazu, wie groß ein Stück ist.']), schritte: [[`Wie viele Stücke bleiben? Rechne ${a} − ${c}.`, t], ['Wie heißt der Rest als Bruch?', t / n]] });
      }
    ]
  });

  Fertig('bruchrechnen.ungleich', {
    merk: 'Verschiedene Nenner? Erweitere erst auf gleich große Stücke. Dann zähl die Stücke.',
    clip: [
      ['{1/2} + {1/3} ist nicht {2/5}!', big('{1/2} + {1/3} = ?')],
      ['{2/5} ist ja kleiner als {1/2}. Das kann nicht sein.', bars([1, 2], [2, 5])],
      ['Halbe und Drittel sind verschieden groß. In welche Stücke kannst du beide schneiden?', bars([1, 2], [1, 3]), { frage: ['Fünftel', 'Sechstel'], ok: 1 }],
      ['Sechstel! Denn 6 ist durch 2 und durch 3 teilbar. Bei 5 klappt das nicht.', bars([1, 2], [3, 6], [1, 3], [2, 6])],
      ['Erweitere beide auf Sechstel: {1/2} = {3/6} und {1/3} = {2/6}.', big(['{1/2} = {1 · 3/2 · 3} = {3/6}', '{1/3} = {1 · 2/3 · 2} = {2/6}'])],
      ['Jetzt zählen: 3 und 2 sind 5. Also {5/6}.', bars([3, 6], [2, 6], [5, 6])],
      ['Erst gleiche Stücke. Dann zählen.', big(['{1/2} + {1/3}', '= {3/6} + {2/6} = {5/6}'])]
    ],
    zeig: [
      ['Wir rechnen {3/4} − {1/6}. Die Stücke sind verschieden groß.', bars([3, 4], [1, 6])],
      ['Die kleinste Zahl, die durch 4 und durch 6 teilbar ist, ist 12. Das wird der gemeinsame Nenner.', big(['4, 8, [12]', '6, [12]'])],
      ['Erweitere {3/4} mit 3 zu {9/12} und {1/6} mit 2 zu {2/12}.', big(['{3/4} = {3 · 3/4 · 3} = {9/12}', '{1/6} = {1 · 2/6 · 2} = {2/12}'])],
      ['Jetzt sind die Stücke gleich groß. Zähl: 9 − 2 = 7.', bars([9, 12], [2, 12], [7, 12])],
      ['Das Ergebnis ist {7/12}.', big('{9/12} − {2/12} = {7/12}')]
    ],
    anders: [
      ['Wie viel ist {1/2} + {1/3}? Denk an eine Stunde mit 60 Minuten.', big('{1/2} h + {1/3} h = ?')],
      ['{1/2} Stunde sind 30 Minuten, {1/3} Stunde sind 20 Minuten.', big(['{1/2} h = 30 min', '{1/3} h = 20 min'])],
      ['Zusammen sind das 50 Minuten.', { k: 'nl', min: 0, max: 60, step: 10, marks: { 50: '30 + 20' } }],
      ['50 von 60 Minuten sind {50/60}, gekürzt {5/6}. Also {1/2} + {1/3} = {5/6}.', big('{1/2} + {1/3} = {5/6}')]
    ],
    gen: [
      (s, r) => {
        const [b, d] = mische(r, aus(r, [[[2, 4], [2, 6], [3, 6], [4, 8], [5, 10], [2, 8]], [[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [2, 7]], [[4, 6], [6, 8], [6, 9], [8, 12], [5, 7], [10, 4], [6, 10]]][s - 1]));
        let a, c; do { a = z(r, 1, b - 1); c = z(r, 1, d - 1); } while (ggt(a, b) > 1 || ggt(c, d) > 1 || a / b === c / d || (s === 1 && a / b + c / d > 1));
        const h = kgv(b, d), A = a * h / b, D = c * h / d, minus = A > D && r() < .5, t = minus ? A - D : A + D, op = minus ? '−' : '+';
        // nur die Brüche, die wirklich erweitert werden
        const um = [[a, b, A], [c, d, D]].filter(([, n]) => n !== h);
        return zahl(`Wie viel ist ${bruch(a, b)} ${op} ${bruch(c, d)}?`, t / h, '', `Welche Zahl ist durch ${b} und durch ${d} teilbar? Das wird der neue Nenner.`, `Die Stücke sind verschieden groß. Erweitere auf den Nenner ${h}, dann sind sie gleich groß: ${um.map(([x, n, X]) => `${bruch(x, n)} = ${bruch(X, h)}`).join(' und ')}. Jetzt zähl: ${bruch(A, h)} ${op} ${bruch(D, h)} = ${gek(t, h)}.`, bars([a, b], [c, d]), {
          frac: true, show: brT(t, h),
          fallen: fal(minus ? [(a - c) / (b - d), 'regel', 'Die Stücke sind verschieden groß. Mach sie erst gleich groß.'] : [(a + c) / (b + d), 'regel', 'Du hast oben und unten addiert. Die Stücke müssen aber erst gleich groß sein.'], [(minus ? a - c : a + c) / h, 'schritt', 'Der Nenner passt schon. Oben musst du genauso erweitern.'], [(minus ? A + D : A - D) / h, 'vorzeichen', `Schau auf das Rechenzeichen. Hier steht ein ${minus ? 'Minus' : 'Plus'}.`]),
          schritte: [[`Welches ist die kleinste Zahl, die durch ${b} und durch ${d} teilbar ist?`, h], ...um.map(([x, n, X]) => [`Erweitere: ${bruch(x, n)} = {?/${h}}. Welche Zahl steht oben?`, X]), [`Wie viel ist ${bruch(A, h)} ${op} ${bruch(D, h)}?`, t / h]]
        });
      }
    ]
  });

  Fertig('bruchrechnen.malganz', {
    merk: 'Ganze Zahl mal Bruch: Nimm nur den Zähler mal. Der Nenner bleibt, die Stücke bleiben gleich groß.',
    clip: [
      ['3 · {1/4}: Muss die 4 auch mal 3?', big('3 · {1/4} = ?')],
      ['3 · {1/4} heißt: dreimal ein Viertel. Hier liegt das erste.', pizza(4, 3)],
      ['Du legst noch ein Viertel dazu. Jetzt sind es zwei.', pizza(4, 2)],
      ['Und noch eins. Wie viel Pizza ist es jetzt?', big('{1/4} + {1/4} + {1/4}'), { frage: ['{3/4}', '{3/12}'], ok: 0 }],
      ['{3/4}! Es sind mehr Stücke, aber keine kleineren.', pizza(4, 1)],
      ['Also: Nur oben mal 3. Unten bleibt die 4, denn es sind immer noch Viertel.', big(['3 · {1/4} = {3 · 1/4}', '= {3/4}'])],
      ['Genauso: 5 · {2/3}. Oben 5 · 2 = 10, unten bleibt die 3.', big(['5 · {2/3} = {5 · 2/3}', '= {10/3}'])]
    ],
    zeig: [
      ['Wir rechnen 3 · {2/5}. Das heißt: dreimal {2/5}.', bars([2, 5], [2, 5], [2, 5])],
      ['Zähl die gefärbten Stücke: 3 · 2 = 6.', big('3 · 2 = 6')],
      ['Jedes Stück ist ein Fünftel. Das ergibt {6/5}.', big('3 · {2/5} = {6/5}')],
      ['5 Fünftel sind ein Ganzes. {6/5} ist also 1 {1/5}.', bars([5, 5], [1, 5])]
    ],
    anders: [
      ['Wie viel ist 3 · {1/2}? Rechne mit Geld: {1/2} € sind 50 ct.', model('1 €', '50 ct', '50 ct')],
      ['Dreimal 50 ct sind 150 ct, also 1,50 €.', model('1,50 €', '50 ct', '50 ct', '50 ct')],
      ['1,50 € sind drei halbe Euro, also {3/2} €. {3/6} € wären wieder 50 ct.', big(['3 · {1/2} = {3/2}', 'nicht {3/6}'])]
    ],
    gen: [
      (s, r) => {
        let k, a, b; do { [a, b] = echt(r, ...[[4, 9], [3, 9], [5, 12]][s - 1]); k = z(r, ...[[2, 4], [2, 6], [5, 12]][s - 1]); } while (s === 1 ? k * a >= b : s === 3 && a < 2);
        const t = k * a, vorn = r() < .6;
        return zahl(`Wie viel ist ${vorn ? `${k} · ${bruch(a, b)}` : `${bruch(a, b)} · ${k}`}?`, t / b, '', `Du nimmst ${bruch(a, b)} genau ${k}-mal. Wie viele Stücke sind das?`, `${bruch(a, b)} kommt ${k}-mal vor. Das sind mehr Stücke, aber keine kleineren. Also nur oben mal: ${k} · ${a} = ${t}. Der Nenner bleibt ${b}: ${gek(t, b)}${t > b && t % b ? `, das ist ${gem(t, b)}` : ''}.`, bars(...Array(k < 5 ? k : 1).fill([a, b])), {
          frac: true, show: brT(t, b), fallen: fal([a / b, 'regel', `Oben und unten mal ${k} ist Erweitern. Dann ist es immer noch genauso viel.`], [a / (b * k), 'regel', 'So werden die Stücke kleiner. Es sollen aber mehr Stücke werden.'], [k + a / b, 'operation', 'Da steht ein Malpunkt, kein Plus.']),
          schritte: [[`Wie viele Stücke sind es? Rechne ${k} · ${a}.`, t], ['Welcher Nenner steht unten?', b], ['Wie heißt das Ergebnis als Bruch?', t / b]]
        });
      },
      (s, r) => {
        const k = z(r, ...[[2, 4], [3, 6], [5, 9]][s - 1]), [a, b] = aus(r, [[[1, 5], [1, 4], [1, 8]], [[2, 5], [3, 10], [3, 8]], [[3, 4], [4, 5], [3, 8]]][s - 1]), t = k * a, B = bruch(a, b);
        const [q, e] = aus(r, [[`Eine Flasche fasst ${B} Liter. Du füllst ${k} Flaschen. Wie viele Liter brauchst du?`, 'Liter'], [`Für einen Kuchen brauchst du ${B} kg Mehl. Du backst ${k} Kuchen. Wie viel Mehl ist das?`, 'kg'], [`Eine Runde im Park ist ${B} km lang. Du läufst ${k} Runden. Wie weit läufst du?`, 'km']]);
        return zahl(q, t / b, e, `${B} kommt ${k}-mal vor.`, `Es sind ${k}-mal ${B} ${e}. Mal ${k} macht mehr Stücke, aber keine kleineren. Also nur oben: ${k} · ${a} = ${t}. Das sind ${gek(t, b)}${t > b && t % b ? `, also ${gem(t, b)}` : ''} ${e}.`, bars([a, b]), {
          frac: true, show: brT(t, b), fallen: fal([a / b, 'regel', `Das ist noch genauso viel wie am Anfang. Nur oben wird mit ${k} malgenommen.`], [a / (b * k), 'operation', 'Das wird weniger. Bei mehreren muss es mehr werden.'], [k + a / b, 'operation', 'Der Bruch kommt mehrmals vor. Welche Rechenart passt dazu?']),
          schritte: [[`Rechne ${k} · ${a}. Wie viele Stücke sind das?`, t], ['Wie heißt das Ergebnis als Bruch?', t / b]]
        });
      }
    ]
  });

  Fertig('bruchrechnen.mal', {
    merk: 'Bruch mal Bruch: Zähler mal Zähler, Nenner mal Nenner. „Mal“ heißt hier „von“.',
    clip: [
      ['{1/2} · {3/4}: Wie geht Bruch mal Bruch?', big('{1/2} · {3/4} = ?')],
      ['Mal 2 heißt zweimal. Mal {1/2} heißt: die Hälfte davon.', big(['{1/2} · {3/4}', '= {1/2} von {3/4}'])],
      ['Hier liegen {3/4} Pizza. Du bekommst die Hälfte davon.', pizza(4, 1)],
      ['Halbiere jedes Viertel: Das gibt 6 Achtel. Wie viel ist die Hälfte?', pizza(8, 2), { frage: ['{4/6}', '{3/8}'], ok: 1 }],
      ['{3/8}! Die Hälfte von 6 Achteln sind 3 Achtel. Bei {4/6} wurde addiert.', pizza(8, 5)],
      ['Unten 2 · 4 = 8: So viele Stücke hat das Ganze. Oben 1 · 3 = 3 davon.', big(['{1/2} · {3/4} = {1 · 3/2 · 4}', '= {3/8}'])],
      ['Das Ergebnis ist kleiner als {3/4}: Du nimmst einen Teil davon.', bars([3, 4], [3, 8])]
    ],
    zeig: [
      ['Wir rechnen {2/3} · {4/5}. Zeichne 3 Reihen und 5 Spalten.', feld(0, 3, 0, 5)],
      ['Färbe {4/5}: Das sind 4 von 5 Spalten.', feld(3, 3, 4, 5)],
      ['Davon {2/3}: 2 von 3 Reihen. Es bleiben 2 · 4 = 8 Felder.', feld(2, 3, 4, 5)],
      ['Das ganze Rechteck hat 3 · 5 = 15 Felder.', big('3 · 5 = 15')],
      ['Also {8/15}. Zähler mal Zähler, Nenner mal Nenner.', big('{2/3} · {4/5} = {8/15}')]
    ],
    anders: [
      ['Was ist {1/2} · {2/3}? Probier es mit 12 €: {2/3} davon sind 8 €.', model('12 €', '4 €', '4 €', '4 €')],
      ['Jetzt {1/2} davon: Die Hälfte von 8 € sind 4 €.', model('8 €', '4 €', '4 €')],
      ['4 € von 12 € sind ein Drittel. Also ist {1/2} · {2/3} = {1/3}.', bars([1, 3])],
      ['Die Regel sagt dasselbe: {1/2} · {2/3} = {2/6} = {1/3}.', big(['{1/2} · {2/3} = {1 · 2/2 · 3}', '= {2/6} = {1/3}'])]
    ],
    gen: [
      (s, r) => {
        const [a, b] = echt(r, ...[[2, 4], [3, 6], [4, 9]][s - 1]), [c, d] = echt(r, ...[[2, 5], [3, 7], [4, 10]][s - 1]), t = a * c, n = b * d;
        return zahl(`Wie viel ist ${bruch(a, b)} · ${bruch(c, d)}?`, t / n, '', 'Rechne oben Zähler mal Zähler und unten Nenner mal Nenner.', `Mal heißt hier „von“: ${bruch(a, b)} von ${bruch(c, d)}. Unten ${b} · ${d} = ${n}: So viele Stücke hat das Ganze. Oben ${a} · ${c} = ${t}: So viele davon nimmst du. Also ${gek(t, n)}.`, bars([a, b], [c, d]), {
          frac: true, show: brT(t, n), fallen: fal([a / b + c / d, 'operation', 'Hier steht ein Malpunkt. Das ist die Summe.'], [(a * d) / (b * c), 'formel', 'Du hast über Kreuz gerechnet. Das gehört zum Teilen.'], [b === d ? t / b : (a * c) / kgv(b, d), 'regel', 'Beim Malnehmen brauchst du keinen gemeinsamen Nenner. Unten wird auch malgenommen.'], [(a + c) / (b + d), 'operation', 'Du hast addiert. Hier wird malgenommen.']),
          schritte: [[`Oben: Rechne ${a} · ${c}.`, t], [`Unten: Rechne ${b} · ${d}.`, n], ['Wie heißt das Ergebnis als Bruch?', t / n]]
        });
      },
      (s, r) => {
        const [a, b] = echt(r, ...[[2, 3], [2, 5], [3, 6]][s - 1]), [c, d] = aus(r, [[[1, 2], [3, 4], [3, 5]], [[3, 4], [4, 5], [5, 8], [7, 10]], [[5, 6], [7, 8], [9, 10], [7, 12]]][s - 1]), t = a * c, n = b * d;
        const [q, e] = aus(r, [[`Ein Band ist ${bruch(c, d)} m lang. Du schneidest ${bruch(a, b)} davon ab. Wie viele Meter schneidest du ab?`, 'm'], [`In der Kanne ist ${bruch(c, d)} Liter Tee. Du trinkst ${bruch(a, b)} davon. Wie viele Liter trinkst du?`, 'Liter'], [`Ein Weg ist ${bruch(c, d)} km lang. ${bruch(a, b)} davon geht durch den Wald. Wie viele Kilometer sind das?`, 'km']]);
        return zahl(q, t / n, e, '„Davon“ heißt: ein Teil von einem Teil. Welche Rechenart ist das?', `Du nimmst einen Teil von ${bruch(c, d)} ${e}. Das heißt mal: ${bruch(a, b)} · ${bruch(c, d)}. Unten ${b} · ${d} = ${n}: So viele Stücke hat das Ganze. Oben ${a} · ${c} = ${t} davon. Das sind ${gek(t, n)} ${e}.`, bars([c, d]), {
          frac: true, show: brT(t, n), fallen: fal([c / d - a / b, 'operation', `Du hast abgezogen. ${bruch(a, b)} meint hier aber einen Teil von ${bruch(c, d)}.`], [c / d - t / n, 'ablesen', 'Das ist der Rest. Gefragt ist der andere Teil.'], [a / b + c / d, 'operation', 'Das wird mehr. Ein Teil davon muss aber weniger sein.'], [(c * b) / (d * a), 'operation', 'Du hast geteilt. „Davon“ gehört zu einer anderen Rechenart.']),
          schritte: [[`„Davon“ heißt mal: ${bruch(a, b)} · ${bruch(c, d)}. Rechne oben ${a} · ${c}.`, t], [`Rechne unten ${b} · ${d}.`, n], ['Wie heißt das Ergebnis als Bruch?', t / n]]
        });
      },
      (s, r) => {
        const zahlen = [12, 20, 24, 30, 36, 40, 60], n = aus(r, zahlen), art = z(r, 0, 2), b = z(r, 3, 4 + 2 * s), a = art === 0 ? z(r, 1, b - 1) : art === 1 ? b : b + z(r, 1, 3);
        const o = [`kleiner als ${n}`, `genau ${n}`, `größer als ${n}`];
        return wahl(r, `Du rechnest ${n} · ${bruch(a, b)}. Wie wird das Ergebnis?`, o[art], o.filter((_, i) => i !== art).map(t => [t, 'regel', art === 0 ? 'Mal macht nicht immer größer. Ist der Bruch mehr oder weniger als 1?' : 'Vergleiche den Bruch mit 1. Ist er kleiner, genauso groß oder größer?']), 'Ist der Bruch kleiner als 1, genau 1 oder größer als 1?', `${bruch(a, b)} ist ${[`kleiner als 1, denn ${a} ist kleiner als ${b}. Du nimmst also nur einen Teil von ${n}. Das ist kleiner als ${n}`, `genau 1, denn ${b} von ${b} Stücken sind das Ganze. Mal 1 ändert nichts. Es bleibt ${n}`, `größer als 1, denn ${a} ist größer als ${b}. Du nimmst ${n} also mehr als einmal. Das ist größer als ${n}`][art]}.`, big(`${n} · ${bruch(a, b)}`));
      }
    ]
  });

  Fertig('bruchrechnen.geteilt', {
    merk: 'Durch einen Bruch teilen: Dreh ihn um und nimm mal. Der umgedrehte Bruch heißt Kehrwert.',
    clip: [
      ['3 durch {1/4} ist mehr als 3!', big('3 : {1/4} = ?')],
      ['Teilen heißt auch: Wie oft passt es hinein?', big(['3 : {1/4} fragt:', 'Wie oft passt', '{1/4} in 3?'])],
      ['In eine Pizza passen 4 Viertel. Wie viele in drei Pizzen?', pizza(4, 0), { frage: ['7', '12'], ok: 1 }],
      ['12! Denn 3 · 4 = 12. Durch {1/4} teilen heißt also: mal 4.', bars([4, 4], [4, 4], [4, 4])],
      ['Und 3 durch {3/4}? Pack immer 3 der 12 Viertel zusammen: 12 : 3 = 4 Päckchen.', { k: 'figur', nogrid: true, label: '3 Ganze, je 4 Viertel', poly: Array.from({ length: 12 }, (_, i) => { const x = i % 4, y = 2.6 - 1.3 * Math.floor(i / 4); return [[[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]], ['blau', 'gelb', 'pink', 'green'][Math.floor(i / 3)]]; }), lab: Array.from({ length: 12 }, (_, i) => [i % 4 + .5, 3.1 - 1.3 * Math.floor(i / 4), `${Math.floor(i / 3) + 1}`]) }],
      ['Erst mal 4, dann durch 3: Das ist mal {4/3}. So sieht {3/4} umgedreht aus.', big(['3 : {3/4} = 3 · {4/3}', '= {12/3} = 4'])],
      ['Der umgedrehte Bruch heißt Kehrwert. Durch einen Bruch teilen heißt: mal Kehrwert.', big(['{3/4} umgedreht: {4/3}', ': {3/4} wird · {4/3}'])]
    ],
    zeig: [
      ['Wir rechnen {3/4} : {2/5}. Die Frage heißt: Wie oft passt {2/5} in {3/4}?', bars([3, 4], [2, 5])],
      ['Dreh den zweiten Bruch um: Aus {2/5} wird {5/2}. Das heißt Kehrwert.', big('{2/5} → {5/2}')],
      ['Aus Geteilt wird Mal. Der erste Bruch bleibt, wie er ist.', big('{3/4} · {5/2}')],
      ['Oben 3 · 5 = 15, unten 4 · 2 = 8.', big('{3/4} · {5/2} = {15/8}')],
      ['Das Ergebnis ist {15/8}, also 1 {7/8}. {2/5} passt fast zweimal in {3/4}.', bars([8, 8], [7, 8])]
    ],
    anders: [
      ['Du hast {3/4} Liter Saft. In ein Glas passt {1/8} Liter. Wie viele Gläser werden voll?', bars([3, 4], [1, 8])],
      ['Rechne den Saft in Achtel um: {3/4} = {6/8}.', bars([6, 8])],
      ['{1/8} passt genau 6-mal hinein. Also {3/4} : {1/8} = 6.', big('{6/8} : {1/8} = 6')],
      ['Mit dem Kehrwert: {3/4} · {8/1} = {24/4} = 6. Beides passt.', big('{3/4} · {8/1} = 6')]
    ],
    gen: [
      (s, r) => {
        const ganz = s === 1 ? 1 : s === 2 && r() < .5 ? 2 : 0;
        if (ganz === 1) {
          const n = z(r, 2, 6), b = z(r, 2, 8);
          return zahl(`Wie viel ist ${n} : ${bruch(1, b)}?`, n * b, '', `Wie oft passt ${bruch(1, b)} in ein Ganzes? Und in ${n} Ganze?`, `Teilen fragt: Wie oft passt ${bruch(1, b)} in ${n}? In ein Ganzes passt es ${b}-mal. In ${n} Ganze passt es ${n}-mal so oft: ${n} · ${b} = ${n * b}.`, bars([1, b]), { frac: true, show: `${n * b}`, fallen: fal([n / b, 'operation', 'Du hast mit dem Bruch malgenommen. Frag: Wie oft passt er hinein?'], [n + b, 'operation', `In jedes Ganze passt er ${b}-mal. Das wiederholt sich.`], [b, 'schritt', `So oft passt er in ein Ganzes. Es sind aber ${n} Ganze.`]), schritte: [[`Wie oft passt ${bruch(1, b)} in ein Ganzes?`, b], [`Und wie oft passt er in ${n} Ganze?`, n * b]] });
        }
        const [a, b] = echt(r, ...(s === 2 ? [2, 6] : [3, 9])), [c, d] = ganz ? [z(r, 2, 5), 1] : echt(r, ...(s === 2 ? [2, 5] : [3, 10])), t = a * d, n = b * c, C = ganz ? `${c}` : bruch(c, d), K = ganz ? bruch(1, c) : bruch(d, c);
        if (a === c && b === d) return zahl(`Wie viel ist ${bruch(a, b)} : ${bruch(c, d)}?`, 1, '', 'Wie oft passt eine Zahl in sich selbst?', `Teilen fragt: Wie oft passt ${bruch(c, d)} in ${bruch(a, b)}? Beide Brüche sind gleich. Ein Bruch passt genau einmal in sich selbst. Das Ergebnis ist 1.`, bars([a, b], [c, d]), { frac: true, fallen: fal([(a * a) / (b * b), 'operation', 'Du hast malgenommen. Dreh zuerst den zweiten Bruch um.']) });
        return zahl(`Wie viel ist ${bruch(a, b)} : ${C}?`, t / n, '', ganz ? `Durch ${c} teilen ist dasselbe wie mal ${K}.` : 'Dreh den zweiten Bruch um. Nimm dann mal.', (ganz ? `Durch ${c} teilen heißt: in ${c} gleiche Teile teilen und einen nehmen. Das ist ${K} davon, also mal ${K}` : c === 1 ? `${C} passt ${d}-mal in 1. Durch ${C} teilen heißt darum mal ${d}, also mal ${K}` : `Durch ${bruch(1, d)} teilen heißt mal ${d}, denn ${bruch(1, d)} passt ${d}-mal in 1. Bei ${C} gehören immer ${c} Stücke zusammen: noch durch ${c}. Also mal ${K}`) + `. Oben ${a} · ${d} = ${t}, unten ${b} · ${c} = ${n}: ${gek(t, n)}.`, ganz ? bars([a, b]) : bars([a, b], [c, d]), {
          frac: true, show: brT(t, n), fallen: fal([(a * c) / (b * d), 'schritt', ganz ? 'Das ist mehr als vorher. Beim Teilen durch eine ganze Zahl wird es weniger.' : 'Du hast malgenommen, aber den zweiten Bruch noch nicht umgedreht.'], [n / t, 'regel', 'Umgedreht wird der zweite Bruch. Der erste bleibt, wie er ist.']),
          schritte: [[`Aus „: ${C}“ wird „· ${K}“. Rechne oben ${a} · ${d}.`, t], [`Rechne unten ${b} · ${c}.`, n], ['Wie heißt das Ergebnis als Bruch?', t / n]]
        });
      },
      (s, r) => {
        const [c, d] = aus(r, [[[1, 4], [1, 5], [1, 2], [1, 3]], [[1, 8], [2, 5], [3, 10], [3, 8]], [[3, 20], [3, 8], [2, 5], [3, 10]]][s - 1]); let n; do n = z(r, 4, 6 + 6 * s); while (s === 1 ? n % d || n === d : n * c < d || ggt(n * c, d) === d);
        const g = gem(n * c, d), [q, e] = aus(r, [[`Du hast ${g} Liter Saft. In ein Glas passt ${bruch(c, d)} Liter. Wie viele Gläser kannst du füllen?`, 'Gläser'], [`Ein Band ist ${g} m lang. Eine Schleife braucht ${bruch(c, d)} m. Wie viele Schleifen kannst du machen?`, 'Schleifen'], [`Im Sack sind ${g} kg Futter. Eine Portion wiegt ${bruch(c, d)} kg. Wie viele Portionen sind das?`, 'Portionen']]);
        return zahl(q, n, e, `Wie oft passt ${bruch(c, d)} in ${g}?`, `Schreib ${g} mit dem Nenner ${d}: ${bruch(n * c, d)}. ${c > 1 ? `Immer ${c} Stücke gehören zusammen: ${n * c} : ${c} = ${n}` : `Das sind ${n} Stücke zu je ${bruch(1, d)}`}. So oft passt ${bruch(c, d)} hinein. Es sind ${n} ${e}.`, bars([c, d]), {
          fallen: fal([n * c, 'schritt', `Das ist die Anzahl der kleinen Stücke mit dem Nenner ${d}. Je ${c} davon gehören zusammen.`], [rund(n * c / d * c / d, 9), 'operation', 'Du hast malgenommen. Frag: Wie oft passt es hinein?']),
          schritte: [[`${g} = {?/${d}}. Welche Zahl steht oben?`, n * c], ...(c > 1 ? [[`Immer ${c} davon gehören zusammen. Rechne ${n * c} : ${c}.`, n]] : [])]
        });
      }
    ]
  });

  Fertig('bruchrechnen.verhaeltnis', {
    merk: 'Verhältnis gegeben? Zähl zuerst alle Teile zusammen. Dann rechne aus, wie groß ein Teil ist.',
    clip: [
      ['Sirup und Wasser: 1 zu 3. Ist ein Drittel Sirup?', big('1 : 3')],
      ['Das Verhältnis 1 zu 3 heißt: Auf 1 Teil Sirup kommen 3 Teile Wasser.', model('Getränk', 'Sirup', 'Wasser', 'Wasser', 'Wasser')],
      ['Welcher Anteil ist also Sirup?', big('1 von ?'), { frage: ['{1/4}', '{1/3}'], ok: 0 }],
      ['{1/4}! Zusammen sind es 1 + 3 = 4 Teile. {1/3} zählt den Sirup nicht mit.', bars([1, 4])],
      ['Du willst 8 Becher? Dann ist ein Teil 8 : 4 = 2 Becher.', model('8 Becher', '2', '2', '2', '2')],
      ['Also 2 Becher Sirup und 6 Becher Wasser.', big(['1 · 2 = 2 Sirup', '3 · 2 = 6 Wasser'])],
      ['2 zu 6 ist dasselbe Verhältnis wie 1 zu 3: beide Zahlen durch 2.', big(['2 zu 6', '= 1 zu 3'])],
      ['Erst alle Teile zählen. Dann rechnen.', big('1 + 3 = 4 Teile')]
    ],
    zeig: [
      ['Mia und Ben teilen 20 € im Verhältnis 2 zu 3. Mia bekommt 2 Teile, Ben 3 Teile.', model('20 €', 'Mia', 'Mia', 'Ben', 'Ben', 'Ben')],
      ['Zähl alle Teile: 2 + 3 = 5.', big('2 + 3 = 5 Teile')],
      ['Ein Teil ist 20 € : 5 = 4 €.', model('20 €', '4 €', '4 €', '4 €', '4 €', '4 €')],
      ['Mia hat 2 Teile: 2 · 4 € = 8 €. Ben hat 3 Teile: 3 · 4 € = 12 €.', tab(['Mia', '8 €'], ['Ben', '12 €'])],
      ['Mia bekommt 8 €, Ben 12 €. Probe: 8 € + 12 € = 20 €.', big('8 + 12 = 20')]
    ],
    anders: [
      ['Mia und Ben teilen 20 € im Verhältnis 2 zu 3. Teil reihum aus: Mia 2 €, Ben 3 €.', tab(['Runde', '1'], ['Mia', '2 €'], ['Ben', '3 €'])],
      ['Eine Runde kostet 5 €. Mit 20 € schaffst du 4 Runden.', big('20 : 5 = 4')],
      ['Nach 4 Runden hat Mia 8 € und Ben 12 €.', tab(['Runde', '1', '2', '3', '4'], ['Mia', '2', '4', '6', '8'], ['Ben', '3', '6', '9', '12'])],
      ['Probe: 8 zu 12 ist dasselbe Verhältnis wie 2 zu 3. Beide Zahlen durch 4.', big(['8 zu 12', '= 2 zu 3'])]
    ],
    gen: [
      (s, r) => {
        const [a, b] = mische(r, aus(r, [[[1, 2], [1, 3], [2, 3], [1, 4]], [[2, 5], [3, 4], [3, 5], [2, 7]], [[4, 5], [5, 7], [4, 7], [5, 8]]][s - 1])), k = z(r, ...[[2, 6], [4, 9], [6, 15]][s - 1]), T = (a + b) * k, w = welt(r), [x, y] = aus(r, [['Mia', 'Ben'], ['Ida', 'Tom'], ['Elif', 'Jan']]), g = r() < .5, was = g ? 'Euro' : w.dinge;
        return zahl(`${x} und ${y} teilen ${T} ${was} im Verhältnis ${a} zu ${b}. Wie viele ${was} bekommt ${x}?`, a * k, g ? '€' : '', 'Wie viele Teile sind es zusammen? Und wie groß ist ein Teil?', `${a} zu ${b} heißt: Es gibt ${a} + ${b} = ${a + b} gleich große Teile. Ein Teil ist ${T} : ${a + b} = ${k}. ${x} bekommt ${a === 1 ? `1 Teil, also ${k}` : `${a} Teile: ${a} · ${k} = ${a * k}`} ${g ? '€' : was}.`, a + b < 7 ? model(`${T}`, ...Array(a).fill(x), ...Array(b).fill(y)) : tab([x, `${a} Teile`], [y, `${b} Teile`]), {
          fallen: fal([b * k, 'ablesen', `Das ist der Anteil von ${y}. Schau, wer zuerst genannt wird.`], [k, 'schritt', `Das ist ein Teil. ${x} bekommt mehrere Teile.`], [T / a, 'regel', 'Zähl zuerst alle Teile zusammen, von beiden Kindern.'], [T / 2, 'regel', 'Das wäre für beide gleich viel. Hier bekommt eins mehr als das andere.']),
          schritte: [[`Wie viele Teile sind es zusammen?`, a + b], [`Wie groß ist ein Teil? Rechne ${T} : ${a + b}.`, k], [`Wie viel bekommt ${x}?`, a * k]]
        });
      },
      (s, r) => {
        const [x, y, n] = aus(r, [['Sirup', 'Wasser', 'des Getränks'], ['Essig', 'Öl', 'der Soße'], ['Blau', 'Gelb', 'der Farbe']]);
        const [a, b] = mische(r, aus(r, [[[1, 2], [1, 3], [1, 4], [2, 3]], [[1, 5], [2, 5], [3, 4], [1, 7]], [[3, 7], [2, 9], [5, 6], [3, 8]]][s - 1])).sort((p, q) => x === 'Blau' ? 0 : p - q); // Sirup und Essig sind immer der kleinere Teil
        return zahl(`${x} und ${y} werden im Verhältnis ${a} zu ${b} gemischt. Welcher Anteil ${n} ist ${x}?`, a / (a + b), '', 'Wie viele Teile sind es insgesamt?', `Der Anteil vergleicht ${x} mit allem zusammen, nicht mit ${y}. Alles sind ${a} + ${b} = ${a + b} Teile. Davon ${a === 1 ? 'ist' : 'sind'} ${a} ${x}: ${bruch(a, a + b)}.`, a + b < (x === 'Sirup' ? 5 : 6) ? model('alles', ...Array(a).fill(x), ...Array(b).fill(y)) : tab([x, `${a} Teile`.replace(/^1 Teile/, '1 Teil')], [y, `${b} Teile`.replace(/^1 Teile/, '1 Teil')]), {
          frac: true, show: brT(a, a + b), fallen: fal([a / b, 'begriff', `Das vergleicht ${x} mit ${y}. Gefragt ist der Anteil von allem.`], [b / (a + b), 'ablesen', `Das ist der Anteil von ${y}.`]),
          schritte: [['Wie viele Teile sind es insgesamt?', a + b], [`Welcher Anteil davon ist ${x}? Schreibe einen Bruch.`, a / (a + b)]]
        });
      },
      (s, r) => {
        const [a, b] = mische(r, aus(r, [[[1, 2], [1, 3], [2, 3]], [[2, 5], [3, 4], [3, 5]], [[4, 5], [5, 8], [4, 9]]][s - 1])), k = z(r, ...[[2, 5], [3, 8], [6, 12]][s - 1]);
        return zahl(`Auf dem Hof sind ${a * k} Enten und ${b * k} Hühner. Gekürzt ist das Verhältnis von Enten zu Hühnern ? zu ${b}. Welche Zahl fehlt?`, a, '', `${b * k} wurde zu ${b} gekürzt. Durch welche Zahl wurde geteilt?`, `Kürzen heißt: beide Zahlen durch dieselbe Zahl teilen. Aus ${b * k} wurde ${b}, also durch ${k}. Teile die Enten genauso: ${a * k} : ${k} = ${a}. Das Verhältnis ist ${a} zu ${b}.`, tab(['Enten', `${a * k}`, '…'], ['Hühner', `${b * k}`, `${b}`]), {
          fallen: fal([a * k - (b * k - b), 'regel', 'Beim Kürzen wird geteilt, nicht abgezogen.'], [k, 'schritt', 'Durch diese Zahl teilst du. Mach das jetzt mit der Anzahl der Enten.']),
          schritte: [[`Durch welche Zahl wurde geteilt? Rechne ${b * k} : ${b}.`, k], [`Teile auch die Enten: ${a * k} : ${k}.`, a]]
        });
      }
    ]
  });

  Fertig('bruchrechnen.umkehr', {
    merk: 'Fehlt die Startzahl? Geh vom Ergebnis rückwärts: Plus und Minus tauschen, Mal und Geteilt auch.',
    clip: [
      ['Welche Zahl plus {1/4} ergibt {3/4}? Wie findest du sie?', big('? + {1/4} = {3/4}')],
      ['Lies es als Weg: Start bei der Zahl, dann {1/4} weiter, Ziel bei {3/4}.', reihe('?', '+ {1/4}', '{3/4}')],
      ['Du willst zurück zum Start. Was hilft dir?', reihe('?', '+ {1/4}', '{3/4}'), { frage: ['+ {1/4}', '− {1/4}'], ok: 1 }],
      ['Minus! Es macht das Plus rückgängig: {3/4} − {1/4} = {2/4}, also {1/2}.', bars([3, 4], [1, 4], [2, 4])],
      ['Und bei Mal? Eine Zahl mal {3/4} ergibt 6. Zurück geht es mit Geteilt.', reihe('?', '· {3/4}', '6')],
      ['Geteilt durch {3/4} heißt mal {4/3}: 6 · {4/3} = {24/3} = 8.', big(['6 : {3/4} = 6 · {4/3}', '= {24/3} = 8'])],
      ['Probe: 8 · {3/4} = {24/4} = 6. Passt!', big(['8 · {3/4} = {24/4}', '= 6'])]
    ],
    zeig: [
      ['Gesucht ist eine Zahl. Mal {3/4} ergibt sie {5/8}.', big('? · {3/4} = {5/8}')],
      ['Rückwärts wird aus Mal ein Geteilt.', big('? = {5/8} : {3/4}')],
      ['Teilen heißt: mal Kehrwert. Aus {3/4} wird {4/3}. Oben 5 · 4 = 20, unten 8 · 3 = 24.', big('{5/8} · {4/3} = {20/24}')],
      ['Kürzen mit 4: Die Zahl ist {5/6}.', big('{20/24} = {5/6}')],
      ['Probe: {5/6} · {3/4} = {15/24} = {5/8}. Stimmt, die Zahl ist {5/6}.', big('{15/24} = {5/8}')]
    ],
    anders: [
      ['{2/3} einer Zahl sind 8. Wie heißt die Zahl? Zeichne sie als Streifen mit 3 gleichen Teilen.', bars([2, 3])],
      ['Zwei Drittel sind 8. Dann ist ein Drittel 8 : 2 = 4.', model('8', '4', '4')],
      ['Drei Drittel sind das Ganze: 3 · 4 = 12. Die Zahl ist 12.', model('12', '4', '4', '4')],
      ['Genau das rechnet 8 : {2/3} = 8 · {3/2}: erst durch 2, dann mal 3.', big(['8 : {2/3} = 8 · {3/2}', '= 8 : 2 · 3 = 12'])]
    ],
    gen: [
      (s, r) => {
        const minus = r() < .5; let x, n, a, b, c, d;
        // x/n ist die gesuchte Zahl, a/b wird addiert oder abgezogen, c/d kommt heraus (alles mit Nenner h)
        do { b = aus(r, [[5, 7, 8, 9], [4, 6, 8, 10], [6, 9, 10, 12]][s - 1]); n = s === 1 ? b : aus(r, [[], [2, 3, 5], [4, 8, 15]][s - 1]); a = z(r, 1, b - 1); x = z(r, 1, n - 1); d = kgv(b, n); c = x * d / n + (minus ? -1 : 1) * a * d / b; } while (c <= 0 || c > d || ggt(a, b) > 1 && s > 1 || d > 30);
        // Gerechnet wird mit dem kleinsten Nenner, der zum gekürzten Ergebnis und zu a/b passt
        if (s > 1) { const D = kgv(d / ggt(c, d), b); c = c * D / d; d = D; }
        const X = x * d / n, A = a * d / b, E = s === 1 ? bruch(c, d) : br(c, d), op = minus ? '−' : '+', zu = minus ? '+' : '−';
        return zahl(`Welche Zahl fehlt hier: ? ${op} ${bruch(a, b)} = ${E}`, x / n, '', `Geh vom Ergebnis zurück. Was macht ${op} ${bruch(a, b)} rückgängig?`, `${minus ? 'Plus macht das Minus' : 'Minus macht das Plus'} rückgängig. Rechne darum vom Ergebnis zurück: ${E} ${zu} ${bruch(a, b)}${E === bruch(c, d) && b === d ? '' : `. Mach die Stücke gleich groß: ${bruch(c, d)} ${zu} ${bruch(A, d)}`} = ${gek(X, d)}.`, reihe('?', `${op} ${bruch(a, b)}`, E), {
          frac: true, show: brT(x, n), fallen: fal([(minus ? c - A : c + A) / d, 'operation', `Du hast vorwärts gerechnet. Zurück kommst du mit ${minus ? 'Plus' : 'Minus'}.`], ...(s > 1 && !minus && c / ggt(c, d) !== a ? [[(c / ggt(c, d) - a) / (d / ggt(c, d) - b), 'regel', 'Mach die Stücke erst gleich groß, bevor du rechnest.']] : [])),
          schritte: s === 1 ? [[`Rechne rückwärts: ${c} ${zu} ${a}.`, X], ['Wie heißt die Zahl als Bruch?', x / n]] : [...(E === bruch(c, d) ? [] : [[`${E} = {?/${d}}. Welche Zahl steht oben?`, c]]), ...(b === d ? [] : [[`${bruch(a, b)} = {?/${d}}. Welche Zahl steht oben?`, A]]), [`Rechne rückwärts: Wie viel ist ${bruch(c, d)} ${zu} ${bruch(A, d)}?`, x / n]]
        });
      },
      (s, r) => {
        if (s === 3) {
          let a, b, c, d; do { [a, b] = echt(r, 2, 6); [c, d] = echt(r, 3, 8); } while (a / b === c / d);
          const E = br(a * c, b * d), g = ggt(a * c, b * d), t = a * c / g * b, n = b * d / g * a;
          return zahl(`Welche Zahl fehlt hier: ? · ${bruch(a, b)} = ${E}`, c / d, '', `Rückwärts wird aus Mal ein Geteilt.`, `Geteilt macht das Mal rückgängig. Rechne vom Ergebnis zurück: ${E} : ${bruch(a, b)}. Teilen heißt mal Kehrwert: ${E} · ${bruch(b, a)} = ${gek(t, n)}.`, reihe('?', `· ${bruch(a, b)}`, E), {
            frac: true, show: brT(c, d), fallen: fal([a * c * a / (b * d * b), 'operation', 'Du hast noch einmal malgenommen. Rückwärts musst du teilen.'], [d / c, 'regel', 'Hier ist der falsche Bruch umgedreht. Dreh den Bruch um, durch den du teilst.']),
            schritte: [[`Teilen heißt mal ${bruch(b, a)}. Rechne oben ${a * c / g} · ${b}.`, t], [`Rechne unten ${b * d / g} · ${a}.`, n], ['Wie heißt die Zahl als Bruch?', c / d]]
          });
        }
        const [a, b] = s === 1 ? [1, z(r, 2, 6)] : aus(r, [[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6], [3, 8]]), k = z(r, ...(s === 1 ? [3, 9] : [3, 12])), w = k * a, was = aus(r, [['einer Zahl', 'Wie heißt die Zahl?', ''], ['vom Weg', 'Wie lang ist der ganze Weg?', 'km'], ['vom Gewicht', 'Wie viel wiegt alles zusammen?', 'kg'], ['vom Preis', 'Wie hoch ist der ganze Preis?', '€']]);
        return zahl(`${bruch(a, b)} ${was[0]} sind ${w}${was[2] ? ` ${was[2]}` : ''}. ${was[1]}`, k * b, was[2], a === 1 ? `Wie viele solcher Teile hat das Ganze?` : `Wie groß ist ${bruch(1, b)}? Dann das Ganze.`, (a === 1 ? `${bruch(1, b)} heißt: einer von ${b} gleichen Teilen. Ein Teil ist ${w}. Das Ganze hat ${b} solche Teile: ${b} · ${w} = ${k * b}` : `${w} sind ${a} von ${b} gleichen Teilen. Ein Teil ist darum ${w} : ${a} = ${k}. Das Ganze hat ${b} Teile: ${b} · ${k} = ${k * b}`) + `${was[2] ? ` ${was[2]}` : ''}.`, model('?', ...Array(b).fill('')), {
          fallen: fal([w * a / b, 'operation', `${w} ist schon der Teil. Gesucht ist das Ganze, und das ist mehr.`], [k, a === 1 ? 'ablesen' : 'schritt', a === 1 ? 'Das ist der Teil. Gesucht ist das Ganze.' : `Das ist erst ${bruch(1, b)}. Das Ganze hat ${b} solche Teile.`], [w * b, 'schritt', `${w} sind ${a} Teile zusammen. Rechne zuerst einen Teil aus.`]),
          schritte: a === 1 ? [[`Wie viele solcher Teile hat das Ganze?`, b], [`Rechne ${b} · ${w}.`, k * b]] : [[`${a} Teile sind ${w}. Wie groß ist ein Teil?`, k], [`Das Ganze hat ${b} Teile. Wie groß ist es?`, k * b]]
        });
      }
    ]
  });

  Fertig('bruchrechnen.sach', {
    merk: 'Ein Bruchteil „davon“ heißt mal. „Dazu“ heißt plus. „Übrig“ heißt minus.',
    clip: [
      ['Mal, plus oder minus? Woran erkennst du das im Text?', big('· oder + oder −')],
      ['Vom Kuchen sind noch {2/3} da. Du isst die Hälfte davon.', pizza(3, 1)],
      ['Die Hälfte von dem, was da ist. Was rechnest du?', model('Kuchen', 'da', 'da', 'weg'), { frage: ['{2/3} − {1/2}', '{1/2} · {2/3}'], ok: 1 }],
      ['Mal! „Davon“ heißt: ein Teil vom Teil. {1/2} · {2/3} = {2/6} = {1/3}.', model('Kuchen', 'isst du', 'bleibt', 'weg')],
      ['{1/3} war schon weg, {1/3} kommt dazu. „Dazu“ heißt plus: {2/3} fehlen.', big('{1/3} + {1/3} = {2/3}')],
      ['Was ist übrig? Der ganze Kuchen minus {2/3}: Es bleibt {1/3}.', big('1 − {2/3} = {1/3}')],
      ['Davon heißt mal. Dazu heißt plus. Übrig heißt minus.', reihe('davon: ·', 'dazu: +', 'übrig: −')]
    ],
    zeig: [
      ['{3/4} der Klasse spielen ein Instrument. {2/3} davon spielen Klavier. Welcher Teil der Klasse ist das?', bars([3, 4])],
      ['„Davon“ meint: {2/3} von {3/4}. Also malnehmen.', big('{2/3} · {3/4}')],
      ['Oben 2 · 3 = 6, unten 3 · 4 = 12.', big('{2/3} · {3/4} = {6/12}')],
      ['Gekürzt ist {6/12} = {1/2}. Die halbe Klasse spielt Klavier.', bars([1, 2])]
    ],
    anders: [
      ['{3/4} der Klasse spielen ein Instrument, {2/3} davon Klavier. Denk dir eine Klasse mit 24 Kindern.', model('24 Kinder', '6', '6', '6', '6')],
      ['{3/4} von 24 sind 18 Kinder. So viele spielen ein Instrument.', model('18', '6', '6', '6')],
      ['{2/3} von diesen 18 sind 12 Kinder. So viele spielen Klavier.', model('12', '6', '6')],
      ['12 von 24 Kindern sind die Hälfte. Das passt zu {2/3} · {3/4} = {1/2}.', bars([1, 2])]
    ],
    gen: [
      (s, r) => {
        const [c, d] = echt(r, ...[[3, 5], [3, 8], [5, 10]][s - 1], 2), [a, b] = echt(r, ...[[2, 3], [3, 5], [3, 7]][s - 1]), t = a * c, n = b * d, R = bruch(c, d), Q = bruch(a, b);
        const q = aus(r, [`Eine Pizza ist noch zu ${R} da. Du isst ${Q} davon. Welchen Teil der ganzen Pizza isst du?`, `Ein Akku ist zu ${R} voll. Du verbrauchst ${Q} davon. Welcher Teil der vollen Ladung ist das?`, `Eine Flasche ist zu ${R} voll. Du trinkst ${Q} davon. Welchen Teil der vollen Flasche trinkst du?`, `Ein Garten besteht zu ${R} aus Beeten. Du gießt ${Q} davon. Welcher Teil des ganzen Gartens ist das?`]);
        return zahl(q, t / n, '', 'Achte auf das Wort „davon“. Welche Rechenart passt?', `„Davon“ meint einen Teil vom Teil: ${Q} von ${R}. Das ist mal. Unten ${b} · ${d} = ${n}: So viele Stücke hat das Ganze. Oben ${a} · ${c} = ${t} davon. Also ${gek(t, n)} vom Ganzen.`, bars([c, d]), {
          frac: true, show: brT(t, n), fallen: fal([c / d - a / b, 'operation', `Du hast ${Q} vom Ganzen abgezogen. Es ist aber ${Q} von dem, was da ist.`], [c / d - t / n, 'ablesen', 'Das ist der Rest. Gefragt ist der andere Teil.'], [a / b, 'ablesen', 'Das ist der Teil von dem, was da war. Gefragt ist der Teil vom Ganzen.'], [a / b + c / d, 'operation', 'Hier kommt nichts dazu. Du nimmst einen Teil davon.']),
          schritte: [[`„Davon“ heißt mal: ${Q} · ${R}. Rechne oben ${a} · ${c}.`, t], [`Rechne unten ${b} · ${d}.`, n], ['Welcher Teil ist es? Schreibe einen Bruch.', t / n]]
        });
      },
      (s, r) => {
        let a, b, c, d; do { [b, d] = aus(r, [[[2, 4], [3, 6], [2, 6], [4, 8]], [[2, 3], [3, 4], [2, 5], [3, 5]], [[4, 6], [6, 8], [6, 9], [4, 10]]][s - 1]); a = z(r, 1, b - 1); c = z(r, 1, d - 1); } while (ggt(a, b) > 1 || ggt(c, d) > 1 || a / b + c / d >= 1);
        const h = kgv(b, d), A = a * h / b, D = c * h / d, t = h - A - D, X = bruch(a, b), Y = bruch(c, d);
        const q = aus(r, [`Mia gibt ${X} ihres Taschengelds für Eis aus und ${Y} für Stifte. Welcher Teil bleibt übrig?`, `Im Beet wachsen auf ${X} der Fläche Möhren und auf ${Y} Salat. Welcher Teil ist noch frei?`, `Tom liest am Samstag ${X} vom Buch und am Sonntag ${Y} vom Buch. Welcher Teil fehlt noch?`]);
        return zahl(q, t / h, '', 'Wie viel ist schon weg? Und wie viel fehlt bis zum Ganzen?', `Zuerst beide Teile zusammen, mit gleichem Nenner: ${X} + ${Y} = ${bruch(A, h)} + ${bruch(D, h)} = ${bruch(A + D, h)}. Das Ganze ist ${bruch(h, h)}. Der Rest: ${bruch(h, h)} − ${bruch(A + D, h)} = ${gek(t, h)}.`, bars([a, b], [c, d]), {
          frac: true, show: brT(t, h), fallen: fal([(A + D) / h, 'schritt', 'Das sind beide Teile zusammen. Gefragt ist, was bis zum Ganzen fehlt.'], [1 - (a + c) / (b + d), 'regel', 'Die Stücke sind verschieden groß. Bring beide Brüche auf denselben Nenner.'], [1 - a / b, 'schritt', 'Ein Teil fehlt noch. Es gehen zwei Teile weg.'], [1 - a * c / (b * d), 'operation', 'Beide Teile kommen zusammen. Das ist plus, nicht mal.']),
          schritte: [[`Welcher Nenner passt zu ${b} und ${d}? Nimm den kleinsten.`, h], [`Beide Teile zusammen: {?/${h}}. Welche Zahl steht oben?`, A + D], ['Wie viel fehlt bis zum Ganzen? Schreibe einen Bruch.', t / h]]
        });
      },
      (s, r) => {
        const [a, b] = aus(r, [[[1, 2], [1, 3], [1, 4], [3, 4]], [[2, 3], [2, 5], [3, 5], [5, 6]], [[3, 8], [5, 8], [4, 9], [7, 10]]][s - 1]), k = z(r, ...[[2, 6], [3, 9], [6, 15]][s - 1]), L = b * k, w = welt(r);
        const [q, e, weg, rest] = aus(r, [[`Eine Radtour ist ${L} km lang. ${bruch(a, b)} davon hast du geschafft. Wie viele Kilometer fehlen noch?`, 'km', 'So viele Kilometer hast du geschafft. Gefragt ist, was noch fehlt.', 'Wie viele Kilometer fehlen noch?'], [`Du hast ${L} ${w.dinge}. Davon verschenkst du ${bruch(a, b)}. Wie viele ${w.dinge} behältst du?`, '', 'So viele verschenkst du. Gefragt ist, wie viele du behältst.', 'Wie viele behältst du?'], [`Du hast ${L} € gespart. ${bruch(a, b)} davon gibst du aus. Wie viel Euro bleiben dir?`, '€', 'So viel gibst du aus. Gefragt ist, was dir bleibt.', 'Wie viel Euro bleiben dir?']]);
        return zahl(q, L - a * k, e, `Rechne zuerst aus, wie viel ${bruch(a, b)} von ${L} sind.`, `${bruch(a, b)} von ${L} heißt: durch ${b} teilen${a > 1 ? `, dann mal ${a}` : ''}. ${L} : ${b} = ${k}${a > 1 ? `, ${a} · ${k} = ${a * k}` : ''}. Gefragt ist der Rest. Zieh ab: ${L} − ${a * k} = ${L - a * k} ${e || w.dinge}.`, model(`${L}`, ...Array(b).fill('')), {
          fallen: fal([a * k, 'schritt', weg], [k, 'schritt', `Das ist erst ${bruch(1, b)}. Rechne noch weiter.`], [L - a, 'operation', `${bruch(a, b)} ist ein Anteil. Rechne erst aus, wie viel das ist.`]),
          schritte: [[`Wie viel ist ${bruch(1, b)} von ${L}?`, k], ...(a > 1 ? [[`Wie viel ist ${bruch(a, b)} von ${L}?`, a * k]] : []), [rest, L - a * k]]
        });
      }
    ]
  });

  // ================= Dezimalzahlen =================
  /** Zufallszahl mit genau st Stellen nach dem Komma (letzte Stelle nicht 0) */
  const dz = (r, u, o, st) => { const p = 10 ** st; let n; do n = z(r, Math.ceil(u * p), Math.floor(o * p)); while (st && n % 10 === 0); return rund(n / p); };
  const stellen = x => (String(rund(x)).split('.')[1] || '').length, ohne = x => Math.round(x * 10 ** stellen(x));
  /** Zahl mit Komma, große ganze Zahlen mit Tausenderabstand */
  const zs = x => Number.isInteger(rund(x)) ? tsd(rund(x)) : d6(x);
  const nachk = x => String(rund(x)).split('.')[1] || '';

  Fertig('dezimal.stellen', {
    merk: 'Nach dem Komma kommen erst Zehntel, dann Hundertstel, dann Tausendstel.',
    clip: [
      ['Wie viel ist die 7 in 3,47 wert?', big('3,4[7]')],
      ['Links vom Komma stehen die Ganzen: 3.', big('[3],47')],
      ['Teil ein Ganzes in 10 Streifen. Jeder ist ein Zehntel.', hun(['1 Zehntel = 0,1', 10])],
      ['Zehntel stehen direkt nach dem Komma. Hier sind es 4.', hun(['4 Zehntel = 0,4', 40])],
      ['Ein Kästchen ist noch kleiner. 100 füllen das Ganze: ein Hundertstel.', hun(['1 Hundertstel = 0,01', 1])],
      ['Die 7 steht eine Stelle weiter rechts. Was zählt sie?', hun(['0,47', 47]), { frage: ['7 Hundertstel', '7 Zehntel'], ok: 0 }],
      ['Hundertstel! Die 7 ist 7 Hundertstel wert: 0,07.', hun(['0,07', 7])],
      ['Jede Stelle nach rechts teilt wieder durch 10. Danach kommen Tausendstel.', tab(['Zehntel', '0,1'], ['Hundertstel', '0,01'], ['Tausendstel', '0,001'])]
    ],
    zeig: [
      ['Wir schreiben 6 Einer und 4 Hundertstel als Dezimalzahl.', tab(['Einer', 'Zehntel', 'Hundertstel'], ['', '', ''])],
      ['Einer sind Ganze. Sie stehen links vom Komma. Dort kommt die 6 hin.', tab(['Einer', 'Zehntel', 'Hundertstel'], ['6', '', ''])],
      ['Hundertstel stehen an der zweiten Stelle nach dem Komma. Dort kommt die 4 hin.', tab(['Einer', 'Zehntel', 'Hundertstel'], ['6', '', '4'])],
      ['Zehntel gibt es keine. Die leere Stelle bekommt eine 0. Sonst rutscht die 4 zu den Zehnteln.', tab(['Einer', 'Zehntel', 'Hundertstel'], ['6', '0', '4'])],
      ['Setz das Komma hinter die Einer: 6,04.', big('6,[0]4')]
    ],
    anders: [
      ['Denk an Geld: 2,35 €. Die 2 vor dem Komma sind 2 ganze Euro.', big('[2],35 €')],
      ['Ein Zehntel Euro ist ein 10-Cent-Stück. Die 3 heißt: Du hast 3 davon.', model('30 ct', '10 ct', '10 ct', '10 ct')],
      ['Ein Hundertstel Euro ist 1 Cent. Die 5 heißt: Du hast 5 davon.', model('5 ct', '1 ct', '1 ct', '1 ct', '1 ct', '1 ct')],
      ['Bei 2,05 € gibt es kein 10-Cent-Stück. Darum steht bei den Zehnteln eine 0.', big('2,[0]5 €')]
    ],
    gen: [
      (s, r) => {
        const st = s === 3 ? 3 : 2, zif = mische(r, [1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, st + (s === 1 ? 1 : 2)), vorn = zif.length - st, t = zif.slice(0, vorn).join('') + ',' + zif.slice(vorn).join('');
        const NAME = ['Zehntel', 'Hundertstel', 'Tausendstel'], alle = [...(s > 1 ? [['Zehner', 0]] : []), ['Einer', vorn - 1], ...NAME.slice(0, st).map((n, i) => [n, vorn + i])], [name, i] = s === 1 ? aus(r, alle.slice(1)) : aus(r, alle), ord = Math.abs(i - vorn);
        return zahl(`Welche Ziffer steht in ${t} an der Stelle der ${name}?`, zif[i], '', 'Such zuerst das Komma. Direkt links davon stehen die Einer, direkt rechts die Zehntel.', i >= vorn ? `${name} stehen an der ${['ersten', 'zweiten', 'dritten'][i - vorn]} Stelle nach dem Komma. Dort steht die ${zif[i]}.` : `${name} stehen ${i === vorn - 1 ? 'direkt vor' : 'an der zweiten Stelle vor'} dem Komma. Dort steht die ${zif[i]}.`, big(t), {
          fallen: zif.map((v, j) => [v, 'stelle', name === 'Zehntel' && j === vorn - 2 ? 'Das sind die Zehner. Das Wort klingt ähnlich, aber Zehntel stehen rechts vom Komma.' : `An dieser Stelle stehen die ${alle.find(a => a[1] === j)[0]}. Gesucht sind die ${name}.`])
        });
      },
      (s, r) => {
        const a = z(r, 1, 9), b = z(r, 1, 9), e = z(r, 1, 9);
        const [q, x, why, f] = s === 1 ? [`${a} Zehntel und ${b} Hundertstel`, a / 10 + b / 100, `Ganze gibt es keine, vorn steht also 0. Die ${a} für die Zehntel kommt an die erste Stelle nach dem Komma, die ${b} für die Hundertstel an die zweite.`, [[a + b / 10, 'Vor dem Komma stehen Ganze. Hier gibt es keine Ganzen.'], [a / 100 + b / 1000, 'Alles steht eine Stelle zu weit rechts. Zehntel kommen direkt nach dem Komma.'], [b / 10 + a / 100, 'Die beiden Ziffern sind vertauscht. Was kommt zuerst: Zehntel oder Hundertstel?']]]
          : s === 2 ? [`${e} Einer und ${b} Hundertstel`, e + b / 100, `Die ${e} für die Einer steht vor dem Komma. Zehntel gibt es keine, darum steht dort eine 0. Die ${b} für die Hundertstel kommt an die zweite Stelle.`, [[e + b / 10, `So wären es ${b} Zehntel. Halte die Stelle der Zehntel mit einer 0 frei.`], [e / 10 + b / 100, 'Einer stehen vor dem Komma.'], [e + b / 1000, 'Das ist eine 0 zu viel. Hundertstel stehen an der zweiten Stelle.']]]
            : (n => [`${n} Tausendstel`, n / 1000, `${n} Tausendstel sind ${a} Hundertstel und ${b} Tausendstel. Zehntel gibt es keine, darum steht dort eine 0.`, [[n / 100, `Das wären ${n} Hundertstel. Tausendstel gehen eine Stelle weiter.`], [n / 10000, 'Das ist eine 0 zu viel. Tausendstel gehen bis zur dritten Stelle.'], [n * 1000, 'Das sind Tausender. Tausendstel stehen nach dem Komma.']]])(10 * a + b);
        return zahl(`Schreibe als Dezimalzahl: ${q}.`, x, '', s === 3 ? 'Die letzte Ziffer gehört an die dritte Stelle nach dem Komma. Leere Stellen bekommen eine 0.' : 'Welche Stelle nach dem Komma ist gemeint? Leere Stellen bekommen eine 0.', `${why} Also ${d6(rund(x))}.`, s === 3 ? tab(['Einer', 'Zehntel', 'Hundert\u00ADstel', 'Tausend\u00ADstel'], ['', '', '', '']) : tab(['Einer', 'Zehntel', 'Hundertstel'], ['', '', '']), { fallen: fal(...f.map(([v, t]) => [v, 'stelle', t])) });
      }
    ]
  });

  Fertig('dezimal.ordnen', {
    merk: 'Vergleiche von links: erst die Ganzen, dann die Zehntel, dann die Hundertstel.',
    clip: [
      ['0,35 ist größer als 0,5. Stimmt das?', big('0,35 oder 0,5?')],
      ['Schau nach: 0,5 sind 5 Streifen. 0,35 sind 3 Streifen und 5 Kästchen.', hun(['0,5', 50], ['0,35', 35])],
      ['0,5 ist also größer. Die Zehntel entscheiden, nicht die Länge der Zahl.', big(['0,[5]', '0,[3]5'])],
      ['Trick: Häng eine 0 an. 5 Zehntel sind 50 Hundertstel, mehr als 35.', big(['0,5 = 0,5[0]', '0,50 > 0,35'])],
      ['Jetzt du: Welche Zahl ist größer, 0,7 oder 0,62?', big('0,7 oder 0,62?'), { frage: ['0,62', '0,7'], ok: 1 }],
      ['0,7! Das sind 7 Zehntel. 0,62 hat erst 6 Zehntel.', big(['0,[7]', '0,[6]2'])],
      ['Vergleiche von links. Die erste Stelle, die verschieden ist, entscheidet.', big(['erst Ganze', 'dann Zehntel', 'dann Hundertstel'])]
    ],
    zeig: [
      ['Wir ordnen 2,4 und 2,38 und 2,405 von klein nach groß.', big(['2,4', '2,38', '2,405'])],
      ['Mach alle gleich lang. Nullen ganz hinten nach dem Komma ändern nichts.', big(['2,4[00]', '2,38[0]', '2,405'])],
      ['Von links: Die Ganzen sind alle 2. Die Zehntel sind 4, 3 und 4. Also ist 2,38 am kleinsten.', big(['2,[4]00', '2,[3]80', '2,[4]05'])],
      ['2,400 und 2,405 sind bis zu den Hundertsteln gleich. Die Tausendstel entscheiden: 0 ist kleiner als 5.', big(['2,40[0]', '2,40[5]'])],
      ['Also: 2,38 < 2,4 < 2,405.', big('2,38 < 2,4 < 2,405')]
    ],
    anders: [
      ['Was ist größer, 2,4 oder 2,38? Denk an Meter: 2,4 m sind 240 cm. 2,38 m sind 238 cm.', tab(['2,4 m', '240 cm'], ['2,38 m', '238 cm'])],
      ['238 cm ist kürzer als 240 cm. Also ist 2,38 kleiner als 2,4.', big('238 < 240')],
      ['Auf dem Zahlenstrahl liegt 2,38 links von 2,4.', strahl(2.36, 2.42, 6, { 2.38: '2,38', 2.4: '2,4' })]
    ],
    gen: [
      (s, r) => {
        const g = s === 1 ? 0 : z(r, 1, 9); let a, b;
        do {
          if (s === 1) { a = z(r, 1, 9) / 10; b = dz(r, .11, .99, 2); }
          else if (s === 2) { const t = z(r, 1, 8); [a, b] = r() < .5 ? [g + t / 10, g + dz(r, .01, .09, 2)] : [g + t / 10, g + dz(r, t / 10 - .1 + .01, t / 10 + .19, 2)]; }
          else { const t = z(r, 1, 9); [a, b] = [g + dz(r, t / 10 + .01, t / 10 + .09, 2), g + dz(r, t / 10 + .001, t / 10 + .099, 3)]; }
          a = rund(a); b = rund(b);
        } while (a === b);
        const [x, y] = a > b ? [a, b] : [b, a], fang = +nachk(y) > +nachk(x), vor = r() < .5, L = Math.max(stellen(x), stellen(y)), X = x.toFixed(L).replace('.', ','), Y = y.toFixed(L).replace('.', ','), ui = [...X].findIndex((c, j) => c !== Y[j]), wo = ['Zehntel', 'Hundertstel', 'Tausendstel'][ui - X.indexOf(',') - 1];
        return wahl(r, `Welche Zahl ist größer: ${d6(vor ? a : b)} oder ${d6(vor ? b : a)}?`, d6(x), [[d6(y), fang ? 'regel' : 'stelle', fang ? `Du hast ${+nachk(y)} und ${+nachk(x)} verglichen. Schau zuerst auf die Stelle direkt nach dem Komma.` : 'Vergleiche Stelle für Stelle von links. Wo ist der erste Unterschied?'], ['beide gleich groß', 'stelle', 'Mach beide Zahlen gleich lang, mit Nullen am Ende. Dann vergleiche noch einmal.']], 'Häng Nullen an, bis beide Zahlen gleich lang sind. Vergleiche dann von links.', `Gleich lang gemacht: ${X} und ${Y}. Von links gelesen sind zuerst die ${wo} verschieden: ${X[ui]} ist mehr als ${Y[ui]}. Also ist ${d6(x)} größer.`, big([d6(vor ? a : b), d6(vor ? b : a)]));
      },
      (s, r) => {
        const st = [1, 1, 2][s - 1], p = 10 ** st, w = s === 1 ? 2 * z(r, 1, 2) : 1; let n; do n = s === 1 ? z(r, 1, 9 * p) : z(r, p, 9 * p); while (s > 1 ? n % 10 === 0 || n % 10 === 9 : n % 10 > 7); const a = rund(n / p), b = rund((n + w) / p), m = rund((a + b) / 2), T = x => x.toFixed(st).replace('.', ',');
        return zahl(`Welche Zahl liegt genau in der Mitte zwischen ${T(a)} und ${T(b)}?`, m, '', s === 1 ? 'Geh von beiden Seiten gleich viele Schritte zur Mitte.' : `Häng an beide Zahlen eine 0: ${T(a)}0 und ${T(b)}0. Was liegt in der Mitte?`, s === 1 ? `Die Mitte ist von beiden Zahlen gleich weit weg. Von ${T(a)} bis ${T(b)} sind es ${w} Zehntel. Die Hälfte davon: ${w / 2} Zehntel. ${T(a)} + ${d6(w / 20)} = ${d6(m)}.` : `${T(a)} = ${T(a)}0 und ${T(b)} = ${T(b)}0. Dazwischen liegen 10 kleine Schritte. Nach 5 Schritten bist du in der Mitte: ${d6(m)}.`, strahl(a, b, s === 1 ? w * 1 : 10, { [a]: T(a), [m]: '?', [b]: T(b) }), {
          fallen: fal([rund(a + w / p * 5), 'stelle', 'Das liegt nicht zwischen den beiden Zahlen. Der Schritt zur Mitte ist zehnmal zu groß geraten.'], [s > 1 ? rund(a + (b - a) / 20) : NaN, 'stelle', `Da ist eine 0 zu viel. Das liegt noch ganz nah an ${T(a)}.`], [rund(a + b), 'schritt', 'Das ist die Summe. Die Mitte ist die Hälfte davon.'])
        });
      },
      (s, r) => {
        const g = z(r, 0, 9), t = z(r, 2, 8), h = z(r, 1, 8); let l;
        if (s === 1) l = [g + t / 10 - .1 + h / 100, g + t / 10, g + t / 10 + .1];
        else if (s === 2) l = [g + h / 100, g + t / 10 - .1 + h / 100, g + t / 10, g + t / 10 + h / 100];
        else l = [g + t / 100, g + t / 10, g + t / 10 + h / 1000, g + t / 10 + h / 100];
        return { type: 'folge', q: `Ordne ${l.length === 3 ? 'die drei' : 'die vier'} Zahlen ab ${g} Ganzen. Tippe zuerst die kleinste an.`.replace(` ab ${g} Ganzen`, ''), items: l.map(x => d6(rund(x))), hint: 'Mach alle Zahlen mit Nullen gleich lang. Vergleiche dann von links.', why: `Mit Nullen am Ende sind alle gleich lang. Der Wert bleibt dabei gleich. Jetzt siehst du von links, welche Stelle zuerst kleiner ist: ${l.map(x => rund(x).toFixed(s === 3 ? 3 : 2).replace('.', ',')).join(' < ')}.` };
      }
    ]
  });

  Fertig('dezimal.bruch', {
    merk: 'Erweitere den Bruch, bis unten 10, 100 oder 1 000 steht. Dann schreib ihn mit Komma.',
    clip: [
      ['Wie schreibst du {1/4} mit Komma? 1,4 ist es nicht.', big('{1/4} = ?')],
      ['1,4 ist mehr als ein Ganzes. {1/4} ist weniger.', bars([1, 4])],
      ['Nach dem Komma stehen Zehntel und Hundertstel. Mach aus Vierteln Hundertstel.', big('{1/4} = {?/100}')],
      ['Nimm 100 Kästchen. Wie viele sind ein Viertel?', hun(['100 Kästchen', 0]), { frage: ['25', '14'], ok: 0 }],
      ['25, denn 100 : 4 = 25. Ein Viertel sind 25 Hundertstel.', hun(['25 Hundertstel', 25])],
      ['Gerechnet: Erweitere mit 25. Dann steht unten 100.', big('{1 · 25/4 · 25} = {25/100}')],
      ['25 Hundertstel schreibst du 0,25.', big('{1/4} = {25/100} = 0,25')],
      ['Zweites Beispiel: {2/5}. Hier reichen Zehntel: {4/10} = 0,4.', bars([2, 5], [4, 10])]
    ],
    zeig: [
      ['Wir schreiben {3/20} als Dezimalzahl. Dafür muss unten 10 oder 100 stehen.', big('{3/20} = {?/100}')],
      ['Durch Erweitern wird aus 20 keine 10. Aber 20 · 5 = 100. Also erweitern wir mit 5.', big('20 · [5] = 100')],
      ['Oben auch mal 5: 3 · 5 = 15. Der Bruch heißt jetzt {15/100}.', big('{3 · 5/20 · 5} = {15/100}')],
      ['15 Hundertstel: Die 5 steht an der zweiten Stelle nach dem Komma. Also 0,15.', hun(['15 Hundertstel = 0,15', 15])]
    ],
    anders: [
      ['Ein Bruch ist auch eine Teilaufgabe: {3/4} heißt 3 : 4.', big('{3/4} = 3 : 4')],
      ['Probier es mit Geld: Verteile 3 € gerecht auf 4 Kinder. 3 € sind 300 Cent.', model('300 ct', '?', '?', '?', '?')],
      ['300 ct : 4 = 75 ct. Jedes Kind bekommt 0,75 €.', model('3 €', '75 ct', '75 ct', '75 ct', '75 ct')],
      ['Also {3/4} = 0,75.', big('{3/4} = 0,75')]
    ],
    gen: [
      (s, r) => {
        const b = aus(r, [[10, 100, 2, 5, 10, 100], [4, 5, 20, 25, 50], [8, 20, 25, 40, 50, 200, 4]][s - 1]); let a; do a = z(r, 1, s === 3 && b < 20 ? 2 * b : b === 100 ? 39 : b - 1); while (ggt(a, b) > 1 || (s === 3 && a === 1 && b < 100));
        const x = a / b, Z = [10, 100, 1000].find(n => n % b === 0), k = Z / b, naiv = +`${a}.${b}`, naiv0 = +`0.${a}`, ZN = { 10: 'Zehntel', 100: 'Hundertstel', 1000: 'Tausendstel' }[Z];
        return zahl(`Schreibe ${bruch(a, b)} als Dezimalzahl.`, x, '', k === 1 ? `Wie viele Stellen nach dem Komma gehören zu ${b === 10 ? 'Zehnteln' : 'Hundertsteln'}?` : `Erweitere, bis unten ${tsd(Z)} steht. Womit musst du ${b} malnehmen?`, `${k === 1 ? `Unten steht ${Z}, das sind ${ZN}. ${ZN} gehen bis zur ${Z === 10 ? 'ersten' : 'zweiten'} Stelle nach dem Komma. ` : `Mit Komma schreibst du Zehntel, Hundertstel oder Tausendstel. Erweitere darum mit ${k}, dann steht unten ${tsd(Z)}: ${bruch(a, b)} = ${bruch(a * k, Z)}. `}${tsd(a * k)} ${ZN} schreibst du ${d6(x)}.`, b <= 10 && a <= b ? bars([a, b]) : big(bruch(a, b)), {
          fallen: fal([naiv, 'regel', 'Das Komma ersetzt nicht den Bruchstrich. Ist der Bruch größer oder kleiner als diese Zahl?'], [x * 10, 'stelle', 'Das ist zehnmal zu groß. Zähl die Stellen nach dem Komma.'], [x / 10, 'stelle', 'Das ist zehnmal zu klein. Zähl die Stellen nach dem Komma.'], ...(k > 1 ? [[naiv0, 'schritt', `Du hast die ${a} hinter das Komma geschrieben. Erweitere zuerst, bis unten ${tsd(Z)} steht.`], [a * k, 'schritt', `So viele ${ZN} sind es. Schreib sie jetzt noch mit Komma.`]] : []), [b / a, 'operation', 'Du hast andersherum geteilt: die untere Zahl durch die obere.']),
          schritte: k === 1 ? undefined : [[`Womit musst du ${b} malnehmen, um ${tsd(Z)} zu bekommen?`, k], [`Nimm oben auch mal ${k}. Rechne ${a} · ${k}.`, a * k], [`Schreibe ${bruch(a * k, Z)} mit Komma.`, x]]
        });
      },
      (s, r) => {
        if (s === 1) { const zt = r() < .5, a = z(r, 1, 9), n = zt ? a * 10 : z(r, 1, 98); return zahl(`Welcher Zähler fehlt? ${d6(n / 100)} = {?/100}`, n, '', 'Wie viele Kästchen von 100 sind das?', n % 10 === 0 ? `${d6(n / 100)} ${n === 10 ? 'ist' : 'sind'} ${n / 10} Zehntel. Ein Zehntel hat 10 Hundertstel. Das macht ${n} Hundertstel. Der Zähler ist also ${n}: ${bruch(n, 100)}.` : `Hundertstel gehen bis zur zweiten Stelle nach dem Komma. Lies bis dorthin: ${d6(n / 100)} ${n === 1 ? 'ist' : 'sind'} ${n} Hundertstel. Der Zähler ist also ${n}: ${bruch(n, 100)}.`, big(d6(n / 100)), { fallen: fal([n % 10 === 0 ? n / 10 : n * 10, 'stelle', n % 10 === 0 ? 'Das sind die Zehntel. Ein Zehntel hat 10 Hundertstel.' : 'Das ist zehnmal zu viel. Zähl die Stellen nach dem Komma.'], [n / 100, 'ablesen', 'Das ist die Zahl selbst. Gefragt ist, wie viele Hundertstel es sind.']) }); }
        const b = aus(r, s === 2 ? [2, 4, 5] : [20, 25, 50, 8]), a = z(r, 1, b - 1), x = a / b, Z = [10, 100, 1000].find(n => n % b === 0), k = Z / b, n = a * k;
        return zahl(`Welcher Zähler fehlt? ${d6(x)} = {?/${b}}`, a, '', `Schreibe ${d6(x)} zuerst als Bruch mit dem Nenner ${tsd(Z)}.`, `${d6(x)} sind ${n} ${{ 10: 'Zehntel', 100: 'Hundertstel', 1000: 'Tausendstel' }[Z]}: ${bruch(n, Z)}. Unten soll ${b} stehen. ${tsd(Z)} : ${k} = ${b}, also kürze mit ${k}. Oben: ${n} : ${k} = ${a}. Das ist ${bruch(a, b)}.`, big(`${d6(x)} = {?/${b}}`), {
          fallen: fal([n, 'schritt', `Das passt zum Nenner ${tsd(Z)}. Unten steht aber ${b}.`], [k, 'schritt', 'Damit kürzt du. Teile jetzt den Zähler.'], [+nachk(x), 'schritt', 'Das sind die Ziffern nach dem Komma. Unten steht hier aber eine andere Zahl.']),
          schritte: [[`${d6(x)} = {?/${Z}}. Welche Zahl steht oben?`, n], [`Aus ${tsd(Z)} wird ${b}. Durch welche Zahl teilst du?`, k], [`Teile auch oben: ${n} : ${k}.`, a]]
        });
      }
    ]
  });

  Fertig('dezimal.prozent', {
    merk: 'Prozent heißt „von hundert“: 37 % = 37 Hundertstel = 0,37.',
    clip: [
      ['Dein Akku zeigt 7 %. Wie viel ist das?', big('7 %')],
      ['Prozent heißt „von hundert“. Denk dir den vollen Akku als 100 Kästchen.', hun(['voll: 100 %', 100])],
      ['7 % sind 7 von 100 Kästchen. Das sind 7 Hundertstel.', hun(['7 %', 7])],
      ['Wie schreibst du 7 Hundertstel mit Komma?', big('7 % = {7/100} = ?'), { frage: ['0,07', '0,7'], ok: 0 }],
      ['0,07! Hundertstel stehen an der zweiten Stelle nach dem Komma.', big('7 % = 0,0[7]')],
      ['0,7 sind 7 Zehntel. Das wären 70 Kästchen, also 70 %.', hun(['0,07 = 7 %', 7], ['0,7 = 70 %', 70])],
      ['Genauso: {1/4} sind 25 von 100 Kästchen. Das sind 25 % oder 0,25.', hun(['25 % = 0,25', 25])]
    ],
    zeig: [
      ['Wie viel Prozent sind {3/5}?', bars([3, 5])],
      ['Prozent heißt „von hundert“. Also muss unten 100 stehen.', big('{3/5} = {?/100}')],
      ['5 · 20 = 100. Oben auch mal 20: 3 · 20 = 60.', big('{3 · 20/5 · 20} = {60/100}')],
      ['60 Hundertstel sind 60 %. Mit Komma: 0,60, kurz 0,6.', hun(['60 % = 0,6', 60])]
    ],
    anders: [
      ['3 von 5 Kindern mögen Pizza. Wie viel Prozent sind das?', tab(['Kinder', '5'], ['Pizza', '3'])],
      ['Prozent fragt: Wie viele wären es von 100? Bei 10 Kindern wären es 6, bei 50 Kindern 30.', tab(['Kinder', '5', '10', '50'], ['Pizza', '3', '6', '30'])],
      ['Bei 100 Kindern wären es 60. Das sind 60 %.', tab(['Kinder', '5', '10', '50', '100'], ['Pizza', '3', '6', '30', '60'])]
    ],
    gen: [
      (s, r) => {
        const x = s === 1 ? dz(r, .11, .99, 2) : s === 2 ? aus(r, [z(r, 1, 9) / 10, z(r, 1, 9) / 100]) : aus(r, [dz(r, .011, .099, 3), dz(r, .101, .989, 3), 1 + z(r, 1, 9) / 10, 1 + z(r, 1, 9) / 20]), p = rund(x * 100);
        return zahl(`Wie viel Prozent sind ${d6(x)}?`, p, '%', 'Wie viele Hundertstel sind das?', stellen(x) === 3 ? `Prozent heißt „von hundert“: Zähl die Hundertstel. ${d6(x)} sind ${Math.floor(p + 1e-9)} Hundertstel und ${Math.round(x * 1000) % 10} Tausendstel. Ein Tausendstel ist ein Zehntel vom Hundertstel. Zusammen ${d6(p)} Hundertstel, also ${d6(p)} %.` : `Prozent heißt „von hundert“. Zähl darum die Hundertstel: ${d6(x)}${stellen(x) === 1 ? ` = ${d6(x)}0` : ''} ${p === 1 ? 'ist' : 'sind'} ${d6(p)} Hundertstel. Also ${d6(p)} %.`, big(`${d6(x)} = ? %`), {
          fallen: fal([p / 10, 'stelle', s === 2 && x >= .1 ? 'Das sind die Zehntel. Ein Zehntel sind schon 10 %.' : 'Das ist zehnmal zu wenig. Zähl in Hundertsteln.'], [p * 10, 'stelle', 'Das ist zehnmal zu viel. Zähl in Hundertsteln.'], [x, 'begriff', 'Das ist noch die Dezimalzahl. Prozent zählt die Hundertstel.'])
        });
      },
      (s, r) => {
        const p = s === 1 ? z(r, 11, 98) : s === 2 ? aus(r, [z(r, 1, 9), 10 * z(r, 1, 9)]) : aus(r, [100 + z(r, 1, 98), z(r, 1, 9) + .5, z(r, 11, 98) + .5]), x = rund(p / 100);
        return zahl(`Schreibe ${d6(p)} % als Dezimalzahl.`, x, '', `${d6(p)} % heißt: ${d6(p)} von hundert.`, (p % 1 ? `${d6(p)} % sind ${d6(p)} von 100, also ${d6(p)} Hundertstel. Ein Hundertstel hat 10 Tausendstel. Das sind ${d6(p * 10)} Tausendstel: ${d6(x)}` : p > 100 ? `${p} % sind ${p} von 100, also ${p} Hundertstel. 100 Hundertstel davon sind 1 Ganzes. Übrig: ${p - 100} Hundertstel. Also ${x.toFixed(2).replace('.', ',')}` : `${p} % ${p === 1 ? 'ist' : 'sind'} ${p} von 100, also ${p} Hundertstel. Hundertstel gehen bis zur zweiten Stelle nach dem Komma: ${x.toFixed(2).replace('.', ',')}`) + `${p % 10 ? '' : `, kurz ${d6(x)}`}.`, big(`${d6(p)} %`), { fallen: fal([p / 10, 'stelle', 'Das ist zehnmal zu viel. Bei Prozent geht es um Hundertstel.'], [p / 1000, 'stelle', 'Das ist zehnmal zu wenig. Bei Prozent geht es um Hundertstel.'], [p, 'begriff', `${p === 1 ? 'Das wäre 1 Ganzes' : `Das wären ${d6(p)} Ganze`}. 100 % sind aber erst 1 Ganzes.`]) });
      },
      (s, r) => {
        const b = aus(r, [[2, 4, 10, 100, 5], [5, 20, 25, 50, 10], [8, 40, 20, 25, 50]][s - 1]); let a; do a = z(r, 1, s === 1 && b === 100 ? 60 : b - 1); while (ggt(a, b) > 1 || (s === 3 && a === 1)); const p = rund(a * 100 / b);
        return zahl(`Wie viel Prozent sind ${bruch(a, b)}?`, p, '%', b === 8 || b === 40 ? `Rechne 100 : ${b}. So viel Prozent ist ${bruch(1, b)}.` : b === 100 ? 'Prozent heißt „von hundert“. Was steht im Bruch unten?' : 'Erweitere den Bruch, bis unten 100 steht.', b === 8 || b === 40 ? `Das Ganze sind 100 %. Teil durch ${b}, dann hast du ${bruch(1, b)}. Das sind 100 % : ${b} = ${d6(100 / b)} %. ${bruch(a, b)} sind ${a}-mal so viel: ${a} · ${d6(100 / b)} % = ${d6(p)} %.` : b === 100 ? `Unten steht 100. ${bruch(a, b)} ${a === 1 ? 'ist' : 'sind'} also ${a} von hundert. Genau das heißt Prozent: ${p} %.` : `Prozent heißt „von hundert“. Darum muss unten 100 stehen. Erweitere mit ${100 / b}: ${bruch(a, b)} = ${bruch(p, 100)}. Das sind ${p} %.`, b <= 10 ? bars([a, b]) : big(bruch(a, b)), {
          fallen: fal([a, 'schritt', `${a} von ${b} ist nicht dasselbe wie ${a} von 100.`], [b, 'ablesen', 'Das ist der Nenner. Prozent fragt nach dem Teil von 100.'], [+`${a}${b}`, 'regel', 'Hier hast du die Ziffern aneinandergehängt. Rechne auf Hundertstel um.'], [a / b, 'schritt', 'Das ist die Dezimalzahl. Wie viele Hundertstel sind das?'], [100 / b, 'schritt', `Das ist erst ${bruch(1, b)}. Du brauchst ${a} davon.`]),
          schritte: b === 100 || a === 1 ? undefined : [[`Wie viel Prozent ist ${bruch(1, b)}? Rechne 100 : ${b}.`, rund(100 / b)], [`Davon brauchst du ${a}. Rechne ${a} · ${d6(100 / b)}.`, p]]
        });
      }
    ]
  });

  /** Typischer Fehler: Nachkommastellen wie ganze Zahlen für sich verrechnen (2,5 + 1,25 → 3,30) */
  const getrennt = (a, b, minus) => { const l = Math.max(stellen(a), stellen(b)), x = +nachk(a), y = +nachk(b), n = minus ? Math.abs(x - y) : x + y; return n < 10 ** l ? (minus ? Math.floor(a) - Math.floor(b) : Math.floor(a) + Math.floor(b)) + n / 10 ** l : NaN; };
  Fertig('dezimal.plusminus', {
    merk: 'Schreibe Komma unter Komma und fülle leere Stellen mit Nullen. Rechne dann von rechts.',
    clip: [
      ['2,5 + 1,25: Kommt da wirklich 3,30 heraus?', big('2,5 + 1,25 = ?')],
      ['Nein. Die 5 sind Zehntel, die 25 sind Hundertstel. Das passt nicht zusammen.', hun(['0,5', 50], ['0,25', 25])],
      ['Mach die Zahlen gleich lang. Was ist genauso viel wie 2,5?', big('2,5 = ?'), { frage: ['2,05', '2,50'], ok: 1 }],
      ['2,50! 5 Zehntel sind 50 Hundertstel. Die Null am Ende ändert nichts.', big('2,5 = 2,5[0]')],
      ['Schreib Komma unter Komma. Dann stehen gleiche Stellen untereinander.', tab(['', 'E', 'z', 'h'], ['', '2,', '5', '0'], ['+', '1,', '2', '5'])],
      ['Rechne von rechts, Stelle für Stelle: 3,75.', tab(['', 'E', 'z', 'h'], ['', '2,', '5', '0'], ['+', '1,', '2', '5'], ['=', '3,', '7', '5'])],
      ['Minus geht genauso: 2,50 − 1,25 = 1,25.', tab(['', 'E', 'z', 'h'], ['', '2,', '5', '0'], ['−', '1,', '2', '5'], ['=', '1,', '2', '5'])]
    ],
    zeig: [
      ['Wir rechnen 6,4 − 2,75. Mach zuerst beide gleich lang: 6,40. Schreib Komma unter Komma.', tab(['', 'E', 'z', 'h'], ['', '6,', '4', '0'], ['−', '2,', '7', '5'])],
      ['Hundertstel: 0 − 5 geht nicht. Hol dir 1 Zehntel, das sind 10 Hundertstel. 10 − 5 = 5.', tab(['', 'E', 'z', 'h'], ['', '6,', '3', '10'], ['−', '2,', '7', '5'], ['=', '', '', '5'])],
      ['Zehntel: Es sind noch 3. 3 − 7 geht nicht. Hol dir 1 Ganzes, das sind 10 Zehntel. 13 − 7 = 6.', tab(['', 'E', 'z', 'h'], ['', '5,', '13', '10'], ['−', '2,', '7', '5'], ['=', '', '6', '5'])],
      ['Ganze: Es sind noch 5. 5 − 2 = 3. Ergebnis: 3,65.', tab(['', 'E', 'z', 'h'], ['', '5,', '13', '10'], ['−', '2,', '7', '5'], ['=', '3,', '6', '5'])],
      ['Probe: 3,65 + 2,75 = 6,40. Das Ergebnis 3,65 stimmt.', big('3,65 + 2,75 = 6,40')]
    ],
    anders: [
      ['Rechne 6,40 − 2,75 wie Rückgeld: Fülle von 2,75 € bis 6,40 € auf.', strahl(2, 7, 10, { 2.75: '2,75', 6.4: '6,40' })],
      ['Von 2,75 € bis 3 € sind es 0,25 €.', strahl(2.5, 3.5, 4, { 2.75: '2,75', 3: '3,00' })],
      ['Von 3 € bis 6,40 € sind es 3,40 €.', reihe('3 €', '+ 3,40 €', '6,40 €')],
      ['Zusammen: 0,25 € + 3,40 € = 3,65 €. Also ist 6,40 − 2,75 = 3,65.', big('0,25 + 3,40 = 3,65')]
    ],
    gen: [
      (s, r) => {
        const minus = r() < .5; let a, b;
        do {
          if (s === 1) [a, b] = [dz(r, 1, 9.9, 1), dz(r, .2, 6.9, 1)];
          else if (s === 2) [a, b] = r() < .5 ? [dz(r, 2, 12, 1), dz(r, .5, 8, 2)] : [dz(r, 2, 12, 2), dz(r, .5, 8, 1)];
          else [a, b] = aus(r, [[z(r, 3, 20), dz(r, .5, 9, 2)], [dz(r, 5, 40, 1), dz(r, 1, 9, 3)], [dz(r, 10, 60, 2), dz(r, 3, 30, 1)]]);
        } while (minus && a - b < .3);
        const x = rund(minus ? a - b : a + b), op = minus ? '−' : '+', l = Math.max(stellen(a), stellen(b)), T = v => v.toFixed(l).replace('.', ',');
        const uebertrag = minus ? x + 1 : x - 1, mitUe = minus ? rund(a % 1, 6) < rund(b % 1, 6) : rund(a % 1 + b % 1, 6) >= 1;
        return zahl(`Wie viel ist ${d6(a)} ${op} ${d6(b)}?`, x, '', stellen(a) === stellen(b) ? 'Rechne von rechts: zuerst die Zehntel, dann die Ganzen.' : 'Mach beide Zahlen mit Nullen gleich lang. Schreibe dann Komma unter Komma.', `${stellen(a) === stellen(b) ? `Beide Zahlen enden bei den ${['', 'Zehntel', 'Hundertstel', 'Tausendstel'][l]}n. Zähl darum alles in ${['', 'Zehntel', 'Hundertstel', 'Tausendstel'][l]}n:` : `Mit Nullen sind beide gleich lang: ${T(a)} ${op} ${T(b)}. Jetzt stehen gleiche Stellen untereinander.`} ${tsd(Math.round(a * 10 ** l))} ${['', 'Zehntel', 'Hundertstel', 'Tausendstel'][l]} ${op} ${tsd(Math.round(b * 10 ** l))} ${['', 'Zehntel', 'Hundertstel', 'Tausendstel'][l]} = ${tsd(Math.round(x * 10 ** l))} ${['', 'Zehntel', 'Hundertstel', 'Tausendstel'][l]}. Also ${T(x)}${T(x) === d6(x) ? '' : `, kurz ${d6(x)}`}.`, big([T(a) === d6(a) || s > 1 ? d6(a) : T(a), `${op} ${d6(b)}`]), {
          fallen: fal(...(stellen(a) !== stellen(b) ? [[getrennt(a, b, minus), 'stelle', 'Du hast verschiedene Stellen verrechnet. Mach beide Zahlen gleich lang.']] : [[getrennt(a, b, minus), 'rechnen', 'Hier wurde bei den Zehnteln die kleinere Ziffer von der größeren abgezogen. Hol dir vorn ein Ganzes.']]), ...(mitUe ? [[uebertrag, 'rechnen', minus ? 'Du hast dir ein Ganzes geholt. Dann ist vorne eins weniger.' : 'Hinten ist ein Ganzes voll geworden. Es kommt vorne dazu.']] : []), [minus ? a + b : a - b, 'vorzeichen', `Schau auf das Rechenzeichen. Hier steht ein ${minus ? 'Minus' : 'Plus'}.`], [x * 10, 'stelle', 'Die Ziffern stimmen. Das Komma steht an der falschen Stelle.'])
        });
      },
      (s, r) => {
        const [a, b] = s === 1 ? [dz(r, 2, 8, 1), dz(r, .3, 1.8, 1)] : s === 2 ? [dz(r, 3, 9, 1), dz(r, .25, 2.5, 2)] : [z(r, 5, 12), dz(r, 1.05, 3.9, 2)], c = s === 3 ? dz(r, .2, .9, 1) : 0, x = rund(a - b - c);
        const [q, e] = aus(r, s === 3 ? [[`Ein Seil ist ${a} m lang. Du schneidest ${d6(b)} m ab und dann noch ${d6(c)} m. Wie lang ist der Rest?`, 'm'], [`Im Eimer sind ${a} Liter Wasser. Du gießt ${d6(b)} Liter aus, dann noch ${d6(c)} Liter. Wie viel bleibt?`, 'Liter']] : [[`Ein Seil ist ${d6(a)} m lang. Du schneidest ${d6(b)} m ab. Wie lang ist der Rest?`, 'm'], [`Im Eimer sind ${d6(a)} Liter Wasser. Du gießt ${d6(b)} Liter aus. Wie viel bleibt drin?`, 'Liter'], [`Der Rucksack wiegt ${d6(a)} kg. Du nimmst ${d6(b)} kg heraus. Wie schwer ist er dann?`, 'kg']]);
        return zahl(q, x, e, s === 3 ? 'Rechne zuerst aus, wie viel insgesamt wegkommt. Schreibe dabei Komma unter Komma.' : 'Es wird weniger. Schreibe Komma unter Komma.', s === 3 ? `Zuerst alles, was wegkommt: ${d6(b)} + ${d6(c)}0 = ${d6(b + c)}. Die Nullen machen die Zahlen gleich lang. Dann der Rest: ${a},00 − ${d6(b + c)} = ${d6(x)} ${e}.` : `Es wird weniger, also minus. ${stellen(a) === stellen(b) ? 'Schreib Komma unter Komma, dann stehen gleiche Stellen untereinander: ' : `Häng an ${d6(a)} eine 0 an, dann stehen gleiche Stellen untereinander: `}${a.toFixed(stellen(b)).replace('.', ',')} − ${d6(b)} = ${x.toFixed(stellen(b)).replace('.', ',')}${stellen(x) === stellen(b) ? '' : `, kurz ${d6(x)}`}. Übrig: ${d6(x)} ${e}.`, model(s === 3 ? `${a} ${e}` : `${d6(a)} ${e}`, d6(b), ...(c ? [d6(c)] : []), '?'), {
          fallen: fal(...(c ? [[a - b, 'schritt', 'Es kommt noch ein zweiter Teil weg.'], [b + c, 'ablesen', 'So viel ist weg. Gefragt ist, was bleibt.'], [a - b + c, 'vorzeichen', 'Auch der zweite Teil kommt weg, nicht dazu.']] : [[a + b, 'operation', 'Es wird weniger, nicht mehr. Welche Rechenart passt?'], [getrennt(a, b, true), 'stelle', stellen(a) === stellen(b) ? 'Du hast hinten die kleinere Ziffer von der größeren abgezogen. Hol dir lieber ein Ganzes.' : 'Mach beide Zahlen gleich lang und rechne Stelle für Stelle.'], [rund(a % 1) < rund(b % 1) ? x + 1 : NaN, 'rechnen', 'Hinten musstest du dir ein Ganzes holen. Vorne ist es dann eins weniger.']])),
          ...(c ? { schritte: [['Wie viel kommt insgesamt weg?', rund(b + c)], ['Wie viel bleibt übrig?', x]] } : {})
        });
      }
    ]
  });

  Fertig('dezimal.zehner', {
    merk: 'Zähl die Nullen: Mal rückt das Komma so viele Stellen nach rechts, geteilt nach links.',
    clip: [
      ['Mal 10 heißt: Null anhängen. Klappt das bei 3,5?', big('3,5 · 10 = ?')],
      ['3,50 ist genauso viel wie 3,5. Da ist nichts passiert.', big('3,50 = 3,5')],
      ['Mal 10 macht jede Ziffer zehnmal so viel wert: Aus 3 Einern werden 3 Zehner.', tab(['', 'Zehner', 'Einer', 'Zehntel'], ['3,5', '', '3', '5'], ['· 10', '3', '', ''])],
      ['Was wird aus den 5 Zehnteln?', big(['5 Zehntel · 10', '= …']), { frage: ['5 Einer', '5 Hundertstel'], ok: 0 }],
      ['5 Einer! Jede Ziffer rückt eine Stelle nach links: 35.', tab(['', 'Zehner', 'Einer', 'Zehntel'], ['3,5', '', '3', '5'], ['· 10', '3', '5', ''])],
      ['Kurz gesagt: Das Komma rückt eine Stelle nach rechts.', big(['3,5 · 10', '= 35'])],
      ['Mal 100 sind es zwei Stellen: 350. Zähl die Nullen.', big('3,5 · 1[00] = 350')],
      ['Geteilt durch 10 geht es zurück, nach links: 0,35.', big('3,5 : 1[0] = 0,35')]
    ],
    zeig: [
      ['Wir rechnen 4,7 : 100.', big('4,7 : 100')],
      ['100 hat zwei Nullen. Das Komma rückt zwei Stellen.', big('1[00]')],
      ['Beim Teilen wird die Zahl kleiner. Also rückt das Komma nach links: erst 0,47, dann 0,047.', big(['4,7', '0,47', '0,047'])],
      ['Links vom Komma und direkt dahinter fehlten Ziffern. Leere Stellen bekommen eine 0.', big('[0],[0]47')],
      ['4,7 : 100 = 0,047. Probe: 0,047 · 100 = 4,7.', big('4,7 : 100 = 0,047')]
    ],
    anders: [
      ['Ein Eis kostet 3,50 €. Was kosten 10 Eis?', model('10 Eis', '3,50 €', '3,50 €', '…')],
      ['Rechne Euro und Cent getrennt: 10 · 3 € = 30 €. Und 10 · 50 ct = 500 ct, das sind 5 €.', tab(['10 · 3 €', '30 €'], ['10 · 50 ct', '5 €'])],
      ['Zusammen 35 €. Aus 3,50 ist 35,0 geworden: Das Komma steht eine Stelle weiter rechts.', big(['3,50 € · 10', '= 35,00 €'])],
      ['Zurück: 35 € für 10 Eis heißt 3,50 € für eins. Beim Teilen rückt das Komma nach links.', big('35 € : 10 = 3,50 €')]
    ],
    gen: [
      (s, r) => {
        const mal = r() < .5, n = s === 1 ? 1 : s === 2 ? z(r, 1, 2) : z(r, mal ? 2 : 1, mal ? 3 : 2), k = 10 ** n, x = s === 1 ? dz(r, 1.1, 9.9, 1) : s === 2 ? dz(r, .5, 48, mal ? z(r, 1, 2) : 1) : dz(r, .03, 6, mal ? 2 : 1), y = rund(mal ? x * k : x / k), op = mal ? '·' : ':';
        return zahl(`Wie viel ist ${d6(x)} ${op} ${tsd(k)}?`, y, '', `${tsd(k)} hat ${n === 1 ? 'eine Null' : `${['', '', 'zwei', 'drei'][n]} Nullen`}. Wird die Zahl größer oder kleiner?`, `${mal ? 'Mal' : 'Geteilt durch'} ${tsd(k)} macht die Zahl ${mal ? 'größer' : 'kleiner'}. Das Komma rückt darum nach ${mal ? 'rechts' : 'links'}. ${tsd(k)} hat ${n === 1 ? 'eine Null' : `${['', '', 'zwei', 'drei'][n]} Nullen`}, also ${n === 1 ? 'eine Stelle' : `${['', '', 'zwei', 'drei'][n]} Stellen`}: Aus ${d6(x)} wird ${zs(y)}.${(mal ? stellen(x) < n : String(Math.floor(x)).length <= n) ? ' Leere Stellen bekommen eine 0.' : ''}`, big(`${d6(x)} ${op} ${tsd(k)}`), {
          fallen: fal([x, 'regel', mal ? 'Eine Null am Ende ändert nichts. Das Komma muss nach rechts rücken.' : 'Das ist noch dieselbe Zahl. Beim Teilen rückt das Komma nach links.'], [mal ? x / k : x * k, 'operation', `Das Komma ist in die falsche Richtung gerückt. Muss die Zahl größer oder kleiner werden?`], [mal ? y / 10 : y * 10, 'stelle', 'Das Komma muss noch eine Stelle weiter. Zähl die Nullen.'], [mal ? y * 10 : y / 10, 'stelle', 'Das Komma ist eine Stelle zu weit gerückt. Zähl die Nullen.'], [mal ? Math.floor(x) * k + rund(x % 1) : NaN, 'regel', 'Mal gilt für jede Ziffer. Auch die Ziffern nach dem Komma rücken mit.'])
        });
      },
      (s, r) => {
        const mal = r() < .5, n = z(r, 1, Math.min(3, s + 1)), k = 10 ** n, x = mal ? dz(r, .02, 9, z(r, 1, 2)) : dz(r, 2, 95, s === 1 ? 0 : n === 3 ? 0 : z(r, 0, 1)), y = rund(mal ? x * k : x / k), op = mal ? '·' : ':';
        return zahl(`Welche Zahl fehlt? ${d6(x)} ${op} ? = ${zs(y)}`, k, '', 'Um wie viele Stellen ist das Komma gerückt?', `Das Komma ist ${n === 1 ? 'eine Stelle' : `${['', '', 'zwei', 'drei'][n]} Stellen`} nach ${mal ? 'rechts' : 'links'} gerückt. Die Zahl ist ${mal ? 'größer' : 'kleiner'} geworden, also ${mal ? 'mal' : 'geteilt durch'} ${tsd(k)}, denn ${tsd(k)} hat ${n === 1 ? 'eine Null' : `${['', '', 'zwei', 'drei'][n]} Nullen`}.`, reihe(d6(x), `${op} ?`, zs(y)), { fallen: fal([k * 10, 'stelle', 'Das ist eine Null zu viel. Zähl noch einmal, wie weit das Komma gerückt ist.'], [k / 10, 'stelle', 'Das ist eine Null zu wenig. Zähl noch einmal, wie weit das Komma gerückt ist.'], [n, 'schritt', 'So viele Stellen sind es. Welche Zahl hat genauso viele Nullen?']) });
      }
    ]
  });

  Fertig('dezimal.mal', {
    merk: 'Rechne ohne Komma. Das Ergebnis hat so viele Stellen nach dem Komma wie beide Zahlen zusammen.',
    clip: [
      ['0,3 · 0,5: Kommt da 1,5 heraus?', big('0,3 · 0,5 = ?')],
      ['Das ganze Feld ist 1. Blau ist ein Rechteck: 0,3 breit und 0,5 hoch.', hun(['0,3 breit, 0,5 hoch', [3, 5]])],
      ['Seine Fläche ist 0,3 · 0,5. Das sind 15 Kästchen. Wie groß ist ein Kästchen?', hun(['3 · 5 = 15 Kästchen', [3, 5]]), { frage: ['ein Hundertstel', 'ein Zehntel'], ok: 0 }],
      ['Ein Hundertstel! Zehntel mal Zehntel sind Hundertstel: 0,15, nicht 1,5.', big(['15 Hundertstel', '= 0,15'])],
      ['Als Regel: Rechne erst ohne Komma. 3 · 5 = 15.', big('[3] · [5] = 15')],
      ['Zusammen haben beide Zahlen zwei Stellen nach dem Komma. Das Ergebnis auch.', big('0,[3] · 0,[5] = 0,[15]')],
      ['Genauso 4 · 0,6: 4 · 6 = 24. Eine Stelle, also 2,4.', big(['4 · 6 = 24', '4 · 0,[6] = 2,[4]'])]
    ],
    zeig: [
      ['Wir rechnen 2,4 · 1,3.', big('2,4 · 1,3')],
      ['Überschlag: 2 · 1 = 2. Beide Zahlen sind etwas größer. Also kommt mehr als 2 heraus.', big('mehr als 2')],
      ['Ohne Komma: 24 · 13. Das sind 24 · 10 = 240 und 24 · 3 = 72, zusammen 312.', big(['24 · 10 = 240', '24 · 3 = 72', '24 · 13 = 312'])],
      ['Jede Zahl hat eine Stelle nach dem Komma. Zusammen sind es zwei.', big('2,[4] · 1,[3]')],
      ['Zwei Stellen nach dem Komma: 3,12. Das passt zum Überschlag.', big('2,4 · 1,3 = 3,[12]')]
    ],
    anders: [
      ['Ein Heft ist 2,4 dm lang und 1,3 dm breit. Wie groß ist seine Fläche?', { k: 'figur', nogrid: true, poly: [[[[0, 0], [7.2, 0], [7.2, 3.9], [0, 3.9]]]], lab: [[3.6, 4.5, '2,4 dm'], [1.1, 1.9, '1,3 dm']] }],
      ['In Zentimetern gibt es kein Komma: 24 cm · 13 cm = 312 cm².', { k: 'figur', nogrid: true, poly: [[[[0, 0], [7.2, 0], [7.2, 3.9], [0, 3.9]]]], lab: [[3.6, 4.5, '24 cm'], [1.1, 1.9, '13 cm'], [4.4, 1.9, '312 cm²']] }],
      ['1 dm² hat 10 · 10 = 100 cm². Teile also durch 100: 312 cm² = 3,12 dm².', big('312 cm² = 3,12 dm²')],
      ['Zweimal mal 10 gerechnet, einmal durch 100 geteilt. Daher kommen die zwei Stellen.', big('2,4 · 1,3 = 3,12')]
    ],
    gen: [
      (s, r) => {
        let a, b; do [a, b] = s === 1 ? [dz(r, .2, 3.9, 1), z(r, 2, 9)] : s === 2 ? [dz(r, .2, .9, 1), aus(r, [dz(r, .2, .9, 1), dz(r, 1.1, 3, 1)])] : aus(r, [[dz(r, 1.1, 4.9, 1), dz(r, 1.1, 2.9, 1)], [dz(r, .11, .99, 2), dz(r, .2, .9, 1)], [dz(r, 1.05, 3.5, 2), dz(r, .2, .9, 1)]]); while (a === b);
        if (r() < .5) [a, b] = [b, a];
        const A = ohne(a), B = ohne(b), p = A * B, st = stellen(a) + stellen(b), x = rund(p / 10 ** st);
        return zahl(`Wie viel ist ${d6(a)} · ${d6(b)}?`, x, '', `Rechne zuerst ${A} · ${B}. Wo kommt dann das Komma hin?`, `Rechne ohne Komma: ${A} · ${B} = ${tsd(p)}. ${st === 1 ? 'Nur eine Zahl hat Zehntel' : `${['', 'Zehntel', 'Hundertstel'][stellen(a)]} mal ${['', 'Zehntel', 'Hundertstel'][stellen(b)]} heißt: ein Zehntel vom ${['', '', 'Zehntel', 'Hundertstel'][st]}. Das ist ein ${['', '', 'Hundertstel', 'Tausendstel'][st]}`}. ${st === 1 ? 'Darum sind es' : 'Also'} ${tsd(p)} ${['', 'Zehntel', 'Hundertstel', 'Tausendstel'][st]}, mit ${st === 1 ? 'einer Stelle' : `${['', '', 'zwei', 'drei'][st]} Stellen`} nach dem Komma: ${(p / 10 ** st).toFixed(st).replace('.', ',')}${p % 10 === 0 ? `, kurz ${d6(x)}` : ''}.`, big(`${d6(a)} · ${d6(b)}`), {
          fallen: fal([x * 10, 'stelle', 'Die Ziffern stimmen. Zähl die Stellen nach dem Komma bei beiden Zahlen zusammen.'], [x / 10, 'stelle', 'Die Ziffern stimmen. Es ist eine Stelle nach dem Komma zu viel.'], [p, 'schritt', 'So viel ist es ohne Komma. Setz jetzt noch das Komma.'], [a + b, 'operation', 'Da steht ein Malpunkt, kein Plus.']),
          schritte: [[`Rechne ohne Komma: ${A} · ${B}.`, p], ['Wie viele Stellen nach dem Komma haben beide Zahlen zusammen?', st], ['Setz das Komma. Wie heißt das Ergebnis?', x]]
        });
      },
      (s, r) => {
        const a = dz(r, ...[[2, 9.5], [2, 9.8], [11, 48]][s - 1], 1), b = dz(r, ...[[2, 6], [3, 9.8], [2, 9]][s - 1], s === 3 ? z(r, 1, 2) : 1), p = ohne(a) * ohne(b), st = stellen(a) + stellen(b), T = n => (p / 10 ** n).toFixed(n).replace('.', ','), u = Math.round(a), v = Math.round(b);
        return wahl(r, `${d6(a)} · ${d6(b)}: Ohne Komma kommt ${tsd(p)} heraus. Welches Ergebnis stimmt?`, T(st), [[T(st - 1), 'stelle', `Überschlag: ${u} · ${v} = ${u * v}. Das hier ist viel zu groß.`], [T(st + 1), 'stelle', `Überschlag: ${u} · ${v} = ${u * v}. Das hier ist viel zu klein.`]], 'Runde beide Zahlen auf Ganze und überschlage.', `Die Antworten unterscheiden sich nur darin, wo das Komma steht. Der Überschlag ${u} · ${v} = ${u * v} zeigt, wie groß das Ergebnis ist. In der Nähe liegt nur ${T(st)}.`, big(`${d6(a)} · ${d6(b)}`));
      }
    ]
  });

  Fertig('dezimal.geteilt', {
    merk: 'Verschiebe beide Kommas gleich weit, bis du durch eine ganze Zahl teilst.',
    clip: [
      ['Teilen macht kleiner? 6 : 0,5 ist mehr als 6!', big('6 : 0,5 = ?')],
      ['Du hast 6 Liter Saft und Flaschen für 0,5 Liter.', model('6 Liter', '0,5', '0,5', '0,5', '…')],
      ['Wie viele Flaschen werden voll?', model('1 Liter', '0,5', '0,5'), { frage: ['3', '12'], ok: 1 }],
      ['12! Jeder Liter füllt 2 Flaschen. 3 wäre 6 : 2.', big('6 · 2 = 12')],
      ['Zum Rechnen zähl in Zehnteln: 6 sind 60 Zehntel, 0,5 sind 5 Zehntel.', big(['6,0 : 0,5', '= 60 : 5'])],
      ['60 : 5 = 12. Du hast beide Kommas eine Stelle nach rechts verschoben.', big(['6,0 : 0,5', '= 60 : 5 = 12'])],
      ['Neue Aufgabe: 7,2 : 3. Die 3 ist eine ganze Zahl. Das Komma bleibt.', big('7,2 : 3 = ?')],
      ['72 Zehntel durch 3 sind 24 Zehntel. Also 2,4.', big(['72 : 3 = 24', '7,2 : 3 = 2,4'])]
    ],
    zeig: [
      ['Wir rechnen 4,56 : 0,6.', big('4,56 : 0,6')],
      ['Hinten soll eine ganze Zahl stehen. Verschiebe beide Kommas eine Stelle nach rechts.', big(['4,56 : 0,6', '= 45,6 : 6'])],
      ['Teile wie gewohnt. Zuerst die Ganzen: 45 : 6 = 7, Rest 3.', big(['45,6 : 6 = 7…', 'Rest 3'])],
      ['Jetzt kommt das Komma, auch im Ergebnis. Rest 3 sind 30 Zehntel. Mit der 6 sind es 36: 36 : 6 = 6.', big('45,6 : 6 = 7,[6]')],
      ['Ergebnis 7,6. Überschlag zur Probe: 8 · 0,6 = 4,8. Das liegt nah bei 4,56.', big('4,56 : 0,6 = 7,6')]
    ],
    anders: [
      ['Rechne 7,20 : 0,30 mit Geld. Frag: Wie oft passen 30 Cent in 7,20 €?', big('7,20 € : 0,30 €')],
      ['In 3 € passen sie 10-mal. In 6 € passen sie 20-mal.', tab(['3 €', '10-mal'], ['6 €', '20-mal'])],
      ['Es fehlen noch 1,20 €. Das sind 4-mal 30 Cent.', tab(['6 €', '20-mal'], ['1,20 €', '4-mal'])],
      ['Zusammen passen sie 20 + 4 = 24-mal hinein. Also 7,20 : 0,30 = 24.', big('7,20 : 0,30 = 24')]
    ],
    gen: [
      (s, r) => {
        let q, b, a; do {
          if (s === 1) { b = z(r, 2, 9); q = dz(r, .3, 4.9, 1); }
          else if (s === 2) { b = z(r, 2, 9) / 10; q = r() < .5 ? z(r, 2, 30) : dz(r, 1.1, 9.9, 1); }
          else { b = aus(r, [dz(r, .02, .15, 2), dz(r, 1.1, 2.5, 1), z(r, 11, 15) / 10]); q = b < .2 ? z(r, 4, 60) : dz(r, 1.1, 9, 1); }
          a = rund(q * b);
        } while (stellen(a) > (s === 1 ? 1 : 2) || (s === 1 && stellen(a) < 1) || q === 1);
        const n = stellen(b), k = 10 ** n, w = ['', 'eine Stelle', 'zwei Stellen'][n];
        return zahl(`Wie viel ist ${d6(a)} : ${d6(b)}?`, q, '', n ? `Verschiebe beide Kommas ${w} nach rechts. Dann teilst du durch eine ganze Zahl.` : `${d6(a)} sind ${ohne(a)} Zehntel. Teile sie durch ${b}.`, n ? `Nimm beide Zahlen mal ${k}: Das Komma rückt bei beiden ${w} nach rechts. Die zweite Zahl ist dann ganz. Sie passt noch genauso oft in die erste: ${d6(a * k)} : ${d6(b * k)} = ${d6(q)}.` : `Die ${b} ist schon ganz, das Komma bleibt. Rechne in Zehnteln: ${ohne(a)} Zehntel geteilt durch ${b} = ${rund(ohne(a) / b)} Zehntel. Zehntel haben eine Stelle nach dem Komma: ${d6(q)}.`, big(`${d6(a)} : ${d6(b)}`), {
          fallen: fal([q * 10, 'stelle', n ? 'Das ist zehnmal zu viel. Hast du beide Kommas gleich weit verschoben?' : 'Du hast Zehntel geteilt. Dann sind es auch im Ergebnis Zehntel. Wo steht das Komma?'], [q / 10, 'stelle', n ? 'Das ist zehnmal zu wenig. Hast du beide Kommas gleich weit verschoben?' : 'Das ist zehnmal zu wenig. Überschlage einmal.'], ...(n === 2 ? [[q / 100, 'stelle', 'Das Komma bei der ersten Zahl ist stehen geblieben. Verschiebe beide.']] : []), [a * b, 'operation', 'Du hast malgenommen. Hier wird geteilt.']),
          schritte: n ? [[`Verschiebe bei ${d6(b)} das Komma. Welche ganze Zahl entsteht?`, rund(b * k)], [`Verschiebe bei ${d6(a)} genauso weit. Was steht jetzt da?`, rund(a * k)], [`Rechne ${d6(a * k)} : ${d6(b * k)}.`, q]] : [[`${d6(a)} sind ${ohne(a)} Zehntel. Rechne ${ohne(a)} : ${b}.`, rund(ohne(a) / b)], [`Das Ergebnis sind Zehntel. Wie viel ist also ${d6(a)} : ${b}?`, q]]
        });
      },
      (s, r) => {
        const b = s === 1 ? aus(r, [.5, .2]) : s === 2 ? aus(r, [.3, .4, .2, .6]) : aus(r, [.25, .15, 1.2, .75]), n = z(r, ...[[4, 10], [6, 20], [6, 24]][s - 1]), a = rund(n * b), k = 10 ** stellen(b);
        const [q, e] = aus(r, [[`Du hast ${d6(a)} Liter Saft. In eine Flasche passen ${d6(b)} Liter. Wie viele Flaschen werden voll?`, 'Flaschen'], [`Ein Seil ist ${d6(a)} m lang. Du schneidest Stücke von ${d6(b)} m ab. Wie viele Stücke sind das?`, 'Stücke'], [`Du füllst ${d6(a)} kg Nüsse in Tüten mit je ${d6(b)} kg. Wie viele Tüten werden voll?`, 'Tüten']]);
        return zahl(q, n, e, `Wie oft passen ${d6(b)} in ${d6(a)}?`, `Du suchst, wie oft ${d6(b)} hineinpasst. Das ist geteilt. Mal ${k} bei beiden Zahlen ändert das nicht, aber die zweite ist dann ganz: ${d6(a * k)} : ${d6(b * k)} = ${n}. Es sind ${n} ${e}.`, model(d6(a), d6(b), d6(b), d6(b), '…'), {
          fallen: fal([a * b, 'operation', 'Du hast malgenommen. Frag: Wie oft passt es hinein?'], [n * 10, 'stelle', 'Das ist zehnmal zu viel. Verschiebe beide Kommas gleich weit.'], [n / 10, 'stelle', 'Das ist zehnmal zu wenig. Verschiebe beide Kommas gleich weit.'], [a - b, 'operation', 'Du hast einmal abgezogen. Gefragt ist, wie oft es passt.']),
          schritte: [[`Verschiebe bei ${d6(b)} das Komma, bis eine ganze Zahl dasteht.`, rund(b * k)], [`Verschiebe bei ${d6(a)} genauso weit.`, rund(a * k)], [`Rechne ${d6(a * k)} : ${d6(b * k)}.`, n]]
        });
      }
    ]
  });

  Fertig('dezimal.runden', {
    merk: 'Schau auf die Ziffer rechts neben der Rundungsstelle: bis 4 runter, ab 5 hoch.',
    clip: [
      ['2,349 auf Zehntel runden: 2,3 oder 2,4?', big('2,349 ≈ ?')],
      ['Runden heißt: Geh zum näheren Nachbarn. Hier sind das 2,3 und 2,4.', strahl(2.3, 2.4, 10, { 2.3: '2,3', 2.4: '2,4' })],
      ['Die Mitte ist 2,35. Liegt 2,349 davor oder dahinter?', strahl(2.3, 2.4, 10, { 2.3: '2,3', 2.35: '2,35', 2.4: '2,4' }), { frage: ['davor', 'dahinter'], ok: 0 }],
      ['Davor, denn 2,349 ist kleiner als 2,350. Also ist 2,3 näher.', big('2,349 < 2,350')],
      ['Das zeigt dir schon die Ziffer rechts neben den Zehnteln: die 4.', big('2,3[4]9')],
      ['Bis 4 geht es runter, ab 5 hoch. Die 9 dahinter ändert nichts: 2,3.', big('2,349 ≈ 2,3')],
      ['Neue Zahl: 2,96. Die 6 sagt hoch. Nach 2,9 kommt 3,0.', big('2,9[6] ≈ 3,0')]
    ],
    zeig: [
      ['Wir runden 4,738 auf Hundertstel.', big('4,738')],
      ['Die Hundertstel sind die zweite Stelle nach dem Komma: die 3. Die Nachbarn sind 4,73 und 4,74.', big('4,7[3]8')],
      ['Rechts daneben steht eine 8. Ab 5 geht es hoch.', big('4,73[8]')],
      ['Aus der 3 wird eine 4. Alles dahinter fällt weg: 4,738 ≈ 4,74.', big('4,738 ≈ 4,74')]
    ],
    anders: [
      ['Runde 4,738 auf Hundertstel. Stell dir vor, das ist eine Weite beim Weitsprung: 4,738 m.', big('4,738 m')],
      ['Hundertstel Meter sind Zentimeter. 4,738 m sind 473,8 cm, zwischen 473 cm und 474 cm.', strahl(473, 474, 10, { 473.8: '473,8' })],
      ['Näher ist 474 cm. Gerundet sind es also 4,74 m.', big('474 cm = 4,74 m')]
    ],
    gen: [
      (s, r) => {
        const st = s === 1 ? 1 : s === 2 ? aus(r, [0, 1, 2]) : aus(r, [1, 2, 2]), vor = s === 3 && r() < .4, p = 10 ** st;
        const x = vor ? rund(z(r, 1, 30) + (st === 1 ? .9 : z(r, 0, 9) / 10 + .09) + z(r, 5, 9) / p / 10) : dz(r, 1, s === 1 ? 9.9 : 40, st + (s === 1 ? 1 : z(r, 1, 2)));
        const u = rund(Math.floor(rund(x * p, 6)) / p), o = rund(u + 1 / p), zi = Math.floor(rund((x * p) % 1, 6) * 10 + 1e-9), a = zi >= 5 ? o : u, name = ['Ganze', 'Zehntel', 'Hundertstel'][st], ort = ['Einern', 'Zehnteln', 'Hundertsteln'][st], mitte = zi === 5 && rund(x * p * 10, 6) % 1 === 0, T = v => v.toFixed(st).replace('.', ',');
        return zahl(`Runde ${d6(x)} auf ${name}.`, a, '', zi === 5 && rund(x * p * 10, 6) % 1 === 0 ? `Die Zahl liegt genau in der Mitte zwischen ${T(u)} und ${T(o)}. Was gilt bei einer 5?` : `Liegt die Zahl näher an ${T(u)} oder an ${T(o)}?`, mitte ? `${d6(x)} liegt genau in der Mitte zwischen ${T(u)} und ${T(o)}. Dafür ist festgelegt: Bei einer 5 geht es hoch. Also ${T(a)}.` : `Die Nachbarn sind ${T(u)} und ${T(o)}. Rechts neben den ${ort} steht eine ${zi}. ${zi >= 5 ? 'Ab 5 geht es hoch, denn die Zahl liegt hinter der Mitte' : 'Bis 4 geht es runter, denn die Zahl liegt vor der Mitte'}. Also ${T(a)}.`, strahl(u, o, 10, { [u]: T(u), [rund(u + .5 / p)]: 'Mitte', [o]: T(o) }), {
          show: T(a), fallen: fal([a === u ? o : u, 'regel', zi >= 5 ? `Rechts neben den ${ort} steht eine ${zi}. Ab 5 geht es hoch.` : `Rechts neben den ${ort} steht eine ${zi}. Bis 4 geht es runter.`], ...(st ? [[Math.round(x * p / 10) / (p / 10), 'stelle', `Das ist eine Stelle zu grob. Gesucht sind ${name}.`]] : []), [Math.round(rund(x * p * 10, 6)) / (p * 10), 'stelle', `Das ist noch zu genau. Gesucht sind ${name}.`]),
          schritte: [[`Welche Ziffer steht direkt rechts neben den ${ort}?`, zi], ['Wie heißt also die gerundete Zahl?', a]]
        });
      },
      (s, r) => {
        const st = s === 1 ? 1 : aus(r, [1, 2]), p = 10 ** st, a = z(r, p + 1, 9 * p) / p, T = a.toFixed(st).replace('.', ','), hoch = r() < .5, e = 1 / p, f = v => d6(rund(v)), R = v => rund(v).toFixed(st).replace('.', ',');
        const gut = hoch ? a - e / 10 * z(r, 1, 5) : a + e / 10 * z(r, 1, 4), zu1 = a + e / 10 * z(r, 5, 9), zu2 = a - e / 10 * z(r, 6, 9);
        return wahl(r, `Welche Zahl ergibt ${T}, wenn du auf ${st === 1 ? 'Zehntel' : 'Hundertstel'} rundest?`, f(gut), [[f(zu1), 'regel', `Hinten steht eine ${f(zu1).at(-1)}. Ab 5 geht es hoch. Diese Zahl ergibt ${R(a + e)}.`], [f(zu2), 'regel', `Hinten steht eine ${f(zu2).at(-1)}. Bis 4 geht es runter. Diese Zahl ergibt ${R(a - e)}.`]], 'Runde jede Zahl. Schau auf die letzte Ziffer.', `In ${f(gut)} steht rechts neben den ${st === 1 ? 'Zehnteln' : 'Hundertsteln'} eine ${f(gut).at(-1)}. ${hoch ? 'Ab 5 geht es hoch' : 'Bis 4 geht es runter'}: Das ergibt ${T}. Die anderen beiden Zahlen ergeben ${R(a + e)} und ${R(a - e)}.`, big(`? ≈ ${T}`));
      }
    ]
  });

  Fertig('dezimal.einheiten', {
    merk: 'Zur kleineren Einheit: mal 10, 100 oder 1 000. Zur größeren Einheit: geteilt.',
    clip: [
      ['Der Schulweg ist 1,5 km lang. Wie viele Meter sind das?', big('1,5 km = ? m')],
      ['Ein Kilometer hat 1 000 Meter.', big('1 km = 1 000 m')],
      ['1,5 km sind ein ganzer und ein halber Kilometer: 1 000 m und 500 m.', model('1,5 km', '1 000 m', '500 m')],
      ['Zusammen 1 500 m. Das ist 1,5 · 1 000: Das Komma rückt 3 Stellen nach rechts.', big(['1,5 · 1 [000]', '= 1 500'])],
      ['Jetzt du: 1 kg hat 1 000 g. Wie viele Gramm sind 2,4 kg?', big('2,4 kg = ? g'), { frage: ['240 g', '2 400 g'], ok: 1 }],
      ['2 400 g! Gramm sind kleiner, also brauchst du mehr davon: mal 1 000.', big(['2,4 · 1 [000]', '= 2 400'])],
      ['Zur größeren Einheit teilst du: 350 g sind 350 : 1 000 = 0,35 kg.', big(['350 : 1 000 = 0,35', '350 g = 0,35 kg'])]
    ],
    zeig: [
      ['Wie viele Zentimeter sind 3,08 m?', big('3,08 m = ? cm')],
      ['1 m hat 100 cm. Zentimeter sind kleiner, also brauchst du mehr davon.', big('1 m = 100 cm')],
      ['Mal 100: Das Komma rückt zwei Stellen nach rechts.', big(['3,08 · 1[00]', '= 308'])],
      ['3,08 m sind 308 cm. Probe: 3 m sind 300 cm, dazu kommen 8 cm.', big('3,08 m = 308 cm')]
    ],
    anders: [
      ['Jede Stelle hat ihre eigene Einheit. Schreibe 3,08 m in eine Tabelle: m, dm, cm.', tab(['m', 'dm', 'cm'], ['3', '0', '8'])],
      ['Lies bis zur Spalte cm, ohne Komma: 308 cm.', big('3,08 m = 308 cm')],
      ['Ein Zimmer ist etwa 3 m lang. Das sind 300 cm. Dazu passt 308 cm.', big('3 m = 300 cm')],
      ['Diese Umrechnungszahlen brauchst du immer wieder.', tab(['1 km', '1 000 m'], ['1 m', '100 cm'], ['1 cm', '10 mm'], ['1 t', '1 000 kg'], ['1 kg', '1 000 g'])]
    ],
    gen: [
      (s, r) => {
        const [g, k, f] = aus(r, [[['m', 'cm', 100], ['cm', 'mm', 10], ['km', 'm', 1000], ['kg', 'g', 1000]], [['m', 'cm', 100], ['km', 'm', 1000], ['kg', 'g', 1000], ['t', 'kg', 1000], ['dm', 'cm', 10]], [['m', 'mm', 1000], ['m', 'dm', 10], ['km', 'm', 1000], ['kg', 'g', 1000], ['t', 'kg', 1000], ['m', 'cm', 100]]][s - 1]);
        const x = s === 1 ? dz(r, 1.1, 9.9, 1) : s === 2 ? aus(r, [dz(r, 1, 9.9, 2), z(r, 1, 9) + z(r, 1, 9) / 100]) : aus(r, [z(r, 1, 9) / 100, dz(r, .1, .99, 2), z(r, 1, 9) + z(r, 1, 9) / (f === 1000 ? 1000 : 100)]), y = rund(x * f), n = String(f).length - 1;
        return zahl(`Wie viele ${k} sind ${d6(x)} ${g}?`, y, k, `Wie viele ${k} hat 1 ${g}?`, `1 ${g} hat ${tsd(f)} ${k}. Die Einheit ${k} ist kleiner, also brauchst du mehr davon: mal ${tsd(f)}. Das Komma rückt ${['', 'eine Stelle', 'zwei Stellen', 'drei Stellen'][n]} nach rechts: ${d6(x)} · ${tsd(f)} = ${zs(y)} ${k}.`, big(`${d6(x)} ${g} = ? ${k}`), {
          fallen: fal([y / 10, 'einheit', `Das ist zehnmal zu wenig. Wie viele ${k} hat 1 ${g}?`], [y * 10, 'einheit', `Das ist zehnmal zu viel. Wie viele ${k} hat 1 ${g}?`], [rund(x / f), 'operation', `${k} ist die kleinere Einheit. Du brauchst also mehr davon.`], [Math.floor(x) * f + +nachk(x), 'stelle', 'Hinter dem Komma stehen Zehntel und Hundertstel, keine fertigen kleinen Einheiten.']),
          schritte: [[`Wie viele ${k} hat 1 ${g}?`, f], [`Rechne ${d6(x)} · ${tsd(f)}.`, y]]
        });
      },
      (s, r) => {
        const [g, k, f] = aus(r, [[['m', 'cm', 100], ['cm', 'mm', 10], ['km', 'm', 1000]], [['kg', 'g', 1000], ['m', 'cm', 100], ['km', 'm', 1000], ['t', 'kg', 1000]], [['kg', 'g', 1000], ['m', 'mm', 1000], ['km', 'm', 1000], ['m', 'cm', 100]]][s - 1]);
        const x = s === 1 ? z(r, 11, 99) * f / 10 : s === 2 ? z(r, 11, 98) * f / 100 : f === 100 ? z(r, 2, 9) : z(r, 5, 95), y = rund(x / f);
        return zahl(`Wie viele ${g} sind ${tsd(x)} ${k}?`, y, g, `${g} ist die größere Einheit. Wird die Zahl größer oder kleiner?`, `${tsd(f)} ${k} sind 1 ${g}. Die Einheit ${g} ist größer, also brauchst du weniger davon: geteilt durch ${tsd(f)}. Das Komma rückt ${['', 'eine Stelle', 'zwei Stellen', 'drei Stellen'][String(f).length - 1]} nach links: ${tsd(x)} : ${tsd(f)} = ${d6(y)} ${g}.`, big(`${tsd(x)} ${k} = ? ${g}`), {
          fallen: fal([y * 10, 'einheit', `Das ist zehnmal zu viel. Wie viele ${k} hat 1 ${g}?`], [y / 10, 'einheit', `Das ist zehnmal zu wenig. Wie viele ${k} hat 1 ${g}?`], [x * f, 'operation', `${g} ist die größere Einheit. Du brauchst also weniger davon.`]),
          schritte: [[`Wie viele ${k} hat 1 ${g}?`, f], [`Rechne ${tsd(x)} : ${tsd(f)}.`, y]]
        });
      }
    ]
  });

  const uhr = m => { const t = (m + 1440) % 1440; return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; };
  Fertig('dezimal.zeit', {
    merk: 'Eine Stunde hat 60 Minuten. Geh in Schritten bis zur vollen Stunde.',
    clip: [
      ['Der Film dauert 1,5 Stunden. Sind das 150 Minuten?', big('1,5 h = ? min')],
      ['Nein. Eine Stunde hat 60 Minuten, keine 100.', model('1 h = 60 min', '30 min', '30 min')],
      ['0,5 Stunden sind eine halbe Stunde. Wie viele Minuten sind das?', big('0,5 h = ? min'), { frage: ['30 Minuten', '50 Minuten'], ok: 0 }],
      ['30 Minuten, die Hälfte von 60. Der Film dauert also 90 Minuten.', model('1,5 h = 90 min', '60 min', '30 min')],
      ['Er beginnt um 18:45. Wann endet er? Geh bis zur vollen Stunde: 15 Minuten.', reihe('18:45', '+ 15 min', '19:00')],
      ['Von 90 Minuten bleiben 75: eine Stunde und noch 15 Minuten.', reihe('19:00', '+ 60 min', '20:00', '+ 15 min', '20:15')],
      ['Schluss ist um 20:15. Eine Stunde ist schon nach 60 Minuten voll.', reihe('18:45', '+ 90 min', '20:15')]
    ],
    zeig: [
      ['Der Zug fährt um 9:35 los und ist um 11:10 da. Wie lange dauert das?', reihe('9:35', '→', '11:10')],
      ['Bis zur vollen Stunde: von 9:35 bis 10:00 sind es 25 Minuten.', reihe('9:35', '+ 25 min', '10:00')],
      ['Von 10:00 bis 11:00 sind es 60 Minuten.', reihe('10:00', '+ 60 min', '11:00')],
      ['Dann noch 10 Minuten bis 11:10.', reihe('11:00', '+ 10 min', '11:10')],
      ['25 + 60 + 10 = 95 Minuten. Das ist 1 Stunde und 35 Minuten.', big(['25 + 60 + 10', '= 95 min'])]
    ],
    anders: [
      ['Wie lange dauert es von 9:35 bis 11:10? Rechne zu weit: Bis 11:35 sind es genau 2 Stunden.', reihe('9:35', '+ 2 h', '11:35')],
      ['11:10 ist 25 Minuten früher als 11:35.', reihe('11:35', '− 25 min', '11:10')],
      ['2 Stunden sind 120 Minuten. 120 − 25 = 95 Minuten.', big('120 − 25 = 95')]
    ],
    gen: [
      (s, r) => {
        let a, d; do { d = s === 1 ? 5 * z(r, 4, 11) : s === 2 ? 5 * z(r, 13, 27) : z(r, 130, 290); a = 60 * z(r, 7, 18) + (s === 3 ? z(r, 1, 59) : 5 * z(r, 1, 11)); } while (a % 60 === 0 || Math.floor((a + d) / 60) === Math.floor(a / 60) || (a + d) % 60 === 0 || (a % 60) <= (a + d) % 60);
        const e = a + d, vor = 60 - a % 60, h = Math.floor(e / 60) - Math.floor(a / 60) - 1, rest = e % 60, w = aus(r, [['Der Zug fährt um', 'Uhr ab und kommt um', 'Uhr an. Wie viele Minuten dauert die Fahrt?'], ['Ihr geht um', 'Uhr los und seid um', 'Uhr zurück. Wie viele Minuten wart ihr weg?'], ...(d <= 180 ? [['Ein Film beginnt um', 'Uhr und endet um', 'Uhr. Wie viele Minuten dauert er?']] : [])]);
        return zahl(`${w[0]} ${uhr(a)} ${w[1]} ${uhr(e)} ${w[2]}`, d, 'min', 'Geh zuerst bis zur nächsten vollen Stunde.', `Eine Stunde hat 60 min. Geh darum in Schritten über die vollen Stunden: bis ${uhr(a + vor)} sind es ${vor} min${h ? `, bis ${uhr(e - rest)} noch ${h * 60} min` : ''}, bis ${uhr(e)} noch ${rest} min. Zusammen ${d} min.`, reihe(uhr(a), '→', uhr(e)), {
          fallen: fal([(Math.floor(e / 60) * 100 + e % 60) - (Math.floor(a / 60) * 100 + a % 60), 'einheit', 'Du hast mit 100 Minuten pro Stunde gerechnet. Eine Stunde hat 60.'], [d + 60, 'rechnen', 'Das ist eine Stunde zu viel. Zähl die vollen Stunden noch einmal.'], [d - 60, 'rechnen', 'Das ist eine Stunde zu wenig. Zähl die vollen Stunden noch einmal.'], [vor + h * 60, 'schritt', 'Die Minuten nach der letzten vollen Stunde fehlen noch.']),
          schritte: [[`Wie viele Minuten sind es von ${uhr(a)} bis ${uhr(a + vor)}?`, vor], ...(h ? [[`Wie viele Minuten sind es von ${uhr(a + vor)} bis ${uhr(e - rest)}?`, h * 60]] : []), [`Wie viele Minuten kommen bis ${uhr(e)} noch dazu?`, rest], ['Wie viele Minuten sind es zusammen?', d]]
        });
      },
      (s, r) => {
        const g = z(r, 1, s === 1 ? 5 : 2 + s), t = s === 1 ? .5 : s === 2 ? aus(r, [.25, .75, .5]) : z(r, 1, 9) / 10, x = g + t, y = rund(x * 60);
        return zahl(`Wie viele Minuten sind ${d6(x)} Stunden?`, y, 'min', `Rechne die ganzen Stunden und ${d6(t)} Stunden getrennt aus. ${t === .5 ? '0,5 Stunden sind eine halbe Stunde.' : t === .25 || t === .75 ? '0,25 Stunden sind eine Viertelstunde.' : '0,1 Stunden sind ein Zehntel von 60 Minuten.'}`, `Jede Stunde hat 60 min, nicht 100. Die ganzen Stunden: ${g} · 60 = ${g * 60} min. ${d6(t)} Stunden sind ${t === .5 ? 'die Hälfte von 60 min, also 30 min' : t === .25 ? 'ein Viertel von 60 min, also 15 min' : t === .75 ? 'drei Viertel von 60 min, also 45 min' : Math.round(t * 10) === 1 ? 'ein Zehntel von 60 min, also 6 min' : `${Math.round(t * 10)} Zehntel von 60 min, also ${Math.round(t * 10)} · 6 = ${rund(t * 60)} min`}. Zusammen ${y} min.`, big(`${d6(x)} h = ? min`), {
          fallen: fal([g * 60 + +nachk(x), 'einheit', `${d6(t)} Stunden sind nicht ${+nachk(x) === 1 ? '1 Minute' : `${+nachk(x)} Minuten`}. Welcher Teil einer Stunde ist das?`], [x * 100, 'einheit', 'Eine Stunde hat 60 Minuten, nicht 100.'], [g * 60, 'schritt', `Das sind die ganzen Stunden. ${d6(t)} Stunden fehlen noch.`], [g * 60 + t * 100, 'einheit', 'Der Teil nach dem Komma ist ein Teil von 60 Minuten, nicht von 100.']),
          schritte: [[`Wie viele Minuten sind ${g} ${g === 1 ? 'ganze Stunde' : 'ganze Stunden'}?`, g * 60], [`Wie viele Minuten sind ${d6(t)} Stunden?`, rund(t * 60)], ['Wie viele Minuten sind es zusammen?', y]]
        });
      },
      (s, r) => {
        let a, d; do { d = s === 1 ? 5 * z(r, 5, 11) : s === 2 ? 5 * z(r, 13, 23) : z(r, 95, 170); a = 60 * z(r, 8, 20) + (s === 3 ? z(r, 11, 59) : 5 * z(r, 3, 11)); } while (a % 60 + d % 60 < 60 || (a + d) % 60 === 0 || d % 60 === 0);
        const e = a + d, m = a % 60 + d % 60, w = aus(r, ['Das Training beginnt um', 'Der Film beginnt um', 'Der Bus fährt los um']), hf = Math.floor(a / 60) + Math.floor(d / 60), falsch = `${hf}:${String(m % 100).padStart(2, '0')}`;
        const f = m < 100 ? [falsch, 'einheit', 'Eine Stunde ist schon nach 60 Minuten voll. So eine Uhrzeit gibt es nicht.'] : [`${hf + 1}:${String(m - 100).padStart(2, '0')}`, 'einheit', 'Du hast erst bei 100 Minuten weitergezählt. Eine Stunde hat 60.'];
        return wahl(r, `${w} ${uhr(a)} und ${w.startsWith('Der Bus') ? 'ist' : 'dauert'} ${d} Minuten${w.startsWith('Der Bus') ? ' unterwegs' : ''}. Wann ist ${w.startsWith('Der Bus') ? 'er am Ziel' : 'Schluss'}?`, uhr(e), [f, [uhr(e - 60), 'rechnen', 'Die Minuten stimmen. Es ist aber noch eine Stunde voll geworden.']], 'Geh zuerst bis zur nächsten vollen Stunde. Wie viele Minuten bleiben dann noch?', `Eine Stunde ist nach 60 min voll. Geh darum zuerst bis zur vollen Stunde: Bis ${uhr(a + 60 - a % 60)} sind es ${60 - a % 60} min. Es bleiben ${d - 60 + a % 60} min${d - 60 + a % 60 >= 60 ? `, das sind ${d + a % 60 < 180 ? '1 Stunde' : `${Math.floor((d - 60 + a % 60) / 60)} Stunden`} und ${(d + a % 60) % 60} min` : ''}. ${w.startsWith('Der Bus') ? 'Er ist' : 'Schluss ist'} um ${uhr(e)}${w.startsWith('Der Bus') ? ' da' : ''}.`, reihe(uhr(a), `+ ${d} min`, '?'));
      }
    ]
  });

  Fertig('dezimal.sach', {
    merk: 'Überschlage zuerst. Dann rechne genau, einen Schritt nach dem anderen.',
    clip: [
      ['Du hast 10 € dabei. Reicht das? Und was bleibt übrig?', tab(['3 Hefte', 'je 1,20 €'], ['1 Block', '2,80 €'])],
      ['Erst überschlagen: Ein Heft kostet rund einen Euro, der Block rund 3 €.', tab(['3 Hefte', 'je etwa 1 €'], ['1 Block', 'etwa 3 €'])],
      ['3 · 1 € + 3 € sind etwa 6 €. Das reicht. Jetzt genau.', big(['3 · 1 € + 3 €', '= 6 €'])],
      ['„Je 1,20 €“ gilt für jedes Heft. Was kosten die 3 Hefte zusammen?', model('? €', '1,20 €', '1,20 €', '1,20 €'), { frage: ['1,20 €', '3,60 €'], ok: 1 }],
      ['3,60 €, denn der Preis kommt dreimal vor: 3 · 1,20 €.', model('3,60 €', '1,20 €', '1,20 €', '1,20 €')],
      ['Dazu der Block: 3,60 € + 2,80 € = 6,40 €.', big('3,60 + 2,80 = 6,40')],
      ['Von 10 € bleiben 3,60 €. Die 6,40 € passen zum Überschlag.', big('10 − 6,40 = 3,60')]
    ],
    zeig: [
      ['Ein Brett ist 2 m lang. Du sägst 3 Stücke von je 45 cm ab. Wie viele Meter bleiben übrig?', model('2 m', '45 cm', '45 cm', '45 cm', 'Rest')],
      ['Erst gleiche Einheiten: 45 cm sind 0,45 m.', big('45 cm = 0,45 m')],
      ['Überschlag: 3 Stücke von etwa 0,5 m sind 1,5 m. Es bleibt etwa ein halber Meter.', big(['3 · 0,5 = 1,5', '2 − 1,5 = 0,5'])],
      ['Genau: 3 · 45 = 135, mit zwei Stellen nach dem Komma 1,35. Abgesägt werden also 1,35 m.', model('1,35 m', '0,45 m', '0,45 m', '0,45 m')],
      ['Rest: 2 m − 1,35 m = 0,65 m. Das passt zum Überschlag.', big('2,00 − 1,35 = 0,65')]
    ],
    anders: [
      ['1 kg Äpfel kostet 2,40 €. Du kaufst 1,5 kg und zahlst mit 10 €. Wie viel bekommst du zurück?', model('1,5 kg', '1 kg', '0,5 kg')],
      ['Rechne ohne Malnehmen: 1 kg kostet 2,40 €. Ein halbes Kilo kostet die Hälfte, 1,20 €.', tab(['1 kg', '2,40 €'], ['0,5 kg', '1,20 €'])],
      ['Zusammen kosten die Äpfel 2,40 € + 1,20 € = 3,60 €.', model('3,60 €', '2,40 €', '1,20 €')],
      ['Rückgeld auffüllen: 40 ct bis 4 €, dann 6 € bis 10 €. Du bekommst 6,40 € zurück.', reihe('3,60 €', '+ 0,40 €', '4 €', '+ 6 €', '10 €')]
    ],
    gen: [
      (s, r) => {
        const [dinge, u, o] = aus(r, [['Brezeln', 8, 15], ['Hefte', 7, 18], ['Eiskugeln', 12, 18], ['Stifte', 9, 24], ['Müsliriegel', 6, 13]]), n = z(r, ...[[2, 5], [3, 6], [3, 8]][s - 1]), p = s === 1 ? z(r, u, o) / 10 : rund(z(r, 2 * u, 2 * o) / 20), t = rund(n * p);
        if (s === 1) return zahl(`${n} ${dinge} kosten je ${eur(p)}. Wie viel bezahlst du?`, t, '€', 'Jedes Stück kostet gleich viel. Rechne Euro und Cent getrennt, wenn es hilft.', `Der Preis kommt ${['', '', 'zweimal', 'dreimal', 'viermal', 'fünfmal'][n]} vor. Darum rechnest du mal: ${n} · ${eur(p)} = ${eur(t)}.`, model('? €', ...Array(Math.min(n, 3)).fill(eur(p)), ...(n > 3 ? ['…'] : [])), { show: geld(t), fallen: fal([n + p, 'operation', 'Der Preis kommt mehrmals vor. Welche Rechenart passt dazu?'], [t * 10, 'stelle', 'Das ist zehnmal zu viel. Schau auf das Komma.'], [t / 10, 'stelle', 'Das ist zehnmal zu wenig. Schau auf das Komma.'], [rund(n * Math.floor(p) + p % 1), 'schritt', 'Auch die Cent kommen bei jedem Stück dazu.']) });
        const q2 = s === 3 ? rund(z(r, 21, 79) / 20) : 0, sum = rund(t + q2), S = [5, 10, 20, 50].find(x => x > sum + .2);
        return zahl(s === 3 ? `Du kaufst ${n} ${dinge} zu je ${eur(p)} und eine Zeitschrift für ${eur(q2)}. Du zahlst mit ${S} €. Wie viel Rückgeld bekommst du?` : `Du kaufst ${n} ${dinge} zu je ${eur(p)} und zahlst mit ${S} €. Wie viel Rückgeld bekommst du?`, S - sum, '€', 'Rechne zuerst aus, was alles zusammen kostet.', `Zuerst der Preis für alle ${dinge}: ${n} · ${eur(p)} = ${eur(t)}.${s === 3 ? ` Mit der Zeitschrift sind es ${eur(sum)}.` : ''} Rückgeld ist, was von deinem Geld übrig bleibt: ${S} € − ${eur(sum)} = ${eur(S - sum)}.`, tab([`${n} ${dinge}`, `je ${eur(p)}`], ...(s === 3 ? [['Zeitschrift', eur(q2)]] : []), ['bezahlt mit', `${S} €`]), {
          show: geld(S - sum), fallen: fal([sum, 'schritt', 'So viel kostet es. Gefragt ist, was du zurückbekommst.'], [S - p - q2, 'ablesen', `Der Preis gilt für ein Stück. Du kaufst ${n}.`], ...(s === 3 ? [[S - t, 'schritt', 'Die Zeitschrift fehlt noch.']] : []), [S - sum + 1, 'rechnen', 'Das ist genau 1 € zu viel. Rechne das Rückgeld noch einmal nach.']),
          schritte: [[`Was kosten ${n} ${dinge} zusammen?`, t], ...(s === 3 ? [['Und mit der Zeitschrift?', sum]] : []), [`Wie viel bleibt von ${S} €?`, rund(S - sum)]]
        });
      },
      (s, r) => {
        const n = z(r, 2, 2 + s), c = s === 1 ? z(r, 2, 5) / 10 : z(r, 5, 17) / 20, weg = rund(n * c), L = rund(Math.ceil((weg + .2) * 2) / 2 + (s === 1 ? 0 : z(r, 0, 3) / 10)), x = rund(L - weg), cm = s === 3, st = cm ? `${rund(c * 100)} cm` : `${d6(c)} m`;
        const q = aus(r, [`Ein Brett ist ${d6(L)} m lang. Du sägst ${n} Stücke von je ${st} ab. Wie viele Meter bleiben übrig?`, `Eine Schnur ist ${d6(L)} m lang. Du schneidest ${n} Stücke von je ${st} ab. Wie viele Meter bleiben übrig?`]);
        return zahl(q, x, 'm', cm ? 'Rechne zuerst alles in Meter um.' : 'Wie viel wird insgesamt abgeschnitten?', `${cm ? `Erst gleiche Einheiten: ${st} = ${d6(c)} m. Dann` : 'Zuerst'} alles, was wegkommt: ${n} · ${d6(c)} m = ${d6(weg)} m. Das ziehst du von der ganzen Länge ab: ${d6(L)} m − ${d6(weg)} m = ${d6(x)} m.`, model(`${d6(L)} m`, ...Array(Math.min(n, 3)).fill(cm ? st : d6(c)), ...(n > 3 ? ['…'] : []), 'Rest'), {
          fallen: fal([weg, 'schritt', 'So viel wird abgeschnitten. Gefragt ist der Rest.'], [L - c, 'ablesen', `Es sind ${n} Stücke, nicht nur eins.`], ...(cm ? [[L * 100 - weg * 100, 'einheit', 'Das sind Zentimeter. Gefragt sind Meter.']] : [])),
          schritte: [...(cm ? [[`Wie viele Meter sind ${st}?`, c]] : []), ['Wie viele Meter werden zusammen abgeschnitten?', weg], ['Wie viele Meter bleiben übrig?', x]]
        });
      }
    ]
  });

  // ================= Daten =================
  const und = v => v.length < 2 ? `${v[0]}` : `${v.slice(0, -1).join(', ')} und ${v.at(-1)}`, plusK = v => v.map(d6).join(' + ');
  /** Höchstens zwei Stellen hinter dem Komma, sonst als Denkfehler unbrauchbar */
  const glatt = x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-6 ? x : NaN;
  const torte = (...list) => ({ k: 'torte', list: list.map(([n, v], i) => [n, v, ['blau', 'gelb', 'pink', 'green'][i]]) });
  const achse = (a, b) => ({ k: 'axis', vals: [a, b], base: 90 }), striche = (...rows) => ({ k: 'strich', rows });
  const ZAHLWORT = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs'];
  /** n verschiedene ganze Zahlen aus [u, o] */
  const versch = (r, n, u, o) => { const v = []; while (v.length < n) { const x = z(r, u, o); if (!v.includes(x)) v.push(x); } return v; };
  /** n Werte aus [u, o] mit dem Mittelwert m, nicht alle gleich */
  const mitMittel = (r, n, m, u, o) => { let v, x; do { v = Array.from({ length: n - 1 }, () => z(r, u, o)); x = rund(n * m) - summe(v); } while (x < u || x > o || v.every(y => y === v[0])); return mische(r, [...v, x]); };

  Fertig('daten.saeulen', {
    merk: 'Lies zuerst, was gezählt wird. Dann geh von der Säule zur Zahl.',
    clip: [
      ['Was essen die Kinder am liebsten?', saeulen(['Pizza', 'Nudeln', 'Suppe'], [9, 6, 2])],
      ['Das ist ein Säulendiagramm. Unter jeder Säule steht, was gewählt wurde.', saeulen(['Pizza', 'Nudeln', 'Suppe'], [9, 6, 2])],
      ['Oben steht, wie viele Kinder es sind. Pizza: 9 Kinder.', saeulen(['Pizza'], [9])],
      ['Wie viele Kinder mehr wählen Pizza als Suppe?', saeulen(['Pizza', 'Suppe'], [9, 2]), { frage: ['9', '7'], ok: 1 }],
      ['7! „Wie viele mehr“ fragt nach dem Unterschied.', big('9 − 2 = 7')],
      ['Alle Kinder zusammen? Dann rechnest du die Zahlen aller Säulen zusammen.', big('9 + 6 + 2 = 17')]
    ],
    zeig: [
      ['So kommen Kinder zur Schule. Unten steht womit, oben steht wie viele.', saeulen(['Bus', 'Rad', 'Auto'], [8, 5, 3])],
      ['Such die Säule für das Rad. Oben steht 5. Also kommen 5 Kinder mit dem Rad.', saeulen(['Rad'], [5])],
      ['Wie viele mehr nehmen den Bus als das Auto? Das ist der Unterschied.', big('8 − 3 = 5')],
      ['Wie viele Kinder sind es insgesamt? Rechne die Zahlen aller Säulen zusammen.', big('8 + 5 + 3 = 16')]
    ],
    anders: [
      ['Jedes Kind macht einen Strich. Eine Säule ist eine Strichliste, die aufrecht steht.', striche(['Bus', 8], ['Rad', 5], ['Auto', 3])],
      ['Leg Bus und Auto nebeneinander. Was beim Bus übersteht, ist der Unterschied.', saeulen(['Bus', 'Auto'], [8, 3])],
      ['5 Striche stehen über. Es sind 5 Kinder mehr.', striche(['mehr', 5])]
    ],
    gen: [
      (s, r) => {
        const c = aus(r, [
          { t: 'So kommen die Kinder einer Klasse zur Schule.', e: 'Kinder', l: ['Bus', 'Rad', 'Zu Fuß', 'Auto'], wo: ['mit dem Bus', 'mit dem Rad', 'zu Fuß', 'mit dem Auto'], v: 'kommen' },
          { t: 'So viele Bücher wurden ausgeliehen.', e: 'Bücher', l: ['Mo', 'Di', 'Mi', 'Do'], wo: ['am Montag', 'am Dienstag', 'am Mittwoch', 'am Donnerstag'], v: 'waren es' },
          { t: 'Jedes Kind wählt genau eine AG.', e: 'Kinder', l: ['Fußball', 'Tanzen', 'Judo', 'Chor'], wo: ['beim Fußball', 'beim Tanzen', 'beim Judo', 'im Chor'], v: 'sind' }
        ]), n = s === 1 ? 3 : 4, v = versch(r, n, 2, s === 1 ? 9 : 12), sum = summe(v), l = c.l.slice(0, n), pic = saeulen(l, v);
        if (s === 1) {
          let [i, j] = mische(r, [0, 1, 2]); if (v[i] < v[j]) [i, j] = [j, i]; if (v[i] - v[j] < 2) v[j]--;
          return zahl(`${c.t} Wie viele ${c.e} mehr ${c.v} ${c.wo[i]} als ${c.wo[j]}?`, v[i] - v[j], c.e, 'Lies beide Säulen ab. Wie groß ist der Unterschied?', `„Wie viele mehr“ fragt nach dem Unterschied. Lies beide Säulen ab: ${l[i]} ${v[i]}, ${l[j]} ${v[j]}. Zieh die kleinere Zahl ab: ${v[i]} − ${v[j]} = ${v[i] - v[j]}. Es sind ${v[i] - v[j]} ${c.e} mehr.`, pic, { fallen: fal([v[i], 'schritt', `Das ist die Säule ${l[i]}. Gefragt ist, wie viele es mehr sind.`], [v[i] + v[j], 'operation', '„Wie viele mehr“ fragt nach dem Unterschied, nicht nach allen zusammen.']), schritte: [[`Welche Zahl steht über „${l[i]}“?`, v[i]], [`Welche Zahl steht über „${l[j]}“?`, v[j]], ['Wie groß ist der Unterschied?', v[i] - v[j]]] });
        }
        const i = z(r, 0, n - 1), rest = sum - v[i], w = v.filter((_, k) => k !== i);
        if (s === 3) return zahl(`${c.t} Zusammen sind es ${sum} ${c.e}. Eine Säule fehlt noch. Welche Zahl gehört dorthin?`, v[i], c.e, 'Zähl zuerst die Säulen zusammen, die du ablesen kannst.', `Alle Säulen zusammen sind ${sum}. Die drei Säulen, die du siehst, sind zusammen ${plusK(w)} = ${rest}. Der Rest gehört zur fehlenden Säule: ${sum} − ${rest} = ${v[i]} ${c.e}.`, saeulen(l, v.map((x, k) => k === i ? null : x)), { fallen: fal([rest, 'schritt', 'So viele sind in den anderen Säulen. Wie viele fehlen noch bis zu allen?'], [Math.max(...w), 'ablesen', 'Die gestrichelte Säule zeigt keine echte Höhe. Du musst die Zahl ausrechnen.']), schritte: [['Wie viele sind es in den anderen drei Säulen zusammen?', rest], [`Wie viele fehlen noch bis ${sum}?`, v[i]]] });
        return r() < .5
          ? zahl(`${c.t} Wie viele ${c.e} sind es insgesamt?`, sum, c.e, 'Jede Säule zählt mit.', `„Insgesamt“ fragt nach allen zusammen. Zähl darum die Zahlen aller vier Säulen zusammen: ${plusK(v)} = ${sum} ${c.e}.`, pic, { fallen: fal([Math.max(...v), 'ablesen', 'Das ist die höchste Säule. Gefragt sind alle zusammen.'], [sum - v.at(-1), 'schritt', 'Eine Säule fehlt noch. Es sind vier.'], [n, 'ablesen', 'Das ist die Anzahl der Säulen. Zähl zusammen, was oben an den Säulen steht.']) })
          : zahl(`${c.t} Wie viele ${c.e} ${c.e === 'Bücher' ? `wurden nicht ${c.wo[i]} ausgeliehen` : `${c.v} nicht ${c.wo[i]}`}?`, rest, c.e, 'Welche Säulen gehören dazu und welche nicht?', `„Nicht ${c.wo[i]}“ meint alle anderen Säulen. Lass die Säule ${l[i]} weg und zähl den Rest zusammen: ${plusK(w)} = ${rest} ${c.e}.`, pic, { fallen: fal([v[i], 'ablesen', `Das ist genau die Säule ${l[i]}. Gefragt sind alle anderen.`], [sum, 'schritt', `Das sind alle. Die Säule ${l[i]} gehört nicht dazu.`]) });
      },
      (s, r) => {
        const v = versch(r, 4, 2, 9), pic = saeulen(['0', '1', '2', '3'], v), t = 'Unten steht die Zahl der Geschwister, oben die Zahl der Kinder.';
        if (s === 1) { const k = z(r, 0, 3); return zahl(`${t} Wie viele Kinder haben genau ${k} ${k === 1 ? 'Geschwisterkind' : 'Geschwister'}?`, v[k], 'Kinder', `Such unten die ${k}. Welche Zahl steht oben an dieser Säule?`, `Unten steht, wie viele Geschwister gemeint sind. Oben steht, wie viele Kinder so viele haben. Über der ${k} steht ${v[k]}: Es sind ${v[k]} Kinder.`, pic, { fallen: fal([k, 'ablesen', 'Unten stehen die Geschwister. Gefragt sind die Kinder, die stehen oben.'], ...(v.indexOf(k) >= 0 ? [[v.indexOf(k), 'ablesen', `Du hast die ${k} oben gesucht. Such sie unten bei den Geschwistern.`]] : [])) }); }
        if (s === 2) {
          const [w, ks] = aus(r, [['mindestens 2 Geschwister', [2, 3]], ['mindestens 1 Geschwisterkind', [1, 2, 3]], ['höchstens 1 Geschwisterkind', [0, 1]], ['höchstens 2 Geschwister', [0, 1, 2]]]), a = summe(ks.map(k => v[k])), g = w.startsWith('mind') ? ks[0] : ks.at(-1);
          return zahl(`${t} Wie viele Kinder haben ${w}?`, a, 'Kinder', w.startsWith('mind') ? `Mindestens ${g} heißt: ${g} oder mehr.` : `Höchstens ${g} heißt: ${g} oder weniger.`, `Bei „${w.startsWith('mind') ? 'mindestens' : 'höchstens'} ${g}“ zählt die ${g} selbst mit und jede ${w.startsWith('mind') ? 'größere' : 'kleinere'} Zahl. Das sind die Säulen ${und(ks)}. Zusammen: ${plusK(ks.map(k => v[k]))} = ${a} Kinder.`, pic, { fallen: fal([v[g], 'begriff', `Das sind die Kinder mit genau ${g}. Es zählen noch andere Säulen mit.`], [a - v[g], 'begriff', `Die Säule ${g} gehört auch dazu.`], [summe(v) - a, 'begriff', 'Das sind genau die anderen Kinder. Lies das Wort vor der Zahl noch einmal.']) });
        }
        const a = v[1] + 2 * v[2] + 3 * v[3];
        return zahl(`${t} Wie viele Geschwister haben alle Kinder zusammen?`, a, 'Geschwister', `In der Säule 2 sind ${v[2]} Kinder. Jedes davon hat 2 Geschwister.`, `Jede Säule steht für mehrere Kinder. Nimm darum Kinder mal Geschwister: ${v[1]} · 1 + ${v[2]} · 2 + ${v[3]} · 3 = ${v[1]} + ${2 * v[2]} + ${3 * v[3]} = ${a}. Die Säule 0 bringt keine Geschwister dazu.`, pic, { fallen: fal([summe(v), 'begriff', 'So viele Kinder sind es. Gefragt sind die Geschwister.'], [v[1] + v[2] + v[3], 'schritt', 'So viele Kinder haben Geschwister. Manche haben 2 oder 3.'], [6, 'ablesen', 'Du hast die Zahlen unten zusammengezählt. Jede Säule steht für mehrere Kinder.']), schritte: [[`${v[2]} Kinder haben je 2 Geschwister. Wie viele sind das?`, 2 * v[2]], [`${v[3]} Kinder haben je 3 Geschwister. Wie viele sind das?`, 3 * v[3]], [`Dazu kommen ${v[1]} Kinder mit je 1. Wie viele Geschwister sind es zusammen?`, a]] });
      }
    ]
  });

  Fertig('daten.kreis', {
    merk: 'Der ganze Kreis sind alle, also 100 %. Der halbe Kreis sind 50 %, ein Viertel sind 25 %.',
    clip: [
      ['Welche AG wählen die Kinder? Ein Kreisdiagramm zeigt es.', torte(['Fußball', 50], ['Tanzen', 25], ['Judo', 25])],
      ['Der ganze Kreis steht für alle Kinder. Das sind 100 %.', torte(['alle', 99.99])],
      ['Fußball füllt den halben Kreis. Das sind 50 %.', torte(['Fußball', 50], ['', 50])],
      ['Tanzen füllt ein Viertel. Wie viel Prozent sind das?', torte(['', 50], ['Tanzen', 25], ['', 25]), { frage: ['25 %', '4 %'], ok: 0 }],
      ['25 %! Vier Viertel geben zusammen 100 %.', big('4 · 25 % = 100 %')],
      ['Sind es 80 Kinder, dann tanzt ein Viertel davon: 80 : 4 = 20 Kinder.', big('80 : 4 = 20')],
      ['Je größer das Stück, desto größer der Anteil. Alle Stücke zusammen sind 100 %.', torte(['50 %', 50], ['25 %', 25], ['25 %', 25])]
    ],
    zeig: [
      ['Der ganze Kreis steht für 40 Kinder. Wie viele wählen Fußball, Tanzen und Judo?', torte(['Fußball', 50], ['Tanzen', 25], ['Judo', 25])],
      ['Fußball ist ein halber Kreis. Die Hälfte von 40 sind 20 Kinder.', big('40 : 2 = 20')],
      ['Tanzen hat eine Ecke wie ein Blatt Papier. Das ist ein Viertel: 40 : 4 = 10 Kinder.', big('40 : 4 = 10')],
      ['Judo ist auch ein Viertel, also 10 Kinder. Probe: 20 + 10 + 10 = 40.', big('20 + 10 + 10 = 40')]
    ],
    anders: [
      ['Roll den Kreis zu einem Streifen aus. Der ganze Streifen sind 100 %, also alle 40 Kinder.', bars([4, 4])],
      ['Die Hälfte vom Streifen sind 50 %, also 20 Kinder. Ein Viertel sind 25 %, also 10 Kinder.', bars([2, 4], [1, 4])],
      ['Ein Zehntel vom Streifen sind 10 %. Bei 40 Kindern sind das 4 Kinder.', bars([1, 10])]
    ],
    gen: [
      (s, r) => {
        const [A, B, D] = mische(r, ['Fußball', 'Tanzen', 'Judo', 'Turnen', 'Tennis']);
        if (s === 1) {
          const N = 4 * z(r, 3, 12), half = r() < .4, w = half ? N / 2 : N / 4, pic = half ? torte([A, 50], [B, 30], [D, 20]) : torte([B, 45], [A, 25], [D, 30]);
          return zahl(`Der ganze Kreis steht für ${N} Kinder. ${A} ist genau ${half ? 'der halbe Kreis' : 'ein Viertel vom Kreis'}. Wie viele Kinder sind das?`, w, 'Kinder', half ? 'Der halbe Kreis ist die Hälfte von allen Kindern.' : 'Vier Viertel sind der ganze Kreis. Durch welche Zahl teilst du also?', `Der ganze Kreis sind alle ${N} Kinder. ${half ? 'Der halbe Kreis passt zweimal' : 'Ein Viertel passt viermal'} hinein. Teil darum durch ${half ? 2 : 4}: ${N} : ${half ? 2 : 4} = ${w} Kinder.`, pic, { fallen: fal([half ? 50 : 25, 'einheit', 'Das sind die Prozent. Gefragt ist die Anzahl der Kinder.'], [half ? N / 4 : N / 2, 'ablesen', half ? 'Das ist ein Viertel vom Kreis. Hier ist es der halbe.' : 'Das ist der halbe Kreis. Hier ist es ein Viertel.'], [N - w, 'ablesen', `Das sind alle anderen Kinder. Gefragt ist ${A}.`]) });
        }
        const N = 10 * z(r, 2, s === 2 ? 12 : 20), a = 10 * z(r, 3, 5), b = 10 * z(r, 2, 8 - a / 10), c = 100 - a - b, pic = torte([A, a], [B, b], [D, c]);
        if (s === 2) { const [n, p] = aus(r, [[A, a], [B, b]]), w = N * p / 100; return zahl(`${N} Kinder haben gewählt. ${n} bekommt ${p} %. Wie viele Kinder sind das?`, w, 'Kinder', '10 % sind ein Zehntel. Rechne zuerst das aus.', `Alle ${N} Kinder sind 100 %. 10 % sind ein Zehntel davon: ${N} : 10 = ${N / 10}. ${p} % sind ${p / 10}-mal so viel: ${p / 10} · ${N / 10} = ${w} Kinder.`, pic, { fallen: fal([p, 'einheit', 'Das sind die Prozent. Gefragt ist die Anzahl der Kinder.'], [N / 10, 'schritt', `Das sind erst 10 %. Du brauchst ${p} %.`], [N - w, 'ablesen', `Das sind alle anderen Kinder. Gefragt ist ${n}.`]), schritte: [['Wie viele Kinder sind 10 %?', N / 10], [`Wie viele Kinder sind dann ${p} %?`, w]] }); }
        const w = N * c / 100;
        return zahl(`${N} Kinder haben gewählt. ${A} bekommt ${a} %, ${B} ${b} %. Alle anderen wählen ${D}. Wie viele Kinder wählen ${D}?`, w, 'Kinder', 'Alle Stücke zusammen sind 100 %. Wie viel Prozent bleiben?', `Der ganze Kreis sind 100 %. Für ${D} bleibt der Rest: 100 − ${a} − ${b} = ${c} %. 10 % von ${N} sind ${N / 10} Kinder. ${c} % sind ${c / 10}-mal so viel: ${c / 10} · ${N / 10} = ${w} Kinder.`, pic, { fallen: fal([c, 'schritt', `Das sind die Prozent für ${D}. Wie viele Kinder sind das?`], [N - w, 'ablesen', `So viele Kinder wählen ${A} oder ${B}. Gefragt ist der Rest.`], [N / 10, 'schritt', 'Das sind erst 10 %.']), schritte: [[`Wie viel Prozent bleiben für ${D}?`, c], [`Wie viele Kinder sind 10 % von ${N}?`, N / 10], [`Wie viele Kinder sind ${c} %?`, w]] });
      },
      (s, r) => {
        const [A, B, D, E] = mische(r, ['Katze', 'Hund', 'Hase', 'Fisch', 'Pferd']);
        if (s === 3) { const p = aus(r, [20, 25, 30, 40, 45, 15, 35]), w = rund(p * 3.6), q = Math.round((100 - p) / 2); return zahl(`Der ganze Kreis hat 360°. Das Stück für ${A} steht für ${p} %. Wie groß ist sein Winkel in der Mitte?`, w, '°', '10 % vom Kreis sind 36°.', `Der ganze Kreis sind 100 % und 360°. Ein Zehntel davon: 10 % sind 36°. ${p} % sind ${d6(p / 10)}-mal so viel: ${d6(p / 10)} · 36° = ${w}°.`, torte([A, p], [B, q], [D, 100 - p - q]), { fallen: fal([p, 'einheit', 'Das sind die Prozent. Gefragt ist der Winkel in Grad.'], [rund(p * 1.8), 'formel', 'Du hast mit 180° gerechnet. Ein ganzer Kreis hat 360°.'], [360 - w, 'ablesen', 'Das ist der Winkel vom ganzen Rest. Gefragt ist nur das eine Stück.']), schritte: [['Wie viel Grad sind 10 % von 360°?', 36], [`Wie viel Grad sind ${p} %?`, w]] }); }
        const l = s === 1 ? [10 * z(r, 3, 6), 10 * z(r, 1, 3)] : [5 * z(r, 6, 9), 5 * z(r, 4, 6), 5 * z(r, 2, 4)], sum = summe(l), w = 100 - sum, na = [A, B, D, E].slice(0, l.length + 1);
        return zahl(`Lieblingstiere im Kreisdiagramm: ${l.map((p, i) => `${na[i]} ${p} %`).join(', ')}. Der Rest ist ${na.at(-1)}. Wie viel Prozent sind das?`, w, '%', 'Alle Stücke zusammen sind 100 %.', `Der ganze Kreis sind 100 %. Zähl zuerst die bekannten Stücke zusammen: ${plusK(l)} = ${sum}. Der Rest bis 100 gehört zu ${na.at(-1)}: 100 − ${sum} = ${w} %.`, torte(...na.map((n, i) => [n, l[i] ?? w])), { fallen: fal([sum, 'schritt', 'So viel haben die anderen zusammen. Wie viel fehlt noch bis 100 %?'], [100 - l[0], 'schritt', 'Du hast erst ein Stück abgezogen. Es gibt noch mehr.'], [w + 10, 'rechnen', 'Das ist zu viel. Zähl zur Probe alles zusammen: Es müssen 100 % sein.']), schritte: [['Wie viel Prozent sind die bekannten Stücke zusammen?', sum], ['Wie viel fehlt noch bis 100?', w]] });
      },
      (s, r) => {
        const v = [[50, 25, 15, 10], [44, 25, 18, 13], [38, 25, 20, 17]][s - 1], n = mische(r, ['Pizza', 'Nudeln', 'Suppe', 'Salat', 'Pommes']).slice(0, 4), o = mische(r, [0, 1, 2, 3]), pic = torte(...o.map(i => [n[i], v[i]]));
        return s === 1 && r() < .4
          ? wahl(r, 'Welches Essen hat genau die Hälfte der Stimmen?', n[0], [[n[1], 'ablesen', 'Dieses Stück ist ein Viertel. Die Hälfte ist doppelt so groß.'], [n[2], 'ablesen', 'Dieses Stück ist kleiner als ein Viertel.']], 'Die Hälfte ist ein halber Kreis. Welches Stück hat eine ganz gerade Kante?', `Das Stück für ${n[0]} füllt den halben Kreis. Das sind 50 %.`, pic)
          : wahl(r, 'Welches Essen hat genau ein Viertel der Stimmen?', n[1], [[n[0], 'ablesen', 'Dieses Stück ist größer als ein Viertel.'], [n[2], 'ablesen', 'Dieses Stück ist kleiner als ein Viertel. Die Spitze ist zu schmal.']], 'Ein Viertel hat in der Mitte eine Ecke wie ein Blatt Papier.', `Das Stück für ${n[1]} hat in der Mitte einen rechten Winkel. Das ist ein Viertel, also 25 %.`, pic);
      }
    ]
  });

  Fertig('daten.kritisch', {
    merk: 'Schau zuerst auf die Achse. Beginnt sie nicht bei 0, sehen Unterschiede zu groß aus.',
    clip: [
      ['Säule B ist riesig neben A. Ist B wirklich so viel mehr?', achse(92, 98)],
      ['Im Bild ist B viermal so hoch wie A.', { k: 'axis', vals: [92, 98], base: 90 }],
      ['Links stehen die Zahlen. Das ist die Achse. Wo beginnt sie?', achse(92, 98), { frage: ['bei 90', 'bei 0'], ok: 0 }],
      ['Bei 90! Du siehst hier nur die Spitzen der Säulen.', { k: 'axis', vals: [92, 98], base: 90 }],
      ['A schaut 2 über die 90 hinaus, B schaut 8 hinaus. Darum wirkt B viermal so hoch.', big(['A: 92 − 90 = 2', 'B: 98 − 90 = 8'])],
      ['In echt sind es 92 und 98. Fast gleich.', { k: 'chart', max: 100, labels: ['A', 'B'], vals: [92, 98] }],
      ['Also: Erst die Achse lesen, dann staunen.', big('Achse ab [0]?')]
    ],
    zeig: [
      ['Beginnt die Achse bei 90, sieht Säule B dreimal so hoch aus wie A. Schau auf die Zahl unten links.', achse(93, 99)],
      ['A steht für 93, B für 99. Der Unterschied ist 6.', big('99 − 93 = 6')],
      ['Beginnt die Achse bei 0, sehen beide fast gleich hoch aus.', { k: 'chart', max: 100, labels: ['A', 'B'], vals: [93, 99] }],
      ['B ist also um 6 größer, nicht dreimal so groß. Lies zuerst die Achse, dann die Säulen.', big(['99 ist nicht', '3 · 93'])]
    ],
    anders: [
      ['Zwei Kinder stehen hinter einer Mauer. Du siehst nur, was oben herausschaut.', achse(92, 96)],
      ['Beim einen schauen 2 cm heraus, beim anderen 6 cm. Das sieht nach dreimal so viel aus.', saeulen(['Kind A', 'Kind B'], [2, 6])],
      ['Die Mauer ist 90 cm hoch. In echt sind sie 92 cm und 96 cm groß. Fast gleich.', { k: 'chart', max: 100, labels: ['Kind A', 'Kind B'], vals: [92, 96] }]
    ],
    gen: [
      (s, r) => {
        const d = s === 1 ? z(r, 1, 5) : z(r, 1, 3), k = s === 1 ? 0 : z(r, 2, Math.min(5, Math.floor(9 / d))), a = 90 + d, b = s === 1 ? z(r, a + 2, 99) : 90 + k * d, W = ['', '', 'zweimal', 'dreimal', 'viermal', 'fünfmal'];
        if (s === 1) return zahl(`Beginnt die Achse bei 90, täuscht das Bild. A steht für ${a}, B für ${b}. Um wie viel ist B in Wirklichkeit größer?`, b - a, '', 'Vergleiche die Zahlen, nicht die Höhe im Bild.', `Das Bild zeigt nur die Spitzen über 90. Darum sieht der Unterschied zu groß aus. Die Zahlen zeigen ihn richtig: ${b} − ${a} = ${b - a}.`, achse(a, b), { fallen: fal([b - 90, 'ablesen', 'So viel schaut B über die 90 hinaus. Vergleiche B mit A.'], [glatt((b - 90) / d), 'operation', 'So viel mal so hoch sieht B aus, wenn die Achse bei 90 beginnt. Gefragt ist der Unterschied der Zahlen.'], [b, 'ablesen', 'Das ist der Wert von B. Gefragt ist der Unterschied zu A.']) });
        if (s === 2) return zahl(`A steht für ${a}, B für ${b}. Die Achse soll bei 90 beginnen. Wievielmal so hoch wie A sieht Säule B dann aus?`, k, 'mal', 'Wie viel schaut von jeder Säule über die 90 hinaus?', `Du siehst nur, was über die 90 hinausschaut. Bei A: ${a} − 90 = ${d}. Bei B: ${b} − 90 = ${k * d}. ${k * d} : ${d} = ${k}. B sieht ${W[k]} so hoch aus.`, achse(a, b), { fallen: fal([b - a, 'operation', 'Das ist der Unterschied. Gefragt ist, wie oft A in B hineinpasst.'], [k * d, 'schritt', 'So viel schaut B heraus. Teile durch das, was bei A herausschaut.']), schritte: [['Wie viel schaut A über die 90 hinaus?', d], ['Wie viel schaut B über die 90 hinaus?', k * d], ['Wievielmal so hoch sieht B dann aus?', k]] });
        return zahl(`Beginnt die Achse bei 90, sieht Säule B ${W[k]} so hoch aus wie A. A steht für ${a}. Für welche Zahl steht B?`, b, '', 'Es geht um das Stück über 90. Wie hoch ist es bei A?', `Nur das Stück über 90 ist ${W[k]} so hoch. A schaut ${d} über die 90 hinaus, B also ${k} · ${d} = ${k * d}. Darunter liegen noch 90: 90 + ${k * d} = ${b}.`, achse(a, b), { fallen: fal([k * a, 'ablesen', 'Das gilt nur für das Stück über 90. Der Teil darunter wird nicht größer.'], [k * d, 'schritt', 'So viel schaut B heraus. Darunter sind noch 90.'], [a + k, 'operation', `${W[k][0].toUpperCase() + W[k].slice(1)} so hoch heißt malnehmen, nicht dazuzählen.`]), schritte: [['Wie viel schaut A über die 90 hinaus?', d], [`Wie viel ist das mal ${k}?`, k * d], ['Für welche Zahl steht B?', b]] });
      },
      (s, r) => {
        const faelle = [
          [() => { const a = z(r, 91, 93), b = z(r, 97, 99); return wahl(r, 'Beginnt die Achse bei 90, sieht Säule B viel höher aus als A. Ist B wirklich viel mehr?', 'Nein, das sind nur die Spitzen', [['Ja, das sieht man am Bild', 'ablesen', 'Das Bild täuscht, wenn die Achse nicht bei 0 beginnt. Dann fehlt unten ein großes Stück.'], ['Nein, A ist mehr als B', 'ablesen', 'B ist schon höher. Aber wie viel höher ist B in Wirklichkeit?']], 'Wie sehen die Säulen aus, wenn die Achse bei 0 beginnt?', `A ist ${a}, B ist ${b}. Das ist fast gleich viel. Bei einer Achse ab 90 siehst du nur die Spitzen der Säulen. Darum wirkt B viel höher.`, achse(a, b)); },
          () => { const [x, y] = aus(r, [['Schokoeis', 'Vanilleeis'], ['Team Rot', 'Team Blau'], ['Klasse 6a', 'Klasse 6b']]); return wahl(r, `Zwei Säulen, aber keine Zahlen an der Achse. Die Säule für ${x} ist höher als die für ${y}. Was weißt du sicher?`, `${x} hat mehr als ${y}`, [[`${x} hat doppelt so viel`, 'ablesen', 'Ohne Zahlen weißt du nicht, wo die Achse beginnt.'], ['Es sind genau 10 mehr', 'ablesen', 'Ohne Zahlen kannst du keinen genauen Unterschied ablesen.']], 'Was siehst du, auch wenn keine Zahlen da sind?', 'Höher heißt mehr. Wie viel mehr, sagen dir erst die Zahlen an der Achse.', big([`${x}: hoch`, `${y}: niedrig`])); }],
          [() => { const a = 10 * z(r, 4, 6), b = 10 * z(r, 3, 4), c = 10 * z(r, 4, 5); return wahl(r, `In einem Kreisdiagramm stehen ${a} %, ${b} % und ${c} %. Was fällt dir auf?`, 'Zusammen ist es mehr als 100 %', [['Es passt alles zusammen', 'schritt', 'Zähl die drei Zahlen einmal zusammen.'], ['Es fehlt noch ein Stück', 'rechnen', 'Wenn ein Stück fehlt, wären es weniger als 100 %.']], 'Wie viel Prozent hat ein ganzer Kreis?', `${a} + ${b} + ${c} = ${a + b + c}. Ein ganzer Kreis hat 100 %. Hier stimmt etwas nicht.`, tab(['Stück 1', `${a} %`], ['Stück 2', `${b} %`], ['Stück 3', `${c} %`])); },
          () => { const [n, p] = aus(r, [[5, 80], [4, 75], [5, 60], [10, 90]]), w = aus(r, ['dieses Spiel', 'diese Limo', 'diesen Film']); return wahl(r, `In der Werbung steht: „${p} % mögen ${w}.“ Gefragt wurden ${n} Kinder. Was macht dich stutzig?`, 'Es wurden sehr wenige gefragt', [[`${p} % ist keine große Zahl`, 'begriff', `${p} % ist viel. Aber von wie vielen Kindern?`], ['Es müssten 100 % sein', 'begriff', 'Es müssen nicht alle dasselbe mögen. Schau, wie viele gefragt wurden.']], 'Wie viele Kinder stecken hinter der Prozentzahl?', `${p} % von ${n} Kindern sind ${n * p / 100} Kinder. Das sagt wenig über alle anderen.`, tab(['gefragt', `${n} Kinder`], ['dafür', `${p} %`])); }],
          [() => { const j = z(r, 2008, 2013), v = [z(r, 2, 3), 0, 0, 0]; v[1] = v[0] + 1; v[2] = v[1] + 1; v[3] = v[2] + z(r, 3, 5); return wahl(r, 'So viele Bäume standen im Schulhof. Bei der letzten Säule geht es steil hoch. Was täuscht?', 'Dort liegen 10 Jahre dazwischen', [['Nichts, es ging plötzlich schneller', 'ablesen', 'Lies die Jahre unten. Sind die Abstände immer gleich?'], ['Es sind gar nicht mehr Bäume', 'ablesen', 'Es sind schon mehr. Aber wie viel Zeit ist vergangen?']], 'Lies die Jahreszahlen unter den Säulen.', `Von ${j + 2} bis ${j + 12} sind es 10 Jahre. Vorher war es immer nur 1 Jahr. In 10 Jahren kommt mehr dazu als in einem. Darum wirkt der Sprung so steil.`, saeulen([j, j + 1, j + 2, j + 12].map(String), v)); },
          () => { const n = 10 * z(r, 1, 9); return wahl(r, `Das kleine Bild steht für ${n}, das große für ${2 * n}. Das große ist doppelt so breit und doppelt so hoch. Was täuscht?`, 'Das große sieht viermal so groß aus', [[`Nichts, ${2 * n} ist das Doppelte`, 'ablesen', 'Die Zahl ist doppelt so groß. Wie oft passt das kleine Bild in das große?'], ['Das große ist zu klein gemalt', 'ablesen', 'Leg das kleine Bild in das große. Wie oft passt es hinein?']], 'Wie oft passt das kleine Bild in das große?', 'Doppelt so breit und doppelt so hoch: Das kleine Bild passt 2 · 2 = 4-mal in das große. Die Zahl ist aber nur doppelt so groß.', { k: 'figur', nogrid: true, label: 'Ein kleines und ein großes Quadrat', poly: [[[[0, 0], [2, 0], [2, 2], [0, 2]], 'blau'], [[[3, 0], [7, 0], [7, 4], [3, 4]], 'gelb']] }); }]
        ];
        return aus(r, faelle[s - 1])();
      }
    ]
  });

  Fertig('daten.mittel', {
    merk: 'Mittelwert: Leg alles zusammen und verteil es gerecht. Das heißt: Summe geteilt durch Anzahl.',
    clip: [
      ['3 Kinder, 12 Kekse. Ist das gerecht verteilt?', saeulen(['Ida', 'Tom', 'Elif'], [2, 7, 3])],
      ['Nein! Also: alle Kekse in eine Dose.', big('2 + 7 + 3 = 12')],
      ['Jetzt gerecht an 3 Kinder. Wie viele bekommt jedes?', model('12 Kekse', '?', '?', '?'), { frage: ['3', '4'], ok: 1 }],
      ['4! Denn 12 : 3 = 4. Diese gerechte Zahl heißt Mittelwert.', saeulen(['Ida', 'Tom', 'Elif'], [4, 4, 4])],
      ['Zusammenlegen ist Plus. Verteilen ist Geteilt.', big(['2 + 7 + 3 = 12', '12 : 3 = 4'])],
      ['Durchschnitt ist ein anderes Wort dafür.', big(['Mittelwert =', 'Durchschnitt'])],
      ['So geht es immer: alle Werte zusammenzählen, dann durch ihre Anzahl teilen.', big(['Summe : Anzahl', '= Mittelwert'])]
    ],
    zeig: [
      ['Du hast in drei Spielen 3, 8 und 7 Punkte. Wie viele sind es im Mittel?', saeulen(['Spiel 1', 'Spiel 2', 'Spiel 3'], [3, 8, 7])],
      ['Zähl alles zusammen: 3 + 8 + 7 = 18.', big('3 + 8 + 7 = 18')],
      ['Es sind 3 Spiele. Also teil durch 3.', big('18 : 3 = 6')],
      ['Der Mittelwert ist 6. So hoch wären die Säulen, wenn alle gleich wären.', saeulen(['Spiel 1', 'Spiel 2', 'Spiel 3'], [6, 6, 6])]
    ],
    anders: [
      ['Mittelwert von 3, 8 und 7? Gleiche die Säulen aus: Nimm oben etwas weg und leg es unten dazu.', saeulen(['A', 'B', 'C'], [3, 8, 7])],
      ['2 von B zu A. Jetzt sind es 5, 6 und 7.', saeulen(['A', 'B', 'C'], [5, 6, 7])],
      ['1 von C zu A. Alle haben 6. Das ist der Mittelwert.', saeulen(['A', 'B', 'C'], [6, 6, 6])]
    ],
    gen: [
      (s, r) => {
        const n = s === 1 ? 3 : z(r, 4, 5), nul = s === 3 && r() < .5, halb = s === 3 && !nul, nn = halb ? 4 : n; let v;
        if (nul) { do v = Array.from({ length: nn - 1 }, () => z(r, 2, 11)); while (summe(v) % nn || summe(v) / nn < 2); v = mische(r, [...v, 0]); }
        else v = mitMittel(r, nn, halb ? z(r, 3, 8) + .5 : z(r, 4, s === 1 ? 8 : 9), 2, s === 1 ? 12 : 14);
        const sum = summe(v), m = sum / nn, mm = (Math.max(...v) + Math.min(...v)) / 2, w = ZAHLWORT[nn], so = [...v].sort((a, b) => a - b);
        const [q, e, l] = aus(r, [[`In ${w} Spielen holst du ${und(v)} Punkte. Wie viele Punkte sind es im Mittel?`, 'Punkte', 'Spiel'], [`An ${w} Tagen liest du ${und(v)} Seiten. Wie viele Seiten sind es im Durchschnitt am Tag?`, 'Seiten', 'Tag'], [`In ${w} Runden triffst du ${und(v)} Dosen. Wie groß ist der Mittelwert?`, 'Dosen', 'Runde']]);
        return zahl(q, m, e, nul ? 'Die 0 zählt auch als Wert. Wie viele Werte sind es?' : 'Leg zuerst alles zusammen. Dann verteil es gerecht.', `Mittelwert heißt: alles zusammenlegen und gerecht verteilen. Zusammen: ${plusK(v)} = ${sum}. Es sind ${nn} Werte${nul ? ', die 0 zählt mit' : ''}. Also ${sum} : ${nn} = ${d6(m)} ${e}.`, saeulen(v.map((_, i) => `${l} ${i + 1}`), v), {
          fallen: fal([sum, 'schritt', `Das ist alles zusammen. Jetzt noch auf ${nn} verteilen.`], [glatt(sum / (nn - 1)), nul ? 'begriff' : 'rechnen', nul ? 'Die 0 zählt mit. Dieser Wert gehört auch dazu.' : `Zähl die Werte noch einmal. Es sind ${nn}.`], [glatt(mm), 'formel', 'Das ist die Mitte zwischen dem kleinsten und dem größten Wert. Alle Werte zählen mit.'], [glatt((so[Math.floor(nn / 2)] + so[Math.ceil(nn / 2) - 1]) / 2), 'begriff', 'Das ist die Mitte der sortierten Reihe. Für den Mittelwert legst du alles zusammen.']),
          schritte: [['Wie viel ist alles zusammen?', sum], ['Auf wie viele Werte wird verteilt?', nn], [`Rechne ${sum} : ${nn}.`, m]]
        });
      },
      (s, r) => {
        if (s === 1) {
          const n = z(r, 3, 4), v = mitMittel(r, n, z(r, 3, 7), 1, 10), sum = summe(v), m = sum / n, na = mische(r, ['Ida', 'Tom', 'Elif', 'Ben', 'Mia']).slice(0, n), w = Werk.welt(r).sammeln;
          return zahl(`So viele ${w} haben die Kinder. Sie legen alles zusammen und teilen gerecht. Wie viele bekommt jedes Kind?`, m, w, 'Wie viele sind es zusammen? Und wie viele Kinder sind da?', `Zusammenlegen ist plus: ${plusK(v)} = ${sum}. Gerecht teilen ist geteilt durch die ${n} Kinder: ${sum} : ${n} = ${m} ${w}.`, saeulen(na, v), { fallen: fal([sum, 'schritt', 'Das ist alles zusammen. Jetzt muss es noch verteilt werden.'], [Math.max(...v), 'ablesen', 'Das ist die höchste Säule. Beim gerechten Teilen gibt sie etwas ab.'], [glatt((Math.max(...v) + Math.min(...v)) / 2), 'formel', 'Du hast nur zwei Kinder beachtet. Alle teilen mit.']), schritte: [['Wie viele sind es zusammen?', sum], ['Wie viele bekommt jedes Kind?', m]] });
        }
        const g = s; let a, p, sum, n; do { a = Array.from({ length: g }, () => z(r, 2, s === 2 ? 4 : 5)); p = versch(r, g, 2, 12).sort((x, y) => x - y); n = summe(a); sum = summe(a.map((x, i) => x * p[i])); } while (sum % n || Math.abs(sum / n - summe(p) / g) < 1e-9);
        const m = sum / n;
        return zahl(`${und(a.map((x, i) => `${x} Kinder ${i ? '' : 'haben '}je ${p[i]} €`))}. Wie viel Euro hat ein Kind im Mittel?`, m, '€', 'Wie viel Geld haben alle zusammen? Und wie viele Kinder sind es?', `Zuerst das Geld von allen: ${a.map((x, i) => `${x} · ${p[i]}`).join(' + ')} = ${sum} €. Geteilt wird durch die Kinder, nicht durch die Gruppen. Es sind ${a.join(' + ')} = ${n} Kinder: ${sum} : ${n} = ${m} €.`, tab(['Kinder', ...a], ['Geld', ...p.map(x => `${x} €`)]), {
          fallen: fal([glatt(summe(p) / g), 'formel', 'Du hast die Beträge gemittelt. Es sind aber verschieden viele Kinder.'], [sum, 'schritt', `So viel haben alle zusammen. Verteil es auf ${n} Kinder.`], [glatt(sum / g), 'rechnen', `Es sind ${g} Gruppen, aber ${n} Kinder. Verteil auf die Kinder.`]),
          schritte: [['Wie viel Euro haben alle Kinder zusammen?', sum], ['Wie viele Kinder sind es?', n], ['Wie viel Euro sind es im Mittel?', m]]
        });
      }
    ]
  });

  Fertig('daten.fehlwert', {
    merk: 'Ein Wert fehlt? Rechne Anzahl mal Mittelwert. Dann zieh ab, was du schon hast.',
    clip: [
      ['Noch ein Test. Schaffst du im Mittel 5 Punkte?', saeulen(['Test 1', 'Test 2', 'Test 3'], [3, 5, null])],
      ['Im Mittel 5 heißt: So, als hättest du immer 5.', saeulen(['Test 1', 'Test 2', 'Test 3'], [5, 5, 5])],
      ['Das sind zusammen 15 Punkte.', big('3 · 5 = 15')],
      ['3 + 5 = 8 Punkte hast du schon. Wie viele brauchst du im dritten Test?', model('15', '3', '5', '?'), { frage: ['7', '5'], ok: 0 }],
      ['7! Denn 15 − 8 = 7. Mit 5 wären es zusammen erst 13.', big('15 − 8 = 7')],
      ['Probe: 3 + 5 + 7 = 15. Und 15 : 3 = 5. Passt.', saeulen(['Test 1', 'Test 2', 'Test 3'], [3, 5, 7])],
      ['Also: Anzahl mal Mittelwert. Dann abziehen, was du schon hast.', big(['3 · 5 = 15', '15 − 8 = 7'])]
    ],
    zeig: [
      ['Du hast 4, 7 und 6 Punkte. Mit dem vierten Spiel soll der Mittelwert 6 sein. Wie viele Punkte fehlen?', saeulen(['1', '2', '3', '4'], [4, 7, 6, null])],
      ['In 4 Spielen brauchst du zusammen 4 · 6 = 24 Punkte.', big('4 · 6 = 24')],
      ['Du hast schon 4 + 7 + 6 = 17 Punkte.', model('24', '4', '7', '6', '?')],
      ['Es fehlen 24 − 17 = 7 Punkte. Im vierten Spiel brauchst du 7 Punkte.', big('24 − 17 = 7')]
    ],
    anders: [
      ['Du hast 4, 7 und 6 Punkte. Mit dem vierten Spiel willst du im Mittel 6. Vergleiche jeden Wert mit 6.', tab(['Punkte', 4, 7, 6], ['bis zur 6', '2 zu wenig', '1 zu viel', 'passt'])],
      ['2 zu wenig und 1 zu viel: Zusammen fehlt noch 1.', big('2 − 1 = 1')],
      ['Das letzte Spiel muss die 6 schaffen und die fehlende 1 dazu. Also 7.', big('6 + 1 = 7')]
    ],
    gen: [
      (s, r) => {
        const n = s + 2, halb = s === 3 && r() < .4 && n % 2 === 0; let v, m, x;
        do { m = z(r, 4, 9) + (halb ? .5 : 0); v = mitMittel(r, n, m, 2, 14); x = v.at(-1); } while (x === m || x < 2);
        const w = v.slice(0, -1), hat = summe(w), alles = rund(n * m), [q, e, l] = aus(r, [
          [`Du holst ${und(w)} Punkte. Nach dem ${n}. Spiel soll der Mittelwert ${d6(m)} sein. Wie viele Punkte brauchst du im ${n}. Spiel?`, 'Punkte', 'Spiel'],
          [`Du hast an ${ZAHLWORT[n - 1]} Tagen ${und(w)} Seiten gelesen. Wie viele brauchst du an Tag ${n} für einen Mittelwert von ${d6(m)}?`, 'Seiten', 'Tag'],
          [`Der Mittelwert von ${ZAHLWORT[n]} Zahlen ist ${d6(m)}. Bekannt sind ${und(w)}. Wie heißt die fehlende Zahl?`, '', 'Zahl']]);
        return zahl(q, x, e, `Wie viel müssen alle ${n} Werte zusammen ergeben?`, `Im Mittel ${d6(m)} heißt: so, als hätte jeder der ${n} Werte ${d6(m)}. Zusammen also ${n} · ${d6(m)} = ${alles}. Bekannt sind ${plusK(w)} = ${hat}. Es fehlen noch ${alles} − ${hat} = ${x}${e ? ` ${e}` : ''}.`, saeulen([...w.map((_, i) => `${l} ${i + 1}`), `${l} ${n}`], [...w, null]), {
          fallen: fal([m, 'begriff', 'Das ist der Mittelwert. Der fehlende Wert muss ausgleichen, was zu viel oder zu wenig ist.'], [alles, 'schritt', 'So viel müssen alle Werte zusammen ergeben. Zieh noch ab, was schon da ist.'], [glatt(hat / (n - 1)), 'formel', 'Das ist der Mittelwert der bekannten Werte. Gefragt ist der fehlende Wert.'], [rund((n - 1) * m) - hat, 'rechnen', `Der fehlende Wert zählt auch mit. Es sind ${n} Werte.`]),
          schritte: [[`Wie viel müssen ${n} Werte zusammen ergeben?`, alles], ['Wie viel hast du schon?', hat], ['Wie viel fehlt noch?', x]]
        });
      },
      (s, r) => {
        if (s === 1) { const n = z(r, 3, 6), m = z(r, 4, 12), c = aus(r, [['Kinder haben im Mittel', '€', 'Wie viel Euro haben sie zusammen?'], ['Pakete wiegen im Mittel', 'kg', 'Wie viele Kilogramm wiegen sie zusammen?']]); return zahl(`${n} ${c[0]} ${m} ${c[1]}. ${c[2]}`, n * m, c[1], 'Tu so, als wären alle Werte gleich groß.', `Im Mittel ${m} ${c[1]} heißt: zusammen so viel, als hätte jeder der ${n} Werte genau ${m}. Darum mal: ${n} · ${m} = ${n * m} ${c[1]}.`, model('?', ...Array(Math.min(n, 4)).fill(`${m}`), ...(n > 4 ? ['…'] : [])), { fallen: fal([m, 'begriff', 'Das ist der Mittelwert. Gefragt ist alles zusammen.'], [n + m, 'operation', `Der Mittelwert kommt ${n}-mal vor. Welche Rechenart passt?`], [glatt(m / n), 'operation', 'Geteilt wird, um den Mittelwert zu finden. Hier geht es rückwärts.']) }); }
        const n = z(r, 3, 5); let m, k, x; do { m = z(r, 4, 9); k = m + z(r, -1, 2); x = (n + 1) * k - n * m; } while (k === m || x < 2 || x > 20);
        if (s === 2) return zahl(`Nach ${n} Spielen hast du im Mittel ${m} Punkte. Im nächsten Spiel holst du ${x} Punkte. Wie groß ist der Mittelwert jetzt?`, k, 'Punkte', `Wie viele Punkte hattest du nach ${n} Spielen zusammen?`, `Der Mittelwert ${m} steht für ${n} Spiele: zusammen ${n} · ${m} = ${n * m} Punkte. Mit dem neuen Spiel: ${n * m} + ${x} = ${n * m + x}. Verteilt auf ${n + 1} Spiele: ${n * m + x} : ${n + 1} = ${k} Punkte.`, tab(['Spiele', 'im Mittel'], [n, m], [n + 1, '…']), { fallen: fal([glatt((m + x) / 2), 'formel', `Die ${m} steht für ${n} Spiele. Das neue Spiel zählt nur einmal.`], [n * m + x, 'schritt', `Das sind alle Punkte. Verteil sie auf ${n + 1} Spiele.`], [glatt((n * m + x) / n), 'rechnen', `Jetzt sind es ${n + 1} Spiele, nicht mehr ${n}.`]), schritte: [[`Wie viele Punkte waren es nach ${n} Spielen?`, n * m], ['Wie viele sind es mit dem neuen Spiel?', n * m + x], [`Verteil sie auf ${n + 1} Spiele.`, k]] });
        return zahl(`Nach ${n} Spielen hast du im Mittel ${m} Punkte. Nach einem weiteren Spiel sind es ${k}. Wie viele Punkte hat das letzte Spiel gebracht?`, x, 'Punkte', 'Rechne aus, wie viele Punkte du vorher und nachher zusammen hast.', `Mittelwert mal Anzahl gibt alle Punkte zusammen. Nachher: ${n + 1} · ${k} = ${(n + 1) * k}. Vorher: ${n} · ${m} = ${n * m}. Der Unterschied kam im letzten Spiel dazu: ${(n + 1) * k} − ${n * m} = ${x} Punkte.`, tab(['Spiele', 'im Mittel'], [n, m], [n + 1, k]), { fallen: fal([k, 'begriff', 'Das ist der neue Mittelwert. Das letzte Spiel musste alle anderen mitziehen.'], [Math.abs(k - m), 'operation', 'Das ist der Unterschied der Mittelwerte. Vergleiche alle Punkte zusammen.'], [2 * k - m, 'formel', `Die ${m} steht für ${n} Spiele, nicht für eins.`]), schritte: [[`Wie viele Punkte waren es nach ${n} Spielen?`, n * m], [`Wie viele Punkte sind es nach ${n + 1} Spielen?`, (n + 1) * k], ['Wie viele Punkte kamen im letzten Spiel dazu?', x]] });
      }
    ]
  });

  /** Werte mit eindeutigem häufigsten Wert: [[Wert, Anzahl], …], der häufigste steht vorn */
  const haeufig = (r, werte, top, rest) => { const w = mische(r, werte); return w.map((x, i) => [x, i ? rest(i) : top]); };

  Fertig('daten.modal', {
    merk: 'Häufigster Wert: Such den Wert, der am häufigsten vorkommt. Schreib den Wert auf, nicht wie oft.',
    clip: [
      ['Von welcher Schuhgröße braucht der Laden am meisten?', reihe('37', '38', '37', '40', '37')],
      ['Zähl, wie oft jede Größe vorkommt.', striche(['37', 3], ['38', 1], ['40', 1])],
      ['Welcher Wert ist der häufigste?', tab(['Größe', 37, 38, 40], ['wie oft', 3, 1, 1]), { frage: ['3', '37'], ok: 1 }],
      ['37! Die 3 sagt, wie oft. Die 37 ist der Wert.', big('[37] kommt 3-mal vor')],
      ['Der häufigste Wert heißt auch Modalwert.', big('Modalwert: 37')],
      ['Im Diagramm: höchste Säule suchen, unten ablesen.', saeulen(['37', '38', '40'], [3, 1, 1])]
    ],
    zeig: [
      ['Das sind die Würfe mit einem Würfel. Welche Zahl kam am häufigsten?', reihe('4', '2', '4', '6', '2', '4')],
      ['Mach eine Strichliste. So geht kein Wert verloren.', striche(['2', 2], ['4', 3], ['6', 1])],
      ['Die 4 hat die meisten Striche. Sie kommt 3-mal vor.', big('4: [3-mal]')],
      ['Der häufigste Wert ist 4. Er heißt auch Modalwert.', big('Modalwert: 4')]
    ],
    anders: [
      ['Welche Zahl kam am häufigsten: 4, 2, 4, 6, 2, 4? Sortiere. Gleiche stehen dann nebeneinander.', reihe('2', '2', '4', '4', '4', '6')],
      ['Such die längste Gruppe. Hier sind es die Vieren: Der häufigste Wert ist 4.', reihe('4', '4', '4')],
      ['Im Diagramm ist das die höchste Säule. Den Wert liest du unten ab.', saeulen(['2', '4', '6'], [2, 3, 1])]
    ],
    gen: [
      (s, r) => {
        const [was, u, o, e] = aus(r, [['Schuhgrößen', 35, 41, ''], ['Alter von Kindern im Verein', 9, 14, 'Jahre'], ['Punkte beim Dosenwerfen', 2, 9, 'Punkte']]), k = s + 2, top = [3, 3, 4][s - 1], w = versch(r, k, u, o);
        const l = haeufig(r, w, top, i => s === 1 ? 1 : i === 1 ? top - 1 : z(r, 1, 2)); const alle = mische(r, l.flatMap(([x, n]) => Array(n).fill(x))), a = l[0][0], mx = Math.max(...w);
        return zahl(`${was}: ${alle.join(', ')}. Welcher Wert kommt am häufigsten vor?`, a, e, 'Mach eine Strichliste. Welcher Wert bekommt die meisten Striche?', `Zähl, wie oft jeder Wert vorkommt. ${a} kommt ${top}-mal vor, kein anderer so oft. Gesucht ist der Wert selbst, also ${a}.`, reihe(...alle.map(String)), { fallen: fal([w.includes(top) ? NaN : top, 'begriff', 'So oft kommt der Wert vor. Gefragt ist der Wert selbst.'], [mx, 'begriff', 'Das ist der größte Wert. Gefragt ist der häufigste.'], [s === 1 ? NaN : l[1][0], 'ablesen', `Die ${l[1][0]} kommt oft vor, aber ein anderer Wert noch öfter. Zähl noch einmal.`], [w.includes(summe(alle) / alle.length) ? NaN : glatt(summe(alle) / alle.length), 'begriff', 'Das ist der Mittelwert. Beim häufigsten Wert wird nur gezählt.']) });
      },
      (s, r) => {
        if (s === 3) {
          const b = z(r, 5, 12), n = 5; let v, m; do { v = [b, b, b + z(r, 1, 3), b + z(r, 4, 6), z(r, 6, 12) * 10]; m = summe(v) / n; } while (summe(v) % n);
          return wahl(r, `Taschengeld von fünf Kindern: ${und(v)} €. Welcher Wert ist typisch für diese Gruppe?`, `Der häufigste Wert: ${b} €`, [[`Der Mittelwert: ${m} €`, 'begriff', `Der eine große Betrag zieht den Mittelwert hoch. Kein Kind bekommt ungefähr ${m} €.`], [`Der größte Wert: ${v[4]} €`, 'begriff', `So viel bekommt nur ein einziges Kind.`]], 'Welcher Betrag passt am besten zu den meisten Kindern?', `Vier von fünf Kindern bekommen ${b} bis ${v[3]} €. Dazu passt der häufigste Wert ${b} €. Der Mittelwert ${m} € liegt über allen vier Beträgen. Der eine große Betrag zieht ihn hoch.`, { k: 'chart', max: v[4], labels: ['A', 'B', 'C', 'D', 'E'], vals: v });
        }
        const [t, werte, e] = aus(r, [['So viele Geschwister haben die Kinder.', [0, 1, 2, 3], 'Geschwister'], ['So oft kam jede Zahl beim Würfeln.', [1, 2, 3, 4, 5, 6], ''], ['So alt sind die Kinder im Verein.', [10, 11, 12, 13], 'Jahre']]);
        let v; do v = werte.map(() => z(r, 1, 9)); while (v.filter(x => x === Math.max(...v)).length > 1 || Math.max(...v) < 4); const h = Math.max(...v), a = werte[v.indexOf(h)];
        return zahl(`${t} ${s === 1 ? 'Unten steht der Wert, oben die Anzahl.' : 'Links steht der Wert, rechts die Striche.'} Welcher Wert kommt am häufigsten vor?`, a, e, s === 1 ? 'Such die höchste Säule. Lies dann unten ab.' : 'Such die meisten Striche. Lies dann links ab.', `${s === 1 ? 'Die höchste Säule' : 'Die längste Strichreihe'} gehört zu ${a}. Dieser Wert kommt ${h}-mal vor, öfter als jeder andere. ${a === h ? `Gesucht ist der Wert. Hier sind Wert und Anzahl zufällig beide ${a}` : `Gesucht ist der Wert, also ${a}, nicht die Anzahl ${h}`}.`, s === 1 ? saeulen(werte.map(String), v) : striche(...werte.map((x, i) => [String(x), v[i]])), { fallen: fal([h, 'begriff', `Die ${h} sagt, wie oft der Wert vorkommt. Gefragt ist der Wert selbst.`], [Math.max(...werte), 'begriff', 'Das ist der größte Wert. Gefragt ist der häufigste.'], [werte[v.indexOf([...v].sort((x, y) => y - x)[1])], 'ablesen', 'Ein anderer Wert kommt noch öfter vor. Vergleiche genau.']) });
      }
    ]
  });

  Fertig('daten.spannweite', {
    merk: 'Spannweite: Such den größten und den kleinsten Wert. Rechne größter minus kleinster.',
    clip: [
      ['Wie weit liegen die Werte auseinander?', reihe('8', '3', '12', '5')],
      ['Such zuerst den kleinsten Wert: 3.', big('8, [3], 12, 5')],
      ['Dann den größten: 12.', big('8, 3, [12], 5')],
      ['Wie groß ist der Abstand?', strahl(0, 14, 14, { 3: '3', 12: '12' }), { frage: ['9', '15'], ok: 0 }],
      ['9! Abstand heißt: abziehen. Das ist die Spannweite.', big('12 − 3 = 9')],
      ['Alle anderen Werte brauchst du dafür nicht.', big(['größter Wert', '− kleinster Wert'])]
    ],
    zeig: [
      ['Fünf Kinder springen: 95, 120, 88, 104 und 110 cm. Wie groß ist die Spannweite?', reihe('95', '120', '88', '104', '110')],
      ['Such den kleinsten Wert: 88.', big(['95, 120, [88],', '104, 110'])],
      ['Such den größten Wert: 120.', big(['95, [120], 88,', '104, 110'])],
      ['Zieh ab: 120 − 88 = 32. Die Spannweite ist 32 cm.', big('120 − 88 = 32')]
    ],
    anders: [
      ['Spann die Arme aus. Von einer Hand bis zur anderen: Das ist deine Spannweite.', big('Hand bis Hand')],
      ['Bei Werten ist es genauso: vom kleinsten Wert 88 bis zum größten Wert 120.', strahl(80, 130, 5, { 88: '88', 120: '120' })],
      ['Lauf den Weg: von 88 bis 90 sind es 2, bis 120 noch 30. Die Spannweite ist 32.', reihe('88', '+ 2', '90', '+ 30', '120')]
    ],
    gen: [
      (s, r) => {
        const n = s + 3, [u, o, e, t, f] = s === 1 ? aus(r, [[2, 20, 'Punkte', 'Punkte im Spiel', 1], [5, 25, '€', 'Taschengeld in Euro', 1], [1, 18, '°C', 'Temperaturen in Grad', 1]]) : s === 2 ? aus(r, [[75, 160, 'cm', 'Sprung aus dem Stand in cm', 1], [128, 172, 'cm', 'Körpergrößen in cm', 1], [45, 190, 'Seiten', 'Seiten in Büchern', 1]]) : aus(r, [[210, 480, 'm', 'Weitsprung in Metern', 100], [70, 119, 's', 'Laufzeiten in Sekunden', 10], [11, 64, 'kg', 'Gewicht von Hunden in kg', 10]]);
        let v; do v = versch(r, n, u, o); while (Math.max(...v) - Math.min(...v) < 4 || v[0] === Math.max(...v) && v.at(-1) === Math.min(...v) || v[0] === Math.min(...v) && v.at(-1) === Math.max(...v));
        v = v.map(x => rund(x / f)); const mx = Math.max(...v), mn = Math.min(...v), a = rund(mx - mn), so = [...v].sort((x, y) => x - y), sch = v.map(d6);
        return zahl(`${t}: ${f > 1 ? sch.slice(0, -1).join(' | ') + ' | ' + sch.at(-1) : und(sch)}. Wie groß ist die Spannweite?`, a, e, 'Such den kleinsten und den größten Wert. Wie weit sind sie auseinander?', `Die Spannweite ist der Abstand vom kleinsten zum größten Wert. Der größte ist ${d6(mx)}, der kleinste ${d6(mn)}. Abstand heißt abziehen: ${d6(mx)} − ${d6(mn)} = ${d6(a)} ${e}.`, reihe(...sch), {
          fallen: fal([mx, 'begriff', 'Das ist der größte Wert. Die Spannweite ist der Abstand zum kleinsten.'], [Math.abs(rund(v.at(-1) - v[0])), 'ablesen', 'Du hast den ersten und den letzten genommen. Such den kleinsten und den größten.'], [rund(mx + mn), 'operation', 'Abstand heißt abziehen, nicht zusammenzählen.'], [rund(mx - so[1]), 'ablesen', 'Es gibt noch einen kleineren Wert.']),
          schritte: [['Welcher Wert ist der größte?', mx], ['Welcher Wert ist der kleinste?', mn], ['Wie groß ist der Abstand?', a]]
        });
      },
      (s, r) => {
        if (s === 1) { const v = versch(r, 4, 1, 10), mx = Math.max(...v), mn = Math.min(...v); return zahl('So viele Punkte haben vier Kinder. Wie groß ist die Spannweite?', mx - mn, 'Punkte', 'Vergleiche die höchste und die niedrigste Säule.', `Die Spannweite ist der Abstand zwischen dem größten und dem kleinsten Wert. Die höchste Säule zeigt ${mx}, die niedrigste ${mn}: ${mx} − ${mn} = ${mx - mn} Punkte.`, saeulen(mische(r, ['Ida', 'Tom', 'Elif', 'Ben', 'Mia']).slice(0, 4), v), { fallen: fal([mx, 'begriff', 'Das ist der größte Wert. Zieh noch den kleinsten ab.'], [Math.abs(v[3] - v[0]), 'ablesen', 'Du hast die erste und die letzte Säule genommen. Such die höchste und die niedrigste.'], [mx + mn, 'operation', 'Abstand heißt abziehen, nicht zusammenzählen.']) }); }
        if (s === 2) {
          const mn = z(r, 6, 30), sp = z(r, 4, 25), mx = mn + sp, hoch = r() < .5, c = aus(r, ['Punkte', 'Seiten', 'cm']);
          return zahl(`Die Spannweite ist ${sp} ${c}. Der ${hoch ? 'kleinste' : 'größte'} Wert ist ${hoch ? mn : mx} ${c}. Wie groß ist der ${hoch ? 'größte' : 'kleinste'} Wert?`, hoch ? mx : mn, c, 'Die Spannweite ist der Abstand. Musst du nach oben oder nach unten gehen?', `Die Spannweite ist der Abstand vom kleinsten zum größten Wert. ${hoch ? `Der größte liegt also ${sp} über dem kleinsten: ${mn} + ${sp} = ${mx}` : `Der kleinste liegt also ${sp} unter dem größten: ${mx} − ${sp} = ${mn}`} ${c}.`, hoch ? model('?', `${mn}`, `${sp}`) : model(`${mx}`, '?', `${sp}`), { fallen: fal([hoch ? Math.abs(mn - sp) : mx + sp, 'operation', hoch ? 'Der größte Wert liegt über dem kleinsten. Du musst nach oben gehen.' : 'Der kleinste Wert liegt unter dem größten. Du musst nach unten gehen.'], [sp, 'begriff', 'Das ist der Abstand. Gefragt ist ein Wert.']) });
        }
        const macht = (u, sp) => mische(r, [u, u + sp, ...versch(r, 2, u + 1, u + sp - 1)]); let sa, sb; do { sa = z(r, 5, 9); sb = z(r, 10, 15); } while (sb - sa < 3); const A = macht(z(r, 14, 20), sa), B = macht(z(r, 1, 4), sb), tausch = r() < .5, [X, Y] = tausch ? [B, A] : [A, B], ri = tausch ? 'Gruppe A' : 'Gruppe B', fa = tausch ? 'Gruppe B' : 'Gruppe A';
        return wahl(r, 'Zwei Gruppen haben Punkte gesammelt. In welcher Gruppe liegen die Werte weiter auseinander?', ri, [[fa, 'begriff', 'Hier sind die Zahlen größer. Gefragt ist aber der Abstand zwischen größtem und kleinstem Wert.'], ['In beiden gleich weit', 'rechnen', 'Rechne für jede Gruppe: größter Wert minus kleinster Wert.']], 'Rechne für beide Gruppen die Spannweite aus.', `Weiter auseinander heißt: größere Spannweite. ${ri}: ${Math.max(...B)} − ${Math.min(...B)} = ${sb}. ${fa}: ${Math.max(...A)} − ${Math.min(...A)} = ${sa}. ${sb} ist mehr. Wie groß die Zahlen selbst sind, zählt nicht.`, tab(['A', ...X], ['B', ...Y]));
      }
    ]
  });

  Fertig('daten.relativ', {
    merk: 'Relative Häufigkeit: Anzahl geteilt durch alle. In Prozent kannst du Gruppen fair vergleichen.',
    clip: [
      ['12 sind mehr als 10. Ist auch der Anteil größer?', tab(['', '6a', '6b'], ['Haustier', 10, 12])],
      ['Moment. In der 6b sind viel mehr Kinder.', tab(['', '6a', '6b'], ['Haustier', 10, 12], ['alle', 20, 30])],
      ['10 von 20 ist die Hälfte, also 50 %.', hun(['10 von 20', 50])],
      ['12 von 30 sind {4/10}. Wie viel Prozent?', big('{12 : 3/30 : 3} = {4/10}'), { frage: ['12 %', '40 %'], ok: 1 }],
      ['40 %! Denn {4/10} = {40/100}. In der 6a ist der Anteil größer.', hun(['6a: 50 %', 50], ['6b: 40 %', 40])],
      ['Prozent heißt: so viele wären es von 100. Darum ist der Vergleich fair.', big(['6a: 50 von 100', '6b: 40 von 100'])],
      ['Anzahl durch alle: Das ist die relative Häufigkeit.', big('{Anzahl/alle}')]
    ],
    zeig: [
      ['9 von 25 Kindern haben ein Haustier. Schreib das als Bruch: {9/25}.', big('{9/25}')],
      ['Mach Hundertstel daraus. 25 · 4 = 100, also auch 9 · 4 = 36.', big('{9/25} = {36/100}')],
      ['36 Hundertstel sind 36 %.', hun(['9 von 25', 36])],
      ['Die relative Häufigkeit ist 36 %: Anzahl geteilt durch alle.', big(['9 : 25 = {9/25}', '= {36/100} = 36 %'])]
    ],
    anders: [
      ['9 von 25 Kindern haben ein Haustier. Stell dir 100 Kinder vor: Das sind 4 solche Gruppen.', model('100 Kinder', '25', '25', '25', '25')],
      ['In jeder Gruppe haben 9 ein Haustier. Zusammen sind das 4 · 9 = 36 Kinder.', model('36 Kinder', '9', '9', '9', '9')],
      ['36 von 100 Kindern: Das sind 36 %.', hun(['36 von 100', 36])]
    ],
    gen: [
      (s, r) => {
        const [ja, nein] = aus(r, [['haben ein Haustier', 'haben keins'], ['spielen ein Instrument', 'spielen keins'], ['kommen mit dem Rad', 'kommen anders zur Schule'], ['können schwimmen', 'können es noch nicht']]);
        let n, a, p; do { n = aus(r, [[10, 20, 50], [20, 25, 50], [30, 40, 60, 80]][s - 1]); a = z(r, 2, n - 2); p = a / n * 100; } while (Math.abs(p - Math.round(p)) > 1e-9 || p === 50 && s > 1 || s === 3 && p % 5); p = Math.round(p); const g = ggt(a, n), k = 100 / n, b = n - a;
        const f = [[a, 'schritt', 'Das ist die Anzahl. Wie viele von 100 wären das?'], [100 - p, 'ablesen', 'Das ist der Anteil der anderen Kinder.'], [rund(p / 100), 'stelle', 'Das ist die Dezimalzahl. In Prozent sind es Hundertstel.'], [a / b <= 3 ? glatt(a / b * 100) : NaN, 'formel', `Teil durch alle Kinder. Alle zusammen sind ${n}.`]];
        if (s === 3) return zahl(`${a} Kinder ${ja}, ${b} ${nein}. Wie viel Prozent der Kinder ${ja}?`, p, '%', 'Wie viele Kinder sind es insgesamt?', `Der Anteil vergleicht mit allen Kindern: ${a} + ${b} = ${n}. Das sind ${bruch(a, n)}${g > 1 ? ` = ${br(a, n)}` : ''}. Prozent sind Hundertstel. Erweitere darum mit ${100 * g / n}: ${bruch(p, 100)} = ${p} %.`, tab(['ja', 'nein', 'alle'], [a, b, '…']), { fallen: fal(...f.reverse()), schritte: [['Wie viele Kinder sind es insgesamt?', n], [`Kürze ${bruch(a, n)} mit ${g}. Welcher Nenner steht dann unten?`, n / g], [`Erweitere auf Hundertstel. Wie viel Prozent sind das?`, p]] });
        return zahl(`${a} von ${n} Kindern ${ja}. Wie viel Prozent sind das?`, p, '%', `Mach aus ${bruch(a, n)} einen Bruch mit dem Nenner 100.`, `${a} von ${n} ist der Bruch ${bruch(a, n)}. Prozent heißt „von hundert“. Erweitere darum mit ${k} auf Hundertstel: ${bruch(p, 100)} = ${p} %.`, tab(['ja', a], ['alle', n]), { fallen: fal(...f), schritte: [[`Womit musst du ${n} malnehmen, damit 100 herauskommt?`, k], [`Rechne ${a} · ${k}.`, p]] });
      },
      (s, r) => {
        const N = [[10, 20, 50], [20, 25, 50], [20, 25, 30, 40]][s - 1], [A, B] = aus(r, [['6a', '6b'], ['6b', '6c'], ['Team Rot', 'Team Blau']]), was = aus(r, ['mit Haustier', 'mit Fahrrad', 'mit Geschwistern']), gl = s > 1 && r() < .25;
        let n, m, a, b, pa, pb, t = 0; do { [n, m] = mische(r, N); a = z(r, 2, n - 1); b = z(r, 2, m - 1); pa = a / n * 100; pb = b / m * 100; } while (n === m || pa % 5 > 1e-9 || pb % 5 > 1e-9 || (gl ? pa !== pb : !(a < b && pa > pb) && !(a > b && pa < pb)) || a === b);
        pa = Math.round(pa); pb = Math.round(pb); const pic = tab(['', A, B], [was, a, b], ['alle', n, m]), kl2 = a > b ? A : B, ri = gl ? 'Beide gleich groß' : pa > pb ? A : B;
        return wahl(r, `Wo ist der Anteil der Kinder ${was} größer?`, ri, [[kl2, 'begriff', 'Hier ist die Anzahl größer. Aber hier sind auch insgesamt mehr Kinder.'], [gl ? (kl2 === A ? B : A) : 'Beide gleich groß', 'rechnen', 'Rechne beide Anteile in Prozent aus und vergleiche dann.']], 'Rechne für jede Gruppe: Anzahl geteilt durch alle.', `Die Gruppen sind verschieden groß. Vergleiche darum die Anteile, nicht die Anzahlen. ${A}: ${bruch(a, n)} = ${pa} %. ${B}: ${bruch(b, m)} = ${pb} %. ${gl ? 'Beide Anteile sind gleich groß' : `${ri} hat den größeren Anteil`}.`, pic);
      },
      (s, r) => {
        if (s === 3) { const p = 10 * aus(r, [2, 3, 4, 6, 7, 8]), z1 = z(r, 2, 9), a = z1 * p / 10, N = z1 * 10; return zahl(`${p} % der gefragten Kinder mögen Mathe. Das sind ${a} Kinder. Wie viele Kinder wurden gefragt?`, N, 'Kinder', `${p} % sind ${a} Kinder. Wie viele Kinder sind dann 10 %?`, `${p} % sind ${a} Kinder. Teil durch ${p / 10}, dann hast du 10 %: ${a} : ${p / 10} = ${z1}. Alle Kinder sind 100 %, also zehnmal so viel: 10 · ${z1} = ${N} Kinder.`, tab([`${p} %`, a], ['10 %', '…'], ['100 %', '…']), { fallen: fal([z1, 'schritt', 'Das sind erst 10 %. Gefragt sind alle, also 100 %.'], [glatt(a * p / 100), 'operation', 'Es müssen mehr Kinder sein, denn die gefragten sind alle zusammen.'], [100, 'einheit', '100 % heißt alle. Wie viele Kinder sind das hier?']), schritte: [['Wie viele Kinder sind 10 %?', z1], ['Wie viele Kinder sind 100 %?', N]] }); }
        const N = s === 1 ? 10 * z(r, 2, 9) : aus(r, [20, 40, 60, 80, 120, 140, 160, 200]), p = s === 1 ? aus(r, [20, 30, 40, 50]) : aus(r, [15, 35, 40, 45, 60, 70, 80]), a = N * p / 100;
        const [q, e] = aus(r, [[`Bei ${N} Würfen triffst du ${p} %. Wie viele Treffer sind das?`, 'Treffer'], [`${N} Kinder wurden gefragt. ${p} % haben einen Hund. Wie viele Kinder sind das?`, 'Kinder']]);
        return zahl(q, a, e, 'Rechne zuerst aus, wie viel 10 % sind.', `Alle ${N} sind 100 %. 10 % sind ein Zehntel davon: ${N} : 10 = ${N / 10}. ${p} % sind ${d6(p / 10)}-mal so viel: ${d6(p / 10)} · ${N / 10} = ${a} ${e}.`, tab(['100 %', N], [`${p} %`, '…']), { fallen: fal([p, 'einheit', 'Das sind die Prozent. Gefragt ist die Anzahl.'], [N / 10, 'schritt', `Das sind erst 10 %. Du brauchst ${p} %.`], [N - a, 'ablesen', 'Das sind alle, die nicht dazugehören.']), schritte: [['Wie viel sind 10 %?', N / 10], [`Wie viel sind ${p} %?`, a]] });
      }
    ]
  });
})();
