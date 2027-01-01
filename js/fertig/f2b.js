// Fertigkeiten Klasse 2: Plus und Minus bis 100 (im Kopf und in Schritten, noch nicht untereinander)
(() => {
  const { z, aus, mische, zahl, wahl, big, tab } = Werk;

  // ---------- Bilder ----------
  /** Zehnerstangen und Einer */
  const st = (zehner, einer, x) => ({ k: 'dienes', z: zehner, e: einer, ...x });
  /** Zahlenstrahl mit beschrifteten Punkten: strahl(40, 60, 5, 47, 50) oder [30, 'Start'] */
  const strahl = (min, max, step, ...punkte) => ({ k: 'nl', min, max, step, marks: Object.fromEntries(punkte.map(p => Array.isArray(p) ? p : [p, `${p}`])) });
  /** Rechenstrich mit Sprungbögen: sprung(47, [3, 5]), Minus springt nach links: sprung(52, [-2, -5]) */
  const sprung = (von, spruenge, x) => ({ k: 'sprung', von, spruenge, ...x });
  /** Rechenstrich als Gerüst für Aufgaben: Start und Zwischenhalt stehen da, die Sprungweiten sind offen. Ohne ziel ist auch das Ziel ein „?“. halt = false: Auch der Zwischenhalt ist ein „?“. */
  const geruest = (von, spruenge, ziel, halt = true) => sprung(von, spruenge, { bogen: spruenge.map(d => d < 0 ? '− ?' : '+ ?'), ...(halt ? {} : { punkte: [`${von}`, '?', ziel ? `${von + spruenge[0] + spruenge[1]}` : '?'] }), ...(ziel ? {} : { frage: true }) });
  /** Plättchen im Zehnerfeld (ab 11 im Zwanzigerfeld) */
  const feld = (rot, blau = 0) => ({ k: 'feld', rot, blau, n: rot + blau > 10 ? 20 : 10 });
  /** Ganzes und Teile */
  const teile = (ganz, ...t) => ({ k: 'model', total: `${ganz}`, parts: t.map(String) });
  /** Die Reihe der Hundertertafel, in der n steht */
  const reihe = (n, mark, mark2) => { const von = Math.floor((n - 1) / 10) * 10 + 1; return { k: 'tafel', von, bis: von + 9, mark, ...(mark2 ? { mark2 } : {}) }; };
  /** Stellentafel für zwei Zahlen */
  const stellen = (a, b) => tab(['', 'Zehner', 'Einer'], [`${a}`, `${Math.floor(a / 10)}`, `${a % 10}`], [`${b}`, `${Math.floor(b / 10)}`, `${b % 10}`]);

  // ---------- Geschichten ----------
  const KINDER = [['Mia', 'Sie', 'sie'], ['Ben', 'Er', 'er'], ['Ali', 'Er', 'er'], ['Lena', 'Sie', 'sie'], ['Noah', 'Er', 'er'], ['Ida', 'Sie', 'sie'], ['Emil', 'Er', 'er'], ['Sara', 'Sie', 'sie']];
  const DINGE = ['Sticker', 'Murmeln', 'Karten', 'Perlen', 'Steine', 'Muscheln'];
  const kind = r => aus(r, KINDER)[0];
  /** Verb passend zur Anzahl: vb(1, 'bleibt', 'bleiben') ergibt „bleibt 1“, sonst „bleiben 4“ */
  const vb = (n, eins, viele) => `${n === 1 ? eins : viele} ${n}`;

  // ---------- Zahlen ----------
  /** Zwei zweistellige Zahlen zum Addieren, Summe unter 100. ueber: Die Einer ergeben zusammen mehr als 10. tMin: kleinste Zehnerziffer */
  const plusPaar = (r, ueber, tMin = 1) => { for (;;) { const ta = z(r, tMin, 8 - tMin), tb = z(r, tMin, 8 - ta), ea = z(r, 2, 9), eb = z(r, 2, 9); if (ueber ? ea + eb > 10 : ea + eb < 10) return [ta, ea, tb, eb]; } };
  /** Zwei zweistellige Zahlen zum Abziehen. ueber: Die erste Zahl hat weniger Einer als die zweite. */
  const minusPaar = (r, ueber, mitNull, tMin = 1) => { for (;;) { const tb = z(r, tMin, 6), ta = z(r, tb + 1, 9), ea = z(r, mitNull ? 0 : 2, 9), eb = z(r, 2, 9); if (ea !== 1 && (ueber ? ea < eb : ea >= eb)) return [ta, ea, tb, eb]; } };
  /** „Stimmt das?“ x: behauptetes Ergebnis, c: richtiges Ergebnis, fehler: [[falsches Ergebnis, Fehlerart, Satz], …] (x ist c oder eines davon) */
  const stimmts = (r, q, x, c, fehler, hint, why, pic) => {
    const nein = fehler.filter(([v], i) => v !== x && v !== c && fehler.findIndex(f => f[0] === v) === i).map(([v, art, satz]) => [`Nein, es sind ${v}`, art, satz]);
    if (x === c) return wahl(r, q, 'Ja, das stimmt', nein, hint, why, pic);
    const [, art, satz] = fehler.find(([v]) => v === x);
    return wahl(r, q, `Nein, es sind ${c}`, [['Ja, das stimmt', art, satz], ...nein], hint, why, pic);
  };

  // ==================== Lektion 1: Mit Zehnern rechnen ====================
  Fertig('plus100.zehner', {
    merk: 'Zehner rechnest du wie Einer: 3 + 4 = 7, also 30 + 40 = 70.',
    clip: [
      ['Mia hat 30 Sticker. Ben schenkt ihr 40 dazu.', big('30 + 40')],
      ['30 sind 3 Zehner.', st(3, 0)],
      ['40 sind 4 Zehner.', st(4, 0)],
      ['Leg alle zusammen. Wie viele Zehner sind das?', st(7, 0, { lab: false }), { frage: ['7 Zehner', '70 Zehner'], ok: 0 }],
      ['3 + 4 = 7. Es sind 7 Zehner.', big(['3 + 4 = 7', '3 Z + 4 Z = 7 Z'])],
      ['7 Zehner sind 70. Also: 30 + 40 = 70.', big('30 + 40 = 70')],
      ['Minus geht genauso: 7 − 2 = 5, also 70 − 20 = 50.', big(['7 − 2 = 5', '70 − 20 = 50'])]
    ],
    zeig: [
      ['Wir rechnen 80 − 30. 80 sind 8 Zehner.', st(8, 0)],
      ['30 sind 3 Zehner. Die nehmen wir weg.', big('8 Z − 3 Z')],
      ['Die kleine Aufgabe hilft: 8 − 3 = 5. Es bleiben 5 Zehner.', st(5, 0)],
      ['5 Zehner sind 50. Also: 80 − 30 = 50.', big('80 − 30 = 50')]
    ],
    anders: [
      ['Auf dem Zahlenstrahl springst du in Zehnern. Wir starten bei 30.', strahl(0, 100, 10, [30, 'Start'])],
      ['Plus 40 heißt 4 Sprünge nach rechts. Du landest bei 70.', sprung(30, [10, 10, 10, 10])],
      ['Bei minus springst du nach links: 70 − 20 = 50.', sprung(70, [-10, -10])]
    ],
    gen: [
      // rechnen
      (s, r) => {
        const x = z(r, 2, 7), y = z(r, 2, (s === 1 ? 9 : 10) - x), su = x + y, a = 10 * x, b = 10 * y, c = 10 * su;
        if (s === 1) return zahl(`Wie viel ist ${a} + ${b}?`, c, '', `Rechne mit den Zehnern: ${x} + ${y}.`, `${x} Zehner + ${y} Zehner = ${su} Zehner. Das sind ${c}.`, st(x, 0), {
          fallen: [[su, 'stelle', `${su} ist die Zahl der Zehner. Jeder Zehner ist 10 wert.`], [a + y, 'stelle', `${b} sind ${y} Zehner, nicht ${y} Einer.`], ...(x !== y ? [[Math.abs(a - b), 'operation', 'Hier kommt etwas dazu. Du hast minus gerechnet.']] : [])],
          schritte: [[`Wie viel ist ${x} + ${y}?`, su], [`Wie viel sind ${su} Zehner?`, c]] });
        if (s === 2) return zahl(`Wie viel ist ${c} − ${b}?`, a, '', `Rechne mit den Zehnern: ${su} − ${y}.`, `${su} Zehner − ${y} Zehner = ${x} Zehner. Das sind ${a}.`, st(su, 0), {
          fallen: [[x, 'stelle', `${x} ist die Zahl der Zehner. Jeder Zehner ist 10 wert.`], [c - y, 'stelle', `${b} sind ${y} Zehner, nicht ${y} Einer.`], [c + b, 'operation', 'Hier geht etwas weg. Du hast plus gerechnet.']],
          schritte: [[`Wie viel ist ${su} − ${y}?`, x], [`Wie viel sind ${x} Zehner?`, a]] });
        const art = z(r, 0, 2);
        if (art === 0) return zahl(`Welche Zahl fehlt? ${a} + ▢ = ${c}`, b, '', `Denk in Zehnern: ${x} + ▢ = ${su}.`, `${x} Zehner + ${y} Zehner = ${su} Zehner. Es fehlen ${y} Zehner, also ${b}.`, big(`${a} + ▢ = ${c}`), {
          fallen: [[y, 'stelle', `Es fehlen ${y} Zehner. Wie viel ist das?`], [a + c, 'operation', `Gesucht ist, was von ${a} bis ${c} fehlt. Du hast beide Zahlen zusammengezählt.`]] });
        if (art === 1) return zahl(`Welche Zahl fehlt? ${c} − ▢ = ${a}`, b, '', `Denk in Zehnern: ${su} − ▢ = ${x}.`, `${su} Zehner − ${y} Zehner = ${x} Zehner. Es gehen ${y} Zehner weg, also ${b}.`, big(`${c} − ▢ = ${a}`), {
          fallen: [[y, 'stelle', `Es gehen ${y} Zehner weg. Wie viel ist das?`], [a + c, 'operation', `Gesucht ist, was von ${c} bis ${a} weggeht. Du hast beide Zahlen zusammengezählt.`]] });
        return zahl(`Welche Zahl fehlt? ▢ − ${b} = ${a}`, c, '', 'Rechne zurück: Was weg war, kommt wieder dazu.', `Zurück geht es mit plus: ${a} + ${b} = ${c}. Und es stimmt: ${c} − ${b} = ${a}.`, big(`▢ − ${b} = ${a}`), {
          fallen: [...(x !== y ? [[Math.abs(a - b), 'operation', `Die gesuchte Zahl ist größer als ${a}. Rechne ${a} + ${b}.`]] : []), [su, 'stelle', `${su} ist die Zahl der Zehner. Jeder Zehner ist 10 wert.`]] });
      },
      // Zahlenstrahl
      (s, r) => {
        const x = z(r, 1, 7), y = z(r, 2, 10 - x), a = 10 * x, b = 10 * y, c = a + b;
        if (s === 1) return zahl(`Start bei ${a}. Spring ${y} Zehner weiter. Wo landest du?`, c, '', 'Von Strich zu Strich ist es ein Zehner. Zähle die Sprünge nach rechts.', `${y} Zehner sind ${b}. ${a} + ${b} = ${c}.`, strahl(0, 100, 10, [a, 'Start']), {
          fallen: [[a + y, 'stelle', `Du bist ${y} Einer gesprungen. Ein Zehnersprung geht gleich 10 weiter.`], [b, 'ablesen', `Du bist bei 0 losgesprungen. Der Start ist bei ${a}.`], [c - 10, 'ablesen', 'Der Startstrich zählt nicht mit. Zähle nur die Sprünge.']] });
        if (s === 2) return zahl(`Start bei ${c}. Spring ${y} Zehner zurück. Wo landest du?`, a, '', 'Von Strich zu Strich ist es ein Zehner. Zähle die Sprünge nach links.', `${y} Zehner sind ${b}. ${c} − ${b} = ${a}.`, strahl(0, 100, 10, [c, 'Start']), {
          fallen: [[c - y, 'stelle', `Du bist ${y} Einer gesprungen. Ein Zehnersprung geht gleich 10 zurück.`], [c + b, 'operation', 'Zurück heißt nach links. Dort werden die Zahlen kleiner.'], [a + 10, 'ablesen', 'Der Startstrich zählt nicht mit. Zähle nur die Sprünge.']] });
        return zahl(`Von ${a} bis ${c}: Wie viele Zehnersprünge sind das?`, y, '', 'Zähle die Sprünge von Strich zu Strich.', `Von ${a} bis ${c} sind es ${y} Sprünge. Denn ${a} + ${b} = ${c}.`, strahl(0, 100, 10, [a, 'Start'], [c, 'Ziel']), {
          fallen: [[b, 'begriff', `${b} ist der Abstand. Wie viele Zehnersprünge sind das?`], [y + 1, 'ablesen', 'Der Startstrich zählt nicht mit. Zähle nur die Sprünge.']] });
      },
      // Die kleine Aufgabe hilft
      (s, r) => {
        const x = z(r, 2, 7), y = z(r, 2, 10 - x), su = x + y, a = 10 * x, b = 10 * y, c = 10 * su;
        if (s === 1) return wahl(r, `${x} + ${y} = ${su}. Wie viel ist dann ${a} + ${b}?`, `${c}`, [[`${su}`, 'stelle', `${su} gehört zur kleinen Aufgabe. Hier sind es ${su} Zehner.`], [`${a + y}`, 'stelle', `${b} sind ${y} Zehner, nicht ${y} Einer.`]], 'Die kleine Aufgabe zählt Einer. Die große zählt Zehner.', `${x} Zehner + ${y} Zehner = ${su} Zehner. Das sind ${c}.`, big([`${x} + ${y} = ${su}`, `${a} + ${b} = ▢`]));
        if (s === 2) return wahl(r, `${su} − ${y} = ${x}. Wie viel ist dann ${c} − ${b}?`, `${a}`, [[`${x}`, 'stelle', `${x} gehört zur kleinen Aufgabe. Hier sind es ${x} Zehner.`], [`${c - y}`, 'stelle', `${b} sind ${y} Zehner, nicht ${y} Einer.`]], 'Die kleine Aufgabe zählt Einer. Die große zählt Zehner.', `${su} Zehner − ${y} Zehner = ${x} Zehner. Das sind ${a}.`, big([`${su} − ${y} = ${x}`, `${c} − ${b} = ▢`]));
        return r() < .5
          ? wahl(r, `Welche kleine Aufgabe hilft bei ${c} − ${b}?`, `${su} − ${y}`, [[`${su} + ${y}`, 'operation', 'Die große Aufgabe ist minus. Dann ist die kleine auch minus.'], [`${c} − ${y}`, 'stelle', 'Beide Zahlen werden klein. Nimm von jeder nur die Zahl der Zehner.']], 'Wie viele Zehner hat jede Zahl?', `${c} sind ${su} Zehner, ${b} sind ${y} Zehner. ${su} − ${y} = ${x}, also ${c} − ${b} = ${a}.`, big(`${c} − ${b}`))
          : wahl(r, `Welche kleine Aufgabe hilft bei ${a} + ${b}?`, `${x} + ${y}`, [[`${a} + ${y}`, 'stelle', 'Beide Zahlen werden klein. Nimm von jeder nur die Zahl der Zehner.'], [`${su} − ${y}`, 'operation', 'Die große Aufgabe ist plus. Dann ist die kleine auch plus.']], 'Wie viele Zehner hat jede Zahl?', `${a} sind ${x} Zehner, ${b} sind ${y} Zehner. ${x} + ${y} = ${su}, also ${a} + ${b} = ${c}.`, big(`${a} + ${b}`));
      }
    ]
  });

  Fertig('plus100.einer', {
    merk: 'Nur die Einer ändern sich: 3 + 5 = 8, also 43 + 5 = 48. Die Zehner bleiben.',
    clip: [
      ['Noah hat 43 Murmeln. Er findet noch 5.', big('43 + 5')],
      ['43 sind 4 Zehner und 3 Einer.', st(4, 3)],
      ['Die 5 Murmeln sind Einer. Sie kommen zu den 3 Einern.', st(4, 8)],
      ['3 + 5 = 8. Und was passiert mit den 4 Zehnern?', big(['3 + 5 = 8', '4[3] + [5]']), { frage: ['Sie bleiben 4', 'Es werden 9'], ok: 0 }],
      ['Die Zehner bleiben. 4 Zehner und 8 Einer sind 48.', big('43 + 5 = 48')],
      ['Minus geht genauso: 8 − 5 = 3, also 48 − 5 = 43.', big(['8 − 5 = 3', '48 − 5 = 43'])]
    ],
    zeig: [
      ['Wir rechnen 67 − 4. 67 sind 6 Zehner und 7 Einer.', st(6, 7)],
      ['Die 4 gehen von den Einern weg. Die kleine Aufgabe heißt 7 − 4 = 3.', big(['6[7] − [4]', '7 − 4 = 3'])],
      ['Die 6 Zehner bleiben liegen. Dazu kommen die 3 Einer.', st(6, 3)],
      ['6 Zehner und 3 Einer sind 63. Also: 67 − 4 = 63.', big('67 − 4 = 63')]
    ],
    anders: [
      ['Such die 43 auf der Hundertertafel. Plus 5 heißt: 5 Felder nach rechts.', reihe(43, [43])],
      ['Du landest bei 48. Du bleibst in derselben Reihe. Die Zehner ändern sich nicht.', reihe(43, [43], [48])],
      ['Bei minus gehst du nach links: 48 − 5 = 43.', big('48 − 5 = 43')]
    ],
    gen: [
      // rechnen
      (s, r) => {
        const t = z(r, 2, 9), art = s === 3 ? z(r, 0, 2) : -1;
        if (s === 1 || art === 0) {
          const e = z(r, 1, 7), b = z(r, 2, 9 - e), a = 10 * t + e, c = a + b;
          return zahl(art === 0 ? `Wie viel ist ${b} + ${a}?` : `Wie viel ist ${a} + ${b}?`, c, '', art === 0 ? 'Du darfst tauschen. Fang mit der großen Zahl an.' : `Die ${b} sind Einer. Rechne erst ${e} + ${b}.`, `${e} Einer + ${b} Einer = ${e + b} Einer. Die ${t} Zehner bleiben: ${c}.`, st(t, e), {
            fallen: [...(t + b <= 9 ? [[a + 10 * b, 'stelle', `Du hast die ${b} zu den Zehnern gezählt. Die ${b} sind Einer.`]] : []), [e + b, 'schritt', `Das sind nur die Einer. Die ${t} Zehner bleiben stehen.`], [a - b, 'operation', 'Hier kommt etwas dazu. Du hast minus gerechnet.']],
            schritte: [[`Rechne nur mit den Einern: ${e} + ${b}`, e + b], [`Die ${t} Zehner bleiben. Wie heißt die Zahl?`, c]] });
        }
        if (s === 2) {
          const e = z(r, 2, 9), b = z(r, 2, e), a = 10 * t + e, c = a - b;
          return zahl(`Wie viel ist ${a} − ${b}?`, c, '', `Die ${b} gehen von den Einern weg. Rechne erst ${e} − ${b}.`, `${e} Einer − ${b} Einer = ${e - b} Einer. Die ${t} Zehner bleiben: ${c}.`, st(t, e), {
            fallen: [...(t > b ? [[a - 10 * b, 'stelle', `Du hast die ${b} von den Zehnern weggenommen. Die ${b} sind Einer.`]] : []), ...(e > b ? [[e - b, 'schritt', `Das sind nur die Einer. Die ${t} Zehner bleiben stehen.`]] : []), [a + b, 'operation', 'Hier geht etwas weg. Du hast plus gerechnet.']],
            schritte: [[`Rechne nur mit den Einern: ${e} − ${b}`, e - b], [`Die ${t} Zehner bleiben. Wie heißt die Zahl?`, c]] });
        }
        const e = z(r, 2, 6), b = z(r, 2, 9 - e), a = 10 * t + e, c = a + b;
        if (art === 1) return zahl(`Welche Zahl fehlt? ${a} + ▢ = ${c}`, b, '', 'Die Zehner sind gleich. Schau nur auf die Einer.', `Von ${e} Einern bis ${e + b} Einern fehlen ${b}. Also ${a} + ${b} = ${c}.`, big(`${a} + ▢ = ${c}`), {
          fallen: [[c, 'begriff', `${c} ist das Ergebnis. Gesucht ist die Zahl, die dazukommt.`], [e + b, 'ablesen', `${e + b} sind die Einer von ${c}. Gesucht ist, was von ${e} bis ${e + b} fehlt.`], [10 * b, 'stelle', 'Die Zehner bleiben gleich. Es kommen nur Einer dazu.']] });
        return zahl(`Welche Zahl fehlt? ${c} − ▢ = ${a}`, b, '', 'Die Zehner sind gleich. Schau nur auf die Einer.', `Von ${e + b} Einern bleiben ${e} Einer. Also gehen ${b} weg: ${c} − ${b} = ${a}.`, big(`${c} − ▢ = ${a}`), {
          fallen: [[a, 'begriff', `${a} ist das Ergebnis. Gesucht ist die Zahl, die weggeht.`], [e, 'ablesen', `${e} sind die Einer von ${a}. Gesucht ist, was von ${e + b} bis ${e} weggeht.`], [10 * b, 'stelle', 'Die Zehner bleiben gleich. Es gehen nur Einer weg.']] });
      },
      // Die kleine Aufgabe hilft
      (s, r) => {
        const minus = s === 2 || (s === 3 && r() < .5), e = minus ? z(r, 3, 9) : z(r, 2, 7), b = minus ? z(r, 2, e - 1) : z(r, 2, 9 - e), k = minus ? e - b : e + b; let t = z(r, 2, 9); while (t === e || t === b || t === k) t = t === 9 ? 2 : t + 1;
        const a = 10 * t + e, c = 10 * t + k, op = minus ? '−' : '+';
        if (s < 3) return wahl(r, `Welche kleine Aufgabe hilft bei ${a} ${op} ${b}?`, `${e} ${op} ${b}`, [...(!minus || t >= b ? [[`${t} ${op} ${b}`, 'stelle', `Die ${t} steht für die Zehner. Gerechnet wird mit den Einern.`]] : []), [`${t} + ${e}`, 'begriff', `${t} und ${e} sind die Ziffern von ${a}. Nimm nur die Einer und die zweite Zahl.`]], `Die ${b} sind Einer. Mit welcher Ziffer von ${a} rechnest du?`, `Du rechnest mit den Einern: ${e} ${op} ${b} = ${k}. Die ${t} Zehner bleiben. Also ${a} ${op} ${b} = ${c}.`, st(t, e));
        return wahl(r, `${e} ${op} ${b} = ${k}. Wie viel ist dann ${a} ${op} ${b}?`, `${c}`, [[`${k}`, 'schritt', `Das ist nur die kleine Aufgabe. Die ${t} Zehner kommen noch davor.`], [`${10 * k + t}`, 'stelle', `Zahlendreher: Vorn stehen die Zehner, also die ${t}. Hinten stehen die Einer.`]], `Die Zehner von ${a} bleiben. Nur die Einer ändern sich.`, `${e} ${op} ${b} = ${k}. Die ${t} Zehner bleiben. Also ${a} ${op} ${b} = ${c}.`, big([`${e} ${op} ${b} = ${k}`, `${a} ${op} ${b} = ▢`]));
      },
      // Hundertertafel
      (s, r) => {
        const t = z(r, 1, 9);
        if (s === 1) { const e = z(r, 1, 6), b = z(r, 2, 9 - e), a = 10 * t + e; return zahl(`Start bei ${a}. Geh ${b} Felder nach rechts. Wo landest du?`, a + b, '', 'Das Startfeld zählt nicht mit. Der erste Schritt geht ein Feld weiter.', `${b} Felder nach rechts heißt plus ${b}: ${a} + ${b} = ${a + b}.`, reihe(a, [a]), { fallen: [[a + b - 1, 'ablesen', `Das Startfeld zählt nicht mit. Der erste Schritt geht zur ${a + 1}.`], [a - b, 'operation', 'Nach rechts werden die Zahlen größer.']] }); }
        if (s === 2) { const e = z(r, 4, 9), b = z(r, 2, e - 1), a = 10 * t + e; return zahl(`Start bei ${a}. Geh ${b} Felder nach links. Wo landest du?`, a - b, '', 'Das Startfeld zählt nicht mit. Der erste Schritt geht ein Feld zurück.', `${b} Felder nach links heißt minus ${b}: ${a} − ${b} = ${a - b}.`, reihe(a, [a]), { fallen: [[a - b + 1, 'ablesen', `Das Startfeld zählt nicht mit. Der erste Schritt geht zur ${a - 1}.`], [a + b, 'operation', 'Nach links werden die Zahlen kleiner.']] }); }
        const e = z(r, 2, 5), b = z(r, 2, 9 - e), a = 10 * t + e, c = a + b;
        return zahl(`Von ${a} bis ${c}: Wie viele Felder gehst du?`, b, '', 'Zähle die Schritte von Feld zu Feld. Das Startfeld zählt nicht mit.', `Von ${e} Einern bis ${e + b} Einern sind es ${b}. Denn ${a} + ${b} = ${c}.`, reihe(a, [a], [c]), { fallen: [[b + 1, 'ablesen', 'Du hast das Startfeld mitgezählt. Zähle nur die Schritte.'], [c, 'begriff', `${c} ist das Ziel. Gefragt ist die Zahl der Schritte.`]] });
      }
    ]
  });

  Fertig('plus100.ergaenzen', {
    merk: 'Bis zum nächsten Zehner fehlt der Partner zur 10: 7 + 3 = 10, also 47 + 3 = 50.',
    clip: [
      ['Ida hat 47 Perlen. Sie braucht 50.', big('47 + ▢ = 50')],
      ['47 sind 4 Zehner und 7 Einer.', st(4, 7)],
      ['Die 7 Einer liegen im Zehnerfeld. 3 Plätze sind frei.', feld(7)],
      ['7 und 3 sind 10. Was wird aus 10 Einern?', feld(7, 3), { frage: ['ein neuer Zehner', 'ein Hunderter'], ok: 0 }],
      ['Ein neuer Zehner: 47 + 3 = 50. Es fehlt immer der Partner zur 10.', st(5, 0)],
      ['Und zurück? Bei 50 − 3 wird ein Zehner angebrochen.', { k: 'feld', rot: 10, blau: 0, n: 10, weg: 3 }],
      ['Von ihm bleiben 7. Dazu 4 volle Zehner: 47.', st(4, 7)]
    ],
    zeig: [
      ['Wie viele fehlen von 64 bis 70? Schau nur auf die Einer: Es sind 4.', big('6[4] + ▢ = 70')],
      ['Welche Zahl macht die 4 zur 10 voll? Das ist die 6.', feld(4, 6)],
      ['4 Einer und 6 Einer sind ein neuer Zehner. Aus 6 Zehnern werden 7.', st(7, 0)],
      ['Es fehlen 6. Denn 64 + 6 = 70.', big('64 + 6 = 70')]
    ],
    anders: [
      ['Auf der Hundertertafel steht der Zehner ganz rechts in der Reihe.', reihe(64, [64], [70])],
      ['Geh von der 64 bis zum Rand. Zähle die Schritte: 65, 66, 67, 68, 69, 70.', reihe(64, [64], [65, 66, 67, 68, 69, 70])],
      ['Das sind 6 Schritte. Also fehlen 6 bis zur 70.', big('64 + 6 = 70')],
      ['Zurück sind es auch 6 Schritte: 70 − 6 = 64.', sprung(70, [-6])]
    ],
    gen: [
      // rechnen
      (s, r) => {
        const t = z(r, s === 2 ? 2 : 1, s === 3 ? 9 : 8), e = z(r, 1, 8), p = 10 - e, n = 10 * t + e, ziel = 10 * (t + 1);
        if (s === 1) return zahl(`Wie viele fehlen bis ${ziel}? ${n} + ▢ = ${ziel}`, p, '', `${n} hat ${e === 1 ? 'einen' : e} Einer. Welche Zahl macht die ${e} zur 10 voll?`, `${e} + ${p} = 10. Das gibt einen neuen Zehner. Also ${n} + ${p} = ${ziel}.`, feld(e), {
          fallen: [[e, 'begriff', `${n} hat ${e === 1 ? 'einen' : e} Einer. Gesucht ist, was bis 10 fehlt.`], [ziel, 'begriff', `${ziel} ist das Ziel. Gefragt ist, wie viele bis dahin fehlen.`], [p + 1, 'ablesen', `Zähle die Schritte, nicht die Zahlen. Der erste Schritt geht zur ${n + 1}.`]] });
        if (s === 2) { const x = z(r, 1, 9), c = ziel - x; return zahl(`Wie viel ist ${ziel} − ${x}?`, c, '', `Ein Zehner wird angebrochen. Denk an 10 − ${x}.`, `10 − ${x} = ${10 - x}. Es bleiben ${t} Zehner und ${10 - x} Einer: ${c}.`, st(t + 1, 0), {
          fallen: [[c + 10, 'stelle', `Ein Zehner wird angebrochen. Dann sind es weniger als ${t + 1} Zehner.`], [10 * t + x, 'rechnen', `Die Einer sind der Partner zur 10. Wie viel ist 10 − ${x}?`], [ziel + x, 'operation', 'Hier geht etwas weg. Du hast plus gerechnet.']],
          schritte: [[`Wie viel ist 10 − ${x}?`, 10 - x], [`Es bleiben ${t} Zehner. Wie heißt die Zahl?`, c]] }); }
        const art = z(r, 0, 2);
        if (art === 0) return zahl(`Welche Zahl fehlt? ▢ + ${p} = ${ziel}`, n, '', `Geh von der ${ziel} aus ${p} zurück.`, `${ziel} − ${p} = ${n}. Und es stimmt: ${n} + ${p} = ${ziel}.`, big(`▢ + ${p} = ${ziel}`), {
          fallen: [[ziel + p, 'operation', `Die gesuchte Zahl ist kleiner als ${ziel}. Geh ${p} zurück.`], [10 * t + p, 'rechnen', `Die Einer sind der Partner zur 10. Wie viel ist 10 − ${p}?`], [e, 'schritt', 'Das sind nur die Einer. Davor stehen noch die Zehner.']] });
        if (art === 1) return zahl(`Welche Zahl fehlt? ${ziel} − ▢ = ${n}`, p, '', `Wie weit ist es von ${n} bis ${ziel}?`, `Von ${n} bis ${ziel} sind es ${p}. Also ${ziel} − ${p} = ${n}.`, big(`${ziel} − ▢ = ${n}`), {
          fallen: [[e, 'begriff', `${n} hat ${e === 1 ? 'einen' : e} Einer. Gesucht ist der Partner zur 10.`], [n, 'begriff', `${n} ist das Ergebnis. Gesucht ist die Zahl, die weggeht.`]] });
        const m = 90 + e;
        return zahl(`Wie viele fehlen bis 100? ${m} + ▢ = 100`, p, '', `${m} hat ${e === 1 ? 'einen' : e} Einer. Der nächste Zehner ist schon die 100.`, `${e} + ${p} = 10. Aus 9 Zehnern werden 10 Zehner. Das ist 100.`, feld(e), {
          fallen: [[e, 'begriff', `${m} hat ${e === 1 ? 'einen' : e} Einer. Gesucht ist, was bis 10 fehlt.`], [p + 10, 'stelle', `Von ${m} bis 100 ist es weniger als 10. Schau nur auf die Einer.`]] });
      },
      // Zahlenstrahl und kleine Geschichten
      (s, r) => {
        const t = z(r, s === 3 ? 2 : 1, 8), e = z(r, 2, 8), p = 10 - e, n = 10 * t + e, ziel = n + p, [name, G, g] = aus(r, KINDER), d = aus(r, DINGE);
        if (s === 1) return zahl(`Wie viele Schritte sind es von ${n} bis ${ziel}?`, p, '', 'Zähle die Schritte von Strich zu Strich.', `Von ${n} bis ${ziel} sind es ${p} Schritte. Denn ${e} + ${p} = 10.`, strahl(ziel - 10, ziel, 1, n), {
          fallen: [[p + 1, 'ablesen', 'Du hast den Start mitgezählt. Zähle nur die Schritte.'], [e, 'ablesen', `${e} Schritte sind es von ${ziel - 10} bis ${n}. Gesucht ist der Weg bis ${ziel}.`]] });
        if (s === 2) return zahl(`${name} hat ${n} ${d}. ${G} möchte ${ziel} haben. Wie viele fehlen noch?`, p, d, `Wie weit ist es von ${n} bis ${ziel}? Schau auf die Einer.`, `${e} + ${p} = 10. Also ${n} + ${p} = ${ziel}. Es fehlen ${p} ${d}.`, teile(ziel, n, '?'), {
          fallen: [[e, 'begriff', `${n} hat ${e === 1 ? 'einen' : e} Einer. Gesucht ist, was bis 10 fehlt.`], [n + ziel, 'operation', 'Gesucht ist nicht, wie viele es zusammen sind. Gesucht ist, was noch fehlt.']] });
        const x = z(r, 1, 9), c = ziel - x;
        return zahl(`${name} hat ${ziel} ${d}. ${G} verschenkt ${x}. Wie viele hat ${g} noch?`, c, d, `Es ${vb(x, 'geht', 'gehen')} weg. Ein Zehner wird angebrochen.`, `10 − ${x} = ${10 - x}. Es bleiben ${t} Zehner und ${10 - x} Einer: ${c} ${d}.`, teile(ziel, x, '?'), {
          fallen: [[ziel + x, 'operation', 'Verschenken heißt: Es werden weniger. Das ist minus.'], [c + 10, 'stelle', `Ein Zehner wird angebrochen. Dann sind es weniger als ${t + 1} Zehner.`]],
          schritte: [[`Wie viel ist 10 − ${x}?`, 10 - x], [`Es bleiben ${t} Zehner. Wie heißt die Zahl?`, c]] });
      },
      // Stimmt das?
      (s, r) => {
        const name = kind(r);
        if (s < 3) {
          const t = s === 1 ? z(r, 1, 4) : z(r, 5, 8), e = aus(r, [2, 3, 4, 6, 7, 8]), p = 10 - e, n = 10 * t + e, ziel = n + p, neben = p + 1;
          const x = r() < .35 ? p : aus(r, [e, neben]), satz = v => v === e ? `${n} hat ${e === 1 ? 'einen' : e} Einer. Gesucht ist, was bis 10 fehlt.` : `${e} + ${v} = ${e + v}. Das ist nicht 10. Was fehlt von ${e} bis 10?`;
          const q = `${name} sagt: Von ${n} bis ${ziel} fehlen ${x}. Stimmt das?`, hint = `Schau auf die Einer: Sind ${e} und ${x} zusammen 10?`, why = `${e} + ${p} = 10. Richtig ist also ${n} + ${p} = ${ziel}.`, pic = big(`${n} + ${x} = ${ziel}`);
          return x === p
            ? wahl(r, q, 'Ja, das stimmt', [[`Nein, es fehlen ${e}`, 'begriff', satz(e)], [`Nein, es fehlen ${neben}`, 'rechnen', satz(neben)]], hint, why, pic)
            : wahl(r, q, `Nein, es fehlen ${p}`, [['Ja, das stimmt', x === e ? 'begriff' : 'rechnen', satz(x)], [`Nein, es fehlen ${x === e ? neben : e}`, x === e ? 'rechnen' : 'begriff', satz(x === e ? neben : e)]], hint, why, pic);
        }
        const t = z(r, 2, 8), ziel = 10 * (t + 1), x = aus(r, [1, 2, 3, 4, 6, 7, 8, 9]), c = ziel - x;
        const fehler = [[c + 10, 'stelle', `Ein Zehner wird angebrochen. Dann sind es weniger als ${t + 1} Zehner.`], [10 * t + x, 'rechnen', `Die Einer sind der Partner zur 10. Wie viel ist 10 − ${x}?`]], y = r() < .35 ? c : aus(r, fehler)[0];
        return stimmts(r, `${name} rechnet ${ziel} − ${x} = ${y}. Stimmt das?`, y, c, fehler, `Ein Zehner wird angebrochen. Denk an 10 − ${x}.`, `10 − ${x} = ${10 - x}. Es bleiben ${t} Zehner und ${10 - x} Einer: ${ziel} − ${x} = ${c}.`, big(`${ziel} − ${x} = ${y}`));
      }
    ]
  });

  // ==================== Lektion 2: Über den Zehner ====================
  Fertig('plus100.ueber', {
    merk: 'Erst bis zum Zehner, dann weiter: 47 + 3 = 50, dann 50 + 5 = 55.',
    clip: [
      ['Lena hat 47 Punkte. Sie holt noch 8 dazu.', big('47 + 8')],
      ['7 Einer und 8 Einer: Das passt nicht mehr in einen Zehner.', feld(7, 8)],
      ['Darum gehen wir in zwei Sprüngen. Erst bis zur 50: 47 + 3 = 50.', sprung(47, [3])],
      ['Von der 8 sind 3 verbraucht. Wie viele sind noch übrig?', teile(8, 3, '?'), { frage: ['5', '8'], ok: 0 }],
      ['Die 5 kommen noch dazu: 50 + 5 = 55.', sprung(47, [3, 5])],
      ['Also: 47 + 8 = 55. Erst bis zum Zehner, dann weiter.', big(['47 + 3 = 50', '50 + 5 = 55'])]
    ],
    zeig: [
      ['Wir rechnen 68 + 7. Bis zum nächsten Zehner, der 70, fehlen 2.', strahl(60, 80, 5, 68, 70)],
      ['Wir zerlegen die 7 in 2 und 5. Die 2 brauchen wir bis zur 70.', teile(7, 2, 5)],
      ['Erster Sprung: 68 + 2 = 70.', sprung(68, [2])],
      ['Zweiter Sprung: Die 5 kommen dazu. 70 + 5 = 75.', sprung(68, [2, 5])],
      ['Also: 68 + 7 = 75.', big(['68 + 2 = 70', '70 + 5 = 75'])]
    ],
    anders: [
      ['68 + 7 mit Material: 68 sind 6 Zehner und 8 Einer.', st(6, 8)],
      ['Leg 7 Einer dazu. Jetzt liegen 15 Einer da.', st(6, 15)],
      ['10 Einer tauschst du gegen einen Zehner. 5 Einer bleiben.', st(7, 5)],
      ['7 Zehner und 5 Einer sind 75. Also: 68 + 7 = 75.', big('68 + 7 = 75')]
    ],
    gen: [
      // rechnen
      (s, r) => {
        const t = s === 1 ? z(r, 1, 3) : s === 2 ? z(r, 4, 8) : z(r, 1, 8), e = z(r, 2, 9), p = 10 - e, b = z(r, p + 1, 9), rest = b - p, a = 10 * t + e, zehn = 10 * (t + 1), c = a + b;
        if (s < 3 || r() < .5) return zahl(s === 3 ? `Wie viel ist ${b} + ${a}?` : `Wie viel ist ${a} + ${b}?`, c, '', s === 3 ? 'Du darfst tauschen. Fang mit der großen Zahl an. Geh dann erst bis zum Zehner.' : `Geh erst bis zur ${zehn}. Wie viele bleiben dann von der ${b} übrig?`, `${a} + ${p} = ${zehn}. Von der ${b} ${vb(rest, 'bleibt', 'bleiben')}. ${zehn} + ${rest} = ${c}.`, geruest(a, [p, rest], false, s < 3), {
          fallen: [[c - 10, 'stelle', `${e} + ${b} = ${e + b}. Das ist mehr als 10. Es kommt ein Zehner dazu.`], [zehn, 'schritt', `Du bist erst bei der ${zehn}. Wie viele fehlen noch von der ${b}?`], [zehn + b, 'schritt', `Bis zur ${zehn} hast du schon ${p} verbraucht. Wie viele bleiben von der ${b} übrig?`]],
          schritte: [[`Wie viele fehlen von ${a} bis ${zehn}?`, p], [`Wie viele bleiben von der ${b} übrig?`, rest], [`Rechne ${zehn} + ${rest}.`, c]] });
        return zahl(`Welche Zahl fehlt? ${a} + ▢ = ${c}`, b, '', `Geh in zwei Sprüngen: erst bis zur ${zehn}, dann bis zur ${c}.`, `Von ${a} bis ${zehn} ${vb(p, 'ist es', 'sind es')}. Von ${zehn} bis ${c} ${vb(rest, 'ist es', 'sind es')}. Zusammen sind das ${b}.`, geruest(a, [p, rest], true, false), {
          fallen: [[rest, 'schritt', `Das ist nur der Sprung von ${zehn} bis ${c}. Der Sprung bis zur ${zehn} fehlt noch.`], [p, 'schritt', `Das ist nur der Sprung bis zur ${zehn}. Der Sprung von ${zehn} bis ${c} fehlt noch.`], [c, 'begriff', `${c} ist das Ergebnis. Gesucht ist die Zahl, die dazukommt.`]],
          schritte: [[`Wie weit ist es von ${a} bis ${zehn}?`, p], [`Wie weit ist es von ${zehn} bis ${c}?`, rest], ['Wie weit ist es zusammen?', b]] });
      },
      // Der Weg über den Zehner
      (s, r) => {
        const t = s === 1 ? z(r, 1, 3) : z(r, 4, 8), e = z(r, 2, 9), p = 10 - e, b = z(r, Math.max(3, p + 1), 9), rest = b - p, a = 10 * t + e, zehn = 10 * (t + 1), c = a + b, weg = (x, y) => `${a} + ${x} + ${y}`;
        if (s < 3) return wahl(r, `${a} + ${b}: Welcher Weg geht erst bis zum Zehner?`, weg(p, rest), mische(r, [
          ...(rest >= 2 ? [[weg(p + 1, rest - 1), 'rechnen', `${a} + ${p + 1} = ${zehn + 1}. Das geht schon über den Zehner hinaus.`]] : []),
          ...(p >= 2 ? [[weg(p - 1, rest + 1), 'rechnen', `${a} + ${p - 1} = ${zehn - 1}. Das ist noch nicht der Zehner.`]] : []),
          ...(b > e && e !== p ? [[weg(e, b - e), 'begriff', `${e} sind die Einer von ${a}. Gesucht ist, was bis zur ${zehn} fehlt.`]] : [])]),
        `Wie viele fehlen von ${a} bis zur ${zehn}?`, `Bis zur ${zehn} ${vb(p, 'fehlt', 'fehlen')}. Die ${b} wird zu ${p} und ${rest}: ${a} + ${p} = ${zehn}, ${zehn} + ${rest} = ${c}.`, geruest(a, [p, rest]));
        return zahl(`${a} + ${b}: Der erste Sprung ist ${p}. Wie groß ist der zweite Sprung?`, rest, '', `Die ${b} wird zerlegt. Ein Teil ist ${p}. Wie groß ist der andere?`, `${b} = ${p} + ${rest}. Erst ${a} + ${p} = ${zehn}, dann ${zehn} + ${rest} = ${c}.`, teile(b, p, '?'), {
          fallen: [[b, 'schritt', `Von der ${b} ${vb(p, 'ist schon', 'sind schon')} verbraucht. Wie viele bleiben übrig?`], [c, 'begriff', `${c} ist das Ergebnis. Gefragt ist der zweite Sprung.`], [zehn, 'begriff', `${zehn} ist der Zehner dazwischen. Gefragt ist der zweite Sprung.`]] });
      },
      // Material, kleine Aufgabe, Fehler finden
      (s, r) => {
        const t = z(r, 2, 8), e = z(r, 2, 9), p = 10 - e, b = z(r, p + 1, 9), rest = b - p, a = 10 * t + e, zehn = 10 * (t + 1), c = a + b, k = e + b;
        if (s === 1) return zahl(`${t} Zehner und ${k} Einer liegen da. Welche Zahl ist das?`, c, '', '10 Einer kannst du gegen einen Zehner tauschen.', `10 von den ${k} Einern werden ein Zehner. Dann sind es ${t + 1} Zehner und ${k - 10} Einer: ${c}.`, st(t, k), {
          fallen: [[+`${t}${k}`, 'stelle', 'An die Einerstelle passen höchstens 9. Tausche 10 Einer gegen einen Zehner.'], [c - 10, 'stelle', 'Aus 10 Einern wird ein neuer Zehner. Zähle die Zehner noch einmal.']],
          schritte: [['Tausche 10 Einer gegen einen Zehner. Wie viele Zehner sind es dann?', t + 1], ['Wie viele Einer bleiben übrig?', k - 10], ['Wie heißt die Zahl?', c]] });
        if (s === 2) return wahl(r, `${e} + ${b} = ${k}. Wie viel ist dann ${a} + ${b}?`, `${c}`, [[`${c - 10}`, 'stelle', `In der ${k} steckt ein Zehner. Er kommt zu den ${t} Zehnern dazu.`], [`${k}`, 'schritt', `${k} ist nur die kleine Aufgabe. Die ${t} Zehner von ${a} kommen noch dazu.`]], `In der ${k} steckt ein ganzer Zehner. Wohin gehört er?`, `${e} + ${b} = ${k}. Das sind ein Zehner und ${k - 10} Einer. Mit den ${t} Zehnern von ${a}: ${c}.`, big([`${e} + ${b} = ${k}`, `${a} + ${b} = ▢`]));
        const fehler = [[c - 10, 'stelle', `${e} + ${b} = ${k}. Es kommt ein Zehner dazu. Rechne selbst nach.`], [zehn + b, 'schritt', `Bis zur ${zehn} ${vb(p, 'ist schon', 'sind schon')} verbraucht. Wie viele kommen dann noch dazu?`]], x = r() < .35 ? c : aus(r, fehler)[0];
        return stimmts(r, `${kind(r)} rechnet ${a} + ${b} = ${x}. Stimmt das?`, x, c, fehler, `Rechne selbst nach: erst bis zur ${zehn}, dann weiter.`, `${a} + ${p} = ${zehn}. Von der ${b} ${vb(rest, 'bleibt', 'bleiben')}. ${zehn} + ${rest} = ${c}.`, big(`${a} + ${b} = ${x}`));
      }
    ]
  });

  Fertig('plus100.unter', {
    merk: 'Erst zurück bis zum Zehner, dann weiter: 52 − 2 = 50, dann 50 − 5 = 45.',
    clip: [
      ['Emil hat 52 Karten. 7 verschenkt er.', big('52 − 7')],
      ['52 hat nur 2 Einer. 7 Einer wegnehmen geht so nicht.', st(5, 2)],
      ['Darum zwei Sprünge zurück. Erst die 2 Einer weg: 52 − 2 = 50.', sprung(52, [-2])],
      ['Von der 7 sind 2 weg. Wie viele müssen noch weg?', teile(7, 2, '?'), { frage: ['5', '9'], ok: 0 }],
      ['Die 5 gehen vom Zehner weg: 50 − 5 = 45.', sprung(52, [-2, -5])],
      ['Vorsicht: Nicht 7 − 2 rechnen. 55 wäre mehr als 52.', big(['52 − 7 = 45', 'nicht 55'])],
      ['Also: 52 − 7 = 45.', big(['52 − 2 = 50', '50 − 5 = 45'])]
    ],
    zeig: [
      ['Wir rechnen 84 − 6. Zurück bis zum Zehner, der 80, sind es 4.', strahl(70, 90, 5, 84, 80)],
      ['Wir zerlegen die 6 in 4 und 2. Die 4 gehen zuerst weg.', teile(6, 4, 2)],
      ['Erster Sprung zurück: 84 − 4 = 80.', sprung(84, [-4])],
      ['Zweiter Sprung: Die 2 gehen noch weg. 80 − 2 = 78.', sprung(84, [-4, -2])],
      ['Also: 84 − 6 = 78.', big(['84 − 4 = 80', '80 − 2 = 78'])]
    ],
    anders: [
      ['84 − 6 mit Material: 8 Zehner und 4 Einer. 6 Einer sollen weg.', st(8, 4)],
      ['4 Einer reichen nicht. Tausche einen Zehner gegen 10 Einer.', st(7, 14)],
      ['Von 14 Einern gehen 6 weg. 8 bleiben. Dazu 7 Zehner: Das ist 78.', st(7, 8)]
    ],
    gen: [
      // rechnen
      (s, r) => {
        const t = s === 1 ? z(r, 2, 4) : s === 2 ? z(r, 5, 9) : z(r, 2, 9), e = z(r, 1, 8), b = z(r, e + 1, 9), rest = b - e, a = 10 * t + e, zehn = 10 * t, c = a - b;
        if (s < 3) return zahl(`Wie viel ist ${a} − ${b}?`, c, '', `Geh erst zurück bis zur ${zehn}. Wie viele müssen dann noch weg?`, `${a} − ${e} = ${zehn}. Von der ${b} ${vb(rest, 'muss noch', 'müssen noch')} weg. ${zehn} − ${rest} = ${c}.`, geruest(a, [-e, -rest]), {
          fallen: [[zehn + rest, 'regel', `Du hast ${b} − ${e} gerechnet. Die Aufgabe heißt aber ${a} − ${b}: erst bis zur ${zehn}, dann weiter.`], [zehn, 'schritt', `Du bist erst bei der ${zehn}. Wie viele von der ${b} müssen noch weg?`], [zehn - b, 'schritt', `Bis zur ${zehn} ${vb(e, 'ist schon', 'sind schon')} weg. Wie viele von der ${b} müssen dann noch weg?`], [a + b, 'operation', 'Hier geht etwas weg. Du hast plus gerechnet.']],
          schritte: [[`Wie viele gehen von ${a} bis zur ${zehn} weg?`, e], [`Wie viele müssen von der ${b} noch weg?`, rest], [`Rechne ${zehn} − ${rest}.`, c]] });
        if (r() < .5) return zahl(`Welche Zahl fehlt? ${a} − ▢ = ${c}`, b, '', `Geh in zwei Sprüngen zurück: erst bis zur ${zehn}, dann bis zur ${c}.`, `Von ${a} bis ${zehn} ${vb(e, 'ist es', 'sind es')}. Von ${zehn} bis ${c} ${vb(rest, 'ist es', 'sind es')}. Zusammen sind das ${b}.`, geruest(a, [-e, -rest], true, false), {
          fallen: [[e, 'schritt', `Das ist nur der Sprung bis zur ${zehn}. Der Sprung von ${zehn} bis ${c} fehlt noch.`], [rest, 'schritt', `Das ist nur der Sprung von ${zehn} bis ${c}. Der Sprung bis zur ${zehn} fehlt noch.`], [c, 'begriff', `${c} ist das Ergebnis. Gesucht ist die Zahl, die weggeht.`]],
          schritte: [[`Wie weit ist es von ${a} zurück bis ${zehn}?`, e], [`Wie weit ist es von ${zehn} zurück bis ${c}?`, rest], ['Wie weit ist es zusammen?', b]] });
        return zahl(`Welche Zahl fehlt? ▢ − ${b} = ${c}`, a, '', 'Rechne zurück: Was weg war, kommt wieder dazu.', `Zurück geht es mit plus: ${c} + ${b} = ${a}. Und es stimmt: ${a} − ${b} = ${c}.`, big(`▢ − ${b} = ${c}`), {
          fallen: [...(c > b ? [[c - b, 'operation', `Die gesuchte Zahl ist größer als ${c}. Rechne ${c} + ${b}.`]] : []), [a - 10, 'stelle', 'Beim Zurückrechnen geht es über den Zehner. Es kommt ein Zehner dazu.']],
          schritte: [[`Wie viele fehlen von ${c} bis ${zehn}?`, 10 - c % 10], [`Wie viele bleiben von der ${b} übrig?`, b - (10 - c % 10)], [`Rechne ${zehn} + ${b - (10 - c % 10)}.`, a]] });
      },
      // Der Weg über den Zehner
      (s, r) => {
        const t = s === 1 ? z(r, 2, 4) : z(r, 5, 9), e = z(r, 1, 8), b = z(r, Math.max(3, e + 1), 9), rest = b - e, a = 10 * t + e, zehn = 10 * t, c = a - b, weg = (x, y) => `${a} − ${x} − ${y}`;
        if (s < 3) return wahl(r, `${a} − ${b}: Welcher Weg geht erst bis zum Zehner?`, weg(e, rest), mische(r, [
          ...(rest >= 2 ? [[weg(e + 1, rest - 1), 'rechnen', `${a} − ${e + 1} = ${zehn - 1}. Das geht schon unter den Zehner.`]] : []),
          ...(e >= 2 ? [[weg(e - 1, rest + 1), 'rechnen', `${a} − ${e - 1} = ${zehn + 1}. Das ist noch nicht der Zehner.`]] : []),
          ...(b > 10 - e && 10 - e !== e && 10 - e !== e + 1 ? [[weg(10 - e, b - 10 + e), 'begriff', `Bis zur ${zehn} gehen genau die Einer von ${a} weg.`]] : [])]),
        `Wie viele Einer hat die ${a}? So viele gehen zuerst weg.`, `Bis zur ${zehn} ${vb(e, 'geht', 'gehen')} weg. Die ${b} wird zu ${e} und ${rest}: ${a} − ${e} = ${zehn}, ${zehn} − ${rest} = ${c}.`, geruest(a, [-e, -rest]));
        return zahl(`${a} − ${b}: Erst ${vb(e, 'geht', 'gehen')} weg. Wie viele müssen dann noch weg?`, rest, '', `Die ${b} wird zerlegt. Ein Teil ist ${e}. Wie groß ist der andere?`, `${b} = ${e} + ${rest}. Erst ${a} − ${e} = ${zehn}, dann ${zehn} − ${rest} = ${c}.`, teile(b, e, '?'), {
          fallen: [[b, 'schritt', `Von der ${b} ${vb(e, 'ist schon', 'sind schon')} weg. Wie viele bleiben übrig?`], [c, 'begriff', `${c} ist das Ergebnis. Gefragt ist der zweite Schritt.`], [zehn, 'begriff', `${zehn} ist der Zehner dazwischen. Gefragt ist der zweite Schritt.`]] });
      },
      // Fehler finden, kleine Aufgabe
      (s, r) => {
        const t = s === 1 ? z(r, 2, 4) : z(r, 5, 9), e = z(r, 1, 8), b0 = z(r, e + 1, 9), b = b0 === 2 * e ? b0 + 1 : b0, rest = b - e, a = 10 * t + e, zehn = 10 * t, c = a - b;
        const dreher = [zehn + rest, 'regel', `Nicht ${b} − ${e} rechnen. Rechne erst ${a} − ${e} = ${zehn}. Dann muss der Rest von der ${b} weg.`];
        if (s < 3) { const fehler = [dreher, [zehn - b, 'schritt', `Bis zur ${zehn} ${vb(e, 'ist schon', 'sind schon')} weg. Wie viele müssen dann noch weg?`]], x = r() < .3 ? c : r() < .75 ? dreher[0] : zehn - b;
          return stimmts(r, `${kind(r)} rechnet ${a} − ${b} = ${x}. Stimmt das?`, x, c, fehler, `Rechne selbst nach: erst zurück bis zur ${zehn}, dann weiter.`, `${a} − ${e} = ${zehn}. Von der ${b} ${vb(rest, 'muss noch', 'müssen noch')} weg. ${zehn} − ${rest} = ${c}.`, big(`${a} − ${b} = ${x}`)); }
        return wahl(r, `${10 + e} − ${b} = ${10 + e - b}. Wie viel ist dann ${a} − ${b}?`, `${c}`, [[`${c + 10}`, 'stelle', `Ein Zehner wird angebrochen. Darum ist das Ergebnis kleiner als ${zehn}.`], [`${dreher[0]}`, 'regel', dreher[2]]], `Die kleine Aufgabe zeigt die Einer. Ein Zehner wird dabei angebrochen.`, `${10 + e} − ${b} = ${10 + e - b}. Ein Zehner wird angebrochen. Es bleiben ${t - 1} Zehner: ${a} − ${b} = ${c}.`, big([`${10 + e} − ${b} = ${10 + e - b}`, `${a} − ${b} = ▢`]));
      }
    ]
  });

  Fertig('plus100.zweistellig', {
    merk: 'Erst die Zehner, dann die Einer: 47 + 20 = 67, dann 67 + 5 = 72.',
    clip: [
      ['Sara hat 47 Sticker. Ali hat 25. Wie viele zusammen?', big('47 + 25')],
      ['25 sind 2 Zehner und 5 Einer. Wir nehmen erst die Zehner.', st(2, 5)],
      ['47 plus 2 Zehner: Aus 4 Zehnern werden 6. Die 7 Einer bleiben.', st(6, 7)],
      ['Das sind 67. Was fehlt jetzt noch von der 25?', big('47 + 20 = 67'), { frage: ['die 5 Einer', 'die 2 Zehner'], ok: 0 }],
      ['Die 5 Einer kommen dazu: 67 + 5 = 72.', sprung(47, [20, 5])],
      ['Also: 47 + 25 = 72. Erst die Zehner, dann die Einer.', big(['47 + 20 = 67', '67 + 5 = 72'])]
    ],
    zeig: [
      ['Wir rechnen 36 + 48. Die 48 zerlegen wir in 40 und 8.', teile(48, 40, 8)],
      ['Erst die Zehner: 36 + 40 = 76. Die 6 Einer bleiben stehen.', big('36 + [40] = 76')],
      ['Dann die Einer: 76 + 8. Bis zur 80 fehlen 4, dann kommen noch 4.', sprung(76, [4, 4])],
      ['76 + 8 = 84. Also: 36 + 48 = 84.', sprung(36, [40, 8])]
    ],
    anders: [
      ['Ein anderer Weg: Leg beide Zahlen mit Material. 36 und 48.', stellen(36, 48)],
      ['Schieb alles zusammen: Das sind 7 Zehner und 14 Einer.', st(7, 14)],
      ['10 Einer tauschst du gegen einen Zehner. Jetzt sind es 8 Zehner und 4 Einer.', st(8, 4)],
      ['Das ist 84. Beide Wege kommen zum selben Ergebnis.', big(['30 + 40 = 70', '6 + 8 = 14', '70 + 14 = 84'])]
    ],
    gen: [
      // in Schritten rechnen
      (s, r) => {
        if (s === 3 && r() < .5) { // Die Einer ergeben genau einen Zehner
          const ta = z(r, 1, 7), tb = z(r, 1, 8 - ta), ea = z(r, 1, 8), eb = 10 - ea, a = 10 * ta + ea, b = 10 * tb + eb, zb = 10 * tb, mid = a + zb, c = a + b;
          return zahl(`Wie viel ist ${a} + ${b}?`, c, '', `Zerlege die ${b} in ${zb} und ${eb}. Schau genau hin: Was ergeben die Einer zusammen?`, `${a} + ${zb} = ${mid}. Dann ${mid} + ${eb} = ${c}. Die Einer ${ea} und ${eb} ergeben genau einen Zehner.`, big([`${a} + ${zb} = ▢`, `▢ + ${eb} = ▢`]), {
            fallen: [[c - 10, 'stelle', `${ea} + ${eb} = 10. Das ist ein neuer Zehner.`], [+`${ta + tb}10`, 'stelle', `${ta + tb} Zehner und 10 Einer: Die 10 Einer werden ein Zehner.`], [mid, 'schritt', `Das war erst der Schritt mit den Zehnern. Die Einer von ${b} fehlen noch.`]],
            schritte: [[`Erst die Zehner: ${a} + ${zb}`, mid], [`Dann die Einer: ${mid} + ${eb}`, c]] });
        }
        const [ta, ea, tb, eb] = plusPaar(r, s === 2), a = 10 * ta + ea, b = 10 * tb + eb, zb = 10 * tb, mid = a + zb, c = a + b;
        if (s === 3) return zahl(`Welche Zahl fehlt? ${a} + ▢ = ${c}`, b, '', 'Geh erst in Zehnersprüngen, dann die Einer weiter.', `Von ${a} bis ${mid} sind es ${zb}. Von ${mid} bis ${c} sind es ${eb}. Zusammen sind das ${b}.`, sprung(a, [zb, eb], { bogen: ['+ ?', '+ ?'], punkte: [`${a}`, '?', `${c}`] }), {
          fallen: [[zb, 'schritt', `Das sind nur die Zehner. Von ${mid} bis ${c} fehlt auch noch etwas.`], [tb + eb, 'stelle', `Von ${a} bis ${mid} ${tb === 1 ? 'ist es ein Zehner' : `sind es ${tb} Zehner`}. Zehner und Einer darfst du nicht einfach zusammenzählen.`], [c, 'begriff', `${c} ist das Ergebnis. Gesucht ist die Zahl, die dazukommt.`]],
          schritte: [[`Wie weit ist es von ${a} bis ${mid}?`, zb], [`Wie weit ist es von ${mid} bis ${c}?`, eb], ['Wie weit ist es zusammen?', b]] });
        return zahl(`Wie viel ist ${a} + ${b}?`, c, '', `Zerlege die ${b} in ${zb} und ${eb}. Erst kommen die Zehner dazu.`, `${a} + ${zb} = ${mid}. Dann ${mid} + ${eb} = ${c}.`, big([`${a} + ${zb} = ▢`, `▢ + ${eb} = ▢`]), {
          fallen: s === 2
            ? [[c - 10, 'stelle', `${ea} + ${eb} = ${ea + eb}. Das gibt einen neuen Zehner.`], [+`${ta + tb}${ea + eb}`, 'stelle', `${ta + tb} Zehner und ${ea + eb} Einer: 10 Einer werden ein Zehner.`], [mid, 'schritt', `Das war erst der Schritt mit den Zehnern. Die Einer von ${b} fehlen noch.`]]
            : [[mid, 'schritt', `Das war erst der Schritt mit den Zehnern. Die Einer von ${b} fehlen noch.`], [a + tb + eb, 'stelle', `Die ${tb} in ${b} steht für ${tb === 1 ? 'einen' : tb} Zehner. Wie viel ist das?`], [10 * ea + ta + b, 'stelle', `Zahlendreher: ${a} hat ${ta === 1 ? 'einen' : ta} Zehner und ${ea === 1 ? 'einen' : ea} Einer.`]],
          schritte: [[`Erst die Zehner: ${a} + ${zb}`, mid], [`Dann die Einer: ${mid} + ${eb}`, c]] });
      },
      // Rechenweg
      (s, r) => {
        const [ta, ea, tb, eb] = plusPaar(r, s > 1), a = 10 * ta + ea, b = 10 * tb + eb, zb = 10 * tb, mid = a + zb, c = a + b;
        if (s === 1) return wahl(r, `Welcher Rechenweg passt zu ${a} + ${b}?`, `${a} + ${zb} + ${eb}`, [[`${a} + ${tb} + ${eb}`, 'stelle', `Die ${tb} in ${b} steht für ${tb === 1 ? 'einen' : tb} Zehner. Wie viel ist das?`], [`${10 * ta} + ${zb} + ${eb}`, 'schritt', `Da fehlen die ${ea} Einer von ${a}.`]], `Zerlege die ${b} in Zehner und Einer.`, `${b} sind ${zb} und ${eb}. Also ${a} + ${zb} = ${mid}, dann ${mid} + ${eb} = ${c}.`, teile(b, '?', '?'));
        if (s === 2) return wahl(r, `${a} + ${b}: Du hast schon ${a} + ${zb} = ${mid}. Was kommt jetzt?`, `${mid} + ${eb}`, [[`${mid} + ${b}`, 'schritt', `Die ${zb} sind schon dazu. Es fehlen nur noch die Einer von ${b}.`], [`${a} + ${eb}`, 'schritt', `Rechne mit dem Zwischenergebnis ${mid} weiter, nicht mit ${a}.`]], `Von der ${b} sind die Zehner schon dazu. Was fehlt noch?`, `Es fehlen noch die ${eb} Einer: ${mid} + ${eb} = ${c}.`, big([`${a} + ${zb} = ${mid}`, '▢ + ▢ = ▢']));
        const fehler = [[c - 10, 'stelle', `${ea} + ${eb} = ${ea + eb}. Das gibt einen neuen Zehner. Rechne selbst nach.`], [mid, 'schritt', `Das war erst der Schritt mit den Zehnern. Die Einer von ${b} fehlen noch.`]], x = r() < .3 ? c : r() < .75 ? c - 10 : mid;
        return stimmts(r, `${kind(r)} rechnet ${a} + ${b} = ${x}. Stimmt das?`, x, c, fehler, `Rechne selbst nach: erst ${a} + ${zb}, dann die ${eb} Einer.`, `${a} + ${zb} = ${mid}. Dann ${mid} + ${eb} = ${c}.`, big(`${a} + ${b} = ${x}`));
      },
      // Zehner dazu, Stellen zusammenfügen, Lücke
      (s, r) => {
        const [ta, ea, tb, eb] = plusPaar(r, s === 2, s === 2 ? 1 : 2), a = 10 * ta + ea, b = 10 * tb + eb, zb = 10 * tb, mid = a + zb, c = a + b;
        if (s === 1) return zahl(`Wie viel ist ${a} + ${zb}?`, mid, '', `${zb} sind ${tb} Zehner. Kommen sie zu den Zehnern oder zu den Einern?`, `${ta} Zehner + ${tb} Zehner = ${ta + tb} Zehner. Die ${ea} Einer bleiben: ${mid}.`, st(ta, ea), {
          fallen: [[a + tb, 'stelle', `${zb} sind ${tb} Zehner. Sie kommen zu den ${ta} Zehnern, nicht zu den Einern.`], [10 * (ta + tb), 'schritt', `Die Einer von ${a} bleiben dabei.`]],
          schritte: [[`Wie viel ist ${ta} + ${tb}?`, ta + tb], [`Die ${ea} Einer bleiben. Wie heißt die Zahl?`, mid]] });
        if (s === 2) return zahl(`${10 * ta} + ${zb} = ${10 * (ta + tb)} und ${ea} + ${eb} = ${ea + eb}. Wie viel ist ${a} + ${b}?`, c, '', `Füge beide Teile zusammen: ${10 * (ta + tb)} + ${ea + eb}.`, `Zehner und Einer einzeln: ${10 * (ta + tb)} + ${ea + eb} = ${c}.`, stellen(a, b), {
          fallen: [[+`${ta + tb}${ea + eb}`, 'stelle', `${ea + eb} Einer passen nicht an die Einerstelle. 10 davon werden ein Zehner.`], [c - 10, 'stelle', `In der ${ea + eb} steckt ein Zehner. Er kommt zu den ${ta + tb} Zehnern dazu.`]],
          schritte: [[`Rechne ${10 * (ta + tb)} + ${ea + eb}.`, c]] });
        return zahl(`Welche Zahl fehlt? ${a} + ▢ = ${mid}`, zb, '', 'Die Einer sind gleich geblieben. Schau auf die Zehner.', `Aus ${ta} Zehnern werden ${ta + tb}. Es kommen ${tb} Zehner dazu. Das sind ${zb}.`, big(`${a} + ▢ = ${mid}`), {
          fallen: [[tb, 'stelle', `Es kommen ${tb} Zehner dazu. Wie viel ist das?`], [mid, 'begriff', `${mid} ist das Ergebnis. Gesucht ist die Zahl, die dazukommt.`]] });
      }
    ]
  });

  Fertig('plus100.abziehen', {
    merk: 'Erst die Zehner weg, dann die Einer: 72 − 20 = 52, dann 52 − 5 = 47.',
    clip: [
      ['Im Zug sitzen 72 Kinder. 25 steigen aus.', big('72 − 25')],
      ['25 sind 2 Zehner und 5 Einer. Erst gehen die Zehner weg.', st(2, 5)],
      ['72 minus 2 Zehner: Aus 7 Zehnern werden 5. Das sind 52.', st(5, 2)],
      ['Jetzt müssen noch 5 Einer weg. 52 hat aber nur 2. Was nun?', big('52 − 5'), { frage: ['erst bis zur 50', '5 − 2 rechnen'], ok: 0 }],
      ['Erst 2 weg bis zur 50. Dann noch 3 weg: 47.', sprung(52, [-2, -3])],
      ['Vorsicht: Nie 5 − 2 rechnen. Die 5 gehen von der 52 weg.', big(['52 − 5', 'nicht 5 − 2'])],
      ['Also: 72 − 25 = 47.', sprung(72, [-20, -5])]
    ],
    zeig: [
      ['Wir rechnen 63 − 28. Die 28 zerlegen wir in 20 und 8.', teile(28, 20, 8)],
      ['Erst die Zehner weg: 63 − 20 = 43. Die 3 Einer bleiben stehen.', big('63 − [20] = 43')],
      ['Dann die Einer: 43 − 8. Erst 3 weg bis zur 40, dann noch 5.', sprung(43, [-3, -5])],
      ['43 − 8 = 35. Also: 63 − 28 = 35.', sprung(63, [-20, -8])]
    ],
    anders: [
      ['Leg 63 mit Material: 6 Zehner und 3 Einer. 28 sollen weg.', st(6, 3)],
      ['Erst 2 Zehner weg. Es bleiben 4 Zehner und 3 Einer.', st(4, 3)],
      ['8 Einer weg geht nicht. Tausche einen Zehner gegen 10 Einer.', st(3, 13)],
      ['Von 13 Einern gehen 8 weg. Es bleiben 3 Zehner und 5 Einer: 35.', st(3, 5)]
    ],
    gen: [
      // in Schritten rechnen
      (s, r) => {
        const luecke = s === 3 && r() < .4, [ta, ea, tb, eb] = minusPaar(r, s > 1 && !luecke, s === 3), a = 10 * ta + ea, b = 10 * tb + eb, zb = 10 * tb, mid = a - zb, c = a - b;
        if (luecke) return zahl(`Welche Zahl fehlt? ${a} − ▢ = ${c}`, b, '', 'Geh erst in Zehnersprüngen zurück, dann die Einer.', `Von ${a} zurück bis ${mid} sind es ${zb}. Von ${mid} bis ${c} sind es ${eb}. Zusammen sind das ${b}.`, sprung(a, [-zb, -eb], { bogen: ['− ?', '− ?'], punkte: [`${a}`, '?', `${c}`] }), {
          fallen: [[zb, 'schritt', `Das sind nur die Zehner. Von ${mid} bis ${c} geht auch noch etwas weg.`], [tb + eb, 'stelle', `Von ${a} bis ${mid} ${tb === 1 ? 'ist es ein Zehner' : `sind es ${tb} Zehner`}. Zehner und Einer darfst du nicht einfach zusammenzählen.`], [c, 'begriff', `${c} ist das Ergebnis. Gesucht ist die Zahl, die weggeht.`]],
          schritte: [[`Wie weit ist es von ${a} zurück bis ${mid}?`, zb], [`Wie weit ist es von ${mid} zurück bis ${c}?`, eb], ['Wie weit ist es zusammen?', b]] });
        return zahl(`Wie viel ist ${a} − ${b}?`, c, '', `Zerlege die ${b} in ${zb} und ${eb}. Erst gehen die Zehner weg.`, `${a} − ${zb} = ${mid}. Dann ${mid} − ${eb} = ${c}.`, big([`${a} − ${zb} = ▢`, `▢ − ${eb} = ▢`]), {
          fallen: s > 1
            ? [[10 * (ta - tb) + eb - ea, 'regel', ea ? `Du hast ${eb} − ${ea} gerechnet. Die ${eb} Einer müssen aber von der ${mid} weg.` : `Die ${eb} Einer gehen von der ${mid} weg. Das Ergebnis ist kleiner als ${mid}.`], [mid, 'schritt', `Das war erst der Schritt mit den Zehnern. Die Einer von ${b} müssen noch weg.`], [c + 10, 'stelle', `${mid} − ${eb} geht unter den Zehner. Dabei wird ein Zehner angebrochen.`]]
            : [[mid, 'schritt', `Das war erst der Schritt mit den Zehnern. Die Einer von ${b} müssen noch weg.`], [mid + eb, 'operation', `Die ${eb} Einer gehen auch weg. Du hast sie dazugezählt.`], [a - tb - eb, 'stelle', `Die ${tb} in ${b} steht für ${tb === 1 ? 'einen' : tb} Zehner. Wie viel ist das?`]],
          schritte: [[`Erst die Zehner weg: ${a} − ${zb}`, mid], [`Dann die Einer weg: ${mid} − ${eb}`, c]] });
      },
      // Rechenweg
      (s, r) => {
        const [ta, ea, tb, eb] = minusPaar(r, s > 1), a = 10 * ta + ea, b = 10 * tb + eb, zb = 10 * tb, mid = a - zb, c = a - b;
        if (s === 1) return wahl(r, `Welcher Rechenweg passt zu ${a} − ${b}?`, `${a} − ${zb} − ${eb}`, [[`${a} − ${tb} − ${eb}`, 'stelle', `Die ${tb} in ${b} steht für ${tb === 1 ? 'einen' : tb} Zehner. Wie viel ist das?`], [`${a} − ${zb} + ${eb}`, 'operation', `Auch die ${eb} Einer gehen weg. Beide Schritte sind minus.`]], `Zerlege die ${b} in Zehner und Einer. Beides geht weg.`, `${b} sind ${zb} und ${eb}. Also ${a} − ${zb} = ${mid}, dann ${mid} − ${eb} = ${c}.`, teile(b, '?', '?'));
        if (s === 2) return wahl(r, `${a} − ${b}: Du hast schon ${a} − ${zb} = ${mid}. Was kommt jetzt?`, `${mid} − ${eb}`, [[`${mid} − ${b}`, 'schritt', `Die ${zb} sind schon weg. Es müssen nur noch die Einer von ${b} weg.`], [`${mid} + ${eb}`, 'operation', `Auch die ${eb} Einer gehen weg. Das ist minus.`]], `Von der ${b} sind die Zehner schon weg. Was fehlt noch?`, `Es müssen noch die ${eb} Einer weg: ${mid} − ${eb} = ${c}.`, big([`${a} − ${zb} = ${mid}`, '▢ − ▢ = ▢']));
        const fehler = [[10 * (ta - tb) + eb - ea, 'regel', `Da wurde ${eb} − ${ea} gerechnet. Rechne erst ${a} − ${zb}. Dann müssen die Einer von ${b} weg.`], [mid, 'schritt', `Das war erst der Schritt mit den Zehnern. Die Einer von ${b} müssen noch weg.`]], x = r() < .3 ? c : r() < .8 ? fehler[0][0] : mid;
        return stimmts(r, `${kind(r)} rechnet ${a} − ${b} = ${x}. Stimmt das?`, x, c, fehler, `Rechne selbst nach: erst ${a} − ${zb}, dann die ${eb} Einer weg.`, `${a} − ${zb} = ${mid}. Dann ${mid} − ${eb} = ${c}.`, big(`${a} − ${b} = ${x}`));
      },
      // Zehner weg, Zehner tauschen, Lücke
      (s, r) => {
        const [ta, ea, tb, eb] = minusPaar(r, s === 2, false, s === 2 ? 1 : 2), a = 10 * ta + ea, zb = 10 * tb, mid = a - zb;
        if (s === 1) return zahl(`Wie viel ist ${a} − ${zb}?`, mid, '', `${zb} sind ${tb} Zehner. Gehen sie von den Zehnern oder von den Einern weg?`, `${ta} Zehner − ${tb} Zehner = ${ta - tb} Zehner. Die ${ea} Einer bleiben: ${mid}.`, st(ta, ea), {
          fallen: [...(ea >= tb ? [[a - tb, 'stelle', `${zb} sind ${tb} Zehner. Sie gehen von den ${ta} Zehnern weg, nicht von den Einern.`]] : []), [10 * (ta - tb), 'schritt', `Die Einer von ${a} bleiben dabei.`], [a + zb, 'operation', 'Hier geht etwas weg. Du hast plus gerechnet.']],
          schritte: [[`Wie viel ist ${ta} − ${tb}?`, ta - tb], [`Die ${ea} Einer bleiben. Wie heißt die Zahl?`, mid]] });
        if (s === 2) return zahl(`${a} sind ${ta} Zehner und ${ea} Einer. Du tauschst einen Zehner gegen Einer. Wie viele Einer sind es dann?`, 10 + ea, 'Einer', 'Ein Zehner sind 10 Einer. Die Einer von vorher bleiben liegen.', `10 Einer kommen zu den ${ea} Einern. Das sind ${10 + ea} Einer und ${ta - 1} Zehner. Es bleibt die Zahl ${a}.`, st(ta, ea), {
          fallen: [[10, 'schritt', 'Die Einer von vorher bleiben liegen. 10 kommen dazu.'], [ea + 1, 'begriff', 'Ein Zehner sind 10 Einer, nicht einer.'], [a, 'begriff', `${a} ist die ganze Zahl. Gefragt sind nur die Einer nach dem Tauschen.`]] });
        return zahl(`Welche Zahl fehlt? ${a} − ▢ = ${mid}`, zb, '', 'Die Einer sind gleich geblieben. Schau auf die Zehner.', `Erst sind es ${ta} Zehner, dann nur noch ${ta - tb}. Es gehen ${tb} Zehner weg. Das sind ${zb}.`, big(`${a} − ▢ = ${mid}`), {
          fallen: [[tb, 'stelle', `Es gehen ${tb} Zehner weg. Wie viel ist das?`], [mid, 'begriff', `${mid} ist das Ergebnis. Gesucht ist die Zahl, die weggeht.`]] });
      }
    ]
  });

  // ==================== Lektion 3: Geschickt rechnen ====================
  Fertig('plus100.geschickt', {
    merk: 'Schau erst auf die Zahlen: 26 + 49 rechnest du als 26 + 50 und nimmst 1 wieder weg.',
    clip: [
      ['Ali rechnet 26 + 49. Dafür kennt er einen Trick.', big('26 + 49')],
      ['Die 49 liegt direkt neben der 50. Mit 50 rechnet es sich bequemer.', strahl(45, 55, 1, 49, 50)],
      ['Er rechnet erst 26 + 50 = 76.', big(['26 + 49', '26 + [50] = 76'])],
      ['Das war 1 zu viel. Was muss Ali jetzt tun?', big('50 = 49 + [1]'), { frage: ['1 wieder wegnehmen', '1 noch dazutun'], ok: 0 }],
      ['76 − 1 = 75. Also: 26 + 49 = 75.', sprung(26, [50, -1])],
      ['Noch ein Trick: tauschen. 5 + 38 ist dasselbe wie 38 + 5.', big(['5 + 38', '38 + 5 = 43'])],
      ['Schau dir die Zahlen immer erst an. Dann wähle deinen Weg.', big(['erst schauen', 'dann rechnen'])]
    ],
    zeig: [
      ['Wir rechnen 56 − 19. Die 19 liegt direkt neben der 20.', strahl(15, 25, 1, 19, 20)],
      ['Wir nehmen 20 weg statt 19: 56 − 20 = 36.', sprung(56, [-20])],
      ['Das war 1 zu viel weg. Die 1 legen wir wieder dazu: 36 + 1 = 37.', sprung(56, [-20, 1])],
      ['Also: 56 − 19 = 37.', big(['56 − 20 = 36', '36 + 1 = 37'])]
    ],
    anders: [
      ['Auf der Hundertertafel: Plus 10 geht ein Feld nach unten. Von 26 zur 36.', { k: 'tafel', von: 21, bis: 40, mark: [26], mark2: [36] }],
      ['Plus 9 ist fast plus 10: ein Feld nach unten, ein Feld zurück.', { k: 'tafel', von: 21, bis: 40, mark: [26, 35], mark2: [36] }],
      ['Du landest bei 35. Gerechnet: 26 + 10 = 36, dann 36 − 1 = 35.', big(['26 + 10 = 36', '36 − 1 = 35'])]
    ],
    gen: [
      // Hilfsaufgabe mit dem Nachbarzehner
      (s, r) => {
        if (s === 3) {
          const b = 10 * z(r, 0, 3) + 9, nb = b + 1, a0 = z(r, nb + 2, 98), a = a0 % 10 === 9 ? a0 - 1 : a0, c = a - b;
          return zahl(`Rechne geschickt: ${a} − ${b}`, c, '', `Die ${b} liegt neben der ${nb}. Nimm erst ${nb} weg.`, `${a} − ${nb} = ${a - nb}. Das war 1 zu viel weg. ${a - nb} + 1 = ${c}.`, big(`${a} − ${b}`), {
            fallen: [[a - nb, 'schritt', `Du hast ${nb} weggenommen. Das war 1 zu viel. Leg die 1 wieder dazu.`], [a - nb - 1, 'regel', `${nb} wegnehmen war 1 zu viel. Die 1 kommt wieder dazu, nicht noch weg.`]],
            schritte: [[`Rechne erst ${a} − ${nb}.`, a - nb], [`Das war 1 zu viel weg. Rechne ${a - nb} + 1.`, c]] });
        }
        const b = s === 1 ? 9 : 10 * z(r, 1, 4) + 9, nb = b + 1, a0 = z(r, 11, 98 - nb), a = a0 % 10 > 1 ? a0 : a0 + 2 - a0 % 10, c = a + b;
        return zahl(`Rechne geschickt: ${a} + ${b}`, c, '', `Die ${b} liegt neben der ${nb}. Rechne erst plus ${nb}.`, `${a} + ${nb} = ${a + nb}. Das war 1 zu viel. ${a + nb} − 1 = ${c}.`, big(s === 1 ? [`${a} + ${b}`, `${a} + ${nb} − 1 = ▢`] : `${a} + ${b}`), {
          fallen: [[a + nb, 'schritt', `Du hast ${nb} dazugezählt. Das war 1 zu viel. Nimm die 1 wieder weg.`], [a + nb + 1, 'regel', `Plus ${nb} war 1 zu viel. Die 1 muss wieder weg, nicht noch dazu.`]],
          schritte: [[`Rechne erst ${a} + ${nb}.`, a + nb], [`Das war 1 zu viel. Rechne ${a + nb} − 1.`, c]] });
      },
      // Welcher Weg passt?
      (s, r) => {
        if (s === 3) { // tauschen
          const ta = z(r, 2, 8), ea = aus(r, [1, 2, 3, 4, 5, 6, 7, 8, 9].filter(v => v !== ta)), a = 10 * ta + ea, e = z(r, 2, 9), dreh = 10 * ea + ta;
          return wahl(r, `Welche Aufgabe hat dasselbe Ergebnis wie ${e} + ${a}?`, `${a} + ${e}`, [[`${a} − ${e}`, 'operation', 'Beim Tauschen bleibt es plus. Nur die Reihenfolge ändert sich.'], [`${dreh} + ${e}`, 'stelle', `Zahlendreher: Aus ${a} darf nicht ${dreh} werden.`]], 'Bei plus darfst du die Zahlen tauschen.', `${e} + ${a} und ${a} + ${e} sind Tauschaufgaben. Beide ergeben ${a + e}.`, big(`${e} + ${a}`));
        }
        const b = 10 * z(r, 1, 3) + 9, nb = b + 1;
        if (s === 1) { const a0 = z(r, 12, 98 - nb), a = a0 % 10 > 1 ? a0 : a0 + 2 - a0 % 10; return wahl(r, `Welcher Weg passt gut zu ${a} + ${b}?`, `${a} + ${nb} − 1`, [[`${a} + ${nb} + 1`, 'regel', `Mit ${nb} hast du 1 zu viel dazugezählt. Die 1 muss wieder weg.`], [`${a} + ${nb - 10} − 1`, 'begriff', `Welcher Zehner liegt direkt neben der ${b}? Es ist nicht die ${nb - 10}.`]], `Welcher Zehner liegt direkt neben der ${b}?`, `Die ${b} liegt neben der ${nb}. ${a} + ${nb} = ${a + nb}, dann 1 weg: ${a + b}.`, big(`${a} + ${b}`)); }
        const a0 = z(r, nb + 3, 98), a = a0 % 10 === 9 ? a0 - 1 : a0;
        return wahl(r, `Welcher Weg passt gut zu ${a} − ${b}?`, `${a} − ${nb} + 1`, [[`${a} − ${nb} − 1`, 'regel', `Mit ${nb} hast du 1 zu viel weggenommen. Die 1 kommt wieder dazu.`], [`${a} − ${nb - 10} + 1`, 'begriff', `Welcher Zehner liegt direkt neben der ${b}? Es ist nicht die ${nb - 10}.`]], `Welcher Zehner liegt direkt neben der ${b}?`, `Die ${b} liegt neben der ${nb}. ${a} − ${nb} = ${a - nb}, dann 1 dazu: ${a - b}.`, big(`${a} − ${b}`));
      },
      // Tauschen, Fehler beim Nachbarzehner finden, Nachbarzehner vorn
      (s, r) => {
        if (s === 1) { const t = z(r, 2, 8), ea = z(r, 1, 6), e = z(r, 2, 9 - ea), a = 10 * t + ea, c = a + e;
          return zahl(`Rechne geschickt: ${e} + ${a}`, c, '', 'Du darfst tauschen. Fang mit der großen Zahl an.', `${e} + ${a} ist dasselbe wie ${a} + ${e}. ${ea} + ${e} = ${ea + e}, die ${t} Zehner bleiben: ${c}.`, big([`${e} + ${a}`, `${a} + ${e}`]), {
            fallen: [...(e + t <= 9 ? [[a + 10 * e, 'stelle', `Die ${e} sind Einer. Tausche: ${a} + ${e}.`]] : []), [ea + e, 'schritt', `Das sind nur die Einer. Die ${t} Zehner bleiben stehen.`]] }); }
        const b = 10 * z(r, 1, s === 2 ? 4 : 3) + 9, nb = b + 1;
        if (s === 2) { const a0 = z(r, 12, 98 - nb), a = a0 % 10 ? a0 : a0 + 1, c = a + b, fehler = [[a + nb, 'schritt', `Plus ${nb} war 1 zu viel. Die 1 muss wieder weg.`], [a + nb + 1, 'regel', `Plus ${nb} war 1 zu viel. Die 1 muss weg, nicht noch dazu.`]], x = r() < .35 ? c : aus(r, fehler)[0];
          return stimmts(r, `${kind(r)} rechnet ${a} + ${b} = ${x}. Stimmt das?`, x, c, fehler, `Die ${b} liegt neben der ${nb}. Rechne selbst nach: erst plus ${nb}.`, `${a} + ${nb} = ${a + nb}. Das war 1 zu viel. ${a + nb} − 1 = ${c}.`, big(`${a} + ${b} = ${x}`)); }
        if (r() < .5) { const a0 = z(r, nb + 3, 98), a = a0 % 10 === 9 ? a0 - 1 : a0, c = a - b, fehler = [[a - nb, 'schritt', `${nb} wegnehmen war 1 zu viel. Die 1 kommt wieder dazu.`], [a - nb - 1, 'regel', `${nb} wegnehmen war 1 zu viel. Die 1 kommt dazu, nicht noch weg.`]], x = r() < .35 ? c : aus(r, fehler)[0];
          return stimmts(r, `${kind(r)} rechnet ${a} − ${b} = ${x}. Stimmt das?`, x, c, fehler, `Die ${b} liegt neben der ${nb}. Rechne selbst nach: erst ${nb} weg.`, `${a} − ${nb} = ${a - nb}. Das war 1 zu viel weg. ${a - nb} + 1 = ${c}.`, big(`${a} − ${b} = ${x}`)); }
        const a0 = z(r, 12, 98 - nb), a = a0 % 10 > 1 ? a0 : a0 + 2 - a0 % 10, c = a + b;
        return zahl(`Rechne geschickt: ${b} + ${a}`, c, '', `Hier steht die ${b} vorn. Der Trick geht auch so: Rechne erst ${nb} + ${a}.`, `${nb} + ${a} = ${a + nb}. Das war 1 zu viel. ${a + nb} − 1 = ${c}.`, big(`${b} + ${a}`), {
          fallen: [[a + nb, 'schritt', `Du hast mit ${nb} gerechnet. Das war 1 zu viel. Nimm die 1 wieder weg.`], [a + nb + 1, 'regel', `${nb} statt ${b} war 1 zu viel. Die 1 muss wieder weg, nicht noch dazu.`]],
          schritte: [[`Rechne erst ${nb} + ${a}.`, a + nb], [`Das war 1 zu viel. Rechne ${a + nb} − 1.`, c]] });
      }
    ]
  });

  Fertig('plus100.probe', {
    merk: 'Überschlag: Passt das ungefähr? Probe: Rechne mit der Umkehraufgabe zurück zum Anfang.',
    clip: [
      ['Noah rechnet 72 − 31 = 41. Stimmt das?', big('72 − 31 = 41')],
      ['Erst grob: 72 liegt nah bei 70. 31 liegt nah bei 30.', strahl(20, 80, 10, 31, 72)],
      ['70 − 30 = 40. Die 41 liegt nah dran. Das heißt Überschlag.', big(['ungefähr 40', 'genau 41'])],
      ['Jetzt genau: Die 31 kommen wieder dazu. Das ist die Umkehraufgabe.', big(['72 − 31 = 41', '41 + 31 = ▢'])],
      ['41 + 30 = 71, dann 71 + 1. Wo landet Noah?', sprung(41, [30, 1], { frage: true }), { frage: ['bei 72', 'bei 62'], ok: 0 }],
      ['Wieder bei 72, am Anfang! Die Rechnung stimmt. Das heißt Probe.', teile(72, 41, 31)]
    ],
    zeig: [
      ['Mia rechnet 54 + 28 = 82. Wir prüfen mit der Umkehraufgabe.', big('54 + 28 = 82')],
      ['Aus plus wird minus. Wir nehmen die 28 wieder weg: 82 − 28.', teile(82, 54, 28)],
      ['Erst die Zehner: 82 − 20 = 62. Dann die Einer: 62 − 8 = 54.', sprung(82, [-20, -8])],
      ['Wir landen bei 54. Das ist die Startzahl. Mias Rechnung stimmt.', big(['54 + 28 = 82', '82 − 28 = 54'])]
    ],
    anders: [
      ['Ein anderer Weg zum Prüfen ist der Überschlag. Das ist eine grobe Rechnung.', big('54 + 28 = 82')],
      ['54 liegt nah bei 50. 28 liegt nah bei 30.', strahl(20, 60, 10, 28, 54)],
      ['50 + 30 = 80. Das Ergebnis muss also nah bei 80 liegen.', big('50 + 30 = 80')],
      ['82 passt gut dazu. Bei 62 oder 92 wüsstest du: Da stimmt etwas nicht.', big(['ungefähr 80', 'genau 82'])]
    ],
    gen: [
      // Umkehraufgabe finden und deuten
      (s, r) => {
        const b = z(r, 12, 44), k = z(r, b + 1, 99 - b), a = b + k, name = kind(r);
        if (s === 1) return wahl(r, `Mit welcher Aufgabe prüfst du ${a} − ${b} = ${k}?`, `${k} + ${b}`, [[`${a} + ${b}`, 'regel', `Die Probe startet beim Ergebnis ${k} und rechnet zurück zur ${a}.`], [`${k} − ${b}`, 'operation', 'Bei der Umkehraufgabe wird aus minus plus.']], 'Die Probe macht rückgängig, was die Aufgabe getan hat.', `${b} gingen weg. Zur Probe kommen sie wieder dazu: ${k} + ${b} = ${a}.`, big(`${a} − ${b} = ${k}`));
        if (s === 2) return wahl(r, `Welche Umkehraufgabe passt zu ${k} + ${b} = ${a}?`, `${a} − ${b}`, [[`${b} + ${k}`, 'begriff', 'Das ist die Tauschaufgabe. Die Umkehraufgabe rechnet mit minus zurück.'], [`${k} − ${b}`, 'regel', `Die Umkehraufgabe startet beim Ergebnis ${a}.`]], 'Die Umkehraufgabe macht rückgängig, was die Aufgabe getan hat.', `${b} kamen dazu. Zur Probe gehen sie wieder weg: ${a} − ${b} = ${k}.`, big(`${k} + ${b} = ${a}`));
        const [ta, ea, tb, eb] = minusPaar(r, true), A = 10 * ta + ea, B = 10 * tb + eb, c = A - B, f = 10 * (ta - tb) + eb - ea, x = r() < .45 || f + B > 99 ? c : f, p = x + B;
        return wahl(r, `${name} rechnet ${A} − ${B} = ${x}. Die Probe ergibt ${x} + ${B} = ${p}. Was heißt das?`, x === c ? 'Die Rechnung stimmt' : 'Die Rechnung stimmt nicht', [x === c ? ['Die Rechnung stimmt nicht', 'regel', `Die Probe landet wieder bei ${A}. Also stimmt die Rechnung.`] : ['Die Rechnung stimmt', 'regel', `Die Probe muss bei ${A} landen. Sie landet aber bei ${p}.`]], `Vergleiche das Ergebnis der Probe mit der ersten Zahl ${A}.`, x === c ? `Die Probe landet wieder bei ${A}, der Startzahl. Also stimmt ${A} − ${B} = ${c}.` : `Die Probe landet bei ${p}, nicht bei ${A}. Richtig ist ${A} − ${B} = ${c}.`, big([`${A} − ${B} = ${x}`, `${x} + ${B} = ${p}`]));
      },
      // mit der Umkehraufgabe rechnen
      (s, r) => {
        if (s < 3) {
          const b = z(r, 12, 45), k = z(r, 11, 99 - b), a = b + k;
          return s === 1
            ? zahl(`${k} + ${b} = ${a}. Wie viel ist dann ${a} − ${b}?`, k, '', 'Du musst nicht neu rechnen. Die Umkehraufgabe führt zurück zum Anfang.', `${b} kamen dazu. Gehen sie wieder weg, bist du zurück bei ${k}.`, teile(a, k, b), { fallen: [[b, 'begriff', `${b} geht weg. Übrig bleibt die andere Zahl aus der Plus-Aufgabe.`], [a, 'begriff', `${a} ist die Startzahl der Umkehraufgabe. Gesucht ist, was übrig bleibt.`], [a + b, 'operation', 'Die Umkehraufgabe von plus ist minus.']] })
            : zahl(`${a} − ${b} = ${k}. Wie viel ist dann ${k} + ${b}?`, a, '', 'Du musst nicht neu rechnen. Die Umkehraufgabe führt zurück zum Anfang.', `${b} gingen weg. Kommen sie wieder dazu, bist du zurück bei ${a}.`, teile(a, k, b), { fallen: [[b, 'begriff', `${b} kommt wieder dazu. Du landest wieder bei der Startzahl.`], ...(k > b ? [[k - b, 'operation', 'Die Umkehraufgabe von minus ist plus.']] : []), [k, 'begriff', `${k} ist das Ergebnis der ersten Aufgabe. Die Probe führt zurück zur Startzahl.`]] });
        }
        const [ta, ea, tb, eb] = minusPaar(r, true), a = 10 * ta + ea, b = 10 * tb + eb, c = a - b, f = 10 * (ta - tb) + eb - ea, x = r() < .5 || f + b > 99 ? c : f, p = x + b, mid = x + 10 * tb;
        return zahl(`${kind(r)} rechnet ${a} − ${b} = ${x}. Rechne die Probe: ${x} + ${b}`, p, '', 'Erst die Zehner dazu, dann die Einer. Vergleiche danach mit der ersten Zahl.', `${x} + ${b} = ${p}. ${x === c ? `Das ist wieder ${a}. Die Rechnung stimmt.` : `Das ist nicht ${a}. Also war die Rechnung falsch. Richtig ist ${c}.`}`, big([`${a} − ${b} = ${x}`, `${x} + ${b} = ▢`]), {
          fallen: [...(x !== c ? [[a, 'regel', `Rechne die Probe wirklich aus. ${x} + ${b} ergibt nicht ${a}.`]] : []), ...(x % 10 + eb >= 10 ? [[p - 10, 'stelle', `${x % 10} + ${eb} = ${x % 10 + eb}. Das gibt einen neuen Zehner.`]] : []), [mid, 'schritt', `Das war erst der Schritt mit den Zehnern. Die Einer von ${b} fehlen noch.`]],
          schritte: [[`Erst die Zehner: ${x} + ${10 * tb}`, mid], [`Dann die Einer: ${mid} + ${eb}`, p]] });
      },
      // Überschlag
      (s, r) => {
        const E = [1, 2, 3, 7, 8, 9], zahlNah = (lo, hi) => 10 * z(r, lo, hi) + aus(r, E), rund = n => Math.round(n / 10) * 10, ab = n => Math.floor(n / 10) * 10;
        if (s === 2) {
          let a, b; do { a = zahlNah(4, 9); b = zahlNah(1, 5); } while (rund(a) - rund(b) < 20 || rund(a) > 100 || a - b === rund(a) - rund(b));
          const ra = rund(a), rb = rund(b), hoch = a % 10 >= 7 ? a : b;
          return zahl(`Überschlage: ${a} − ${b}. Rechne mit den Zehnern in der Nähe.`, ra - rb, '', `Welcher Zehner liegt nah bei ${a}? Welcher liegt nah bei ${b}?`, `${a} liegt nah bei ${ra}. ${b} liegt nah bei ${rb}. ${ra} − ${rb} = ${ra - rb}.`, big([`${a} − ${b}`, 'ungefähr ▢ − ▢']), {
            fallen: [[a - b, 'begriff', 'Das ist genau gerechnet. Nimm für jede Zahl erst den Zehner in der Nähe.'], ...(hoch % 10 >= 7 ? [[ab(a) - ab(b), 'regel', `Nimm den Zehner, der am nächsten liegt: ${hoch} liegt näher an ${rund(hoch)} als an ${ab(hoch)}.`]] : [])],
            schritte: [[`Welcher Zehner liegt nah bei ${a}?`, ra], [`Welcher Zehner liegt nah bei ${b}?`, rb], [`Rechne ${ra} − ${rb}.`, ra - rb]] });
        }
        let a, b; do { a = zahlNah(1, 7); b = zahlNah(1, 7); } while (rund(a) + rund(b) > 100 || a + b > 99 || a + b === rund(a) + rund(b));
        const ra = rund(a), rb = rund(b), hoch = a % 10 >= 7 ? a : b, c = a + b;
        if (s === 1) return zahl(`Überschlage: ${a} + ${b}. Rechne mit den Zehnern in der Nähe.`, ra + rb, '', `Welcher Zehner liegt nah bei ${a}? Welcher liegt nah bei ${b}?`, `${a} liegt nah bei ${ra}. ${b} liegt nah bei ${rb}. ${ra} + ${rb} = ${ra + rb}.`, big([`${a} + ${b}`, 'ungefähr ▢ + ▢']), {
          fallen: [[c, 'begriff', 'Das ist genau gerechnet. Nimm für jede Zahl erst den Zehner in der Nähe.'], ...(hoch % 10 >= 7 ? [[ab(a) + ab(b), 'regel', `Nimm den Zehner, der am nächsten liegt: ${hoch} liegt näher an ${rund(hoch)} als an ${ab(hoch)}.`]] : [])],
          schritte: [[`Welcher Zehner liegt nah bei ${a}?`, ra], [`Welcher Zehner liegt nah bei ${b}?`, rb], [`Rechne ${ra} + ${rb}.`, ra + rb]] });
        const w1 = c > 35 ? c - 20 : c + 30, w2 = c + 20 <= 99 ? c + 20 : c - 30, satz = w => `Der Überschlag ist ${ra} + ${rb} = ${ra + rb}. ${w} liegt zu weit weg.`;
        return wahl(r, `Nur ein Ergebnis kann stimmen. Welches? ${a} + ${b}`, `${c}`, [[`${w1}`, 'rechnen', satz(w1)], [`${w2}`, 'rechnen', satz(w2)]], `Überschlage mit den Zehnern in der Nähe von ${a} und ${b}.`, `Der Überschlag ist ${ra} + ${rb} = ${ra + rb}. Nur ${c} liegt nah dran.`, big(`${a} + ${b} = ▢`));
      }
    ]
  });

  // Geschichten: [Text ohne Frage, Frage, Einheit]
  const dazuG = (r, a, b) => { const [n, G, g] = aus(r, KINDER), d = aus(r, DINGE); return aus(r, [
    [`${n} hat ${a} ${d}. ${G} bekommt ${b} dazu.`, `Wie viele hat ${g} jetzt?`, d, `${n} hat ${a} ${d} und bekommt ${b} dazu.`],
    [`Im Zug sitzen ${a} Kinder. ${b} steigen ein.`, 'Wie viele sind es jetzt?', 'Kinder', `Im Zug sitzen ${a} Kinder und ${b} steigen ein.`],
    [`Im Teich schwimmen ${a} Fische. ${b} kommen dazu.`, 'Wie viele sind es jetzt?', 'Fische', `Im Teich sind ${a} Fische und ${b} kommen dazu.`],
    [`${n} hat ${a} Seiten gelesen. Heute liest ${g} noch ${b}.`, 'Wie viele Seiten sind es zusammen?', 'Seiten', `${n} hat ${a} Seiten gelesen und liest noch ${b}.`]]); };
  const wegG = (r, a, b) => { const [n, G, g] = aus(r, KINDER), d = aus(r, DINGE); return aus(r, [
    [`${n} hat ${a} ${d}. ${G} verschenkt ${b}.`, `Wie viele hat ${g} noch?`, d, `${n} hat ${a} ${d} und verschenkt ${b}.`],
    [`Im Zug sitzen ${a} Kinder. ${b} steigen aus.`, 'Wie viele bleiben im Zug?', 'Kinder', `Im Zug sitzen ${a} Kinder und ${b} steigen aus.`],
    [`Im Regal stehen ${a} Bücher. ${b} werden ausgeliehen.`, 'Wie viele bleiben im Regal?', 'Bücher', `Im Regal stehen ${a} Bücher und ${b} werden ausgeliehen.`],
    [`Auf dem Baum hängen ${a} Äpfel. ${b} fallen herunter.`, 'Wie viele hängen noch?', 'Äpfel', `Am Baum hängen ${a} Äpfel und ${b} fallen herunter.`]]); };
  /** Zahlen für eine Geschichte je Stufe: 1 Einer oder Zehner dazu/weg, 2 zweistellig ohne Übergang oder Einer mit Übergang, 3 zweistellig mit Übergang */
  const plusZahlen = (s, r) => { if (s === 3) { const [ta, ea, tb, eb] = plusPaar(r, true); return [10 * ta + ea, 10 * tb + eb]; } if (s === 2 && r() < .5) { const [ta, ea, tb, eb] = plusPaar(r, false); return [10 * ta + ea, 10 * tb + eb]; } const t = z(r, 2, 7), e = z(r, 2, 8); return s === 2 ? [10 * t + e, z(r, 11 - e, 9)] : r() < .5 ? [10 * t + e, 10 * z(r, 1, 9 - t)] : [10 * t + z(r, 1, 6), 2 + z(r, 0, 1)]; };
  const minusZahlen = (s, r) => { if (s === 3) { const [ta, ea, tb, eb] = minusPaar(r, true); return [10 * ta + ea, 10 * tb + eb]; } if (s === 2 && r() < .5) { const [ta, ea, tb, eb] = minusPaar(r, false); return [10 * ta + ea, 10 * tb + eb]; } const t = z(r, 3, 9), e = z(r, 1, 7); return s === 2 ? [10 * t + e, z(r, e + 1, 9)] : r() < .5 ? [10 * t + e, 10 * z(r, 1, t - 1)] : [10 * t + z(r, 4, 9), 2 + z(r, 0, 1)]; };
  /** Rechenweg in Worten und als Zwischenfragen */
  const wegPlus = (a, b) => { const zb = Math.floor(b / 10) * 10, eb = b % 10, c = a + b; return zb && eb ? [`${a} + ${zb} = ${a + zb}, dann ${a + zb} + ${eb} = ${c}`, [[`Die Rechnung heißt ${a} + ${b}. Erst die Zehner: ${a} + ${zb}`, a + zb], [`Dann die Einer: ${a + zb} + ${eb}`, c]]] : [`${a} + ${b} = ${c}`, [[`Die Rechnung heißt ${a} + ${b}. Wie viel ist das?`, c]]]; };
  const wegMinus = (a, b) => { const zb = Math.floor(b / 10) * 10, eb = b % 10, c = a - b; return zb && eb ? [`${a} − ${zb} = ${a - zb}, dann ${a - zb} − ${eb} = ${c}`, [[`Die Rechnung heißt ${a} − ${b}. Erst die Zehner weg: ${a} − ${zb}`, a - zb], [`Dann die Einer weg: ${a - zb} − ${eb}`, c]]] : [`${a} − ${b} = ${c}`, [[`Die Rechnung heißt ${a} − ${b}. Wie viel ist das?`, c]]]; };

  Fertig('plus100.sach', {
    merk: 'Frag zuerst: Kommt etwas dazu oder geht etwas weg? Dazu heißt plus, weg heißt minus.',
    clip: [
      ['Im Zug sitzen 34 Kinder. 18 steigen aus. Wie viele bleiben?', big(['34 Kinder', '18 steigen aus'])],
      ['Überleg zuerst: Werden es mehr oder weniger?', big(['34 Kinder', '18 steigen aus']), { frage: ['weniger', 'mehr'], ok: 0 }],
      ['Weniger! Kinder gehen weg. Weg heißt minus.', big('34 − 18')],
      ['Eine Skizze hilft: 34 sind alle. 18 gehen, der Rest bleibt.', teile(34, 18, '?')],
      ['34 − 10 = 24, dann 24 − 8 = 16.', sprung(34, [-10, -8])],
      ['Zum Schluss kommt ein Antwortsatz.', { k: 'zitat', t: 'Im Zug bleiben 16 Kinder.' }],
      ['Steigen Kinder ein, werden es mehr. Dazu heißt plus.', tab(['Was passiert?', 'Rechne'], ['dazu', '+'], ['weg', '−'])]
    ],
    zeig: [
      ['Lena hat 45 Sticker. Sie bekommt 27 dazu. Wie viele hat sie jetzt?', big(['45 Sticker', '27 dazu'])],
      ['Es kommt etwas dazu. Es werden mehr. Also rechnen wir plus.', teile('?', 45, 27)],
      ['Die Rechnung heißt 45 + 27. Erst 45 + 20 = 65, dann 65 + 7 = 72.', sprung(45, [20, 7])],
      ['Der Antwortsatz: Lena hat jetzt 72 Sticker.', { k: 'zitat', t: 'Lena hat jetzt 72 Sticker.' }]
    ],
    anders: [
      ['Unsicher? Spiel die Geschichte mit kleinen Zahlen nach: 5 Kinder, 2 steigen aus.', { k: 'punkte', n: 5, weg: 2 }],
      ['Du nimmst 2 weg. Es bleiben 3. Du hast minus gerechnet.', big('5 − 2 = 3')],
      ['Mit großen Zahlen passiert dasselbe. Also auch hier minus.', big('34 − 18 = 16')]
    ],
    gen: [
      // Es kommt etwas dazu
      (s, r) => {
        const [a, b] = plusZahlen(s, r), c = a + b, [text, frage, einheit] = dazuG(r, a, b), [rechnung, schritte] = wegPlus(a, b);
        return zahl(`${text} ${frage}`, c, einheit, 'Kommt etwas dazu oder geht etwas weg? Werden es mehr oder weniger?', `Es kommt etwas dazu. Das ist plus: ${rechnung}.`, teile('?', a, b), {
          fallen: [...(a !== b ? [[Math.abs(a - b), 'operation', 'Hier kommt etwas dazu. Es werden mehr. Das ist plus.']] : []), ...(b % 10 === 0 ? [[a + b / 10, 'stelle', b === 10 ? '10 ist ein Zehner, nicht ein Einer.' : `${b} sind ${b / 10} Zehner, nicht ${b / 10} Einer.`]] : []), ...(b > 10 && b % 10 ? [[a + b - b % 10, 'schritt', `Das war erst der Schritt mit den Zehnern. Die Einer von ${b} fehlen noch.`]] : []), ...(a % 10 + b % 10 >= 10 ? [[c - 10, 'stelle', `${a % 10} + ${b % 10} = ${a % 10 + b % 10}. Das gibt einen neuen Zehner.`]] : [])], schritte });
      },
      // Es geht etwas weg, oder: Wie viele mehr?
      (s, r) => {
        const [a, b] = minusZahlen(s, r), c = a - b, [rechnung, schritte] = wegMinus(a, b), ueber = a % 10 < b % 10 ? [[Math.floor(a / 10) * 10 - Math.floor(b / 10) * 10 + b % 10 - a % 10, 'regel', `Nicht ${b % 10} − ${a % 10} rechnen. Die ${b % 10} Einer gehen von der ${a} weg.`]] : [];
        if (s === 3 && r() < .4) { const [k1, k2] = mische(r, KINDER), d = aus(r, DINGE);
          return zahl(`${k1[0]} hat ${a} ${d}. ${k2[0]} hat ${b}. Wie viele hat ${k1[0]} mehr?`, c, d, 'Gesucht ist der Unterschied zwischen den beiden Zahlen.', `Der Unterschied ist ${a} − ${b}: ${rechnung}. ${k1[0]} hat ${c} mehr.`, teile(a, b, '?'), {
            fallen: [[a + b, 'operation', 'Das Wort mehr täuscht. Gesucht ist der Unterschied. Das ist minus.'], ...ueber], schritte }); }
        const [text, frage, einheit] = wegG(r, a, b);
        return zahl(`${text} ${frage}`, c, einheit, 'Kommt etwas dazu oder geht etwas weg? Werden es mehr oder weniger?', `Es geht etwas weg. Das ist minus: ${rechnung}.`, teile(a, b, '?'), {
          fallen: [[a + b, 'operation', 'Hier geht etwas weg. Es werden weniger. Das ist minus.'], ...ueber], schritte });
      },
      // Rechnung und Geschichte passen zusammen
      (s, r) => {
        const plus = r() < .5, [a, b] = (plus ? plusZahlen : minusZahlen)(Math.max(2, s), r), op = plus ? '+' : '−';
        const g = (plus ? dazuG : wegG)(r, a, b), h = (plus ? wegG : dazuG)(r, Math.max(a, b), Math.min(a, b));
        if (s === 1) return wahl(r, `${g[0]} Welche Rechnung passt?`, `${a} ${op} ${b}`, [[plus ? `${Math.max(a, b)} − ${Math.min(a, b)}` : `${a} + ${b}`, 'operation', plus ? 'Hier kommt etwas dazu. Es werden mehr. Das ist plus.' : 'Hier geht etwas weg. Es werden weniger. Das ist minus.']], 'Werden es mehr oder weniger?', plus ? `Es kommt etwas dazu. Es werden mehr. Also ${a} + ${b}.` : `Es geht etwas weg. Es werden weniger. Also ${a} − ${b}.`, teile(plus ? '?' : a, plus ? a : b, plus ? b : '?'));
        if (s === 2) { const [n, G] = aus(r, KINDER), d = aus(r, DINGE), viel = Math.max(a, b) + Math.min(a, b) > 99 ? Math.max(a, b) : a + b, wenig = Math.min(a, b);
          return wahl(r, `${n} hat ${wenig} ${d}. ${G} möchte ${viel} haben. Welche Rechnung zeigt, wie viele fehlen?`, `${viel} − ${wenig}`, [[`${viel} + ${wenig}`, 'operation', `Gesucht ist, was von ${wenig} bis ${viel} fehlt. Das ist der Unterschied, also minus.`]], 'Gesucht ist der Unterschied zwischen den beiden Zahlen.', `Von ${wenig} bis ${viel} fehlt der Unterschied: ${viel} − ${wenig} = ${viel - wenig}.`, teile(viel, wenig, '?')); }
        return wahl(r, `Welche Geschichte passt zu ${a} ${op} ${b}?`, g[3], [[h[3], 'operation', plus ? 'In dieser Geschichte geht etwas weg. Das wäre minus.' : 'In dieser Geschichte kommt etwas dazu. Das wäre plus.']], plus ? 'Plus heißt: Es kommt etwas dazu.' : 'Minus heißt: Es geht etwas weg.', plus ? `Bei ${a} + ${b} kommen zu ${a} noch ${b} dazu. Es werden mehr.` : `Bei ${a} − ${b} gehen von ${a} genau ${b} weg. Es werden weniger.`, big(`${a} ${op} ${b}`));
      }
    ]
  });
})();
