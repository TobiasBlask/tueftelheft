// Fertigkeiten Klasse 1, Teil 2: Plus und Minus bis 20, Geld, Uhr, Strichlisten, Zufall
(() => {
  const { z, aus, mische, zahl, wahl, big, tab } = Werk, { T, C } = Bau;

  // ---------- Bilder ----------
  /** Zehnerfeld und Zwanzigerfeld: rote Plättchen, blaue dazu, die letzten durchgestrichen */
  const f10 = (rot, blau = 0, weg = 0) => ({ k: 'feld', n: 10, rot, blau, ...(weg ? { weg } : {}) });
  const f20 = (rot, blau = 0, weg = 0) => ({ k: 'feld', n: 20, rot, blau, ...(weg ? { weg } : {}) });
  const dinge = (n, was, x) => ({ k: 'punkte', n, was, ...x });
  const geld = (...list) => ({ k: 'geld', list });
  const uhr = h => ({ k: 'uhr', h, m: 0 });
  const uhren = (...l) => ({ k: 'uhr', list: l.map(([h, cap, m = 0]) => ({ h, m, cap })) });
  const reihe = (...rows) => ({ k: 'reihe', rows: rows.map(String) });
  const model = (total, ...parts) => ({ k: 'model', total: `${total}`, parts: parts.map(String) });
  /** Rechenstrich mit Sprungbögen: sprung(7, [3, 2]) springt von 7 erst + 3, dann + 2. frage: Am Ziel steht ein Fragezeichen. */
  const sprung = (von, spruenge, frage) => ({ k: 'sprung', von, spruenge, ...(frage ? { frage: true } : {}) });
  /** Plättchen in einer Reihe: erst a in der einen Farbe, dann b in der anderen */
  const kette = (a, ca, b, cb) => ({ k: 'formen', list: [...Array(a).fill({ f: 'kreis', c: ca }), ...Array(b).fill({ f: 'kreis', c: cb })] });
  const beutel = (red, blue) => ({ k: 'balls', red, blue });
  const liste = (...rows) => ({ k: 'strich', rows });
  const zitat = t => ({ k: 'zitat', t });
  const augen = { k: 'wuerfel', list: [1, 2, 3, 4, 5, 6] };

  const NAMEN = [['Mia', 'sie'], ['Ben', 'er'], ['Ali', 'er'], ['Lena', 'sie'], ['Noah', 'er'], ['Ida', 'sie'], ['Emil', 'er'], ['Sara', 'sie']];
  const kind = r => aus(r, NAMEN), summe = l => l.reduce((a, b) => a + b, 0);
  /** Einzahl oder Mehrzahl: ez(1, 'kommt', 'kommen') */
  const ez = (n, eins, viele) => n === 1 ? eins : viele;
  /** Großer Anfangsbuchstabe für den Satzanfang: gross('er') ist 'Er' */
  const gross = w => w[0].toUpperCase() + w.slice(1);

  // ---------- Plus und Minus bis 10 ----------
  Fertig('plus20.plus', {
    merk: 'Plus heißt: Es kommt etwas dazu. Dann sind es mehr.',
    clip: [
      ['Mia hat 5 Äpfel. Ben bringt noch 3 dazu.', dinge(8, 'apfel', { c: 'rot', c2: 'green', teil: 5 })],
      ['Lege es mit Plättchen. Erst 5 rote für Mia.', f10(5)],
      ['Dann 3 blaue für Ben. Sie kommen dazu.', f10(5, 3)],
      ['Wie viele Plättchen liegen jetzt da?', f10(5, 3), { frage: ['7', '8'], ok: 1 }],
      ['Es sind 8. Dazulegen heißt plus.', big('5 [+] 3')],
      ['So schreibst du es: 5 plus 3 gleich 8.', big('5 + 3 = 8')],
      ['Bei plus kommt etwas dazu. Es werden mehr.', f10(5, 3)]
    ],
    zeig: [
      ['Wir rechnen 4 + 2. Lege zuerst 4 rote Plättchen.', f10(4)],
      ['Plus 2 heißt: 2 kommen dazu. Lege 2 blaue.', f10(4, 2)],
      ['Die 4 hast du schon. Zähle bei den blauen weiter: 5, 6.', f10(4, 2)],
      ['Es sind 6. Also: 4 + 2 = 6.', big('4 + 2 = 6')]
    ],
    anders: [
      ['Wirf zwei Würfel. Einer zeigt 4, einer zeigt 2.', { k: 'wuerfel', list: [4, 2] }],
      ['Zähle alle Punkte zusammen. Es sind 6.', { k: 'wuerfel', list: [4, 2] }],
      ['Zwei Teile werden ein Ganzes: 4 + 2 = 6.', model(6, 4, 2)]
    ],
    gen: [
      (s, r) => {
        const a = s === 1 ? z(r, 2, 5) : s === 2 ? z(r, 3, 7) : z(r, 1, 5), b = s === 1 ? z(r, 1, 3) : s === 2 ? z(r, 2, Math.min(5, 10 - a)) : z(r, Math.max(4, 8 - a), 10 - a), c = a + b;
        return zahl(`Wie viel ist ${a} + ${b}?`, c, '', s === 3 ? `Stell dir ${a} Plättchen vor. Zähle von dort ${b} weiter.` : `Die ${a} roten hast du schon. Zähle bei den blauen weiter.`, s === 3 ? `Fang bei ${a} an. Zähle ${b} weiter. Du landest bei ${c}. Also ${a} + ${b} = ${c}.` : `${a} ${ez(a, 'rotes', 'rote')} und ${b} ${ez(b, 'blaues', 'blaue')} Plättchen sind zusammen ${c}. Also ${a} + ${b} = ${c}.`, s === 3 ? big(`${a} + ${b}`) : f10(a, b),
          { fallen: [[c - 1, 'rechnen', `Fast. Die ${a} hast du schon. Der erste Schritt geht schon zur nächsten Zahl.`], [c + 1, 'rechnen', s === 3 ? `Fast. Das war ein Schritt zu viel. Zähle genau ${b} weiter.` : 'Fast. Das war ein Schritt zu viel. Tippe jedes Plättchen nur einmal an.'], ...(a > b ? [[a - b, 'operation', `Du hast ${b} weggenommen. Bei plus ${ez(b, 'kommt', 'kommen')} ${b} dazu.`]] : [])] });
      },
      (s, r) => {
        const a = z(r, s === 1 ? 2 : 3, s === 1 ? 5 : 7), b = z(r, s === 1 ? 1 : 2, Math.min(s + 2, 10 - a)), c = a + b;
        return T('lege', `${a} + ${b}: Lege ${b} Plättchen dazu.`, 'Tippe unter dem Feld auf plus. Jedes Tippen legt ein Plättchen dazu.', `${a} rote und ${b} ${ez(b, 'blaues', 'blaue')} sind zusammen ${c}. Also ${a} + ${b} = ${c}.`,
          { n: 10, start: a, answer: c, fallen: [...(b !== a ? [[b, 'begriff', `Jetzt ${ez(b, 'liegt', 'liegen')} nur ${b} da. Die ${a} roten bleiben liegen. ${b} ${ez(b, 'kommt', 'kommen')} dazu.`]] : []), [c + 1, 'rechnen', `Das ist ein Plättchen zu viel. Lege genau ${b} dazu.`], [c - 1, 'rechnen', `Ein Plättchen fehlt noch. Lege genau ${b} dazu.`]] });
      },
      (s, r) => {
        const a = z(r, 2, s === 1 ? 4 : 6), b = z(r, s === 1 ? 1 : 2, Math.min(s + 2, 9 - a)), c = a + b;
        return wahl(r, 'Welche Rechnung passt zum Bild?', `${a} + ${b} = ${c}`, [[`${a + 1} + ${b} = ${c + 1}`, 'ablesen', 'Zähle die roten Plättchen noch einmal. Die erste Zahl passt nicht.'], [`${a} + ${b} = ${c + 1}`, 'rechnen', `Die Aufgabe passt. Aber rechne ${a} und ${b} noch einmal nach.`]],
          'Zähle erst die roten Plättchen. Zähle dann die blauen.', `Es liegen ${a} rote und ${b} ${ez(b, 'blaues', 'blaue')} da. Zusammen sind es ${c}. Also ${a} + ${b} = ${c}.`, f10(a, b));
      }
    ]
  });

  Fertig('plus20.minus', {
    merk: 'Minus heißt: Es geht etwas weg. Dann sind es weniger.',
    clip: [
      ['Im Korb liegen 7 Äpfel. Ali nimmt 3 heraus.', dinge(7, 'apfel', { c: 'rot' })],
      ['Lege es mit Plättchen: 7 rote.', f10(7)],
      ['3 gehen weg. Wir streichen sie durch.', f10(7, 0, 3)],
      ['Wie viele Plättchen bleiben übrig?', f10(7, 0, 3), { frage: ['4', '3'], ok: 0 }],
      ['Es bleiben 4. Wegnehmen heißt minus.', big('7 [−] 3')],
      ['So schreibst du es: 7 minus 3 gleich 4.', big('7 − 3 = 4')],
      ['Bei minus geht etwas weg. Es werden weniger.', dinge(7, 'apfel', { c: 'rot', weg: 3 })]
    ],
    zeig: [
      ['Wir rechnen 9 − 4. Lege zuerst 9 Plättchen.', f10(9)],
      ['Minus 4 heißt: 4 gehen weg. Streiche 4 durch.', f10(9, 0, 4)],
      ['Zähle die Plättchen ohne Kreuz. Es sind 5.', f10(9, 0, 4)],
      ['Es bleiben 5. Also: 9 − 4 = 5.', big('9 − 4 = 5')]
    ],
    anders: [
      ['Du kannst auch rückwärts zählen. Starte bei der 9.', reihe(9, 8, 7, 6, 5)],
      ['Minus 4 heißt: 4 Schritte zurück. 8, 7, 6, 5.', reihe(9, 8, 7, 6, 5)],
      ['Du landest bei der 5. Also 9 − 4 = 5.', big('9 − 4 = 5')]
    ],
    gen: [
      (s, r) => {
        const a = s === 1 ? z(r, 3, 6) : s === 2 ? z(r, 5, 10) : z(r, 7, 10), b = s === 1 ? z(r, 1, 2) : s === 2 ? z(r, 2, 4) : z(r, 4, a - 1), c = a - b;
        return zahl(`Wie viel ist ${a} − ${b}?`, c, '', s === 3 ? `Stell dir ${a} Plättchen vor. ${b} gehen weg.` : 'Zähle die Plättchen ohne Kreuz.', `Von ${a} Plättchen ${ez(b, 'geht', 'gehen')} ${b} weg. Es ${ez(c, 'bleibt', 'bleiben')} ${c}. Also ${a} − ${b} = ${c}.`, s === 3 ? big(`${a} − ${b}`) : f10(a, 0, b),
          { fallen: [[c + 1, 'rechnen', `Fast. Beim Rückwärtszählen zählt die ${a} selbst nicht mit.`], [a + b, 'operation', `Das ist plus. Bei minus ${ez(b, 'geht', 'gehen')} ${b} weg. Es werden weniger.`], ...(b !== c ? [[b, 'ablesen', `${b} ${ez(b, 'geht', 'gehen')} weg. Gefragt ist, wie viele übrig bleiben.`]] : [])] });
      },
      (s, r) => {
        const a = z(r, s === 1 ? 3 : 5, s === 1 ? 6 : 10), b = z(r, 1, Math.min(s + 1, a - 1)), c = a - b;
        return T('lege', `${a} − ${b}: Nimm ${b} Plättchen weg.`, 'Tippe unter dem Feld auf minus. Jedes Tippen nimmt ein Plättchen weg.', `Von ${a} ${ez(b, 'geht', 'gehen')} ${b} weg. Es ${ez(c, 'bleibt', 'bleiben')} ${c}. Also ${a} − ${b} = ${c}.`,
          { n: 10, start: a, answer: c, fallen: [...(b !== c ? [[b, 'ablesen', `Jetzt ${ez(b, 'liegt', 'liegen')} noch ${b} da. Es ${ez(b, 'soll', 'sollen')} aber ${b} weggehen.`]] : []), [c + 1, 'rechnen', `Ein Plättchen muss noch weg. Nimm genau ${b} weg.`], ...(c > 0 ? [[c - 1, 'rechnen', `Das war eins zu viel. Nimm genau ${b} weg.`]] : [])] });
      },
      (s, r) => {
        let a, b; do { a = z(r, s === 1 ? 4 : 6, s === 1 ? 7 : 10); b = z(r, 1, Math.min(s + 2, a - 1)); } while (2 * b === a);
        return wahl(r, 'Welche Rechnung passt zum Bild?', `${a} − ${b}`, [[`${a} − ${a - b}`, 'ablesen', 'Weg gehen die Plättchen mit Kreuz. Zähle nur die mit Kreuz.'], [`${a} + ${b}`, 'operation', 'Das Kreuz heißt: weg. Wegnehmen ist minus.']],
          'Zähle erst alle Plättchen. Zähle dann die mit Kreuz.', `Es liegen ${a} Plättchen. ${b} davon ${ez(b, 'ist', 'sind')} durchgestrichen. Also ${a} − ${b}.`, f10(a, 0, b));
      }
    ]
  });

  // ---------- Aufgaben-Familien ----------
  const paar = (s, r, max = 10) => { let a, b; do { a = z(r, 1, s === 1 ? 5 : 8); b = z(r, 1, s === 1 ? 4 : 8); } while (a === b || a + b > (s === 1 ? 7 : max)); return [a, b]; };

  Fertig('plus20.tausch', {
    merk: 'Bei plus darfst du die Zahlen tauschen. Das Ergebnis bleibt gleich.',
    clip: [
      ['Lena legt 2 rote und 5 blaue Plättchen.', kette(2, 'rot', 5, 'blau')],
      ['Sie rechnet 2 + 5. Das sind 7.', big('2 + 5 = 7')],
      ['Noah schaut von der anderen Seite.', kette(5, 'blau', 2, 'rot')],
      ['Er sieht 5 + 2. Sind es jetzt mehr?', kette(5, 'blau', 2, 'rot'), { frage: ['Ja, mehr', 'Nein, gleich viele'], ok: 1 }],
      ['Kein Plättchen kam dazu. Es bleiben 7.', big(['2 + 5 = 7', '5 + 2 = 7'])],
      ['2 + 5 und 5 + 2 heißen Tauschaufgaben.', big(['2 + 5', '5 + 2'])],
      ['Das hilft bei 2 + 5: Fang mit der 5 an. Dann zählst du nur 2 weiter.', big(['2 + 5', '5 + 2'])]
    ],
    zeig: [
      ['Wir rechnen 3 + 6. Von der 3 aus musst du 6 weiterzählen.', f10(3, 6)],
      ['Tausche die Zahlen: 6 + 3. Es liegen gleich viele Plättchen da.', f10(6, 3)],
      ['Jetzt zählst du nur 3 weiter: 7, 8, 9.', f10(6, 3)],
      ['6 + 3 = 9. Also ist auch 3 + 6 = 9.', big(['6 + 3 = 9', '3 + 6 = 9'])]
    ],
    anders: [
      ['Ein Dominostein zeigt links 2 Punkte und rechts 5.', { k: 'wuerfel', list: [2, 5] }],
      ['Dreh den Stein um. Jetzt sind links 5 und rechts 2.', { k: 'wuerfel', list: [5, 2] }],
      ['Es ist derselbe Stein. Die Punkte bleiben 7.', big('2 + 5 = 5 + 2')]
    ],
    gen: [
      (s, r) => {
        const [a, b] = paar(s, r), c = a + b;
        return wahl(r, s === 1 ? `Das Bild zeigt ${a} + ${b}. Schau von der anderen Seite. Welche Aufgabe siehst du?` : `Welche Aufgabe ist die Tauschaufgabe zu ${a} + ${b}?`, `${b} + ${a}`,
          [[`${c} − ${b}`, 'begriff', 'Das ist eine Minus-Aufgabe. Bei der Tauschaufgabe tauschen nur die zwei Zahlen den Platz.'], [`${b} + ${b}`, 'ablesen', `Beide Zahlen bleiben. Die ${a} darf nicht fehlen.`]],
          'Tausche die zwei Zahlen. Das Plus bleibt.', `Bei ${a} + ${b} und ${b} + ${a} liegen gleich viele da. Es sind ${c}. Das sind Tauschaufgaben.`, c <= 8 ? kette(a, 'rot', b, 'blau') : big(`${a} + ${b}`));
      },
      (s, r) => {
        if (s === 1) {
          const [a, b] = paar(s, r), c = a + b;
          return zahl(`${a} + ${b} = ${c}. Wie viel ist dann ${b} + ${a}?`, c, '', 'Die zwei Zahlen haben nur den Platz getauscht.', `Es sind dieselben zwei Zahlen. Das Ergebnis bleibt ${c}. Also ${b} + ${a} = ${c}.`, big([`${a} + ${b} = ${c}`, `${b} + ${a} = ▢`]),
            { fallen: [[c + 1, 'rechnen', 'Du musst nicht neu zählen. Die Zahlen sind nur getauscht. Ändert sich dann das Ergebnis?'], [c - 1, 'rechnen', 'Du musst nicht neu zählen. Die Zahlen sind nur getauscht. Ändert sich dann das Ergebnis?']] });
        }
        const a = z(r, 1, 3), b = z(r, 5, 10 - a), c = a + b;
        if (s === 2) return zahl(`Rechne geschickt: ${a} + ${b}. Fang mit der großen Zahl an.`, c, '', `Tausche: ${b} + ${a}. Jetzt zählst du nur ${a} weiter.`, `${a} + ${b} ist dasselbe wie ${b} + ${a}. Von der ${b} aus ${a} weiter: ${c}.`, big([`${a} + ${b}`, `${b} + ${a}`]),
          { fallen: [[c - 1, 'rechnen', `Fast. Starte bei ${b} und zähle ${a} weiter. Die ${b} selbst zählt nicht mit.`], [b - a, 'operation', `Du hast ${a} weggenommen. Bei plus ${ez(a, 'kommt', 'kommen')} ${a} dazu.`]] });
        const vorn = r() < .5, luecke = vorn ? `▢ + ${b} = ${b} + ${a}` : `${a} + ▢ = ${b} + ${a}`, x = vorn ? a : b, y = vorn ? b : a;
        return zahl(`${luecke}. Welche Zahl fehlt?`, x, '', 'Links und rechts stehen dieselben zwei Zahlen. Nur der Platz ist getauscht.', `Rechts stehen ${b} und ${a}. Links steht schon die ${y}. Es fehlt die ${x}.`, big(luecke),
          { fallen: [[c, 'ablesen', 'Gesucht ist nicht das Ergebnis. Links und rechts stehen dieselben zwei Zahlen.'], [y, 'ablesen', `Die ${y} steht links schon da. Es fehlt die andere Zahl.`]] });
      },
      (s, r) => {
        const a = z(r, 1, s === 1 ? 2 : 3), b = z(r, s === 1 ? 4 : 5, 10 - a), c = a + b, [n, p] = kind(r), vorn = s > 1 && r() < .4, auf = vorn ? `${b} + ${a}` : `${a} + ${b}`;
        return wahl(r, `${n} rechnet ${auf}. Mit welcher Zahl fängt ${p} am besten an?`, `mit der ${b}`, [[`mit der ${a}`, 'regel', 'Das geht auch. Von der größeren Zahl aus zählst du aber weniger weiter.']],
          'Von welcher Zahl aus musst du weniger weiterzählen?', `Bei plus darfst du tauschen. Von der ${b} aus zählst du nur ${a} weiter. Das Ergebnis ist ${c}.`, big(auf));
      }
    ]
  });

  Fertig('plus20.umkehr', {
    merk: 'Minus macht plus rückgängig: 5 + 3 = 8, also 8 − 3 = 5.',
    clip: [
      ['Im Teich sind 5 Fische. 3 schwimmen dazu.', dinge(8, 'fisch', { c: 'blau', c2: 'orange', teil: 5 })],
      ['5 + 3 = 8. Jetzt sind es 8 Fische.', big('5 + 3 = 8')],
      ['Die 3 schwimmen wieder weg.', dinge(8, 'fisch', { c: 'blau', c2: 'orange', teil: 5, weg: 3 })],
      ['Wie viele Fische sind noch da?', dinge(8, 'fisch', { c: 'blau', c2: 'orange', teil: 5, weg: 3 }), { frage: ['5', '8'], ok: 0 }],
      ['Wieder 5, wie am Anfang. 8 − 3 = 5.', big('8 − 3 = 5')],
      ['Minus macht plus rückgängig. 8 − 3 heißt Umkehraufgabe.', big(['5 + 3 = 8', '8 − 3 = 5'])],
      ['So prüfst du auch 8 − 3 = 5: Rechne 5 + 3. Es sind wieder 8.', big(['8 − 3 = 5', '5 + 3 = 8'])]
    ],
    zeig: [
      ['Wir suchen die Umkehraufgabe zu 6 + 2 = 8. Es liegen 6 rote und 2 blaue da.', f10(6, 2)],
      ['Umkehren heißt: Die 2 blauen gehen wieder weg.', f10(6, 2, 2)],
      ['Du startest beim Ergebnis 8. Davon gehen 2 weg.', big('8 − 2')],
      ['Übrig sind die 6 vom Anfang. Die Umkehraufgabe heißt 8 − 2 = 6.', big(['6 + 2 = 8', '8 − 2 = 6'])]
    ],
    anders: [
      ['Denk an einen Weg. Du gehst von der 5 aus 3 Schritte vor. Du bist bei 8.', reihe(5, '+ 3 →', 8)],
      ['Jetzt gehst du denselben Weg zurück. Das sind wieder 3 Schritte.', reihe(5, '← − 3', 8)],
      ['Du bist wieder bei der 5. Hin ist plus, zurück ist minus.', big(['5 + 3 = 8', '8 − 3 = 5'])]
    ],
    gen: [
      (s, r) => {
        const [a, b] = paar(s, r), c = a + b, gr = Math.max(a, b), kl = Math.min(a, b);
        if (s === 3) return wahl(r, `Welche Aufgabe ist die Umkehraufgabe zu ${c} − ${b} = ${a}?`, `${a} + ${b} = ${c}`,
          [[`${c} − ${a} = ${b}`, 'begriff', 'Das ist noch eine Minus-Aufgabe. Minus machst du mit plus rückgängig.'], [`${gr} − ${kl} = ${gr - kl}`, 'regel', 'Die Umkehraufgabe endet wieder bei der Zahl vom Anfang.']],
          'Umkehren heißt: Was wegging, kommt wieder dazu.', `${c} − ${b} = ${a}. Die ${b} ${ez(b, 'kommt', 'kommen')} wieder dazu. Dann bist du zurück bei ${c}. Also ${a} + ${b} = ${c}.`, big(`${c} − ${b} = ${a}`));
        return wahl(r, `Welche Aufgabe ist die Umkehraufgabe zu ${a} + ${b} = ${c}?`, `${c} − ${b} = ${a}`,
          [[`${b} + ${a} = ${c}`, 'begriff', 'Das ist die Tauschaufgabe. Die Umkehraufgabe ist eine Minus-Aufgabe.'], [`${gr} − ${kl} = ${gr - kl}`, 'regel', 'Die Umkehraufgabe startet beim Ergebnis der Plus-Aufgabe.']],
          'Umkehren heißt: Was dazukam, geht wieder weg.', `${a} + ${b} = ${c}. Die ${b} ${ez(b, 'geht', 'gehen')} wieder weg. Dann bist du zurück bei ${a}. Also ${c} − ${b} = ${a}.`, s === 1 ? f10(a, b, b) : big(`${a} + ${b} = ${c}`));
      },
      (s, r) => {
        const [a, b] = paar(s, r), c = a + b;
        if (s === 3) return zahl(`${c} − ${b} = ${a}. Wie viel ist dann ${a} + ${b}?`, c, '', 'Du musst nicht neu rechnen. Was wegging, kommt wieder dazu.', `Erst ${ez(b, 'geht', 'gehen')} ${b} weg, dann ${ez(b, 'kommt', 'kommen')} ${b} wieder dazu. Du bist zurück bei ${c}.`, big([`${c} − ${b} = ${a}`, `${a} + ${b} = ▢`]),
          { fallen: [[a, 'ablesen', `${a} ist das Ergebnis vom Minus. Mit plus ${b} geht es zurück zum Anfang.`], [b, 'ablesen', `Die ${b} kommt wieder dazu. Gesucht ist, wo du dann landest.`]] });
        return zahl(`${a} + ${b} = ${c}. Wie viel ist dann ${c} − ${b}?`, a, '', 'Du musst nicht neu rechnen. Was dazukam, geht wieder weg.', `${b} ${ez(b, 'kam', 'kamen')} dazu, ${b} ${ez(b, 'geht', 'gehen')} wieder weg. Du bist zurück bei ${a}.`, s === 1 ? f10(a, b, b) : big([`${a} + ${b} = ${c}`, `${c} − ${b} = ▢`]),
          { fallen: [[b, 'ablesen', `Die ${b} geht weg. Übrig bleibt die andere Zahl aus der Plus-Aufgabe.`], [c, 'ablesen', `Bei ${c} startet die Minus-Aufgabe. Gesucht ist, was nach dem Wegnehmen bleibt.`]] });
      },
      (s, r) => {
        const [a, b] = paar(s, r), c = a + b, [n] = kind(r), daneben = [...(c < 10 ? [1] : []), ...(a > 1 ? [-1] : [])], stimmt = !daneben.length || r() < .45, x = stimmt ? a : a + aus(r, daneben);
        return wahl(r, `${n} rechnet ${c} − ${b} = ${x}. Prüfe mit plus: ${x} + ${b}. Stimmt das Ergebnis?`, stimmt ? 'Ja, es stimmt' : 'Nein, es stimmt nicht',
          stimmt ? [['Nein, es stimmt nicht', 'rechnen', `${x} + ${b} = ${c}. Du landest wieder bei ${c}. Also stimmt es.`]] : [['Ja, es stimmt', 'rechnen', `${x} + ${b} = ${x + b}. Das ist nicht ${c}. Also stimmt es nicht.`]],
          `Rechne ${x} + ${b}. Kommt wieder ${c} heraus?`, stimmt ? `${x} + ${b} = ${c}. Die Probe passt. Also ist ${c} − ${b} = ${x} richtig.` : `${x} + ${b} = ${x + b}, nicht ${c}. Richtig ist ${c} − ${b} = ${a}.`, big([`${c} − ${b} = ${x}`, `${x} + ${b} = ?`]));
      }
    ]
  });

  const SAMMEL = [['Sterne', 'stern', 'gelb'], ['Äpfel', 'apfel', 'rot'], ['Herzen', 'herz', 'pink']];
  Fertig('plus20.ergaenzen', {
    merk: 'Ergänzen heißt: Zähle weiter bis zum Ziel. So viele fehlen noch.',
    clip: [
      ['Ida will 8 Sterne sammeln. Sie hat schon 5.', dinge(5, 'stern', { c: 'gelb' })],
      ['Wie viele fehlen noch? Lege die 5 ins Feld.', f10(5)],
      ['Lege blaue dazu, bis es 8 sind.', f10(5, 3)],
      ['Wie viele blaue sind dazugekommen?', f10(5, 3), { frage: ['3', '8'], ok: 0 }],
      ['Es fehlen 3. So schreibst du die Frage: 5 + ▢ = 8.', big('5 + ▢ = 8')],
      ['Ins Kästchen kommt die fehlende Zahl.', big('5 + [3] = 8')],
      ['Das heißt ergänzen: weiterzählen bis zum Ziel.', f10(5, 3)]
    ],
    zeig: [
      ['6 + ▢ = 10. Gesucht ist die Zahl im Kästchen.', big('6 + ▢ = 10')],
      ['Lege 6 rote Plättchen ins Zehnerfeld. Das Ziel ist das volle Feld.', f10(6)],
      ['Fülle die leeren Plätze mit blauen. Es sind 4. So viele fehlen bis 10.', f10(6, 4)],
      ['Also 6 + 4 = 10. Ins Kästchen kommt die 4.', big('6 + [4] = 10')]
    ],
    anders: [
      ['Die 10 ist das Ganze. Ein Teil ist 6. Der andere Teil fehlt.', model(10, 6, '?')],
      ['Nimm die 6 vom Ganzen weg. Es bleiben 4.', f10(10, 0, 6)],
      ['10 − 6 = 4. Der andere Teil ist 4. Probe: 6 + 4 = 10.', big(['10 − 6 = 4', '6 + 4 = 10'])]
    ],
    gen: [
      (s, r) => {
        const c = s === 1 ? z(r, 5, 8) : s === 2 ? (r() < .3 ? 9 : 10) : z(r, 7, 10), a = z(r, s === 1 ? 2 : 1, c - 1), f = c - a, art = s === 3 ? z(r, 1, 2) : 0;
        if (art === 2) return zahl(`${c} − ▢ = ${a}. Welche Zahl fehlt?`, f, '', `Von ${c} geht etwas weg. Dann ${ez(a, 'bleibt', 'bleiben')} ${a}. Wie viele gehen weg?`, `Von ${c} ${ez(f, 'geht', 'gehen')} ${f} weg, dann ${ez(a, 'bleibt', 'bleiben')} ${a}. Also ${c} − ${f} = ${a}.`, big(`${c} − ▢ = ${a}`),
          { fallen: [...(a !== f ? [[a, 'ablesen', `${a} ${ez(a, 'bleibt', 'bleiben')} übrig. Gesucht ist, wie viele weggehen.`]] : []), [c + a, 'operation', `Du hast ${c} + ${a} gerechnet. Gesucht ist, was von ${c} weggeht.`], [c, 'ablesen', `Dann wären alle ${c} weg. Es ${ez(a, 'soll', 'sollen')} aber ${a} bleiben.`]] });
        const auf = art === 1 ? `▢ + ${a} = ${c}` : `${a} + ▢ = ${c}`;
        return zahl(`${auf}. Welche Zahl fehlt?`, f, '', `Zähle von ${a} weiter bis ${c}. Wie viele Schritte sind das?`, `Von ${a} bis ${c} ${ez(f, 'fehlt', 'fehlen')} ${f}. Probe: ${a} + ${f} = ${c}.`, art === 1 ? big(auf) : c === 10 ? f10(a) : model(c, a, '?'),
          { fallen: [[c, 'ablesen', `Die ${c} ist das Ziel. Gesucht ist die Zahl im Kästchen.`], [a + c, 'operation', `Du hast ${a} + ${c} gerechnet. Gesucht ist, wie viele von ${a} bis ${c} fehlen.`], [f + 1, 'rechnen', `Fast. Die ${a} hast du schon. Zähle erst ab ${a + 1}.`]] });
      },
      (s, r) => {
        const c = s === 1 ? z(r, 5, 8) : s === 2 ? 10 : z(r, 7, 10), a = z(r, 2, c - (s === 3 ? 3 : 1)), f = c - a;
        return T('lege', `Es liegen ${a} Plättchen. Lege dazu, bis es ${c} sind.`, `Zähle beim Legen mit. Nach ${a} kommt ${a + 1}.`, `Von ${a} bis ${c} ${ez(f, 'fehlt', 'fehlen')} ${f}. Also ${a} + ${f} = ${c}.`,
          { n: 10, start: a, answer: c, fallen: [...(f !== a ? [[f, 'begriff', `Es ${ez(f, 'fehlt', 'fehlen')} ${f}. Die ${a} roten bleiben aber liegen. Am Ende liegen ${c}.`]] : []), [c - 1, 'rechnen', `Jetzt liegen ${c - 1}. Eins fehlt noch bis ${c}.`]] });
      },
      (s, r) => {
        const c = s === 1 ? z(r, 5, 8) : s === 2 ? 10 : z(r, 7, 10), a = z(r, 2, c - 1), f = c - a, [n, p] = kind(r), [d, was, farbe] = aus(r, SAMMEL);
        return zahl(`${n} will ${c} ${d} sammeln. ${a} hat ${p} schon. Wie viele fehlen noch?`, f, '', `Zähle von ${a} weiter bis ${c}.`, `Von ${a} bis ${c} ${ez(f, 'fehlt', 'fehlen')} ${f}. Denn ${a} + ${f} = ${c}.`, s === 1 ? dinge(a, was, { c: farbe }) : c === 10 ? f10(a) : model(c, a, '?'),
          { fallen: [[c, 'ablesen', `${c} ist das Ziel. Gefragt ist, wie viele noch fehlen.`], [a + c, 'operation', `Es kommen nicht ${c} dazu. Gesucht ist, was von ${a} bis ${c} fehlt.`], [f + 1, 'rechnen', `Fast. Die ${a} hat ${p} schon. Zähle erst ab ${a + 1}.`]] });
      }
    ]
  });

  // ---------- Über die 10 ----------
  /** Kleine Aufgabe ohne Zehner: [a, b, Ergebnis, Zeichen] */
  const klein = (r, plus) => { const a = plus ? z(r, 1, 7) : z(r, 3, 9), b = plus ? z(r, 1, 9 - a) : z(r, 1, a - 1); return [a, b, plus ? a + b : a - b, plus ? '+' : '−']; };

  Fertig('plus20.analog', {
    merk: '3 + 4 hilft bei 13 + 4. Der Zehner bleibt liegen.',
    clip: [
      ['Noah kann 3 + 4. Aber 13 + 4?', big(['3 + 4', '13 + 4'])],
      ['Lege 3 rote und 4 blaue. Das sind 7.', f10(3, 4)],
      ['Jetzt 13 + 4. Oben liegt ein voller Zehner.', f20(13, 4)],
      ['Unten liegt wieder 3 + 4. Wie viele sind unten?', f20(13, 4), { frage: ['7', '17'], ok: 0 }],
      ['Unten sind es 7. Der Zehner oben kommt dazu.', big('10 + 7 = 17')],
      ['13 + 4 = 17. Die kleine Aufgabe hat geholfen.', big(['3 + 4 = 7', '13 + 4 = 17'])],
      ['Bei minus geht es genauso.', big(['7 − 2 = 5', '17 − 2 = 15'])]
    ],
    zeig: [
      ['Wir rechnen 15 + 3. Die 15 sind 1 Zehner und 5 Einer.', f20(15)],
      ['Die kleine Aufgabe ist 5 + 3. Das sind 8.', big('5 + 3 = 8')],
      ['Lege 3 blaue dazu. Der Zehner oben bleibt, wie er ist.', f20(15, 3)],
      ['1 Zehner und 8 Einer sind 18. Also 15 + 3 = 18.', big(['5 + 3 = 8', '15 + 3 = 18'])]
    ],
    anders: [
      ['Nimm eine Zehnerstange und 3 Einer. Das ist 13.', { k: 'dienes', z: 1, e: 3 }],
      ['Lege 4 Einer dazu. Du rechnest nur bei den Einern: 3 + 4 = 7.', { k: 'dienes', z: 1, e: 7 }],
      ['Die Stange bleibt liegen. 1 Zehner und 7 Einer sind 17.', big('13 + 4 = 17')]
    ],
    gen: [
      (s, r) => {
        const plus = s === 1 || r() < .5, [a, b, k, zch] = klein(r, plus), g = 10 + k, kl = `${a} ${zch} ${b} = ${k}`, gr = `${10 + a} ${zch} ${b}`;
        return zahl(s === 3 ? `Wie viel ist ${gr}?` : `${kl}. Wie viel ist dann ${gr}?`, g, '', s === 3 ? 'Welche kleine Aufgabe hilft dir? Denk dir den Zehner kurz weg.' : 'Bei den Einern rechnest du wie in der kleinen Aufgabe. Der Zehner bleibt.', `${kl}. Der Zehner kommt dazu: 10 + ${k} = ${g}. Also ${gr} = ${g}.`,
          s === 1 ? f20(10 + a, b) : s === 2 ? big([kl, `${gr} = ▢`]) : big(gr),
          { fallen: [[k, 'stelle', `Das ist das Ergebnis der kleinen Aufgabe. Der Zehner kommt noch dazu: 10 + ${k}.`], ...(k > 1 ? [[10 * k + 1, 'stelle', 'Du hast die Ziffern vertauscht. Vorn steht der Zehner, dahinter stehen die Einer.']] : []), plus ? [10 + a - b, 'operation', `Du hast ${b} weggenommen. Bei plus ${ez(b, 'kommt', 'kommen')} ${b} dazu.`] : [10 + a + b, 'operation', `Du hast ${b} dazugelegt. Bei minus ${ez(b, 'geht', 'gehen')} ${b} weg.`]].filter(([w]) => w >= 0 && w <= 91),
            ...(s === 3 ? { schritte: [[`Die kleine Aufgabe: Wie viel ist ${a} ${zch} ${b}?`, k], [`Jetzt mit dem Zehner: Wie viel ist ${gr}?`, g]] } : {}) });
      },
      (s, r) => {
        const plus = s === 1 || (s === 3 && r() < .5), [a, b, k, zch] = klein(r, plus), gr = `${10 + a} ${zch} ${b}`;
        return wahl(r, `Welche kleine Aufgabe hilft bei ${gr}?`, `${a} ${zch} ${b}`,
          plus ? [[`1 + ${b}`, 'stelle', 'Die 1 vorn ist der Zehner. Die kleine Aufgabe rechnet mit den Einern.'], [`10 + ${b}`, 'stelle', 'Der Zehner bleibt liegen. Gerechnet wird unten bei den Einern.']] : [[`${a} + ${b}`, 'operation', 'Das Rechenzeichen bleibt gleich. Aus minus wird nicht plus.'], [`10 − ${b}`, 'stelle', 'Der Zehner bleibt ganz. Es geht nur unten bei den Einern etwas weg.']],
          s === 3 ? 'Denk dir den Zehner kurz weg. Was bleibt von der Aufgabe?' : 'Schau auf die untere Reihe im Feld.', `${10 + a} sind 1 Zehner und ${a} Einer. Gerechnet wird bei den Einern: ${a} ${zch} ${b} = ${k}. Mit dem Zehner sind es ${10 + k}.`,
          s === 3 ? big(gr) : plus ? f20(10 + a, b) : f20(10 + a, 0, b));
      },
      (s, r) => {
        const plus = s === 1 || r() < .5, [a, b, k, zch] = klein(r, plus);
        return T('lege', plus ? `${10 + a} + ${b}: Lege ${b} Plättchen dazu.` : `${10 + a} − ${b}: Nimm ${b} Plättchen weg.`, 'Die obere Reihe bleibt voll. Es ändert sich nur etwas in der unteren Reihe.', `Unten rechnest du ${a} ${zch} ${b} = ${k}. Mit dem Zehner oben sind es ${10 + k}.`,
          { n: 20, start: 10 + a, answer: 10 + k, fallen: [[k, 'stelle', 'Der Zehner oben bleibt liegen. Du rechnest nur unten bei den Einern.'], ...(b !== 10 + k ? [[b, 'begriff', plus ? `Jetzt ${ez(b, 'liegt', 'liegen')} nur ${b} da. Die ${10 + a} bleiben liegen. ${b} ${ez(b, 'kommt', 'kommen')} dazu.` : `Jetzt ${ez(b, 'liegt', 'liegen')} noch ${b} da. Es ${ez(b, 'soll', 'sollen')} aber ${b} weggehen.`]] : [])] });
      }
    ]
  });

  /** Plus über die 10: [a, b, bis zur 10, Rest, Ergebnis] */
  const drueber = (s, r) => { const a = s === 1 ? z(r, 8, 9) : s === 2 ? z(r, 6, 9) : z(r, 3, 8), b = s === 1 ? z(r, 11 - a, 5) : s === 2 ? z(r, 11 - a, a) : z(r, Math.max(a + 1, 11 - a), 9); return [a, b, 10 - a, a + b - 10, a + b]; };

  Fertig('plus20.ueber', {
    merk: 'Über die 10 in zwei Schritten: erst bis zur 10, dann den Rest dazu.',
    clip: [
      ['Mia hat 8 Murmeln. Sie gewinnt 5 dazu.', { k: 'punkte', gruppen: [8, 5], c: 'green' }],
      ['8 + 5. Lege 8 rote ins Zwanzigerfeld.', f20(8)],
      ['Oben sind noch 2 Plätze frei. Lege erst 2 dazu.', f20(8, 2)],
      ['Von den 5 sind 2 gelegt. Wie viele fehlen noch?', f20(8, 2), { frage: ['3', '5'], ok: 0 }],
      ['Noch 3. Sie kommen in die untere Reihe.', f20(8, 5)],
      ['Ein voller Zehner und 3. Das siehst du ohne Zählen: 13.', big('10 + 3 = 13')],
      ['8 + 5 = 13. Erst bis zur 10, dann weiter.', big(['8 + 2 = 10', '10 + 3 = 13'])]
    ],
    zeig: [
      ['Wir rechnen 7 + 5. Lege 7 rote Plättchen. Bis zur 10 fehlen 3.', f20(7)],
      ['Zerlege die 5 in 3 und 2. Die 3 füllen die obere Reihe.', model(5, 3, 2)],
      ['Erster Schritt: 7 + 3 = 10. Die obere Reihe ist voll.', f20(7, 3)],
      ['Zweiter Schritt: 10 + 2 = 12. Die anderen 2 liegen unten.', f20(7, 5)],
      ['Also 7 + 5 = 12.', big(['7 + 3 = 10', '10 + 2 = 12'])]
    ],
    anders: [
      ['Stell dir einen Weg vor. Du stehst auf der 7. Du willst 5 Schritte vor.', sprung(7, [5], true)],
      ['Spring erst 3 Schritte bis zur 10. Dort machst du kurz Halt.', sprung(7, [3])],
      ['Von den 5 Schritten sind noch 2 übrig. Spring weiter zur 12.', sprung(7, [3, 2])],
      ['Zwei Sprünge, ein Ergebnis: 7 + 5 = 12.', big('7 + 5 = 12')]
    ],
    gen: [
      (s, r) => {
        const [a, b, erg, rest, c] = drueber(s, r);
        return zahl(`Wie viel ist ${a} + ${b}?`, c, '', `Wie viele fehlen von ${a} bis zur 10? Die legst du zuerst dazu.`, `${a} + ${erg} = 10. Von der ${b} ${ez(rest, 'bleibt', 'bleiben')} noch ${rest}. 10 + ${rest} = ${c}. Also ${a} + ${b} = ${c}.`, s === 1 ? f20(a, b) : s === 2 ? f20(a) : big(`${a} + ${b}`),
          { fallen: [[10 + b, 'schritt', `Du hast nach der 10 noch einmal die ganze ${b} dazugelegt. Ein Teil von der ${b} steckt aber schon in der 10.`], [10, 'schritt', `Bei 10 ist erst der erste Schritt fertig. Wie viele fehlen noch von der ${b}?`], [c - 1, 'rechnen', `Fast. Rechne in zwei Schritten: erst ${a} + ${erg} = 10, dann den Rest von der ${b}.`], [c + 1, 'rechnen', `Fast. Rechne in zwei Schritten: erst ${a} + ${erg} = 10, dann den Rest von der ${b}.`], ...(rest > 1 ? [[10 * rest + 1, 'stelle', 'Du hast die Ziffern vertauscht. Vorn steht der Zehner, dahinter stehen die Einer.']] : [])],
            schritte: [[`Wie viele fehlen von ${a} bis 10?`, erg], [`Die ${b} ist ${erg} und wie viel?`, rest], [`Wie viel ist 10 + ${rest}?`, c]] });
      },
      (s, r) => {
        const [a, b, erg, rest, c] = drueber(s, r);
        return zahl(s === 3 ? `Du rechnest ${a} + ${b} in zwei Schritten. Erst bis zur 10. Wie viele kommen danach noch dazu?` : `Du rechnest ${a} + ${b}. Bis zur 10 legst du ${erg} dazu. Wie viele kommen danach noch dazu?`, rest, '', s === 3 ? `Wie viele fehlen von ${a} bis 10? Was bleibt dann von der ${b} übrig?` : `Zerlege die ${b}: ${erg} und wie viel?`, `Die ${b} ist ${erg} und ${rest}. Erst ${a} + ${erg} = 10. Danach ${ez(rest, 'kommt', 'kommen')} noch ${rest} dazu.`, f20(a, erg),
          { fallen: [[b, 'schritt', `${erg} von den ${b} ${ez(erg, 'ist', 'sind')} schon gelegt. Wie viele bleiben von den ${b} übrig?`], [c, 'ablesen', 'Gefragt ist noch nicht das Ergebnis. Gefragt ist der zweite Schritt.'], ...(erg !== rest ? [[erg, 'ablesen', `${erg} ist der erste Schritt. Gefragt ist, was von der ${b} danach übrig ist.`]] : [])] });
      },
      (s, r) => {
        const [a, b, erg, rest, c] = drueber(s, r);
        return T('lege', `${a} + ${b}: Lege ${b} Plättchen dazu.`, 'Fülle erst die obere Reihe. Der Rest kommt in die untere Reihe.', `${a} + ${erg} = 10. Dann noch ${rest} in die untere Reihe. Es liegen ${c}. Also ${a} + ${b} = ${c}.`,
          { n: 20, start: a, answer: c, fallen: [[10, 'schritt', `Die obere Reihe ist voll. Von den ${b} fehlen aber noch welche.`], [10 + b, 'schritt', `Das sind zu viele. ${erg} von den ${b} ${ez(erg, 'liegt', 'liegen')} schon in der oberen Reihe.`]] });
      },
      (s, r) => {
        const [a, b, erg, rest] = drueber(s, r);
        return wahl(r, `Du rechnest ${a} + ${b}. Erst bis zur 10. Welche zwei Schritte passen?`, `erst + ${erg}, dann + ${rest}`,
          [[`erst + ${erg}, dann + ${b}`, 'schritt', `Nach dem ersten Schritt ${ez(erg, 'ist', 'sind')} ${erg} von den ${b} schon dabei. Wie viele fehlen dann noch?`], [`erst + ${rest}, dann + ${erg}`, 'regel', 'Das Ergebnis stimmt auch. Der erste Schritt soll aber genau bis zur 10 gehen.']],
          `Wie viele fehlen von ${a} bis zur 10? Das ist der erste Schritt.`, `${a} + ${erg} = 10. Von der ${b} ${ez(rest, 'bleibt', 'bleiben')} ${rest}. Also erst + ${erg}, dann + ${rest}.`, f20(a));
      }
    ]
  });

  /** Minus über die 10: [c, b, bis zur 10, Rest, Ergebnis] */
  const drunter = (s, r) => {
    let c, b;
    // Stufe 3: jedes Zahlenpaar gleich oft. Sonst wäre fast jede zweite Aufgabe eine mit dem Ergebnis 9 und jede fünfte 18 − 9.
    if (s === 3) do { c = z(r, 14, 18); b = z(r, 5, 9); } while (b < c - 9);
    else { c = z(r, 11, s === 1 ? 13 : 15); b = s === 1 ? z(r, c - 9, 5) : z(r, Math.max(c - 9, 4), 9); }
    return [c, b, c - 10, b - (c - 10), c - b];
  };

  Fertig('plus20.unter', {
    merk: 'Minus über die 10: erst zurück bis zur 10, dann den Rest wegnehmen.',
    clip: [
      ['Ben hat 13 Karten. Er gibt 5 ab.', f20(13)],
      ['13 − 5. Unten liegen 3. Die gehen zuerst weg.', f20(13, 0, 3)],
      ['Jetzt sind es noch 10. Von den 5 sind erst 3 weg.', f20(13, 0, 3)],
      ['Wie viele müssen noch weg?', f20(13, 0, 3), { frage: ['2', '5'], ok: 0 }],
      ['Noch 2. Die nimmst du oben vom Zehner weg.', f20(13, 0, 5)],
      ['Oben bleiben 8. Also 13 − 5 = 8.', big('13 − 5 = 8')],
      ['Erst zurück bis zur 10, dann weiter.', big(['13 − 3 = 10', '10 − 2 = 8'])]
    ],
    zeig: [
      ['Wir rechnen 14 − 6. Lege 14: oben ein voller Zehner, unten 4.', f20(14)],
      ['Zerlege die 6 in 4 und 2. Die 4 gehen zuerst unten weg.', model(6, 4, 2)],
      ['Erster Schritt: 14 − 4 = 10. Die untere Reihe ist leer.', f20(14, 0, 4)],
      ['Zweiter Schritt: 10 − 2 = 8. Die 2 gehen oben weg.', f20(14, 0, 6)],
      ['Also 14 − 6 = 8.', big(['14 − 4 = 10', '10 − 2 = 8'])]
    ],
    anders: [
      ['Stell dir einen Weg vor. Du stehst auf der 14. Du willst 6 Schritte zurück.', sprung(14, [-6], true)],
      ['Spring erst 4 Schritte zurück bis zur 10. Dort machst du kurz Halt.', sprung(14, [-4])],
      ['Von den 6 Schritten sind noch 2 übrig. Spring weiter zurück zur 8.', sprung(14, [-4, -2])],
      ['Zwei Sprünge zurück, ein Ergebnis: 14 − 6 = 8.', big('14 − 6 = 8')]
    ],
    gen: [
      (s, r) => {
        const [c, b, ab, rest, d] = drunter(s, r);
        return zahl(`Wie viel ist ${c} − ${b}?`, d, '', `Geh erst zurück bis zur 10. Was bleibt dann von der ${b} übrig?`, `${c} − ${ab} = 10. Von der ${b} ${ez(rest, 'bleibt', 'bleiben')} noch ${rest}. 10 − ${rest} = ${d}. Also ${c} − ${b} = ${d}.`, s === 1 ? f20(c, 0, b) : s === 2 ? f20(c) : big(`${c} − ${b}`),
          { fallen: [[10 + rest, 'regel', `Du hast ${b} − ${ab} gerechnet und den Zehner behalten. Es gehen aber alle ${b} weg.`], ...(b < 10 ? [[10 - b, 'schritt', `Du hast die ganze ${b} von der 10 weggenommen. ${ab} davon ${ez(ab, 'war', 'waren')} aber schon weg.`]] : []), [10, 'schritt', `Bei 10 ist erst der erste Schritt fertig. Wie viele von den ${b} müssen noch weg?`], [d + 1, 'rechnen', `Fast. Rechne in zwei Schritten: erst ${c} − ${ab} = 10, dann den Rest von der ${b}.`], [d - 1, 'rechnen', `Fast. Rechne in zwei Schritten: erst ${c} − ${ab} = 10, dann den Rest von der ${b}.`]],
            schritte: [['Wie viele nimmst du weg, bis du bei 10 bist?', ab], [`Die ${b} ist ${ab} und wie viel?`, rest], [`Wie viel ist 10 − ${rest}?`, d]] });
      },
      (s, r) => {
        const [c, b, ab, rest, d] = drunter(s, r);
        return zahl(s === 3 ? `Du rechnest ${c} − ${b} in zwei Schritten. Erst zurück bis zur 10. Wie viele müssen danach noch weg?` : `Du rechnest ${c} − ${b}. Erst nimmst du ${ab} weg bis zur 10. Wie viele müssen danach noch weg?`, rest, '', s === 3 ? `Wie viele gehen von ${c} bis 10 weg? Was bleibt dann von der ${b} übrig?` : `Zerlege die ${b}: ${ab} und wie viel?`, `Die ${b} ist ${ab} und ${rest}. Erst ${c} − ${ab} = 10. Danach ${ez(rest, 'muss', 'müssen')} noch ${rest} weg.`, f20(c, 0, ab),
          { fallen: [[b, 'schritt', `${ab} von den ${b} ${ez(ab, 'ist', 'sind')} schon weg. Wie viele von den ${b} müssen dann noch weg?`], ...(d !== rest ? [[d, 'ablesen', 'Gefragt ist noch nicht das Ergebnis. Gefragt ist der zweite Schritt.']] : []), ...(ab !== rest ? [[ab, 'ablesen', `${ab} ist der erste Schritt. Gefragt ist, was von der ${b} danach übrig ist.`]] : [])] });
      },
      (s, r) => {
        const [c, b, ab, rest, d] = drunter(s, r);
        return T('lege', `${c} − ${b}: Nimm ${b} Plättchen weg.`, 'Räume erst die untere Reihe leer. Der Rest geht oben weg.', `${c} − ${ab} = 10. Dann ${ez(rest, 'geht', 'gehen')} oben noch ${rest} weg. Es bleiben ${d}. Also ${c} − ${b} = ${d}.`,
          { n: 20, start: c, answer: d, fallen: [[10, 'schritt', `Die untere Reihe ist leer. Von den ${b} müssen aber noch welche weg.`], [d + 1, 'rechnen', `Eins muss noch weg. Nimm genau ${b} weg.`], [d - 1, 'rechnen', `Das war eins zu viel. Nimm genau ${b} weg.`]] });
      },
      (s, r) => {
        const [c, b, ab, rest] = drunter(s, r);
        return wahl(r, `Du rechnest ${c} − ${b}. Erst zurück bis zur 10. Welche zwei Schritte passen?`, `erst − ${ab}, dann − ${rest}`,
          [[`erst − ${ab}, dann − ${b}`, 'schritt', `Nach dem ersten Schritt ${ez(ab, 'ist', 'sind')} ${ab} von den ${b} schon weg. Wie viele müssen dann noch weg?`], [`erst − ${rest}, dann − ${ab}`, 'regel', 'Das Ergebnis stimmt auch. Der erste Schritt soll aber genau bis zur 10 gehen.']],
          `Wie viele gehen von ${c} weg bis zur 10? Das ist der erste Schritt.`, `${c} − ${ab} = 10. Von der ${b} ${ez(rest, 'bleibt', 'bleiben')} ${rest}. Also erst − ${ab}, dann − ${rest}.`, f20(c));
      }
    ]
  });

  // ---------- Rechengeschichten ----------
  /** Jede Geschichte gibt es mit plus und mit minus. dazu und weg: der Anfang ohne Frage, fp und fm: die Fragen dazu. */
  const GESCH = [
    { was: 'stern', c: 'gelb', dazu: (a, b, n, p) => `${n} hat ${a} Sterne. ${gross(p)} bekommt ${b} dazu.`, weg: (a, b, n, p) => `${n} hat ${a} Sterne. ${gross(p)} verschenkt ${b}.`, fp: p => `Wie viele Sterne hat ${p} jetzt?`, fm: p => `Wie viele Sterne hat ${p} noch?` },
    { was: 'punkt', c: 'blau', dazu: (a, b) => `Auf dem Ast sitzen ${a} Vögel. ${b} fliegen dazu.`, weg: (a, b) => `Auf dem Ast sitzen ${a} Vögel. ${b} fliegen weg.`, fp: () => 'Wie viele Vögel sind es jetzt?', fm: () => 'Wie viele Vögel sitzen noch da?' },
    { was: 'fisch', c: 'orange', dazu: (a, b) => `Im Teich schwimmen ${a} Fische. ${b} schwimmen dazu.`, weg: (a, b) => `Im Teich schwimmen ${a} Fische. ${b} schwimmen weg.`, fp: () => 'Wie viele Fische sind es jetzt?', fm: () => 'Wie viele Fische sind noch da?' },
    { was: 'apfel', c: 'rot', dazu: (a, b, n) => `Im Korb liegen ${a} Äpfel. ${n} legt ${b} dazu.`, weg: (a, b, n) => `Im Korb liegen ${a} Äpfel. ${n} nimmt ${b} heraus.`, fp: () => 'Wie viele Äpfel liegen jetzt im Korb?', fm: () => 'Wie viele Äpfel liegen noch im Korb?' },
    { was: 'punkt', c: 'green', dazu: (a, b) => `Im Bus sitzen ${a} Kinder. ${b} steigen ein.`, weg: (a, b) => `Im Bus sitzen ${a} Kinder. ${b} steigen aus.`, fp: () => 'Wie viele Kinder sind jetzt im Bus?', fm: () => 'Wie viele Kinder sind noch im Bus?' }
  ];
  /** Zahlen für eine Geschichte: [plus?, a, b] */
  const zahlen = (s, r) => { const plus = r() < .5; if (plus) { const a = z(r, 2, s === 1 ? 4 : 7); return [plus, a, z(r, 2, s === 1 ? 3 : Math.min(s === 2 ? 4 : 8, 10 - a))]; } const a = z(r, s === 1 ? 4 : 6, s === 1 ? 6 : 10); return [plus, a, z(r, 2, s === 1 ? 3 : a - (s === 2 ? 2 : 1))]; };

  Fertig('plus20.geschichte', {
    merk: 'Frag dich: Kommt etwas dazu oder geht etwas weg? Dazu ist plus, weg ist minus.',
    clip: [
      ['Im Teich schwimmen 6 Fische. 2 schwimmen weg.', dinge(6, 'fisch', { c: 'orange' })],
      ['Wie viele bleiben? Schau erst, was passiert.', dinge(6, 'fisch', { c: 'orange', weg: 2 })],
      ['Kommt etwas dazu oder geht etwas weg?', dinge(6, 'fisch', { c: 'orange', weg: 2 }), { frage: ['dazu', 'weg'], ok: 1 }],
      ['2 gehen weg. Es werden weniger. Das ist minus.', big('6 − 2')],
      ['6 − 2 = 4. Es bleiben 4 Fische.', big('6 − 2 = 4')],
      ['Neue Geschichte: 4 Fische, 3 kommen dazu.', dinge(7, 'fisch', { c: 'orange', c2: 'blau', teil: 4 })],
      ['Es werden mehr. Das ist plus. 4 + 3 = 7.', big('4 + 3 = 7')],
      ['Am Ende sagst du die Antwort als Satz.', zitat('Es sind 7 Fische.')]
    ],
    zeig: [
      ['Lena hat 5 Sterne. Sie bekommt 4 dazu. Wie viele hat sie jetzt?', dinge(5, 'stern', { c: 'gelb' })],
      ['Was passiert? Es kommen 4 dazu. Dazu heißt plus.', dinge(9, 'stern', { c: 'gelb', c2: 'orange', teil: 5 })],
      ['Die Rechnung heißt 5 + 4.', big('5 + 4')],
      ['5 + 4 = 9. Antwort: Lena hat jetzt 9 Sterne.', big('5 + 4 = 9')],
      ['Manchmal fehlt ein Teil: 7 Stifte, 5 davon sind rot. Die anderen sind blau. Blau sind 7 − 5 = 2.', model(7, 5, '?')]
    ],
    anders: [
      ['Spiel die Geschichte nach. Jedes Plättchen ist ein Stern. Lena hat 5.', f10(5)],
      ['4 kommen dazu. Lege 4 blaue Plättchen.', f10(5, 4)],
      ['Jetzt siehst du die Rechnung vor dir: 5 + 4 = 9.', big('5 + 4 = 9')]
    ],
    gen: [
      (s, r) => {
        const [n, p] = kind(r);
        if (s === 3 && r() < .5) {
          const c = z(r, 6, 10), a = z(r, 2, c - 2), [q, t1, t2] = aus(r, [[`In der Gruppe sind ${c} Kinder. ${a} sind Mädchen. Wie viele sind Jungen?`, 'Mädchen', 'Kindern'], [`${n} hat ${c} Stifte. ${a} sind rot, die anderen sind blau. Wie viele sind blau?`, 'roten', 'Stiften'], [`Im Stall sind ${c} Tiere. ${a} sind Hühner, die anderen sind Enten. Wie viele sind Enten?`, 'Hühner', 'Tieren']]);
          return zahl(q, c - a, '', `Alle zusammen sind ${c}. Ein Teil sind ${a}. Gesucht ist der andere Teil.`, `Alle zusammen sind ${c}. Ein Teil sind ${a}. Nimm ihn weg: ${c} − ${a} = ${c - a}. Das ist der andere Teil.`, model(c, a, '?'),
            { fallen: [[c + a, 'operation', `Die ${a} ${t1} gehören schon zu den ${c} ${t2}. Gesucht ist der andere Teil.`], ...(a !== c - a ? [[a, 'ablesen', `Den Teil ${a} kennst du schon. Gesucht ist der andere Teil.`]] : [])] });
        }
        const [plus, a, b] = zahlen(s, r), g = aus(r, GESCH), e = plus ? a + b : a - b;
        return zahl(`${plus ? g.dazu(a, b, n, p) : g.weg(a, b, n, p)} ${plus ? g.fp(p) : g.fm(p)}`, e, '', 'Kommt in der Geschichte etwas dazu oder geht etwas weg?', plus ? `Es kommen ${b} dazu. Das ist plus: ${a} + ${b} = ${e}.` : `Es gehen ${b} weg. Das ist minus: ${a} − ${b} = ${e}.`,
          s === 1 ? (plus ? dinge(a + b, g.was, { c: g.c, c2: 'lila', teil: a }) : dinge(a, g.was, { c: g.c, weg: b })) : plus ? model('?', a, b) : model(a, b, '?'),
          { fallen: plus ? [...(a > b ? [[a - b, 'operation', 'Hier kommt etwas dazu. Dazu heißt plus. Es werden mehr.']] : []), [b, 'ablesen', `${b} kommen dazu. Gefragt ist, wie viele es zusammen sind.`], [a, 'schritt', `${a} waren es am Anfang. Die ${b} kommen noch dazu.`]] : [[a + b, 'operation', 'Hier geht etwas weg. Weg heißt minus. Es werden weniger.'], ...(b !== e ? [[b, 'ablesen', `${b} ${ez(b, 'geht', 'gehen')} weg. Gefragt ist, wie viele übrig bleiben.`]] : [])] });
      },
      (s, r) => {
        const [n, p] = kind(r), [plus, a, b] = zahlen(s, r), g = aus(r, GESCH), zch = plus ? '+' : '−';
        return wahl(r, `${plus ? g.dazu(a, b, n, p) : g.weg(a, b, n, p)} Welche Rechnung passt?`, `${a} ${zch} ${b}`,
          [[`${a} ${plus ? '−' : '+'} ${b}`, 'operation', plus ? 'Hier kommt etwas dazu. Dazu heißt plus.' : 'Hier geht etwas weg. Weg heißt minus.'], [`${a} ${zch} ${a}`, 'ablesen', `Die zweite Zahl in der Geschichte ist die ${b}.`]],
          'Kommt in der Geschichte etwas dazu oder geht etwas weg?', plus ? `Am Anfang sind es ${a}. Dann kommen ${b} dazu. Das ist ${a} + ${b}.` : `Am Anfang sind es ${a}. Dann gehen ${b} weg. Das ist ${a} − ${b}.`, dinge(a, g.was, { c: g.c }));
      },
      (s, r) => {
        const [n, p] = kind(r), [plus, a, b] = zahlen(s, r), g = aus(r, GESCH), zch = plus ? '+' : '−', b2 = b + 1 < a || plus ? b + 1 : b - 1;
        return wahl(r, `Welche Geschichte passt zu ${a} ${zch} ${b}?`, (plus ? g.dazu : g.weg)(a, b, n, p),
          [[plus ? g.weg(Math.max(a, b), Math.min(a, b), n, p) : g.dazu(a, b, n, p), 'operation', plus ? 'In dieser Geschichte geht etwas weg. Das wäre minus.' : 'In dieser Geschichte kommt etwas dazu. Das wäre plus.'], [(plus ? g.dazu : g.weg)(a, b2, n, p), 'ablesen', `Schau auf die zweite Zahl. In der Rechnung steht die ${b}.`]],
          plus ? 'Plus heißt: Es kommt etwas dazu.' : 'Minus heißt: Es geht etwas weg.', plus ? `Bei ${a} + ${b} sind es erst ${a}. Dann kommen ${b} dazu.` : `Bei ${a} − ${b} sind es erst ${a}. Dann gehen ${b} weg.`, big(`${a} ${zch} ${b}`));
      }
    ]
  });

  // ---------- Euro und Cent ----------
  const wert = v => v < 100 ? `${v} Cent` : `${v / 100} Euro`;
  const stueck = v => v >= 500 ? `einen ${v / 100}-Euro-Schein` : v >= 100 ? `eine ${v / 100}-Euro-Münze` : `eine ${v}-Cent-Münze`;

  Fertig('alltag1.muenzen', {
    merk: 'Die Zahl auf dem Geld sagt den Wert. Euro ist mehr wert als Cent.',
    clip: [
      ['Sara leert ihre Spardose. Was ist das Geld wert?', geld(200, 100, 10, 5, 2, 1)],
      ['Auf jeder Münze steht eine Zahl. Das ist ihr Wert.', geld(1, 2, 5)],
      ['Braune und gelbe Münzen sind Cent. Darauf steht ct.', geld(1, 2, 5, 10, 20)],
      ['Diese zwei sind Euro. Darauf steht das Zeichen €.', geld(100, 200)],
      ['Was ist mehr wert?', geld(5, 100), { frage: ['5 Cent', '1 Euro'], ok: 1 }],
      ['1 Euro. Dafür brauchst du sehr viele Cent. Schau immer auf das Zeichen.', geld(5, 100)],
      ['Scheine sind aus Papier. Sie sind noch mehr wert.', geld(500, 1000, 2000)]
    ],
    zeig: [
      ['Drei Münzen: 10 Cent, 2 Cent und 1 Euro. Welche ist am meisten wert?', geld(10, 2, 100)],
      ['Schau zuerst auf das Zeichen: ct oder €? Der Euro ist am meisten wert.', geld(100)],
      ['Jetzt die zwei Cent-Münzen. 10 ist mehr als 2.', geld(10, 2)],
      ['Vom größten Wert zum kleinsten: 1 Euro, 10 Cent, 2 Cent.', geld(100, 10, 2)]
    ],
    anders: [
      ['Tausche eine 5-Cent-Münze um. Du bekommst dafür fünf 1-Cent-Münzen.', geld(5, 1, 1, 1, 1, 1)],
      ['Eine Münze kann also mehr wert sein als drei kleine Münzen.', geld(5, 1, 1, 1)],
      ['Für einen 5-Euro-Schein bekommst du fünf 1-Euro-Münzen.', geld(500, 100, 100, 100, 100, 100)]
    ],
    gen: [
      (s, r) => {
        if (s === 1) {
          const [a, b] = mische(r, aus(r, [[1, 2, 5, 10, 20], [1, 2, 5, 10, 20], [100, 200, 500, 1000]])), gr = Math.max(a, b), kl = Math.min(a, b);
          return wahl(r, 'Was ist mehr wert?', wert(gr), [[wert(kl), 'ablesen', 'Lies die Zahlen auf dem Geld. Welche Zahl ist größer?']], 'Lies die Zahl auf jedem Stück.', `${gr < 100 ? gr : gr / 100} ist mehr als ${kl < 100 ? kl : kl / 100}. Also ist ${wert(gr)} mehr wert als ${wert(kl)}.`, geld(a, b));
        }
        const c = aus(r, s === 2 ? [5, 10, 20] : [10, 20]), e = aus(r, s === 2 ? [100, 200] : [100, 200, 500]);
        if (s === 2) return wahl(r, 'Was ist mehr wert?', wert(e), [[wert(c), 'einheit', `${c} ist die größere Zahl. Aber Cent ist viel weniger wert als Euro.`]], 'Schau erst auf das Zeichen. Steht da ct oder €?', `Euro ist mehr wert als Cent. Darum ist ${wert(e)} mehr wert als ${wert(c)}.`, geld(...mische(r, [c, e])));
        const d = aus(r, [1, 2, 5]);
        return wahl(r, 'Was ist am meisten wert?', wert(e), [[wert(c), 'einheit', `${c} ist die größte Zahl. Aber Cent ist viel weniger wert als Euro.`], [wert(d), 'einheit', 'Schau auf das Zeichen hinter der Zahl. Euro ist mehr wert als Cent.']], 'Schau erst auf das Zeichen. Steht da ct oder €?', `Nur ein Stück ist Euro. Euro ist mehr wert als Cent. Also ist ${wert(e)} am meisten wert.`, geld(...mische(r, [c, e, d])));
      },
      (s, r) => {
        const v = aus(r, s === 1 ? [2, 5, 200, 500] : s === 2 ? [5, 10, 20, 500, 1000] : [10, 20, 500, 1000, 2000]), eur = v >= 100, n = eur ? v / 100 : v, art = v >= 500 ? 'diesen Schein' : 'diese Münze', eins = eur ? 'Münzen zu 1 Euro' : 'Münzen zu 1 Cent';
        return zahl(`Du tauschst ${art} um. Wie viele ${eins} bekommst du dafür?`, n, '', 'Die Zahl auf dem Geld sagt den Wert.', `Auf dem Geld steht ${n}. Es ist ${wert(v)} wert. Dafür bekommst du ${n} ${eins}.`, geld(v),
          { fallen: [[1, 'begriff', 'Es ist ein Stück. Es ist aber mehr wert. Lies die Zahl auf dem Geld.']] });
      },
      (s, r) => {
        // Meist ist das eine große Stück mehr wert. In etwa jeder dritten Aufgabe sind es die vielen kleinen Münzen, und die Reihenfolge der Kinder wechselt. Sonst stimmt immer "das Kind mit dem einen Stück", ohne dass man Werte vergleicht.
        const viele = r() < .3, [v, eins] = viele ? aus(r, s === 1 ? [[2, 1], [5, 1]] : [[5, 1], [200, 100], [500, 100]]) : aus(r, s === 1 ? [[5, 1]] : s === 2 ? [[10, 1], [500, 100]] : [[20, 1], [1000, 100], [10, 1]]);
        const n = v / eins, k = viele ? z(r, n + 1, n + 2) : z(r, 2, Math.min(n - 1, s === 1 ? 4 : 6)), [[n1], [n2]] = mische(r, NAMEN), U = eins === 1 ? 'Cent' : 'Euro', vorn = r() < .5;
        const eines = `${n1} hat ${stueck(v)}.`, kleine = `${n2} hat ${k} Münzen zu 1 ${U}.`, muenzen = Array(k).fill(eins);
        return wahl(r, `${vorn ? `${eines} ${kleine}` : `${kleine} ${eines}`} Wer hat mehr Geld?`, viele ? n2 : n1,
          [viele ? [n1, 'begriff', `${n1} hat nur ${wert(v)}. Zähle, was die Münzen vom anderen Kind wert sind.`] : [n2, 'begriff', `${n2} hat mehr Stücke. Sie sind aber nur ${k} ${U} wert. Das ist weniger als ${wert(v)}.`]],
          'Zähle nicht die Stücke. Zähle, was sie wert sind.', `${k} Münzen zu 1 ${U} sind ${k} ${U}. ${n1} hat ${wert(v)}. ${viele ? `${k} ist mehr als ${n}.` : 'Das ist mehr.'}`, geld(...(vorn ? [v, ...muenzen] : [...muenzen, v])));
      },
      (s, r) => {
        const l = mische(r, s === 1 ? [1, 2, 5, 10, 20] : s === 2 ? [1, 5, 20, 100, 200] : [2, 10, 100, 200, 500, 1000]).slice(0, s === 1 ? 3 : 4), ord = [...l].sort((a, b) => a - b);
        return T('folge', 'Ordne das Geld. Tippe zuerst den kleinsten Wert an.', s === 1 ? 'Lies die Zahlen auf den Münzen. Die kleinste Zahl kommt zuerst.' : l.every(v => v >= 100) ? 'Alles ist Euro. Lies die Zahlen. Die kleinste Zahl kommt zuerst.' : 'Erst kommen alle Cent. Dann kommen alle Euro.', `So wird es immer mehr: ${ord.map(wert).join(', ')}.`, { items: ord.map(wert), pic: geld(...l) });
      }
    ]
  });

  /** Ein Häufchen Geld in ganzen Cent oder ganzen Euro, das Größte zuerst. Beim Weiterzählen geht es nie krumm über die 10 (9 + 2), die 10 wird immer genau getroffen. */
  const haufen = (s, r) => {
    const werte = s === 1 ? [1, 2, 5] : [1, 2, 5, 10], k = s === 1 ? z(r, 2, 3) : s === 2 ? z(r, 3, 4) : z(r, 4, 5), max = s === 1 ? 10 : 20, min = s === 1 ? 3 : s === 2 ? 8 : 11; let l, lauf;
    do { l = Array.from({ length: k }, () => aus(r, werte)).sort((a, b) => b - a); lauf = l.map((_, i) => summe(l.slice(0, i + 1))); }
    while (lauf.at(-1) > max || lauf.at(-1) < min || l.filter(v => v === 10).length > 1 || l.filter(v => v === 5).length > 2 || l.filter(v => v === 1).length > 2 || lauf.some((v, i) => i && v > 10 && lauf[i - 1] < 10));
    return [l, lauf];
  };
  const greedy = b => { const o = []; for (const v of [10, 5, 2, 1]) while (b >= v) { o.push(v); b -= v; } return o; };

  Fertig('alltag1.betrag', {
    merk: 'Geld zählen: Fang mit dem größten Wert an und zähle dann weiter.',
    clip: [
      ['Ein Ball kostet 8 Euro. Reicht Emils Geld?', geld(100, 500, 200)],
      ['Zähl nicht die Stücke. Zähl, was sie wert sind.', geld(100, 500, 200)],
      ['Sortiere: das Größte nach vorn. Dann zählst du nur wenig weiter.', geld(500, 200, 100)],
      ['Fang bei 5 an. 2 dazu sind 7.', geld(500, 200)],
      ['Noch 1 Euro dazu. Wie viel Euro sind es?', geld(500, 200, 100), { frage: ['3 Euro', '8 Euro'], ok: 1 }],
      ['8 Euro. Es sind 3 Stücke, aber 8 Euro.', big('5 + 2 + 1 = 8')],
      ['Das Geld reicht genau für den Ball.', geld(500, 200, 100)]
    ],
    zeig: [
      ['Wie viel Geld ist das? Es sind drei Cent-Münzen.', geld(2, 10, 5)],
      ['Sortiere: erst die 10, dann die 5, dann die 2.', geld(10, 5, 2)],
      ['Fang bei 10 an. 5 dazu sind 15. Noch 2 dazu sind 17.', big(['10 + 5 = 15', '15 + 2 = 17'])],
      ['Es sind 17 Cent.', geld(10, 5, 2)]
    ],
    anders: [
      ['Lege für jede Münze Punkte hin. So viele, wie sie wert ist.', geld(10, 5, 2)],
      ['Das sind 10 Punkte, 5 Punkte und 2 Punkte.', { k: 'punkte', gruppen: [10, 5, 2], c: 'gelb' }],
      ['Zähle alle Punkte. Es sind 17. Also sind es 17 Cent.', f20(10, 7)]
    ],
    gen: [
      (s, r) => {
        const eur = r() < .4, [l, lauf] = haufen(s, r), U = eur ? 'Euro' : 'Cent', n = l.length, e = lauf.at(-1), bild = l.map(v => v * (eur ? 100 : 1));
        return zahl(`Wie viel ${U} sind das?`, e, eur ? '€' : 'ct', 'Fang mit dem größten Wert an. Zähle dann weiter.', `${l.join(' + ')} = ${e}. Es sind ${e} ${U}.`, geld(...(s === 1 ? bild : mische(r, bild))),
          { fallen: [[n, 'begriff', 'Das ist die Zahl der Stücke. Gefragt ist der Wert. Zähle die Zahlen auf dem Geld zusammen.'], [e - l.at(-1), 'ablesen', 'Du hast ein Stück vergessen. Tippe beim Zählen jedes Stück einmal an.']],
            ...(n > 2 ? { schritte: lauf.slice(1).map((v, i) => [i ? `Dazu ${ez(l[i + 1], 'kommt', 'kommen')} noch ${l[i + 1]}. Wie viel ist es jetzt?` : `Fang mit dem größten Wert an: Wie viel ist ${l[0]} + ${l[1]}?`, v]) } : {}) });
      },
      (s, r) => {
        const eur = r() < .4, b = s === 1 ? z(r, 3, 9) : s === 2 ? z(r, 6, 14) : z(r, 11, 19), f = eur ? 100 : 1, U = eur ? 'Euro' : 'Cent', ding = aus(r, eur ? ['Ein Ball', 'Ein Buch', 'Ein Spiel', 'Eine Puppe'] : ['Ein Bonbon', 'Ein Sticker', 'Eine Murmel', 'Ein Gummibär']);
        return T('zahle', s === 1 ? `Bezahle genau ${b} ${U}.` : `${ding} kostet ${b} ${U}. Bezahle genau.`, 'Fang mit dem größten Stück an, das passt.', greedy(b).length === 1 ? `Für ${b} ${U} gibt es ein eigenes Stück. Mehr brauchst du nicht.` : `${greedy(b).join(' + ')} = ${b}. So legst du ${b} ${U} mit wenigen Stücken.`,
          { betrag: b * f, muenzen: (s === 1 ? [5, 2, 1] : [10, 5, 2, 1]).map(v => v * f), fallen: b > 10 && b % 10 < 9 ? [[(1 + b % 10) * f / 100, 'stelle', `Das sind erst ${1 + b % 10} ${U}. Die 1 in ${b} ist ein Zehner. Nimm dafür die 10.`]] : [] });
      },
      (s, r) => {
        const eur = r() < .5, [l, lauf] = haufen(s, r), U = eur ? 'Euro' : 'Cent', e = lauf.at(-1), p = Math.max(2, Math.min(20, e + aus(r, [0, 0, -1, -2, 1, 2, 3]))), reicht = e >= p, [n] = kind(r), ding = aus(r, eur ? ['Ein Ball', 'Ein Buch', 'Ein Spiel', 'Eine Puppe'] : ['Ein Bonbon', 'Ein Sticker', 'Eine Murmel', 'Ein Gummibär']);
        return wahl(r, `${ding} kostet ${p} ${U}. ${n} hat dieses Geld. Reicht es?`, reicht ? 'Ja, das Geld reicht' : 'Nein, es reicht nicht',
          reicht ? [['Nein, es reicht nicht', 'begriff', `Es sind nur ${l.length} Stücke. Sie sind aber ${e} ${U} wert. Das reicht für ${p} ${U}.`]] : [['Ja, das Geld reicht', 'rechnen', `Zähle nach: Es sind ${e} ${U}. Das ist weniger als ${p} ${U}.`]],
          'Zähle zuerst, wie viel das Geld wert ist.', `${l.join(' + ')} = ${e}. ${reicht ? (e === p ? `Das sind genau ${p} ${U}. Es reicht.` : `Das ist mehr als ${p} ${U}. Es reicht.`) : `Das ist weniger als ${p} ${U}. Es reicht nicht.`}`, geld(...mische(r, l.map(v => v * (eur ? 100 : 1)))));
      }
    ]
  });

  // ---------- Die Uhr ----------
  Fertig('alltag1.stunde', {
    merk: 'Der große Zeiger steht auf der 12. Der kleine Zeiger zeigt die Stunde.',
    clip: [
      ['Wann gibt es Frühstück? Die Uhr sagt es dir.', uhr(7)],
      ['Die Uhr hat 2 Zeiger. Der kleine ist kurz, der große ist lang.', uhr(7)],
      ['Der große steht auf der 12. Das heißt: volle Stunde.', uhr(7)],
      ['Der kleine zeigt die Stunde. Hier zeigt er auf die 7.', uhr(7)],
      ['Es ist 7 Uhr. Jetzt gibt es Frühstück.', uhr(7)],
      ['Und wie spät ist es hier?', uhr(3), { frage: ['3 Uhr', '12 Uhr'], ok: 0 }],
      ['Es ist 3 Uhr. Auf der 12 steht nur der große Zeiger.', uhr(3)]
    ],
    zeig: [
      ['Wie spät ist es? Suche zuerst den großen Zeiger. Er ist lang und blau.', uhr(9)],
      ['Er steht genau auf der 12. Es ist also eine volle Stunde.', uhr(9)],
      ['Jetzt der kleine Zeiger. Er ist kurz und zeigt auf die 9.', uhr(9)],
      ['Es ist 9 Uhr.', uhren([9, '9 Uhr'])]
    ],
    anders: [
      ['Der kleine Zeiger wandert langsam im Kreis. Um 7 Uhr zeigt er auf die 7.', uhr(7)],
      ['Eine Stunde später zeigt er auf die nächste Zahl. Dann ist es 8 Uhr.', uhren([7, '7 Uhr'], [8, '8 Uhr'])],
      ['So geht es weiter, Stunde für Stunde: 9 Uhr, 10 Uhr, 11 Uhr.', uhren([9, '9 Uhr'], [10, '10 Uhr'], [11, '11 Uhr'])],
      ['Auf dem Wecker steht 11 Uhr so da. Vor den zwei Punkten steht die Stunde.', { k: 'uhr', list: [{ h: 11, m: 0, cap: '11 Uhr' }, { h: 11, m: 0, digital: true, cap: '11 Uhr' }] }]
    ],
    gen: [
      (s, r) => {
        const h = z(r, 1, 11);
        if (s === 1) return wahl(r, 'Wie spät ist es?', `${h} Uhr`, [['12 Uhr', 'ablesen', 'Auf der 12 steht der große Zeiger. Die Stunde zeigt der kleine Zeiger.'], [`${h === 11 ? 10 : h + 1} Uhr`, 'ablesen', 'Schau genau hin. Auf welche Zahl zeigt der kleine Zeiger?']],
          'Suche den kleinen Zeiger. Auf welche Zahl zeigt er?', `Der große Zeiger steht auf der 12. Der kleine zeigt auf die ${h}. Es ist ${h} Uhr.`, uhr(h));
        if (s === 3 && r() < .5) return zahl('Wie viel Uhr zeigt der Wecker?', h, 'Uhr', 'Die Zahl vor den zwei Punkten ist die Stunde.', `Vor den zwei Punkten steht die Stunde: ${h}. ${h < 10 ? 'Eine Null davor zählt nicht. ' : ''}Dahinter stehen zwei Nullen. Das heißt: genau ${h} Uhr.`, { k: 'uhr', h, m: 0, digital: true },
          { fallen: [[0, 'ablesen', 'Die zwei Nullen hinten heißen: volle Stunde. Die Stunde steht vor den zwei Punkten.']] });
        return zahl('Wie viel Uhr ist es?', h, 'Uhr', 'Suche den kleinen Zeiger. Auf welche Zahl zeigt er?', `Der große Zeiger steht auf der 12. Der kleine zeigt auf die ${h}. Es ist ${h} Uhr.`, uhr(h),
          { fallen: [[12, 'ablesen', 'Auf der 12 steht der große Zeiger. Die Stunde zeigt der kleine Zeiger.']] });
      },
      (s, r) => {
        const [n, p] = kind(r);
        if (s === 3) { const h = z(r, 1, 10), was = aus(r, ['malen', 'lesen', 'bauen', 'spielen']); return T('uhr', `Um ${h} Uhr fängt ${n} an zu ${was}. Eine Stunde später hört ${p} auf. Wann ist das? Stelle die Uhr.`, 'Eine Stunde später zeigt der kleine Zeiger auf die nächste Zahl.', `Nach der ${h} kommt die ${h + 1}. Eine Stunde nach ${h} Uhr ist es ${h + 1} Uhr.`, { h: h + 1, m: 0, schritt: 60, start: [h, 0] }); }
        const h = z(r, 1, 11), wohin = aus(r, ['zum Sport', 'zur Oma', 'zum Spielplatz', 'nach Hause']);
        return T('uhr', s === 1 ? `Stelle die Uhr auf ${h} Uhr.` : `${n} geht um ${h} Uhr ${wohin}. Stelle die Uhr auf diese Zeit.`, 'Tippe bei Stunde auf plus. Der kleine Zeiger wandert zur nächsten Zahl.', `Bei ${h} Uhr zeigt der kleine Zeiger auf die ${h}. Der große steht auf der 12.`, { h, m: 0, schritt: 60, start: [12, 0] });
      },
      (s, r) => {
        const d = s === 3 ? 2 : 1, frueh = s === 2 || (s === 3 && r() < .5), h = frueh ? z(r, 1 + d, 12) : z(r, 1, 12 - d), e = frueh ? h - d : h + d, dauer = d === 1 ? 'einer Stunde' : '2 Stunden', falsch = frueh ? h + d : h - d;
        return zahl(frueh ? `Es ist ${h} Uhr. Wie spät war es vor ${dauer}?` : `Es ist ${h} Uhr. Wie spät ist es in ${dauer}?`, e, 'Uhr', frueh ? 'Geh mit dem kleinen Zeiger rückwärts. Jede Stunde ist eine Zahl.' : 'In einer Stunde wandert der kleine Zeiger zur nächsten Zahl.', `Von der ${h} wandert der kleine Zeiger ${d === 1 ? 'eine Zahl' : '2 Zahlen'} ${frueh ? 'zurück' : 'weiter'}. Das ist ${e} Uhr.`, uhr(h),
          { fallen: [[h, 'schritt', `${h} Uhr ist es jetzt. Der kleine Zeiger wandert noch ${d === 1 ? 'eine Zahl' : '2 Zahlen'} ${frueh ? 'zurück' : 'weiter'}.`], ...(falsch >= 1 && falsch <= 12 ? [[falsch, 'operation', frueh ? 'Das wäre später. Vorher stand der kleine Zeiger bei einer kleineren Zahl.' : 'Das wäre früher. Später wandert der kleine Zeiger vorwärts.']] : [])] });
      },
      (s, r) => {
        const h = z(r, 2, 10), nah = h + aus(r, [1, -1]), fern = (h + 2 + z(r, 1, 6)) % 12 + 1, B = ['A', 'B', 'C'];
        const l = mische(r, s === 1 ? [{ h, m: 0, art: 0 }, { h: fern, m: 0, art: 2 }] : s === 2 ? [{ h, m: 0, art: 0 }, { h: nah, m: 0, art: 2 }, { h: fern, m: 0, art: 2 }] : [{ h, m: 0, art: 0 }, { h: 12, m: h * 5, art: 1 }, { h: nah, m: 0, art: 2 }]);
        return C(`Welche Uhr zeigt ${h} Uhr?`, B.slice(0, l.length), l.findIndex(u => !u.art), 'Bei einer vollen Stunde steht der große Zeiger auf der 12. Der kleine zeigt die Stunde.', `Schau auf Uhr ${B[l.findIndex(u => !u.art)]}. Der große Zeiger steht auf der 12. Der kleine zeigt auf die ${h}.`, { k: 'uhr', list: l.map((u, i) => ({ h: u.h, m: u.m, cap: B[i] })) },
          { fallen: l.map((u, i) => u.art === 1 ? [B[i], 'ablesen', `Hier zeigt der große Zeiger auf die ${h}. Die Stunde zeigt aber der kleine Zeiger.`] : u.art ? [B[i], 'ablesen', `Hier zeigt der kleine Zeiger auf die ${u.h}. Das ist ${u.h} Uhr.`] : null).filter(Boolean) });
      }
    ]
  });

  // ---------- Zählen und vermuten ----------
  const THEMEN = [['Hund', 'Katze', 'Fisch'], ['Apfel', 'Banane', 'Birne'], ['Rot', 'Blau', 'Gelb'], ['Ball', 'Seil', 'Roller'], ['Sonne', 'Regen', 'Schnee']];
  const buendel = x => { const b = Math.floor(x / 5), e = x % 5; return b && e ? `${b} Bündel und ${e} ${e === 1 ? 'einzelner Strich' : 'einzelne Striche'}` : b ? `genau ${b} Bündel` : `${e} ${e === 1 ? 'einzelner Strich' : 'einzelne Striche'}`; };

  Fertig('alltag1.strich', {
    merk: 'Für jedes Ding ein Strich. Der fünfte Strich liegt quer. Ein Bündel sind 5.',
    clip: [
      ['Ida fragt ihre Klasse: Hund oder Katze?', zitat('Hund oder Katze?')],
      ['Für jede Antwort macht sie einen Strich.', liste(['Hund', 3], ['Katze', 2])],
      ['So vergisst sie kein Kind.', liste(['Hund', 4], ['Katze', 2])],
      ['Den fünften Strich legt sie quer. Das ist ein Bündel.', liste(['Hund', 5], ['Katze', 2])],
      ['Ein Bündel sind 5. Wie viele mögen Hunde?', liste(['Hund', 7], ['Katze', 4]), { frage: ['7', '3'], ok: 0 }],
      ['5 und 2 sind 7. Das Bündel siehst du mit einem Blick.', liste(['Hund', 7], ['Katze', 4])],
      ['Die Liste zeigt: Mehr Kinder mögen Hunde.', liste(['Hund', 7], ['Katze', 4])]
    ],
    zeig: [
      ['Die Klasse wählt Obst. Wie viele Kinder wollen einen Apfel?', liste(['Apfel', 8], ['Banane', 6])],
      ['Schau auf die Reihe Apfel. Du siehst ein Bündel und 3 einzelne Striche.', liste(['Apfel', 8])],
      ['Ein Bündel sind 5. Zähle von dort weiter: 6, 7, 8.', big('5 + 3 = 8')],
      ['8 Kinder wollen einen Apfel.', liste(['Apfel', 8], ['Banane', 6])]
    ],
    anders: [
      ['Hier liegen 8 Äpfel. In einer vollen Reihe liegen 5.', dinge(8, 'apfel', { c: 'rot' })],
      ['Mach für jeden Apfel einen Strich. Die volle Reihe wird ein Bündel.', liste(['Apfel', 8])],
      ['Reihe und Bündel zeigen dasselbe: 5 und 3 sind 8.', big('5 + 3 = 8')]
    ],
    gen: [
      (s, r) => {
        const namen = aus(r, THEMEN), von = s === 1 ? 1 : s === 2 ? 6 : 11, bis = s === 1 ? 5 : s === 2 ? 10 : 20, n = s === 1 ? 2 : 3; let v;
        do { v = Array.from({ length: n }, () => z(r, von, bis)); } while (new Set(v).size < n);
        const i = z(r, 0, n - 1), x = v[i], b = Math.floor(x / 5), e = x % 5, j = (i + 1) % n;
        return zahl(`Wie viele Striche stehen bei ${namen[i]}?`, x, '', b ? 'Ein Bündel mit Querstrich sind 5. Zähle von dort weiter.' : 'Zähle jeden Strich genau einmal.', b ? `Bei ${namen[i]} ${x === 5 ? 'steht' : 'stehen'} ${buendel(x)}. Ein Bündel sind 5. Das sind zusammen ${x}.` : `Bei ${namen[i]} ${ez(x, 'steht', 'stehen')} ${buendel(x)}.`, liste(...v.map((w, k) => [namen[k], w])),
          { fallen: [...(b ? [[b + e, 'ablesen', 'Ein Bündel zählt nicht als 1. Zähle alle Striche im Bündel, auch den queren.'], [4 * b + e, 'ablesen', 'Der Querstrich zählt mit. Zähle ihn in jedem Bündel dazu.']] : []), [v[j], 'ablesen', `Das ist die Reihe ${namen[j]}. Gefragt ist die Reihe ${namen[i]}.`]],
            ...(b && e ? { schritte: [[b === 1 ? 'Wie viele Striche stecken in dem Bündel?' : `Wie viele Striche stecken in den ${b} Bündeln?`, 5 * b], [`Dazu ${e === 1 ? 'kommt 1 einzelner Strich' : `kommen ${e} einzelne Striche`}. Wie viele sind es zusammen?`, x]] } : {}) });
      },
      (s, r) => {
        const namen = aus(r, THEMEN), von = s === 1 ? 1 : s === 2 ? 3 : 8, bis = s === 1 ? 6 : s === 2 ? 10 : 18; let v;
        do { v = namen.map(() => z(r, von, bis)); } while (new Set(v).size < 3);
        const wenig = s === 2 || (s === 3 && r() < .5), ziel = v.indexOf(wenig ? Math.min(...v) : Math.max(...v)), gegen = v.indexOf(wenig ? Math.max(...v) : Math.min(...v)), mitte = 3 - ziel - gegen;
        return wahl(r, wenig ? 'Wo stehen die wenigsten Striche?' : 'Wo stehen die meisten Striche?', namen[ziel],
          [[namen[gegen], 'begriff', wenig ? 'Dort stehen die meisten Striche. Gesucht sind die wenigsten.' : 'Dort stehen die wenigsten Striche. Gesucht sind die meisten.'], [namen[mitte], 'ablesen', `Zähle nach: Bei ${namen[mitte]} stehen ${v[mitte]}. Wo stehen noch ${wenig ? 'weniger' : 'mehr'}?`]],
          Math.max(...v) < 5 ? 'Zähle die Striche in jeder Reihe. Vergleiche dann die Zahlen.' : 'Vergleiche zuerst die Bündel. Dann die einzelnen Striche.', `Bei ${namen[ziel]} stehen ${v[ziel]} Striche. Das sind ${wenig ? 'weniger' : 'mehr'} als in den anderen Reihen.`, liste(...v.map((w, k) => [namen[k], w])));
      },
      (s, r) => {
        const x = s === 1 ? z(r, 4, 7) : s === 2 ? z(r, 8, 13) : z(r, 12, 18), nah = x + aus(r, [1, -1]), fern = x > 6 && (x + 5 > 20 || r() < .5) ? x - 5 : x + 5, B = ['A', 'B', 'C'], l = mische(r, [x, nah, fern]), ri = l.indexOf(x);
        return C(`In welcher Reihe stehen genau ${x} Striche?`, B, ri, x < 5 ? `Ein Bündel sind 5 Striche. ${x} Striche sind weniger als ein Bündel.` : s === 1 ? 'Ein Bündel sind 5. Zähle von dort weiter.' : 'Zähle die Bündel in Fünferschritten: 5, 10, 15. Dann die einzelnen Striche.', `${x} Striche sind ${buendel(x)}. Das steht in Reihe ${B[ri]}.`, liste(...l.map((w, k) => [B[k], w])),
          { fallen: [[B[l.indexOf(nah)], 'rechnen', nah % 5 ? `In Reihe ${B[l.indexOf(nah)]} stehen ${nah} Striche. Zähle die einzelnen Striche noch einmal.` : `In Reihe ${B[l.indexOf(nah)]} ${nah === 5 ? 'steht' : 'stehen'} ${buendel(nah)}. Das sind ${nah} Striche.`], [B[l.indexOf(fern)], 'ablesen', fern < 5 ? `In Reihe ${B[l.indexOf(fern)]} stehen nur ${fern} Striche. Dort ist kein Bündel.` : `In Reihe ${B[l.indexOf(fern)]} stehen ${fern} Striche. Zähle die Bündel. Jedes Bündel sind 5.`]] });
      }
    ]
  });

  const S = 'Das ist sicher', M = 'Das ist möglich', U = 'Das ist unmöglich';
  const ALLTAG = {
    s: ['Nach Montag kommt Dienstag.', 'Nach der Nacht wird es wieder hell.', 'Du lässt einen Ball los. Er fällt nach unten.', 'Nach dem Winter kommt der Frühling.', 'Morgen bist du einen Tag älter als heute.'],
    m: ['Morgen regnet es.', 'Heute gibt es Nudeln.', 'Du siehst heute einen Hund.', 'Morgen scheint die Sonne.', 'Du findest heute einen Cent.'],
    u: ['Ein Hund fliegt zum Mond.', 'Morgen bist du jünger als heute.', 'Der Tag nach Montag ist Sonntag.', 'Ein Fisch klettert auf einen Baum.', 'Du springst über ein Hochhaus.'],
    m3: ['Du würfelst 3-mal. Jedes Mal kommt eine 6.', 'In deiner Klasse hat heute ein Kind Geburtstag.', 'Du gewinnst morgen ein Spiel.'], s3: ['Du würfelst. Es kommt eine Zahl von 1 bis 6.', 'Nach dem Tag kommt die Nacht.'], u3: ['Du würfelst mit einem Würfel. Es kommt eine 9.', 'Diese Woche hat 9 Tage.']
  };

  Fertig('alltag1.sicher', {
    merk: 'Sicher passiert immer. Möglich passiert vielleicht. Unmöglich passiert nie.',
    clip: [
      ['Im Beutel sind nur rote Kugeln. Mia zieht eine.', beutel(5, 0)],
      ['Sie zieht immer Rot. Anders geht es nicht. Das ist sicher.', beutel(5, 0)],
      ['Blau zieht sie nie. Das ist unmöglich.', beutel(5, 0)],
      ['Jetzt sind rote und blaue Kugeln drin.', beutel(3, 2)],
      ['Zieht Mia jetzt rot?', beutel(3, 2), { frage: ['sicher', 'möglich'], ok: 1 }],
      ['Möglich. Es kann rot oder blau kommen.', beutel(3, 2)],
      ['Sicher ist immer. Möglich ist vielleicht. Unmöglich ist nie.', tab(['Wort', 'Das heißt'], ['sicher', 'immer'], ['möglich', 'vielleicht'], ['unmöglich', 'nie'])]
    ],
    zeig: [
      ['Du würfelst einmal. Kann eine 7 kommen?', augen],
      ['Schau, was es auf dem Würfel gibt: 1, 2, 3, 4, 5 und 6. Eine 7 gibt es nicht.', augen],
      ['Was es nicht gibt, kann nicht kommen. Eine 7 ist unmöglich.', big(['7', 'unmöglich'])],
      ['Eine 3 gibt es. Sie kann kommen, muss aber nicht. Das ist möglich.', { k: 'wuerfel', list: [3] }],
      ['Eine Zahl von 1 bis 6 kommt bei jedem Wurf. Das ist sicher.', augen]
    ],
    anders: [
      ['Nach Montag kommt Dienstag. Das ist immer so. Darum ist es sicher.', zitat('Nach Montag kommt Dienstag.')],
      ['Morgen regnet es. Vielleicht ja, vielleicht nein. Das ist möglich.', zitat('Morgen regnet es.')],
      ['Ein Hund fliegt zum Mond. Das passiert nie. Das ist unmöglich.', zitat('Ein Hund fliegt zum Mond.')]
    ],
    gen: [
      (s, r) => {
        const [n, p] = kind(r), ist = r() < .5, F = ist ? 'rote' : 'blaue', G = ist ? 'blaue' : 'rote', q = f => `${n} zieht eine Kugel, ohne hinzuschauen. Zieht ${p} eine ${f} Kugel?`, tipp = 'Schau in den Beutel. Welche Farben sind drin?', b = (f, g) => ist ? beutel(f, g) : beutel(g, f);
        const art = s === 3 && r() < .45 ? aus(r, ['oder', 'gruen']) : aus(r, ['s', 'u', 'm', 'm']);
        if (art === 'oder' || art === 'gruen') {
          const rot = z(r, 1, 4), blau = z(r, 1, 4);
          return art === 'oder' ? wahl(r, q('rote oder eine blaue'), S, [[M, 'begriff', 'Im Beutel sind nur rote und blaue Kugeln. Eine von beiden kommt immer.'], [U, 'ablesen', 'Schau in den Beutel. Dort sind rote und blaue Kugeln.']], tipp, 'Es gibt nur rote und blaue Kugeln. Eine rote oder eine blaue kommt also immer. Das ist sicher.', beutel(rot, blau))
            : wahl(r, q('grüne'), U, [[M, 'begriff', 'Im Beutel ist keine grüne Kugel. Was nicht drin ist, kann nicht kommen.'], [S, 'ablesen', 'Schau in den Beutel. Dort ist keine grüne Kugel.']], tipp, 'Im Beutel sind nur rote und blaue Kugeln. Eine grüne kann nie kommen. Das ist unmöglich.', beutel(rot, blau));
        }
        const k = z(r, 3, 6);
        if (art === 's') return wahl(r, q(F), S, [[M, 'begriff', `Im Beutel sind nur ${F} Kugeln. Etwas anderes kann gar nicht kommen.`], [U, 'ablesen', `Schau in den Beutel. Dort sind ${F} Kugeln.`]], tipp, `Im Beutel sind nur ${F} Kugeln. Es kommt immer eine ${F}. Das ist sicher.`, b(k, 0));
        if (art === 'u') return wahl(r, q(F), U, [[M, 'begriff', `Im Beutel ist keine ${F} Kugel. Was nicht drin ist, kann nicht kommen.`], [S, 'ablesen', `Schau in den Beutel. Dort sind nur ${G} Kugeln.`]], tipp, `Im Beutel sind nur ${G} Kugeln. Eine ${F} kann nie kommen. Das ist unmöglich.`, b(0, k));
        const viel = r() < .5, f = s === 1 ? z(r, 2, 3) : viel ? z(r, 4, 6) : 1, g = s === 1 ? z(r, 2, 3) : viel ? 1 : z(r, 4, 6);
        return wahl(r, q(F), M, [[S, 'begriff', g === 1 ? `Es ist auch eine ${G} Kugel im Beutel. Darum ist es nicht sicher.` : `Es sind auch ${G} Kugeln im Beutel. Darum ist es nicht sicher.`], [U, 'begriff', f === 1 ? `Im Beutel ist eine ${F} Kugel. Sie kann kommen.` : `Im Beutel sind ${F} Kugeln. Eine davon kann kommen.`]], tipp, `Im Beutel sind ${F} und ${G} Kugeln. Eine ${F} kann kommen, muss aber nicht. Das ist möglich.`, b(f, g));
      },
      (s, r) => {
        const [e, art] = aus(r, s === 1 ? [['eine 7', U], ['eine 8', U], ['eine 3', M], ['eine 6', M], ['eine 1', M], ['eine Zahl von 1 bis 6', S]] : s === 2 ? [['eine 9', U], ['eine 10', U], ['eine 5', M], ['eine 2', M], ['eine 6', M], ['eine 4', M], ['eine Zahl von 1 bis 6', S]] : [['eine Zahl unter 7', S], ['eine Zahl über 6', U], ['eine Zahl über 3', M], ['eine Zahl unter 1', U], ['eine Zahl unter 4', M], ['eine Zahl über 0', S]]);
        const passt = 'Das gibt es auf dem Würfel. Also kann es kommen.', fehlt = 'Der Würfel hat nur die Zahlen 1 bis 6. Was es nicht gibt, kann nicht kommen.', alle = 'Jede Zahl auf dem Würfel passt. Etwas anderes kann nicht kommen.';
        return wahl(r, `Du würfelst einmal. Kommt ${e}?`, art, art === M ? [[S, 'begriff', 'Es kann auch eine andere Zahl kommen. Darum ist es nicht sicher.'], [U, 'begriff', passt]] : art === U ? [[M, 'begriff', fehlt], [S, 'begriff', fehlt]] : [[M, 'begriff', alle], [U, 'begriff', alle]],
          'Schau, welche Zahlen es auf dem Würfel gibt.', art === M ? 'Das gibt es auf dem Würfel. Es kann kommen, muss aber nicht. Das ist möglich.' : art === U ? 'Der Würfel hat nur die Zahlen 1 bis 6. Das kann nie kommen. Es ist unmöglich.' : 'Alle Zahlen auf dem Würfel passen. Es kommt also immer. Das ist sicher.', augen);
      },
      (s, r) => {
        const k = aus(r, ['s', 'm', 'u']), satz = aus(r, s === 3 ? [...ALLTAG[k], ...ALLTAG[k + 3], ...ALLTAG[k + 3]] : ALLTAG[k].slice(...(s === 1 ? [0, 3] : [2, 5]))), art = k === 's' ? S : k === 'm' ? M : U;
        return wahl(r, `${satz} Ist das sicher, möglich oder unmöglich?`, art, k === 'm' ? [[S, 'begriff', 'Das kann passieren, muss aber nicht. Dann ist es nicht sicher.'], [U, 'begriff', 'Das kann passieren, auch wenn es selten ist. Dann ist es nicht unmöglich.']] : k === 's' ? [[M, 'begriff', 'Das passiert immer, ohne Ausnahme. Welches Wort passt zu immer?'], [U, 'begriff', 'Das passiert immer, ohne Ausnahme. Welches Wort passt zu immer?']] : [[M, 'begriff', 'Das kann nie passieren. Welches Wort passt zu nie?'], [S, 'begriff', 'Das kann nie passieren. Welches Wort passt zu nie?']],
          'Frag dich: Passiert das immer, vielleicht oder nie?', k === 'm' ? 'Das passiert vielleicht. Es kann sein, muss aber nicht. Darum ist es möglich.' : k === 's' ? 'Das passiert immer. Darum ist es sicher.' : 'Das passiert nie. Darum ist es unmöglich.', zitat(satz));
      },
      (s, r) => {
        const n = aus(r, s === 1 ? [4] : [4, 6, 8]), k = aus(r, ['s', 'u', 'm', 'm']), blau = k === 's' ? n : k === 'u' ? 0 : s === 1 ? z(r, 1, 3) : aus(r, [1, n - 1, n / 2]);
        if (s > 1 && k !== 'u' && r() < .5) return T('wheel', k === 's' ? 'Blau soll sicher sein. Male das Glücksrad passend an.' : `Blau soll möglich sein, aber nicht sicher. Male genau ${blau} ${blau === 1 ? 'Feld' : 'Felder'} blau.`, 'Tippe ein Feld an. Dann wechselt es die Farbe.', k === 's' ? `Alle ${n} Felder sind blau. Dann landest du immer auf Blau. Das ist sicher.` : `${blau} von ${n} Feldern ${blau === 1 ? 'ist' : 'sind'} blau. Blau kann kommen, Gelb auch. Das ist möglich.`, { n, colors: ['gelb', 'blau'], goal: { blau } });
        return wahl(r, 'Du drehst das Glücksrad. Landest du auf Blau?', k === 's' ? S : k === 'u' ? U : M,
          k === 'm' ? [[S, 'begriff', n - blau === 1 ? 'Es gibt auch ein gelbes Feld. Darum ist Blau nicht sicher.' : 'Es gibt auch gelbe Felder. Darum ist Blau nicht sicher.'], [U, 'begriff', blau === 1 ? 'Es gibt ein blaues Feld. Darauf kannst du landen.' : 'Es gibt blaue Felder. Darauf kannst du landen.']] : k === 's' ? [[M, 'begriff', 'Alle Felder sind blau. Etwas anderes kann nicht kommen.'], [U, 'ablesen', 'Schau auf das Rad. Alle Felder sind blau.']] : [[M, 'begriff', 'Es gibt kein blaues Feld. Was es nicht gibt, kann nicht kommen.'], [S, 'ablesen', 'Schau auf das Rad. Kein Feld ist blau.']],
          'Schau auf das Rad. Welche Farben gibt es dort?', k === 'm' ? `${blau} von ${n} Feldern ${blau === 1 ? 'ist' : 'sind'} blau. Blau kann kommen, Gelb auch. Das ist möglich.` : k === 's' ? 'Alle Felder sind blau. Du landest immer auf Blau. Das ist sicher.' : 'Kein Feld ist blau. Du landest nie auf Blau. Das ist unmöglich.',
          { k: 'wheel', cells: mische(r, [...Array(blau).fill('blau'), ...Array(n - blau).fill('gelb')]) });
      }
    ]
  });
})();
