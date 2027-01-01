// Fertigkeiten Klasse 3 und 4: Größen (Geld, Längen, Gewichte, Liter, Zeit), Sachaufgaben, Zuordnungen
(() => {
  const { z, aus, mische, zahl, wahl, big, tab, tsd } = Werk, { T } = Bau;

  // Gerechnet wird immer in der kleinen Einheit (Cent, Millimeter, Gramm). Erst für den Text kommt das Komma dazu.
  const zw = n => String(n).padStart(2, '0'), dr = n => String(n).padStart(3, '0');
  /** Cent → „3,05 €“ */
  const eur = c => `${Math.floor(c / 100)},${zw(c % 100)} €`;
  /** Zentimeter → „1,25 m“ */
  const met = c => `${Math.floor(c / 100)},${zw(c % 100)} m`;
  /** Gramm, Milliliter, Kilogramm oder Meter → „2,050 kg“ */
  const k3 = (n, e) => `${Math.floor(n / 1000)},${dr(n % 1000)} ${e}`;
  /** wie k3, aber ohne Nullen am Ende: 1500 → „1,5 l“ */
  const kurz3 = (n, e) => n % 1000 ? `${Math.floor(n / 1000)},${dr(n % 1000).replace(/0+$/, '')} ${e}` : `${n / 1000} ${e}`;
  const uz = (h, m) => `${h}:${zw(m)}`;
  const minuten = n => n === 1 ? '1 Minute' : `${n} Minuten`, stunden = n => n === 1 ? '1 Stunde' : `${n} Stunden`;
  /** Fallen: nur sinnvolle Werte behalten */
  const fal = (...l) => l.filter(f => f && Number.isFinite(f[0]) && f[0] > 0);
  const KINDER = [['Mia', 'sie'], ['Ben', 'er'], ['Ali', 'er'], ['Lena', 'sie'], ['Noah', 'er'], ['Ida', 'sie'], ['Emil', 'er'], ['Sara', 'sie']];
  const gross = t => t[0].toUpperCase() + t.slice(1);

  // ---------- Bilder ----------
  const geld = (...list) => ({ k: 'geld', list }), reihe = (...rows) => ({ k: 'reihe', rows }), model = (total, ...parts) => ({ k: 'model', total, parts });
  const uhr = (h, m, digital) => ({ k: 'uhr', h, m, ...(digital ? { digital: true } : {}) });
  /** mehrere Uhren: [Stunde, Minute, Beschriftung, digital] */
  const uhren = (...list) => ({ k: 'uhr', list: list.map(([h, m, cap, digital]) => ({ h, m, ...(cap ? { cap } : {}), ...(digital ? { digital: true } : {}) })) });
  const lineal = (von, bis, max) => ({ k: 'lineal', von, bis, max, mm: true });
  const becher = (ml, max, schritt, fein) => ({ k: 'becher', ml, max, schritt, ...(fein ? { fein } : {}) });
  const waage = (links, rechts, neig = 0) => ({ k: 'waage', links, rechts, neig });
  /** Zahlenstrahl: teile gleich große Schritte, zeige: beschriftete Striche als Nummer oder [Nummer, Text], marken: [[Nummer, Text]] über dem Strahl */
  const strahl = (von, bis, teile, zeige, marken) => ({ k: 'strahl', von, bis, teile, zeige, ...(marken ? { marken } : {}) });
  /** Rechenstrich mit eigenen Beschriftungen (Geld, Uhrzeiten): punkte an den Strichen, bogen über den Sprüngen, breit: Verhältnis der Sprungweiten */
  const sprung = (punkte, bogen, breit) => ({ k: 'sprung', von: 0, spruenge: breit || bogen.map(() => 1), punkte, bogen });
  /** Einheiten ausgeschrieben: So stimmt der Satz auch beim Vorlesen, wenn keine Zahl davorsteht */
  const NAME = { ct: 'Cent', m: 'Meter', cm: 'Zentimeter', mm: 'Millimeter', km: 'Kilometer', kg: 'Kilogramm', g: 'Gramm', l: 'Liter', ml: 'Milliliter', t: 'Tonnen', min: 'Minuten', h: 'Stunden' };
  /** Münzen und Scheine für einen Betrag in Cent, möglichst wenige Stücke */
  const stuecke = c => { const o = []; for (const v of [10000, 5000, 2000, 1000, 500, 200, 100, 50, 20, 10, 5, 2, 1]) while (c >= v) { o.push(v); c -= v; } return o; };
  /** Streifen aus n gleichen Teilen, bei vielen Teilen abgekürzt */
  const teile = (total, teil, n) => model(total, ...(n <= 5 ? Array(n).fill(teil) : [teil, teil, '…', teil]));

  // =====================================================================================================
  // Klasse 3: Geld mit Komma
  // =====================================================================================================
  Fertig('groessen3.komma', {
    merk: 'Das Komma trennt Euro und Cent. Die Cent haben zwei Plätze: 3,05 € sind 3 € und 5 ct.',
    clip: [
      ['Auf dem Preisschild steht 3,50 €. Was heißt das?', big('3,50 €')],
      ['Leg es mit Geld: Du brauchst 3 Euro und 50 Cent.', geld(200, 100, 50)],
      ['Das Komma trennt. Links stehen die Euro, rechts die Cent.', tab(['Euro', 'Cent'], ['3', '50'])],
      ['Cent gibt es bis 99. Darum haben sie immer zwei Plätze. Was heißt dann 3,05 €?', big('3,05 €'), { frage: ['3 € und 5 ct', '3 € und 50 ct'], ok: 0 }],
      ['3 Euro und 5 Cent. Die Null hält den vorderen Platz frei.', geld(200, 100, 5)],
      ['Ohne ganzen Euro steht vorn eine Null: 85 ct sind 0,85 €.', big(['85 ct', '= 0,85 €'])],
      ['So passen Euro und Cent in eine einzige Zahl.', tab(['Euro', 'Cent'], ['3', '50'], ['3', '05'], ['0', '85'])]
    ],
    zeig: [
      ['Im Sparschwein sind 4 Euro und 8 Cent. Wir schreiben das mit Komma.', geld(200, 200, 5, 2, 1)],
      ['Vor das Komma kommen die Euro: 4.', big('[4],▢▢ €')],
      ['Hinter das Komma kommen die Cent. Sie haben immer zwei Plätze.', big('4,[▢▢] €')],
      ['8 Cent füllen nur einen Platz. Davor setzt du eine Null: 08.', big('4,[08] €')],
      ['Fertig: 4,08 €. Ohne die Null stünde da 4,8 €. Das heißt 4,80 €, also 80 Cent.', big(['4,08 €', 'nicht 4,8 €'])]
    ],
    anders: [
      ['Rechne alles in Cent um. 1 € sind 100 ct, also sind 4 € schon 400 ct.', big('4 € = 400 ct')],
      ['400 ct und 8 ct sind zusammen 408 ct.', big('400 ct + 8 ct = 408 ct')],
      ['Jetzt setzt du das Komma vor die letzten zwei Ziffern: 4,08 €.', big(['4[08] ct', '4,[08] €'])]
    ],
    gen: [
      // Betrag mit Komma → Cent
      (s, r) => {
        const art = s === 3 ? aus(r, ['null', 'rechner']) : s === 2 ? 'luecke' : 'voll', E = art === 'null' ? 0 : z(r, 1, 9);
        const C = art === 'voll' ? aus(r, [10 * z(r, 1, 9), z(r, 11, 99)]) : art === 'luecke' ? z(r, 1, 9) : art === 'rechner' ? 10 * z(r, 1, 9) : aus(r, [z(r, 1, 9), z(r, 11, 99)]), n = E * 100 + C;
        if (art === 'rechner') return zahl(`Der Taschenrechner zeigt ${E},${C / 10}. Gemeint sind Euro. Wie viele Cent sind das?`, n, 'ct', 'Der Rechner lässt die letzte Null weg. Die Cent haben aber zwei Plätze.', `${E},${C / 10} € sind ${eur(n)}. ${E} € sind ${E * 100} ct, dazu ${C} ct: ${n} ct.`, big(`${E},${C / 10}`), {
          fallen: fal([E * 100 + C / 10, 'stelle', `Hinter dem Komma gehören zwei Stellen. Die ${C / 10} steht vorn. Welche Ziffer fehlt dahinter?`], [E * 10 + C / 10, 'einheit', 'Ein Euro hat 100 ct, nicht 10 ct. Rechne die Euro noch einmal um.']),
          schritte: [['Der Rechner lässt die letzte Null weg. Wie viele Cent stehen hinter dem Komma?', C], [`Wie viele Cent sind ${E} €?`, E * 100], ['Wie viele Cent sind es zusammen?', n]]
        });
        return zahl(`Wie viele Cent sind ${eur(n)}?`, n, 'ct', E ? 'Das Komma trennt Euro und Cent. Wie viele Cent ist 1 € wert?' : 'Vor dem Komma stehen die Euro. Wie viele sind es hier?', E ? `${E} € sind ${E * 100} ct. Dazu ${C} ct: ${n} ct.` : `Vor dem Komma steht 0, es ist also kein ganzer Euro dabei. Hinter dem Komma steht ${zw(C)}, also ${C} ct.`, big(eur(n)), {
          fallen: fal(C < 10 && [E * 100 + C * 10, 'stelle', `Hinter dem Komma steht 0${C}, nicht ${C}0. Wie viele Cent sind das?`], E && C < 10 && [E * 10 + C, 'einheit', 'Ein Euro hat 100 ct, nicht 10 ct. Rechne die Euro noch einmal um.'],
            E && C >= 10 && [E + C, 'operation', 'Du hast Euro und Cent zusammengezählt. Rechne die Euro erst in Cent um.'], E && C >= 10 && [E * 1000 + C, 'einheit', '1 € sind 100 ct, nicht 1 000 ct.'], E && C % 10 === 0 && [E * 10 + C / 10, 'einheit', 'Ein Euro hat 100 ct, nicht 10 ct. Rechne die Euro noch einmal um.'],
            !E && C >= 10 && [C * 10, 'stelle', 'Das ist eine Null zu viel. Hinter dem Komma stehen genau die Cent.'], !E && [100 + C, 'ablesen', 'Vor dem Komma steht eine 0. Es ist kein ganzer Euro dabei.']),
          ...(E ? { schritte: [[`Wie viele Cent sind ${E} €?`, E * 100], ['Wie viele Cent stehen hinter dem Komma?', C], ['Wie viele Cent sind es zusammen?', n]] } : {})
        });
      },
      // Euro und Cent → Betrag mit Komma
      (s, r) => {
        const E = s === 3 && r() < .5 ? 0 : z(r, 1, 9), C = s === 1 ? z(r, 11, 99) : s === 2 ? aus(r, [z(r, 1, 9), z(r, 1, 9), 10 * z(r, 1, 9)]) : aus(r, [z(r, 1, 9), z(r, 11, 99)]), n = E * 100 + C, inCent = s > 1 && (!E || r() < .5);
        const fallen = fal(C < 10 && [E + C / 10, 'stelle', `${E},${C} € wären ${E} € und ${C}0 ct. Wie schreibst du nur ${C} ct hinter das Komma?`], !E && C >= 10 && [C / 10, 'stelle', `${C} ct sind weniger als 1 €. Vor dem Komma steht deshalb eine 0.`],
          [n, 'einheit', 'Das ist der Betrag in Cent. Gefragt sind Euro mit Komma.'], inCent && n >= 100 && [n / 10, 'stelle', 'Die Cent haben zwei Plätze. Das Komma gehört vor die letzten zwei Ziffern.']);
        const why = `${E ? `${E} €` : 'Kein ganzer Euro, also 0'} vor dem Komma, ${C} ct dahinter${C < 10 ? ' mit einer Null davor' : ''}: ${eur(n)}.`;
        return inCent ? zahl(`Wie viel Euro sind ${n} ct? Schreibe mit Komma.`, n / 100, '€', n < 100 ? 'Das ist weniger als 1 €. Was steht dann vor dem Komma?' : '100 ct sind 1 €. Das Komma kommt vor die letzten zwei Ziffern.', why, big(`${n} ct = ▢ €`), { fallen })
          : zahl(`Schreibe mit Komma: ${E} € und ${C} ct.`, n / 100, '€', 'Vor das Komma kommen die Euro, dahinter die Cent mit zwei Plätzen.', why, tab(['Euro', 'Cent'], [`${E}`, `${C}`]), { fallen });
      },
      // Münzen und Scheine lesen
      (s, r) => {
        const E = s === 3 ? aus(r, [7, 12, 15, 18, 21, 25]) : z(r, 1, 6), C = s === 1 ? aus(r, [10, 20, 30, 50, 60, 70, 80]) : s === 2 ? aus(r, [1, 2, 3, 5, 6, 7, 15, 35, 55]) : aus(r, [2, 5, 7, 8, 25, 65]), n = E * 100 + C;
        return zahl('Wie viel Geld liegt hier? Schreibe den Betrag in Euro mit Komma.', n / 100, '€', 'Zähle erst die ganzen Euro, dann die Cent. Die Cent haben hinter dem Komma zwei Plätze.', `Es sind ${E} € und ${C} ct. Mit Komma: ${eur(n)}.`, geld(...stuecke(n)), {
          fallen: fal(C < 10 && [E + C / 10, 'stelle', `${E},${C} € wären ${E} € und ${C}0 ct. Wie schreibst du nur ${C} ct hinter das Komma?`], [E, 'schritt', `Die ${C} ct fehlen noch. Sie stehen hinter dem Komma.`], [E + C, 'operation', 'Euro und Cent darfst du nicht zusammenzählen. Das Komma hält sie auseinander.']),
          schritte: [['Wie viele ganze Euro liegen da?', E], ['Wie viele Cent liegen da?', C], ['Wie heißt der Betrag in Euro mit Komma?', n / 100]]
        });
      }
    ]
  });

  // Preise sollen zum Ding passen: kleine Dinge bis 4,90 €, größere bis 8,95 €
  const PAARE = [['Ein Eis', 'ein Saft', 'Eis', 'Saft'], ['Ein Heft', 'ein Stift', 'Heft', 'Stift'], ['Eine Brezel', 'ein Kakao', 'Brezel', 'Kakao'], ['Eine Waffel', 'eine Limo', 'Waffel', 'Limo'], ['Ein Comic', 'ein Stickerheft', 'Comic', 'Stickerheft']];
  const PAARE3 = [['Ein Comic', 'ein Stickerheft', 'Comic', 'Stickerheft'], ['Ein Ball', 'ein Springseil', 'Ball', 'Springseil'], ['Ein Buch', 'ein Spiel', 'Buch', 'Spiel'], ['Eine Mütze', 'ein Schal', 'Mütze', 'Schal'], ['Ein Puzzle', 'ein Kartenspiel', 'Puzzle', 'Kartenspiel'], ['Ein Malkasten', 'ein Zeichenblock', 'Malkasten', 'Zeichenblock']];
  Fertig('groessen3.geldrechnen', {
    merk: 'Rechne Euro und Cent getrennt. Ab 100 ct wird getauscht: Aus 100 ct wird 1 €.',
    clip: [
      ['Eis für 2 Euro 70, Saft für einen Euro 50. Reichen 4 €?', tab(['Eis', '2,70 €'], ['Saft', '1,50 €'])],
      ['Rechne erst die Euro: 2 € + 1 € = 3 €.', big(['[2],70 €', '+ [1],50 €'])],
      ['Dann die Cent: 70 ct + 50 ct = 120 ct.', big(['2,[70] €', '+ 1,[50] €'])],
      ['120 ct sind mehr als 1 €. Wie viel ist das genau?', geld(50, 50, 20), { frage: ['1 € und 20 ct', '12 €'], ok: 0 }],
      ['100 ct sind genauso viel wert wie 1 €. Darum tauschst du. Es bleiben 20 ct.', geld(100, 20)],
      ['Zusammen: 3 € + 1 € + 20 ct = 4 Euro 20. Die 4 € reichen nicht.', big(['2,70 € + 1,50 €', '= 4,20 €'])]
    ],
    zeig: [
      ['Ein Buch kostet 6,40 €. Du zahlst mit einem 10-€-Schein. Wie viel bekommst du zurück?', geld(1000)],
      ['Zähl weiter bis zum nächsten vollen Euro: Von 6,40 € bis 7 € fehlen 60 ct.', sprung(['6,40 €', '7 €'], ['+ 60 ct'])],
      ['Von 7 € bis 10 € fehlen noch 3 €. Das ist der zweite Sprung.', sprung(['6,40 €', '7 €', '10 €'], ['+ 60 ct', '+ 3 €'], [1, 3])],
      ['Du bekommst 3 € und 60 ct zurück. Das sind 3,60 €.', geld(200, 100, 50, 10)],
      ['Probe: 6,40 € + 3,60 € = 10 €. Es stimmt.', big('6,40 € + 3,60 € = 10 €')]
    ],
    anders: [
      ['Du kannst auch alles in Cent rechnen. 6,40 € sind 640 ct, 10 € sind 1 000 ct.', tab(['6,40 €', '640 ct'], ['10 €', '1 000 ct'])],
      ['1 000 − 640 = 360. Das rechnest du wie immer.', big('1 000 − 640 = 360')],
      ['360 ct schreibst du wieder mit Komma: 3,60 €.', big(['360 ct', '= 3,60 €'])]
    ],
    gen: [
      // zwei Preise zusammenzählen
      (s, r) => {
        const [A, B, a0, b0] = aus(r, s === 3 ? PAARE3 : PAARE), E1 = z(r, 1, s === 3 ? 8 : 4), E2 = z(r, 1, s === 3 ? 8 : 4);
        const C1 = s === 1 ? 10 * z(r, 1, 5) : s === 2 ? 10 * z(r, 5, 9) : 5 * z(r, 7, 19), C2 = s === 1 ? 10 * z(r, 1, (90 - C1) / 10) : s === 2 ? 10 * z(r, Math.max(2, (110 - C1) / 10), 9) : 5 * z(r, (100 - C1) / 5 + 1, 19);
        const a = E1 * 100 + C1, b = E2 * 100 + C2, t = a + b, E = E1 + E2, C = C1 + C2, tausch = C >= 100;
        return zahl(`${A} kostet ${eur(a)}, ${B} ${eur(b)}. Wie viel kostet beides zusammen?`, t / 100, '€', tausch ? 'Rechne Euro und Cent getrennt. Was machst du, wenn es mehr als 100 ct werden?' : 'Rechne erst die Euro zusammen, dann die Cent.',
          `${E1} € + ${E2} € = ${E} €. ${C1} ct + ${C2} ct = ${C} ct${tausch ? `, das sind 1 € und ${C - 100} ct` : ''}. Zusammen ${eur(t)}.`, tab([a0, eur(a)], [b0, eur(b)]), {
            fallen: fal(tausch && [(E * 100 + C - 100) / 100, 'schritt', `${C1} ct + ${C2} ct sind ${C} ct. Aus 100 ct wird 1 €. Der fehlt noch bei den Euro.`], tausch && [E + C / 1000, 'stelle', 'Hinter dem Komma ist nur Platz für zwei Ziffern. Aus 100 ct wird 1 €.'],
              !tausch && [E, 'schritt', `Die Cent fehlen noch: ${C1} ct + ${C2} ct.`], !tausch && [(t + 100) / 100, 'rechnen', `${C1} ct + ${C2} ct sind nur ${C} ct. Das ist noch kein ganzer Euro.`]),
            schritte: [['Wie viele Euro sind es ohne die Cent?', E], ['Wie viele Cent kommen zusammen?', C], ['Wie viel Euro kostet beides zusammen?', t / 100]]
          });
      },
      // Rückgeld durch Ergänzen
      (s, r) => {
        const P = s === 1 ? aus(r, [5, 10]) : s === 2 ? aus(r, [10, 20]) : aus(r, [20, 50]);
        const E = z(r, 1, Math.min(P - 2, s === 3 ? 38 : 17)), C = s === 1 ? 10 * z(r, 1, 9) : s === 2 ? 5 * z(r, 1, 19) : z(r, 1, 99), p = E * 100 + C, back = P * 100 - p;
        const ding = aus(r, E < 5 ? ['ein Heft', 'ein Eis', 'einen Kakao', 'ein Kartenspiel', 'einen Comic'] : E < 20 ? ['ein Buch', 'einen Ball', 'ein Spiel', 'eine Mütze', 'einen Zirkel'] : ['ein Spiel', 'einen Rucksack', 'einen Fußball']);
        return zahl(`Du kaufst ${ding} für ${eur(p)} und zahlst mit ${P} €. Wie viel Geld bekommst du zurück?`, back / 100, '€', `Zähle weiter: erst bis ${E + 1} €, dann bis ${P} €.`,
          `Von ${eur(p)} bis ${E + 1} € fehlen ${100 - C} ct. Von ${E + 1} € bis ${P} € ${P - E - 1 === 1 ? 'fehlt 1 €' : `fehlen ${P - E - 1} €`}. Du bekommst ${eur(back)} zurück.`, sprung([eur(p), `${E + 1} €`, `${P} €`], ['+ ? ct', '+ ? €'], [1, 2]), {
            fallen: fal([(back + 100) / 100, 'schritt', `Das ist 1 € zu viel. Ein Teil des Geldes steckt schon im Sprung von ${eur(p)} bis ${E + 1} €.`], [((P - E) * 100 + C) / 100, 'rechnen', `Die ${C} ct hast du stehen lassen. Von ${eur(p)} bis ${E + 1} € fehlen aber ${100 - C} ct.`], [p / 100, 'ablesen', 'Das ist der Preis. Gefragt ist das Rückgeld.']),
            schritte: [[`Wie viele Cent fehlen von ${eur(p)} bis ${E + 1} €?`, 100 - C], [`Wie viele Euro fehlen von ${E + 1} € bis ${P} €?`, P - E - 1], ['Wie viel Euro bekommst du zurück?', back / 100]]
          });
      },
      // mehrere gleiche Dinge
      (s, r) => {
        const viele = aus(r, s === 1 ? ['Brötchen', 'Äpfel', 'Bleistifte', 'Brezeln', 'Radiergummis', 'Sticker'] : ['Kugeln Eis', 'Hefte', 'Waffeln', 'Stickerhefte', 'Becher Kakao', 'Stifte']), n = s === 1 ? z(r, 2, 4) : s === 2 ? z(r, 2, 4) : z(r, 3, 5);
        const p = s === 1 ? 10 * z(r, 2, 9) : s === 2 ? 100 * z(r, 1, 2) + 10 * z(r, 1, 5) : 100 * z(r, 1, n === 3 ? 2 : 1) + aus(r, [15, 25, 35, 45, 55, 75, 95]), t = n * p, E = Math.floor(p / 100), C = p % 100;
        return zahl(`${n} ${viele} kosten je ${eur(p)}. Wie viel kosten sie zusammen?`, t / 100, '€', 'Rechne in Cent. Am Ende setzt du das Komma vor die letzten zwei Ziffern.', `${eur(p)} sind ${p} ct. ${n} · ${p} ct = ${tsd(t)} ct. Das sind ${eur(t)}.`, teile('?', eur(p), n), {
          fallen: fal([t, 'einheit', 'Das ist der Betrag in Cent. Gefragt sind Euro mit Komma.'], [t / 10, 'stelle', `Rechne ${n} · ${p} ct noch einmal. Das Komma gehört vor die letzten zwei Ziffern.`], E && n * C >= 100 && [(n * E * 100 + n * C % 100) / 100, 'schritt', `${n} · ${C} ct sind ${n * C} ct. Daraus werden ganze Euro, die noch fehlen.`], [(p + n * 100) / 100, 'operation', `Der Preis ${eur(p)} kommt ${n}-mal vor. Das ist eine Mal-Aufgabe.`], [p / 100, 'ablesen', `Das ist der Preis für ein einziges Stück. Gefragt sind ${n}.`]),
          schritte: [[`${eur(p)} sind ${p} ct. Wie viel ist ${n} · ${p}?`, t], ['Wie viel Euro sind das?', t / 100]]
        });
      }
    ]
  });

  // =====================================================================================================
  // Klasse 3: Längen und Gewichte
  // =====================================================================================================
  Fertig('groessen3.mm', {
    merk: '1 cm sind 10 mm. Zwischen zwei Zentimeterstrichen liegen 10 kleine Millimeterschritte.',
    clip: [
      ['Eine Ameise ist kürzer als 1 cm. Wie misst man sie?', lineal(0, .6, 4)],
      ['Schau aufs Lineal: Von der 0 bis zur 1 ist es 1 cm. Dazwischen sind kleine Striche.', lineal(0, 1, 4)],
      ['Jeder kleine Schritt ist 1 Millimeter. 10 davon sind 1 cm.', big('1 cm = 10 mm')],
      ['Die Ameise reicht bis zum sechsten kleinen Strich. Sie ist 6 mm lang.', lineal(0, .6, 4)],
      ['Der Käfer reicht 4 kleine Striche über die 2 hinaus. Wie lang ist er?', lineal(0, 2.4, 4), { frage: ['24 mm', '6 mm'], ok: 0 }],
      ['2 cm sind 20 mm. Dazu 4 mm: Das sind 24 mm.', big(['2 cm 4 mm', '= 20 mm + 4 mm', '= 24 mm'])]
    ],
    zeig: [
      ['Wie lang ist der Stift? Er beginnt genau bei der 0.', lineal(0, 7.3, 9)],
      ['Lies erst die ganzen Zentimeter ab: Der Stift reicht über die 7 hinaus.', lineal(0, 7, 9)],
      ['Zähle dann die kleinen Striche hinter der 7: Es sind 3. Das sind 3 mm.', lineal(7, 7.3, 9)],
      ['Der Stift ist 7 cm 3 mm lang. In Millimetern: 70 mm + 3 mm = 73 mm.', big(['7 cm 3 mm', '= 73 mm'])]
    ],
    anders: [
      ['Denk an Zehner und Einer. 1 cm ist wie eine Zehnerstange aus 10 mm.', { k: 'dienes', z: 7, e: 3 }],
      ['7 cm sind 7 Zehner, 3 mm sind 3 Einer. Zusammen steht da die Zahl 73.', tab(['cm', 'mm'], ['7', '3'])],
      ['Umgekehrt geht es genauso: 58 mm sind 5 cm und 8 mm.', tab(['cm', 'mm'], ['5', '8'])]
    ],
    gen: [
      // am Lineal ablesen
      (s, r) => {
        const v = s === 3 ? z(r, 1, 3) : 0; let L = s === 1 ? z(r, 11, 58) : s === 2 ? z(r, 61, 88) : z(r, 15, 58); if (L % 10 === 0) L += z(r, 1, 9); // höchstens 10 cm Lineal: Sonst werden die Millimeterstriche auf dem Handy zu eng
        const end = v * 10 + L, c = Math.floor(L / 10), m = L % 10, max = Math.min(12, Math.ceil(end / 10) + 1), pic = lineal(v, end / 10, max);
        if (s === 3) return zahl('Der Streifen beginnt nicht bei 0. Wie viele Millimeter ist er lang?', L, 'mm', 'Lies ab, wo der Streifen anfängt und wo er aufhört.', `Er reicht von ${v * 10} mm bis ${end} mm. ${end} − ${v * 10} = ${L}. Er ist ${L} mm lang.`, pic, {
          fallen: fal([end, 'ablesen', `Das ist die Stelle, an der der Streifen endet. Er beginnt aber erst bei ${v} cm.`], [end - v, 'einheit', `Der Anfang liegt bei ${v} cm. Das sind ${v * 10} mm.`], [Math.floor(end / 10) - v, 'einheit', 'Das sind nur die ganzen Zentimeter. Gefragt sind Millimeter.']),
          schritte: [['Bei wie vielen Millimetern endet der Streifen?', end], [`Er beginnt bei ${v * 10} mm. Wie viele Millimeter ist er lang?`, L]]
        });
        return zahl('Wie viele Millimeter ist der Streifen lang?', L, 'mm', 'Lies erst die ganzen Zentimeter ab. Zähle dann die kleinen Striche dahinter.', `Der Streifen reicht ${m === 1 ? '1 kleinen Strich' : `${m} kleine Striche`} über die ${c} hinaus. ${c} cm sind ${c * 10} mm, dazu ${m} mm: ${L} mm.`, pic, {
          fallen: fal([c + m, 'einheit', `Rechne erst die Zentimeter in Millimeter um. Erst dann ${m === 1 ? 'kommt 1 mm' : `kommen die ${m} mm`} dazu.`], [c * 100 + m, 'einheit', '1 cm hat 10 mm, nicht 100 mm.'], [c * 10, 'schritt', `Hinter der ${c} geht der Streifen noch weiter. Zähle dort die kleinen Striche.`], [c, 'einheit', 'Das sind nur die ganzen Zentimeter. Gefragt sind Millimeter.']),
          schritte: [['Wie viele ganze Zentimeter sind es?', c], [`Wie viele Millimeter sind ${c} cm?`, c * 10], ['Zähle die kleinen Striche dazu. Wie viele Millimeter sind es?', L]]
        });
      },
      // umrechnen
      (s, r) => {
        const c = s === 3 ? z(r, 10, 25) : z(r, 2, 9), m = z(r, 1, 9), n = c * 10 + m, art = s === 1 ? aus(r, ['cm', 'hin']) : s === 2 ? aus(r, ['rest', 'ganze']) : aus(r, ['hin', 'rest', 'ganze']);
        if (art === 'cm') return zahl(`Wie viele Millimeter sind ${c} cm?`, c * 10, 'mm', 'Wie viele Millimeter passen in 1 cm?', `1 cm sind 10 mm. ${c} cm sind ${c} · 10 mm = ${c * 10} mm.`, big(`${c} cm = ▢ mm`), { fallen: fal([c * 100, 'einheit', '1 cm hat 10 mm, nicht 100 mm.'], [c + 10, 'operation', `In jedem der ${c} cm stecken 10 mm. Das ist eine Mal-Aufgabe.`], [c, 'einheit', 'Millimeter sind kleiner als Zentimeter. Es müssen also mehr werden.']) });
        if (art === 'hin') return zahl(`Wie viele Millimeter sind ${c} cm ${m} mm?`, n, 'mm', 'Rechne erst die Zentimeter in Millimeter um.', `${c} cm sind ${c * 10} mm. Dazu ${m} mm: ${n} mm.`, big(`${c} cm ${m} mm = ▢ mm`), {
          fallen: fal([c + m, 'einheit', `Rechne erst die Zentimeter in Millimeter um. Erst dann ${m === 1 ? 'kommt 1 mm' : `kommen die ${m} mm`} dazu.`], [c * 100 + m, 'einheit', '1 cm hat 10 mm, nicht 100 mm.'], [c * 10, 'schritt', m === 1 ? 'Das sind nur die Zentimeter. Der einzelne Millimeter kommt noch dazu.' : 'Das sind nur die Zentimeter. Die einzelnen Millimeter kommen noch dazu.']),
          schritte: [[`Wie viele Millimeter sind ${c} cm?`, c * 10], [`Dazu ${m === 1 ? 'kommt' : 'kommen'} ${m} mm. Wie viele sind es zusammen?`, n]]
        });
        if (art === 'rest') return zahl(`${n} mm sind ${c} cm und wie viele Millimeter?`, m, 'mm', `Wie viele Millimeter sind ${c} cm?`, `${c} cm sind ${c * 10} mm. Von ${n} mm bleiben ${n} − ${c * 10} = ${m} mm übrig.`, big(`${n} mm = ${c} cm ▢ mm`), { fallen: fal([c, 'begriff', 'Das sind die ganzen Zentimeter. Gefragt sind die Millimeter, die übrig bleiben.'], [n - c, 'einheit', `${c} cm sind ${c * 10} mm. Zieh ${c * 10} ab, nicht ${c}.`]) });
        return zahl(`Wie viele ganze Zentimeter stecken in ${n} mm?`, c, 'cm', 'Immer 10 mm sind 1 cm.', `${c} · 10 mm = ${c * 10} mm. In ${n} mm stecken ${c} ganze Zentimeter, ${m} mm bleiben übrig.`, big(`${n} mm = ▢ cm ${m} mm`), { fallen: fal([m, 'begriff', 'Das sind die Millimeter, die übrig bleiben. Gefragt sind die ganzen Zentimeter.'], [c + 1, 'rechnen', `${c + 1} cm wären schon ${(c + 1) * 10} mm. Das ist mehr als ${n} mm.`], [n, 'einheit', 'Zentimeter sind größer als Millimeter. Es müssen also weniger werden.']) });
      },
      // vergleichen
      (s, r) => {
        const A = s === 3 ? z(r, 101, 198) : z(r, 21, 98), B = Math.max(11, A + (s === 1 ? aus(r, [-12, -7, -4, 4, 7, 12]) : s === 2 ? aus(r, [-2, -1, 0, 1, 2]) : aus(r, [-10, -1, 0, 1, 10]))), c = Math.floor(A / 10), m = A % 10;
        const a = m ? `${c} cm ${m} mm` : `${c} cm`, b = `${B} mm`, gleich = 'Beide sind gleich lang', satz = `Rechne ${a} erst in Millimeter um. Vergleiche dann mit ${B} mm.`;
        return wahl(r, `Was ist länger: ${a} oder ${b}?`, A > B ? a : A < B ? b : gleich, [[a, 'einheit', satz], [b, 'einheit', satz], [gleich, 'einheit', satz]], 'Rechne beide Längen in Millimeter um. Dann kannst du vergleichen.', `${c} cm sind ${c * 10} mm${m ? `, dazu ${m} mm: ${A} mm` : ''}. ${A > B ? `${A} mm sind mehr als ${B} mm.` : A < B ? `${B} mm sind mehr als ${A} mm.` : 'Beide Längen sind gleich.'}`, big([a, b]));
      }
    ]
  });

  const WEG = ['zum Schwimmbad', 'zur Schule', 'zum Sportplatz', 'zur Oma', 'zum Spielplatz', 'zum Bahnhof'];
  /** Ergänzen bis 1 000: Fallen und Zwischenfragen (einheit: m oder g) */
  const bisTausend = (X, e) => { const rest = 1000 - X, h = Math.ceil(X / 100) * 100; return {
    fallen: fal(rest + 100 < 1000 && [rest + 100, 'rechnen', `Prüfe: ${X} + ${tsd(rest + 100)} ist mehr als 1 000.${X % 100 && h < 1000 ? ` Geh erst bis ${h}, dann weiter.` : ''}`], X % 10 === 0 && X % 100 > 0 && [rest + 10, 'rechnen', `Prüfe: ${X} + ${rest + 10} ist mehr als 1 000.`], X !== rest && [X, 'ablesen', 'Das ist der Teil, der schon da ist. Gefragt ist, was noch fehlt.']),
    ...(X % 100 && h < 1000 ? { schritte: [[`Wie viel fehlt von ${X} ${e} bis ${h} ${e}?`, h - X], [`Wie viel fehlt von ${h} ${e} bis 1 000 ${e}?`, 1000 - h], [`Wie viele ${NAME[e]} fehlen zusammen?`, rest]] } : {})
  }; };
  Fertig('groessen3.km', {
    merk: 'Für weite Wege: 1 km sind 1 000 m. Dafür brauchst du zu Fuß etwa 15 Minuten.',
    clip: [
      ['Wie weit ist dein Schulweg? Ein Lineal reicht da nicht.', strahl(0, 1000, 10, [], [[0, 'Zuhause'], [10, 'Schule']])],
      ['Ein großer Schritt ist etwa einen Meter lang.', big(['1 großer Schritt', 'etwa 1 m'])],
      ['1 000 Schritte sind 1 000 Meter. Kilo heißt tausend: Das ist 1 Kilometer.', big('1 000 m = 1 km')],
      ['Eine Runde um den Park ist 500 m lang. Wie viele Runden sind 1 km?', big(['1 Runde = 500 m', '▢ Runden = 1 km']), { frage: ['2 Runden', '5 Runden'], ok: 0 }],
      ['500 m + 500 m = 1 000 m. Also 2 Runden. 500 m sind ein halber Kilometer.', model('1 km', '500 m', '500 m')],
      ['Ein Kilometer zu Fuß dauert etwa 15 Minuten.', uhren([8, 0, 'los'], [8, 15, '1 km'])]
    ],
    zeig: [
      ['Der Weg zur Oma ist 1 km lang. Nach 650 m machst du Pause. Wie weit ist es noch?', strahl(0, 1000, 10, [[0, '0 m'], [10, '1 km']], [[6.5, 'Pause'], [10, 'Oma']])],
      ['Rechne erst um: 1 km sind 1 000 m. Jetzt haben beide Längen dieselbe Einheit.', big('1 km = 1 000 m')],
      ['Ergänze von 650 bis 1 000: erst 50 bis 700, dann 300 bis 1 000.', { k: 'sprung', von: 650, spruenge: [50, 300] }],
      ['50 m + 300 m = 350 m. Es sind noch 350 m bis zur Oma.', model('1 000 m', '650 m', '350 m')]
    ],
    anders: [
      ['Kilometer sind die Tausender der Meter. Schreib 650 m in eine Stellentafel.', tab(['', 'km', '100 m', '10 m', '1 m'], ['', '', '6', '5', '0'])],
      ['Die 650 m füllen nur die drei Plätze rechts. Der Platz für die Kilometer ist noch leer.', tab(['', 'km', '100 m', '10 m', '1 m'], ['', '', '6', '5', '0'], ['+', '', '3', '5', '0'])],
      ['Mit 350 m mehr ist der Kilometer voll. Die 1 rückt nach vorn auf den Platz der Kilometer.', tab(['', 'km', '100 m', '10 m', '1 m'], ['', '', '6', '5', '0'], ['+', '', '3', '5', '0'], ['=', '1', '0', '0', '0'])]
    ],
    gen: [
      // ergänzen bis 1 km
      (s, r) => {
        const X = s === 1 ? 100 * z(r, 1, 9) : s === 2 ? 100 * z(r, 0, 9) + 50 : 10 * z(r, 6, 98) + (r() < .3 ? 5 : 0), Y = X % 50 === 0 && s === 3 ? X + 10 : X, wo = aus(r, WEG);
        return zahl(`Der Weg ${wo} ist 1 km lang. ${Y} m bist du schon gegangen. Wie viele Meter fehlen noch?`, 1000 - Y, 'm', 'Wie viele Meter hat 1 km? Ergänze bis dorthin.', `1 km sind 1 000 m. Von ${Y} m bis 1 000 m fehlen ${1000 - Y} m.`, strahl(0, 1000, 10, [[0, '0 m'], [5, '500 m'], [10, '1 km']], [[Y / 100, 'du']]), bisTausend(Y, 'm'));
      },
      // vergleichen
      (s, r) => {
        const halb = r() < .4, L = halb ? 500 : 1000, l = halb ? 'ein halber Kilometer' : '1 km', a = s === 3 ? 100 * z(r, 2, halb ? 3 : 5) : 0, X = (s === 1 ? aus(r, halb ? [100, 250, 400, 600, 900] : [100, 500, 800, 990, 1200]) : s === 2 ? L + aus(r, [-50, -10, -1, 0, 10, 50]) : L + aus(r, [-100, -50, 0, 50, 100])), b = X - a;
        const re = a ? `${a} m + ${b} m` : `${tsd(X)} m`, gleich = 'Beide sind gleich weit', satz = `Rechne erst in Meter um: Wie viele Meter ${halb ? 'ist' : 'sind'} ${l}? Vergleiche dann mit ${a ? `${a} m + ${b} m` : `${tsd(X)} m`}.`;
        return wahl(r, `Welcher Weg ist weiter: ${l} oder ${re}?`, X < L ? l : X > L ? re : gleich, [[l, 'einheit', satz], [re, 'einheit', satz], [gleich, 'einheit', satz]], 'Rechne alles in Meter um. Wie viele Meter hat 1 km?', `${gross(l)} ${halb ? 'ist' : 'sind'} ${tsd(L)} m. ${a ? `${a} m + ${b} m = ${tsd(X)} m. ` : ''}${X < L ? `${tsd(X)} m sind weniger.` : X > L ? `${tsd(X)} m sind mehr.` : 'Das ist genau gleich weit.'}`, big([l, re]));
      },
      // Runden laufen
      (s, r) => {
        const [name] = aus(r, KINDER), R = s === 2 ? aus(r, [50, 100, 200, 250, 500]) : aus(r, [100, 200, 250]), n = z(r, 2, s === 1 ? 1000 / R : 1000 / R - 1), weg = n * R;
        if (s === 1) return zahl(`Eine Runde um den Sportplatz ist ${R} m lang. ${name} läuft ${n} Runden. Wie viele Meter sind das?`, weg, 'm', 'Jede Runde ist gleich lang. Welche Rechenart passt?', `${n} · ${R} m = ${tsd(weg)} m.${weg === 1000 ? ' Das ist genau 1 km.' : ''}`, teile('?', `${R} m`, n), { fallen: fal([R + n, 'operation', `Die ${R} m kommen ${n}-mal vor. Das ist eine Mal-Aufgabe.`], [R, 'ablesen', `Das ist eine Runde. ${name} läuft ${n} Runden.`]) });
        if (s === 2) return zahl(`Eine Runde ist ${R} m lang. Wie viele Runden sind zusammen 1 km?`, 1000 / R, 'Runden', 'Wie viele Meter hat 1 km? Wie oft passt die Runde hinein?', `1 km sind 1 000 m. ${1000 / R} · ${R} m = 1 000 m. Es sind ${1000 / R} Runden.`, model('1 km', ...(R < 500 ? [`${R} m`, `${R} m`, '…'] : [`${R} m`, '…'])), {
          fallen: fa(1000 / R, 100 % R === 0 && [100 / R, 'einheit', '1 km sind 1 000 m, nicht 100 m.'], [1000 - R, 'operation', 'Gefragt ist, wie oft die Runde in 1 km passt. Das ist eine Geteilt-Aufgabe.'], [R, 'ablesen', `So lang ist eine Runde. Gefragt ist, wie viele Runden 1 km ergeben.`]),
          schritte: [['Wie viele Meter hat 1 km?', 1000], [`Wie oft passen ${R} m in 1 000 m?`, 1000 / R]]
        });
        return zahl(`${name} läuft ${n} Runden zu je ${R} m. Wie viele Meter fehlen noch bis 1 km?`, 1000 - weg, 'm', 'Rechne erst aus, wie weit die Runden zusammen sind.', `${n} · ${R} m = ${weg} m. Bis 1 000 m fehlen noch ${1000 - weg} m.`, model('1 km', ...(n <= 4 ? Array(n).fill(`${R} m`) : [`${R} m`, `${R} m`, '…', `${R} m`]), '?'), {
          fallen: fa(1000 - weg, [weg, 'schritt', 'Das ist der Weg, der schon geschafft ist. Gefragt ist, was bis 1 km noch fehlt.'], [1000 - R, 'ablesen', `Es sind ${n} Runden, nicht eine.`]),
          schritte: [[`Wie viele Meter sind ${n} Runden?`, weg], ['Wie viele Meter fehlen bis 1 000 m?', 1000 - weg]]
        });
      }
    ]
  });

  const PACK = [['Eine Tafel Schokolade', 'Tafeln Schokolade', 100], ['Ein Stück Butter', 'Stücke Butter', 250], ['Eine Packung Nudeln', 'Packungen Nudeln', 500], ['Ein Becher Joghurt', 'Becher Joghurt', 200], ['Ein Brötchen', 'Brötchen', 50]];
  Fertig('groessen3.gewicht', {
    merk: '1 kg sind 1 000 g. Eine Tafel Schokolade wiegt 100 g, 1 Liter Milch etwa 1 kg.',
    clip: [
      ['Was ist schwerer: die Schokolade oder die Büroklammer?', waage('Schokolade', 'Klammer', -1)],
      ['Die Waage zeigt es. Die schwere Seite sinkt nach unten.', waage('Schokolade', 'Klammer', -1)],
      ['Wie schwer genau? Das misst man in Gramm. Die Büroklammer wiegt 1 g.', waage('Klammer', '1 g')],
      ['Die Tafel Schokolade wiegt 100 g. Wie viel wiegen 10 Tafeln?', waage('Schokolade', '100 g'), { frage: ['1 000 g', '110 g'], ok: 0 }],
      ['10 · 100 g = 1 000 g. Kilo heißt tausend: Das ist 1 Kilogramm.', big('1 000 g = 1 kg')],
      ['So viel wiegt auch eine Packung Zucker oder 1 Liter Milch.', waage('Milch', '1 kg')]
    ],
    zeig: [
      ['Für den Kuchen braucht Opa 1 kg Mehl. In der Tüte sind noch 400 g. Wie viel fehlt?', waage('400 g', '1 kg', 1)],
      ['1 kg sind 1 000 g. Erst mit derselben Einheit kannst du rechnen.', big('1 kg = 1 000 g')],
      ['Von 400 g bis 1 000 g fehlen 600 g.', model('1 000 g', '400 g', '600 g')],
      ['Mit 600 g mehr liegen links 1 000 g. Die Waage steht gerade.', waage('1 000 g', '1 kg')]
    ],
    anders: [
      ['Stell dir Gewichtssteine vor. Zwei Steine zu 500 g wiegen zusammen 1 kg.', model('1 kg', '500 g', '500 g')],
      ['Es liegen schon 400 g da. Bis zum ersten Stein fehlen 100 g.', sprung(['400 g', '500 g'], ['+ 100 g'])],
      ['Dann fehlt noch der zweite Stein: 500 g. Zusammen fehlen 600 g.', sprung(['400 g', '500 g', '1 kg'], ['+ 100 g', '+ 500 g'], [1, 3])]
    ],
    gen: [
      // ergänzen bis 1 kg
      (s, r) => {
        const X = s === 1 ? 100 * z(r, 1, 9) : s === 2 ? 100 * z(r, 0, 9) + 50 : 10 * z(r, 6, 98), Y = X % 50 === 0 && s === 3 ? X + 10 : X, was = aus(r, Y < 300 ? ['Mehl', 'Zucker', 'Nüsse', 'Reis'] : ['Mehl', 'Zucker', 'Äpfel', 'Nüsse', 'Kartoffeln', 'Reis']);
        return zahl(`Auf der Waage liegen ${Y} g ${was}. Wie viele Gramm fehlen bis 1 kg?`, 1000 - Y, 'g', 'Wie viele Gramm hat 1 kg? Ergänze bis dorthin.', `1 kg sind 1 000 g. Von ${Y} g bis 1 000 g fehlen ${1000 - Y} g.`, waage(`${Y} g`, '1 kg', 1), bisTausend(Y, 'g'));
      },
      // vergleichen
      (s, r) => {
        const halb = r() < .4, L = halb ? 500 : 1000, l = halb ? 'ein halbes Kilogramm' : '1 kg', a = s === 3 ? 100 * z(r, 2, halb ? 3 : 5) : 0, X = (s === 1 ? aus(r, halb ? [100, 250, 400, 600, 900] : [100, 500, 800, 990, 1200]) : s === 2 ? L + aus(r, [-50, -10, -1, 0, 10, 50]) : L + aus(r, [-100, -50, 0, 50, 100])), b = X - a;
        const re = a ? `${a} g + ${b} g` : `${tsd(X)} g`, gleich = 'Beide sind gleich schwer', satz = `Rechne erst in Gramm um: Wie viele Gramm ${halb ? 'ist' : 'sind'} ${l}? Vergleiche dann mit ${a ? `${a} g + ${b} g` : `${tsd(X)} g`}.`;
        return wahl(r, `Was ist schwerer: ${l} oder ${re}?`, X < L ? l : X > L ? re : gleich, [[l, 'einheit', satz], [re, 'einheit', satz], [gleich, 'einheit', satz]], 'Rechne alles in Gramm um. Wie viele Gramm hat 1 kg?', `${gross(l)} ${halb ? 'ist' : 'sind'} ${tsd(L)} g. ${a ? `${a} g + ${b} g = ${tsd(X)} g. ` : ''}${X < L ? `${tsd(X)} g sind weniger.` : X > L ? `${tsd(X)} g sind mehr.` : 'Das ist genau gleich schwer.'}`, big([l, re]));
      },
      // Packungen
      (s, r) => {
        const [ein, viele, g] = aus(r, s === 3 ? PACK.filter(p => p[2] <= 250) : PACK), n = z(r, 2, s === 1 ? Math.min(10, 1000 / g) : Math.min(9, 1000 / g - 1)), t = n * g;
        if (s === 1) return zahl(`${ein} wiegt ${g} g. Wie viel wiegen ${n} ${viele}?`, t, 'g', 'Jedes Stück wiegt gleich viel. Welche Rechenart passt?', `${n} · ${g} g = ${tsd(t)} g.${t === 1000 ? ' Das ist genau 1 kg.' : ''}`, teile('?', `${g} g`, n), { fallen: fal([g + n, 'operation', `Die ${g} g kommen ${n}-mal vor. Das ist eine Mal-Aufgabe.`], [g, 'ablesen', `So viel wiegt ein Stück. Gefragt sind ${n}.`], [t * 10, 'stelle', `Prüfe noch einmal: ${n} · ${g}.`]) });
        if (s === 2) return zahl(`${ein} wiegt ${g} g. Wie viele ${viele} wiegen zusammen 1 kg?`, 1000 / g, 'Stück', 'Wie viele Gramm hat 1 kg? Wie oft passen die Gramm von einem Stück hinein?', `1 kg sind 1 000 g. ${1000 / g} · ${g} g = 1 000 g. Es sind ${1000 / g} ${viele}.`, model('1 kg', ...(g < 500 ? [`${g} g`, `${g} g`, '…'] : [`${g} g`, '…'])), {
          fallen: fa(1000 / g, 100 % g === 0 && [100 / g, 'einheit', '1 kg sind 1 000 g, nicht 100 g.'], [1000 - g, 'operation', 'Gefragt ist, wie oft das Gewicht in 1 kg passt. Das ist eine Geteilt-Aufgabe.'], [1000 / g * 10, 'stelle', `Prüfe: So viele Stücke zu je ${g} g wären viel mehr als 1 000 g.`]),
          schritte: [['Wie viele Gramm hat 1 kg?', 1000], [`Wie oft passen ${g} g in 1 000 g?`, 1000 / g]]
        });
        return zahl(`Im Korb liegen ${n} ${viele} zu je ${g} g. Wie viele Gramm fehlen bis 1 kg?`, 1000 - t, 'g', 'Rechne erst aus, wie viel alles im Korb zusammen wiegt.', `${n} · ${g} g = ${t} g. Bis 1 000 g fehlen noch ${1000 - t} g.`, waage(`${n} · ${g} g`, '1 kg', 1), {
          fallen: fa(1000 - t, [t, 'schritt', 'So viel liegt im Korb. Gefragt ist, was bis 1 kg noch fehlt.'], [1000 - g, 'ablesen', `Im Korb liegen ${n} Stück, nicht eins.`]),
          schritte: [[`Wie viel wiegen ${n} ${viele} zusammen?`, t], ['Wie viele Gramm fehlen bis 1 000 g?', 1000 - t]]
        });
      }
    ]
  });

  const LANG = 'Vergleiche mit etwas, das du kennst: Eine Tür ist 2 m hoch, ein Fingernagel 1 cm breit.', SCHWER = 'Vergleiche mit etwas, das du kennst: Schokolade wiegt 100 g, 1 Liter Milch etwa 1 kg.', DAUER = 'Vergleiche mit etwas, das du kennst: Eine Schulstunde dauert 45 Minuten.';
  // [Stufe, Frage, richtig, [falsch, Satz], [falsch, Satz], Tipp, Erklärung]
  const PASST = [
    [1, 'Wie hoch ist eine Zimmertür?', '2 m', ['2 cm', '2 cm sind so breit wie 2 Fingernägel. Eine Tür ist viel höher.'], ['2 km', 'Für 2 km gehst du eine halbe Stunde zu Fuß. So hoch ist keine Tür.'], 'Passt ein Erwachsener hindurch? Wie groß ist der etwa?', 'Ein Erwachsener passt gerade hindurch. Eine Tür ist etwa 2 m hoch.'],
    [1, 'Wie lang ist ein Bleistift?', '17 cm', ['17 mm', '17 mm sind nicht einmal 2 cm. So kurz ist nur ein Stummel.'], ['17 m', '17 m sind so hoch wie 8 Türen übereinander.'], LANG, 'Ein Bleistift ist etwas länger als deine Hand: etwa 17 cm.'],
    [1, 'Wie lang ist ein Fußballfeld?', '100 m', ['100 cm', '100 cm sind nur 1 m. Das ist ein einziger großer Schritt.'], ['100 km', '100 km fährt ein Auto in etwa einer Stunde. So lang ist kein Spielfeld.'], LANG, 'Ein Fußballfeld ist etwa 100 große Schritte lang: 100 m.'],
    [1, 'Wie lang ist eine Ameise?', '5 mm', ['5 cm', '5 cm sind so lang wie dein kleiner Finger. So groß ist keine Ameise.'], ['5 m', '5 m sind 5 große Schritte. So groß ist kein Tier im Garten.'], LANG, 'Eine Ameise ist kürzer als dein Fingernagel breit ist: etwa 5 mm.'],
    [2, 'Wie hoch ist ein Tisch?', '75 cm', ['75 mm', '75 mm sind nicht einmal 8 cm. So hoch ist eine Tasse.'], ['75 m', '75 m sind so hoch wie ein Kirchturm.'], LANG, 'Ein Tisch reicht dir etwa bis zum Bauch: 75 cm.'],
    [2, 'Wie groß ist ein Erwachsener?', '175 cm', ['175 mm', '175 mm sind nicht einmal 18 cm. So lang ist ein Bleistift.'], ['175 m', '175 m sind höher als die meisten Türme.'], LANG, 'Ein Erwachsener ist etwas kleiner als eine Tür: etwa 175 cm.'],
    [2, 'Wie breit ist dein Daumennagel?', '1 cm', ['1 mm', '1 mm ist nur ein kleiner Strich auf dem Lineal.'], ['10 cm', '10 cm sind so breit wie deine ganze Hand.'], 'Leg den Daumen in Gedanken auf ein Lineal.', 'Ein Daumennagel ist etwa so breit wie der Abstand von 0 bis 1 auf dem Lineal: 1 cm.'],
    [2, 'Wie lang ist ein Auto?', '4 m', ['4 cm', '4 cm ist ein Spielzeugauto lang.'], ['40 m', '40 m sind 40 große Schritte. So lang sind 3 Busse hintereinander.'], LANG, 'Ein Auto ist etwa 4 große Schritte lang: 4 m.'],
    [3, 'Wie weit kommst du zu Fuß in 15 Minuten?', '1 km', ['100 m', '100 m schaffst du in 1 bis 2 Minuten.'], ['10 km', 'Für 10 km bist du über 2 Stunden unterwegs.'], 'Denk an deinen Schulweg.', 'Ein Kilometer zu Fuß dauert etwa 15 Minuten.'],
    [3, 'Wie hoch ist ein Haus mit 3 Stockwerken?', '10 m', ['3 m', '3 m ist gerade ein Stockwerk hoch.'], ['100 m', '100 m sind so lang wie ein Fußballfeld. So hoch sind nur Hochhäuser.'], 'Ein Stockwerk ist etwas höher als eine Tür.', 'Ein Stockwerk ist etwa 3 m hoch. 3 Stockwerke und das Dach sind etwa 10 m.'],
    [3, 'Wie lang ist ein Schulbus?', '12 m', ['2 m', '2 m ist eine Tür hoch. In den Bus passen aber viele Sitzreihen.'], ['120 m', '120 m sind länger als ein Fußballfeld.'], LANG, 'Ein Bus ist etwa so lang wie 3 Autos hintereinander: 12 m.'],
    [1, 'Wie viel wiegt eine Tafel Schokolade?', '100 g', ['1 g', '1 g wiegt eine Büroklammer. Schokolade ist schwerer.'], ['100 kg', '100 kg wiegt ein großer, schwerer Mann.'], 'Schau in Gedanken auf die Packung.', 'Auf der Packung steht es: Eine Tafel Schokolade wiegt 100 g.'],
    [1, 'Wie viel wiegt eine Büroklammer?', '1 g', ['100 g', '100 g wiegt eine ganze Tafel Schokolade.'], ['1 kg', '1 kg wiegt ein ganzer Liter Milch.'], SCHWER, 'Eine Büroklammer spürst du kaum in der Hand: Sie wiegt etwa 1 g.'],
    [1, 'Wie viel wiegt 1 Liter Milch?', '1 kg', ['10 g', '10 g wiegen 10 Büroklammern.'], ['100 kg', '100 kg könntest du nicht tragen.'], 'Hast du schon einmal eine volle Packung Milch getragen?', '1 Liter Milch wiegt etwa 1 kg. Das ist so viel wie 10 Tafeln Schokolade.'],
    [2, 'Wie viel wiegt ein Apfel?', '200 g', ['2 g', '2 g wiegen 2 Büroklammern.'], ['20 kg', '20 kg wiegt ein Hund.'], SCHWER, 'Ein Apfel wiegt etwa so viel wie 2 Tafeln Schokolade: 200 g.'],
    [2, 'Wie viel wiegt ein Kind mit 9 Jahren?', '30 kg', ['30 g', '30 g wiegen 30 Büroklammern.'], ['300 kg', '300 kg wiegt ein Pony.'], SCHWER, 'Ein Kind mit 9 Jahren wiegt etwa 30 kg. Das sind 30 Packungen Milch.'],
    [2, 'Wie viel wiegt eine Katze?', '4 kg', ['4 g', '4 g wiegen 4 Büroklammern.'], ['400 kg', '400 kg wiegt ein Pferd.'], SCHWER, 'Eine Katze wiegt etwa so viel wie 4 Packungen Milch: 4 kg.'],
    [3, 'Wie viel wiegt ein Fahrrad?', '12 kg', ['120 g', '120 g wiegt kaum mehr als eine Tafel Schokolade.'], ['120 kg', '120 kg könntest du nicht anheben.'], SCHWER, 'Ein Fahrrad kannst du gerade noch anheben. Es wiegt etwa 12 kg.'],
    [3, 'Wie viel wiegt ein Ei?', '60 g', ['6 g', '6 g wiegen 6 Büroklammern.'], ['600 g', '600 g wiegen 6 Tafeln Schokolade.'], SCHWER, 'Ein Ei wiegt etwas mehr als eine halbe Tafel Schokolade: etwa 60 g.'],
    [3, 'Wie viel wiegt ein voller Schulranzen?', '4 kg', ['400 g', '400 g wiegen nur 4 Tafeln Schokolade.'], ['40 kg', '40 kg ist mehr, als du selbst wiegst.'], SCHWER, 'Ein voller Ranzen wiegt etwa so viel wie 4 Packungen Milch: 4 kg.'],
    [1, 'Wie lange dauert eine Schulstunde?', '45 min', ['4 min', '4 Minuten sind kaum länger als Zähneputzen.'], ['45 h', '45 Stunden sind fast 2 ganze Tage.'], 'Denk an den Stundenplan.', 'Eine Schulstunde dauert 45 Minuten. Das ist weniger als eine volle Stunde.'],
    [2, 'Wie lange putzt du die Zähne?', '3 min', ['30 min', '30 Minuten sind eine halbe Stunde. So lang dauert eine Fernsehsendung.'], ['3 h', '3 Stunden dauern länger als zwei Schulstunden mit Pause.'], DAUER, 'Zähneputzen dauert etwa 3 Minuten.'],
    [2, 'Wie lange schläfst du in der Nacht?', '10 h', ['10 min', '10 Minuten sind nur eine kurze Pause.'], ['2 h', '2 Stunden sind nur so lang wie ein Kinofilm.'], DAUER, 'Kinder schlafen in der Nacht etwa 10 Stunden.'],
    [3, 'Wie lange dauert ein Fußballspiel der Profis ohne Pause?', '90 min', ['9 min', '9 Minuten sind kürzer als eine große Pause.'], ['9 h', '9 Stunden sind länger als ein ganzer Schultag.'], DAUER, 'Ein Fußballspiel hat zwei Hälften zu je 45 Minuten: 90 Minuten.'],
    [3, 'Wie lange dauern die Sommerferien?', '6 Wochen', ['6 Tage', '6 Tage sind nicht einmal eine ganze Woche.'], ['6 Monate', '6 Monate sind ein halbes Jahr.'], 'Denk an den Kalender.', 'Die Sommerferien dauern etwa 6 Wochen.']
  ];
  // [Stufe, Satz mit Lücke, richtig, [falsch, Satz], …, Erklärung]
  const EINHEIT = [
    [1, 'Die Ameise ist 5 ▢ lang.', 'mm', [['cm', '5 cm sind so lang wie dein kleiner Finger.'], ['m', '5 m sind 5 große Schritte.']], 'Eine Ameise ist winzig. Dazu passt die kleinste Einheit: 5 mm.'],
    [1, 'Die Tür ist 2 ▢ hoch.', 'm', [['cm', '2 cm sind so breit wie 2 Fingernägel.'], ['km', 'Für 2 km gehst du eine halbe Stunde zu Fuß.']], 'Eine Tür ist etwas höher als ein Erwachsener: 2 m.'],
    [1, 'Die Tafel Schokolade wiegt 100 ▢.', 'g', [['kg', '100 kg wiegt ein großer, schwerer Mann.']], 'Eine Tafel Schokolade wiegt 100 g. Erst 10 Tafeln wiegen 1 kg.'],
    [1, 'Der Hund wiegt 20 ▢.', 'kg', [['g', '20 g wiegt ein Brief.']], 'Ein Hund wiegt so viel wie 20 Packungen Milch: 20 kg.'],
    [2, 'Das Heft ist 30 ▢ lang.', 'cm', [['mm', '30 mm sind nur 3 cm. So lang ist ein Radiergummi.'], ['m', '30 m sind länger als 2 Busse hintereinander.']], 'Ein großes Heft ist so lang wie ein Lineal: 30 cm.'],
    [2, 'Bis zur Nachbarstadt sind es 8 ▢.', 'km', [['m', '8 m sind nur 8 große Schritte.'], ['cm', '8 cm sind so breit wie deine Hand.']], 'Weite Wege misst man in Kilometern: 8 km.'],
    [2, 'Der Brief wiegt 20 ▢.', 'g', [['kg', '20 kg wiegt ein Hund.']], 'Ein Brief wiegt so viel wie 20 Büroklammern: 20 g.'],
    [2, 'Die große Pause dauert 20 ▢.', 'min', [['h', '20 Stunden sind fast ein ganzer Tag.']], 'Eine Pause ist viel kürzer als eine Stunde: 20 Minuten.'],
    [3, 'Der Fingernagel ist 10 ▢ breit.', 'mm', [['cm', '10 cm sind so breit wie deine ganze Hand.'], ['m', '10 m sind 10 große Schritte.']], 'Ein Fingernagel ist 1 cm breit. Das sind 10 mm.'],
    [3, 'Der Kirchturm ist 50 ▢ hoch.', 'm', [['cm', '50 cm reichen dir nur bis zum Knie.'], ['km', '50 km fährt ein Auto in einer halben Stunde.']], 'Ein Kirchturm ist so hoch wie 25 Türen übereinander: 50 m.'],
    [3, 'Das Auto wiegt 1 000 ▢.', 'kg', [['g', '1 000 g sind 1 kg. So viel wiegt 1 Liter Milch.']], 'Ein Auto ist sehr schwer: etwa 1 000 kg.'],
    [3, 'Ein Schultag dauert 5 ▢.', 'h', [['min', '5 Minuten sind kürzer als eine Pause.']], 'Mehrere Schulstunden und Pausen dauern zusammen etwa 5 Stunden.'],
    [3, 'Die Münze ist 2 ▢ dick.', 'mm', [['cm', '2 cm sind so breit wie 2 Fingernägel.']], 'Eine Münze ist dünn: etwa 2 mm.']
  ];
  // Stützpunkte als Bild: das, womit das Kind vergleichen soll. Die Zeile, nach der gerade gefragt wird, fehlt.
  const STUETZ = { Länge: [['Fingernagel', '1 cm breit', /nagel/i], ['großer Schritt', '1 m', /Schritt/], ['Tür', '2 m hoch', /tür/i], ['15 Minuten zu Fuß', '1 km', /15 Minuten/]],
    Gewicht: [['Büroklammer', '1 g', /Büroklammer/], ['Tafel Schokolade', '100 g', /Schokolade/], ['1 Liter Milch', '1 kg', /Milch/], ['Kind', '30 kg', /Kind/]],
    Dauer: [['große Pause', '20 min', /Pause\?/], ['Schulstunde', '45 min', /Schulstunde/], ['ein ganzer Tag', '24 h', /Tag\?/], ['eine Woche', '7 Tage', /Woche\?/]] };
  const stuetz = (q, ok) => { const art = /\d (mm|cm|m|km)$/.test(ok) ? 'Länge' : /g$/.test(ok) ? 'Gewicht' : 'Dauer'; return tab(['Das kenne ich', art], ...STUETZ[art].filter(([, , re]) => !re.test(q)).map(([was, wert]) => [was, wert])); };
  // Messgeräte: Was misst welches Gerät? [Stufe, Frage, richtig, falsch, falsch, gesucht, Erklärung]; falsch: Name oder [Name, eigener Satz]
  const MESSTAB = tab(['Das misst du', 'Damit'], ['Länge', 'Lineal, Maßband'], ['Gewicht', 'Waage'], ['Zeit', 'Uhr, Stoppuhr'], ['Flüssigkeit', 'Messbecher']);
  const GERAET = { Lineal: 'Ein Lineal misst, wie lang etwas ist.', Maßband: 'Ein Maßband misst, wie lang etwas ist.', Waage: 'Eine Waage misst, wie schwer etwas ist.', Stoppuhr: 'Eine Stoppuhr misst, wie lange etwas dauert.', Uhr: 'Eine Uhr zeigt, wie viel Zeit vergeht.', Messbecher: 'In einen Messbecher füllst du Flüssigkeiten wie Milch oder Saft.' };
  const AMBESTEN = 'Womit misst du das am besten?';
  const MESS = [
    [1, `Du willst wissen, wie schwer dein Ranzen ist. ${AMBESTEN}`, 'Waage', 'Maßband', 'Stoppuhr', 'ein Gewicht', 'Wie schwer etwas ist, zeigt die Waage. Sie misst Gewichte in Gramm und Kilogramm.'],
    [1, `Du willst wissen, wie lang dein Stift ist. ${AMBESTEN}`, 'Lineal', 'Waage', 'Stoppuhr', 'eine Länge', 'Wie lang etwas ist, misst du mit dem Lineal. Ein Stift ist kürzer als das Lineal, also reicht es.'],
    [1, `Du willst wissen, wie lange du für eine Runde um den Sportplatz brauchst. ${AMBESTEN}`, 'Stoppuhr', 'Maßband', 'Waage', 'eine Zeit', 'Wie lange etwas dauert, misst die Stoppuhr. Sie läuft los, wenn du startest, und hält an, wenn du im Ziel bist.'],
    [1, `Du willst wissen, wie viel Saft in der Kanne ist. ${AMBESTEN}`, 'Messbecher', 'Lineal', 'Stoppuhr', 'eine Menge Saft', 'Saft ist flüssig. Du gießt ihn in den Messbecher. An den Strichen liest du ab, wie viel es ist.'],
    [1, `Du willst wissen, wie viel ein Apfel wiegt. ${AMBESTEN}`, 'Waage', 'Lineal', 'Messbecher', 'ein Gewicht', 'Wie viel etwas wiegt, zeigt die Waage.'],
    [1, `Du willst wissen, wie breit dein Heft ist. ${AMBESTEN}`, 'Lineal', 'Waage', 'Messbecher', 'eine Länge', 'Die Breite ist eine Länge. Ein Heft ist schmaler, als ein Lineal lang ist. Also reicht das Lineal.'],
    [2, `Du willst wissen, wie lang euer Klassenzimmer ist. ${AMBESTEN}`, 'Maßband', ['Lineal', 'Ein Lineal ist nur 30 cm lang. Du müsstest es sehr oft anlegen und verzählst dich dabei.'], 'Waage', 'eine Länge', 'Das Zimmer ist viele Meter lang. Dafür passt das lange Maßband besser als das kurze Lineal.'],
    [2, `Du willst wissen, wie lange die Nudeln schon kochen. ${AMBESTEN}`, 'Uhr', 'Waage', 'Messbecher', 'eine Zeit', 'Wie lange etwas dauert, liest du an der Uhr ab.'],
    [2, `Die Strecke ist 50 m lang. Du willst wissen, wie lange du dafür brauchst. ${AMBESTEN}`, 'Stoppuhr', ['Maßband', 'Die 50 m sind schon gemessen. Gesucht ist jetzt die Zeit für diese Strecke.'], 'Waage', 'eine Zeit', 'Die Länge kennst du schon: 50 m. Gesucht ist die Zeit. Die misst die Stoppuhr.'],
    [2, 'Für den Pudding brauchst du einen halben Liter Milch. Womit misst du die Milch am besten ab?', 'Messbecher', 'Lineal', 'Stoppuhr', 'eine Menge Milch', 'Milch ist flüssig. Du gießt sie in den Messbecher, bis sie am richtigen Strich steht.'],
    [2, `Du willst wissen, wie dick dein Buch ist. ${AMBESTEN}`, 'Lineal', 'Waage', 'Stoppuhr', 'eine Länge', 'Auch die Dicke ist eine Länge. Ein Buch ist nur wenige Zentimeter dick. Dafür reicht das Lineal.'],
    [3, 'Auf dem Einkaufszettel steht: 3 kg Kartoffeln. Womit misst du das am besten ab?', 'Waage', 'Maßband', 'Messbecher', 'ein Gewicht', 'Kilogramm ist eine Einheit für Gewichte. Gewichte misst die Waage.'],
    [3, `Du willst wissen, wie weit Mia beim Weitsprung gesprungen ist. ${AMBESTEN}`, 'Maßband', ['Stoppuhr', 'Eine Stoppuhr misst, wie lange etwas dauert. Gesucht ist hier aber, wie weit Mia kommt.'], ['Lineal', 'Mia springt weiter als 1 m. Ein Lineal ist nur 30 cm lang.'], 'eine Länge', 'Die Weite ist eine Länge von mehr als 1 m. Dafür nimmst du das Maßband.'],
    [3, `Beim Wettlauf laufen alle dieselbe Strecke. Du willst wissen, wer die kürzeste Zeit braucht. ${AMBESTEN}`, 'Stoppuhr', ['Maßband', 'Alle laufen dieselbe Strecke. Die Länge ist also für alle gleich. Gesucht ist die Zeit.'], 'Waage', 'eine Zeit', 'Die Strecke ist für alle gleich. Es kommt auf die Zeit an. Die misst die Stoppuhr.'],
    [3, `Passt der Schrank durch die Tür? Du willst wissen, wie breit er ist. ${AMBESTEN}`, 'Maßband', ['Waage', 'Wie schwer der Schrank ist, hilft hier nicht. Gesucht ist seine Breite.'], ['Lineal', 'Ein Schrank ist breiter, als ein Lineal lang ist. Du müsstest mehrmals anlegen.'], 'eine Länge', 'Die Breite ist eine Länge. Ein Schrank ist etwa 1 m breit. Dafür nimmst du das Maßband.'],
    [3, 'Ein Brief darf höchstens 20 g wiegen. Womit prüfst du das am besten?', 'Waage', 'Lineal', 'Stoppuhr', 'ein Gewicht', 'Gramm ist eine Einheit für Gewichte. Ob der Brief höchstens 20 g wiegt, zeigt die Waage.'],
    [3, `Auf der Packung steht: 8 Minuten kochen. ${AMBESTEN}`, 'Uhr', 'Waage', 'Messbecher', 'eine Zeit', 'Minuten sind eine Einheit für die Zeit. Die Zeit liest du an der Uhr ab.'],
    [3, `Du willst wissen, wie viele Millimeter eine Münze dick ist. ${AMBESTEN}`, 'Lineal', 'Waage', 'Stoppuhr', 'eine Länge', 'Millimeter sind eine Einheit für Längen. Die kleinen Striche auf dem Lineal zeigen Millimeter.']
  ];
  Fertig('groessen3.schaetzen', {
    merk: 'Vergleiche mit dem, was du kennst: Eine Tür ist 2 m hoch, eine Tafel Schokolade wiegt 100 g.',
    clip: [
      ['Wie hoch ist dein Klassenzimmer? Da hilft ein Trick.', { k: 'rects', plain: true, list: [{ w: 4, h: 4.8, lw: 'Zimmer', lh: '? m' }] }],
      ['Du kennst die Tür. Eine Tür ist etwa 2 m hoch.', { k: 'rects', plain: true, list: [{ w: 1.6, h: 3.2, lw: 'Tür', lh: '2 m' }] }],
      ['Vergleiche: Über der Tür ist noch Platz für eine halbe Tür. Das ist 1 m.', { k: 'rects', plain: true, list: [{ w: 1.6, h: 3.2, lw: 'Tür', lh: '2 m' }, { w: 4, h: 4.8, lw: 'Zimmer', lh: '? m' }] }],
      ['2 m + 1 m: Das Klassenzimmer ist etwa 3 m hoch.', { k: 'rects', plain: true, list: [{ w: 1.6, h: 3.2, lw: 'Tür', lh: '2 m' }, { w: 4, h: 4.8, lw: 'Zimmer', lh: '3 m' }] }],
      ['Das klappt auch beim Wiegen: Eine Tafel Schokolade wiegt 100 g.', waage('Schokolade', '100 g')],
      ['Ein Apfel wiegt so viel wie 2 Tafeln. Wie schwer ist er?', waage('Apfel', '2 Tafeln'), { frage: ['200 g', '2 kg'], ok: 0 }],
      ['2 · 100 g = 200 g. Frag dich immer: Was kenne ich, das ähnlich ist?', tab(['Das kenne ich', 'Maß'], ['Tür', '2 m hoch'], ['großer Schritt', '1 m'], ['Schokolade', '100 g'], ['1 Liter Milch', '1 kg'])]
    ],
    zeig: [
      ['Wie lang ist ein Auto: 4 cm, 4 m oder 4 km?', big(['4 cm ?', '4 m ?', '4 km ?'])],
      ['4 cm sind so breit wie 4 Fingernägel. Das passt zu einem Spielzeugauto.', lineal(0, 4, 6)],
      ['Für 4 km gehst du eine Stunde zu Fuß. So lang ist kein Auto.', uhren([3, 0, 'los'], [4, 0, '4 km'])],
      ['4 m sind 4 große Schritte. Das passt: Ein Auto ist etwa 4 m lang.', big(['4 Schritte', 'etwa 4 m'])],
      ['Genau weißt du es erst, wenn du misst. Zum Auto passt das Maßband: Ein Lineal ist dafür zu kurz.', MESSTAB]
    ],
    anders: [
      ['Sortiere, was du kennst: Büroklammer 1 g, Schokolade 100 g, Milch 1 kg, du selbst 30 kg.', tab(['Das kenne ich', 'Gewicht'], ['Büroklammer', '1 g'], ['Schokolade', '100 g'], ['1 Liter Milch', '1 kg'], ['Kind', '30 kg'])],
      ['Wo passt eine Katze hin? Sie ist schwerer als die Milch, aber du kannst sie tragen.', tab(['Das kenne ich', 'Gewicht'], ['1 Liter Milch', '1 kg'], ['Katze', '▢'], ['Kind', '30 kg'])],
      ['Sie liegt also zwischen 1 kg und 30 kg. Dazu passen 4 kg, nicht 4 g und nicht 400 kg.', tab(['Das kenne ich', 'Gewicht'], ['1 Liter Milch', '1 kg'], ['Katze', '4 kg'], ['Kind', '30 kg'])]
    ],
    gen: [
      // Welche Größe passt?
      (s, r) => { const [, q, ok, f1, f2, hint, why] = aus(r, PASST.filter(p => p[0] === s)); return wahl(r, q, ok, [[f1[0], 'einheit', f1[1]], [f2[0], 'einheit', f2[1]]], hint, why, stuetz(q, ok)); },
      // mit bekannten Größen rechnen
      (s, r) => {
        const art = aus(r, [['tuer', 'tafel'], ['tuerteil', 'tafelteil', 'milch'], ['papier', 'weg', 'turm']][s - 1]);
        if (art === 'tuer') { const n = z(r, 2, 5); return zahl(`Eine Tür ist etwa 2 m hoch. Ein Baum ist so hoch wie ${n} Türen übereinander. Wie hoch ist er etwa?`, 2 * n, 'm', 'Stell die Türen in Gedanken übereinander.', `${n} Türen zu je 2 m: ${n} · 2 m = ${2 * n} m.`, teile('?', '2 m', n), { fallen: fal([n + 2, 'operation', `Jede der ${n} Türen ist 2 m hoch. Das ist eine Mal-Aufgabe.`], [n, 'ablesen', 'Das ist die Zahl der Türen. Jede Tür ist aber 2 m hoch.']) }); }
        if (art === 'tafel') { const n = z(r, 2, 9); return zahl(`Eine Tafel Schokolade wiegt 100 g. Ein Buch wiegt so viel wie ${n} Tafeln. Wie viel wiegt es etwa?`, 100 * n, 'g', 'Jede Tafel wiegt 100 g.', `${n} Tafeln zu je 100 g: ${n} · 100 g = ${100 * n} g.`, waage('Buch', `${n} Tafeln`), { fallen: fal([100 + n, 'operation', `Jede der ${n} Tafeln wiegt 100 g. Das ist eine Mal-Aufgabe.`], [10 * n, 'stelle', `Da fehlt eine Null. Prüfe noch einmal: ${n} · 100.`], [n, 'ablesen', 'Das ist die Zahl der Tafeln. Jede wiegt aber 100 g.']) }); }
        if (art === 'tuerteil') { const h = 2 * z(r, 3, 10); return zahl(`Eine Tür ist etwa 2 m hoch. Ein Haus ist ${h} m hoch. Wie viele Türen übereinander sind das?`, h / 2, 'Türen', 'Wie oft passt die Tür in die Höhe des Hauses?', `${h} m : 2 m = ${h / 2}. Das Haus ist so hoch wie ${h / 2} Türen.`, model(`${h} m`, '2 m', '2 m', '…'), { fallen: fal([h * 2, 'operation', 'Gefragt ist, wie oft 2 m in die Höhe passen. Das ist eine Geteilt-Aufgabe.'], [h - 2, 'operation', 'Gefragt ist, wie oft 2 m in die Höhe passen. Das ist eine Geteilt-Aufgabe.']) }); }
        if (art === 'tafelteil') { const n = z(r, 3, 9); return zahl(`Eine Tafel Schokolade wiegt 100 g. Ein Paket wiegt ${100 * n} g. Wie viele Tafeln wiegen genauso viel?`, n, 'Tafeln', 'Wie oft passen 100 g in das Gewicht des Pakets?', `${n} · 100 g = ${100 * n} g. Das Paket wiegt so viel wie ${n} Tafeln.`, waage('Paket', '▢ Tafeln'), { fallen: fal([100 * n - 100, 'operation', 'Gefragt ist, wie oft 100 g hineinpassen. Das ist eine Geteilt-Aufgabe.'], [10 * n, 'stelle', `Prüfe: ${10 * n} Tafeln zu je 100 g wären viel zu schwer.`]) }); }
        if (art === 'milch') return zahl('1 Liter Milch wiegt etwa 1 kg, eine Tafel Schokolade 100 g. Wie viele Tafeln wiegen so viel wie die Milch?', 10, 'Tafeln', 'Wie viele Gramm hat 1 kg?', '1 kg sind 1 000 g. 10 · 100 g = 1 000 g. Es sind 10 Tafeln.', waage('Milch', '▢ Tafeln'), { fallen: fal([100, 'einheit', '100 Tafeln zu je 100 g wären 10 kg. 1 kg sind nur 1 000 g.'], [1, 'einheit', 'Eine Tafel wiegt nur 100 g. 1 kg sind aber 1 000 g.']), schritte: [['Wie viele Gramm hat 1 kg?', 1000], ['Wie oft passen 100 g in 1 000 g?', 10]] });
        if (art === 'papier') { const n = aus(r, [10, 20, 50, 100, 200]); return zahl(`Ein Blatt Papier wiegt etwa 5 g. Wie viel wiegen ${n} Blätter?`, 5 * n, 'g', 'Jedes Blatt wiegt gleich viel.', `${n} · 5 g = ${tsd(5 * n)} g.${n === 200 ? ' Das ist 1 kg.' : ''}`, teile('?', '5 g', n), { fallen: fal([n + 5, 'operation', `Die 5 g kommen ${n}-mal vor. Das ist eine Mal-Aufgabe.`], [n, 'ablesen', 'Das ist die Zahl der Blätter. Jedes wiegt aber 5 g.'], [50 * n, 'stelle', `Prüfe noch einmal: ${n} · 5.`]) }); }
        if (art === 'weg') { const k = z(r, 2, 4); return zahl(`Ein Kilometer zu Fuß dauert etwa 15 Minuten. Wie viele Minuten brauchst du für ${k} km?`, 15 * k, 'min', 'Jeder Kilometer dauert gleich lang.', `${k} · 15 min = ${15 * k} min.${k === 4 ? ' Das ist genau 1 Stunde.' : ''}`, teile('?', '15 min', k), { fallen: fal([15 + k, 'operation', `Die 15 Minuten kommen ${k}-mal vor. Das ist eine Mal-Aufgabe.`], [15, 'ablesen', `So lange dauert 1 km. Gefragt sind ${k} km.`]) }); }
        const n = aus(r, [10, 15, 20, 25, 30]); return zahl(`Eine Tür ist etwa 2 m hoch. Ein Turm ist so hoch wie ${n} Türen übereinander. Wie hoch ist er etwa?`, 2 * n, 'm', 'Stell die Türen in Gedanken übereinander.', `${n} Türen zu je 2 m: ${n} · 2 m = ${2 * n} m.`, teile('?', '2 m', n), { fallen: fal([n + 2, 'operation', `Jede der ${n} Türen ist 2 m hoch. Das ist eine Mal-Aufgabe.`], [n, 'ablesen', 'Das ist die Zahl der Türen. Jede Tür ist aber 2 m hoch.'], n % 2 === 0 && [n / 2, 'operation', 'Der Turm ist höher als eine Tür. Hier wird malgenommen.']) });
      },
      // Welche Einheit passt?
      (s, r) => { const [, satz, ok, falsch, why] = aus(r, EINHEIT.filter(p => p[0] === s)); return wahl(r, `Welche Einheit passt? ${satz}`, NAME[ok], falsch.map(([e, t]) => [NAME[e], 'einheit', t]), 'Setz jede Einheit in Gedanken ein und vergleiche mit etwas, das du kennst.', why, big(satz)); },
      // Welches Messgerät passt? Stufe 1 mit der Tabelle aus „Zeig mir, wie“ als Stütze, danach ohne
      (s, r) => { const [, q, ok, f1, f2, was, why] = aus(r, MESS.filter(p => p[0] === s)), falle = f => Array.isArray(f) ? [f[0], 'einheit', f[1]] : [f, 'einheit', `${GERAET[f]} Gesucht ist hier aber ${was}.`];
        return wahl(r, q, ok, [falle(f1), falle(f2)], 'Überlege erst, was du suchst: eine Länge, ein Gewicht, eine Zeit oder eine Menge Flüssigkeit?', why, s === 1 ? MESSTAB : undefined); }
    ]
  });

  // =====================================================================================================
  // Klasse 3: Zeit
  // =====================================================================================================
  Fertig('groessen3.uhrzeit', {
    merk: 'Jede Zahl auf der Uhr zählt 5 Minuten, jeder kleine Strich dazwischen 1 Minute.',
    clip: [
      ['Der Bus fährt um 7:23 Uhr. Wo steht dann der große Zeiger?', uhr(7, 23, true)],
      ['Der große Zeiger zeigt die Minuten. Bei jeder Zahl sind 5 Minuten um.', uhr(7, 5)],
      ['Steht er auf der 4, sind es 4 · 5 = 20 Minuten.', uhr(7, 20)],
      ['Zwischen den Zahlen sind kleine Striche. Jeder Strich ist 1 Minute.', uhr(7, 21)],
      ['Von der 4 geht es 3 Striche weiter. Wie viele Minuten sind das?', uhr(7, 23), { frage: ['23 Minuten', '43 Minuten'], ok: 0 }],
      ['20 + 3 = 23. Der kleine Zeiger ist an der 7 vorbei: Es ist 7:23 Uhr.', uhren([7, 23], [7, 23, '', true])]
    ],
    zeig: [
      ['Wie spät ist es? Schau zuerst auf den kleinen Zeiger.', uhr(4, 37)],
      ['Er steht zwischen 4 und 5. Die 5 ist noch nicht erreicht. Die Stunde ist also 4.', uhr(4, 37)],
      ['Der große Zeiger ist an der 7 vorbei. Bis zur 7 sind es 7 · 5 = 35 Minuten.', uhr(4, 35)],
      ['Dann noch 2 kleine Striche: 35 + 2 = 37 Minuten.', uhr(4, 37)],
      ['Es ist 4:37 Uhr. Der kleine Zeiger läuft am Tag zweimal herum. Nachmittags ist es 16:37 Uhr: 4 + 12 = 16.', uhren([4, 37, 'morgens', true], [16, 37, 'nachmittags', true])]
    ],
    anders: [
      ['Manchmal geht es rückwärts besser. Hier fehlen dem großen Zeiger 2 Striche bis zur 12.', uhr(7, 58)],
      ['Bei der 12 wären 60 Minuten voll. 2 Striche davor sind es 60 − 2 = 58 Minuten.', big('60 − 2 = 58')],
      ['Der kleine Zeiger ist fast bei der 8. Es ist aber noch nicht 8 Uhr: Es ist 7:58 Uhr.', uhren([7, 58], [7, 58, '', true])]
    ],
    gen: [
      // Minuten ablesen
      (s, r) => {
        const h = z(r, 1, 12), k = s === 1 ? z(r, 0, 5) : s === 2 ? z(r, 0, 11) : z(r, 9, 11), d = z(r, 1, 4), m = 5 * k + d;
        return zahl(`Wie viele Minuten nach ${h} Uhr ist es?`, m, 'min', 'Jede Zahl auf der Uhr zählt 5 Minuten. Jeder kleine Strich dazwischen zählt 1 Minute.', k ? `Bis zur ${k} sind es ${k} · 5 = ${5 * k} Minuten. ${d === 1 ? '1 kleiner Strich' : `${d} kleine Striche`} weiter: ${m} Minuten.` : `Der große Zeiger steht ${d === 1 ? '1 kleinen Strich' : `${d} kleine Striche`} hinter der 12. Das ${d === 1 ? 'ist 1 Minute' : `sind ${d} Minuten`}.`, uhr(h, m), {
          fallen: fal(k > 0 && [k, 'ablesen', `Die ${k} auf der Uhr zählt nicht als ${k}. Jede Zahl auf der Uhr zählt 5 Minuten.`], k > 0 && [5 * k, 'schritt', `Hinter der ${k} geht es noch weiter. Zähle dort die kleinen Striche dazu.`], [k + d, 'ablesen', 'Jede Zahl auf der Uhr zählt 5 Minuten, nicht 1.'], [(h % 12) * 5, 'begriff', 'Das zeigt der kleine Zeiger. Die Minuten liest du am großen Zeiger ab.'], [5 * (k + 1), 'ablesen', `Die ${k + 1} ist noch nicht erreicht. Zähle die kleinen Striche hinter der ${k || 12}.`]),
          ...(k ? { schritte: [[`Der große Zeiger ist an der ${k} vorbei. Wie viele Minuten sind es bis dorthin?`, 5 * k], ['Wie viele kleine Striche ist er weiter?', d], ['Wie viele Minuten sind es zusammen?', m]] } : {})
        });
      },
      // Uhrzeit erkennen
      (s, r) => {
        const h = z(r, 1, 11), m = s === 1 ? 5 * z(r, 1, 11) : z(r, 1, 59), k = Math.floor(m / 5), nh = h + 1, pic = uhr(h, m);
        if (s === 3) return wahl(r, `Es ist ${h < 6 ? 'Nachmittag' : h < 10 ? 'Abend' : 'spät am Abend'}. Was zeigt eine Digitaluhr zu dieser Zeit an?`, `${uz(h + 12, m)} Uhr`, [[`${uz(h + 10, m)} Uhr`, 'rechnen', 'Nach dem Mittag kommen 12 Stunden dazu, nicht 10.'], [`${uz(h, m)} Uhr`, 'begriff', `${uz(h, m)} Uhr ist vor dem Mittag. Danach zählt die Digitaluhr über die 12 hinaus weiter.`]], 'Nach 12 Uhr mittags zählt die Digitaluhr weiter: 13, 14, 15 …', `Die Zeiger zeigen ${uz(h, m)} Uhr. Nach dem Mittag kommen 12 Stunden dazu: ${h} + 12 = ${h + 12}. Die Digitaluhr zeigt ${uz(h + 12, m)} Uhr.`, pic);
        const falsch = mische(r, [m >= 30 && [`${uz(nh, m)} Uhr`, 'ablesen', `Der kleine Zeiger ist schon nah an der ${nh}. Die Stunde ${nh} hat aber noch nicht begonnen.`], [`${uz(k || 12, h * 5)} Uhr`, 'begriff', 'Du hast die Zeiger vertauscht. Der kleine Zeiger zeigt die Stunde, der große die Minuten.'], k > 0 && [`${uz(h, k)} Uhr`, 'ablesen', `Die ${k} auf der Uhr zählt nicht als ${k}. Jede Zahl auf der Uhr zählt 5 Minuten.`], m % 5 > 0 && k > 0 && [`${uz(h, 5 * k)} Uhr`, 'schritt', `Zähle auch die kleinen Striche hinter der ${k}.`]].filter(Boolean));
        return wahl(r, 'Welche Uhrzeit zeigt die Uhr?', `${uz(h, m)} Uhr`, falsch, 'Lies erst die Stunde am kleinen Zeiger, dann die Minuten am großen Zeiger.', `Der kleine Zeiger ist an der ${h} vorbei: ${h} Uhr. Der große Zeiger zeigt ${m} Minuten. Es ist ${uz(h, m)} Uhr.`, pic);
      },
      // Uhr stellen
      (s, r) => {
        const h = z(r, 1, 11), m = 5 * z(r, 1, 11), wo = `Der große Zeiger zeigt auf die ${m / 5}, denn ${m / 5} · 5 = ${m}. Der kleine Zeiger steht zwischen ${h} und ${h + 1}.`;
        // auf die Minute genau: Die Uhr lässt sich in 5er- und in 1er-Schritten stellen
        const k = z(r, 0, 11), d = z(r, 1, 4), g = 5 * k + d, genau = `${k ? `Bis zur ${k} sind es ${k} · 5 = ${5 * k} Minuten. Dann` : 'Von der 12 aus'} noch ${d === 1 ? '1 kleiner Strich' : `${d} kleine Striche`}: ${g === 1 ? '1 Minute' : `${g} Minuten`}. Der kleine Zeiger steht zwischen ${h} und ${h + 1}.`;
        if (s === 1) return r() < .5 ? T('uhr', `Stelle die Uhr auf ${uz(h, m)} Uhr.`, 'Jede Zahl auf der Uhr zählt 5 Minuten für den großen Zeiger.', wo, { h, m, schritt: 5 })
          : T('uhr', `Stelle die Uhr auf ${uz(h, g)} Uhr.`, 'Geh mit dem großen Zeiger erst in 5er-Schritten bis zur Zahl davor. Dann folgen einzelne Minuten.', genau, { h, m: g, schritt: 1 });
        if (s === 2) return r() < .5 ? T('uhr', `Stelle die Uhr auf ${uz(h + 12, m)} Uhr.`, 'Nach 12 Uhr mittags zählt die Digitaluhr weiter. Zieh 12 Stunden ab.', `${h + 12} − 12 = ${h}. Auf der Uhr ist das ${h} Uhr. ${wo}`, { h, m, schritt: 5 })
          : T('uhr', `Stelle die Uhr auf ${uz(h + 12, g)} Uhr.`, 'Nach 12 Uhr mittags zählt die Digitaluhr weiter. Zieh 12 Stunden ab. Stell dann die Minuten genau ein.', `${h + 12} − 12 = ${h}. Auf der Uhr ist das ${h} Uhr. ${genau}`, { h, m: g, schritt: 1 });
        const [mm, wort, naechste] = aus(r, [[5, '5 nach', 0], [10, '10 nach', 0], [20, '20 nach', 0], [25, '5 vor halb', 1], [35, '5 nach halb', 1], [40, '20 vor', 1], [50, '10 vor', 1], [55, '5 vor', 1]]), H = h + naechste;
        return T('uhr', `Stelle die Uhr auf ${wort} ${H}.`, 'Überlege erst: Welche volle oder halbe Stunde ist gemeint? Geh von dort vor oder zurück.', `${gross(wort)} ${H} ist ${uz(h, mm)} Uhr. Der große Zeiger zeigt auf die ${mm / 5}, der kleine steht zwischen ${h} und ${h + 1}.`, { h, m: mm, schritt: 5 });
      }
    ]
  });

  const DAUERT = [(t, d) => `Der Zug fährt um ${t} Uhr ab und braucht ${d} Minuten. Wann kommt er an?`, (t, d) => `Das Training beginnt um ${t} Uhr und dauert ${d} Minuten. Wann ist es zu Ende?`, (t, d) => `Der Kuchen kommt um ${t} Uhr in den Ofen und backt ${d} Minuten. Wann ist er fertig?`, (t, d) => `Die Sendung beginnt um ${t} Uhr und dauert ${d} Minuten. Wann ist sie vorbei?`];
  Fertig('groessen3.spanne', {
    merk: 'Spring erst bis zur vollen Stunde, dann weiter. Eine Stunde ist bei 60 Minuten voll.',
    clip: [
      ['Der Film beginnt um 15:40 Uhr und endet um 17:10 Uhr.', uhren([15, 40, 'Anfang', true], [17, 10, 'Ende', true])],
      ['Wie lange dauert er? Die Zeit dazwischen heißt Zeitspanne.', strahl(15, 18, 12, [[0, '15:00'], [4, '16:00'], [8, '17:00'], [12, '18:00']], [[40 / 15, '15:40'], [130 / 15, '17:10']])],
      ['Spring erst zur vollen Stunde. Wie weit ist es von 15:40 Uhr bis 16:00 Uhr?', sprung(['15:40', '16:00'], ['+ ?']), { frage: ['20 Minuten', '60 Minuten'], ok: 0 }],
      ['20 Minuten, denn 40 + 20 = 60. Bei 60 Minuten ist die Stunde voll.', sprung(['15:40', '16:00'], ['+ 20 min'])],
      ['Bis 17:00 Uhr ist es 1 Stunde. Dann noch 10 Minuten bis 17:10 Uhr.', sprung(['15:40', '16:00', '17:00', '17:10'], ['+ 20 min', '+ 1 h', '+ 10 min'], [2, 4, 1])],
      ['20 Minuten, 1 Stunde, 10 Minuten: Der Film dauert 1 Stunde 30 Minuten.', big(['20 min + 1 h + 10 min', '= 1 h 30 min'])]
    ],
    zeig: [
      ['Das Training beginnt um 16:45 Uhr und dauert 50 Minuten. Wann ist es zu Ende?', uhr(16, 45, true)],
      ['Bis zur vollen Stunde fehlen 15 Minuten. Dann ist es 17:00 Uhr.', sprung(['16:45', '17:00'], ['+ 15 min'])],
      ['Von den 50 Minuten sind 15 verbraucht. Es bleiben 50 − 15 = 35 Minuten.', big('50 − 15 = 35')],
      ['Spring von 17:00 Uhr noch 35 Minuten weiter: 17:35 Uhr.', sprung(['16:45', '17:00', '17:35'], ['+ 15 min', '+ 35 min'], [1, 2])],
      ['Achtung: 16:95 Uhr gibt es nicht. Bei 60 Minuten beginnt eine neue Stunde.', big(['nicht 16:95 Uhr', '17:35 Uhr'])]
    ],
    anders: [
      ['Schau auf die Uhr mit Zeigern. Um 16:45 Uhr steht der große Zeiger auf der 9.', uhr(4, 45)],
      ['Jede Zahl weiter sind 5 Minuten. Nach 3 Zahlen ist er oben: 15 Minuten, 17:00 Uhr.', uhr(5, 0)],
      ['50 Minuten sind 10 Zahlen. 7 fehlen noch. Der Zeiger landet auf der 7: 17:35 Uhr.', uhr(5, 35)]
    ],
    gen: [
      // Wie lange dauert es?
      (s, r) => {
        if (s === 1) {
          const h = z(r, 7, 11), m1 = 5 * z(r, 1, 8), d = 5 * z(r, 2, (60 - m1) / 5), m2 = m1 + d, voll = m2 === 60, ende = voll ? uz(h + 1, 0) : uz(h, m2);
          return zahl(`Von ${uz(h, m1)} Uhr bis ${ende} Uhr: Wie viele Minuten sind das?`, d, 'min', voll ? 'Wie viele Minuten fehlen bis zur vollen Stunde? Eine Stunde hat 60 Minuten.' : 'Die Stunde bleibt gleich. Wie weit wandert der große Zeiger?', voll ? `Eine Stunde hat 60 Minuten. 60 − ${m1} = ${d}. Es sind ${d} Minuten.` : `Die Stunde bleibt ${h}. Von ${m1} bis ${m2} Minuten sind es ${m2} − ${m1} = ${d} Minuten.`, uhren([h, m1, 'Anfang'], [voll ? h + 1 : h, voll ? 0 : m2, 'Ende']), {
            fallen: fal(voll ? [100 - m1, 'regel', 'Eine Stunde ist bei 60 Minuten voll, nicht bei 100.'] : [m2, 'ablesen', `${m2} ist die Minutenzahl am Ende. Gefragt ist die Zeit dazwischen.`], voll ? [m1, 'ablesen', 'Das ist die Minutenzahl am Anfang. Gefragt ist, was bis zur vollen Stunde fehlt.'] : [m1 + m2, 'operation', 'Die Zeit dazwischen findest du durch Weiterzählen oder mit Minus.'], [d + 60, 'schritt', 'Das ist eine Stunde zu viel. Schau noch einmal auf die Stunden.'])
          });
        }
        const h = z(r, 7, 19), genau = s === 3 && r() < .4, k = s === 3 && !genau ? 1 : 0, m1 = genau ? z(r, 31, 58) : 5 * z(r, 7, 11), a = 60 - m1, b = genau ? z(r, 3, 28) : 5 * z(r, 1, s === 2 ? 6 : 9), d = a + 60 * k + b, h2 = h + 1 + k;
        return zahl(`Von ${uz(h, m1)} Uhr bis ${uz(h2, b)} Uhr: Wie viele Minuten sind das?`, d, 'min', 'Spring erst bis zur vollen Stunde, dann weiter bis zum Ende.', `Bis ${h + 1}:00 Uhr sind es ${a} Minuten${k ? `, bis ${h2}:00 Uhr noch 60` : ''}, dann noch ${b}. Zusammen: ${d} Minuten.`, sprung([uz(h, m1), `${h + 1}:00`, ...(k ? [`${h2}:00`] : []), uz(h2, b)], k ? ['+ ?', '+ ?', '+ ?'] : ['+ ?', '+ ?']), {
          fallen: fal([100 * (1 + k) + b - m1, 'regel', 'So rechnest du mit 100 Minuten je Stunde. Eine Stunde hat aber nur 60 Minuten.'], [Math.abs(b - m1), 'rechnen', 'Du hast nur die Minutenzahlen voneinander abgezogen. Spring erst bis zur vollen Stunde.'], k ? [d - 60, 'schritt', `Zwischen ${h + 1}:00 Uhr und ${h2}:00 Uhr liegt noch eine volle Stunde.`] : [d + 60, 'schritt', 'Das ist eine Stunde zu viel. Es wird nur eine volle Stunde überschritten.']),
          schritte: [[`Wie viele Minuten sind es von ${uz(h, m1)} Uhr bis ${h + 1}:00 Uhr?`, a], ...(k ? [[`Wie viele Minuten sind es von ${h + 1}:00 Uhr bis ${h2}:00 Uhr?`, 60]] : []), [`Wie viele Minuten sind es von ${h2}:00 Uhr bis ${uz(h2, b)} Uhr?`, b], ['Wie viele Minuten sind es zusammen?', d]]
        });
      },
      // Wann ist es zu Ende?
      (s, r) => {
        const h = z(r, 7, 19), m1 = s === 1 ? 5 * z(r, 1, 8) : s === 2 ? 5 * z(r, 7, 11) : 5 * z(r, 3, 11), a = 60 - m1, d = s === 1 ? 5 * z(r, 2, a / 5) : s === 2 ? a + 5 * z(r, 1, Math.min(6, (55 - a) / 5)) : 5 * z(r, 13, 23), t = h * 60 + m1 + d, h2 = Math.floor(t / 60), m2 = t % 60, ende = `${uz(h2, m2)} Uhr`, q = aus(r, d > 90 || d < 20 ? DAUERT.filter((_, i) => i !== 2) : DAUERT)(uz(h, m1), d), pic = { ...sprung([uz(h, m1), '?'], [`+ ${d} min`]), frage: true };
        if (s === 1) return wahl(r, q, ende, m2 ? [[`${uz(h + 1, m2)} Uhr`, 'schritt', 'Es sind weniger als 60 Minuten vergangen. Die Stunde bleibt gleich.'], [`${uz(h, d)} Uhr`, 'ablesen', m1 === d ? `Das ist die Anfangszeit. Zähle die ${d} Minuten noch dazu.` : `Das ist nur die Dauer. Zähle die ${d} Minuten zur Anfangszeit dazu.`]] : [[`${h}:60 Uhr`, 'regel', 'Bei 60 Minuten ist die Stunde voll. Wie schreibt die Uhr das?'], [`${uz(h + 1, d)} Uhr`, 'rechnen', `Die ${d} Minuten füllen die Stunde gerade auf. Danach bleibt nichts übrig.`]], 'Zähle die Minuten zur Anfangszeit dazu.', `${m1} + ${d} = ${m1 + d}${m2 ? '' : ' Minuten. Das ist genau eine volle Stunde'}: ${ende}.`, pic);
        const v = h * 100 + m1 + d, falsch = [s === 2 && [`${h}:${m1 + d} Uhr`, 'regel', `${m1 + d} Minuten gibt es auf der Uhr nicht. Bei 60 beginnt die nächste Stunde.`], s === 2 && [`${uz(h + 1, d)} Uhr`, 'rechnen', `Bis zur vollen Stunde sind schon ${a} Minuten verbraucht. Wie viele bleiben danach noch?`],
          s === 3 && v % 100 < 60 && [`${uz(Math.floor(v / 100), v % 100)} Uhr`, 'regel', 'So rechnest du mit 100 Minuten je Stunde. Eine Stunde hat aber nur 60 Minuten.'], s === 3 && [`${uz(h + 1, m1)} Uhr`, 'schritt', `Das ist erst 1 Stunde später. ${d} Minuten sind 1 Stunde und ${d - 60} Minuten.`], s === 3 && [`${uz(h2 + 1, m2)} Uhr`, 'rechnen', 'Das ist eine Stunde zu spät. Zähle die vollen Stunden noch einmal.']].filter(Boolean);
        const rest = d - a;
        return wahl(r, q, ende, falsch, 'Spring erst bis zur vollen Stunde. Wie viele Minuten bleiben dann noch übrig?', `Bis ${h + 1}:00 Uhr sind es ${a} Minuten. Es bleiben ${rest} Minuten${rest > 60 ? `, das sind 1 Stunde und ${rest - 60} Minuten` : rest === 60 ? ', das ist genau 1 Stunde' : ''}: ${ende}.`, pic);
      },
      // Uhr weiterstellen
      (s, r) => {
        const h = z(r, 1, 10);
        if (s === 3) { const m2 = 5 * z(r, 1, 5), rest = 5 * z(r, 2, 6), d = m2 + rest; return T('uhr', `Das Spiel endet um ${uz(h + 1, m2)} Uhr. Es hat ${d} Minuten gedauert. Stelle die Uhr auf den Anfang.`, 'Geh rückwärts: erst bis zur vollen Stunde, dann den Rest.', `Von ${uz(h + 1, m2)} Uhr zurück bis ${h + 1}:00 Uhr sind es ${m2} Minuten. Es bleiben ${rest} Minuten: ${uz(h, 60 - rest)} Uhr.`, { h, m: 60 - rest, schritt: 5, start: [h + 1, m2] }); }
        const m1 = s === 1 ? 5 * z(r, 1, 6) : 5 * z(r, 7, 11), a = 60 - m1, d = s === 1 ? 5 * z(r, 2, (55 - m1) / 5) : a + 5 * z(r, 1, 6), t = h * 60 + m1 + d, h2 = Math.floor(t / 60), m2 = t % 60;
        return T('uhr', `Es ist ${uz(h, m1)} Uhr. Stelle die Uhr ${d} Minuten weiter.`, s === 1 ? 'Jede Zahl weiter sind 5 Minuten für den großen Zeiger.' : 'Spring erst bis zur vollen Stunde. Wie viele Minuten bleiben dann noch?', s === 1 ? `${m1} + ${d} = ${m2}. Die Stunde bleibt gleich: ${uz(h2, m2)} Uhr.` : `Bis ${h + 1}:00 Uhr sind es ${a} Minuten. Es bleiben ${d - a} Minuten: ${uz(h2, m2)} Uhr.`, { h: h2, m: m2, schritt: 5, start: [h, m1] });
      }
    ]
  });

  Fertig('groessen3.sekunden', {
    merk: '1 Minute hat 60 Sekunden. Bei 60 Sekunden ist die Minute voll, nicht bei 100.',
    clip: [
      ['Wer hält am längsten die Luft an? Das misst man in Sekunden.', uhr(0, 38, true)],
      ['Eine Sekunde ist kurz. Sag einmal „einundzwanzig“: Das war 1 Sekunde.', big('1 s')],
      ['Der Sekundenzeiger läuft in 60 Sekunden einmal herum. Dann ist 1 Minute um.', big('60 s = 1 min')],
      ['Mia schafft 75 Sekunden. Ist das mehr als 1 Minute?', big('75 s'), { frage: ['Ja, mehr', 'Nein, weniger'], ok: 0 }],
      ['Ja. 60 Sekunden sind 1 Minute, 15 bleiben übrig: 1 Minute 15 Sekunden.', model('75 s', '60 s', '15 s')],
      ['Die Stoppuhr zeigt das so: vorn die Minuten, hinten die Sekunden.', uhr(1, 15, true)]
    ],
    zeig: [
      ['Ein Lied dauert 2 Minuten und 20 Sekunden. Wie viele Sekunden sind das?', uhr(2, 20, true)],
      ['1 Minute hat 60 Sekunden. 2 Minuten haben 2 · 60 = 120 Sekunden.', model('2 min', '60 s', '60 s')],
      ['Dazu kommen die 20 Sekunden: 120 + 20 = 140.', big('120 s + 20 s = 140 s')],
      ['Das Lied dauert 140 Sekunden. Nicht 220: Eine Minute hat keine 100 Sekunden.', big(['2 min 20 s = 140 s', 'nicht 220 s'])]
    ],
    anders: [
      ['Leg die Sekunden auf einen Strahl. Bei 60 ist 1 Minute voll, bei 120 sind es 2.', strahl(0, 180, 6, [0, 2, 4, 6], [[2, '1 min'], [4, '2 min'], [6, '3 min']])],
      ['Geh von der 2-Minuten-Marke noch 20 Sekunden weiter. Du landest bei 140.', { k: 'sprung', von: 120, spruenge: [20], punkte: ['2 min', '140 s'], bogen: ['+ 20 s'] }],
      ['Also sind 2 Minuten 20 Sekunden dasselbe wie 140 Sekunden.', big('2 min 20 s = 140 s')]
    ],
    gen: [
      // Minuten und Sekunden → Sekunden
      (s, r) => {
        const m = s === 3 ? z(r, 3, 9) : z(r, 1, 5), sek = s === 1 ? aus(r, [0, 30, 10, 20]) : s === 2 ? 5 * z(r, 1, 11) : z(r, 1, 59), n = m * 60 + sek;
        return zahl(`Wie viele Sekunden sind ${minuten(m)}${sek ? ` und ${sek} Sekunden` : ''}?`, n, 's', 'Wie viele Sekunden hat 1 Minute?', `${minuten(m)}: ${m} · 60 s = ${m * 60} s.${sek ? ` Dazu ${sek} s: ${n} s.` : ''}`, uhr(m, sek, true), {
          fallen: fal([m * 100 + sek, 'regel', 'Eine Minute hat nicht 100 Sekunden. Sie hat so viele Sekunden, wie eine Stunde Minuten hat.'], sek > 0 && [m + sek, 'einheit', 'Rechne erst die Minuten in Sekunden um. Erst dann kommen die einzelnen Sekunden dazu.'], sek > 0 && [m * 60, 'schritt', 'Das sind nur die Minuten. Die einzelnen Sekunden kommen noch dazu.'], [m * 6 + sek, 'rechnen', 'Prüfe noch einmal: Wie viele Sekunden hat eine Minute?']),
          ...(sek ? { schritte: [[`Wie viele Sekunden sind ${minuten(m)}?`, m * 60], [`Dazu kommen ${sek} Sekunden. Wie viele sind es zusammen?`, n]] } : {})
        });
      },
      // Sekunden → Minuten und Rest
      (s, r) => {
        let n = s === 1 ? z(r, 61, 119) : s === 2 ? z(r, 121, 299) : z(r, 130, 590); if (n % 60 === 0) n += z(r, 5, 50);
        const m = Math.floor(n / 60), rest = n % 60, volle = [[0, '0']]; for (let i = 1; i <= m + 1; i++) volle.push([2 * i, `${i} min`]);
        if (s === 3) return zahl(`Wie viele volle Minuten stecken in ${n} Sekunden?`, m, 'min', 'Immer 60 Sekunden sind 1 Minute. Wie oft passt die 60 hinein?', `${m} · 60 s = ${m * 60} s. Das passt in ${n} s, ${rest} s bleiben übrig. Es sind ${minuten(m)}.`, big(`${n} s = ▢ min ${rest} s`), {
          fallen: fal(Math.floor(n / 100) !== m && [Math.floor(n / 100), 'regel', 'Eine Minute hat 60 Sekunden, nicht 100.'], [rest, 'begriff', 'Das sind die Sekunden, die übrig bleiben. Gefragt sind die vollen Minuten.'], [m + 1, 'rechnen', `${m + 1} Minuten wären schon ${(m + 1) * 60} Sekunden. Das ist mehr als ${n}.`])
        });
        return zahl(`${n} Sekunden sind ${minuten(m)} und wie viele Sekunden?`, rest, 's', `Wie viele Sekunden sind ${minuten(m)}?`, `${minuten(m)}: ${m} · 60 s = ${m * 60} s. ${n} − ${m * 60} = ${rest}. Es bleiben ${rest} Sekunden.`, strahl(0, 60 * (m + 1), 2 * (m + 1), volle, [[n / 30, `${n} s`]]), {
          fallen: fal([n - m * 100, 'regel', 'Eine Minute hat 60 Sekunden, nicht 100.'], m > 1 && [n - 60, 'schritt', `Es sind ${m} volle Minuten. Zieh ${m * 60} Sekunden ab, nicht nur 60.`], [n - m, 'einheit', `${minuten(m)} ${m === 1 ? 'hat' : 'sind'} ${m * 60} Sekunden. Zieh ${m * 60} ab, nicht ${m}.`]),
          schritte: [[`Wie viele Sekunden sind ${minuten(m)}?`, m * 60], [`Wie viele Sekunden bleiben von ${n} übrig?`, rest]]
        });
      },
      // Zeiten vergleichen
      (s, r) => {
        const [[A], [B]] = mische(r, KINDER), m = z(r, 2, s === 3 ? 4 : 3), sek = s === 3 ? 5 * z(r, 5, 10) : z(r, 5, 55), a = m * 60 + sek;
        const b = s === 1 ? a + aus(r, [-25, -15, -10, 10, 15, 25]) : s === 2 ? a + aus(r, [-5, -2, 0, 0, 3, 6]) : r() < .6 ? z(r, a + 1, m * 100 + sek - 1) : a - z(r, 5, 40), gleich = 'Beide gleich lang', satz = `Rechne ${m} min ${sek} s erst in Sekunden um. Vergleiche dann mit ${b} Sekunden.`;
        return wahl(r, `${A} braucht ${m} min ${sek} s, ${B} braucht ${b} s. Wer hat weniger Zeit gebraucht?`, a < b ? A : a > b ? B : gleich, [[A, 'einheit', satz], [B, 'einheit', satz], [gleich, 'einheit', satz]], 'Rechne beide Zeiten in Sekunden um. Eine Minute hat 60 Sekunden.', `${m} · 60 s + ${sek} s = ${a} s. ${a < b ? `${a} s sind weniger als ${b} s: ${A}.` : a > b ? `${b} s sind weniger als ${a} s: ${B}.` : 'Beide Zeiten sind gleich.'}`, tab([A, `${m} min ${sek} s`], [B, `${b} s`]));
      }
    ]
  });

  // =====================================================================================================
  // Klasse 4: Liter und Tonnen
  // =====================================================================================================
  /** Fallen ohne Doppelte und ohne die richtige Antwort */
  const fa = (n, ...l) => { const da = new Set([n]); return fal(...l).filter(f => !da.has(f[0]) && da.add(f[0])); };

  Fertig('groessen4.liter', {
    merk: 'Ein Liter sind 1 000 Milliliter. Kleine Mengen misst du in Millilitern, große in Litern.',
    clip: [
      ['Für den Teig brauchst du 250 ml Milch. Wie viel ist das?', big('250 ml Milch')],
      ['Der Messbecher hilft. Seine Striche zeigen Milliliter. Am Becher steht das kurz.', becher(250, 1000, 250, 250)],
      ['Ganz oben steht 1 l. Bis dahin passen 1 000 ml hinein.', becher(1000, 1000, 250, 250)],
      ['Der Becher ist halb voll. Wie viele Milliliter sind das?', becher(500, 1000, 250, 250), { frage: ['500 ml', '50 ml'], ok: 0 }],
      ['Die Hälfte von einem Liter sind 500 ml. Das ist ein halber Liter.', big(['1 l = 1 000 ml', 'halber Liter = 500 ml'])],
      ['Merke dir: 1 Liter sind 1 000 Milliliter.', big('1 l = 1 000 ml')]
    ],
    zeig: [
      ['In der Flasche ist 1 l Saft. Mia füllt 3 Gläser mit je 200 ml. Wie viel bleibt in der Flasche?', becher(1000, 1000, 200, 200)],
      ['Liter und Milliliter passen nicht zusammen. Rechne den Liter erst um: 1 l sind 1 000 ml.', big('1 l = 1 000 ml')],
      ['In 3 Gläsern sind 3 · 200 ml = 600 ml.', model('600 ml', '200 ml', '200 ml', '200 ml')],
      ['1 000 ml − 600 ml = 400 ml. So viel Saft bleibt in der Flasche.', becher(400, 1000, 200, 200)]
    ],
    anders: [
      ['Denk in Gläsern: In 1 l stecken 5 Gläser zu 200 ml, denn 5 · 200 ml sind 1 000 ml.', model('1 l', '200 ml', '200 ml', '200 ml', '200 ml', '200 ml')],
      ['3 Gläser sind weg. 2 Gläser bleiben übrig.', model('1 l', 'weg', 'weg', 'weg', '200 ml', '200 ml')],
      ['2 · 200 ml = 400 ml. Das Ergebnis ist dasselbe.', big('2 · 200 ml = 400 ml')]
    ],
    gen: [
      // Messbecher ablesen
      (s, r) => {
        const [max, st, fein] = s === 1 ? aus(r, [[1000, 250, 250], [500, 100, 100]]) : s === 2 ? aus(r, [[1000, 200, 100], [500, 100, 50]]) : aus(r, [[2000, 500, 100], [1000, 200, 50]]);
        const lab = v => v && v % 1000 === 0 && max >= 1000 ? `${v / 1000} l` : `${tsd(v)} ml`;
        if (s === 1) { const ml = st * z(r, 1, max / st);
          return zahl('Wie viele Milliliter sind im Messbecher?', ml, 'ml', 'Schau, bis zu welchem Strich das Wasser reicht. Was steht dort?', `Das Wasser reicht bis zum Strich mit ${lab(ml)}.${ml === 1000 ? ' Das sind 1 000 ml.' : ''}`, becher(ml, max, st, fein), {
            fallen: fa(ml, ml === 1000 && [1, 'einheit', 'Am Strich steht 1 l. Gefragt sind Milliliter. Wie viele Milliliter hat ein Liter?'], [max, 'ablesen', 'Das ist der oberste Strich. Schau, bis wohin das Wasser reicht.']) }); }
        let ml; do ml = fein * z(r, 1, max / fein - 1); while (ml % st === 0);
        const lo = Math.floor(ml / st) * st, k = (ml - lo) / fein;
        return zahl('Wie viele Milliliter sind im Messbecher?', ml, 'ml', `Zwischen ${lab(lo)} und ${lab(lo + st)} sind kleine Striche. Wie viel ist ein kleiner Schritt?`,
          `Von ${lab(lo)} bis ${lab(lo + st)} sind es ${st / fein} kleine Schritte, jeder ist ${fein} ml. ${tsd(lo)} ml + ${k} · ${fein} ml = ${tsd(ml)} ml.`, becher(ml, max, st, fein), {
            fallen: fa(ml, [lo + k * 10, 'ablesen', 'Ein kleiner Schritt ist hier mehr als 10 ml. Wie viele Schritte liegen zwischen zwei Zahlen?'], [lo + k, 'ablesen', 'Ein kleiner Schritt ist hier mehr als 1 ml. Wie viele Schritte liegen zwischen zwei Zahlen?'], [lo + st, 'ablesen', `Bis ${lab(lo + st)} reicht das Wasser nicht ganz. Zähle die kleinen Schritte.`]),
            schritte: [['Wie viele Milliliter ist ein kleiner Schritt?', fein], ['Wie viele Milliliter sind im Messbecher?', ml]]
          });
      },
      // Liter und Milliliter umrechnen
      (s, r) => {
        const L = z(r, s === 2 ? 1 : 2, s === 2 ? 5 : 9), um = '1 l sind 1 000 ml, nicht 100 ml.';
        if (s === 1) { const halb = r() < .2, n = halb ? 500 : L * 1000;
          return zahl(halb ? 'Wie viele Milliliter sind ein halber Liter?' : `Wie viele Milliliter sind ${L} l?`, n, 'ml', 'Wie viele Milliliter sind 1 Liter? Rechne damit weiter.', halb ? '1 l sind 1 000 ml. Die Hälfte davon sind 500 ml.' : `1 l sind 1 000 ml. ${L} l sind ${L} · 1 000 ml = ${tsd(n)} ml.`, big(halb ? 'halber Liter = ▢ ml' : `${L} l = ▢ ml`), {
            fallen: fa(n, halb ? [50, 'einheit', '1 l sind 1 000 ml. Wie viel ist die Hälfte davon?'] : [L * 100, 'einheit', um], !halb && [L * 10, 'einheit', '1 l sind 1 000 ml, nicht 10 ml.']) }); }
        const M = s === 2 ? 50 * z(r, 2, 19) : aus(r, [5, 8, 20, 25, 50, 75, 90]), n = L * 1000 + M;
        return zahl(`Wie viele Milliliter sind ${L} l ${M} ml?`, n, 'ml', 'Rechne erst die Liter in Milliliter um. Dann kommen die übrigen Milliliter dazu.', `${L} l sind ${tsd(L * 1000)} ml. Dazu ${M} ml: ${tsd(n)} ml.`, big(`${L} l ${M} ml = ▢ ml`), {
          fallen: fa(n, s === 3 && [+`${L}${M}`, 'stelle', `Du hast ${L} und ${M} nur hintereinander geschrieben. ${L} l sind aber schon ${tsd(L * 1000)} ml.`], s === 3 && [L * 1000 + +String(M).padEnd(3, '0'), 'stelle', `Das wären ${L} l ${+String(M).padEnd(3, '0')} ml. Es sind aber nur ${M} ml.`],
            [L * 100 + M, 'einheit', um], s === 2 && [L + M, 'operation', `Du hast Liter und Milliliter zusammengezählt. Rechne ${L} l erst in Milliliter um.`]),
          schritte: [[`Wie viele Milliliter sind ${L} l?`, L * 1000], ['Wie viele Milliliter sind es zusammen?', n]]
        });
      },
      // Gläser füllen
      (s, r) => {
        const [A] = aus(r, KINDER);
        if (s === 1) { const V = z(r, 1, 2), g = aus(r, [100, 200, 250, 500]), n = V * 1000 / g;
          return zahl(`In der Kanne ${V === 1 ? 'ist 1 l' : `sind ${V} l`} Saft. Wie viele Gläser zu je ${g} ml kannst du damit füllen?`, n, 'Gläser', `Rechne erst um: Wie viele Milliliter sind ${V} l? Wie oft passen ${g} ml hinein?`, `${V} l sind ${tsd(V * 1000)} ml. ${n} · ${g} ml = ${tsd(V * 1000)} ml. Es sind ${n} Gläser.`, model(`${V} l`, ...(n > 2 ? [`${g} ml`, `${g} ml`, '…'] : [`${g} ml`, '…'])), {
            fallen: fa(n, Number.isInteger(V * 100 / g) && [V * 100 / g, 'einheit', '1 l sind 1 000 ml, nicht 100 ml.'], V === 2 && [1000 / g, 'schritt', 'Das gilt für 1 l. In der Kanne sind aber 2 l.'], [g, 'ablesen', `${g} ml passen in ein Glas. Gefragt ist, wie viele Gläser du füllen kannst.`]),
            schritte: [[`Wie viele Milliliter sind ${V} l?`, V * 1000], [`Wie oft passen ${g} ml in ${tsd(V * 1000)} ml?`, n]]
          }); }
        const V = s === 2 ? 1 : z(r, 2, 3), g = aus(r, s === 2 ? [100, 150, 200, 250] : [150, 200, 250, 300, 400]), n = z(r, 2, Math.min(7, Math.ceil(V * 1000 / g) - 1)), rest = V * 1000 - n * g;
        return zahl(`Von ${V} l Saft gießt ${A} ${n} Gläser mit je ${g} ml ein. Wie viele Milliliter bleiben übrig?`, rest, 'ml', 'Rechne alles in Millilitern. Wie viel Saft ist in den Gläsern zusammen?', `${n} · ${g} ml = ${tsd(n * g)} ml. ${V} l sind ${tsd(V * 1000)} ml. ${tsd(V * 1000)} ml − ${tsd(n * g)} ml = ${tsd(rest)} ml.`, model(`${V} l`, `${n} Gläser`, '?'), {
          fallen: fa(rest, [n * g, 'schritt', 'Das ist der Saft in den Gläsern. Gefragt ist der Rest.'], [V * 1000 - g, 'schritt', `Es sind ${n} Gläser, nicht nur eins. Rechne erst ${n} · ${g} ml.`], [V * 100 - n * g, 'einheit', '1 l sind 1 000 ml, nicht 100 ml.']),
          schritte: [[`Wie viele Milliliter sind in ${n} Gläsern zusammen?`, n * g], [`Wie viele Milliliter bleiben von ${tsd(V * 1000)} ml übrig?`, rest]]
        });
      }
    ]
  });

  Fertig('groessen4.tonne', {
    merk: 'Eine Tonne sind 1 000 Kilogramm. In Tonnen misst du sehr Schweres wie Autos und Elefanten.',
    clip: [
      ['Schild vor der Brücke: eine 3 und ein t. Was heißt das?', big('3 t')],
      ['Der Buchstabe steht für Tonne. In Tonnen misst man sehr Schweres.', big('3 t = 3 Tonnen')],
      ['Eine Tonne sind 1 000 Kilogramm. So viel wiegt ein kleines Auto.', waage('1 t', '1 000 kg')],
      ['Die Brücke trägt also 3 · 1 000 kg = 3 000 kg.', big('3 t = 3 000 kg')],
      ['Ein Lastwagen wiegt 2 500 kg. Darf er über die Brücke?', tab(['Brücke trägt', '3 000 kg'], ['Lastwagen', '2 500 kg']), { frage: ['Ja', 'Nein'], ok: 0 }],
      ['2 500 kg sind weniger als 3 000 kg. Der Lastwagen darf fahren.', waage('2 500 kg', '3 000 kg', 1)],
      ['Vergleichen geht erst, wenn beide dieselbe Einheit haben.', big(['erst umrechnen,', 'dann vergleichen'])]
    ],
    zeig: [
      ['Ein Elefant wiegt 4 t 300 kg. Wie viele Kilogramm sind das?', big('4 t 300 kg = ▢ kg')],
      ['Rechne erst die Tonnen um: Eine Tonne sind 1 000 kg, 4 t sind 4 000 kg.', tab(['t', 'kg'], ['1', '1 000'], ['4', '4 000'])],
      ['Dazu kommen die 300 kg: 4 000 kg + 300 kg = 4 300 kg.', big('4 000 kg + 300 kg = 4 300 kg')],
      ['Der Elefant wiegt 4 300 kg. Das ist so viel wie 4 kleine Autos und noch 300 kg dazu.', model('4 300 kg', '1 000 kg', '1 000 kg', '1 000 kg', '1 000 kg', '300 kg')]
    ],
    anders: [
      ['Trag das Gewicht in eine Tafel ein. Vorn stehen die Tonnen, die Kilogramm haben drei Plätze.', tab(['t', '100 kg', '10 kg', '1 kg'], ['4', '3', '0', '0'])],
      ['Lies die Ziffern hintereinander: 4 300 kg.', big('4 300 kg')],
      ['Bei 4 t 30 kg bleibt ein Platz leer. Dort steht eine Null: 4 030 kg.', tab(['t', '100 kg', '10 kg', '1 kg'], ['4', '0', '3', '0'])]
    ],
    gen: [
      // Tonnen → Kilogramm
      (s, r) => {
        const T = z(r, 2, 9), um = 'Eine Tonne sind 1 000 kg, nicht 100 kg.';
        if (s === 1 || s === 3 && r() < .3) { const halb = s === 1 && r() < .2, G = s === 3 ? z(r, 12, 40) : T, n = halb ? 500 : G * 1000;
          return zahl(halb ? 'Wie viele Kilogramm sind eine halbe Tonne?' : `Wie viele Kilogramm sind ${G} t?`, n, 'kg', 'Wie viele Kilogramm hat eine Tonne? Rechne damit weiter.', halb ? 'Eine Tonne sind 1 000 kg. Die Hälfte davon sind 500 kg.' : `Eine Tonne sind 1 000 kg. ${G} t sind ${G} · 1 000 kg = ${tsd(n)} kg.`, big(halb ? 'halbe Tonne = ▢ kg' : `${G} t = ▢ kg`), {
            fallen: fa(n, halb ? [50, 'einheit', 'Eine Tonne sind 1 000 kg, nicht 100 kg. Nimm davon die Hälfte.'] : [G * 100, 'einheit', um], !halb && [G * 10, 'einheit', 'Eine Tonne sind 1 000 kg, nicht 10 kg.']) }); }
        const K = s === 2 ? 50 * z(r, 2, 19) : aus(r, [5, 8, 20, 40, 50, 75, 90]), n = T * 1000 + K, voll = +String(K).padEnd(3, '0');
        return zahl(`Wie viele Kilogramm sind ${T} t ${K} kg?`, n, 'kg', 'Rechne erst die Tonnen in Kilogramm um. Dann kommen die übrigen Kilogramm dazu.', `${T} t sind ${tsd(T * 1000)} kg. Dazu ${K} kg: ${tsd(n)} kg.`, big(`${T} t ${K} kg = ▢ kg`), {
          fallen: fa(n, s === 3 && [+`${T}${K}`, 'stelle', `Du hast ${T} und ${K} nur hintereinander geschrieben. ${T} t sind aber schon ${tsd(T * 1000)} kg.`], s === 3 && [T * 1000 + voll, 'stelle', `Das wären ${T} t ${voll} kg. Es sind aber nur ${K} kg.`],
            [T * 100 + K, 'einheit', um], s === 2 && [T + K, 'operation', `Du hast Tonnen und Kilogramm zusammengezählt. Rechne ${T} t erst in Kilogramm um.`]),
          schritte: [[`Wie viele Kilogramm sind ${T} t?`, T * 1000], ['Wie viele Kilogramm sind es zusammen?', n]]
        });
      },
      // Kilogramm → Tonnen, bis zur nächsten Tonne, Rest
      (s, r) => {
        const T = z(r, 2, s === 1 ? 9 : 6);
        if (s === 1) return zahl(`Wie viele Tonnen sind ${tsd(T * 1000)} kg?`, T, 't', 'Immer 1 000 kg sind eine Tonne. Wie oft stecken 1 000 kg darin?', `${T} · 1 000 kg = ${tsd(T * 1000)} kg. Das sind ${T} t.`, big(`${tsd(T * 1000)} kg = ▢ t`), {
          fallen: fa(T, [T * 10, 'einheit', 'Eine Tonne sind 1 000 kg, nicht 100 kg.'], [T * 1000, 'einheit', 'Das sind die Kilogramm. Gefragt sind Tonnen.']) });
        if (s === 2) { const K = 50 * z(r, 1, 19), n = T * 1000 + K, rest = 1000 - K, ziel = (T + 1) * 1000;
          return zahl(`Auf dem Lastwagen liegen ${tsd(n)} kg Sand. Wie viele Kilogramm fehlen noch bis ${T + 1} t?`, rest, 'kg', `Rechne ${T + 1} t erst in Kilogramm um. Ergänze dann bis dorthin.`, `${T + 1} t sind ${tsd(ziel)} kg. Von ${tsd(n)} kg bis ${tsd(ziel)} kg fehlen ${rest} kg.`, model(`${T + 1} t`, `${tsd(n)} kg`, '?'), {
            fallen: fa(rest, [K, 'ablesen', `Das sind die Kilogramm über ${T} t. Gefragt ist, was bis ${T + 1} t noch fehlt.`], K % 100 > 0 && [rest + 100, 'rechnen', `Prüfe: ${tsd(n)} + ${tsd(rest + 100)} ist mehr als ${tsd(ziel)}.`], [ziel, 'schritt', `Das sind ${T + 1} t in Kilogramm. Gefragt ist, was von ${tsd(n)} kg bis dorthin fehlt.`]),
            schritte: [[`Wie viele Kilogramm sind ${T + 1} t?`, ziel], [`Wie viele Kilogramm fehlen von ${tsd(n)} kg bis dorthin?`, rest]]
          }); }
        const K = aus(r, [5, 20, 40, 75, 80, 250, 400, 650]), n = T * 1000 + K, was = aus(r, T <= 3 ? ['Ein Elefant', 'Ein Nashorn', 'Ein Lastwagen', 'Ein Traktor', 'Ein kleiner Bus'] : ['Ein Elefant', 'Ein Lastwagen', 'Ein Traktor', 'Ein kleiner Bus']), voll = +String(K).padEnd(3, '0');
        return zahl(`${was} wiegt ${tsd(n)} kg. Das sind ${T} t und wie viele Kilogramm?`, K, 'kg', `Wie viele Kilogramm sind ${T} t? Was bleibt dann noch übrig?`, `${T} t sind ${tsd(T * 1000)} kg. ${tsd(n)} kg − ${tsd(T * 1000)} kg = ${K} kg.`, big(`${tsd(n)} kg = ${T} t ▢ kg`), {
          fallen: fa(K, K < 100 && [voll, 'stelle', `Die Kilogramm haben drei Plätze. Dort steht ${dr(K)}, nicht ${voll}. Lies noch einmal genau.`], [n - T * 100, 'einheit', `${T} t sind ${tsd(T * 1000)} kg, nicht ${T * 100} kg.`], [1000 - K, 'ablesen', `Das fehlt bis ${T + 1} t. Gefragt ist, was über ${T} t hinausgeht.`]),
          schritte: [[`Wie viele Kilogramm sind ${T} t?`, T * 1000], [`Wie viele Kilogramm bleiben von ${tsd(n)} kg übrig?`, K]]
        });
      },
      // Darf das Fahrzeug über die Brücke?
      (s, r) => {
        const T = z(r, 3, 9), ja = 'Ja, das passt', nein = 'Nein, zu schwer', was = aus(r, T < 6 ? ['Lastwagen', 'Traktor', 'Lieferwagen'] : ['Lastwagen', 'Traktor', 'Bus']);
        const K = aus(r, [20, 40, 60, 80, 90, 350, 550, 750, 950]), grenze = s === 3 ? T * 1000 + 100 * z(r, 1, 9) : T * 1000, n = s === 1 ? grenze + 500 * aus(r, [-2, -1, 1, 2, 3]) : s === 2 ? grenze + 50 * aus(r, [-4, -3, -2, -1, 1, 2, 3, 4]) : T * 1000 + K;
        const gt = s === 3 ? `${tsd(grenze)} kg` : `${T} t`, txt = s === 3 ? `${T} t ${K} kg` : `${tsd(n)} kg`, satz = s === 3 ? `${txt} sind ${tsd(n)} kg. Vergleiche das mit ${tsd(grenze)} kg.` : `${T} t sind ${tsd(grenze)} kg. Vergleiche das mit ${tsd(n)} kg.`;
        return wahl(r, `Die Brücke trägt ${gt}. Der ${was} wiegt ${txt}. Darf er hinüber?`, n <= grenze ? ja : nein, [[ja, 'einheit', satz], [nein, 'einheit', satz]], 'Vergleichen kannst du erst, wenn beide Gewichte in Kilogramm dastehen.',
          `${s === 3 ? `${txt} sind ${tsd(n)} kg` : `${T} t sind ${tsd(grenze)} kg`}. ${tsd(n)} kg sind ${n < grenze ? 'weniger' : 'mehr'} als ${tsd(grenze)} kg. ${n < grenze ? 'Er darf fahren.' : 'Er ist zu schwer.'}`, tab(['Brücke trägt', gt], [was, txt]));
      }
    ]
  });

  // =====================================================================================================
  // Klasse 4: Kommaschreibweise und Zeit
  // =====================================================================================================
  const DATIV = { m: 'Metern', cm: 'Zentimetern', mm: 'Millimetern', km: 'Kilometern', kg: 'Kilogramm', g: 'Gramm', l: 'Litern', ml: 'Millilitern', t: 'Tonnen' };
  const PLATZ = { 10: 'einen Platz', 100: 'zwei Plätze', 1000: 'drei Plätze' }, EINS = { m: '1 m', cm: '1 cm', km: '1 km', kg: '1 kg', l: '1 l', t: 'Eine Tonne' };
  /** Schreibweise mit Komma aus der kleinen Einheit. voll: alle Plätze, sonst ohne Nullen am Ende */
  const mitKomma = (n, f, G, voll) => { const h = String(n % f).padStart(String(f).length - 1, '0'); return `${Math.floor(n / f)},${voll ? h : h.replace(/0+$/, '') || '0'} ${G}`; };
  /** Aufgabe: Kommazahl → kleine Einheit. n in der kleinen Einheit, f: Umrechnungszahl, G und K: große und kleine Einheit */
  const kommaZuKlein = (n, f, G, K, voll) => {
    const E = Math.floor(n / f), C = n % f, pl = String(f).length - 1, txt = mitKomma(n, f, G, voll), lang = mitKomma(n, f, G, true), ziff = txt.split(',')[1].split(' ')[0], kurz = ziff.length < pl;
    const lies = kurz ? +ziff : +(ziff.replace(/^0+/, '').padEnd(pl, '0')); // so liest, wer die Plätze hinter dem Komma nicht beachtet
    return zahl(`Wie viele ${NAME[K]} sind ${txt}?`, n, K, kurz ? `Hinter das Komma gehören ${PLATZ[f]}. Fülle hinten mit Nullen auf.` : `Das Komma trennt ${NAME[G]} und ${NAME[K]}. Wie viele ${NAME[K]} sind ${EINS[G].replace('Eine', 'eine')}?`,
      `${kurz ? `${txt} heißt ${lang}. ` : ''}${E ? `${E} ${G} sind ${tsd(E * f)} ${K}. Dazu ${C} ${K}: ${tsd(n)} ${K}.` : `Vor dem Komma steht 0. Hinter dem Komma stehen ${C} ${K}.`}`, big(`${txt} = ▢ ${K}`), {
        fallen: fa(n, lies !== C && [E * f + lies, 'stelle', kurz ? `Du hast die Plätze nicht aufgefüllt. Hinter das Komma gehören ${PLATZ[f]}. Fülle hinten mit Nullen auf.` : `Hinter dem Komma steht ${ziff}, nicht ${lies}. Lies die Ziffern noch einmal genau.`],
          E && f === 100 && [E * 1000 + C, 'einheit', `${EINS[G]} sind 100 ${K}, nicht 1 000 ${K}.`], E && f === 1000 && n % 10 === 0 && [n / 10, 'einheit', `${EINS[G]} sind 1 000 ${K}, nicht 100 ${K}.`], E && f === 10 && [E * 100 + C, 'einheit', `${EINS[G]} sind 10 ${K}, nicht 100 ${K}.`],
          E && !kurz && C >= f / 10 && [E + C, 'operation', `Du hast ${NAME[G]} und ${NAME[K]} zusammengezählt. Rechne ${E} ${G} erst in ${NAME[K]} um.`], !E && [f + C, 'ablesen', `Vor dem Komma steht eine 0. Es gibt hier nur ${NAME[K]}.`]),
        ...(E ? { schritte: [[`Wie viele ${NAME[K]} sind ${E} ${G}?`, E * f], [`Wie viele ${NAME[K]} stehen hinter dem Komma${kurz ? `, wenn du auf ${PLATZ[f]} auffüllst` : ''}?`, C], [`Wie viele ${NAME[K]} sind es zusammen?`, n]] } : {})
      });
  };
  /** Aufgabe: zwei Einheiten → eine Zahl mit Komma */
  const zuKomma = (n, f, G, K) => {
    const E = Math.floor(n / f), C = n % f, pl = String(f).length - 1, lang = mitKomma(n, f, G, true), luecke = C < f / 10;
    const irr = x => [(E * f + x) / f, 'stelle', `${mitKomma(E * f + x, f, G, false)} heißt ${mitKomma(E * f + x, f, G, true)}. Das wären ${x} ${K}, nicht ${C} ${K}.`];
    return zahl(E ? `Schreibe mit Komma: ${E} ${G} ${C} ${K}.` : `Schreibe in ${DATIV[G]} mit Komma: ${C} ${K}.`, n / f, G, `Vor das Komma kommen die ${NAME[G]}. Dahinter haben die ${NAME[K]} ${PLATZ[f]}.`,
      `${E ? `${E} ${G} vor dem Komma` : `Weniger als ${EINS[G].replace('Eine', 'eine')}: vor dem Komma steht 0`}, dahinter ${C} ${K}${luecke ? ` auf ${pl === 2 ? 'zwei' : 'drei'} Plätzen` : ''}: ${lang}.${mitKomma(n, f, G, false) !== lang ? ` Kurz: ${mitKomma(n, f, G, false)}.` : ''}`, tab([G, K], [`${E}`, `${C}`]), {
        fallen: fa(n / f, luecke && irr(+String(C).padEnd(pl, '0')), luecke && pl === 3 && C < 10 && irr(C * 10), [n, 'einheit', `Das ist alles in ${DATIV[K]}. Gefragt sind ${NAME[G]} mit Komma.`],
          !E && !luecke && f > 10 && [C * 10 / f, 'stelle', `${C} ${K} sind weniger als ${EINS[G].replace('Eine', 'eine')}. Vor dem Komma steht deshalb eine 0.`])
      });
  };
  /** Aufgabe: Welche von zwei Größen ist mehr? a, b: [Text, Wert in der kleinen Einheit K] */
  const vergleich = (r, frage, a, b, K, gleich) => {
    const [[ta, na], [tb, nb]] = mische(r, [a, b]), um = [[ta, na], [tb, nb]].filter(([t, n]) => t !== `${tsd(n)} ${K}`).map(([t, n]) => `${t} sind ${tsd(n)} ${K}`).join(', '), satz = `Rechne beide erst in ${NAME[K]} um. Vergleiche dann noch einmal.`;
    return wahl(r, `${frage}: ${ta} oder ${tb}?`, na > nb ? ta : na < nb ? tb : gleich, [[ta, 'stelle', satz], [tb, 'stelle', satz], [gleich, 'stelle', satz]], `Rechne beide in ${NAME[K]} um. Dann kannst du vergleichen.`,
      `${um}. ${na === nb ? 'Das ist gleich viel.' : `${tsd(Math.max(na, nb))} ${K} sind mehr als ${tsd(Math.min(na, nb))} ${K}.`}`, big([ta, tb]));
  };

  Fertig('groessen4.laenge', {
    merk: 'Das Komma trennt zwei Einheiten: 1,25 m sind 1 m 25 cm. Die Zentimeter haben zwei Plätze.',
    clip: [
      ['Auf dem Maßband steht 1,32 m. Was heißt das Komma?', big('1,32 m')],
      ['Es trennt wie beim Geld: links Meter, rechts Zentimeter.', tab(['m', 'cm'], ['1', '32'])],
      ['Ein Meter hat 100 cm. Darum haben die Zentimeter zwei Plätze.', big(['1 m = 100 cm', '1,32 m = 132 cm'])],
      ['Ben ist 1,5 m groß. Wie viele Zentimeter stehen hinter dem Komma?', big('1,5 m'), { frage: ['50 cm', '5 cm'], ok: 0 }],
      ['Die 5 steht vorn, bei den Zehnern. Das sind 50 cm.', tab(['m', '10 cm', '1 cm'], ['1', '5', ' '])],
      ['Also ist 1,5 m dasselbe wie 1,50 m. 1 m 5 cm schreibt man 1,05 m.', tab(['', 'm', '10 cm', '1 cm'], ['1,5 m', '1', '5', '0'], ['1,05 m', '1', '0', '5'])],
      ['Das Komma trennt immer zwei Einheiten. Nur die Plätze wechseln.', tab(['mit Komma', 'heißt'], ['1,32 m', '1 m 32 cm'], ['2,500 km', '2 km 500 m'], ['4,7 cm', '4 cm 7 mm'])]
    ],
    zeig: [
      ['Ben ist 1,4 m groß, Ali 1,38 m. Wer ist größer?', tab(['Ben', '1,4 m'], ['Ali', '1,38 m'])],
      ['Vorsicht: 38 sieht größer aus als 4. Aber die Zentimeter haben zwei Plätze.', big(['1,4 m', '1,38 m'])],
      ['Schreib beide mit zwei Plätzen: 1,4 m ist 1,40 m.', big('1,4 m = 1,[40] m')],
      ['Jetzt vergleichst du die Zentimeter: 40 cm sind mehr als 38 cm.', tab(['', 'm', 'cm'], ['Ben', '1', '40'], ['Ali', '1', '38'])],
      ['Ben ist größer, und zwar um 2 cm.', big(['140 cm − 138 cm', '= 2 cm'])]
    ],
    anders: [
      ['Rechne beide Längen in Zentimeter um: 1,4 m sind 140 cm, 1,38 m sind 138 cm.', tab(['Ben', '1,4 m', '140 cm'], ['Ali', '1,38 m', '138 cm'])],
      ['Auf dem Maßband liegt 140 weiter rechts als 138. Ben ist größer.', strahl(130, 142, 12, [[0, '130'], [5, '135'], [10, '140']], [[8, 'Ali'], [10, 'Ben']])]
    ],
    gen: [
      // Länge mit Komma → kleine Einheit
      (s, r) => {
        const E = z(r, 1, s === 3 ? 9 : 3), art = s === 2 ? aus(r, ['luecke', 'kurz', 'null']) : s === 3 ? aus(r, ['voll', 'luecke', 'kurz', 'kurz2', 'null']) : '';
        if (s === 1) return r() < .3 ? kommaZuKlein(z(r, 1, 9) * 10 + z(r, 1, 9), 10, 'cm', 'mm', true) : kommaZuKlein(E * 100 + z(r, 11, 99), 100, 'm', 'cm', true);
        if (s === 2) return art === 'luecke' ? kommaZuKlein(E * 100 + z(r, 1, 9), 100, 'm', 'cm', true) : art === 'kurz' ? kommaZuKlein(E * 100 + 10 * z(r, 1, 9), 100, 'm', 'cm', false) : kommaZuKlein(z(r, 11, 99), 100, 'm', 'cm', true);
        return art === 'voll' ? kommaZuKlein(E * 1000 + 50 * z(r, 2, 19), 1000, 'km', 'm', true) : art === 'luecke' ? kommaZuKlein(E * 1000 + aus(r, [5, 20, 50, 75, 80]), 1000, 'km', 'm', true)
          : art === 'kurz' ? kommaZuKlein(E * 1000 + 100 * z(r, 1, 9), 1000, 'km', 'm', false) : art === 'kurz2' ? kommaZuKlein(E * 1000 + 10 * aus(r, [15, 25, 35, 45, 65, 75, 85]), 1000, 'km', 'm', false) : kommaZuKlein(100 * z(r, 1, 9), 1000, 'km', 'm', false);
      },
      // zwei Einheiten → Länge mit Komma
      (s, r) => {
        const E = z(r, 1, s === 3 ? 9 : 3);
        if (s === 1) return r() < .3 ? zuKomma(z(r, 1, 9) * 10 + z(r, 1, 9), 10, 'cm', 'mm') : zuKomma(E * 100 + z(r, 11, 99), 100, 'm', 'cm');
        if (s === 2) return r() < .6 ? zuKomma(E * 100 + z(r, 1, 9), 100, 'm', 'cm') : zuKomma(z(r, 11, 99), 100, 'm', 'cm');
        return r() < .7 ? zuKomma(E * 1000 + aus(r, [5, 50, 75, 250, 400, 850]), 1000, 'km', 'm') : zuKomma(aus(r, [80, 400, 650, 750]), 1000, 'km', 'm');
      },
      // Längen vergleichen
      (s, r) => {
        const E = z(r, 1, s === 3 ? 9 : 2), d = z(r, 1, 9), lang = 'Was ist länger', gleich = 'Beide sind gleich lang';
        if (s === 1) { const a = E * 100 + z(r, 31, 99), b = a + aus(r, [-30, -12, -5, 4, 9, 25]); return vergleich(r, lang, [met(a), a], [r() < .5 ? met(b) : `${b} cm`, b], 'cm', gleich); }
        if (s === 2) { const a = E * 100 + 10 * d, b = aus(r, [a - 2, a - 7, a + 3, a + 6, a, E * 100 + d]); return vergleich(r, lang, [`${E},${d} m`, a], [met(b), b], 'cm', gleich); }
        const a = E * 1000 + 100 * d, b = aus(r, [a - 50, a - 150, a + 50, a + 250, a, E * 1000 + 10 * d]);
        return vergleich(r, lang, [`${E},${d} km`, a], [r() < .5 ? `${tsd(b)} m` : k3(b, 'km'), b], 'm', gleich);
      }
    ]
  });

  Fertig('groessen4.gewichtkomma', {
    merk: 'Bei Kilogramm, Litern und Tonnen stehen hinter dem Komma drei Plätze: 2,050 kg sind 2 kg 50 g.',
    clip: [
      ['Auf der Flasche steht 1,5 l. Wie viele Milliliter sind das?', big('1,5 l')],
      ['1 l sind 1 000 ml. Darum gehören hinter das Komma drei Plätze.', tab(['l', 'ml'], ['1', '500'])],
      ['Die 5 steht vorn, bei den Hundertern: 500 ml. Zusammen sind es 1 500 ml.', tab(['l', '100 ml', '10 ml', '1 ml'], ['1', '5', '0', '0'])],
      ['Das Mehl wiegt 2,050 kg. Wie viel Gramm stehen hinter dem Komma?', big('2,050 kg'), { frage: ['50 g', '500 g'], ok: 0 }],
      ['050 heißt 50 g. Die Null hält vorn den Platz frei.', tab(['kg', 'g'], ['2', '050'])],
      ['Weniger als 1 kg? Dann steht vorn eine Null: 250 g sind 0,250 kg.', big(['250 g', '= 0,250 kg'])],
      ['Kilogramm, Liter und Tonnen: immer drei Plätze.', tab(['1 kg', '1 000 g'], ['1 l', '1 000 ml'], ['1 t', '1 000 kg'])]
    ],
    zeig: [
      ['Auf der Saftflasche steht 0,75 l. Wie viele Milliliter sind das?', big('0,75 l = ▢ ml')],
      ['Hinter das Komma gehören drei Plätze. Fülle hinten mit einer Null auf: 0,750 l.', big('0,75 l = 0,75[0] l')],
      ['Vor dem Komma steht 0: kein ganzer Liter. Hinter dem Komma stehen 750 ml.', tab(['l', 'ml'], ['0', '750'])],
      ['0,75 l sind also 750 ml. Das ist weniger als 1 l.', becher(750, 1000, 250, 250)]
    ],
    anders: [
      ['Trag die Ziffern in eine Tafel ein. Gleich hinter dem Komma stehen die Hunderter der Milliliter.', tab(['l', '100 ml', '10 ml', '1 ml'], ['0', '7', '5', ' '])],
      ['Die 7 steht bei den Hundertern, die 5 bei den Zehnern: 700 ml + 50 ml = 750 ml.', big('700 ml + 50 ml = 750 ml')],
      ['Der leere Platz bekommt eine Null. So liest du 750 ml direkt ab.', tab(['l', '100 ml', '10 ml', '1 ml'], ['0', '7', '5', '0'])]
    ],
    gen: [
      // Gewicht oder Menge mit Komma → kleine Einheit
      (s, r) => {
        const [G, K] = aus(r, s === 3 ? [['kg', 'g'], ['l', 'ml'], ['t', 'kg'], ['t', 'kg']] : [['kg', 'g'], ['l', 'ml']]), E = z(r, 1, 9);
        if (s === 1) return kommaZuKlein(E * 1000 + 50 * z(r, 2, 19), 1000, G, K, true);
        if (s === 2) return kommaZuKlein(aus(r, [0, 0, 1, 2, 3]) * 1000 + aus(r, [500, 250, 750, 200, 300, 400, 600, 800, 330, 150, 450]), 1000, G, K, false);
        return G === 't' ? kommaZuKlein(Math.max(E, 2) * 1000 + aus(r, [100 * z(r, 1, 9), 50, 80, 250]), 1000, G, K, false) : r() < .5 ? kommaZuKlein(E * 1000 + aus(r, [5, 8, 20, 50, 75, 80]), 1000, G, K, true) : kommaZuKlein(E * 1000 + aus(r, [20, 50, 80]), 1000, G, K, false);
      },
      // zwei Einheiten → Zahl mit Komma
      (s, r) => {
        const [G, K] = aus(r, s === 3 ? [['kg', 'g'], ['l', 'ml'], ['t', 'kg']] : [['kg', 'g'], ['l', 'ml']]), E = z(r, 1, 9);
        if (s === 1) return zuKomma(E * 1000 + 50 * z(r, 2, 19), 1000, G, K);
        if (s === 2) return r() < .6 ? zuKomma(aus(r, [125, 250, 330, 400, 500, 750]), 1000, G, K) : zuKomma(E * 1000 + 100 * z(r, 1, 9), 1000, G, K);
        return zuKomma((r() < .75 ? (G === 't' ? Math.max(E, 2) : E) : 0) * 1000 + aus(r, [5, 20, 30, 50, 75, 80]), 1000, G, K);
      },
      // vergleichen
      (s, r) => {
        const [G, K, frage, gleich] = aus(r, [['kg', 'g', 'Was ist schwerer', 'Beide sind gleich schwer'], ['l', 'ml', 'Was ist mehr', 'Beides ist gleich viel'], ...(s === 3 ? [['t', 'kg', 'Was ist schwerer', 'Beide sind gleich schwer']] : [])]), E = z(r, s === 2 ? 0 : 1, s === 1 ? 4 : 6), d = z(r, 1, 9);
        if (s === 1) { const a = E * 1000 + 50 * z(r, 7, 19), b = a + aus(r, [-300, -150, -50, 50, 200, 450]); return vergleich(r, frage, [k3(a, G), a], [`${tsd(b)} ${K}`, b], K, gleich); }
        if (s === 2) { const a = E * 1000 + 100 * d, b = aus(r, [a, a - 50, a + 50, a + 150, E * 1000 + 10 * d, E * 1000 + 10 * d + 5]); return vergleich(r, frage, [`${E},${d} ${G}`, a], [`${tsd(b)} ${K}`, b], K, gleich); }
        const a = E * 1000 + 10 * d, b = aus(r, [a, a + 30, a - 5, E * 1000 + 100 * d, E * 1000 + d, a + 150]);
        return vergleich(r, frage, [`${E},0${d} ${G}`, a], [`${tsd(b)} ${K}`, b], K, gleich);
      }
    ]
  });

  /** Dauer in Worten: 1 Stunde wird ausgeschrieben, damit es beim Vorlesen stimmt */
  const dau = (h, m) => `${h === 1 ? '1 Stunde' : `${h} h`}${m ? ` ${m} min` : ''}`;
  Fertig('groessen4.zeit', {
    merk: 'Eine Stunde hat 60 Minuten, ein Tag hat 24 Stunden. Getauscht wird bei 60, nicht bei 100.',
    clip: [
      ['Ein Film dauert 100 Minuten. Wie viele Stunden sind das?', big('100 min')],
      ['Bei der Zeit ist vieles anders: Eine Stunde hat 60 Minuten, nicht 100.', uhr(1, 0)],
      ['Nimm von 100 Minuten eine volle Stunde weg: 100 − 60 = 40.', model('100 min', '60 min', '40 min')],
      ['Der Film dauert also 1 Stunde und 40 Minuten.', big(['100 min', '= 1 h 40 min'])],
      ['Und zurück: Wie viele Minuten sind 2 h 10 min?', big('2 h 10 min = ▢ min'), { frage: ['130 min', '210 min'], ok: 0 }],
      ['2 Stunden sind 2 · 60 = 120 Minuten. Dazu 10 Minuten: 130 Minuten.', model('130 min', '60 min', '60 min', '10 min')],
      ['Genauso: Eine Minute hat 60 Sekunden. Ein Tag hat 24 Stunden.', tab(['1 min', '60 s'], ['1 h', '60 min'], ['1 Tag', '24 h'])]
    ],
    zeig: [
      ['Bis zur Hütte wandert ihr 1 Stunde 30 Minuten, danach noch 45 Minuten. Wie lange seid ihr unterwegs?', tab(['bis zur Hütte', '1 h 30 min'], ['danach', '45 min'])],
      ['Rechne die Minuten zusammen: 30 min + 45 min = 75 min.', big('30 min + 45 min = 75 min')],
      ['75 Minuten sind mehr als eine Stunde. Tausche 60 Minuten in eine Stunde: Es bleiben 15 Minuten.', model('75 min', '60 min', '15 min')],
      ['Zur ersten Stunde kommt die getauschte dazu. Ihr seid 2 Stunden 15 Minuten unterwegs.', big(['1 h 30 min + 45 min', '= 2 h 15 min'])]
    ],
    anders: [
      ['Rechne alles in Minuten: 1 Stunde 30 Minuten sind 60 + 30 = 90 Minuten.', big('1 h 30 min = 90 min')],
      ['90 min + 45 min = 135 min. Auf dem Strahl siehst du die vollen Stunden bei 60 und 120.', strahl(0, 180, 12, [[0, '0'], [4, '60'], [8, '120'], [12, '180']], [[9, '135']])],
      ['Zwei volle Stunden sind 120 Minuten. 135 − 120 = 15. Also 2 Stunden 15 Minuten.', big('135 min = 2 h 15 min')]
    ],
    gen: [
      // große Einheit → kleine Einheit
      (s, r) => {
        const sechzig = 'Eine Stunde hat 60 Minuten, nicht 100.';
        if (s === 1) { const [wort, n] = aus(r, [['eine halbe Stunde', 30], ['eine Viertelstunde', 15], ['eine Dreiviertelstunde', 45], ...[2, 3, 4, 5, 6].map(h => [`${h} h`, h * 60])]), H = n / 60;
          return zahl(`Wie viele Minuten sind ${wort}?`, n, 'min', 'Eine Stunde hat 60 Minuten. Rechne damit weiter.', n < 60 ? `Eine Stunde hat 60 Minuten. ${gross(wort)} sind ${n} Minuten.` : `Eine Stunde hat 60 Minuten. ${H} · 60 min = ${n} min.`, big(`${wort} = ▢ min`), {
            fallen: fa(n, n < 60 ? [n / 60 * 100, 'einheit', sechzig] : [H * 100, 'einheit', sechzig], n >= 60 && [H * 10, 'einheit', 'Eine Stunde hat 60 Minuten, nicht 10.'], n === 45 && [30, 'begriff', 'Das ist eine halbe Stunde. Drei Viertel sind 3 · 15 Minuten.']) }); }
        if (s === 2) { const H = z(r, 1, 4), M = 5 * z(r, 1, 11), n = H * 60 + M;
          return zahl(`Wie viele Minuten sind ${dau(H, M)}?`, n, 'min', 'Rechne erst die Stunden in Minuten um. Dann kommen die übrigen Minuten dazu.', `${stunden(H)}: ${H} · 60 min = ${H * 60} min. Dazu ${M} min: ${n} min.`, model('?', ...Array(H).fill('60 min'), `${M} min`), {
            fallen: fa(n, [H * 100 + M, 'einheit', sechzig], [H * 60, 'schritt', 'Das sind nur die Stunden. Die einzelnen Minuten kommen noch dazu.'], [H + M, 'operation', 'Du hast Stunden und Minuten zusammengezählt. Rechne die Stunden erst um.']),
            schritte: [[`Wie viele Minuten sind ${stunden(H)}?`, H * 60], ['Wie viele Minuten sind es zusammen?', n]]
          }); }
        const D = z(r, 2, 7), H = r() < .5 ? 0 : z(r, 2, 11), n = D * 24 + H;
        return zahl(`Wie viele Stunden sind ${D} Tage${H ? ` und ${H} Stunden` : ''}?`, n, 'h', 'Ein Tag hat 24 Stunden. Rechne damit weiter.', `Ein Tag hat 24 Stunden. ${D} · 24 h = ${D * 24} h.${H ? ` Dazu ${H} h: ${n} h.` : ''}`, model('?', ...(D <= 4 ? Array(D).fill('24 h') : ['24 h', '24 h', '…', '24 h']), ...(H ? [`${H} h`] : [])), {
          fallen: fa(n, [D * 12 + H, 'einheit', 'Ein Tag hat 24 Stunden. 12 Stunden sind nur ein halber Tag.'], [D * 60 + H, 'einheit', 'Ein Tag hat 24 Stunden. Die 60 gilt für Minuten und Sekunden.'], H && [D * 24, 'schritt', 'Das sind nur die Tage. Die einzelnen Stunden kommen noch dazu.']),
          schritte: H ? [[`Wie viele Stunden sind ${D} Tage?`, D * 24], ['Wie viele Stunden sind es zusammen?', n]] : [[`Wie viel ist ${D} · 20?`, D * 20], [`Wie viel ist ${D} · 4?`, D * 4], [`Wie viele Stunden sind ${D} Tage?`, n]]
        });
      },
      // kleine Einheit → große Einheit mit Rest
      (s, r) => {
        if (s === 1) { const H = z(r, 2, 6); return zahl(`Wie viele Stunden sind ${H * 60} Minuten?`, H, 'h', 'Immer 60 Minuten sind eine Stunde. Wie oft stecken 60 darin?', `${H} · 60 min = ${H * 60} min. Das sind ${H} Stunden.`, big(`${H * 60} min = ▢ h`), {
          fallen: fa(H, Number.isInteger(H * 60 / 100) && [H * 60 / 100, 'einheit', 'Eine Stunde hat 60 Minuten, nicht 100.'], [H * 6, 'einheit', 'Eine Stunde hat 60 Minuten, nicht 10.'], [H * 60, 'ablesen', 'Das sind die Minuten. Gefragt sind Stunden.']) }); }
        if (s === 2 || r() < .5) { const H = z(r, 1, s === 2 ? 2 : 4), M = 5 * z(r, 1, 11), n = H * 60 + M, was = aus(r, ['Der Film dauert', 'Das Spiel dauert', 'Die Fahrt dauert', 'Die Probe dauert']), hat = H === 1 ? 'hat eine Stunde' : `haben ${H} Stunden`;
          return zahl(`${was} ${n} Minuten. Das sind ${stunden(H)} und wie viele Minuten?`, M, 'min', `Wie viele Minuten ${hat}? Was bleibt dann übrig?`, `${H === 1 ? 'Eine Stunde hat 60 min' : `${H} Stunden: ${H} · 60 min = ${H * 60} min`}. ${n} − ${H * 60} = ${M}. Es bleiben ${M} Minuten.`, model(`${n} min`, ...Array(H).fill('60 min'), '?'), {
            fallen: fa(M, [n - H * 100, 'einheit', 'Eine Stunde hat 60 Minuten, nicht 100.'], n >= 100 && [n % 100, 'einheit', 'Eine Stunde hat 60 Minuten, nicht 100.'], [n, 'ablesen', `Das ist die ganze Dauer. ${H === 1 ? 'Eine Stunde davon ist' : `${H} Stunden davon sind`} schon ${H * 60} Minuten.`]),
            schritte: [[`Wie viele Minuten ${hat}?`, H * 60], [`Wie viele Minuten bleiben von ${n} übrig?`, M]]
          }); }
        const D = z(r, 2, 4), H = z(r, 2, 20), n = D * 24 + H;
        return zahl(`Die Reise dauert ${n} Stunden. Das sind ${D} Tage und wie viele Stunden?`, H, 'h', `Wie viele Stunden haben ${D} Tage? Was bleibt dann übrig?`, `${D} Tage: ${D} · 24 h = ${D * 24} h. ${n} − ${D * 24} = ${H}. Es bleiben ${H} Stunden.`, model(`${n} h`, ...Array(D).fill('24 h'), '?'), {
          fallen: fa(H, [n - D * 12, 'einheit', 'Ein Tag hat 24 Stunden, nicht 12.'], [n - D * 20, 'rechnen', `Rechne genau: ${D} · 24 = ${D * 24}, nicht ${D * 20}.`]),
          schritte: [[`Wie viele Stunden haben ${D} Tage?`, D * 24], [`Wie viele Stunden bleiben von ${n} übrig?`, H]]
        });
      },
      // mit Zeitdauern rechnen: tauschen bei 60
      (s, r) => {
        const H = z(r, 2, 5), hm = (h, m) => m ? `${h} h ${m} min` : `${h} h`;
        if (s === 1) { const M1 = 5 * z(r, 5, 11), M2 = 5 * z(r, Math.max(3, 13 - M1 / 5), 11), S = M1 + M2, ok = hm(H + 1, S - 60);
          return wahl(r, `Wie lange ist das zusammen: ${hm(H, M1)} und ${M2} min? Bei den Minuten sollen am Ende weniger als 60 stehen.`, ok, [[hm(H, S), 'schritt', `Die Dauer stimmt, aber ${S} min sind mehr als eine Stunde. Tausche 60 min in eine Stunde.`], S >= 100 ? [hm(H + 1, S - 100), 'einheit', `Getauscht wird bei 60, nicht bei 100. Wie viel sind ${S} min in Stunden und Minuten?`] : [hm(H, S - 60), 'schritt', `Aus ${S} min wird eine Stunde und ${S - 60} min. Die Stunde kommt vorn dazu.`]],
            'Rechne erst die Minuten zusammen. Sind es 60 oder mehr, tauschst du 60 Minuten in eine Stunde.', `${M1} min + ${M2} min = ${S} min. Das sind 1 Stunde und ${S - 60} min. Zusammen ${ok}.`, tab(['zuerst', hm(H, M1)], ['dazu', `${M2} min`])); }
        if (s === 2) { const M1 = 5 * z(r, 1, 7), M2 = 5 * z(r, M1 / 5 + 1, 11), ok = hm(H, M1 + 60 - M2);
          return wahl(r, `Wie viel Zeit bleibt: ${hm(H + 1, M1)} − ${M2} min?`, ok, [[hm(H, M1 + 100 - M2), 'einheit', 'Die getauschte Stunde bringt 60 Minuten, nicht 100. Rechne die Minuten noch einmal.'], [hm(H + 1, M2 - M1), 'rechnen', `Du hast ${M2} − ${M1} gerechnet. Von ${M1} min kannst du ${M2} min aber nicht wegnehmen. Tausche eine Stunde.`]],
            `Von ${M1} min kannst du ${M2} min nicht wegnehmen. Tausche eine Stunde in 60 Minuten.`, `Tausche eine Stunde: ${hm(H + 1, M1)} sind ${hm(H, M1 + 60)}. ${M1 + 60} min − ${M2} min = ${M1 + 60 - M2} min. Es bleiben ${ok}.`, tab(['am Anfang', hm(H + 1, M1)], ['weg', `${M2} min`])); }
        const [A] = aus(r, KINDER), M1 = 5 * z(r, 3, 11), M2 = 5 * z(r, 3, 11), n = H * 60 + M1 + M2, was = aus(r, ['übt', 'bastelt', 'wandert', 'liest']);
        return zahl(`${A} ${was} am Vormittag ${hm(H, M1)} und am Nachmittag ${M2} min. Wie viele Minuten sind das zusammen?`, n, 'min', 'Rechne erst die Stunden in Minuten um. Dann zählst du alle Minuten zusammen.', `${H} h sind ${H * 60} min. ${H * 60} + ${M1} + ${M2} = ${n}. Das sind ${n} Minuten.`, tab(['Vormittag', hm(H, M1)], ['Nachmittag', `${M2} min`]), {
          fallen: fa(n, [H * 100 + M1 + M2, 'einheit', 'Eine Stunde hat 60 Minuten, nicht 100.'], [M1 + M2, 'schritt', `Die ${H} Stunden fehlen noch. Rechne sie erst in Minuten um.`], [H + M1 + M2, 'operation', 'Du hast Stunden und Minuten zusammengezählt. Rechne die Stunden erst um.']),
          schritte: [[`Wie viele Minuten sind ${H} h?`, H * 60], [`Wie viel ist ${M1} + ${M2}?`, M1 + M2], ['Wie viele Minuten sind es zusammen?', n]]
        });
      }
    ]
  });

  // =====================================================================================================
  // Klasse 4: Mit Größen rechnen, Sachaufgaben, Zuordnungen
  // =====================================================================================================
  Fertig('groessen4.rechnen', {
    merk: 'Erst in dieselbe Einheit umrechnen, dann rechnen. Am Ende prüfst du, ob das Ergebnis passt.',
    clip: [
      ['Ein Brett ist 1,20 m lang. Emil sägt 45 cm ab.', model('1,20 m', '45 cm', '?')],
      ['Wie lang ist der Rest? Vorsicht: Da stehen zwei Einheiten.', big(['1,20 m', '− 45 cm'])],
      ['Meter und Zentimeter darfst du nicht mischen. Rechne erst um.', tab(['Brett', '1,20 m'], ['ab', '45 cm'])],
      ['Wie viele Zentimeter sind 1,20 m?', big('1,20 m = ▢ cm'), { frage: ['120 cm', '12 cm'], ok: 0 }],
      ['Jetzt passt es: 120 cm − 45 cm = 75 cm.', big('120 cm − 45 cm = 75 cm')],
      ['Der Rest ist 75 cm lang. Mit Komma: 0,75 m.', model('120 cm', '45 cm', '75 cm')],
      ['Immer so: gleiche Einheit, rechnen, Ergebnis prüfen.', big(['gleiche Einheit', 'rechnen', 'prüfen'])]
    ],
    zeig: [
      ['Für das Fest kauft Sara 3 Flaschen Saft mit je 0,75 l. Wie viel Saft ist das zusammen?', model('?', '0,75 l', '0,75 l', '0,75 l')],
      ['Rechne in Millilitern: 0,75 l sind 750 ml.', big('0,75 l = 750 ml')],
      ['3 · 750 ml = 2 250 ml. Zerlege dafür: 3 · 700 und 3 · 50.', big(['3 · 700 = 2 100', '3 · 50 = 150', '2 100 + 150 = 2 250'])],
      ['2 250 ml sind 2 l 250 ml. Mit Komma: 2,250 l.', tab(['l', 'ml'], ['2', '250'])],
      ['Prüfe: 3 Flaschen mit fast 1 l sind etwas weniger als 3 l. Das passt.', big(['3 · 1 l = 3 l', '2,250 l ist etwas weniger'])]
    ],
    anders: [
      ['Denk an Geld: 3 · 0,75 € rechnest du auch in Cent. 3 · 75 ct = 225 ct = 2,25 €.', geld(50, 20, 5, 50, 20, 5, 50, 20, 5)],
      ['Bei Litern geht es genauso, nur mit drei Plätzen: 3 · 750 ml = 2 250 ml = 2,250 l.', big(['3 · 0,75 € = 2,25 €', '3 · 0,75 l = 2,250 l'])]
    ],
    gen: [
      // plus und minus mit zwei Einheiten
      (s, r) => {
        const E = z(r, 1, 3), d = z(r, 1, 9), [G, K, f] = s === 1 ? ['m', 'cm', 100] : aus(r, s === 2 ? [['m', 'cm', 100], ['kg', 'g', 1000]] : [['m', 'cm', 100], ['kg', 'g', 1000], ['l', 'ml', 1000]]);
        const minus = s === 2 || s === 3 && G !== 'l' && r() < .5, op = minus ? '−' : '+', kurz = s === 3;
        const a = G === 'l' ? aus(r, [250, 500, 750, 1500]) : kurz ? E * f + f / 10 * d : E * f + f / 20 * z(r, 2, 19), b = G === 'l' ? 50 * z(r, 2, 9) : f / 20 * z(r, 3, 19), txt = mitKomma(a, f, G, !kurz), res = minus ? a - b : a + b, falsch = E * f + d;
        return zahl(`Rechne in ${DATIV[K]}: ${txt} ${op} ${b} ${K}.`, res, K, `Erst umrechnen: Wie viele ${NAME[K]} sind ${txt}? Dann rechnest du weiter.`, `${txt} sind ${tsd(a)} ${K}. ${tsd(a)} ${K} ${op} ${b} ${K} = ${tsd(res)} ${K}.`, minus ? model(txt, `${b} ${K}`, '?') : model('?', txt, `${b} ${K}`), {
          fallen: fa(res, [minus ? (b * f - a) / f : (a + b * f) / f, 'einheit', `Du hast ${NAME[G]} und ${NAME[K]} gemischt. Rechne ${txt} erst in ${NAME[K]} um.`], kurz && G !== 'l' && [minus ? falsch - b : falsch + b, 'stelle', `${txt} sind ${tsd(a)} ${K}, nicht ${tsd(falsch)} ${K}.`],
            [a, 'schritt', `Das sind nur die ${txt} in ${DATIV[K]}. Jetzt ${minus ? `gehen noch ${b} ${K} weg` : `kommen noch ${b} ${K} dazu`}.`]),
          schritte: [[`Wie viele ${NAME[K]} sind ${txt}?`, a], [`Wie viel ist ${tsd(a)} ${op} ${b}?`, res]]
        });
      },
      // mal und geteilt
      (s, r) => {
        if (s === 1) { const n = z(r, 2, 6), [v, txt, w] = aus(r, [[500, '0,5 l', 5], [250, '0,25 l', 25], [750, '0,75 l', 75], [330, '0,33 l', 33], [1500, '1,5 l', 1005]]);
          return zahl(`${n} Flaschen mit je ${txt}: Wie viele Milliliter sind das zusammen?`, n * v, 'ml', `Rechne in Millilitern. Wie viele Milliliter sind ${txt}?`, `${txt} sind ${tsd(v)} ml. ${n} · ${tsd(v)} ml = ${tsd(n * v)} ml.`, teile('?', txt, n), {
            fallen: fa(n * v, [n * w, 'stelle', `${txt} sind ${tsd(v)} ml, nicht ${tsd(w)} ml. Hinter dem Komma stehen drei Plätze.`], [v, 'schritt', `Das ist eine Flasche. Es sind aber ${n} Flaschen.`]),
            schritte: [[`Wie viele Milliliter sind ${txt}?`, v], [`Wie viel ist ${n} · ${tsd(v)}?`, n * v]]
          }); }
        if (s === 2) { const [L, n] = aus(r, [[120, 2], [120, 3], [120, 4], [150, 2], [150, 3], [150, 5], [180, 2], [180, 3], [180, 6], [240, 4], [240, 6], [250, 5], [360, 4], [360, 6], [450, 5]]), was = aus(r, ['Band', 'Seil', 'Brett']);
          return zahl(`Ein ${met(L)} langes ${was} wird in ${n} gleich lange Stücke geteilt. Wie viele Zentimeter ist jedes Stück lang?`, L / n, 'cm', `Rechne in Zentimetern. Wie viele Zentimeter sind ${met(L)}?`, `${met(L)} sind ${L} cm. ${L} cm : ${n} = ${L / n} cm.`, teile(met(L), '?', n), {
            fallen: fa(L / n, Number.isInteger(L / 10 / n) && [L / 10 / n, 'einheit', `1 m sind 100 cm. ${met(L)} sind ${L} cm, nicht ${L / 10} cm.`], [L, 'schritt', `Das ist das ganze ${was} in Zentimetern. Es wird noch in ${n} Stücke geteilt.`]),
            schritte: [[`Wie viele Zentimeter sind ${met(L)}?`, L], [`Wie viel ist ${L} : ${n}?`, L / n]]
          }); }
        const n = z(r, 2, 5), [g, txt] = aus(r, [[750, '0,75 kg'], [1250, '1,25 kg'], [500, '0,5 kg'], [1500, '1,5 kg'], [250, '0,25 kg'], [2400, '2,4 kg']]), t = n * g, erg = t % 1000 ? mitKomma(t, 1000, 'kg', false) : `${t / 1000} kg`;
        return zahl(`${n} Pakete wiegen je ${txt}. Wie viele Kilogramm wiegen sie zusammen?`, t / 1000, 'kg', 'Rechne in Gramm. Am Ende schreibst du das Ergebnis wieder in Kilogramm.', `${txt} sind ${tsd(g)} g. ${n} · ${tsd(g)} g = ${tsd(t)} g. Das sind ${erg}.`, teile('?', txt, n), {
          fallen: fa(t / 1000, [t, 'einheit', 'Das ist das Gewicht in Gramm. Gefragt sind Kilogramm.'], g < 1000 && t >= 1000 && [t / 10000, 'stelle', `Rechne ${n} · ${g} g noch einmal. Sind das wirklich weniger als 1 000 g?`], [t / 100, 'stelle', 'Erst 1 000 g sind 1 kg. Hinter dem Komma stehen drei Plätze.']),
          schritte: [[`Wie viele Gramm sind ${txt}?`, g], [`Wie viel ist ${n} · ${tsd(g)}?`, t], ['Wie viele Kilogramm sind das?', t / 1000]]
        });
      },
      // Unterschied
      (s, r) => {
        const [[A], [B]] = mische(r, KINDER);
        if (s === 1) { const E = z(r, 2, 3), ueber = r() < .6, a = E * 100 + (ueber ? z(r, 5, 30) : z(r, 40, 95)), b = ueber ? (E - 1) * 100 + z(r, 60, 95) : a - z(r, 6, 35), Ca = a % 100, Cb = b % 100;
          return zahl(`${A} springt ${met(a)} weit, ${B} ${met(b)}. Wie viele Zentimeter springt ${A} weiter?`, a - b, 'cm', 'Rechne beide Weiten in Zentimeter um. Dann ziehst du ab.', `${met(a)} sind ${a} cm, ${met(b)} sind ${b} cm. ${a} cm − ${b} cm = ${a - b} cm.`, tab([A, met(a)], [B, met(b)]), {
            fallen: fa(a - b, ueber && [100 + Cb - Ca, 'rechnen', `Rechne in Zentimetern: ${a} − ${b}. Die Zentimeter darfst du nicht umgekehrt abziehen.`], ueber && [Cb - Ca, 'rechnen', `Rechne in Zentimetern: ${a} − ${b}. Die Zentimeter darfst du nicht umgekehrt abziehen.`], [a, 'schritt', `So weit springt ${A}, in Zentimetern. Gefragt ist der Unterschied zu ${B}.`]),
            schritte: [[`Wie viele Zentimeter sind ${met(a)}?`, a], [`Wie viel ist ${a} − ${b}?`, a - b]]
          }); }
        if (s === 2) { const d = z(r, 3, 5), a = 100 + 10 * d, b = a - z(r, 1, 9), txt = `1,${d} m`;
          return zahl(`${A} ist ${txt} groß, ${B} ${met(b)}. Wie viele Zentimeter ist ${A} größer?`, a - b, 'cm', `Schreibe ${txt} mit zwei Plätzen hinter dem Komma. Dann vergleichst du in Zentimetern.`, `${txt} sind ${a} cm, ${met(b)} sind ${b} cm. ${a} cm − ${b} cm = ${a - b} cm.`, tab([A, txt], [B, met(b)]), {
            fallen: fa(a - b, [b % 100 - d, 'stelle', `${txt} sind ${a} cm. Hinter dem Komma stehen ${10 * d} cm, nicht ${d} cm.`], [a, 'schritt', `Das ist ${txt} in Zentimetern. Jetzt fehlt noch der Vergleich mit ${b} cm.`]),
            schritte: [[`Wie viele Zentimeter sind ${txt}?`, a], [`Wie viel ist ${a} − ${b}?`, a - b]]
          }); }
        const E = z(r, 1, 4), d = z(r, 1, 9), a = E * 1000 + 100 * d, b = a - 50 * z(r, 1, 15), weg = r() < .5, [G, K] = weg ? ['km', 'm'] : ['kg', 'g'], txt = `${E},${d} ${G}`;
        return zahl(weg ? `Weg A ist ${txt} lang, Weg B ${tsd(b)} m. Wie viele Meter ist Weg A länger?` : `Ein Paket wiegt ${txt}, ein anderes ${tsd(b)} g. Wie viele Gramm ist das erste schwerer?`, a - b, K, `Rechne ${txt} erst in ${NAME[K]} um. Dann ziehst du ab.`, `${txt} sind ${tsd(a)} ${K}. ${tsd(a)} ${K} − ${tsd(b)} ${K} = ${tsd(a - b)} ${K}.`, tab(weg ? ['Weg A', txt] : ['Paket 1', txt], weg ? ['Weg B', `${tsd(b)} m`] : ['Paket 2', `${tsd(b)} g`]), {
          fallen: fa(a - b, [E * 1000 + d - b, 'stelle', `${txt} sind ${tsd(a)} ${K}, nicht ${tsd(E * 1000 + d)} ${K}.`], [a, 'schritt', `Das ist ${txt} in ${DATIV[K]}. Jetzt fehlt noch der Vergleich mit ${tsd(b)} ${K}.`]),
          schritte: [[`Wie viele ${NAME[K]} sind ${txt}?`, a], [`Wie viel ist ${tsd(a)} − ${tsd(b)}?`, a - b]]
        });
      }
    ]
  });

  const KAUF = [['Hefte', 'einen Füller', 'Der Füller'], ['Comics', 'ein Poster', 'Das Poster'], ['Pinsel', 'einen Malkasten', 'Der Malkasten'], ['Bälle', 'eine Pumpe', 'Die Pumpe'], ['Blumen', 'eine Vase', 'Die Vase'], ['Kerzen', 'einen Kuchen', 'Der Kuchen']];
  /** Geschichten mit einer überflüssigen Angabe */
  const ZUVIEL = [
    (s, r) => { const n = s === 1 ? aus(r, [20, 25, 30]) : z(r, 21, 29), p = s === 3 ? aus(r, [11, 12, 15, 20, 25]) : z(r, 3, 9), t = z(r, 2, 5);
      return { story: `${n} Kinder fahren ${t} Tage weg. Jedes zahlt einmal ${p} € für den Bus.`, frage: 'Wie viel Euro kostet der Bus für alle?', such: 'Du suchst den Buspreis für alle.', ans: n * p, unit: '€', rech: `${n} · ${p} € = ${n * p} €`, extra: `${t} Tage`, ohne: `Die ${t} Tage kommen in der Rechnung nicht vor.`, need: [`${n} Kinder`, `${p} € je Kind`],
        fallen: [[n * p * t, 'schritt', `Die ${t} Tage ändern nichts am Buspreis. Du brauchst nur ${n} Kinder und ${p} €.`], [n + p, 'operation', `Jedes der ${n} Kinder zahlt ${p} €. Das ist eine Mal-Aufgabe.`]], pic: tab(['Kinder', `${n}`], ['Tage', `${t}`], ['Bus je Kind', `${p} €`]) }; },
    (s, r) => { const [A, pron] = aus(r, KINDER), alt = z(r, 9, 11), sn = s === 1 ? aus(r, [10, 20]) : s === 2 ? z(r, 12, 18) : z(r, 24, 36), d = z(r, 5, 7);
      return { story: `${A} ist ${alt} Jahre alt und liest jeden Tag ${sn} Seiten.`, frage: `Wie viele Seiten liest ${pron} in ${d} Tagen?`, such: `Du suchst die Seiten in ${d} Tagen.`, ans: sn * d, unit: 'Seiten', rech: `${d} · ${sn} Seiten = ${sn * d} Seiten`, extra: `${alt} Jahre`, ohne: 'Das Alter kommt in der Rechnung nicht vor.', need: [`${sn} Seiten am Tag`, `${d} Tage`],
        fallen: [[sn * d + alt, 'schritt', `Das Alter hat mit den Seiten nichts zu tun. Du brauchst nur ${sn} und ${d}.`], [sn * alt, 'ablesen', `Gefragt sind ${d} Tage. Die ${alt} ist das Alter.`], [sn + d, 'operation', `Jeden Tag kommen ${sn} Seiten dazu, ${d}-mal. Das ist eine Mal-Aufgabe.`]], pic: tab(['Alter', `${alt} Jahre`], ['Seiten am Tag', `${sn}`], ['Tage', `${d}`]) }; },
    (s, r) => { const h = z(r, 7, 9), b = s === 3 ? z(r, 6, 8) : z(r, 2, 5), p = s === 1 ? aus(r, [20, 30, 40, 50]) : aus(r, [45, 48, 52, 54]);
      return { story: `Um ${h} Uhr fahren ${b} Busse ab. Jeder Bus hat ${p} Plätze.`, frage: 'Wie viele Plätze sind das zusammen?', such: 'Du suchst alle Plätze zusammen.', ans: b * p, unit: 'Plätze', rech: `${b} · ${p} Plätze = ${b * p} Plätze`, extra: `${h} Uhr`, ohne: 'Die Uhrzeit kommt in der Rechnung nicht vor.', need: [`${b} Busse`, `${p} Plätze je Bus`],
        fallen: [[b * p + h, 'schritt', `Die Uhrzeit hat mit den Plätzen nichts zu tun. Du brauchst nur ${b} und ${p}.`], [h * p, 'ablesen', `Die ${h} ist die Uhrzeit. Es fahren ${b} Busse.`], [b + p, 'operation', `Jeder der ${b} Busse hat ${p} Plätze. Das ist eine Mal-Aufgabe.`]], pic: tab(['Abfahrt', `${h} Uhr`], ['Busse', `${b}`], ['Plätze je Bus', `${p}`]) }; },
    (s, r) => { const P = aus(r, s === 1 ? [100, 120, 150, 200] : s === 2 ? [240, 300, 360] : [480, 600, 720]), R = aus(r, (s === 3 ? [15, 20] : [8, 10, 12, 15, 20]).filter(x => P % x === 0)), v = s === 1 ? 10 * z(r, 3, P / 10 - 2) : z(r, 101, P - 21);
      return { story: `Das Kino hat ${P} Plätze in ${R} Reihen. ${v} Karten sind verkauft.`, frage: 'Wie viele Plätze sind noch frei?', such: 'Du suchst die freien Plätze.', ans: P - v, unit: 'Plätze', rech: `${P} − ${v} = ${P - v}`, extra: `${R} Reihen`, ohne: `Die ${R} Reihen kommen in der Rechnung nicht vor.`, need: [`${P} Plätze`, `${v} verkaufte Karten`],
        fallen: [[P - v - R, 'schritt', `Die ${R} Reihen brauchst du nicht. Rechne nur ${P} − ${v}.`], [P + v, 'operation', 'Verkaufte Plätze sind nicht mehr frei. Sie gehen weg.'], [v, 'ablesen', 'Das sind die verkauften Karten. Gefragt sind die freien Plätze.']], pic: tab(['Plätze', `${P}`], ['Reihen', `${R}`], ['verkauft', `${v}`]) }; }
  ];
  Fertig('groessen4.sach', {
    merk: 'Frage lesen, Wichtiges heraussuchen, rechnen, prüfen: Passt die Antwort zur Frage?',
    clip: [
      ['Die 4a fährt 3 Tage weg. 24 Kinder zahlen je 8 € Eintritt.', tab(['Tage', '3'], ['Kinder', '24'], ['Eintritt je Kind', '8 €'])],
      ['Schritt 1: Was ist gefragt? Wie viel Eintritt zahlt die Klasse?', big('Eintritt zusammen = ▢ €')],
      ['Schritt 2: Was brauchst du dafür? Welche Angabe ist überflüssig?', tab(['Tage', '3'], ['Kinder', '24'], ['Eintritt je Kind', '8 €']), { frage: ['3 Tage', '24 Kinder'], ok: 0 }],
      ['Die 3 Tage ändern nichts am Eintritt. Du brauchst 24 und 8 €.', tab(['Kinder', '24'], ['Eintritt je Kind', '8 €'])],
      ['Schritt 3: Rechne. 24 · 8 € = 192 €.', big(['20 · 8 = 160', '4 · 8 = 32', '24 · 8 € = 192 €'])],
      ['Schritt 4: Prüfe mit dem Überschlag. 25 · 8 € = 200 €. Das passt.', big('25 · 8 € = 200 €')],
      ['Zum Schluss der Antwortsatz: Die Klasse zahlt 192 € Eintritt.', big(['Antwort:', 'Die Klasse zahlt 192 €.'])]
    ],
    zeig: [
      ['Ali kauft 3 Hefte zu je 1,20 € und einen Füller für 6,50 €. Er zahlt mit 20 €. Wie viel bekommt er zurück?', tab(['3 Hefte', 'je 1,20 €'], ['Füller', '6,50 €'], ['bezahlt', '20 €'])],
      ['Gefragt ist das Rückgeld. Dafür brauchst du erst den Preis für alles zusammen.', big(['1. Hefte', '2. alles zusammen', '3. Rückgeld'])],
      ['Hefte: 3 · 1,20 € = 3,60 €. Mit dem Füller: 3,60 € + 6,50 € = 10,10 €.', big(['3 · 1,20 € = 3,60 €', '3,60 € + 6,50 € = 10,10 €'])],
      ['Rückgeld: 20 € − 10,10 € = 9,90 €.', big('20 € − 10,10 € = 9,90 €')],
      ['Prüfe: Etwa 10 € Einkauf und etwa 10 € Rückgeld sind 20 €. Das passt zur Frage.', geld(500, 200, 200, 50, 20, 20)]
    ],
    anders: [
      ['Zeichne die Aufgabe als Streifen. Der ganze Streifen sind die 20 €.', model('20 €', 'Heft', 'Heft', 'Heft', 'Füller', '?')],
      ['Trag ein, was du weißt. Das Fragezeichen ist das Rückgeld.', model('20 €', '1,20 €', '1,20 €', '1,20 €', '6,50 €', '?')],
      ['Alles Bekannte zusammen sind 10,10 €. Der Rest bis 20 € ist das Rückgeld: 9,90 €.', model('20 €', '10,10 €', '9,90 €')]
    ],
    gen: [
      // Einkauf in zwei oder drei Schritten
      (s, r) => {
        const [A, pron] = aus(r, KINDER), [dinge, ein, der] = aus(r, KAUF), n = z(r, 2, 5);
        if (s < 3) { const p = z(r, 2, 5), q = z(r, 3, 12), alles = n * p + q, P = alles <= 18 ? 20 : 50;
          if (s === 1) return zahl(`${A} kauft ${n} ${dinge} zu je ${p} € und ${ein} für ${q} €. Wie viel Euro kostet alles zusammen?`, alles, '€', `Rechne erst aus, was die ${n} ${dinge} zusammen kosten.`, `${n} · ${p} € = ${n * p} €. Dazu ${q} €: ${n * p} € + ${q} € = ${alles} €.`, tab([`${n} ${dinge}`, `je ${p} €`], [der.split(' ')[1], `${q} €`]), {
            fallen: fa(alles, [p + q, 'schritt', `Es sind ${n} ${dinge}. Rechne erst ${n} · ${p} €.`], [n * p, 'schritt', `Das sind nur die ${dinge}. ${der} kommt noch dazu.`], [n + p + q, 'operation', `${n} ${dinge} zu je ${p} € heißt ${n} · ${p} €, nicht ${n} + ${p}.`]),
            schritte: [[`Wie viel Euro kosten die ${n} ${dinge} zusammen?`, n * p], ['Wie viel Euro kostet alles zusammen?', alles]]
          });
          return zahl(`${A} kauft ${n} ${dinge} zu je ${p} € und ${ein} für ${q} €. ${gross(pron)} zahlt mit ${P} €. Wie viel Euro bekommt ${pron} zurück?`, P - alles, '€', 'Gefragt ist das Rückgeld. Dafür brauchst du erst den Preis für alles zusammen.', `${n} · ${p} € = ${n * p} €. ${n * p} € + ${q} € = ${alles} €. ${P} € − ${alles} € = ${P - alles} €.`, model(`${P} €`, `${n} ${dinge}`, der.split(' ')[1], '?'), {
            fallen: fa(P - alles, [alles, 'schritt', 'Das ist der Preis für alles. Gefragt ist das Rückgeld.'], [P - n * p, 'schritt', `${der} fehlt noch in deiner Rechnung.`], [P - p - q, 'schritt', `Es sind ${n} ${dinge}. Rechne erst ${n} · ${p} €.`]),
            schritte: [[`Wie viel Euro kosten die ${n} ${dinge} zusammen?`, n * p], ['Wie viel Euro kostet alles zusammen?', alles], [`Wie viel Euro bleiben von ${P} €?`, P - alles]]
          }); }
        const p = aus(r, [80, 120, 150, 250, 180, 90]), q = aus(r, [450, 490, 650, 730, 890]), alles = n * p + q, P = alles < 1000 ? 10 : alles < 2000 ? 20 : 50, back = P * 100 - alles;
        return zahl(`${A} kauft ${n} ${dinge} zu je ${eur(p)} und ${ein} für ${eur(q)}. ${gross(pron)} zahlt mit ${P} €. Wie viel bekommt ${pron} zurück?`, back / 100, '€', 'Gefragt ist das Rückgeld. Rechne erst den Preis für alles aus, am besten in Cent.', `${n} · ${eur(p)} = ${eur(n * p)}. Dazu ${eur(q)}: ${eur(alles)}. ${P} € − ${eur(alles)} = ${eur(back)}.`, model(`${P} €`, `${n} ${dinge}`, der.split(' ')[1], '?'), {
          fallen: fa(back / 100, [alles / 100, 'schritt', 'Das ist der Preis für alles. Gefragt ist das Rückgeld.'], [(P * 100 - n * p) / 100, 'schritt', `${der} fehlt noch in deiner Rechnung.`], [(P * 100 - p - q) / 100, 'schritt', `Es sind ${n} ${dinge}. Rechne erst ${n} · ${eur(p)}.`]),
          schritte: [[`Wie viel Euro kosten die ${n} ${dinge} zusammen?`, n * p / 100], ['Wie viel Euro kostet alles zusammen?', alles / 100], [`Wie viel Euro bleiben von ${P} €?`, back / 100]]
        });
      },
      // eine Angabe ist überflüssig
      (s, r) => {
        const g = aus(r, ZUVIEL)(s, r);
        return zahl(`${g.story} ${g.frage}`, g.ans, g.unit, 'Lies die Frage noch einmal. Welche Angaben brauchst du dafür wirklich?', `${g.ohne} Du rechnest ${g.rech}.`, g.pic, { fallen: fa(g.ans, ...g.fallen) });
      },
      // Welche Rechnung passt?
      (s, r) => {
        const [[A, pron], [B]] = mische(r, KINDER), a = z(r, 3, 6), b = z(r, 4, 9), art = aus(r, s === 1 ? ['mal', 'geteilt', 'minus'] : s === 2 ? ['zurueck', 'sparen'] : ['teilen', 'kino']);
        // Das Bild hält nur die Angaben fest, nicht die Rechenart. Zwei Rechenschritte stehen in Worten da: Punkt vor Strich kommt erst in Klasse 5.
        const [q, ok, falsch, why, pic] = art === 'mal' ? [`${A} kauft ${a} Tüten mit je ${b} Bonbons. Wie viele Bonbons sind das?`, `${a} · ${b}`, [[`${a} + ${b}`, `In jeder der ${a} Tüten sind ${b} Bonbons. Das ist ${b} + ${b} + …, also mal.`], [`${Math.max(a, b)} − ${Math.min(a, b)}`, 'Es wird nichts weggenommen. Die Tüten kommen alle zusammen.']], `${a} Tüten mit je ${b} Bonbons: ${a} · ${b} = ${a * b}.`, tab(['Tüten', `${a}`], ['Bonbons je Tüte', `${b}`])]
          : art === 'geteilt' ? [`${A} verteilt ${a * b} Karten gerecht an ${a} Kinder. Wie viele bekommt jedes Kind?`, `${a * b} : ${a}`, [[`${a * b} − ${a}`, 'Gerecht verteilen heißt teilen, nicht wegnehmen.'], [`${a * b} · ${a}`, 'Beim Verteilen bekommt jedes Kind weniger als alle Karten zusammen.']], `Gerecht verteilen heißt teilen: ${a * b} : ${a} = ${b}.`, tab(['Karten', `${a * b}`], ['Kinder', `${a}`])]
            : art === 'minus' ? [`${A} ist ${140 + a} cm groß, ${B} ${120 + b} cm. Wie viele Zentimeter ist ${A} größer?`, `${140 + a} − ${120 + b}`, [[`${140 + a} + ${120 + b}`, 'Gefragt ist der Unterschied. Den findest du mit minus.'], [`${140 + a} : ${120 + b}`, 'Gefragt ist der Unterschied. Den findest du mit minus.']], `Der Unterschied: ${140 + a} − ${120 + b} = ${20 + a - b}.`, tab([A, `${140 + a} cm`], [B, `${120 + b} cm`])]
              : art === 'zurueck' ? [`${A} kauft ${a} Bücher zu je ${b} € und zahlt mit 100 €. Wie viel Geld bekommt ${pron} zurück?`, `Erst ${a} · ${b}, dann von 100 abziehen`, [[`Erst ${a} + ${b}, dann von 100 abziehen`, `Die Bücher kosten zusammen ${a} · ${b} €, nicht ${a} € und ${b} €.`], [`Nur ${a} · ${b}`, 'Das ist nur der Preis. Gefragt ist das Rückgeld.']], `Die Bücher kosten ${a} · ${b} € = ${a * b} €. Rückgeld: 100 − ${a * b} = ${100 - a * b}.`, tab(['Bücher', `${a}`], ['Preis je Buch', `${b} €`], ['bezahlt mit', '100 €'])]
                : art === 'sparen' ? [`${A} hat ${10 * b} € gespart. ${a} Wochen lang kommen je ${b} € dazu. Wie viel Geld hat ${pron} dann?`, `Erst ${a} · ${b}, dann ${10 * b} dazuzählen`, [[`Erst ${a} + ${b}, dann ${10 * b} dazuzählen`, `Jede Woche kommen ${b} € dazu, ${a}-mal. Das sind ${a} · ${b} €.`], [`Nur ${a} · ${b}`, `Das ist nur das neue Geld. Die ${10 * b} € waren schon da.`]], `Neu dazu: ${a} · ${b} € = ${a * b} €. Zusammen: ${10 * b} + ${a * b} = ${10 * b + a * b}.`, tab(['schon gespart', `${10 * b} €`], ['Wochen', `${a}`], ['je Woche dazu', `${b} €`])]
                  : art === 'teilen' ? [`${a} Kinder teilen ${b} Tüten mit je ${2 * a} Keksen gerecht auf. Wie viele Kekse bekommt jedes Kind?`, `Erst ${b} · ${2 * a}, dann durch ${a} teilen`, [[`Erst ${b} · ${2 * a}, dann ${a} abziehen`, 'Gerecht aufteilen heißt teilen, nicht wegnehmen.'], [`Nur ${2 * a} : ${a}`, `Das wäre nur eine Tüte. Es sind aber ${b} Tüten.`]], `Alle Kekse: ${b} · ${2 * a} = ${2 * a * b}. Gerecht geteilt: ${2 * a * b} : ${a} = ${2 * b}.`, tab(['Kinder', `${a}`], ['Tüten', `${b}`], ['Kekse je Tüte', `${2 * a}`])]
                    : [`Im Kino sind ${a + 6} Reihen mit je ${2 * b} Plätzen. ${10 * a} Plätze sind besetzt. Wie viele sind frei?`, `Erst ${a + 6} · ${2 * b}, dann ${10 * a} abziehen`, [[`Erst ${a + 6} + ${2 * b}, dann ${10 * a} abziehen`, `In jeder der ${a + 6} Reihen sind ${2 * b} Plätze. Das ist eine Mal-Aufgabe.`], [`Erst ${a + 6} · ${2 * b}, dann ${10 * a} dazuzählen`, 'Besetzte Plätze sind nicht frei. Sie gehen weg.']], `Alle Plätze: ${a + 6} · ${2 * b} = ${(a + 6) * 2 * b}. Frei: ${(a + 6) * 2 * b} − ${10 * a} = ${(a + 6) * 2 * b - 10 * a}.`, tab(['Reihen', `${a + 6}`], ['Plätze je Reihe', `${2 * b}`], ['besetzt', `${10 * a}`])];
        return wahl(r, `${q} Welche Rechnung passt?`, ok, falsch.map(([t, satz]) => [t, 'operation', satz]), 'Stell dir die Geschichte vor. Wird es mehr oder weniger? Kommt etwas mehrmals vor?', why, pic);
      },
      // Welche Angabe ist überflüssig? Kann das stimmen?
      (s, r) => {
        if (s === 1 || s === 2 && r() < .5) { const g = aus(r, ZUVIEL)(s, r);
          return wahl(r, `${g.story} ${g.such} Welche Angabe brauchst du nicht?`, g.extra, g.need.map(t => [t, 'ablesen', `${t}: Diese Angabe brauchst du zum Rechnen.`]), 'Überlege, was du rechnen würdest. Welche Zahl kommt in der Rechnung gar nicht vor?', `Du rechnest ${g.rech}. ${g.ohne}`, g.pic); }
        const [A] = aus(r, KINDER), n = z(r, s === 2 ? 3 : 4, s === 2 ? 6 : 8), p = s === 2 ? z(r, 6, 9) : aus(r, [19, 29, 31, 48, 52, 98]), pr = s === 2 ? p : Math.round(p / 10) * 10, prod = n * p, claim = aus(r, [prod, prod, prod * 10, n + p]), ja = 'Ja, das kann stimmen', nein = 'Nein, das kann nicht sein', was = aus(r, s === 2 ? ['Kinokarten', 'Bücher', 'Comics', 'Poster'] : ['Konzertkarten', 'Spiele', 'Rucksäcke', 'Jacken']);
        const schaetz = s === 2 ? `Rechne nach: ${n} · ${p} € = ${prod} €.` : `Überschlage: ${n} · ${pr} € = ${n * pr} €.`;
        return wahl(r, `${A} rechnet: ${n} ${was} zu je ${p} € kosten zusammen ${tsd(claim)} €. Kann das stimmen?`, claim === prod ? ja : nein, [[ja, 'schritt', `${schaetz} ${tsd(claim)} € ist viel zu ${claim > prod ? 'viel' : 'wenig'}.`], [nein, 'rechnen', `${schaetz} ${tsd(prod)} € passt dazu.`]],
          'Überschlage mit runden Zahlen. Liegt das Ergebnis in der Nähe?', `${schaetz} ${claim === prod ? `${tsd(prod)} € passt dazu.` : `${tsd(claim)} € passt nicht dazu. Richtig sind ${tsd(prod)} €.`}`, tab([was, `${n}`], ['Preis je Stück', `${p} €`], ['Ergebnis', `${tsd(claim)} €`]));
      }
    ]
  });

  /** Zuordnungen „je mehr, desto mehr“: oben, unten, Einheit, Werte für 1, Sätze */
  const ZUORD = [
    { oben: 'Hefte', unten: 'Preis in €', e: '€', je: [2, 3, 4], je3: [3, 4, 6], satz: (a, w) => `${a} Hefte kosten ${w} €.`, frage: b => `Wie viel Euro kosten ${b} Hefte?`, eins: w => `1 Heft kostet ${w} €`, f1: 'Wie viel Euro kostet 1 Heft?' },
    { oben: 'Karten', unten: 'Preis in €', e: '€', je: [5, 6, 7, 8, 9], je3: [7, 9, 12, 15], satz: (a, w) => `${a} Karten kosten ${w} €.`, frage: b => `Wie viel Euro kosten ${b} Karten?`, eins: w => `1 Karte kostet ${w} €`, f1: 'Wie viel Euro kostet 1 Karte?' },
    { oben: 'Personen', unten: 'Mehl in g', e: 'g', je: [50, 60, 80, 100], je3: [75, 120, 125], satz: (a, w) => `Für ${a} Personen braucht man ${tsd(w)} g Mehl.`, frage: b => `Wie viel Gramm Mehl braucht man für ${b} Personen?`, eins: w => `Für 1 Person braucht man ${w} g`, f1: 'Wie viel Gramm braucht man für 1 Person?' },
    { oben: 'Minuten', unten: 'Weg in m', e: 'm', je: [20, 30, 40, 50], je3: [25, 35, 45], satz: (a, w) => `Ein Igel läuft in ${a} Minuten ${tsd(w)} m.`, frage: b => `Wie viele Meter läuft er in ${b} Minuten?`, eins: w => `In 1 Minute läuft er ${w} m`, f1: 'Wie viele Meter läuft er in 1 Minute?' },
    { oben: 'Minuten', unten: 'Wasser in l', e: 'l', je: [6, 8, 9], je3: [12, 15], satz: (a, w) => `Aus dem Hahn laufen in ${a} Minuten ${w} l Wasser.`, frage: b => `Wie viele Liter laufen in ${b} Minuten heraus?`, eins: w => `In 1 Minute laufen ${w} l heraus`, f1: 'Wie viele Liter laufen in 1 Minute heraus?' }
  ];
  const NIX = 'Das kann man nicht ausrechnen';
  Fertig('groessen4.zuordnung', {
    merk: 'Je mehr, desto mehr: Das Doppelte kostet doppelt so viel, die Hälfte nur die Hälfte.',
    clip: [
      ['3 Hefte kosten 6 €. Was kosten dann 6 Hefte?', tab(['Hefte', 'Preis'], ['3', '6 €'], ['6', '▢'])],
      ['6 Hefte sind doppelt so viele. Dann ist auch der Preis doppelt: 12 €.', tab(['Hefte', 'Preis'], ['3', '6 €'], ['6', '12 €'])],
      ['Und 1 Heft? Teile 6 € durch 3. Ein Heft kostet 2 €.', tab(['Hefte', 'Preis'], ['3', '6 €'], ['1', '2 €'])],
      ['Mit dem Preis für 1 Heft findest du alles. Was kosten 5 Hefte?', tab(['Hefte', 'Preis'], ['1', '2 €'], ['5', '▢']), { frage: ['10 €', '8 €'], ok: 0 }],
      ['5 Hefte kosten 5 · 2 € = 10 €. Rechne mal, nicht plus.', big('5 · 2 € = 10 €')],
      ['Je mehr Hefte, desto mehr Geld. Das klappt, weil jedes Heft gleich viel kostet.', tab(['Hefte', '1', '3', '5', '6'], ['Preis in €', '2', '6', '10', '12'])]
    ],
    zeig: [
      ['4 Eintrittskarten kosten 28 €. Was kosten 6 Karten?', tab(['Karten', '4', '6'], ['Preis in €', '28', '▢'])],
      ['Von 4 kommst du nicht direkt auf 6. Halbiere erst: 2 Karten kosten 14 €.', tab(['Karten', '4', '2'], ['Preis in €', '28', '14'])],
      ['6 Karten sind 4 Karten und 2 Karten zusammen.', model('6 Karten', '4 Karten', '2 Karten')],
      ['Also zählst du auch die Preise zusammen: 28 € + 14 € = 42 €.', tab(['Karten', '4', '2', '6'], ['Preis in €', '28', '14', '42'])],
      ['Das klappt nur, weil jede Karte gleich viel kostet. 3 Eier im Topf kochen nicht länger als ein Ei.', tab(['Eier im Topf', '1', '3'], ['Kochzeit in min', '7', '7'])]
    ],
    anders: [
      ['Rechne zurück auf 1 Karte: 28 € : 4 = 7 €.', tab(['Karten', '4', '1'], ['Preis in €', '28', '7'])],
      ['Von der 1 kommst du überallhin: 6 Karten kosten 6 · 7 € = 42 €.', tab(['Karten', '1', '6'], ['Preis in €', '7', '42'])],
      ['Beide Wege führen zu 42 €. Nimm den, der dir besser liegt.', big(['28 € + 14 € = 42 €', '6 · 7 € = 42 €'])]
    ],
    gen: [
      // Tabelle ergänzen
      (s, r) => {
        const c = aus(r, ZUORD), e = aus(r, s === 3 ? c.je3 : c.je), a = s === 1 ? 1 : s === 2 ? aus(r, [2, 3, 4]) : aus(r, [4, 6, 8]);
        const xs = s === 1 ? aus(r, [[1, 2, 4, 8], [1, 2, 3, 6], [1, 2, 5, 10]]) : s === 2 ? [a, 2 * a, 1, aus(r, [5, 7, 9])] : [a, a / 2, a + a / 2, aus(r, [10, 20])];
        return T('tabelle', `${a === 1 ? `${c.eins(e).replace('läuft er', 'läuft ein Igel')}.` : c.satz(a, a * e)} Ergänze die Tabelle.`, s === 1 ? 'Rechne jede Anzahl mal den Wert für 1. Verdoppeln hilft auch.' : 'Verdopple, halbiere oder rechne erst aus, was zu 1 gehört.', `${c.eins(e)}. Darum rechnest du jede Zahl oben mal ${e}.`,
          { rows: [[c.oben, ...xs.map(String)], [c.unten, `${xs[0] * e}`, ...xs.slice(1).map(x => `?${x * e}`)]] });
      },
      // fehlenden Wert berechnen
      (s, r) => {
        const c = aus(r, ZUORD), e = aus(r, s === 3 ? c.je3 : c.je), a = s === 3 ? aus(r, [4, 6, 8]) : z(r, 2, 5), halb = s === 1 && a === 4 && r() < .5;
        const b = s === 1 ? (halb ? a / 2 : 2 * a) : s === 2 ? aus(r, [3, 4, 5, 6, 7, 9].filter(x => x !== a && x !== 2 * a)) : aus(r, [a / 2, a + a / 2, 10, 5, 12].filter(x => x !== a && x !== 2 * a)), pa = a * e, pb = b * e, pic = tab([c.oben, `${a}`, `${b}`], [c.unten, `${tsd(pa)}`, '▢']);
        const hb = 2 * b === a, dh = s === 1 || hb, plus = [pa + (b - a), 'operation', `Nicht ${b > a ? `plus ${b - a}` : `minus ${a - b}`} rechnen. ${dh ? (hb ? `${b} ist die Hälfte von ${a}. Halbiere auch den Wert.` : `${b} ist das Doppelte von ${a}. Verdopple auch den Wert.`) : `Rechne erst aus, wie viel zu 1 gehört. Nimm das dann mal ${b}.`}`];
        if (dh) return zahl(`${c.satz(a, pa)} ${c.frage(b)}`, pb, c.e, 'Vergleiche die beiden Anzahlen. Ist es das Doppelte oder die Hälfte?', hb ? `${b} ist die Hälfte von ${a}. Also halbierst du auch unten: ${tsd(pa)} : 2 = ${tsd(pb)}.` : `${b} ist das Doppelte von ${a}. Also verdoppelst du auch unten: 2 · ${tsd(pa)} = ${tsd(pb)}.`, pic, {
          fallen: fa(pb, plus, [pa, 'schritt', `Das gilt für ${a}. Gefragt ist der Wert für ${b}.`], hb && [2 * pa, 'operation', `${b} ist weniger als ${a}. Dann wird auch der Wert kleiner.`]) });
        return zahl(`${c.satz(a, pa)} ${c.frage(b)}`, pb, c.e, 'Rechne erst aus, was zu 1 gehört. Von dort kommst du überallhin.', `${c.eins(e)}, denn ${tsd(pa)} : ${a} = ${e}. Dann ${b} · ${e} = ${tsd(pb)}.`, pic, {
          fallen: fa(pb, plus, [e, 'schritt', `Das gehört zu 1. Gefragt ist der Wert für ${b}.`], [pa * b, 'schritt', `${tsd(pa)} gehört schon zu ${a}. Rechne erst zurück auf 1.`]),
          schritte: [[c.f1, e], [c.frage(b), pb]]
        });
      },
      // Passt „je mehr, desto mehr“ hier überhaupt?
      (s, r) => {
        const [A, pron] = aus(r, KINDER), n = z(r, 3, s === 3 ? 9 : 5), p = z(r, s === 3 ? 12 : 3, s === 3 ? 25 : 9), m = z(r, 6, 9), art = aus(r, s === 1 ? ['preis', 'eier', 'doppelt', 'hemden'] : s === 2 ? ['preis', 'eier', 'doppelt', 'hemden', 'tore', 'weg'] : ['preis', 'groesse', 'tore', 'weg', 'eier']);
        const [q, ok, falsch, why] = art === 'preis' ? [`1 Ticket kostet ${p} €. Was kosten ${n} Tickets?`, `${n * p} €`, [[NIX, 'begriff', 'Jedes Ticket kostet gleich viel. Darum kannst du mal rechnen.'], [`${n + p} €`, 'operation', `Jedes der ${n} Tickets kostet ${p} €. Rechne ${n} · ${p}.`]], `Jedes Ticket kostet gleich viel: ${n} · ${p} € = ${n * p} €.`]
          : art === 'doppelt' ? [`${n} Brötchen kosten ${n * 30} ct. Was kosten ${2 * n} Brötchen?`, `${n * 60} ct`, [[NIX, 'begriff', 'Jedes Brötchen kostet gleich viel. Darum kostet das Doppelte doppelt so viel.'], [`${n * 30} ct`, 'begriff', 'Mehr Brötchen kosten auch mehr Geld.']], `Doppelt so viele Brötchen kosten doppelt so viel: 2 · ${n * 30} ct = ${n * 60} ct.`]
            : art === 'eier' ? [`Ein Ei kocht ${m} Minuten. Wie lange kochen ${n} Eier zusammen in einem Topf?`, `${m} Minuten`, [[`${n * m} Minuten`, 'begriff', 'Die Eier kochen alle gleichzeitig im selben Topf. Musst du die Zeit dann malnehmen?'], [NIX, 'begriff', 'Doch, das geht. Alle Eier kochen gleichzeitig im selben Topf. Wie lange dauert das dann?']], `Die Eier kochen gleichzeitig. Es bleibt bei ${m} Minuten.`]
              : art === 'hemden' ? [`Auf der Leine trocknen ${n} Hemden in ${m - 4} Stunden. Wie lange brauchen ${2 * n} Hemden, die nebeneinander hängen?`, `${m - 4} Stunden`, [[`${2 * (m - 4)} Stunden`, 'begriff', 'Die Hemden hängen nebeneinander und trocknen gleichzeitig.'], [NIX, 'begriff', 'Doch, das geht. Alle Hemden trocknen gleichzeitig. Wie lange dauert das dann?']], `Die Hemden trocknen gleichzeitig. Es bleibt bei ${m - 4} Stunden.`]
                : art === 'tore' ? [`Im ersten Spiel schießt ${A} ${m - 4} Tore. Wie viele Tore schießt ${pron} in ${n} Spielen?`, NIX, [[`${(m - 4) * n} Tore`, 'begriff', 'Nicht jedes Spiel läuft gleich. Darum kannst du hier nicht mal rechnen.'], [`${m - 4} Tore`, 'begriff', 'In weiteren Spielen können Tore dazukommen. Weißt du sicher, wie viele?']], 'Nicht jedes Spiel läuft gleich. Hier gehört nicht zu jedem Spiel gleich viel.']
                  : art === 'weg' ? [`${A} geht im gleichen Tempo. In ${n} Minuten schafft ${pron} ${n * 70} m. Wie weit kommt ${pron} in ${2 * n} Minuten?`, `${tsd(n * 140)} m`, [[NIX, 'begriff', 'Das Tempo bleibt gleich. Darum ist der Weg in doppelter Zeit doppelt so lang.'], [`${n * 70} m`, 'begriff', 'In mehr Zeit kommt man auch weiter.']], `Gleiches Tempo, doppelte Zeit: 2 · ${n * 70} m = ${tsd(n * 140)} m.`]
                    : [`Mit ${m - 1} Jahren ist ${A} ${met(108 + 2 * n)} groß. Wie groß ist ${pron} mit ${2 * (m - 1)} Jahren?`, NIX, [[met(2 * (108 + 2 * n)), 'begriff', 'Kinder wachsen nicht gleichmäßig. Doppelt so alt heißt nicht doppelt so groß.'], [met(108 + 2 * n), 'begriff', 'Kinder wachsen noch. Weißt du sicher, wie viel?']], 'Kinder wachsen nicht jedes Jahr gleich viel. Hier gibt es keine feste Regel zum Rechnen.'];
        return wahl(r, q, ok, falsch, 'Gehört zu jedem Stück immer gleich viel dazu? Nur dann darfst du mal rechnen.', why);
      }
    ]
  });

})();
