// Fertigkeiten Klasse 7: negative Zahlen, Zufall, Zuordnungen, Prozente, Terme
(() => {
  const { z, aus, mische, ggt, rund, de, mi, kl, tsd, br, brT, zahl, wahl, big, tab } = Werk;
  const b = Math.abs;
  /** Zahlenstrahl, der die 0 enthält und höchstens 12 Striche hat. m: { Zahl: Name } */
  const strahl = (lo, hi, m = {}) => {
    const st = [1, 2, 5, 10, 20, 50, 100, 200, 500].find(e => Math.ceil(Math.max(hi, 0) / e) - Math.floor(Math.min(lo, 0) / e) <= 11) || 1000, min = Math.floor(Math.min(lo, 0) / st) * st, max = Math.ceil(Math.max(hi, 0) / st) * st, da = [];
    const marks = Object.fromEntries(Object.entries(m).filter(([v]) => !da.some(d => b(d - v) < .17 * (max - min)) && da.push(+v))); // Namen dürfen sich nicht überdecken
    return { k: 'nl', min, max, step: st, marks };
  };
  /** Wie strahl, mit Rand auf beiden Seiten, damit das Ende des Bildes nichts verrät */
  const weit = (u, v, m) => { const rand = Math.max(2, .2 * b(u - v)); return strahl(Math.min(u, v) - rand, Math.max(u, v) + rand, m); };
  /** Zahlenaufgabe mit ±-Knopf, damit er das Vorzeichen nicht verrät */
  const vz = (q, a, u, hint, why, pic, x) => zahl(q, a, u, hint, why, pic, { sign: true, ...x });
  const dial = (v, o, at, bis) => ({ k: 'dial', v, o, at, ...(bis === undefined ? {} : { bis }) }), reihe = (...rows) => ({ k: 'reihe', rows }), model = (total, ...parts) => ({ k: 'model', total, parts });
  /** Falle nur, wenn die falsche Zahl positiv ist und höchstens zwei Kommastellen hat. Sonst tippt sie niemand so ein. */
  const glatt = l => l.filter(([a]) => typeof a !== 'number' || Number.isFinite(a) && a > 0 && b(a * 100 - Math.round(a * 100)) < 1e-6).map(([a, ...e]) => [typeof a === 'number' ? rund(a) : a, ...e]);
  const NAMEN = ['Mia', 'Ben', 'Lina', 'Tom', 'Emre', 'Ada', 'Jonas', 'Nele'];
  const euro = x => `${Number.isInteger(rund(x)) ? rund(x) : x.toFixed(2).replace('.', ',')} €`;

  // ---------- Negative Zahlen ----------
  const seite = 'Schau noch einmal, auf welcher Seite der 0 du landest.';
  const plusFallen = (x, y) => { const u = b(x), v = b(y); return x < 0 && y < 0
    ? [[u + v, 'vorzeichen', 'Beide Schritte gehen nach links. ' + seite], [u - v, 'operation', 'Ein Schritt ging bei dir nach rechts. Beide Zahlen sind aber negativ.'], [v - u, 'operation', 'Ein Schritt ging bei dir nach rechts. Beide Zahlen sind aber negativ.']]
    : [[-x - y, 'vorzeichen', seite], [u + v, 'operation', 'Du gehst hier auf die 0 zu. Du hast aber beide Zahlen zusammengezählt.'], [-u - v, 'operation', 'Du gehst hier auf die 0 zu. Du hast aber beide Zahlen zusammengezählt.']]; };
  const plusSchritte = (x, y) => { const u = b(x), v = b(y), a = rund(x + y); return x < 0 && y < 0
    ? [['Beide gehen nach links. Wie viele Schritte sind es zusammen?', rund(u + v)], ['So weit liegst du dann links von der 0. Auf welcher Zahl landest du?', a]]
    : x >= 0 && y >= 0 ? [['Zähle zusammen. Was kommt heraus?', a]]
      : v > u ? [[`Wie weit ist es von ${mi(x)} bis zur 0?`, u], ...(a < 0 ? [[`Von den ${mi(v)} brauchst du ${mi(u)} bis zur 0. Wie viel bleibt übrig?`, rund(v - u)], ['So weit gehst du über die 0 hinaus nach links. Auf welcher Zahl landest du?', a]] : [[`Von den ${mi(v)} brauchst du ${mi(u)} bis zur 0. Den Rest gehst du weiter. Wo landest du?`, a]])]
        : x > 0 ? [[`Du gehst von ${mi(x)} aus ${mi(v)} nach links und bleibst rechts von der 0. Wo landest du?`, a]]
          : [[`Du gehst von ${mi(x)} aus ${mi(v)} auf die 0 zu. Wie weit ist es dann noch bis zur 0?`, rund(u - v)], ['Du bist noch links von der 0. Auf welcher Zahl stehst du?', a]]; };
  const plusWarum = (x, y) => { const u = b(x), v = b(y), a = rund(x + y), d = mi(rund(b(u - v))); return x < 0 && y < 0 ? `Du startest ${mi(u)} links von der 0. Plus eine negative Zahl geht weiter nach links. Zusammen ${mi(u)} + ${mi(v)} = ${mi(rund(u + v))} links von der 0: ${mi(a)}.`
    : v > u ? `${y < 0 ? 'Plus eine negative Zahl geht nach links' : 'Plus geht nach rechts'}. Von ${mi(x)} bis zur 0 ${u === 1 ? 'ist' : 'sind'} es ${mi(u)}. Von den ${mi(v)} ${d === '1' ? 'bleibt' : 'bleiben'} ${d}. So weit geht es über die 0 hinaus: ${mi(a)}.`
      : x < 0 ? `Plus geht nach rechts. Bis zur 0 wären es ${mi(u)}. Du gehst aber nur ${mi(v)}. Es ${d === '1' ? 'fehlt' : 'fehlen'} noch ${mi(u)} − ${mi(v)} = ${d}. Du bleibst links von der 0: ${mi(a)}.` : `Plus eine negative Zahl geht nach links. Von ${mi(x)} aus sind das ${mi(v)} weniger: ${mi(u)} − ${mi(v)} = ${mi(a)}. Du bleibst rechts von der 0.`; };

  Fertig('negativ.ordnen', {
    merk: 'Weiter links heißt kleiner, auch unter 0.',
    clip: [
      ['20 ist mehr als 3. Aber −20 ist weniger als −3!', big('−20 < −3')],
      ['Zahlen unter 0 haben ein Minus. Sie heißen negative Zahlen.', strahl(-5, 5, { '-3': 'negativ' })],
      ['Denk an ein Thermometer. Unter 0 wird es immer kälter.', strahl(-20, 5, { '-3': 'kalt', '-20': 'eisig' })],
      ['−7 Grad oder −2 Grad: Was ist kälter?', strahl(-8, 3, { '-7': '?', '-2': '?' }), { frage: ['−2 Grad', '−7 Grad'], ok: 1 }],
      ['−7 Grad! Das sind 7 Schritte unter 0. Bei −2 Grad sind es 2.', strahl(-8, 3, { '-7': 'kälter', '-2': 'wärmer' })],
      ['Kälter heißt kleiner: −7 ist kleiner als −2, obwohl 7 mehr als 2 ist.', big(['7 > 2', 'aber −7 < −2'])],
      ['Auf dem Zahlenstrahl gilt: Weiter links heißt kleiner.', strahl(-8, 5, { '-7': 'kleiner', 4: 'größer' })],
      ['Also von klein nach groß: −7, −2, 4.', strahl(-8, 5, { '-7': '1.', '-2': '2.', 4: '3.' })]
    ],
    zeig: [
      ['Wir ordnen 2, −6 und −1 von klein nach groß.', reihe('2', '−6', '−1')],
      ['Wir setzen alle drei auf den Zahlenstrahl. Die Zahlen mit Minus stehen links von der 0.', strahl(-7, 3, { 2: '2', '-6': '−6', '-1': '−1' })],
      ['Ganz links steht −6. Das ist die kleinste Zahl.', strahl(-7, 3, { '-6': 'kleinste' })],
      ['Dann kommen −1 und 2. Die Reihenfolge ist −6, −1, 2.', big('−6 < −1 < 2')]
    ],
    anders: [
      ['Denk an Geld. Lina hat 2 €. Tom hat 6 € Schulden, Ada hat 1 € Schulden.', tab(['Lina', 'Tom', 'Ada'], ['2 €', '−6 €', '−1 €'])],
      ['Wer mehr Schulden hat, hat weniger. Tom hat also am wenigsten.', big('−6 € < −1 €')],
      ['Lina hat als Einzige Geld, also am meisten. Die Reihenfolge ist −6, −1, 2.', big('−6 < −1 < 2')]
    ],
    gen: [
      (s, r) => {
        const k = s === 3 ? 10 : 1, hoch = [9, 40, 90][s - 1]; let u = z(r, 2, hoch - 3), v = z(r, u + 1, hoch); if (s === 3 && v % 10 === 0) v++; const w = z(r, 1, hoch);
        const A = mi(-v / k), B = mi(-u / k), Cc = mi(w / k), warm = r() < .4;
        return warm ? wahl(r, `Welche Zahl ist größer: ${mische(r, [A, B]).join(' oder ')}?`, B, [[A, 'vorzeichen', 'Bei negativen Zahlen dreht sich die Reihenfolge um. Schau, was weiter rechts liegt.']], 'Welche Zahl liegt weiter rechts?', `Beide Zahlen liegen links von der 0. ${B} liegt näher an der 0, also weiter rechts als ${A}. Weiter rechts heißt größer.`, strahl(-v / k, 1))
          : wahl(r, 'Welche Zahl ist die kleinste?', A, [[B, 'vorzeichen', 'Diese Zahl liegt näher an der 0. Welche liegt am weitesten links?'], [Cc, 'begriff', 'Diese Zahl ist positiv. Links von der 0 liegen kleinere.']], 'Welche Zahl liegt am weitesten links?', `Weiter links heißt kleiner. ${Cc} ist positiv und liegt rechts von der 0. Von ${A} und ${B} ist ${A} weiter von der 0 weg. ${A} liegt also am weitesten links.`, strahl(-v / k, w / k));
      },
      (s, r) => {
        if (s < 3) { const n = -z(r, ...[[2, 12], [19, 99]][s - 1]), li = r() < .6, a = n + (li ? -1 : 1);
          return vz(`Welche ganze Zahl liegt direkt ${li ? 'links' : 'rechts'} neben ${mi(n)}?`, a, '', `Nach ${li ? 'links' : 'rechts'} werden die Zahlen ${li ? 'kleiner' : 'größer'}.`, li ? `Unter 0 entfernst du dich nach links von der 0. Die Zahl hinter dem Minus wird um 1 größer: von ${mi(n)} zu ${mi(a)}.` : `Unter 0 bringt dich ein Schritt nach rechts näher an die 0. Die Zahl hinter dem Minus wird um 1 kleiner: von ${mi(n)} zu ${mi(a)}.`, { k: 'nl', min: n - 3, max: n + 3, step: 6, marks: { [n]: mi(n) } }, { fallen: [[n - a + n, 'vorzeichen', `Das ist der Nachbar auf der anderen Seite. Gesucht ist ${li ? 'links' : 'rechts'}.`], [-a, 'vorzeichen', 'Denke an das Vorzeichen. Wir sind links von der 0.']] }); }
        const h = z(r, 3, 12), m = z(r, -9, 2) || -4, lo = m - h, hi = m + h;
        return vz(`Welche Zahl liegt genau in der Mitte zwischen ${mi(lo)} und ${mi(hi)}?`, m, '', 'Wie viele Schritte liegen dazwischen? Gehe die Hälfte.', `Die Mitte ist von beiden Zahlen gleich weit weg. Von ${mi(lo)} bis ${mi(hi)} sind es ${2 * h} Schritte. Die Hälfte ist ${h}. ${h} Schritte rechts von ${mi(lo)} liegt ${mi(m)}.`, strahl(lo, hi, { [lo]: mi(lo), [hi]: mi(hi) }), {
          fallen: [[-m, 'vorzeichen', seite], [h, 'schritt', 'Das ist die Hälfte vom Abstand. Gehe so viele Schritte vom linken Rand aus.'], [2 * h, 'schritt', 'Das ist der ganze Abstand. Gesucht ist die Zahl in der Mitte.'], [0, 'ablesen', 'Die 0 ist nicht automatisch die Mitte. Zähle die Schritte zu beiden Seiten.']],
          schritte: [[`Wie viele Schritte sind es von ${mi(lo)} bis ${mi(hi)}?`, 2 * h], ['Wie viele Schritte sind die Hälfte?', h], [`Gehe von ${mi(lo)} so viele Schritte nach rechts. Wo bist du?`, m]] });
      }
    ]
  });

  Fertig('negativ.plus', {
    merk: 'Plus eine positive Zahl: nach rechts. Plus eine negative Zahl: nach links.',
    clip: [
      ['Plus rechnen und es wird weniger? Das geht!', big('5 + (−7) = ?')],
      ['Zuerst −3 + 5: Start bei −3, dann 5 Schritte nach rechts.', strahl(-4, 4, { '-3': 'Start' })],
      ['3 Schritte bis zur 0, dann noch 2. Also −3 + 5 = 2.', strahl(-4, 4, { 0: '3 Schritte', 2: 'Ziel' })],
      ['Jetzt 5 + (−7). Die Klammer trennt Plus und Minus.', big('5 + [(−7)]')],
      ['Du hast 5 €. Dazu kommen 7 € Schulden.', model('?', '5 €', '−7 €')],
      ['Also Start bei 5, dann 7 Schritte. Wohin?', strahl(-4, 7, { 5: 'Start' }), { frage: ['nach links', 'nach rechts'], ok: 0 }],
      ['Nach links! Schulden machen es weniger. 5 bis zur 0, noch 2: −2.', strahl(-4, 7, { 5: 'Start', '-2': 'Ziel' })],
      ['Plus eine positive Zahl: nach rechts. Plus eine negative Zahl: nach links.', tab(['+ positive Zahl', 'nach rechts'], ['+ negative Zahl', 'nach links'])]
    ],
    zeig: [
      ['Wir rechnen −4 + 7. Start ist bei −4.', strahl(-5, 5, { '-4': 'Start' })],
      ['Plus 7 heißt: 7 Schritte nach rechts. 4 davon brauchst du bis zur 0.', strahl(-5, 5, { 0: '4 Schritte' })],
      ['7 − 4 = 3. Es bleiben noch 3 Schritte.', strahl(-5, 5, { 3: 'Ziel' })],
      ['Also ist −4 + 7 = 3.', big('−4 + 7 = 3')]
    ],
    anders: [
      ['Blau sind Pluspunkte, Rot sind Minuspunkte. Hier: 4 rote und 7 blaue.', { k: 'balls', red: 4, blue: 7 }],
      ['Ein roter und ein blauer Punkt heben sich auf. Vier Paare verschwinden.', { k: 'balls', red: 0, blue: 3 }],
      ['Es bleiben 3 blaue. Das Ergebnis ist 3.', big('−4 + 7 = 3')],
      ['Und 5 + (−7)? Bei 5 blauen und 7 roten verschwinden 5 Paare. 2 rote bleiben: −2.', { k: 'balls', red: 2, blue: 0 }]
    ],
    gen: [
      (s, r) => {
        const k = s === 3 && r() < .5 ? 10 : 1, [lo, hi] = [[2, 9], [3, 25], [12, 95]][s - 1]; let u = z(r, lo, hi), v = z(r, lo, hi); if (u === v) v++; u /= k; v /= k;
        const [x, y] = s === 1 ? [-u, v] : aus(r, [[u, -v], [-u, -v], ...(s === 3 ? [[-u, v]] : [])]);
        return vz(`Rechne: ${mi(x)} + ${kl(y)}`, x + y, '', y < 0 ? 'Eine negative Zahl kommt dazu. In welche Richtung gehst du?' : 'Starte links von der 0. Plus heißt: nach rechts.', plusWarum(x, y), weit(x, x + y, { [x]: 'Start' }), { fallen: plusFallen(x, y), schritte: plusSchritte(x, y) });
      },
      (s, r) => {
        if (s === 1) { const a = z(r, 3, 9), n = z(r, 2, 9), re = r() < .5, x = -a, e = re ? x + n : x - n; return vz(`Du startest bei ${mi(x)} und gehst ${n} Schritte nach ${re ? 'rechts' : 'links'}. Wo landest du?`, e, '', re ? 'Nach rechts werden die Zahlen größer.' : 'Nach links werden die Zahlen kleiner.', (!re ? `Du stehst ${a} links von der 0 und gehst ${n} weiter weg. Zusammen ${a} + ${n} = ${a + n} links von der 0: ${mi(e)}.` : n < a ? `${n} Schritte nach rechts reichen nicht bis zur 0. Es ${a - n === 1 ? 'fehlt' : 'fehlen'} noch ${a} − ${n} = ${a - n}. Du landest bei ${mi(e)}.` : n === a ? `Von ${mi(x)} bis zur 0 sind es genau ${a} Schritte. Du landest bei 0.` : `Bis zur 0 brauchst du ${a} Schritte. Es ${n - a === 1 ? 'bleibt' : 'bleiben'} ${n} − ${a} = ${n - a}. So weit gehst du über die 0: ${mi(e)}.`) + ` Als Rechnung: ${mi(x)} + ${kl(re ? n : -n)} = ${mi(e)}.`, strahl(-a - 9, 6, { [x]: 'Start' }), { fallen: [[re ? x - n : x + n, 'vorzeichen', `Das ist die andere Richtung. Gesucht ist ${re ? 'rechts' : 'links'}.`], [-e, 'vorzeichen', seite]] }); }
        if (s === 2) { const a = z(r, 3, 15); let e = z(r, -9, 12); if (e === -a) e++; const x = -a, y = e - x; return vz(`Welche Zahl fehlt? ${mi(x)} + ▢ = ${mi(e)}`, y, '', `Wie kommst du auf dem Zahlenstrahl von ${mi(x)} zu ${mi(e)}?`, `Von ${mi(x)} bis ${mi(e)} ${b(y) === 1 ? 'ist es 1 Schritt' : `sind es ${b(y)} Schritte`} nach ${y > 0 ? 'rechts' : 'links'}. Plus eine ${y > 0 ? 'positive Zahl geht nach rechts' : 'negative Zahl geht nach links'}. Also fehlt ${mi(y)}.`, weit(x, e, { [x]: 'Start', [e]: 'Ziel' }), { fallen: [[-y, 'vorzeichen', 'Schau noch einmal, in welche Richtung du gehen musst.'], [e - a, 'vorzeichen', `Der Start liegt bei ${mi(x)}, also links von der 0.`], [a - e, 'vorzeichen', `Der Start liegt bei ${mi(x)}, also links von der 0.`]] }); }
        const u = z(r, 11, 39), v = z(r, 12, 60), w = z(r, 3, 19), e = -u + v - w;
        return vz(`Rechne: ${mi(-u)} + ${v} + (${mi(-w)})`, e, '', 'Fasse zuerst die beiden negativen Zahlen zusammen.', `Beim Plus darfst du die Reihenfolge tauschen. Fasse die negativen Zahlen zusammen: ${mi(-u)} + (${mi(-w)}) = ${mi(-u - w)}. Dann ${mi(-u - w)} + ${v} = ${mi(e)}.`, tab(['negativ', 'positiv'], [`${mi(-u)} und ${mi(-w)}`, `${v}`]), { fallen: [[-u + v + w, 'vorzeichen', `Die letzte Zahl ist negativ. Sie führt nach links.`], [u + v - w, 'vorzeichen', 'Die erste Zahl ist negativ. Du startest links von der 0.'], [-e, 'vorzeichen', seite]], schritte: [[`Wie viel sind ${mi(-u)} und ${mi(-w)} zusammen?`, -u - w], [`Jetzt kommt ${v} dazu. Wo landest du?`, e]] });
      }
    ]
  });

  Fertig('negativ.minus', {
    merk: 'Minus geht nach links. Minus eine negative Zahl wird zu Plus: nach rechts.',
    clip: [
      ['Weniger Schulden machen dich reicher!', big('3 − (−5) = ?')],
      ['Zuerst das normale Minus: 3 − 5. Nach links: 3 bis zur 0, noch 2. Also −2.', strahl(-3, 8, { 3: 'Start', '-2': 'Ziel' })],
      ['Jetzt 3 − (−5). Du hast 3 €: 8 € Geld und 5 € Schulden.', model('Stand: 3 €', '8 € Geld', '−5 € Schulden')],
      ['Oma streicht dir die 5 € Schulden. Hast du mehr oder weniger?', big('3 − (−5) = ?'), { frage: ['weniger', 'mehr'], ok: 1 }],
      ['Mehr! Die Schulden sind weg. Dir bleiben 8 €.', model('Stand: 8 €', '8 € Geld', 'keine Schulden')],
      ['Schulden wegnehmen wirkt wie Geld dazu: 3 − (−5) = 3 + 5.', big(['3 [− (−]5)', '3 [+] 5 = 8'])],
      ['Minus eine negative Zahl wird zu Plus. Du gehst nach rechts.', strahl(-2, 9, { 3: 'Start', 8: 'Ziel' })]
    ],
    zeig: [
      ['Wir rechnen −2 − (−6).', big('−2 − (−6)')],
      ['Minus eine negative Zahl: Schulden fallen weg. Aus den zwei Minus wird ein Plus.', big(['−2 [− (−]6)', '−2 [+] 6'])],
      ['Start bei −2, dann 6 Schritte nach rechts.', strahl(-4, 6, { '-2': 'Start' })],
      ['Du landest bei 4. Also ist −2 − (−6) = 4.', strahl(-4, 6, { 4: 'Ziel' })]
    ],
    anders: [
      ['Schau dir das Muster an. Wir ziehen jedes Mal 1 weniger ab.', reihe('3 − 2 = 1', '3 − 1 = 2', '3 − 0 = 3')],
      ['Das Ergebnis wird jedes Mal um 1 größer. Also geht es so weiter.', reihe('3 − 0 = 3', '3 − (−1) = 4', '3 − (−2) = 5')],
      ['3 − (−2) ist dasselbe wie 3 + 2.', big('3 − (−2) = 3 + 2')]
    ],
    gen: [
      (s, r) => {
        const k = s === 3 && r() < .5 ? 10 : 1, [lo, hi] = [[2, 9], [3, 20], [12, 90]][s - 1]; let u = z(r, lo, hi), v = z(r, lo, hi); if (u === v) v++; if (s === 1 && r() < .5 && u > v) [u, v] = [v, u]; u /= k; v /= k;
        const [x, y] = s === 1 ? aus(r, [[Math.min(u, v), Math.max(u, v)], [-u, v]]) : aus(r, [[u, -v], [-u, -v], ...(s === 3 ? [[-u, v]] : [])]), e = rund(x - y);
        return vz(`Rechne: ${mi(x)} − ${kl(y)}`, e, '', y < 0 ? 'Aus den zwei Minus hintereinander wird ein Plus.' : `Starte bei ${mi(x)}. Minus ${mi(y)} heißt: nach links.`, y < 0 ? `Minus eine negative Zahl heißt: Schulden fallen weg. Das wirkt wie Plus, du gehst nach rechts: ${mi(x)} − ${kl(y)} = ${mi(x)} + ${mi(-y)} = ${mi(e)}.` : x > 0 ? `Minus geht nach links. Von ${mi(x)} bis zur 0 ${x === 1 ? 'ist' : 'sind'} es ${mi(x)}. Von den ${mi(y)} ${rund(y - x) === 1 ? 'bleibt' : 'bleiben'} ${mi(rund(y - x))}. So weit geht es unter die 0: ${mi(e)}.` : `Minus geht nach links. Du startest schon ${mi(-x)} links von der 0 und gehst ${mi(y)} weiter weg. Zusammen ${mi(-x)} + ${mi(y)} = ${mi(-e)} links von der 0: ${mi(e)}.`, weit(x, e, { [x]: 'Start' }), {
          fallen: y < 0 ? [[x + y, 'regel', 'Da stehen zwei Minus hintereinander. Was passiert, wenn Schulden wegfallen?'], [-e, 'vorzeichen', seite], [-(x + y), 'vorzeichen', 'Schreibe die Aufgabe zuerst als Plus-Aufgabe auf.']] : [[-e, 'vorzeichen', seite], [x + y, 'operation', 'Minus eine positive Zahl heißt: nach links. Du bist nach rechts gegangen.'], [-(x + y), 'operation', x > 0 ? 'Der Start liegt rechts von der 0. Ein Teil der Schritte führt erst einmal bis zur 0.' : 'Du startest links von der 0 und gehst weiter nach links. Du entfernst dich von der 0.']],
          schritte: y < 0 ? [[`Schreibe als Plus: ${mi(x)} + ▢. Welche Zahl kommt in das Kästchen?`, -y], [`Rechne ${mi(x)} + ${mi(-y)}. Was kommt heraus?`, e]] : x > 0 ? [['Wie viele Schritte sind es vom Start bis zur 0?', x], ['Wie viele Schritte bleiben dann noch?', rund(y - x)], ['Auf welcher Zahl landest du?', e]] : [['Wie viele Schritte liegt der Start links von der 0?', -x], ['Es geht weiter nach links. Wie weit bist du dann von der 0 weg?', rund(-e)], ['Auf welcher Zahl landest du?', e]] });
      },
      (s, r) => {
        if (s === 1) { const a = z(r, 2, 9), n = z(r, 1, 3), f = i => `${a} − ${kl(i)} = ${mi(a - i)}`; return vz(`Setze das Muster fort. Was ist ${a} − (${mi(-n)})?`, a + n, '', 'Wie verändert sich das Ergebnis von Zeile zu Zeile?', `Du ziehst jedes Mal 1 weniger ab. Darum wächst das Ergebnis jedes Mal um 1. Nach ${a} − 0 = ${a} geht es so weiter: ${a} − (${mi(-n)}) = ${a} + ${n} = ${a + n}.`, reihe(f(2), f(1), f(0), ...(n > 1 ? ['…'] : []), `${a} − (${mi(-n)}) = ?`), { fallen: [[a - n, 'regel', 'Schau auf die Ergebnisse im Muster. Werden sie größer oder kleiner?'], [n - a, 'vorzeichen', 'Schau auf die Ergebnisse im Muster. Sie wachsen immer weiter.']] }); }
        const a = z(r, 2, [0, 9, 20][s - 1]), n = z(r, 2, [0, 9, 25][s - 1]), x = s === 2 ? a : -a, e = x + n;
        return vz(`Welche Zahl fehlt? ${mi(x)} − ▢ = ${mi(e)}`, -n, '', 'Das Ergebnis ist größer als der Start. Was muss man dafür abziehen?', `Von ${mi(x)} zu ${mi(e)} geht es ${n} nach rechts. Minus geht nur nach rechts, wenn du eine negative Zahl abziehst: ${mi(x)} − (${mi(-n)}) = ${mi(x)} + ${n} = ${mi(e)}.`, weit(x, e, { [x]: 'Start', [e]: 'Ziel' }), { fallen: [[n, 'vorzeichen', `Mit dieser Zahl gehst du ${n} Schritte nach links. Das Ziel liegt aber rechts.`], [x + e, 'operation', 'Setze deine Zahl ein und rechne nach. Kommst du zum Ziel?']], schritte: [['Wie viele Schritte sind es vom Start zum Ziel?', n], ['Es geht nach rechts, obwohl ein Minus steht. Welche Zahl gehört ins Kästchen?', -n]] });
      }
    ]
  });

  Fertig('negativ.alltag', {
    merk: 'Markiere den Start am Zahlenstrahl. Rechne erst bis zur 0, dann weiter.',
    clip: [
      ['20 € auf dem Konto. 35 € ausgegeben. Und jetzt?', big(['20 €', '− 35 €'])],
      ['Die ersten 20 € sind weg. Das Konto steht auf 0.', strahl(-20, 25, { 0: 'leer' })],
      ['Wie viel fehlt noch?', model('35 €', '20 €', '?'), { frage: ['15 €', '55 €'], ok: 0 }],
      ['15 €, denn 35 − 20 = 15. Das Konto steht bei −15 €: 15 € Schulden.', strahl(-20, 25, { '-15': '−15 €' })],
      ['Jetzt das Wetter: nachts −6 Grad, am Tag 4 Grad. Wie viel wärmer?', strahl(-6, 5, { '-6': 'Nacht', 4: 'Tag' })],
      ['Von −6 auf 4 Grad: 6 bis zur 0, dann 4. Also 10 Grad wärmer.', big('6 + 4 = 10')],
      ['Immer gleich: Rechne erst bis zur 0, dann weiter.', big('Start → [0] → Ziel')]
    ],
    zeig: [
      ['Nachts sind es −5 °C. Bis zum Mittag wird es 8 Grad wärmer.', strahl(-6, 5, { '-5': 'Nacht' })],
      ['Wärmer heißt: nach rechts. 5 Schritte sind es bis zur 0.', strahl(-6, 5, { 0: '5 Schritte' })],
      ['8 − 5 = 3. Es bleiben noch 3 Schritte.', big('8 − 5 = 3')],
      ['Mittags sind es 3 °C.', strahl(-6, 5, { 3: 'Mittag' })]
    ],
    anders: [
      ['Denk an Geld: Du hast 5 € Schulden, also −5 €. Dann bekommst du 8 €.', tab(['Schulden', '−5 €'], ['dazu', '8 €'])],
      ['Von den 8 € zahlst du zuerst die 5 € Schulden zurück. Dann bist du bei 0.', model('8 €', '5 € für Schulden', '3 € übrig')],
      ['Es bleiben 3 € übrig. Also ist −5 + 8 = 3.', big('−5 + 8 = 3')]
    ],
    gen: [
      (s, r) => {
        const n = aus(r, NAMEN);
        if (s === 1) { const a = 5 * z(r, 2, 8), x = a + 5 * z(r, 1, 7), e = a - x; return vz(`Auf dem Konto von ${n} sind ${a} €. Es werden ${x} € abgebucht. Welcher Betrag steht jetzt dort?`, e, '€', `Nach ${a} € ist das Konto bei 0. Wie viel fehlt noch?`, `Abbuchen geht nach links. Die ersten ${a} € leeren das Konto. Von den ${x} € fehlen dann noch ${x} − ${a} = ${x - a} €. Das sind Schulden: Das Konto steht bei ${mi(e)} €.`, weit(e, a, { [a]: 'Start' }), { fallen: [[-e, 'vorzeichen', 'Es wurde mehr abgebucht, als da war. Wie schreibt man das?'], [a + x, 'operation', 'Abbuchen heißt: Das Geld geht vom Konto weg.']], schritte: [['Wie viel Geld fehlt noch, wenn das Konto auf 0 ist?', x - a], ['Welcher Betrag steht auf dem Konto?', e]] }); }
        if (s === 2) { const a = 5 * z(r, 5, 18), y = 5 * z(r, 3, 24), x = y === a ? y + 10 : y, e = x - a; return vz(`Das Konto von ${n} steht bei ${mi(-a)} €. Es werden ${x} € eingezahlt. Welcher Betrag steht jetzt dort?`, e, '€', 'Einzahlen heißt: auf dem Zahlenstrahl nach rechts.', x > a ? `Zuerst gleichen ${a} € die Schulden aus. Dann steht das Konto bei 0. Von den ${x} € bleiben ${x} − ${a} = ${e} €. Der neue Stand ist ${e} €.` : `Die ${x} € gleichen nur einen Teil der Schulden aus. Es bleiben ${a} − ${x} = ${a - x} € Schulden. Der neue Stand ist ${mi(e)} €.`, weit(-a, e, { [-a]: 'Start' }), { fallen: plusFallen(-a, x), schritte: plusSchritte(-a, x) }); }
        const a = 5 * z(r, 6, 24), x = 5 * z(r, 8, 40), c = 5 * z(r, 3, 16), e = -a + x - c;
        return vz(`Konto von ${n}: Start bei ${mi(-a)} €. Erst kommen ${x} € dazu, dann gehen ${c} € weg. Wie ist der neue Stand?`, e, '€', 'Rechne einen Schritt nach dem anderen.', `Erst kommt Geld dazu, das geht nach rechts: ${mi(-a)} + ${x} = ${mi(x - a)}. Dann geht Geld weg, das geht nach links: ${mi(x - a)} − ${c} = ${mi(e)}. Der neue Stand ist ${mi(e)} €.`, tab(['Start', `${mi(-a)} €`], ['dazu', `${x} €`], ['weg', `${c} €`]), { fallen: [[a + x - c, 'vorzeichen', 'Das Konto startet im Minus, also links von der 0.'], [x - a, 'schritt', 'Das ist der Stand nach dem Einzahlen. Es geht noch Geld weg.'], [-a + x + c, 'operation', 'Beim zweiten Mal geht Geld weg. Das ist ein Schritt nach links.'], [-e, 'vorzeichen', seite]], schritte: [['Wie ist der Stand nach dem Einzahlen?', x - a], [`Davon gehen ${c} € weg. Wie ist der neue Stand?`, e]] });
      },
      (s, r) => {
        const a = z(r, 2, [7, 12, 9][s - 1]), ort = aus(r, ['Oslo', 'Helsinki', 'Zürich', 'Riga', 'Innsbruck']);
        if (s === 1) { const n = a + (z(r, -a + 1, 7) || 1), e = n - a; return vz(`In ${ort} sind es ${mi(-a)} °C. Es wird ${n} Grad wärmer. Wie viel Grad sind es dann?`, e, '°C', 'Wärmer heißt: auf dem Thermometer nach oben, hier nach rechts.', n > a ? `Von ${mi(-a)} °C bis 0 °C sind es ${a} Grad. Von den ${n} Grad ${e === 1 ? 'bleibt' : 'bleiben'} noch ${e}. So weit geht es über die 0: ${e} °C.` : `${n} Grad wärmer ${n === 1 ? 'reicht' : 'reichen'} nicht bis zur 0. Von ${mi(-a)} °C aus ${-e === 1 ? 'fehlt' : 'fehlen'} noch ${a} − ${n} = ${-e} Grad. Es bleibt unter 0: ${mi(e)} °C.`, weit(-a, e, { [-a]: 'Start' }), { fallen: plusFallen(-a, n), schritte: plusSchritte(-a, n) }); }
        if (s === 2) { const t = z(r, 2, 9), beide = r() < .35 && a > 3, h = beide ? -z(r, 1, a - 2) : t, e = h + a; return vz(`In ${ort} sind es nachts ${mi(-a)} °C und am Tag ${mi(h)} °C. Um wie viel Grad unterscheiden sich die Temperaturen?`, e, 'Grad', beide ? 'Beide liegen unter 0. Wie viele Schritte liegen dazwischen?' : 'Zähle erst bis zur 0 und dann weiter.', beide ? `${mi(-a)} °C liegt ${a} Grad unter 0, ${mi(h)} °C nur ${-h} Grad unter 0. Der Unterschied ist das Stück dazwischen: ${a} − ${-h} = ${e} Grad.` : `Die 0 liegt dazwischen. Von ${mi(-a)} °C bis 0 °C sind es ${a} Grad, von 0 °C bis ${h} °C noch ${h} Grad. Zusammen ${a} + ${h} = ${e} Grad.`, weit(-a, h, { [-a]: 'Nacht', [h]: 'Tag' }), { fallen: beide ? [[a - h, 'operation', 'Beide Temperaturen liegen auf derselben Seite der 0. Zähle nur die Schritte dazwischen.'], [-e, 'vorzeichen', 'Ein Unterschied ist eine Anzahl von Schritten. Er ist nie negativ.']] : [[b(h - a), 'operation', 'Die Temperaturen liegen auf verschiedenen Seiten der 0. Zähle beide Wege.'], [h - a, 'operation', 'Die Temperaturen liegen auf verschiedenen Seiten der 0. Zähle beide Wege.'], [-e, 'vorzeichen', 'Ein Unterschied ist eine Anzahl von Schritten. Er ist nie negativ.']], ...(beide ? {} : { schritte: [[`Wie viele Schritte sind es von ${mi(-a)} bis zur 0?`, a], ['Und wie viele sind es insgesamt bis zur Tagestemperatur?', e]] }) }); }
        const d = a + z(r, 2, 12), e = d - a;
        return vz(`In ${ort} sind es nachts ${mi(-a)} °C. Das sind ${d} Grad weniger als am Tag. Wie warm war es am Tag?`, e, '°C', 'War es am Tag wärmer oder kälter als in der Nacht?', `Die Nacht ist ${d} Grad kälter als der Tag. Dann ist der Tag ${d} Grad wärmer als die Nacht. Also nach rechts: ${mi(-a)} + ${d} = ${e}. Am Tag waren es ${e} °C.`, weit(-a, e, { [-a]: 'Nacht' }), { fallen: [[-a - d, 'operation', 'Die Nacht war kälter. Der Tag muss also wärmer gewesen sein.'], [a + d, 'vorzeichen', 'Die Nacht liegt unter 0. Starte links von der 0.'], [-e, 'vorzeichen', seite]], schritte: plusSchritte(-a, d) });
      },
      (s, r) => {
        if (s === 1) { const a = z(r, 1, 6), n = a + z(r, 1, 4), e = a - n; return vz(`Ein Aufzug startet im ${a}. Stock und fährt ${n} Stockwerke nach unten. Das Erdgeschoss hat die 0. Wo hält er?`, e, '', 'Unter der 0 kommen die Kellergeschosse.', `Bis zum Erdgeschoss ${a === 1 ? 'ist es 1 Stockwerk' : `sind es ${a} Stockwerke`}. Von den ${n} ${n - a === 1 ? 'bleibt' : 'bleiben'} noch ${n - a}. So weit fährt er unter die 0. Er hält im Stockwerk ${mi(e)}.`, strahl(-5, 6, { [a]: 'Start' }), { fallen: [[-e, 'vorzeichen', 'Der Aufzug fährt unter das Erdgeschoss. Wie schreibt man das?'], [a + n, 'operation', 'Der Aufzug fährt nach unten, nicht nach oben.']], schritte: [['Wie viele Stockwerke sind es bis zum Erdgeschoss?', a], ['Wie viele fährt er danach noch weiter?', n - a], ['Welche Zahl hat das Stockwerk?', e]] }); }
        const t = 10 * z(r, 8, 25), x = 5 * z(r, 5, 15), y = 5 * z(r, 3, 12);
        if (s === 2) return vz(`Ein U-Boot ist auf der Höhe ${mi(-t)} m. Es steigt ${x} m auf. Auf welcher Höhe ist es dann?`, x - t, 'm', 'Aufsteigen heißt: näher an die 0.', `Steigen geht nach oben, also plus: ${mi(-t)} + ${x}. Die ${x} m reichen nicht bis zur 0. Es fehlen noch ${t} − ${x} = ${t - x} m. Das U-Boot ist auf ${mi(x - t)} m.`, tab(['Wasser oben', '0 m'], ['U-Boot', `${mi(-t)} m`]), { fallen: [[-t - x, 'operation', 'Damit wäre das U-Boot tiefer als vorher. Es steigt aber auf.'], [t - x, 'vorzeichen', 'Das U-Boot ist noch unter Wasser. Wie zeigst du das?']], schritte: [['Wie viele Meter sind es dann noch bis zur Wasseroberfläche?', t - x], ['Auf welcher Höhe ist das U-Boot also?', x - t]] });
        const e = -t - y + x; return vz(`Ein U-Boot ist auf der Höhe ${mi(-t)} m. Es sinkt ${y} m und steigt dann ${x} m. Auf welcher Höhe ist es?`, e, 'm', 'Sinken macht die Zahl kleiner, Steigen macht sie größer.', `Sinken geht nach unten, also minus: ${mi(-t)} − ${y} = ${mi(-t - y)}. Steigen geht nach oben, also plus: ${mi(-t - y)} + ${x} = ${mi(e)}. Das U-Boot ist auf ${mi(e)} m.`, tab(['Start', `${mi(-t)} m`], ['sinkt', `${y} m`], ['steigt', `${x} m`]), { fallen: [[-t + y + x, 'operation', 'Sinken geht nach unten. Die Zahl wird dabei kleiner.'], [-t - y - x, 'operation', 'Am Ende steigt das U-Boot. Es kommt näher an die 0.'], [-t - y, 'schritt', 'Das ist die Höhe nach dem Sinken. Es steigt danach noch.'], [-e, 'vorzeichen', 'Das U-Boot ist unter Wasser. Wie zeigst du das?']], schritte: [['Auf welcher Höhe ist es nach dem Sinken?', -t - y], [`Jetzt steigt es ${x} m. Auf welcher Höhe ist es?`, e]] });
      }
    ]
  });

  const minusse = n => n % 2 ? 'ungerade' : 'gerade';
  Fertig('negativ.mal', {
    merk: 'Rechne erst ohne Vorzeichen. Gleiche Vorzeichen: Plus. Verschiedene: Minus.',
    clip: [
      ['Minus mal minus ergibt plus. Warum eigentlich?', big('(−1) · (−3) = ?')],
      ['Viermal 3 € Schulden sind 12 € Schulden: 4 · (−3) = −12.', model('−12 €', '−3 €', '−3 €', '−3 €', '−3 €')],
      ['Tauschen geht auch: (−3) · 4 = −12. Plus mal Minus ergibt Minus.', big(['4 · (−3) = −12', '(−3) · 4 = −12'])],
      ['Jetzt ein Muster. Die erste Zahl wird immer 1 kleiner.', big(['[2] · (−3) = −6', '[1] · (−3) = −3', '[0] · (−3) = 0'])],
      ['Das Ergebnis wächst immer um 3. Was ist dann (−1) · (−3)?', big(['2 · (−3) = [−6]', '1 · (−3) = [−3]', '0 · (−3) = [0]', '(−1) · (−3) = [?]']), { frage: ['−3', '3'], ok: 1 }],
      ['3! Nach −6, −3 und 0 kommt 3. So geht das Muster weiter.', big(['1 · (−3) = [−3]', '0 · (−3) = [0]', '(−1) · (−3) = [3]'])],
      ['Rechne erst ohne Vorzeichen. Gleiche Vorzeichen: Plus. Verschiedene: Minus.', tab(['·', '+', '−'], ['+', '+', '−'], ['−', '−', '+'])]
    ],
    zeig: [
      ['Wir rechnen (−3) · 5.', big('(−3) · 5')],
      ['Erst ohne Vorzeichen: 3 · 5 = 15.', big('3 · 5 = 15')],
      ['Jetzt die Vorzeichen: eins ist Minus, eins ist Plus. Das ergibt Minus.', big('[−] und [+] → [−]')],
      ['Also ist (−3) · 5 = −15.', big('(−3) · 5 = −15')]
    ],
    anders: [
      ['5 · (−3) heißt: fünfmal 3 Schritte nach links.', { k: 'nl', min: -18, max: 3, step: 3, marks: { 0: 'Start' } }],
      ['Du landest bei −15.', { k: 'nl', min: -18, max: 3, step: 3, marks: { '-15': 'Ziel' } }],
      ['Ein Minus davor dreht die Richtung um: (−5) · (−3) führt nach rechts.', { k: 'nl', min: -3, max: 18, step: 3, marks: { 15: 'Ziel' } }],
      ['Zweimal umdrehen: Du schaust wieder nach vorn.', big('(−5) · (−3) = 15')]
    ],
    gen: [
      (s, r) => {
        if (s === 3 && r() < .5) { const l = [z(r, 2, 6), z(r, 2, 5), z(r, 2, 6)], v = aus(r, [[-1, -1, 1], [-1, 1, -1], [-1, -1, -1], [1, -1, -1]]), f = l.map((e, i) => e * v[i]), p = f[0] * f[1] * f[2], n = v.filter(e => e < 0).length;
          return vz(`Rechne: ${f.map(kl).join(' · ')}`, p, '', 'Zähle zuerst, wie viele Minuszeichen vorkommen.', `Rechne erst ohne Vorzeichen: ${l.join(' · ')} = ${b(p)}. Je zwei Minus heben sich auf. Bei ${n} Minuszeichen bleibt ${n === 2 ? 'keins' : 'eins'} übrig: ${mi(p)}.`, big(f.map(kl).join(' · ')), { fallen: [[-p, 'vorzeichen', 'Schau auf die Vorzeichen: Je zwei Minuszeichen heben sich auf.'], [f[0] * f[1], 'schritt', 'Der dritte Faktor fehlt noch.'], [f[0] + f[1] + f[2], 'operation', 'Du hast zusammengezählt. Hier wird malgenommen.']], schritte: [[`Wie viel ist ${kl(f[0])} · ${kl(f[1])}?`, f[0] * f[1]], [`Und das mal ${kl(f[2])}?`, p]] }); }
        const k = s === 3 ? 10 : 1, x = s === 3 ? (2 * z(r, 1, 5) + 1) * 5 / k : z(r, 2, [7, 12][s - 1]), y = z(r, 2, [6, 9, 8][s - 1]), [u, v] = s === 1 ? aus(r, [[x, -y], [-x, y]]) : aus(r, [[-x, -y], [-x, -y], [-x, y]]), p = rund(u * v);
        return vz(`Rechne: ${kl(u)} · ${kl(v)}`, p, '', 'Rechne zuerst ohne Vorzeichen. Welches Vorzeichen passt dann?', `Ohne Vorzeichen: ${mi(x)} · ${y} = ${mi(b(p))}. ${u < 0 && v < 0 ? 'Jedes Minus dreht die Richtung um. Zweimal umdrehen führt wieder nach rechts. Gleiche Vorzeichen ergeben Plus' : 'Ein Minus dreht die Richtung um: Du landest links von der 0. Verschiedene Vorzeichen ergeben Minus'}: ${mi(p)}.`, big(`${kl(u)} · ${kl(v)}`), { fallen: [[-p, 'vorzeichen', 'Vergleiche die beiden Vorzeichen noch einmal. Sind sie gleich oder verschieden?'], [rund(u + v), 'operation', 'Du hast zusammengezählt. Hier wird malgenommen.'], ...(k === 10 ? [[p * 10, 'stelle', 'Das Komma ist verrutscht.'], [-p * 10, 'stelle', 'Das Komma ist verrutscht.']] : [])], schritte: [['Rechne ohne Vorzeichen. Was kommt heraus?', b(p)], ['Welches Vorzeichen gehört davor? Schreibe das Ergebnis.', p]] });
      },
      (s, r) => {
        if (s === 1) { const n = z(r, 2, 9), m = z(r, 2, 6); return vz(`In einem Quiz bringt jeder Fehler −${m} Punkte. Du machst ${n} Fehler. Wie viele Punkte ergibt das zusammen?`, -n * m, 'Punkte', `Die −${m} kommt ${n}-mal vor.`, `Du zählst ${n}-mal −${m} zusammen. Das ist ${n} · (−${m}). Ohne Vorzeichen: ${n} · ${m} = ${n * m}. Minuspunkte bleiben Minuspunkte: ${mi(-n * m)} Punkte.`, model('?', ...Array(Math.min(n, 5)).fill(`−${m}`), ...(n > 5 ? ['…'] : [])), { fallen: [[n * m, 'vorzeichen', 'Fehler bringen Minuspunkte. Wie schreibst du das?'], [-n - m, 'operation', 'Die Minuspunkte kommen mehrmals vor. Welche Rechenart passt?']] }); }
        const a = z(r, 2, s === 2 ? 9 : 5), h = s === 2 ? 2 : 3, p = (-a) ** h;
        return vz(`Rechne: (−${a})^{${h}}`, p, '', `Die Zahl wird ${h}-mal als Faktor hingeschrieben.`, `Hoch ${h} heißt: ${h}-mal derselbe Faktor. ${Array(h).fill(`(−${a})`).join(' · ')} = ${mi(p)}. Zwei Minus heben sich auf${h === 2 ? ', darum Plus' : ', das dritte bleibt übrig'}.`, big(`(−${a})^{${h}}`), { fallen: [[-p, 'vorzeichen', 'Schreibe die Faktoren aus und zähle die Minuszeichen.'], [-a * h, 'operation', 'Hoch heißt nicht mal. Die Zahl wird mit sich selbst malgenommen.'], [a * h, 'operation', 'Hoch heißt nicht mal. Die Zahl wird mit sich selbst malgenommen.']], schritte: [[`Wie viel ist (−${a}) · (−${a})?`, a * a], ...(h === 3 ? [[`Und das noch einmal mal (−${a})?`, p]] : [])] });
      }
    ]
  });

  Fertig('negativ.geteilt', {
    merk: 'Teile erst ohne Vorzeichen. Gleiche Vorzeichen: Plus. Verschiedene: Minus.',
    clip: [
      ['Vier Freunde teilen sich 12 € Schulden.', model('−12 €', '?', '?', '?', '?')],
      ['Jeder bekommt gleich viel davon ab.', big('−12 : 4 = ?')],
      ['Was hat jeder danach?', { k: 'zitat', t: 'Habe ich jetzt Geld oder Schulden?' }, { frage: ['3 € Guthaben', '3 € Schulden'], ok: 1 }],
      ['3 € Schulden, also −3. Probe: 4 · (−3) = −12.', model('−12 €', '−3 €', '−3 €', '−3 €', '−3 €')],
      ['Und −12 : (−4)? Frag: Wie oft passt −4 hinein?', model('−12', '−4', '−4', '−4')],
      ['Dreimal! Gleiche Vorzeichen ergeben Plus.', big('−12 : (−4) = 3')],
      ['Und 12 : (−4)? Welche Zahl mal −4 ergibt 12? Es ist −3.', big(['12 : (−4) = −3', '(−3) · (−4) = 12'])],
      ['Teilen ist Malnehmen rückwärts. Darum: gleiche Vorzeichen Plus, verschiedene Minus.', tab([':', '+', '−'], ['+', '+', '−'], ['−', '−', '+'])]
    ],
    zeig: [
      ['Wir rechnen 20 : (−5).', big('20 : (−5)')],
      ['Erst ohne Vorzeichen: 20 : 5 = 4.', big('20 : 5 = 4')],
      ['Die Vorzeichen sind verschieden. Das ergibt Minus.', big('[+] und [−] → [−]')],
      ['Also ist 20 : (−5) = −4.', big('20 : (−5) = −4')]
    ],
    anders: [
      ['20 : (−5) heißt: Welche Zahl mal (−5) ergibt 20? Teilen ist Malnehmen rückwärts.', big('? · (−5) = 20')],
      ['Probiere 4. Das ergibt −20. Das Vorzeichen passt nicht.', big('4 · (−5) = −20')],
      ['Probiere −4. Das ergibt 20. Passt! Also ist 20 : (−5) = −4.', big('(−4) · (−5) = 20')]
    ],
    gen: [
      (s, r) => {
        const k = s === 3 ? 10 : 1, e = s === 3 ? z(r, 11, 49) / k : z(r, 2, [9, 12][s - 1]), y = z(r, 2, [6, 11, 9][s - 1]), x = rund(e * y), [u, v] = s === 1 ? aus(r, [[-x, y], [x, -y]]) : aus(r, [[-x, -y], [-x, -y], [x, -y], [-x, y]]), p = rund(u / v);
        return vz(`Rechne: ${mi(u)} : ${kl(v)}`, p, '', 'Teile zuerst ohne Vorzeichen. Sind die Vorzeichen gleich oder verschieden?', `Teilen ist Malnehmen rückwärts, darum gilt dieselbe Regel. ${mi(x)} : ${y} = ${mi(e)}. ${u < 0 === v < 0 ? 'Gleiche Vorzeichen ergeben Plus' : 'Verschiedene Vorzeichen ergeben Minus'}: ${mi(p)}. Probe: ${kl(p)} · ${kl(v)} = ${mi(u)}.`, big(`${mi(u)} : ${kl(v)}`), { fallen: [[-p, 'vorzeichen', 'Vergleiche die beiden Vorzeichen noch einmal. Sind sie gleich oder verschieden?'], [rund(u - v), 'operation', 'Du hast abgezogen. Hier wird geteilt.'], [rund(u + v), 'operation', 'Du hast zusammengezählt. Hier wird geteilt.'], ...(k === 10 ? [[rund(p * 10), 'stelle', 'Das Komma ist verrutscht.'], [rund(-p * 10), 'stelle', 'Das Komma ist verrutscht.']] : [])], schritte: [['Teile ohne Vorzeichen. Was kommt heraus?', e], ['Welches Vorzeichen gehört davor? Schreibe das Ergebnis.', p]] });
      },
      (s, r) => {
        const e = z(r, 2, [6, 9, 12][s - 1]), y = z(r, 2, [6, 9, 12][s - 1]), [f, v] = s === 1 ? aus(r, [[-e, y], [e, -y]]) : aus(r, [[-e, -y], [-e, y], [e, -y]]), p = f * v, vorn = r() < .5;
        return vz(`Welche Zahl fehlt? ${vorn ? `▢ · ${kl(v)}` : `${kl(v)} · ▢`} = ${mi(p)}`, f, '', 'Rechne rückwärts: Teile das Ergebnis durch die bekannte Zahl.', `Gesucht ist die Zahl, die mal ${kl(v)} genau ${mi(p)} ergibt. Dafür teilst du: ${mi(p)} : ${kl(v)} = ${mi(f)}. ${p < 0 === v < 0 ? 'Gleiche Vorzeichen ergeben Plus' : 'Verschiedene Vorzeichen ergeben Minus'}. Probe: ${kl(f)} · ${kl(v)} = ${mi(p)}.`, big(vorn ? `▢ · ${kl(v)} = ${mi(p)}` : `${kl(v)} · ▢ = ${mi(p)}`), { fallen: [[-f, 'vorzeichen', 'Setze deine Zahl ein. Stimmt das Vorzeichen vom Ergebnis?'], [p - v, 'operation', 'Da steht ein Malzeichen. Rückwärts heißt das: teilen.'], [p * v, 'operation', 'Rückwärts heißt teilen, nicht noch einmal malnehmen.']], schritte: [['Welche Zahl passt, wenn du die Vorzeichen weglässt?', e], ['Welches Vorzeichen braucht sie, damit das Ergebnis stimmt? Schreibe die Zahl.', f]] });
      }
    ]
  });

  Fertig('negativ.klammern', {
    merk: 'Klammer, dann Punkt, dann Strich. Das Vorzeichen bleibt an seiner Zahl kleben.',
    clip: [
      ['Dieselben Zahlen, zwei Ergebnisse. Wieso?', big(['−2 · 3 − 5', '−2 · (3 − 5)'])],
      ['Ohne Klammer: Punkt vor Strich. −2 mal 3 ist −6, dann minus 5: −11.', big(['[−2 · 3] − 5', '−6 − 5 = −11'])],
      ['Und mit Klammer: Was kommt zuerst dran?', big('−2 · (3 − 5)'), { frage: ['3 − 5', '−2 · 3'], ok: 0 }],
      ['Die Klammer! 3 − 5 ist −2.', big(['−2 · [(3 − 5)]', '−2 · [(−2)]'])],
      ['Minus mal minus ergibt plus: 4.', big('−2 · (−2) = 4')],
      ['Die Klammer ändert die Reihenfolge. Darum −11 ohne und 4 mit Klammer.', big(['−2 · 3 − 5 = −11', '−2 · (3 − 5) = 4'])],
      ['Klammer, Punkt, Strich. Und jedes Vorzeichen bleibt bei seiner Zahl.', reihe('Klammer', 'Punkt', 'Strich')]
    ],
    zeig: [
      ['Wir rechnen −4 − 3 · (−2).', big('−4 − 3 · (−2)')],
      ['Punkt vor Strich: 3 · (−2) = −6.', big('−4 − [3 · (−2)]')],
      ['Jetzt steht da −4 − (−6). Aus zwei Minus wird Plus.', big(['−4 − (−6)', '−4 [+] 6'])],
      ['Das Ergebnis ist 2.', strahl(-6, 4, { '-4': 'Start', 2: 'Ziel' })]
    ],
    anders: [
      ['Denk an ein Konto mit −4 €. Drei Schulden von je 2 € werden gestrichen.', tab(['Konto', '−4 €'], ['gestrichen', '3 · (−2 €)'])],
      ['Zusammen fallen 6 € Schulden weg. Das ist wie 6 € mehr.', big('−4 + 6')],
      ['Jetzt sind 2 € auf dem Konto.', big('−4 − 3 · (−2) = 2')]
    ],
    gen: [
      (s, r) => {
        const a = z(r, 2, [9, 12, 20][s - 1]), c = z(r, 2, [5, 7, 9][s - 1]), d = z(r, 2, [6, 8, 9][s - 1]);
        const [x, op, u, v] = s === 1 ? [a, 1, c, -d] : s === 2 ? aus(r, [[-a, -1, c, -d], [a, -1, c, -d], [-a, 1, -c, -d]]) : [-a, -1, -c, -d], p = u * v, e = x + op * p;
        if (s === 3) { const f = z(r, 2, 6), g = z(r, 3, 9), q = c * -d, w = f * -g, E = q - w; return vz(`Rechne: ${c} · (${mi(-d)}) − ${f} · (${mi(-g)})`, E, '', 'Zuerst beide Malaufgaben, dann der Strich dazwischen.', `Punkt vor Strich: ${c} · (${mi(-d)}) = ${mi(q)} und ${f} · (${mi(-g)}) = ${mi(w)}. Dazwischen steht Minus: ${mi(q)} − (${mi(w)}). Minus eine negative Zahl wird zu Plus: ${mi(q)} + ${-w} = ${mi(E)}.`, big(`${c} · (${mi(-d)}) − ${f} · (${mi(-g)})`), { fallen: [[q + w, 'vorzeichen', 'Vor der zweiten Malaufgabe steht ein Minus. Ihr Ergebnis ist auch negativ.'], [-E, 'vorzeichen', seite], [(q - f) * -g, 'vorrang', 'Du hast von links nach rechts gerechnet. Punkt kommt vor Strich.']], schritte: [[`Wie viel ist ${c} · (${mi(-d)})?`, q], [`Wie viel ist ${f} · (${mi(-g)})?`, w], [`Rechne ${mi(q)} − (${mi(w)}). Was kommt heraus?`, E]] }); }
        const o = op > 0 ? '+' : '−', T = `${mi(x)} ${o} ${kl(u)} · ${kl(v)}`;
        return vz(`Rechne: ${T}`, e, '', 'Punkt vor Strich: Welche Zahlen gehören zusammen?', `Punkt vor Strich, also zuerst mal: ${kl(u)} · ${kl(v)} = ${mi(p)}${p > 0 ? ', denn minus mal minus ergibt plus' : ''}. Dann ${mi(x)} ${o} ${kl(p)}${p > 0 ? '' : op > 0 ? '. Plus eine negative Zahl geht nach links: ' + mi(x) + ' − ' + -p : '. Minus eine negative Zahl wird zu Plus: ' + mi(x) + ' + ' + -p} = ${mi(e)}.`, big(T), { fallen: [[(x + op * u) * v, 'vorrang', 'Du hast von links nach rechts gerechnet. Punkt kommt vor Strich.'], [x - op * p, 'vorzeichen', 'Prüfe die Vorzeichen: erst bei der Malaufgabe, dann beim Strich davor.'], [-e, 'vorzeichen', seite], [p, 'schritt', `Das ist die Malaufgabe. Die ${mi(x)} fehlt noch.`]], schritte: [[`Wie viel ist ${kl(u)} · ${kl(v)}?`, p], [`Rechne ${mi(x)} ${o} ${kl(p)}. Was kommt heraus?`, e]] });
      },
      (s, r) => {
        const f = z(r, 2, [5, 7, 9][s - 1]), u = z(r, 1, 9), v = u + z(r, 1, [5, 7, 9][s - 1]), w = z(r, 2, 15), m = u - v;
        if (s === 1) return vz(`Rechne: ${f} · (${u} − ${v})`, f * m, '', 'Die Klammer kommt zuerst dran.', `Was in der Klammer steht, gehört zusammen. Darum zuerst ${u} − ${v} = ${mi(m)}. Dann ${f} · ${kl(m)} = ${mi(f * m)}. Verschiedene Vorzeichen ergeben Minus.`, big(`${f} · (${u} − ${v})`), { fallen: [[f * u - v, 'vorrang', 'Rechne zuerst die Klammer aus. Dann kommt das Malnehmen.'], [-f * m, 'vorzeichen', `Rechne die Klammer noch einmal. Liegt ${u} − ${v} über oder unter 0?`], [m, 'schritt', `Das ist die Klammer. Sie wird noch mal ${f} genommen.`]], schritte: [[`Was ergibt die Klammer: ${u} − ${v}?`, m], [`Und das mal ${f}?`, f * m]] });
        const e = -f * m - (s === 3 ? w : 0), T = `−${f} · (${u} − ${v})${s === 3 ? ` − ${w}` : ''}`;
        return vz(`Rechne: ${T}`, e, '', 'Die Klammer kommt zuerst dran.', `Was in der Klammer steht, gehört zusammen. Darum zuerst ${u} − ${v} = ${mi(m)}. Dann −${f} · ${kl(m)} = ${-f * m}, denn minus mal minus ergibt plus.${s === 3 ? ` Zuletzt der Strich: ${-f * m} − ${w} = ${mi(e)}.` : ''}`, big(T), { fallen: [[f * m - (s === 3 ? w : 0), 'vorzeichen', 'Klammer und Faktor sind beide negativ. Was ergibt minus mal minus?'], [-f * u - v - (s === 3 ? w : 0), 'vorrang', 'Rechne zuerst die Klammer aus. Dann kommt das Malnehmen.'], ...(s === 3 ? [[-f * m, 'schritt', `Die letzte Zahl fehlt noch: minus ${w}.`], [-f * (m - w), 'vorrang', `Die ${w} steht nicht in der Klammer. Sie kommt zum Schluss dran.`]] : [])], schritte: [[`Was ergibt die Klammer: ${u} − ${v}?`, m], [`Wie viel ist −${f} · ${kl(m)}?`, -f * m], ...(s === 3 ? [[`Ziehe noch ${w} ab. Was kommt heraus?`, e]] : [])] });
      }
    ]
  });

  // ---------- Zufall ----------
  /** Bruchantwort */
  const bruch = (q, a, n, hint, why, pic, x) => zahl(q, a / n, '', hint, why, pic, { frac: true, show: brT(a, n), ...x });
  const kuerz = (a, n) => ggt(a, n) > 1 ? `{${a}/${n}} = ${br(a, n)}` : `{${a}/${n}}`;
  const PRIM = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29];

  Fertig('zufall.laplace', {
    merk: 'Ist alles gleich wahrscheinlich? Dann teile, was dir hilft, durch alles, was passieren kann.',
    clip: [
      ['Wie gut ist deine Chance? Zwei Zahlen verraten es.', { k: 'dice' }],
      ['Erste Zahl: alles, was passieren kann. Hier 6 Seiten, alle gleich wahrscheinlich.', big('6 mögliche')],
      ['Du willst eine gerade Zahl. Zähle, was dir hilft.', big(['1 [2] 3 [4] 5 [6]', '3 günstige'])],
      ['3 günstige durch 6 mögliche: Die Chance ist {3/6}.', big(['{günstige/mögliche}', '= {3/6} = {1/2}'])],
      ['Im Beutel: 2 rote und 5 blaue Kugeln. Wie wahrscheinlich ist Rot?', { k: 'balls', red: 2, blue: 5 }, { frage: ['{2/5}', '{2/7}'], ok: 1 }],
      ['{2/7}! Möglich sind alle 7 Kugeln, auch die roten.', big(['2 günstige', '7 mögliche', '{2/7}'])],
      ['Günstige durch mögliche. Das gilt, wenn alles gleich wahrscheinlich ist.', big('{günstige/mögliche}')]
    ],
    zeig: [
      ['Im Beutel sind 3 rote und 5 blaue Kugeln. Wie wahrscheinlich ist Rot?', { k: 'balls', red: 3, blue: 5 }],
      ['Zuerst alle Kugeln zählen: 3 + 5 = 8. So viele Möglichkeiten gibt es.', big('8 mögliche')],
      ['Dann die passenden: 3 Kugeln sind rot.', big('3 günstige')],
      ['Günstige durch mögliche. Die Chance ist {3/8}.', big('{3/8}')]
    ],
    anders: [
      ['3 rote und 5 blaue Kugeln im Beutel: Mach daraus ein Glücksrad. Jede Kugel bekommt ein gleich großes Feld.', { k: 'wheel', cells: ['pink', 'blau', 'blau', 'pink', 'blau', 'pink', 'blau', 'blau'] }],
      ['Das Rad hat 8 Felder. 3 davon gehören zu den roten Kugeln.', big('3 von 8 Feldern')],
      ['Der rote Anteil ist {3/8}. So groß ist die Chance auf Rot.', { k: 'bars', rows: [[3, 8]] }]
    ],
    gen: [
      (s, r) => {
        const a = z(r, 2, [4, 6, 7][s - 1]), c = z(r, 2, [5, 8, 9][s - 1]) + (s > 1 ? 1 : 0), c2 = c === a ? c + 1 : c;
        if (s < 3) { const n = a + c2, rot = r() < .5, g = rot ? a : c2, f = rot ? 'Rot' : 'Blau';
          return bruch(`Im Beutel sind ${a} rote und ${c2} blaue Kugeln. Du ziehst eine Kugel, ohne hinzusehen. Wie wahrscheinlich ist ${f}?`, g, n, 'Wie viele Kugeln sind es insgesamt? Wie viele davon passen?', `Jede Kugel ist gleich wahrscheinlich. Möglich sind alle ${a} + ${c2} = ${n} Kugeln. Günstig sind die ${g} ${rot ? 'roten' : 'blauen'}. Günstige durch mögliche: ${kuerz(g, n)}.`, { k: 'balls', red: a, blue: c2 }, {
            fallen: [[g / (n - g), 'begriff', 'Du hast Rot und Blau miteinander verglichen. Unten im Bruch stehen alle Kugeln.'], [(n - g) / n, 'ablesen', `Das ist die Chance auf die andere Farbe. Gesucht ist ${f}.`], [1 / n, 'begriff', 'Das ist die Chance auf eine ganz bestimmte Kugel. Hier passen mehrere.'], [g, 'schritt', 'So viele Kugeln passen. Teile noch durch alle Kugeln.']],
            schritte: [['Wie viele Kugeln sind im Beutel?', n], [`Wie viele davon sind ${rot ? 'rot' : 'blau'}?`, g], ['Günstige durch mögliche: Welcher Bruch ist das?', g / n]] }); }
        const e = z(r, 2, 8), n = a + c2 + e, [f, g] = aus(r, [['Rot', a], ['Blau', c2], ['Gelb', e]]);
        return bruch(`Du ziehst eine Kugel aus diesem Beutel, ohne hinzusehen. Wie wahrscheinlich ist ${f}?`, g, n, 'Alle drei Farben gehören zu den möglichen Kugeln.', `Möglich sind alle Kugeln, egal welche Farbe: ${a} + ${c2} + ${e} = ${n}. Günstig ${g === 1 ? 'ist nur die eine' : `sind nur die ${g}`} in ${f}. Günstige durch mögliche: ${kuerz(g, n)}.`, tab(['Farbe', 'Rot', 'Blau', 'Gelb'], ['Kugeln', a, c2, e]), {
          fallen: [[g / (n - g), 'begriff', `Du hast ${f} mit den anderen Farben verglichen. Unten im Bruch stehen alle Kugeln.`], [1 / 3, 'regel', 'Es gibt drei Farben, aber sie sind nicht gleich oft im Beutel.'], [1 / n, 'begriff', 'Das ist die Chance auf eine ganz bestimmte Kugel.'], [g, 'schritt', 'So viele Kugeln passen. Teile noch durch alle Kugeln.']],
          schritte: [['Wie viele Kugeln sind im Beutel?', n], ['Wie viele davon passen?', g], ['Günstige durch mögliche: Welcher Bruch ist das?', g / n]] });
      },
      (s, r) => {
        const n = [6, aus(r, [8, 10, 12]), aus(r, [15, 20, 25, 30])][s - 1], alle = Array.from({ length: n }, (_, i) => i + 1), k = z(r, 2, n - 2), v = z(r, 3, n === 8 ? 4 : 5);
        const E = { groß: [`eine Zahl größer als ${k}`, i => i > k, [n - k + 1, 'ablesen', `„Größer als ${k}“ heißt: Die ${k} selbst zählt nicht mit.`]], klein: [`eine Zahl kleiner als ${k + 1}`, i => i < k + 1, [k + 1, 'ablesen', `„Kleiner als ${k + 1}“ heißt: Die ${k + 1} selbst zählt nicht mit.`]],
          gerade: [s === 1 ? 'eine ungerade Zahl' : 'eine gerade Zahl', i => i % 2 === (s === 1 ? 1 : 0), [2, 'ablesen', 'Schreibe alle Zahlen auf und kreise die passenden ein. Es sind mehr.']], viel: [`ein Vielfaches von ${v}`, i => i % v === 0, [Math.floor(n / v) - 1, 'ablesen', `Schreibe die ${v}er-Reihe auf. Die ${v} selbst gehört dazu.`]], prim: ['eine Primzahl', i => PRIM.includes(i), [PRIM.filter(p => p <= n).length + 1, 'begriff', 'Die 1 ist keine Primzahl. Eine Primzahl hat genau zwei Teiler.']] };
        const [name, passt, falle] = E[aus(r, [['groß', 'klein', 'gerade'], ['groß', 'klein', 'viel', 'gerade'], ['viel', 'prim', 'viel', 'groß']][s - 1])], l = alle.filter(passt), g = l.length;
        return bruch(s === 1 ? `Du würfelst einmal. Wie wahrscheinlich ist ${name}?` : `In einer Dose liegen Kugeln mit den Zahlen 1 bis ${n}. Du ziehst eine. Wie wahrscheinlich ist ${name}?`, g, n, 'Schreibe zuerst alle passenden Zahlen auf.', `Jede Zahl ist gleich wahrscheinlich. Es passen ${l.join(', ').length > 45 ? `${l.slice(0, 3).join(', ')}, … ${l.at(-1)}` : l.join(', ')}. Das sind ${g} günstige von ${n} möglichen: ${kuerz(g, n)}.`, s === 1 ? { k: 'dice' } : tab(['Zahlen', `1 bis ${n}`]), {
          fallen: [[falle[0] / n, falle[1], falle[2]], [1 / n, 'begriff', 'Das ist die Chance auf eine einzige Zahl. Hier passen mehrere.'], [g / (n - g), 'begriff', 'Unten im Bruch stehen alle möglichen Zahlen, auch die passenden.'], [(n - g) / n, 'ablesen', 'Das ist die Chance, dass es nicht klappt.'], [g, 'schritt', 'So viele Zahlen passen. Teile noch durch alle Zahlen.']],
          schritte: [['Wie viele Zahlen sind möglich?', n], ['Wie viele davon passen?', g], ['Günstige durch mögliche: Welcher Bruch ist das?', g / n]] });
      }
    ]
  });

  Fertig('zufall.gegen', {
    merk: 'Chance für das Gegenteil: 1 minus die Chance. In Prozent: 100 % minus.',
    clip: [
      ['30 % Regen. Wie sicher ist dann die Radtour?', { k: 'hundreds', list: [['Regen', 30]] }],
      ['Entweder es regnet oder es bleibt trocken.', { k: 'torte', list: [['Regen', 30, 'blau'], ['trocken', 70, 'gelb']] }],
      ['Was anderes gibt es nicht. Zusammen sind es 100 %.', { k: 'torte', list: [['30 %', 30, 'blau'], ['?', 70, 'gelb']] }],
      ['Wie groß ist die Chance auf trocken?', { k: 'torte', list: [['30 %', 30, 'blau'], ['?', 70, 'gelb']] }, { frage: ['70 %', '50 %'], ok: 0 }],
      ['70 %, denn 100 − 30 = 70. Zwei Möglichkeiten heißt nicht 50 zu 50.', { k: 'torte', list: [['30 %', 30, 'blau'], ['70 %', 70, 'gelb']] }],
      ['Jetzt ein Würfel: Eine 6 hat {1/6}. Alles zusammen ist {6/6}, also 1.', big(['eine 6: {1/6}', 'alles: {6/6} = 1'])],
      ['Keine 6 ist der Rest: {6/6} − {1/6} = {5/6}.', big('{6/6} − {1/6} = {5/6}')],
      ['Das Gegenteil heißt Gegenereignis. Rechne 1 minus oder 100 % minus.', big(['1 − Chance', '100 % − Chance'])]
    ],
    zeig: [
      ['Die Chance auf einen Gewinn ist {3/8}. Wie wahrscheinlich ist eine Niete?', { k: 'bars', rows: [[3, 8]] }],
      ['Gewinn und Niete zusammen sind sicher. Sicher heißt 1, also {8/8}.', tab(['Gewinn', 'Niete', 'zusammen'], ['3/8', '…', '8/8'])],
      ['Zieh den Gewinn ab: {8/8} − {3/8}.', big('{8/8} − {3/8}')],
      ['Die Chance auf eine Niete ist {5/8}.', big('{5/8}')]
    ],
    anders: [
      ['Stell dir 8 Lose vor. 3 davon gewinnen.', { k: 'balls', red: 3, blue: 5 }],
      ['Die anderen 5 sind Nieten. Zähle sie ab.', big('8 − 3 = 5')],
      ['5 von 8 Losen sind Nieten: {5/8}.', { k: 'bars', rows: [[5, 8]] }]
    ],
    gen: [
      (s, r) => {
        if (s === 2) { const p = aus(r, [5, 12, 15, 18, 24, 35, 42, 55, 65, 85]), [A, B, u] = aus(r, [['dass es morgen regnet', 'dass es trocken bleibt', 'Regen'], ['dass der Bus zu spät kommt', 'dass er nicht zu spät kommt', 'zu spät'], ['dass ein Los gewinnt', 'dass es eine Niete ist', 'Gewinn']]);
          return zahl(`Die Wahrscheinlichkeit, ${A}, beträgt ${p} %. Wie wahrscheinlich ist es, ${B}?`, 100 - p, '%', 'Beides zusammen ist sicher. Wie viel Prozent sind das?', `Eins von beiden passiert sicher. Sicher heißt 100 %. Für das Gegenteil bleibt der Rest: 100 % − ${p} % = ${100 - p} %.`, model('100 %', `${u} ${p} %`, '?'), { fallen: [[p, 'begriff', 'Das wäre dieselbe Chance noch einmal. Zusammen müssen es 100 % sein.'], [50, 'regel', 'Zwei Möglichkeiten sind nicht automatisch gleich wahrscheinlich.'], [110 - p, 'rechnen', 'Rechne die Probe: Beides zusammen muss genau 100 % ergeben.'], [90 - p, 'rechnen', 'Rechne die Probe: Beides zusammen muss genau 100 % ergeben.']].filter(f => f[0] > 0) }); }
        if (s === 1) { const n = aus(r, [5, 6, 7, 8, 9, 10]); let a = z(r, 1, n - 1); if (2 * a === n) a--; return bruch(`An einem Glücksrad gewinnst du mit der Wahrscheinlichkeit {${a}/${n}}. Wie wahrscheinlich ist es, dass du nicht gewinnst?`, n - a, n, 'Gewinnen und nicht gewinnen ergeben zusammen 1.', `Du gewinnst oder du gewinnst nicht. Eins davon passiert sicher. Sicher heißt 1, also {${n}/${n}}. Für „nicht gewinnen“ bleibt der Rest: {${n}/${n}} − {${a}/${n}} = ${kuerz(n - a, n)}.`, { k: 'bars', rows: [[a, n]] }, { fallen: [[a / n, 'begriff', 'Das ist die Chance zu gewinnen. Gesucht ist der Rest.'], [n - a, 'schritt', `So viele von ${n} Teilen bleiben übrig. Schreibe das als Bruch.`], [.5, 'regel', 'Zwei Möglichkeiten sind nicht automatisch gleich wahrscheinlich.']], schritte: [[`Das Ganze sind ${n} Teile. ${a} davon ${a === 1 ? 'gewinnt' : 'gewinnen'}. Wie viele bleiben?`, n - a], ['Welcher Bruch ist das vom Ganzen?', (n - a) / n]] }); }
        const a = z(r, 2, 7), c = z(r, 2, 8), e = z(r, 2, 8), n = a + c + e, [f, g] = aus(r, [['rot', a], ['blau', c], ['gelb', e]]);
        return bruch(`Du ziehst eine Kugel aus diesem Beutel. Wie wahrscheinlich ist es, dass sie nicht ${f} ist?`, n - g, n, `Wie wahrscheinlich ist es, dass sie ${f} ist? Was bleibt dann bis 1 übrig?`, `Von den ${n} Kugeln sind ${g} ${f}. Die Chance auf ${f[0].toUpperCase() + f.slice(1)} ist also {${g}/${n}}. „Nicht ${f}“ ist das Gegenteil, also der Rest bis 1: {${n}/${n}} − {${g}/${n}} = ${kuerz(n - g, n)}.`, tab(['Farbe', 'Rot', 'Blau', 'Gelb'], ['Kugeln', a, c, e]), { fallen: [[g / n, 'begriff', `Das ist die Chance, dass sie ${f} ist. Gesucht ist das Gegenteil.`], [2 / 3, 'regel', 'Zwei von drei Farben passen, aber die Farben sind nicht gleich oft im Beutel.'], [g / (n - g), 'begriff', 'Unten im Bruch stehen alle Kugeln.'], [(n - g) / g, 'begriff', 'Unten im Bruch stehen alle Kugeln.']], schritte: [['Wie viele Kugeln sind im Beutel?', n], [`Wie viele sind nicht ${f}?`, n - g], ['Welcher Bruch ist das?', (n - g) / n]] });
      },
      (s, r) => {
        const k = z(r, 3, 5), m = z(r, 2, 4), wort = ['', '', 'beide', 'alle drei', 'alle vier'][m];
        const [E, ja, f, g] = aus(r, s === 1 ? [
          ['eine 6', 'keine 6', ['eine 1', 'regel', 'Und was ist mit 2, 3, 4 und 5? Auch dann ist es keine 6.'], ['keine 1', 'ablesen', 'Bei einer 6 wäre das auch erfüllt. Das Gegenteil darf dann nie passen.']],
          ['eine gerade Zahl', 'eine ungerade Zahl', ['eine 1', 'regel', 'Das ist ein Teil davon. Es gibt noch mehr Zahlen, die nicht gerade sind.'], ['eine 2', 'ablesen', 'Die 2 ist gerade. Das Gegenteil darf dann nicht passen.']],
          ['eine Zahl kleiner als 3', 'eine 3 oder mehr', ['eine Zahl größer als 3', 'ablesen', 'Was ist, wenn genau die 3 fällt? Eine von beiden Seiten muss passen.'], ['eine 3', 'regel', 'Das ist ein Teil davon. Es gibt noch mehr Zahlen, die nicht kleiner als 3 sind.']],
          ['eine Zahl größer als 4', 'eine 4 oder weniger', ['eine Zahl kleiner als 4', 'ablesen', 'Was ist, wenn genau die 4 fällt? Eine von beiden Seiten muss passen.'], ['eine 4', 'regel', 'Das ist ein Teil davon. Es gibt noch mehr Zahlen, die nicht größer als 4 sind.']]]
          : s === 2 ? [[`mindestens ${k} Augen`, `höchstens ${k - 1} Augen`, [`höchstens ${k} Augen`, 'ablesen', `Die ${k} selbst gehört schon zu „mindestens ${k}“. Sie darf nicht zweimal passen.`], [`genau ${k} Augen`, 'begriff', `Die ${k} gehört schon zu „mindestens ${k}“.`]],
            [`höchstens ${k} Augen`, `mindestens ${k + 1} Augen`, [`mindestens ${k} Augen`, 'ablesen', `Die ${k} selbst gehört schon zu „höchstens ${k}“. Sie darf nicht zweimal passen.`], [`genau ${k} Augen`, 'begriff', `Die ${k} gehört schon zu „höchstens ${k}“.`]]]
            : [[`${wort} Münzen zeigen Kopf`, 'mindestens eine zeigt Zahl', [`${wort} zeigen Zahl`, 'regel', 'Was ist, wenn eine Kopf zeigt und eine Zahl? Dieser Fall fehlt.'], ['genau eine zeigt Zahl', 'ablesen', 'Es können auch mehrere Zahl zeigen. Diese Fälle fehlen.']],
              ['mindestens eine zeigt Kopf', `${wort} zeigen Zahl`, ['genau eine zeigt Kopf', 'begriff', '„Mindestens eine“ enthält auch „genau eine“. Das ist kein Gegenteil.'], ['mindestens eine zeigt Zahl', 'regel', 'Eine Kopf, eine Zahl: Dann würde beides passen. Das darf beim Gegenteil nicht sein.']]]);
        return wahl(r, s === 3 ? `Du wirfst ${m} Münzen. Was ist das Gegenereignis zu „${E}“?` : `Du würfelst einmal. Was ist das Gegenereignis zu „${E}“?`, ja, [f, g], 'Es muss immer genau eins von beiden eintreten.', s === 1 ? `Das Gegenereignis ist alles, was nicht zu „${E}“ gehört. Mit „${ja}“ zusammen sind alle 6 Seiten abgedeckt. Keine Seite passt zu beiden.`
          : s === 2 ? (E.startsWith('mindestens') ? `„Mindestens ${k}“ sind die Zahlen ${k} bis 6. Übrig bleiben 1 bis ${k - 1}. Das ist „${ja}“.` : `„Höchstens ${k}“ sind die Zahlen 1 bis ${k}. Übrig ${k === 5 ? 'bleibt nur die 6' : `bleiben ${k + 1} bis 6`}. Das ist „${ja}“.`) + ' Jede Zahl passt zu genau einem von beiden.'
            : (E.startsWith('mindestens') ? `„Mindestens eine zeigt Kopf“ stimmt nur dann nicht, wenn keine Münze Kopf zeigt. Dann zeigen ${wort} Zahl.` : `Das Gegenteil von „${wort} zeigen Kopf“ ist: Nicht ${wort} zeigen Kopf. Dann zeigt mindestens eine Zahl.`) + ' Eins von beiden trifft immer zu, nie beides.', s === 3 ? tab(['Münzen', `${m}`], ['Seiten', 'Kopf, Zahl']) : { k: 'dice' });
      }
    ]
  });

  Fertig('zufall.summe', {
    merk: 'Beim Wort „oder“ zählst du zusammen. Aber zähle nichts doppelt.',
    clip: [
      ['Blau gewinnt. Pink gewinnt auch. Wie gut ist das?', { k: 'wheel', cells: ['blau', 'gelb', 'pink', 'gelb', 'blau', 'gelb', 'blau', 'gelb'] }],
      ['Blau hat 3 von 8 Feldern. Pink hat 1 von 8.', big(['Blau: {3/8}', 'Pink: {1/8}'])],
      ['Blau oder Pink: Was machst du mit den Brüchen?', big('{3/8} ? {1/8}'), { frage: ['malnehmen', 'zusammenzählen'], ok: 1 }],
      ['Zusammenzählen! Das sind 4 von 8 Feldern.', big('{3/8} + {1/8} = {4/8}')],
      ['Der Nenner bleibt 8. Das Rad ist ja nicht gewachsen.', { k: 'bars', rows: [[4, 8]] }],
      ['Deine Chance: genau die Hälfte.', big('{4/8} = {1/2}')],
      ['Achtung beim Würfel: gerade oder größer als 4? Die 6 passt zu beidem.', big(['gerade: 2, 4, [6]', 'über 4: 5, [6]'])],
      ['Sie zählt genau einmal: 2, 4, 5, 6. Beim Wort „oder“ zusammenzählen, nichts doppelt.', big(['2, 4, 5, 6', '{4/6}'])]
    ],
    zeig: [
      ['Ein Rad hat 10 Felder: 3 blaue, 2 pinke, 5 gelbe. Du gewinnst bei Blau oder Pink.', { k: 'wheel', cells: ['blau', 'gelb', 'pink', 'gelb', 'blau', 'gelb', 'pink', 'gelb', 'blau', 'gelb'] }],
      ['Blau hat die Chance {3/10}, Pink hat {2/10}.', tab(['Farbe', 'Blau', 'Pink'], ['Chance', '3/10', '2/10'])],
      ['Oder heißt hier: zusammenzählen. {3/10} + {2/10} = {5/10}.', big('{3/10} + {2/10}')],
      ['Deine Chance ist {5/10}, also {1/2}.', big('{5/10} = {1/2}')]
    ],
    anders: [
      ['Von 10 Feldern gewinnen 3 blaue und 2 pinke. Male alle Gewinnfelder in einer Farbe an: grün.', { k: 'wheel', cells: ['green', 'gelb', 'green', 'gelb', 'green', 'gelb', 'green', 'gelb', 'green', 'gelb'] }],
      ['Jetzt zählst du ab: 5 von 10 Feldern sind grün.', big('5 von 10')],
      ['Das ist die Hälfte.', { k: 'bars', rows: [[5, 10], [1, 2]] }]
    ],
    gen: [
      (s, r) => {
        const n = [aus(r, [6, 8]), aus(r, [8, 10, 12]), 12][s - 1], a = z(r, 1, [2, 4, 4][s - 1]), c = z(r, 1, [2, 3, 3][s - 1]), e = s === 3 ? z(r, 1, 2) : 0, g = a + c + (s === 3 ? e : 0), F = s === 3 ? ['Blau', 'Pink', 'Grün'] : ['Blau', 'Pink'];
        const cells = mische(r, [...Array(a).fill('blau'), ...Array(c).fill('pink'), ...Array(e).fill('green'), ...Array(n - g).fill('gelb')]);
        const nenner = [g / (n * F.length), 'regel', 'Du hast auch die unteren Zahlen zusammengezählt. Das Rad hat aber immer noch gleich viele Felder.'];
        return bruch(`Du drehst das Glücksrad einmal. Wie wahrscheinlich ist ${F.slice(0, -1).join(', ')} oder ${F.at(-1)}?`, g, n, 'Wie viele Felder helfen dir? Wie viele gibt es insgesamt?', `Bei „oder“ helfen dir alle diese Felder. Zähl sie zusammen: ${[a, c, ...(e ? [e] : [])].map(x => `{${x}/${n}}`).join(' + ')} = ${kuerz(g, n)}. Der Nenner bleibt ${n}, denn das Rad hat immer noch ${n} Felder.`, { k: 'wheel', cells }, { fallen: [[a / n, 'schritt', `Das ist die Chance auf Blau allein. Auch ${s === 3 ? 'Pink und Grün helfen' : 'Pink hilft'} dir.`], [c / n, 'schritt', 'Das ist die Chance auf Pink allein. Andere Farben helfen dir auch.'], nenner, [a * c / (n * n), 'operation', 'Du hast malgenommen. Bei „oder“ kommen Felder dazu.'], [(n - g) / n, 'ablesen', 'Das ist die Chance auf die anderen Felder.'], [g, 'schritt', 'So viele Felder passen. Teile noch durch alle Felder.']], schritte: [['Wie viele Felder hat das Rad?', n], ['Wie viele Felder haben eine passende Farbe?', g], ['Welcher Bruch ist das?', g / n]] });
      },
      (s, r) => {
        if (s === 1) { const p = 5 * z(r, 1, 3), q = 5 * z(r, 4, 8); return zahl(`Tombola: ${p} % der Lose sind Hauptpreise, ${q} % sind Trostpreise. Du ziehst ein Los. Wie wahrscheinlich ist ein Preis?`, p + q, '%', 'Beide Preise helfen dir. Ein Los hat höchstens einen Preis.', `Ein Los ist Hauptpreis oder Trostpreis, nie beides. Darum zählst du bei „oder“ beide Anteile zusammen: ${p} % + ${q} % = ${p + q} %.`, model('100 %', `${p} %`, `${q} %`, 'Niete'), { fallen: [[100 - p - q, 'ablesen', 'Das ist die Chance auf eine Niete.'], [q - p, 'operation', 'Du hast abgezogen. Beide Preise helfen dir aber.'], [(p + q) / 2, 'operation', 'Du hast den Durchschnitt genommen. Beide Chancen kommen zusammen.'], [100 - q, 'ablesen', 'Welche Teile vom Streifen sind ein Preis?']] }); }
        if (s === 2) { const n = aus(r, [9, 11, 12, 15, 20]), a = z(r, 2, 4), c = z(r, 1, 4); return bruch(`Ein Glücksrad zeigt Rot mit {${a}/${n}} und Blau mit {${c}/${n}}. Wie wahrscheinlich ist Rot oder Blau?`, a + c, n, 'Beide Farben helfen dir. Der Nenner sagt, wie viele Felder es gibt.', `Ein Feld ist rot oder blau, nie beides. Darum zählst du zusammen: {${a}/${n}} + {${c}/${n}} = ${kuerz(a + c, n)}. Der Nenner bleibt ${n}: Das Rad hat nicht mehr Felder bekommen.`, tab(['Farbe', 'Rot', 'Blau'], ['Chance', `${a}/${n}`, `${c}/${n}`]), { fallen: [[(a + c) / (2 * n), 'regel', 'Du hast auch die unteren Zahlen zusammengezählt. Das Rad hat aber gleich viele Felder wie vorher.'], [a * c / (n * n), 'operation', 'Du hast malgenommen. Bei „oder“ kommen Felder dazu.'], [(n - a - c) / n, 'ablesen', 'Das ist die Chance auf die anderen Farben.'], [a + c, 'schritt', 'Das ist der Zähler. Der Nenner fehlt noch.']], schritte: [['Wie viele Teile sind Rot und Blau zusammen?', a + c], [`Es gibt ${n} Teile. Welcher Bruch ist das?`, (a + c) / n]] }); }
        const n = aus(r, [10, 12, 16, 20]), k = n - z(r, 3, 6), l = Array.from({ length: n }, (_, i) => i + 1), g = l.filter(i => i % 2 === 0 || i > k), A = n / 2, B = n - k, beide = A + B - g.length;
        return bruch(`Kugeln tragen die Zahlen 1 bis ${n}. Du ziehst eine. Wie wahrscheinlich ist eine gerade Zahl oder eine Zahl größer als ${k}?`, g.length, n, 'Schreibe die passenden Zahlen auf. Jede Zahl zählt höchstens einmal.', `Gerade sind ${A} Zahlen. Größer als ${k} sind ${B} Zahlen, aber ${beide} davon ${beide === 1 ? 'ist' : 'sind'} gerade und schon gezählt. Neu ${B - beide === 1 ? 'ist' : 'sind'} nur ${B - beide}. Zusammen ${A} + ${B - beide} = ${g.length} von ${n}: ${kuerz(g.length, n)}.`, tab(['gerade', `größer als ${k}`], [`2, 4, … ${n}`, `${k + 1} bis ${n}`]), { fallen: [[(A + B) / n, 'regel', 'Manche Zahlen sind gerade und auch groß genug. Du hast sie doppelt gezählt.'], [beide / n, 'begriff', 'Das sind die Zahlen, bei denen beides stimmt. Bei „oder“ reicht eins davon.'], [A / n, 'schritt', `Das sind die geraden Zahlen. Es fehlen noch welche über ${k}.`], [g.length, 'schritt', 'So viele Zahlen passen. Teile noch durch alle Zahlen.']], schritte: [[`Wie viele gerade Zahlen gibt es von 1 bis ${n}?`, A], [`Wie viele ungerade Zahlen sind größer als ${k}?`, g.length - A], ['Wie viele Zahlen passen zusammen?', g.length], ['Welcher Bruch ist das?', g.length / n]] });
      }
    ]
  });

  const wege = S => 6 - b(S - 7);
  Fertig('zufall.augen', {
    merk: 'Rot 2 und Blau 5 ist etwas anderes als Rot 5 und Blau 2. Zähle beide.',
    clip: [
      ['Zwei Würfel: Die Summe 7 kommt sechsmal so oft wie die 12!', big('7 oder 12?')],
      ['Ein roter und ein blauer Würfel: 6 mal 6 sind 36 Ergebnisse.', { k: 'matrix' }],
      ['Für die 12 brauchst du 6 und 6. Das ist ein einziger Weg.', big('6 + 6 = 12')],
      ['Für die 3 gehen 1 + 2 und 2 + 1. Ist das ein Weg?', big(['1 + 2', '2 + 1']), { frage: ['zwei Wege', 'ein Weg'], ok: 0 }],
      ['Zwei! Rot und Blau sind verschiedene Würfel.', tab(['Rot', 1, 2], ['Blau', 2, 1])],
      ['Zur 7 passt zu jeder roten Zahl genau eine blaue. Das sind 6 Wege.', reihe('1 + 6', '2 + 5', '3 + 4', '4 + 3', '5 + 2', '6 + 1')],
      ['6 von 36: Die Chance auf die 7 ist {1/6}. Bei der 12 ist es 1 von 36.', big(['7: {6/36} = {1/6}', '12: {1/36}'])]
    ],
    zeig: [
      ['Wie wahrscheinlich ist die Summe 5 mit zwei Würfeln?', { k: 'matrix' }],
      ['Es gibt 6 · 6 = 36 Ergebnisse. Alle sind gleich wahrscheinlich.', big('6 · 6 = 36')],
      ['Zur 5 führen 1 + 4, 2 + 3, 3 + 2 und 4 + 1. Das sind 4 Wege.', tab(['Rot', 1, 2, 3, 4], ['Blau', 4, 3, 2, 1])],
      ['4 von 36: Die Chance ist {4/36}, gekürzt {1/9}.', big('{4/36} = {1/9}')]
    ],
    anders: [
      ['Halte den roten Würfel fest, zum Beispiel auf der 1.', tab(['Rot', 1], ['Blau', '…'])],
      ['Für die Summe 5 muss Blau dann eine 4 zeigen. Zu jeder roten Zahl passt höchstens eine blaue.', tab(['Rot', 1, 2, 3, 4], ['Blau', 4, 3, 2, 1])],
      ['Bei Rot 5 und Rot 6 klappt es nicht mehr. Also bleiben 4 Wege.', tab(['Rot', 5, 6], ['Blau', 'geht nicht', 'geht nicht'])]
    ],
    gen: [
      (s, r) => {
        const S = s === 1 ? z(r, 3, 11) : aus(r, [2, 3, 4, 5, 6, 8, 9, 10, 11, 12]), w = wege(S), paare = Math.ceil(w / 2), erste = Math.max(1, S - 6), letzte = Math.min(6, S - 1);
        const liste = Array.from({ length: w }, (_, i) => `${erste + i} + ${S - erste - i}`).join(', ');
        if (s === 1) return zahl(`Du wirfst einen roten und einen blauen Würfel. Wie viele der 36 Ergebnisse haben die Summe ${S}?`, w, '', 'Gehe die roten Zahlen von 1 bis 6 durch. Welche blaue passt jeweils?', `Rot und Blau sind verschiedene Würfel. ${erste} + ${S - erste} ist darum etwas anderes als ${S - erste} + ${erste}. Rot + Blau: ${liste}. Das sind ${w} Ergebnisse.`, { k: 'matrix' }, { fallen: [[paare, 'ablesen', 'Rot und Blau können ihre Zahlen tauschen. Das zählt als eigenes Ergebnis.'], ...(S % 2 === 0 ? [[w + 1, 'ablesen', 'Zeigen beide Würfel dieselbe Zahl, gibt es das Ergebnis nur einmal.']] : []), [6, 'regel', 'Nicht zu jeder roten Zahl gibt es eine passende blaue.'], [S, 'ablesen', 'Das ist die Summe selbst. Gesucht ist, wie oft sie vorkommt.']], schritte: [['Welche ist die kleinste rote Zahl, die klappt?', erste], ['Welche ist die größte rote Zahl, die klappt?', letzte], ['Wie viele rote Zahlen klappen also?', w]] });
        if (s === 2) return bruch(`Du wirfst zwei Würfel. Wie wahrscheinlich ist die Summe ${S}?`, w, 36, 'Wie viele der 36 Ergebnisse passen? Zähle Rot und Blau getrennt.', `Zwei Würfel haben 6 · 6 = 36 Ergebnisse. Die Summe ${S} gibt es so (Rot + Blau): ${liste}. Das ${w === 1 ? 'ist' : 'sind'} ${w} von 36: ${kuerz(w, 36)}.`, { k: 'matrix' }, { fallen: [[1 / 11, 'regel', 'Es gibt 11 Summen, aber sie kommen nicht gleich oft vor.'], [paare / 36, 'ablesen', 'Rot und Blau können ihre Zahlen tauschen. Das zählt als eigenes Ergebnis.'], [w / 12, 'regel', 'Zwei Würfel haben 6 mal 6 Ergebnisse, nicht 6 plus 6.'], [w, 'schritt', 'So viele Ergebnisse passen. Teile noch durch alle Ergebnisse.'], [S / 36, 'ablesen', 'Oben steht, wie viele Ergebnisse passen. Nicht die Summe selbst.']], schritte: [['Wie viele Ergebnisse haben zwei Würfel zusammen?', 36], [`Wie viele davon haben die Summe ${S}?`, w], ['Welcher Bruch ist das?', w / 36]] });
        const hoch = r() < .5, G = hoch ? z(r, 9, 11) : z(r, 3, 5), l = Array.from({ length: 11 }, (_, i) => i + 2).filter(e => hoch ? e >= G : e <= G), g = l.reduce((a, e) => a + wege(e), 0), T = hoch ? `mindestens ${G}` : `höchstens ${G}`;
        return bruch(`Du wirfst zwei Würfel. Wie wahrscheinlich ist eine Summe von ${T}?`, g, 36, `Welche Summen passen? Zähle für jede die Ergebnisse.`, `Nicht jede Summe kommt gleich oft vor. Zähl die Ergebnisse jeder passenden Summe: ${l.map(e => `Summe ${e}: ${wege(e)}`).join(', ')}. Zusammen ${g} von 36: ${kuerz(g, 36)}.`, { k: 'matrix' }, { fallen: [[(g - wege(G)) / 36, 'ablesen', `„${T[0].toUpperCase() + T.slice(1)}“ heißt: Die ${G} selbst gehört dazu.`], [wege(G) / 36, 'begriff', `Das ist die Chance auf genau ${G}. Es passen noch mehr Summen.`], [l.length / 11, 'regel', 'Es gibt 11 Summen, aber sie kommen nicht gleich oft vor.'], [l.length / 36, 'ablesen', 'Du hast die Summen gezählt. Jede Summe hat aber eigene Wege.'], [g, 'schritt', 'So viele Ergebnisse passen. Teile noch durch alle Ergebnisse.']], schritte: [[`Wie viele Ergebnisse haben genau die Summe ${G}?`, wege(G)], ['Wie viele Ergebnisse passen insgesamt?', g], ['Welcher Bruch von 36 ist das?', g / 36]] });
      },
      (s, r) => {
        if (s === 3) { const d = z(r, 0, 4), g = d ? 2 * (6 - d) : 6; return zahl(d ? `Du wirfst zwei Würfel. Bei wie vielen der 36 Ergebnisse unterscheiden sich die Augenzahlen um genau ${d}?` : 'Du wirfst zwei Würfel. Bei wie vielen der 36 Ergebnisse zeigen beide dieselbe Zahl?', g, '', 'Gehe die roten Zahlen von 1 bis 6 durch. Welche blauen passen?', d ? `Zahlen mit Abstand ${d}: ${Array.from({ length: 6 - d }, (_, i) => `${i + 1} und ${i + 1 + d}`).join(', ')}. Das sind ${6 - d} Paare. Jedes zählt doppelt, weil Rot und Blau tauschen können: ${6 - d} · 2 = ${g}.` : 'Es passen 1 und 1, 2 und 2 und so weiter bis 6 und 6. Zu jeder roten Zahl passt genau eine blaue. Tauschen ändert hier nichts. Das sind 6 Ergebnisse.', { k: 'matrix' }, { fallen: [[6 - d, 'ablesen', 'Rot und Blau können ihre Zahlen auch tauschen. Zähle beide Fälle.'], [d ? 12 : 1, 'regel', 'Gehe die roten Zahlen einzeln durch. Wie viele blaue passen jeweils?'], [d ? 6 : 12, 'ablesen', 'Gehe die roten Zahlen einzeln durch. Wie viele blaue passen jeweils?']] }); }
        const l = mische(r, [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]), T = [l[0]]; for (const e of l) if (T.length < (s === 1 ? 2 : 3) && T.every(t => wege(t) !== wege(e))) T.push(e);
        T.sort((x, y) => wege(y) - wege(x)); const [best, ...rest] = T;
        return wahl(r, `Zwei Würfel, eine Summe. Auf welche Summe solltest du wetten?`, `Summe ${best}`, rest.sort((x, y) => y - x).map(e => [`Summe ${e}`, 'regel', `Für die ${e} gibt es ${wege(e) === 1 ? 'einen einzigen Weg' : `${wege(e)} Wege`}. Zähle auch bei ${s === 1 ? 'der anderen Summe' : 'den anderen Summen'}.`]), 'Auf wie viele Arten kann jede Summe entstehen?', `Alle 36 Ergebnisse sind gleich wahrscheinlich. Mehr Wege heißt darum mehr Chance. ${T.map(e => `Summe ${e}: ${wege(e)} ${wege(e) === 1 ? 'Weg' : 'Wege'}`).join(', ')}. Also Summe ${best}.`, { k: 'matrix' });
      }
    ]
  });

  Fertig('zufall.relativ', {
    merk: 'Häufigkeit ist, was passiert ist. Chance ist, was man auf Dauer erwartet.',
    clip: [
      ['Fünfmal Kopf hintereinander. Jetzt muss doch Zahl kommen!', { k: 'coins' }],
      ['Bisher war Kopf in 5 von 5 Würfen. Die relative Häufigkeit ist 100 %.', big('5 von 5 = 100 %')],
      ['Und die Chance auf Kopf beim nächsten Wurf?', big('Kopf: ?'), { frage: ['kleiner als vorher', 'immer noch 50 %'], ok: 1 }],
      ['Immer noch 50 %! Die Münze merkt sich nichts.', big('{1/2} = 50 %')],
      ['Bei wenigen Würfen schwankt die Häufigkeit: nach 20 Würfen 65 % Kopf.', { k: 'chart', max: 100, labels: ['5', '20', '1000'], vals: [100, 65, 51] }],
      ['Nach 1000 Würfen sind es 51 %. Das liegt nah an der Chance.', big('51 % ≈ 50 %')],
      ['Häufigkeit ist, was passiert ist. Chance ist, was man auf Dauer erwartet.', tab(['Häufigkeit', 'gezählt'], ['Chance', 'erwartet'])]
    ],
    zeig: [
      ['Mia wirft 50-mal eine Reißzwecke. 20-mal zeigt die Spitze nach oben.', tab(['Würfe', 50], ['Spitze oben', 20])],
      ['Relative Häufigkeit heißt: Treffer durch alle Würfe.', big('{20/50}')],
      ['{20/50} sind {40/100}, also 40 %.', big('{20/50} = 40 %')],
      ['Das ist ihr Ergebnis. Für eine gute Schätzung der Chance braucht sie viel mehr Würfe.', tab(['Würfe', 50], ['Spitze oben', '40 %'])]
    ],
    anders: [
      ['Denk an einen Fußballer. Er trifft heute 3 von 4 Elfmetern: 75 %.', { k: 'bars', rows: [[3, 4]] }],
      ['Ist er immer so gut? Das weißt du nach 4 Schüssen nicht.', { k: 'zitat', t: '4 Schüsse sind zu wenig.' }],
      ['Nach 400 Schüssen kannst du seine Chance viel besser einschätzen.', tab(['Schüsse', 4, 400], ['Vertrauen', 'klein', 'groß'])]
    ],
    gen: [
      (s, r) => {
        const n = aus(r, [[10, 20, 50], [25, 40, 200], [80, 250, 400, 500]][s - 1]), min = 100 / ggt(100, n), p = Math.round(z(r, Math.ceil(15 / min), Math.floor(85 / min)) * min) || min, k = rund(n * p / 100);
        const [was, treffer] = aus(r, [['wirft einen Kronkorken', 'Zacken oben'], ['wirft eine Reißzwecke', 'Spitze oben'], ['schießt auf ein Tor', 'Treffer']]), wer = aus(r, NAMEN);
        return zahl(`${wer} ${was}, und zwar ${n}-mal. Ergebnis: ${k}-mal ${treffer}. Wie groß ist die relative Häufigkeit in Prozent?`, p, '%', 'Treffer durch alle Versuche. Prozent heißt: von hundert.', `Gefragt ist der Anteil: ${k} von ${n} Versuchen. Als Bruch {${k}/${n}}, als Kommazahl ${k} : ${n} = ${mi(k / n)}. Das sind ${p} Hundertstel, also ${p} %.`, tab(['Versuche', n], [treffer, k]), { fallen: glatt([[k, 'begriff', `${k} ist die Anzahl. Wie viele wären es bei 100 Versuchen?`], [100 - p, 'ablesen', `Das ist der Anteil ohne „${treffer}“.`], [k / n, 'schritt', 'Das ist die Kommazahl. Wie viel Prozent sind das?'], [p / 10, 'stelle', 'Das Komma ist um eine Stelle verrutscht.'], [n - k, 'ablesen', `So oft gab es kein „${treffer}“. Gesucht ist ein Anteil.`]]), schritte: [[`Teile ${k} durch ${n}. Welche Kommazahl kommt heraus?`, rund(k / n)], ['Wie viel Prozent sind das?', p]] });
      },
      (s, r) => {
        const wer = aus(r, NAMEN);
        if (s === 1) { const n = aus(r, [10, 20, 30]), k = Math.ceil(n / 6) + z(r, 1, 4); return wahl(r, `${wer} würfelt ${n}-mal mit einem fairen Würfel und hat ${k} Sechsen. Wie wahrscheinlich ist eine Sechs beim nächsten Wurf?`, '{1/6}', [[`{${k}/${n}}`, 'begriff', 'Das ist die Häufigkeit in den Würfen bisher. Der Würfel merkt sich das nicht.'], ['weniger als {1/6}', 'regel', 'Der Würfel gleicht nichts aus. Jeder Wurf beginnt von vorn.']], 'Kann sich der Würfel an frühere Würfe erinnern?', `Der Würfel hat kein Gedächtnis. Bei jedem Wurf sind alle 6 Seiten gleich wahrscheinlich. {${k}/${n}} ist nur die Häufigkeit bisher. Die Chance bleibt {1/6}.`, tab(['Würfe', n], ['Sechsen', k])); }
        if (s === 2) { const [A, B] = mische(r, NAMEN), klein = 10 * z(r, 1, 3), groß = 100 * z(r, 8, 20), pk = 10 * aus(r, [2, 3, 6, 7]), pg = z(r, 38, 46), erst = r() < .5, zeile = [[A, klein, `${pk} %`], [B, groß, `${pg} %`]]; if (erst) zeile.reverse();
          return wahl(r, 'Beide werfen die gleiche Reißzwecke und zählen „Spitze oben“. Welcher Wert ist die bessere Schätzung für die Wahrscheinlichkeit?', `der von ${B}`, [[`der von ${A}`, 'begriff', `Nach ${klein} Würfen spielt der Zufall noch stark mit.`], [`die Mitte: ${mi((pk + pg) / 2)} %`, 'regel', 'Beide Werte zählen nicht gleich viel. Schau auf die Zahl der Würfe.']], 'Wer hat öfter geworfen?', `Je mehr Würfe, desto näher liegt die Häufigkeit meistens bei der Wahrscheinlichkeit. ${B} hat ${groß} Würfe, ${A} nur ${klein}. Darum ist der Wert von ${B} die bessere Schätzung.`, tab(['Wer', 'Würfe', 'Spitze oben'], ...zeile)); }
        const n = 6 * z(r, 4, 9), k = n / 6 + z(r, 2, 5);
        return r() < .5 ? wahl(r, `${wer} würfelt ${n}-mal mit einem fairen Würfel. ${k}-mal fällt die Sechs. Welcher Satz stimmt?`, `Die relative Häufigkeit ist {${k}/${n}}.`, [[`Die Wahrscheinlichkeit für eine Sechs ist {${k}/${n}}.`, 'begriff', 'Der Würfel ist fair. Seine Chance hängt nicht von diesen Würfen ab.'], ['Beim nächsten Wurf ist eine Sechs jetzt weniger wahrscheinlich.', 'regel', 'Der Würfel merkt sich nichts. Er gleicht nichts aus.']], 'Was ist passiert? Und was erwartet man auf Dauer?', `{${k}/${n}} ist gezählt, also eine Häufigkeit. Die Wahrscheinlichkeit gehört zum fairen Würfel. Sie bleibt {1/6}, egal was vorher gefallen ist.`, tab(['Würfe', n], ['Sechsen', k]))
          : zahl(`${wer} würfelt ${n}-mal mit einem fairen Würfel und bekommt ${k} Sechsen. Wie viele mehr sind das, als man erwartet?`, k - n / 6, '', 'Welcher Teil der Würfe ist auf Dauer eine Sechs?', `Die Chance auf eine Sechs ist {1/6}. Auf Dauer ist etwa jeder sechste Wurf eine Sechs: ${n} : 6 = ${n / 6}. Gefallen sind ${k}. Das sind ${k} − ${n / 6} = ${k - n / 6} mehr.`, tab(['Würfe', n], ['Sechsen', k]), { fallen: [[n / 6, 'schritt', 'So viele Sechsen erwartet man. Wie viele sind es mehr?'], [k, 'ablesen', 'So viele Sechsen sind gefallen. Vergleiche mit der erwarteten Zahl.'], [b(n / 2 - k), 'regel', 'Eine Sechs kommt nicht in der Hälfte der Würfe. Wie viele Seiten hat der Würfel?']], schritte: [[`Wie viele Sechsen erwartet man bei ${n} Würfen?`, n / 6], [`${k} sind gefallen. Wie viele sind das mehr?`, k - n / 6]] });
      }
    ]
  });

  Fertig('zufall.prognose', {
    merk: 'Anzahl der Versuche mal Chance: So oft passiert es ungefähr.',
    clip: [
      ['600 Würfe. Ich sage dir vorher, wie viele Sechsen kommen!', { k: 'dice' }],
      ['Die Chance auf eine Sechs ist {1/6}. Etwa jeder sechste Wurf ist eine Sechs.', big('Chance: {1/6}')],
      ['Also ein Sechstel von 600. Das sind 600 : 6 = 100.', big(['600 · {1/6}', '= 600 : 6 = 100'])],
      ['Kommen bei 600 Würfen dann genau 100 Sechsen?', { k: 'dice' }, { frage: ['ja, genau 100', 'nein, ungefähr 100'], ok: 1 }],
      ['Ungefähr 100! Es können auch 93 oder 108 sein.', { k: 'chart', max: 120, labels: ['Runde 1', 'Runde 2', 'Runde 3'], vals: [93, 108, 101] }],
      ['Mit Prozent genauso: 20 % der Lose gewinnen. Das ist ein Fünftel: etwa 10 von 50.', big(['20 % = {1/5}', '50 : 5 = 10'])],
      ['Anzahl der Versuche mal Chance: So oft passiert es ungefähr.', big(['Versuche · Chance', '600 · {1/6} = 100'])]
    ],
    zeig: [
      ['Ein Rad zeigt Blau mit der Chance {2/8}. Du drehst 200-mal.', { k: 'wheel', cells: ['blau', 'gelb', 'gelb', 'gelb', 'blau', 'gelb', 'gelb', 'gelb'] }],
      ['{2/8} ist dasselbe wie {1/4}. Also kommt Blau ungefähr in einem Viertel der Drehungen.', { k: 'bars', rows: [[2, 8], [1, 4]] }],
      ['Ein Viertel von 200 ist 200 : 4 = 50.', big('200 : 4 = 50')],
      ['Du kannst mit ungefähr 50-mal Blau rechnen.', big('≈ 50-mal')]
    ],
    anders: [
      ['Ein Rad hat 8 Felder, 2 sind blau. Fang klein an: Bei 8 Drehungen erwartest du 2-mal Blau.', tab(['Drehungen', 8], ['Blau', 2])],
      ['Bei 80 Drehungen sind es zehnmal so viele, also 20.', tab(['Drehungen', 8, 80], ['Blau', 2, 20])],
      ['Bei 200 Drehungen sind es 25-mal so viele wie bei 8, also 50.', tab(['Drehungen', 8, 80, 200], ['Blau', 2, 20, 50])]
    ],
    gen: [
      (s, r) => {
        const G = aus(r, s === 1 ? [[1, 6, 'eine Sechs'], [3, 6, 'eine gerade Zahl'], [2, 6, 'eine Zahl größer als 4']] : s === 2 ? [[2, 6, 'eine Zahl größer als 4'], [4, 6, 'eine Zahl kleiner als 5'], [5, 6, 'keine Sechs']] : [[6, 36, 'die Summe 7'], [4, 36, 'die Summe 5'], [5, 36, 'die Summe 8'], [3, 36, 'die Summe 10']]), [a, m, name] = G;
        const n = s === 3 ? 36 * z(r, 3, 12) : (s === 1 ? 6 : 30) * z(r, s === 1 ? 3 : 4, s === 1 ? 20 : 20), e = n * a / m;
        return zahl(`Du wirfst ${n}-mal ${s === 3 ? 'zwei Würfel' : 'einen Würfel'}. Wie oft kommt ungefähr ${name}?`, e, 'mal', `Welcher Teil der Würfe passt? Nimm diesen Teil von ${n}.`, `${a} von ${m} ${s === 3 ? 'Ergebnissen' : 'Seiten'} ${a === 1 ? 'passt' : 'passen'}: ${kuerz(a, m)}. Etwa dieser Teil der ${n} Würfe passt auch: ${n} : ${m / ggt(a, m)} = ${n * ggt(a, m) / m}${a / ggt(a, m) > 1 ? `, mal ${a / ggt(a, m)} sind ${e}` : ''}. Also ungefähr ${e}-mal.`, s === 3 ? { k: 'matrix' } : { k: 'dice' }, { fallen: glatt([[n / m, a === 1 ? 'rechnen' : 'schritt', `Das ist {1/${m}} von ${n}. Wie viele Ergebnisse passen?`], [n / 2, 'regel', 'Klappt oder klappt nicht heißt nicht: jedes zweite Mal.'], [n - e, 'ablesen', 'So oft kommt es ungefähr nicht vor.'], a > 1 ? [n / a, 'operation', 'Du hast durch die passenden Ergebnisse geteilt. Welcher Bruch ist die Chance?'] : [n, 'ablesen', 'So oft wirfst du insgesamt. Nur ein Teil der Würfe passt.'], ...(s === 3 ? [[n / 11, 'regel', 'Es gibt 11 Summen, aber sie kommen nicht gleich oft vor.'], [n / 12, 'regel', 'Zwei Würfel haben 36 Ergebnisse, nicht 12.']] : [])]), schritte: [[`Wie viel ist {1/${m}} von ${n}?`, n / m], ...(a > 1 ? [[`Es passen ${a} von ${m}. Wie viele sind das also?`, e]] : [])] });
      },
      (s, r) => {
        if (s < 3) { const p = s === 1 ? aus(r, [10, 20, 25, 50]) : aus(r, [4, 12, 15, 35, 60, 85]), n = s === 1 ? 20 * z(r, 2, 15) : 100 * z(r, 2, 9) + aus(r, [0, 0, 100]), e = n * p / 100, [q, u] = aus(r, [[`Bei einer Tombola gewinnen ${p} % der Lose. Es werden ${n} Lose verkauft. Mit wie vielen Gewinnen rechnest du ungefähr?`, 'Gewinne'], [`An einem Glücksrad gewinnst du mit ${p} %. Es wird ${n}-mal gedreht. Mit wie vielen Gewinnen rechnest du ungefähr?`, 'Gewinne']]);
          const d = 100 / p; return zahl(q, e, u, s === 1 ? `Welcher Bruch sind ${p} %? Nimm diesen Teil von ${n}.` : `Nimm ${p} % von ${n}. Wie viel ist 1 %, wie viel sind 10 %?`, s === 1 ? `${p} % passen ${d}-mal in 100 %. Das ist also ${{ 10: 'ein Zehntel', 5: 'ein Fünftel', 4: 'ein Viertel', 2: 'die Hälfte' }[d]} von allem. Teile darum durch ${d}: ${n} : ${d} = ${e}. Rechne mit ungefähr ${e} Gewinnen.` : `Prozent heißt Hundertstel. 1 % von ${n} ist ${n} : 100 = ${mi(n / 100)}. ${p} % sind ${p}-mal so viel: ${p} · ${mi(n / 100)} = ${e}. Rechne mit ungefähr ${e} Gewinnen.`, { k: 'hundreds', list: [[`${p} %`, p]] }, { fallen: glatt([[p, 'begriff', `${p} wären es bei 100 Versuchen. Hier sind es ${n}.`], [n / p, 'operation', s === 1 ? `Du hast durch die Prozentzahl geteilt. Welcher Bruch sind ${p} %?` : 'Du hast durch die Prozentzahl geteilt. Rechne über 1 % oder 10 %.'], [n - e, 'ablesen', 'So viele gewinnen ungefähr nicht.'], [n - p, 'operation', 'Prozent kann man nicht von einer Anzahl abziehen.'], [e / 10, 'stelle', 'Da ist eine Stelle verrutscht.'], [e * 10, 'stelle', 'Da ist eine Stelle verrutscht.']]), schritte: s === 1 ? [[`Wie oft passen ${p} % in 100 %?`, d], [`Teile ${n} durch ${d}. Was kommt heraus?`, e]] : [[`Wie viel ist 1 % von ${n}?`, n / 100], [`Und wie viel sind ${p} %?`, e]] }); }
        const n = aus(r, [20, 25, 40, 50]), k = z(r, 2, 6), m = z(r, 8, 40), G = n * m, e = k * m, [q, w, oben, unten] = aus(r, [[`Von ${n} geprüften Lampen sind ${k} kaputt. Wie viele von ${tsd(G)} Lampen sind ungefähr kaputt?`, 'Lampen', 'Lampen', 'kaputt'], [`${k} von ${n} befragten Kindern spielen ein Instrument. Wie viele von ${tsd(G)} Kindern sind es ungefähr?`, 'Kinder', 'Kinder', 'Instrument']]);
        return zahl(q, e, w, `Wie oft passt die ${n} in die ${tsd(G)}?`, `${tsd(G)} ${w} sind ${m}-mal so viele wie ${n}, denn ${tsd(G)} : ${n} = ${m}. Dann erwartest du auch ${m}-mal so viele wie ${k}: ${m} · ${k} = ${e} ${w}.`, tab([oben, n, tsd(G)], [unten, k, '…']), { fallen: glatt([[m, 'schritt', `So oft passt die ${n} hinein. Jedes Mal sind es ${k}.`], [G / k, 'operation', `Du hast durch ${k} geteilt. Welcher Teil von allen ist es?`], [G - n + k, 'operation', 'Du hast mit dem Unterschied gerechnet. Hier geht es um ein Vielfaches.'], [G - e, 'ablesen', 'Das sind die anderen.'], [k, 'ablesen', `Das ist die Zahl für ${n}. Gesucht ist sie für ${tsd(G)}.`]]), schritte: [[`Wie oft passt ${n} in ${tsd(G)}?`, m], [`Jedes Mal sind es ${k}. Wie viele sind es zusammen?`, e]] });
      }
    ]
  });

  // ---------- Zuordnungen ----------
  Fertig('proportional.tabelle', {
    merk: 'Such zuerst das, was du kennst. Dann lies ab, was dazugehört.',
    clip: [
      ['Diese Tabelle weiß, wann es am wärmsten war.', tab(['Uhr', 8, 10, 12, 14], ['°C', 9, 12, 17, 16])],
      ['Oben steht die Uhrzeit. Darunter die Temperatur.', tab(['Uhr', 8, 10, 12, 14], ['°C', 9, 12, 17, 16])],
      ['Am wärmsten: 17 Grad um 12 Uhr. Jede Uhrzeit hat ihre Temperatur: eine Zuordnung.', tab(['Uhr', '12'], ['°C', '17'])],
      ['Jetzt andersherum: Um wie viel Uhr waren es 12 Grad?', tab(['Uhr', 8, 10, 12, 14], ['°C', 9, 12, 17, 16]), { frage: ['um 12 Uhr', 'um 10 Uhr'], ok: 1 }],
      ['Um 10 Uhr! Die 12 Grad stehen unten. Darüber steht 10 Uhr.', tab(['Uhr', '10'], ['°C', '12'])],
      ['Als Punkt im Graphen: 10 nach rechts, 12 nach oben.', { k: 'plane', win: [0, 16, 0, 20, 2, 5], zart: [[10, 0], [10, 12], [0, 12]], pts: [[8, 9], [10, 12, '10 | 12'], [12, 17], [14, 16]] }],
      ['Tabelle und Graph zeigen dieselben Paare. Such, was du kennst, und lies ab.', big(['10 Uhr → 12 °C', '(10 | 12)'])]
    ],
    zeig: [
      ['Eine Kerze brennt ab. Wie hoch ist sie nach 3 Stunden?', { k: 'plane', win: [0, 6, 0, 9], pts: [[0, 8], [1, 7], [2, 6], [3, 5], [4, 4]] }],
      ['Unten stehen die Stunden. Geh nach rechts bis zur 3.', { k: 'plane', win: [0, 6, 0, 9], pts: [[3, 0, '3']] }],
      ['Geh dann senkrecht nach oben bis zum Punkt.', { k: 'plane', win: [0, 6, 0, 9], pts: [[3, 5]] }],
      ['Links liest du die Höhe ab: 5 cm.', { k: 'plane', win: [0, 6, 0, 9], zug: [[3, 0], [3, 5], [0, 5]], pts: [[3, 5, '5 cm']] }]
    ],
    anders: [
      ['Denk an eine Speisekarte. Links steht das Essen, rechts der Preis.', tab(['Essen', 'Preis'], ['Pizza', '8 €'], ['Nudeln', '7 €'], ['Salat', '5 €'])],
      ['Du kannst fragen: Was kostet Pizza? Dann liest du von links nach rechts.', big('Pizza → 8 €')],
      ['Du kannst auch fragen: Was bekomme ich für 5 €? Dann liest du von rechts nach links.', big('5 € → Salat')]
    ],
    gen: [
      (s, r) => {
        const h = [8, 10, 12, 14, 16], t = [z(r, 2, 9)]; for (let i = 1; i < 4; i++) t.push(t[i - 1] + z(r, 1, 4)); let l = t[3] - 1; while (t.includes(l)) l--; t.push(l); const i = z(r, 1, 4), pic = tab(['Uhr', ...h], ['°C', ...t]);
        if (s === 1) return zahl(`Wie warm war es um ${h[i]} Uhr?`, t[i], '°C', 'Such oben die Uhrzeit. Schau dann nach unten.', `Was in einer Spalte untereinander steht, gehört zusammen. Unter ${h[i]} Uhr steht ${t[i]} °C.`, pic, { fallen: [[h[i], 'ablesen', 'Das ist die Uhrzeit. Gesucht ist die Temperatur.'], [t[i - 1], 'ablesen', 'Du bist in der Spalte daneben gelandet.'], [t[i + 1] ?? t[0], 'ablesen', 'Du bist in einer anderen Spalte gelandet.']] });
        if (s === 2) return zahl(`Um wie viel Uhr waren es ${t[i]} °C?`, h[i], 'Uhr', 'Such die Temperatur in der unteren Zeile. Schau dann nach oben.', `Was in einer Spalte untereinander steht, gehört zusammen. Diesmal kennst du die Temperatur und liest nach oben: Über ${t[i]} °C steht ${h[i]} Uhr.`, pic, { fallen: [[t[h.indexOf(t[i])] ?? t[i], 'ablesen', 'Lies die Tabelle andersherum: von der Temperatur zur Uhrzeit.'], [h[i - 1], 'ablesen', 'Du bist in der Spalte daneben gelandet.'], [h[i + 1] ?? h[0], 'ablesen', 'Du bist in einer anderen Spalte gelandet.']] });
        const u = z(r, 0, 1), v = z(r, u + 2, 3), d = t[v] - t[u];
        return zahl(`Um wie viel Grad ist es zwischen ${h[u]} und ${h[v]} Uhr wärmer geworden?`, d, 'Grad', 'Lies beide Temperaturen ab. Vergleiche sie dann.', `Lies beide Temperaturen ab: um ${h[u]} Uhr ${t[u]} °C, um ${h[v]} Uhr ${t[v]} °C. Der Unterschied sagt, wie viel wärmer es wurde: ${t[v]} − ${t[u]} = ${d} Grad.`, pic, { fallen: [[h[v] - h[u], 'ablesen', 'So viele Stunden sind vergangen. Gesucht ist der Unterschied bei den Temperaturen.'], [t[v], 'schritt', 'Das ist die Temperatur am Ende. Wie warm war es am Anfang?'], [t[v] + t[u], 'operation', 'Du hast zusammengezählt. Gesucht ist der Unterschied.']], schritte: [[`Wie warm war es um ${h[v]} Uhr?`, t[v]], [`Wie warm war es um ${h[u]} Uhr?`, t[u]], ['Wie groß ist der Unterschied?', d]] });
      },
      (s, r) => {
        const k = z(r, 1, 2), H = k === 1 ? z(r, 7, 10) : 2 * z(r, 4, 6), n = k === 1 ? 6 : Math.min(5, H / k - 1), P = Array.from({ length: n + 1 }, (_, x) => [x, H - k * x]), pic = { k: 'plane', win: [0, n + 1, 0, H + 1, 1, k], pts: P }; let x = z(r, 1, n - 1), y = H - k * x; if (y === x) { x = x > 1 ? x - 1 : x + 1; y = H - k * x; }
        const T = 'Der Graph zeigt die Höhe einer Kerze: rechts Stunden, oben cm.';
        if (s === 1) return zahl(`${T} Wie hoch ist sie nach ${x} ${x === 1 ? 'Stunde' : 'Stunden'}?`, y, 'cm', `Geh nach rechts zur ${x}. Geh dann nach oben zum Punkt.`, `Jeder Punkt gehört zu einer Zeit und einer Höhe. Der Punkt über der ${x} liegt so hoch wie die ${y} links an der Achse. Die Kerze ist dann ${y} cm hoch.`, pic, { fallen: [[H - y, 'ablesen', 'So viel ist schon abgebrannt. Gesucht ist die Höhe der Kerze.'], [H, 'ablesen', 'So hoch war die Kerze am Anfang.'], [x, 'ablesen', 'Das ist die Zeit. Lies am Punkt nach links die Höhe ab.'], [y + k, 'ablesen', 'Du bist beim Punkt daneben gelandet.'], [y - k, 'ablesen', 'Du bist beim Punkt daneben gelandet.']] });
        if (s === 2) return zahl(`${T} Nach wie vielen Stunden ist sie noch ${y} cm hoch?`, x, x === 1 ? 'Stunde' : 'Stunden', `Such links die ${y}. Geh waagerecht zum Punkt und dann nach unten.`, `Jeder Punkt gehört zu einer Zeit und einer Höhe. Diesmal kennst du die Höhe. Der Punkt auf der Höhe ${y} liegt genau über der ${x}. Das ist nach ${x} ${x === 1 ? 'Stunde' : 'Stunden'}.`, pic, { fallen: [[H - k * y, 'ablesen', 'Du hast die Achsen getauscht. Die Höhe steht links.'], [y, 'ablesen', 'Das ist die Höhe. Lies am Punkt nach unten die Zeit ab.'], [x + 1, 'ablesen', 'Du bist beim Punkt daneben gelandet.'], [x - 1, 'ablesen', 'Du bist beim Punkt daneben gelandet.']] });
        const m = z(r, 7, 9) - (k === 2 ? 3 : 0), ende = H / k;
        return r() < .5 ? zahl(`${T} Sie brennt gleichmäßig. Nach wie vielen Stunden ist sie weg?`, ende, 'Stunden', 'Um wie viel wird sie in jeder Stunde kürzer?', `Von Punkt zu Punkt, also in jeder Stunde, wird die Kerze ${k} cm kürzer. Am Anfang ist sie ${H} cm hoch. Gefragt ist, wie oft ${k} cm in ${H} cm ${k === 1 ? 'passt' : 'passen'}: ${H} : ${k} = ${ende} Stunden.`, pic, { fallen: [[n, 'ablesen', 'Hier hört das Bild auf. Die Kerze ist aber noch nicht ganz abgebrannt.'], [H - k * n, 'schritt', 'So hoch ist sie am letzten Punkt. Wie lange reicht das noch?'], ...(k === 2 ? [[H, 'rechnen', 'Schau noch einmal, wie viel in jeder Stunde abbrennt.']] : [])], schritte: [['Wie hoch ist die Kerze am Anfang?', H], ['Um wie viel cm wird sie in jeder Stunde kürzer?', k], ['Nach wie vielen Stunden ist nichts mehr da?', ende]] })
          : zahl(`${T} Wie viel cm sind nach ${Math.min(m, n)} Stunden schon abgebrannt?`, k * Math.min(m, n), 'cm', 'Wie hoch war sie am Anfang? Wie hoch ist sie dann noch?', `Am Anfang ist die Kerze ${H} cm hoch, nach ${Math.min(m, n)} Stunden noch ${H - k * Math.min(m, n)} cm. Was dazwischen fehlt, ist abgebrannt: ${H} − ${H - k * Math.min(m, n)} = ${k * Math.min(m, n)} cm.`, pic, { fallen: [[H - k * Math.min(m, n), 'ablesen', 'So hoch ist die Kerze dann noch. Wie viel fehlt schon?'], [H, 'schritt', 'So hoch war sie am Anfang. Vergleiche mit später.'], ...(k === 2 ? [[Math.min(m, n), 'ablesen', 'Das ist die Zeit. Lies die beiden Höhen links an der Achse ab.']] : [])], schritte: [['Wie hoch war die Kerze am Anfang?', H], [`Wie hoch ist sie nach ${Math.min(m, n)} Stunden?`, H - k * Math.min(m, n)], ['Wie viel ist abgebrannt?', k * Math.min(m, n)]] });
      }
    ]
  });

  // Ausflug mit dem Rad: hin in t1 Minuten, Pause, zurück in t3 Minuten, d Kilometer
  const fahrt = (r, gleich = false) => { const W = { 2: [10, 20], 3: [10, 20], 4: [20, 30], 5: [20, 30], 6: [20, 30] }, d = z(r, 2, 6), [u, v] = mische(r, W[d]), t1 = u, p = 10 * z(r, 1, 3), t3 = gleich ? u : v, wer = aus(r, NAMEN), ende = t1 + p + t3;
    return { d, t1, p, t3, wer, ende, pic: { k: 'plane', win: [0, 90, 0, 7, 10, 1], zug: [[0, 0], [t1, d], [t1 + p, d], [ende, 0]] } }; };
  const radtour = { k: 'plane', win: [0, 70, 0, 6, 10, 1], zug: [[0, 0], [20, 4], [40, 4], [60, 0]] };
  Fertig('proportional.graph', {
    merk: 'Steigt die Linie? Bleibt sie gleich? Fällt sie? Übersetze jedes Stück in einen Satz.',
    clip: [
      ['Diese Linie erzählt eine Radtour. Kannst du sie lesen?', { k: 'plane', win: [0, 70, 0, 6, 10, 1], zug: [[0, 0], [20, 4], [40, 4], [50, 0]] }],
      ['Nach rechts läuft die Zeit. Nach oben steht, wie weit weg du bist.', tab(['rechts', 'Minuten'], ['oben', 'km von zu Hause'])],
      ['Die Linie steigt: Du fährst weg. Nach 20 Minuten sind es 4 km.', { k: 'plane', win: [0, 70, 0, 6, 10, 1], zart: [[0, 0], [20, 4], [40, 4], [50, 0]], zug: [[0, 0], [20, 4]] }],
      ['Hier bleibt sie waagerecht. Was heißt das?', { k: 'plane', win: [0, 70, 0, 6, 10, 1], zart: [[0, 0], [20, 4], [40, 4], [50, 0]], zug: [[20, 4], [40, 4]] }, { frage: ['Pause', 'flache Straße'], ok: 0 }],
      ['Pause! Die Zeit läuft, aber du kommst nicht weiter weg.', big('20 Minuten Pause')],
      ['Die Linie fällt: Du fährst nach Hause.', { k: 'plane', win: [0, 70, 0, 6, 10, 1], zart: [[0, 0], [20, 4], [40, 4], [50, 0]], zug: [[40, 4], [50, 0]] }],
      ['Zurück brauchst du 10 Minuten statt 20. Die Linie ist dort steiler.', tab(['4 km hin', '20 Minuten'], ['4 km zurück', '10 Minuten'])],
      ['Je steiler, desto schneller.', big('steil = schnell')]
    ],
    zeig: [
      ['Lena fährt mit dem Rad los. Der Graph zeigt, wie weit sie von zu Hause weg ist.', radtour],
      ['In den ersten 20 Minuten steigt die Linie auf 4. Lena ist jetzt 4 km weit weg.', tab(['Minute', 0, 20], ['km', 0, 4])],
      ['Von Minute 20 bis 40 bleibt die Linie auf 4. Lena macht 20 Minuten Pause.', tab(['Minute', 20, 40], ['km', 4, 4])],
      ['Danach fällt die Linie. Bei Minute 60 ist sie bei 0: Lena ist wieder zu Hause.', tab(['Minute', 40, 60], ['km', 4, 0])]
    ],
    anders: [
      ['Denk an eine Badewanne. Wasser läuft ein: Die Linie steigt.', { k: 'plane', win: [0, 9, 0, 6], zug: [[0, 0], [3, 5]] }],
      ['Du badest: Der Stand bleibt gleich. Die Linie ist waagerecht.', { k: 'plane', win: [0, 9, 0, 6], zart: [[0, 0], [3, 5]], zug: [[3, 5], [6, 5]] }],
      ['Stöpsel raus: Die Linie fällt auf 0.', { k: 'plane', win: [0, 9, 0, 6], zart: [[0, 0], [3, 5], [6, 5]], zug: [[6, 5], [8, 0]] }]
    ],
    gen: [
      (s, r) => {
        const { d, t1, p, t3, wer, ende, pic } = fahrt(r), T = `Radtour von ${wer}: rechts Minuten, oben km von zu Hause.`;
        if (s === 1) return r() < .5 ? zahl(`${T} Wie weit ist das Ziel weg?`, d, 'km', 'Wie hoch steigt die Linie?', `Nach oben steht die Entfernung von zu Hause. Am Ziel ist ${wer} am weitesten weg. Die Linie steigt bis zur ${d}: Das Ziel ist ${d} km weit weg.`, pic, { fallen: [[t1, 'ablesen', 'Das ist die Zeit bis zum Ziel. Die Kilometer stehen links.'], [ende, 'ablesen', 'So lange dauert die ganze Tour. Die Kilometer stehen links.'], [2 * d, 'ablesen', 'Das ist der Weg hin und zurück. Gesucht ist die Entfernung zum Ziel.'], [7, 'ablesen', 'Hier endet die Achse. Wie hoch steigt die Linie?']] })
          : zahl(`${T} Nach wie vielen Minuten ist ${wer} wieder zu Hause?`, ende, 'Minuten', 'Zu Hause heißt: 0 km weit weg. Wo kommt die Linie wieder unten an?', `Die Linie zeigt, wie weit ${wer} weg ist. Wieder zu Hause heißt: Die Linie ist wieder ganz unten bei 0 km. Das ist bei Minute ${ende} so.`, pic, { fallen: [[t1 + p, 'ablesen', 'Hier beginnt die Rückfahrt. Wann ist sie zu Ende?'], [t1, 'ablesen', 'Hier ist das Ziel erreicht. Wann ist die Tour zu Ende?'], [t3, 'begriff', 'So lange dauert die Rückfahrt allein. Gezählt wird ab dem Start.']] });
        if (s === 2) { const rück = r() < .5; return rück ? zahl(`${T} Wie viele Minuten dauert die Rückfahrt?`, t3, 'Minuten', 'Auf der Rückfahrt fällt die Linie. Wo beginnt das, wo hört es auf?', `Rückfahrt heißt: Die Entfernung wird kleiner, die Linie fällt. Das tut sie von Minute ${t1 + p} bis ${ende}. Dazwischen liegen ${ende} − ${t1 + p} = ${t3} Minuten.`, pic, { fallen: [[ende, 'schritt', 'Das ist der Zeitpunkt der Ankunft. Wann begann die Rückfahrt?'], [t1 + p, 'ablesen', 'Hier beginnt die Rückfahrt. Wie lange dauert sie?'], [p, 'ablesen', 'So lange dauert die Pause.'], [t1, 'ablesen', 'So lange dauert die Hinfahrt.']], schritte: [['Bei welcher Minute beginnt die Rückfahrt?', t1 + p], ['Bei welcher Minute endet sie?', ende], ['Wie viele Minuten dauert sie?', t3]] })
          : zahl(`${T} Wie viele Minuten dauert die Pause?`, p, 'Minuten', 'In der Pause ändert sich die Entfernung nicht. Wo ist die Linie waagerecht?', `Pause heißt: Die Entfernung bleibt gleich, die Linie ist waagerecht. Das ist sie von Minute ${t1} bis ${t1 + p}. Dazwischen liegen ${t1 + p} − ${t1} = ${p} Minuten.`, pic, { fallen: [[t1 + p, 'schritt', 'Das ist der Zeitpunkt, an dem die Pause endet. Wann begann sie?'], [t1, 'ablesen', 'Hier beginnt die Pause. Wie lange dauert sie?'], [t3, 'ablesen', 'So lange dauert die Rückfahrt.'], [d, 'ablesen', 'Das sind die Kilometer. Die Zeit steht unten.']], schritte: [['Bei welcher Minute beginnt die Pause?', t1], ['Bei welcher Minute endet sie?', t1 + p], ['Wie viele Minuten dauert sie?', p]] }); }
        const hin = r() < .5, t = hin ? t1 : t3, v = d * 60 / t;
        return zahl(`${T} Wie viele km schafft man mit dem Tempo der ${hin ? 'Hinfahrt' : 'Rückfahrt'} in einer Stunde?`, v, 'km', `Wie viele Minuten dauert die ${hin ? 'Hinfahrt' : 'Rückfahrt'}? Wie oft passt das in 60 Minuten?`, `${hin ? 'Hinfahrt' : 'Rückfahrt'}: ${d} km in ${t} Minuten. Eine Stunde hat 60 Minuten, das ist ${60 / t}-mal so lang. Bei gleichem Tempo ist auch der Weg ${60 / t}-mal so lang: ${d} · ${60 / t} = ${v} km.`, pic, { fallen: [[d, 'schritt', `Das schafft ${wer} in ${t} Minuten. Eine Stunde ist länger.`], [d * 60 / (hin ? t3 : t1), 'ablesen', `Das ist das Tempo der ${hin ? 'Rückfahrt' : 'Hinfahrt'}.`], [60 / t, 'schritt', `So oft passen ${t} Minuten in eine Stunde. Jedes Mal sind es ${d} km.`], [d * t, 'operation', 'Du hast Kilometer und Minuten malgenommen. Wie oft passt die Zeit in eine Stunde?']], schritte: [[`Wie viele Minuten dauert die ${hin ? 'Hinfahrt' : 'Rückfahrt'}?`, t], [`Wie oft passen ${t} Minuten in 60 Minuten?`, 60 / t], ['Wie viele km sind das in einer Stunde?', v]] });
      },
      (s, r) => {
        const { d, t1, p, t3, wer, ende, pic } = fahrt(r, s === 2 && r() < .3), T = `Radtour von ${wer}: rechts Minuten, oben km von zu Hause.`;
        if (s === 1) return wahl(r, `${T} Was passiert zwischen Minute ${t1} und ${t1 + p}?`, `${wer} macht Pause.`, [[`${wer} fährt auf einer ebenen Straße.`, 'ablesen', 'Der Graph ist kein Bild der Straße. Er zeigt die Entfernung von zu Hause.'], [`${wer} fährt gleich schnell weiter.`, 'begriff', 'Beim Weiterfahren würde sich die Entfernung ändern.']], 'Ändert sich in dieser Zeit die Entfernung von zu Hause?', `Die Linie ist dort waagerecht. Die Entfernung bleibt bei ${d} km, während die Zeit weiterläuft. ${wer} kommt also nicht vom Fleck. Der Graph zeigt nicht die Form der Straße.`, pic);
        if (s === 2) { const v = t1 < t3 ? 'auf der Hinfahrt' : t1 > t3 ? 'auf der Rückfahrt' : 'beide Male gleich', L = [['auf der Hinfahrt', 'ablesen', 'Vergleiche, wie viele Minuten die gleiche Strecke dauert.'], ['auf der Rückfahrt', 'ablesen', 'Vergleiche, wie viele Minuten die gleiche Strecke dauert.'], ['beide Male gleich', 'ablesen', 'Die Strecke ist gleich lang. Schau, wie viele Minuten sie jeweils dauert.']]; return wahl(r, `${T} Wann ist ${wer} schneller?`, v, L.filter(e => e[0] !== v), 'Welches schräge Stück ist steiler?', t1 === t3 ? `Beide Strecken sind ${d} km lang und dauern je ${t1} Minuten. Gleiche Strecke in gleicher Zeit heißt gleich schnell. Beide Stücke sind auch gleich steil.` : `Beide Strecken sind ${d} km lang. Hin dauert es ${t1} Minuten, zurück ${t3}. Weniger Zeit für die gleiche Strecke heißt schneller. Dort ist die Linie auch steiler: ${v}.`, pic); }
        const [q, ja, f, g, why] = aus(r, [[`Was passiert nach Minute ${t1 + p}?`, `${wer} fährt nach Hause.`, [`${wer} fährt bergab.`, 'ablesen', 'Der Graph ist kein Bild vom Weg. Er zeigt die Entfernung von zu Hause.'], [`${wer} wird immer langsamer.`, 'begriff', 'Eine fallende Linie heißt nicht langsamer. Die Entfernung von zu Hause wird kleiner.'], `Nach oben steht die Entfernung von zu Hause. Ab Minute ${t1 + p} fällt die Linie von ${d} km auf 0. ${wer} kommt also immer näher und ist am Ende zu Hause.`], ['Wie erkennst du im Graphen das Tempo?', 'Daran, wie steil die Linie ist.', ['Daran, wie hoch die Linie ist.', 'begriff', 'Die Höhe zeigt die Entfernung von zu Hause.'], ['Daran, wie lang die Linie ist.', 'ablesen', 'Eine lange, flache Linie kann eine langsame Fahrt sein.'], 'Eine steile Linie heißt: In wenigen Minuten ändert sich die Entfernung viel. Das ist schnell.'], [`Welche Strecke ist ${wer} insgesamt gefahren?`, `${2 * d} km`, [`${d} km`, 'schritt', 'Das ist der Weg zum Ziel. Was passiert danach?'], ['0 km', 'begriff', 'Am Ende ist die Entfernung 0. Gefahren wurde aber trotzdem.'], `Die Linie steigt auf ${d} km: So lang ist der Hinweg. Dann fällt sie wieder auf 0: Der Rückweg ist genauso lang. Zusammen ${d} + ${d} = ${2 * d} km.`]]);
        return wahl(r, `${T} ${q}`, ja, [f, g], 'Was zeigt die Achse nach oben?', why, pic);
      }
    ]
  });

  // [Mehrzahl, „Was kostet …?“, billigster, teuerster Preis in Cent]
  const TEUER = [['Kinokarten', 'eine Kinokarte', 700, 1100], ['Comics', 'ein Comic', 400, 900], ['Eisbecher', 'ein Eisbecher', 500, 800], ['T-Shirts', 'ein T-Shirt', 800, 1500]];
  const KLEIN = [['Brötchen', 'ein Brötchen', 35, 70], ['Hefte', 'ein Heft', 70, 160], ['Kugeln Eis', 'eine Kugel Eis', 130, 190], ['Äpfel', 'ein Apfel', 30, 70], ['Müsliriegel', 'ein Müsliriegel', 60, 130], ['Stifte', 'ein Stift', 80, 190]];
  const ware = (r, s) => { const [viele, eins, lo, hi] = aus(r, s === 1 ? TEUER : KLEIN), st = s === 1 ? 100 : 5; return { viele, eins, p: st * z(r, Math.ceil(lo / st), Math.floor(hi / st)) / 100 }; };
  Fertig('proportional.einheit', {
    merk: 'Preis durch Anzahl ergibt den Preis für eins. Erst dann vergleichen.',
    clip: [
      ['6 Riegel für 4,20 € oder 4 für 3 €? Rate!', tab(['6 Riegel', '4,20 €'], ['4 Riegel', '3 €'])],
      ['Vergleichen geht erst, wenn du den Preis für eins kennst.', big('1 Riegel = ?')],
      ['Verteile die 4,20 € gleichmäßig auf 6 Riegel.', model('4,20 €', '?', '?', '?', '?', '?', '?')],
      ['In Cent: 420 durch 6 sind 70 Cent pro Riegel.', big(['4,20 € = 420 ct', '420 ct : 6 = 70 ct'])],
      ['Jetzt 4 Riegel für 3 €. Wie rechnest du?', tab(['4 Riegel', '3 €'], ['1 Riegel', '?']), { frage: ['4 : 3', '3 € : 4'], ok: 1 }],
      ['3 € durch 4. Der Preis wird verteilt: 300 Cent durch 4 sind 75.', big(['3 € = 300 ct', '300 ct : 4 = 75 ct'])],
      ['Im Sechserpack ist ein Riegel billiger: 70 statt 75 Cent.', { k: 'chart', max: 100, labels: ['6er', '4er'], vals: [70, 75] }],
      ['Preis durch Anzahl ergibt den Preis für eins. Erst dann vergleichen.', big('Preis : Anzahl')]
    ],
    zeig: [
      ['5 Hefte kosten 4 €. Was kostet ein Heft?', tab(['Hefte', 5, 1], ['Preis', '4 €', '…'])],
      ['Alle Hefte kosten gleich viel. Wir verteilen die 4 € auf 5 Hefte.', model('4 €', '…', '…', '…', '…', '…')],
      ['4 : 5 = 0,8. In Cent: 400 : 5 = 80.', big('400 ct : 5 = 80 ct')],
      ['Ein Heft kostet 0,80 €.', tab(['Hefte', 5, 1], ['Preis', '4 €', '0,80 €'])]
    ],
    anders: [
      ['5 Hefte kosten 4 €. Rechne in Cent, dann ist kein Komma im Weg: 4 € sind 400 Cent.', big('4 € = 400 ct')],
      ['Lege in jedes der 5 Hefte 50 Cent. Das sind 250. Es bleiben 150.', model('400 ct', '50', '50', '50', '50', '50', 'Rest')],
      ['Noch 30 Cent in jedes Heft, dann ist alles weg. Also 80 Cent.', model('400 ct', '80', '80', '80', '80', '80')]
    ],
    gen: [
      (s, r) => {
        if (s === 3) { const c = 5 * z(r, 6, 24), g = 50 * aus(r, [3, 5, 6, 7, 9]), P = c * g / 50 / 100, e = 2 * c / 100, was = aus(r, ['Käse', 'Weintrauben', 'Nüsse', 'Wurst']);
          return zahl(`${g} g ${was} kosten ${euro(P)}. Was kosten 100 g?`, e, '€', `Was kosten 50 g? Wie oft passt das in ${g} g?`, `${g} g sind ${g / 50}-mal 50 g. Teile den Preis darum durch ${g / 50}: ${euro(P)} : ${g / 50} = ${euro(c / 100)} für 50 g. 100 g sind das Doppelte: 2 · ${euro(c / 100)} = ${euro(e)}.`, tab(['Gramm', g, 50, 100], ['Preis', euro(P), '…', '…']), { fallen: glatt([[c / 100, 'schritt', 'Das ist der Preis für 50 g. Gesucht sind 100 g.'], [rund(P / 100, 4), 'operation', `Du hast durch 100 geteilt. Es sind aber ${g} g für diesen Preis.`], [rund(P - (g - 100) / 100), 'operation', 'Weniger Gramm heißt nicht: denselben Betrag abziehen. Rechne in Teilen.'], [2 * P, 'operation', 'Es sind weniger Gramm. Kann es dann mehr kosten?'], [e * 100, 'einheit', 'Das ist der Preis in Cent. Gefragt ist nach Euro.']]), schritte: [[`Wie oft passen 50 g in ${g} g?`, g / 50], ['Was kosten 50 g in Euro?', c / 100], ['Was kosten 100 g in Euro?', e]] }); }
        const { viele, eins, p } = ware(r, s), n = z(r, 2 + s, 3 + 3 * s), P = rund(n * p);
        return zahl(`${n} ${viele} kosten ${euro(P)}. Was kostet ${eins}?`, p, '€', `Verteile den Preis auf ${n} gleiche Teile.`, `Alle ${n} ${viele} kosten gleich viel. Also steckt in jedem Stück der gleiche Teil vom Preis: ${euro(P)} : ${n} = ${euro(p)}. ${eins[0].toUpperCase() + eins.slice(1)} kostet ${euro(p)}.`, tab(['Anzahl', n, 1], ['Preis', euro(P), '…']), { fallen: glatt([[rund(n / P, 4), 'operation', 'Du hast andersherum geteilt. Der Preis wird auf die Stücke verteilt.'], [rund(P * n), 'operation', 'Du hast malgenommen. Eins kostet aber weniger als alle zusammen.'], [rund(P - n), 'operation', 'Du hast abgezogen. Der Preis wird gleichmäßig verteilt.'], [rund(p * 100), 'einheit', 'Das ist der Preis in Cent. Gefragt ist nach Euro.'], [rund(p * 10), 'stelle', 'Das Komma ist verrutscht. Rechne die Probe.'], [rund(p / 10), 'stelle', 'Das Komma ist verrutscht. Rechne die Probe.']]) });
      },
      (s, r) => {
        const was = aus(r, ['Batterien', 'Joghurts', 'Müsliriegel', 'Tennisbälle', 'Klebestifte']), [m, n] = aus(r, [[[2, 3], [2, 4], [3, 5]], [[4, 6], [5, 8], [3, 8]], [[6, 10], [8, 12], [5, 12]]][s - 1]), st = s === 1 ? 50 : 5, u = st * z(r, ...(s === 1 ? [2, 5] : [12, 30])), v = u + st * aus(r, [-1, 1, 2]) * (s === 1 ? 1 : 1);
        const A = m * u / 100, B = n * v / 100, a = `${m} ${was} für ${euro(A)}`, c = `${n} ${was} für ${euro(B)}`, kleinBesser = u < v, je = `${euro(u / 100)} und ${euro(v / 100)}`;
        return wahl(r, `Bei welchem Angebot kosten ${was} pro Stück weniger?`, kleinBesser ? a : c, [[kleinBesser ? c : a, kleinBesser ? 'regel' : 'begriff', kleinBesser ? 'Die größere Packung ist nicht immer günstiger. Rechne den Preis für ein Stück aus.' : A < B ? 'Der ganze Preis ist kleiner, aber es ist auch weniger drin.' : 'Hier ist weniger drin. Rechne für beide Packungen den Preis für ein Stück aus.'], ['beide gleich viel', 'rechnen', 'Rechne für beide Packungen den Preis für ein Stück aus.']], 'Rechne für beide den Preis für ein Stück aus.', `Vergleichen kannst du erst beim Preis für ein Stück. ${euro(A)} : ${m} = ${euro(u / 100)} und ${euro(B)} : ${n} = ${euro(v / 100)}. ${euro(Math.min(u, v) / 100)} ist weniger. Das Angebot mit ${kleinBesser ? m : n} Stück ist also günstiger.`, tab(['Anzahl', m, n], ['Preis', euro(A), euro(B)]));
      }
    ]
  });

  Fertig('proportional.dreisatz', {
    merk: 'Runter auf eins, dann hoch auf die gesuchte Zahl. Bei beiden Größen dasselbe rechnen.',
    clip: [
      ['4 Brötchen kosten 2 €. Und 7? Drei Sätze genügen.', tab(['Brötchen', 4, 7], ['Preis', '2 €', '…'])],
      ['Satz 1: Das weißt du schon. 4 kosten 2 €.', dial('prop', { k: .5, a: 'Brötchen' }, 0, 4)],
      ['Satz 2: Geh runter auf eins. Wie?', big('4 → 1'), { frage: ['minus 3', 'durch 4'], ok: 1 }],
      ['Durch 4, denn alle 4 kosten gleich viel. Auch der Preis durch 4: 50 Cent.', dial('prop', { k: .5, a: 'Brötchen' }, 4, 1)],
      ['Satz 3: Geh hoch auf 7. Also mal 7, auch beim Preis: 7 mal 50 Cent.', dial('prop', { k: .5, a: 'Brötchen' }, 1, 7)],
      ['3,50 €. Runter auf eins, hoch auf die Zahl.', tab(['Brötchen', 4, 1, 7], ['Preis', '2 €', '0,50 €', '3,50 €'])],
      ['Wichtig: Rechne bei Anzahl und Preis immer dasselbe.', tab(['Brötchen', ': 4', '· 7'], ['Preis', ': 4', '· 7'])]
    ],
    zeig: [
      ['3 Kinokarten kosten 27 €. Was kosten 5 Karten?', tab(['Karten', 3, 5], ['Preis', '27 €', '…'])],
      ['Erst runter auf eine Karte: 27 : 3 = 9. Eine Karte kostet 9 €.', tab(['Karten', 3, 1, 5], ['Preis', '27 €', '9 €', '…'])],
      ['Dann hoch auf 5 Karten: 5 · 9 = 45.', big('5 · 9 € = 45 €')],
      ['5 Karten kosten 45 €.', tab(['Karten', 3, 1, 5], ['Preis', '27 €', '9 €', '45 €'])]
    ],
    anders: [
      ['3 Karten kosten 27 €. Was kosten 5? Male für jede Karte ein Kästchen: 3 Kästchen sind 27 €.', model('27 €', '9 €', '9 €', '9 €')],
      ['Für 5 Karten hängst du 2 Kästchen an. Jedes ist 9 € wert.', model('?', '9 €', '9 €', '9 €', '9 €', '9 €')],
      ['27 € und noch 18 € sind 45 €.', big('27 + 18 = 45')]
    ],
    gen: [
      (s, r) => {
        const { viele, p } = ware(r, s), a = z(r, 2, 3 + 2 * s), c0 = z(r, 3, 5 + 3 * s), c = c0 === a ? c0 + 2 : c0, P = rund(a * p), e = rund(c * p);
        return zahl(`${a} ${viele} kosten ${euro(P)}. Was kosten ${c} ${viele}?`, e, '€', 'Rechne zuerst den Preis für eins aus.', `Erst runter auf eins: Alle ${a} kosten gleich viel, also ${euro(P)} : ${a} = ${euro(p)}. Dann hoch auf ${c}: ${c}-mal so viele kosten ${c}-mal so viel. ${c} · ${euro(p)} = ${euro(e)}.`, tab(['Anzahl', a, 1, c], ['Preis', euro(P), '…', '…']), { fallen: glatt([[rund(P + c - a), 'operation', 'Du hast den Unterschied der Anzahl auf den Preis gerechnet. Was kostet ein Stück?'], [p, 'schritt', `Das ist der Preis für eins. Gefragt sind ${c}.`], [rund(P * c), 'schritt', `Du hast den ganzen Preis mal ${c} genommen. Er gilt aber schon für ${a}.`], [rund(P * a / c, 4), 'operation', c > a ? 'Mehr Stücke müssen mehr kosten. Prüfe deine Rechnung.' : 'Weniger Stücke müssen weniger kosten. Prüfe deine Rechnung.']]), schritte: [['Was kostet ein Stück in Euro?', p], [`Was kosten ${c} davon?`, e]] });
      },
      (s, r) => {
        if (s === 3) { const l = z(r, 5, 9), k = 50 * aus(r, [3, 5, 7, 9]), e = l * k / 100; return zahl(`Ein Auto braucht ${l} Liter Benzin für 100 km. Wie viel Liter braucht es für ${k} km?`, e, 'Liter', 'Wie viel braucht es für 50 km?', `100 km passen nicht glatt in ${k} km, 50 km schon. 50 km sind die Hälfte von 100 km: ${l} : 2 = ${mi(l / 2)} Liter. ${k} km sind ${k / 50}-mal so weit: ${k / 50} · ${mi(l / 2)} = ${mi(e)} Liter.`, tab(['km', 100, 50, k], ['Liter', l, '…', '…']), { fallen: glatt([[l / 2, 'schritt', `Das ist der Verbrauch für 50 km. Gefragt sind ${k} km.`], [l * Math.floor(k / 100), 'schritt', `Das reicht für ${100 * Math.floor(k / 100)} km. Es fehlen noch 50 km.`], [l * k / 1000, 'stelle', 'Das Komma ist verrutscht. Es muss mehr sein als für 100 km.'], [l + (k - 100) / 50, 'operation', 'Mehr Kilometer heißt nicht: ein bisschen dazu. Wie oft passen 50 km hinein?'], [l + k - 100, 'operation', 'Kilometer und Liter kannst du nicht zusammenzählen.']]), schritte: [['Wie viel Liter braucht es für 50 km?', l / 2], [`Wie oft passen 50 km in ${k} km?`, k / 50], [`Wie viel Liter sind es für ${k} km?`, e]] }); }
        const { viele, eins, p } = ware(r, s), a = z(r, 2, 4 + s), c0 = z(r, 3, 6 + 2 * s), c = c0 === a ? c0 + 2 : c0, P = rund(a * p), Q = rund(c * p);
        return zahl(`${a} ${viele} kosten ${euro(P)}. Wie viele ${viele} bekommst du für ${euro(Q)}?`, c, '', `Was kostet ${eins}? Wie oft passt das in dein Geld?`, `Erst runter auf eins: ${euro(P)} : ${a} = ${euro(p)}. Jetzt fragst du, wie oft dieser Preis in ${euro(Q)} passt: ${euro(Q)} : ${euro(p)} = ${c}. Du bekommst ${c} ${viele}.`, tab(['Preis', euro(P), euro(p), euro(Q)].map((e, i) => i === 2 ? '…' : e), ['Anzahl', a, 1, '…']), { fallen: glatt([[rund(a + Q - P), 'operation', 'Ein Euro mehr heißt nicht: ein Stück mehr. Was kostet ein Stück?'], [p, 'schritt', 'Das ist der Preis für eins. Wie oft passt er in dein Geld?'], [rund(Q / a, 4), 'operation', `Du hast durch die ${a} geteilt. Teile durch den Preis für ein Stück.`], [rund(Q * p), 'operation', 'Du hast malgenommen. Wie oft passt der Preis in dein Geld?']]), schritte: [['Was kostet ein Stück in Euro?', p], [`Wie oft passt das in ${euro(Q)}?`, c]] });
      }
    ]
  });

  Fertig('proportional.anti', {
    merk: 'Frag zuerst: Wie lange bräuchte einer allein? Dann verteile.',
    clip: [
      ['Mehr Leute, weniger Zeit. Und wie viel weniger?', dial('anti', { G: 24, a: 'Maler', b: 'Tage' }, 1, 12)],
      ['2 Maler brauchen 12 Tage. Einer allein braucht doppelt so lange: 24 Tage.', dial('anti', { G: 24, a: 'Maler', b: 'Tage' }, 2, 1)],
      ['Also stecken 24 Tage Arbeit im Haus.', big('2 · 12 = 24')],
      ['Jetzt streichen 6 Maler das Haus. Wie lange dauert es?', big('6 Maler: ?'), { frage: ['36 Tage', '4 Tage'], ok: 1 }],
      ['4 Tage, nicht 36! Mehr Maler sind früher fertig. 24 Tage Arbeit durch 6 sind 4.', dial('anti', { G: 24, a: 'Maler', b: 'Tage' }, 2, 6)],
      ['Doppelt so viele Leute, halb so viel Zeit.', dial('anti', { G: 24, a: 'Maler', b: 'Tage' }, 6, 12)],
      ['Frag immer zuerst: Wie lange bräuchte einer allein? Dann verteile.', big(['2 · 12 = 24', '24 : 6 = 4'])]
    ],
    zeig: [
      ['6 Maler brauchen 4 Tage. Wie lange brauchen 8 Maler?', tab(['Maler', 6, 8], ['Tage', 4, '…'])],
      ['Ein Maler allein müsste alles selbst machen: 6 · 4 = 24 Tage.', dial('anti', { G: 24, a: 'Maler', b: 'Tage' }, 1)],
      ['8 Maler teilen sich die 24 Tage Arbeit: 24 : 8 = 3.', big('24 : 8 = 3')],
      ['8 Maler brauchen 3 Tage.', dial('anti', { G: 24, a: 'Maler', b: 'Tage' }, 8)]
    ],
    anders: [
      ['6 Maler brauchen 4 Tage. Das sind 24 Kästchen Arbeit: Ein Maler schafft jeden Tag eins.', { k: 'rects', list: [{ w: 6, h: 4, lw: '6 Maler', lh: '4' }] }],
      ['Mit 8 Malern wird das Rechteck breiter. Es bleiben aber 24 Kästchen.', { k: 'rects', list: [{ w: 8, h: 3, lw: '8 Maler', lh: '3' }] }],
      ['Breiter heißt flacher: Es sind 3 Tage.', big('8 · 3 = 24')]
    ],
    gen: [
      (s, r) => {
        const L = s === 1 ? [[2, 4], [4, 2], [3, 6], [6, 3], [2, 6], [5, 10]] : s === 2 ? [[6, 4], [4, 6], [6, 9], [3, 5], [5, 3], [8, 6], [10, 4]] : [[6, -2], [8, -2], [4, 2], [6, 4], [9, -3], [10, -4], [5, 3]];
        const [a, x] = aus(r, L), c = s === 3 ? a + x : x, g = a * c / ggt(a, c), G0 = g * z(r, ...(s === 1 ? [1, 3] : [1, g > 30 ? 2 : 4])), G = Math.min(G0 / a, G0 / c) < 2 ? 2 * G0 : G0, t = G / a, e = G / c;
        const [V, v1, tun, u] = aus(r, [['Maler', 'Maler', 'streichen ein Haus', 'Tage'], ['Pumpen', 'Pumpen', 'leeren ein Schwimmbecken', 'Stunden'], ['Helfer', 'Helfer', 'räumen eine Turnhalle auf', 'Minuten']]), k = u === 'Minuten' ? 5 : 1;
        const T = t * k, E = e * k, GG = G * k, weg = V === 'Pumpen' ? (x === -1 ? 'fällt aus' : 'fallen aus') : 'werden krank';
        const q = s === 3 ? (x < 0 ? `${a} ${V} ${tun}. Geplant sind ${T} ${u}. Vor dem Start ${weg} ${-x}. Wie lange dauert es jetzt?` : `${a} ${V} ${tun}. Geplant sind ${T} ${u}. Vor dem Start kommen ${x} dazu. Wie lange dauert es jetzt?`) : `${a} ${V} ${tun}. Das dauert ${T} ${u}. Wie lange brauchen ${c} ${V}?`;
        return zahl(q.replace(/Vor dem Start (fallen aus|werden krank) (\d+)\./, (_, w, n) => w === 'fallen aus' ? `Vor dem Start fallen ${n} aus.` : `Vor dem Start werden ${n} krank.`), E, u, `Wie lange bräuchte ${V === 'Pumpen' ? 'eine Pumpe' : 'einer'} allein?`, `${s === 3 ? `Es arbeiten ${a} ${x < 0 ? '−' : '+'} ${b(x)} = ${c} ${V}. ` : ''}${V === 'Pumpen' ? 'Eine Pumpe' : V === 'Maler' ? 'Ein Maler' : 'Ein Helfer'} allein bräuchte ${a}-mal so lange: ${a} · ${T} = ${GG} ${u}. ${c} ${V} teilen sich diese Arbeit: ${GG} : ${c} = ${E} ${u}.`, tab([V, a, 1, c], [u, T, '…', '…']), {
          fallen: glatt([[rund(T * c / a, 4), 'regel', c > a ? 'Du hast gerechnet: mehr Arbeiter, mehr Zeit. Kann das sein?'.replace('Arbeiter', V) : `Du hast gerechnet: weniger ${V}, weniger Zeit. Kann das sein?`], [GG, 'schritt', `So lange dauert es für ${V === 'Pumpen' ? 'eine Pumpe' : 'einen'} allein. Verteile noch auf alle.`], [T - (c - a), 'operation', `Du hast den Unterschied ${c > a ? 'abgezogen' : 'dazugezählt'}. Rechne über die Zeit für ${V === 'Pumpen' ? 'eine Pumpe' : 'einen'} allein.`], ...(s === 3 ? [[rund(GG / b(x), 4), 'ablesen', `Es arbeiten nicht ${b(x)}. Wie viele sind es am Ende?`]] : [])]),
          schritte: [...(s === 3 ? [[`Wie viele ${V} arbeiten wirklich?`, c]] : []), [`Wie viele ${u} bräuchte ${V === 'Pumpen' ? 'eine Pumpe' : 'einer'} allein?`, GG], [`Verteile auf ${c}. Wie viele ${u} sind es?`, E]] });
      },
      (s, r) => {
        let [a, c, t] = aus(r, s === 1 ? [[2, 4, 10], [4, 2, 8], [3, 6, 12], [6, 3, 7], [5, 10, 6]] : s === 2 ? [[6, 4, 10], [8, 6, 9], [4, 6, 15], [5, 4, 12], [6, 9, 12], [10, 8, 12]] : [[12, 15, 10], [9, 12, 8], [15, 20, 12], [14, 21, 9], [16, 12, 9], [18, 15, 10]]), e = a * t / c;
        if (r() < .5) { const [tier, viele] = aus(r, [['Pferd', 'Pferde'], ['Hase', 'Hasen'], ['Hund', 'Hunde']]); return zahl(`Ein Futtervorrat reicht für ${a} ${viele} genau ${t} Tage. Wie viele Tage reicht er für ${c} ${viele}?`, e, 'Tage', `Wie lange würde ein ${tier} davon fressen? Alle fressen gleich viel.`, `Ein ${tier} allein käme ${a}-mal so lange aus: ${a} · ${t} = ${a * t} Tage. ${c} ${viele} teilen sich diesen Vorrat: ${a * t} : ${c} = ${e} Tage.`, tab([viele, a, 1, c], ['Tage', t, '…', '…']), { fallen: glatt([[rund(t * c / a, 4), 'regel', `Du hast gerechnet: ${c > a ? 'mehr' : 'weniger'} ${viele}, ${c > a ? 'mehr' : 'weniger'} Tage. Kann das sein?`], [a * t, 'schritt', `So lange reicht es für ein Tier. Es sind aber ${c}.`], [t - (c - a), 'operation', `Du hast den Unterschied ${c > a ? 'abgezogen' : 'dazugezählt'}. Rechne über die Zeit für ein Tier.`]]), schritte: [['Wie viele Tage würde es für ein Tier reichen?', a * t], [`Verteile auf ${c} Tiere. Wie viele Tage sind es?`, e]] }); }
        if (s === 1) { a *= 5; c *= 5; } const G = a * t; return zahl(`Lina liest jeden Tag ${a} Seiten und braucht für ihr Buch ${t} Tage. Wie viele Tage braucht sie bei ${c} Seiten am Tag?`, e, 'Tage', 'Wie viele Seiten hat das Buch?', `Das Buch bleibt gleich dick: ${a} · ${t} = ${G} Seiten. Bei ${c} Seiten am Tag fragst du, wie oft ${c} in ${G} passt: ${G} : ${c} = ${e} Tage.`, tab(['Seiten am Tag', a, c], ['Tage', t, '…']), { fallen: glatt([[rund(t * c / a, 4), 'regel', `Du hast gerechnet: ${c > a ? 'mehr Seiten am Tag, mehr Tage' : 'weniger Seiten am Tag, weniger Tage'}. Kann das sein?`], [G, 'schritt', 'So viele Seiten hat das Buch. Wie viele Tage sind das?'], [t - (c - a), 'operation', `Du hast den Unterschied ${c > a ? 'abgezogen' : 'dazugezählt'}. Wie viele Seiten hat das ganze Buch?`]]), schritte: [['Wie viele Seiten hat das Buch?', G], [`Wie viele Tage sind das bei ${c} Seiten am Tag?`, e]] });
      }
    ]
  });

  const ART = ['proportional', 'antiproportional', 'keins von beiden'];
  /** Erklärung zu jeder Zuordnung aus dem Alltag (gen[1]) */
  const ART_WARUM = {
    'Anzahl der Kinokarten → Gesamtpreis': 'Jede Karte kostet gleich viel. Doppelt so viele Karten kosten darum das Doppelte. Das ist proportional.',
    'Anzahl der Helfer → Zeit beim Aufräumen': 'Die Arbeit bleibt gleich. Doppelt so viele Helfer teilen sie sich und brauchen die halbe Zeit. Das ist antiproportional.',
    'Alter eines Kindes → Körpergröße': 'Ein Kind wächst, aber nicht gleichmäßig. Mit 14 ist es nicht doppelt so groß wie mit 7 und auch nicht halb so groß. Also keins von beiden.',
    'Menge Äpfel in kg → Preis': 'Jedes Kilo kostet gleich viel. Doppelt so viele Kilo kosten darum das Doppelte. Das ist proportional.',
    'Anzahl der Kinder → Bonbons pro Kind aus einer Tüte': 'Die Tüte bleibt gleich voll. Teilen doppelt so viele Kinder, bekommt jedes halb so viele Bonbons. Das ist antiproportional.',
    'Uhrzeit → Temperatur draußen': 'Die Temperatur steigt und fällt über den Tag. Aus der Uhrzeit kannst du sie nicht durch Verdoppeln oder Halbieren berechnen. Also keins von beiden.',
    'Volle Kästen Wasser → Anzahl der Flaschen': 'In jedem vollen Kasten sind gleich viele Flaschen. Doppelt so viele Kästen haben darum doppelt so viele Flaschen. Das ist proportional.',
    'Tempo auf einer festen Strecke → Fahrzeit': 'Die Strecke bleibt gleich. Wer doppelt so schnell fährt, braucht dafür die halbe Zeit. Das ist antiproportional.',
    'Taxistrecke → Preis mit Grundgebühr': 'Die Grundgebühr zahlst du nur einmal. Bei doppelter Strecke verdoppelt sich nur der Preis für die Kilometer, nicht der ganze Preis. Also keins von beiden.',
    'Seite eines Quadrats → Umfang': 'Der Umfang ist 4-mal die Seite. Ist die Seite doppelt so lang, ist auch der Umfang doppelt so lang. Das ist proportional.',
    'Seiten pro Tag → Tage für ein Buch': 'Das Buch bleibt gleich dick. Wer doppelt so viele Seiten am Tag liest, braucht halb so viele Tage. Das ist antiproportional.',
    'Anzahl der Musiker → Länge eines Liedes': 'Das Lied dauert gleich lang, egal wie viele mitspielen. Die Länge verdoppelt sich nicht und halbiert sich nicht. Also keins von beiden.',
    'Seite eines Quadrats → Flächeninhalt': 'Fläche ist Seite mal Seite. Bei doppelter Seite verdoppeln sich beide Faktoren. Die Fläche wird 4-mal so groß, nicht doppelt so groß. Also keins von beiden.',
    'Breite eines Rechtecks mit 24 cm² → Länge': 'Breite mal Länge bleibt 24 cm². Ist die Breite doppelt so groß, muss die Länge halb so groß sein. Das ist antiproportional.',
    'Zeit bei gleichem Tempo → Strecke': 'Bei gleichem Tempo schaffst du in jeder Minute gleich viel. In der doppelten Zeit kommst du darum doppelt so weit. Das ist proportional.',
    'Verbrauchte Daten → Handypreis mit Grundgebühr': 'Die Grundgebühr zahlst du immer, auch ohne Daten. Bei doppelten Daten verdoppelt sich nur der Teil für die Daten, nicht der ganze Preis. Also keins von beiden.',
    'Zahl der Gewinner → Anteil am festen Preisgeld': 'Das Preisgeld bleibt gleich. Teilen es sich doppelt so viele Gewinner, bekommt jeder halb so viel. Das ist antiproportional.',
    'Länge auf der Karte → Länge in echt': 'Der Maßstab ist überall auf der Karte gleich. Eine doppelt so lange Strecke auf der Karte ist darum auch in echt doppelt so lang. Das ist proportional.'
  };
  Fertig('proportional.erkennen', {
    merk: 'Verdopple das eine. Verdoppelt sich das andere, halbiert es sich, oder keins davon?',
    clip: [
      ['Mit 7 warst du 120 cm groß. Bist du mit 14 dann 240 cm?', big(['7 Jahre: 120 cm', '14 Jahre: ?'])],
      ['Der Test: Verdopple und schau, was passiert.', tab(['das eine', 'mal 2'], ['das andere', '…'])],
      ['Doppelt so viele Hefte kosten das Doppelte. Das heißt proportional.', tab(['Hefte', 2, 4], ['Preis', '3 €', '6 €'])],
      ['Doppelt so viele Helfer, halbe Zeit: antiproportional.', tab(['Helfer', 2, 4], ['Stunden', 6, 3])],
      ['Mit 14 bist du 160 cm, nicht 240 cm. Welche Art ist das?', tab(['Alter', 7, 14], ['Größe', '120 cm', '160 cm']), { frage: ['proportional', 'keins von beiden'], ok: 1 }],
      ['Keins von beiden! Die Größe wächst, aber sie verdoppelt sich nicht.', { k: 'chart', max: 240, labels: ['7 J.', '14 J.', 'doppelt'], vals: [120, 160, 240] }],
      ['Verdoppelt sich das andere: proportional. Halbiert es sich: antiproportional.', tab(['mal 2 → mal 2', 'proportional'], ['mal 2 → durch 2', 'antiproportional'])]
    ],
    zeig: [
      ['Ein Taxi kostet 4 € Grundpreis und 2 € pro km. Ist der Preis proportional zur Strecke?', dial('prop', { k: 2, fix: 4, a: 'km' }, 2)],
      ['2 km kosten 4 + 2 · 2 = 8 €.', tab(['km', 2, 4], ['Preis', '8 €', '…'])],
      ['Wir verdoppeln: 4 km kosten 4 + 4 · 2 = 12 €.', tab(['km', 2, 4], ['Preis', '8 €', '12 €'])],
      ['Das Doppelte von 8 € wären 16 €. Es sind 12 €. Also nicht proportional.', big('12 € ≠ 16 €')]
    ],
    anders: [
      ['Ein Taxi kostet 4 € Grundpreis und 2 € pro km. Schau auf den Start: Was kostet es bei 0 km?', dial('prop', { k: 2, fix: 4, a: 'km' }, 0)],
      ['Das Taxi kostet schon 4 €, bevor es losfährt. Die Gerade beginnt nicht bei 0: nicht proportional.', big('0 km → 4 €')],
      ['Bei Äpfeln gilt: 0 kg kosten 0 €. Die Gerade beginnt bei 0. Das ist proportional.', dial('prop', { k: 2 }, 0)]
    ],
    gen: [
      (s, r) => {
        const art = z(r, 0, 2); let xs, ys, namen;
        if (art === 0) { const k = s === 1 ? z(r, 2, 6) : s === 2 ? z(r, 3, 9) / 2 : z(r, 6, 24) / 10; xs = [[1, 2, 4], [2, 4, 6], [2, 5, 8]][s - 1]; ys = xs.map(x => rund(x * k)); }
        else if (art === 1) { const G = aus(r, [[8, 12, 16, 20, 24], [12, 24, 36, 48], [40, 80, 120]][s - 1]); xs = [[1, 2, 4], [2, 4, 6], [2, 5, 8]][s - 1]; ys = xs.map(x => rund(G / x)); }
        else { xs = [[1, 2, 4], [2, 4, 6], [2, 5, 8]][s - 1]; const auf = r() < .6, k = z(r, 1, 4), f = z(r, 2, 6); ys = xs.map(x => auf ? k * x + f : k * (xs[2] - x) + f + (k * xs[0] === f ? 1 : 0)); if (!auf && xs.every((x, i) => x * ys[i] === xs[0] * ys[0])) ys[2]++; }
        const richtig = ART[art], F = { proportional: art === 1 ? ['regel', 'Wenn x größer wird, wird y kleiner. Bei proportional wachsen beide.'] : ['regel', `Teile in jeder Spalte y durch x. Kommt überall dasselbe heraus?`], antiproportional: art === 0 ? ['begriff', 'Wenn x größer wird, wird y auch größer. Nimm die Regel, die dazu passt.'] : ['regel', 'Nimm in jeder Spalte x mal y. Kommt überall dasselbe heraus?'], 'keins von beiden': ['rechnen', 'Teile in jeder Spalte y durch x. Nimm dann x mal y. Bleibt etwas gleich?'] };
        const quot = xs.map((x, i) => `${mi(ys[i])} : ${x}`).join(', '), dopp = s < 3, why = art === 0 ? (dopp ? `Von ${xs[0]} zu ${xs[1]} verdoppelt sich x. Auch y verdoppelt sich: von ${mi(ys[0])} zu ${mi(ys[1])}. Außerdem ist y : x immer ${mi(rund(ys[0] / xs[0]))}. Das ist proportional.` : `In jeder Spalte ergibt y : x dasselbe: ${quot.replace(/, /g, ' und ')} ergeben immer ${mi(rund(ys[0] / xs[0]))}. Das heißt: doppeltes x, doppeltes y. Also proportional.`)
          : art === 1 ? (dopp ? `Von ${xs[0]} zu ${xs[1]} verdoppelt sich x. Dabei halbiert sich y: von ${mi(ys[0])} zu ${mi(ys[1])}. Außerdem ist x · y immer ${mi(rund(xs[0] * ys[0]))}. Das ist antiproportional.` : `In jeder Spalte ergibt x · y dasselbe: ${xs.map((x, i) => `${x} · ${mi(ys[i])}`).join(' und ')} ergeben immer ${mi(rund(xs[0] * ys[0]))}. Das heißt: doppeltes x, halbes y. Also antiproportional.`)
            : dopp ? `Von ${xs[0]} zu ${xs[1]} verdoppelt sich x. Aber y geht von ${mi(ys[0])} zu ${mi(ys[1])}. Das ist weder das Doppelte noch die Hälfte. Also keins von beiden.` : `Bei proportional wäre y : x immer gleich, bei antiproportional x · y. Hier nicht: ${ys[0]} : ${xs[0]} = ${mi(rund(ys[0] / xs[0]))}, aber ${ys[2]} : ${xs[2]} = ${mi(rund(ys[2] / xs[2]))}. Und ${xs[0]} · ${ys[0]} = ${xs[0] * ys[0]}, aber ${xs[2]} · ${ys[2]} = ${xs[2] * ys[2]}.`;
        return wahl(r, 'Welche Art von Zuordnung zeigt die Tabelle?', richtig, ART.filter(a => a !== richtig).map(a => [a, ...F[a]]), 'Verdopple x oder rechne in jeder Spalte: Bleibt y : x gleich? Oder x · y?', why, tab(['x', ...xs], ['y', ...ys]));
      },
      (s, r) => {
        const L = [[['Anzahl der Kinokarten → Gesamtpreis', 0], ['Anzahl der Helfer → Zeit beim Aufräumen', 1], ['Alter eines Kindes → Körpergröße', 2], ['Menge Äpfel in kg → Preis', 0], ['Anzahl der Kinder → Bonbons pro Kind aus einer Tüte', 1], ['Uhrzeit → Temperatur draußen', 2]],
          [['Volle Kästen Wasser → Anzahl der Flaschen', 0], ['Tempo auf einer festen Strecke → Fahrzeit', 1], ['Taxistrecke → Preis mit Grundgebühr', 2], ['Seite eines Quadrats → Umfang', 0], ['Seiten pro Tag → Tage für ein Buch', 1], ['Anzahl der Musiker → Länge eines Liedes', 2]],
          [['Seite eines Quadrats → Flächeninhalt', 2], ['Breite eines Rechtecks mit 24 cm² → Länge', 1], ['Zeit bei gleichem Tempo → Strecke', 0], ['Verbrauchte Daten → Handypreis mit Grundgebühr', 2], ['Zahl der Gewinner → Anteil am festen Preisgeld', 1], ['Länge auf der Karte → Länge in echt', 0]]][s - 1];
        const [T, art] = aus(r, L), richtig = ART[art], S = { proportional: 'Verdopple die erste Größe. Wird die zweite dann genau doppelt so groß?', antiproportional: 'Verdopple die erste Größe. Wird die zweite dann genau halb so groß?', 'keins von beiden': 'Rechne es mit kleinen Zahlen durch. Was passiert beim Verdoppeln?' };
        return wahl(r, `Welche Art von Zuordnung ist das? ${T}`, richtig, ART.filter(a => a !== richtig).map(a => [a, 'begriff', S[a]]), 'Was passiert mit der zweiten Größe, wenn sich die erste verdoppelt?', ART_WARUM[T] || ['Verdoppelt sich die erste Größe, verdoppelt sich auch die zweite.', 'Verdoppelt sich die erste Größe, halbiert sich die zweite.', 'Beim Verdoppeln wird die zweite Größe weder genau doppelt noch genau halb so groß.'][art], big(['mal 2', '↓', '?']));
      },
      (s, r) => {
        const anti = r() < .5, [a, c] = aus(r, s === 1 ? [[2, 4], [2, 6], [3, 6]] : s === 2 ? [[4, 6], [6, 9], [4, 10]] : [[6, 15], [8, 12], [12, 9], [15, 6]]), y = c * z(r, 1, s === 2 ? 3 : 2) * (s === 1 ? 1 : 1) * (anti || c % a === 0 ? 1 : 1), Y = anti ? y : a * z(r, 2, 6) / (s === 3 ? 2 : 1), e = anti ? a * Y / c : Y * c / a, G = rund(a * Y), q = rund(Y / a);
        return zahl(`Diese Zuordnung ist ${anti ? 'antiproportional' : 'proportional'}. Welche Zahl gehört unter die ${c}?`, e, '', anti ? 'Bei antiproportional bleibt x · y immer gleich.' : 'Bei proportional bleibt y : x immer gleich.', anti ? `In jeder Spalte ergibt x · y dasselbe. Links: ${a} · ${mi(Y)} = ${mi(G)}. Rechts muss ${c} mal die gesuchte Zahl auch ${mi(G)} ergeben: ${mi(G)} : ${c} = ${mi(e)}.` : `In jeder Spalte ergibt y : x dasselbe. Links: ${mi(Y)} : ${a} = ${mi(q)}. Jedes y ist also ${q === 1 ? 'so groß' : `${mi(q)}-mal so groß`} wie sein x. Unter die ${c} gehört ${c} · ${mi(q)} = ${mi(e)}.`, tab(['x', a, c], ['y', Y, '…']), { fallen: glatt([[rund(anti ? Y * c / a : a * Y / c, 4), 'begriff', anti ? 'Du hast proportional gerechnet. Lies noch einmal, welche Art es ist.' : 'Du hast antiproportional gerechnet. Lies noch einmal, welche Art es ist.'], [Y + b(c - a), 'operation', 'Du hast den Unterschied dazugezählt. Hier geht es um Malnehmen und Teilen.'], [Y - b(c - a), 'operation', 'Du hast den Unterschied abgezogen. Hier geht es um Malnehmen und Teilen.'], [anti ? G : q, 'schritt', anti ? `Das ist x · y. Welche Zahl mal ${c} ergibt das?` : `Das ist der Wert für 1. Gesucht ist er für ${c}.`]]), schritte: anti ? [[`Wie viel ist ${a} · ${mi(Y)}?`, G], [`Welche Zahl mal ${c} ergibt ${mi(G)}?`, e]] : [[`Welcher Wert gehört zur 1? Rechne ${mi(Y)} : ${a}.`, q], [`Und welcher Wert gehört zur ${c}?`, e]] });
      }
    ]
  });

  // ---------- Prozente ----------
  const TEIL = { 1: 100, 5: 20, 10: 10, 20: 5, 25: 4, 50: 2 };
  Fertig('prozent.schaetzen', {
    merk: 'Halb sind 50 %, ein Viertel 25 %, ein Zehntel 10 %. Daraus baust du alles.',
    clip: [
      ['Wie viel sind 50 % von 80 €? Das geht im Kopf.', big(['50 % von 80 €', '= ?'])],
      ['50 % heißt 50 von 100. Das ist genau die Hälfte.', { k: 'hundreds', list: [['50 %', 50]] }],
      ['Die Hälfte von 80 € sind 40 €.', model('80 €', '40 €', '40 €')],
      ['25 % passt viermal in 100 %. Das ist ein Viertel, also 20 €.', model('80 €', '20 €', '20 €', '20 €', '20 €')],
      ['10 % passt zehnmal in 100 %. Wie viel sind 10 % von 80 €?', { k: 'hundreds', list: [['10 %', 10]] }, { frage: ['10 €', '8 €'], ok: 1 }],
      ['8 €! Ein Zehntel heißt: durch 10. 10 € wären es bei 100 €.', big('80 € : 10 = 8 €')],
      ['Und 30 %? Das ist dreimal 10 %, also dreimal 8 €.', big(['30 % = 3 · 10 %', '3 · 8 € = 24 €'])],
      ['Hälfte, Viertel, Zehntel: Teile durch 2, durch 4 oder durch 10.', tab(['Prozent', '50 %', '25 %', '10 %'], ['Teil', 'Hälfte', 'Viertel', 'Zehntel'], ['rechne', ': 2', ': 4', ': 10'])]
    ],
    zeig: [
      ['Wie viel sind 75 % von 60 €? 75 % sind dreimal 25 %.', model('60 €', '25 %', '25 %', '25 %', '25 %')],
      ['25 % passt viermal in 100 %. Es ist ein Viertel: 60 € : 4 = 15 €.', model('60 €', '15 €', '15 €', '15 €', '15 €')],
      ['75 % sind drei Viertel: 3 · 15 € = 45 €.', big('3 · 15 € = 45 €')],
      ['75 % von 60 € sind 45 €.', { k: 'hundreds', list: [['75 %', 75]] }]
    ],
    anders: [
      ['Im Kino sind 30 von 40 Plätzen besetzt. Wie viel Prozent sind das ungefähr?', model('40 Plätze', '30 besetzt', 'frei')],
      ['Die Hälfte wären 20 Plätze. Es sind mehr, also mehr als 50 %.', model('40 Plätze', '20', '20')],
      ['Ein Viertel sind 10 Plätze. 30 Plätze sind drei Viertel.', model('40 Plätze', '10', '10', '10', '10')],
      ['Ein Viertel sind 25 %. Drei Viertel sind 3 · 25 % = 75 %.', { k: 'hundreds', list: [['75 %', 75]] }]
    ],
    gen: [
      (s, r) => {
        const p = aus(r, [[10, 25, 50], [20, 75, 5, 30, 1], [15, 90, 35, 45, 60, 99]][s - 1]), G = p === 1 || p === 99 ? 100 * z(r, 2, 9) : 20 * aus(r, [1, 2, 3, 4, 6, 7, 8, 9, 10, 11, 12, 15].slice(0, [6, 9, 12][s - 1])), W = rund(G * p / 100);
        const w = p === 75 ? [`Wie viel Euro sind 25 % von ${G} €, also ein Viertel?`, G / 4, `25 % passen 4-mal in 100 %, das ist ein Viertel: ${G} € : 4 = ${mi(G / 4)} €. 75 % sind 3-mal 25 %, also drei Viertel: 3 · ${mi(G / 4)} € = ${mi(W)} €.`] : p === 99 ? [`Wie viel Euro sind 1 % von ${G} €?`, G / 100, `99 % sind fast alles. Es fehlt nur 1 %. 1 % ist ein Hundertstel: ${G} € : 100 = ${G / 100} €. Zieh das vom Ganzen ab: ${G} € − ${G / 100} € = ${W} €.`] : p === 15 || p === 35 || p === 45 ? [`Wie viel Euro sind 5 % von ${G} €? Das ist die Hälfte von 10 %.`, G / 20, `Zerlege ${p} % in ${p === 15 ? '10 % und 5 %' : `${(p - 5) / 10}-mal 10 % und einmal 5 %`}. 10 % sind ein Zehntel: ${G} € : 10 = ${mi(G / 10)} €. 5 % sind halb so viel, also ${mi(G / 20)} €. Zusammen: ${p === 15 ? '' : `${(p - 5) / 10} · `}${mi(G / 10)} € + ${mi(G / 20)} € = ${mi(W)} €.`] : TEIL[p] ? [null, 0, `${p} % ${p === 1 ? 'passt' : 'passen'} ${TEIL[p]}-mal in 100 %. ${p} % ${p === 1 ? 'ist' : 'sind'} also ${{ 100: 'ein Hundertstel', 20: 'ein Zwanzigstel', 10: 'ein Zehntel', 5: 'ein Fünftel', 4: 'ein Viertel', 2: 'die Hälfte' }[TEIL[p]]} vom Ganzen. Darum teilst du durch ${TEIL[p]}: ${G} € : ${TEIL[p]} = ${mi(W)} €.`] : [`Wie viel Euro sind 10 % von ${G} €?`, G / 10, `10 % sind ein Zehntel: ${G} € : 10 = ${mi(G / 10)} €. ${p} % sind ${p / 10}-mal so viel wie 10 %: ${p / 10} · ${mi(G / 10)} € = ${mi(W)} €.`];
        return zahl(`Rechne im Kopf: Wie viel sind ${p} % von ${G} €?`, W, '€', p === 75 ? 'Starte mit 25 %. Das ist ein Viertel.' : p === 99 ? 'Wie viel Prozent fehlen bis 100 %? Rechne erst diesen kleinen Teil aus.' : TEIL[p] ? `Wie oft passt ${p} % in 100 %? Durch diese Zahl teilst du.` : p % 10 ? 'Starte mit 10 %. Dann 5 %: Das ist die Hälfte davon.' : 'Starte mit 10 %. Das ist ein Zehntel.', w[2], { k: 'hundreds', list: [[`${p} %`, p]] }, { fallen: glatt([[p, 'begriff', `${p} wären es bei 100 €. Hier ist das Ganze ${G} €.`], [G - W, 'ablesen', `Das sind die anderen ${100 - p} %. Gesucht sind ${p} %.`], p > 1 ? [G / p, 'operation', TEIL[p] ? `Du hast durch ${p} geteilt. Wie oft passt ${p} % in 100 %?` : `Du hast durch ${p} geteilt. Rechne zuerst einen kleinen Teil aus, zum Beispiel 10 %.`] : [G, 'ablesen', 'Das ist das Ganze, also 100 %. Gesucht ist 1 % davon.'], [G - p, 'operation', 'Prozent und Euro kann man nicht voneinander abziehen.'], [W / 10, 'stelle', 'Da ist eine Stelle verrutscht. Prüfe mit 10 %.'], [W * 10, 'stelle', 'Da ist eine Stelle verrutscht. Prüfe mit 10 %.']]), ...(w[0] ? { schritte: [[w[0], rund(w[1])], [`Und wie viel Euro sind dann ${p} %?`, W]] } : {}) });
      },
      (s, r) => {
        const P = [[25, 50, 75, 10, 90], [20, 40, 60, 80, 10], [5, 15, 33, 67, 85]][s - 1], p = aus(r, P), n = aus(r, [[40, 60, 200], [51, 99, 198, 302], [59, 121, 397, 603]][s - 1]), a = Math.max(1, Math.round(n * p / 100) + (s === 1 ? 0 : aus(r, [-1, 1]) * (n > 150 ? 1 : 0))), echt = a / n * 100;
        const rest = [5, 10, 20, 25, 33, 40, 50, 60, 67, 75, 80, 90].filter(q => b(q - echt) > 14 && b(q - (100 - Math.round(echt))) > 3), umk = Math.round((100 - p) / 5) * 5;
        const genau = a * 100 === p * n, um = genau ? '' : 'etwa ', rd = genau ? '' : 'rund ', ca = x => Number.isInteger(x) ? `${x}` : `etwa ${Math.round(x)}`, zehn = `10 % sind ein Zehntel: Von ${n} sind das ${ca(n / 10)} Plätze.`;
        const gl = genau ? 'genau' : 'etwa', why = p === 50 ? `Die Hälfte von ${n} sind ${ca(n / 2)} Plätze. ${a} ist ${gl} so viel. Die Hälfte vom Ganzen sind 50 %.` : p === 25 ? `Ein Viertel von ${n} sind ${ca(n / 4)} Plätze. ${a} ist ${gl} so viel. Ein Viertel vom Ganzen sind 25 %.` : p === 75 ? `Ein Viertel von ${n} sind ${ca(n / 4)} Plätze, das sind 25 %. ${a} sind ${um}3-mal so viel, also ${rd}75 %.` : p === 10 ? `Ein Zehntel von ${n} sind ${ca(n / 10)} Plätze. ${a} ist ${gl} so viel. Ein Zehntel vom Ganzen sind 10 %.` : p === 33 ? `Ein Drittel von ${n} sind etwa ${Math.round(n / 3)} Plätze. ${a} ist etwa so viel. Ein Drittel von 100 % sind rund 33 %.` : p === 67 ? `Ein Drittel von ${n} sind etwa ${Math.round(n / 3)} Plätze. ${a} sind etwa doppelt so viel, also zwei Drittel. Zwei Drittel von 100 % sind rund 67 %.` : p === 5 ? `${zehn} ${a} ist etwa die Hälfte davon, also rund 5 %.` : p % 10 ? `${zehn} 5 % sind die Hälfte davon. ${p} % sind ${p === 15 ? '10 % und 5 % zusammen' : `${(p - 5) / 10}-mal 10 % und einmal 5 %`}, also etwa ${Math.round(n * p / 100)} Plätze. Das passt zu ${a}.` : `${zehn} ${a} sind ${um}${p / 10}-mal so viel, also ${rd}${p} %.`;
        const falsch = [...(b(umk - echt) > 14 ? [[`${umk} %`, 'ablesen', 'Das passt zu den freien Plätzen. Gefragt sind die besetzten.']] : []), ...(a < 100 && b(a - echt) > 14 ? [[`${a} %`, 'begriff', `${a} ist die Anzahl der Plätze. So viel Prozent wären es bei 100 Plätzen, hier sind es ${n}.`]] : []), ...mische(r, rest).slice(0, 2).map(q => [`${q} %`, 'ablesen', `Das ist zu ${q > echt ? 'viel' : 'wenig'}. Zum Vergleich: 10 % sind ${ca(n / 10)} Plätze.`])];
        return wahl(r, `${a} von ${n} Plätzen im Kino sind besetzt. Wie viel Prozent sind das ungefähr?`, `${p} %`, falsch, 'Wie viele Plätze wären die Hälfte? Und wie viele ein Zehntel?', why, model(`${n} Plätze`, `${a} besetzt`, 'frei'));
      },
      (s, r) => { const G = aus(r, [[40, 80, 200], [60, 120, 300], [160, 240, 360]][s - 1]), p = aus(r, [[10, 25, 50, 75], [20, 30, 60, 75, 80], [15, 35, 45, 55, 85]][s - 1]), W = G * p / 100, why = p === 50 ? `${W} € ist die Hälfte von ${G} €, denn 2 · ${W} = ${G}. Die Hälfte vom Ganzen sind 50 von 100, also 50 %.` : p === 25 ? `${W} € ist ein Viertel von ${G} €, denn 4 · ${W} = ${G}. Ein Viertel vom Ganzen sind 25 %.` : p === 10 ? `${W} € ist ein Zehntel von ${G} €, denn 10 · ${W} = ${G}. Ein Zehntel vom Ganzen sind 10 %.` : p === 75 ? `Such einen leichten Anteil: 25 % sind ein Viertel, also ${G} € : 4 = ${G / 4} €. In ${W} € steckt das 3-mal. Darum sind es 3-mal 25 %, also 75 %.` : p % 10 ? `10 % sind ein Zehntel: ${G / 10} €. 5 % sind die Hälfte davon: ${G / 20} €. In ${W} € stecken ${p === 15 ? '' : `${(p - 5) / 10}-mal `}${G / 10} € und noch ${G / 20} €. Das sind ${p === 15 ? '' : `${(p - 5) / 10}-mal `}10 % und 5 %, also ${p} %.` : `10 % sind ein Zehntel: ${G} € : 10 = ${G / 10} €. Das passt ${p / 10}-mal in ${W} €, denn ${W} : ${G / 10} = ${p / 10}. Also sind es ${p / 10}-mal 10 %: ${p} %.`;
        return { type: 'streifen', q: `Der ganze Streifen sind ${G} €. Wie viel Prozent sind ${mi(W)} €? Zieh den Streifen bis dorthin.`, hint: s === 1 ? `Wie viel Euro wäre die Hälfte von ${G} €? Und wie viel ein Viertel oder ein Zehntel?` : s === 2 ? `10 % sind ${G / 10} €. Wie oft passt das in ${mi(W)} €?` : `10 % sind ${G / 10} €, 5 % sind die Hälfte davon. Setz ${mi(W)} € daraus zusammen.`, why, max: G, unit: '€', goal: p, hide: 'w' }; }
    ]
  });

  Fertig('prozent.wert', {
    merk: 'Erst 1 % ausrechnen: durch 100. Dann mal die Prozentzahl.',
    clip: [
      ['In 200 g Schokocreme stecken 55 % Zucker. Wie viel Gramm?', { k: 'hundreds', list: [['Zucker', 55]] }],
      ['Das ganze Glas sind 100 %. Dieses Ganze heißt Grundwert.', tab(['Prozent', '100 %'], ['Gramm', '200 g'])],
      ['Geh wie beim Dreisatz erst runter auf 1 %. Wie rechnest du?', tab(['Prozent', '100 %', '1 %'], ['Gramm', '200 g', '?']), { frage: ['durch 100', 'durch 55'], ok: 0 }],
      ['Durch 100! Aus 100 % wird 1 %, aus 200 g werden 2 g.', tab(['Prozent', '100 %', '1 %'], ['Gramm', '200 g', '2 g'])],
      ['Jetzt hoch auf 55 %. Auf beiden Seiten mal 55.', tab(['Prozent', '100 %', '1 %', '55 %'], ['Gramm', '200 g', '2 g', '110 g'])],
      ['110 g Zucker. Das ist der Prozentwert. Mehr als das halbe Glas!', model('200 g', '110 g Zucker', '90 g')],
      ['Immer so: durch 100 auf 1 %, dann mal die Prozentzahl.', big(['200 g : 100 = 2 g', '55 · 2 g = 110 g'])]
    ],
    zeig: [
      ['30 % von 400 Kindern kommen mit dem Rad. Wie viele sind das?', tab(['Prozent', '100 %', '30 %'], ['Kinder', '400', '…'])],
      ['100 % sind 400 Kinder. 1 % sind 400 : 100 = 4 Kinder.', tab(['Prozent', '100 %', '1 %', '30 %'], ['Kinder', '400', '4', '…'])],
      ['30 % sind 30-mal so viele: 30 · 4 = 120.', big('30 · 4 = 120')],
      ['120 Kinder kommen mit dem Rad.', tab(['Prozent', '100 %', '1 %', '30 %'], ['Kinder', '400', '4', '120'])]
    ],
    anders: [
      ['30 % von 400 Kindern, ein anderer Weg: Prozent heißt Hundertstel. 30 % sind 0,30.', big('30 % = {30/100} = 0,3')],
      ['Durch 100 und dann mal 30 ist dasselbe wie mal 0,3.', big(['400 : 100 · 30', '= 400 · 0,3'])],
      ['Also in einem Schritt: 400 · 0,3 = 120. Es sind 120 Kinder.', big('400 · 0,3 = 120')]
    ],
    gen: [
      (s, r) => {
        const p = aus(r, [[10, 20, 25, 50], [3, 6, 8, 12, 15, 24, 35, 42, 65, 80], [2.5, 12.5, 7, 19, 4.5, 37, 1.5]][s - 1]), G = s === 1 ? 100 * z(r, 2, 9) : s === 2 ? 100 * z(r, 2, 9) + aus(r, [0, 50]) * (p % 2 ? 0 : 1) : 40 * z(r, 2, 22), W = rund(G * p / 100), e = rund(G / 100);
        const [q, u] = s === 3 ? aus(r, [[`Wie viel sind ${mi(p)} % von ${G} €?`, '€'], [`${G} g Teig enthalten ${mi(p)} % Butter. Wie viel Gramm sind das?`, 'g']]) : aus(r, [[`Wie viel sind ${p} % von ${G} €?`, '€'], [`${p} % von ${G} Kindern spielen ein Instrument. Wie viele Kinder sind das?`, 'Kinder'], [`In ${G} g Müsli stecken ${p} % Zucker. Wie viel Gramm sind das?`, 'g']]);
        const U = u === 'Kinder' ? '' : ` ${u}`;
        return zahl(q, W, u, `${G}${U} sind das Ganze, also 100 %. Wie viel ist 1 % davon?`, `Erst runter auf 1 %: Das ist ein Hundertstel vom Ganzen, also ${G}${U} : 100 = ${mi(e)}${U}. Dann hoch auf ${mi(p)} %: ${mi(p)}-mal so viel, also ${mi(p)} · ${mi(e)}${U} = ${mi(W)}${U}.${u === 'Kinder' ? ` Das sind ${mi(W)} Kinder.` : ''}`, tab(['Prozent', '100 %', '1 %', `${mi(p)} %`], [{ '€': 'Euro', g: 'Gramm' }[u] || u, `${G}`, '…', '…']), { fallen: glatt([[G, 'ablesen', 'Das ist das Ganze, also 100 %.'], [p, 'begriff', `Das wäre richtig, wenn das Ganze 100 wäre. Hier ist es ${G}.`], [G - W, 'ablesen', `Das sind die anderen ${mi(rund(100 - p))} %. Gesucht sind ${mi(p)} %.`], [G / p, 'operation', 'Du hast durch die Prozentzahl geteilt. Teile durch 100, dann mal die Prozentzahl.'], [e, 'schritt', `Das ist 1 %. Gesucht sind ${mi(p)} %.`], [G - p, 'operation', 'Prozent kann man nicht direkt vom Ganzen abziehen.'], [W / 10, 'stelle', 'Da ist eine Stelle verrutscht. Vergleiche mit 10 %.'], [W * 10, 'stelle', 'Da ist eine Stelle verrutscht. Vergleiche mit 10 %.'], [W * 100, 'schritt', 'Du hast mit der Prozentzahl malgenommen. Es fehlt noch: durch 100.']]), schritte: [[`Wie viel ist 1 % von ${G}${U}? Teile durch 100.`, e], [`Wie viel sind dann ${mi(p)} %? Rechne mal ${mi(p)}.`, W]] });
      },
      (s, r) => {
        const p = s === 1 ? 5 * z(r, 3, 19) : s === 2 ? z(r, 1, 9) : aus(r, [12.5, 2.5, 7.5, 110, 120, 125, 150, 17.5]), G = 100;
        return zahl(`Du willst ${mi(p)} % von einem Preis ausrechnen. Mit welcher Kommazahl nimmst du den Preis mal?`, p / 100, '', `Prozent heißt: durch 100. Wie schreibst du ${mi(p)} : ${G}?`, `Prozent heißt Hundertstel: ${mi(p)} % = ${mi(p)} : 100 = ${mi(p / 100)}. Also rechnest du Preis · ${mi(p / 100)}.`, big([`${mi(p)} % vom Preis`, '= Preis · ▢']), { fallen: [[p / 10, 'stelle', s === 2 ? `Das wären ${p * 10} %. An welcher Stelle stehen die Hundertstel?` : 'Du hast durch 10 geteilt. Prozent heißt: durch 100.'], [p, 'schritt', 'Damit wäre das Ergebnis viel zu groß. Prozent heißt: durch 100.'], [rund(p / 1000), 'stelle', 'Das Komma ist eine Stelle zu weit gerutscht.'], ...(p < 100 ? [[rund(1 - p / 100), 'ablesen', 'Damit rechnest du aus, was übrig bleibt.']] : []), ...(p > 100 ? [[rund(p / 100 - 1), 'begriff', 'Das sind die Prozente über 100. Das ganze Stück davor fehlt.']] : [])] });
      }
    ]
  });

  Fertig('prozent.satz', {
    merk: 'Prozentsatz: Teil durch Ganzes. Lies die Kommazahl in Hundertsteln: 0,6 sind 60 %.',
    clip: [
      ['12 von 20 Elfmetern oder 15 von 30? Wer ist besser?', tab(['Mia', '12 von 20'], ['Tom', '15 von 30'])],
      ['Tom hat mehr Tore. Aber auch mehr Schüsse.', tab(['', 'Tore', 'Schüsse'], ['Mia', 12, 20], ['Tom', 15, 30])],
      ['Vergleiche den Anteil: Welcher Teil der Schüsse ist drin?', { k: 'bars', rows: [[12, 20], [15, 30]] }],
      ['Tom: 15 von 30. Wie viel Prozent sind das?', { k: 'bars', rows: [[15, 30]] }, { frage: ['15 %', '50 %'], ok: 1 }],
      ['Die Hälfte, also 50 %. So rechnest du es: Teil durch Ganzes.', big('15 : 30 = 0,5')],
      ['0,5 sind 50 Hundertstel. Hundertstel heißen Prozent: 50 %.', big(['0,5 = {50/100}', '= 50 %'])],
      ['Mia: 12 durch 20 ist 0,6. Das sind 60 %.', big(['12 : 20 = 0,6', '0,6 = 60 %'])],
      ['Mia trifft besser. Ihr Prozentsatz ist höher, trotz weniger Toren.', { k: 'hundreds', list: [['Mia', 60], ['Tom', 50]] }]
    ],
    zeig: [
      ['In einer Klasse sind 25 Kinder. 8 davon haben einen Hund. Wie viel Prozent sind das?', model('25 Kinder', '8 mit Hund', '17 ohne')],
      ['Das Ganze sind 25 Kinder, der Teil sind 8.', big('Teil 8, Ganzes 25')],
      ['Teil durch Ganzes: 8 : 25 = 0,32.', big('8 : 25 = 0,32')],
      ['0,32 sind 32 Hundertstel, also 32 %. Das ist der Prozentsatz.', { k: 'hundreds', list: [['32 %', 32]] }]
    ],
    anders: [
      ['8 von 25 Kindern haben einen Hund. Mach aus 25 Kindern 100, dann kannst du die Prozente ablesen.', model('100', '25', '25', '25', '25')],
      ['Viermal so viele Kinder, viermal so viele Hunde: 4 · 8 = 32.', tab(['Kinder', 25, 100], ['mit Hund', 8, 32])],
      ['32 von 100 sind 32 %.', big('{8/25} = {32/100} = 32 %')]
    ],
    gen: [
      (s, r) => {
        const G = aus(r, [[10, 20, 50, 40], [25, 60, 80, 150, 250, 300], [30, 45, 70, 90, 120, 130]][s - 1]), min = 100 / ggt(100, G);
        if (s === 3) { let W = z(r, Math.ceil(G / 8), Math.floor(G * .85)); while (W * 200 % G === 0) W++; /* weder glatt noch genau auf ,5 */ const x = W / G * 100, e = Math.round(x);
          return zahl(`${W} von ${G} Losen sind Gewinne. Wie viel Prozent sind das? Runde auf ganze Prozent.`, e, '%', 'Teile den Teil durch das Ganze. Lies dann die Hundertstel ab.', `Gesucht ist der Anteil: ${W} von ${G}. Darum Teil durch Ganzes: ${W} : ${G} ≈ ${de(W / G, 3)}. Das sind rund ${e} Hundertstel, und Hundertstel heißen Prozent: ${e} %.`, model(`${G} Lose`, `${W} Gewinne`, 'Nieten'), { tol: .5, fallen: [[Math.round(G / W * 100), 'operation', 'Du hast das Ganze durch den Teil geteilt. Andersherum passt es.'], [100 - e, 'ablesen', 'Das ist der Anteil der Nieten.'], [W, 'begriff', 'Das ist die Anzahl. Wie viele wären es bei 100 Losen?'], [e / 100, 'schritt', 'Das ist die Kommazahl. Wie viel Prozent sind das?']].filter(f => b(f[0] - e) > 1.5), schritte: [[`Teile ${W} durch ${G}. Runde auf zwei Kommastellen.`, e / 100], ['Wie viel Prozent sind das?', e]] }); }
        const k = z(r, 1, Math.floor(95 / min)), p = min * (G * min * k === 100 ? k + 1 : k), W = rund(G * p / 100), [q, u, v, x] = aus(r, [[`${W} von ${G} Kindern fahren mit dem Bus zur Schule. Wie viel Prozent sind das?`, 'Kinder', 'Bus', 'andere'], [`Ben hatte ${G} € gespart. ${W} € davon hat er ausgegeben. Wie viel Prozent sind das?`, '€', 'weg', 'übrig'], [`Bei ${G} Würfen trifft Nele ${W}-mal in den Korb. Wie viel Prozent sind das?`, 'Würfe', 'Treffer', 'daneben']]);
        return zahl(q, p, '%', 'Was ist das Ganze, was ist der Teil? Rechne dann Teil durch Ganzes.', `Gesucht ist der Anteil: ${W} von ${G}. Darum Teil durch Ganzes: ${W} : ${G} = ${mi(p / 100)}. Das sind ${p} Hundertstel, und Hundertstel heißen Prozent: ${p} %.`, model(`${G} ${u}`, `${W} ${v}`, x), { fallen: glatt([[W, 'begriff', `${W} ist der Teil. Wie viele wären es bei 100?`], [100 - p, 'ablesen', 'Das ist der andere Teil.'], [G / W, 'operation', 'Du hast das Ganze durch den Teil geteilt. Andersherum passt es.'], [G / W * 100, 'operation', 'Du hast das Ganze durch den Teil geteilt. Andersherum passt es.'], [p / 100, 'schritt', 'Das ist die Kommazahl. Wie viel Prozent sind das?'], [G - W, 'operation', 'Das ist der Rest. Gesucht ist ein Anteil in Prozent.'], [p / 10, 'stelle', 'Da ist eine Stelle verrutscht.']]), schritte: [[`Teile ${W} durch ${G}. Welche Kommazahl kommt heraus?`, rund(W / G)], ['Wie viel Prozent sind das?', p]] });
      },
      (s, r) => {
        const [A, B] = mische(r, NAMEN), D = [[[10, 6], [20, 10], [10, 8], [20, 14], [50, 20], [50, 35]], [[20, 13], [25, 15], [40, 22], [25, 18], [50, 27], [40, 30]], [[25, 17], [40, 26], [80, 60], [75, 54], [60, 42], [125, 85]]][s - 1];
        let x = aus(r, D), y; const mehr = D.filter(e => e[1] > x[1] && e[1] / e[0] < x[1] / x[0] - .01), alle = D.filter(e => b(e[1] / e[0] - x[1] / x[0]) > .01); y = aus(r, mehr.length ? mehr : alle);
        const pa = x[1] / x[0] * 100, pb = y[1] / y[0] * 100, best = pa > pb ? A : B, sch = pa > pb ? B : A, zeilen = mische(r, [[A, x[0], x[1]], [B, y[0], y[1]]]);
        return wahl(r, 'Wer trifft besser? Vergleiche die Anteile in Prozent.', best, [[sch, 'begriff', `Wie viel Prozent sind es bei ${sch}? Rechne: Treffer durch Würfe.`], ['beide gleich gut', 'rechnen', 'Rechne für beide: Treffer durch Würfe.']], 'Rechne für beide: Treffer durch Würfe. Wie viel Prozent sind das jeweils?', `Es zählt nicht die Zahl der Treffer, sondern der Anteil: Treffer durch Würfe. ${A}: ${x[1]} : ${x[0]} = ${mi(rund(x[1] / x[0]))}, also ${mi(rund(pa, 1))} %. ${B}: ${y[1]} : ${y[0]} = ${mi(rund(y[1] / y[0]))}, also ${mi(rund(pb, 1))} %. ${best} hat den höheren Anteil.`, tab(['Name', 'Würfe', 'Treffer'], ...zeilen));
      }
    ]
  });

  Fertig('prozent.grund', {
    merk: 'Du kennst den Teil. Rechne zurück auf 1 % oder 10 % und dann hoch auf 100 %.',
    clip: [
      ['12 Kinder sind krank: 40 % der Klasse. Wie groß ist sie?', { k: 'hundreds', list: [['12 krank', 40]] }],
      ['Gesucht ist das Ganze, also 100 %. Es heißt Grundwert.', tab(['Prozent', '40 %', '100 %'], ['Kinder', '12', '?'])],
      ['Erst runter auf 10 %: Das ist 40 % durch 4. Und die 12 Kinder?', tab(['Prozent', '40 %', '10 %'], ['Kinder', '12', '?']), { frage: ['auch durch 4', 'mal 4'], ok: 0 }],
      ['Auch durch 4! Prozente und Kinder ändern sich immer gemeinsam.', tab(['Prozent', '40 %', '10 %'], ['Kinder', '12', '3'])],
      ['Jetzt hoch auf 100 %: beide mal 10. Das sind 30 Kinder.', tab(['Prozent', '40 %', '10 %', '100 %'], ['Kinder', '12', '3', '30'])],
      ['Probe: 10 % von 30 sind 3, 40 % sind 12. Passt.', big(['30 : 10 = 3', '4 · 3 = 12'])],
      ['Das Ganze ist größer als der Teil: 30 Kinder, nicht 12.', model('30 Kinder', '12 krank', '18 gesund')]
    ],
    zeig: [
      ['Lina hat 45 € gespart. Das sind 15 % vom Preis eines Fahrrads. Was kostet das Rad?', tab(['Prozent', '15 %', '100 %'], ['Euro', '45', '…'])],
      ['15 % sind 45 €. 1 % sind 45 : 15 = 3 €.', tab(['Prozent', '15 %', '1 %', '100 %'], ['Euro', '45', '3', '…'])],
      ['100 % sind 100-mal so viel: 100 · 3 = 300.', big('100 · 3 = 300')],
      ['Das Rad kostet 300 €.', tab(['Prozent', '15 %', '1 %', '100 %'], ['Euro', '45', '3', '300'])]
    ],
    anders: [
      ['Lina hat 45 €. Das sind 15 % vom Preis. Stell dir erst ein Rad für 100 € vor: 15 % wären 15 €.', tab(['Preis', '100 €'], ['15 % davon', '15 €'])],
      ['Lina hat aber 45 €. Das ist dreimal so viel wie 15 €.', big('45 € = 3 · 15 €')],
      ['Dann ist auch der Preis dreimal so hoch: 3 · 100 € = 300 €.', tab(['Preis', '100 €', '300 €'], ['15 % davon', '15 €', '45 €'])]
    ],
    gen: [
      (s, r) => {
        const p = aus(r, [[10, 20, 25, 50], [5, 15, 30, 40, 60, 75], [12, 35, 8, 45, 65, 18, 2.5]][s - 1]), G = s === 1 ? 20 * z(r, 2, 15) : s === 2 ? 20 * z(r, 3, 30) : 40 * z(r, 3, 25), W = rund(G * p / 100), e = rund(G / 100), ganz = Number.isInteger(W), [wes, das] = G < 150 ? ['eines Rucksacks', 'der Rucksack'] : ['eines Tablets', 'das Tablet'];
        const [q, u] = aus(r, [[`Emre hat ${euro(W)} gespart. Das sind ${mi(p)} % vom Preis ${wes}. Was kostet ${das}?`, '€'], ...(ganz ? [[`${W} Kinder eines Sportvereins spielen Fußball. Das sind ${mi(p)} % aller Kinder. Wie viele Kinder hat der Verein?`, 'Kinder'], [`Ada ist ${W} km geradelt. Das sind ${mi(p)} % der Strecke. Wie lang ist die ganze Strecke?`, 'km']] : [[`Eine Anzahlung beträgt ${euro(W)}. Das sind ${mi(p)} % vom Preis. Wie hoch ist der ganze Preis?`, '€']])].slice(0, G > 100 ? 2 : 3)), geteilt = s === 1 ? 100 / p : 0;
        return zahl(q, G, u, 'Gesucht ist das Ganze, also 100 %. Ist es größer oder kleiner als der Teil?', geteilt ? `${p} % passen ${geteilt}-mal in 100 %. Das Ganze ist darum ${geteilt}-mal so groß wie der Teil: ${geteilt} · ${mi(W)} = ${G}. Das Ganze sind ${G} ${u}.` : `Prozente und ${{ '€': 'Euro', km: 'Kilometer' }[u] || u} ändern sich gemeinsam. Runter auf 1 %: beides durch ${mi(p)}, also ${mi(W)} : ${mi(p)} = ${mi(e)}. Hoch auf 100 %: beides mal 100, also 100 · ${mi(e)} = ${G} ${u}.`, geteilt ? tab(['Prozent', `${p} %`, '100 %'], [u, mi(W), '…']) : tab(['Prozent', `${mi(p)} %`, '1 %', '100 %'], [u, mi(W), '…', '…']), { fallen: glatt([[W, 'schritt', 'Das ist der Teil, den du schon kennst. Gesucht ist das Ganze.'], [rund(W * p / 100, 4), 'begriff', `Du hast ${mi(p)} % vom Teil ausgerechnet. Gesucht ist das Ganze.`], [W + p, 'operation', 'Prozent und Anzahl kann man nicht zusammenzählen.'], [e, 'schritt', 'Das ist 1 %. Gesucht sind 100 %.'], [G - W, 'schritt', 'Das ist der Rest. Gesucht ist das Ganze.'], [W * p, 'operation', 'Du hast malgenommen. Rechne zuerst zurück auf 1 %.'], [G * 10, 'stelle', 'Da ist eine Stelle verrutscht. Mach die Probe.'], [G / 10, 'stelle', 'Da ist eine Stelle verrutscht. Mach die Probe.'], [rund(W * (1 + p / 100), 4), 'begriff', `Du hast ${mi(p)} % dazugerechnet. Der Teil ist aber nicht das Ganze.`]]), schritte: geteilt ? [[`Wie oft passen ${p} % in 100 %?`, geteilt], ['Wie viel ist also das Ganze?', G]] : [[`${mi(p)} % sind ${mi(W)}. Wie viel ist 1 %?`, e], ['Wie viel sind 100 %?', G]] });
      }
    ]
  });

  const SACHEN = ['Eine Jacke', 'Ein Spiel', 'Ein Rucksack', 'Ein Pulli', 'Ein Skateboard', 'Ein Kopfhörer'];
  Fertig('prozent.rabatt', {
    merk: 'Rabatt fällt weg, Aufschlag kommt dazu. 20 % weg heißt: Du zahlst 80 % vom alten Preis.',
    clip: [
      ['Die Jacke kostet 50 €. Heute 20 % Rabatt! Was zahlst du?', tab(['Preis', '50 €'], ['Rabatt', '20 %'], ['Du zahlst', '?'])],
      ['Rabatt heißt: Ein Teil vom Preis fällt weg. Hier 20 % von 50 €.', { k: 'hundreds', list: [['20 % weg', 20]] }],
      ['10 % von 50 € sind 5 €. 20 % sind doppelt so viel: 10 €.', big(['10 % → 5 €', '20 % → 10 €'])],
      ['Die 10 € ziehst du ab. Du zahlst 40 €.', big('50 € − 10 € = 40 €')],
      ['Schneller: 20 % fallen weg. Wie viel Prozent zahlst du noch?', { k: 'hundreds', list: [['20 % weg', 20]] }, { frage: ['20 %', '80 %'], ok: 1 }],
      ['80 %, denn 100 % − 20 % = 80 %. Und 80 % von 50 € sind auch 40 €.', big(['10 % → 5 €', '80 % → 40 €'])],
      ['Mit 20 % Aufschlag wird die Jacke teurer. Die 10 € kommen dazu: 60 €, also 120 %.', tab(['20 %', 'billiger', 'teurer'], ['Rechnung', '50 − 10', '50 + 10'], ['Preis', '40 €', '60 €'], ['Anteil', '80 %', '120 %'])]
    ],
    zeig: [
      ['Ein Rucksack kostet 60 €. Es gibt 30 % Rabatt. Was zahlst du?', tab(['Preis', '60 €'], ['Rabatt', '30 %'], ['Du zahlst', '?'])],
      ['100 % − 30 % = 70 %. Du zahlst 70 % vom Preis.', { k: 'hundreds', list: [['du zahlst', 70]] }],
      ['10 % von 60 € sind 6 €. 70 % sind 7 · 6 € = 42 €.', big(['10 % → 6 €', '70 % → 42 €'])],
      ['Du zahlst 42 €. Probe: Der Rabatt ist 3 · 6 € = 18 €, und 60 € − 18 € = 42 €.', big('60 € − 18 € = 42 €')]
    ],
    anders: [
      ['60 € mit 30 % Rabatt: Leg die 60 € in 10 gleiche Häufchen. In jedem liegen 6 €, das sind 10 %.', model('60 €', '6', '6', '6', '6', '6', '6', '6', '6', '6', '6')],
      ['30 % Rabatt heißt: 3 Häufchen darfst du behalten. Das sind 18 €.', big('3 · 6 € = 18 €')],
      ['7 Häufchen gibst du ab. Du zahlst 42 €.', big('7 · 6 € = 42 €')]
    ],
    gen: [
      (s, r) => {
        const was = aus(r, SACHEN), p = aus(r, [[10, 20, 25, 50], [15, 30, 35, 40, 5, 60], [20, 25, 10, 40, 50, 30]][s - 1]), G = 20 * z(r, 1, s === 1 ? 5 : 9), R = rund(G * p / 100), N = rund(G - R);
        if (s < 3) return zahl(`${was} kostet ${G} €. Es gibt ${p} % Rabatt. Wie viel zahlst du?`, N, '€', `Wie viel Euro sind ${p} % von ${G} €? Dieser Teil fällt weg.`, `Rabatt heißt: Ein Teil vom Preis fällt weg. ${p} % von ${G} € sind ${euro(R)}. Zieh das ab: ${G} € − ${euro(R)} = ${euro(N)}. Du zahlst noch ${100 - p} % vom alten Preis.`, model(`${G} €`, 'du zahlst', `${p} % weg`), { fallen: glatt([[R, 'schritt', 'So viel sparst du. Gefragt ist, was du zahlst.'], [G - p, 'einheit', `${p} % sind nicht ${p} €. Rechne zuerst aus, wie viel ${p} % vom Preis sind.`], [G + R, 'operation', 'Du hast dazugerechnet. Rabatt macht den Preis kleiner.'], [100 - p, 'einheit', `Das sind die Prozente, die bleiben. Wie viel Euro sind das von ${G} €?`]]), schritte: [[`Wie viel Euro sind ${p} % von ${G} €?`, R], ['Wie viel zahlst du dann?', N]] });
        return zahl(`${was} kostet nach ${p} % Rabatt noch ${euro(N)}. Wie hoch war der alte Preis?`, G, '€', `${euro(N)} sind nicht 100 %. Wie viel Prozent vom alten Preis sind es?`, `Es fallen ${p} % weg. Du zahlst also noch ${100 - p} % vom alten Preis, das sind ${euro(N)}. ${p === 25 ? `Runter auf 25 %: ${euro(N)} : 3 = ${euro(N / 3)}. Hoch auf 100 %: 4 · ${euro(N / 3)}` : `Runter auf 10 %: ${euro(N)} : ${(100 - p) / 10} = ${euro(G / 10)}. Hoch auf 100 %: 10 · ${euro(G / 10)}`} = ${G} €.`, tab(['Prozent', `${100 - p} %`, '100 %'], ['Preis', euro(N), '…']), { fallen: glatt([[rund(N * (1 + p / 100), 4), 'begriff', `Du hast ${p} % vom neuen Preis dazugerechnet. Der Rabatt galt vom alten Preis.`], [N + p, 'einheit', `${p} % sind nicht ${p} €.`], [rund(N * (1 - p / 100), 4), 'operation', 'Du hast noch einmal Rabatt abgezogen. Der alte Preis war höher.'], [rund(N / p * 100, 4), 'begriff', `${euro(N)} sind nicht ${p} %. So viel Prozent sind weggefallen.`]]), schritte: [[`Wie viel Prozent vom alten Preis zahlst du noch?`, 100 - p], [`${100 - p} % sind ${euro(N)}. Wie viel Euro sind ${p === 25 ? 25 : 10} %?`, rund(N / (100 - p) * (p === 25 ? 25 : 10))], ['Wie viel Euro sind 100 %?', G]] });
      },
      (s, r) => {
        const p = aus(r, [[10, 20, 25, 50], [10, 15, 20, 25, 30, 40, 60], [10, 20, 30, 50, 40]][s - 1]), G = s === 2 ? 20 * z(r, 1, 10) : s === 1 ? 20 * z(r, 1, 6) : 100 * z(r, 1, 6), R = rund(G * p / 100);
        if (s === 1) return zahl(`Ein Ticket kostet ${G} €. Der Preis steigt um ${p} %. Wie viel kostet es jetzt?`, G + R, '€', `Wie viel sind ${p} % von ${G} €? Kommt das dazu oder weg?`, `Der Preis steigt: Zum alten Preis kommt ein Teil dazu. ${p} % von ${G} € sind ${euro(R)}. Neuer Preis: ${G} € + ${euro(R)} = ${euro(G + R)}. Das sind ${100 + p} % vom alten Preis.`, model('? €', `${G} €`, `+ ${p} %`), { fallen: glatt([[R, 'schritt', 'So viel kommt dazu. Gefragt ist der neue Preis.'], [G + p, 'einheit', `${p} % sind nicht ${p} €. Rechne zuerst aus, wie viel ${p} % vom Preis sind.`], [G - R, 'operation', 'Du hast abgezogen. Der Preis steigt aber.']]), schritte: [[`Wie viel Euro sind ${p} % von ${G} €?`, R], ['Wie hoch ist der neue Preis?', G + R]] });
        if (s === 2) { const auf = r() < .4, N = rund(auf ? G + R : G - R); return zahl(`Ein Preis ${auf ? 'steigt' : 'sinkt'} von ${G} € auf ${euro(N)}. Um wie viel Prozent ${auf ? 'steigt' : 'sinkt'} er?`, p, '%', `Um wie viel Euro ${auf ? 'steigt' : 'sinkt'} der Preis? Vergleiche das mit dem alten Preis.`, `Erst die Änderung in Euro: ${auf ? `${euro(N)} − ${G} €` : `${G} € − ${euro(N)}`} = ${euro(R)}. Verglichen wird mit dem alten Preis, er ist das Ganze. Teil durch Ganzes: ${mi(R)} : ${G} = ${mi(p / 100)}, also ${p} %.`, tab(['alt', 'neu'], [`${G} €`, euro(N)]), { fallen: glatt([[R, 'einheit', 'Das ist der Unterschied in Euro. Gesucht sind Prozent vom alten Preis.'], [rund(N / G * 100), 'schritt', 'So viel Prozent vom alten Preis kostet es jetzt. Gesucht ist die Änderung.'], [rund(R / N * 100, 4), 'begriff', 'Du hast mit dem neuen Preis verglichen. Der alte Preis ist das Ganze.'], [Math.round(R / N * 100), 'begriff', 'Du hast mit dem neuen Preis verglichen. Der alte Preis ist das Ganze.']]), schritte: [['Um wie viel Euro ändert sich der Preis?', R], [`Wie viel Prozent sind das von ${G} €?`, p]] }); }
        const erst = r() < .5, M = rund(erst ? G + R : G - R), N = rund(erst ? M * (1 - p / 100) : M * (1 + p / 100));
        return zahl(`Ein Preis von ${G} € ${erst ? 'steigt' : 'sinkt'} um ${p} %. Danach ${erst ? 'sinkt' : 'steigt'} er wieder um ${p} %. Wie hoch ist er am Ende?`, N, '€', 'Die zweiten Prozente gelten vom neuen Preis.', `Erst ${p} % von ${G} €, das sind ${euro(R)}: ${G} € ${erst ? '+' : '−'} ${euro(R)} = ${euro(M)}. Jetzt ist ${euro(M)} das neue Ganze. ${p} % davon sind ${euro(rund(M * p / 100))}, ${erst ? 'mehr' : 'weniger'} als vorher. ${euro(M)} ${erst ? '−' : '+'} ${euro(rund(M * p / 100))} = ${euro(N)}.`, big([`${G} €`, `${erst ? '+' : '−'} ${p} %`, `${erst ? '−' : '+'} ${p} %`]), { fallen: glatt([[G, 'begriff', `Die zweiten ${p} % gelten nicht mehr von ${G} €, sondern vom neuen Preis.`], [M, 'schritt', 'Das ist der Preis nach dem ersten Schritt. Es kommt noch einer.'], [rund(M * p / 100), 'schritt', 'So viel ändert sich der Preis beim zweiten Mal. Was ist der Endpreis?'], [erst ? M - p : M + p, 'einheit', `${p} % sind nicht ${p} €.`]]), schritte: [['Wie hoch ist der Preis nach dem ersten Schritt?', M], [`Wie viel Euro sind ${p} % davon?`, rund(M * p / 100)], ['Wie hoch ist der Preis am Ende?', N]] });
      }
    ]
  });

  Fertig('prozent.zinsen', {
    merk: 'Zinsen für ein Jahr: Kapital durch 100, dann mal die Prozentzahl.',
    clip: [
      ['Du legst 500 € bei der Bank an. Was bekommst du dafür?', big(['500 €', '→ ?'])],
      ['Wer Geld verleiht, bekommt Zinsen. Hier leihst du es der Bank.', { k: 'zitat', t: 'Leih mir dein Geld. Du bekommst Zinsen.' }],
      ['Dein Geld heißt Kapital. Zinssatz 3 % heißt: 3 % davon gibt es pro Jahr.', tab(['Kapital', '500 €'], ['Zinssatz', '3 %'], ['Zeit', '1 Jahr'])],
      ['Bekommst du für ein Jahr also 3 €?', big('3 % von 500 €'), { frage: ['ja, 3 €', 'nein, mehr'], ok: 1 }],
      ['Mehr! Das Kapital ist 100 %. 1 % von 500 € sind schon 5 €.', big('500 € : 100 = 5 €')],
      ['3 % sind dreimal so viel: 15 € Zinsen nach einem Jahr.', big('3 · 5 € = 15 €')],
      ['Dann hast du 515 €. Leihst du dir Geld, zahlst du selbst die Zinsen.', model('515 €', '500 €', '15 €')]
    ],
    zeig: [
      ['Ada legt 800 € für ein Jahr zu 2 % an. Wie viel Zinsen bekommt sie?', tab(['Kapital', '800 €'], ['Zinssatz', '2 %'])],
      ['Das Kapital ist das Ganze, also 100 %. 1 % sind 800 : 100 = 8 €.', big('1 % → 8 €')],
      ['2 % sind 2 · 8 = 16 €.', big('2 · 8 € = 16 €')],
      ['Ada bekommt 16 € Zinsen. Auf dem Konto sind dann 816 €.', model('816 €', '800 €', '16 €')]
    ],
    anders: [
      ['2 % Zinsen heißt: Für jeden Hunderter gibt es 2 €.', big('100 € → 2 €')],
      ['Du legst 800 € an. Darin stecken 8 Hunderter.', reihe('100 €', '100 €', '100 €', '100 €', '100 €', '100 €', '100 €', '100 €')],
      ['8-mal 2 € sind 16 €.', big('8 · 2 € = 16 €')]
    ],
    gen: [
      (s, r) => {
        const wer = aus(r, NAMEN), K = s === 1 ? 100 * z(r, 2, 12) : s === 2 ? 200 * z(r, 2, 20) : 50 * z(r, 5, 60), p = aus(r, [[2, 3, 4, 5], [1.5, 2.5, 3.5, 4.5, .5], [1.2, 1.8, 2.4, 3.6, .8]][s - 1]), Z = rund(K * p / 100), leiht = r() < .35;
        return zahl(leiht ? `${wer} leiht sich ${tsd(K)} € für ein Jahr. Der Zinssatz ist ${mi(p)} %. Wie viel Zinsen kostet das?` : `${wer} legt ${tsd(K)} € für ein Jahr an. Der Zinssatz ist ${mi(p)} %. Wie viel Zinsen gibt es?`, Z, '€', `Das Kapital ist das Ganze. Wie viel ist 1 % von ${tsd(K)} €?`, `Die Zinsen sind ${mi(p)} % von ${tsd(K)} €. 1 % ist ein Hundertstel: ${tsd(K)} € : 100 = ${euro(K / 100)}. ${mi(p)} % sind ${mi(p)}-mal so viel: ${mi(p)} · ${euro(K / 100)} = ${euro(Z)}.`, tab(['Kapital', `${tsd(K)} €`], ['Zinssatz', `${mi(p)} %`]), { fallen: glatt([[K + Z, 'schritt', 'Das ist das Geld samt Zinsen. Gefragt sind die Zinsen allein.'], [K / 100, 'schritt', `Das ist 1 %. Der Zinssatz ist ${mi(p)} %.`], [Z * 10, 'stelle', 'Da ist eine Stelle verrutscht. Vergleiche mit 1 %.'], [Z / 10, 'stelle', 'Da ist eine Stelle verrutscht. Vergleiche mit 1 %.'], [K / p, 'operation', 'Du hast durch den Zinssatz geteilt. Teile durch 100, dann mal Zinssatz.'], [Z * 100, 'schritt', 'Du hast malgenommen. Es fehlt noch: durch 100.'], [p, 'begriff', 'Das wären die Zinsen für 100 €.']]), schritte: [[`Wie viel Euro sind 1 % von ${tsd(K)} €?`, rund(K / 100)], [`Wie viel Euro sind ${mi(p)} %?`, Z]] });
      },
      (s, r) => {
        const wer = aus(r, NAMEN), K = 100 * z(r, 2, [10, 30, 40][s - 1]), p = aus(r, [[2, 3, 4, 5], [1.5, 2.5, 4, 3], [2, 3, 4, 1.5, 2.5]][s - 1]), Z = rund(K * p / 100);
        if (s < 3) return zahl(`${wer} legt ${tsd(K)} € zu ${mi(p)} % Zinsen an. Wie viel Geld ist nach einem Jahr auf dem Konto?`, K + Z, '€', 'Rechne erst die Zinsen aus. Was passiert dann mit ihnen?', `Erst die Zinsen: 1 % von ${tsd(K)} € sind ${euro(K / 100)}, ${mi(p)} % also ${mi(p)} · ${euro(K / 100)} = ${euro(Z)}. Die Zinsen kommen zum angelegten Geld dazu: ${tsd(K)} € + ${euro(Z)} = ${Number.isInteger(K + Z) ? `${tsd(K + Z)} €` : euro(K + Z)}.`, model('? €', `${tsd(K)} €`, 'Zinsen'), { fallen: glatt([[Z, 'schritt', 'Das sind die Zinsen allein. Das angelegte Geld ist auch noch da.'], [K + p, 'einheit', `${mi(p)} % sind nicht ${mi(p)} €.`], [K - Z, 'operation', 'Du hast abgezogen. Die Zinsen kommen dazu.'], [K + 10 * Z, 'stelle', 'Bei den Zinsen ist eine Stelle verrutscht.']]), schritte: [['Wie viel Euro Zinsen gibt es?', Z], ['Wie viel ist dann auf dem Konto?', K + Z]] });
        return zahl(`${wer} bekommt für ${tsd(K)} € nach einem Jahr ${euro(Z)} Zinsen. Wie hoch ist der Zinssatz?`, p, '%', `Wie viel Euro wären 1 %? Wie oft passt das in ${euro(Z)}?`, `Gesucht ist, wie viel Prozent vom Kapital die Zinsen sind. 1 % von ${tsd(K)} € sind ${K / 100} €. Das passt ${mi(p)}-mal in ${euro(Z)}: ${mi(Z)} : ${K / 100} = ${mi(p)}. Der Zinssatz ist ${mi(p)} %.`, tab(['Kapital', 'Zinsen'], [`${tsd(K)} €`, euro(Z)]), { fallen: glatt([[Z, 'einheit', 'Das sind die Zinsen in Euro. Gesucht sind Prozent vom Kapital.'], [p / 100, 'schritt', 'Das ist die Kommazahl. Wie viel Prozent sind das?'], [rund(K / Z, 4), 'operation', 'Du hast das Kapital durch die Zinsen geteilt. Andersherum passt es.'], [p * 10, 'stelle', 'Da ist eine Stelle verrutscht.'], [K / 100, 'schritt', 'So viel Euro sind 1 %. Wie oft passt das in die Zinsen?']]), schritte: [[`Wie viel Euro sind 1 % von ${tsd(K)} €?`, K / 100], [`Wie oft passt das in ${euro(Z)}?`, p]] });
      }
    ]
  });

  Fertig('prozent.monat', {
    merk: 'Erst die Zinsen fürs ganze Jahr. Dann durch 12 und mal die Monate.',
    clip: [
      ['1200 € zu 4 % angelegt, aber nur 5 Monate. Gibt es Zinsen?', tab(['Kapital', '1200 €'], ['Zinssatz', '4 %'], ['Zeit', '5 Monate'])],
      ['Ja, aber weniger. Denn der Zinssatz gilt für ein ganzes Jahr.', big('4 % pro Jahr')],
      ['Für ein ganzes Jahr: 1 % sind 12 €. 4 % sind 48 €.', big(['1200 € : 100 = 12 €', '4 · 12 € = 48 €'])],
      ['Und für einen Monat?', model('48 €', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'), { frage: ['48 € durch 10', '48 € durch 12'], ok: 1 }],
      ['Ein Jahr hat 12 Monate. Also 4 € im Monat.', big('48 € : 12 = 4 €')],
      ['5 Monate: 5 mal 4 sind 20 €.', big('5 · 4 € = 20 €')]
    ],
    zeig: [
      ['600 € werden zu 3 % angelegt, aber für 4 Monate. Wie viel Zinsen gibt es?', tab(['Kapital', '600 €'], ['Zinssatz', '3 %'], ['Zeit', '4 Monate'])],
      ['Zuerst ein ganzes Jahr: 1 % sind 6 €, 3 % sind 18 €.', big('3 · 6 € = 18 €')],
      ['Ein Monat ist ein Zwölftel davon: 18 : 12 = 1,50 €.', big('18 € : 12 = 1,50 €')],
      ['4 Monate: 4 · 1,50 € = 6 €.', tab(['Monate', 12, 1, 4], ['Zinsen', '18 €', '1,50 €', '6 €'])]
    ],
    anders: [
      ['600 € zu 3 % bringen im Jahr 18 € Zinsen. Und in 4 Monaten? Das ist ein Drittel vom Jahr.', model('1 Jahr', '4 Monate', '4 Monate', '4 Monate')],
      ['Also gibt es ein Drittel der Jahreszinsen: 18 : 3 = 6.', model('18 €', '6 €', '6 €', '6 €')],
      ['Das sind 6 €. Dasselbe kommt heraus, wenn du über einen Monat rechnest.', big('18 € : 3 = 6 €')]
    ],
    gen: [
      (s, r) => {
        const wer = aus(r, NAMEN), m = aus(r, [[6, 3, 4], [2, 5, 7, 8, 9, 10], [5, 7, 8, 9, 11, 2]][s - 1]), [K, p] = aus(r, s === 1 ? [[600, 2], [1200, 1], [1200, 3], [2400, 2], [800, 3], [1200, 4], [400, 3], [900, 4]] : s === 2 ? [[1200, 2], [1200, 5], [2400, 3], [600, 4], [1800, 2], [3600, 1], [1800, 4], [900, 4]] : [[800, 1.5], [1600, 1.5], [2400, 2.5], [4800, 1.5], [3000, 2], [1500, 4], [2000, 3], [7200, 1.5]]), J = rund(K * p / 100), M = rund(J / 12, 4), Z = rund(J * m / 12);
        return zahl(`${wer} legt ${tsd(K)} € für ${m} Monate an. Der Zinssatz ist ${mi(p)} % im Jahr. Wie viel Zinsen gibt es?`, Z, '€', 'Der Zinssatz gilt für ein ganzes Jahr. Wie viel gäbe es für 12 Monate?', `Ein Jahr: ${mi(p)} % von ${tsd(K)} € sind ${euro(J)}. Ein Monat ist ein Zwölftel vom Jahr: ${euro(J)} : 12 = ${euro(M)}. ${m} Monate sind ${m}-mal so viel: ${m} · ${euro(M)} = ${euro(Z)}.`, tab(['Monate', 12, m], ['Zinsen', '…', '…']), { fallen: glatt([[J, 'schritt', `Das sind die Zinsen für ein ganzes Jahr. Es sind aber ${m} Monate.`], [M, 'schritt', `Das sind die Zinsen für einen Monat. Es sind aber ${m} Monate.`], [J * m, 'schritt', `Du hast die Jahreszinsen mal ${m} genommen. Es fehlt noch: durch 12.`], [rund(J * m / 10, 4), 'regel', 'Du hast durch 10 geteilt. Wie viele Monate hat ein Jahr?'], [rund(J / m, 4), 'operation', `Du hast durch ${m} geteilt. Rechne zuerst einen Monat aus.`], [K + Z, 'schritt', 'Das ist das Geld samt Zinsen. Gefragt sind die Zinsen allein.'], [J - Z, 'ablesen', 'Das sind die Zinsen für die restlichen Monate.']]), schritte: [['Wie viel Euro Zinsen gibt es für ein ganzes Jahr?', J], ['Wie viel Euro sind es für einen Monat?', M], [`Wie viel Euro sind es für ${m} Monate?`, Z]] });
      },
      (s, r) => {
        const J = 12 * z(r, 1, [4, 9, 8][s - 1]) * (s === 3 ? .5 : 1), m = aus(r, s === 1 ? [4, 3, 6, 2] : s === 2 ? [4, 5, 7, 8, 9, 10] : [5, 7, 8, 9, 11]), Z = rund(J * m / 12), mon = `${m} ${m === 1 ? 'Monat' : 'Monate'}`;
        if (s < 3) return zahl(`Für ein ganzes Jahr gibt es ${euro(J)} Zinsen. Wie viel gibt es für ${mon}?`, Z, '€', 'Wie viel gibt es in einem Monat?', `Ein Jahr hat 12 Monate. In jedem Monat gibt es gleich viel, also ein Zwölftel: ${euro(J)} : 12 = ${euro(J / 12)}.${m === 1 ? '' : ` ${m} Monate sind ${m}-mal so viel: ${m} · ${euro(J / 12)} = ${euro(Z)}.`}`, tab(['Monate', 12, m], ['Zinsen', euro(J), '…']), { fallen: glatt([[J / 12, 'schritt', `Das sind die Zinsen für einen Monat. Gesucht sind ${mon}.`], [rund(J / m, 4), 'operation', `Du hast durch ${m} geteilt. Das passt nicht: Ein Jahr hat 12 Monate.`], [J * m, 'schritt', 'Das ist mehr als im ganzen Jahr. Es fehlt noch: durch 12.'], [rund(J * m / 10, 4), 'regel', 'Du hast durch 10 geteilt. Wie viele Monate hat ein Jahr?'], [J - Z, 'ablesen', 'Das sind die Zinsen für die restlichen Monate.'], [J - m, 'operation', 'Monate kann man nicht von Euro abziehen.']]), schritte: [['Wie viel Euro gibt es in einem Monat?', J / 12], ...(m > 1 ? [[`Und in ${m} Monaten?`, Z]] : [])] });
        return zahl(`Ein Jahr bringt ${euro(J)} Zinsen. Bisher gab es ${euro(Z)}. Wie viele Monate liegt das Geld schon auf dem Konto?`, m, 'Monate', 'Wie viel Zinsen gibt es in einem Monat?', `In einem Monat gibt es ein Zwölftel der Jahreszinsen: ${euro(J)} : 12 = ${euro(J / 12)}. Gefragt ist, wie oft das in ${euro(Z)} passt: ${mi(Z)} : ${mi(J / 12)} = ${m}. Es sind ${m} Monate.`, tab(['Monate', 12, '…'], ['Zinsen', euro(J), euro(Z)]), { fallen: glatt([[J / 12, 'schritt', 'So viel Euro gibt es in einem Monat. Wie oft passt das in die Zinsen bisher?'], [12 - m, 'ablesen', 'So viele Monate fehlen noch bis zum ganzen Jahr.'], [J - Z, 'operation', 'Das ist der Unterschied in Euro. Gesucht sind Monate.'], [rund(Z / 12, 4), 'operation', 'Teile zuerst die Jahreszinsen durch 12.']]), schritte: [['Wie viel Euro gibt es in einem Monat?', J / 12], [`Wie oft passt das in ${euro(Z)}?`, m]] });
      }
    ]
  });

  // ---------- Terme ----------
  /** Zahl vor einer Variablen: 1x schreibt man x */
  const X = (a, v = 'x') => v === '' ? mi(a) : a === 1 ? v : a === -1 ? `−${v}` : mi(a) + v;
  /** Term aus [Zahl, Variable]-Paaren, 0 fällt weg: term([3, 'x'], [-5, '']) = 3x − 5 */
  const term = (...t) => t.filter(e => e[0]).map(([a, v = ''], i) => i ? `${a < 0 ? '−' : '+'} ${X(b(a), v)}` : X(a, v)).join(' ') || '0';
  const Q = 'x^{2}';
  const vorX = k => b(k) === 1 ? `Das sind ${mi(k)}x, also ${mi(k)}.` : `Vor dem x steht ${mi(k)}.`;
  /** Auswahl aus Termen. Falsche Terme, die zufällig gleich dem richtigen sind, fallen weg. */
  const tw = (r, q, gut, falsch, ...rest) => wahl(r, q, gut, falsch.filter(([t], i) => t !== gut && falsch.findIndex(f => f[0] === t) === i).slice(0, 2), ...rest);
  /** Malfeld: oben die eine Klammer, links die andere */
  const feld = (oben, links, innen) => tab(['·', ...oben], ...links.map((l, i) => [l, ...oben.map((_, j) => innen ? innen[i][j] : '…')]));

  Fertig('terme.einsetzen', {
    merk: 'Setz für x die Zahl ein. Zwischen Zahl und x steckt ein unsichtbares Mal.',
    clip: [
      ['3x mit x = 4. Ist das 34?', big(['3x', 'x = 4'])],
      ['x steht für eine Zahl. Stell dir x als Kiste vor: 3x sind 3 Kisten.', model('3x', 'x', 'x', 'x')],
      ['3x heißt also 3 mal x. Den Malpunkt lässt man weg. So ist es vereinbart.', big('3x = 3 · x')],
      ['Jetzt ist x = 4: In jeder Kiste liegen 4 Bonbons. Wie viel ist 3x?', model('3x', '4', '4', '4'), { frage: ['34', '12'], ok: 1 }],
      ['12! Drei Kisten mit je 4.', big('3 · 4 = 12')],
      ['Und der Term 3x + 5? Erst mal, dann plus.', big(['3 · 4 + 5', '12 + 5 = 17'])],
      ['Einsetzen heißt: Schreib die Zahl an die Stelle vom x. Neue Zahl, neuer Wert.', tab(['x', 4, 5, 6], ['3x + 5', 17, 20, 23])]
    ],
    zeig: [
      ['Wie groß ist 4x − 3 für x = 5?', big('4x − 3')],
      ['Schreib den Malpunkt dazu und setz die 5 ein.', big('4 · 5 − 3')],
      ['Punkt vor Strich: 4 · 5 = 20.', big('20 − 3')],
      ['20 − 3 = 17. Der Term hat den Wert 17.', tab(['x', '4x', '4x − 3'], [5, 20, 17])],
      ['Und für x = −2? Setz negative Zahlen in Klammern ein. Dann hat der Term den Wert −11.', big(['4 · (−2) − 3', '= −8 − 3 = −11'])]
    ],
    anders: [
      ['Der Term 4x − 3 als Bild: 4 Tüten mit je x Murmeln. Danach kommen 3 Murmeln weg.', model('4x', 'x', 'x', 'x', 'x')],
      ['Für x = 5 liegen in jeder Tüte 5 Murmeln. Das sind 4 · 5 = 20.', model('20', '5', '5', '5', '5')],
      ['3 Murmeln rollen weg. 17 bleiben. Der Term hat für x = 5 den Wert 17.', model('20', '17', '3 weg')]
    ],
    gen: [
      (s, r) => {
        const a = z(r, 2, 9), c = z(r, 1, 9);
        if (s === 1) { const x = z(r, 2, 9), W = a * x + c; return zahl(`Wie groß ist ${a}x + ${c} für x = ${x}?`, W, '', `Was steht zwischen der ${a} und dem x?`, `${a}x heißt ${a} mal x. Setz ${x} für x ein: ${a} · ${x} + ${c}. Punkt vor Strich, also erst mal: ${a * x} + ${c} = ${W}.`, big(`${a}x + ${c}`), { fallen: [[+`${a}${x}` + c, 'regel', `${a}x heißt ${a} · x. Schreib die Ziffern nicht hintereinander.`], [a + x + c, 'operation', `${a}x heißt ${a} mal x, nicht plus.`], [a * (x + c), 'vorrang', 'Punkt vor Strich: erst malnehmen, dann dazuzählen.'], [a * x, 'schritt', `Es fehlt noch + ${c}.`]], schritte: [[`Wie viel ist ${a} · ${x}?`, a * x], [`Und jetzt + ${c}?`, W]] }); }
        if (s === 2) { const x = -z(r, 2, 6), W = a * x + c; return vz(`Wie groß ist ${a}x + ${c} für x = ${mi(x)}?`, W, '', `Setz (${mi(x)}) in Klammern ein. Welches Vorzeichen bekommt ${a} · (${mi(x)})?`, `${a}x heißt ${a} mal x. Setz ${mi(x)} in Klammern ein: ${a} · (${mi(x)}) + ${c}. Erst mal, und plus mal minus gibt minus: ${mi(a * x)} + ${c} = ${mi(W)}.`, big(`${a} · (${mi(x)}) + ${c}`), { fallen: [[-a * x + c, 'vorzeichen', 'Plus mal minus gibt minus.'], [a * x - c, 'vorzeichen', `Du hast ${c} abgezogen. Da steht aber plus.`], [a + x + c, 'operation', `${a}x heißt ${a} mal x, nicht plus.`], [-W, 'vorzeichen', 'Der Abstand zur 0 stimmt. Prüfe das Vorzeichen.'], [a * x, 'schritt', `Es fehlt noch + ${c}.`]], schritte: [[`Wie viel ist ${a} · (${mi(x)})?`, a * x], [`Und jetzt + ${c}?`, W]] }); }
        if (r() < .5) { const x = -z(r, 2, 6), m = z(r, 2, 4), W = m * x * x + c; return vz(`Wie groß ist ${m}${Q} + ${c} für x = ${mi(x)}?`, W, '', `Das Hoch 2 gilt für das x, nicht für die ${m}. Was ist (${mi(x)}) · (${mi(x)})?`, `Das Hoch 2 gehört nur zum x. Darum zuerst (${mi(x)})^{2} = (${mi(x)}) · (${mi(x)}) = ${x * x}, denn minus mal minus gibt plus. Dann mal ${m} und plus ${c}: ${m} · ${x * x} + ${c} = ${W}.`, big(`${m} · (${mi(x)})^{2} + ${c}`), { fallen: [[-m * x * x + c, 'vorzeichen', 'Minus mal minus gibt plus. Das Quadrat ist positiv.'], [m * m * x * x + c, 'vorrang', `Das Hoch 2 gehört zum x. Die ${m} wird nicht quadriert.`], [m * 2 * x + c, 'regel', 'Hoch 2 heißt x mal x, nicht 2 mal x.'], [x * x + c, 'schritt', `Die ${m} vor dem ${Q} fehlt noch.`], [m * x * x, 'schritt', `Es fehlt noch + ${c}.`]], schritte: [[`Wie viel ist (${mi(x)}) · (${mi(x)})?`, x * x], [`Und mal ${m}?`, m * x * x], [`Und jetzt + ${c}?`, W]] }); }
        const x = z(r, 2, 7), y = -z(r, 2, 6), d = z(r, 2, 5), W = a * x - d * y; return vz(`Wie groß ist ${a}x − ${d}y für x = ${x} und y = ${mi(y)}?`, W, '', `Was ist ${d} · (${mi(y)})? Und was passiert, wenn du das abziehst?`, `Setz beide Zahlen ein: ${a} · ${x} − ${d} · (${mi(y)}). Erst mal: ${a} · ${x} = ${a * x} und ${d} · (${mi(y)}) = ${mi(d * y)}. Eine negative Zahl abziehen heißt dazuzählen: ${a * x} + ${-d * y} = ${W}.`, big(`${a} · ${x} − ${d} · (${mi(y)})`), { fallen: [[a * x + d * y, 'vorzeichen', 'Minus und minus: Eine negative Zahl abziehen heißt dazuzählen.'], [-W, 'vorzeichen', 'Prüfe das Vorzeichen.'], [a * y - d * x, 'ablesen', 'Du hast x und y vertauscht.'], [a * x, 'schritt', `Der Teil mit y fehlt noch.`]], schritte: [[`Wie viel ist ${a} · ${x}?`, a * x], [`Wie viel ist ${d} · (${mi(y)})?`, d * y], ['Zieh das zweite vom ersten ab.', W]] });
      },
      (s, r) => {
        if (s < 3) { const [satz, u, v] = aus(r, [['Ein Taxi kostet', 'Kilometer', 'k'], ['Ein Leihrad kostet', 'Stunden', 'h'], ['Der Kletterpark kostet', 'Stunden', 't']]), a = s === 1 ? z(r, 2, 5) : aus(r, [1.5, 2.5, .5]), c = z(r, 2, 9), x = s === 1 ? z(r, 2, u === 'Stunden' ? 6 : 9) : 2 * z(r, 1, u === 'Stunden' ? 3 : 8), W = rund(a * x + c);
          return zahl(`${satz} ${mi(a)}${v} + ${c} Euro für ${v} ${u}. Wie viel zahlst du für ${x} ${u}?`, W, '€', `Setz ${x} für ${v} ein.`, `Für ${v} setzt du ${x} ein: ${mi(a)} · ${x} + ${c}. Erst mal: ${mi(a)} · ${x} = ${mi(a * x)}. Das kosten die ${x} ${u}. Dazu kommen ${c} € fest: ${mi(a * x)} + ${c} = ${mi(W)}. Du zahlst ${mi(W)} €.`, big(`${mi(a)}${v} + ${c}`), { fallen: [[a * x, 'schritt', `Es fehlen noch die ${c} € fester Preis.`], [a * (x + c), 'vorrang', 'Punkt vor Strich: erst malnehmen, dann dazuzählen.'], [a + x + c, 'operation', `${mi(a)}${v} heißt ${mi(a)} mal ${v}, nicht plus.`], ...(s === 1 ? [[+`${a}${x}` + c, 'regel', `${a}${v} heißt ${a} · ${v}. Schreib die Ziffern nicht hintereinander.`]] : [])], schritte: [[`Wie viel ist ${mi(a)} · ${x}?`, rund(a * x)], [`Und jetzt + ${c}?`, W]] }); }
        const v = 10 * z(r, 3, 13), t = v / 10, W = t * t; return zahl(`Bremsweg in Metern: (v : 10)^{2}. Dabei ist v das Tempo in km/h. Wie lang ist er bei ${v} km/h?`, W, 'm', 'Erst die Klammer. Dann das Ergebnis mal sich selbst.', `Setz ${v} für v ein. Die Klammer kommt zuerst: ${v} : 10 = ${t}. Hoch 2 heißt: die Zahl mal sich selbst, also ${t} · ${t} = ${W}. Der Bremsweg ist ${W} m lang.`, big('(v : 10)^{2}'), { fallen: [[2 * t, 'regel', `Hoch 2 heißt ${t} mal ${t}, nicht 2 mal ${t}.`], [t, 'schritt', 'Das ist erst die Klammer. Das Hoch 2 fehlt noch.'], [v * v / 10, 'vorrang', 'Die Klammer kommt zuerst: Teile v durch 10, dann quadriere.']], schritte: [[`Wie viel ist ${v} : 10?`, t], [`Wie viel ist ${t} mal ${t}?`, W]] });
      }
    ]
  });

  Fertig('terme.aufstellen', {
    merk: 'Was sich ändert, wird x. Was immer gleich bleibt, steht als Zahl daneben.',
    clip: [
      ['Freizeitpark: 6 € Eintritt, jede Fahrt 2 €. Was zahlst du?', tab(['Eintritt', '6 €'], ['Fahrt', '2 €'])],
      ['3 Fahrten? 2 mal 3 plus 6. Macht 12 €.', big('2 · 3 + 6 = 12')],
      ['5 Fahrten? 2 mal 5 plus 6. Nur die Zahl der Fahrten ändert sich.', big(['2 · [3] + 6', '2 · [5] + 6'])],
      ['Und wenn du die Zahl der Fahrten noch nicht kennst? Nenn sie x.', big('x Fahrten')],
      ['Welcher Term passt?', tab(['Eintritt', '6 €'], ['x Fahrten', 'je 2 €']), { frage: ['8x', '2x + 6'], ok: 1 }],
      ['2x + 6! Den Eintritt zahlst du einmal. Jede Fahrt kostet neu.', model('2x + 6', '2x', '6')],
      ['Der Term gilt jetzt für jede Zahl von Fahrten.', tab(['Fahrten', 1, 5, 10], ['Preis', '8 €', '16 €', '26 €'])]
    ],
    zeig: [
      ['Ein Rechteck ist x cm breit und 3 cm länger als breit. Wie heißt der Term für den Umfang?', { k: 'rects', plain: true, list: [{ w: 8, h: 4, lw: 'x + 3', lh: 'x' }] }],
      ['Geh einmal rundherum: x, x + 3, x, x + 3.', model('Umfang', 'x', 'x + 3', 'x', 'x + 3')],
      ['Zähl die x: Es sind 4. Zähl die Zahlen: 3 + 3 = 6.', big('4x + 6')],
      ['Probe mit x = 2: Seiten 2 und 5, Umfang 14. Und 4 · 2 + 6 = 14.', tab(['x', 'Umfang', '4x + 6'], [2, 14, 14])]
    ],
    anders: [
      ['Ein Rechteck ist x breit und 3 länger als breit. Probier Zahlen: Für x = 1 ist der Umfang 1 + 4 + 1 + 4 = 10.', tab(['x', 1, 2, 3], ['Umfang', 10, 14, 18])],
      ['Mit jedem x mehr wächst der Umfang um 4. Also steht 4 vor dem x.', big('4x + …')],
      ['Bei x = 1 müssen 10 herauskommen: 4 + 6 = 10. Also + 6.', big('4x + 6')]
    ],
    gen: [
      (s, r) => {
        const [wer, zwei, drei] = mische(r, NAMEN), a = z(r, 2, 6); let c = z(r, 2, 9); if (c === a) c++;
        if (s === 1) { const [q, fest] = aus(r, [[`Der Eintritt kostet ${c} €, jede Fahrt ${a} €. Welcher Term passt zu x Fahrten?`, 'Der Eintritt'], [`Ein Eis kostet ${a} €, die Lieferung einmal ${c} €. Welcher Term passt zu x Eis?`, 'Die Lieferung'], [`Leihen kostet einmal ${c} € und dazu ${a} € pro Stunde. Welcher Term passt zu x Stunden?`, 'Die Leihgebühr']]);
          return tw(r, q, `${a}x + ${c}`, mische(r, [[`${a + c}x`, 'begriff', `${fest} würde dann jedes Mal neu dazukommen.`], [`${c}x + ${a}`, 'ablesen', 'Die beiden Zahlen sind vertauscht. Was kommt jedes Mal neu dazu?'], [`x + ${a + c}`, 'operation', `Die ${a} € zahlst du x-mal, nicht einmal.`]]), 'Was zahlst du einmal? Was zahlst du x-mal?', `Die Anzahl ändert sich, sie heißt x. Jedes Mal kommen ${a} € dazu, bei x-mal sind das ${a}x. ${fest} kommt nur einmal dazu: ${c} €. Zusammen: ${a}x + ${c}.`, tab(['einmal', `${c} €`], ['jedes Mal', `${a} €`])); }
        const L = s === 2 ? [
          [`Nimm eine Zahl x mal ${a}. Zieh dann ${c} ab. Welcher Term passt?`, `${a}x − ${c}`, [[`${c} − ${a}x`, 'operation', `Hier wird von der ${c} abgezogen. Es soll andersherum sein.`], [`${a} · (x − ${c})`, 'vorrang', `Hier wird zuerst ${c} abgezogen und dann malgenommen.`]], `Geh der Reihe nach. Die Zahl x mal ${a} ist ${a}x. Davon ziehst du ${c} ab: ${a}x − ${c}. Eine Klammer brauchst du nicht, denn mal kommt sowieso vor minus.`],
          [`Zähl zu einer Zahl x erst ${c} dazu. Nimm dann alles mal ${a}. Welcher Term passt?`, `${a} · (x + ${c})`, [[`${a}x + ${c}`, 'vorrang', `Hier wird nur x mal ${a} genommen. Die ${c} bleibt draußen.`], [`${c}x + ${a}`, 'ablesen', 'Die beiden Zahlen sind vertauscht.']], `Zuerst wird ${c} dazugezählt: x + ${c}. Dann wird alles mal ${a} genommen, auch die ${c}. Darum steht die Klammer: ${a} · (x + ${c}). Ohne Klammer würde nur das x malgenommen.`],
          [`Du hast ${10 * a} €. Du kaufst x Comics für je ${c} €. Welcher Term sagt, was übrig bleibt?`, `${10 * a} − ${c}x`, [[`${c}x − ${10 * a}`, 'operation', 'Hier wird dein Geld vom Preis abgezogen. Es soll andersherum sein.'], [`${10 * a} − ${c} − x`, 'operation', `x Comics für je ${c} € kosten ${c} mal x.`]], `Ein Comic kostet ${c} €. Für x Comics zahlst du x-mal so viel: ${c}x. Das geht von deinen ${10 * a} € weg. Übrig bleibt ${10 * a} − ${c}x.`]
        ] : [
          [`${wer} ist x Jahre alt. Der Bruder ist ${c} Jahre jünger. Wie alt sind beide zusammen?`, `2x − ${c}`, [[`x − ${c}`, 'schritt', 'Das ist der Bruder allein.'], [`2x + ${c}`, 'operation', 'Der Bruder ist jünger, nicht älter.']], `${wer} ist x Jahre alt. Der Bruder ist ${c} Jahre jünger, also x − ${c}. Zusammen: x + x − ${c}. Zwei x sind 2x, also 2x − ${c}.`],
          [`Ein Rechteck ist x cm breit und ${c} cm länger als breit. Welcher Term gibt den Umfang an?`, `4x + ${2 * c}`, [[`2x + ${c}`, 'schritt', 'Das sind zwei Seiten. Ein Rechteck hat vier.'], [`4x + ${c}`, 'ablesen', `Die ${c} cm kommen bei zwei Seiten dazu.`]], `Die Länge ist x + ${c}. Geh einmal rundherum: x, dann x + ${c}, dann x, dann x + ${c}. Das sind 4 x und zweimal ${c}: 4x + ${2 * c}.`],
          [`x Kekse und ${c} Waffeln werden auf ${a} Kinder verteilt. Wie viele Stücke bekommt jedes Kind?`, `(x + ${c}) : ${a}`, [[`x + ${c} : ${a}`, 'vorrang', 'So werden die Waffeln geteilt, aber nicht die Kekse.'], [`(x + ${c}) · ${a}`, 'operation', 'Verteilen heißt teilen, nicht malnehmen.']], `Zuerst alle Stücke zusammen: x + ${c}. Dann wird alles durch ${a} geteilt. Darum steht die Klammer: (x + ${c}) : ${a}. Ohne Klammer würden nur die ${c} Waffeln geteilt.`],
          [`${wer} hat x Sticker. ${zwei} hat ${a}-mal so viele. ${drei} hat ${c} mehr als ${zwei}. Wie viele hat ${drei}?`, `${a}x + ${c}`, [[`x + ${c}`, 'ablesen', `${drei} hat ${c} mehr als ${zwei}, nicht als ${wer}.`], [`${a} · (x + ${c})`, 'vorrang', `Die ${c} kommen erst nach dem Malnehmen dazu.`]], `${zwei} hat ${a}-mal so viele wie ${wer}, also ${a} · x = ${a}x. ${drei} hat ${c} mehr als ${zwei}: ${a}x + ${c}. Die ${c} kommt erst nach dem Malnehmen dazu.`]
        ];
        const e = aus(r, L); return tw(r, e[0], e[1], e[2], 'Probier es mit einer Zahl für x. Welche Rechnung machst du?', e[3], tab(['x', s === 3 ? 20 : e[0].includes('Comics') ? 2 : 10], ['Ergebnis', '…']));
      },
      (s, r) => {
        const a = z(r, 2, 6); let c = z(r, 1, 5); if (c === a) c++; const f = n => a * n + c, bild = tab(['Figur', 1, 2, 3, 4], ['Hölzer', f(1), f(2), f(3), f(4)]);
        if (s === 1) return zahl(`Ein Muster aus Hölzern wächst. Figur n hat ▢ · n + ${c} Hölzer. Welche Zahl steht vor dem n?`, a, '', 'Wie viele Hölzer kommen von Figur zu Figur dazu?', `Schau in die Tabelle: ${f(1)}, ${f(2)}, ${f(3)}. Von Figur zu Figur kommen immer ${a} Hölzer dazu. Was jedes Mal dazukommt, steht vor dem n: ${a} · n.`, bild, { fallen: [[f(1), 'ablesen', 'So viele Hölzer hat Figur 1. Wie viele kommen jedes Mal dazu?'], [c, 'ablesen', `Die ${c} steht schon hinten im Term.`], [f(2), 'ablesen', 'So viele Hölzer hat Figur 2. Wie viele kommen jedes Mal dazu?'], [2 * a, 'schritt', 'Das sind zwei Schritte auf einmal.']] });
        if (s === 2) return zahl(`Ein Muster aus Hölzern wächst. Figur n hat ${a} · n + ▢ Hölzer. Welche Zahl fehlt?`, c, '', `Setz n = 1 ein. Was fehlt noch bis ${f(1)}?`, `Prüfe mit Figur 1: ${a} · 1 = ${a}. Figur 1 hat aber ${f(1)} Hölzer. Bis dahin fehlt noch ${f(1)} − ${a} = ${c}. Das ist die feste Zahl: ${a} · n + ${c}.`, bild, { fallen: [[f(1), 'ablesen', `Das ist die ganze Figur 1. Darin steckt schon ${a} · 1.`], [a, 'ablesen', `Die ${a} steht schon vor dem n.`]], schritte: [[`Wie viel ist ${a} · n für n = 1?`, a], [`Wie viel fehlt dann bis ${f(1)}?`, c]] });
        const n = aus(r, [10, 20, 50, 100]); return zahl(`Das Muster wächst immer gleich weiter. Wie viele Hölzer hat Figur ${n}?`, f(n), '', 'Stell erst einen Term auf. Wie viele kommen jedes Mal dazu?', `Von Figur zu Figur kommen ${a} dazu, also ${a} · n. Bei Figur 1 muss ${f(1)} herauskommen, darum + ${c}. Für n = ${n}: ${a} · ${n} + ${c} = ${a * n} + ${c} = ${f(n)} Hölzer.`, bild, { fallen: [[a * n, 'schritt', `Prüfe an Figur 1: ${a} · 1 ist nicht ${f(1)}. Da fehlt noch etwas.`], [f(1) * n, 'regel', `Figur ${n} hat nicht ${n}-mal so viele Hölzer wie Figur 1.`], [f(4) + a, 'schritt', 'Das ist Figur 5.'], [f(1) + a * n, 'schritt', 'Das ist ein Schritt zu viel. Bei Figur 1 ist noch nichts dazugekommen.']], schritte: [['Wie viele Hölzer kommen jedes Mal dazu?', a], [`${a} · n + ▢: Welche Zahl fehlt?`, c], [`Wie viel ist ${a} · ${n} + ${c}?`, f(n)]] });
      }
    ]
  });

  Fertig('terme.zusammen', {
    merk: 'x zu x, Zahl zu Zahl. Verschiedene Sorten bleiben getrennt. Ein x allein ist 1x.',
    clip: [
      ['3x + 5 + 2x: Wie schreibst du das kürzer?', big('3x + 5 + 2x')],
      ['x ist eine Kiste voll Bonbons. Da stehen 3 Kisten, 5 lose Bonbons und 2 Kisten.', model('3x + 5 + 2x', 'x', 'x', 'x', '5', 'x', 'x')],
      ['Das sind 5 Kisten. Und 5 lose Bonbons.', model('5x + 5', 'x', 'x', 'x', 'x', 'x', '5')],
      ['Darfst du daraus 10x machen?', model('5x + 5', '5x', '5'), { frage: ['ja, 5 + 5 = 10', 'nein, bleibt so'], ok: 1 }],
      ['Bleibt so. Du weißt nicht, wie viele Bonbons in einer Kiste sind.', big(['Kisten: 5x', 'lose: 5'])],
      ['Und ein x allein? Das ist 1x. Also ist 4x + x = 5x.', big('4x + x = 5x')],
      ['Das heißt zusammenfassen: x zu x, Zahl zu Zahl. Die Sorten bleiben getrennt.', tab(['mit x', 'ohne x'], ['3x + 2x', '5'], ['5x', '5'])]
    ],
    zeig: [
      ['Fasse zusammen: 7x + 4 − 2x + 3.', big('7x + 4 − 2x + 3')],
      ['Sortiere. Das Zeichen davor zieht mit um.', big('7x − 2x + 4 + 3')],
      ['7 Kisten weniger 2 Kisten sind 5 Kisten: 5x.', model('7x', '5x', '2x')],
      ['4 + 3 = 7. Fertig: 5x + 7.', tab(['mit x', 'ohne x'], ['5x', '7'])]
    ],
    anders: [
      ['Ist 7x + 4 − 2x + 3 dasselbe wie 5x + 7? Mach die Probe mit einer Zahl. Nimm x = 10.', big(['7x + 4 − 2x + 3', '= 5x + 7 ?'])],
      ['Der lange Term: 7 · 10 + 4 − 2 · 10 + 3 = 70 + 4 − 20 + 3 = 57.', big(['70 + 4 − 20 + 3', '= 57'])],
      ['Der kurze Term: 5 · 10 + 7 = 57. Beide haben denselben Wert. Das passt.', big('50 + 7 = 57')]
    ],
    gen: [
      (s, r) => {
        const a = z(r, 2, 9), c = z(r, 2, 9);
        if (s === 1) { const d = r() < .4 ? 1 : z(r, 2, 8), t = term([a, 'x'], [c], [d, 'x']); return zahl(`Fasse zusammen: ${t}. Welche Zahl steht dann vor dem x?`, a + d, '', d === 1 ? 'Wie viele x sind ein einzelnes x?' : 'Zähl die x zusammen. Die Zahl ohne x bleibt für sich.', `Denk an Kisten: ${a}x sind ${a} Kisten, ${d === 1 ? 'ein x allein ist 1 Kiste' : `${d}x sind ${d} Kisten`}. Zusammen ${a + d} Kisten: ${a + d}x. Die ${c} hat kein x und bleibt allein. Vor dem x steht ${a + d}.`, big(t), { fallen: [[a + d + c, 'begriff', `Die ${c} hat kein x. Sie bleibt für sich.`], ...(d === 1 ? [[a, 'begriff', 'Das einzelne x zählt auch. x ist dasselbe wie 1x.']] : [[a * d, 'operation', 'Hier steht plus. Zähl die x zusammen.']]), [a + c, 'ablesen', `Die ${c} hat kein x. Suche das andere x.`], [c, 'ablesen', 'Das ist die Zahl ohne x.']] }); }
        let d = z(r, 1, 9), e = z(r, 1, 9); if (d === (s === 2 ? a : c)) d = d % 9 + 1; if (e === c) e = e % 9 + 1;
        if (s === 2) { const t = term([a, 'x'], [c], [-d, 'x'], [-e]), vorn = r() < .5; return vorn ? vz(`Fasse zusammen: ${t}. Welche Zahl steht dann vor dem x?`, a - d, '', 'Sortiere: erst alles mit x. Das Zeichen davor zieht mit um.', `Nur gleiche Sorten gehören zusammen. Mit x stehen da ${a}x und − ${X(d)}. Das Minus davor gehört dazu: ${a}x − ${X(d)} = ${X(a - d)}. ${vorX(a - d)}`, big(t), { fallen: [[a + d, 'vorzeichen', `Vor ${X(d)} steht ein Minus.`], [d - a, 'vorzeichen', `Rechne ${a} − ${d}, nicht andersherum.`], [a - d + c - e, 'begriff', 'Die Zahlen ohne x bleiben für sich.'], [c - e, 'ablesen', 'Das ist die Zahl ohne x.']] }) : vz(`Fasse zusammen: ${t}. Welche Zahl steht dann ohne x da?`, c - e, '', 'Sortiere: Welche Teile haben kein x? Das Zeichen davor gehört dazu.', `Nur gleiche Sorten gehören zusammen. Ohne x stehen da + ${c} und − ${e}. Das Zeichen davor gehört dazu: ${c} − ${e} = ${mi(c - e)}. Der ganze Term: ${term([a - d, 'x'], [c - e])}.`, big(t), { fallen: [[c + e, 'vorzeichen', `Vor der ${e} steht ein Minus.`], [e - c, 'vorzeichen', `Rechne ${c} − ${e}, nicht andersherum.`], [a - d + c - e, 'begriff', 'Teile mit x und Teile ohne x bleiben getrennt.'], [a - d, 'ablesen', 'Das ist die Zahl vor dem x.']] }); }
        let g = z(r, 1, 6); if (g === a) g--; const t = term([a, Q], [c, 'x'], [-g, Q], [-d, 'x']), qu = r() < .5, A = qu ? a - g : c - d; return vz(`Fasse zusammen: ${t}. Welche Zahl steht dann vor dem ${qu ? Q : 'x'}?`, A, '', `x und ${Q} sind verschiedene Sorten. Sortiere sie.`, qu ? `Die Sorten x und ${Q} bleiben getrennt, denn ${Q} heißt x mal x. Nimm nur die Teile mit ${Q}, also ${X(a, Q)} − ${X(g, Q)}. ${a} − ${g} = ${mi(A)}. Vor dem ${Q} steht also ${mi(A)}.` : `Die Sorten x und ${Q} bleiben getrennt, denn ${Q} heißt x mal x. Nimm nur die Teile mit x: ${X(c)} − ${X(d)}. ${c} − ${d} = ${mi(A)}. Vor dem x steht also ${mi(A)}.`, big(t), { fallen: [[a - g + c - d, 'begriff', `x und ${Q} sind verschiedene Sorten. Sie bleiben getrennt.`], [qu ? a + g : c + d, 'vorzeichen', 'Schau auf das Zeichen vor dem zweiten Teil. Da steht ein Minus.'], [-A, 'vorzeichen', 'Prüfe die Reihenfolge beim Abziehen.'], [qu ? c - d : a - g, 'ablesen', `Das ist die Zahl vor dem ${qu ? 'x' : Q}.`]] });
      },
      (s, r) => {
        const a = z(r, 2, 7), c = z(r, 2, 9), d = z(r, 1, 6), e = z(r, 2, 6);
        if (s === 1) return tw(r, `Was ist ${term([a, 'x'], [c], [d, 'x'])}?`, `${a + d}x + ${c}`, mische(r, [[`${a + d + c}x`, 'begriff', `Die ${c} hat kein x. Sie bleibt für sich.`], [`${a + d}${Q} + ${c}`, 'regel', 'Beim Zusammenzählen bleibt x ein x. Kisten und Kisten sind Kisten.'], ...(d === 1 ? [[`${a}x + ${c}`, 'begriff', 'Das einzelne x fehlt. x ist dasselbe wie 1x.']] : [])]), 'x ist eine Kiste. Wie viele Kisten sind es, wie viel liegt lose daneben?', `${a} Kisten und ${d === 1 ? '1 Kiste' : `${d} Kisten`} sind ${a + d} Kisten: ${a}x + ${X(d)} = ${a + d}x. Die ${c} liegt lose daneben. Du weißt nicht, wie viel in einer Kiste ist. Darum bleibt sie getrennt: ${a + d}x + ${c}.`, model('?', `${a}x`, `${c}`, X(d)));
        if (s === 2) { const f = z(r, 1, 5); return tw(r, `Was ist ${term([a + d, 'x'], [c + f], [-d, 'x'], [-f])}?`, `${a}x + ${c}`, mische(r, [[`${a + 2 * d}x + ${c}`, 'vorzeichen', `Vor ${X(d)} steht ein Minus.`], [`${a}x + ${c + 2 * f}`, 'vorzeichen', `Vor der ${f} steht ein Minus.`], [`${a + c}x`, 'begriff', 'Teile mit x und Teile ohne x bleiben getrennt.']]), 'Sortiere: erst alles mit x, dann alles ohne x.', `Nur gleiche Sorten gehören zusammen, das Zeichen davor zieht mit. Mit x: ${a + d}x − ${X(d)} = ${a}x. Ohne x: ${c + f} − ${f} = ${c}. Beides bleibt getrennt: ${a}x + ${c}.`, big(term([a + d, 'x'], [c + f], [-d, 'x'], [-f]))); }
        return tw(r, `Was ist ${term([a + d, 'a'], [e, 'b'], [-d, 'a'], [c, 'b'])}?`, `${a}a + ${e + c}b`, mische(r, [[`${a + e + c}ab`, 'begriff', 'a und b sind verschiedene Sorten. Sie bleiben getrennt.'], [`${a + 2 * d}a + ${e + c}b`, 'vorzeichen', `Vor ${X(d, 'a')} steht ein Minus.`], [`${a}a + ${e * c}b`, 'operation', `${e}b und ${c}b werden zusammengezählt.`]]), 'Sortiere: erst alles mit a, dann alles mit b.', `Die Sorten a und b bleiben getrennt. Alles mit a: ${a + d}a − ${X(d, 'a')} = ${a}a. Alles mit b: ${e}b + ${c}b = ${e + c}b. Mehr lässt sich nicht zusammenfassen: ${a}a + ${e + c}b.`, big(term([a + d, 'a'], [e, 'b'], [-d, 'a'], [c, 'b'])));
      }
    ]
  });

  Fertig('terme.ausmult', {
    merk: 'Die Zahl vor der Klammer besucht jeden in der Klammer.',
    clip: [
      ['3 Tüten, in jeder x Bonbons und 2 Lollis. Wie viel ist das?', model('3 Tüten', 'x', '2', 'x', '2', 'x', '2')],
      ['Als Term: 3 mal Klammer auf, x + 2, Klammer zu.', big('3 · (x + 2)')],
      ['Kipp alle Tüten aus. Was liegt da?', big('3 · x und …'), { frage: ['3x + 2', '3x + 6'], ok: 1 }],
      ['3x + 6! Denn in jeder Tüte waren 2 Lollis.', model('3x + 6', 'x', 'x', 'x', '2', '2', '2')],
      ['Auch als Rechteck: 3 hoch und x + 2 breit. Die Felder sind 3x und 6.', { k: 'figur', nogrid: true, poly: [[[[0, 0], [5, 0], [5, 3], [0, 3]], 'gelb'], [[[5, 0], [8, 0], [8, 3], [5, 3]], 'blau']], lab: [[2.5, 1.5, '3x'], [6.5, 1.5, '6'], [-0.5, 1.5, '3'], [2.5, 3.5, 'x'], [6.5, 3.5, '2']] }],
      ['Die 3 besucht jeden in der Klammer. Das heißt ausmultiplizieren.', big(['3 · (x + 2)', '= 3 · x + 3 · 2', '= 3x + 6'])]
    ],
    zeig: [
      ['Löse die Klammer auf: 4 · (2x − 5).', big('4 · (2x − 5)')],
      ['Die 4 besucht zuerst 2x: 4 · 2x = 8x.', feld(['2x', '− 5'], ['4'], [['8x', '…']])],
      ['Dann besucht sie die 5. Das Minus bleibt: 4 · 5 = 20.', feld(['2x', '− 5'], ['4'], [['8x', '− 20']])],
      ['Zusammen: 8x − 20.', big('8x − 20')]
    ],
    anders: [
      ['4 · (2x − 5) heißt: Schreib die Klammer viermal hintereinander.', reihe('2x − 5', '2x − 5', '2x − 5', '2x − 5')],
      ['Alle x zusammen: 2x + 2x + 2x + 2x = 8x.', model('8x', '2x', '2x', '2x', '2x')],
      ['Viermal minus 5 sind minus 20. Also 8x − 20.', big('8x − 20')]
    ],
    gen: [
      (s, r) => {
        const a = z(r, 2, 9), c = z(r, 2, 9), m = z(r, 2, 6);
        if (s === 1) return zahl(`Löse die Klammer auf: ${a} · (x + ${c}) = ${a}x + ▢. Welche Zahl fehlt?`, a * c, '', `Die ${a} besucht beide in der Klammer.`, `${a} · (x + ${c}) sind ${a} Tüten, in jeder x und ${c}. Ausgekippt liegen da ${a}-mal x und ${a}-mal ${c}. Das sind ${a}x + ${a * c}. Es fehlt die ${a * c}.`, feld(['x', `${c}`], [`${a}`], [[`${a}x`, '…']]), { fallen: [[c, 'regel', `Die ${a} besucht auch die ${c}.`], [a + c, 'operation', `Vor der Klammer steht mal. Rechne ${a} · ${c}.`], [a, 'ablesen', `Die ${a} steht schon vor dem x. Was wird aus der ${c}?`]] });
        const k = s === 2 ? a : -a, i = r() < .5 ? 1 : -1, A = k * i * c, q = `Löse die Klammer auf: ${s === 2 ? a : `(${mi(k)})`} · (${m}x ${i > 0 ? '+' : '−'} ${c}).`, F = feld([`${m}x`, `${i > 0 ? '+' : '−'} ${c}`], [mi(k)]);
        if (r() < .4) return vz(`${q} Welche Zahl steht dann vor dem x?`, k * m, '', `Was ist ${kl(k)} · ${m}x?`, `Die ${mi(k)} besucht jeden in der Klammer. Beim ${m}x: ${kl(k)} · ${m}x = ${mi(k * m)}x${s === 3 ? ', denn minus mal plus gibt minus' : ''}. Vor dem x steht ${mi(k * m)}. Ganz aufgelöst: ${term([k * m, 'x'], [A])}.`, F, { fallen: [[k + m, 'operation', `Rechne mal: ${kl(k)} · ${m}.`], [m, 'regel', `Die ${mi(k)} besucht auch das ${m}x.`], ...(s === 3 ? [[-k * m, 'vorzeichen', 'Minus mal plus gibt minus.']] : []), [A, 'ablesen', 'Das ist die Zahl ohne x.']] });
        return vz(`${q} Welche Zahl steht dann ohne x da? Mit Vorzeichen.`, A, '', `Nimm das Zeichen in der Klammer mit: ${kl(k)} mal ${kl(i * c)}.`, `Die ${mi(k)} besucht auch die Zahl ohne x. Das Zeichen vor der ${c} geht mit: ${kl(k)} · ${kl(i * c)} = ${mi(A)}${k > 0 ? i > 0 ? '' : ', denn plus mal minus gibt minus' : i > 0 ? ', denn minus mal plus gibt minus' : ', denn minus mal minus gibt plus'}. Ganz aufgelöst: ${term([k * m, 'x'], [A])}.`, F, { fallen: [[-A, 'vorzeichen', s === 3 && i < 0 ? 'Minus mal minus gibt plus.' : 'Welches Vorzeichen kommt heraus? Schau auf beide Zeichen.'], [i * c, 'regel', `Die ${mi(k)} besucht auch die ${c}.`], [k + i * c, 'operation', 'Vor der Klammer steht mal, nicht plus.'], [k * m, 'ablesen', 'Das ist die Zahl vor dem x.']] });
      },
      (s, r) => {
        const a = z(r, 2, 7), c = z(r, 2, 9), m = z(r, 2, 5);
        if (s === 1) return tw(r, `Was ist ${a} · (x + ${c})?`, `${a}x + ${a * c}`, mische(r, [[`${a}x + ${c}`, 'regel', `Die ${a} besucht auch die ${c}.`], [`${a}x + ${a + c}`, 'operation', `Rechne mal: ${a} · ${c}.`], [`${a * c}x`, 'begriff', 'Teile mit x und Teile ohne x bleiben getrennt.']]), `${a} Tüten, in jeder x und ${c}. Kipp sie aus.`, `In jeder Tüte steckt beides. Ausgekippt liegen da ${a}-mal x und ${a}-mal ${c}: ${a}x + ${a * c}. Die ${a} besucht also auch die ${c}.`, feld(['x', `${c}`], [`${a}`]));
        if (s === 2) return tw(r, `Was ist ${a} · (${m}x − ${c})?`, `${a * m}x − ${a * c}`, mische(r, [[`${a * m}x − ${c}`, 'regel', `Die ${a} besucht auch die ${c}.`], [`${a * m}x + ${a * c}`, 'vorzeichen', 'Das Minus aus der Klammer geht mit.'], [`${a + m}x − ${a * c}`, 'operation', `${a} mal ${m}x sind ${a * m}x.`]]), `Die ${a} besucht beide. Das Minus geht mit.`, `${a} · (${m}x − ${c}) heißt: ${a}-mal die Klammer. Das sind ${a}-mal ${m}x, also ${a * m}x. Und ${a}-mal wird ${c} abgezogen, also − ${a * c}. Zusammen: ${a * m}x − ${a * c}.`, feld([`${m}x`, `− ${c}`], [`${a}`]));
        return tw(r, `Was ist ${a}x · (${m}x + ${c})?`, `${a * m}${Q} + ${a * c}x`, mische(r, [[`${a * m}x + ${a * c}x`, 'regel', `x mal x ist ${Q}.`], [`${a * m}${Q} + ${c}`, 'regel', `${a}x besucht auch die ${c}.`], [`${a * m}${Q} + ${a * c}`, 'schritt', `${a}x · ${c}: Das x bleibt dabei.`]]), 'Was ist x mal x?', `Auch ${a}x besucht jeden in der Klammer. Erst ${a}x · ${m}x: ${a} · ${m} = ${a * m} und x · x = ${Q}, also ${a * m}${Q}. Dann ${a}x · ${c} = ${a * c}x. Das x bleibt dabei.`, feld([`${m}x`, `${c}`], [`${a}x`]));
      }
    ]
  });

  Fertig('terme.ausklammern', {
    merk: 'Such, was in jedem Teil steckt. Das kommt vor die Klammer. Teile jeden Teil dadurch.',
    clip: [
      ['Aus 6x + 9 soll wieder eine Klammer werden. Wie geht das?', big(['6x + 9', '= ▢ · (…)'])],
      ['Pack 6x + 9 in gleiche Tüten. Welche Zahl steckt in der 6 und in der 9?', tab(['6', '2 · 3'], ['9', '3 · 3']), { frage: ['die 2', 'die 3'], ok: 1 }],
      ['Die 3! Sie teilt 6 und 9. Also 3 Tüten.', model('6x + 9', 'Tüte', 'Tüte', 'Tüte')],
      ['Teile 6x und 9 durch 3: In jede Tüte kommen 2x und 3.', model('6x + 9', '2x', '3', '2x', '3', '2x', '3')],
      ['Geschrieben: 3 mal Klammer. Die 3 ist jetzt ausgeklammert.', big('3 · (2x + 3)')],
      ['Probe: Multiplizier wieder aus. Es kommt 6x + 9 heraus.', big(['3 · 2x + 3 · 3', '= 6x + 9'])],
      ['Ausklammern heißt: Such, was in jedem Teil steckt, und teile jeden Teil dadurch.', big(['6x + 9', '= [3] · (2x + 3)'])]
    ],
    zeig: [
      ['Klammere so viel wie möglich aus: 12x + 18.', big('12x + 18')],
      ['In 12 und 18 stecken 2, 3 und 6. Nimm die größte Zahl: 6.', tab(['12', '6 · 2'], ['18', '6 · 3'])],
      ['Teile jeden Teil durch 6: 12x : 6 = 2x und 18 : 6 = 3.', big('6 · (2x + 3)')],
      ['Probe: 6 · 2x = 12x und 6 · 3 = 18. Passt.', feld(['2x', '3'], ['6'], [['12x', '18']])]
    ],
    anders: [
      ['Klammere 12x + 18 aus. Denk an ein Rechteck aus zwei Feldern mit den Flächen 12x und 18.', { k: 'figur', nogrid: true, poly: [[[[0, 0], [5, 0], [5, 3], [0, 3]], 'gelb'], [[[5, 0], [8, 0], [8, 3], [5, 3]], 'blau']], lab: [[2.5, 1.5, '12x'], [6.5, 1.5, '18']] }],
      ['Beide Felder sind gleich hoch. Welche Höhe passt zu beiden? 6 passt.', { k: 'figur', nogrid: true, poly: [[[[0, 0], [5, 0], [5, 3], [0, 3]], 'gelb'], [[[5, 0], [8, 0], [8, 3], [5, 3]], 'blau']], lab: [[2.5, 1.5, '12x'], [6.5, 1.5, '18'], [-0.5, 1.5, '6']] }],
      ['Dann sind sie 2x und 3 breit. Also 6 · (2x + 3).', { k: 'figur', nogrid: true, poly: [[[[0, 0], [5, 0], [5, 3], [0, 3]], 'gelb'], [[[5, 0], [8, 0], [8, 3], [5, 3]], 'blau']], lab: [[2.5, 1.5, '12x'], [6.5, 1.5, '18'], [-0.5, 1.5, '6'], [2.5, 3.5, '2x'], [6.5, 3.5, '3']] }]
    ],
    gen: [
      (s, r) => {
        const g = s === 1 ? z(r, 2, 9) : aus(r, [4, 6, 8, 9, 10, 12]), [p, q] = aus(r, [[2, 3], [3, 2], [2, 5], [5, 2], [3, 4], [4, 3], [3, 5], [5, 3], [2, 7]]);
        if (s === 1) return zahl(`${g * p}x + ${g * q} = ▢ · (${p}x + ${q}). Welche Zahl fehlt?`, g, '', `Mit welcher Zahl wird aus ${p}x ein ${g * p}x?`, `Die Zahl vor der Klammer besucht beide Teile. Sie macht aus ${p}x ein ${g * p}x und aus ${q} eine ${g * q}. Das schafft nur die ${g}: ${g} · ${p}x = ${g * p}x und ${g} · ${q} = ${g * q}.`, feld([`${p}x`, `${q}`], ['▢'], [[`${g * p}x`, `${g * q}`]]), { fallen: [[g * p - p, 'operation', `Das ist der Unterschied. Vor der Klammer steht aber mal: ▢ · ${p} = ${g * p}.`], [g * p, 'ablesen', `▢ · ${p} soll ${g * p} sein.`], [g * q - q, 'operation', `Das ist der Unterschied. Vor der Klammer steht aber mal: ▢ · ${q} = ${g * q}.`], [p, 'ablesen', `Die ${p} steht schon in der Klammer.`]] });
        if (s === 2) { const klein = [2, 3, 4, 5, 6].filter(t => g % t === 0 && t < g); return zahl(`Klammere aus: ${g * p}x + ${g * q} = ▢ · (…). Welche größte Zahl passt vor die Klammer?`, g, '', `Durch welche Zahlen kannst du ${g * p} und ${g * q} beide teilen?`, `Gesucht ist die größte Zahl, die in beiden Teilen steckt. ${g * p} = ${g} · ${p} und ${g * q} = ${g} · ${q}. In ${p} und ${q} steckt außer der 1 keine gemeinsame Zahl mehr. Also passt ${g}: ${g} · (${p}x + ${q}).`, big(`${g * p}x + ${g * q}`), { fallen: [...klein.map(t => [t, 'schritt', `${t} steckt in beiden. Es geht aber noch größer.`]), [Math.min(p, q) * g, 'begriff', `Diese Zahl steckt nicht in ${Math.max(p, q) * g}.`], [Math.max(p, q) * g, 'begriff', `Diese Zahl steckt nicht in ${Math.min(p, q) * g}.`], [g * Math.abs(p - q) === g ? g * p * q : g * Math.abs(p - q), 'operation', `Prüfe: Steckt diese Zahl in ${g * p} und in ${g * q}?`]] }); }
        const h = z(r, 2, 7); return zahl(`${h * p}${Q} + ${h * q}x = ${h}x · (${p}x + ▢). Welche Zahl fehlt?`, q, '', `${h}x mal welche Zahl ergibt ${h * q}x?`, `Was vor der Klammer steht, steckt in jedem Teil. Teile den hinteren Teil durch ${h}x: ${h * q}x : ${h}x = ${q}. Probe: ${h}x · ${q} = ${h * q}x. Vorn stimmt es auch: ${h}x · ${p}x = ${h * p}${Q}.`, feld([`${p}x`, '▢'], [`${h}x`], [[`${h * p}${Q}`, `${h * q}x`]]), { fallen: [[h * q, 'regel', `Teile auch den zweiten Teil durch ${h}x.`], [h * q - h, 'operation', `Teile ${h * q}x durch ${h}x. Abziehen passt hier nicht.`], [h, 'ablesen', `Die ${h} steht schon vor der Klammer.`]] });
      },
      (s, r) => {
        const g = z(r, 2, 8), [p, q] = aus(r, [[2, 3], [3, 2], [2, 5], [5, 2], [3, 4], [4, 3], [3, 5]]);
        if (s === 1) return tw(r, `Klammere ${g} aus: ${g * p}x + ${g * q}`, `${g} · (${p}x + ${q})`, mische(r, [[`${g} · (${p}x + ${g * q})`, 'regel', `Auch die ${g * q} wird durch ${g} geteilt.`], [`${g} · (${g * p}x + ${q})`, 'regel', `Auch ${g * p}x wird durch ${g} geteilt.`]]), 'Teile jeden Teil. Mach die Probe durch Ausmultiplizieren.', `Die ${g} steckt in beiden Teilen. Zieh sie heraus: Teile jeden Teil durch ${g}. ${g * p}x : ${g} = ${p}x und ${g * q} : ${g} = ${q}. Also ${g} · (${p}x + ${q}). Probe: ${g} · ${q} = ${g * q}.`, feld(['…', '…'], [`${g}`], [[`${g * p}x`, `${g * q}`]]));
        if (s === 2) { const vor = r() < .5; return tw(r, `Klammere ${g} aus: ${vor ? `${g}x + ${g * q}` : `${g * p}x − ${g}`}`, vor ? `${g} · (x + ${q})` : `${g} · (${p}x − 1)`, vor ? [[`${g} · (0 + ${q})`, 'rechnen', `${g}x : ${g} ist x. Es bleibt ein x übrig.`], [`${g} · (x + ${g * q})`, 'regel', `Auch die ${g * q} wird durch ${g} geteilt.`]] : [[`${g} · ${p}x`, 'rechnen', `${g} : ${g} ist 1, nicht 0. Die 1 bleibt in der Klammer.`], [`${g} · (${p}x − ${g})`, 'regel', `Auch die hintere ${g} wird durch ${g} geteilt.`]], `Was ist ${vor ? `${g}x` : g} geteilt durch ${g}?`, vor ? `Teile jeden Teil durch ${g}: ${g}x : ${g} = x und ${g * q} : ${g} = ${q}. Das x bleibt stehen, denn ${g}x sind ${g} mal x. Also ${g} · (x + ${q}).` : `Teile jeden Teil durch ${g}: ${g * p}x : ${g} = ${p}x und ${g} : ${g} = 1. Die 1 muss in der Klammer bleiben, sonst fehlt beim Ausmultiplizieren die ${g}. Also ${g} · (${p}x − 1).`, feld(['…', '…'], [`${g}`], [vor ? [`${g}x`, `${g * q}`] : [`${g * p}x`, `− ${g}`]])); }
        return tw(r, `Klammere so viel wie möglich aus: ${g * p}${Q} + ${g * q}x`, `${g}x · (${p}x + ${q})`, mische(r, [[`${g} · (${p}${Q} + ${q}x)`, 'schritt', 'Das stimmt, aber es geht noch mehr. In beiden Teilen steckt auch ein x.'], [`${g}x · (${p}x + ${g * q})`, 'regel', `Auch die ${g * q} wird durch ${g} geteilt.`], [`${g}x · (${p} + ${q})`, 'regel', `${Q} ist x mal x. Ein x bleibt in der Klammer.`]]), 'Welche Zahl steckt in beiden Teilen? Steckt auch ein x in beiden?', `In beiden Teilen steckt die ${g} und auch ein x. Darum kommt ${g}x vor die Klammer. Teile jeden Teil durch ${g}x: Es bleiben ${p}x und ${q}. Probe: ${g}x · ${p}x = ${g * p}${Q} und ${g}x · ${q} = ${g * q}x.`, big(`${g * p}${Q} + ${g * q}x`));
      }
    ]
  });

  Fertig('terme.minusklammer', {
    merk: 'Minus vor der Klammer dreht jedes Zeichen in der Klammer um.',
    clip: [
      ['Du hast 20 €. Popcorn kostet 5 €, Cola 3 €. Was bleibt?', tab(['Popcorn', '5 €'], ['Cola', '3 €'])],
      ['Du zahlst beides. Also ziehst du die ganze Klammer ab.', big('20 − (5 + 3)')],
      ['Und ohne Klammer? Welches Zeichen kommt vor die 3?', big('20 − 5 ▢ 3'), { frage: ['20 − 5 + 3', '20 − 5 − 3'], ok: 1 }],
      ['Minus 3! Die Cola kostet ja auch Geld.', model('20 €', '5', '3', '12 bleiben')],
      ['Jetzt nur Popcorn mit Gutschein: 5 €, davon 1 € zurück.', big('20 − (5 − 1)')],
      ['Du zahlst nur 4 €. Der Euro zurück heißt also plus 1.', big(['20 − 4 = 16', '20 − 5 + 1 = 16'])],
      ['Das Minus davor dreht jedes Zeichen um.', tab(['vorher', '+ 5', '− 1'], ['nachher', '− 5', '+ 1'])]
    ],
    zeig: [
      ['Vereinfache 9 − (x − 4).', big('9 − (x − 4)')],
      ['In der Klammer stehen + x und − 4. Dreh beide Zeichen um.', tab(['vorher', '+ x', '− 4'], ['nachher', '− x', '+ 4'])],
      ['Ohne Klammer: 9 − x + 4.', big('9 − x + 4')],
      ['9 + 4 = 13. Also 13 − x.', big('13 − x')]
    ],
    anders: [
      ['9 − (x − 4): Das Minus vor der Klammer wirkt wie mal (−1). Nimm das Malfeld.', feld(['x', '− 4'], ['−1'])],
      ['(−1) · x = −x und (−1) · (−4) = +4. Also 9 − x + 4 = 13 − x.', feld(['x', '− 4'], ['−1'], [['−x', '+ 4']])],
      ['Probe mit x = 5: 9 − (5 − 4) = 8. Und 13 − 5 = 8. Passt.', big('9 − 1 = 13 − 5')]
    ],
    gen: [
      (s, r) => {
        const i = r() < .5 ? 1 : -1, c = z(r, 2, 9);
        if (s === 1) { const n = z(r, c + 1, 20), t = `${n} − (x ${i > 0 ? '+' : '−'} ${c})`, A = n - i * c; return vz(`Vereinfache: ${t}. Welche Zahl steht dann ohne x da?`, A, '', 'Was macht das Minus vor der Klammer mit jedem Zeichen in der Klammer?', `Die ganze Klammer wird abgezogen. Darum dreht das Minus jedes Zeichen um: Aus + x wird − x, aus ${i > 0 ? '+' : '−'} ${c} wird ${i > 0 ? '−' : '+'} ${c}. Dann ${n} ${i > 0 ? '−' : '+'} ${c} = ${A}, also ${A} − x.`, big(t), { fallen: [[n + i * c, 'vorzeichen', `Das Minus vor der Klammer dreht auch das Zeichen vor der ${c} um.`], [n, 'schritt', `Das ist die erste Zahl. Rechne die ${c} aus der Klammer noch mit ein.`], [c, 'schritt', `Das ist die Zahl aus der Klammer. Es fehlt noch die ${n}.`]], schritte: [[`Klammer weg: Welche Zahl steht hinter dem x? Mit Zeichen.`, -i * c], [`Rechne sie mit ${n} zusammen.`, A]] }); }
        const m = z(r, 2, 6), a = m + z(r, 1, 6);
        if (s === 2) { const t = `${a}x − (${m}x ${i > 0 ? '+' : '−'} ${c})`, vorn = r() < .45; return vorn ? vz(`Vereinfache: ${t}. Welche Zahl steht dann vor dem x?`, a - m, '', `Das Minus gilt auch für ${m}x.`, `Die ganze Klammer wird abgezogen, also auch ${m}x. Ohne Klammer: ${a}x − ${m}x ${i > 0 ? '−' : '+'} ${c}. Die Teile mit x: ${a}x − ${m}x = ${X(a - m)}. ${vorX(a - m)}`, big(t), { fallen: [[a + m, 'vorzeichen', `Vor der Klammer steht ein Minus. Es gilt auch für ${m}x.`], [-i * c, 'ablesen', 'Das ist die Zahl ohne x.'], [a, 'schritt', `Rechne ${m}x noch mit ein.`]] }) : vz(`Vereinfache: ${t}. Welche Zahl steht dann ohne x da? Mit Vorzeichen.`, -i * c, '', 'Welches Zeichen hat die Zahl in der Klammer? Was macht das Minus davor daraus?', `${i > 0 ? `Die ganze Klammer wird abgezogen, auch die ${c}. Aus + ${c} wird − ${c}.` : `Du ziehst ${m}x − ${c} ab, also ${c} weniger als ${m}x. Darum kommt die ${c} wieder dazu: Aus − ${c} wird + ${c}.`} Ohne Klammer: ${a}x − ${m}x ${i > 0 ? '−' : '+'} ${c}. Zusammen: ${term([a - m, 'x'], [-i * c])}.`, big(t), { fallen: [[i * c, 'vorzeichen', `Das Minus vor der Klammer dreht auch das Zeichen vor der ${c} um.`], [a - m, 'ablesen', 'Das ist die Zahl vor dem x.']] }); }
        const k = a === 4 ? 3 : z(r, 2, a === 3 ? 2 : 4), t = `${a}x − ${k} · (x ${i > 0 ? '+' : '−'} ${c})`, vorn = r() < .45; return vorn ? vz(`Vereinfache: ${t}. Welche Zahl steht dann vor dem x?`, a - k, '', `Was ist ${k} · x? Und welches Zeichen steht davor?`, `Erst die Klammer auflösen: Die ${k} besucht jeden, also ${k} · x = ${k}x. Davor steht ein Minus, darum wird ${k}x abgezogen: ${a}x − ${k}x = ${X(a - k)}. ${vorX(a - k)}`, big(t), { fallen: [[a + k, 'vorzeichen', `Vor der ${k} steht ein Minus.`], [a - 1, 'regel', `Die ${k} besucht auch das x.`], [-i * k * c, 'ablesen', 'Das ist die Zahl ohne x.'], [k - a, 'vorzeichen', `Rechne ${a} − ${k}, nicht andersherum.`]] }) : vz(`Vereinfache: ${t}. Welche Zahl steht dann ohne x da? Mit Vorzeichen.`, -i * k * c, '', `Nimm −${k} mal jeden Teil der Klammer.`, `Lies das Minus und die ${k} zusammen als −${k}. Die −${k} besucht auch die Zahl ohne x: (−${k}) · ${kl(i * c)} = ${mi(-i * k * c)}, denn ${i < 0 ? 'minus mal minus gibt plus' : 'minus mal plus gibt minus'}. Ganz aufgelöst: ${term([a - k, 'x'], [-i * k * c])}.`, big(t), { fallen: [[i * k * c, 'vorzeichen', i < 0 ? 'Minus mal minus gibt plus.' : 'Minus mal plus gibt minus.'], [-i * c, 'regel', `Die ${k} besucht auch die ${c}.`], [i * c, 'regel', `Die −${k} besucht auch die ${c}. Dabei dreht sich das Zeichen.`], [a - k, 'ablesen', 'Das ist die Zahl vor dem x.']], schritte: [[`Wie viel ist ${k} · ${kl(i * c)}?`, i * k * c], ['Und mit dem Minus davor?', -i * k * c]] });
      },
      (s, r) => {
        const i = r() < .5 ? '+' : '−', o = i === '+' ? '−' : '+', c = z(r, 2, 9), n = z(r, 10, 30), m = z(r, 2, 6), a = m + z(r, 2, 5), hint = 'Welche Zeichen stehen in der Klammer? Dreh jedes einzelne um.';
        if (s === 1) return tw(r, `Was ist ${n} − (x ${i} ${c}) ohne Klammer?`, `${n} − x ${o} ${c}`, [[`${n} − x ${i} ${c}`, 'vorzeichen', `Das Minus dreht auch das Zeichen vor der ${c} um.`], [`${n} + x ${o} ${c}`, 'vorzeichen', 'Vor dem x steht in der Klammer ein unsichtbares Plus. Auch das dreht sich um.']], hint, `Die ganze Klammer wird abgezogen. Darum dreht sich jedes Zeichen um. Vor dem x steht ein unsichtbares Plus: Aus + x wird − x. Aus ${i} ${c} wird ${o} ${c}. Also ${n} − x ${o} ${c}.`, big(`${n} − (x ${i} ${c})`));
        if (s === 2) return tw(r, `Was ist ${n} − (${m}x ${i} ${c}y) ohne Klammer?`, `${n} − ${m}x ${o} ${c}y`, [[`${n} − ${m}x ${i} ${c}y`, 'vorzeichen', `Das Minus dreht auch das Zeichen vor ${c}y um.`], [`${n} + ${m}x ${o} ${c}y`, 'vorzeichen', `Vor ${m}x steht in der Klammer ein unsichtbares Plus. Auch das dreht sich um.`]], hint, `Die ganze Klammer wird abgezogen. Darum dreht sich jedes Zeichen um: Aus + ${m}x wird − ${m}x, aus ${i} ${c}y wird ${o} ${c}y. Also ${n} − ${m}x ${o} ${c}y.`, big(`${n} − (${m}x ${i} ${c}y)`));
        return tw(r, `Was ist ${a}x − (${m}x ${i} ${c}) zusammengefasst?`, `${X(a - m)} ${o} ${c}`, [[`${X(a - m)} ${i} ${c}`, 'vorzeichen', `Das Minus dreht auch das Zeichen vor der ${c} um.`], [`${a + m}x ${o} ${c}`, 'vorzeichen', `Das Minus gilt auch für ${m}x.`]], hint, `Erst die Klammer auflösen: Das Minus dreht jedes Zeichen um. Das gibt ${a}x − ${m}x ${o} ${c}. Dann die Teile mit x zusammenfassen: ${a}x − ${m}x = ${X(a - m)}. Also ${X(a - m)} ${o} ${c}.`, big(`${a}x − (${m}x ${i} ${c})`));
      }
    ]
  });

  Fertig('terme.summen', {
    merk: 'Zwei mal zwei macht vier Produkte. Zeichne ein Malfeld, dann fehlt keins.',
    clip: [
      ['Klammer mal Klammer: Wie viele Produkte gibt das?', big('(x + 3) · (x + 5)')],
      ['Erst mit Zahlen: 13 mal 15. Aus 10 + 3 und 10 + 5 werden vier Felder.', { k: 'figur', nogrid: true, poly: [[[[0, 2], [4, 2], [4, 6], [0, 6]], 'gelb'], [[[4, 2], [6, 2], [6, 6], [4, 6]], 'blau'], [[[0, 0], [4, 0], [4, 2], [0, 2]], 'blau'], [[[4, 0], [6, 0], [6, 2], [4, 2]], 'pink']], lab: [[2, 4, '100'], [5, 4, '50'], [2, 1, '30'], [5, 1, '15'], [2, 6.5, '10'], [5, 6.5, '5'], [-0.6, 4, '10'], [-0.6, 1, '3'], [3, -0.6, 'zusammen 195']] }],
      ['Jetzt mit x: Mal dir ein Feld. Oben die eine Klammer, links die andere.', feld(['x', '5'], ['x', '3'])],
      ['Vier Kästchen, vier Produkte. x mal x ist x hoch 2.', feld(['x', '5'], ['x', '3'], [[Q, '5x'], ['3x', '15']])],
      ['5x und 3x passen zusammen. Was gibt das?', big('5x + 3x'), { frage: ['8x', '15x'], ok: 0 }],
      ['8x! Zusammenfassen heißt zusammenzählen. Die 15 steht allein.', big(`${Q} + 8x + 15`)],
      ['Jeder Teil der einen Klammer mal jeden Teil der anderen. Dann zusammenfassen.', big(['(x + 3) · (x + 5)', `= ${Q} + 8x + 15`])]
    ],
    zeig: [
      ['Multipliziere aus: (x + 2) · (x − 6). Zeichne dazu ein Malfeld.', feld(['x', '− 6'], ['x', '2'])],
      ['Obere Reihe: x · x und x · (−6).', feld(['x', '− 6'], ['x', '2'], [[Q, '− 6x'], ['…', '…']])],
      ['Untere Reihe: 2 · x und 2 · (−6).', feld(['x', '− 6'], ['x', '2'], [[Q, '− 6x'], ['2x', '− 12']])],
      [`Fasse die x zusammen: −6x + 2x = −4x. Das Ergebnis ist ${Q} − 4x − 12.`, big(`${Q} − 4x − 12`)]
    ],
    anders: [
      ['(x + 2) · (x − 6): Nimm die zweite Klammer als ein Paket. Erst x mal das Paket.', big('x · (x − 6)')],
      ['Dann 2 mal das Paket.', big('2 · (x − 6)')],
      ['Multipliziere beide aus und schreib sie hintereinander.', reihe(`${Q} − 6x`, '+ 2x − 12')],
      [`Fasse zusammen: −6x + 2x = −4x. Das Ergebnis ist ${Q} − 4x − 12.`, big(`${Q} − 4x − 12`)]
    ],
    gen: [
      (s, r) => {
        let a = z(r, 2, 9), c = z(r, 2, 9); if (c === a) c++; if (s > 1) { if (r() < .5) a = -a; if (a > 0 || r() < .4) c = -c; }
        let p = s === 3 ? z(r, 2, 4) : 1; if (p * c + a === 0) p++; const M = p * c + a, K = a * c, q = `(${term([p, 'x'], [a])}) · (${term([1, 'x'], [c])})`, V = v => `${v < 0 ? '− ' : ''}${b(v)}`, F = feld(['x', V(c)], [X(p), V(a)]), vorn = s === 3 || r() < .6;
        if (vorn) return (s === 1 ? zahl : vz)(`Multipliziere aus: ${q}. Welche Zahl steht dann vor dem x?`, M, '', 'Welche Kästchen im Malfeld haben ein x? Es sind zwei.', `Im Malfeld haben zwei Kästchen ein x: ${X(p)} · ${kl(c)} = ${X(p * c)} und ${kl(a)} · x = ${X(a)}. Beide sind dieselbe Sorte, zähl sie zusammen: ${X(p * c)} ${a < 0 ? '−' : '+'} ${X(b(a))} = ${X(M)}. ${vorX(M)}`, F, { fallen: [[K, 'operation', 'Das ist die Zahl ohne x. Die Kästchen mit x werden zusammengezählt.'], ...(s > 1 ? [[-M, 'vorzeichen', 'Prüfe die Vorzeichen in den Kästchen mit x.']] : []), [p * c, 'schritt', 'Das ist ein Kästchen mit x. Es gibt noch ein zweites.'], [a, 'schritt', 'Das ist ein Kästchen mit x. Es gibt noch ein zweites.'], ...(p > 1 ? [[a + c, 'regel', `Vor dem ersten x steht eine ${p}. Sie besucht auch die ${b(c)}.`]] : []), [b(a) + b(c), 'vorzeichen', 'Achte auf das Minus in der Klammer.']], schritte: [[`Wie viele x geben ${X(p)} · ${kl(c)}?`, p * c], [`Wie viele x geben ${kl(a)} · x?`, a], ['Zähl beide zusammen.', M]] });
        return (s === 1 ? zahl : vz)(`Multipliziere aus: ${q}. Welche Zahl steht dann ohne x da?`, K, '', 'Welches Kästchen im Malfeld hat kein x?', `Im Malfeld hat nur ein Kästchen kein x: Zahl mal Zahl. ${kl(a)} · ${kl(c)} = ${mi(K)}${a < 0 && c < 0 ? ', denn minus mal minus gibt plus' : a < 0 ? ', denn minus mal plus gibt minus' : c < 0 ? ', denn plus mal minus gibt minus' : ''}. Ganz ausmultipliziert: ${term([p, Q], [M, 'x'], [K])}.`, F, { fallen: [[M, 'operation', 'Das ist die Zahl vor dem x. Im Kästchen ohne x wird malgenommen.'], ...(s > 1 ? [[-K, 'vorzeichen', K > 0 ? 'Minus mal minus gibt plus.' : 'Plus mal minus gibt minus.']] : []), [b(a) + b(c), 'operation', 'Im Kästchen ohne x wird malgenommen.']] });
      },
      (s, r) => {
        let a = z(r, 2, 8), c = z(r, 2, 8); if (c === a) c++; if (s > 1) c = -c; let p = s === 3 ? z(r, 2, 4) : 1; if (p * c + a === 0) p++; const M = p * c + a, K = a * c, q = `(${term([p, 'x'], [a])}) · (${term([1, 'x'], [c])})`, V = v => `${v < 0 ? '− ' : ''}${b(v)}`;
        return tw(r, `Was ist ${q}?`, term([p, Q], [M, 'x'], [K]), [[term([p, Q], [K]), 'schritt', 'Zwei Kästchen fehlen: die mit x.'], s === 1 ? [term([1, Q], [K, 'x'], [M]), 'operation', 'Vor dem x wird zusammengezählt, hinten malgenommen. Hier ist es vertauscht.'] : [term([p, Q], [M, 'x'], [-K]), 'vorzeichen', 'Plus mal minus gibt minus. Prüfe die letzte Zahl.'], [term([p, Q], [p * c, 'x'], [K]), 'schritt', `Es fehlt ein Kästchen: ${a} · x.`]], 'Zeichne ein Malfeld. Es hat vier Kästchen.', `Jeder Teil vorn mal jeden Teil hinten, das gibt vier Produkte: ${X(p, Q)}, ${X(p * c)}, ${X(a)} und ${mi(K)}. Die beiden mit x gehören zusammen: ${X(p * c)} + ${X(a)} = ${X(M)}. Also ${term([p, Q], [M, 'x'], [K])}.`, feld(['x', V(c)], [X(p), V(a)]));
      }
    ]
  });

  Fertig('terme.binom', {
    merk: 'Klammer hoch 2: ein Quadrat, zwei Streifen, noch ein Quadrat. Vergiss die Streifen nicht.',
    clip: [
      ['Ist (x + 3) hoch 2 dasselbe wie x hoch 2 + 9?', big('(x + 3)^{2}')],
      ['Teste mit x = 1: 4 mal 4 sind 16. Aber 1 + 9 sind 10.', tab(['x', '(x + 3)^{2}', `${Q} + 9`], [1, 16, 10])],
      ['Da fehlt etwas. (x + 3) hoch 2 ist ein Quadrat mit der Seite x + 3.', { k: 'rects', plain: true, list: [{ w: 6, h: 6, lw: 'x + 3', lh: 'x + 3' }] }],
      ['Zerlege es: zwei Quadrate, x hoch 2 und 9. Und zwei Streifen, je 3x.', { k: 'figur', nogrid: true, poly: [[[[0, 2], [4, 2], [4, 6], [0, 6]], 'gelb'], [[[4, 2], [6, 2], [6, 6], [4, 6]], 'blau'], [[[0, 0], [4, 0], [4, 2], [0, 2]], 'blau'], [[[4, 0], [6, 0], [6, 2], [4, 2]], 'pink']], lab: [[2, 4, 'x²'], [5, 4, '3x'], [2, 1, '3x'], [5, 1, '9'], [2, 6.5, 'x'], [5, 6.5, '3'], [-0.6, 4, 'x'], [-0.6, 1, '3']] }],
      ['Wie viel sind die beiden Streifen?', big('3x + 3x'), { frage: ['6x', '9x'], ok: 0 }],
      ['6x! Das ist die Mitte. Jetzt passt der Test: 1 + 6 + 9 = 16.', big([`${Q} + 6x + 9`, '1 + 6 + 9 = 16'])],
      ['Quadrat, zwei Streifen, Quadrat: Das ist die erste binomische Formel.', big(['(x + 3)^{2}', `= ${Q} + 6x + 9`])]
    ],
    zeig: [
      ['Multipliziere aus: (x − 5)^{2}. Das heißt Klammer mal Klammer.', big('(x − 5) · (x − 5)')],
      ['Im Malfeld: x · x, zweimal − 5x und (−5) · (−5) = 25.', feld(['x', '− 5'], ['x', '− 5'], [[Q, '− 5x'], ['− 5x', '25']])],
      [`Die Mitte: − 5x − 5x = − 10x. Also (x − 5)^{2} = ${Q} − 10x + 25.`, big(`${Q} − 10x + 25`)],
      ['Anders bei (x + 5) · (x − 5): Die Streifen − 5x und + 5x heben sich auf.', feld(['x', '− 5'], ['x', '5'], [[Q, '− 5x'], ['5x', '− 25']])],
      [`Dann bleibt keine Mitte: (x + 5) · (x − 5) = ${Q} − 25.`, big(`${Q} − 25`)]
    ],
    anders: [
      ['Rechne 21 · 21 im Kopf. 21 ist 20 + 1.', big('(20 + 1)^{2}')],
      ['20 · 20 = 400, zweimal 20 · 1 = 40, und 1 · 1 = 1.', feld(['20', '1'], ['20', '1'], [['400', '20'], ['20', '1']])],
      ['400 + 40 + 1 = 441. Ohne die Mitte wären es 401, also zu wenig.', big('400 + 40 + 1 = 441')]
    ],
    gen: [
      (s, r) => {
        const a = z(r, 2, s === 1 ? 9 : 12), V = s === 2 ? '−' : '+', i = s === 2 ? -1 : 1, F = feld(['x', s === 2 ? `− ${a}` : `${a}`], ['x', s === 2 ? `− ${a}` : `${a}`]);
        if (s < 3) return r() < .65 ? (s === 1 ? zahl : vz)(`Multipliziere aus: (x ${V} ${a})^{2}. Welche Zahl steht dann vor dem x?`, 2 * i * a, '', 'Schreib es als Klammer mal Klammer. Wie viele Kästchen haben ein x?', `Hoch 2 heißt Klammer mal Klammer. Im Malfeld gibt es darum zwei gleiche Streifen mit x: x · ${kl(i * a)} = ${mi(i * a)}x, und das zweimal. Zusammen ${mi(2 * i * a)}x. Vor dem x steht ${mi(2 * i * a)}.`, F, { fallen: [[i * a, 'schritt', 'Das ist ein Kästchen mit x. Es gibt zwei davon.'], [a * a, 'ablesen', 'Das ist die Zahl ohne x.'], ...(s === 2 ? [[2 * a, 'vorzeichen', 'Schau auf das Zeichen in der Klammer.']] : []), [0, 'schritt', 'Zwei Kästchen haben ein x. Schau ins Malfeld.']], schritte: [[`Wie viele x geben x · ${kl(i * a)}?`, i * a], ['Das Kästchen gibt es zweimal. Zusammen?', 2 * i * a]] }) : (s === 1 ? zahl : vz)(`Multipliziere aus: (x ${V} ${a})^{2}. Welche Zahl steht dann ohne x da?`, a * a, '', `Welches Kästchen hat kein x? Dort steht ${kl(i * a)} · ${kl(i * a)}.`, `Hoch 2 heißt Klammer mal Klammer. Das Kästchen ohne x ist das zweite Quadrat: ${kl(i * a)} · ${kl(i * a)} = ${a * a}${s === 2 ? ', denn minus mal minus gibt plus' : ''}. Ganz ausmultipliziert: ${term([1, Q], [2 * i * a, 'x'], [a * a])}.`, F, { fallen: [[2 * a, 'regel', `Hoch 2 heißt ${a} mal ${a}, nicht 2 mal ${a}.`], ...(s === 2 ? [[-a * a, 'vorzeichen', 'Minus mal minus gibt plus.']] : []), [i * a, 'schritt', `Die ${a} wird auch quadriert.`], [2 * i * a, 'ablesen', 'Das ist die Zahl vor dem x.']] });
        if (r() < .5) { const n = z(r, 2, 10), j = r() < .5 ? 1 : -1; return vz(`${term([1, Q], [2 * n * j, 'x'], [n * n])} = (x + ▢)^{2}. Welche Zahl fehlt? Mit Vorzeichen.`, n * j, '', `Welche Zahl mal sich selbst ergibt ${n * n}? Passt das Zeichen in der Mitte?`, `Denk rückwärts. Hinten steht das Quadrat der Zahl: Das passt zu ${n} und zu −${n}. Die Mitte sind zwei Streifen: 2 · ${kl(n * j)} = ${mi(2 * n * j)}. Das passt nur zu ${mi(n * j)}. Probe: ${kl(n * j)} · ${kl(n * j)} = ${n * n}.`, feld(['x', '▢'], ['x', '▢'], [[Q, '…'], ['…', `${n * n}`]]), { fallen: [[2 * n * j, 'schritt', 'Das ist die ganze Mitte. Sie besteht aus zwei gleichen Teilen.'], [n * n, 'ablesen', `Das ist das Quadrat. Welche Zahl mal sich selbst ergibt ${n * n}?`], [-n * j, 'vorzeichen', `Prüfe die Mitte: ${mi(2 * n * j)}x. Welches Zeichen braucht die Klammer?`]] }); }
        const p = z(r, 2, 5), c = z(r, 2, 7), j = r() < .5 ? 1 : -1; return vz(`Multipliziere aus: (${term([p, 'x'], [j * c])})^{2}. Welche Zahl steht dann vor dem x?`, 2 * p * c * j, '', `Ein Kästchen mit x ist ${p}x · ${kl(j * c)}. Wie oft gibt es das?`, `Im Malfeld gibt es zwei gleiche Streifen mit x. Einer ist ${p}x · ${kl(j * c)} = ${mi(p * c * j)}x. Zweimal ${mi(p * c * j)}x sind ${mi(2 * p * c * j)}x. Vor dem x steht ${mi(2 * p * c * j)}.`, feld([`${p}x`, j < 0 ? `− ${c}` : `${c}`], [`${p}x`, j < 0 ? `− ${c}` : `${c}`]), { fallen: [[p * c * j, 'schritt', 'Das ist ein Kästchen mit x. Es gibt zwei davon.'], [2 * c * j, 'regel', `Die ${p} vor dem x fehlt noch.`], [-2 * p * c * j, 'vorzeichen', 'Schau auf das Zeichen in der Klammer.'], [c * c, 'ablesen', 'Das ist die Zahl ohne x.'], [p * p, 'ablesen', `Das ist die Zahl vor ${Q}.`]], schritte: [[`Wie viele x geben ${p}x · ${kl(j * c)}?`, p * c * j], ['Das Kästchen gibt es zweimal. Zusammen?', 2 * p * c * j]] });
      },
      (s, r) => {
        const a = z(r, 2, 9), hint = 'Schreib zwei Klammern hin und zeichne das Malfeld.';
        if (s === 1) return tw(r, `Was ist (x + ${a})^{2}?`, term([1, Q], [2 * a, 'x'], [a * a]), mische(r, [[term([1, Q], [a * a]), 'schritt', 'Die Mitte fehlt: zwei Kästchen mit x.'], [term([1, Q], [a, 'x'], [a * a]), 'schritt', `Das Kästchen mit ${a}x gibt es zweimal.`], [term([1, Q], [2 * a, 'x'], [2 * a]), 'regel', `Hinten steht ${a} mal ${a}, nicht 2 mal ${a}.`]]), hint, `Das Malfeld hat vier Kästchen: das Quadrat x · x = ${Q}, zwei Streifen mit je ${a}x und das Quadrat ${a} · ${a} = ${a * a}. Die Streifen zusammen: ${2 * a}x. Also ${term([1, Q], [2 * a, 'x'], [a * a])}.`, feld(['x', `${a}`], ['x', `${a}`]));
        if (s === 2) return r() < .5 ? tw(r, `Was ist (x − ${a})^{2}?`, term([1, Q], [-2 * a, 'x'], [a * a]), mische(r, [[term([1, Q], [-a * a]), 'schritt', 'Die Mitte fehlt. Und minus mal minus gibt plus.'], [term([1, Q], [-2 * a, 'x'], [-a * a]), 'vorzeichen', 'Minus mal minus gibt plus. Prüfe die letzte Zahl.'], [term([1, Q], [-a, 'x'], [a * a]), 'schritt', `Das Kästchen mit − ${a}x gibt es zweimal.`]]), hint, `Vier Kästchen: das Quadrat ${Q}, zwei Streifen mit je −${a}x und das Quadrat (−${a}) · (−${a}) = ${a * a}. Minus mal minus gibt plus. Die Streifen zusammen: −${2 * a}x. Also ${term([1, Q], [-2 * a, 'x'], [a * a])}.`, feld(['x', `− ${a}`], ['x', `− ${a}`])) : tw(r, `Was ist (x + ${a}) · (x − ${a})?`, term([1, Q], [-a * a]), mische(r, [[term([1, Q], [a * a]), 'vorzeichen', 'Plus mal minus gibt minus.'], [term([1, Q], [-2 * a, 'x'], [-a * a]), 'vorzeichen', `+ ${a}x und − ${a}x heben sich auf.`], [term([1, Q], [2 * a, 'x'], [-a * a]), 'vorzeichen', `+ ${a}x und − ${a}x heben sich auf.`]]), hint, `Vier Kästchen: ${Q}, − ${a}x, + ${a}x und ${a} · (−${a}) = −${a * a}. Die beiden Streifen heben sich auf, denn sie sind gleich groß mit verschiedenem Zeichen. Es bleibt ${term([1, Q], [-a * a])}.`, feld(['x', `− ${a}`], ['x', `${a}`]));
        const p = z(r, 2, 5); return r() < .5 ? tw(r, `Was ist (${p}x + ${a})^{2}?`, term([p * p, Q], [2 * p * a, 'x'], [a * a]), mische(r, [[term([p, Q], [2 * p * a, 'x'], [a * a]), 'regel', `${p}x · ${p}x = ${p * p}${Q}. Die ${p} wird auch quadriert.`], [term([p * p, Q], [a * a]), 'schritt', 'Die Mitte fehlt: zwei Kästchen mit x.'], [term([p * p, Q], [p * a, 'x'], [a * a]), 'schritt', `Das Kästchen mit ${p * a}x gibt es zweimal.`]]), hint, `Vier Kästchen: das Quadrat ${p}x · ${p}x = ${p * p}${Q}, zwei Streifen mit je ${p}x · ${a} = ${p * a}x und das Quadrat ${a} · ${a} = ${a * a}. Die Streifen zusammen: ${2 * p * a}x. Also ${term([p * p, Q], [2 * p * a, 'x'], [a * a])}.`, feld([`${p}x`, `${a}`], [`${p}x`, `${a}`])) : tw(r, `Was ist (${p}x + ${a}) · (${p}x − ${a})?`, term([p * p, Q], [-a * a]), mische(r, [[term([p, Q], [-a * a]), 'regel', `${p}x · ${p}x = ${p * p}${Q}. Die ${p} wird auch quadriert.`], [term([p * p, Q], [a * a]), 'vorzeichen', 'Plus mal minus gibt minus.'], [term([p * p, Q], [-2 * p * a, 'x'], [-a * a]), 'vorzeichen', `+ ${p * a}x und − ${p * a}x heben sich auf.`]]), hint, `Vier Kästchen: ${p}x · ${p}x = ${p * p}${Q}, − ${p * a}x, + ${p * a}x und ${a} · (−${a}) = −${a * a}. Die beiden Streifen heben sich auf. Es bleibt ${term([p * p, Q], [-a * a])}.`, feld([`${p}x`, `− ${a}`], [`${p}x`, `${a}`]));
      },
      (s, r) => {
        const t = 10 * z(r, 2, s === 1 ? 5 : 9), a = z(r, 1, s === 3 ? 4 : 2);
        if (s === 3) { const A = t * t - a * a; return zahl(`Rechne geschickt: ${t + a} · ${t - a}`, A, '', `Beide Zahlen sind gleich weit von ${t} entfernt.`, `Schreib es als (${t} + ${a}) · (${t} − ${a}). Im Malfeld heben sich die Streifen + ${t * a} und − ${t * a} auf. Es bleiben ${t} · ${t} = ${t * t} und ${a} · (−${a}) = −${a * a}. Zusammen: ${t * t} − ${a * a} = ${A}.`, big(`(${t} + ${a}) · (${t} − ${a})`), { fallen: [[t * t, 'schritt', `Das ist ${t} · ${t}. Es fehlt noch ein kleines Stück.`], [t * t + a * a, 'vorzeichen', 'Plus mal minus gibt minus. Das kleine Quadrat geht weg.'], [t * t - a, 'regel', `Zieh ${a} · ${a} ab.`], [t * t - 2 * a, 'regel', `Zieh ${a} · ${a} ab, nicht 2 · ${a}.`]], schritte: [[`Wie viel ist ${t} · ${t}?`, t * t], [`Zieh ${a} · ${a} ab.`, A]] }); }
        const j = s === 1 ? 1 : -1, n = t + j * a, A = n * n, o = j > 0 ? '+' : '−'; return zahl(`Rechne geschickt: ${n}^{2}. Tipp: ${n} = ${t} ${o} ${a}`, A, '', 'Zwei Quadrate und zwei gleiche Streifen. Wie groß ist ein Streifen?', `Zerlege: ${n} = ${t} ${o} ${a}. Im Malfeld: das Quadrat ${t} · ${t} = ${t * t}, zwei Streifen mit je ${j > 0 ? '' : '−'}${t * a} und das Quadrat ${kl(j * a)} · ${kl(j * a)} = ${a * a}. Zusammen: ${t * t} ${o} ${2 * t * a} + ${a * a} = ${A}.`, feld([`${t}`, j > 0 ? `${a}` : `− ${a}`], [`${t}`, j > 0 ? `${a}` : `− ${a}`]), { fallen: [[t * t + a * a, 'schritt', 'Die beiden Streifen fehlen.'], [t * t - a * a, 'schritt', 'Die beiden Streifen fehlen.'], [t * t + j * t * a + a * a, 'schritt', 'Den Streifen gibt es zweimal.'], [t * t + 2 * j * t * a, 'schritt', `Das kleine Quadrat fehlt: ${a} · ${a}.`], [t * t + 2 * j * t * a - a * a, 'vorzeichen', j < 0 ? 'Minus mal minus gibt plus. Das kleine Quadrat kommt dazu.' : 'Das kleine Quadrat kommt dazu.'], [2 * n, 'regel', `Hoch 2 heißt ${n} mal ${n}, nicht 2 mal ${n}.`]], schritte: [[`Wie viel ist ${t} · ${t}?`, t * t], [`Wie viel ist 2 · ${t} · ${a}?`, 2 * t * a], [`Rechne ${t * t} ${o} ${2 * t * a} + ${a * a}.`, A]] });
      }
    ]
  });

})();
