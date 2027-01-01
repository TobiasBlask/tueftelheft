// Fertigkeiten Klasse 2: Malnehmen und Teilen, Geld, Längen, Uhr und Kalender
(() => {
  const { z, aus, mische, zahl, wahl, big, tab } = Werk, { T } = Bau;

  // ---------- Bilder ----------
  /** a umrandete Gruppen mit je b Dingen */
  const gr = (a, b, was, c) => ({ k: 'punkte', gruppen: Array(a).fill(b), ...(was && { was }), ...(c && { c }) });
  /** n lose Dinge in Fünferreihen */
  const menge = (n, was, c) => ({ k: 'punkte', n, ...(was && { was }), ...(c && { c }) });
  /** Punktefeld mit zl Reihen zu je sp Punkten */
  const fd = (zl, sp, x) => ({ k: 'punkte', feld: [zl, sp], ...x });
  const geld = (...list) => ({ k: 'geld', list });
  const uhr = (h, m, x) => ({ k: 'uhr', h, m, ...x });
  const lin = (von, bis, max, c) => ({ k: 'lineal', von, bis, max, ...(c && { c }) });
  const nl = (min, max, step, marks) => ({ k: 'nl', min, max, step, marks });
  const teile = (total, ...parts) => ({ k: 'model', total: `${total}`, parts: parts.map(String) });
  /** Ausschnitt der Hundertertafel mit der Reihe mit 5 bis n */
  const reihe5 = n => ({ k: 'tafel', mark: Array.from({ length: n / 5 }, (_, i) => 5 * i + 5), von: 1, bis: Math.ceil(n / 10) * 10 });
  const plus = (a, b) => Array(a).fill(b).join(' + ');
  const zw = n => String(n).padStart(2, '0');
  const NAMEN = [['Mia', 'sie'], ['Ben', 'er'], ['Ali', 'er'], ['Lena', 'sie'], ['Noah', 'er'], ['Ida', 'sie'], ['Emil', 'er'], ['Sara', 'sie']];

  // ====================== Malnehmen verstehen ======================
  const SACHEN = [
    { was: 'apfel', c: 'rot', d: 'Äpfel', satz: (a, b) => `${a} Tüten. In jeder Tüte sind ${b} Äpfel.` },
    { was: 'stern', c: 'gelb', d: 'Sterne', satz: (a, b) => `${a} Karten. Auf jeder Karte sind ${b} Sterne.` },
    { was: 'fisch', c: 'orange', d: 'Fische', satz: (a, b) => `${a} Gläser. In jedem Glas schwimmen ${b} Fische.` },
    { was: 'ball', c: 'blau', d: 'Bälle', satz: (a, b) => `${a} Netze. In jedem Netz sind ${b} Bälle.` },
    { was: 'herz', c: 'pink', d: 'Herzen', satz: (a, b) => `${a} Karten. Auf jeder Karte sind ${b} Herzen.` }
  ];
  const malFallen = (a, b) => [[a + b, 'operation', `Das ist ${a} + ${b}. Mal heißt aber: Die ${b} kommt ${a}-mal vor.`], [a * b - b, 'schritt', `Da fehlt noch eine ${b}. Die ${b} kommt ${a}-mal vor.`], [a * b + b, 'schritt', `Das ist eine ${b} zu viel. Die ${b} kommt nur ${a}-mal vor.`]];

  Fertig('mal2.plusmal', {
    merk: '3 · 4 heißt: 3-mal die 4. Das ist 4 + 4 + 4 = 12.',
    clip: [
      ['Mia deckt 3 Teller. Auf jedem liegen 4 Kekse.', gr(3, 4, 'punkt', 'orange')],
      ['Wie viele Kekse sind das? Du rechnest 4 + 4 + 4.', big('4 + 4 + 4')],
      ['Immer 4, und das 3-mal. Wie viele sind es?', gr(3, 4, 'punkt', 'orange'), { frage: ['7', '12'], ok: 1 }],
      ['Es sind 12. Das kannst du kürzer schreiben.', big('4 + 4 + 4 = 12')],
      ['Du schreibst 3 · 4. Der Punkt heißt mal.', big(['4 + 4 + 4', '3 · 4'])],
      ['Die 3 zählt die Teller. Die 4 zählt die Kekse auf jedem.', gr(3, 4, 'punkt', 'orange')],
      ['3 mal 4 ist 12.', big('3 · 4 = 12')]
    ],
    zeig: [
      ['Ben hat 5 Tüten. In jeder Tüte sind 2 Äpfel.', gr(5, 2, 'apfel', 'rot')],
      ['Zähle in Zweierschritten: 2, 4, 6, 8, 10.', big('2 + 2 + 2 + 2 + 2 = 10')],
      ['Die 2 kommt 5-mal vor. Kurz schreibst du 5 · 2.', big(['2 + 2 + 2 + 2 + 2', '5 · 2'])],
      ['5 · 2 = 10. Ben hat 10 Äpfel.', big('5 · 2 = 10')]
    ],
    anders: [
      ['Ein Frosch springt immer 4 Felder weit. Er springt 3-mal.', nl(0, 12, 1, { 0: 'Start' })],
      ['Er landet erst bei 4, dann bei 8, dann bei 12.', { k: 'sprung', von: 0, spruenge: [4, 4, 4] }],
      ['3 Sprünge mit je 4 Feldern: Das ist 3 · 4 = 12.', big('3 · 4 = 12')]
    ],
    gen: [
      // Bild deuten: gleich große Gruppen
      (s, r) => {
        const d = aus(r, SACHEN), b = s === 3 ? z(r, 2, 4) : z(r, 2, 5), a = s === 1 ? z(r, 2, 4) : s === 2 ? z(r, 3, b === 5 ? 4 : 5) : z(r, 5, 8);
        return zahl(`${d.satz(a, b)} Wie viele ${d.d} sind es zusammen?`, a * b, '', `Überall sind gleich viele. Zähle in Schritten von ${b}.`, `${plus(a, b)} = ${a * b}. Die ${b} kommt ${a}-mal vor: ${a} · ${b} = ${a * b}.`, gr(a, b, d.was, d.c),
          { fallen: malFallen(a, b), schritte: [[`Wie oft kommt die ${b} vor?`, a], [`Wie viele ${d.d} sind es zusammen?`, a * b]] });
      },
      // Plusaufgabe und Malaufgabe gehören zusammen
      (s, r) => {
        const a = s === 1 ? z(r, 2, 4) : z(r, 3, s === 2 ? 6 : 5); let b = z(r, 2, s === 1 ? 5 : 9); if (b === a) b = a + 1;
        if (s < 3) return wahl(r, `Welche Malaufgabe passt zu ${plus(a, b)}?`, `${a} · ${b}`, [[`${b} · ${b}`, 'ablesen', `Zähle nach: Wie oft steht die ${b} da?`], [`${a} + ${b}`, 'operation', `Die ${b} kommt mehrmals vor. Das schreibst du mit mal, nicht mit plus.`]],
          'Welche Zahl wiederholt sich? Und wie oft?', `Die ${b} kommt ${a}-mal vor. Kurz geschrieben: ${a} · ${b}.`, s === 1 ? gr(a, b) : big(plus(a, b)));
        return wahl(r, `Welche Plusaufgabe passt zu ${a} · ${b}?`, plus(a, b), [[`${a} + ${b}`, 'operation', `${a} · ${b} heißt: ${a}-mal die ${b}. Die ${b} steht also ${a}-mal da.`], [plus(a + 1, b), 'ablesen', `Zähle nach: Hier steht die ${b} schon ${a + 1}-mal.`]],
          `Die erste Zahl sagt, wie oft. Wie oft muss die ${b} dastehen?`, `${a} · ${b} heißt: ${a}-mal die ${b}. Also ${plus(a, b)}.`, big(`${a} · ${b}`));
      },
      // Malaufgabe ausrechnen
      (s, r) => {
        const [a, b] = s === 1 ? [z(r, 2, 5), aus(r, [2, 5, 10])] : s === 2 ? [z(r, 2, 6), z(r, 2, 5)] : [z(r, 3, 5), z(r, 6, 9)];
        return zahl(`Wie viel ist ${a} · ${b}?`, a * b, '', `${a} · ${b} heißt: ${a}-mal die ${b}. Schreibe es als Plusaufgabe.`, `${a} · ${b} = ${plus(a, b)} = ${a * b}.`, big(s < 3 ? [plus(a, b), `${a} · ${b} = ?`] : `${a} · ${b} = ?`),
          { fallen: malFallen(a, b), schritte: a > 2 ? [[`Wie viel ist ${b} + ${b}?`, 2 * b], [`Jetzt alle zusammen: Wie viel ist ${plus(a, b)}?`, a * b]] : [[`Wie viel ist ${b} + ${b}?`, 2 * b]] });
      }
    ]
  });

  Fertig('mal2.feld', {
    merk: 'Im Punktefeld siehst du: 3 · 5 und 5 · 3 sind gleich viel. Das sind Tauschaufgaben.',
    clip: [
      ['Die Schokolade hat 3 Reihen. In jeder sind 5 Stücke.', fd(3, 5)],
      ['Das ist ein Punktefeld. 3 Reihen mit je 5 sind 3 · 5.', fd(3, 5)],
      ['3 · 5 = 15. Jetzt drehe ich das Feld.', big('3 · 5 = 15')],
      ['Nun sind es 5 Reihen mit je 3. Sind es mehr Punkte?', fd(5, 3), { frage: ['Ja, mehr', 'Nein, gleich viele'], ok: 1 }],
      ['Es sind dieselben Punkte. Also ist 5 · 3 auch 15.', fd(5, 3)],
      ['Das sind Tauschaufgaben. Ihr Ergebnis ist gleich.', big(['3 · 5 = 15', '5 · 3 = 15'])]
    ],
    zeig: [
      ['Das Feld hat 4 Reihen. In jeder Reihe sind 6 Punkte.', fd(4, 6)],
      ['Reihe für Reihe: 6 + 6 + 6 + 6 = 24. Das ist 4 · 6.', big(['6 + 6 + 6 + 6 = 24', '4 · 6 = 24'])],
      ['Dreh das Feld. Jetzt sind es 6 Reihen mit je 4 Punkten.', fd(6, 4)],
      ['Es sind dieselben Punkte. Also ist 6 · 4 auch 24.', big(['4 · 6 = 24', '6 · 4 = 24'])]
    ],
    anders: [
      ['8 · 2 heißt: 8-mal die 2. Das ist eine lange Plusaufgabe.', fd(8, 2)],
      ['Dreh das Feld. Jetzt sind es 2 Reihen mit je 8.', fd(2, 8)],
      ['2 · 8 ist 8 + 8 = 16. Also ist auch 8 · 2 = 16.', big(['2 · 8 = 16', '8 · 2 = 16'])]
    ],
    gen: [
      // Punkte im Feld geschickt zählen
      (s, r) => {
        const [zl, sp] = s === 1 ? [z(r, 2, 3), z(r, 2, 5)] : s === 2 ? [z(r, 3, 5), z(r, 3, 6)] : aus(r, [[z(r, 3, 6), aus(r, [5, 10])], [aus(r, [2, 5]), z(r, 6, 9)]]);
        return zahl('Wie viele Punkte hat das Feld?', zl * sp, '', 'Zähle die Reihen. Zähle dann die Punkte in einer Reihe.', `${zl} Reihen mit je ${sp} Punkten: ${zl} · ${sp} = ${zl * sp}.`, fd(zl, sp), {
          fallen: [[zl + sp, 'operation', `Das ist ${zl} + ${sp}. Im Feld sind aber ${zl} Reihen mit je ${sp} Punkten.`], [zl * sp - sp, 'schritt', 'Da fehlt noch eine Reihe. Zähle die Reihen noch einmal.'], [2 * (zl + sp) - 4, 'ablesen', 'Du hast nur die Punkte am Rand gezählt. Die Punkte in der Mitte gehören auch dazu.']],
          schritte: [['Wie viele Reihen hat das Feld?', zl], ['Wie viele Punkte sind in einer Reihe?', sp], ['Wie viele Punkte sind es zusammen?', zl * sp]]
        });
      },
      // Malaufgabe zum Feld und Tauschaufgabe benennen
      (s, r) => {
        const zl = z(r, 2, s + 2); let sp = z(r, 3, 4 + 2 * s); if (sp === zl) sp++;
        if (s < 3) return wahl(r, `Das Feld hat ${zl} Reihen. Welche Malaufgabe passt?`, `${zl} · ${sp}`, [[`${zl} + ${sp}`, 'operation', `${zl} + ${sp} sind nur ${zl + sp}. Im Feld kommt die ${sp} aber ${zl}-mal vor.`], [`${zl} · ${sp + 1}`, 'ablesen', 'Zähle eine Reihe genau nach. Wie viele Punkte sind es?']],
          'Wie viele Punkte sind in einer Reihe?', `${zl} Reihen mit je ${sp} Punkten: Das ist ${zl} · ${sp}.`, fd(zl, sp));
        return wahl(r, `Wie heißt die Tauschaufgabe zu ${zl} · ${sp}?`, `${sp} · ${zl}`, [[`${zl} + ${sp}`, 'operation', 'Bei der Tauschaufgabe bleibt das Malzeichen. Nur die Zahlen tauschen die Plätze.'], [`${sp} · ${sp}`, 'regel', `Beide Zahlen bleiben dabei. Die ${zl} und die ${sp} tauschen nur die Plätze.`]],
          'Dreh das Feld in Gedanken. Was wird aus Reihen und Punkten?', `Beim Tauschen wechseln die Zahlen die Plätze: aus ${zl} · ${sp} wird ${sp} · ${zl}.`, fd(zl, sp));
      },
      // Mit der Tauschaufgabe rechnen
      (s, r) => {
        if (s === 1) {
          const a = z(r, 2, 5), b = aus(r, [2, 5, 10].filter(x => x !== a)), n = a * b;
          return zahl(`${a} · ${b} = ${n}. Wie viel ist ${b} · ${a}?`, n, '', 'Das ist die Tauschaufgabe. Was ändert sich beim Tauschen?', `${b} · ${a} ist die Tauschaufgabe zu ${a} · ${b}. Das Ergebnis bleibt ${n}.`, big([`${a} · ${b} = ${n}`, `${b} · ${a} = ?`]),
            { fallen: [[a + b, 'operation', 'Das ist plus gerechnet. Bei der Tauschaufgabe bleibt das Ergebnis gleich.'], [n + a, 'regel', `Beim Tauschen kommt nichts dazu. ${b} · ${a} ist genauso viel wie ${a} · ${b}.`], [n + b, 'regel', `Beim Tauschen kommt nichts dazu. ${b} · ${a} ist genauso viel wie ${a} · ${b}.`]] });
        }
        if (s === 2) {
          const a = z(r, 6, 9), b = aus(r, [2, 3]), n = a * b;
          return zahl(`Rechne mit der Tauschaufgabe: ${a} · ${b}`, n, '', `Tausche: ${b} · ${a} ist ${plus(b, a)}.`, `${a} · ${b} ist so viel wie ${b} · ${a}. Und ${b} · ${a} = ${plus(b, a)} = ${n}.`, fd(a, b),
            { fallen: [[a + b, 'operation', `Das ist ${a} + ${b}. Gesucht ist ${a}-mal die ${b}, oder getauscht ${b}-mal die ${a}.`], [n - a, 'schritt', `Da fehlt noch eine ${a}. Getauscht rechnest du ${plus(b, a)}.`]], schritte: [[`Wie viel ist ${plus(b, a)}?`, n]] });
        }
        const a = z(r, 2, 9); let b = z(r, 2, 9); if (b === a) b = a === 9 ? 2 : a + 1;
        return zahl(`Welche Zahl passt? ${a} · ${b} = ▢ · ${a}`, b, '', 'Bei Tauschaufgaben stehen dieselben zwei Zahlen da, nur vertauscht.', `Links stehen ${a} und ${b}. Rechts auch, nur getauscht: ${a} · ${b} = ${b} · ${a}.`, big(`${a} · ${b} = ▢ · ${a}`),
          { fallen: [[a, 'regel', `Die ${a} steht rechts schon da. Es fehlt die andere Zahl der Aufgabe.`], [a * b, 'begriff', `${a * b} ist das Ergebnis. Gesucht ist die Zahl, die den Platz getauscht hat.`]] });
      }
    ]
  });

  // ====================== Kernaufgaben ======================
  const ZWEI = [['Fahrräder', 'Räder', 'Jedes Fahrrad hat 2 Räder.'], ['Kinder', 'Hände', 'Jedes Kind hat 2 Hände.'], ['Vögel', 'Flügel', 'Jeder Vogel hat 2 Flügel.'], ['Hasen', 'Ohren', 'Jeder Hase hat 2 Ohren.']];
  const ZEHN = [['Kinder', 'Finger', 'Jedes Kind hat 10 Finger.'], ['Packungen', 'Eier', 'In jeder Packung sind 10 Eier.'], ['Schachteln', 'Stifte', 'In jeder Schachtel sind 10 Stifte.'], ['Beutel', 'Murmeln', 'In jedem Beutel sind 10 Murmeln.']];
  const schritte5 = a => Array.from({ length: a }, (_, i) => 5 * i + 5).join(', ');

  Fertig('mal2.zwei', {
    merk: 'Mal 2: Zähle in Zweierschritten. Mal 10: Das sind Zehner. 4 · 10 sind 4 Zehner, also 40.',
    clip: [
      ['Schuhe gibt es immer zu zweit: 1 Paar hat 2 Schuhe.', gr(1, 2, 'punkt', 'lila')],
      ['3 Paare sind 2 + 2 + 2 Schuhe. Das ist 3 · 2 = 6.', gr(3, 2, 'punkt', 'lila')],
      ['Zähle in Zweierschritten: 2, 4, 6, 8, 10. Das ist die Reihe mit 2.', { k: 'tafel', mark: [2, 4, 6, 8, 10], von: 1, bis: 10 }],
      ['Jetzt mal 10: Hier liegen 4 Zehnerstangen. Wie viele Würfel sind das?', { k: 'dienes', z: 4, lab: false }, { frage: ['14', '40'], ok: 1 }],
      ['4 Zehner sind 40. Also ist 4 · 10 = 40.', big('4 · 10 = 40')],
      ['Die Reihe mit 10: 10, 20, 30, 40. Immer ein Zehner mehr.', { k: 'tafel', mark: [10, 20, 30, 40], von: 1, bis: 40 }]
    ],
    zeig: [
      ['Wir rechnen 7 · 2. Das sind 7 Paare Socken.', gr(7, 2, 'punkt', 'lila')],
      ['Zähle in Zweierschritten bis zum 7. Paar: 2, 4, 6, 8, 10, 12, 14.', { k: 'tafel', mark: [2, 4, 6, 8, 10, 12, 14], von: 1, bis: 20 }],
      ['7 · 2 = 14.', big('7 · 2 = 14')],
      ['Jetzt 7 · 10. Das sind 7 Zehnerstangen.', { k: 'dienes', z: 7 }],
      ['7 Zehner sind 70. Also ist 7 · 10 = 70.', big('7 · 10 = 70')]
    ],
    anders: [
      ['Mal 2 geht auch mit Verdoppeln: 2 · 7 ist 7 + 7 = 14.', fd(2, 7)],
      ['7 · 2 ist die Tauschaufgabe dazu. Das Ergebnis ist auch 14.', fd(7, 2)],
      ['Mal 10 geht mit Geld: 7 Scheine mit je 10 Euro sind 70 Euro.', geld(1000, 1000, 1000, 1000, 1000, 1000, 1000)]
    ],
    gen: [
      // Reihe mit 2
      (s, r) => {
        if (s === 3) {
          const a = z(r, 3, 10);
          return zahl(`Welche Zahl passt? ▢ · 2 = ${2 * a}`, a, '', `Welche Zahl ergibt verdoppelt ${2 * a}?`, `${a} + ${a} = ${2 * a}. Also ist ${a} · 2 = ${2 * a}.`, big(`▢ · 2 = ${2 * a}`),
            { fallen: [[4 * a, 'operation', `Du hast ${2 * a} verdoppelt. Gesucht ist die Zahl, die verdoppelt ${2 * a} ergibt.`], [2 * a - 2, 'operation', `Du hast 2 abgezogen. Frag dich: Wie oft passt die 2 in die ${2 * a}?`]] });
        }
        const a = s === 1 ? z(r, 1, 5) : z(r, 3, 10), vorn = s === 2 && r() < .5, t = vorn ? `2 · ${a}` : `${a} · 2`;
        const why = a === 1 ? '1 · 2 heißt: Die 2 kommt nur 1-mal vor. Das ist 2.' : s === 1 ? `In Zweierschritten: ${Array.from({ length: a }, (_, i) => 2 * i + 2).join(', ')}. Also ist ${t} = ${2 * a}.` : `${vorn ? t : `${t} ist so viel wie 2 · ${a}. Das`} ist das Doppelte von ${a}: ${a} + ${a} = ${2 * a}.`;
        return zahl(`Wie viel ist ${t}?`, 2 * a, '', s === 1 ? 'Zähle in Zweierschritten.' : `Mal 2 ist das Doppelte. Wie viel ist ${a} + ${a}?`, why, s === 1 ? gr(a, 2, 'ball') : big(`${t} = ?`),
          { fallen: [[a + 2, 'operation', `Das ist ${a} + 2. Mal 2 heißt aber: das Doppelte von ${a}.`], [2 * a + 2, 'rechnen', 'Das ist ein Zweierschritt zu weit. Zähle noch einmal mit.'], ...(a > 1 ? [[2 * a - 2, 'rechnen', 'Das ist ein Zweierschritt zu wenig. Zähle noch einmal mit.']] : [])] });
      },
      // Reihe mit 10
      (s, r) => {
        if (s === 3) {
          const a = z(r, 2, 10);
          return zahl(`Welche Zahl passt? ▢ · 10 = ${10 * a}`, a, '', `Wie viele Zehner stecken in ${10 * a}?`, `${10 * a} sind ${a} Zehner. Also ist ${a} · 10 = ${10 * a}.`, big(`▢ · 10 = ${10 * a}`),
            { fallen: [[10 * a, 'begriff', `${10 * a} ist das Ergebnis. Gesucht ist, wie viele Zehner das sind.`], [10 * a - 10, 'operation', `Du hast 10 abgezogen. Frag dich: Wie viele Zehner stecken in ${10 * a}?`]] });
        }
        const a = s === 1 ? z(r, 2, 5) : z(r, 2, 10), vorn = s === 2 && a < 10 && r() < .5, t = vorn ? `10 · ${a}` : `${a} · 10`;
        return zahl(`Wie viel ist ${t}?`, 10 * a, '', vorn ? `Tausche: ${a} · 10. Das sind ${a} Zehner.` : `Das sind ${a} Zehner. Wie heißt die Zahl?`, `${vorn ? `${t} ist so viel wie ${a} · 10. Das` : t} sind ${a} Zehner. ${a} Zehner sind ${10 * a}.`, s === 1 ? { k: 'dienes', z: a } : big(`${t} = ?`),
          { fallen: [[a + 10, 'operation', `Das ist ${a} + 10. Gesucht sind aber ${a} Zehner.`], [a, 'stelle', `Es sind ${a} Zehner, nicht ${a} Einer. Wie schreibst du ${a} Zehner als Zahl?`], ...(a < 10 ? [[10 * a + 10, 'rechnen', 'Das ist ein Zehner zu viel. Zähle die Zehner noch einmal.']] : [])] });
      },
      // Kleine Geschichten mit 2 und 10
      (s, r) => {
        const k = aus(r, [2, 10]), [wer, was, satz] = aus(r, k === 2 ? ZWEI : ZEHN), a = s === 1 ? z(r, 2, 5) : s === 2 ? z(r, 4, 8) : z(r, 6, 10);
        return zahl(`${a} ${wer}. ${satz} Wie viele ${was} sind es zusammen?`, a * k, '', `Die ${k} kommt ${a}-mal vor. Welche Malaufgabe ist das?`, `${a}-mal die ${k}: ${a} · ${k} = ${a * k}.`, k === 2 ? gr(a, 2) : { k: 'dienes', z: a, lab: false },
          { fallen: [[a + k, 'operation', `${a} + ${k} passt nicht. Die ${k} kommt ${a}-mal vor.`], [a * k - k, 'schritt', `Da fehlt noch eine ${k}. Es sind ${a} ${wer}.`], ...(k === 10 ? [[a, 'begriff', `${a} ist die Zahl der ${wer}. Gefragt sind die ${was}.`]] : [])] });
      }
    ]
  });

  Fertig('mal2.fuenf', {
    merk: 'Die Reihe mit 5 endet immer auf 5 oder 0. Denn zwei Fünfer sind ein Zehner.',
    clip: [
      ['Eine Hand hat 5 Finger. Wie viele Finger haben 3 Hände?', gr(3, 5, 'punkt', 'orange')],
      ['Zähle in Fünferschritten: 5, 10, 15. Also ist 3 · 5 = 15.', big('3 · 5 = 15')],
      ['Die Reihe geht weiter: 20, 25, 30, 35, 40, 45, 50.', reihe5(50)],
      ['Die letzte Ziffer ist immer 5 oder 0. Denn zwei Fünfer sind ein Zehner.', reihe5(50)],
      ['Gehört die 32 zur Reihe mit 5?', big('32'), { frage: ['Ja', 'Nein'], ok: 1 }],
      ['Nein. 32 endet auf 2. In der Reihe stehen daneben 30 und 35.', { k: 'tafel', mark: [30, 35], mark2: [32], von: 21, bis: 40 }]
    ],
    zeig: [
      ['Wir rechnen 7 · 5. Das sind 7 Reihen mit je 5 Punkten.', fd(7, 5)],
      ['Zähle in Fünferschritten mit: 5, 10, 15, 20, 25, 30, 35.', reihe5(35)],
      ['Das waren 7 Schritte. Beim 7. Schritt bist du bei 35.', tab(['Schritt', '1', '2', '3', '4', '5', '6', '7'], ['Zahl', '5', '10', '15', '20', '25', '30', '35'])],
      ['7 · 5 = 35.', big('7 · 5 = 35')]
    ],
    anders: [
      ['6 · 10 kennst du schon. Das sind 60.', fd(6, 10)],
      ['Der Strich teilt das Feld in 2 Hälften. Jede Hälfte ist 6 · 5.', fd(6, 10, { spaltenstrich: 5 })],
      ['Die Hälfte von 60 ist 30. Also ist 6 · 5 = 30.', big(['6 · 10 = 60', '6 · 5 = 30'])]
    ],
    gen: [
      // Reihe mit 5 rechnen
      (s, r) => {
        if (s === 3) {
          const a = z(r, 2, 10);
          return zahl(`Welche Zahl passt? ▢ · 5 = ${5 * a}`, a, '', `Zähle in Fünferschritten bis ${5 * a}. Wie viele Schritte sind es?`, `${schritte5(a)}. Das sind ${a} Schritte. Also ist ${a} · 5 = ${5 * a}.`, big(`▢ · 5 = ${5 * a}`),
            { fallen: [[5 * a - 5, 'operation', `Du hast 5 abgezogen. Frag dich: Wie oft passt die 5 in die ${5 * a}?`], [a + 1, 'rechnen', `Probe: ${a + 1} · 5 = ${5 * a + 5}. Das ist zu viel.`], [a - 1, 'rechnen', `Probe: ${a - 1} · 5 = ${5 * a - 5}. Das ist zu wenig.`]] });
        }
        const a = s === 1 ? z(r, 1, 5) : z(r, 3, 10), vorn = s === 2 && r() < .5, t = vorn ? `5 · ${a}` : `${a} · 5`;
        const halb = s === 2 && a % 2 === 0, zehn = vorn ? `10 · ${a}` : `${a} · 10`, why = a === 1 ? '1 · 5 heißt: Die 5 kommt nur 1-mal vor. Das ist 5.' : halb ? `${zehn} = ${10 * a}. Die Hälfte davon ist ${5 * a}. Also ist ${t} = ${5 * a}.` : `${vorn ? `${t} ist so viel wie ${a} · 5. ` : ''}In Fünferschritten: ${schritte5(a)}. Also ist ${t} = ${5 * a}.`;
        return zahl(`Wie viel ist ${t}?`, 5 * a, '', halb ? `Mal 5 ist die Hälfte von mal 10. Wie viel ist ${zehn}?` : vorn ? `Tausche: ${a} · 5. Zähle ${a} Fünferschritte.` : 'Zähle in Fünferschritten.', why, s === 1 ? fd(a, 5) : big(`${t} = ?`),
          { fallen: [[a + 5, 'operation', `Das ist ${a} + 5, also plus gerechnet. Zähle lieber ${a === 1 ? 'einen Fünferschritt' : `${a} Fünferschritte`}.`], [5 * a + 5, 'rechnen', 'Das ist ein Fünferschritt zu weit. Zähle noch einmal mit.'], ...(a > 1 ? [[5 * a - 5, 'rechnen', 'Das ist ein Fünferschritt zu wenig. Zähle noch einmal mit.']] : [])] });
      },
      // Zahlen der Reihe erkennen
      (s, r) => {
        const k = s === 1 ? z(r, 1, 4) : s === 2 ? z(r, 3, 8) : z(r, 5, 10), n = 5 * k, pic = { k: 'reihe', rows: ['5', '10', '15', '20', '…'] };
        if (s < 3) {
          const f1 = n + aus(r, [1, 2, 3, 4]), f2 = n - aus(r, [1, 2, 3, 4]), satz = x => `${x} endet auf ${x % 10}. In der Reihe mit 5 enden alle Zahlen auf 5 oder 0.`;
          const [e1, e2, e3] = mische(r, [f2, n, f1]);
          return wahl(r, `Welche Zahl gehört zur Reihe mit 5: ${e1}, ${e2} oder ${e3}?`, `${n}`, [[`${f1}`, 'regel', satz(f1)], [`${f2}`, 'regel', satz(f2)]], 'Schau auf die letzte Ziffer.', `${n} = ${k} · 5. Die Zahlen der Reihe mit 5 enden immer auf 5 oder 0.`, pic);
        }
        const x = n - aus(r, [1, 2, 3, 4]), m = n - 5, satz = y => `${y} gehört dazu: ${y / 5} · 5 = ${y}.`;
        const [e1, e2, e3] = mische(r, [m, x, n]);
        return wahl(r, `Welche Zahl gehört nicht zur Reihe mit 5: ${e1}, ${e2} oder ${e3}?`, `${x}`, [[`${n}`, 'regel', satz(n)], [`${m}`, 'regel', satz(m)]], 'Schau auf die letzte Ziffer.', `${x} endet auf ${x % 10}. In der Reihe mit 5 enden alle Zahlen auf 5 oder 0.`, pic);
      },
      // Fünfer im Alltag: Münzen und Hände
      (s, r) => {
        const a = s === 1 ? z(r, 2, 4) : s === 2 ? z(r, 5, 7) : z(r, 8, 10);
        if (r() < .6) return zahl(`Das sind ${a} Münzen mit je 5 Cent. Wie viel Cent sind es zusammen?`, 5 * a, 'ct', 'Jede Münze zählt 5. Zähle in Fünferschritten.', `${a}-mal 5 Cent: ${schritte5(a)}. Das sind ${5 * a} Cent.`, geld(...Array(a).fill(5)),
          { fallen: [[a, 'ablesen', 'Du hast die Münzen gezählt. Jede Münze ist aber 5 Cent wert.'], [5 * a - 5, 'schritt', `Da fehlt noch eine Münze. Es sind ${a} Münzen.`], [a + 5, 'operation', `Das ist ${a} + 5. Die 5 kommt aber ${a}-mal vor.`]] });
        return zahl(`${a} Kinder winken mit einer Hand. Jede Hand hat 5 Finger. Wie viele Finger sind das?`, 5 * a, '', `Die 5 kommt ${a}-mal vor. Welche Malaufgabe ist das?`, `${a}-mal die 5: ${a} · 5 = ${5 * a}.`, fd(a, 5, { c: 'orange' }),
          { fallen: [[a + 5, 'operation', `Das ist ${a} + 5. Die 5 kommt aber ${a}-mal vor.`], [5 * a - 5, 'schritt', `Da fehlt noch eine Hand. Es sind ${a} Hände.`], [10 * a, 'ablesen', 'Jedes Kind winkt nur mit einer Hand. Das sind 5 Finger für jedes Kind.']] });
      }
    ]
  });

  // [Nachbaraufgabe k · b, Kernaufgabe kern · b]
  // ohneKern: b ist selbst keine Kernzahl, damit „k · b“ nicht schon eine Kernaufgabe ist
  const nachbar = (s, r, ohneKern) => { const [k, kern] = aus(r, s < 3 ? [[6, 5], [3, 2]] : [[9, 10], [4, 5]]), b = ohneKern ? aus(r, s === 1 ? [3, 4] : s === 2 ? [6, 7, 8, 9] : [3, 4, 6, 7, 8, 9]) : s === 1 ? z(r, 2, 5) : s === 2 ? z(r, 6, 9) : z(r, 3, 9), mehr = k > kern; return { k, kern, b, mehr, pic: mehr ? fd(k, b, { zeilenstrich: kern }) : fd(kern, b, { zeilenstrich: k }) }; };

  Fertig('mal2.nachbar', {
    merk: 'Kennst du 5 · 4 = 20, dann findest du 6 · 4: noch eine 4 dazu, also 24.',
    clip: [
      ['Emil soll 6 · 4 rechnen. Die Aufgabe kennt er noch nicht.', big('6 · 4 = ?')],
      ['Aber 5 · 4 kennt er. Das ist 20.', fd(5, 4)],
      ['Malaufgaben mit 2, 5 und 10 heißen Kernaufgaben. Sie helfen dir.', big(['5 · 4 = 20', 'Kernaufgabe'])],
      ['6 · 4 hat eine Reihe mehr. Wie viele Punkte kommen dazu?', fd(6, 4, { zeilenstrich: 5 }), { frage: ['4', '6'], ok: 0 }],
      ['Es kommen 4 dazu. 20 + 4 = 24.', fd(6, 4, { zeilenstrich: 5 })],
      ['Also ist 6 · 4 = 24. Das ist die Nachbaraufgabe von 5 · 4.', big(['5 · 4 = 20', '6 · 4 = 24'])],
      ['Eine Reihe weniger geht auch: 9 · 4 ist 10 · 4 minus 4.', fd(10, 4, { zeilenstrich: 9 })]
    ],
    zeig: [
      ['Wir suchen 6 · 7. Die Kernaufgabe daneben ist 5 · 7.', big(['5 · 7', '6 · 7 = ?'])],
      ['5 · 7 = 35. Das sind 5 Reihen mit je 7 Punkten.', fd(5, 7)],
      ['6 · 7 hat eine Reihe mehr. Es kommen 7 Punkte dazu.', fd(6, 7, { zeilenstrich: 5 })],
      ['35 + 7 = 42. Also ist 6 · 7 = 42.', big(['5 · 7 = 35', '35 + 7 = 42', '6 · 7 = 42'])]
    ],
    anders: [
      ['Du hüpfst in Fünferschritten. 10 Sprünge landen bei 50.', nl(0, 50, 5, { 50: '10 · 5' })],
      ['9 Sprünge sind ein Sprung weniger. Geh von 50 um 5 zurück.', { k: 'sprung', von: 50, spruenge: [-5] }],
      ['50 − 5 = 45. Also ist 9 · 5 = 45.', big(['10 · 5 = 50', '9 · 5 = 45'])]
    ],
    gen: [
      // Von der Kernaufgabe zur Nachbaraufgabe rechnen
      (s, r) => {
        const { k, kern, b, mehr, pic } = nachbar(s, r), n = kern * b, e = k * b;
        return zahl(`${kern} · ${b} = ${n}. Wie viel ist ${k} · ${b}?`, e, '', `${k} · ${b} hat eine Reihe ${mehr ? 'mehr' : 'weniger'} als ${kern} · ${b}.`, `${k} · ${b} hat eine Reihe mit ${b} ${mehr ? 'mehr' : 'weniger'}: ${n} ${mehr ? '+' : '−'} ${b} = ${e}.`, pic, {
          fallen: mehr ? [[n + k, 'regel', `Du hast ${k} dazugezählt. Es kommt aber eine Reihe dazu. Wie viele Punkte hat sie?`], [n + 1, 'regel', 'Es kommt eine ganze Reihe dazu, nicht nur ein Punkt.'], [n - b, 'operation', `${k} · ${b} ist mehr als ${kern} · ${b}. Es kommt eine Reihe dazu.`]]
            : [[n - k, 'regel', `Du hast ${k} weggenommen. Es fällt aber eine Reihe weg. Wie viele Punkte hat sie?`], [n - 1, 'regel', 'Es fällt eine ganze Reihe weg, nicht nur ein Punkt.'], [n + b, 'operation', `${k} · ${b} ist weniger als ${kern} · ${b}. Es fällt eine Reihe weg.`]],
          schritte: [['Wie viele Punkte hat eine Reihe?', b], [`Wie viel ist ${n} ${mehr ? '+' : '−'} ${b}?`, e]]
        });
      },
      // Die passende Kernaufgabe finden
      (s, r) => {
        const { k, kern, b, mehr } = nachbar(s, r, true), weit = { 6: 2, 3: 5, 9: 5, 4: 10 }[k];
        return wahl(r, `Welche Kernaufgabe liegt direkt neben ${k} · ${b}?`, `${kern} · ${b}`, [[`${weit} · ${b}`, 'begriff', `Von ${weit} · ${b} bis ${k} · ${b} sind es ${Math.abs(k - weit)} Reihen. Direkt daneben ist es nur eine Reihe mehr oder weniger.`], [`${kern} · ${b + 1}`, 'regel', `Hier hat sich auch die ${b} geändert. Bei der Nachbaraufgabe bleibt sie gleich.`]],
          'Suche eine Aufgabe mit 2, 5 oder 10. Sie hat eine Reihe mehr oder weniger.', `${kern} · ${b} hat nur eine Reihe ${mehr ? 'weniger' : 'mehr'} als ${k} · ${b}. Von dort ist es ein Schritt.`, big(`${k} · ${b}`));
      },
      // Was kommt dazu, was geht weg?
      (s, r) => {
        const { k, kern, b, mehr, pic } = nachbar(s, r), t = `${k} · ${b} = ${kern} · ${b} ${mehr ? '+' : '−'} ▢`;
        return zahl(`Welche Zahl passt? ${t}`, b, '', `Wie viele Punkte hat die eine Reihe, die ${mehr ? 'dazukommt' : 'wegfällt'}?`, `${k} · ${b} hat eine Reihe ${mehr ? 'mehr' : 'weniger'} als ${kern} · ${b}. Eine Reihe hat ${b} Punkte.`, pic,
          { fallen: [[k, 'regel', `${k} ist die Zahl der Reihen. Zähle im Bild die Punkte in einer Reihe.`], [1, 'regel', `Es ist eine ganze Reihe ${mehr ? 'mehr' : 'weniger'}. Wie viele Punkte hat eine Reihe?`], [k * b, 'begriff', `${k * b} ist das Ergebnis von ${k} · ${b}. Gesucht ist nur der Unterschied.`]] });
      }
    ]
  });

  // ====================== Teilen ======================
  const PACK = [
    { was: 'apfel', c: 'rot', d: 'Äpfel', satz: b => `Immer ${b} kommen in eine Tüte. Wie viele Tüten werden voll?` },
    { was: 'stern', c: 'gelb', d: 'Sterne', satz: b => `Immer ${b} kommen auf eine Karte. Wie viele Karten werden voll?` },
    { was: 'ball', c: 'blau', d: 'Bälle', satz: b => `Immer ${b} kommen in ein Netz. Wie viele Netze werden voll?` },
    { was: 'fisch', c: 'orange', d: 'Fische', satz: b => `Immer ${b} schwimmen in einem Glas. Wie viele Gläser braucht man?` }
  ];

  Fertig('mal2.aufteilen', {
    merk: 'Aufteilen: immer 4 in eine Tüte. Verteilen: gerecht an 4 Kinder. Beides ist 12 : 4.',
    clip: [
      ['Mia hat 12 Kekse. Immer 4 kommen in eine Tüte.', menge(12, 'punkt', 'orange')],
      ['Sie füllt Tüte um Tüte. 3 Tüten werden voll.', gr(3, 4, 'punkt', 'orange')],
      ['Das heißt aufteilen. Die zwei Punkte heißen geteilt: 12 : 4 = 3.', big('12 : 4 = 3')],
      ['Jetzt teilen sich 4 Kinder die 12 Kekse gerecht.', menge(12, 'punkt', 'orange')],
      ['Jedes bekommt reihum einen Keks. Wie viele hat jedes am Ende?', gr(4, 1, 'punkt', 'orange'), { frage: ['3', '4'], ok: 0 }],
      ['Jedes Kind hat 3 Kekse. Das heißt verteilen.', gr(4, 3, 'punkt', 'orange')],
      ['Auch das schreibst du 12 : 4 = 3.', big('12 : 4 = 3')]
    ],
    zeig: [
      ['Ali hat 15 Äpfel. Immer 5 kommen in eine Tüte.', menge(15, 'apfel', 'rot')],
      ['Er nimmt 5 weg, dann wieder 5 und noch einmal 5. Jetzt ist nichts mehr da.', big('15 − 5 − 5 − 5 = 0')],
      ['Er konnte 3-mal 5 wegnehmen. Es sind 3 Tüten.', gr(3, 5, 'apfel', 'rot')],
      ['Du schreibst 15 : 5 = 3.', big('15 : 5 = 3')]
    ],
    anders: [
      ['Teile aus wie beim Kartenspiel: 10 Karten für 2 Kinder.', menge(10, 'stern', 'gelb')],
      ['Eine für Ida, eine für Noah. Immer weiter, bis alle verteilt sind.', gr(2, 5, 'stern', 'gelb')],
      ['Jedes Kind hat 5 Karten. Du schreibst 10 : 2 = 5.', big('10 : 2 = 5')]
    ],
    gen: [
      // Aufteilen: immer b in eine Gruppe
      (s, r) => {
        const d = aus(r, PACK), b = s === 1 ? aus(r, [2, 5]) : s === 2 ? z(r, 2, 5) : aus(r, [2, 3, 4, 5, 10]), a = s === 1 ? z(r, 2, 4) : s === 2 ? z(r, 2, 6) : z(r, 4, Math.min(9, 50 / b)), n = a * b;
        return zahl(`${n} ${d.d}. ${d.satz(b)}`, a, '', `Nimm immer ${b} weg. Wie oft geht das?`, `Du kannst ${a}-mal ${b} wegnehmen, dann ist nichts mehr da. Also ${n} : ${b} = ${a}.`, s < 3 ? menge(n, d.was, d.c) : big(`${n} : ${b} = ?`),
          { fallen: [[b, 'begriff', `${b} sind in einer Gruppe. Gefragt ist, wie viele Gruppen es werden.`], [n - b, 'operation', `Du hast nur einmal ${b} weggenommen. Nimm so oft ${b} weg, bis nichts mehr da ist.`]] });
      },
      // Verteilen: gerecht an k Kinder
      (s, r) => {
        const d = aus(r, ['Kekse', 'Karten', 'Murmeln', 'Nüsse', 'Sticker']), k = s === 1 ? aus(r, [2, 5]) : s === 2 ? z(r, 2, 5) : aus(r, [3, 4, 5, 6, 10]), e = s === 1 ? z(r, 2, 4) : s === 2 ? z(r, 2, 6) : z(r, 3, Math.min(9, 50 / k)), n = k * e;
        return zahl(`${n} ${d} werden gerecht an ${k} Kinder verteilt. Wie viele bekommt jedes Kind?`, e, '', 'Gib reihum jedem Kind eins. Mach weiter, bis alles verteilt ist.', `Jedes Kind bekommt ${e}. Probe: ${k} · ${e} = ${n}. Also ${n} : ${k} = ${e}.`, teile(n, ...Array(k).fill('?')),
          { fallen: [[k, 'begriff', `${k} ist die Zahl der Kinder. Gefragt ist, wie viele jedes Kind bekommt.`], [n - k, 'operation', 'Du hast abgezogen. Beim Verteilen bekommt jedes Kind gleich viele.']] });
      },
      // Teilen als mehrfaches Wegnehmen
      (s, r) => {
        const a = s === 1 ? z(r, 2, 3) : s === 2 ? z(r, 3, 4) : z(r, 4, 5), b = s === 1 ? z(r, 2, 5) : z(r, 3, 9), n = a * b, kette = `${n}${` − ${b}`.repeat(a)} = 0`;
        return zahl(`${kette}. Wie viel ist ${n} : ${b}?`, a, '', `Zähle, wie oft die ${b} abgezogen wird.`, `Die ${b} wird ${a}-mal abgezogen, dann ist nichts mehr da. Also ${n} : ${b} = ${a}.`, big([kette, `${n} : ${b} = ?`]),
          { fallen: [[b, 'begriff', `${b} ist die Zahl, die immer weggeht. Gefragt ist, wie oft sie weggeht.`], [0, 'ablesen', 'Die 0 sagt nur: Es bleibt nichts übrig. Zähle, wie oft abgezogen wird.'], [n - b, 'schritt', `Das ist nur der erste Schritt. Zähle, wie oft die ${b} abgezogen wird.`]] });
      }
    ]
  });

  Fertig('mal2.umkehr', {
    merk: 'Bei 12 : 4 fragst du: Wie oft passt die 4 in die 12? 3 · 4 = 12, also 12 : 4 = 3.',
    clip: [
      ['Lena klebt 3 Reihen mit je 4 Sternen. Das sind 3 · 4 = 12.', fd(3, 4, { was: 'stern', c: 'gelb' })],
      ['Jetzt rückwärts: 12 Sterne in Vierer-Reihen. Wie viele Reihen sind es?', fd(3, 4, { was: 'stern', c: 'gelb' })],
      ['Es sind 3 Reihen. Also ist 12 : 4 = 3.', big(['3 · 4 = 12', '12 : 4 = 3'])],
      ['Mal und geteilt gehören zusammen. Das sind Umkehraufgaben.', big(['3 · 4 = 12', '12 : 4 = 3'])],
      ['Du suchst 20 : 5. Frag dich: Wie oft passt die 5 in die 20?', big('▢ · 5 = 20'), { frage: ['4-mal', '5-mal'], ok: 0 }],
      ['4 · 5 = 20. Also ist 20 : 5 = 4.', fd(4, 5)]
    ],
    zeig: [
      ['Wir suchen 35 : 5.', big('35 : 5 = ?')],
      ['Frag andersherum: Wie oft passt die 5 in die 35?', big('▢ · 5 = 35')],
      ['Geh die Reihe mit 5 durch: 5, 10, 15, 20, 25, 30, 35. Das ist die 7. Zahl.', reihe5(35)],
      ['7 · 5 = 35. Also ist 35 : 5 = 7.', big(['7 · 5 = 35', '35 : 5 = 7'])]
    ],
    anders: [
      ['Ein Punktefeld zeigt 4 Aufgaben auf einmal.', fd(2, 7)],
      ['2 Reihen mit je 7 Punkten: 2 · 7 = 14 und 7 · 2 = 14.', big(['2 · 7 = 14', '7 · 2 = 14'])],
      ['Teile die 14 Punkte in Siebener: 14 : 7 = 2. Oder in Zweier: 14 : 2 = 7.', big(['14 : 7 = 2', '14 : 2 = 7'])]
    ],
    gen: [
      // Teilen über die Malaufgabe
      (s, r) => {
        const [a, b] = s === 1 ? [z(r, 2, 5), aus(r, [2, 5, 10])] : s === 2 ? [z(r, 3, 10), aus(r, [2, 5, 10])] : [aus(r, [2, 5, 10]), z(r, 3, 9)], n = a * b;
        return zahl(`Wie viel ist ${n} : ${b}?`, a, '', `Frag andersherum: Wie oft passt die ${b} in die ${n}?`, `${a} · ${b} = ${n}. Also ist ${n} : ${b} = ${a}.`, big([`▢ · ${b} = ${n}`, `${n} : ${b} = ?`]), {
          fallen: [[n - b, 'operation', `Das ist ${n} − ${b}. Beim Teilen fragst du: Wie oft passt die ${b} in die ${n}?`], ...((a + 1) * b <= 100 ? [[a + 1, 'rechnen', `Probe: ${a + 1} · ${b} = ${(a + 1) * b}. Das ist mehr als ${n}.`]] : []), [a - 1, 'rechnen', `Probe: ${a - 1} · ${b} = ${(a - 1) * b}. Das ist weniger als ${n}.`]],
          schritte: [[`Welche Zahl passt? ▢ · ${b} = ${n}`, a]]
        });
      },
      // Aus der Malaufgabe die Geteiltaufgabe ablesen
      (s, r) => {
        const a = s === 1 ? z(r, 2, 5) : s === 2 ? z(r, 3, 6) : z(r, 6, 9); let b = s === 1 ? z(r, 2, 5) : s === 2 ? z(r, 4, 9) : z(r, 6, 9); if (b === a) b = a === 9 ? 7 : a + 1;
        const n = a * b, durch = s === 3 ? a : b, e = n / durch;
        return zahl(`${a} · ${b} = ${n}. Wie viel ist ${n} : ${durch}?`, e, '', 'Mal und geteilt sind Umkehraufgaben. Die drei Zahlen bleiben dieselben.', durch === b ? `${n} Punkte in Reihen mit je ${b}: Das sind ${a} Reihen. Also ${n} : ${b} = ${a}.` : `${n} Punkte in ${a} gleich lange Reihen geteilt: In jeder sind ${b}. Also ${n} : ${a} = ${b}.`, fd(a, b),
          { fallen: [[durch, 'begriff', `Durch ${durch} wird geteilt. Gesucht ist die andere Zahl aus der Malaufgabe.`], [n, 'begriff', `${n} sind alle Punkte zusammen. Sie werden geteilt.`], [n - durch, 'operation', `Das ist ${n} − ${durch}. Geteilt fragt: Wie oft passt die ${durch} in die ${n}?`]] });
      },
      // Aufgabenfamilie und Probe
      (s, r) => {
        if (s < 3) {
          const a = s === 1 ? z(r, 2, 5) : z(r, 3, 9); let b = aus(r, [2, 5, 10]); if (b === a) b = a === 10 ? 5 : 10;
          const n = a * b;
          return wahl(r, `Welche Umkehraufgabe gehört zu ${a} · ${b} = ${n}?`, `${n} : ${b} = ${a}`, [[`${n} − ${b} = ${n - b}`, 'operation', 'Die Umkehrung von mal ist geteilt, nicht minus.'], [`${b} : ${n} = ${a}`, 'begriff', 'Beim Teilen steht die ganze Menge vorn. Welche Zahl ist hier die ganze Menge?']],
            'Mal und geteilt sind Umkehraufgaben. Die drei Zahlen bleiben dieselben.', `${a} · ${b} = ${n}. Umgekehrt passt die ${b} genau ${a}-mal in die ${n}: ${n} : ${b} = ${a}.`, fd(a, b));
        }
        const [name] = aus(r, NAMEN), b = aus(r, [2, 5, 10]), a = z(r, 3, 9), n = a * b, x = aus(r, [a, a, a - 1, a + 1]), ok = x === a;
        return wahl(r, `${name} rechnet ${n} : ${b} = ${x}. Prüfe mit mal. Stimmt das?`, ok ? `Ja, ${a} · ${b} = ${n}` : `Nein, ${x} · ${b} = ${x * b}`, ok ? [[`Nein, ${a} · ${b} = ${n + b}`, 'rechnen', `Rechne selbst nach: Wie viel ist ${a} · ${b}?`]] : [[`Ja, ${x} · ${b} = ${n}`, 'rechnen', `Rechne selbst nach: Wie viel ist ${x} · ${b}?`]],
          `Rechne zur Probe ${x} · ${b}. Kommt ${n} heraus?`, ok ? `Probe: ${a} · ${b} = ${n}. Das passt. Also stimmt ${n} : ${b} = ${a}.` : `Probe: ${x} · ${b} = ${x * b}, nicht ${n}. Richtig ist ${n} : ${b} = ${a}.`, big(`${n} : ${b} = ${x}`));
      }
    ]
  });

  // Geschichten: [Satz, Frage]. mal: a Gruppen mit je b. auf: n in Gruppen mit je b. ver: n auf a Gruppen.
  const GESCH = [
    { mal: (a, b) => [`${a} Tüten. In jeder sind ${b} Äpfel.`, 'Wie viele Äpfel sind es zusammen?'], auf: (n, b) => [`${n} Äpfel. Immer ${b} kommen in eine Tüte.`, 'Wie viele Tüten werden voll?'], ver: (n, a) => [`${n} Äpfel werden gerecht auf ${a} Tüten verteilt.`, 'Wie viele Äpfel sind in jeder Tüte?'] },
    { mal: (a, b) => [`${a} Tische. An jedem sitzen ${b} Kinder.`, 'Wie viele Kinder sind es zusammen?'], auf: (n, b) => [`${n} Kinder. An jedem Tisch sitzen ${b}.`, 'Wie viele Tische braucht man?'], ver: (n, a) => [`${n} Kinder setzen sich gleichmäßig an ${a} Tische.`, 'Wie viele Kinder sitzen an jedem Tisch?'] },
    { mal: (a, b) => [`${a} Teller. Auf jedem liegen ${b} Kekse.`, 'Wie viele Kekse sind es zusammen?'], auf: (n, b) => [`${n} Kekse. Immer ${b} kommen auf einen Teller.`, 'Wie viele Teller werden voll?'], ver: (n, a) => [`${n} Kekse werden gerecht an ${a} Kinder verteilt.`, 'Wie viele Kekse bekommt jedes Kind?'] },
    { mal: (a, b) => [`${a} Vasen. In jeder stehen ${b} Blumen.`, 'Wie viele Blumen sind es zusammen?'], auf: (n, b) => [`${n} Blumen. Immer ${b} kommen in eine Vase.`, 'Wie viele Vasen braucht man?'], ver: (n, a) => [`${n} Blumen werden gerecht auf ${a} Vasen verteilt.`, 'Wie viele Blumen stehen in jeder Vase?'] },
    { mal: (a, b) => [`${a} Schachteln. In jeder sind ${b} Stifte.`, 'Wie viele Stifte sind es zusammen?'], auf: (n, b) => [`${n} Stifte. Immer ${b} kommen in eine Schachtel.`, 'Wie viele Schachteln werden voll?'], ver: (n, a) => [`${n} Stifte werden gerecht an ${a} Kinder verteilt.`, 'Wie viele Stifte bekommt jedes Kind?'] }
  ];
  const kern = (s, r) => s === 1 ? [z(r, 2, 5), aus(r, [2, 5])] : s === 2 ? mische(r, [z(r, 3, 9), aus(r, [2, 5, 10])]) : mische(r, [aus(r, [3, 4, 6, 9]), z(r, 3, 6)]);
  /** Eine Geschichte mit allem, was die Aufgaben brauchen */
  const geschichte = (s, r) => {
    const g = aus(r, GESCH), art = aus(r, ['mal', 'auf', 'ver']), [a0, b] = kern(s, r), a = a0 === 2 && b === 2 ? 3 : a0, n = a * b; // 2 · 2 wäre auch 2 + 2
    if (art === 'mal') { const [satz, frage] = g.mal(a, b); return { art, satz, frage, a, b, n, rechnung: `${a} · ${b}`, e: n, pic: teile('?', ...Array(a).fill(b)), why: `Die ${b} kommt ${a}-mal vor. Mehrmals gleich viel heißt mal: ${a} · ${b} = ${n}.` }; }
    if (art === 'auf') { const [satz, frage] = g.auf(n, b); return { art, satz, frage, a, b, n, t: b, rechnung: `${n} : ${b}`, e: a, pic: teile(n, b, b, '…'), why: `${n} werden in Gruppen mit je ${b} aufgeteilt. Das heißt geteilt: ${n} : ${b} = ${a}.` }; }
    const [satz, frage] = g.ver(n, a); return { art, satz, frage, a, b, n, t: a, rechnung: `${n} : ${a}`, e: b, pic: teile(n, ...Array(a).fill('?')), why: `${n} werden gerecht in ${a} gleiche Teile geteilt: ${n} : ${a} = ${b}.` };
  };
  const PAARE = [['Teller', 'Kekse', 'Keksen'], ['Tüten', 'Äpfel', 'Äpfeln'], ['Schachteln', 'Stifte', 'Stiften'], ['Vasen', 'Blumen', 'Blumen']];

  Fertig('mal2.sach', {
    merk: 'Mehrmals gleich viel: mal. Aufteilen oder gerecht verteilen: geteilt.',
    clip: [
      ['Ben kauft 3 Netze. In jedem sind 5 Orangen.', gr(3, 5, 'apfel', 'orange')],
      ['Jedes Netz ist gleich voll. Die 5 kommt 3-mal vor.', gr(3, 5, 'apfel', 'orange')],
      ['Mehrmals gleich viel heißt mal: 3 · 5 = 15.', big('3 · 5 = 15')],
      ['Jetzt verteilt Ben die 15 Orangen gerecht an 3 Kinder.', menge(15, 'apfel', 'orange')],
      ['Welche Rechnung passt jetzt?', menge(15, 'apfel', 'orange'), { frage: ['15 · 3', '15 : 3'], ok: 1 }],
      ['Es wird verteilt. Das heißt geteilt: 15 : 3 = 5.', teile(15, 5, 5, 5)],
      ['Frag zuerst: Was passiert in der Geschichte?', tab(['Was passiert?', 'Rechne'], ['mehrmals gleich viel', '·'], ['aufteilen, verteilen', ':'])]
    ],
    zeig: [
      ['20 Kinder essen. An jedem Tisch sitzen 5. Wie viele Tische sind es?', menge(20)],
      ['Was passiert? Die Kinder werden in Fünfer-Gruppen aufgeteilt.', gr(4, 5)],
      ['Aufteilen heißt geteilt. Du rechnest 20 : 5.', big('20 : 5')],
      ['4 · 5 = 20, also 20 : 5 = 4. Es sind 4 Tische.', big('20 : 5 = 4')]
    ],
    anders: [
      ['Überlege vor dem Rechnen: Wird es am Ende mehr oder weniger?', big('mehr oder weniger?')],
      ['4 Tüten mit je 2 Äpfeln: Zusammen sind es mehr als 2. Also mal: 4 · 2 = 8.', gr(4, 2, 'apfel', 'rot')],
      ['8 Äpfel für 4 Kinder: Jedes hat weniger als 8. Also geteilt: 8 : 4 = 2.', teile(8, 2, 2, 2, 2)]
    ],
    gen: [
      // Welche Rechnung passt zur Geschichte?
      (s, r) => {
        const g = geschichte(s, r), { a, b, n, t } = g;
        return wahl(r, `${g.satz} Welche Rechnung passt?`, g.rechnung, g.art === 'mal'
          ? [[`${a} + ${b}`, 'operation', `Die ${b} kommt ${a}-mal vor. Mehrmals gleich viel heißt mal.`], [`${Math.max(a, b)} − ${Math.min(a, b)}`, 'operation', 'Hier wird nichts weggenommen. Es kommt mehrmals gleich viel zusammen.']]
          : [[`${n} · ${t}`, 'operation', `Es werden nicht mehr. Die ${n} werden in gleiche Teile geteilt.`], [`${n} − ${t}`, 'operation', `Es wird nicht nur einmal ${t} weggenommen. Alles wird gleichmäßig geteilt.`]],
        'Kommt mehrmals gleich viel zusammen? Oder wird etwas in gleiche Teile geteilt?', g.why, g.pic);
      },
      // Die Geschichte ausrechnen
      (s, r) => {
        const g = geschichte(s, r), { a, b, n, t } = g;
        return zahl(`${g.satz} ${g.frage}`, g.e, '', 'Kommt mehrmals gleich viel zusammen? Oder wird etwas in gleiche Teile geteilt?', g.why, g.pic, {
          fallen: g.art === 'mal' ? [[a + b, 'operation', `Das ist ${a} + ${b}. Die ${b} kommt aber ${a}-mal vor: ${a} · ${b}.`], [n - b, 'schritt', `Da fehlt noch eine ${b}. Die ${b} kommt ${a}-mal vor.`]]
            : [[n - t, 'operation', 'Du hast abgezogen. Hier wird aber in gleiche Teile geteilt.'], [t, 'begriff', `Die ${t} steht schon in der Geschichte. Gesucht ist das Ergebnis von ${n} : ${t}.`], ...(n * t <= 100 ? [[n * t, 'operation', 'Du hast malgenommen. Es werden aber nicht mehr, es wird geteilt.']] : [])]
        });
      },
      // Welche Geschichte passt zur Rechnung?
      (s, r) => {
        const [g, d, dat] = aus(r, PAARE), [a0, b] = kern(s, r), a = a0 === 2 && b === 2 ? 3 : a0, n = a * b; // 2 · 2 wäre auch 2 + 2
        if (r() < .5) return wahl(r, `Welche Geschichte passt zu ${a} · ${b}?`, `${a} ${g} mit je ${b} ${dat}.`, [[`${a} ${d} und noch ${b} ${d} dazu.`, 'operation', `Das wäre ${a} + ${b}. Bei mal kommt dieselbe Zahl mehrmals vor.`], [`${n} ${d}, verteilt auf ${a} ${g}.`, 'operation', `Das wäre ${n} : ${a}. Da wird geteilt.`]],
          'Bei mal kommt dieselbe Zahl mehrmals vor.', `${a} · ${b} heißt ${a}-mal die ${b}: ${a} ${g} mit je ${b} ${dat}.`, big(`${a} · ${b}`));
        return wahl(r, `Welche Geschichte passt zu ${n} : ${a}?`, `${n} ${d}, gerecht verteilt auf ${a} ${g}.`, [[`${n} ${g} mit je ${a} ${dat}.`, 'operation', `Das wäre ${n} · ${a}. Da werden es viel mehr.`], [`${n} ${d}, ${a} davon werden verschenkt.`, 'operation', `Das wäre ${n} − ${a}. Beim Teilen entstehen gleiche Teile.`]],
          'Bei geteilt wird eine Menge in gleiche Teile zerlegt.', `${n} : ${a} heißt: ${n} werden in ${a} gleiche Teile geteilt. In jedem Teil sind ${b}.`, big(`${n} : ${a}`));
      }
    ]
  });

  // ====================== Geld ======================
  const summe = l => l.reduce((a, b) => a + b, 0), ab = l => [...l].sort((a, b) => b - a);
  /** Betrag mit möglichst großen Stücken legen */
  const passend = (betrag, muenzen) => { const o = []; for (const m of ab(muenzen)) while (betrag >= m) { o.push(m); betrag -= m; } return o; };
  const stueck = v => v < 100 ? `${v}-Cent-Münze` : v <= 200 ? `${v / 100}-Euro-Münze` : `${v / 100}-Euro-Schein`;
  const stuecke = v => v <= 200 ? `${stueck(v)}n` : `${stueck(v)}e`, einStueck = v => `${v <= 200 ? 'eine' : 'ein'} ${stueck(v)}`;
  const WAREN = ['Ein Apfel', 'Ein Brötchen', 'Eine Brezel', 'Ein Lolli', 'Ein Radiergummi', 'Ein Bleistift', 'Eine Banane', 'Ein Sticker'];
  const TAUSCH = [
    [[50, 100], [10, 50], [5, 10], [10, 20], [1, 5], [5, 20], [2, 10], [1, 2]],
    [[10, 100], [20, 100], [100, 500], [200, 1000], [500, 1000], [500, 2000], [1000, 2000], [1000, 5000], [2000, 10000], [5000, 10000]],
    [[5, 100], [2, 20], [5, 50], [1, 10], [1, 20], [500, 5000], [1000, 10000], [200, 2000], [500, 10000]]
  ];

  Fertig('groessen2.geld', {
    merk: '1 Euro sind 100 Cent. Zähle Euro und Cent getrennt, die großen Stücke zuerst.',
    clip: [
      ['Noah leert sein Sparschwein. Wie viel Geld ist das?', geld(200, 50, 20, 10)],
      ['Zähle Euro und Cent getrennt. Die Euro zuerst: 2 Euro.', geld(200)],
      ['Dann die Cent. Fang groß an: 50, 70, 80 Cent.', geld(50, 20, 10)],
      ['Noah hat 2 Euro 80 Cent.', big('2 € 80 ct')],
      ['Oma gibt ihm zwei Münzen mit je 50 Cent. Wie viel ist das?', geld(50, 50), { frage: ['50 Cent', '100 Cent'], ok: 1 }],
      ['50 + 50 = 100. Und 100 Cent sind genau 1 Euro.', big('100 ct = 1 €')],
      ['Jetzt hat Noah 3 Euro 80 Cent.', geld(200, 100, 50, 20, 10)]
    ],
    zeig: [
      ['Wie viel Geld ist das? Sortiere: erst Scheine, dann Euro-Münzen, dann Cent.', geld(1000, 500, 200, 50, 20, 5)],
      ['Zähle die Euro: 10, 15, 17. Das sind 17 Euro.', geld(1000, 500, 200)],
      ['Zähle die Cent: 50, 70, 75. Das sind 75 Cent.', geld(50, 20, 5)],
      ['Zusammen sind es 17 Euro 75 Cent.', big('17 € 75 ct')]
    ],
    anders: [
      ['Viele Münzen sind nicht immer viel Geld. Hier liegen 5 Münzen.', geld(10, 10, 10, 10, 10)],
      ['5 Zehner sind 50 Cent. Diese eine Münze ist mehr wert: 1 Euro.', geld(100)],
      ['Es zählt, was auf der Münze steht: die Zahl und Euro oder Cent. Nicht, wie viele es sind.', tab(['Münzen', 'Wert'], ['5 Stück', '50 ct'], ['1 Stück', '1 €'])]
    ],
    gen: [
      // Geld zählen
      (s, r) => {
        if (s === 3) {
          const eu = aus(r, [[200], [100], [200, 100], [200, 200], [500], [500, 200], [500, 100], [1000, 200], [1000, 500]]), ce = ab(mische(r, [50, 20, 20, 10, 5]).slice(0, z(r, 2, 3))), E = summe(eu) / 100, c = summe(ce);
          return wahl(r, 'Wie viel Geld ist das?', `${E} Euro ${c} Cent`, [[`${c} Euro ${E} Cent`, 'einheit', 'Du hast Euro und Cent vertauscht. Die großen Münzen und die Scheine sind Euro.'], ...(E + c <= 100 ? [[`${E + c} Cent`, 'einheit', 'Du hast Euro und Cent zusammengezählt. Zähle die Euro für sich und die Cent für sich.']] : [])],
            'Zähle erst die Euro. Zähle dann die Cent.', `Euro: ${eu.length > 1 ? `${eu.map(v => v / 100).join(' + ')} = ${E}` : E}. Cent: ${ce.join(' + ')} = ${c}. Zusammen ${E} Euro ${c} Cent.`, geld(...eu, ...ce));
        }
        const euro = s === 2 && r() < .5, l = euro ? ab(mische(r, [5000, 2000, 1000, 1000, 500, 500, 200, 200, 100]).slice(0, z(r, 2, 4))) : ab(mische(r, s === 1 ? [50, 20, 20, 10, 10, 5] : [50, 20, 20, 10, 5, 5, 2, 2, 1]).slice(0, s === 1 ? z(r, 2, 3) : z(r, 3, 4)));
        const w = l.map(v => euro ? v / 100 : v), n = summe(w), e = euro ? 'Euro' : 'Cent', st = euro ? 'Stücke' : 'Münzen';
        return zahl(`Wie viel ${e} sind das?`, n, euro ? '€' : 'ct', euro ? 'Fang mit dem größten Stück an und zähle weiter.' : 'Fang mit der größten Münze an und zähle weiter.', `${w.join(' + ')} = ${n}. Es sind ${n} ${e}.`, geld(...l), {
          fallen: [[l.length, 'ablesen', `Du hast die ${st} gezählt. Lies die Zahlen darauf und zähle sie zusammen.`], [n - w.at(-1), 'schritt', `Da fehlt noch das kleinste Stück. Es sind ${l.length} ${st}.`]],
          schritte: l.length > 2 ? [['Wie viel sind die zwei größten Stücke zusammen?', w[0] + w[1]], ['Wie viel ist es mit allen anderen dazu?', n]] : [['Wie viel sind beide Stücke zusammen?', n]]
        });
      },
      // Passend bezahlen
      (s, r) => {
        const ware = aus(r, WAREN);
        if (s === 3) {
          const E = z(r, 1, 4), c = 10 * z(r, 1, 9), m = [200, 100, 50, 20, 10], p = passend(100 * E + c, m);
          return T('zahle', `${ware} und ein Saft kosten ${E} Euro ${c} Cent. Lege das Geld passend hin.`, 'Lege zuerst die Euro. Lege dann die Cent dazu.', `Zum Beispiel so: ${p.filter(v => v >= 100).map(v => v / 100).join(' + ')} Euro und ${p.filter(v => v < 100).join(' + ')} Cent.`, { betrag: 100 * E + c, muenzen: m });
        }
        let b = s === 1 ? 5 * z(r, 3, 19) : z(r, 11, 99); if (s === 2 && b % 5 === 0) b += aus(r, [1, 2, 3, 4]);
        const m = s === 1 ? [50, 20, 10, 5] : [50, 20, 10, 5, 2, 1], p = passend(b, m);
        return T('zahle', `${ware} kostet ${b} Cent. Lege das Geld passend hin.`, 'Fang mit der größten Münze an, die noch passt.', `Zum Beispiel so: ${p.join(' + ')} = ${b}.`, { betrag: b, muenzen: m });
      },
      // Geld wechseln
      (s, r) => {
        const [k, g] = aus(r, TAUSCH[s - 1]), n = g / k, f = g <= 100 ? 1 : 100, kv = k / f, gv = g / f, e = f === 1 ? 'Cent' : 'Euro', sch = { 1: 'Einer', 2: 'Zweier', 5: 'Fünfer', 10: 'Zehner', 20: 'Zwanziger', 50: 'Fünfziger' }[kv] + 'schritten';
        return zahl(`Wie viele ${stuecke(k)} sind so viel wert wie ${einStueck(g)}?`, n, '', g === 100 ? `1 Euro sind 100 Cent. Zähle in ${sch} bis 100.` : `Zähle in ${sch} bis ${gv}.`, `${n}-mal ${kv} ${e} sind ${gv} ${e}.${g === 100 ? ' Und 100 Cent sind 1 Euro.' : ''}`, geld(g), {
          fallen: [...((n + 1) * kv <= 100 ? [[n + 1, 'rechnen', `${n + 1}-mal ${kv} ${e} sind ${(n + 1) * kv} ${e}. Das ist zu viel.`]] : []), ...(n > 2 ? [[n - 1, 'rechnen', `${n - 1}-mal ${kv} ${e} sind ${(n - 1) * kv} ${e}. Das ist zu wenig.`]] : []), ...(g === 100 && 10 % k === 0 ? [[10 / k, 'einheit', '1 Euro sind 100 Cent, nicht 10 Cent.']] : [])]
        });
      }
    ]
  });

  Fertig('groessen2.wechsel', {
    merk: 'Rückgeld findest du durch Ergänzen: Zähle vom Preis hoch bis zum gegebenen Geld.',
    clip: [
      ['Ida kauft ein Eis für 70 Cent. Sie gibt einen Euro.', geld(100)],
      ['Das ist zu viel. Ida bekommt Geld zurück: das Rückgeld.', big(['Preis: 70 ct', 'gegeben: 1 €'])],
      ['1 Euro sind 100 Cent. Zähle vom Preis hoch bis 100.', { k: 'sprung', von: 70, spruenge: [30], bogen: ['?'] }],
      ['70 und 10 sind 80. Wie viel fehlt dann noch bis 100?', { k: 'sprung', von: 70, spruenge: [10, 20], bogen: ['+ 10', '?'] }, { frage: ['20', '30'], ok: 0 }],
      ['Noch 20. 10 und 20 sind 30: Ida bekommt 30 Cent zurück.', geld(20, 10)],
      ['Probe: Preis und Rückgeld sind zusammen 1 Euro. 70 + 30 = 100.', big('70 + 30 = 100')]
    ],
    zeig: [
      ['Ein Heft kostet 45 Cent. Ben zahlt mit einem Euro. Das sind 100 Cent.', geld(100)],
      ['Zähle vom Preis hoch. Erst bis zum nächsten Zehner: 45 + 5 = 50.', { k: 'sprung', von: 45, spruenge: [5] }],
      ['Dann weiter bis 100: 50 + 50 = 100.', { k: 'sprung', von: 45, spruenge: [5, 50] }],
      ['5 und 50 sind 55. Ben bekommt 55 Cent zurück.', geld(50, 5)]
    ],
    anders: [
      ['Du kannst auch wegnehmen. Tausche einen Euro in 10 Zehner.', geld(...Array(10).fill(10))],
      ['Ein Apfel kostet 40 Cent. Gib 4 Zehner ab.', geld(10, 10, 10, 10)],
      ['Es bleiben 6 Zehner. Das Rückgeld ist 60 Cent.', geld(10, 10, 10, 10, 10, 10)]
    ],
    gen: [
      // Rückgeld ausrechnen
      (s, r) => {
        const [name, pron] = aus(r, NAMEN), euro = s === 3 && r() < .5;
        const G = euro ? aus(r, [20, 50]) : 100, p = euro ? (G === 20 ? z(r, 3, 18) : z(r, 21, 47)) : s === 1 ? 10 * z(r, 1, 9) : s === 2 ? 10 * z(r, 1, 9) + 5 : 10 * z(r, 1, 8) + aus(r, [1, 2, 3, 4, 6, 7, 8, 9]);
        const e = euro ? 'Euro' : 'Cent', rest = G - p, zn = Math.ceil(p / 10) * 10, glatt = p % 10 === 0 || zn === G;
        return zahl(`${euro ? aus(r, ['Ein Buch', 'Ein Ball', 'Ein Spiel', 'Eine Mütze']) : aus(r, WAREN)} kostet ${p} ${e}. ${name} gibt ${euro ? `${G} Euro` : 'einen Euro'}. Wie viel ${e} bekommt ${pron} zurück?`, rest, euro ? '€' : 'ct', euro ? `Zähle von ${p} hoch bis ${G}.` : `1 Euro sind 100 Cent. Zähle von ${p} hoch bis 100.`,
          glatt ? `Von ${p} bis ${G} fehlen ${rest}. Probe: ${p} + ${rest} = ${G}.` : `${p} + ${zn - p} = ${zn}, und ${zn} + ${G - zn} = ${G}. Zusammen sind das ${zn - p} + ${G - zn} = ${rest} ${e}.`, geld(euro ? G * 100 : 100), {
            fallen: [[p, 'begriff', 'Das ist der Preis. Gefragt ist das Geld, das zurückkommt.'], [rest + 10, 'rechnen', G < 100 ? `Probe: ${p} + ${rest + 10} = ${G + 10}. Das ist 10 zu viel.` : `Das sind 10 zu viel. Zähle noch einmal von ${p} hoch bis 100.`], ...(rest > 10 ? [[rest - 10, 'rechnen', `Probe: ${p} + ${rest - 10} = ${G - 10}. Das ist 10 zu wenig.`]] : [])],
            schritte: glatt ? [[`Wie viel fehlt von ${p} bis ${G}?`, rest]] : [[`Wie viel fehlt von ${p} bis ${zn}?`, zn - p], [`Wie viel fehlt von ${zn} bis ${G}?`, G - zn], ['Wie viel ist das zusammen?', rest]]
          });
      },
      // Rückgeld hinlegen
      (s, r) => {
        const [name] = aus(r, NAMEN), p = s === 1 ? aus(r, [10, 20, 30, 40, 60, 70, 80, 90]) : s === 2 ? 10 * z(r, 1, 9) + 5 : 10 * z(r, 1, 8) + aus(r, [1, 2, 3, 4, 6, 7, 8, 9]), rest = 100 - p, m = s === 1 ? [50, 20, 10] : s === 2 ? [50, 20, 10, 5] : [50, 20, 10, 5, 2, 1], l = passend(rest, m);
        return T('zahle', `${aus(r, WAREN)} kostet ${p} Cent. ${name} gibt einen Euro. Lege das Rückgeld hin.`, `1 Euro sind 100 Cent. Zähle von ${p} hoch bis 100.`, `Von ${p} bis 100 fehlen ${rest}. ${l.length > 1 ? `Zum Beispiel so: ${l.join(' + ')} = ${rest}.` : `Das ist genau eine Münze mit ${rest} Cent.`}`,
          { betrag: rest, muenzen: m, pic: geld(100), fallen: [[p / 100, 'begriff', `Du hast den Preis gelegt. Gesucht ist das Rückgeld: von ${p} hoch bis 100.`]] });
      },
      // Reicht das Geld? Wie viel fehlt?
      (s, r) => {
        const [name] = aus(r, NAMEN), ware = aus(r, WAREN);
        if (s === 3) {
          const p = z(r, 35, 99), h = p - z(r, 6, 28);
          return zahl(`${name} hat ${h} Cent. ${ware} kostet ${p} Cent. Wie viel Cent fehlen noch?`, p - h, 'ct', `Zähle von ${h} hoch bis ${p}.`, `Von ${h} bis ${p} fehlen ${p - h}. Probe: ${h} + ${p - h} = ${p}.`, { k: 'sprung', von: h, spruenge: [p - h], bogen: ['?'] },
            { fallen: [[h, 'begriff', `${h} Cent sind schon da. Gefragt ist, was bis ${p} noch fehlt.`], [p - h + 10, 'rechnen', p <= 90 ? `Probe: ${h} + ${p - h + 10} = ${p + 10}. Das ist 10 zu viel.` : `Das sind 10 zu viel. Zähle noch einmal von ${h} hoch bis ${p}.`], ...(p - h > 10 ? [[p - h - 10, 'rechnen', `Probe: ${h} + ${p - h - 10} = ${p - 10}. Das ist 10 zu wenig.`]] : [])] });
        }
        const l = ab(mische(r, [50, 20, 20, 10, 10, 5]).slice(0, s === 1 ? z(r, 2, 3) : z(r, 3, 4))), h = summe(l), p0 = Math.min(95, Math.max(10, h + aus(r, [-20, -10, -5, 5, 10, 20]))), p = p0 === h ? h - 5 : p0, reicht = h >= p;
        return wahl(r, `${name} hat diese Münzen. ${ware} kostet ${p} Cent. Reicht das Geld?`, reicht ? 'Ja, das Geld reicht' : 'Nein, es fehlt Geld', reicht ? [['Nein, es fehlt Geld', 'rechnen', `Zähle die Münzen: Es sind ${h} Cent. Das ist mehr als ${p} Cent.`]] : [['Ja, das Geld reicht', 'rechnen', `Zähle die Münzen: Es sind nur ${h} Cent. Das ist weniger als ${p} Cent.`]],
          'Zähle zuerst die Münzen zusammen. Vergleiche dann mit dem Preis.', `${l.join(' + ')} = ${h}. ${name} hat ${h} Cent. Das ist ${reicht ? 'mehr' : 'weniger'} als ${p} Cent.`, geld(...l));
      }
    ]
  });

  // ====================== Längen ======================
  const STREIFEN = [['der Stift', 'pink'], ['das Band', 'blau'], ['die Raupe', 'green'], ['der Nagel', 'grau'], ['die Schnur', 'orange'], ['der Streifen', 'lila']];
  const KURZ = [['ein Bleistift', 15, 2, 90], ['ein Radiergummi', 4, 40, 90], ['eine Büroklammer', 3, 30, 60], ['ein Streichholz', 5, 50, 95], ['ein Schulheft', 30, 3, 95], ['ein Löffel', 15, 2, 70], ['eine Zahnbürste', 18, 2, 80], ['ein Kinderschuh', 20, 2, 90], ['dein kleiner Finger', 5, 25, 60], ['eine Banane', 18, 2, 75]];
  const gross = t => t[0].toUpperCase() + t.slice(1);

  Fertig('groessen2.messen', {
    merk: 'Lege das Lineal bei der 0 an. Lies am anderen Ende ab, wie viele Zentimeter es sind.',
    clip: [
      ['Wie lang ist dein Stift? Das misst du mit dem Lineal.', lin(0, 7, 10, 'pink')],
      ['Von Zahl zu Zahl ist es immer 1 Zentimeter.', lin(0, 1, 10, 'green')],
      ['Lege den Anfang vom Stift genau an die 0.', lin(0, 7, 10, 'pink')],
      ['Der Stift endet an der 7. Wie lang ist er?', lin(0, 7, 10, 'pink'), { frage: ['7 Zentimeter', '8 Zentimeter'], ok: 0 }],
      ['Er ist 7 Zentimeter lang. Kurz schreibst du cm.', big('7 cm')],
      ['Vorsicht: Dieser Stift fängt bei der 1 an. Er endet bei der 8.', lin(1, 8, 10, 'pink')],
      ['Zähle die Stücke dazwischen. Es sind wieder 7 Zentimeter.', lin(1, 8, 10, 'pink')]
    ],
    zeig: [
      ['Wir messen das blaue Band.', lin(0, 9, 12, 'blau')],
      ['Prüfe zuerst den Anfang. Er liegt genau an der 0.', lin(0, 9, 12, 'blau')],
      ['Geh jetzt zum anderen Ende. Dort steht die 9.', lin(0, 9, 12, 'blau')],
      ['Das Band ist 9 Zentimeter lang. Du schreibst 9 cm.', big('9 cm')]
    ],
    anders: [
      ['1 Zentimeter ist etwa so breit wie dein kleiner Finger.', lin(0, 1, 8, 'gelb')],
      ['Messen heißt: Wie oft passt 1 Zentimeter in die Raupe?', lin(2, 6, 8, 'green')],
      ['Zähle die Stücke von der 2 bis zur 6. Es sind 4. Die Raupe ist 4 cm lang.', lin(2, 6, 8, 'green')],
      ['Schätzen geht auch ohne Lineal. Lege in Gedanken Finger an den Stift: etwa 15. Er ist etwa 15 cm lang.', lin(0, 15, 15, 'pink')]
    ],
    gen: [
      // Länge ablesen
      (s, r) => {
        const [ding, c] = aus(r, STREIFEN), von = s === 1 ? 0 : s === 2 ? z(r, 0, 2) : z(r, 2, 5), l = s === 1 ? z(r, 2, 10) : z(r, 3, 7), bis = von + l, max = bis > 9 ? 12 : 10;
        return zahl(`Wie lang ist ${ding}?`, l, 'cm', von ? 'Achte auf den Anfang. Zähle die Zentimeter bis zum Ende.' : 'Der Anfang liegt an der 0. Lies die Zahl am Ende ab.', von ? `Von der ${von} bis zur ${bis} sind es ${l} Zentimeter-Stücke: ${bis} − ${von} = ${l}.` : `Der Anfang liegt an der 0, das Ende an der ${bis}. Das sind ${bis} Zentimeter.`, lin(von, bis, max, c), {
          fallen: von ? [[bis, 'ablesen', `Der Anfang liegt nicht an der 0, sondern an der ${von}. Zähle die Zentimeter dazwischen.`], [l + 1, 'ablesen', 'Du hast die Striche gezählt. Zähle die Stücke zwischen den Strichen.']] : [[bis + 1, 'ablesen', 'Du hast die Striche gezählt. Lies lieber die Zahl am Ende ab.'], [bis - 1, 'ablesen', 'Schau genau auf das Ende. Welche Zahl steht dort?']],
          ...(von && { schritte: [['An welcher Zahl liegt der Anfang?', von], ['An welcher Zahl liegt das Ende?', bis], [`Wie viele Zentimeter sind es von ${von} bis ${bis}?`, l]] })
        });
      },
      // Hat das Kind richtig gemessen?
      (s, r) => {
        const [name] = aus(r, NAMEN), [, c] = aus(r, STREIFEN), von = s === 1 ? aus(r, [0, 1]) : z(r, 0, 4), l = z(r, 3, 7), bis = von + l, x = von && s > 1 && r() < .4 ? l : bis;
        const q = `${name} liest ${x} Zentimeter ab. Stimmt das?`, hint = 'Schau zuerst, wo der Anfang liegt.', pic = lin(von, bis, bis > 9 ? 12 : 10, c);
        if (!von) return wahl(r, q, `Ja, es sind ${bis} cm`, [[`Nein, es sind ${bis + 1} cm`, 'ablesen', 'Zähle nicht die Striche. Lies die Zahl am Ende ab.'], [`Nein, es sind ${bis - 1} cm`, 'ablesen', 'Schau genau auf das Ende. Welche Zahl steht dort?']], hint, `Der Anfang liegt an der 0, das Ende an der ${bis}. ${name} hat richtig gemessen.`, pic);
        if (x === bis) return wahl(r, q, `Nein, es sind ${l} cm`, [[`Ja, es sind ${bis} cm`, 'ablesen', `Der Anfang liegt an der ${von}, nicht an der 0. Zähle die Zentimeter dazwischen.`], [`Nein, es sind ${bis + von} cm`, 'operation', 'Das Stück vor dem Anfang gehört nicht dazu. Es geht ab, es kommt nicht dazu.']], hint, `Der Anfang liegt an der ${von}, das Ende an der ${bis}. Dazwischen liegen ${bis} − ${von} = ${l} Zentimeter.`, pic);
        return wahl(r, q, `Ja, es sind ${l} cm`, [[`Nein, es sind ${bis} cm`, 'ablesen', `Die ${bis} steht nur am Ende. Der Anfang liegt aber an der ${von}.`]], hint, `Von der ${von} bis zur ${bis} sind es ${bis} − ${von} = ${l} Zentimeter. ${name} hat richtig gezählt.`, pic);
      },
      // Längen schätzen. Stufe 1 bleibt beim Clip: Von Zahl zu Zahl ist es ein Zentimeter. Das Schätzen zeigt „Erklär es anders“ (Schritt 4), es kommt ab Stufe 2.
      (s, r) => {
        if (s === 1) {
          const max = z(r, 6, 12), von = z(r, 0, max - 1);
          return zahl('Das gelbe Stück ist einen Zentimeter lang. Wie viele Zentimeter hat das ganze Lineal?', max, 'cm', 'Von Zahl zu Zahl ist es immer ein Zentimeter. Wie viele solche Stücke sind es von der 0 bis zum Ende?', `Von der 0 bis zur ${max} sind es ${max} Stücke. Jedes ist einen Zentimeter lang. Das Lineal hat ${max} Zentimeter.`, lin(von, von + 1, max, 'gelb'),
            { fallen: [[max + 1, 'ablesen', 'Du hast die Striche gezählt. Zähle die Stücke zwischen den Strichen.'], [1, 'ablesen', 'So lang ist nur das gelbe Stück. Gefragt ist das ganze Lineal.'], [von + 1, 'ablesen', 'Dort endet das gelbe Stück. Das Lineal geht noch weiter.']] });
        }
        const [ding, v, f1, f2] = aus(r, KURZ), satz = w => w < v ? `Das ist zu kurz. 1 Zentimeter ist nur so breit wie ein Finger.` : `Das ist zu lang. Zeig ${w} Zentimeter mit den Händen und vergleiche.`;
        return wahl(r, `Das gelbe Stück ist einen Zentimeter lang. Wie lang ist ${ding} ungefähr?`, `${v} cm`, [[`${f1} cm`, 'einheit', satz(f1)], [`${f2} cm`, 'einheit', satz(f2)]], 'Das Lineal im Bild ist 10 Zentimeter lang. Vergleiche in Gedanken.', `${gross(ding)} ist ungefähr ${v} Zentimeter lang. Miss gern einmal nach.`, lin(0, 1, 10, 'gelb'));
      }
    ]
  });

  const LANG = [['Wie lang ist ein Auto ungefähr?', 4, 'm'], ['Wie hoch ist eine Zimmertür ungefähr?', 2, 'm'], ['Wie lang ist ein Bett ungefähr?', 2, 'm'], ['Wie lang ist ein Bus ungefähr?', 12, 'm'], ['Wie lang ist ein Klassenzimmer ungefähr?', 9, 'm'], ['Wie hoch ist ein Fußballtor ungefähr?', 2, 'm'],
    ['Wie lang ist ein Bleistift ungefähr?', 15, 'cm'], ['Wie lang ist dein Schuh ungefähr?', 20, 'cm'], ['Wie lang ist eine Zahnbürste ungefähr?', 18, 'cm'], ['Wie lang ist ein Löffel ungefähr?', 15, 'cm'], ['Wie hoch ist eine Tasse ungefähr?', 9, 'cm'], ['Wie breit ist ein Schulheft ungefähr?', 20, 'cm']];
  const LATTEN = ['Ein Band', 'Eine Schnur', 'Ein Brett', 'Ein Stab', 'Ein Faden', 'Ein Seil'];
  const stab = marks => nl(0, 100, 10, marks);

  Fertig('groessen2.meter', {
    merk: '1 Meter sind 100 Zentimeter. Großes misst du in Metern, Kleines in Zentimetern.',
    clip: [
      ['Wie breit ist die Tür? Dein Lineal ist dafür zu kurz.', { k: 'formen', list: [{ f: 'rechteck', c: 'orange', d: 90, g: 1.2, cap: 'Tür' }] }],
      ['Für Großes gibt es den Meter. Ein Meterstab ist einen Meter lang.', stab({ 100: '1 Meter' })],
      ['1 Meter ist so lang wie ein großer Schritt.', stab({ 0: 'Start', 100: 'Schritt' })],
      ['Auf dem Meterstab stehen Zentimeter. Bis wohin zählt er?', stab({}), { frage: ['bis 10', 'bis 100'], ok: 1 }],
      ['1 Meter sind 100 Zentimeter. Kurz schreibst du m und cm.', big('1 m = 100 cm')],
      ['Die Tür ist etwa einen Meter breit. Ein Stift ist etwa 15 Zentimeter lang.', tab(['Ding', 'Länge'], ['Tür', '1 m'], ['Stift', '15 cm'])]
    ],
    zeig: [
      ['Das Regal ist einen Meter breit. Die Kiste darin ist 60 Zentimeter breit.', stab({ 60: 'Kiste', 100: 'Regal' })],
      ['Wie viel Platz bleibt? Rechne beides in Zentimetern: 1 m = 100 cm.', big('1 m = 100 cm')],
      ['Von 60 bis 100 fehlen 40.', { k: 'sprung', von: 60, spruenge: [40] }],
      ['Neben der Kiste bleiben 40 Zentimeter Platz.', big('100 cm − 60 cm = 40 cm')]
    ],
    anders: [
      ['Eine Zehnerstange ist 10 Zentimeter lang.', { k: 'dienes', z: 1, lab: false }],
      ['Lege 10 Stangen hintereinander. Zähle mit: 10, 20, 30 und so weiter bis 100.', stab({})],
      ['100 Zentimeter sind 1 Meter. So lang ist ein großer Schritt.', big('100 cm = 1 m')],
      ['Die Hälfte davon ist ein halber Meter: 5 Stangen. Das sind 50 Zentimeter.', stab({ 50: 'halber Meter', 100: '1 m' })]
    ],
    gen: [
      // Meter oder Zentimeter?
      (s, r) => {
        const [q, v, u] = aus(r, LANG), m = u === 'm';
        return wahl(r, q, `${v} ${u}`, [m ? [`${v} cm`, 'einheit', `${v} Zentimeter sind kürzer als dein Lineal. Das ist viel zu kurz.`] : [`${v} m`, 'einheit', `${v} Meter sind ${v} große Schritte. Das ist viel zu lang.`], ...(s > 1 ? [m ? [`${Math.min(100, v * 10)} m`, 'einheit', `${Math.min(100, v * 10)} Meter sind ${Math.min(100, v * 10)} große Schritte. Das ist viel zu lang.`] : ['1 cm', 'einheit', '1 Zentimeter ist nur so breit wie ein Finger. Das ist viel zu kurz.']] : [])],
          '1 Zentimeter ist so breit wie ein Finger. 1 Meter ist so lang wie ein großer Schritt.', m ? `${v} Meter passt: 1 Meter ist ein großer Schritt. ${v} Zentimeter wären kürzer als dein Lineal.` : `${v} Zentimeter passt. ${v} Meter wären ${v} große Schritte. Das ist viel zu lang.`, big(`${v} cm oder ${v} m?`));
      },
      // Bis zu 1 Meter ergänzen
      (s, r) => {
        const ding = aus(r, LATTEN), x = s === 1 ? 10 * z(r, 1, 9) : s === 2 ? 10 * z(r, 1, 9) + 5 : 10 * z(r, 1, 8) + aus(r, [1, 2, 3, 4, 6, 7, 8, 9]), rest = 100 - x, zn = Math.ceil(x / 10) * 10, glatt = x % 10 === 0;
        return zahl(`${ding} ist ${x} Zentimeter lang. Wie viele Zentimeter fehlen bis zu einem Meter?`, rest, 'cm', '1 Meter sind 100 Zentimeter. Zähle hoch bis 100.', `1 Meter sind 100 Zentimeter. Von ${x} bis 100 fehlen ${rest}. Probe: ${x} + ${rest} = 100.`, stab({ [x]: `${x} cm`, 100: '1 m' }), {
          fallen: [[x, 'begriff', `${x} Zentimeter sind schon da. Gefragt ist, was bis zu einem Meter noch fehlt.`], ...(glatt ? [[rest / 10, 'stelle', `${rest === 10 ? 'Es fehlt ein Zehner' : `Es fehlen ${rest / 10} Zehner`}. Wie viele Zentimeter sind das?`]] : []), [rest + 10, 'rechnen', `Das sind 10 zu viel. Zähle noch einmal von ${x} hoch bis 100.`], ...(!glatt && rest > 10 ? [[rest - 10, 'rechnen', `Probe: ${x} + ${rest - 10} = 90. Das ist 10 zu wenig.`]] : [])],
          schritte: glatt || zn === 100 ? [['Wie viele Zentimeter sind 1 Meter?', 100], [`Wie viel fehlt von ${x} bis 100?`, rest]] : [[`Wie viel fehlt von ${x} bis ${zn}?`, zn - x], [`Wie viel fehlt von ${zn} bis 100?`, 100 - zn], ['Wie viel ist das zusammen?', rest]]
        });
      },
      // Längen vergleichen
      (s, r) => {
        const G = 'beide sind gleich lang', hint = '1 Meter sind 100 Zentimeter. Ein halber Meter sind 50 Zentimeter.', Z = n => `${n} Zentimeter`;
        if (s === 1 || (s === 2 && r() < .3)) {
          const x = 5 * z(r, 4, 19), kurz = r() < .5;
          return wahl(r, `Was ist ${kurz ? 'kürzer' : 'länger'}: 1 Meter oder ${Z(x)}?`, kurz ? Z(x) : '1 Meter', [[kurz ? '1 Meter' : Z(x), 'einheit', `${kurz ? '1 ist die kleinere Zahl' : `${x} ist die größere Zahl`}. Aber wie viele Zentimeter hat ein Meter? Vergleiche noch einmal.`], [G, 'einheit', `Wie viele Zentimeter hat ein Meter? Vergleiche das mit ${x} Zentimetern.`]], hint, `1 Meter sind 100 Zentimeter. Das ist mehr als ${Z(x)}.${kurz ? ` ${Z(x)} sind also kürzer.` : ''}`, big(['1 m', `${x} cm`]));
        }
        if (s === 2) {
          const x = aus(r, [100, 30, 40, 45, 50, 55, 60, 70]);
          if (x === 100) return wahl(r, 'Was ist länger: 1 Meter oder 100 Zentimeter?', G, [['100 Zentimeter', 'einheit', '100 ist die größere Zahl. Aber wie viele Zentimeter hat ein Meter? Vergleiche noch einmal.'], ['1 Meter', 'einheit', 'Wie viele Zentimeter hat ein Meter? Vergleiche dann noch einmal.']], hint, '1 Meter sind genau 100 Zentimeter. Beide sind gleich lang.', big(['1 m', '100 cm']));
          const H = 'ein halber Meter', ri = x > 50 ? Z(x) : x < 50 ? H : G, satz = `Ein halber Meter sind 50 Zentimeter. ${Z(x)} sind ${x > 50 ? 'mehr' : x < 50 ? 'weniger' : 'genauso viel'}.`;
          return wahl(r, `Was ist länger: ein halber Meter oder ${Z(x)}?`, ri, [H, Z(x), G].filter(o => o !== ri).map(o => [o, 'einheit', `Wie viele Zentimeter hat ein halber Meter? Vergleiche das mit ${x} Zentimetern.`]), hint, satz, stab({ 50: 'halber Meter', 100: '1 m' }));
        }
        const halb = r() < .5, ziel = halb ? 50 : 100, was = halb ? 'ein halber Meter' : '1 Meter', a = 10 * z(r, halb ? 1 : 2, halb ? 3 : 6), su = aus(r, halb ? [40, 50, 60, 60] : [80, 90, 90, 100]), b = su - a, ri = su === ziel ? G : su > ziel ? 'die zwei Stäbe' : was;
        return wahl(r, `Zwei Stäbe liegen hintereinander: ${Z(a)} und ${Z(b)}. Was ist länger: die zwei Stäbe oder ${was}?`, ri, ['die zwei Stäbe', was, G].filter(o => o !== ri).map(o => [o, 'rechnen', `Rechne erst ${a} + ${b}. Vergleiche das Ergebnis dann mit ${ziel} Zentimetern.`]),
          `Zähle erst die zwei Stäbe zusammen. Vergleiche dann mit ${ziel} Zentimetern.`, `${a} + ${b} = ${su}. Die Stäbe sind zusammen ${Z(su)} lang. ${halb ? 'Ein halber Meter sind 50' : '1 Meter sind 100'} Zentimeter. ${su === ziel ? 'Beide sind gleich lang.' : su > ziel ? 'Die Stäbe sind länger.' : 'Das ist mehr.'}`, halb ? stab({ 50: 'halber Meter', 100: '1 m' }) : big([`${a} cm + ${b} cm`, '1 m']));
      }
    ]
  });

  // ====================== Uhr und Kalender ======================
  const nach = h => h % 12 + 1;
  const zeit = (h, m) => m === 0 ? `${h} Uhr` : m === 15 ? `Viertel nach ${h}` : m === 30 ? `halb ${nach(h)}` : `Viertel vor ${nach(h)}`;
  const digi = (h, m) => `${h}:${zw(m)} Uhr`;
  const viertel = (s, r) => [z(r, 1, 12), s === 1 ? 30 : s === 2 ? aus(r, [15, 30]) : aus(r, [45, 45, 15])];
  const start = (h, r) => [(h - 1 - z(r, 1, 3) + 12) % 12 + 1, 0];

  Fertig('groessen2.uhr', {
    merk: 'Halb 8 ist eine halbe Stunde vor 8. Der kleine Zeiger steht dann zwischen 7 und 8.',
    clip: [
      ['Um 7 Uhr steht Ida auf. Der große Zeiger zeigt auf die 12.', uhr(7, 0)],
      ['Er läuft los. Bei der 3 ist 1 von 4 gleichen Stücken um: ein Viertel.', uhr(7, 15)],
      ['Es ist Viertel nach 7.', uhr(7, 15)],
      ['Bei der 6 ist die halbe Runde um. Der kleine Zeiger ist auf halbem Weg zur 8: halb 8.', uhr(7, 30)],
      ['Der große Zeiger steht bei der 9. Wie spät ist es?', uhr(7, 45), { frage: ['Viertel vor 8', 'Viertel nach 8'], ok: 0 }],
      ['Viertel vor 8. Es fehlt noch ein Viertel bis 8 Uhr.', uhr(7, 45)],
      ['Nach der ganzen Runde ist es 8 Uhr.', uhr(8, 0)]
    ],
    zeig: [
      ['Wie spät ist es? Schau zuerst auf den großen Zeiger. Er zeigt auf die 6: eine halbe Runde. Es ist halb.', uhr(9, 30)],
      ['Der kleine Zeiger steht zwischen 9 und 10. Er ist auf dem Weg zur 10.', uhr(9, 30)],
      ['Du nennst die Stunde, die kommt: Es ist halb 10.', big('halb 10')],
      ['Die Digitaluhr zeigt 9:30 Uhr. Die 30 sind 30 Minuten. Das ist eine halbe Stunde.', uhr(9, 30, { digital: true })],
      ['Viertel nach 9 ist 9:15 Uhr. Viertel vor 10 ist 9:45 Uhr. Vorn steht noch die 9, denn 10 Uhr kommt erst.', { k: 'uhr', list: [{ h: 9, m: 15, digital: true, cap: 'Viertel nach 9' }, { h: 9, m: 45, digital: true, cap: 'Viertel vor 10' }] }]
    ],
    anders: [
      ['Teile die Uhr wie eine Pizza in 4 gleiche Stücke. Jedes Stück ist ein Viertel.', { k: 'torte', n: 4, f: 0 }],
      ['Ein Stück ist um: Viertel nach. Der große Zeiger steht auf der 3.', { k: 'torte', n: 4, f: 1 }],
      ['Zwei Stücke sind die Hälfte: halb. Der große Zeiger steht auf der 6.', { k: 'torte', n: 4, f: 2 }],
      ['Drei Stücke sind um, eines fehlt noch: Viertel vor. Der Zeiger steht auf der 9.', { k: 'torte', n: 4, f: 3 }]
    ],
    gen: [
      // Uhr ablesen
      (s, r) => {
        const [h, m] = viertel(s, r), n = nach(h);
        const falsch = m === 30 ? [[`halb ${h}`, 'begriff', `Der kleine Zeiger ist schon hinter der ${h}. Bei halb nennst du die Stunde, die kommt.`], ['6 Uhr', 'ablesen', 'Auf die 6 zeigt der große Zeiger. Er sagt nur: halb. Die Stunde zeigt der kleine Zeiger.']]
          : m === 15 ? [[`Viertel vor ${h}`, 'begriff', 'Der große Zeiger steht auf der 3. Die volle Stunde ist schon vorbei. Ist das vor oder nach?'], ['Viertel nach 3', 'ablesen', 'Auf die 3 zeigt der große Zeiger. Die Stunde zeigt der kleine Zeiger.']]
            : [[`Viertel vor ${h}`, 'begriff', `Der kleine Zeiger ist schon fast bei der ${n}. Welche Stunde kommt also gleich?`], [`Viertel nach ${n}`, 'begriff', `Der große Zeiger steht auf der 9. Bis ${n} Uhr fehlt noch ein Viertel. Ist das vor oder nach?`]];
        return wahl(r, 'Wie spät ist es?', zeit(h, m), falsch, 'Der große Zeiger sagt: Viertel nach, halb oder Viertel vor. Der kleine zeigt die Stunde.',
          m === 30 ? `Der große Zeiger steht auf der 6: halb. Der kleine ist auf dem Weg zur ${n}. Es ist halb ${n}.` : m === 15 ? `Der große Zeiger steht auf der 3: Viertel nach. Der kleine steht kurz hinter der ${h}. Es ist Viertel nach ${h}.` : `Der große Zeiger steht auf der 9: Viertel vor. Der kleine ist fast bei der ${n}. Es ist Viertel vor ${n}.`, uhr(h, m));
      },
      // Welche Uhr passt? Die Digitaluhr kommt erst auf Stufe 3 dazu (Minuten lernt das Kind danach; „Zeig es mir“ erklärt 15, 30 und 45)
      (s, r) => {
        const [h, m] = viertel(s, r), n = nach(h);
        if (s < 3 || r() < .5) {
          const B = ['A', 'B', 'C'], G = 'Hier steht der große Zeiger auf der', K = 'Hier ist der kleine Zeiger schon hinter der';
          const l = mische(r, [{ h, m }, ...(m === 30 ? [{ h: n, m, art: 'begriff', satz: `${K} ${n}. Bei halb ${n} ist er erst auf dem Weg zur ${n}.` }, s === 1 ? { h: n, m: 0, art: 'ablesen', satz: `${G} 12. Das ist genau ${n} Uhr. Halb ${n} ist eine halbe Stunde früher.` } : { h, m: 15, art: 'ablesen', satz: `${G} 3. Das ist Viertel nach ${h}. Bei halb ist die halbe Runde um.` }]
            : m === 15 ? [{ h: (h + 10) % 12 + 1, m: 45, art: 'begriff', satz: `${G} 9. Der kleine ist noch vor der ${h}. Das ist Viertel vor ${h}.` }, { h, m: 30, art: 'ablesen', satz: `${G} 6. Das ist halb ${n}. Bei Viertel nach ist erst ein Viertel der Runde um.` }]
              : [{ h: n, m, art: 'begriff', satz: `${K} ${n}. Bei Viertel vor ${n} ist er noch vor der ${n}.` }, { h: n, m: 15, art: 'begriff', satz: `${G} 3. Das ist Viertel nach ${n}. Bei Viertel vor fehlt noch ein Viertel bis ${n} Uhr.` }])]), X = B[l.findIndex(u => !u.art)];
          return Bau.C(`Welche Uhr zeigt ${zeit(h, m)}?`, B, B.indexOf(X), m === 30 ? 'Bei halb steht der große Zeiger auf der 6. Zu welcher Zahl ist der kleine dann unterwegs?' : m === 15 ? 'Bei Viertel nach ist ein Viertel der Runde um. Auf welcher Zahl steht dann der große Zeiger?' : `Bei Viertel vor ${n} ist es noch nicht ${n} Uhr. Steht der kleine Zeiger dann vor oder hinter der ${n}?`,
            m === 30 ? `Schau auf Uhr ${X}. Der große Zeiger steht auf der 6: halb. Der kleine ist zwischen ${h} und ${n}, auf dem Weg zur ${n}. Das ist halb ${n}.` : m === 15 ? `Schau auf Uhr ${X}. Der große Zeiger steht auf der 3: Viertel nach. Der kleine steht kurz hinter der ${h}. Das ist Viertel nach ${h}.` : `Schau auf Uhr ${X}. Der große Zeiger steht auf der 9: Viertel vor. Der kleine ist fast bei der ${n}. Das ist Viertel vor ${n}.`,
            { k: 'uhr', list: l.map((u, i) => ({ h: u.h, m: u.m, cap: B[i] })) }, { fallen: l.map((u, i) => u.art && [B[i], u.art, u.satz]).filter(Boolean) });
        }
        const falsch = m === 30 ? [[digi(n, 30), 'begriff', `Halb ${n} ist eine halbe Stunde vor ${n} Uhr, nicht danach.`], [digi(h, 15), 'begriff', 'Bei halb steht hinten die 30. Die 15 steht bei Viertel nach.']]
          : m === 15 ? [[digi(h, 45), 'begriff', `Die 45 steht bei Viertel vor. Viertel nach ${h} ist aber kurz nach ${h} Uhr.`], [digi(h, 30), 'begriff', 'Die 30 steht bei halb. Bei Viertel nach ist erst ein Viertel der Stunde um.']]
            : [[digi(n, 45), 'begriff', `Viertel vor ${n} ist vor ${n} Uhr. Die Stunde ${n} hat noch nicht angefangen.`], [digi(n, 15), 'begriff', `Das wäre Viertel nach ${n}. Vor heißt: Es fehlt noch ein Viertel bis ${n} Uhr.`]];
        return wahl(r, `Es ist ${zeit(h, m)}. Was zeigt die Digitaluhr?`, digi(h, m), falsch, 'Hinten stehen die Minuten: bei Viertel nach 15, bei halb 30, bei Viertel vor 45.',
          m === 15 ? `Viertel nach ${h}: Die Stunde ${h} hat gerade angefangen. Ein Viertel der Stunde sind 15 Minuten. Die Digitaluhr zeigt ${digi(h, 15)}.` : `${gross(zeit(h, m))} ist vor ${n} Uhr. Die Stunde ist noch die ${h}. ${m === 30 ? 'Eine halbe Stunde sind 30' : 'Drei Viertel der Stunde sind 45'} Minuten. Die Digitaluhr zeigt ${digi(h, m)}.`, uhr(h, m));
      },
      // Uhr stellen
      (s, r) => {
        const [h, m] = viertel(s, r), n = nach(h), dig = s === 3 && r() < .5;
        return T('uhr', dig ? 'Stelle die Uhr so, wie die Digitaluhr zeigt.' : `Stelle die Uhr auf ${zeit(h, m)}.`, m === 30 ? `Bei halb steht der große Zeiger auf der 6. Der kleine steht zwischen ${h} und ${n}.` : m === 15 ? 'Bei Viertel nach steht der große Zeiger auf der 3.' : `Bei Viertel vor steht der große Zeiger auf der 9. Der kleine ist fast bei der ${n}.`,
          `${gross(zeit(h, m))}: Der große Zeiger steht auf der ${m / 5}. Der kleine steht ${m === 15 ? `kurz hinter der ${h}` : m === 30 ? `zwischen ${h} und ${n}` : `kurz vor der ${n}`}.`, { h, m, schritt: 15, start: start(h, r), ...(dig && { pic: uhr(h, m, { digital: true }) }) });
      }
    ]
  });

  const DAUER = [['Wie lange dauert Zähneputzen ungefähr?', 3, 'min'], ['Wie lange dauert die große Pause ungefähr?', 20, 'min'], ['Wie lange dauert das Frühstück ungefähr?', 15, 'min'], ['Wie lange dauert ein Lied ungefähr?', 3, 'min'], ['Wie lange brauchst du zum Anziehen ungefähr?', 5, 'min'],
    ['Wie lange dauert ein Kinofilm ungefähr?', 2, 'h'], ['Wie lange schläfst du in der Nacht ungefähr?', 10, 'h'], ['Wie lange bist du an einem Schultag in der Schule?', 5, 'h'], ['Wie lange dauert ein Ausflug in den Zoo ungefähr?', 4, 'h']];
  const minute = (s, r) => [z(r, 1, 12), s === 1 ? aus(r, [5, 10, 20, 25]) : s === 2 ? aus(r, [35, 40, 50, 55, 20, 25]) : 5 * z(r, 1, 11)];

  Fertig('groessen2.minuten', {
    merk: '1 Stunde hat 60 Minuten. Von Zahl zu Zahl braucht der große Zeiger 5 Minuten.',
    clip: [
      ['Um 10 Uhr ist Pause. Sie dauert 20 Minuten.', uhr(10, 0)],
      ['Wo steht dann der große Zeiger? Er zählt die Minuten.', uhr(10, 0)],
      ['Von Zahl zu Zahl sind es 5 kleine Schritte: 5 Minuten.', uhr(10, 5)],
      ['Zähle mit: 5, 10, 15, 20. Bei welcher Zahl ist er dann?', uhr(10, 0), { frage: ['bei der 4', 'bei der 20'], ok: 0 }],
      ['Bei der 4. Es ist 20 Minuten nach 10. Du schreibst 10:20 Uhr.', uhr(10, 20)],
      ['Eine ganze Runde sind 60 Minuten. Das ist 1 Stunde.', uhr(11, 0)],
      ['Dann ist der kleine Zeiger bei der nächsten Zahl.', { k: 'uhr', list: [{ h: 10, m: 0, cap: '10 Uhr' }, { h: 11, m: 0, cap: '11 Uhr' }] }]
    ],
    zeig: [
      ['Wie spät ist es? Der kleine Zeiger steht zwischen 4 und 5.', uhr(4, 35)],
      ['Die 4 ist schon vorbei. Also ist es 4 Uhr und ein paar Minuten.', uhr(4, 35)],
      ['Der große Zeiger steht auf der 7. Zähle mit: 5, 10, 15, 20, 25, 30, 35.', uhr(4, 35)],
      ['Es ist 4 Uhr 35. Die Digitaluhr zeigt 4:35 Uhr.', uhr(4, 35, { digital: true })],
      ['Wie lange noch bis 5 Uhr? Zähle von 35 weiter bis 60: Das sind 5 Fünferschritte, also 25 Minuten.', { k: 'sprung', von: 35, spruenge: [5, 5, 5, 5, 5] }]
    ],
    anders: [
      ['Die Zahlen auf der Uhr sind für die Stunden. Für die Minuten rechnest du mal 5.', tab(['Zahl', 'Minuten'], ['1', '5'], ['2', '10'], ['3', '15'], ['6', '30'], ['9', '45'], ['12', '60'])],
      ['Der große Zeiger steht auf der 8? Das sind 8 · 5 = 40 Minuten.', uhr(2, 40)],
      ['Auf der 12 ist die Runde voll: 60 Minuten. Eine neue Stunde fängt an.', uhr(3, 0)],
      ['Eine Minute ist kurz: Zähl ruhig bis 60. Zähneputzen dauert 3 Minuten. Ein Kinofilm dauert 2 Stunden.', tab(['Das dauert', 'so lange'], ['bis 60 zählen', '1 Minute'], ['Zähne putzen', '3 Minuten'], ['Kinofilm', '2 Stunden'], ['Ferien', 'viele Tage'])]
    ],
    gen: [
      // Minuten am großen Zeiger ablesen
      (s, r) => {
        const h = z(r, 1, 12), k = s === 1 ? aus(r, [1, 2, 3, 4, 6]) : s === 2 ? aus(r, [5, 7, 8, 9, 10, 11]) : z(r, 2, 11), m = 5 * k;
        if (s === 3) return zahl(`Es ist ${digi(h, m)}. Auf welcher Zahl steht der große Zeiger?`, k, '', `Wie viele Fünferschritte sind ${m} Minuten?`, `${schritte5(k)}. Das sind ${k} Fünferschritte. Der große Zeiger steht auf der ${k}.`, uhr(h, m, { digital: true }),
          { fallen: [[m, 'begriff', `${m} sind die Minuten. Gefragt ist die Zahl auf der Uhr, auf die der große Zeiger zeigt.`], [h, 'ablesen', `Auf die ${h} zeigt der kleine Zeiger. Gefragt ist der große Zeiger für die Minuten.`], [k + 1, 'rechnen', `${k + 1} Fünferschritte sind ${5 * k + 5} Minuten. Das ist zu viel.`]] });
        return zahl(`Der große Zeiger steht auf der ${k}. Wie viele Minuten sind seit der vollen Stunde um?`, m, 'min', 'Von Zahl zu Zahl sind es 5 Minuten. Zähle in Fünferschritten.', k === 1 ? 'Von der 12 bis zur 1 ist es 1 Schritt. Das sind 5 Minuten.' : `${k} Schritte mit je 5 Minuten: ${schritte5(k)}. Das sind ${m} Minuten.`, uhr(h, m),
          { fallen: [[k, 'ablesen', `Die ${k} steht auf der Uhr. Für die Minuten zählst du aber in Fünferschritten.`], [m + 5, 'rechnen', 'Das ist ein Fünferschritt zu weit. Zähle noch einmal mit.'], ...(k > 1 ? [[m - 5, 'rechnen', 'Das ist ein Fünferschritt zu wenig. Zähle noch einmal mit.']] : [])] });
      },
      // Zeigeruhr und Digitaluhr. Stufe 1 fragt nach der Schreibweise aus dem Clip („Du schreibst 10:20 Uhr“); das Wort Digitaluhr kommt ab Stufe 2 („Zeig es mir“, Schritt 4)
      (s, r) => {
        const [h, m] = minute(s, r), k = m / 5, n = nach(h);
        const roh = [`${h}:${zw(k)} Uhr`, 'ablesen', `Die ${k} auf der Uhr bedeutet ${k === 1 ? 'einen Fünferschritt' : `${k} Fünferschritte`}. Wie viele Minuten sind das?`], getauscht = [digi(k, h % 12 * 5), 'ablesen', 'Du hast die Zeiger vertauscht. Der kurze, dicke Zeiger zeigt die Stunde.'], spaeter = [digi(n, m), 'ablesen', `Der kleine Zeiger ist noch nicht bei der ${n}. Welche Stunde ist es also noch?`];
        return wahl(r, s === 1 ? 'Wie schreibst du diese Uhrzeit?' : 'Welche Digitaluhr zeigt dieselbe Zeit?', digi(h, m), m >= 35 ? [roh, spaeter, getauscht] : [roh, getauscht, spaeter], 'Erst die Stunde vom kleinen Zeiger. Dann die Minuten in Fünferschritten bis zum großen Zeiger.',
          `Der kleine Zeiger ist hinter der ${h}. Der große steht auf der ${k}: Das sind ${m} Minuten. Also ${digi(h, m)}.`, uhr(h, m));
      },
      // Uhr auf die Minute stellen (Fünferschritte)
      (s, r) => {
        const [h, m] = minute(s, r);
        return T('uhr', `Stelle die Uhr auf ${digi(h, m)}.`, `Zähle in Fünferschritten bis ${m}. Dort muss der große Zeiger stehen.`, `${m} Minuten sind ${m === 5 ? '1 Fünferschritt' : `${m / 5} Fünferschritte`}. Der große Zeiger steht auf der ${m / 5}, der kleine hinter der ${h}.`, { h, m, schritt: 5, start: start(h, r) });
      },
      // Wie lange noch bis zur vollen Stunde?
      (s, r) => {
        const [name] = aus(r, NAMEN), h = z(r, 1, 11), m = s === 1 ? aus(r, [20, 40, 50, 45, 15]) : 5 * z(r, 1, 11), rest = 60 - m, n = h + 1;
        // Stufe 1 bleibt beim Clip: vom großen Zeiger in Fünferschritten weiterzählen bis zur 12. Das Ergänzen bis 60 zeigt „Zeig es mir“ (Schritt 5), es kommt ab Stufe 2.
        if (s === 1) {
          const k = z(r, 6, 11), w = 12 - k;
          return zahl(`Der große Zeiger steht auf der ${k}. Wie viele Minuten braucht er noch bis zur 12?`, 5 * w, 'min', `Von Zahl zu Zahl sind es 5 Minuten. Zähle in Fünferschritten von der ${k} bis zur 12.`, w === 1 ? 'Von der 11 bis zur 12 ist es ein Schritt. Das sind 5 Minuten.' : `Von der ${k} bis zur 12 sind es ${w} Schritte mit je 5 Minuten: ${schritte5(w)}. Das sind ${5 * w} Minuten.`, uhr(h, 5 * k),
            { fallen: [[w, 'ablesen', 'Das sind die Schritte bis zur 12. Wie viele Minuten dauert ein Schritt?'], [5 * k, 'begriff', 'So viele Minuten sind schon um. Gefragt ist der Weg vom großen Zeiger bis zur 12.'], [5 * w + 5, 'rechnen', `Zähle die Schritte, nicht die Zahlen. Der erste Schritt geht von der ${k} zur ${k + 1}.`]],
              schritte: [[`Wie viele Schritte sind es von der ${k} bis zur 12?`, w], ['Jeder Schritt dauert 5 Minuten. Wie viele Minuten sind das?', 5 * w]] });
        }
        return zahl(s === 3 ? `Der Bus fährt um ${n} Uhr. Jetzt ist es ${digi(h, m)}. Wie viele Minuten muss ${name} warten?` : `Es ist ${digi(h, m)}. Wie viele Minuten fehlen bis ${n} Uhr?`, rest, 'min', 'Eine Stunde hat 60 Minuten. Zähle in Fünferschritten bis zur 12.', `Von ${m} bis 60 fehlen ${rest}. Probe: ${m} + ${rest} = 60.`, uhr(h, m),
          { fallen: [[m, 'begriff', `${m} Minuten sind schon um. Gefragt ist, wie viele bis zur vollen Stunde fehlen.`], [100 - m, 'regel', 'Eine Stunde hat 60 Minuten, nicht 100. Zähle nur bis 60.']], schritte: [['Wie viele Minuten hat eine Stunde?', 60], [`Wie viel fehlt von ${m} bis 60?`, rest]] });
      },
      // Minuten oder Stunden? Stützpunkte für Zeitspannen. Stufe 1 bleibt beim Clip (eine Stunde hat 60 Minuten). Was Minuten, Stunden oder Tage dauert, zeigt „Erklär es anders“ (Schritt 4), es kommt ab Stufe 2.
      (s, r) => {
        if (s === 1) {
          const x = aus(r, [20, 30, 40, 45, 50, 60, 70, 80, 90]), kurz = r() < .5, St = 'eine Stunde', Mi = `${x} Minuten`, G = 'beide sind gleich lang', ri = x === 60 ? G : (x < 60) === kurz ? Mi : St;
          const satz = o => x === 60 ? 'Wie viele Minuten hat eine Stunde? Vergleiche dann noch einmal.' : o !== G && x < 60 ? `${o === St ? '1 ist die kleinere Zahl' : `${x} ist die größere Zahl`}. Aber wie viele Minuten hat eine Stunde? Vergleiche noch einmal.` : `Wie viele Minuten hat eine Stunde? Vergleiche das mit ${x} Minuten.`;
          return wahl(r, `Was ist ${kurz ? 'kürzer' : 'länger'}: eine Stunde oder ${Mi}?`, ri, [St, Mi, G].filter(o => o !== ri).map(o => [o, 'einheit', satz(o)]), 'Eine ganze Runde vom großen Zeiger ist eine Stunde. Wie viele Minuten sind das?',
            `Eine Stunde hat 60 Minuten. ${x === 60 ? 'Das sind genauso viele. Beide sind gleich lang.' : `${Mi} sind ${x > 60 ? 'mehr' : 'weniger'}. ${ri === St ? 'Eine Stunde ist' : `${Mi} sind`} also ${kurz ? 'kürzer' : 'länger'}.`}`, big(['1 Stunde', Mi]));
        }
        const [q, v, u] = aus(r, DAUER), min = u === 'min', M = `${v} Minuten`, S = `${v} Stunden`, D = `${v} Tage`;
        return wahl(r, q, min ? M : S, [min ? [S, 'einheit', `In ${S} läuft der große Zeiger ${v}-mal ganz herum. Das ist viel zu lang.`] : [M, 'einheit', `${M} sind kürzer als eine große Pause. Das ist viel zu kurz.`], ...(s > 1 ? [[D, 'einheit', `${D} heißt: ${v}-mal aufstehen und wieder schlafen gehen. Das ist viel zu lang.`]] : [])],
          'In einer Minute zählst du ruhig bis 60. In einer Stunde läuft der große Zeiger einmal ganz herum.', min ? `${M} passt. In ${S} läuft der große Zeiger ${v}-mal ganz herum. Das wäre viel zu lang.` : `${S} passt. ${M} wären kürzer als eine große Pause.`, big(s > 1 ? ['Minuten, Stunden', 'oder Tage?'] : 'Minuten oder Stunden?'));
      }
    ]
  });

  const TAGE = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'], tag = i => TAGE[(i % 7 + 7) % 7];
  const MONATE = [['Januar', 31], ['Februar', 28], ['März', 31], ['April', 30], ['Mai', 31], ['Juni', 30], ['Juli', 31], ['August', 31], ['September', 30], ['Oktober', 31], ['November', 30], ['Dezember', 31]], monat = i => MONATE[(i % 12 + 12) % 12][0];
  const woche = () => tab(['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So']), jahr = () => ({ k: 'tabelle', nohead: true, rows: [['Januar', 'Februar', 'März'], ['April', 'Mai', 'Juni'], ['Juli', 'August', 'September'], ['Oktober', 'November', 'Dezember']] });
  const blatt = () => tab(['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'], ['1', '2', '3', '4', '5', '6', '7'], ['8', '9', '10', '11', '12', '13', '14']);
  /** Das Jahr wie in jahr(), dazu die Zahl der Tage: bei allen Monaten oder nur bei denen mit genau `nur` Tagen */
  const jahrTage = nur => ({ k: 'tabelle', nohead: true, rows: [0, 3, 6, 9].map(i => MONATE.slice(i, i + 3).map(([m, t]) => !nur || t === nur ? `${m} ${t}` : m)) });

  Fertig('groessen2.kalender', {
    merk: 'Eine Woche hat 7 Tage. Ein Jahr hat 12 Monate. Ein Monat hat 28 bis 31 Tage.',
    clip: [
      ['Noch 7-mal schlafen, dann hat Lena Geburtstag.', tab(['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'], ['1', '2', '3', '4', '5', '6', '7'])],
      ['7 Tage sind eine Woche: von Montag bis Sonntag. Dann kommt wieder Montag.', tab(['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'], ['1', '2', '3', '4', '5', '6', '7'], ['8', '', '', '', '', '', ''])],
      ['Etwa 4 Wochen sind ein Monat.', tab(['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'], ...[0, 7, 14, 21].map(w => [1, 2, 3, 4, 5, 6, 7].map(t => `${w + t}`)))],
      ['Zähle die Monate im Bild. Wie viele hat ein Jahr?', jahr(), { frage: ['10', '12'], ok: 1 }],
      ['Ein Jahr hat 12 Monate. Es fängt mit Januar an.', jahr()],
      ['30 Tage haben April, Juni, September und November.', jahrTage(30)],
      ['Der Februar hat meistens 28 Tage. Alle anderen Monate haben 31.', jahrTage()]
    ],
    zeig: [
      ['Das ist ein Kalender. Jede Zeile ist eine Woche.', blatt()],
      ['Der 3. Mai ist ein Mittwoch. Welcher Wochentag ist der 10. Mai?', blatt()],
      ['Geh eine Zeile tiefer. Die 10 steht genau unter der 3.', blatt()],
      ['Von 3 bis 10 sind es 7 Tage. Nach einer Woche ist wieder Mittwoch.', big('3 + 7 = 10')]
    ],
    anders: [
      ['Mach eine Faust. Die Knöchel sind Berge, dazwischen liegen Täler.', { k: 'formen', list: [{ f: 'halbkreis', c: 'rot', cap: 'Berg' }, { f: 'halbkreis', c: 'blau', g: .6, d: 180, cap: 'Tal' }, { f: 'halbkreis', c: 'rot', cap: 'Berg' }, { f: 'halbkreis', c: 'blau', g: .6, d: 180, cap: 'Tal' }] }],
      ['Zähle die Monate darüber: Januar auf dem Berg, Februar im Tal, März auf dem Berg.', { k: 'formen', list: [{ f: 'halbkreis', c: 'rot', cap: 'Januar' }, { f: 'halbkreis', c: 'blau', g: .6, d: 180, cap: 'Februar' }, { f: 'halbkreis', c: 'rot', cap: 'März' }, { f: 'halbkreis', c: 'blau', g: .6, d: 180, cap: 'April' }] }],
      ['Monate auf einem Berg haben 31 Tage. Monate im Tal haben 30, der Februar nur 28.', tab(['Monat', 'Tage'], ['Januar', '31'], ['Februar', '28'], ['März', '31'], ['April', '30'])],
      ['Nach dem Juli fängst du wieder beim ersten Knöchel an. Juli und August haben beide 31.', tab(['Monat', 'Tage'], ['Juli', '31'], ['August', '31'])]
    ],
    gen: [
      // Wochentage
      (s, r) => {
        const i = z(r, 0, 6), [wort, d] = aus(r, s === 1 ? [['morgen', 1], ['gestern', -1]] : s === 2 ? [['übermorgen', 2], ['vorgestern', -2]] : [['in 7 Tagen', 7], ['in 8 Tagen', 8], ['vor 7 Tagen', -7], ['in 6 Tagen', 6]]), T0 = tag(i);
        const q = `Heute ist ${T0}. Welcher Tag ${d > 0 ? 'ist' : 'war'} ${wort}?`, hint = s < 3 ? 'Sag die Wochentage der Reihe nach auf.' : d === 7 ? 'Eine Woche hat 7 Tage. Zähle 7 Tage weiter.' : d === -7 ? 'Eine Woche hat 7 Tage. Zähle 7 Tage zurück.' : 'Nach 7 Tagen ist wieder derselbe Wochentag.';
        const W = 'Das ist ein Tag daneben. Zähle noch einmal genau 7 Tage ab.';
        const [falsch, why] = d === 1 ? [[[tag(i - 1), 'begriff', 'Das war gestern. Morgen ist der Tag danach.'], [tag(i + 2), 'schritt', 'Das ist ein Tag zu weit. Das ist erst übermorgen.']], `Nach ${T0} kommt ${tag(i + 1)}.`]
          : d === -1 ? [[[tag(i + 1), 'begriff', 'Das ist morgen. Gestern war der Tag davor.'], [tag(i - 2), 'schritt', 'Das ist ein Tag zu weit zurück. Das war vorgestern.']], `Vor ${T0} kommt ${tag(i - 1)}.`]
            : d === 2 ? [[[tag(i + 1), 'schritt', 'Das ist schon morgen. Übermorgen ist noch einen Tag später.'], [tag(i - 2), 'begriff', 'Das war vorgestern. Übermorgen liegt nach heute.']], `Nach ${T0} kommt ${tag(i + 1)}, dann ${tag(i + 2)}.`]
              : d === -2 ? [[[tag(i - 1), 'schritt', 'Das war gestern. Vorgestern war noch einen Tag früher.'], [tag(i + 2), 'begriff', 'Das ist übermorgen. Vorgestern liegt vor heute.']], `Vor ${T0} war ${tag(i - 1)}, davor ${tag(i - 2)}.`]
                : d === 8 ? [[[T0, 'rechnen', 'In 7 Tagen ist wieder derselbe Tag. 8 Tage sind ein Tag mehr.'], [tag(i + 2), 'rechnen', 'Das ist ein Tag zu weit. 8 Tage sind eine Woche und 1 Tag.']], `Nach 7 Tagen ist wieder ${T0}. Einen Tag später ist ${tag(i + 1)}.`]
                  : d === 6 ? [[[T0, 'rechnen', 'In 7 Tagen ist wieder derselbe Tag. 6 Tage sind ein Tag weniger.'], [tag(i + 1), 'rechnen', 'Das wäre in 8 Tagen. 6 Tage sind ein Tag weniger als eine Woche.']], `Nach 7 Tagen wäre wieder ${T0}. Einen Tag früher ist ${tag(i - 1)}.`]
                    : [[[tag(i + 1), 'rechnen', W], [tag(i - 1), 'rechnen', W]], d > 0 ? `Eine Woche hat 7 Tage. Nach 7 Tagen ist wieder ${T0}.` : `Eine Woche hat 7 Tage. Vor 7 Tagen war auch ${T0}.`];
        return wahl(r, q, tag(i + d), falsch, hint, why, woche());
      },
      // Monate zählen, Tage im Monat, Wochen in Tagen
      (s, r) => {
        const i = z(r, 0, 11), [M, tage] = MONATE[i];
        if (s === 1) return zahl(`Der wievielte Monat im Jahr ist der ${M}?`, i + 1, '', 'Zähle die Monate ab Januar mit.', `Zähle mit: ${MONATE.slice(0, i + 1).map(m => m[0]).join(', ')}. Der ${M} ist der ${i + 1}. Monat.`, jahr(),
          { fallen: [...(i ? [[i, 'rechnen', 'Das ist ein Monat zu früh. Fang bei Januar mit 1 an.']] : []), [i + 2, 'rechnen', 'Das ist ein Monat zu weit. Zähle ab Januar noch einmal mit.']] });
        if (s === 2) return zahl(i === 1 ? 'Wie viele Tage hat der Februar in einem normalen Jahr?' : `Wie viele Tage hat der ${M}?`, tage, 'Tage', i === 1 ? 'Der Februar ist der kürzeste Monat. Ihm fehlen 2 Tage bis 30.' : '30 Tage haben April, Juni, September und November. Alle anderen Monate außer Februar haben 31.', tage === 31 ? `Der ${M} hat 31 Tage. 31 Tage haben Januar, März, Mai, Juli, August, Oktober und Dezember.` : tage === 30 ? `Der ${M} hat 30 Tage. 30 Tage haben April, Juni, September und November.` : 'Der Februar hat 28 Tage. Nur in einem Schaltjahr hat er 29.', tab(['Monat', 'Tage'], [M, '…']),
          { fallen: tage === 31 ? [[30, 'begriff', `30 Tage haben nur April, Juni, September und November. Der ${M} ist nicht dabei.`]] : tage === 30 ? [[31, 'begriff', `Der ${M} ist einer der vier kürzeren Monate: April, Juni, September, November.`]] : [[30, 'begriff', 'Der Februar ist der kürzeste Monat. Er hat weniger als 30 Tage.'], [31, 'begriff', 'Der Februar ist der kürzeste Monat. Er hat weniger als 30 Tage.']] });
        if (r() < .6) {
          const w = aus(r, [2, 3, 4, 5, 10]);
          return zahl(`Wie viele Tage haben ${w} Wochen?`, 7 * w, 'Tage', 'Eine Woche hat 7 Tage.', w === 10 ? 'Jede Woche hat 7 Tage. 10 · 7 ist so viel wie 7 · 10. Das sind 7 Zehner, also 70.' : `Jede Woche hat 7 Tage. ${w} · 7 = ${plus(w, 7)} = ${7 * w}.`, tab(['Wochen', 'Tage'], ['1', '7'], [`${w}`, '…']),
            { fallen: [[w + 7, 'operation', `Das ist ${w} + 7. Die 7 kommt aber ${w}-mal vor.`], [7 * w - 7, 'schritt', `Da fehlt noch eine Woche. Es sind ${w} Wochen.`], [5 * w, 'begriff', 'Eine Woche hat 7 Tage. 5 sind nur die Schultage.']] });
        }
        const j = aus(r, [2, 3, 5]);
        return zahl(`Wie viele Monate haben ${j} Jahre?`, 12 * j, 'Monate', 'Ein Jahr hat 12 Monate.', `Jedes Jahr hat 12 Monate. ${j} · 12 = ${plus(j, 12)} = ${12 * j}.`, tab(['Jahre', 'Monate'], ['1', '12'], [`${j}`, '…']),
          { fallen: [[j + 12, 'operation', `Das ist ${j} + 12. Die 12 kommt aber ${j}-mal vor.`], [10 * j, 'begriff', 'Ein Jahr hat 12 Monate, nicht 10.'], [12 * j - 12, 'schritt', `Da fehlt noch ein Jahr. Es sind ${j} Jahre.`]] });
      },
      // Reihenfolge der Monate
      (s, r) => {
        const i = s === 1 ? z(r, 1, 10) : z(r, 0, 11), M = monat(i);
        if (s === 3) {
          const k = z(r, 2, 3);
          return wahl(r, `Jetzt ist ${M}. Welcher Monat ist in ${k} Monaten?`, monat(i + k), [[monat(i + k - 1), 'schritt', `Das ist ein Monat zu wenig. Zähle ${k} Monate weiter.`], [monat(i + k + 1), 'schritt', `Das ist ein Monat zu weit. Zähle nur ${k} Monate weiter.`]],
            'Sag die Monate der Reihe nach auf und zähle mit.', `Zähle nach ${M} weiter: ${Array.from({ length: k }, (_, n) => monat(i + n + 1)).join(', ')}.`, jahr());
        }
        const danach = s === 1 || r() < .5, d = danach ? 1 : -1;
        return wahl(r, `Welcher Monat kommt ${danach ? 'nach' : 'vor'} dem ${M}?`, monat(i + d), [[monat(i - d), 'begriff', danach ? `Der ${monat(i - 1)} kommt vor dem ${M}, nicht danach.` : `Der ${monat(i + 1)} kommt nach dem ${M}, nicht davor.`], [monat(i + 2 * d), 'schritt', 'Das ist ein Monat zu weit. Dazwischen liegt noch ein Monat.']],
          'Sag die Monate der Reihe nach auf.', `Die Reihenfolge ist: ${monat(i - 1)}, ${M}, ${monat(i + 1)}.`, jahr());
      }
    ]
  });
})();
