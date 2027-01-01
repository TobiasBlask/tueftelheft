// Fertigkeiten Klasse 5, Teil 1: natürliche Zahlen, Teiler, Flächen, Körper
(() => {
  const { z, aus, mische, ggt, kgv, rund, mi, tsd, zahl, wahl, big, tab, welt } = Werk;

  const { T } = Bau, tabelle = rows => ({ k: 'tabelle', rows });

  // ---------- Bilder ----------
  const ziffern = n => [...String(n)];
  /** Stellentafel. zeilen: [[Vorzeichen, Zahl oder Text], …] */
  const tafel = (...zeilen) => { const l = Math.max(...zeilen.map(([, n]) => ziffern(n).length)); return tabelle([['', ...['M', 'HT', 'ZT', 'T', 'H', 'Z', 'E'].slice(-l)], ...zeilen.map(([v, n]) => [v, ...ziffern(String(n).padStart(l)).map(c => c === ' ' ? '' : c)])]); };
  /** Zahl mit einer farbigen Ziffer (i von links ab 0) */
  const markiert = (n, i) => { const d = ziffern(n), l = d.length; return d.map((c, k) => (k === i ? `[${c}]` : c) + (k < l - 1 && (l - 1 - k) % 3 === 0 ? ' ' : '')).join(''); };
  /** Zahlenstrahl, bei dem Anfang und Ende beschriftet sind. marken: [[Schritt, Text], …] */
  const strahl = (a, b, n, marken) => { const X = i => 1 + i * 10 / n; return { k: 'figur', nogrid: true, label: 'Zahlenstrahl', poly: [[[[1, 0], [11, 0]]], ...Array.from({ length: n + 1 }, (_, i) => [[[X(i), -.25], [X(i), .25]]]), ...marken.map(([i]) => [[[X(i) - .28, 0], [X(i), .28], [X(i) + .28, 0], [X(i), -.28]], 'pink'])], lab: [[1, -.85, tsd(a)], [11, -.85, tsd(b)], ...marken.map(([i, t]) => [X(i), .8, t])] }; };
  /** Zerlegtes Rechteck. cols und rows: [[Text, Breite im Bild], …] */
  const feld = (cols, rows, mitte) => { const poly = [], lab = []; let y = 0; rows.forEach(([t, h], j) => { lab.push([.6, y + h / 2, t]); let x = 1.4; cols.forEach(([, w], i) => { poly.push([[[x, y], [x + w, y], [x + w, y + h], [x, y + h]], (i + j) % 2 ? 'gelb' : 'blau']); if (mitte) lab.push([x + w / 2, y + h / 2, mitte[j][i]]); x += w; }); y += h; }); let x = 1.4; cols.forEach(([t, w]) => { lab.push([x + w / 2, y + .5, t]); x += w; }); return { k: 'figur', nogrid: true, label: 'Zerlegtes Rechteck', poly, lab }; };
  /** Rechteck mit Beschriftung, passend verkleinert */
  const recht = (a, b, la, lb, mid, x) => { const f = Math.min(8 / a, 5 / b, x?.gitter ? 1 : 9); return { k: 'rects', plain: !x?.gitter, ...(x?.zaun ? { fence: true } : {}), list: [{ w: rund(a * f, 2), h: rund(x?.gitter ? b * f : Math.max(b * f, 1.2), 2), lw: la, lh: lb, ...(mid ? { mid } : {}) }] }; };

  // ---------- Natürliche Zahlen ----------
  Fertig('rechnen.runden', {
    merk: 'Schau auf die Ziffer rechts neben der Stelle, auf die du rundest: bis 4 runter, ab 5 hoch.',
    clip: [
      ['3 472 Fans im Stadion. Die Zeitung schreibt: rund 3 500.', big(['3 472 Fans', 'rund 3 500'])],
      ['Auf Hunderter runden heißt: Nimm den näheren.', { k: 'nl', min: 3400, max: 3500, step: 50, marks: { 3472: '3472' } }],
      ['Die Zahl liegt zwischen 3 400 und 3 500. Was ist näher?', { k: 'nl', min: 3400, max: 3500, step: 50, marks: { 3472: '3472' } }, { frage: ['3 400', '3 500'], ok: 1 }],
      ['Die Mitte ist 3 450. Die Zahl liegt dahinter: näher an 3 500.', { k: 'nl', min: 3400, max: 3500, step: 50, marks: { 3450: 'Mitte', 3472: '3472' } }],
      ['Die Ziffer rechts neben den Hundertern zeigt es: 7 ist größer als 5.', big('3 4[7]2')],
      ['Und 3 429? Die 2 ist kleiner als 5. Also runter: 3 400.', big(['3 4[2]9', 'rund 3 400'])],
      ['Ab 5 geht es hoch, bis 4 runter. Genau in der Mitte ist hoch abgemacht.', tab(['Ziffer', 'du rundest'], ['0 bis 4', 'runter'], ['5 bis 9', 'hoch'])]
    ],
    zeig: [
      ['Wir runden 2 846 auf Hunderter. Die Hunderterstelle ist die 8.', big('2 [8]46')],
      ['Die Zahl liegt also zwischen 2 800 und 2 900.', { k: 'nl', min: 2800, max: 2900, step: 50, marks: { 2846: '2846' } }],
      ['Rechts neben der 8 steht eine 4. Das ist weniger als 5, also geht es runter.', big('2 8[4]6')],
      ['Runter heißt: Die 8 bleibt stehen. Alle Ziffern dahinter werden zu Nullen.', big(['2 8[46]', '2 8[00]'])],
      ['Gerundet sind es 2 800. Du schreibst 2 846 ≈ 2 800. Das Zeichen ≈ heißt: ungefähr.', big('2 846 ≈ 2 800')]
    ],
    anders: [
      ['Stell dir eine Straße vor. Haltestellen gibt es nur bei 3 400 und 3 500.', { k: 'nl', min: 3400, max: 3500, step: 50, marks: { 3472: 'du' } }],
      ['Du stehst bei 3 472. Zu 3 500 sind es 28 Schritte, zu 3 400 sind es 72.', tab(['Haltestelle', 'Schritte'], ['3 400', '72'], ['3 500', '28'])],
      ['Du gehst zur näheren: 3 500.', big('3 500')]
    ],
    gen: [
      (s, r) => {
        const st = [10, 100, 1000][s - 1]; let n = z(r, 11 * st, 98 * st); if (n % st === 0) n += st / 10 * z(r, 1, 9);
        const u = Math.floor(n / st) * st, a = Math.round(n / st) * st, name = ['Zehner', 'Hunderter', 'Tausender'][s - 1], ziffer = Math.floor(n % st / (st / 10));
        return zahl(`Runde ${tsd(n)} auf ${name}.`, a, '', n % st === st / 2 ? 'Die Zahl liegt genau in der Mitte. Was gilt ab 5?' : `Liegt die Zahl näher an ${tsd(u)} oder an ${tsd(u + st)}?`, `Rechts neben der ${name}stelle steht eine ${ziffer}. ${n % st === st / 2 ? `Die Zahl liegt genau in der Mitte. Dann ist hoch abgemacht: ${tsd(a)}` : `${ziffer >= 5 ? 'Ab 5 geht es hoch' : 'Bis 4 geht es runter'}, denn ${tsd(n)} liegt näher an ${tsd(a)} als an ${tsd(a === u ? u + st : u)}`}.`,
          { k: 'nl', min: u, max: u + st, step: st / 2, marks: { [n]: `${n}` } }, {
            fallen: [[a === u ? u + st : u, 'regel', ziffer >= 5 ? `Neben der Stelle steht eine ${ziffer}. Ab 5 geht es hoch.` : `Neben der Stelle steht eine ${ziffer}. Unter 5 bleibt die Stelle gleich.`], [Math.round(n / (st * 10)) * st * 10, 'stelle', `Das ist eine Stelle zu grob. Gesucht sind ${name}.`], ...(st > 10 ? [[Math.round(n / (st / 10)) * st / 10, 'stelle', `Das ist noch zu genau. Gesucht sind ${name}.`]] : [])],
            schritte: [[`Welche Ziffer steht rechts neben der ${name}stelle?`, ziffer], ['Wie heißt also die gerundete Zahl?', a]]
          });
      }
    ]
  });
  Fertig('rechnen.sach', {
    merk: 'Erst fragen: Kommt etwas dazu, weg, mehrmals vor oder wird verteilt?',
    clip: [
      ['Textaufgabe? Ignorier kurz die Zahlen!', big('? ? ?')],
      ['Frag zuerst, was passiert: dazu, weg, mehrmals dasselbe oder verteilen?', tab(['Was passiert?', 'Rechne'], ['dazu', '+'], ['weg', '−'], ['mehrmals', '·'], ['verteilt', ':'])],
      ['6 Kisten, in jeder 24 Äpfel. Was passiert?', { k: 'model', total: '?', parts: ['24', '24', '24', '24', '24', '24'] }, { frage: ['mehrmals', 'verteilt'], ok: 0 }],
      ['Die 24 kommt 6-mal vor. Mehrmals dasselbe heißt malnehmen: 6 · 24 = 144.', { k: 'model', total: '6 · 24 = 144', parts: ['24', '24', '24', '24', '24', '24'] }],
      ['Jetzt andersherum: 144 Äpfel auf 6 Kisten verteilen. Dann teilst du: 144 : 6 = 24.', { k: 'model', total: '144', parts: ['24', '24', '24', '24', '24', '24'] }],
      ['Kommt etwas dazu, rechnest du plus. Geht etwas weg, rechnest du minus.', tab(['Was passiert?', 'Rechne'], ['dazu', '+'], ['weg', '−'], ['mehrmals', '·'], ['verteilt', ':'])]
    ],
    zeig: [
      ['6 Kisten mit je 24 Äpfeln. Wie viele sind es zusammen?', { k: 'model', total: '?', parts: ['24', '24', '24', '24', '24', '24'] }],
      ['Jede Kiste ist gleich voll. Dieselbe Zahl kommt also mehrmals vor.', { k: 'model', total: '?', parts: ['24', '24', '24', '24', '24', '24'] }],
      ['Mehrmals dasselbe heißt malnehmen.', big('6 · 24')],
      ['Es sind 144 Äpfel.', big('6 · 24 = 144')]
    ],
    anders: [
      ['Spiel es mit kleinen Zahlen durch: 2 Kisten mit je 3 Äpfeln.', { k: 'model', total: '?', parts: ['3', '3'] }],
      ['Das sind 6. Du hast 2 · 3 gerechnet.', big('2 · 3 = 6')],
      ['Mit großen Zahlen geht es genauso.', big('6 · 24 = 144')]
    ],
    gen: [
      (s, r) => {
        const w = welt(r), a = z(r, 3, 4 + 3 * s), b = z(r, ...[[4, 9], [12, 25], [26, 60]][s - 1]);
        return zahl(`${a} ${w.kisten}, überall sind ${b} ${w.dinge} drin. Wie viele ${w.dinge} sind es zusammen?`, a * b, '', 'Überall ist gleich viel drin. Welche Rechenart passt dazu?', `Die ${b} kommt ${a}-mal vor. Mehrmals dasselbe heißt malnehmen: ${a} · ${b} = ${a * b}. Es sind ${a * b} ${w.dinge}.`, { k: 'model', total: '?', parts: Array(Math.min(a, 6)).fill(`${b}`).concat(a > 6 ? ['…'] : []) }, { fallen: [[a + b, 'operation', `${a} ist die Zahl der ${w.kisten}, nicht der ${w.dinge}. Die ${b} kommt ${a}-mal vor.`]] });
      },
      (s, r) => {
        const w = welt(r), a = z(r, 3, 4 + 2 * s), b = z(r, ...[[4, 9], [11, 19], [21, 48]][s - 1]);
        return zahl(`${a * b} ${w.dinge} werden gerecht auf ${a} ${w.kisten} verteilt. Wie viele sind es je ${w.kiste}?`, b, '', 'Gerecht verteilen: Welche Rechenart ist das?', `Verteilen heißt teilen: ${a * b} : ${a} = ${b}. Probe: ${a} · ${b} = ${a * b}. Je ${w.kiste} sind es ${b} ${w.dinge}.`, { k: 'model', total: `${a * b}`, parts: Array(a).fill('?') }, { fallen: [[a * b - a, 'operation', 'Verteilen heißt teilen, nicht abziehen.'], [a * b * a, 'operation', 'Es werden nicht mehr, sie werden aufgeteilt.']] });
      }
    ]
  });
  const EIN = ['', 'ein', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'], ZIG = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
  const bis999 = n => { const h = Math.floor(n / 100), k = n % 100; return (h ? `${EIN[h]}hundert\u00AD` : '') + (k === 1 ? 'eins' : k < 20 ? EIN[k] : (k % 10 ? `${EIN[k % 10]}und` : '') + ZIG[Math.floor(k / 10)]); };
  const wort = n => `${bis999(Math.floor(n / 1000))}tausend\u00AD${bis999(n % 1000)}`;

  Fertig('rechnen.stellen', {
    merk: 'Teile die Zahl von hinten in Dreierpäckchen. Leere Plätze bekommen eine Null.',
    clip: [
      ['Eine Null vergessen, und 3 600 € sind weg!', big('4 [0]00 €')],
      ['Aus 4 000 € werden 400 €.', big(['4 000 €', '↓', '400 €'])],
      ['Der Platz bestimmt den Wert: Dieselbe 4 ist erst 4 Tausender, dann 4 Hunderter.', tafel(['', 4000], ['', 400])],
      ['Viertausendsieben: 4 Tausender und 7 Einer. Welche Zahl ist das?', tabelle([['T', 'H', 'Z', 'E'], ['4', '…', '…', '7']]), { frage: ['407', '4 007'], ok: 1 }],
      ['Leere Plätze bekommen eine Null: 4 007.', tafel(['', 4007])],
      ['Lange Zahlen teilst du von hinten in Dreierpäckchen.', big('3 045 007')],
      ['Lies jedes Päckchen einzeln: 3 Millionen, 45 Tausend, 7.', big(['3 Millionen', '45 Tausend', '7'])]
    ],
    zeig: [
      ['Wir schreiben fünftausenddreißig als Zahl.', tabelle([['T', 'H', 'Z', 'E'], ['…', '…', '…', '…']])],
      ['Es sind 5 Tausender. Hunderter hören wir keine.', tabelle([['T', 'H', 'Z', 'E'], ['5', '0', '…', '…']])],
      ['Dreißig sind 3 Zehner. Einer gibt es keine.', tabelle([['T', 'H', 'Z', 'E'], ['5', '0', '3', '0']])],
      ['Die Zahl heißt 5 030.', big('5 030')]
    ],
    anders: [
      ['Denk an Geld. Du legst 5 Tausender und 3 Zehner auf den Tisch.', { k: 'model', total: '5 030 €', parts: ['5 · 1 000 €', '3 · 10 €'] }],
      ['Zähle zusammen: 5 000 € und 30 € sind 5 030 €.', big(['5 000', '+ 30', '= 5 030'])],
      ['Die Nullen halten die Plätze frei. Ohne sie wären es 53 €.', big(['5 [0]3[0] €', '53 €'])]
    ],
    gen: [
      (s, r) => {
        if (s === 3) {
          const m = z(r, 2, 9), t = aus(r, [z(r, 2, 9), z(r, 11, 98)]), e = aus(r, [z(r, 2, 9), z(r, 11, 98), z(r, 101, 989)]), n = m * 1e6 + t * 1000 + e;
          return zahl(`Schreibe mit Ziffern: ${m} Millionen ${t} Tausend ${e}`, n, '', 'Hinter den Millionen kommen zwei Päckchen mit je drei Ziffern.', `Hinter den Millionen hat jedes Päckchen drei Plätze. Aus ${t} Tausend wird ${String(t).padStart(3, '0')}${e < 100 ? `, aus ${e} wird ${String(e).padStart(3, '0')}` : ''}. Zusammen: ${tsd(n)}.`, big([`${m} Millionen`, `${t} Tausend`, `${e}`]),
            { fallen: [[+`${m}${t}${e}`, 'stelle', 'Hier fehlen Nullen. Jedes Päckchen hinter den Millionen braucht drei Ziffern.'], [+`${m}${t}${String(e).padStart(3, '0')}`, 'stelle', 'Das Päckchen mit den Tausendern braucht auch drei Ziffern.'], [+`${m}${String(t).padStart(3, '0')}${e}`, 'stelle', 'Das letzte Päckchen braucht auch drei Ziffern.']], schritte: [['Wie viele sind es ohne die Millionen?', t * 1000 + e], ['Und jetzt mit den Millionen?', n]] });
        }
        const t = s === 1 ? z(r, 2, 9) : z(r, 12, 98), e = aus(r, [z(r, 2, 9), 10 * z(r, 1, 9), z(r, 13, 98), 100 * z(r, 2, 9) + z(r, 2, 9)]), n = t * 1000 + e;
        return zahl(`Schreibe mit Ziffern: ${wort(n)}`, n, '', 'Trage die Zahl in die Tafel ein. Leere Plätze bekommen eine Null.', `Du hörst ${t} Tausender. Dahinter gehören drei Ziffern. ${e > 99 ? `Du hörst ${Math.floor(e / 100)} Hunderter, keinen Zehner und ${e % 10} Einer. Der leere Platz bekommt eine Null` :`Die ${e} hat nur ${e < 10 ? 'eine' : 'zwei'}, davor ${e < 10 ? 'kommen zwei Nullen' : 'kommt eine Null'}`}: ${tsd(n)}.`, tabelle(s === 1 ? [['T', 'H', 'Z', 'E'], ['…', '…', '…', '…']] : [['ZT', 'T', 'H', 'Z', 'E'], ['…', '…', '…', '…', '…']]),
          { fallen: [[+`${t * 1000}${e}`, 'stelle', `Du hast ${tsd(t * 1000)} und ${e} hintereinander geschrieben. Die ${e} gehört in die letzten drei Plätze.`], [+String(n).replace(/0/g, ''), 'stelle', 'Auch ein leerer Platz braucht eine Null. Zähle, wie viele Ziffern du hast.'], [+`${t}${e}`, 'stelle', 'Hinter den Tausendern kommen immer drei Ziffern.']], schritte: [['Wie viele Tausender hörst du?', t], ['Welche Zahl bleibt hinter „tausend“ übrig?', e], ['Setze beides zusammen. Wie heißt die Zahl?', n]] });
      },
      (s, r) => {
        const l = s === 1 ? z(r, 3, 4) : s === 2 ? 5 : z(r, 6, 7), d = mische(r, [1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, l), n = +d.join(''), i = z(r, 0, l - 2), p = l - 1 - i, a = d[i] * 10 ** p;
        return zahl(`Wie viel ist die markierte Ziffer ${d[i]} in dieser Zahl wert?`, a, '', 'Zähle die Plätze rechts daneben. Jeder Platz macht die Ziffer zehnmal so viel wert.', `Rechts neben der ${d[i]} ${p === 1 ? 'steht noch eine Ziffer' : `stehen noch ${p} Ziffern`}. Also steht sie auf dem Platz der ${['', 'Zehner', 'Hunderter', 'Tausender', 'Zehntausender', 'Hunderttausender', 'Millionen'][p]}. Dort ist sie ${tsd(a)} wert.`, big(markiert(n, i)),
          { fallen: [[d[i], 'begriff', 'Das ist die Ziffer selbst. Gefragt ist, wie viel sie an ihrem Platz wert ist.'], [a / 10, 'stelle', 'Du bist einen Platz zu weit rechts. Zähle die Plätze hinter der Ziffer noch einmal.'], [a * 10, 'stelle', 'Du bist einen Platz zu weit links. Zähle die Plätze hinter der Ziffer noch einmal.'], [n % 10 ** (p + 1), 'ablesen', 'Du hast die Ziffern dahinter mitgenommen. Gefragt ist die markierte allein.']], schritte: [['Wie viele Ziffern stehen rechts von der markierten?', p], ['Jede davon wird zur Null. Wie viel ist die markierte Ziffer wert?', a]] });
      },
      (s, r) => {
        const k = 10 ** (s + 1), d = z(r, 1, 8), voll = (d + (s > 1 ? 10 * z(r, 1, 8) : 0) + 1) * k, vor = r() < .5;
        return vor ? zahl(`Welche Zahl kommt direkt vor ${tsd(voll)}?`, voll - 1, '', 'Zähle eins zurück. Welche Plätze ändern sich?', `Hinten stehen nur Nullen. Dort kannst du nichts wegnehmen, also holst du von links. Aus der ${d + 1} davor wird ${d}, aus den Nullen werden Neunen: ${tsd(voll - 1)}.`, tabelle([['davor', 'Zahl', 'danach'], ['…', tsd(voll), tsd(voll + 1)]]), { fallen: [[voll + 1, 'begriff', 'Das ist die Zahl danach. Gesucht ist die davor.'], [voll - 10, 'stelle', 'Du bist 10 zurückgegangen. Gesucht ist ein Schritt zurück.'], [voll - k / 10, 'stelle', 'Das war ein zu großer Schritt zurück. Es geht um einen einzigen.']] })
          : zahl(`Welche Zahl kommt direkt nach ${tsd(voll - 1)}?`, voll, '', 'Zähle eins dazu. Aus jeder 9 am Ende wird eine 0.', `Hinten: 9 + 1 = 10. Es bleibt eine 0, die 1 wandert nach links. Das geht bei jeder 9 so. Erst aus der ${d} wird ${d + 1}: ${tsd(voll)}.`, tabelle([['davor', 'Zahl', 'danach'], [tsd(voll - 2), tsd(voll - 1), '…']]), { fallen: [[voll - k, 'rechnen', 'Die Neunen sind zu Nullen geworden. Die Eins muss noch zum nächsten Platz weiter.'], [voll - 2, 'begriff', 'Das ist die Zahl davor. Gesucht ist die danach.'], [voll * 10, 'stelle', 'Da ist eine Null zu viel. Vergleiche, wie lang die Zahlen sind.']] });
      }
    ]
  });
  Fertig('rechnen.ordnen', {
    merk: 'Finde zuerst heraus, wie groß ein Schritt am Zahlenstrahl ist.',
    clip: [
      ['Nur 0 und 500 stehen da. Welche Zahl ist der Punkt?', strahl(0, 500, 10, [[7, '?']])],
      ['Zähl zuerst die Schritte von 0 bis 500. Es sind 10.', strahl(0, 500, 10, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => [i, `${i}`]))],
      ['10 Schritte bis 500. Wie groß ist einer?', strahl(0, 500, 10, [[1, '?']]), { frage: ['10', '50'], ok: 1 }],
      ['500 geteilt durch 10. Ein Schritt ist 50!', strahl(0, 500, 10, [[1, '50']])],
      ['Der Punkt liegt 7 Schritte nach der 0. 7 mal 50 sind 350.', strahl(0, 500, 10, [[7, '350']])],
      ['Die 150 liegt weiter links. Weiter rechts heißt immer: größer.', strahl(0, 500, 10, [[3, '150'], [7, '350']])]
    ],
    zeig: [
      ['Welche Zahl gehört zum Fragezeichen?', strahl(200, 400, 10, [[3, '?']])],
      ['Von 200 bis 400 sind es 200. Dazwischen liegen 10 Schritte.', big('400 − 200 = 200')],
      ['Ein Schritt ist also 20 groß.', big('200 : 10 = 20')],
      ['3 Schritte ab 200: Das sind 60 mehr.', strahl(200, 400, 10, [[1, '220'], [3, '?']])],
      ['Die Zahl ist 260.', strahl(200, 400, 10, [[3, '260']])]
    ],
    anders: [
      ['Du kannst die Schrittgröße auch ausprobieren. Zähl in Zehnern mit: 10, 20, 30.', strahl(0, 500, 10, [[1, '10'], [2, '20'], [3, '30']])],
      ['So wärst du am letzten Strich bei 100. Dort steht aber 500. Zehner passen nicht.', strahl(0, 500, 10, [[10, '100?']])],
      ['Zähl in Fünfzigern: 50, 100, 150 und so weiter. Am letzten Strich landest du genau bei 500.', strahl(0, 500, 10, [[1, '50'], [3, '150'], [10, '500']])],
      ['Die Probe am letzten Strich zeigt dir, ob deine Schrittgröße stimmt.', strahl(0, 500, 10, [[1, '50'], [10, '500']])]
    ],
    gen: [
      (s, r) => {
        const n = aus(r, [5, 10]), w = aus(r, [[2, 5, 10], [20, 25, 50], [200, 250, 500]][s - 1]), a = s === 1 ? 0 : n * w * z(r, 1, 4), b = a + n * w, i = z(r, 2, n - 1), x = a + i * w;
        return zahl('Welche Zahl gehört zum Fragezeichen?', x, '', `Wie viele Schritte sind es von ${tsd(a)} bis ${tsd(b)}? Wie groß ist dann einer?`, `Von ${tsd(a)} bis ${tsd(b)} sind es ${tsd(n * w)}. Das sind ${n} Schritte, also ist einer ${w} groß. Das Fragezeichen liegt ${i} Schritte nach ${tsd(a)}: ${a ? `${tsd(a)} + ` : ''}${i} · ${w} = ${tsd(x)}.`, strahl(a, b, n, [[i, '?']]),
          { fallen: [[a + i, 'ablesen', 'Du hast jeden Schritt als 1 gezählt. Hier ist ein Schritt größer.'], [a + 10 * i, 'ablesen', 'Du hast jeden Schritt als 10 gezählt. Prüfe, ob du damit am Ende ankommst.'], [x + w, 'ablesen', 'Du bist einen Schritt zu weit. Der Strich am Anfang zählt noch nicht mit.'], [x - w, 'ablesen', 'Da fehlt ein Schritt. Zähle die Lücken, nicht die Striche dazwischen.'], ...(a ? [[i * w, 'schritt', `Der Strahl beginnt nicht bei 0. Er beginnt bei ${tsd(a)}.`]] : [])], schritte: [['Wie viele Schritte sind es vom Anfang bis zum Ende?', n], ['Wie groß ist ein Schritt?', w], ['Welche Zahl gehört zum Fragezeichen?', x]] });
      },
      (s, r) => {
        const k = 10 ** (s + 1), gross = k * 10 + z(r, 11, k - 1), neun = z(r, 7, 9) * k + z(r, k / 2, k * .9 - 1), klein = k * 10 - z(r, 1, 9), lang = tsd(gross), o = r() < .5;
        return o ? wahl(r, 'Welche Zahl ist am größten?', lang, [[tsd(neun), 'stelle', 'Sie beginnt mit einer größeren Ziffer, hat aber weniger Stellen.'], [tsd(klein), 'stelle', 'Viele Neunen sehen groß aus. Zähle die Stellen.']], 'Zähle zuerst, wie viele Stellen jede Zahl hat.', `${lang} hat ${s + 3} Stellen, die anderen nur ${s + 2}. Jede Zahl mit ${s + 3} Stellen ist größer als jede mit ${s + 2}. Die Ziffern vergleichst du erst bei gleich langen Zahlen.`, tafel(...mische(r, [gross, neun, klein]).map(n => ['', n])))
          : (() => { const t = z(r, 2, 8), h = mische(r, [1, 3, 6, 8]), l = [h[0], h[1], h[2]].map(v => (t * 10 + v) * k / 10 + z(r, 1, k / 10 - 1)).sort((x, y) => y - x), v = Math.floor(l[0] / (k / 10)) % 10; return wahl(r, 'Welche Zahl ist am größten?', tsd(l[0]), [[tsd(l[1]), 'ablesen', 'Vorne sind alle gleich. Vergleiche die zweite Ziffer von links.'], [tsd(l[2]), 'ablesen', 'Schau auf die zweite Ziffer von links. Sie entscheidet hier.']], 'Vergleiche Ziffer für Ziffer von links nach rechts.', `Alle drei Zahlen sind gleich lang. Dann vergleichst du von links. Die erste Ziffer ist überall ${t}. Also entscheidet die zweite. Dort ist die ${v} am größten: ${tsd(l[0])}.`, tafel(...mische(r, l).map(n => ['', n]))); })();
      },
      (s, r) => {
        const h = z(r, 2, 9) * [5, 50, 250][s - 1], a = z(r, 1, 9) * [10, 100, 1000][s - 1], b = a + 2 * h, m = a + h;
        return zahl(`Welche Zahl liegt genau in der Mitte zwischen ${tsd(a)} und ${tsd(b)}?`, m, '', 'Wie weit sind die beiden Zahlen auseinander? Geh davon die Hälfte.', `Die Mitte ist von beiden Zahlen gleich weit weg. Der Abstand ist ${tsd(2 * h)}, die Hälfte ${tsd(h)}. So weit gehst du ab ${tsd(a)}: ${tsd(a)} + ${tsd(h)} = ${tsd(m)}.`, strahl(a, b, 2, [[1, '?']]),
          { fallen: [[2 * h, 'schritt', 'Das ist der Abstand der beiden Zahlen. Geh jetzt davon die Hälfte.'], [h, 'schritt', `Das ist der halbe Abstand. Geh ihn jetzt von ${tsd(a)} aus los.`], [a + b, 'schritt', 'Du hast beide addiert. Davon brauchst du noch die Hälfte.']], schritte: [['Wie weit liegen die Zahlen auseinander?', 2 * h], ['Wie viel ist die Hälfte davon?', h], [`Geh so weit ab ${tsd(a)}. Wo bist du?`, m]] });
      }
    ]
  });
  Fertig('rechnen.ueberschlag', {
    merk: 'Runde zuerst, rechne dann im Kopf. So merkst du Tippfehler sofort.',
    clip: [
      ['Der Taschenrechner sagt 98,80. Kann das sein?', big(['19 · 52', '= 98,80 ?'])],
      ['Prüf es mit einem Überschlag: Runde die Zahlen und rechne im Kopf.', big('19 · 52')],
      ['19 ist fast 20, 52 ist fast 50. Das Zeichen im Bild heißt: ungefähr.', big(['19 · 52', '≈ [20] · [50]'])],
      ['20 mal 50, das sind …', big('20 · 50 = ?'), { frage: ['100', '1 000'], ok: 1 }],
      ['2 mal 5 sind 10. Dazu die zwei Nullen: 1 000.', big(['[2]0 · [5]0', '= [10]00'])],
      ['98,80 ist viel zu klein. Da hat sich jemand vertippt.', big(['≈ 1 000', '98,80 ?'])],
      ['Genau sind es 988. Der Überschlag war nah dran.', { k: 'nl', min: 960, max: 1040, step: 40, marks: { 988: '988' } }]
    ],
    zeig: [
      ['Wir überschlagen 38 · 61.', big('38 · 61')],
      ['Runde beide auf Zehner: 38 wird 40, 61 wird 60.', big('≈ [40] · [60]')],
      ['Rechne 4 · 6 = 24 und hänge zwei Nullen an.', big('40 · 60 = 2 400')],
      ['Der Überschlag ist 2 400. Genau sind es 2 318, das liegt in der Nähe.', big(['38 · 61 ≈ 2 400', 'genau: 2 318'])]
    ],
    anders: [
      ['Du stehst an der Kasse: 19 €, 32 € und 48 €. Reichen 110 €?', { k: 'model', total: '? €', parts: ['19 €', '32 €', '48 €'] }],
      ['Mach bequeme Preise daraus: 20 €, 30 € und 50 €.', { k: 'model', total: '100 €', parts: ['20 €', '30 €', '50 €'] }],
      ['Das sind ungefähr 100 €. Dein Geld reicht.', big('≈ 100 €')]
    ],
    gen: [
      (s, r) => {
        const krumm = (lo, hi, st) => { let n; do n = z(r, lo, hi); while (n % st === 0 || n % st === st / 2); return n; }, R = (n, st) => Math.round(n / st) * st;
        const a = s < 3 ? krumm(16, 94, 10) : krumm(170, 930, 100), b = s === 1 ? z(r, 3, 9) : krumm(16, 94, 10), sa = s < 3 ? 10 : 100, ra = R(a, sa), rb = s === 1 ? b : R(b, 10), x = ra * rb, fa = ra > a ? ra - sa : ra + sa;
        return zahl(`Überschlage ${a} · ${b}. Runde ${s === 1 ? `die ${a} auf Zehner` : s === 2 ? 'beide Zahlen auf Zehner' : `die ${a} auf Hunderter und die ${b} auf Zehner`} und rechne dann.`, x, '', 'Beim Runden zählt die Ziffer rechts neben der Stelle. Ab 5 geht es hoch.', `Mit runden Zahlen rechnest du im Kopf. Aus ${a} wird ${ra}${s > 1 ? `, aus ${b} wird ${rb}` : ''}. ${ra} · ${rb} = ${tsd(x)}. Genau sind es ${tsd(a * b)}.`, big([`${a} · ${b}`, s === 1 ? `≈ ? · ${b}` : '≈ ? · ?']),
          { fallen: [[a * b, 'begriff', 'Das ist das genaue Ergebnis. Beim Überschlag rundest du zuerst.'], [x / 10, 'stelle', 'Hier fehlt eine Null. Zähle die Nullen der gerundeten Zahlen.'], [x * 10, 'stelle', 'Hier ist eine Null zu viel. Zähle die Nullen der gerundeten Zahlen.'], [fa * rb, 'regel', `Rechne mit der näheren Zahl. Liegt ${a} näher an ${Math.min(ra, fa)} oder an ${Math.max(ra, fa)}?`]], schritte: [[`Runde ${a} auf ${s < 3 ? 'Zehner' : 'Hunderter'}.`, ra], ...(s > 1 ? [[`Runde ${b} auf Zehner.`, rb]] : []), ['Nimm die gerundeten Zahlen mal.', x]] });
      },
      (s, r) => {
        const st = [10, 100, 1000][s - 1], krumm = () => { let n; do n = z(r, 11 * st / 10, 9 * st); while (n % st === 0 || n % st === st / 2 || n < st); return n; }, a = krumm(), b = krumm(), ra = Math.round(a / st) * st, rb = Math.round(b / st) * st, x = ra + rb, name = ['Zehner', 'Hunderter', 'Tausender'][s - 1];
        return zahl(`Überschlage ${tsd(a)} + ${tsd(b)}. Runde beide Zahlen auf ${name} und rechne dann.`, x, '', 'Erst runden, dann addieren.', `Mit runden Zahlen rechnest du im Kopf. Aus ${tsd(a)} wird ${tsd(ra)}, aus ${tsd(b)} wird ${tsd(rb)}. ${tsd(ra)} + ${tsd(rb)} = ${tsd(x)}. Genau sind es ${tsd(a + b)}.`, big([`${tsd(a)} + ${tsd(b)}`, '≈ ? + ?']),
          { fallen: [[a + b, 'begriff', 'Das ist das genaue Ergebnis. Beim Überschlag rundest du zuerst.'], [Math.floor(a / st) * st + Math.floor(b / st) * st, 'regel', `Du hast beide abgerundet. Prüfe bei jeder Zahl, welcher ${name} näher liegt.`], [Math.round((a + b) / st) * st, 'schritt', 'Du hast erst gerechnet und dann gerundet. Beim Überschlag ist es andersherum.']], schritte: [[`Runde ${tsd(a)} auf ${name}.`, ra], [`Runde ${tsd(b)} auf ${name}.`, rb], ['Addiere die gerundeten Zahlen.', x]] });
      },
      (s, r) => {
        const a = s === 1 ? z(r, 3, 9) : 10 * z(r, 2, 8) + aus(r, [-1, 1]), b = s < 3 ? 10 * z(r, 3, 9) + aus(r, [-2, -1, 1, 2]) : 100 * z(r, 2, 8) + aus(r, [-3, -2, 2, 3]), x = a * b, ra = s === 1 ? a : Math.round(a / 10) * 10, rb = s < 3 ? Math.round(b / 10) * 10 : Math.round(b / 100) * 100, k = Math.round(x / 10);
        return wahl(r, `Welches Ergebnis kann bei ${a} · ${b} stimmen? Ein Überschlag genügt.`, tsd(x), [[tsd(k), 'stelle', 'Das ist viel zu klein. Zähle beim Überschlag die Nullen.'], [tsd(x * 10), 'stelle', 'Das ist viel zu groß. Zähle beim Überschlag die Nullen.']], `Rechne ${ra} · ${rb}.`, `Runde und rechne im Kopf: ${ra} · ${rb} = ${tsd(ra * rb)}. Nur ${tsd(x)} liegt in der Nähe. Die anderen Zahlen sind viel zu klein oder viel zu groß.`, big([`${a} · ${b}`, '≈ ?']));
      }
    ]
  });
  // Typische Fehler beim schriftlichen Rechnen
  const ohneUebertrag = (a, b) => { let x = 0, p = 1; const top = 10 ** (String(Math.max(a, b)).length - 1); for (; p <= top; p *= 10) { const d = Math.floor(a / p) % 10 + Math.floor(b / p) % 10; x += (p === top ? d : d % 10) * p; } return x; };
  const jeZiffer = (a, b) => { let x = 0; for (let p = 1; p <= a; p *= 10) x += Math.abs(Math.floor(a / p) % 10 - Math.floor(b / p) % 10) * p; return x; };
  Fertig('rechnen.plusminus', {
    merk: 'Einer unter Einer. Plus: Ab 10 wandert 1 nach links. Minus: Reicht es nicht, hol 10 von links.',
    clip: [
      ['27 + 15 = 312? Da ist etwas verrutscht!', big('27 + 15 = 312')],
      ['7 + 5 sind 12. Für die 12 ist aber kein Platz.', tabelle([['', 'Z', 'E'], ['', '2', '7'], ['+', '1', '5'], ['', '…', '12']])],
      ['Wohin mit der 1 von der 12?', big('[1]2'), { frage: ['zu den Zehnern', 'weglassen'], ok: 0 }],
      ['10 Einer sind ein Zehner. Der wandert nach links!', tabelle([['', 'Z', 'E'], ['', '2 + 1', '7'], ['+', '1', '5'], ['', '…', '2']])],
      ['Das ist der Übertrag. Bei den Zehnern zählt er mit: 2 und 1 und 1 sind 4. Also 42.', tabelle([['', 'Z', 'E'], ['', '2 + 1', '7'], ['+', '1', '5'], ['', '4', '2']])],
      ['Jetzt minus: 42 − 15. Bei den Einern geht 2 − 5 nicht.', tabelle([['', 'Z', 'E'], ['', '4', '2'], ['−', '1', '5'], ['', '…', '…']])],
      ['Hol dir einen Zehner. Er ist 10 Einer wert: 12 − 5 = 7.', tabelle([['', 'Z', 'E'], ['', '3', '12'], ['−', '1', '5'], ['', '…', '7']])],
      ['Von 4 Zehnern sind noch 3 da. 3 − 1 = 2. Ergebnis: 27.', tabelle([['', 'Z', 'E'], ['', '3', '12'], ['−', '1', '5'], ['', '2', '7']])]
    ],
    zeig: [
      ['Wir rechnen 523 − 187. Einer unter Einer.', tafel(['', 523], ['−', 187])],
      ['Einer: 3 − 7 geht nicht. Hol einen Zehner: 13 − 7 = 6.', tafel(['', 523], ['−', 187], ['', '  6'])],
      ['Zehner: Von 2 ist noch 1 da. Hol einen Hunderter: 11 − 8 = 3.', tafel(['', 523], ['−', 187], ['', ' 36'])],
      ['Hunderter: Von 5 sind noch 4 da. 4 − 1 = 3.', tafel(['', 523], ['−', 187], ['', 336])],
      ['Probe: 336 + 187 = 523. Es stimmt.', big('336 + 187 = 523')]
    ],
    anders: [
      ['Minus geht auch als Weg: Lauf von 187 bis 523.', strahl(187, 523, 1, [])],
      ['Von 187 bis 200 sind es 13. Von 200 bis 523 sind es 323.', { k: 'model', total: '523 − 187', parts: ['13', '323'] }],
      ['Zusammen: 13 + 323 = 336.', big('13 + 323 = 336')]
    ],
    gen: [
      (s, r) => {
        const [lo, hi] = [[26, 189], [1250, 7900], [12500, 78000]][s - 1]; let a, b; do { a = z(r, lo, hi); b = z(r, lo, hi); } while (ohneUebertrag(a, b) === a + b || b % 1000 === 0);
        // Rechenweg Spalte für Spalte, von den Einern aus
        const weg = []; for (let i = 0, p = 1, u = 0; p <= Math.max(a, b); i++, p *= 10) { const x = Math.floor(a / p) % 10, y = Math.floor(b / p) % 10, sum = x + y + u, l = u ? [...(p <= a ? [x] : []), ...(p <= b ? [y] : []), 'Übertrag 1'] : [x, y].filter(v => v > 0); weg.push(`${['Einer', 'Zehner', 'Hunderter', 'Tausender', 'Zehntausender'][i]}: ${l.length > 1 ? `${l.join(' + ')} = ` : ''}${sum}.`); u = sum > 9 ? 1 : 0; }
        return zahl(`Rechne ${tsd(a)} + ${tsd(b)}.`, a + b, '', 'Beginne hinten bei den Einern. Ab 10 wandert eine 1 nach links.', [`Zehn Einer sind ein Zehner. Darum wandert ab 10 eine 1 nach links. ${weg.join(' ')}`, `Zehn Einer sind ein Zehner. Darum wandert ab 10 eine 1 nach links. ${weg.join(' ').replace(/Übertrag 1/g, '1')}`, `10 Einer sind 1 Zehner: Ab 10 wandert 1 nach links. ${weg.join(' ').replace(/Übertrag 1/g, '1')}`].map(t => `${t} Ergebnis: ${tsd(a + b)}.`).find((t, i) => t.length <= 200 || i === 2), tafel(['', a], ['+', b]), { fallen: [[ohneUebertrag(a, b), 'rechnen', 'Hier fehlt der Übertrag. Ab 10 wandert eine 1 eine Stelle nach links.'], [Math.abs(a - b), 'operation', 'Du hast minus gerechnet. Schau auf das Zeichen.']], ...(s === 1 ? {} : { schritte: [[`Rechne zuerst ${tsd(a)} + ${tsd(b - b % 1000)}.`, a + b - b % 1000], [`Jetzt noch + ${b % 1000}.`, a + b]] }) });
      },
      (s, r) => {
        const [lo, hi] = [[120, 640], [2100, 9400], [21000, 94000]][s - 1]; let a, b; do { a = z(r, lo, hi); b = z(r, Math.round(lo / 3), a - Math.round(lo / 6)); } while (jeZiffer(a, b) === a - b || b % 10 === 0);
        const t = b - b % 10 ** (String(b).length - 1);
        // Rechenweg Spalte für Spalte: x ist die obere Ziffer nach dem Holen
        const weg = []; let null9 = -1; for (let i = 0, p = 1, g = 0; p <= a; i++, p *= 10) { const y = Math.floor(b / p) % 10, h = g; let x = Math.floor(a / p) % 10 - g; if (x < 0 && null9 < 0) null9 = i; g = x < y ? 1 : 0; if (g) x += 10; weg.push(`${['Einer', 'Zehner', 'Hunderter', 'Tausender', 'Zehntausender'][i]}: ${y || g ? `${x} − ${y} = ` : h ? 'noch ' : ''}${x - y}.`); }
        const kurz = (null9 < 0 ? [''] : ['Die 0 holt selbst 10 und gibt 1 ab: ', '10 − 1 = 9, ']).map(n => `Reicht es oben nicht, hol 10 von links. Dort ist dann 1 weniger. ${weg.map((t, i) => i === null9 ? t.replace(': ', `: ${n}`) : t).join(' ')} Ergebnis: ${tsd(a - b)}.`).find(t => t.length <= 200) || `Reicht es nicht, hol 10 von links. Dort fehlt 1. Aus 0 wird 10 − 1. ${weg.join(' ')} Ergebnis: ${tsd(a - b)}.`, probe = ` Probe: ${tsd(a - b)} + ${tsd(b)} = ${tsd(a)}.`, warum = kurz.length + probe.length <= 200 ? kurz + probe : kurz;
        return zahl(`Rechne ${tsd(a)} − ${tsd(b)}.`, a - b, '', 'Beginne bei den Einern. Reicht es oben nicht, hol dir zehn vom Nachbarn links.', warum, tafel(['', a], ['−', b]), { fallen: [[jeZiffer(a, b), 'rechnen', 'Du hast in jeder Spalte klein von groß abgezogen. Es geht immer oben minus unten.'], [a + b, 'operation', 'Du hast plus gerechnet. Schau auf das Zeichen.'], ...[10, 100, 1000].filter(p => a % p < b % p).map(p => [a - b + p, 'rechnen', `Der geholte ${{ 10: 'Zehner', 100: 'Hunderter', 1000: 'Tausender' }[p]} fehlt beim Nachbarn. Zieh ihn dort noch ab.`])], schritte: [[`Rechne zuerst ${tsd(a)} − ${tsd(t)}.`, a - t], [`Jetzt noch − ${tsd(b - t)}.`, a - b]] });
      },
      (s, r) => {
        const k = [1, 10, 100][s - 1]; let a, b; do { a = z(r, 210 * k, 890 * k); b = z(r, 60 * k, a - 40 * k); } while (a % 10 === 0 || jeZiffer(a, b) === a - b);
        const [q, plus, e, satz] = aus(r, [[`In ${s === 3 ? 'einem Stadion' : 'einer Halle'} sind ${tsd(a)} Plätze. ${tsd(b)} sind besetzt. Wie viele sind noch frei?`, 0, '', `Es sind noch ${tsd(a - b)} Plätze frei.`], [`Ein Video hatte gestern ${tsd(a)} Aufrufe. Heute kommen ${tsd(b)} dazu. Wie viele sind es jetzt?`, 1, '', `Jetzt sind es ${tsd(a + b)} Aufrufe.`], [`Im Turm sind ${tsd(a)} Steine verbaut, in der Mauer ${tsd(b)}. Wie viele Steine sind es zusammen?`, 1, '', `Zusammen sind es ${tsd(a + b)} Steine.`], (o => [`${o} A sammelt ${tsd(a)} €, ${o} B ${tsd(b)} €. Wie viel Euro mehr hat ${o} A?`, 0, '€', `Es sind ${tsd(a - b)} € mehr.`])(s === 3 ? 'Stadt' : 'Schule'), [s === 3 ? `Ein Buch hat ${tsd(a)} Wörter. ${tsd(b)} hast du schon gelesen. Wie viele fehlen noch?` : `Ein Puzzle hat ${tsd(a)} Teile. ${tsd(b)} Teile liegen schon. Wie viele fehlen noch?`, 0, '', `Es fehlen noch ${tsd(a - b)} ${s === 3 ? 'Wörter' : 'Teile'}.`]]), x = plus ? a + b : a - b;
        return zahl(q, x, e, 'Wird es mehr oder weniger? Überlege zuerst das, dann rechne.', `${plus ? 'Beide Mengen kommen zusammen. Es wird also mehr, du rechnest plus' : e ? 'Gefragt ist, wie weit die beiden auseinander liegen. Das ist der Unterschied, also minus' : 'Du kennst das Ganze und einen Teil davon. Der andere Teil ist das, was übrig bleibt, also minus'}: ${tsd(a)} ${plus ? '+' : '−'} ${tsd(b)} = ${tsd(x)}. ${satz}`, { k: 'model', total: plus ? '?' : tsd(a), parts: plus ? [tsd(a), tsd(b)] : [tsd(b), '?'] }, { fallen: [[plus ? a - b : a + b, 'operation', plus ? 'Beide Teile kommen zusammen. Welche Rechenart passt dazu?' : 'So wäre es mehr als vorher. Gesucht ist ein Teil oder der Unterschied.'], [plus ? ohneUebertrag(a, b) : jeZiffer(a, b), 'rechnen', plus ? 'Die Rechenart passt. Beim Übertrag ist etwas verloren gegangen.' : 'Die Rechenart passt. Rechne in jeder Spalte oben minus unten.']] });
      }
    ]
  });
  Fertig('rechnen.mal', {
    merk: 'Zerlege die große Zahl in Zehner und Einer. Oder tausche geschickt.',
    clip: [
      ['7 · 14 im Kopf? Schneid es durch!', big('7 · 14')],
      ['Das ist ein Feld mit 7 Reihen und 14 Spalten.', { k: 'figur', nogrid: true, label: '7 Reihen mit je 14 Kästchen', poly: Array.from({ length: 98 }, (_, i) => [[[i % 14, Math.floor(i / 14)], [i % 14 + 1, Math.floor(i / 14)], [i % 14 + 1, Math.floor(i / 14) + 1], [i % 14, Math.floor(i / 14) + 1]], 'gelb']), lab: [[7, 7.5, '14'], [-.6, 3.3, '7']] }],
      ['Schieb den Schnitt auf die 10.', { k: 'dial', v: 'split', o: { a: 7, b: 14, still: true }, at: 1, bis: 10 }],
      ['7 · 10 ist 70. Und was kommt noch dazu?', feld([['10', 5], ['4', 2.4]], [['7', 3]], [['70', '?']]), { frage: ['4', '28'], ok: 1 }],
      ['7 · 4 = 28. Die 7 gilt für beide Teile!', feld([['10', 5], ['4', 2.4]], [['7', 3]], [['70', '28']])],
      ['70 + 28 = 98.', big('7 · 14 = 98')],
      ['Noch ein Trick: Beim Malnehmen darfst du tauschen. 25 · 4 = 100, mal 17 sind 1 700.', big(['25 · 17 · 4', '= [25 · 4] · 17', '= 100 · 17', '= 1 700'])]
    ],
    zeig: [
      ['Wir rechnen 6 · 23. Zerlege 23 in 20 und 3.', feld([['20', 5], ['3', 2]], [['6', 3]])],
      ['Erster Teil: 6 · 20 = 120.', feld([['20', 5], ['3', 2]], [['6', 3]], [['120', '?']])],
      ['Zweiter Teil: 6 · 3 = 18.', feld([['20', 5], ['3', 2]], [['6', 3]], [['120', '18']])],
      ['Zusammen: 120 + 18 = 138.', big('6 · 23 = 138')]
    ],
    anders: [
      ['Denk an Geld: 6 Karten für je 23 €.', { k: 'model', total: '? €', parts: ['23', '23', '23', '23', '23', '23'] }],
      ['Bezahle zuerst alle Zwanziger: 6 · 20 € = 120 €.', { k: 'model', total: '120 €', parts: ['20', '20', '20', '20', '20', '20'] }],
      ['Dann die Münzen: 6 · 3 € = 18 €. Zusammen 138 €.', { k: 'model', total: '138 €', parts: ['120 €', '18 €'] }]
    ],
    gen: [
      (s, r) => {
        if (s === 3) {
          const a = z(r, 12, 19), b = 10 * z(r, 2, 4) + z(r, 2, 9), t = b - b % 10, e = b % 10, x = a * b;
          return zahl(`Rechne ${a} · ${b}.`, x, '', `Zerlege ${b} in ${t} und ${e}. Beide Teile brauchen die ganze ${a}.`, `${b} ist ${t} + ${e}. Die ${a} gilt für beide Teile: ${a} · ${t} = ${a * t} und ${a} · ${e} = ${a * e}. Zusammen ${a * t} + ${a * e} = ${x}.`, feld([['10', 4.4], [`${a - 10}`, 2.6]], [[`${e}`, 1.6], [`${t}`, 2.6]]),
            { fallen: [[10 * t + (a - 10) * e, 'regel', 'Das Feld hat vier Teile. Du hast davon zwei gerechnet.'], [a * t, 'schritt', `Das ist ${a} · ${t}. Die ${e} fehlt noch.`], [a * t / 10 + a * e, 'stelle', `Die Null von ${t} ist verloren gegangen.`], [a * t + e, 'regel', `Auch die ${e} wird mal ${a} genommen.`]], schritte: [[`Wie viel ist ${a} · ${t}?`, a * t], [`Wie viel ist ${a} · ${e}?`, a * e], ['Und zusammen?', x]] });
        }
        const a = z(r, 3, 9), b = s === 1 ? z(r, 12, 19) : 10 * z(r, 2, 9) + z(r, 2, 9), t = b - b % 10, e = b % 10, x = a * b;
        return zahl(`Rechne im Kopf: ${a} · ${b}`, x, '', `Zerlege ${b} in ${t} und ${e}.`, `${b} ist ${t} + ${e}. Die ${a} gilt für beide Teile: ${a} · ${t} = ${a * t} und ${a} · ${e} = ${a * e}. Zusammen ${a * t} + ${a * e} = ${x}.`, feld([[`${t}`, 5], [`${e}`, 2.4]], [[`${a}`, 3]]),
          { fallen: [[a * t, 'schritt', `Das ist ${a} · ${t}. Der gelbe Teil fehlt noch.`], [a * t + e, 'regel', `Auch die ${e} wird mal ${a} genommen.`], [a + b, 'operation', 'Du hast plus gerechnet. Hier steht ein Malpunkt.'], [a * t / 10 + a * e, 'stelle', `Rechne mit ${t}, nicht mit ${t / 10}.`]], schritte: [[`Wie viel ist ${a} · ${t}?`, a * t], [`Wie viel ist ${a} · ${e}?`, a * e], ['Und zusammen?', x]] });
      },
      (s, r) => {
        const [p, q] = aus(r, [[[5, 2], [2, 5]], [[25, 4], [20, 5], [50, 2], [5, 20]], [[125, 8], [25, 40], [4, 25], [8, 125]]][s - 1]), x = s === 1 ? z(r, 7, 19) : s === 2 ? z(r, 7, 39) : z(r, 13, 79), P = p * q;
        return zahl(`Rechne geschickt: ${p} · ${x} · ${q}`, P * x, '', 'Beim Malnehmen darfst du tauschen. Welche zwei Zahlen ergeben 10, 100 oder 1 000?', `Die Reihenfolge ist beim Malnehmen egal. Nimm zuerst ${p} · ${q} = ${tsd(P)}, denn mit ${tsd(P)} rechnest du leicht weiter: ${tsd(P)} · ${x} = ${tsd(P * x)}.`, big(`${p} · ${x} · ${q}`),
          { fallen: [[P * x / 10, 'stelle', `Hier fehlt eine Null. Wie viel ist ${p} · ${q} genau?`], [P * x * 10, 'stelle', `Hier ist eine Null zu viel. Wie viel ist ${p} · ${q} genau?`], [P + x, 'operation', `${p} · ${q} stimmt. Danach wird auch die ${x} malgenommen.`], [P, 'schritt', `Das ist ${p} · ${q}. Die ${x} fehlt noch.`]], schritte: [[`Wie viel ist ${p} · ${q}?`, P], [`Jetzt mal ${x}.`, P * x]] });
      },
      (s, r) => {
        const a = z(r, 2, 9), b = z(r, 2, 9), [ka, kb] = [[1, 10], [10, 10], aus(r, [[10, 100], [100, 100], [100, 10]])][s - 1], A = a * ka, B = b * kb, x = A * B, n = String(ka * kb).length - 1;
        return zahl(`Wie viel ist ${tsd(A)} · ${tsd(B)}?`, x, '', `Rechne ${a} · ${b}. Hänge dann alle Nullen der beiden Zahlen an.`, `${tsd(A)} · ${tsd(B)} ist dasselbe wie ${a} · ${b} · ${tsd(ka * kb)}. ${a} · ${b} = ${a * b}. Mal ${tsd(ka * kb)} hängt ${n === 1 ? 'eine Null' : `${n} Nullen`} an: ${tsd(x)}.`, big(`${tsd(A)} · ${tsd(B)}`),
          { fallen: [[x / 10, 'stelle', 'Hier fehlt eine Null. Zähle die Nullen in beiden Zahlen.'], [x * 10, 'stelle', 'Hier ist eine Null zu viel. Zähle die Nullen in beiden Zahlen.'], [A + B, 'operation', 'Du hast plus gerechnet. Hier steht ein Malpunkt.'], [a * b, 'schritt', 'Der Anfang stimmt. Jetzt fehlen noch die Nullen.']], schritte: [[`Wie viel ist ${a} · ${b}?`, a * b], ['Wie viele Nullen haben beide Zahlen zusammen?', n], ['Wie heißt das Ergebnis?', x]] });
      }
    ]
  });
  Fertig('rechnen.vorrang', {
    merk: 'Erst die Klammer, dann Punkt, dann Strich.',
    clip: [
      ['5 + 3 · 4. Viele sagen 32. Du auch?', big('5 + 3 · 4')],
      ['Kauf es ein: ein Heft für 5 € und drei Stifte für je 4 €.', { k: 'model', total: '? €', parts: ['5', '4', '4', '4'] }],
      ['Welcher Teil gehört fest zusammen?', big('5 + 3 · 4'), { frage: ['5 + 3', '3 · 4'], ok: 1 }],
      ['Die drei Stifte: 3 · 4 = 12. Dann kommt das Heft dazu: 5 + 12 = 17.', big(['5 + [3 · 4]', '= 5 + [12] = 17'])],
      ['Darum ist abgemacht: Punkt vor Strich. Mal und geteilt kommen vor plus und minus.', tab(['', 'Zeichen', 'dran'], ['Punkt', '·  :', 'zuerst'], ['Strich', '+  −', 'danach'])],
      ['Für 32 müsste 5 + 3 zuerst dran sein. Das sagt nur eine Klammer: Ich zuerst!', big(['([5 + 3]) · 4', '= 8 · 4 = 32'])],
      ['Ohne Klammer 17, mit Klammer 32. Die Reihenfolge entscheidet.', big(['5 + 3 · 4 = 17', '(5 + 3) · 4 = 32'])]
    ],
    zeig: [
      ['Wir rechnen 20 − 2 · (3 + 4).', big('20 − 2 · (3 + 4)')],
      ['Zuerst die Klammer: 3 + 4 = 7.', big(['20 − 2 · ([3 + 4])', '20 − 2 · [7]'])],
      ['Dann der Malpunkt: 2 · 7 = 14.', big(['20 − [2 · 7]', '20 − [14]'])],
      ['Zuletzt der Strich: 20 − 14 = 6.', big('20 − 14 = 6')]
    ],
    anders: [
      ['Der Malpunkt ist eine Abkürzung für Plus: 3 · 4 heißt 4 + 4 + 4.', big(['3 · 4', '= 4 + 4 + 4'])],
      ['Schreib 5 + 3 · 4 ohne die Abkürzung: 5 + 4 + 4 + 4. Das sind 17.', { k: 'model', total: '5 + 3 · 4', parts: ['5', '4', '4', '4'] }],
      ['Darum gehört 3 · 4 fest zusammen. Rechnest du zuerst 5 + 3, zerreißt du die Abkürzung.', big(['5 + [3 · 4]', '= 5 + [12] = 17'])],
      ['Mit Klammer steht da etwas anderes: (5 + 3) · 4 heißt achtmal die 4. Das sind 32.', big(['(5 + 3) · 4', '= 8 · 4', '= 32'])]
    ],
    gen: [
      (s, r) => {
        const b = z(r, 2, 5 + s), c = z(r, 2, 5 + s), a = z(r, 2, 9) + (s > 1 ? 5 : 0), g = b * c + z(r, 3, 20), d = z(r, 1, c - 1), e = z(r, 2, 4), f = z(r, 2, 5);
        const l2r = 'Du hast von links nach rechts gerechnet. Der Malpunkt kommt zuerst dran.', kl = 'Du hast die Klammer übersehen. Sie kommt zuerst dran.';
        const [t, x, falle, zuerst, w] = aus(r, [
          [[`${a} + ${b} · ${c}`, a + b * c, [[(a + b) * c, 'vorrang', l2r]], `${b} · ${c}`, b * c], [`${g} − ${b} · ${c}`, g - b * c, [[(g - b) * c, 'vorrang', l2r]], `${b} · ${c}`, b * c]],
          [[`(${a} + ${b}) · ${c}`, (a + b) * c, [[a + b * c, 'vorrang', kl]], `${a} + ${b}`, a + b], [`${g} − ${b} · ${c}`, g - b * c, [[(g - b) * c, 'vorrang', l2r]], `${b} · ${c}`, b * c], [`${a} + ${b * c} : ${b}`, a + c, [...((a + b * c) % b ? [] : [[(a + b * c) / b, 'vorrang', 'Du hast von links nach rechts gerechnet. Geteilt kommt vor plus.']]), [a + b * c - b, 'operation', 'Der Doppelpunkt heißt geteilt, nicht minus.']], `${b * c} : ${b}`, c]],
          [[`${a} + ${b} · (${c} − ${d})`, a + b * (c - d), [[(a + b) * (c - d), 'vorrang', 'Die Klammer stimmt. Danach kommt aber der Malpunkt vor dem Plus.'], [a + b * c - d, 'vorrang', kl]], `${c} − ${d}`, c - d], [`${b} · ${c} + ${e} · ${f}`, b * c + e * f, [[(b * c + e) * f, 'vorrang', 'Du hast von links nach rechts gerechnet. Beide Malpunkte kommen vor dem Plus.'], [b * (c + e) * f, 'vorrang', 'Du hast mit dem Plus begonnen. Beide Malpunkte kommen zuerst.']], `${b} · ${c}`, b * c], [`${b * c + e * f + a} − ${e} · (${f} + ${b})`, b * c + a - e * b, [[b * c + e * f + a - e * f + b, 'vorrang', kl], [(b * c + e * f + a - e) * (f + b), 'vorrang', 'Die Klammer stimmt. Danach kommt aber der Malpunkt vor dem Minus.']], `${f} + ${b}`, f + b]]
        ][s - 1].filter(k => k[1] > 0));
        return zahl(`Rechne: ${t}`, x, '', 'Erst Klammern, dann Punkt (· und :), dann Strich (+ und −).', `${t.includes(`(${zuerst})`) ? `Die Klammer sagt: Ich zuerst. ${zuerst} = ${w}` : `Punkt kommt vor Strich: ${zuerst} gehört fest zusammen und ergibt ${w}`}. ${s === 3 ? 'Im Rest geht Punkt vor Strich:' : 'Dann'} ${t.replace(t.includes(`(${zuerst})`) ? `(${zuerst})` : zuerst, w)} = ${x}.`, big(t), { fallen: falle, schritte: [[`Zuerst ist ${zuerst} dran. Wie viel ist das?`, w], ['Rechne jetzt den Rest. Was kommt heraus?', x]] });
      },
      (s, r) => {
        const [a, b, c, d] = mische(r, [2, 3, 4, 5, 6, 7, 8, 9]), g = 40 + a;
        const [t, ok, f] = aus(r, [
          [[`${a} + ${b} · ${c}`, `${b} · ${c}`, [[`${a} + ${b}`, 'Links zu stehen reicht nicht. Punkt kommt vor Strich.'], [`${a} · ${c}`, `${a} und ${c} stehen gar nicht nebeneinander.`]]], [`${g + 50} − ${b} · ${c}`, `${b} · ${c}`, [[`${g + 50} − ${b}`, 'Links zu stehen reicht nicht. Punkt kommt vor Strich.'], [`${g + 50} − ${c}`, 'Diese beiden stehen gar nicht nebeneinander.']]]],
          [[`${b} · (${c} + ${d})`, `${c} + ${d}`, [[`${b} · ${c}`, 'Punkt vor Strich stimmt, aber die Klammer geht noch vor.'], [`${b} · ${d}`, 'Schau auf die Klammer. Sie sagt: Ich zuerst.']]], [`(${g} − ${b}) · ${c}`, `${g} − ${b}`, [[`${b} · ${c}`, 'Punkt vor Strich stimmt, aber die Klammer geht noch vor.'], [`${g} · ${c}`, 'Schau auf die Klammer. Sie sagt: Ich zuerst.']]]],
          [[`${g + 100} − ${b} · (${c} + ${d})`, `${c} + ${d}`, [[`${g + 100} − ${b}`, 'Links zu stehen reicht nicht. Schau auf die Klammer.'], [`${b} · ${c}`, 'Punkt vor Strich stimmt, aber die Klammer geht noch vor.']]], [`${a} + (${g} − ${b}) · ${c}`, `${g} − ${b}`, [[`${b} · ${c}`, 'Punkt vor Strich stimmt, aber die Klammer geht noch vor.'], [`${a} + ${g}`, 'Links zu stehen reicht nicht. Schau auf die Klammer.']]]]
        ][s - 1]);
        return wahl(r, 'Was rechnest du hier zuerst?', ok, f.map(([o, satz]) => [o, 'vorrang', satz]), 'Gibt es eine Klammer? Wenn nicht: Punkt vor Strich.', `${s === 1 ? `Hier gibt es keine Klammer. Dann gilt Punkt vor Strich: Der Malpunkt ist zuerst dran, also ${ok}` : `Die Klammer sagt: Ich zuerst. Also rechnest du zuerst ${ok}. Erst danach gilt Punkt vor Strich`}.`, big(t));
      },
      (s, r) => {
        const [x, y, px, py] = aus(r, [['einen Block', 'Hefte', z(r, 3, 5), z(r, 1, 2)], ['ein Buch', 'Comics', z(r, 9, 15), z(r, 4, 7)], ['eine Pizza', 'Getränke', z(r, 8, 11), z(r, 2, 3)], ['ein Trikot', 'Paar Socken', z(r, 20, 35), z(r, 5, 8)]]), n = z(r, 2, 3 + s), g = s === 3 ? 10 * Math.ceil((px + n * py + 3) / 10) : 0, sum = px + n * py;
        return zahl(`Du kaufst ${x} für ${px} € und ${n} ${y} für je ${py} €. ${s === 3 ? `Du bezahlst mit ${g} €. Wie viel bekommst du zurück?` : 'Wie viel bezahlst du?'}`, s === 3 ? g - sum : sum, '€', '„Je“ heißt: Jedes einzelne kostet so viel.', `Der Preis ${py} € gilt ${n}-mal, der Preis ${px} € nur einmal. Also zuerst ${n} · ${py} = ${n * py}. Dann ${px} + ${n * py} = ${sum}.${s === 3 ? ` Zurück bekommst du ${g} − ${sum} = ${g - sum} €.` : ` Du bezahlst ${sum} €.`}`, { k: 'model', total: '? €', parts: [`${px}`, ...Array(n).fill(`${py}`)] },
          { fallen: s === 3 ? [[sum, 'schritt', 'So viel kostet alles zusammen. Gefragt ist das Rückgeld.'], [g - px - py, 'ablesen', `Schau noch einmal hin: Es sind ${n} ${y}.`]] : [[(px + py) * n, 'vorrang', `So hättest du ${x} auch ${n}-mal gekauft.`], [px + py, 'ablesen', `Schau noch einmal hin: Es sind ${n} ${y}.`], [px + n + py, 'operation', `${n} ist eine Anzahl, kein Preis.`]], schritte: [[`Wie viel kosten die ${n} ${y}?`, n * py], ['Wie viel kostet alles zusammen?', sum], ...(s === 3 ? [[`Wie viel bleibt von ${g} € übrig?`, g - sum]] : [])] });
      }
    ]
  });
  Fertig('rechnen.teilen', {
    merk: 'Frag: Wie oft passt es hinein? Was übrig bleibt, ist der Rest.',
    clip: [
      ['130 Kinder, 48 Plätze je Bus. Reichen 2 Busse?', big('130 : 48')],
      ['Teilen fragt: Wie oft passt die 48 in die 130?', { k: 'model', total: '130 Kinder', parts: ['48', '?'] }],
      ['Zweimal: 2 · 48 = 96. Dreimal wären 144, das ist zu viel.', { k: 'model', total: '130 Kinder', parts: ['48', '48', '?'] }],
      ['In 2 Bussen sitzen 96 Kinder. Bis 130 fehlen noch 34. Das ist der Rest.', { k: 'model', total: '130 Kinder', parts: ['48', '48', '34'] }],
      ['Du schreibst: 130 : 48 = 2 Rest 34. Wie viele Busse brauchst du?', big(['130 : 48', '= 2 Rest [34]']), { frage: ['2 Busse', '3 Busse'], ok: 1 }],
      ['Drei! Der Rest fährt auch mit.', { k: 'model', total: '3 Busse', parts: ['48', '48', '34'] }],
      ['Frag immer: Was bedeutet der Rest hier?', tab(['Rest', 'bedeutet hier'], ['34 Kinder', 'noch ein Bus'])]
    ],
    zeig: [
      ['Wir teilen 87 durch 6. Wie oft passt die 6 hinein?', big('87 : 6')],
      ['10-mal sind 60. Es bleiben 27.', { k: 'model', total: '87', parts: ['60', '27'] }],
      ['4-mal sind 24. Es bleiben 3.', { k: 'model', total: '87', parts: ['60', '24', '3'] }],
      ['Die 6 passt 14-mal. 3 bleiben übrig. Der Rest ist kleiner als 6, also bist du fertig.', big('87 : 6 = 14 Rest 3')],
      ['Probe: 14 · 6 = 84 und 84 + 3 = 87.', big('14 · 6 + 3 = 87')]
    ],
    anders: [
      ['Teile Karten aus: 14 Karten an 4 Kinder. Jedes bekommt reihum eine.', { k: 'model', total: '1. Runde', parts: ['1', '1', '1', '1'] }],
      ['Nach 3 Runden hat jedes Kind 3 Karten. 12 sind verteilt.', { k: 'model', total: '12 Karten', parts: ['3', '3', '3', '3'] }],
      ['2 Karten bleiben auf dem Tisch. Für eine Runde reichen sie nicht.', big('14 : 4 = 3 Rest 2')]
    ],
    gen: [
      (s, r) => {
        const b = z(r, 3, 9), q = s === 1 ? z(r, 4, 12) : s === 2 ? 10 * z(r, 1, 6) + z(r, 2, 9) : 100 * z(r, 2, 8) + z(r, 2, 9), n = b * q, h = q - q % (s === 3 ? 100 : 10);
        return zahl(`Rechne ${tsd(n)} : ${b}.`, q, '', s === 1 ? `Welche Zahl mal ${b} ergibt ${n}?` : `Wie oft passt die ${b} in ${tsd(n)}? Zieh zuerst einen großen, glatten Teil ab.`, s === 1 ? `Teilen fragt: Wie oft passt die ${b} in ${n}? Sie passt ${q}-mal, denn ${q} · ${b} = ${n}.` : `Wie oft passt die ${b} in ${tsd(n)}? ${h}-mal die ${b} sind ${tsd(h * b)}. Es bleiben ${n - h * b}, darin steckt die ${b} noch ${q - h}-mal. Zusammen passt sie ${h} + ${q - h} = ${q}-mal.`, big(`${tsd(n)} : ${b}`),
          { fallen: [...(s === 3 ? [[+String(q).replace('0', ''), 'stelle', `Hier fehlt eine Null. Mach die Probe: Kommt mal ${b} wieder ${tsd(n)} heraus?`], [+String(q).replace('0', '') * 10, 'stelle', 'Die Null steht am falschen Platz. Mach die Probe.']] : []), [q + 1, 'rechnen', `Knapp daneben. ${q + 1} · ${b} ist ${tsd((q + 1) * b)}, also etwas zu viel.`], [q - 1, 'rechnen', `Knapp daneben. ${q - 1} · ${b} ist ${tsd((q - 1) * b)}, also etwas zu wenig.`], [n - b, 'operation', 'Du hast minus gerechnet. Der Doppelpunkt heißt geteilt.']], ...(s > 1 ? { schritte: [[`Wie viel ist ${h} · ${b}?`, h * b], [`Wie viel bleibt dann von ${tsd(n)} noch übrig?`, n - h * b], [`Wie oft passt die ${b} in diesen Teil?`, q - h], ['Und zusammen?', q]] } : {}) });
      },
      (s, r) => {
        const b = s === 3 ? aus(r, [11, 12, 15, 20, 25]) : z(r, 4, 9), q = [z(r, 3, 9), z(r, 11, 29), z(r, 4, 12)][s - 1], e = z(r, 1, b - 1), n = b * q + e;
        return zahl(`Welcher Rest bleibt bei ${n} : ${b}?`, e, '', `Suche die größte Zahl aus der ${b}er-Reihe, die noch in ${n} passt.`, `Die ${b} passt ${q}-mal in ${n}: ${q} · ${b} = ${q * b}. Bis ${n} ${e === 1 ? 'fehlt' : 'fehlen'} noch ${e}. Das ist der Rest. Er ist kleiner als ${b}, also passt die ${b} nicht noch einmal.`, big(`${n} : ${b}`),
          { fallen: [[b - e, 'regel', `So viel fehlt bis zur nächsten Zahl der ${b}er-Reihe. Der Rest ist das, was übrig ist.`], [q, 'begriff', `So oft passt die ${b} hinein. Gefragt ist, was übrig bleibt.`], [e + b, 'schritt', `Da passt die ${b} noch einmal hinein. Der Rest ist immer kleiner.`]], schritte: [[`Wie oft passt die ${b} in die ${n}?`, q], [`Wie viel ist ${q} · ${b}?`, q * b], [`Wie viel fehlt noch bis ${n}?`, e]] });
      },
      (s, r) => {
        const [satz, frage, wort, lo, hi] = aus(r, [['Kinder fahren Boot. In jedes Boot passen', 'Wie viele Boote braucht man mindestens?', 'Boote', 3, 6], ['Kinder fahren ins Zeltlager. In jedes Zelt passen', 'Wie viele Zelte braucht man mindestens?', 'Zelte', 4, 8], ['Eier werden verpackt. In jede Schachtel passen', 'Wie viele Schachteln braucht man mindestens?', 'Schachteln', 6, 10], ['Fans fahren zum Spiel. In jeden Kleinbus passen', 'Wie viele Kleinbusse braucht man mindestens?', 'Kleinbusse', 7, 9]]), b = z(r, lo, hi) + (s === 3 ? 10 * z(r, 1, 3) : 0), q = [z(r, 3, 6), z(r, 7, 15), z(r, 4, 9)][s - 1], e = z(r, 2, b - 1), n = b * q + e;
        const [S, F, W, B] = s === 3 ? ['Fans fahren zum Spiel. In jeden Bus passen', 'Wie viele Busse braucht man mindestens?', 'Busse', b + 10] : [satz, frage, wort, b], N = s === 3 ? B * q + e : n;
        return zahl(`${N} ${S} ${B}. ${F}`, q + 1, W, 'Teile und überlege dann, was mit dem Rest passiert.', `Teilen sagt, wie viele ${W} voll werden: ${N} : ${B} = ${q} Rest ${e}. Die übrigen ${e} brauchen auch Platz. Also ${q} + 1 = ${q + 1} ${W}.`, { k: 'model', total: `${N}`, parts: [`${B}`, `${B}`, '…'] },
          { fallen: [[q, 'schritt', `Dann bleiben noch ${e} übrig. Die brauchen auch einen Platz.`], [e, 'begriff', 'Das ist der Rest. Gefragt ist, wie viele gebraucht werden.'], [N - B, 'operation', 'Hier geht es ums Aufteilen. Welche Rechenart passt?']], schritte: [[`Wie oft passt die ${B} ganz in die ${N}?`, q], ['Wie viele bleiben übrig?', e], [`Wie viele ${W} braucht man also?`, q + 1]] });
      }
    ]
  });
  const GEGEN = { '+': '−', '−': '+', '·': ':', ':': '·' }, tu = (x, [o, n]) => o === '+' ? x + n : o === '−' ? x - n : o === '·' ? x * n : x / n;
  Fertig('rechnen.umkehr', {
    merk: 'Geh den Weg rückwärts: das Letzte zuerst und immer das Gegenteil.',
    clip: [
      ['Ich errate deine Zahl. Wetten?', big('?')],
      ['Nimm sie mal 6 und zähle 8 dazu. Du sagst: 50.', { k: 'reihe', rows: ['?', '· 6', '+ 8', '50'] }],
      ['Ich gehe rückwärts. Was mache ich zuerst?', { k: 'reihe', rows: ['← ?', '50'] }, { frage: ['50 − 8', '50 : 6'], ok: 0 }],
      ['Das Letzte zuerst! Plus 8 kam zuletzt. Das Gegenteil ist minus 8: 50 − 8 = 42.', { k: 'reihe', rows: ['42', '← − 8', '50'] }],
      ['Dann das Gegenteil von mal 6: 42 : 6 = 7.', { k: 'reihe', rows: ['7', '← : 6', '42'] }],
      ['Wie bei Socke und Schuh: Den Schuh ziehst du zuerst wieder aus.', { k: 'reihe', rows: ['Socke an', 'Schuh an', 'Schuh aus', 'Socke aus'] }],
      ['Probe vorwärts: 7 mal 6 sind 42, plus 8 sind 50. Deine Zahl war die 7.', { k: 'reihe', rows: ['7', '· 6', '42', '+ 8', '50'] }]
    ],
    zeig: [
      ['Eine Zahl mal 4, dann plus 5. Heraus kommt 33.', { k: 'reihe', rows: ['?', '· 4', '+ 5', '33'] }],
      ['Mach zuerst das Letzte rückgängig: 33 − 5 = 28.', { k: 'reihe', rows: ['?', '· 4', '28'] }],
      ['Das Gegenteil von mal 4 ist geteilt durch 4: 28 : 4 = 7.', { k: 'reihe', rows: ['7', '· 4', '28'] }],
      ['Probe vorwärts: 7 · 4 = 28 und 28 + 5 = 33.', { k: 'reihe', rows: ['7', '· 4', '+ 5', '33'] }]
    ],
    anders: [
      ['Eine Zahl mal 4, dann plus 5, ergibt 33. Mal es als Streifen: vier gleiche Teile und eine 5.', { k: 'model', total: '33', parts: ['?', '?', '?', '?', '5'] }],
      ['Schneide die 5 ab. Für die vier gleichen Teile bleiben 33 − 5 = 28.', { k: 'model', total: '28', parts: ['?', '?', '?', '?'] }],
      ['Vier gleiche Teile sind zusammen 28. Ein Teil ist also 28 : 4 = 7.', { k: 'model', total: '28', parts: ['7', '7', '7', '7'] }]
    ],
    gen: [
      (s, r) => {
        const x = z(r, 3, 7 + 4 * s), a = z(r, 2, 4 + s), b = z(r, 3, 9 * s), y = a * z(r, 2, 6 + 2 * s), c = z(r, 2, 4);
        const [start, ops] = aus(r, [[[x, [['·', a], ['+', b]]], [x + 5, [['·', a], ['−', z(r, 2, 2 * a)]]]], [[x, [['·', a], ['+', b]]], [y, [[':', a], ['+', b]]], [x, [['+', b], ['·', a]]]], [[x + b, [['−', b], ['·', a], ['+', c]]], [y, [[':', a], ['+', b], ['·', c]]], [x, [['·', a], ['+', b], ['·', c]]]]][s - 1]);
        const wert = [start]; for (const o of ops) wert.push(tu(wert.at(-1), o)); const E = wert.at(-1), R = [...ops].reverse(), wo = { '+': n => `zähle ${n} dazu`, '−': n => `ziehe ${n} ab`, '·': n => `nimm sie mal ${n}`, ':': n => `teile sie durch ${n}` };
        const falsch = R.length > 1 ? [...R.slice(1), R[0]].reduce((v, [o, n]) => tu(v, [GEGEN[o], n]), E) : 0, vor = ops.reduce(tu, E), halb = tu(E, [GEGEN[R[0][0]], R[0][1]]), ganz = v => Number.isInteger(v) && v >= 0;
        return zahl('Welche Zahl stand am Anfang?', start, '', `Geh rückwärts. Zuerst machst du „${R[0][0]} ${R[0][1]}“ rückgängig.`, `Rückwärts heißt: das Letzte zuerst und immer das Gegenteil. ${R.map(([o, n], i) => `Statt ${{ '+': 'plus', '−': 'minus', '·': 'mal', ':': 'geteilt durch' }[o]} ${n}: ${wert[wert.length - 1 - i]} ${GEGEN[o]} ${n} = ${wert[wert.length - 2 - i]}`).join('. ')}. Am Anfang stand ${start}.`, { k: 'reihe', rows: ['?', ...ops.map(([o, n]) => `${o} ${n}`), `${E}`] },
          { fallen: [...(ganz(falsch) ? [[falsch, 'vorrang', 'Die Rechenarten passen. Mach aber zuerst das Letzte rückgängig.']] : []), [halb, 'schritt', 'Der erste Schritt zurück stimmt. Es fehlt noch mindestens einer.'], ...(ganz(vor) ? [[vor, 'operation', 'Du bist vorwärts weitergegangen. Zurück nimmst du immer das Gegenteil.']] : [])], schritte: R.map(([o, n], i) => [`Was stand vor „${o} ${n}“ da, wenn danach ${wert[wert.length - 1 - i]} dasteht?`, wert[wert.length - 2 - i]]) });
      },
      (s, r) => {
        const a = z(r, 12, [40, 90, 480][s - 1]), b = z(r, 11, [30, 80, 390][s - 1]), m = z(r, 3, 9), n = z(r, 4, [9, 15, 40][s - 1]), w = 'Setz deine Zahl ein. Kommt das Richtige heraus?';
        const [t, x, falle, why] = aus(r, [[`? + ${b} = ${a + b}`, a, a + 2 * b, `Plus ${b} machst du mit minus ${b} rückgängig: ${a + b} − ${b} = ${a}`], [`? − ${b} = ${a}`, a + b, Math.abs(a - b), `Minus ${b} machst du mit plus ${b} rückgängig: ${a} + ${b} = ${a + b}`], [`${a + b} − ? = ${a}`, b, 2 * a + b, `Von ${a + b} geht etwas weg, und ${a} bleibt übrig. Weg ist der Unterschied: ${a + b} − ${a} = ${b}`], [`? · ${m} = ${m * n}`, n, m * n * m, `Mal ${m} machst du mit geteilt durch ${m} rückgängig: ${m * n} : ${m} = ${n}`], [`? : ${m} = ${n}`, m * n, n % m ? n + m : n / m, `Geteilt durch ${m} machst du mit mal ${m} rückgängig: ${n} · ${m} = ${m * n}`]]);
        return zahl('Welche Zahl gehört an die Stelle vom Fragezeichen?', x, '', 'Lies es als Rätsel. Welche Rechnung führt zurück?', `${why}. Probe: ${t.replace('?', x)}.`, big(t), { fallen: [[falle, 'operation', w]] });
      },
      (s, r) => {
        const w = welt(r), n = z(r, 3, 4 + s), je = z(r, 4, 8 + 4 * s), e = z(r, 2, n - 1), G = n * je + e;
        return zahl(`${G} ${w.dinge} kommen in ${n} ${w.kisten}. Überall sind gleich viele drin, und ${e} bleiben übrig. Wie viele sind es je ${w.kiste}?`, je, '', 'Leg zuerst das weg, was übrig bleibt.', `${e} bleiben übrig, sie sind nicht verpackt. Zieh sie zuerst ab: ${G} − ${e} = ${n * je}. Diese ${n * je} sind gleich verteilt, also teile durch ${n}: ${n * je} : ${n} = ${je}. Je ${w.kiste} sind es ${je} ${w.dinge}.`, { k: 'model', total: `${G}`, parts: [...Array(n).fill('?'), `${e}`] },
          { fallen: [[n * je, 'schritt', `So viele sind es überall zusammen. Gefragt ist, wie viele es je ${w.kiste} sind.`], [G - e - n, 'operation', 'Der Anfang stimmt. Beim gerechten Verteilen wird danach geteilt.'], [je + 1, 'rechnen', 'Das ist etwas zu viel. Hast du die übrigen vorher weggelegt?']], schritte: [['Wie viele sind verpackt, ohne die übrigen?', n * je], [`Verteile sie auf ${n} ${w.kisten}. Wie viele sind es je ${w.kiste}?`, je]] });
      }
    ]
  });

  // ---------- Teiler und Primzahlen ----------
  const teiler = n => Array.from({ length: n }, (_, i) => i + 1).filter(t => n % t === 0), istPrim = n => n > 1 && teiler(n).length === 2;
  const faktoren = n => { const f = []; for (let p = 2; n > 1; p++) while (n % p === 0) { f.push(p); n /= p; } return f; };
  const quer = n => ziffern(n).reduce((a, b) => a + +b, 0);
  /** Punkte in Reihen: b · h Kästchen */
  const reihen = (b, h, c = 'blau') => { const poly = []; for (let y = 0; y < h; y++) for (let x = 0; x < b; x++) poly.push([[[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]], c]); return { k: 'figur', nogrid: true, label: `${h} Reihen mit je ${b} Kästchen`, poly }; };

  Fertig('teiler.finden', {
    merk: 'Such Teiler in Paaren, ab der 1 der Reihe nach. Bei 4 · 4 zählt die 4 nur einmal.',
    clip: [
      ['12 Kekse aufs Blech: Welche Reihen gehen genau auf?', reihen(12, 1, 'gelb')],
      ['2 Reihen mit 6? Passt.', reihen(6, 2, 'gelb')],
      ['3 Reihen mit 4? Passt auch!', reihen(4, 3, 'gelb')],
      ['Geht es ohne Rest auf, heißt die Zahl Teiler. 2 und 3 sind Teiler von 12.', big(['12 : 2 = 6', '12 : 3 = 4'])],
      ['5 Reihen? Geht das auf?', big('12 : 5 = ?'), { frage: ['ja', 'nein'], ok: 1 }],
      ['Nein, 2 bleiben übrig. 5 ist kein Teiler.', big('12 : 5 = 2 Rest [2]')],
      ['Dreh das Blech: 2 Reihen mit 6 werden 6 Reihen mit 2. Teiler kommen in Paaren.', reihen(2, 6, 'gelb')],
      ['Die Paare 1 · 12, 2 · 6 und 3 · 4 geben sechs Teiler: 1, 2, 3, 4, 6 und 12.', big(['[1] · [12]', '[2] · [6]', '[3] · [4]'])]
    ],
    zeig: [
      ['Wir suchen alle Teiler von 18. Start bei 1: 1 · 18.', big('[1] · [18]')],
      ['Die 2 passt: 2 · 9. Die 3 passt auch: 3 · 6.', big(['1 · 18', '[2] · [9]', '[3] · [6]'])],
      ['4 und 5 passen nicht ohne Rest.', tab(['Rechnung', 'Rest'], ['18 : 4', '2'], ['18 : 5', '3'])],
      ['Dann käme die 6. Die haben wir schon, also sind wir fertig.', big(['1, 2, 3,', '6, 9, 18'])]
    ],
    anders: [
      ['Leg 18 Kästchen zu einem Rechteck ohne Lücke. Jede Seite ist ein Teiler.', reihen(9, 2)],
      ['6 und 3 gehen auch. Ein anderes Rechteck, wieder zwei Teiler.', reihen(6, 3)],
      ['Mit 4 Kästchen pro Reihe bleibt die letzte Reihe halb leer. 4 ist kein Teiler.', { k: 'model', total: '18', parts: ['4', '4', '4', '4', '2'] }],
      ['Aus 16 Kästchen wird sogar ein Quadrat: 4 mal 4. Beide Seiten sind gleich, also zählt die 4 einmal.', reihen(4, 4)]
    ],
    gen: [
      (s, r) => {
        const n = aus(r, [[6, 8, 10, 12, 14, 15], [16, 18, 20, 21, 24, 27, 28], [30, 32, 36, 40, 42, 45, 48]][s - 1]), t = teiler(n), q = Math.round(Math.sqrt(n)), quadrat = q * q === n, paare = t.filter(x => x * x <= n).map(x => [x, n / x]);
        return zahl(`Wie viele Teiler hat die ${n}? Zähle die 1 und die ${n} mit.`, t.length, 'Teiler', `Suche Paare: 1 · ${n}, dann 2 · … Prüfe eine Zahl nach der anderen.`, `Teiler kommen in Paaren, die malgenommen ${n} ergeben: ${paare.map(p => p.join(' · ')).join(', ')}. Jedes Paar bringt zwei Teiler${quadrat ? `, nur ${q} · ${q} bringt einen. Das sind ${t.length}` : `. ${paare.length} · 2 = ${t.length}`}.`, big([`1 · ${n}`, '2 · …', '3 · …']),
          { fallen: [[t.length - 2, 'schritt', `Zähle auch die 1 und die ${n} selbst mit. Beide teilen die ${n}.`], [t.length - 1, 'schritt', 'Ein Teiler fehlt noch. Hat jeder deiner Teiler einen Partner?'], ...(quadrat ? [[t.length + 1, 'regel', `${q} · ${q} ist ein Paar aus zwei gleichen Zahlen. Die ${q} zählt einmal.`]] : []), [paare.length, 'schritt', 'So viele Paare gibt es. Zu jedem Paar gehören aber zwei Teiler.']], schritte: [[`Wie viele Malaufgaben ergeben ${n}? 1 · ${n} und ${n} · 1 zählen als eine.`, paare.length], [quadrat ? `Bei ${q} · ${q} sind beide Zahlen gleich. Wie viele verschiedene Teiler sind es?` : 'Zu jeder Malaufgabe gehören zwei Teiler. Wie viele sind es?', t.length]] });
      },
      (s, r) => {
        const a = z(r, 2 + s, 6 + s); let b; do b = z(r, ...[[3, 9], [11, 19], [21, 36]][s - 1]); while (b === a); const n = a * b;
        return zahl(`${a} ist ein Teiler von ${n}. Welcher Teiler gehört als Partner dazu?`, b, '', `Welche Zahl mal ${a} ergibt ${n}?`, `Teiler kommen in Paaren. Der Partner von ${a} ist die Zahl, die mal ${a} genau ${n} ergibt: ${n} : ${a} = ${b}. Probe: ${a} · ${b} = ${n}.`, big(`${a} · ? = ${n}`), { fallen: [[n - a, 'operation', `Hier geht es ums Malnehmen: ${a} mal wie viel ergibt ${n}?`], [b + 1, 'rechnen', `Prüfe nach: ${a} · ${b + 1} ist ${a * (b + 1)}.`], [b - 1, 'rechnen', `Prüfe nach: ${a} · ${b - 1} ist ${a * (b - 1)}.`], [n, 'ablesen', `${n} gehört zur 1. Gesucht ist der Partner der ${a}.`]] });
      },
      (s, r) => {
        const n = aus(r, [[6, 8, 9, 10, 12], [14, 15, 16, 18, 20], [24, 28, 30]][s - 1]), t = teiler(n);
        return T('pick', `Tippe alle Teiler von ${n} an.`, `Fang mit dem Paar 1 · ${n} an. Prüfe dann die 2, die 3 und so weiter.`, `Jedes Paar ergibt malgenommen ${n}: ${t.filter(x => x * x <= n).map(x => `${x} · ${n / x}`).join(', ')}. Jede Zahl aus einem Paar teilt ${n} ohne Rest. Die Teiler sind ${t.join(', ')}.`, { n, answer: t });
      }
    ]
  });
  Fertig('teiler.regeln', {
    merk: 'Bei 2, 5 und 10 zählt die letzte Ziffer, bei 3 und 9 die Quersumme.',
    clip: [
      ['Ist 135 ohne Rest durch 5 teilbar? Du siehst es sofort.', big('135 : 5 ?')],
      ['Das sind 130 und 5. Zehner gehen immer durch 2, 5 und 10.', { k: 'model', total: '135', parts: ['130', '5'] }],
      ['Bei 2, 5 und 10 reicht also die letzte Ziffer. Die 5 am Ende passt.', tab(['durch', 'letzte Ziffer'], ['2', '0, 2, 4, 6, 8'], ['5', '0 oder 5'], ['10', '0'])],
      ['Durch 3? Ein Zehner ist 9 + 1. Die 9 geht auf, 1 bleibt.', { k: 'model', total: '10', parts: ['9', '1'] }],
      ['Aus 100 bleibt 1, aus 30 bleiben 3, dazu die 5: genau die Ziffern!', tab(['Teil', 'geht auf', 'bleibt'], ['100', '99', '1'], ['30', '27', '3'], ['5', '', '5'])],
      ['Zusammen 1 + 3 + 5 = 9, die Quersumme. Ist 135 durch 3 teilbar?', big(['1 + 3 + 5', '= [9]']), { frage: ['ja', 'nein'], ok: 0 }],
      ['Ja, denn 9 geht durch 3. Bei der 9 prüfst du genauso.', big(['135 : 3 = 45', '135 : 9 = 15'])]
    ],
    zeig: [
      ['Wir prüfen die 4 725. Die letzte Ziffer ist 5.', big('4 72[5]')],
      ['5 ist ungerade: nicht durch 2 teilbar. Am Ende steht 5: durch 5 teilbar.', tab(['durch', 'teilbar?'], ['2', 'nein'], ['5', 'ja'], ['10', 'nein'])],
      ['Quersumme: 4 + 7 + 2 + 5 = 18.', big(['4 + 7 + 2 + 5', '= [18]'])],
      ['18 ist durch 3 und durch 9 teilbar. Also ist es 4 725 auch.', tab(['durch', 'teilbar?'], ['3', 'ja'], ['9', 'ja'])]
    ],
    anders: [
      ['Schreib die Fünferreihe auf: 5, 10, 15, 20, 25. Am Ende steht immer 5 oder 0.', { k: 'reihe', rows: ['5', '10', '15', '20', '25'] }],
      ['Bei der Dreierreihe klappt das nicht: 12, 15, 18, 21, 24. Hinten kann jede Ziffer stehen.', { k: 'reihe', rows: ['12', '15', '18', '21', '24'] }],
      ['Zähl bei jeder die Ziffern zusammen: 3, 6, 9, 3, 6. Das sind wieder Zahlen der Dreierreihe.', tab(['Zahl', 'Quersumme'], ['12', '3'], ['15', '6'], ['18', '9'], ['21', '3'], ['24', '6'])],
      ['Darum schaust du bei 5 auf die letzte Ziffer und bei 3 auf die Quersumme.', tab(['durch', 'schau auf'], ['2, 5, 10', 'letzte Ziffer'], ['3, 9', 'Quersumme'])]
    ],
    gen: [
      (s, r) => {
        const d = s === 1 ? aus(r, [2, 5, 10]) : s === 2 ? 3 : 9, hi = [99, 399, 999][s - 1], lo = [21, 100, 200][s - 1], zieh = ok => { let n, i = 0; do n = z(r, lo, hi); while (!ok(n) && i++ < 9999); return n; };
        const ziel = zieh(n => n % d === 0 && (d !== 9 || n % 10 !== 0) && (s === 1 || n % 10 !== d)), qs = n => `Die Quersumme ist ${quer(n)}.`;
        const f = d === 2 ? [[zieh(n => n % 2 === 1 && Math.floor(n / 10) % 2 === 0), 'Die vordere Ziffer ist gerade. Es zählt aber die letzte.'], [zieh(n => n % 2 === 1 && Math.floor(n / 10) % 2 === 1), 'Die letzte Ziffer ist ungerade. Dann bleibt beim Teilen durch 2 immer 1 übrig.']]
          : d === 5 ? [[zieh(n => Math.floor(n / 10) === 5 && n % 5 > 0), 'Die 5 steht hier vorne. Es zählt die letzte Ziffer.'], [zieh(n => n % 5 > 0 && Math.floor(n / 10) !== 5), 'Schau auf die letzte Ziffer. Bei der Fünferreihe gibt es dort zwei Möglichkeiten.']]
            : d === 10 ? [[zieh(n => n % 10 === 5), 'Sie ist durch 5 teilbar. Für die 10 muss am Ende etwas anderes stehen.'], [zieh(n => n % 10 !== 5 && n % 10 !== 0), 'Schau auf die letzte Ziffer. Wie enden Zahlen aus der Zehnerreihe?']]
              : (() => { const a = zieh(n => n % 10 === d && n % d !== 0), b = zieh(n => (d === 9 ? n % 3 === 0 : true) && n % d !== 0 && n % 10 !== d); return [[a, `Die ${d} am Ende hilft hier nicht. ${qs(a)}`], [b, d === 9 ? `Sie ist durch 3 teilbar, aber nicht durch 9. ${qs(b)}` : `${qs(b)} Steht diese Zahl in der Dreierreihe?`]]; })();
        return wahl(r, `Welche Zahl ist durch ${d} teilbar?`, `${ziel}`, f.map(([n, satz]) => [`${n}`, 'regel', satz]), d === 3 || d === 9 ? 'Zähle bei jeder Zahl die Ziffern zusammen.' : 'Schau bei jeder Zahl auf die letzte Ziffer.', d === 3 || d === 9 ? `Ein Zehner ist 9 + 1, ein Hunderter 99 + 1. Beim Teilen durch ${d} bleibt von jedem 1 übrig. Mit den Einern sind das ${ziffern(ziel).join(' + ')} = ${quer(ziel)}, die Quersumme. ${quer(ziel)} geht durch ${d}, also auch ${ziel}.` : `Zehner gehen immer durch ${d}. Darum zählt nur die letzte Ziffer. ${d === 2 ? `Die ${ziel % 10} am Ende ist gerade` : ziel % 10 ? 'Am Ende steht 5, und 5 geht durch 5' : 'Am Ende steht 0, es bleiben keine Einer übrig'}. Also ist ${ziel} durch ${d} teilbar.`, big(`? : ${d}`));
      },
      (s, r) => {
        const n = +mische(r, [1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, s + 2).join(''), q = quer(n), d = ziffern(n);
        return zahl(`Wie groß ist die Quersumme von ${tsd(n)}?`, q, '', 'Quersumme heißt: alle Ziffern zusammenzählen.', `Bei der Quersumme zählst du die Ziffern einzeln zusammen, egal an welcher Stelle sie stehen: ${d.join(' + ')} = ${q}.`, s === 1 ? { k: 'digits', list: [`${n}`] } : big(tsd(n)), { fallen: [[q - +d.at(-1), 'schritt', 'Eine Ziffer fehlt noch. Zähle bis zur letzten.'], [q - +d[0], 'schritt', 'Eine Ziffer fehlt noch. Beginne ganz links.'], [d.reduce((a, b) => a * +b, 1), 'operation', 'Du hast malgenommen. Bei der Quersumme wird addiert.'], ...(q > 9 ? [[quer(q), 'regel', 'Du hast noch eine zweite Quersumme gebildet. Eine reicht.']] : [])], schritte: [[`Wie viel sind die ersten zwei Ziffern zusammen: ${d[0]} + ${d[1]}?`, +d[0] + +d[1]], ['Zähle die übrigen Ziffern dazu. Was kommt heraus?', q]] });
      },
      (s, r) => {
        if (s < 3) {
          const d = s === 1 ? aus(r, [2, 5, 10]) : 3; let n; do n = z(r, s === 1 ? 21 : 101, s === 1 ? 98 : 298); while (n % d === 0); const x = n - n % d + d;
          return zahl(`Wie heißt die nächste Zahl nach ${n}, die durch ${d} teilbar ist?`, x, '', d === 3 ? 'Geh eins weiter und prüfe jedes Mal die Quersumme.' : 'Geh Schritt für Schritt weiter und schau auf die letzte Ziffer.', d === 3 ? ((t, p) => (t + p).length <= 200 ? t + p : t)(`Ein Zehner ist 9 + 1, ein Hunderter 99 + 1. Durch 3 geteilt bleibt je 1 übrig. Darum zählt die Quersumme. Bei ${n} ist sie ${quer(n)}, ${x === n + 2 ? `bei ${n + 1} ist sie ${quer(n + 1)}, ` : ''}erst bei ${x} ist sie ${quer(x)}. Nur ${quer(x)} geht durch 3.`, ` Probe: ${x} : 3 = ${x / 3}.`) : `Zehner gehen immer durch ${d}. Darum zählt nur die letzte Ziffer: Sie muss ${d === 2 ? 'gerade' : d === 5 ? '0 oder 5' : '0'} sein. Nach ${n} ist das zuerst bei ${x} so. Probe: ${x} : ${d} = ${x / d}.`, d === 3 ? tab(['Zahl', 'Quersumme'], [`${n}`, `${quer(n)}`], [`${n + 1}`, '…'], [`${n + 2}`, '…']) : { k: 'reihe', rows: [`${n}`, '…', '?'] },
            { fallen: [[n + d, 'regel', `${n} geht selbst nicht durch ${d}. Darum hilft es nicht, ${d} weiterzuzählen.`], [x - d, 'ablesen', `Diese Zahl liegt vor ${n}. Gesucht ist die nächste danach.`], [x + d, 'schritt', 'Auch teilbar, aber es gibt eine, die früher kommt.']] });
        }
        let a, b, e; do { a = z(r, 1, 9); b = z(r, 1, 9); e = z(r, 1, 9); } while ((a + b + e) % 9 === 0); const q = a + b + e, x = 9 - q % 9;
        return zahl('Welche Ziffer gehört an die Stelle vom Fragezeichen? Die Zahl soll durch 9 teilbar sein.', x, '', 'Zähle die Ziffern zusammen, die schon da sind. Was fehlt bis zur nächsten Zahl der Neunerreihe?', `Durch 9 geteilt lässt jeder Zehner, Hunderter und Tausender 1 übrig. Darum muss die Quersumme in der Neunerreihe stehen. Bisher: ${a} + ${b} + ${e} = ${q}. Bis ${q + x} ${x === 1 ? 'fehlt 1' : `fehlen ${x}`}. Also gehört die ${x} an die Stelle.`, big(`${a} ${b}[?]${e}`), { fallen: [[q % 9, 'schritt', 'Das ist der Rest der Quersumme beim Teilen durch 9. Wie viel fehlt bis zur nächsten vollen 9?'], [9, 'regel', 'Eine 9 ändert am Rest nichts. Rechne die Quersumme aus.'], [e, 'regel', 'Rechne die Quersumme der drei bekannten Ziffern aus. Was fehlt dann?']], schritte: [[`Wie viel ist ${a} + ${b} + ${e}?`, q], ['Welche Zahl der Neunerreihe kommt als nächste danach?', q + x], ['Wie viel fehlt bis dahin?', x]] });
      }
    ]
  });
  // Zwei Zahlen mit größtem gemeinsamem Teiler g
  const ggtPaar = (s, r) => { const g = aus(r, [[2, 3, 4, 5], [6, 7, 8, 9, 10], [12, 14, 15, 16, 18]][s - 1]), [p, q] = aus(r, [[2, 3], [3, 4], [2, 5], [3, 5], [4, 5]]); return [g, g * p, g * q]; };
  const ggtHilfe = (a, b, g, ding = '') => {
    const p = faktoren(g)[0], alle = teiler(g).filter(t => t > 1 && t < g);
    return { fallen: [...(alle.length ? [[alle.at(-1), 'schritt', `Das teilt beide Zahlen. Geht es auch noch größer?`], [alle[0], 'schritt', 'Das teilt beide Zahlen. Es gibt aber einen größeren.']] : []), [1, 'schritt', 'Die 1 teilt immer. Hier gibt es noch einen größeren.'], [kgv(a, b), 'begriff', `Das ist ein gemeinsames Vielfaches. Gesucht ist etwas, das in ${a} und in ${b} passt.`], [b - a === g ? a : b - a, 'regel', `Prüfe nach: Teilt diese Zahl wirklich ${a} und auch ${b}?`]],
      schritte: [[`Welche kleinste Zahl außer 1 teilt ${a} und ${b}?`, p], ...(g > p ? [[`Geteilt durch ${p} bleiben ${a / p} und ${b / p}. Was ist davon der größte gemeinsame Teiler?`, g / p], [`Nimm beide mal: ${p} · ${g / p}. Wie groß ist der ggT${ding}?`, g]] : [[`Danach bleiben ${a / p} und ${b / p}. Sie haben nur die 1 gemeinsam. Wie groß ist der ggT?`, g]])] };
  };
  Fertig('teiler.ggt', {
    merk: 'ggT: das größte Stück, das in beide Zahlen genau passt.',
    clip: [
      ['Zwei Bretter, eine Säge, kein Abfall!', { k: 'figur', nogrid: true, label: 'Zwei Bretter', poly: [[[[1, 3], [9, 3], [9, 4.4], [1, 4.4]], 'gelb'], [[[1, 1], [13, 1], [13, 2.4], [1, 2.4]], 'gelb']], lab: [[5, 3.7, '24 cm'], [7, 1.7, '36 cm']] }],
      ['Beide sollen in gleich lange Stücke, ohne Rest. Wie lang höchstens?', big(['24 cm', '36 cm'])],
      ['Die Länge muss 24 teilen und auch 36: ein gemeinsamer Teiler.', tab(['Teiler von 24', 'Teiler von 36'], ['1, 2, 3, 4', '1, 2, 3, 4'], ['6, 8, 12, 24', '6, 9, 12, 18, 36'])],
      ['Welche Zahl steht in beiden Listen und ist dabei die größte?', tab(['Teiler von 24', 'Teiler von 36'], ['1, 2, 3, 4', '1, 2, 3, 4'], ['6, 8, 12, 24', '6, 9, 12, 18, 36']), { frage: ['24', '12'], ok: 1 }],
      ['Die 12! Die 24 teilt das zweite Brett nicht: 36 : 24 lässt einen Rest.', big(['36 : 24', '= 1 Rest [12]'])],
      ['12 passt 2-mal in 24 und 3-mal in 36!', big(['24 = 2 · [12]', '36 = 3 · [12]'])],
      ['12 ist der größte gemeinsame Teiler, kurz ggT.', big(['[g]rößter', '[g]emeinsamer', '[T]eiler'])]
    ],
    zeig: [
      ['Wir suchen den ggT von 18 und 30. Zuerst die Teiler von 18.', big(['1, 2, 3,', '6, 9, 18'])],
      ['Fang mit dem größten an. 18 teilt 30 nicht, 9 auch nicht.', tab(['Rechnung', 'Rest'], ['30 : 18', '12'], ['30 : 9', '3'])],
      ['6 passt: 30 : 6 = 5 ohne Rest.', big('30 : 6 = 5')],
      ['Der ggT von 18 und 30 ist 6.', big(['18 = 3 · [6]', '30 = 5 · [6]'])]
    ],
    anders: [
      ['18 rote und 30 blaue Perlen. Jedes Armband soll gleich aussehen.', { k: 'model', total: '48 Perlen', parts: ['18 rot', '30 blau'] }],
      ['Bei 2 Armbändern hat jedes 9 rote und 15 blaue. Geht es mit mehr?', tab(['Bänder', 'rot', 'blau'], ['2', '9', '15'], ['3', '6', '10'])],
      ['Höchstens 6 Armbänder: je 3 rote und 5 blaue. 3 und 5 haben nur noch die 1 gemeinsam. 6 ist der ggT.', tab(['Bänder', 'rot', 'blau'], ['3', '6', '10'], ['6', '3', '5'])]
    ],
    gen: [
      (s, r) => { const [g, a, b] = ggtPaar(s, r); return zahl(`Was ist der größte gemeinsame Teiler von ${a} und ${b}?`, g, '', `Schreibe die Teiler von ${a} auf. Prüfe sie an der ${b}, den größten zuerst.`, `Gesucht ist die größte Zahl, die in ${a} und in ${b} genau passt. Teiler von ${a}: ${teiler(a).join(', ')}. Der größte, der auch ${b} teilt, ist ${g}: ${b} : ${g} = ${b / g}.`, big(`${a} und ${b}`), ggtHilfe(a, b, g)); },
      (s, r) => { const [g, a, b] = ggtPaar(s, r), d1 = aus(r, ['Bänder', 'Bretter', 'Leisten']); return zahl(`Zwei ${d1} sind ${a} cm und ${b} cm lang. Du teilst beide ohne Rest in gleich lange Stücke. Wie lang ist ein Stück höchstens?`, g, 'cm', `Das Stück muss in ${a} cm und in ${b} cm genau hineinpassen.`, `Die Stücklänge muss ${a} und ${b} ohne Rest teilen. Die größte solche Zahl ist der ggT: ${g} cm. ${a} : ${g} = ${a / g} und ${b} : ${g} = ${b / g}. Größer geht nicht, denn ${a / g} und ${b / g} haben nur die 1 gemeinsam.`, g <= 12 ? { k: 'saw', a, b } : { k: 'rects', plain: true, list: [{ w: rund(8 * a / b, 2), h: .8, lw: `${a} cm`, lh: '' }, { w: 8, h: .8, lw: `${b} cm`, lh: '' }] }, ggtHilfe(a, b, g)); },
      (s, r) => { const [g, a, b] = ggtPaar(s, r), [x, y, t, w] = aus(r, [['Muscheln', 'Perlen', 'Ketten', 'gleiche Ketten'], ['Äpfel', 'Kekse', 'Tüten', 'gleiche Tüten'], ['Sticker', 'Stifte', 'Päckchen', 'gleiche Päckchen']]); return zahl(`Du hast ${a} ${x} und ${b} ${y}. Du machst daraus ${w} und brauchst alles auf. Wie viele ${t} sind es höchstens?`, g, t, `Die Anzahl muss ${a} und ${b} teilen.`, `Alles soll aufgehen. Darum muss die Anzahl der ${t} in ${a} und in ${b} genau passen. Die größte solche Zahl ist der ggT: ${g}. Überall sind dann ${a / g} ${x} und ${b / g} ${y} drin.`, tab(['', 'zusammen'], [x, `${a}`], [y, `${b}`]), ggtHilfe(a, b, g)); }
    ]
  });
  const kgvPaar = (s, r) => aus(r, [[[2, 3], [3, 4], [4, 6], [2, 5], [3, 6], [4, 5]], [[6, 8], [6, 9], [4, 10], [8, 12], [6, 10], [5, 6]], [[12, 18], [9, 12], [10, 15], [15, 20], [12, 20], [8, 14], [14, 21]]][s - 1]);
  const kgvHilfe = (a, b) => { const k = kgv(a, b), g = ggt(a, b), n = k / b; return { fallen: [[a * b, 'regel', `Beide Zahlen teilen das. Es gibt aber eine kleinere. Geh die ${b}er-Reihe durch.`], [g, 'begriff', `Das teilt beide Zahlen. Gesucht ist eine Zahl, die in beiden Reihen steht.`], [b, 'schritt', `${b} steht nicht in der ${a}er-Reihe. Geh weiter: ${2 * b}, ${3 * b}, …`], [a + b, 'operation', 'Addieren hilft hier nicht. Vergleiche die beiden Reihen.'], [2 * k, 'schritt', 'Die Zahl steht in beiden Reihen. Sie treffen sich aber schon früher.']], schritte: [[`Geh die ${b}er-Reihe durch. Die wievielte Zahl ist als erste auch durch ${a} teilbar?`, n], [`Wie viel ist ${n} · ${b}?`, k]] }; };
  Fertig('teiler.kgv', {
    merk: 'kgV: die erste Zahl, bei der sich beide Reihen treffen.',
    clip: [
      ['Zwei Lampen blinken. Wann wieder zusammen?', { k: 'blink', a: 6, b: 8 }],
      ['Die gelbe alle 6 Sekunden: bei 6, 12, 18, 24. Das sind Vielfache von 6.', { k: 'reihe', rows: ['6', '12', '18', '24'] }],
      ['Die blaue alle 8 Sekunden: bei 8, 16, 24. Das sind Vielfache von 8.', { k: 'reihe', rows: ['8', '16', '24'] }],
      ['6 mal 8 ist 48. Treffen sie sich erst dann?', big('6 · 8 = 48'), { frage: ['ja, bei 48', 'schon früher'], ok: 1 }],
      ['Schon bei 24! Die steht in beiden Reihen.', tab(['Lampe', 'blinkt bei'], ['gelb', '6, 12, 18, 24'], ['blau', '8, 16, 24'])],
      ['24 ist das kleinste gemeinsame Vielfache, kurz kgV.', big('kgV = 24')]
    ],
    zeig: [
      ['Wir suchen das kgV von 10 und 15. Nimm die Reihe der größeren Zahl.', { k: 'reihe', rows: ['15', '30', '45', '60'] }],
      ['Ist 15 durch 10 teilbar? Nein, es bleibt ein Rest.', big('15 : 10 = 1 Rest 5')],
      ['Ist 30 durch 10 teilbar? Ja.', big('30 : 10 = 3')],
      ['Das kgV von 10 und 15 ist 30.', big(['30 = 3 · 10', '30 = 2 · 15'])]
    ],
    anders: [
      ['Zwei Kinder hüpfen los. Eines macht Zweiersprünge, eines Dreiersprünge.', { k: 'nl', min: 0, max: 8, marks: { 0: 'Start' } }],
      ['Zweier landet auf 2, 4, 6. Dreier landet auf 3, 6.', tab(['Sprung', 'landet auf'], ['2er', '2, 4, 6'], ['3er', '3, 6'])],
      ['Auf der 6 stehen sie zum ersten Mal wieder zusammen. 6 ist das kgV von 2 und 3.', { k: 'nl', min: 0, max: 8, marks: { 6: 'Treffer' } }]
    ],
    gen: [
      (s, r) => { const [a, b] = kgvPaar(s, r), k = kgv(a, b); return zahl(`Was ist das kleinste gemeinsame Vielfache von ${a} und ${b}?`, k, '', `Geh die ${b}er-Reihe durch. Welche Zahl ist als erste auch durch ${a} teilbar?`, `Gesucht ist die erste Zahl, die in beiden Reihen steht. ${b}er-Reihe: ${Array.from({ length: k / b }, (_, i) => (i + 1) * b).join(', ')}. Die ${k} steht als erste auch in der ${a}er-Reihe: ${k / a} · ${a} = ${k}.`, tab(['Reihe', '1.', '2.', '3.'], [`${a}er`, `${a}`, '…', '…'], [`${b}er`, `${b}`, '…', '…']), kgvHilfe(a, b)); },
      (s, r) => {
        const [a, b] = kgvPaar(s, r), k = kgv(a, b), [q, e] = s < 3 ? aus(r, [[`Eine Lampe blinkt alle ${a} Sekunden, eine andere alle ${b} Sekunden. Jetzt blinken beide. Nach wie vielen Sekunden wieder beide?`, 's'], [`Mia hüpft alle ${a} Sekunden, Ben alle ${b} Sekunden. Eben sind beide gehüpft. Nach wie vielen Sekunden wieder zusammen?`, 's']]) : aus(r, [[`Bus A fährt alle ${a} Minuten, Bus B alle ${b} Minuten. Gerade starten beide. Nach wie vielen Minuten wieder beide?`, 'min'], [`Zwei Autos starten zusammen. Eins braucht ${a} s je Runde, das andere ${b} s. Nach wie vielen Sekunden sind beide zugleich am Start?`, 's']]);
        return zahl(q, k, e, 'Schreib dir für beide auf, wann sie dran sind. Wann passt es zum ersten Mal zusammen?', `Schreib beide Reihen auf. Alle ${a}: ${Array.from({ length: k / a }, (_, i) => (i + 1) * a).join(', ')}. Alle ${b}: ${Array.from({ length: k / b }, (_, i) => (i + 1) * b).join(', ')}. ${k} ist die erste Zahl in beiden Reihen. Also nach ${k} ${e === 'min' ? 'Minuten' : 'Sekunden'}.`, k <= 30 && s < 3 ? { k: 'blink', a, b } : tab(['', '1.', '2.', '3.'], [`alle ${a}`, `${a}`, '…', '…'], [`alle ${b}`, `${b}`, '…', '…']), kgvHilfe(a, b));
      }
    ]
  });
  Fertig('teiler.prim', {
    merk: 'Eine Primzahl hat genau zwei Teiler: die 1 und sich selbst.',
    clip: [
      ['Diese Zahl schafft nur ein einziges Rechteck!', reihen(7, 1, 'pink')],
      ['7 Kästchen in Zweierreihen? 1 bleibt übrig. Auch mit 3, 4, 5 oder 6 klappt es nie.', { k: 'model', total: '7', parts: ['2', '2', '2', '1'] }],
      ['Die 7 hat also genau zwei Teiler: die 1 und die 7. So eine Zahl heißt Primzahl.', big(['7 = 1 · 7', 'Teiler: 1 und 7'])],
      ['Und die 9? Ist sie eine Primzahl?', reihen(9, 1), { frage: ['ja', 'nein'], ok: 1 }],
      ['Nein! 9 ist 3 mal 3: ein zweites Rechteck. Die 9 hat drei Teiler: 1, 3 und 9.', reihen(3, 3)],
      ['Die 1 zählt auch nicht. Sie hat bloß einen Teiler.', tab(['Zahl', 'Teiler'], ['1', '1'], ['2', '1, 2'], ['3', '1, 3'])],
      ['Die ersten Primzahlen sind 2, 3, 5, 7 und 11.', { k: 'reihe', rows: ['2', '3', '5', '7', '11'] }]
    ],
    zeig: [
      ['Ist 91 eine Primzahl? Wir prüfen kleine Primzahlen der Reihe nach.', big('91')],
      ['2 und 5 gehen nicht: Die letzte Ziffer ist 1.', big('9[1]')],
      ['3 geht nicht: Die Quersumme ist 9 + 1 = 10.', big('9 + 1 = 10')],
      ['7 geht: 91 = 7 · 13. Also ist 91 keine Primzahl.', big('91 = 7 · 13')]
    ],
    anders: [
      ['Spiel Sieb mit den Zahlen von 2 bis 20. Streich alle geraden außer der 2.', big(['2, 3, 5, 7, 9,', '11, 13, 15,', '17, 19'])],
      ['Streich dann die Dreierreihe außer der 3: Die 9 und die 15 fallen weg.', big(['2, 3, 5, 7,', '11, 13,', '17, 19'])],
      ['Was im Sieb bleibt, sind die Primzahlen bis 20.', { k: 'reihe', rows: ['2', '3', '5', '7', '11', '13', '17', '19'] }]
    ],
    gen: [
      (s, r) => {
        const [prim, fast] = [[[5, 7, 11, 13, 17, 19], [9, 15, 1, 14, 12, 10]], [[23, 29, 31, 37, 41, 43, 47], [21, 27, 33, 35, 39, 45, 49, 25]], [[53, 59, 61, 67, 71, 73, 79, 83, 89, 97], [51, 57, 63, 69, 77, 81, 87, 91, 93]]][s - 1], p = aus(r, prim), f = mische(r, fast).slice(0, 2);
        return wahl(r, 'Welche Zahl ist eine Primzahl?', `${p}`, f.map(n => [`${n}`, 'begriff', n === 1 ? 'Die 1 hat einen einzigen Teiler. Eine Primzahl braucht genau zwei.' : `${n} ist ${faktoren(n)[0]} · ${n / faktoren(n)[0]}. Sie hat also mehr als zwei Teiler.`]), 'Prüfe bei jeder Zahl: Geht sie durch 2, 3, 5 oder 7? Sie selbst zählt dabei nicht.', `${p} geht durch keine Zahl außer 1 und ${p}. Das sind genau zwei Teiler. Anders bei den anderen: ${f.map(n => n === 1 ? '1 hat nur einen Teiler' : `${n} = ${faktoren(n)[0]} · ${n / faktoren(n)[0]}`).join(' und ')}.`, tab(['prüfe', 'Trick'], ['2 und 5', 'letzte Ziffer'], ['3', 'Quersumme'], ['7', 'Siebenerreihe']));
      },
      (s, r) => {
        const n = aus(r, [[7, 8, 13, 14, 19, 20], [23, 24, 25, 31, 32, 33, 37, 43, 48], [47, 53, 61, 67, 73, 74, 79, 83, 89]][s - 1]); let p = n + 1; while (!istPrim(p)) p++;
        const dazwischen = Array.from({ length: p - n - 1 }, (_, i) => n + 1 + i), ungerade = dazwischen.filter(x => x % 2);
        return zahl(`Welche Primzahl kommt als nächste nach ${n}?`, p, '', 'Geh eins nach dem anderen weiter. Hat die Zahl mehr als zwei Teiler?', `${dazwischen.filter(x => x % 2 === 0).join(', ').replace(/, (\d+)$/, ' und $1')} ${dazwischen.length - ungerade.length === 1 ? 'ist gerade und geht' : 'sind gerade und gehen'} durch 2. ${ungerade.length ? `${ungerade.map(x => `${x} = ${faktoren(x)[0]} · ${x / faktoren(x)[0]}`).join(', ')}. ` : ''}Erst ${p} hat nur die Teiler 1 und ${p}.`, { k: 'reihe', rows: [`${n}`, `${n + 1} ?`, `${n + 2} ?`, '…'] },
          { fallen: [...ungerade.map(x => [x, 'begriff', `${x} ist ${faktoren(x)[0]} · ${x / faktoren(x)[0]}. Ungerade heißt noch nicht Primzahl.`]), ...dazwischen.filter(x => x % 2 === 0).map(x => [x, 'begriff', `${x} ist gerade. Dann teilt die 2 sie auch.`])] });
      },
      (s, r) => {
        const n = aus(r, [[15, 21, 25, 27, 33, 35, 39], [49, 51, 55, 57, 65, 69, 77], [85, 87, 91, 93, 95, 119, 133, 121]][s - 1]), p = faktoren(n)[0];
        return zahl(`${n} ist keine Primzahl. Durch welche kleinste Primzahl kannst du sie teilen?`, p, '', 'Probiere 2, 3, 5, 7 und 11 der Reihe nach.', `Fang bei der kleinsten Primzahl an. 2 geht nicht, denn ${n} ist ungerade. ${p > 3 ? `3 nicht, denn die Quersumme ist ${quer(n)}. ` : ''}${p > 5 ? `5 nicht, denn am Ende steht ${n % 10}. ` : ''}${p > 7 ? `7 lässt den Rest ${n % 7}. ` : ''}${p} passt${p === 3 ? `, denn die Quersumme ${quer(n)} geht durch 3` : p === 5 ? ', denn am Ende steht 5' : ''}: ${n} : ${p} = ${n / p}.`, tab(['durch', '2', '3', '5', '7'], ['Rest?', '…', '…', '…', '…']), { fallen: [[1, 'begriff', 'Die 1 teilt jede Zahl. Sie ist aber keine Primzahl.'], [n / p, 'schritt', `Das ist ein Teiler. Es gibt aber einen kleineren.`], [n, 'begriff', 'Jede Zahl teilt sich selbst. Gesucht ist ein kleinerer Teiler.'], ...[2, 3, 5, 7].filter(q => q < p).map(q => [q, 'rechnen', `Mach die Probe: ${n} : ${q} lässt den Rest ${n % q}.`])] });
      }
    ]
  });
  Fertig('teiler.zerlegen', {
    merk: 'Zerlege immer weiter, bis nur noch Primzahlen dastehen.',
    clip: [
      ['Jede Zahl ab 2 hat einen Bauplan aus Primzahlen!', big('60 = ?')],
      ['60 ist 6 mal 10. Fertig? Noch nicht: 6 und 10 sind keine Primzahlen.', big('60 = 6 · 10')],
      ['6 ist 2 mal 3. Und die 10?', big(['60 = 6 · 10', '6 = [2 · 3]', '10 = ?']), { frage: ['bleibt 10', '2 · 5'], ok: 1 }],
      ['2 mal 5! Weiter geht es nicht: 2, 3 und 5 sind Primzahlen.', big(['60 = 6 · 10', '6 = [2 · 3]', '10 = [2 · 5]'])],
      ['Der Bauplan: 2 · 2 · 3 · 5. Diese Primzahlen heißen Primfaktoren von 60.', big(['60 =', '[2 · 2 · 3 · 5]'])],
      ['Starte mit 4 · 15. Es kommt derselbe Bauplan heraus!', big(['60 = 4 · 15', '4 = [2 · 2]', '15 = [3 · 5]'])]
    ],
    zeig: [
      ['Wir zerlegen 36. Teile durch die kleinste Primzahl, die passt.', big('36 = [2] · 18')],
      ['18 ist noch gerade. Also noch einmal durch 2.', big('36 = 2 · [2] · 9')],
      ['9 ist 3 mal 3.', big('36 = 2 · 2 · [3 · 3]')],
      ['Jetzt stehen nur noch Primzahlen da: 36 = 2 · 2 · 3 · 3.', big('36 = 2 · 2 · 3 · 3')],
      ['Kurz schreibst du 2^{2} · 3^{2}. Die kleine Hochzahl sagt, wie oft die Zahl vorkommt.', big(['2 · 2 = 2^{2}', '36 = 2^{2} · 3^{2}'])]
    ],
    anders: [
      ['Mal einen Zahlenbaum. Oben 36, darunter zwei Zahlen, die malgenommen 36 ergeben.', { k: 'factors' }],
      ['4 und 9 sind noch keine Primzahlen. Aus jeder wachsen zwei neue Zweige.', big(['4 = 2 · 2', '9 = 3 · 3'])],
      ['Unten sammelst du die Blätter ein. Probe: 2 · 2 · 3 · 3 = 36.', { k: 'reihe', rows: ['2', '2', '3', '3'] }]
    ],
    gen: [
      (s, r) => {
        const n = aus(r, [[12, 18, 20, 28, 30, 42, 50], [36, 45, 60, 63, 66, 70, 75, 84], [72, 90, 100, 108, 120, 132, 126, 150]][s - 1]), f = faktoren(n), i = z(r, 0, f.length - 1), x = f[i], rest = f.filter((_, j) => j !== i), P = n / x;
        return zahl(`Welche Primzahl fehlt? ${n} = ${rest.join(' · ')} · ?`, x, '', 'Nimm die bekannten Zahlen mal. Wie oft passt das Ergebnis hinein?', `${rest.length > 1 ? `Die bekannten Zahlen ergeben ${rest.join(' · ')} = ${P}. ` : ''}${P} mal die fehlende Zahl ist ${n}. Teilen macht das Malnehmen rückgängig: ${n} : ${P} = ${x}.`, big([`${n} =`, `${rest.join(' · ')} · [?]`]),
          { fallen: [[P, 'schritt', `So viel ergeben die bekannten Zahlen zusammen. Wie oft passt das in ${n}?`], [n - P, 'operation', 'Zwischen den Zahlen steht mal. Du brauchst also die Umkehrung: geteilt.'], ...(rest.length > 1 ? [[n / rest[0], 'schritt', 'Du hast durch eine der Zahlen geteilt. Die anderen fehlen noch.']] : []), [n - rest.reduce((a, b) => a + b, 0), 'operation', 'Zwischen den Zahlen steht mal, nicht plus.']], schritte: [...(rest.length > 1 ? [[`Wie viel ist ${rest.join(' · ')}?`, P]] : []), [`Wie viel ist ${n} : ${P}?`, x]] });
      },
      (s, r) => {
        const n = aus(r, [[12, 18, 20, 28, 30], [36, 40, 54, 60, 84], [72, 90, 100, 120, 180]][s - 1]), f = faktoren(n), halb = [f[0] * f[1], ...f.slice(2)].sort((a, b) => a - b), weg = [...f]; weg.pop(); const st = s < 2 ? weg.length : 0, ohne = [...f]; ohne.splice(f.findIndex((v, i) => f[i + 1] === v) >= 0 ? f.findIndex((v, i) => f[i + 1] === v) : st - 1, 1);
        return wahl(r, `Zerlege ${n} ganz in Primzahlen. Was kommt heraus?`, f.join(' · '), [[halb.join(' · '), 'schritt', `${f[0] * f[1]} ist noch keine Primzahl. Da geht noch etwas.`], [ohne.join(' · '), 'rechnen', `Mach die Probe. Hier kommt ${ohne.reduce((a, b) => a * b, 1)} heraus.`]], 'Prüfe zwei Dinge: Sind alles Primzahlen? Und stimmt das Ergebnis?', `${f.join(' · ')} = ${n}, und jede Zahl darin ist eine Primzahl. In ${halb.join(' · ')} steckt die ${f[0] * f[1]}, die du noch zerlegen kannst. ${ohne.join(' · ')} ergibt nur ${ohne.reduce((a, b) => a * b, 1)}.`, big(`${n} = ?`));
      },
      (s, r) => {
        const [t, x, falle] = aus(r, [
          [['2 · 3 · 5', 30, []], ['2 · 2 · 7', 28, []], ['2 · 3 · 3', 18, []], ['2 · 2 · 5', 20, []], ['3 · 3 · 5', 45, []]],
          [['2 · 2 · 3 · 5', 60, []], ['2 · 3 · 3 · 5', 90, []], ['2 · 2 · 2 · 7', 56, []], ['2 · 2 · 3 · 7', 84, []]],
          [['2^{3} · 5', 40, [[30, 'regel', '2^{3} heißt 2 · 2 · 2, nicht 2 · 3.'], [10, 'schritt', 'Die Hochzahl fehlt noch. Sie sagt, wie oft die 2 vorkommt.']]], ['2^{2} · 3^{2}', 36, [[24, 'regel', '3^{2} heißt 3 · 3, nicht 3 · 2.'], [6, 'schritt', 'Die Hochzahlen fehlen noch. Sie sagen, wie oft die Zahl vorkommt.']]], ['2^{3} · 3^{2}', 72, [[36, 'regel', '2^{3} heißt 2 · 2 · 2, nicht 2 · 3.'], [6, 'schritt', 'Die Hochzahlen fehlen noch. Sie sagen, wie oft die Zahl vorkommt.']]], ['2 · 5^{2}', 50, [[20, 'regel', '5^{2} heißt 5 · 5, nicht 5 · 2.'], [10, 'schritt', 'Die Hochzahl fehlt noch. Sie sagt, wie oft die 5 vorkommt.']]], ['2 · 3^{3}', 54, [[18, 'regel', '3^{3} heißt 3 · 3 · 3, nicht 3 · 3.'], [6, 'schritt', 'Die Hochzahl fehlt noch. Sie sagt, wie oft die 3 vorkommt.']]]]
        ][s - 1]), f = faktoren(x), sum = f.reduce((a, b) => a + b, 0);
        return zahl(`Welche Zahl hat diese Zerlegung: ${t}?`, x, '', s === 3 ? 'Die kleine Hochzahl sagt, wie oft du die Zahl hinschreibst. Danach nimmst du alle mal.' : 'Nimm die Zahlen der Reihe nach mal.', `${s === 3 ? `Die Hochzahl zählt, wie oft die Zahl dasteht: ${[...t.matchAll(/(\d)\^\{(\d)\}/g)].map(m => `${m[0]} heißt ${Array(+m[2]).fill(m[1]).join(' · ')}`).join(' und ')}. Malgenommen:` : 'Die Zerlegung ist der Bauplan der Zahl: Alle Primzahlen malgenommen ergeben sie wieder.'} ${f.join(' · ')} = ${x}.`, big(t), { fallen: [...falle, [sum, 'operation', 'Du hast addiert. Zwischen den Zahlen steht mal.'], [x / f.at(-1), 'schritt', 'Eine Zahl fehlt noch. Nimm alle mal.']], schritte: [[`Wie viel sind die ersten zwei: ${f[0]} · ${f[1]}?`, f[0] * f[1]], [`Nimm das noch mit ${f.slice(2).join(' · ')} mal. Was kommt heraus?`, x]] });
      }
    ]
  });

  // ---------- Fläche und Umfang ----------
  /** Winkelform: großes Rechteck W × H, oben rechts fehlt w × h. f: Vergrößerung der Beschriftung */
  const ecke = (W, H, w, h, e, f = 1, teilung) => ({ k: 'figur', nogrid: true, label: 'Winkelform', poly: [[[[2, 1], [2 + W, 1], [2 + W, 1 + H - h], [2 + W - w, 1 + H - h], [2 + W - w, 1 + H], [2, 1 + H]], 'green']], ...(teilung ? { dash: teilung.map(l => l.map(([x, y]) => [x + 2, y + 1])) } : {}), lab: [[2 + W / 2, .4, `${W * f} ${e}`], [1, 1 + H / 2, `${H * f} ${e}`], [2 + W - w / 2, 1 + H - h - .5, `${w * f} ${e}`], [2 + W - w - .8, 1 + H - h / 2, `${h * f} ${e}`]] });
  const kasten = pts => ({ k: 'figur', poly: [[pts, 'green']] });

  Fertig('flaeche.koord', {
    merk: 'Starte bei der Null. Erst x Schritte nach rechts, dann y Schritte nach oben.',
    clip: [
      ['Wo genau liegt der Schatz X? Zwei Zahlen sagen es.', { k: 'plane', win: [-0.4, 6, -0.4, 4.6], pts: [[4, 2, 'X']] }],
      ['Du startest immer unten links, bei der Null.', { k: 'plane', win: [-0.4, 6, -0.4, 4.6], pts: [[0, 0, 'Start'], [4, 2, 'X']] }],
      ['Erst gehst du nach rechts: 4 Schritte.', { k: 'plane', win: [-0.4, 6, -0.4, 4.6], zug: [[0, 0], [4, 0]], pts: [[4, 2, 'X']] }],
      ['Dann nach oben: 2 Schritte. Da liegt der Schatz.', { k: 'plane', win: [-0.4, 6, -0.4, 4.6], zug: [[0, 0], [4, 0], [4, 2]], pts: [[4, 2, 'X']] }],
      ['So schreibst du es auf: erst die 4, dann die 2.', big(['4 rechts, 2 hoch', 'X([4] | [2])'])],
      ['Jetzt du: 2 nach rechts, 4 nach oben. Wie heißt der Punkt?', { k: 'plane', win: [-0.4, 6, -0.4, 4.6], zug: [[0, 0], [2, 0], [2, 4]], pts: [[2, 4, 'P']] }, { frage: ['(4 | 2)', '(2 | 4)'], ok: 1 }],
      ['Erst rechts, dann hoch: (2 | 4). Der Schatz liegt bei (4 | 2).', { k: 'plane', win: [-0.4, 6, -0.4, 4.6], pts: [[2, 4, 'P'], [4, 2, 'X']] }],
      ['Abgemacht ist: erst die Zahl x nach rechts, dann die Zahl y nach oben.', big(['P(x | y)', 'x: nach rechts', 'y: nach oben'])]
    ],
    zeig: [
      ['Wo liegt P? Wir lesen seine zwei Zahlen ab. Sie heißen Koordinaten.', { k: 'plane', win: [-0.4, 6, -0.4, 5], pts: [[5, 3, 'P']] }],
      ['Geh von P gerade nach unten. Am unteren Rand, der x-Achse, triffst du die 5.', { k: 'plane', win: [-0.4, 6, -0.4, 5], zug: [[5, 3], [5, 0]], pts: [[5, 3, 'P']] }],
      ['Geh von P gerade nach links. Am linken Rand, der y-Achse, triffst du die 3.', { k: 'plane', win: [-0.4, 6, -0.4, 5], zug: [[5, 3], [0, 3]], pts: [[5, 3, 'P']] }],
      ['Erst die Zahl von der x-Achse, dann die von der y-Achse: P(5 | 3).', big('P([5] | [3])')]
    ],
    anders: [
      ['Denk an ein Hochhaus. Zuerst läufst du unten die Straße entlang bis zur Tür 5.', { k: 'plane', win: [-0.4, 6, -0.4, 5], zug: [[0, 0], [5, 0]], pts: [[5, 0, 'Tür']] }],
      ['Dann fährst du mit dem Aufzug hoch in den Stock 3. So findest du P(5 | 3).', { k: 'plane', win: [-0.4, 6, -0.4, 5], zug: [[0, 0], [5, 0], [5, 3]], pts: [[5, 3, 'P']] }],
      ['Im Alphabet kommt x vor y. Genauso steht in der Klammer erst x, dann y.', big('(x | y)')]
    ],
    gen: [
      (s, r) => {
        const m = 4 + 2 * s, a = z(r, s === 1 ? 1 : 0, m - 1); let b; do b = z(r, s === 1 ? 1 : 0, m - 1); while (b === a); const p = (x, y) => `(${x} | ${y})`;
        return wahl(r, 'Wo liegt der Punkt P?', p(a, b), [[p(b, a), 'begriff', 'Die Zahlen sind vertauscht. Zuerst kommt der Weg nach rechts.'], [p(a + 1, b), 'ablesen', 'Beim Weg nach rechts bist du um eins verrutscht. Zähle ab der Null.']], 'Wie weit nach rechts? Das ist die erste Zahl. Wie weit nach oben? Das ist die zweite.', `Von der Null aus ${a === 1 ? 'ist es 1 Schritt' : `sind es ${a} Schritte`} nach rechts und ${b} nach oben. Die Zahl nach rechts steht immer vorn: P${p(a, b)}. Bei ${p(b, a)} wäre es andersherum.`, { k: 'plane', win: [0, m, 0, m], pts: [[a, b, 'P']] });
      },
      (s, r) => {
        const m = 4 + 2 * s, rein = () => z(r, 0, m), pts = []; while (pts.length < (s === 3 ? 2 : 1)) { const p = [rein(), rein()]; if (p[0] !== p[1] && !pts.some(q => q.join() === p.join())) pts.push(p); }
        const n = pts.map(([x, y], i) => `${'PQ'[i]}(${x} | ${y})`);
        return T('punkte', pts.length > 1 ? `Setze die Punkte ${n.join(' und ')}.` : `Setze den Punkt ${n[0]}.`, 'Die erste Zahl geht nach rechts, die zweite nach oben. Start ist die Null.', `In der Klammer steht erst x, dann y. x geht nach rechts, y nach oben. ${pts.map(([x, y], i) => `${'PQ'[i]}: von der Null ${x} nach rechts, dann ${y} nach oben.`).join(' ')}`, { win: [0, m, 0, m], goal: pts });
      },
      (s, r) => {
        const m = 4 + 2 * s;
        if (s === 3) {
          const x1 = z(r, 1, 3), x2 = z(r, 5, 9), y1 = z(r, 0, 3), y2 = z(r, 5, 9), nachX = r() < .5, x = nachX ? x1 : y2;
          return zahl(`A, B und C sind Ecken eines Rechtecks. Wie heißt die ${nachX ? 'erste' : 'zweite'} Zahl der vierten Ecke D?`, x, '', 'D liegt genau über A und genau links von C.', `D liegt genau über A. Also ist D gleich weit rechts: erste Zahl ${x1}. D liegt genau links von C. Also ist D gleich hoch: zweite Zahl ${y2}. Das ist D(${x1} | ${y2}).`, { k: 'plane', win: [0, m, 0, m], pts: [[x1, y1, 'A'], [x2, y1, 'B'], [x2, y2, 'C']] }, { fallen: [[nachX ? y2 : x1, 'begriff', 'Das ist die andere Zahl von D. x geht nach rechts, y nach oben.'], [nachX ? x2 : y1, 'ablesen', 'Diese Zahl gehört zu B. D liegt schräg gegenüber von B.']] });
        }
        const a = z(r, 0, 2), b = z(r, 0, 2), u = z(r, 1, m - 3), v = z(r, 1, m - 3), nachX = r() < .5, x = nachX ? a + u : b + v;
        return zahl(`Starte bei P. Geh ${u} nach rechts und ${v} nach oben. Wie heißt die ${nachX ? 'erste' : 'zweite'} Zahl deines Ziels?`, x, '', 'Nach rechts ändert sich die erste Zahl, nach oben die zweite.', `P liegt bei (${a} | ${b}). Nach rechts wächst die erste Zahl: ${a} + ${u} = ${a + u}. Nach oben wächst die zweite: ${b} + ${v} = ${b + v}. Du landest bei (${a + u} | ${b + v}).`, { k: 'plane', win: [0, m, 0, m], pts: [[a, b, 'P']] }, { fallen: [[nachX ? b + v : a + u, 'begriff', 'Das ist die andere Zahl deines Ziels. x geht nach rechts, y nach oben.'], [nachX ? u : v, 'schritt', 'Das ist der Weg. Du bist aber nicht bei der Null gestartet.'], [nachX ? a + v : b + u, 'ablesen', 'Du hast den anderen Weg dazugezählt. Schau, welche Zahl zu welcher Richtung gehört.']], schritte: [[`Wie heißt die ${nachX ? 'erste' : 'zweite'} Zahl von P?`, nachX ? a : b], [`Geh ${nachX ? `${u} nach rechts` : `${v} nach oben`}. Welche Zahl ist es jetzt?`, x]] });
      }
    ]
  });
  Fertig('flaeche.rechteck', {
    merk: 'Flächeninhalt heißt: Wie viele Quadrate passen hinein? Beim Rechteck: Länge mal Breite.',
    clip: [
      ['Wie groß ist dieser Boden? Wir messen ihn mit Fliesen.', recht(7, 4, '7 m', '4 m', '', { gitter: true })],
      ['Jede Fliese ist 1 m lang und 1 m breit. So ein Quadrat heißt Quadratmeter.', recht(1, 1, '1 m', '1 m', '1 m²')],
      ['Der Boden ist 7 m lang. In eine Reihe passen also 7 Fliesen.', recht(7, 1, '7 m', '1 m', '', { gitter: true })],
      ['Er ist 4 m breit. Also passen 4 Reihen hinein. Was rechnest du?', recht(7, 4, '7 m', '4 m', '', { gitter: true }), { frage: ['7 + 4', '4 · 7'], ok: 1 }],
      ['4 Reihen mit je 7 Fliesen: 4 mal 7 sind 28.', big('4 · 7 = 28')],
      ['Der Flächeninhalt ist 28 m². So viele Quadratmeter passen hinein.', recht(7, 4, '7 m', '4 m', '28 m²')],
      ['Darum rechnest du beim Rechteck: Länge mal Breite.', big(['Länge · Breite', '7 m · 4 m = 28 m²'])]
    ],
    zeig: [
      ['Ein Teppich ist 6 m lang und 3 m breit. Wie groß ist sein Flächeninhalt?', recht(6, 3, '6 m', '3 m', '', { gitter: true })],
      ['Wir legen ihn mit Quadraten aus, die 1 m lang und 1 m breit sind. Jedes ist 1 m² groß.', recht(1, 1, '1 m', '1 m', '1 m²')],
      ['Der Teppich ist 6 m lang. In eine Reihe passen also 6 Quadrate.', recht(6, 1, '6 m', '1 m', '', { gitter: true })],
      ['Er ist 3 m breit, also gibt es 3 Reihen: 3 · 6 = 18 Quadrate.', big('3 · 6 = 18')],
      ['Der Flächeninhalt ist 6 m · 3 m = 18 m².', recht(6, 3, '6 m', '3 m', '18 m²')]
    ],
    anders: [
      ['Eine Tafel Schokolade hat 3 Reihen mit je 6 Stücken. Du zählst nicht einzeln: 3 · 6 = 18.', { ...reihen(6, 3), poly: reihen(6, 3).poly.map(([q], i) => [q, Math.floor(i / 6) % 2 ? 'gelb' : 'blau']) }],
      ['Dreh die Tafel: 6 Spalten mit je 3 Stücken. Das sind 6 · 3 = 18, dieselben Stücke.', { ...reihen(6, 3), label: '6 Spalten mit je 3 Kästchen', poly: reihen(6, 3).poly.map(([q], i) => [q, i % 2 ? 'gelb' : 'blau']) }],
      ['Beim Flächeninhalt sind die Stücke Quadrate, zum Beispiel mit 1 cm Seitenlänge. Sonst ist alles gleich.', recht(6, 3, '6 cm', '3 cm', '18 cm²')]
    ],
    gen: [
      (s, r) => {
        if (s === 3) {
          const a = z(r, 2, 6), b = 10 * z(r, 2, 9), x = a * 100 * b;
          return zahl(`Ein Brett ist ${a} m lang und ${b} cm breit. Wie groß ist sein Flächeninhalt in cm²?`, x, 'cm²', 'Die Einheiten müssen gleich sein. Wandle zuerst die Meter um.', `Länge mal Breite geht nur mit gleichen Einheiten. ${a} m sind ${a * 100} cm. Dann passen ${a * 100} Quadrate in eine Reihe, und es gibt ${b} Reihen: ${a * 100} · ${b} = ${tsd(x)} cm².`, recht(8, 2, `${a} m`, `${b} cm`),
            { fallen: [[a * b, 'einheit', 'Hier hast du Meter mit Zentimetern malgenommen. Bring beide auf dieselbe Einheit.'], [a * 10 * b, 'einheit', 'Schau noch einmal: Wie viele Zentimeter hat ein Meter?'], [2 * (a * 100 + b), 'begriff', 'Das ist der Weg außen herum. Gefragt ist, was hineinpasst.'], [x / 10, 'stelle', 'Hier fehlt eine Null.']], schritte: [[`Wie viele Zentimeter sind ${a} m?`, a * 100], [`Wie viel ist ${a * 100} · ${b}?`, x]] });
        }
        const a = s === 1 ? z(r, 4, 8) : z(r, 11, 25), b = s === 1 ? z(r, 2, 5) : z(r, 3, 9), e = aus(r, ['cm', 'm']), y = a === b ? b - 1 : b, x = a * y;
        return zahl(`Ein Rechteck ist ${a} ${e} lang und ${y} ${e} breit. Wie groß ist sein Flächeninhalt?`, x, `${e}²`, `Wie viele Quadrate passen in eine Reihe? Und wie viele Reihen gibt es?`, `In eine Reihe passen ${a} Quadrate, und es gibt ${y} Reihen: ${a} · ${y} = ${x}. Also ${x} ${e}².`, recht(a, y, `${a} ${e}`, `${y} ${e}`, '', { gitter: s === 1 }),
          { fallen: [[2 * (a + y), 'begriff', 'Das ist der Umfang, also der Weg außen herum. Gefragt ist, was hineinpasst.'], [a + y, 'operation', 'Du hast addiert. Denk an Reihen mit gleich vielen Kästchen.'], [x - a, 'rechnen', 'Knapp daneben. Da fehlt eine Reihe.'], [x + a, 'rechnen', 'Knapp daneben. Da ist eine Reihe zu viel.']], schritte: [[`Wie viele Quadrate mit 1 ${e} Seite passen in eine Reihe?`, a], ['Wie viele Reihen gibt es?', y], ['Wie viele Quadrate sind es zusammen?', x]] });
      },
      (s, r) => {
        const a = [z(r, 3, 10), z(r, 11, 15), 10 * z(r, 2, 9)][s - 1], e = aus(r, ['cm', 'm']), x = a * a;
        return zahl(`Ein Quadrat hat ${a} ${e} lange Seiten. Wie groß ist sein Flächeninhalt?`, x, `${e}²`, 'Beim Quadrat sind Länge und Breite gleich.', `Auch hier zählst du Reihen: In eine Reihe passen ${a} Kästchen von 1 ${e}², und es gibt ${a} Reihen. ${a} · ${a} = ${tsd(x)}. Also ${tsd(x)} ${e}².`, recht(5, 5, `${a} ${e}`, `${a} ${e}`), { fallen: [[4 * a, 'begriff', 'Das ist der Weg außen herum. Gefragt ist, was hineinpasst.'], [2 * a, 'regel', 'Du hast die Seite verdoppelt. Beim Quadrat rechnest du Seite mal Seite.'], ...(s === 3 ? [[x / 10, 'stelle', 'Hier fehlt eine Null. Zähle die Nullen in beiden Zahlen.']] : [])] });
      },
      (s, r) => {
        if (s === 1) { const a = z(r, 5, 9), b = z(r, 3, 6), [w, d] = aus(r, [['Fliesen', 'Eine Wand hat'], ['Stühle', 'Ein Saal hat'], ['Pflanzen', 'Ein Beet hat']]); return zahl(`${d} ${b} Reihen mit je ${a} ${w}n`.replace(/nn$/, 'n') + `. Wie viele ${w} sind es?`, a * b, w, 'Gleich lange Reihen: Welche Rechenart passt dazu?', `In jeder Reihe sind gleich viele. Statt ${b}-mal die ${a} zu addieren, nimmst du mal: ${b} · ${a} = ${a * b}. Es sind ${a * b} ${w}.`, { k: 'model', total: '?', parts: Array(b).fill(`${a}`) }, { fallen: [[a + b, 'operation', 'Du hast addiert. In jeder Reihe sind aber gleich viele.'], [2 * (a + b), 'begriff', 'So gehst du außen herum. Gefragt ist, wie viele es insgesamt sind.']] }); }
        const a = z(r, 4, 7 + s), b = z(r, 3, 5), p = s === 2 ? aus(r, [5, 10, 20]) : z(r, 12, 28), A = a * b, [d, w] = aus(r, [['Ein Zimmer', 'Teppich'], ['Eine Terrasse', 'Holzboden'], ['Ein Garten', 'Rollrasen']]);
        return zahl(`${d} ist ${a} m lang und ${b} m breit. 1 m² ${w} kostet ${p} €. Wie viel kostet der ${w} für die ganze Fläche?`, A * p, '€', 'Berechne zuerst, wie viele Quadratmeter es sind.', `Zuerst die Fläche: ${a} m · ${b} m = ${A} m². Jeder Quadratmeter kostet ${p} €. Dann der Preis: ${A} · ${p} € = ${tsd(A * p)} €.`, recht(a, b, `${a} m`, `${b} m`),
          { fallen: [[A, 'schritt', 'Das sind die Quadratmeter. Jeder davon kostet Geld.'], [2 * (a + b) * p, 'begriff', 'Du hast mit dem Umfang gerechnet. Der Boden wird aber ganz bedeckt.'], [A + p, 'operation', 'Der Preis gilt für jeden Quadratmeter, nicht einmal für alles.']], schritte: [['Wie viele Quadratmeter sind es?', A], [`Jeder kostet ${p} €. Wie viel kostet alles?`, A * p]] });
      }
    ]
  });
  Fertig('flaeche.umfang', {
    merk: 'Umfang heißt: einmal außen herum alle Seiten addieren. Beim Rechteck: Länge plus Breite, mal 2.',
    clip: [
      ['Wie viel Zaun braucht dieser Garten?', recht(8, 5, '8 m', '5 m', '', { zaun: true })],
      ['Der Zaun läuft einmal außen herum. Diese Länge heißt Umfang.', recht(8, 5, '8 m', '5 m', 'Umfang = ?', { zaun: true })],
      ['Angeschrieben sind zwei Seiten: 8 m und 5 m. Was rechnest du für den ganzen Zaun?', recht(8, 5, '8 m', '5 m'), { frage: ['8 + 5', '8 + 5 + 8 + 5'], ok: 1 }],
      ['Ein Rechteck hat vier Seiten. Gegenüber liegt immer eine gleich lange.', big('8 + 5 + 8 + 5')],
      ['8 plus 5 sind 13. Das ist der halbe Weg. Der ganze ist 2 mal 13, also 26.', big(['8 + 5 = 13', '2 · 13 = 26'])],
      ['Der Umfang ist 26 m. So viel Zaun brauchst du.', recht(8, 5, '8 m', '5 m', 'Zaun: 26 m', { zaun: true })],
      ['Umfang ist der Zaun. Fläche ist die Wiese.', tab(['', 'misst'], ['Umfang', 'den Rand, in m'], ['Fläche', 'innen, in m²'])]
    ],
    zeig: [
      ['Ein Bild ist 9 cm lang und 4 cm hoch. Wie lang ist der Rahmen außen herum? Das ist der Umfang.', recht(9, 4, '9 cm', '4 cm')],
      ['Geh einmal außen herum. Jede Seite kommt zweimal vor: 9 + 4 + 9 + 4.', { k: 'model', total: 'einmal herum', parts: ['9', '4', '9', '4'] }],
      ['Eine lange und eine kurze Seite sind 9 + 4 = 13 cm. Das ist der halbe Weg.', big('9 + 4 = 13')],
      ['Der ganze Weg ist doppelt so lang: 2 · 13 = 26 cm.', big('2 · 13 = 26')],
      ['Der Umfang ist 26 cm.', recht(9, 4, '9 cm', '4 cm', 'Umfang: 26 cm')]
    ],
    anders: [
      ['Leg eine Schnur um ein Rechteck mit 9 cm und 4 cm langen Seiten. Zieh sie dann gerade.', { k: 'model', total: 'Schnur', parts: ['9', '4', '9', '4'] }],
      ['So lang wie die Schnur ist der Umfang: 9 + 4 + 9 + 4 = 26 cm.', { k: 'model', total: '26 cm', parts: ['9', '4', '9', '4'] }],
      ['Das klappt bei jeder Figur. Beim Dreieck hat die Schnur drei Teile: 3 + 4 + 5 = 12 cm.', { k: 'model', total: '12 cm', parts: ['3', '4', '5'] }]
    ],
    gen: [
      (s, r) => {
        const a = [z(r, 5, 9), z(r, 12, 40), z(r, 14, 45)][s - 1], b = [z(r, 2, 4), z(r, 5, 11), z(r, 6, 13)][s - 1], t = s === 3 ? z(r, 2, 4) : 0, U = 2 * (a + b), x = U - t, e = s === 3 ? 'm' : aus(r, ['cm', 'm']);
        return zahl(s === 3 ? `Eine Weide ist ${a} m lang und ${b} m breit. Rundherum kommt ein Zaun, für das Tor bleiben ${t} m offen. Wie viel Zaun braucht man?` : `Ein Rechteck ist ${a} ${e} lang und ${b} ${e} breit. Wie groß ist der Umfang?`, x, e, s === 3 ? 'Rechne zuerst den ganzen Rand aus. Am Tor steht kein Zaun.' : 'Lauf in Gedanken einmal außen herum. Wie viele Seiten sind es?', `Umfang heißt einmal außen herum. Jede Seite gibt es zweimal: ${a} + ${b} + ${a} + ${b} = ${U}. Kürzer: 2 · (${a} + ${b}) = ${U}.${t ? ` Am Tor steht kein Zaun: ${U} − ${t} = ${x} m.` : ` Also ${U} ${e}.`}`, recht(a, b, `${a} ${e}`, `${b} ${e}`, '', { zaun: s === 3 }),
          { fallen: [...(t ? [[U, 'schritt', 'So lang ist der ganze Rand. Am Tor steht aber kein Zaun.'], [U + t, 'operation', 'Am Tor brauchst du keinen Zaun. Wird es also mehr oder weniger?']] : []), [a + b, 'schritt', 'Das sind zwei Seiten. Ein Rechteck hat vier.'], [a * b, 'begriff', 'Das ist der Flächeninhalt. Gefragt ist der Weg außen herum.'], [2 * a + b, 'schritt', 'Eine Seite fehlt noch. Lauf bis zum Start zurück.']], schritte: [['Wie lang sind eine lange und eine kurze Seite zusammen?', a + b], ['Beide gibt es zweimal. Wie lang ist der ganze Rand?', U], ...(t ? [[`Zieh das Tor mit ${t} m ab. Wie viel Zaun ist es?`, x]] : [])] });
      },
      (s, r) => {
        const n = s === 1 ? 4 : aus(r, s === 2 ? [3, 4, 5, 6] : [5, 6, 8]), a = [z(r, 3, 12), z(r, 4, 15), z(r, 12, 35)][s - 1], name = { 3: 'Dreieck', 4: 'Quadrat', 5: 'Fünfeck', 6: 'Sechseck', 8: 'Achteck' }[n], R = 2.4, pts = Array.from({ length: n }, (_, i) => { const w = 2 * Math.PI * (i + .5) / n - Math.PI / 2; return [rund(3 + R * Math.cos(w), 3), rund(3.2 + R * Math.sin(w), 3)]; }), tief = Math.min(...pts.map(p => p[1]));
        return zahl(`Alle Seiten von diesem ${name} sind ${a} cm lang. Wie groß ist der Umfang?`, n * a, 'cm', 'Wie viele Seiten hat die Figur?', `Umfang heißt einmal außen herum. Das ${name} hat ${n} gleich lange Seiten. Statt ${n}-mal ${a} zu addieren, nimmst du mal: ${n} · ${a} = ${n * a} cm.`, { k: 'figur', nogrid: true, label: name, poly: [[pts, 'gelb']], lab: [[3, rund(tief - .6, 2), `${a} cm`]] }, { fallen: [...(n === 4 ? [[a * a, 'begriff', 'Das ist der Flächeninhalt. Gefragt ist der Weg außen herum.']] : []), [2 * a, 'schritt', 'Das sind zwei Seiten. Zähle alle.'], [(n - 1) * a, 'schritt', 'Eine Seite fehlt noch. Lauf bis zum Start zurück.'], [n + a, 'operation', `Jede der ${n} Seiten ist ${a} cm lang. Welche Rechenart passt?`]] });
      },
      (s, r) => {
        const W = z(r, 4, 5 + s), H = z(r, 3, 4 + (s > 1)), w = z(r, 1, W - 2), h = z(r, 1, H - 1), f = s === 3 ? z(r, 2, 4) : 1, U = 2 * (W + H) * f, A = (W * H - w * h) * f * f, e = s === 1 ? 'cm' : 'm';
        return zahl(s === 3 ? 'Wie groß ist der Umfang dieser Figur? Zwei Seiten sind nicht beschriftet.' : `Ein Kästchen ist 1 ${e} breit. Wie groß ist der Umfang der Figur?`, U, e, s === 3 ? 'Zwei Seiten fehlen noch. Du bekommst sie durch Abziehen, zum Beispiel ganze Breite minus Stück.' : 'Setz den Finger auf eine Ecke und fahr einmal herum. Zähle die Kästchenseiten.', `An einer Ecke springt der Rand nach innen. Schieb die zwei Kanten dort nach außen. Sie bleiben gleich lang, und es entsteht ein Rechteck, ${W * f} ${e} breit und ${H * f} ${e} hoch: 2 · (${W * f} + ${H * f}) = ${U} ${e}.`, s === 3 ? ecke(W, H, w, h, e, f) : kasten([[0, 0], [W, 0], [W, H - h], [W - w, H - h], [W - w, H], [0, H]]),
          { fallen: [[A, 'begriff', 'Du hast ausgerechnet, was hineinpasst. Gefragt ist der Weg außen herum.'], [U - (w + h) * f, 'schritt', 'Die beiden Seiten an der Ecke nach innen gehören auch zum Rand.'], [(W + H + w + h) * f, 'schritt', 'Zwei Seiten fehlen noch. Fahr mit dem Finger einmal ganz herum.']], schritte: s === 3 ? [['Wie lang ist die obere Kante links, die nicht beschriftet ist?', (W - w) * f], ['Wie lang ist die rechte Kante unten, die nicht beschriftet ist?', (H - h) * f], ['Addiere alle sechs Seiten. Wie groß ist der Umfang?', U]] : [['Wie lang sind alle waagerechten Seiten zusammen?', 2 * W], ['Wie lang sind alle senkrechten Seiten zusammen?', 2 * H], ['Und zusammen?', U]] });
      }
    ]
  });
  /** Quadrat aus 10 Reihen mit je 10 Kästchen. reihe: unterste Reihe farbig */
  const hundert = (unten, links, reihe) => ({ k: 'figur', nogrid: true, label: 'Quadrat aus 10 Reihen mit je 10 Kästchen', poly: reihen(10, 10).poly.map(([q], i) => [q.map(([x, y]) => [rund(1.6 + x * .6, 2), rund(y * .6, 2)]), reihe && i < 10 ? 'blau' : 'gelb']), lab: [[4.6, -.6, unten], ...(links ? [[.5, 3, links]] : [])] });
  Fertig('flaeche.einheiten', {
    merk: 'Zur nächstkleineren Flächeneinheit mal 100, denn 10 Reihen mit je 10. Zurück geteilt durch 100.',
    clip: [
      ['1 m sind 10 dm. Aber 1 m² sind nicht 10 dm²!', big(['1 m = 10 dm', '1 m² = ? dm²'])],
      ['Ein m² ist ein Quadrat, 1 m lang und 1 m breit. Beim dm² ist jede Seite 1 dm.', hundert('1 m', '1 m')],
      ['Die Seite ist 1 m lang, also 10 dm. In eine Reihe passen 10 dm².', hundert('1 m = 10 dm', '', true)],
      ['Es gibt 10 solche Reihen. Wie viele dm² sind es zusammen?', hundert('10 dm', '10 dm'), { frage: ['10 + 10 = 20', '10 · 10 = 100'], ok: 1 }],
      ['10 mal 10 sind 100. Also ist 1 m² gleich 100 dm².', { k: 'hundreds', list: [['1 m² = 100 dm²', 100]] }],
      ['Zur kleineren Einheit mal 100: 3 m² sind 300 dm². Zurück teilst du durch 100.', big(['3 m² = 300 dm²', '300 dm² = 3 m²'])],
      ['Bei dm² und cm², bei cm² und mm² ist es genauso.', tab(['1 m²', '100 dm²'], ['1 dm²', '100 cm²'], ['1 cm²', '100 mm²'])]
    ],
    zeig: [
      ['Wie viele cm² sind 4 dm²?', big('4 dm² = ? cm²')],
      ['Ein dm² ist ein Quadrat mit 1 dm Seitenlänge. Das sind 10 cm. Es hat 10 Reihen mit je 10 cm².', hundert('1 dm = 10 cm', '10 cm')],
      ['Also ist 1 dm² = 10 · 10 = 100 cm².', big(['10 · 10 = 100', '1 dm² = 100 cm²'])],
      ['4 dm² sind viermal so viel: 4 · 100 = 400 cm².', big('4 dm² = 400 cm²')]
    ],
    anders: [
      ['Alle Flächeneinheiten stehen auf einer Treppe. Von einer Stufe zur nächsten ist es immer 100.', tab(['groß', 'klein'], ['1 km²', '100 ha'], ['1 ha', '100 a'], ['1 a', '100 m²'], ['1 m²', '100 dm²'], ['1 dm²', '100 cm²'], ['1 cm²', '100 mm²'])],
      ['Eine Stufe hinunter wird die Einheit kleiner. Du brauchst 100-mal so viele: 4 dm² = 400 cm².', big(['4 · 100 = 400', '4 dm² = 400 cm²'])],
      ['Eine Stufe hinauf wird die Einheit größer. Du teilst durch 100: 700 cm² = 7 dm².', big(['700 : 100 = 7', '700 cm² = 7 dm²'])],
      ['Ar und Hektar misst man bei Feldern: 1 a ist ein Quadrat mit 10 m Seitenlänge, 1 ha eins mit 100 m.', tab(['Einheit', 'Quadrat mit'], ['1 a', '10 m Seite'], ['1 ha', '100 m Seite'], ['1 km²', '1 km Seite'])]
    ],
    gen: [
      (s, r) => {
        const paare = [['m²', 'dm²'], ['dm²', 'cm²'], ['cm²', 'mm²']], satz10 = 'Bei Längen sind es 10. Ein Quadrat hat aber 10 Reihen mit je 10 Kästchen.';
        if (s === 1) { const [g, k] = aus(r, paare), n = z(r, 2, 12); return zahl(`Wie viele ${k} sind ${n} ${g}?`, n * 100, k, `Wie viele ${k} passen in 1 ${g}? Denk an 10 Reihen mit je 10.`, `In 1 ${g} passen 10 Reihen mit je 10 ${k}. Das sind 100. ${n} ${g} sind ${n}-mal so viel: ${n} · 100 = ${tsd(n * 100)} ${k}.`, big(`${n} ${g} = ? ${k}`), { fallen: [[n * 10, 'einheit', satz10], [n * 1000, 'stelle', 'Da ist eine Null zu viel. Wie viel ist 10 mal 10?'], [n, 'einheit', 'Die Zahl ändert sich, wenn die Einheit kleiner wird.']] }); }
        if (s === 2) { const [g, k] = aus(r, [...paare, ['ha', 'a'], ['a', 'm²']]), n = z(r, 2, 60); return zahl(`Wie viele ${g} sind ${tsd(n * 100)} ${k}?`, n, g, `100 ${k} sind zusammen 1 ${g}.`, (w => `Die Einheit wird größer, also brauchst du weniger davon. Je 100 ${w(k)} ergeben 1 ${w(g)}: ${tsd(n * 100)} : 100 = ${n} ${w(g)}.`)(u => ({ a: 'Ar', ha: 'Hektar' })[u] || u), big(`${tsd(n * 100)} ${k} = ? ${g}`), { fallen: [[n * 10, 'einheit', 'Du hast durch 10 geteilt. Das passt bei Längen. Wie ist es bei Flächen?'], [n * 10000, 'operation', 'Die neue Einheit ist größer. Brauchst du dann mehr oder weniger davon?'], [n / 10, 'stelle', 'Da ist eine Null zu viel weg. Wie viel ist 10 mal 10?']] }); }
        const [g, mitte, k] = aus(r, [['m²', 'dm²', 'cm²'], ['ha', 'a', 'm²'], ['dm²', 'cm²', 'mm²'], ['km²', 'ha', 'a']]), n = z(r, 2, 15);
        return zahl(`Wie viele ${k} sind ${n} ${g}?`, n * 10000, k, `Geh in zwei Schritten: erst in ${mitte}, dann in ${k}. Jeder Schritt ist mal 100.`, (w => `In jede Einheit passen 10 Reihen mit je 10 der nächstkleineren, also 100. Erst in ${w(mitte)}: ${n} · 100 = ${tsd(n * 100)} ${w(mitte)}. Dann in ${w(k)}: ${tsd(n * 100)} · 100 = ${tsd(n * 10000)} ${w(k)}.`)(u => ({ a: 'Ar', ha: 'Hektar' })[u] || u), big([`${n} ${g}`, `= ? ${mitte}`, `= ? ${k}`]), { fallen: [[n * 100, 'schritt', `So viele ${mitte} sind es. Bis ${k} fehlt noch ein Schritt.`], [n * 1000, 'stelle', 'Bei jedem Schritt kommen zwei Nullen dazu. Zähle sie nach.'], [n * 20 * 10, 'operation', 'Du hast mal 200 gerechnet. Es ist aber erst mal 100 und dann noch einmal mal 100.'], [n * 10, 'einheit', satz10]], schritte: [[`Wie viele ${mitte} sind ${n} ${g}?`, n * 100], [`Und wie viele ${k} sind das?`, n * 10000]] });
      },
      (s, r) => {
        const [q, ok, f] = aus(r, [
          [['Eine Briefmarke ist etwa 6 … groß.', 'cm²', [['dm²', '6 dm² sind fast so groß wie ein Schulheft.'], ['m²', '6 m² sind so groß wie ein kleines Zimmer.']]], ['Ein Kinderzimmer ist etwa 14 … groß.', 'm²', [['dm²', '14 dm² sind etwa zwei Hefte. Darauf kannst du kaum stehen.'], ['km²', '14 km² sind so groß wie eine kleine Stadt.']]], ['Ein Handybildschirm ist etwa 1 … groß.', 'dm²', [['mm²', '1 mm² ist kleiner als ein Stecknadelkopf.'], ['m²', '1 m² ist so groß wie ein Tisch.']]]],
          [['Ein Fußballfeld ist etwa 7 000 … groß.', 'm²', [['cm²', '7 000 cm² sind weniger als 1 m².'], ['km²', '7 000 km² sind mehr als zweimal das Saarland.']]], ['Ein Schulheft ist etwa 6 … groß.', 'dm²', [['mm²', '6 mm² sind so groß wie ein kleiner Punkt.'], ['m²', '6 m² sind so groß wie ein kleines Zimmer.']]], ['Eine Wohnung ist etwa 80 … groß.', 'm²', [['dm²', '80 dm² sind weniger als 1 m².'], ['ha', '80 ha sind mehr als hundert Fußballfelder.']]]],
          [['Niedersachsen ist etwa 47 700 … groß.', 'km²', [['m²', '47 700 m² sind ungefähr sieben Fußballfelder.'], ['ha', '47 700 ha sind 477 km². Das ist eher eine große Stadt.']]], ['Ein Acker ist etwa 3 … groß.', 'ha', [['m²', 'Auf 3 m² passt gerade ein Bett.'], ['dm²', '3 dm² sind kleiner als ein Schulheft.']]], ['Ein Kleingarten ist etwa 3 … groß.', 'a', [['cm²', '3 cm² sind so groß wie eine Münze.'], ['km²', '3 km² sind über 400 Fußballfelder.']]]]
        ][s - 1]);
        return wahl(r, `${q} Welche Einheit passt?`, ok, f.map(([e, satz]) => [e, 'einheit', satz]), 'Stell dir vor, wie groß ein einziges Quadrat dieser Einheit ist.', `${{ 'cm²': '1 cm² ist etwa so groß wie ein Fingernagel.', 'dm²': '1 dm² ist etwa so groß wie eine Handfläche.', 'm²': '1 m² ist etwa so groß wie ein Tisch.', a: '1 Ar ist ein Quadrat mit 10 m Seite.', ha: '1 Hektar ist etwa so groß wie ein Sportplatz.', 'km²': '1 km² ist ein Quadrat mit 1 km Seite.' }[ok]} ${(m => `${m[2] === '1' ? 'So groß ist auch' : `Davon ${m[2]}: So groß ist`} ${m[1].replace(/^Ein/, 'ein')}.`)(q.match(/^(.+) ist etwa ([\d ]+) … groß\.$/))} ${f[0][1]}`, tab(['Einheit', 'so groß wie'], ['1 cm²', 'Fingernagel'], ['1 dm²', 'Handfläche'], ['1 m²', 'Tisch'], ['1 ha', 'Sportplatz']));
      },
      (s, r) => {
        const [g, k] = aus(r, [['m²', 'dm²'], ['dm²', 'cm²'], ['cm²', 'mm²']]), a = z(r, 2, 9), b = s === 1 ? 10 * z(r, 1, 9) : s === 2 ? z(r, 11, 98) : z(r, 2, 9), x = a * 100 + b;
        return zahl(`Wie viele ${k} sind ${a} ${g} und ${b} ${k} zusammen?`, x, k, `Wandle zuerst die ${a} ${g} in ${k} um.`, `Addieren geht nur mit gleicher Einheit. Wandle um: ${a} ${g} = ${a} · 100 = ${a * 100} ${k}. Dann zusammen: ${a * 100} + ${b} = ${x} ${k}.`, { k: 'model', total: `? ${k}`, parts: [`${a} ${g}`, `${b} ${k}`] }, { fallen: [[a * 10 + b, 'einheit', 'Bei Längen sind es 10. Ein Quadrat hat aber 10 Reihen mit je 10 Kästchen.'], [a + b, 'einheit', 'Die Einheiten sind verschieden. Bring zuerst beide auf dieselbe.'], [+`${a}${b}`, 'stelle', 'Du hast die Zahlen hintereinander geschrieben. Wandle zuerst um.'], [a * 100 * b, 'operation', '„Zusammen“ heißt hier plus.']], schritte: [[`Wie viele ${k} sind ${a} ${g}?`, a * 100], [`Zähle ${b} ${k} dazu.`, x]] });
      }
    ]
  });
  Fertig('flaeche.umkehr', {
    merk: 'Fläche bekannt: durch die bekannte Seite teilen. Umfang bekannt: erst halbieren, dann abziehen.',
    clip: [
      ['Fläche und eine Seite sind bekannt. Wie lang ist die andere?', recht(8, 5, '8 cm', '?', '40 cm²')],
      ['Fläche ist Länge mal Breite. Hier: 8 mal Breite ergibt 40.', big('8 · ? = 40')],
      ['Welche Rechnung findet die Breite?', recht(8, 5, '8 cm', '?', '40 cm²'), { frage: ['40 : 8', '40 − 8'], ok: 0 }],
      ['Teilen macht Malnehmen rückgängig: 40 : 8 = 5. Die Breite ist 5 cm.', recht(8, 5, '8 cm', '5 cm', '40 cm²')],
      ['Neue Aufgabe: Der Umfang ist 26 cm, eine Seite wieder 8 cm.', recht(8, 5, '8 cm', '?', 'Umfang 26 cm')],
      ['Länge und Breite zusammen sind der halbe Umfang: 26 : 2 = 13.', big(['26 : 2 = 13', '8 + ? = 13'])],
      ['In der 13 steckt die Länge 8. Für die Breite bleiben 13 − 8 = 5 cm.', recht(8, 5, '8 cm', '5 cm', 'Umfang 26 cm')]
    ],
    zeig: [
      ['Ein Rechteck hat den Umfang 30 cm und ist 9 cm lang. Wie breit ist es?', recht(9, 6, '9 cm', '?', 'Umfang 30 cm')],
      ['Im Umfang stecken Länge und Breite je zweimal. Zusammen sind sie also 30 : 2 = 15 cm lang.', { k: 'model', total: '30 cm', parts: ['15 cm', '15 cm'] }],
      ['Von den 15 cm gehören 9 cm zur Länge. Für die Breite bleiben 15 − 9 = 6.', { k: 'model', total: '15 cm', parts: ['9 cm', '6 cm'] }],
      ['Es ist 6 cm breit. Probe: 9 + 6 + 9 + 6 = 30.', recht(9, 6, '9 cm', '6 cm', 'Umfang 30 cm')]
    ],
    anders: [
      ['Du legst mit 30 cm Schnur ein Rechteck. Zwei Seiten sollen je 9 cm lang sein.', { k: 'model', total: '30 cm Schnur', parts: ['9', '?', '9', '?'] }],
      ['Für die zwei langen Seiten gehen 9 + 9 = 18 cm weg. Übrig sind 30 − 18 = 12 cm.', { k: 'model', total: '30 cm', parts: ['18', '12'] }],
      ['Die 12 cm reichen für zwei gleiche Seiten. Jede ist 12 : 2 = 6 cm lang.', { k: 'model', total: '12 cm', parts: ['6', '6'] }]
    ],
    gen: [
      (s, r) => {
        const a = [z(r, 4, 9), z(r, 6, 12), z(r, 12, 25)][s - 1], e = aus(r, ['cm', 'm']); let b; do b = [z(r, 2, 9), z(r, 6, 19), z(r, 11, 30)][s - 1]; while (b === a); const A = a * b;
        return zahl(`Ein Rechteck hat ${A} ${e}² Fläche. Eine Seite ist ${a} ${e} lang. Wie lang ist die andere?`, b, e, `${a} mal welche Zahl ergibt ${A}?`, `Fläche ist Länge mal Breite. ${a} mal die gesuchte Seite ergibt also ${A}. Teilen macht das Malnehmen rückgängig: ${A} : ${a} = ${b}. Die andere Seite ist ${b} ${e} lang.`, recht(8, 4, `${a} ${e}`, '?', `${A} ${e}²`), { fallen: [[A - a, 'operation', 'Fläche entsteht durch Malnehmen. Zurück geht es also nicht mit Minus.'], [A * a, 'operation', 'Das ist viel zu groß. Mach die Probe mit deiner Zahl.'], ...(A % 2 ? [] : [[Math.abs(A / 2 - a), 'begriff', 'So rechnest du mit dem Umfang. Hier ist die Fläche gegeben.']]), [b + 1, 'rechnen', `Mach die Probe: ${a} · ${b + 1} ist ${a * (b + 1)}.`]] });
      },
      (s, r) => {
        const a = [z(r, 4, 9), z(r, 8, 25), z(r, 24, 75)][s - 1], b = [z(r, 2, 8), z(r, 5, 19), z(r, 11, 58)][s - 1], y = a === b ? b + 1 : b, U = 2 * (a + y), e = aus(r, ['cm', 'm']);
        return zahl(`Ein Rechteck hat den Umfang ${U} ${e}. Eine Seite ist ${a} ${e} lang. Wie lang ist die andere?`, y, e, 'Eine lange und eine kurze Seite sind zusammen der halbe Umfang.', `Im Umfang steckt jede Seite zweimal. Die Hälfte ist also eine bekannte plus eine gesuchte Seite: ${U} : 2 = ${a + y}. Zieh die bekannte ab: ${a + y} − ${a} = ${y} ${e}.`, recht(8, 4, `${a} ${e}`, '?', `Umfang ${U} ${e}`), { fallen: [[U - a, 'schritt', 'Du hast eine Seite abgezogen. Ein Rechteck hat vier.'], [U - 2 * a, 'schritt', 'So lang sind beide gesuchten Seiten zusammen. Du brauchst eine davon.'], [a + y, 'schritt', 'Das ist der halbe Umfang. Darin steckt die bekannte Seite noch mit drin.'], ...(U % a ? [] : [[U / a, 'begriff', 'So rechnest du mit der Fläche. Hier ist der Umfang gegeben.']])], schritte: [['Wie groß ist der halbe Umfang?', a + y], [`Zieh die bekannte Seite ab. Wie lang ist die andere?`, y]] });
      },
      (s, r) => {
        const e = aus(r, ['cm', 'm']);
        if (s === 1) { const a = z(r, 2, 10); return zahl(`Ein Quadrat hat ${a * a} ${e}² Fläche. Wie lang ist eine Seite?`, a, e, `Welche Zahl ergibt mit sich selbst malgenommen ${a * a}?`, `Beim Quadrat sind alle Seiten gleich lang. Gesucht ist die Zahl, die mal sich selbst ${a * a} ergibt. Das ist ${a}, denn ${a} · ${a} = ${a * a}. Eine Seite ist ${a} ${e} lang.`, recht(5, 5, '?', '?', `${a * a} ${e}²`), { fallen: [[a * a / 4, 'begriff', 'Durch 4 teilst du beim Umfang. Hier ist die Fläche gegeben.'], [a * a / 2, 'regel', 'Die Hälfte hilft hier nicht. Welche Zahl mal sich selbst passt?']].filter(f => Number.isInteger(f[0] * 2)).concat([[a + 1, 'rechnen', `Mach die Probe: ${a + 1} · ${a + 1} ist ${(a + 1) ** 2}.`]]) }); }
        if (s === 2) { const a = z(r, 3, 15), U = 4 * a; return zahl(`Ein Quadrat hat den Umfang ${U} ${e}. Wie groß ist sein Flächeninhalt?`, a * a, `${e}²`, 'Finde zuerst heraus, wie lang eine Seite ist.', `Zuerst die Seite: Ein Quadrat hat vier gleich lange Seiten, also ${U} : 4 = ${a}. Dann die Fläche: Seite mal Seite, ${a} · ${a} = ${a * a} ${e}².`, recht(5, 5, '?', '?', `Umfang ${U} ${e}`), { fallen: [[a, 'schritt', 'So lang ist eine Seite. Jetzt fehlt noch der Flächeninhalt.'], [U * U, 'begriff', 'Du hast den ganzen Umfang mit sich malgenommen. Gebraucht wird eine Seite.'], [4 * a * a, 'regel', 'Eine Seite ist ein Viertel vom Umfang, nicht die Hälfte.']], schritte: [['Vier gleiche Seiten: Wie lang ist eine?', a], ['Wie groß ist die Fläche?', a * a]] }); }
        const a = z(r, 6, 15), b0 = z(r, 4, 12), b = b0 === a ? b0 + 1 : b0, A = a * b, U = 2 * (a + b);
        return zahl(`Ein Rechteck hat ${A} ${e}² Fläche. Eine Seite ist ${a} ${e} lang. Wie groß ist sein Umfang?`, U, e, 'Finde zuerst die andere Seite.', `Zuerst die andere Seite: Fläche ist Länge mal Breite, also ${A} : ${a} = ${b}. Dann einmal außen herum: 2 · (${a} + ${b}) = ${U} ${e}.`, recht(8, 4, `${a} ${e}`, '?', `${A} ${e}²`), { fallen: [[b, 'schritt', 'So lang ist die andere Seite. Jetzt fehlt noch der Umfang.'], [a + b, 'schritt', 'Das sind zwei Seiten. Ein Rechteck hat vier.'], [2 * (A + a), 'begriff', 'Du hast die Fläche wie eine Seite benutzt. Finde zuerst die zweite Seite.']], schritte: [['Wie lang ist die andere Seite?', b], ['Wie groß ist der Umfang?', U]] });
      }
    ]
  });
  /** Winkelform, die Lücke oben rechts ist farbig ergänzt */
  const voll = (W, H, w, h, e) => { const p = ecke(W, H, w, h, e); return { ...p, label: 'Winkelform, zum Rechteck ergänzt', poly: [...p.poly, [[[2 + W - w, 1 + H - h], [2 + W, 1 + H - h], [2 + W, 1 + H], [2 + W - w, 1 + H]], 'pink']] }; };
  /** Winkelform, quer in zwei Rechtecke zerschnitten. Die neuen Längen stehen als Rechnung am Rand. */
  const zwei = (W, H, w, h, e) => ({ k: 'figur', nogrid: true, label: 'Winkelform aus zwei Rechtecken', poly: [[[[3, 1], [3 + W, 1], [3 + W, 1 + H - h], [3, 1 + H - h]], 'green'], [[[3, 1 + H - h], [3 + W - w, 1 + H - h], [3 + W - w, 1 + H], [3, 1 + H]], 'gelb']], lab: [[3 + W / 2, .4, `${W} ${e}`], [1.3, 1 + (H - h) / 2, `${H} − ${h} = ${H - h} ${e}`], [3 + (W - w) / 2, 1.5 + H, `${W} − ${w} = ${W - w} ${e}`], [3.7 + W - w, 1 + H - h / 2, `${h} ${e}`], [3 + W / 2, 1 + (H - h) / 2, `${W * (H - h)} ${e}²`], [3 + (W - w) / 2, 1 + H - h / 2, `${(W - w) * h} ${e}²`]] });
  Fertig('flaeche.zusammen', {
    merk: 'Ergänze zum Rechteck und zieh die Lücke ab. Oder zerschneide in Rechtecke und addiere.',
    clip: [
      ['Kein Rechteck. Wie groß ist die Fläche trotzdem?', ecke(7, 5, 3, 2, 'm')],
      ['Füll die Lücke oben rechts auf. So entsteht ein großes Rechteck.', voll(7, 5, 3, 2, 'm')],
      ['Es ist 7 m lang und 5 m breit: 7 · 5 = 35 m². Das ist zu viel.', big('7 · 5 = 35')],
      ['Die Lücke ist 3 m lang und 2 m breit, also 6 m². Was machst du mit ihr?', voll(7, 5, 3, 2, 'm'), { frage: ['35 + 6', '35 − 6'], ok: 1 }],
      ['Abziehen. Die Lücke gehört nicht zur Figur: 35 − 6 = 29 m².', big(['7 · 5 = 35', '3 · 2 = 6', '35 − 6 = [29]'])],
      ['Zweiter Weg: zerschneiden. Unten 7 · 3 = 21, oben 4 · 2 = 8.', zwei(7, 5, 3, 2, 'm')],
      ['Zusammen 21 + 8 = 29 m². Beide Wege liefern dasselbe.', big(['35 − 6 = 29', '21 + 8 = 29'])]
    ],
    zeig: [
      ['Wie groß ist diese Fläche? Sie ist kein Rechteck. Wir ergänzen sie zu einem.', ecke(8, 5, 3, 2, 'm')],
      ['Mit der Lücke oben rechts ist es ein großes Rechteck: 8 · 5 = 40 m².', voll(8, 5, 3, 2, 'm')],
      ['Die Lücke ist 3 m lang und 2 m breit: 3 · 2 = 6 m².', big('3 · 2 = 6')],
      ['Die Lücke gehört nicht zur Figur. Zieh sie ab: 40 − 6 = 34 m².', big('40 − 6 = 34')]
    ],
    anders: [
      ['Zerschneide die Figur in zwei Rechtecke. Quer: Unten ist die Höhe 5 − 2 = 3, also 8 · 3 = 24.', ecke(8, 5, 3, 2, 'm', 1, [[[0, 3], [5, 3]]])],
      ['Oben ist die Länge 8 − 3 = 5, also 5 · 2 = 10. Zusammen 24 + 10 = 34 m².', big(['8 · 3 = 24', '5 · 2 = 10', '24 + 10 = 34'])],
      ['Oder senkrecht: Links 5 · 5 = 25. Rechts ist die Höhe 5 − 2 = 3, also 3 · 3 = 9.', ecke(8, 5, 3, 2, 'm', 1, [[[5, 0], [5, 3]]])],
      ['25 + 9 = 34 m². Jeder Schnitt führt zum selben Ergebnis.', big(['24 + 10 = 34', '25 + 9 = 34'])]
    ],
    gen: [
      (s, r) => {
        const W = z(r, 5, 5 + s), H = z(r, 3 + (s > 1), 5), w = z(r, 2, W - 2), h = z(r, 1 + (s > 1), H - 1 - (s > 1)), f = s === 3 ? z(r, 2, 4) : 1, G = W * H * f * f, L = w * h * f * f, x = G - L, e = s === 1 ? 'cm' : 'm', [Wf, Hf, wf, hf] = [W, H, w, h].map(v => v * f);
        return zahl(s === 1 ? 'Ein Kästchen ist 1 cm² groß. Wie groß ist der Flächeninhalt der Figur?' : 'Wie groß ist der Flächeninhalt dieser Figur?', x, `${e}²`, 'Stell dir das große Rechteck vor. Wie viel fehlt oben rechts?', `Ergänze zum großen Rechteck: ${Wf} · ${Hf} = ${G}. Das ist zu viel, denn die Lücke oben rechts gehört nicht zur Figur: ${wf} · ${hf} = ${L}. Zieh sie ab: ${G} − ${L} = ${x} ${e}².`, s === 1 ? kasten([[0, 0], [W, 0], [W, H - h], [W - w, H - h], [W - w, H], [0, H]]) : ecke(W, H, w, h, e, f),
          { fallen: [[G, 'schritt', 'Das ist das große Rechteck. Oben rechts fehlt aber ein Stück.'], [2 * (Wf + Hf), 'begriff', 'Das ist der Umfang. Gefragt ist, was hineinpasst.'], [Wf * (Hf - hf) + (Wf - wf) * Hf, 'regel', 'Ein Stück hast du doppelt gezählt. Zeichne den Schnitt genau ein.'], [G + L, 'operation', 'Die Ecke oben rechts gehört nicht zur Figur. Wird es mehr oder weniger?'], [Wf * (Hf - hf), 'schritt', 'Das ist der untere Teil. Der obere fehlt noch.']], schritte: [['Wie groß wäre das ganze große Rechteck?', G], ['Wie groß ist die Lücke oben rechts?', L], ['Zieh die Lücke ab. Wie groß ist die Figur?', x]] });
      },
      (s, r) => {
        const a = [z(r, 6, 9), z(r, 10, 14), z(r, 14, 24)][s - 1], b = [z(r, 4, 5), z(r, 6, 9), z(r, 9, 13)][s - 1], c = z(r, 2, [3, 5, 8][s - 1]), d0 = z(r, 1, [2, 4, 6][s - 1]), d = d0 === c ? d0 + 1 : d0, [q, aussen, innen] = aus(r, [['Auf einer Wiese liegt ein Teich. Wie groß ist die Wiese ohne den Teich?', 'green', 'blau'], ['Auf einem Spielplatz liegt eine Sandgrube. Wie groß ist der Spielplatz ohne die Sandgrube?', 'green', 'gelb'], ['Auf einem Hof liegt ein Beet. Wie groß ist der Hof ohne das Beet?', 'gelb', 'green']]), G = a * b, L = c * d, f = 8 / a, H = b * f, cw = Math.max(1.4, c * f), dh = Math.max(1, d * f), ix = 5.5 - cw / 2, iy = .7 + (H - dh) / 2, box = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]].map(p => p.map(v => rund(v, 2)));
        return zahl(q, G - L, 'm²', 'Rechne zuerst alles zusammen aus. Was gehört nicht dazu?', `Rechne zuerst die ganze Fläche aus: ${a} · ${b} = ${G}. ${{ blau: 'Der Teich', gelb: 'Die Sandgrube', green: 'Das Beet' }[innen]} gehört nicht dazu: ${c} · ${d} = ${L}. Zieh ${{ blau: 'ihn', gelb: 'sie', green: 'es' }[innen]} ab: ${G} − ${L} = ${G - L} m².`, { k: 'figur', nogrid: true, label: 'Rechteck mit einem kleineren Rechteck darin', poly: [[box(2, 1, 8, H), aussen], [box(ix, iy, cw, dh), innen]], lab: [[6, .4, `${a} m`], [1, rund(1 + H / 2, 2), `${b} m`], [5.5, rund(iy + dh + .45, 2), `${c} m`], [rund(ix + cw + .85, 2), rund(iy + dh / 2, 2), `${d} m`]] },
          { fallen: [[G, 'schritt', 'Das ist alles zusammen. Das kleine Rechteck gehört nicht dazu.'], [G + L, 'operation', 'Das kleine Rechteck liegt innen. Wird es dadurch mehr oder weniger?'], [L, 'ablesen', 'Das ist das kleine Rechteck innen. Gefragt ist das Drumherum.'], [(a - c) * (b - d), 'regel', 'Zieh nicht die Seiten voneinander ab. Rechne beide Flächen einzeln aus.']], schritte: [['Wie groß ist das große Rechteck?', G], ['Wie groß ist das kleine Rechteck?', L], ['Wie viel bleibt übrig?', G - L]] });
      }
    ]
  });

  // ---------- Körper und Rauminhalt ----------
  const K = (s, x) => ({ k: 'solid', s, ...x }), QU = (a, h, t, x) => K('quader', { a, b: h, ...x, c: t });
  /** Farbe setzen. Beim Quader heißt c Tiefe, er bleibt darum blau. */
  const malen = (p, c) => p.s === 'quader' ? p : { ...p, c };
  const FARBEN = ['blau', 'gelb', 'pink', 'green'];
  // Alle Körper mit Bild, Artikel, Namen und dem Merkmal, das man sieht
  const KOERPER = {
    wuerfel: { p: { s: 'quader', a: 2, b: 2, c: 2 }, n: 'Würfel', m: 'Alle Kanten sind gleich lang.' }, quader: { p: { s: 'quader', a: 4, b: 2, c: 2 }, n: 'Quader', m: 'Er hat sechs Rechtecke.' }, saeule: { p: { s: 'dreiecksprisma' }, n: 'Dreiecks\u00adprisma', m: 'Es hat unten und oben ein Dreieck.' }, sechs: { p: { s: 'prisma6' }, n: 'Sechseck\u00adprisma', m: 'Es hat unten und oben ein Sechseck.' },
    pyramide: { p: { s: 'pyramide' }, n: 'Pyramide', m: 'Sie hat eine Spitze und einen eckigen Boden.' }, kegel: { p: { s: 'kegel' }, n: 'Kegel', m: 'Er hat eine Spitze und unten einen Kreis.' }, zylinder: { p: { s: 'zylinder' }, n: 'Zylinder', m: 'Er hat unten und oben einen Kreis.' }, kugel: { p: { s: 'kugel' }, n: 'Kugel', m: 'Sie ist überall rund, ohne Kante.' }
  };
  Fertig('koerper.formen', {
    merk: 'Schau auf zwei Dinge: Gibt es eine Spitze? Und wie sieht der Boden aus?',
    clip: [
      ['Welcher Körper ist das? Zwei Fragen helfen dir.', K('kegel', { c: 'gelb' })],
      ['Hat er eine Spitze? Und ist der Boden rund oder eckig?', { k: 'solid', list: [{ s: 'kegel', c: 'gelb' }, { s: 'pyramide', c: 'pink' }] }],
      ['Spitze und runder Boden: Kegel. Spitze und eckiger Boden: Pyramide.', { k: 'solid', list: [{ s: 'kegel', cap: 'Kegel', c: 'gelb' }, { s: 'pyramide', cap: 'Pyramide', c: 'pink' }] }],
      ['Keine Spitze, Boden und Deckel gleich. Rund: Zylinder. Eckig: Prisma.', { k: 'solid', list: [{ s: 'zylinder', cap: 'Zylinder', c: 'green' }, { s: 'prisma6', cap: 'Prisma', c: 'gelb' }] }],
      ['Keine Spitze, unten und oben ein Dreieck. Wie heißt er?', K('dreiecksprisma'), { frage: ['Pyramide', 'Prisma'], ok: 1 }],
      ['Prisma. Eine Pyramide hätte oben eine Spitze.', { k: 'solid', list: [{ s: 'dreiecksprisma', cap: 'Prisma' }, { s: 'pyramide', cap: 'Pyramide', c: 'pink' }] }],
      ['Quader: sechs Rechtecke. Würfel: sechs Quadrate. Kugel: überall rund.', { k: 'solid', list: [{ s: 'quader', a: 4, b: 2, c: 2, cap: 'Quader' }, { s: 'quader', a: 2, b: 2, c: 2, cap: 'Würfel' }, { s: 'kugel', cap: 'Kugel', c: 'pink' }] }]
    ],
    zeig: [
      ['Welcher Körper ist das? Wir stellen zwei Fragen.', K('pyramide', { c: 'pink' })],
      ['Hat er eine Spitze? Ja. Also ist es ein Kegel oder eine Pyramide.', { k: 'solid', list: [{ s: 'kegel', cap: 'Kegel?', c: 'gelb' }, { s: 'pyramide', cap: 'Pyramide?', c: 'pink' }] }],
      ['Wie sieht der Boden aus? Er ist eckig, ein Viereck. Ein Kegel hätte unten einen Kreis.', { k: 'figur', nogrid: true, label: 'Viereck', poly: [[[[1, 1], [5, 1], [5, 5], [1, 5]], 'pink']] }],
      ['Es ist eine Pyramide. Zur Probe die Flächen: unten 1 Viereck, außen herum 4 Dreiecke.', { k: 'solid', list: [{ s: 'pyramide', cap: 'Pyramide', c: 'pink' }] }]
    ],
    anders: [
      ['Viele Körper kennst du aus dem Alltag. Die Dose ist ein Zylinder, die Eistüte ein Kegel.', { k: 'solid', list: [{ s: 'zylinder', cap: 'Dose', c: 'green' }, { s: 'kegel', cap: 'Eistüte', c: 'gelb' }] }],
      ['Der Schuhkarton ist ein Quader, der Spielwürfel ein Würfel, der Ball eine Kugel.', { k: 'solid', list: [{ s: 'quader', a: 4, b: 2, c: 2, cap: 'Karton' }, { s: 'quader', a: 2, b: 2, c: 2, cap: 'Spielwürfel' }, { s: 'kugel', cap: 'Ball', c: 'pink' }] }],
      ['Leg ein Dreiecksprisma auf die Seite: So sieht ein Zelt aus. Die Pyramiden in Ägypten heißen wie ihr Körper.', { k: 'solid', list: [{ s: 'dreiecksprisma', cap: 'Prisma' }, { s: 'pyramide', cap: 'Pyramide', c: 'gelb' }] }],
      ['Unsicher? Stell den Körper in Gedanken in Sand. Der Abdruck zeigt dir, wie der Boden aussieht.', big(['Abdruck rund?', 'Abdruck eckig?'])]
    ],
    gen: [
      (s, r) => {
        const V = {
          wuerfel: [['pyramide', 'Eine Pyramide hat eine Spitze. Findest du hier eine?'], ['zylinder', 'Ein Zylinder hat zwei Kreise. Hier ist nichts rund.']], quader: [['wuerfel', 'Beim Würfel sind alle Kanten gleich lang. Vergleiche sie hier.'], ['pyramide', 'Eine Pyramide hat eine Spitze. Findest du hier eine?']], kugel: [['kegel', 'Ein Kegel hat eine Spitze und unten einen Kreis.'], ['zylinder', 'Ein Zylinder hat zwei Kreise, auf denen er stehen kann.']], zylinder: [['kegel', 'Ein Kegel hat eine Spitze. Findest du hier eine?'], ['kugel', 'Eine Kugel hat keine Kante. Hier siehst du zwei Kreise als Rand.']],
          kegel: [['pyramide', 'Eine Pyramide hat unten Ecken. Schau dir den Boden an.'], ['zylinder', 'Ein Zylinder hat oben noch einen Kreis. Und hier?']], pyramide: [['kegel', 'Ein Kegel hat unten einen Kreis. Schau dir den Boden an.'], ['saeule', 'Ein Prisma hat keine Spitze. Es ist oben so breit wie unten.']], saeule: [['pyramide', 'Eine Pyramide läuft oben spitz zu. Hier ist oben noch eine ganze Fläche.'], ['quader', 'Beim Quader sind alle Flächen Rechtecke. Schau dir Boden und Deckel an.']], sechs: [['saeule', 'Zähle die Ecken am Boden. Sind es drei?'], ['zylinder', 'Ein Zylinder ist rund. Hier spürst du Kanten.']]
        }, id = aus(r, [['wuerfel', 'quader', 'kugel', 'zylinder', 'pyramide'], ['kegel', 'pyramide', 'zylinder', 'quader', 'saeule'], ['saeule', 'sechs', 'kegel', 'pyramide']][s - 1]);
        return wahl(r, 'Wie heißt dieser Körper?', KOERPER[id].n, V[id].map(([k, satz]) => [KOERPER[k].n, 'begriff', satz]), 'Dreh ihn. Hat er eine Spitze? Wie sieht der Boden aus?', `${{ wuerfel: 'Keine Spitze, nichts ist rund. Alle sechs Flächen sind Quadrate, alle Kanten gleich lang.', quader: 'Keine Spitze, nichts ist rund. Er hat sechs Rechtecke, und die Kanten sind nicht alle gleich lang.', kugel: 'Sie ist überall rund, ohne Spitze und ohne Kante.', zylinder: 'Keine Spitze. Boden und Deckel sind gleich, beides Kreise.', kegel: 'Er hat eine Spitze. Der Boden ist rund, ein Kreis. Bei der Pyramide wäre er eckig.', pyramide: 'Sie hat eine Spitze. Der Boden ist eckig. Beim Kegel wäre er ein Kreis.', saeule: 'Keine Spitze. Boden und Deckel sind gleich, beides Dreiecke.', sechs: 'Keine Spitze. Boden und Deckel sind gleich, beides Sechsecke.' }[id]} Das ist ${id === 'pyramide' || id === 'kugel' ? 'eine' : 'ein'} ${KOERPER[id].n}.`, { k: 'solid', ...malen(KOERPER[id].p, aus(r, FARBEN)) });
      },
      (s, r) => {
        const [q, id, falsch, warum] = aus(r, [
          [['Welcher Körper hat ungefähr die Form einer Konservendose?', 'zylinder', ['kegel', 'quader'], 'Eine Dose steht auf einem Kreis und hat oben auch einen Kreis. Eine Spitze hat sie nicht. So ist der Zylinder gebaut.'], ['Welcher Körper hat ungefähr die Form eines Schuhkartons?', 'quader', ['zylinder', 'pyramide'], 'Ein Schuhkarton hat sechs Rechtecke als Flächen und keine Spitze. So ist der Quader gebaut.'], ['Welcher Körper hat ungefähr die Form einer Eistüte?', 'kegel', ['pyramide', 'zylinder'], 'Eine Eistüte ist an einem Ende rund und läuft am anderen spitz zu. So ist der Kegel gebaut. Die Pyramide hat einen eckigen Boden.'], ['Welcher Körper kann in jede Richtung rollen?', 'kugel', ['zylinder', 'kegel'], 'Die Kugel ist überall rund, ohne Kante. Darum rollt sie in jede Richtung. Zylinder und Kegel haben flache Flächen, auf denen sie liegen bleiben.']],
          [['Ich habe eine Spitze und unten einen Kreis. Wer bin ich?', 'kegel', ['pyramide', 'zylinder'], 'Eine Spitze haben Kegel und Pyramide. Der Boden ist ein Kreis, also rund. Das passt nur zum Kegel.'], ['Ich habe eine Spitze und unten ein Viereck. Wer bin ich?', 'pyramide', ['kegel', 'saeule'], 'Eine Spitze haben Kegel und Pyramide. Der Boden ist ein Viereck, also eckig. Das passt nur zur Pyramide.'], ['Ich habe zwei Kreise und keine Spitze. Wer bin ich?', 'zylinder', ['kegel', 'kugel'], 'Keine Spitze, und Boden und Deckel sind zwei Kreise: Das ist der Zylinder. Der Kegel hat nur einen Kreis, die Kugel keinen.'], ['Ich bestehe aus sechs gleichen Quadraten. Wer bin ich?', 'wuerfel', ['quader', 'pyramide'], 'Sechs Flächen haben Würfel und Quader. Nur beim Würfel sind alle sechs gleiche Quadrate.']],
          [['Ich habe zwei Dreiecke und drei Rechtecke. Wer bin ich?', 'saeule', ['pyramide', 'quader'], 'Die zwei Dreiecke sind Boden und Deckel. An jeder der drei Seiten vom Dreieck steht ein Rechteck. Das ist das Dreiecksprisma.'], ['Ich habe vier Dreiecke und ein Viereck. Wer bin ich?', 'pyramide', ['saeule', 'kegel'], 'Das Viereck ist der Boden. An jeder seiner vier Seiten steht ein Dreieck, und alle treffen sich in der Spitze. Das ist die Pyramide.'], ['Ich habe zwei Sechsecke und sechs Rechtecke. Wer bin ich?', 'sechs', ['quader', 'saeule'], 'Die zwei Sechsecke sind Boden und Deckel. An jeder der sechs Seiten vom Sechseck steht ein Rechteck. Das ist das Sechseckprisma.'], ['Ich habe genau eine Kante, und die ist rund. Wer bin ich?', 'kegel', ['zylinder', 'kugel'], 'Die runde Kante läuft um den Boden. Beim Kegel gibt es nur diese eine. Der Zylinder hat zwei runde Kanten, die Kugel gar keine.']]
        ][s - 1]), l = mische(r, [id, ...falsch]), ABC = ['A', 'B', 'C'], ok = ABC[l.indexOf(id)];
        const t = wahl(() => .999, q, ok, falsch.map(k => [ABC[l.indexOf(k)], 'begriff', `${ABC[l.indexOf(k)]} heißt ${KOERPER[k].n}. ${KOERPER[k].m}`]), 'Dreh die Körper und schau sie auch von unten an.', `${ok} ist richtig. ${warum}`, { k: 'solid', list: l.map((k, i) => ({ ...malen(KOERPER[k].p, FARBEN[i]), cap: ABC[i] })) });
        return { ...t, options: ABC, answer: ABC.indexOf(ok) };
      },
      (s, r) => {
        const [id, was, n, falle, satz, why] = aus(r, [
          [['quader', 'Flächen', 6, 3, 'So viele siehst du von vorn. Dreh den Körper und zähle auch hinten.', 'Zähle rundherum: vorn, hinten, links, rechts, oben und unten. Das sind 6. Die hinteren Flächen siehst du erst, wenn du drehst.'], ['wuerfel', 'Quadrate', 6, 3, 'So viele siehst du von vorn. Dreh den Körper und zähle auch hinten.', 'Der Würfel hat 6 Flächen: vorn, hinten, links, rechts, oben und unten. Jede ist ein Quadrat.'], ['zylinder', 'Kreise', 2, 1, 'Dreh ihn. Unten ist auch noch einer.', 'Boden und Deckel sind Kreise: einer unten, einer oben. Die Fläche außen herum ist gebogen, also kein Kreis. Es sind 2 Kreise.'], ['pyramide', 'Dreiecke', 4, 2, 'So viele siehst du von vorn. Dreh sie einmal ganz herum.', 'Der Boden ist ein Viereck. An jeder seiner 4 Seiten steht ein Dreieck. Also sind es 4.']],
          [['saeule', 'Rechtecke', 3, 2, 'So viele siehst du von vorn. Dreh ihn einmal ganz herum.', 'Boden und Deckel sind Dreiecke. An jeder der 3 Seiten vom Dreieck steht ein Rechteck. Also sind es 3.'], ['pyramide', 'Flächen', 5, 4, 'Das sind die Dreiecke. Der Boden zählt auch.', 'Zähle in Etagen: Unten ist der Boden. Außen herum stehen 4 Dreiecke. 1 + 4 = 5.'], ['saeule', 'Flächen', 5, 3, 'Das sind die Rechtecke. Boden und Deckel zählen auch.', 'Zähle in Etagen: Boden und Deckel sind 2 Dreiecke. Außen herum stehen 3 Rechtecke. 2 + 3 = 5.'], ['saeule', 'Dreiecke', 2, 1, 'Dreh ihn. Unten ist auch noch eins.', 'Nur Boden und Deckel sind Dreiecke: eins unten, eins oben. Die Flächen außen herum sind Rechtecke. Es sind 2 Dreiecke.']],
          [['sechs', 'Rechtecke', 6, 3, 'So viele siehst du von vorn. Dreh ihn einmal ganz herum.', 'Boden und Deckel sind Sechsecke. An jeder der 6 Seiten vom Sechseck steht ein Rechteck. Also sind es 6.'], ['sechs', 'Flächen', 8, 6, 'Das sind die Rechtecke. Boden und Deckel zählen auch.', 'Zähle in Etagen: Boden und Deckel sind 2 Sechsecke. Außen herum stehen 6 Rechtecke. 2 + 6 = 8.'], ['zylinder', 'Flächen', 3, 2, 'Das sind die Kreise. Die gebogene Fläche außen herum zählt auch.', 'Boden und Deckel sind 2 Kreise. Dazu kommt die gebogene Fläche außen herum. 2 + 1 = 3.'], ['kegel', 'Flächen', 2, 1, 'Boden und gebogene Fläche zählen beide.', 'Unten ist der Kreis, außen herum eine gebogene Fläche. 1 + 1 = 2. Die Spitze ist ein Punkt und keine Fläche.']]
        ][s - 1]);
        return zahl(`Wie viele ${was} hat dieser Körper?`, n, was, was === 'Flächen' ? 'Dreh ihn. Zähle Boden, Deckel und alles außen herum.' : `Dreh ihn und schau dir jede Fläche an. Zähle nur die ${was}.`, why, { k: 'solid', ...malen(KOERPER[id].p, aus(r, FARBEN)) }, { fallen: [[falle, 'ablesen', satz]] });
      }
    ]
  });
  /** Regelmäßiges Vieleck als Grundfläche */
  const neck = (n, name) => ({ k: 'figur', nogrid: true, label: name, poly: [[Array.from({ length: n }, (_, i) => { const w = 2 * Math.PI * (i + .5) / n - Math.PI / 2; return [rund(3 + 2.4 * Math.cos(w), 3), rund(3 + 2.4 * Math.sin(w), 3)]; }), 'gelb']] });
  /** Quader im Schrägbild, in Etagen zerlegt. teile: 'boden', 'deckel', 'waende', 'hoch' (senkrechte Kanten), 'ecken' */
  const etagen = (...teile) => {
    const U = [[1, .6], [6, .6], [7.5, 2.1], [2.5, 2.1]], O = U.map(([x, y]) => [x, y + 3]), da = t => teile.includes(t), raute = ([x, y]) => [[[x - .28, y], [x, y + .28], [x + .28, y], [x, y - .28]], 'pink'];
    return { k: 'figur', nogrid: true, label: 'Quader mit Boden, Deckel und senkrechten Kanten', poly: [...(da('boden') ? [[U, 'blau']] : []), ...(da('waende') ? [[[U[3], U[2], O[2], O[3]], 'green'], [[U[0], U[3], O[3], O[0]], 'green'], [[U[0], U[1], O[1], O[0]], 'green'], [[U[1], U[2], O[2], O[1]], 'green']] : []), ...(da('hoch') ? U.map((p, i) => [[p, O[i]]]) : []), ...(da('deckel') ? [[O, 'gelb']] : []), ...(da('ecken') ? [...U, ...O].map(raute) : [])] };
  };
  Fertig('koerper.ecken', {
    merk: 'Zähle in Etagen: erst unten, dann oben, dann alles dazwischen.',
    clip: [
      ['Ein Quader hat Flächen, Ecken und Kanten. Wie viele?', QU(3, 2, 2)],
      ['Flächen sind die glatten Seiten: unten, oben, 4 außen herum. Also 6.', etagen('boden', 'waende', 'deckel')],
      ['Ecken sind die spitzen Punkte: 4 unten, 4 oben. Also 8.', etagen('boden', 'hoch', 'deckel', 'ecken')],
      ['An Kanten stoßen zwei Flächen zusammen. Unten 4, oben 4. Ist das alles?', etagen('boden', 'deckel'), { frage: ['ja, 8 Kanten', 'nein'], ok: 1 }],
      ['Nein. 4 Kanten stehen senkrecht dazwischen. Zusammen 12.', etagen('boden', 'hoch', 'deckel')],
      ['Pyramide: 4 Ecken unten, eine oben. Kanten: 4 unten, 4 zur Spitze.', K('pyramide', { c: 'pink' })],
      ['Zähle immer in Etagen: unten, oben, dazwischen.', tab(['Quader', 'Anzahl'], ['Flächen', '1 + 1 + 4 = 6'], ['Ecken', '4 + 4 = 8'], ['Kanten', '4 + 4 + 4 = 12'])]
    ],
    zeig: [
      ['Wir zählen beim Dreiecksprisma. Unten und oben liegt ein Dreieck.', K('dreiecksprisma')],
      ['Ecken sind die spitzen Punkte: 3 unten und 3 oben. Das sind 6.', big(['Ecken', '3 + 3 = 6'])],
      ['Kanten sind die Linien zwischen zwei Flächen: 3 unten, 3 oben, 3 dazwischen. Das sind 9.', big(['Kanten', '3 + 3 + 3 = 9'])],
      ['Flächen sind die glatten Seiten: Boden, Deckel und 3 außen herum. Das sind 5.', big(['Flächen', '1 + 1 + 3 = 5'])]
    ],
    anders: [
      ['Bau den Würfel aus Knete und Stäben. Knetkugeln sind Ecken, Stäbe sind Kanten.', QU(2, 2, 2)],
      ['Du brauchst 8 Kugeln und 12 Stäbe.', tab(['', 'Anzahl'], ['Kugeln', '8'], ['Stäbe', '12'])],
      ['Kleb dann Papier in jeden Rahmen. Das sind die 6 Flächen.', tab(['', 'Anzahl'], ['Ecken', '8'], ['Kanten', '12'], ['Flächen', '6'])]
    ],
    gen: [
      (s, r) => {
        // Prisma oder Pyramide mit n-Eck als Grundfläche
        const [pr, n, name, pic] = aus(r, [[[1, 4, 'dieser Quader', QU(z(r, 3, 4), 2, z(r, 1, 3))], [1, 4, 'dieser Würfel', QU(2, 2, 2)], [0, 4, 'diese Pyramide', K('pyramide')]], [[1, 3, 'dieses Dreiecksprisma', K('dreiecksprisma')], [1, 6, 'dieses Sechseckprisma', K('prisma6')], [0, 4, 'diese Pyramide', K('pyramide')]], [[1, 5, 'ein Prisma mit einem Fünfeck als Boden', neck(5, 'Fünfeck')], [1, 8, 'ein Prisma mit einem Achteck als Boden', neck(8, 'Achteck')], [0, 3, 'eine Pyramide mit einem Dreieck als Boden', neck(3, 'Dreieck')], [0, 5, 'eine Pyramide mit einem Fünfeck als Boden', neck(5, 'Fünfeck')], [0, 6, 'eine Pyramide mit einem Sechseck als Boden', neck(6, 'Sechseck')]]][s - 1]), was = aus(r, ['Ecken', 'Kanten', 'Flächen']);
        const W = { Ecken: pr ? 2 * n : n + 1, Kanten: pr ? 3 * n : 2 * n, 'Flächen': pr ? n + 2 : n + 1 }, x = W[was], P = s < 3 ? malen(pic, aus(r, FARBEN)) : pic, andere = ['Ecken', 'Kanten', 'Flächen'].filter(k => k !== was && W[k] !== x);
        const rechnung = { Ecken: pr ? [n, n] : [n, 1], Kanten: pr ? [n, n, n] : [n, n], 'Flächen': pr ? [1, 1, n] : [1, n] }[was], wo = { Ecken: pr ? 'unten und oben' : 'unten und an der Spitze', Kanten: pr ? 'unten, oben und dazwischen' : 'unten und zur Spitze', 'Flächen': pr ? 'Boden, Deckel und außen herum' : 'Boden und außen herum' }[was];
        const teil = { Ecken: [n, 'schritt', pr ? 'Das sind die Ecken unten. Oben sind auch noch welche.' : 'Das sind die Ecken unten. Die Spitze zählt auch.'], Kanten: pr ? [2 * n, 'schritt', 'Das sind die Kanten unten und oben. Dazwischen stehen noch welche.'] : [n, 'schritt', 'Das sind die Kanten am Boden. Es führen noch welche zur Spitze.'], 'Flächen': [n, 'schritt', pr ? 'Das sind die Flächen außen herum. Boden und Deckel zählen auch.' : 'Das sind die Dreiecke. Der Boden zählt auch.'] }[was], def = { Ecken: 'Ecken sind die spitzen Punkte.', Kanten: 'Kanten sind die Linien, an denen zwei Flächen zusammenstoßen.', 'Flächen': 'Flächen sind die glatten Seiten, die du anmalen kannst.' };
        return zahl(`Wie viele ${was} hat ${name}?`, x, was, 'Zähle in Etagen: erst unten, dann oben, dann den Rest.', `${{ Ecken: `Ecken sind die spitzen Punkte. Unten sind es ${n}, ${pr ? `oben noch einmal ${n}` : 'dazu kommt die Spitze'}`, Kanten: `An Kanten stoßen zwei Flächen zusammen. Unten sind es ${n}, ${pr ? `oben ${n}, und ${n} stehen dazwischen` : `und von jeder Ecke unten führt eine zur Spitze`}`, 'Flächen': `Flächen sind die glatten Seiten. ${pr ? `Unten der Boden, oben der Deckel, und außen herum an jeder der ${n} Seiten vom Boden eine` : `Unten ist der Boden. Außen herum steht an jeder seiner ${n} Seiten ein Dreieck`}` }[was]}: ${rechnung.join(' + ')} = ${x}.`, P, { fallen: [teil, ...andere.map(k => [W[k], 'begriff', `Das ist die Zahl der ${k}. ${def[was]}`])],
          schritte: { Ecken: [['Wie viele Ecken hat der Boden?', n], [pr ? 'Oben sind es genauso viele. Wie viele sind es zusammen?' : 'Dazu kommt die Spitze. Wie viele sind es zusammen?', x]], Kanten: [['Wie viele Kanten hat der Boden?', n], ...(pr ? [['Wie viele sind es mit dem Deckel?', 2 * n], [`Von jeder Ecke unten geht eine Kante nach oben. Wie viele sind es zusammen?`, x]] : [['Von jeder Ecke unten geht eine Kante zur Spitze. Wie viele sind es zusammen?', x]])], 'Flächen': [['Wie viele Flächen stehen außen herum?', n], [pr ? 'Dazu kommen Boden und Deckel. Wie viele sind es?' : 'Dazu kommt der Boden. Wie viele sind es?', x]] }[was] });
      },
      (s, r) => {
        if (s === 1) { const a = z(r, 3, 12); return zahl(`Du baust einen Würfel aus Draht. Jede Kante ist ${a} cm lang. Wie viel Draht brauchst du?`, 12 * a, 'cm', 'Wie viele Kanten hat ein Würfel?', `Draht liegt nur an den Kanten. Ein Würfel hat 12: 4 unten, 4 oben und 4 dazwischen. Alle sind gleich lang: 12 · ${a} = ${12 * a} cm.`, QU(2, 2, 2), { fallen: [[8 * a, 'begriff', '8 ist die Zahl der Ecken. Draht liegt an den Kanten.'], [6 * a, 'begriff', '6 ist die Zahl der Flächen. Draht liegt an den Kanten.'], [4 * a, 'schritt', 'Das reicht für den Boden. Oben und dazwischen fehlt noch Draht.']], schritte: [['Wie viele Kanten hat ein Würfel?', 12], [`Jede ist ${a} cm lang. Wie viel Draht ist das?`, 12 * a]] }); }
        const l = mische(r, s === 2 ? [2, 3, 4, 5, 6, 7, 8] : [11, 12, 13, 15, 16, 18, 20, 25]).slice(0, 3).sort((x, y) => y - x), [a, b, c] = l, S = a + b + c, f = 4 / a;
        return zahl(`Ein Quader aus Draht ist ${a} cm lang, ${b} cm breit und ${c} cm hoch. Wie viel Draht steckt darin?`, 4 * S, 'cm', 'Jede Länge kommt mehrmals vor. Wie oft?', `Ein Quader hat 12 Kanten. Länge, Breite und Höhe gibt es je 4-mal. Also 4 · (${a} + ${b} + ${c}) = 4 · ${S} = ${4 * S} cm.`, QU(4, rund(c * f, 2), rund(b * f, 2)), { fallen: [[S, 'schritt', 'Das sind drei Kanten. Ein Quader hat zwölf.'], [2 * S, 'schritt', 'Das sind sechs Kanten. Ein Quader hat zwölf.'], [a * b * c, 'begriff', 'So viel passt hinein. Gefragt ist die Länge aller Kanten.'], [12 * S, 'regel', 'Zwölf Kanten sind es, aber es gibt drei verschiedene Längen.']], schritte: [['Wie lang sind Länge, Breite und Höhe zusammen?', S], ['Wie oft kommt jede dieser Längen vor?', 4], ['Wie viel Draht ist es insgesamt?', 4 * S]] });
      }
    ]
  });
  /** Schrägbild eines Quaders. Tiefe t im Bild halb so lang und schräg. ecken: Buchstaben zeigen */
  const schraeg = (a, b, t, lab = [], ecken) => {
    const d = rund(t * .354, 2), x = 1.4, y = 1, P = { A: [x, y], B: [x + a, y], C: [x + a + d, y + d], D: [x + d, y + d], E: [x, y + b], F: [x + a, y + b], G: [x + a + d, y + b + d], H: [x + d, y + b + d] };
    const ort = { A: [-.4, -.35], B: [.1, -.45], C: [.45, -.1], D: [-.4, .3], E: [-.45, .15], F: [-.35, -.45], G: [.4, .3], H: [-.2, .45] };
    return { k: 'figur', nogrid: true, label: 'Schrägbild eines Quaders', poly: [[[P.A, P.B, P.F, P.E], 'blau'], [[P.B, P.C, P.G, P.F], 'gelb'], [[P.E, P.F, P.G, P.H], 'green']], dash: [[P.A, P.D], [P.D, P.C], [P.D, P.H]], lab: ecken ? Object.keys(P).map(k => [rund(P[k][0] + ort[k][0], 2), rund(P[k][1] + ort[k][1], 2), k]) : lab.map(([wo, t]) => [...{ breit: [x + a / 2, y - .55], hoch: [x - .8, y + b / 2], tief: [x + a + d / 2 + .85, y + d / 2 - .25] }[wo], t]) };
  };
  Fertig('koerper.schraeg', {
    merk: 'Im Schrägbild: nach hinten schräg und halb so lang, Verdecktes gestrichelt. Zurück: mal 2.',
    clip: [
      ['Wie zeichnest du eine Kiste, die echt aussieht?', schraeg(4, 3, 4)],
      ['Als Schrägbild. Vorn zeichnest du in echter Größe: 4 cm breit, 3 cm hoch.', { k: 'figur', nogrid: true, label: 'Rechteck', poly: [[[[1.4, 1], [5.4, 1], [5.4, 4], [1.4, 4]], 'blau']], lab: [[3.4, .45, '4 cm'], [.6, 2.5, '3 cm']] }],
      ['Nach hinten geht es schräg. Dort sehen Kanten kürzer aus.', schraeg(4, 3, 4, [['breit', '4 cm'], ['hoch', '3 cm'], ['tief', '?']])],
      ['Abgemacht ist: nach hinten halb so lang. Die Kiste ist 4 cm tief. Also?', big(['in echt: 4 cm', 'im Bild: ?']), { frage: ['2 cm', '4 cm'], ok: 0 }],
      ['Die Hälfte von 4 cm sind 2 cm. So lang zeichnest du nach hinten.', schraeg(4, 3, 4, [['breit', '4 cm'], ['hoch', '3 cm'], ['tief', '2 cm']])],
      ['Kanten, die verdeckt sind, strichelst du.', schraeg(4, 3, 4)],
      ['Zurück zur echten Kiste: mal 2. Aus 2 cm im Bild werden 4 cm.', tab(['', 'Tiefe'], ['im Bild', '2 cm'], ['in echt', '4 cm'])]
    ],
    zeig: [
      ['Wir zeichnen einen Quader als Schrägbild. Er ist 5 cm breit, 3 cm hoch und 4 cm tief.', big(['5 cm breit', '3 cm hoch', '4 cm tief'])],
      ['Vorn liegt ein Rechteck mit 5 cm und 3 cm. Es bleibt in echter Größe.', { k: 'figur', nogrid: true, label: 'Rechteck', poly: [[[[1.4, 1], [6.4, 1], [6.4, 4], [1.4, 4]], 'blau']], lab: [[3.9, .45, '5 cm'], [.6, 2.5, '3 cm']] }],
      ['Nach hinten zeichnest du schräg und halb so lang: 4 : 2 = 2 cm.', schraeg(5, 3, 4, [['breit', '5 cm'], ['hoch', '3 cm'], ['tief', '2 cm']])],
      ['Alle vier Kanten nach hinten sind gleich lang. Drei Kanten sind verdeckt, du strichelst sie.', schraeg(5, 3, 4)],
      ['Zurückgelesen: Im Bild steht nach hinten 2 cm. In echt sind es 2 · 2 = 4 cm.', tab(['', 'Tiefe'], ['im Bild', '2 cm'], ['in echt', '4 cm'])]
    ],
    anders: [
      ['Halte eine Schachtel vor dich und dreh sie etwas. Die Seite nach hinten sieht kürzer aus.', QU(4, 2, 4)],
      ['Genau das macht das Schrägbild nach. Abgemacht ist: Die Tiefe wird halbiert.', schraeg(4, 2, 4, [['breit', '4 cm'], ['hoch', '2 cm'], ['tief', '2 cm']])],
      ['Am echten Körper ist die Kante nach hinten doppelt so lang wie im Bild: 2 · 2 = 4 cm.', tab(['', 'Tiefe'], ['im Bild', '2 cm'], ['in echt', '4 cm'])]
    ],
    gen: [
      (s, r) => {
        const halb = [z(r, 1, 6), z(r, 3, 9), z(r, 5, 19)][s - 1], echt = 2 * halb, zurueck = r() < .5, a = z(r, 3, 5), b = z(r, 2, 3);
        if (s === 3) { const h = halb + .5, e = 2 * halb + 1; return zurueck ? zahl(`Im Schrägbild ist die Kante nach hinten ${mi(h)} cm lang. Wie tief ist der Quader in echt?`, e, 'cm', 'Nach hinten wird halb so lang gezeichnet.', `Nach hinten ist im Bild alles halb so lang gezeichnet. Zurück zur echten Kante rechnest du darum mal 2: ${mi(h)} · 2 = ${e} cm.`, schraeg(a, b, 4, [['tief', `${mi(h)} cm`]]), { fallen: [[h, 'regel', 'Nach hinten ist das Bild verkürzt. In echt ist die Kante länger.'], [h / 2, 'operation', 'Im Bild ist die Kante schon halbiert. Wie kommst du zurück?'], [2 * halb, 'rechnen', 'Vergiss den halben Zentimeter nicht. Auch er wird verdoppelt.']] })
          : zahl(`Ein Quader ist ${e} cm tief. Wie lang zeichnest du die Kante nach hinten im Schrägbild?`, h, 'cm', 'Nach hinten wird halb so lang gezeichnet.', `Kanten nach hinten sehen kürzer aus. Abgemacht ist: Im Bild sind sie halb so lang wie in echt. Also ${e} : 2 = ${mi(h)} cm.`, schraeg(a, b, 4, [['tief', '?']]), { fallen: [[e, 'regel', 'So lang ist die Kante in echt. Nach hinten wird sie im Bild kürzer.'], [2 * e, 'operation', 'Im Bild wird die Kante nach hinten kürzer, nicht länger.'], [halb, 'rechnen', `Mach die Probe: Zweimal ${halb} ist ${2 * halb}, nicht ${e}.`]] }); }
        return zurueck ? zahl(`Im Schrägbild ist die Kante nach hinten ${halb} cm lang. Wie tief ist der Quader in echt?`, echt, 'cm', 'Nach hinten wird halb so lang gezeichnet.', `Nach hinten ist im Bild alles halb so lang gezeichnet. Zurück zur echten Kante rechnest du darum mal 2: ${halb} · 2 = ${echt} cm.`, schraeg(a, b, 4, [['tief', `${halb} cm`]]), { fallen: [[halb, 'regel', 'Nach hinten ist das Bild verkürzt. In echt ist die Kante länger.'], [halb / 2, 'operation', 'Im Bild ist die Kante schon halbiert. Wie kommst du zurück?']] })
          : zahl(`Ein Quader ist ${echt} cm tief. Wie lang zeichnest du die Kante nach hinten im Schrägbild?`, halb, 'cm', 'Nach hinten wird halb so lang gezeichnet.', `Kanten nach hinten sehen kürzer aus. Abgemacht ist: Im Bild sind sie halb so lang wie in echt. Also ${echt} : 2 = ${halb} cm.`, schraeg(a, b, 4, [['tief', '?']]), { fallen: [[echt, 'regel', 'So lang ist die Kante in echt. Nach hinten wird sie im Bild kürzer.'], [2 * echt, 'operation', 'Im Bild wird die Kante nach hinten kürzer, nicht länger.']] });
      },
      (s, r) => {
        const G = [['AB', 'EF', 'CD', 'GH'], ['AE', 'BF', 'CG', 'DH'], ['BC', 'FG', 'EH', 'AD']], wohin = ['von links nach rechts', 'von unten nach oben', 'nach hinten'], sicht = s === 1 ? 2 : s === 2 ? 3 : 4, g = z(r, 0, 2), l = mische(r, G[g].slice(0, sicht)), andere = mische(r, [0, 1, 2].filter(i => i !== g));
        return wahl(r, `Die Kante ${l[0]} verbindet die Ecken ${l[0][0]} und ${l[0][1]}. Welche Kante ist am echten Quader genauso lang?`, l[1], andere.map(i => { const k = aus(r, G[i].slice(0, sicht)); return [k, 'ablesen', `${k} läuft ${wohin[i]}. In welche Richtung läuft ${l[0]}?`]; }), 'Gleich lange Kanten laufen in dieselbe Richtung.', `Am Quader laufen immer vier Kanten in dieselbe Richtung. Diese vier sind gleich lang. ${l[0]} und ${l[1]} laufen beide ${wohin[g]}. Also ist ${l[1]} so lang wie ${l[0]}.`, schraeg(5, 3, 6, [], true));
      },
      (s, r) => {
        const [a, b, c] = [() => [z(r, 2, 3), 2, 2], () => [z(r, 3, 4), z(r, 2, 3), z(r, 2, 3)], () => [z(r, 3, 5), z(r, 3, 4), z(r, 3, 4)]][s - 1](), V = a * b * c, sicht = V - (a - 1) * (b - 1) * (c - 1);
        return zahl('Aus wie vielen kleinen Würfeln ist dieser Körper gebaut? Er ist innen ausgefüllt.', V, 'Würfel', 'Zähle die Würfel in der untersten Schicht. Wie viele Schichten gibt es?', `Zähle in Schichten, dann vergisst du die verdeckten Würfel nicht. In einer Schicht liegen ${a} · ${c} = ${a * c}. Es sind ${b} Schichten: ${b} · ${a * c} = ${V} Würfel.`, QU(a, b, c, { grid: true }), { fallen: [[sicht, 'ablesen', 'So viele siehst du. Hinten und innen liegen noch mehr.'], [a * b + b * c + a * c, 'ablesen', 'Du hast die Quadrate gezählt, die du siehst. Gesucht sind ganze Würfel.'], [a * c, 'schritt', 'Das ist eine Schicht. Wie viele liegen übereinander?'], [a * b, 'schritt', 'Das sind die Würfel ganz vorn. Dahinter liegen noch welche.']], schritte: [['Wie viele Würfel liegen in der untersten Schicht?', a * c], ['Wie viele Schichten liegen übereinander?', b], ['Wie viele Würfel sind es zusammen?', V]] });
      }
    ]
  });
  // Würfelnetze als Kästchenlisten. Die ersten sechs haben eine Viererreihe.
  const NETZE = [...[[0, 0], [0, 1], [0, 2], [0, 3], [1, 1], [1, 2]].map(([o, u]) => [[0, 1], [1, 1], [2, 1], [3, 1], [o, 0], [u, 2]]), ...[1, 2, 3].map(u => [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [u, 2]]), [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]], [[0, 0], [1, 0], [2, 0], [2, 1], [3, 1], [4, 1]]];
  const spiegle = (r, n) => { const w = Math.max(...n.map(c => c[0])), h = Math.max(...n.map(c => c[1])), a = r() < .5, b = r() < .5; return n.map(([x, y]) => [a ? w - x : x, b ? h - y : y]); };
  /** Rollt einen Würfel über das Netz: gleiche Zahl in der Hälfte (0-1, 2-3, 4-5) heißt gegenüber */
  const seiten = n => { const alle = new Set(n.map(c => c.join())), da = {}; const geh = (x, y, [t, b, no, s, e, w]) => { const k = `${x},${y}`; if (!alle.has(k) || k in da) return; da[k] = b; geh(x + 1, y, [w, e, no, s, t, b]); geh(x - 1, y, [e, w, no, s, b, t]); geh(x, y - 1, [s, no, t, b, e, w]); geh(x, y + 1, [no, s, b, t, e, w]); }; geh(...n[0], [0, 1, 2, 3, 4, 5]); return n.map(c => da[c.join()]); };
  const netzbild = (n, namen, bunt = []) => { const h = Math.max(...n.map(c => c[1])); return { k: 'figur', nogrid: true, label: 'Würfelnetz', poly: n.map(([x, y], i) => [[[2 * x, 2 * (h - y)], [2 * x + 2, 2 * (h - y)], [2 * x + 2, 2 * (h - y) + 2], [2 * x, 2 * (h - y) + 2]], bunt.includes(i) ? 'pink' : 'gelb']), ...(namen ? { lab: n.map(([x, y], i) => [2 * x + 1, 2 * (h - y) + 1, namen[i]]) } : {}) }; };
  const KREUZ = [[0, 1], [1, 1], [2, 1], [3, 1], [1, 0], [1, 2]];
  /** Netz eines Quaders: Länge a, Höhe b, Tiefe c. Vier Rechtecke in einer Reihe, dazu Boden und Deckel */
  const quadernetz = (a, b, c) => {
    const f = 10 / (2 * (a + c)), A = a * f, C = c * f, B = Math.max(1.6, Math.min(4, b * f)), D = Math.min(3, C), y = 1 + D, q = (x, u, w, h, farbe) => [[[x, u], [x + w, u], [x + w, u + h], [x, u + h]].map(p => p.map(v => rund(v, 2))), farbe];
    return { k: 'figur', nogrid: true, label: 'Netz eines Quaders', poly: [q(1.6, y, A, B, 'blau'), q(1.6 + A, y, C, B, 'gelb'), q(1.6 + A + C, y, A, B, 'blau'), q(1.6 + 2 * A + C, y, C, B, 'gelb'), q(1.6 + A + C, y + B, A, D, 'green'), q(1.6 + A + C, y - D, A, D, 'green')], lab: [[1.6 + A / 2, y - .55, `${a} cm`], [1.6 + 2 * A + C + Math.max(C / 2, .95), y - .55, `${c} cm`], [.7, y + B / 2, `${b} cm`]].map(([x, u, t]) => [rund(x, 2), rund(u, 2), t]) };
  };
  Fertig('koerper.netz', {
    merk: 'In einer geraden Reihe liegt das übernächste Feld gegenüber.',
    clip: [
      ['Schneid einen Würfel auf und klapp ihn flach. Was entsteht?', QU(2, 2, 2)],
      ['Ein Netz: sechs Quadrate, für jede Würfelfläche eins.', netzbild(KREUZ)],
      ['Zurückfalten: Die vier in der Reihe rollen sich zu einem Ring.', netzbild(KREUZ, null, [0, 1, 2, 3])],
      ['Die zwei anderen klappen als Deckel und Boden zu.', netzbild(KREUZ, null, [4, 5])],
      ['Im Ring stößt A an B und an D. Was liegt gegenüber von A?', netzbild(KREUZ, 'ABCDEF', [0]), { frage: ['B', 'C'], ok: 1 }],
      ['C, das übernächste Feld. A und C berühren sich nicht.', netzbild(KREUZ, 'ABCDEF', [0, 2])],
      ['Genauso liegen B und D gegenüber. Und der Deckel E liegt gegenüber vom Boden F.', netzbild(KREUZ, 'ABCDEF', [1, 3])]
    ],
    zeig: [
      ['Wird das ein Würfel? Zähle zuerst: Es sind 6 Quadrate, so viele Flächen hat ein Würfel.', netzbild(NETZE[0], 'ABCDEF')],
      ['A, B, C und D rollen sich zu einem Ring auf.', netzbild(NETZE[0], 'ABCDEF', [0, 1, 2, 3])],
      ['E klappt oben zu, F klappt unten zu.', netzbild(NETZE[0], 'ABCDEF', [4, 5])],
      ['Nichts liegt doppelt, nichts bleibt offen. Es ist ein Würfelnetz.', QU(2, 2, 2)]
    ],
    anders: [
      ['Nimm einen Spielwürfel. Zwei Seiten, die gegenüber liegen, ergeben zusammen immer 7.', { k: 'dice' }],
      ['Schreib die Zahlen ins Netz: 1 und 6 liegen nie nebeneinander.', netzbild(KREUZ, ['1', '2', '6', '5', '3', '4'])],
      ['In einer Reihe liegt genau ein Feld dazwischen. So findest du das Gegenüber.', netzbild(KREUZ, ['1', '2', '6', '5', '3', '4'], [0, 2])]
    ],
    gen: [
      (s, r) => {
        const n = spiegle(r, NETZE[s === 3 ? z(r, 6, 10) : z(r, 0, 5)]), weg = s === 1 ? [aus(r, [4, 5])] : s === 2 ? [4, 5] : mische(r, [0, 1, 2, 3, 4, 5]).slice(0, 2), given = n.filter((_, i) => !weg.includes(i));
        return T('netz', s === 1 ? 'Ein Quadrat fehlt. Ergänze es, sodass sich ein Würfel falten lässt.' : 'Zwei Quadrate fehlen. Ergänze sie, sodass sich ein Würfel falten lässt.', s < 3 ? 'Die Viererreihe wird der Ring. Boden und Deckel hängen auf verschiedenen Seiten.' : 'Falte in Gedanken. Kein Quadrat darf auf einem anderen landen.', s === 1 ? 'Die Viererreihe rollt sich zum Ring. Er ist oben und unten offen. Ein Quadrat zum Zuklappen hängt schon an einer Seite. Das fehlende gehört auf die andere Seite der Reihe.' : s === 2 ? 'Die Viererreihe rollt sich zum Ring. Er ist oben und unten offen. Darum gehört ein Quadrat über die Reihe und eins darunter. So klappen Deckel und Boden zu.' : 'Ein Würfel hat sechs Flächen. Beim Falten muss auf jeder genau ein Quadrat landen. Liegen zwei übereinander, bleibt eine Seite offen.', { w: Math.max(...n.map(c => c[0])) + 1, h: Math.max(...n.map(c => c[1])) + 1, given, solution: weg.map(i => n[i]) });
      },
      (s, r) => {
        const n = spiegle(r, NETZE[s === 1 ? z(r, 0, 5) : s === 2 ? z(r, 0, 8) : z(r, 6, 10)]), S = seiten(n), i = s === 1 ? z(r, 0, 3) : z(r, 0, 5), g = S.findIndex((b, j) => j !== i && Math.floor(b / 2) === Math.floor(S[i] / 2)), L = 'ABCDEF', reihe = n[i][0] === n[g][0] || n[i][1] === n[g][1], f = mische(r, [0, 1, 2, 3, 4, 5].filter(j => j !== i && j !== g)).slice(0, 2), rest = [0, 1, 2, 3, 4, 5].filter(j => j !== i && j !== g), paare = rest.flatMap(j => rest.filter(k => k > j && Math.floor(S[k] / 2) === Math.floor(S[j] / 2)).map(k => [L[j], L[k]])), gerade = rest.every(j => rest.some(k => k !== j && Math.floor(S[k] / 2) === Math.floor(S[j] / 2) && (n[j][0] === n[k][0] || n[j][1] === n[k][1])));
        return wahl(r, `Welches Feld liegt am fertigen Würfel gegenüber von ${L[i]}?`, L[g], f.map(j => [L[j], 'ablesen', `${L[i]} und ${L[j]} stoßen am Würfel an einer Kante zusammen.`]), 'Falte in Gedanken. In einer Reihe liegt das übernächste Feld gegenüber.', reihe ? `${L[i]} und ${L[g]} liegen in einer Reihe, mit genau einem Feld dazwischen. Beim Falten knickt die Reihe zweimal. Dann stehen sich die beiden gegenüber.` : gerade ? `${paare[0].join(' und ')} liegen in einer Reihe mit genau einem Feld dazwischen, ${paare[1].join(' und ')} auch. Beide Paare liegen sich gegenüber. Für ${L[i]} bleibt nur ${L[g]} übrig.` : `Falte in Gedanken. Am Würfel hat jede Fläche vier Nachbarn. ${L[i]} stößt an ${rest.slice(0, 3).map(j => L[j]).join(', ')} und ${L[rest[3]]}. Nur ${L[g]} berührt ${L[i]} nicht, also liegt ${L[g]} gegenüber.`, netzbild(n, L, [i]));
      },
      (s, r) => {
        const e = 'cm', [a, c, b] = s === 1 ? [z(r, 3, 6), 0, 0] : mische(r, s === 2 ? [2, 3, 4, 5, 6, 7] : [6, 7, 8, 9, 11, 12, 14, 15]).slice(0, 3);
        if (s === 1) return zahl(`Das ist ein Würfelnetz. Jede Kante ist ${a} cm lang. Wie lang ist die Viererreihe?`, 4 * a, e, 'Wie viele Quadrate liegen in der langen Reihe nebeneinander?', `In der langen Reihe liegen 4 Quadrate nebeneinander. Jedes ist ${a} cm breit, denn alle Kanten vom Würfel sind gleich lang: 4 · ${a} = ${4 * a} cm.`, netzbild(spiegle(r, NETZE[z(r, 0, 5)])), { fallen: [[6 * a, 'ablesen', 'Du hast alle Quadrate genommen. In der langen Reihe liegen nicht alle.'], [3 * a, 'ablesen', 'So hoch ist das Netz. Gefragt ist die lange Reihe.'], [a * a, 'begriff', 'So groß ist eine Fläche. Gefragt ist eine Länge.'], [4 + a, 'operation', `Jedes der Quadrate ist ${a} cm breit. Welche Rechenart passt?`]] });
        const hoch = r() < .4, pic = quadernetz(a, b, c);
        return hoch ? zahl('Das ist das Netz eines Quaders. Wie hoch ist es vom untersten bis zum obersten Punkt?', b + 2 * c, e, 'Grün wird Boden und Deckel. Wie hoch ist ein grünes Rechteck?', `Von unten nach oben liegen drei Rechtecke: grün, mittlere Reihe, grün. Ein grünes ist so hoch, wie ein gelbes breit ist: ${c} cm. Also ${c} + ${b} + ${c} = ${b + 2 * c} cm.`, pic, { fallen: [[b, 'ablesen', 'So hoch ist die mittlere Reihe. Die grünen Teile gehören auch dazu.'], [b + c, 'schritt', 'Ein grünes Rechteck fehlt noch. Es gibt zwei.'], [b + 2 * a, 'ablesen', 'Du hast die falsche Seite vom grünen Rechteck genommen. Woran klebt es beim Falten?']], schritte: [['Wie hoch ist ein grünes Rechteck? Es klebt beim Falten am gelben.', c], ['Wie hoch ist die mittlere Reihe?', b], ['Wie hoch ist das ganze Netz?', b + 2 * c]] })
          : zahl('Das ist das Netz eines Quaders. Wie lang ist die mittlere Reihe von links nach rechts?', 2 * (a + c), e, 'Gleiche Farben sind gleich breit.', `In der mittleren Reihe liegen vier Rechtecke: blau, gelb, blau, gelb. Am Quader liegen gleiche Farben gegenüber und sind gleich breit: ${a} + ${c} + ${a} + ${c} = ${2 * (a + c)} cm.`, pic, { fallen: [[a + c, 'schritt', 'Das ist die halbe Reihe. Blau und Gelb kommen je zweimal vor.'], [4 * a, 'ablesen', 'Die gelben Rechtecke sind anders breit als die blauen.'], [2 * a + c, 'schritt', 'Ein gelbes Rechteck fehlt noch.'], [2 * (a + b), 'ablesen', 'Du hast die Höhe mitgenommen. Gefragt ist von links nach rechts.']], schritte: [['Wie breit sind ein blaues und ein gelbes zusammen?', a + c], ['Beide gibt es zweimal. Wie lang ist die Reihe?', 2 * (a + c)]] });
      }
    ]
  });
  /** Quader als Bild, Kanten im richtigen Verhältnis, höchstens 5 groß */
  const kiste = (a, b, h, x) => { const m = Math.max(a, b, h); return m <= 6 ? QU(a, h, b, { grid: true, ...x }) : QU(rund(5 * a / m, 2), rund(5 * h / m, 2), rund(5 * b / m, 2), x); };
  Fertig('koerper.volumen', {
    merk: 'Volumen vom Quader: Würfel in einer Schicht mal Anzahl der Schichten. Kurz: Länge · Breite · Höhe.',
    clip: [
      ['Wie viel passt in diese Kiste? Das ist ihr Volumen.', kiste(4, 3, 2, { grid: false })],
      ['Wir messen mit Würfeln: 1 cm lang, breit und hoch. Einer ist 1 cm³ groß.', { k: 'figur', nogrid: true, label: 'Würfel mit 1 cm Kantenlänge', poly: [[[[2, 1], [4, 1], [4, 3], [2, 3]], 'blau'], [[[2, 3], [4, 3], [5, 4], [3, 4]], 'blau'], [[[4, 1], [5, 2], [5, 4], [4, 3]], 'blau']], lab: [[3, .45, '1 cm'], [1.1, 2, '1 cm'], [5.3, 1.2, '1 cm'], [3, 2, '1 cm³']] }],
      ['Die Kiste ist 4 cm lang und 3 cm breit. Auf den Boden passen 4 · 3 = 12 Würfel.', kiste(4, 3, 1)],
      ['Sie ist 2 cm hoch. Also passen 2 Schichten hinein. Was rechnest du?', kiste(4, 3, 2), { frage: ['12 + 2', '12 · 2'], ok: 1 }],
      ['2 Schichten mit je 12 Würfeln: 12 mal 2 sind 24.', big('12 · 2 = 24')],
      ['Es passen 24 Würfel hinein. Das Volumen ist 24 cm³.', big(['[24] cm³', 'Kubikzentimeter'])],
      ['Kurz: Länge mal Breite mal Höhe.', big(['Länge · Breite · Höhe', '4 · 3 · 2 = 24'])]
    ],
    zeig: [
      ['Eine Schachtel ist 5 cm lang, 3 cm breit und 4 cm hoch. Wie groß ist ihr Volumen?', kiste(5, 3, 4, { grid: false })],
      ['Wir füllen sie mit Würfeln von 1 cm³. In die unterste Schicht passen 5 · 3 = 15 Würfel.', kiste(5, 3, 1)],
      ['Sie ist 4 cm hoch. Das sind 4 Schichten mit je 15 Würfeln: 4 · 15 = 60.', kiste(5, 3, 4)],
      ['Es passen 60 Würfel hinein. Das Volumen ist 60 cm³.', big(['5 · 3 · 4 = 60', 'Volumen: 60 cm³'])]
    ],
    anders: [
      ['Denk an ein Hochhaus mit 4 Etagen. Auf jeder Etage liegen 5 · 3 = 15 Wohnungen.', kiste(5, 3, 1)],
      ['4 Etagen sind 4-mal so viele: 4 · 15 = 60 Wohnungen.', { k: 'model', total: '60', parts: ['15', '15', '15', '15'] }],
      ['Genauso beim Quader mit 5 cm, 3 cm und 4 cm: 4 Schichten mit je 15 Würfeln. Das Volumen ist 60 cm³.', kiste(5, 3, 4)],
      ['Kippst du den Quader um, hat eine Schicht 5 · 4 = 20 Würfel. Es sind 3 Schichten, wieder 60.', kiste(5, 4, 3)]
    ],
    gen: [
      (s, r) => {
        const [a, b, c] = [() => [z(r, 4, 6), z(r, 2, 3), z(r, 2, 4)], () => [z(r, 6, 12), z(r, 3, 8), z(r, 2, 9)], () => [z(r, 8, 15), z(r, 4, 9), z(r, 3, 12)]][s - 1](), V = a * b * c, O = 2 * (a * b + b * c + a * c), e = s === 1 ? 'cm' : aus(r, ['cm', 'dm', 'm']);
        if (s === 3) return zahl(`Ein Quader hat ${tsd(V)} ${e}³ Volumen. Er ist ${a} ${e} lang und ${b} ${e} breit. Wie hoch ist er?`, c, e, 'Wie viele Würfel liegen in einer Schicht? Wie viele Schichten braucht man dann?', `In einer Schicht liegen ${a} · ${b} = ${a * b} Würfel. ${tsd(V)} : ${a * b} = ${c} Schichten. Jede Schicht ist 1 ${e} hoch, also ist der Quader ${c} ${e} hoch.`, kiste(a, b, 6), { fallen: [[V / a, 'schritt', 'Du hast durch die Länge geteilt. Die Breite fehlt noch.'], [V - a * b, 'operation', 'Volumen entsteht durch Malnehmen. Zurück geht es also mit Teilen.'], [a * b, 'schritt', 'So viel passt in eine Schicht. Wie viele Schichten sind es?'], ...(V % (a + b) ? [] : [[V / (a + b), 'operation', 'Länge und Breite werden malgenommen, nicht addiert.']])], schritte: [['Wie viele Würfel passen in eine Schicht?', a * b], [`Wie oft passt das in ${tsd(V)}?`, c]] });
        return zahl(`Ein Quader ist ${a} ${e} lang, ${b} ${e} breit und ${c} ${e} hoch. Wie groß ist sein Volumen?`, V, `${e}³`, 'Wie viele Würfel passen in die unterste Schicht?', `In einer Schicht liegen ${a} · ${b} = ${a * b} Würfel. Der Quader ist ${c} ${e} hoch, das sind ${c} Schichten: ${a * b} · ${c} = ${V}. Also ${V} ${e}³.`, kiste(a, b, c), { fallen: [[a * b, 'schritt', 'Das ist eine Schicht. Es liegen aber mehrere übereinander.'], [a + b + c, 'operation', 'Du hast addiert. Denk an Schichten mit gleich vielen Würfeln.'], [O, 'begriff', 'Das ist die Oberfläche, also das Papier außen herum. Gefragt ist, was hineinpasst.'], [a * b + c, 'operation', 'Die Höhe sagt, wie viele Schichten es sind. Welche Rechenart passt?']], schritte: [['Wie viele Würfel passen in die unterste Schicht?', a * b], ['Wie viele Schichten gibt es?', c], ['Wie viele Würfel sind es insgesamt?', V]] });
      },
      (s, r) => {
        const a = [z(r, 2, 5), z(r, 4, 10), 10 * z(r, 2, 6)][s - 1], e = aus(r, ['cm', 'dm']), V = a ** 3;
        return zahl(`Ein Würfel hat ${a} ${e} lange Kanten. Wie groß ist sein Volumen?`, V, `${e}³`, 'Beim Würfel sind Länge, Breite und Höhe gleich.', `Auch beim Würfel zählst du Schichten. In einer liegen ${a} · ${a} = ${tsd(a * a)} kleine Würfel von 1 ${e}³. Es gibt ${a} Schichten: ${tsd(a * a)} · ${a} = ${tsd(V)} ${e}³.`, kiste(Math.min(a, 7), Math.min(a, 7), Math.min(a, 7)), { fallen: [[3 * a, 'regel', `Du hast ${a} · 3 gerechnet. Länge mal Breite mal Höhe ist hier ${a} · ${a} · ${a}.`], [a * a, 'schritt', 'Das ist eine Schicht. Die Höhe fehlt noch.'], [6 * a * a, 'begriff', 'Das ist die Oberfläche. Gefragt ist, was hineinpasst.'], [12 * a, 'begriff', 'Das sind alle Kanten zusammen. Gefragt ist, was hineinpasst.'], ...(s === 3 ? [[V / 10, 'stelle', 'Hier fehlt eine Null. Zähle die Nullen in allen drei Zahlen.']] : [])], schritte: [[`Wie viel ist ${a} · ${a}?`, a * a], [`Und das mal ${a}?`, V]] });
      },
      (s, r) => {
        if (s === 1) { const n = z(r, 4, 9), b = z(r, 2, 5), h = z(r, 2, 5); return zahl(`In einer Kiste stehen Dosen: ${n} in einer Reihe, ${b} Reihen, ${h} Schichten. Wie viele Dosen sind es?`, n * b * h, 'Dosen', 'Wie viele stehen in der untersten Schicht?', `In einer Schicht stehen ${b} Reihen mit je ${n} Dosen: ${n} · ${b} = ${n * b}. Es gibt ${h} Schichten mit gleich vielen: ${n * b} · ${h} = ${n * b * h} Dosen.`, tab(['', 'Anzahl'], ['in einer Reihe', `${n}`], ['Reihen', `${b}`], ['Schichten', `${h}`]), { fallen: [[n * b, 'schritt', 'Das ist eine Schicht. Es liegen aber mehrere übereinander.'], [n + b + h, 'operation', 'In jeder Reihe und Schicht sind gleich viele. Welche Rechenart passt?'], [n * b + h, 'operation', 'Die Schichten werden malgenommen, nicht dazugezählt.']], schritte: [['Wie viele Dosen stehen in einer Schicht?', n * b], ['Wie viele sind es in allen Schichten?', n * b * h]] }); }
        const k = s === 2 ? 2 : aus(r, [3, 4, 5]), [x, y, t] = [z(r, 3, 6), z(r, 2, 4), z(r, 2, 4)], n = x * y * t, V = n * k ** 3;
        return zahl(`Eine Schachtel ist ${x * k} cm lang, ${y * k} cm breit und ${t * k} cm hoch. Wie viele Würfel mit ${k} cm Kante passen hinein?`, n, 'Würfel', `Wie viele Würfel passen der Länge nach hinein, wenn jeder ${k} cm breit ist?`, `Ein Würfel ist ${k} cm breit. Der Länge nach passen ${x * k} : ${k} = ${x}, der Breite nach ${y * k} : ${k} = ${y}, übereinander ${t * k} : ${k} = ${t}. Also ${x} · ${y} · ${t} = ${n} Würfel.`, kiste(x * k, y * k, t * k, { grid: false }), { fallen: [[V, 'schritt', 'So viele Würfel mit 1 cm Kante passen hinein. Diese hier sind größer.'], ...(V % k ? [] : [[V / k, 'regel', `Ein Würfel mit ${k} cm Kante braucht mehr Platz als ${k} kleine Würfel.`]]), [x * y, 'schritt', 'Das ist eine Schicht. Es passen mehrere übereinander.'], [x + y + t, 'operation', 'Du hast addiert. Denk an Schichten mit gleich vielen Würfeln.']], schritte: [['Wie viele Würfel passen der Länge nach hinein?', x], ['Wie viele passen in die unterste Schicht?', x * y], ['Wie viele passen insgesamt hinein?', n]] });
      }
    ]
  });
  Fertig('koerper.oberflaeche', {
    merk: 'Oberfläche vom Quader: drei verschiedene Rechtecke ausrechnen, addieren, dann mal 2.',
    clip: [
      ['Wie viel Geschenkpapier brauchst du für dieses Paket?', kiste(5, 3, 2, { grid: false })],
      ['Es ist 5 cm lang, 3 cm breit und 2 cm hoch. Klapp es auf: 6 Rechtecke.', quadernetz(5, 2, 3)],
      ['Alle 6 zusammen heißen Oberfläche. Musst du alle 6 ausrechnen?', kiste(5, 3, 2, { grid: false }), { frage: ['ja, alle 6', 'nein, 3 genügen'], ok: 1 }],
      ['Drei genügen. Gegenüber liegt immer ein gleich großes Rechteck.', quadernetz(5, 2, 3)],
      ['Boden: 5 mal 3 sind 15. Vorn: 5 mal 2 sind 10. Seite: 3 mal 2 sind 6.', tab(['Fläche', 'in cm²'], ['Boden', '5 · 3 = 15'], ['vorn', '5 · 2 = 10'], ['Seite', '3 · 2 = 6'])],
      ['Zusammen: 15 + 10 + 6 = 31 cm².', big('15 + 10 + 6 = 31')],
      ['Jede Fläche gibt es zweimal: 2 mal 31. Die Oberfläche ist 62 cm².', big('2 · 31 = [62]')]
    ],
    zeig: [
      ['Ein Quader ist 4 cm lang, 3 cm breit und 2 cm hoch. Wie groß ist seine Oberfläche?', kiste(4, 3, 2, { grid: false })],
      ['Die Oberfläche sind alle 6 Rechtecke außen zusammen. Je zwei gegenüber sind gleich groß.', quadernetz(4, 2, 3)],
      ['Boden: 4 · 3 = 12. Vorn: 4 · 2 = 8. Seite: 3 · 2 = 6. Zusammen 12 + 8 + 6 = 26.', tab(['Fläche', 'in cm²'], ['Boden', '4 · 3 = 12'], ['vorn', '4 · 2 = 8'], ['Seite', '3 · 2 = 6'])],
      ['Deckel, Rückseite und zweite Seite sind genauso groß. Also 2 · 26 = 52 cm².', big(['2 · 26 = 52', 'Oberfläche: 52 cm²'])]
    ],
    anders: [
      ['Ein Quader ist 4 cm lang, 3 cm breit, 2 cm hoch. Wickle einen Streifen Papier einmal außen herum.', { k: 'model', total: '14 cm lang', parts: ['4', '3', '4', '3'] }],
      ['Der Streifen ist 4 + 3 + 4 + 3 = 14 cm lang und 2 cm hoch: 14 · 2 = 28 cm².', recht(14, 2, '14 cm', '2 cm', '28 cm²')],
      ['Es fehlen Boden und Deckel, je 4 · 3 = 12 cm². Zusammen 28 + 12 + 12 = 52 cm².', big('28 + 12 + 12 = 52')]
    ],
    gen: [
      (s, r) => {
        const [a, b, c] = [() => [z(r, 3, 6), z(r, 2, 4), z(r, 1, 3)], () => [z(r, 6, 10), z(r, 3, 7), z(r, 2, 6)], () => [z(r, 11, 20), z(r, 5, 10), z(r, 4, 12)]][s - 1](), S = a * b + a * c + b * c, e = s === 3 ? 'cm' : aus(r, ['cm', 'dm']);
        return zahl(`Ein Quader ist ${a} ${e} lang, ${b} ${e} breit und ${c} ${e} hoch. Wie groß ist seine Oberfläche?`, 2 * S, `${e}²`, 'Rechne Boden, Vorderseite und Seite aus. Jede dieser Flächen kommt zweimal vor.', `Außen liegen 6 Rechtecke, je zwei gegenüber sind gleich groß. Boden ${a} · ${b} = ${a * b}, vorn ${a} · ${c} = ${a * c}, Seite ${b} · ${c} = ${b * c}: zusammen ${S}. Alles gibt es zweimal: 2 · ${S} = ${tsd(2 * S)} ${e}².`, kiste(a, b, c), { fallen: [[S, 'schritt', 'Das sind drei Flächen. Ein Quader hat sechs.'], [a * b * c, 'begriff', 'Das ist das Volumen, also was hineinpasst. Gefragt ist das Papier außen herum.'], [6 * a * b, 'regel', 'Beim Würfel sind alle Flächen gleich. Hier sind sie verschieden groß.'], [2 * a * b, 'schritt', 'Das sind Boden und Deckel. Die Seiten fehlen noch.'], [2 * a * b + a * c + b * c, 'schritt', 'Boden und Deckel stimmen. Die Seiten gibt es auch zweimal.']], schritte: [[`Wie groß ist der Boden: ${a} · ${b}?`, a * b], [`Zähle die vordere Fläche ${a} · ${c} dazu.`, a * b + a * c], [`Zähle die Seite ${b} · ${c} dazu.`, S], ['Jede Fläche gibt es zweimal. Wie groß ist alles?', 2 * S]] });
      },
      (s, r) => {
        const a = [z(r, 2, 6), z(r, 7, 12), 10 * z(r, 2, 9)][s - 1], e = aus(r, ['cm', 'dm']), O = 6 * a * a;
        return zahl(`Ein Würfel hat ${a} ${e} lange Kanten. Wie groß ist seine Oberfläche?`, O, `${e}²`, 'Wie groß ist eine Fläche? Und wie viele gibt es?', `Der Würfel hat 6 gleiche Quadrate als Flächen. Eine Fläche: ${a} · ${a} = ${tsd(a * a)}. Alle sechs: 6 · ${tsd(a * a)} = ${tsd(O)} ${e}².`, kiste(Math.min(a, 7), Math.min(a, 7), Math.min(a, 7)), { fallen: [[a * a, 'schritt', 'Das ist eine Fläche. Der Würfel hat mehrere.'], [4 * a * a, 'schritt', 'Das sind vier Flächen. Boden und Deckel fehlen noch.'], [a ** 3, 'begriff', 'Das ist das Volumen, also was hineinpasst. Gefragt ist die Haut außen herum.'], [12 * a, 'begriff', 'Das ist die Länge aller Kanten. Gefragt sind die Flächen.'], [6 * a, 'schritt', `Eine Fläche ist ${a} · ${a} groß, nicht ${a}.`]], schritte: [['Wie groß ist eine Fläche?', a * a], ['Wie groß sind alle sechs zusammen?', O]] });
      },
      (s, r) => {
        const [a, b, c] = [() => [z(r, 3, 6), z(r, 2, 4), z(r, 2, 4)], () => [z(r, 5, 9), z(r, 3, 6), z(r, 2, 5)], () => [10 * z(r, 3, 6), 10 * z(r, 2, 4), 10 * z(r, 1, 3)]][s - 1](), M = 2 * (a * c + b * c), x = a * b + M, O = 2 * a * b + M;
        return zahl(`Eine Schachtel ohne Deckel ist ${a} cm lang, ${b} cm breit und ${c} cm hoch. Du beklebst sie außen. Wie viel Papier brauchst du?`, x, 'cm²', 'Welche Fläche gibt es hier nicht zweimal?', `Ohne Deckel gibt es den Boden nur einmal: ${a} · ${b} = ${tsd(a * b)}. Vorn und hinten: 2 · ${tsd(a * c)} = ${tsd(2 * a * c)}. Links und rechts: 2 · ${tsd(b * c)} = ${tsd(2 * b * c)}. Zusammen ${tsd(x)} cm².`, kiste(a, b, c, { grid: false }), { fallen: [[O, 'ablesen', 'So viel wäre es mit Deckel. Diese Schachtel ist oben offen.'], [M, 'schritt', 'Das sind die Seiten außen herum. Der Boden fehlt noch.'], [a * b + a * c + b * c, 'schritt', 'Die Seiten gibt es zweimal: vorn und hinten, links und rechts.'], [a * b * c, 'begriff', 'So viel passt hinein. Gefragt ist das Papier außen.']], schritte: [['Wie groß ist der Boden?', a * b], ['Wie groß sind vorn und hinten zusammen?', 2 * a * c], ['Wie groß sind links und rechts zusammen?', 2 * b * c], ['Wie viel Papier ist es insgesamt?', x]] });
      }
    ]
  });
  Fertig('koerper.einheiten', {
    merk: 'Zur nächstkleineren Raumeinheit mal 1 000, zurück geteilt durch 1 000. 1 dm³ ist genau 1 Liter.',
    clip: [
      ['1 Liter Milch füllt genau einen Würfel. Wie groß ist er?', big('1 Liter = ?')],
      ['Er ist 10 cm lang, breit und hoch, also 1 dm. Das ist 1 dm³.', { k: 'solid', list: [{ s: 'quader', a: 2, b: 2, c: 2, cap: '1 dm³' }] }],
      ['Füll ihn mit Würfeln, jeder 1 cm³ groß. Eine Schicht: 10 mal 10 sind 100.', { k: 'hundreds', list: [['10 · 10 = 100', 100]] }],
      ['Er ist 10 cm hoch: 10 Schichten. Was rechnest du?', big(['1 Schicht: 100', '10 Schichten: ?']), { frage: ['100 + 10', '10 · 100'], ok: 1 }],
      ['10 mal 100 sind 1 000. Also ist 1 dm³ gleich 1 000 cm³.', big(['1 dm³', '= 1 000 cm³'])],
      ['Bei allen Raumeinheiten gilt: zur kleineren mal 1 000, zurück durch 1 000.', tab(['groß', 'klein'], ['1 m³', '1 000 dm³'], ['1 dm³', '1 000 cm³'], ['1 cm³', '1 000 mm³'])],
      ['Und 1 dm³ ist genau 1 Liter. 1 cm³ ist 1 Milliliter.', big(['1 dm³ = 1 l', '1 cm³ = 1 ml'])]
    ],
    zeig: [
      ['Wie viele Liter sind 4 000 cm³?', big('4 000 cm³ = ? l')],
      ['1 000 cm³ sind 1 dm³. Zur größeren Einheit teilst du durch 1 000.', big(['1 000 cm³', '= 1 dm³'])],
      ['4 000 : 1 000 = 4. Also sind 4 000 cm³ so viel wie 4 dm³.', big(['4 000 : 1 000 = 4', '4 000 cm³ = 4 dm³'])],
      ['1 dm³ ist 1 Liter. Also sind es 4 Liter.', big('4 dm³ = 4 l')]
    ],
    anders: [
      ['Länge, Fläche, Raum: Bei jedem Schritt kommt eine Richtung dazu.', tab(['', 'dm in cm'], ['Länge', '10'], ['Fläche', '10 · 10'], ['Raum', '10 · 10 · 10'])],
      ['Das sind 10, 100 und 1 000. Die kleine Hochzahl verrät die Nullen: bei cm² zwei, bei cm³ drei.', tab(['1 dm', '10 cm'], ['1 dm²', '100 cm²'], ['1 dm³', '1 000 cm³'])],
      ['Merk dir ein Bild: 1 cm³ ist ein Würfel, so breit wie dein Fingernagel. 1 dm³ ist ein Milchkarton.', { k: 'solid', list: [{ s: 'quader', a: 1, b: 1, c: 1, cap: '1 dm³ = 1 l' }] }]
    ],
    gen: [
      (s, r) => {
        const raum = [['m³', 'dm³'], ['dm³', 'cm³'], ['cm³', 'mm³'], ['l', 'ml']], satz = k => k === 'ml' ? 'Zähle die Nullen. Milli heißt ein Tausendstel.' : 'Bei Flächen sind es 100. Ein Würfel hat aber noch 10 Schichten übereinander.';
        if (s === 1) { const [g, k] = aus(r, raum), n = z(r, 2, 15); return zahl(`Wie viele ${k} sind ${n} ${g}?`, n * 1000, k, k === 'ml' ? 'Milli heißt ein Tausendstel.' : `Wie viele ${k} passen in 1 ${g}? Denk an 10 · 10 · 10.`, `${k === 'ml' ? '1 Liter füllt einen Würfel von 1 dm³, 1 Milliliter einen von 1 cm³. Davon passen 10 · 10 · 10 = 1 000 hinein.' : `In 1 ${g} passen 10 Schichten mit je 10 · 10 = 100 ${k}. Das sind 1 000.`} ${n} ${g} sind ${n}-mal so viel: ${n} · 1 000 = ${tsd(n * 1000)} ${k}.`, big(`${n} ${g} = ? ${k}`), { fallen: [[n * 100, 'einheit', satz(k)], [n * 10, 'einheit', k === 'ml' ? satz(k) : 'Bei Längen sind es 10. Hier zählen Länge, Breite und Höhe.'], [n * 10000, 'stelle', 'Da ist eine Null zu viel. Wie viel ist 10 · 10 · 10?']] }); }
        if (s === 2) { const [g, k] = aus(r, [...raum, ['l', 'cm³'], ['m³', 'l']]), n = z(r, 2, 80), h = { 'lcm³': '1 l ist 1 dm³, und das sind 1 000 cm³.', 'm³l': '1 l ist 1 dm³. In 1 m³ passen 1 000 dm³.' }[g + k] || `1 000 ${k} sind zusammen 1 ${g}.`; return zahl(`Wie viele ${g} sind ${tsd(n * 1000)} ${k}?`, n, g, h, `${{ 'lcm³': '1 Liter füllt einen Würfel von 1 dm³. Darin stecken 1 000 cm³. Also teilst du durch 1 000', 'm³l': 'Ein Liter ist 1 dm³. 1 000 davon füllen 1 m³. Also teilst du durch 1 000' }[g + k] || `Die Einheit wird größer, also brauchst du weniger davon. Je 1 000 ${k} ergeben 1 ${g}`}: ${tsd(n * 1000)} : 1 000 = ${n} ${g}.`, big([`${tsd(n * 1000)} ${k}`, `= ? ${g}`]), { fallen: [[n * 10, 'einheit', 'Du hast durch 100 geteilt. Das passt bei Flächen. Hier geht es um Raum.'], [n * 100, 'einheit', 'Du hast durch 10 geteilt. Das passt bei Längen. Hier geht es um Raum.'], [n * 1e6, 'operation', 'Die neue Einheit ist größer. Brauchst du dann mehr oder weniger davon?']] }); }
        const [g, mitte, k, w] = aus(r, [['m³', 'dm³', 'cm³', 1e6], ['dm³', 'cm³', 'mm³', 1e6], ['m³', 'l', 'ml', 1e6]]), n = z(r, 2, 9), b = 100 * z(r, 1, 9), misch = r() < .5;
        if (misch) { const [G, k2] = aus(r, [['m³', 'dm³'], ['dm³', 'cm³'], ['l', 'ml'], ['m³', 'l']]), x = n * 1000 + b; return zahl(`Wie viele ${k2} sind ${n} ${G} und ${b} ${k2} zusammen?`, x, k2, `Wandle zuerst die ${n} ${G} in ${k2} um.`, `Addieren geht nur mit gleicher Einheit. Wandle um: ${n} ${G} = ${n} · 1 000 = ${tsd(n * 1000)} ${k2}. Dann zusammen: ${tsd(n * 1000)} + ${b} = ${tsd(x)} ${k2}.`, { k: 'model', total: `? ${k2}`, parts: [`${n} ${G}`, `${b} ${k2}`] }, { fallen: [[n * 100 + b, 'einheit', 'Bei Flächen sind es 100. Bei Rauminhalten sind es mehr.'], [n + b, 'einheit', 'Die Einheiten sind verschieden. Bring zuerst beide auf dieselbe.'], [+`${n}${b}0`, 'stelle', 'Prüfe die Nullen: Wie viel sind die Teile einzeln?']], schritte: [[`Wie viele ${k2} sind ${n} ${G}?`, n * 1000], [`Zähle ${b} ${k2} dazu.`, x]] }); }
        return zahl(`Wie viele ${k} sind ${n} ${g}?`, n * w, k, `Geh in zwei Schritten: erst in ${mitte}, dann in ${k}.`, (u => `In jede Einheit passen 10 · 10 · 10 = 1 000 der nächstkleineren. Erst in ${u(mitte)}: ${n} · 1 000 = ${tsd(n * 1000)} ${mitte}. Dann in ${u(k)}: ${tsd(n * 1000)} · 1 000 = ${tsd(n * w)} ${k}.`)(e => ({ l: 'Liter', ml: 'Milliliter' })[e] || e), big([`${n} ${g}`, `= ? ${mitte}`, `= ? ${k}`]), { fallen: [[n * 1000, 'schritt', `So viele ${mitte} sind es. Bis ${k} fehlt noch ein Schritt.`], [n * 10000, 'einheit', 'Das passt bei Flächen. Bei Raum ist jeder Schritt mal 1 000.'], [n * 1e5, 'stelle', 'Bei jedem Schritt kommen drei Nullen dazu. Zähle nach.'], [n * 100, 'einheit', 'Hier zählen Länge, Breite und Höhe. Jeder Schritt ist mal 1 000.']], schritte: [[`Wie viele ${mitte} sind ${n} ${g}?`, n * 1000], [`Und wie viele ${k} sind das?`, n * w]] });
      },
      (s, r) => {
        if (s === 1) { const [a, b, c] = [z(r, 4, 8), z(r, 2, 4), z(r, 2, 5)], V = a * b * c; return zahl(`Ein Aquarium ist ${a} dm lang, ${b} dm breit und ${c} dm hoch. Wie viele Liter passen hinein?`, V, 'l', 'Rechne das Volumen in dm³ aus. 1 dm³ ist 1 Liter.', `In eine Schicht passen ${a} · ${b} = ${a * b} Würfel von 1 dm³. Es gibt ${c} Schichten: ${a * b} · ${c} = ${V} dm³. 1 dm³ ist genau 1 Liter, also ${V} l.`, kiste(a, b, c), { fallen: [[a * b, 'schritt', 'Das ist der Boden. Die Höhe fehlt noch.'], [a + b + c, 'operation', 'Du hast addiert. Beim Volumen wird malgenommen.'], [V * 1000, 'einheit', '1 dm³ ist schon genau 1 Liter. Du musst nichts mehr umrechnen.'], [V * 10, 'einheit', '1 dm³ ist schon genau 1 Liter. Du musst nichts mehr umrechnen.']], schritte: [['Wie viele Würfel mit 1 dm Kante passen auf den Boden?', a * b], ['Wie viele Liter sind es insgesamt?', V]] }); }
        const [a, b, c] = [10 * z(r, 4, 8), 10 * z(r, 2, 4), 10 * z(r, 3, 5)], h = s === 3 ? c - 10 : c, V = a * b * h;
        return zahl(s === 3 ? `Ein Aquarium ist ${a} cm lang, ${b} cm breit und ${c} cm hoch. Das Wasser steht ${h} cm hoch. Wie viele Liter sind darin?` : `Ein Aquarium ist ${a} cm lang, ${b} cm breit und ${c} cm hoch. Wie viele Liter passen hinein?`, V / 1000, 'l', '1 000 cm³ sind 1 dm³, und das ist 1 Liter.', `${s === 3 ? `Es zählt nur, wie hoch das Wasser steht: ${h} cm. ` : 'Zuerst das Volumen: '}${a} · ${b} · ${h} = ${tsd(V)} cm³. 1 000 cm³ sind 1 Liter, also teilst du durch 1 000: ${V / 1000} l.`, kiste(a, b, c, { grid: false }), { fallen: [...(s === 3 ? [[a * b * c / 1000, 'ablesen', 'So viel passt hinein, wenn es ganz voll ist. Wie hoch steht das Wasser?']] : []), [V, 'einheit', 'Das sind Kubikzentimeter. Wie viele davon sind ein Liter?'], [V / 100, 'einheit', 'Du hast durch 100 geteilt. Ein Liter hat mehr Kubikzentimeter.'], [V / 10, 'einheit', 'Du hast durch 10 geteilt. Ein Liter hat viel mehr Kubikzentimeter.']], schritte: [[`Wie groß ist der Boden in cm²?`, a * b], ['Wie viele cm³ Wasser sind es?', V], ['Wie viele Liter sind das?', V / 1000]] });
      },
      (s, r) => {
        const [q, ok, f] = aus(r, [
          [['In ein Trinkglas passen etwa 200 …', 'ml', [['l', '200 l sind mehr als eine volle Badewanne.'], ['m³', '1 m³ ist so groß wie ein Würfel mit 1 m Kante.']]], ['In einen Putzeimer passen etwa 10 …', 'l', [['ml', '10 ml sind zwei Teelöffel.'], ['m³', '10 m³ füllen einen kleinen Lastwagen.']]], ['In eine Badewanne passen etwa 150 …', 'l', [['ml', '150 ml sind ein kleines Glas.'], ['m³', '150 m³ sind so viel wie eine ganze Wohnung.']]]],
          [['Ein Spielwürfel ist etwa 4 … groß.', 'cm³', [['mm³', '4 mm³ sind so groß wie ein paar Zuckerkörner.'], ['dm³', '4 dm³ sind vier Milchkartons.']]], ['In einen Schulrucksack passen etwa 25 …', 'l', [['cm³', '25 cm³ sind ein paar Spielwürfel.'], ['m³', '25 m³ sind so viel wie ein ganzes Zimmer.']]], ['Ein Klassenraum hat etwa 180 …', 'm³', [['dm³', '180 dm³ sind 180 Liter. Das ist eine Badewanne.'], ['l', '180 l passen in eine Badewanne.']]]],
          [['Ein Schwimmbecken im Hallenbad hat etwa 500 …', 'm³', [['l', '500 l sind drei Badewannen.'], ['dm³', '500 dm³ sind 500 Liter, also drei Badewannen.']]], ['Ein Reiskorn ist etwa 20 … groß.', 'mm³', [['cm³', '20 cm³ sind schon mehrere Spielwürfel.'], ['dm³', '20 dm³ sind zwei Putzeimer.']]], ['In einen Kühlschrank passen etwa 250 …', 'l', [['cm³', '250 cm³ sind ein Trinkglas voll.'], ['m³', '250 m³ sind mehr als ein Klassenraum.']]]]
        ][s - 1]);
        return wahl(r, `${q} Welche Einheit passt?`, ok, f.map(([e, satz]) => [e, 'einheit', satz]), 'Stell dir einen einzigen Würfel dieser Einheit vor.', `${{ ml: '1 ml füllt einen Würfel, so breit wie dein Fingernagel.', 'cm³': '1 cm³ ist ein Würfel, so breit wie dein Fingernagel.', l: '1 l passt genau in einen Milchkarton.', 'm³': '1 m³ ist ein Würfel mit 1 m Kante.', 'mm³': '1 mm³ ist ein Würfel mit 1 mm Kante, etwa so groß wie ein Zuckerkorn.' }[ok]} ${q.replace('…', ok)}${q.endsWith('…') ? '.' : ''} ${f[0][1]}`, tab(['Einheit', 'so groß wie'], ['1 cm³ = 1 ml', 'kleiner Würfel'], ['1 dm³ = 1 l', 'Milchkarton'], ['1 m³', 'große Kiste']));
      }
    ]
  });
})();
