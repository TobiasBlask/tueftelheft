// Fertigkeiten Klasse 4: Schriftlich rechnen bis zur Million
(() => {
  const { z, aus, mische, tsd, zahl, wahl, big, tab } = Werk;
  const STELLE = ['Einer', 'Zehner', 'Hunderter', 'Tausender', 'Zehntausender', 'Hunderttausender'], KURZ = ['E', 'Z', 'H', 'T', 'ZT', 'HT'], GROSS = { 100: 'Hunderter', 1000: 'Tausender', 10000: 'Zehntausender', 100000: 'Hunderttausender' };
  const NAMEN = ['Mia', 'Ben', 'Ali', 'Lena', 'Noah', 'Ida', 'Emil', 'Sara'];
  const zi = (n, i) => Math.floor(n / 10 ** i) % 10, len = n => `${n}`.length, summe = l => l.reduce((a, b) => a + b, 0), ziffern = n => [...`${n}`].map(Number);
  const model = (total, ...parts) => ({ k: 'model', total, parts });

  // ---------- Bilder ----------
  /** Kästchenpapier: Zeilen werden auf gleiche Länge gebracht */
  const K = (rows, x) => { const w = Math.max(...rows.map(r => r.length)); return { k: 'kaestchen', rows: rows.map(r => r.padEnd(w)), ...x }; };
  /** Spalten einer Addition von rechts: s = Spaltensumme mit Übertrag von rechts, u = Übertrag nach links */
  const spalten = l => { const o = []; let u = 0; for (let i = 0; i < len(summe(l)); i++) { const s = l.reduce((a, v) => a + zi(v, i), u); u = Math.floor(s / 10); o.push({ s, u }); } return o; };
  /** Schriftliche Addition wie in Klasse 3: Überträge klein über dem Strich. bis: so viele Spalten von rechts sind schon gerechnet (0 = nur die Aufgabe) */
  const plusBild = (l, bis = 9, x) => {
    const sp = spalten(l), w = sp.length + 2, ue = Array(w).fill(' '), erg = Array(w).fill(' '), mitUe = sp.some(c => c.u);
    sp.slice(0, bis).forEach((c, i) => { erg[w - 1 - i] = `${c.s % 10}`; if (c.u) ue[w - 2 - i] = `${c.u}`; });
    const rows = l.map((v, i) => (i ? '+' : ' ') + `${v}`.padStart(w - 1));
    return K([...rows, ...(mitUe ? [ue.join('')] : []), erg.join('')], { strich: [l.length - (mitUe ? 0 : 1)], ...(mitUe ? { klein: [l.length] } : {}), ...x });
  };
  /** Zwei Zahlen untereinander mit Rechenzeichen, darunter ein Ergebnis (oder noch nichts) */
  const unter = (op, a, b, erg = '', x) => { const w = Math.max(len(a), len(b), `${erg}`.length) + 2; return K([`${a}`.padStart(w), op + `${b}`.padStart(w - 1), `${erg}`.padStart(w)], { strich: [1], ...x }); };
  /** Fertige Subtraktion wie in Klasse 3: Was nach dem Entbündeln oben bleibt, steht klein darüber */
  const minusBild = (a, b) => {
    const n = len(a), w = n + 2, o = ziffern(a).reverse(), kl = Array(w).fill(' ');
    for (let i = 0; i < n; i++) if (o[i] < zi(b, i)) { let j = i + 1; while (o[j] === 0) j++; o[j]--; kl[w - 1 - j] = `${o[j]}`; for (let k = j - 1; k > i; k--) { o[k] = 9; kl[w - 1 - k] = '9'; } o[i] += 10; }
    return K([kl.join(''), `${a}`.padStart(w), '−' + `${b}`.padStart(w - 1), `${a - b}`.padStart(w)], { strich: [2], klein: [0], kleinMitte: true });
  };
  /** Stellentafel. zeilen: [[Zeichen davor, [Werte von links]], …] */
  const stt = (...zeilen) => tab(['', ...KURZ.slice(0, zeilen[0][1].length).reverse()], ...zeilen.map(([v, w]) => [v, ...w.map(String)]));
  /** Obere Zahl nach dem Entbündeln: Werte je Stelle von links */
  const entb = (a, b) => { const o = []; let g = 0; for (let i = 0; i < len(a); i++) { const x = zi(a, i) - g; g = x < zi(b, i) ? 1 : 0; o.unshift(x + 10 * g); } return o; };
  /** Schriftlich mal einstellig. bis: so viele Stellen von rechts sind schon gerechnet */
  const malBild = (a, d, bis = 9) => {
    const n = len(a), kopf = `${a} · ${d}`, w = kopf.length, mz = Array(w).fill(' '), erg = Array(w).fill(' '); let u = 0;
    for (let i = 0; i < Math.min(bis, n); i++) { const p = zi(a, i) * d + u; if (i === n - 1) [...`${p}`].reverse().forEach((c, k) => { erg[w - 1 - i - k] = c; }); else { erg[w - 1 - i] = `${p % 10}`; u = Math.floor(p / 10); if (u) mz[w - 2 - i] = `${u}`; } }
    return K(bis ? [kopf, mz.join(''), erg.join('')] : [kopf, ''], { strich: [0], ...(bis ? { klein: [1] } : {}) });
  };
  /** Schriftlich mal zweistellig. stufe 0: Aufgabe, 1: erste Zeile, 2: beide Zeilen, 3: mit Summe. schief: zweite Zeile nicht eingerückt (Fehlerbild) */
  const mal2Bild = (a, b, stufe = 3, schief) => {
    const kopf = `${a} · ${b}`, w = kopf.length, t = Math.floor(b / 10), e = b % 10, links = v => `${v}`.padStart(w - 1) + ' ';
    return K([kopf, stufe ? links(a * t) : '', ...(stufe > 1 ? [schief ? links(a * e) : `${a * e}`.padStart(w)] : []), ...(stufe > 2 ? [schief ? links(a * t + a * e) : `${a * b}`.padStart(w)] : [])], { strich: stufe > 2 ? [0, 2] : [0] });
  };
  /** Weg beim schriftlichen Teilen: je Ergebnisziffer { teil, q, ab, rest, pos } (pos = Stelle der letzten Ziffer von teil, von links ab 0) */
  const teilWeg = (n, d) => { const s = `${n}`, weg = []; let pos = +s[0] < d && s.length > 1 ? 1 : 0, cur = +s.slice(0, pos + 1); for (;;) { const q = Math.floor(cur / d), rest = cur - q * d; weg.push({ teil: cur, q, ab: q * d, rest, pos }); if (pos === s.length - 1) break; pos++; cur = rest * 10 + +s[pos]; } return weg; };
  /** Schriftliches Teilen. bis: so viele Ergebnisziffern sind gerechnet (0 = nur die Aufgabe). x.rest: „Rest 3“ anhängen, x.mark: letzte Zeile hervorheben, x.offen: in der letzten Zeile steht nur, was übrig bleibt (die nächste Ziffer ist noch nicht heruntergeholt) */
  const teilBild = (n, d, bis = 9, x = {}) => {
    const weg = teilWeg(n, d), k = Math.min(bis, weg.length), fertig = k === weg.length, R = weg.at(-1).rest, rows = [` ${n}:${d}=${weg.slice(0, k).map(w => w.q).join('')}${fertig && x.rest ? ` Rest ${R}` : ''}`], strich = [];
    weg.slice(0, k).forEach((w, i) => { const ende = w.pos + 2; rows.push(`−${w.ab}`.padStart(ende)); strich.push([rows.length - 1, ende - `${w.ab}`.length - 1, ende]); rows.push(i < weg.length - 1 && !(x.offen && i === k - 1) ? `${w.rest}${`${n}`[w.pos + 1]}`.padStart(ende + 1) : `${w.rest}`.padStart(ende)); });
    return K(rows, { strich, ...(x.mark && fertig ? { mark: [[rows.length - 1, weg.at(-1).pos + 1]] } : {}) });
  };

  // ---------- Typische Fehler ----------
  const ohneUe = l => { const n = len(Math.max(...l)); let x = 0; for (let i = 0; i < n; i++) { const s = l.reduce((a, v) => a + zi(v, i), 0); x += (i === n - 1 ? s : s % 10) * 10 ** i; } return x; };
  const ueNurEins = l => { let x = 0, u = 0; const n = len(summe(l)); for (let i = 0; i < n; i++) { const s = l.reduce((a, v) => a + zi(v, i), u); x += s % 10 * 10 ** i; u = Math.min(1, Math.floor(s / 10)); } return x; };
  const linksbuendig = l => { const n = len(Math.max(...l)); return summe(l.map(v => v * 10 ** (n - len(v)))); };
  const kleinVonGross = (a, b) => { let x = 0; for (let i = 0; i < len(a); i++) x += Math.abs(zi(a, i) - zi(b, i)) * 10 ** i; return x; };
  /** borgt[i] = 1: Spalte i holt sich etwas von links */
  const borgt = (a, b) => { const o = []; let g = 0; for (let i = 0; i < len(a); i++) { const x = zi(a, i) - g; g = x < zi(b, i) ? 1 : 0; o.push(g); } return o; };
  /** So viel ist das Ergebnis zu groß, wenn aus jeder durchgereichten 0 eine 10 statt einer 9 wird */
  const nullWeg = (a, b) => { const g = borgt(a, b); let x = 0; for (let i = 1; i < len(a); i++) if (zi(a, i) === 0 && g[i - 1]) x += 10 ** i; return x; };
  const minusWeg = (a, b) => entb(a, b).reverse().map((x, i) => `${STELLE[i]}: ${x} − ${zi(b, i)} = ${x - zi(b, i)}.`).join(' ');
  const ohneMerk = (a, d) => { const n = len(a); let x = 0; for (let i = 0; i < n; i++) { const p = zi(a, i) * d; x += (i === n - 1 ? p : p % 10) * 10 ** i; } return x; };
  const merkVorher = (a, d) => { const n = len(a); let x = 0, u = 0; for (let i = 0; i < n; i++) { const p = (zi(a, i) + u) * d; if (i === n - 1) x += p * 10 ** i; else { x += p % 10 * 10 ** i; u = Math.floor(p / 10); } } return x; };
  const malWeg = (a, d) => { let u = 0; return ziffern(a).reverse().map(c => { const p = c * d + u, t = `${c} · ${d}${u ? ` + ${u}` : ''} = ${p}`; u = Math.floor(p / 10); return t; }).join('. '); };
  const ohneRest = (n, d) => { const s = `${n}`; return +teilWeg(n, d).map((w, i) => i ? Math.floor(+s[w.pos] / d) : w.q).join(''); };
  const teilText = (n, d) => teilWeg(n, d).map(w => `${w.teil} : ${d} = ${w.q}${w.rest ? `, bleibt ${w.rest}` : ''}`).join('. ');

  // ---------- Lektion 1: Plus, Minus und Überschlag ----------
  Fertig('schriftlich4.kopf', {
    merk: 'Erst die kleine Aufgabe, dann die Stelle dazu: 3 + 4 = 7, also 30 000 + 40 000 = 70 000.',
    clip: [
      ['Im Stadion sitzen 30 000 Fans. 40 000 kommen noch dazu.', big(['30 000', '+ 40 000'])],
      ['Große Zahlen, kleine Aufgabe: Es sind 3 und 4 Zehntausender.', stt(['', [3, 0, 0, 0, 0]], ['+', [4, 0, 0, 0, 0]])],
      ['3 + 4 = 7. Also sind es 7 Zehntausender: 70 000.', stt(['', [3, 0, 0, 0, 0]], ['+', [4, 0, 0, 0, 0]], ['=', [7, 0, 0, 0, 0]])],
      ['Jetzt du: 800 000 − 500 000. Denk an 8 − 5.', big(['800 000 − 500 000', '[8] − [5] = 3']), { frage: ['300 000', '30 000'], ok: 0 }],
      ['8 Hunderttausender minus 5 Hunderttausender sind 3 Hunderttausender.', stt(['', [8, 0, 0, 0, 0, 0]], ['−', [5, 0, 0, 0, 0, 0]], ['=', [3, 0, 0, 0, 0, 0]])],
      ['Mal geht genauso: 6 · 7 = 42. Also sind 6 · 7 000 genau 42 Tausender.', big(['6 · 7 = 42', '6 · 7 000 = 42 000'])],
      ['Auch beim Teilen: erst die kleine Aufgabe, dann die Stelle dazu.', big(['56 : 8 = 7', '56 000 : 8 = 7 000'])]
    ],
    zeig: [
      ['Wir rechnen 7 · 60 000. Die kleine Aufgabe dahinter ist 7 · 6.', big('7 · [6]0 000')],
      ['60 000 sind 6 Zehntausender. 7 mal 6 Zehntausender sind 42 Zehntausender.', big(['7 · 6 ZT', '= 42 ZT'])],
      ['Trag die 42 in die Stellentafel ein: Die 2 steht bei den Zehntausendern, die 4 links daneben.', stt(['', [4, 2, '', '', '', '']])],
      ['Die leeren Stellen bekommen Nullen. Das Ergebnis ist 420 000.', big('7 · 60 000 = 420 000')],
      ['Auch die Hälfte geht so: 30 000 sind 30 Tausender. Die Hälfte sind 15 Tausender, also 15 000.', model('30 000', '15 000', '15 000')]
    ],
    anders: [
      ['Sprich die Aufgabe laut: dreißigtausend plus vierzigtausend.', big('30 000 + 40 000')],
      ['Du hörst: dreißig plus vierzig. Das Wort tausend kommt beide Male dahinter.', big(['[30] Tausend', '+ [40] Tausend'])],
      ['Rechne 30 + 40 = 70 und sag wieder tausend dazu: siebzigtausend, also 70 000.', big(['30 + 40 = 70', '70 Tausend = 70 000'])],
      ['So geht auch 250 000 + 130 000: 250 Tausend plus 130 Tausend sind 380 Tausend.', big(['250 Tausend', '+ 130 Tausend', '= 380 Tausend'])]
    ],
    gen: [
      (s, r) => {
        if (s === 3) {
          const x = 10000 * (10 * z(r, 1, 8) + z(r, 1, 9)), y = 1e6 - x, voll = Math.ceil(x / 1e5) * 1e5;
          return zahl(`${tsd(x)} + ▢ = 1 000 000. Welche Zahl gehört ins Kästchen?`, y, '', 'Geh erst bis zum nächsten Hunderttausender. Dann weiter bis zur Million.', `Von ${tsd(x)} bis ${tsd(voll)} fehlen ${tsd(voll - x)}. Von dort bis 1 000 000 fehlen ${tsd(1e6 - voll)}. Zusammen: ${tsd(y)}.`, { k: 'sprung', von: x, spruenge: [voll - x, 1e6 - voll], bogen: ['+ ?', '+ ?'] },
            { fallen: [[y + 1e5, 'rechnen', 'Du hast beide Ziffern bis 10 ergänzt. Die Zehntausender füllen aber schon einen Hunderttausender auf.'], [y / 10, 'stelle', 'Da fehlt eine Null. Das Ergebnis hat sechs Stellen.'], [1e6 + x, 'operation', 'Gesucht ist, wie viel bis zur Million fehlt. Das ist weniger als eine Million.']], schritte: [[`Wie viel fehlt von ${tsd(x)} bis ${tsd(voll)}?`, voll - x], [`Wie viel fehlt von ${tsd(voll)} bis 1 000 000?`, 1e6 - voll], ['Wie viel fehlt also zusammen?', y]] });
        }
        const plus = r() < .5, u = aus(r, s === 1 ? [1000, 10000, 100000] : [1000, 10000]), gross = s === 2 && r() < .5; let a, b;
        if (s === 1) { a = plus ? z(r, 2, 7) : z(r, 4, 9); b = plus ? z(r, 2, 9 - a) : z(r, 2, a - 2); }
        else if (gross) { a = plus ? z(r, 12, 58) : z(r, 41, 98); b = plus ? z(r, 13, 39) : z(r, 12, a - 11); }
        else { a = plus ? z(r, 6, 9) : z(r, 11, 17); b = plus ? z(r, 11 - a, 9) : z(r, a - 8, 9); }
        const k = plus ? a + b : a - b, x = k * u, op = plus ? '+' : '−';
        return zahl(`Rechne im Kopf: ${tsd(a * u)} ${op} ${tsd(b * u)}`, x, '', `Die kleine Aufgabe ist ${a} ${op} ${b}. Welche Stelle gehört dazu?`, `${a} ${op} ${b} = ${k}. Es sind also ${k} ${GROSS[u]}: ${tsd(x)}.`, big(`${tsd(a * u)} ${op} ${tsd(b * u)}`),
          { fallen: [[x / 10, 'stelle', `Da fehlt eine Null. Es sind ${k} ${GROSS[u]}.`], [x * 10, 'stelle', `Da ist eine Null zu viel. Es sind ${k} ${GROSS[u]}.`], ...(plus && a === b ? [] : [[(plus ? Math.abs(a - b) : a + b) * u, 'operation', `Schau auf das Rechenzeichen. Hier steht ${plus ? 'plus' : 'minus'}.`]]), [k, 'schritt', 'Die kleine Aufgabe stimmt. Jetzt gehört noch die Stelle dazu.']], schritte: [[`Wie viel ist ${a} ${op} ${b}?`, k], [`Es sind ${k} ${GROSS[u]}. Wie heißt die Zahl?`, x]] });
      },
      (s, r) => {
        const a = z(r, 2, 9), b = z(r, 2, 9), k = a * b;
        if (s === 3 && r() < .5) {
          const A = a * 10, B = b * 1000, x = k * 10000;
          return zahl(`Rechne im Kopf: ${A} · ${tsd(B)}`, x, '', `Rechne zuerst ${a} · ${b}. Zähle dann die Nullen in beiden Zahlen.`, `${a} · ${b} = ${k}. Dahinter kommen die Nullen beider Zahlen, zusammen vier: ${tsd(x)}.`, big(`${A} · ${tsd(B)}`),
            { fallen: [[x / 10, 'stelle', `Da fehlt eine Null. ${A} hat eine Null, ${tsd(B)} hat drei.`], [x * 10, 'stelle', `Da ist eine Null zu viel. ${A} hat eine Null, ${tsd(B)} hat drei.`], [k, 'schritt', 'Die kleine Aufgabe stimmt. Jetzt fehlen noch die Nullen.'], [A + B, 'operation', 'Du hast plus gerechnet. Hier steht ein Malpunkt.']], schritte: [[`Wie viel ist ${a} · ${b}?`, k], ['Wie viele Nullen haben beide Zahlen zusammen?', 4], ['Wie heißt das Ergebnis?', x]] });
        }
        const u = aus(r, s === 1 ? [100, 1000] : [1000, 10000]), geteilt = s === 3 || (s === 2 && r() < .4), N = k * u, B = b * u;
        if (geteilt) return zahl(`Rechne im Kopf: ${tsd(N)} : ${a}`, B, '', `Die kleine Aufgabe ist ${k} : ${a}. Welche Stelle gehört dazu?`, `${tsd(N)} sind ${k} ${GROSS[u]}. ${k} : ${a} = ${b}. Es sind also ${b} ${GROSS[u]}: ${tsd(B)}.`, big(`${tsd(N)} : ${a}`),
          { fallen: [[B / 10, 'stelle', `Da fehlt eine Null. Es sind ${b} ${GROSS[u]}.`], [B * 10, 'stelle', `Da ist eine Null zu viel. Es sind ${b} ${GROSS[u]}.`], [b, 'schritt', 'Die kleine Aufgabe stimmt. Jetzt gehört noch die Stelle dazu.']], schritte: [[`Wie viel ist ${k} : ${a}?`, b], [`Es sind ${b} ${GROSS[u]}. Wie heißt die Zahl?`, B]] });
        return zahl(`Rechne im Kopf: ${a} · ${tsd(B)}`, N, '', `Die kleine Aufgabe ist ${a} · ${b}. Welche Stelle gehört dazu?`, `${a} · ${b} = ${k}. Es sind also ${k} ${GROSS[u]}: ${tsd(N)}.`, big(`${a} · ${tsd(B)}`),
          { fallen: [[N / 10, 'stelle', `Da fehlt eine Null. Es sind ${k} ${GROSS[u]}.`], [N * 10, 'stelle', `Da ist eine Null zu viel. Es sind ${k} ${GROSS[u]}.`], [k, 'schritt', 'Die kleine Aufgabe stimmt. Jetzt gehört noch die Stelle dazu.'], [a + B, 'operation', 'Du hast plus gerechnet. Hier steht ein Malpunkt.']], schritte: [[`Wie viel ist ${a} · ${b}?`, k], [`Es sind ${k} ${GROSS[u]}. Wie heißt die Zahl?`, N]] });
      },
      (s, r) => {
        const halb = r() < .5, u = aus(r, [[1000, 10000], [10000, 100000], [10000]][s - 1]);
        const k = s === 1 ? (halb ? 2 * z(r, 1, 4) : z(r, 2, 4)) : s === 2 ? (halb ? aus(r, [3, 5, 7, 9]) : u === 100000 ? aus(r, [1.5, 2.5, 3.5, 4.5]) : z(r, 6, 9)) : halb ? aus(r, [13, 25, 37, 49, 56, 72, 94, 100]) : aus(r, [6.5, 12.5, 18.5, 24.5, 27.5, 36, 47.5, 50]);
        const n = k * u, x = halb ? n / 2 : n * 2, kl = GROSS[u / 10];
        return halb
          ? zahl(`Wie viel ist die Hälfte von ${tsd(n)}?`, x, '', s === 1 ? `Die Hälfte heißt: geteilt durch 2. Die kleine Aufgabe ist ${k} : 2. Welche Stelle gehört dazu?` : `${tsd(n)} sind ${tsd(k * 10)} ${kl}. Davon die Hälfte?`, s === 1 ? `Die Hälfte von ${k} ist ${k / 2}. Also ist die Hälfte von ${tsd(n)} genau ${tsd(x)}.` : `${tsd(n)} sind ${tsd(k * 10)} ${kl}. Die Hälfte davon sind ${tsd(k * 5)} ${kl}, also ${tsd(x)}.`, model(tsd(n), '?', '?'),
            { fallen: [[n * 2, 'begriff', 'Das ist das Doppelte. Gesucht ist die Hälfte.'], [x / 10, 'stelle', 'Da fehlt eine Null. Zwei Hälften müssen zusammen wieder die ganze Zahl ergeben.'], ...(k % 2 ? [[Math.floor(k / 2) * u, 'rechnen', `Das ist zu wenig: Zweimal diese Zahl ergibt nur ${tsd(2 * Math.floor(k / 2) * u)}.`]] : [])] })
          : zahl(`Wie viel ist das Doppelte von ${tsd(n)}?`, x, '', `Rechne ${tsd(n)} + ${tsd(n)}.`, `${tsd(n)} + ${tsd(n)} = ${tsd(x)}.`, model('?', tsd(n), tsd(n)),
            { fallen: [...(Number.isInteger(n / 2) ? [[n / 2, 'begriff', 'Das ist die Hälfte. Gesucht ist das Doppelte.']] : []), [x / 10, 'stelle', 'Da fehlt eine Null. Das Doppelte ist größer als die Zahl selbst.'], [x * 10, 'stelle', 'Da ist eine Null zu viel. Das Doppelte ist zweimal die Zahl, nicht zwanzigmal.']] });
      }
    ]
  });

  const plusZahlen = (s, r) => { for (;;) { const l = s === 1 ? [z(r, 1200, 4900), z(r, 1100, 3900), z(r, 105, 990)] : s === 2 ? [z(r, 11000, 48000), z(r, 1050, 9900), z(r, 10500, 39000)] : [z(r, 110000, 480000), z(r, 10500, 99000), z(r, 105000, 390000)]; if (l.every(v => v % 10) && spalten(l).filter(c => c.u).length >= 2) return mische(r, l); } };
  Fertig('schriftlich4.plus', {
    merk: 'Stelle unter Stelle, von rechts nach links. Bei mehreren Zahlen kann der Übertrag auch 2 sein.',
    clip: [
      ['Drei Klassen sammeln Spenden. Wie viel ist es zusammen?', tab(['Klasse', 'Spenden'], ['4a', '2 475 €'], ['4b', '1 860 €'], ['4c', '938 €'])],
      ['Schreib sie untereinander. Die 938 ist kürzer. Wohin rückst du sie?', K(['  2475', '+ 1860', '+     ']), { frage: ['nach rechts', 'nach links'], ok: 0 }],
      ['Nach rechts! Einer gehören unter Einer, Zehner unter Zehner.', plusBild([2475, 1860, 938], 0)],
      ['Einer: 5 + 0 + 8 = 13. Schreib 3. Die 1 ist der Übertrag.', plusBild([2475, 1860, 938], 1)],
      ['Zehner: 7 + 6 + 3 + 1 = 17. Schreib 7, Übertrag 1.', plusBild([2475, 1860, 938], 2)],
      ['Hunderter: 4 + 8 + 9 + 1 = 22. Das sind 2 Tausender und 2 Hunderter: Übertrag 2!', plusBild([2475, 1860, 938], 3)],
      ['Tausender: 2 + 1 + 2 = 5. Die Summe ist 5 273 €.', plusBild([2475, 1860, 938])]
    ],
    zeig: [
      ['Wir addieren 36 418 + 5 297 + 12 650. Schreib Stelle unter Stelle.', plusBild([36418, 5297, 12650], 0)],
      ['Einer: 8 + 7 + 0 = 15. Schreib 5, Übertrag 1. Zehner: 1 + 9 + 5 + 1 = 16. Schreib 6, Übertrag 1.', plusBild([36418, 5297, 12650], 2)],
      ['Hunderter: 4 + 2 + 6 + 1 = 13. Schreib 3, Übertrag 1.', plusBild([36418, 5297, 12650], 3)],
      ['Tausender: 6 + 5 + 2 + 1 = 14. Schreib 4, Übertrag 1. Zehntausender: 3 + 1 + 1 = 5.', plusBild([36418, 5297, 12650])],
      ['Die Summe ist 54 365. Der Überschlag 36 000 + 5 000 + 13 000 = 54 000 passt dazu.', big(['≈ 54 000', '54 365'])]
    ],
    anders: [
      ['Du kannst 2 475 + 1 860 + 938 auch Stelle für Stelle addieren. Tausender: 2 000 + 1 000 = 3 000.', tab(['Stelle', 'Summe'], ['Tausender', '3 000'], ['Hunderter', '…'], ['Zehner', '…'], ['Einer', '…'])],
      ['Hunderter: 400 + 800 + 900 = 2 100. Zehner: 70 + 60 + 30 = 160. Einer: 5 + 0 + 8 = 13.', tab(['Stelle', 'Summe'], ['Tausender', '3 000'], ['Hunderter', '2 100'], ['Zehner', '160'], ['Einer', '13'])],
      ['Jetzt alles zusammen: 3 000 + 2 100 + 160 + 13 = 5 273.', big(['3 000 + 2 100', '+ 160 + 13', '= 5 273'])],
      ['In 2 100 stecken 2 Tausender. Genau das ist beim schriftlichen Rechnen der Übertrag 2.', big(['[2] 100', 'Übertrag [2]'])]
    ],
    gen: [
      (s, r) => {
        const l = plusZahlen(s, r), x = summe(l), sp = spalten(l);
        return zahl(`Rechne schriftlich: ${l.map(tsd).join(' + ')}`, x, '', 'Schreib Einer unter Einer. Rechne von rechts nach links und nimm jeden Übertrag mit.', `Spaltensummen mit Übertrag: ${sp.map((c, i) => `${STELLE[i]} ${c.s}`).join(', ')}. Schreib je die letzte Ziffer, der Zehner ist der Übertrag. Summe: ${tsd(x)}.`, plusBild(l, 0),
          { fallen: [[ohneUe(l), 'rechnen', 'Hier fehlen die Überträge. Ab 10 wandert der Zehner in die nächste Spalte.'], [ueNurEins(l), 'regel', 'Bei drei Zahlen kann der Übertrag auch 2 sein. Schau auf die ganze Spaltensumme.'], [linksbuendig(l), 'stelle', 'Eine kürzere Zahl ist nach links verrutscht. Ihre Einer gehören unter die Einer.']], schritte: [[`Rechne zuerst ${tsd(l[0])} + ${tsd(l[1])}.`, l[0] + l[1]], [`Jetzt noch + ${tsd(l[2])}.`, x]] });
      },
      (s, r) => {
        const i = [0, 1, z(r, 1, 2)][s - 1], ziel = r() < (s === 1 ? .35 : .5) ? 2 : 1; let l, c; do { l = plusZahlen(s, r); c = spalten(l); } while (c[i].u !== ziel || (i && !c[i - 1].u));
        const sp = c[i].s, u = c[i].u, rein = i ? c[i - 1].u : 0, ohne = Math.floor((sp - rein) / 10);
        return zahl(`Du addierst die drei Zahlen. Welchen Übertrag nimmst du von den ${STELLE[i]}n mit zu den ${STELLE[i + 1]}n?`, u, '', i ? `Zähl die ${STELLE[i]} zusammen. Der Übertrag von rechts zählt mit.` : 'Zähl die drei Einer zusammen. Wie viele Zehner stecken in der Summe?', `${STELLE[i]}: ${l.map(v => zi(v, i)).join(' + ')}${rein ? ` + ${rein}` : ''} = ${sp}. Du schreibst ${sp % 10} und nimmst ${u} als Übertrag mit.`, plusBild(l, i),
          { fallen: [[sp % 10, 'begriff', 'Das ist die Ziffer, die du hinschreibst. Der Übertrag ist der Zehner der Spaltensumme.'], [sp, 'begriff', 'Das ist die ganze Spaltensumme. Der Übertrag ist nur ihr Zehner.'], ...(u === 2 ? [[1, 'regel', `Die Spaltensumme ist ${sp}. Wie viele Zehner stecken darin?`]] : []), [ohne, 'schritt', 'Der Übertrag von rechts zählt in dieser Spalte mit.']], schritte: [[i ? `Wie viel ergeben die ${STELLE[i]} zusammen, mit dem Übertrag von rechts?` : 'Wie viel ergeben die drei Einer zusammen?', sp], ['Wie viele Zehner stecken in dieser Zahl?', u]] });
      },
      (s, r) => {
        const n = s + 3, A = +mische(r, [1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, n).join(''), m = s === 1 ? 2 : z(r, 2, n - 2), B = +mische(r, [1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, m).join(''), k = s === 3 ? z(r, m - 2, m - 1) : m - 1, x = zi(B, k);
        return wahl(r, `${aus(r, NAMEN)} schreibt ${tsd(A)} + ${tsd(B)} untereinander. Unter welcher Ziffer von ${tsd(A)} steht die ${x} von ${tsd(B)}?`, `unter der ${zi(A, k)}`, [[`unter der ${zi(A, n - m + k)}`, 'stelle', `So stünden ${STELLE[k]} unter ${STELLE[n - m + k]}n. Rück die ${tsd(B)} ganz nach rechts.`], [`unter der ${zi(A, k + 1)}`, 'stelle', 'Das ist eine Stelle zu weit links. Zähl die Stellen von rechts ab.']], `In ${tsd(B)} steht die ${x} für ${x} ${STELLE[k]}. Wo stehen die ${STELLE[k]} der oberen Zahl?`, `Die ${x} bedeutet ${x} ${STELLE[k]}. ${STELLE[k]} gehören unter ${STELLE[k]}, also unter die ${zi(A, k)}.`, stt(['', ziffern(A)], ['+', Array(n).fill('')]));
      },
      (s, r) => {
        const l = plusZahlen(s, r), x = summe(l), [a, b, c] = l.map(tsd);
        const [q, e] = aus(r, [[[`Ein Zoo zählt an drei Tagen ${a}, ${b} und ${c} Gäste. Wie viele Gäste sind es zusammen?`, ''], [`Drei Schulen sammeln ${a}, ${b} und ${c} Pfandflaschen. Wie viele Flaschen sind es zusammen?`, ''], [`Ein Lastwagen lädt Kisten mit ${a} kg, ${b} kg und ${c} kg. Wie schwer ist die ganze Ladung?`, 'kg'], [`Familie Kaya fährt im Urlaub drei Strecken: ${a} km, ${b} km und ${c} km. Wie lang ist der ganze Weg?`, 'km']], [[`Zu drei Spielen kommen ${a}, ${b} und ${c} Fans ins Stadion. Wie viele Fans sind es zusammen?`, ''], [`Ein Schiff lädt Kisten mit ${a} kg, ${b} kg und ${c} kg. Wie schwer ist die ganze Ladung?`, 'kg'], [`In drei Orten wohnen ${a}, ${b} und ${c} Menschen. Wie viele sind es zusammen?`, '']], [[`In drei Städten wohnen ${a}, ${b} und ${c} Menschen. Wie viele sind es zusammen?`, ''], [`Ein Freizeitpark zählt in drei Monaten ${a}, ${b} und ${c} Gäste. Wie viele Gäste sind es zusammen?`, ''], [`Eine Fabrik baut in drei Jahren ${a}, ${b} und ${c} Fahrräder. Wie viele Fahrräder sind es zusammen?`, '']]][s - 1]);
        return zahl(q, x, e, 'Alles kommt zusammen. Schreib die drei Zahlen stellengerecht untereinander.', `Zusammen heißt addieren: ${l.map(tsd).join(' + ')} = ${tsd(x)}.`, model('?', ...l.map(tsd)),
          { fallen: [[ohneUe(l), 'rechnen', 'Die Rechenart passt. Unterwegs sind Überträge verloren gegangen.'], [l[0] + l[1], 'schritt', 'Das sind erst zwei der drei Zahlen. Die dritte fehlt noch.'], [linksbuendig(l), 'stelle', 'Eine kürzere Zahl ist nach links verrutscht. Ihre Einer gehören unter die Einer.']], schritte: [[`Rechne zuerst ${tsd(l[0])} + ${tsd(l[1])}.`, l[0] + l[1]], [`Jetzt noch + ${tsd(l[2])}.`, x]] });
      }
    ]
  });

  const minusPaar = (s, r) => { for (;;) { const a = s === 1 ? z(r, 2100, 9899) : s === 2 ? z(r, 20000, 99999) : aus(r, [z(r, 2, 9) * 100000, z(r, 21, 98) * 10000, z(r, 2, 9) * 100000 + z(r, 1, 9) * 100 + z(r, 1, 9), z(r, 200000, 999999)]), b = z(r, Math.round(a / 8), a - Math.round(a / 8)); if (b % 10 && summe(borgt(a, b)) >= 2 && (s === 1 ? !`${a}`.includes('0') : nullWeg(a, b) > 0)) return [a, b]; } };
  Fertig('schriftlich4.minus', {
    merk: 'Reicht es oben nicht, entbündle links. Steht dort eine 0, hol von weiter links: Aus 0 wird 9.',
    clip: [
      ['Lena will 4 003 Schritte gehen. 1 256 hat sie schon.', unter('−', 4003, 1256)],
      ['Einer: 3 − 6 geht nicht. Bei den Zehnern und Hundertern liegt nichts.', { k: 'dienes', t: 4, e: 3 }],
      ['Wo holst du dir etwas zum Entbündeln?', stt(['', [4, 0, 0, 3]], ['−', [1, 2, 5, 6]]), { frage: ['bei den Tausendern', 'gar nicht'], ok: 0 }],
      ['Ein Tausender wird zu 10 Hundertern. Es bleiben 3 Tausender.', { k: 'dienes', t: 3, h: 10, e: 3 }],
      ['Ein Hunderter wird zu 10 Zehnern, ein Zehner zu 10 Einern.', { k: 'dienes', t: 3, h: 9, z: 9, e: 13 }],
      ['Oben steht jetzt 3, 9, 9 und 13. Rechne Stelle für Stelle von rechts.', stt(['', [3, 9, 9, 13]], ['−', [1, 2, 5, 6]], ['=', [2, 7, 4, 7]])],
      ['Noch 2 747 Schritte. Probe: Mit den 1 256 dazu sind es wieder 4 003.', minusBild(4003, 1256)]
    ],
    zeig: [
      ['Wir rechnen 60 250 − 27 483. Stelle unter Stelle, rechts geht es los.', unter('−', 60250, 27483)],
      ['Einer: 0 − 3 geht nicht. Entbündle einen Zehner: 10 − 3 = 7. Es bleiben 4 Zehner.', stt(['', [6, 0, 2, 4, 10]], ['−', [2, 7, 4, 8, 3]], ['=', ['', '', '', '', 7]])],
      ['Zehner: 4 − 8 geht nicht. Entbündle einen Hunderter: 14 − 8 = 6. Es bleibt 1 Hunderter.', stt(['', [6, 0, 1, 14, 10]], ['−', [2, 7, 4, 8, 3]], ['=', ['', '', '', 6, 7]])],
      ['Hunderter: 1 − 4 geht nicht, Tausender: 0. Ein Zehntausender hilft: Er wird zu 10 Tausendern.', stt(['', [5, 10, 1, 14, 10]], ['−', [2, 7, 4, 8, 3]], ['=', ['', '', '', 6, 7]])],
      ['1 Tausender wird zu 10 Hundertern: 11 − 4 = 7. Es bleiben 9 Tausender: 9 − 7 = 2. Zuletzt 5 − 2 = 3: 32 767.', minusBild(60250, 27483)]
    ],
    anders: [
      ['Ein Trick bei vielen Nullen: Der Unterschied bleibt gleich, wenn beide Zahlen gleich viel kleiner werden.', big(['9 − 6 = 3', '8 − 5 = 3'])],
      ['Mach beide Zahlen um 4 kleiner. Dann stehen oben keine Nullen mehr: Aus 4 003 − 1 256 wird 3 999 − 1 252.', tab(['', 'vorher', 'beide − 4'], ['oben', '4 003', '3 999'], ['unten', '1 256', '1 252'])],
      ['Jetzt reicht es in jeder Spalte: 9 − 2, 9 − 5, 9 − 2 und 3 − 1. Ergebnis: 2 747, ganz ohne Entbündeln.', unter('−', 3999, 1252, 2747)]
    ],
    gen: [
      (s, r) => {
        const [a, b] = minusPaar(s, r), x = a - b, g = borgt(a, b), nw = nullWeg(a, b);
        return zahl(`Rechne schriftlich: ${tsd(a)} − ${tsd(b)}`, x, '', s === 1 ? 'Beginne bei den Einern. Reicht es oben nicht, entbündle den Nachbarn links.' : 'Steht beim Nachbarn eine 0, hol von weiter links. Aus der 0 wird dann eine 9.', `${minusWeg(a, b)} Ergebnis: ${tsd(x)}.`, unter('−', a, b),
          { fallen: [[kleinVonGross(a, b), 'rechnen', 'Du hast in manchen Spalten unten minus oben gerechnet. Es geht immer oben minus unten.'], ...(nw ? [[x + nw, 'regel', 'Aus der 0 wird beim Entbündeln erst 10. Sie gibt aber gleich 1 weiter. Es bleibt 9.']] : []), ...g.flatMap((v, i) => v && i < 2 ? [zi(a, i + 1) === 0 ? [x + 10 ** (i + 1), 'regel', `Bei den ${STELLE[i + 1]}n steht oben 0. Aus ihr wird erst 10, dann gibt sie 1 weiter. Es bleibt 9.`] : [x + 10 ** (i + 1), 'rechnen', i && zi(a, i) === 0 && g[i - 1] ? `Ein ${STELLE[i + 1]} wurde entbündelt. Bei den ${STELLE[i + 1]}n ist oben jetzt 1 weniger.` : `Für die ${STELLE[i]} hast du entbündelt. Bei den ${STELLE[i + 1]}n ist oben jetzt 1 weniger.`]] : []), [a + b, 'operation', 'Du hast addiert. Hier steht ein Minus.']], schritte: [['Welche Ziffer steht im Ergebnis bei den Einern?', zi(x, 0)], ['Welche Ziffer steht bei den Zehnern?', zi(x, 1)], ['Rechne bis ganz links weiter. Wie heißt das Ergebnis?', x]] });
      },
      (s, r) => {
        // Nach dem Entbündeln für die Einer: Wie viel steht oben?
        const h = z(r, 2, 9), e = z(r, 0, 7), t = z(r, 2, 9), be = z(r, e + 1, 9), bz = z(r, 1, 8), bh = z(r, 1, h - 1);
        if (s === 1) {
          const zz = z(r, 2, 9), a = h * 100 + zz * 10 + e, b = bh * 100 + bz * 10 + be, einer = r() < .5;
          return einer
            ? zahl(`${a} − ${b}: Du entbündelst einen Zehner für die Einer. Wie viele Einer hast du dann oben?`, e + 10, '', 'Ein Zehner ist so viel wert wie 10 Einer. Die kommen zu den Einern dazu.', `Aus einem Zehner werden 10 Einer. Bei den Einern stand oben ${e}. Jetzt sind es ${e} + 10 = ${e + 10}. Dann geht ${e + 10} − ${be} = ${e + 10 - be}.`, stt(['', [h, zz, e]], ['−', [bh, bz, be]]), { fallen: [[10, 'schritt', 'Die 10 neuen Einer kommen zu den Einern dazu, die oben schon stehen.'], [e, 'schritt', 'So viele waren es vorher. Jetzt kommen die Einer aus dem Zehner dazu.'], [e + 1, 'stelle', 'Ein Zehner bringt mehr als einen Einer. Wie viele Einer stecken in einem Zehner?']] })
            : zahl(`${a} − ${b}: Du entbündelst einen Zehner für die Einer. Wie viele Zehner bleiben oben?`, zz - 1, '', 'Einer der Zehner ist jetzt zu 10 Einern geworden.', `Oben waren ${zz} Zehner. Einer davon wurde zu 10 Einern. ${zz === 2 ? 'Es bleibt 1 Zehner' : `Es bleiben ${zz - 1} Zehner`}.`, stt(['', [h, zz, e]], ['−', [bh, bz, be]]), { fallen: [[zz, 'schritt', 'So viele waren es vorher. Einer davon ist zu 10 Einern geworden.'], [zz + 10, 'begriff', 'Die 10 kommen zu den Einern, nicht zu den Zehnern.']] });
        }
        if (s === 2) {
          const a = t * 1000 + h * 100 + e, b = z(r, 1, t - 1) * 1000 + bh * 100 + bz * 10 + be, zehner = r() < .5, pic = stt(['', [t, h, 0, e]], ['−', ziffern(b)]);
          const why = `Bei den Zehnern steht 0. Ein Hunderter wird zu 10 Zehnern, einer davon zu 10 Einern. Oben stehen dann ${h - 1} Hunderter und 9 Zehner.`;
          return zehner
            ? zahl(`${tsd(a)} − ${tsd(b)}: Du entbündelst für die Einer. Wie viele Zehner stehen danach oben?`, 9, '', 'Bei den Zehnern steht 0. Woher bekommen sie etwas? Und was geben sie weiter?', why, pic, { fallen: [[10, 'regel', 'Aus dem Hunderter werden 10 Zehner. Einer davon wird aber gleich zu 10 Einern.'], [0, 'schritt', 'Die 0 bleibt nicht. Sie bekommt 10 vom Hunderter. Was gibt sie an die Einer weiter?']], schritte: [['Ein Hunderter wird entbündelt. Wie viele Zehner sind das?', 10], ['Ein Zehner wandert zu den Einern. Wie viele Zehner bleiben?', 9]] })
            : zahl(`${tsd(a)} − ${tsd(b)}: Du entbündelst für die Einer. Wie viele Hunderter stehen danach oben?`, h - 1, '', 'Bei den Zehnern steht 0. Also muss ein Hunderter helfen.', why, pic, { fallen: [[h, 'schritt', 'Ein Hunderter wurde entbündelt. Oben ist dort jetzt 1 weniger.'], [9, 'ablesen', 'Die 9 steht danach bei den Zehnern. Gefragt sind die Hunderter.'], [h + 10, 'begriff', 'Die Hunderter bekommen nichts dazu. Sie geben einen ab.']] });
        }
        const a = t * 1000 + e, b = z(r, 1, t - 1) * 1000 + z(r, 1, 9) * 100 + bz * 10 + be, wo = z(r, 1, 3), pic = stt(['', [t, 0, 0, e]], ['−', ziffern(b)]);
        return zahl(`${tsd(a)} − ${tsd(b)}: Du entbündelst für die Einer. Wie viele ${STELLE[wo]} stehen danach oben?`, wo === 3 ? t - 1 : 9, '', 'Zehner und Hunderter sind 0. Der Tausender muss helfen. Geh dann Stelle für Stelle nach rechts.', `Ein Tausender wird zu 10 Hundertern, einer davon zu 10 Zehnern, einer davon zu 10 Einern. Oben steht dann ${t - 1}, 9, 9 und ${e + 10}.`, pic,
          { fallen: wo === 3 ? [[t, 'schritt', 'Ein Tausender wurde entbündelt. Oben ist dort jetzt 1 weniger.'], [9, 'ablesen', 'Die 9 steht bei den Hundertern und Zehnern. Gefragt sind die Tausender.']] : [[10, 'regel', `Es kommen zwar 10 ${STELLE[wo]} an. Einer davon wandert aber gleich weiter nach rechts.`], [0, 'schritt', 'Die 0 bleibt nicht. Sie bekommt 10 von links. Was gibt sie nach rechts weiter?']] });
      },
      (s, r) => {
        const [a, b] = minusPaar(s, r), x = a - b, A = tsd(a), B = tsd(b), nw = nullWeg(a, b);
        const [q, e] = aus(r, [[[`Der Zähler im Auto zeigt ${A} km. Vor der Reise stand er bei ${B} km. Wie weit ist die Familie gefahren?`, 'km'], [`Eine Halle hat ${A} Plätze. ${B} Karten sind verkauft. Wie viele Plätze sind noch frei?`, ''], [`Ein Lastwagen darf ${A} kg laden. ${B} kg sind schon drauf. Wie viel passt noch dazu?`, 'kg']], [[`In einer Stadt wohnen ${A} Menschen, im Nachbarort ${B}. Wie viele wohnen in der Stadt mehr?`, ''], [`Ein Stadion hat ${A} Plätze. ${B} Karten sind verkauft. Wie viele Plätze sind noch frei?`, ''], [`Ein Schiff darf ${A} kg laden. ${B} kg sind schon an Bord. Wie viel passt noch dazu?`, 'kg']], [[`In einer Stadt wohnen ${A} Menschen, in der Nachbarstadt ${B}. Wie viele wohnen in der ersten Stadt mehr?`, ''], [`Ein Verlag druckt ${A} Bücher. ${B} sind schon verkauft. Wie viele Bücher sind noch übrig?`, ''], [`Eine Fabrik soll ${A} Schrauben liefern. ${B} sind schon fertig. Wie viele fehlen noch?`, '']]][s - 1]);
        return zahl(q, x, e, 'Gesucht ist der Unterschied zwischen den beiden Zahlen. Welche Rechenart passt?', `Der Unterschied ist eine Minusaufgabe: ${A} − ${B} = ${tsd(x)}. Probe: ${tsd(x)} + ${B} = ${A}.`, model(A, B, '?'),
          { fallen: [[a + b, 'operation', 'So wäre es mehr als die größere Zahl. Gesucht ist der Unterschied.'], [kleinVonGross(a, b), 'rechnen', 'Die Rechenart passt. Rechne in jeder Spalte oben minus unten.'], ...(nw ? [[x + nw, 'regel', 'Die Rechenart passt. Aus einer 0 wird beim Entbündeln eine 9, keine 10.']] : [])] });
      }
    ]
  });

  /** Krumme Zahl zwischen lo und hi Zehnteln von st, die deutlich näher an einem Vielfachen von st liegt als an der Mitte */
  const nahe = (r, st, lo, hi) => { let n; do n = z(r, lo * st / 10, hi * st / 10); while (n % 10 === 0 || Math.abs(n - Math.round(n / st) * st) > .3 * st || n < st / 2); return n; };
  Fertig('schriftlich4.ueberschlag', {
    merk: 'Runde und rechne im Kopf. Liegt dein Ergebnis weit weg vom Überschlag, such den Fehler.',
    clip: [
      ['Ben addiert zwei Zahlen und schreibt 79 159.', unter('+', 4862, 3197, 79159)],
      ['Kann das stimmen? Prüf es mit einem Überschlag: erst runden, dann rechnen.', big(['4 862 + 3 197', '≈ ? + ?'])],
      ['Runde auf Tausender: 4 862 ist ungefähr 5 000, 3 197 ungefähr 3 000.', big(['4 862 ≈ [5 000]', '3 197 ≈ [3 000]'])],
      ['5 000 + 3 000 = 8 000. Passt Bens 79 159 dazu?', big(['≈ 8 000', '79 159 ?']), { frage: ['ja, ungefähr', 'nein, viel zu groß'], ok: 1 }],
      ['Nein. Es muss nahe bei 8 000 liegen. Ben rechnet noch einmal.', { k: 'strahl', von: 0, bis: 80000, teile: 8, zeige: [0, 8], marken: [[0.8, '≈ 8 000'], [7.9, 'Ben']] }],
      ['Jetzt hat er 8 059. Das liegt nahe bei 8 000. So kann es stimmen.', plusBild([4862, 3197])],
      ['Mach den Überschlag am besten schon vor dem Rechnen.', big(['4 862 + 3 197', '≈ 8 000', '= 8 059'])]
    ],
    zeig: [
      ['Wir überschlagen 62 318 − 28 745, bevor wir genau rechnen.', big('62 318 − 28 745')],
      ['Runde beide auf Zehntausender: 62 318 ist ungefähr 60 000, 28 745 ungefähr 30 000.', big(['62 318 ≈ [60 000]', '28 745 ≈ [30 000]'])],
      ['Rechne im Kopf: 60 000 − 30 000 = 30 000. Das Ergebnis liegt in der Nähe von 30 000.', big('60 000 − 30 000 = 30 000')],
      ['Schriftlich kommt 33 573 heraus. Das passt. 3 573 oder 91 063 wären sicher falsch.', unter('−', 62318, 28745, 33573)],
      ['Reichen 9 000 € für alle drei? Runde jeden Preis: 4 000 + 2 000 + 5 000 = 11 000. Das Geld reicht nicht.', tab(['Wunsch', 'Preis'], ['Tablets', '3 812 €'], ['Regale', '2 145 €'], ['Bühne', '4 879 €'])]
    ],
    anders: [
      ['Du kannst das Ergebnis auch einzäunen. Runde beide Zahlen ab: 4 000 + 3 000 = 7 000. Das ist zu wenig.', big(['4 862 + 3 197', '> 4 000 + 3 000'])],
      ['Runde beide auf: 5 000 + 4 000 = 9 000. Das ist zu viel.', big(['4 862 + 3 197', '< 5 000 + 4 000'])],
      ['Das richtige Ergebnis liegt sicher zwischen 7 000 und 9 000. Alles außerhalb ist falsch.', { k: 'strahl', von: 7000, bis: 9000, teile: 20, zeige: [[0, '7 000'], [10, '8 000'], [20, '9 000']], marken: [[10.6, '8 059']] }]
    ],
    gen: [
      (s, r) => {
        const st = [1000, 10000, 100000][s - 1], name = GROSS[st], plus = r() < .5, kr = (lo, hi) => nahe(r, st, lo, hi);
        const a = plus ? kr(17, 54) : kr(57, 94), b = kr(17, plus ? 44 : 33), R = n => Math.round(n / st) * st, F = n => Math.floor(n / st) * st, ra = R(a), rb = R(b), op = plus ? '+' : '−', x = plus ? ra + rb : ra - rb, genau = plus ? a + b : a - b;
        return zahl(`Überschlage ${tsd(a)} ${op} ${tsd(b)}. Runde beide Zahlen auf ${name} und rechne dann.`, x, '', 'Erst runden, dann rechnen. Beim Runden zählt die Ziffer rechts neben der Stelle.', `Aus ${tsd(a)} wird ${tsd(ra)}, aus ${tsd(b)} wird ${tsd(rb)}. ${tsd(ra)} ${op} ${tsd(rb)} = ${tsd(x)}. Genau sind es ${tsd(genau)}.`, big([`${tsd(a)} ${op} ${tsd(b)}`, `≈ ? ${op} ?`]),
          { fallen: [[genau, 'begriff', 'Das ist das genaue Ergebnis. Beim Überschlag rundest du zuerst.'], [plus ? F(a) + F(b) : F(a) - F(b), 'regel', `Du hast beide abgerundet. Prüfe bei jeder Zahl, welcher ${name} näher liegt.`], [R(genau), 'schritt', 'Du hast erst gerechnet und dann gerundet. Beim Überschlag ist es andersherum.'], ...(plus && ra === rb ? [] : [[plus ? Math.abs(ra - rb) : ra + rb, 'operation', `Schau auf das Rechenzeichen. Hier steht ${plus ? 'plus' : 'minus'}.`]])], schritte: [[`Runde ${tsd(a)} auf ${name}.`, ra], [`Runde ${tsd(b)} auf ${name}.`, rb], ['Rechne mit den gerundeten Zahlen.', x]] });
      },
      (s, r) => {
        const st = [1000, 10000, 100000][s - 1], plus = r() < .5, kr = (lo, hi) => nahe(r, st, lo, hi);
        let a, b; do { a = plus ? kr(17, 54) : kr(57, 94); b = kr(17, plus ? 44 : 33); } while (a + b > 1000000); const ra = Math.round(a / st) * st, rb = Math.round(b / st) * st, op = plus ? '+' : '−', x = plus ? a + b : a - b, est = plus ? ra + rb : ra - rb;
        return wahl(r, `Welches Ergebnis kann bei ${tsd(a)} ${op} ${tsd(b)} stimmen? Ein Überschlag genügt.`, tsd(x), plus ? [s === 3 ? [tsd(Math.floor(x / 10)), 'stelle', 'Das ist viel zu klein. Der Überschlag zeigt dir, wie viele Stellen das Ergebnis hat.'] : [tsd(x * 10 + z(r, 1, 9)), 'stelle', 'Das ist viel zu groß. Der Überschlag zeigt dir, wie viele Stellen das Ergebnis hat.'], [tsd(Math.abs(a - b)), 'operation', 'Das ist der Unterschied der beiden Zahlen. Hier wird addiert.']] : [[tsd(a + b), 'operation', 'Das ist die Summe der beiden Zahlen. Hier wird subtrahiert.'], [tsd(Math.floor(x / 10)), 'stelle', 'Das ist viel zu klein. Der Überschlag zeigt dir, wie viele Stellen das Ergebnis hat.']], `Runde beide Zahlen auf ${GROSS[st]} und rechne im Kopf.`, `Überschlag: ${tsd(ra)} ${op} ${tsd(rb)} = ${tsd(est)}. Nur ${tsd(x)} liegt in der Nähe.`, big([`${tsd(a)} ${op} ${tsd(b)}`, '≈ ?']));
      },
      (s, r) => {
        const st = [1000, 10000, 100000][s - 1], plus = r() < .5, kr = (lo, hi) => nahe(r, st, lo, hi);
        let a, b; do { a = plus ? kr(17, 54) : kr(57, 94); b = kr(17, plus ? 44 : 33); } while (a + b > 1000000); const ra = Math.round(a / st) * st, rb = Math.round(b / st) * st, op = plus ? '+' : '−', x = plus ? a + b : a - b, est = plus ? ra + rb : ra - rb, stimmt = r() < .45;
        const w = stimmt ? x : plus ? aus(r, [s === 3 ? Math.floor(x / 10) : x * 10 + z(r, 1, 9), Math.abs(a - b)]) : aus(r, [a + b, Math.floor(x / 10)]), ja = 'Ja, das kann stimmen.', nein = 'Nein, das kann nicht stimmen.', ue = `${tsd(ra)} ${op} ${tsd(rb)} = ${tsd(est)}`;
        return wahl(r, `${aus(r, NAMEN)} rechnet ${tsd(a)} ${op} ${tsd(b)} = ${tsd(w)}. Kann das stimmen? Prüfe mit einem Überschlag.`, stimmt ? ja : nein, stimmt ? [[nein, 'rechnen', `Überschlage noch einmal: ${ue}. Das liegt nah an ${tsd(w)}.`]] : [[ja, 'schritt', `Überschlage: ${ue}. Liegt ${tsd(w)} in der Nähe?`]], `Runde beide Zahlen auf ${GROSS[st]} und rechne im Kopf.`, `Überschlag: ${ue}. ${stimmt ? `${tsd(w)} liegt in der Nähe. Es kann stimmen.` : `${tsd(w)} liegt weit daneben. Richtig ist ${tsd(x)}.`}`, unter(op, a, b, w));
      },
      // Reicht das Geld? Stufe 1 hat zwei Preise wie in Klasse 3 („Überschlagen“) und im Clip; drei Preise zeigt „Zeig es mir“ (Schritt 5), sie kommen ab Stufe 2.
      (s, r) => {
        const st = [100, 1000, 10000][s - 1], kr = () => nahe(r, st, 17, 48), p = s === 1 ? [kr(), kr()] : [kr(), kr(), kr()], rp = p.map(n => Math.round(n / st) * st), est = summe(rp), reicht = r() < .5, B = est + (reicht ? 2 : -2) * st;
        const [wer, dinge] = [['Der Sportverein', ['Bälle', 'Trikots', 'Tornetze']], ['Die Schule', ['Tablets', 'Regale', 'Bühne']], ['Die Stadt', ['Spielplatz', 'Radweg', 'Brunnen']]][s - 1], ja = 'Ja, das Geld reicht.', nein = 'Nein, das Geld reicht nicht.', ue = `${rp.map(tsd).join(' + ')} = ${tsd(est)}`;
        return wahl(r, `${wer} hat ${tsd(B)} €. Die Liste zeigt, was ${s === 3 ? 'gebaut' : 'gekauft'} werden soll. Reicht das Geld? Überschlage.`, reicht ? ja : nein, [[reicht ? nein : ja, 'schritt', `Überschlage: ${ue}. Vergleiche das mit ${tsd(B)} €.`]], `Runde jeden Preis auf ${GROSS[st]} und zähle zusammen.`, `Überschlag: ${ue}. Das ist deutlich ${reicht ? 'weniger' : 'mehr'} als ${tsd(B)} €. Genau sind es ${tsd(summe(p))} €.`, tab(['Wunsch', 'Preis'], ...dinge.slice(0, p.length).map((d, i) => [d, `${tsd(p[i])} €`])));
      }
    ]
  });

  // ---------- Lektion 2: Schriftlich malnehmen ----------
  const malZahl = (s, r) => { for (;;) { const d = s === 1 ? z(r, 3, 6) : z(r, 4, 9); let a = s === 1 ? z(r, 112, 489) : s === 2 ? z(r, 1203, 9876) : z(r, 10234, 98765); if (s === 3 && r() < .5) a -= zi(a, 2) * 100; if (a % 10 > 1 && ohneMerk(a, d) !== a * d && (s > 1 || !`${a}`.includes('0'))) return [a, d]; } };
  Fertig('schriftlich4.mal1', {
    merk: 'Nimm Stelle für Stelle mal, von rechts nach links. Die Merkzahl kommt erst danach dazu.',
    clip: [
      ['6 Kisten, in jeder 243 Äpfel. Wie viele sind das?', model('?', '243', '243', '243', '243', '243', '243')],
      ['Du kennst das Zerlegen: 200 · 6, dann 40 · 6, dann 3 · 6.', tab(['Aufgabe', 'Ergebnis'], ['200 · 6', '1 200'], ['40 · 6', '240'], ['3 · 6', '18'], ['243 · 6', '1 458'])],
      ['Schriftlich geht es kürzer. Beginne bei den Einern: 3 · 6 = 18.', malBild(243, 6, 0)],
      ['Schreib die 8 hin. Was machst du mit der 1 von der 18?', K(['243 · 6', '', '      8'], { strich: [0] }), { frage: ['merken', 'weglassen'], ok: 0 }],
      ['Die 1 ist ein Zehner: die Merkzahl. Zehner: 4 · 6 = 24, plus 1 sind 25.', malBild(243, 6, 1)],
      ['Schreib 5, merk dir 2. Hunderter: 2 · 6 = 12, plus 2 sind 14.', malBild(243, 6, 2)],
      ['Ergebnis: 1 458 Äpfel. Dasselbe wie beim Zerlegen, nur kürzer.', malBild(243, 6)]
    ],
    zeig: [
      ['Wir rechnen 4 708 · 7. Zuerst der Überschlag: 5 000 · 7 = 35 000.', malBild(4708, 7, 0)],
      ['Einer: 8 · 7 = 56. Schreib 6, merk dir 5.', malBild(4708, 7, 1)],
      ['Zehner: 0 · 7 = 0, plus die gemerkte 5 sind 5. Schreib 5.', malBild(4708, 7, 2)],
      ['Hunderter: 7 · 7 = 49. Schreib 9, merk dir 4. Tausender: 4 · 7 = 28, plus 4 sind 32.', malBild(4708, 7)],
      ['Das Ergebnis ist 32 956. Es liegt nahe am Überschlag 35 000.', big(['4 708 · 7', '= 32 956'])]
    ],
    anders: [
      ['Mal ist mehrmals plus. Schreib 243 sechsmal untereinander und addiere.', plusBild(Array(6).fill(243), 0)],
      ['Einer: Sechs Dreien sind 18. Das ist 3 · 6. Schreib 8, Übertrag 1.', plusBild(Array(6).fill(243), 1)],
      ['Zehner: Sechs Vieren sind 24, plus 1 sind 25. Hunderter: Sechs Zweien sind 12, plus 2 sind 14.', plusBild(Array(6).fill(243))],
      ['Die Merkzahl beim Malnehmen ist also dasselbe wie der Übertrag beim Addieren.', malBild(243, 6)]
    ],
    gen: [
      (s, r) => {
        const [a, d] = malZahl(s, r), x = a * d, p0 = zi(a, 0) * d, u0 = Math.floor(p0 / 10), p1 = zi(a, 1) * d + u0;
        return zahl(`Rechne schriftlich: ${tsd(a)} · ${d}`, x, '', 'Beginne bei den Einern. Schreib nur die letzte Ziffer hin und merk dir den Zehner.', `Von rechts: ${malWeg(a, d)}. Schreib je die letzte Ziffer, den Zehner merkst du dir. Ergebnis: ${tsd(x)}.`, malBild(a, d, 0),
          { fallen: [[ohneMerk(a, d), 'rechnen', 'Hier fehlen die Merkzahlen. Nach jedem Malnehmen kommt die gemerkte Zahl dazu.'], [merkVorher(a, d), 'vorrang', 'Erst malnehmen, dann die Merkzahl addieren. Nicht andersherum.'], [+ziffern(a).map(c => c * d).join(''), 'stelle', 'Du hast alle Teilergebnisse nebeneinander geschrieben. Von jedem gehört nur die letzte Ziffer hin.'], ...(`${a}`.includes('0') ? [[+`${a}`.replace(/0/g, '1') * d, 'regel', `0 · ${d} ist 0. Dort kommt nur die Merkzahl hin.`]] : [])], schritte: [[`Einer: Wie viel ist ${zi(a, 0)} · ${d}?`, p0], [`Zehner: Wie viel ist ${zi(a, 1)} · ${d}${u0 ? ` + ${u0}` : ''}?`, p1], ['Rechne so weiter bis ganz links. Wie heißt das Ergebnis?', x]] });
      },
      (s, r) => {
        // Welche Ziffer kommt an einer Stelle ins Ergebnis? Die Merkzahl wartet schon im Bild.
        const i = [1, 2, z(r, 2, 3)][s - 1]; let a, d, u; do { [a, d] = malZahl(s === 1 ? 1 : s === 2 ? 2 : 3, r); u = 0; for (let k = 0; k < i; k++) u = Math.floor((zi(a, k) * d + u) / 10); } while (!u);
        const c = zi(a, i), p = c * d + u, letzte = i === len(a) - 1;
        return zahl(`Du rechnest ${tsd(a)} · ${d}. Welche Ziffer schreibst du bei den ${STELLE[i]}n ins Ergebnis?`, p % 10, '', `Rechne ${c} · ${d}. Dann kommt die kleine Merkzahl aus dem Bild dazu.`, `${c} · ${d} = ${c * d}, plus die Merkzahl ${u} sind ${p}. Du schreibst die ${p % 10}${p > 9 ? (letzte ? ` und davor die ${Math.floor(p / 10)}` : ` und merkst dir ${Math.floor(p / 10)}`) : ''}.`, malBild(a, d, i),
          { fallen: [[c * d % 10, 'rechnen', `Das ist die letzte Ziffer von ${c} · ${d}. Die Merkzahl kommt noch dazu.`], ...(p > 9 ? [[Math.floor(p / 10), 'begriff', 'Das ist die neue Merkzahl. Hingeschrieben wird die letzte Ziffer.']] : []), [(c + u) * d % 10, 'vorrang', 'Erst malnehmen, dann die Merkzahl addieren.']], schritte: [[`Wie viel ist ${c} · ${d}?`, c * d], ...(p > 9 ? [[`Zähle die Merkzahl ${u} dazu.`, p], ['Welche Ziffer davon schreibst du hin?', p % 10]] : [[`Zähle die Merkzahl ${u} dazu.`, p]])] });
      },
      (s, r) => {
        const [a, d] = malZahl(s, r), x = a * d, A = tsd(a);
        const [q, e] = aus(r, [[[`Ein Kino hat ${A} Plätze. ${d} Vorstellungen sind ausverkauft. Wie viele Karten sind das?`, ''], [`Eine Kiste wiegt ${A} kg. Ein Lastwagen lädt ${d} solche Kisten. Wie schwer ist die Ladung?`, 'kg'], [`Eine Runde um den Sportplatz ist ${A} m lang. ${aus(r, NAMEN)} läuft ${d} Runden. Wie viele Meter sind das?`, 'm'], [`In einem Paket sind ${A} Blatt Papier. Die Schule kauft ${d} Pakete. Wie viele Blatt sind das?`, '']], [[`Eine Halle hat ${A} Plätze. ${d} Konzerte sind ausverkauft. Wie viele Karten sind das?`, ''], [`Ein Lastwagen lädt jedes Mal ${A} kg Sand. Er fährt ${d}-mal. Wie viel Sand ist das zusammen?`, 'kg'], [`Eine Runde um den See ist ${A} m lang. ${aus(r, NAMEN)} fährt ${d} Runden mit dem Rad. Wie viele Meter sind das?`, 'm']], [[`Ein Stadion hat ${A} Plätze. ${d} Spiele sind ausverkauft. Wie viele Karten sind das?`, ''], [`Ein Flugzeug fliegt jede Woche ${A} km. Wie viele Kilometer sind das in ${d} Wochen?`, 'km'], [`Eine Fabrik füllt jeden Tag ${A} Flaschen. Wie viele Flaschen sind das in ${d} Tagen?`, '']]][s - 1]);
        return zahl(q, x, e, `Dieselbe Zahl kommt ${d}-mal vor. Welche Rechenart passt?`, `${d}-mal dieselbe Zahl heißt malnehmen: ${A} · ${d} = ${tsd(x)}.`, model('?', ...Array(Math.min(d, 5)).fill(A), ...(d > 5 ? ['…'] : [])),
          { fallen: [[ohneMerk(a, d), 'rechnen', 'Die Rechenart passt. Unterwegs sind Merkzahlen verloren gegangen.'], [a + d, 'operation', `Die ${A} kommt ${d}-mal vor. Das ist eine Malaufgabe.`], [merkVorher(a, d), 'vorrang', 'Die Rechenart passt. Die Merkzahl kommt erst nach dem Malnehmen dazu.']] });
      }
    ]
  });

  const mal2Zahl = (s, r) => { for (;;) { const a = s === 1 ? z(r, 12, 39) : s === 2 ? z(r, 23, 98) : aus(r, [z(r, 123, 987), z(r, 1023, 4987)]), b = s === 1 ? z(r, 12, 29) : z(r, 23, 98), t = Math.floor(b / 10), e = b % 10; if (e > 1 && t !== e && a % 10 > 1) return [a, b, t, e]; } };
  Fertig('schriftlich4.mal2', {
    merk: 'Rechne erst mit der Zehnerziffer mal, dann mit der Einerziffer, eine Stelle weiter rechts. Addiere.',
    clip: [
      ['36 Reihen mit je 243 Plätzen. Wie viele Plätze sind das?', big('243 · 36')],
      ['Zerlege die 36 in 30 und 6. So werden es zwei Aufgaben.', tab(['Aufgabe', 'Ergebnis'], ['243 · 30', '…'], ['243 · 6', '…'])],
      ['Zuerst die 3 Zehner: 243 · 3 = 729. Schreib die 9 unter die 3.', mal2Bild(243, 36, 1)],
      ['Die 3 heißt 30. Die Zeile ist 7 290 wert. Der Platz der 0 bleibt frei.', big(['243 · 3[0]', '= 729[0]'])],
      ['Jetzt die 6: 243 · 6 = 1 458. Wo endet diese Zeile?', mal2Bild(243, 36, 1), { frage: ['unter der 6', 'unter der 3'], ok: 0 }],
      ['Unter der 6. Das sind Einer, eine Stelle weiter rechts als die Zehner.', mal2Bild(243, 36, 2)],
      ['Addiere beide Zeilen: zusammen 8 748 Plätze.', mal2Bild(243, 36, 3)]
    ],
    zeig: [
      ['Wir rechnen 58 · 47. Zuerst der Überschlag: 60 · 50 = 3 000.', mal2Bild(58, 47, 0)],
      ['Zehnerziffer 4: 58 · 4 = 232. Das sind 232 Zehner, darum endet die Zeile unter der 4.', mal2Bild(58, 47, 1)],
      ['Einerziffer 7: 58 · 7 = 406. Das sind Einer, darum endet die Zeile unter der 7.', mal2Bild(58, 47, 2)],
      ['Addiere Spalte für Spalte: 6, dann 2 + 0 = 2, dann 3 + 4 = 7, dann 2.', mal2Bild(58, 47, 3)],
      ['Das Ergebnis ist 2 726. Es passt zum Überschlag 3 000.', big('58 · 47 = 2 726')]
    ],
    anders: [
      ['Das Malkreuz zeigt, was in den zwei Zeilen steckt. Zerlege 243 in 200, 40 und 3.', tab(['·', '200', '40', '3'], ['30', '…', '…', '…'], ['6', '…', '…', '…'])],
      ['Obere Zeile: alles mal 30. Das gibt 6 000 + 1 200 + 90 = 7 290.', tab(['·', '200', '40', '3', 'zusammen'], ['30', '6 000', '1 200', '90', '7 290'], ['6', '…', '…', '…', '…'])],
      ['Untere Zeile: alles mal 6. Das gibt 1 200 + 240 + 18 = 1 458.', tab(['·', '200', '40', '3', 'zusammen'], ['30', '6 000', '1 200', '90', '7 290'], ['6', '1 200', '240', '18', '1 458'])],
      ['Schriftlich schreibst du nur diese zwei Summen untereinander und addierst sie: 8 748.', mal2Bild(243, 36, 3)]
    ],
    gen: [
      (s, r) => {
        const [a, b, t, e] = mal2Zahl(s, r), x = a * b, p1 = a * t * 10, p2 = a * e;
        return zahl(`Rechne schriftlich: ${tsd(a)} · ${b}`, x, '', `Erst mal ${t}, das sind die Zehner. Dann mal ${e}, eine Stelle weiter rechts.`, `${tsd(a)} · ${t * 10} = ${tsd(p1)} und ${tsd(a)} · ${e} = ${tsd(p2)}. Zusammen: ${tsd(p1)} + ${tsd(p2)} = ${tsd(x)}.`, mal2Bild(a, b, 0),
          { fallen: [[a * t + p2, 'stelle', `Beide Zeilen stehen genau untereinander. Die Zeile für mal ${e} gehört eine Stelle weiter nach rechts.`], [p1, 'schritt', `Das ist erst ${tsd(a)} · ${t * 10}. Die Zeile für mal ${e} fehlt noch.`], [p2, 'schritt', `Das ist erst ${tsd(a)} · ${e}. Die Zeile für mal ${t * 10} fehlt noch.`], [a * t + p2 * 10, 'stelle', `Die Zeilen sind vertauscht eingerückt. Mal ${t} sind die Zehner, mal ${e} die Einer.`]], schritte: [[`Wie viel ist ${tsd(a)} · ${t * 10}?`, p1], [`Wie viel ist ${tsd(a)} · ${e}?`, p2], ['Addiere beide Ergebnisse.', x]] });
      },
      (s, r) => {
        const [a, b, t] = mal2Zahl(s, r), p = a * t;
        return zahl(`Bei ${tsd(a)} · ${b} steht in der ersten Zeile ${tsd(p)}. Wie viel ist diese Zeile wirklich wert?`, p * 10, '', `Die ${t} in ${b} steht an der Zehnerstelle. Mit welcher Zahl wurde also malgenommen?`, `Die ${t} bedeutet ${t * 10}. ${tsd(a)} · ${t * 10} = ${tsd(p * 10)}. Darum steht die Zeile eine Stelle weiter links.`, mal2Bild(a, b, 1),
          { fallen: [[p, 'stelle', `So steht es da. Gerechnet wurde aber mal ${t} Zehner, also mal ${t * 10}.`], [p * 100, 'stelle', `Das ist eine Null zu viel. Gerechnet wurde mal ${t * 10}.`], [a * b, 'schritt', 'Das ist schon das ganze Ergebnis. Gefragt ist nur die erste Zeile.']], schritte: [[`Die ${t} steht für Zehner. Mit welcher Zahl wurde malgenommen?`, t * 10], [`Wie viel ist ${tsd(a)} · ${t * 10}?`, p * 10]] });
      },
      (s, r) => {
        const [a, b, t, e] = mal2Zahl(s, r), schief = r() < .6, ok = 'Alles steht an der richtigen Stelle.', zwei = 'Die zweite Zeile gehört eine Stelle nach rechts.', eins = 'Die erste Zeile gehört eine Stelle nach rechts.';
        return wahl(r, `${aus(r, NAMEN)} rechnet ${tsd(a)} · ${b}. Schau dir die zwei Zeilen zwischen den Strichen an. Was stimmt?`, schief ? zwei : ok, schief ? [[ok, 'stelle', `Die zweite Zeile ist mal ${e}. Das sind Einer. Sie muss unter der ${e} enden.`], [eins, 'stelle', `Die erste Zeile ist mal ${t} Zehner. Sie endet richtig unter der ${t}.`]] : [[zwei, 'stelle', `Dort steht sie schon: Sie endet unter der ${e}.`], [eins, 'stelle', `Die erste Zeile ist mal ${t} Zehner. Sie endet richtig unter der ${t}.`]], `Die erste Zeile endet unter der ${t}, die zweite unter der ${e}. Ist das hier so?`, schief ? `${tsd(a)} · ${e} sind Einer. Die zweite Zeile muss unter der ${e} enden. Richtig ist ${tsd(a * t * 10)} + ${tsd(a * e)} = ${tsd(a * b)}.` : `Die erste Zeile endet unter der ${t}, die zweite unter der ${e}. So stimmt es: ${tsd(a * t * 10)} + ${tsd(a * e)} = ${tsd(a * b)}.`, mal2Bild(a, b, 3, schief));
      },
      (s, r) => {
        const [a, b, t, e] = mal2Zahl(s, r), x = a * b, A = tsd(a);
        const [q, u] = aus(r, s < 3 ? [[`In einem Saal stehen ${b} Reihen mit je ${a} Stühlen. Wie viele Stühle sind es?`, ''], [`Ein Bus hat ${a} Plätze. ${b} volle Busse fahren zum Stadtfest. Wie viele Gäste sind das?`, ''], [`${aus(r, NAMEN)} spart ${b} Wochen lang jede Woche ${a} ct. Wie viel Cent sind das zusammen?`, 'ct']] : [[`Eine Fabrik baut jeden Tag ${A} Fahrräder. Wie viele Fahrräder sind das in ${b} Tagen?`, ''], [`Ein Schiff hat ${A} Plätze. Es fährt ${b}-mal voll besetzt. Wie viele Fahrgäste sind das?`, ''], [`Auf eine Seite passen ${A} Buchstaben. Wie viele Buchstaben stehen auf ${b} Seiten?`, '']]);
        return zahl(q, x, u, `Dieselbe Zahl kommt ${b}-mal vor. Rechne ${A} · ${b} schriftlich.`, `${A} · ${b}: ${A} · ${t * 10} = ${tsd(a * t * 10)} und ${A} · ${e} = ${tsd(a * e)}. Zusammen ${tsd(x)}.`, mal2Bild(a, b, 0),
          { fallen: [[a * t + a * e, 'stelle', `Die Rechenart passt. Die Zeile für mal ${e} gehört aber eine Stelle weiter nach rechts.`], [a + b, 'operation', `Die ${A} kommt ${b}-mal vor. Das ist eine Malaufgabe.`], [a * t * 10, 'schritt', `Das ist erst ${A} · ${t * 10}. Die Zeile für mal ${e} fehlt noch.`]], schritte: [[`Wie viel ist ${A} · ${t * 10}?`, a * t * 10], [`Wie viel ist ${A} · ${e}?`, a * e], ['Addiere beide Ergebnisse.', x]] });
      }
    ]
  });

  // ---------- Lektion 3: Schriftlich teilen ----------
  const nullQ = r => { const a = z(r, 1, 9), b = z(r, 1, 9), c = z(r, 1, 9); return aus(r, [100 * a + c, 100 * a + 10 * b, 1000 * a + 10 * b + c, 1000 * a + 100 * b + c, 1000 * a + c]); };
  const teilZahl = (s, r) => { for (;;) { const d = s === 1 ? z(r, 2, 6) : z(r, 3, 9), q = s === 1 ? z(r, 112, 489) : s === 2 ? z(r, 124, 2489) : nullQ(r), n = q * d, weg = teilWeg(n, d), reste = weg.filter(w => w.rest).length; if (s === 3 || (!`${q}`.includes('0') && (s === 1 ? n < 1000 && weg.length === 3 && reste >= 1 : n >= 1000 && reste >= 2))) return { n, d, q, weg }; } };
  Fertig('schriftlich4.geteilt', {
    merk: 'Teile von links Stelle für Stelle. Was übrig bleibt, wird getauscht und kommt zur nächsten Stelle.',
    clip: [
      ['4 Kinder teilen sich 852 Sticker. Gerecht, bitte!', { k: 'dienes', h: 8, z: 5, e: 2 }],
      ['Fang bei den Großen an: 8 Hunderter für 4 Kinder. Jedes bekommt 2.', tab(['', 'H', 'Z', 'E'], ['852', '8', '5', '2'], ['jedes Kind', '2', '…', '…'])],
      ['Zehner: 5 für 4 Kinder. Jedes bekommt einen, einer bleibt übrig.', tab(['', 'H', 'Z', 'E'], ['852', '8', '5', '2'], ['jedes Kind', '2', '1', '…'], ['übrig', '0', '1', ''])],
      ['Was machst du mit dem übrigen Zehner?', { k: 'dienes', z: 1, e: 2 }, { frage: ['in 10 Einer tauschen', 'weglegen'], ok: 0 }],
      ['Tauschen! 10 Einer und die 2 Einer sind 12. Jedes Kind bekommt 3.', { k: 'dienes', e: 12 }],
      ['Jedes Kind hat 213. Im Heft beginnst du links, weil du Reste tauschst.', teilBild(852, 4)],
      ['Und 252 : 4? 2 Hunderter reichen nicht. Nimm zwei Ziffern: 25 Zehner.', { ...teilBild(252, 4, 0), mark: [[0, 1], [0, 2]] }]
    ],
    zeig: [
      ['Wir schreiben 852 : 4 auf. Hunderter: 8 : 4 = 2. Die 2 kommt ins Ergebnis.', K([' 852:4=2'])],
      ['Verteilt sind 2 · 4 = 8 Hunderter. Zieh sie ab: 8 − 8 = 0. Hol die nächste Ziffer herunter, die 5.', teilBild(852, 4, 1)],
      ['Zehner: 5 : 4 = 1. Dann 1 · 4 = 4 und 5 − 4 = 1. Hol die 2 herunter: Das sind 12 Einer.', teilBild(852, 4, 2)],
      ['Einer: 12 : 4 = 3. Dann 3 · 4 = 12 und 12 − 12 = 0. Nichts bleibt übrig.', teilBild(852, 4)],
      ['Das Ergebnis ist 213. Probe mit mal: 213 · 4 = 852.', malBild(213, 4)]
    ],
    anders: [
      ['Du kannst 852 auch in bequeme Teile zerlegen: 800, 40 und 12. Jeder Teil lässt sich durch 4 teilen.', model('852', '800', '40', '12')],
      ['800 : 4 = 200, dann 40 : 4 = 10 und 12 : 4 = 3.', tab(['Teil', 'geteilt durch 4'], ['800', '200'], ['40', '10'], ['12', '3'])],
      ['Zusammen: 200 + 10 + 3 = 213. Die 12 ist der getauschte Zehner mit den 2 Einern.', model('213', '200', '10', '3')],
      ['Und 812 : 4? Ein Zehner reicht nicht für 4 Kinder: Jedes bekommt 0 Zehner. Schreib die 0 hin. Dann 12 : 4 = 3.', teilBild(812, 4)]
    ],
    gen: [
      (s, r) => {
        const { n, d, q, weg } = teilZahl(s, r), ohne0 = +`${q}`.replace(/0/g, ''), nullen = `${q}`.length - `${ohne0}`.length, lang = `Von links: ${teilText(n, d)}. Ergebnis: ${tsd(q)}. Probe: ${tsd(q)} · ${d} = ${tsd(n)}.`;
        return zahl(`Rechne schriftlich: ${tsd(n)} : ${d}`, q, '', s < 3 ? (weg[0].pos ? `Die ${d} passt nicht in die ${`${n}`[0]}. Nimm zwei Ziffern: Wie oft passt die ${d} in ${weg[0].teil}? Der Rest kommt zur nächsten Ziffer.` : `Beginne links: Wie oft passt die ${d} in ${weg[0].teil}? Was übrig bleibt, kommt zur nächsten Ziffer.`) : `Passt die ${d} einmal nicht hinein, schreib eine 0 ins Ergebnis. Hol dann die nächste Ziffer.`, lang.length <= 200 ? lang : `Von links: ${teilText(n, d)}. Ergebnis: ${tsd(q)}.`, teilBild(n, d, 0),
          { fallen: [...(nullen ? [[ohne0, 'stelle', `${nullen > 1 ? 'Da fehlen zwei Nullen' : 'Da fehlt eine Null'}. Passt die ${d} einmal nicht hinein, kommt eine 0 ins Ergebnis.`], [ohne0 * 10 ** nullen, 'stelle', `${nullen > 1 ? 'Die Nullen stehen' : 'Die Null steht'} an der falschen Stelle. Mach die Probe: Ergebnis mal ${d}.`]] : []), [ohneRest(n, d), 'schritt', 'Du hast jede Ziffer für sich geteilt. Was übrig bleibt, wandert zur nächsten Ziffer.'], [n * d, 'operation', 'Du hast malgenommen. Der Doppelpunkt heißt geteilt.']], schritte: [[`Wie oft passt die ${d} in ${weg[0].teil}?`, weg[0].q], [`${weg[0].rest ? `Es bleibt ${weg[0].rest}. ` : ''}Mit der nächsten Ziffer: Wie oft passt die ${d} in ${weg[1].teil}?`, weg[1].q], ['Rechne so weiter. Wie heißt das Ergebnis?', q]] });
      },
      (s, r) => {
        if (s === 3 && r() < .5) {
          let t; do t = teilZahl(3, r); while (!t.weg.some(w => !w.q && w.teil)); const { n, d, weg } = t, k0 = weg.findIndex(w => !w.q && w.teil), k = weg[k0 + 1] && r() < .4 ? k0 + 1 : k0, w = weg[k], danach = weg[k + 1];
          if (w.q) return zahl(`Du rechnest ${tsd(n)} : ${d} und holst die ${`${n}`[w.pos]} herunter. Jetzt teilst du ${w.teil} : ${d}. Welche Ziffer kommt ins Ergebnis?`, w.q, '', `Wie oft passt die ${d} in ${w.teil}?`, `${w.q} · ${d} = ${w.ab}. Die ${d} passt ${w.q}-mal in ${w.teil}. Also kommt eine ${w.q} ins Ergebnis.`, teilBild(n, d, k),
            { fallen: [[0, 'rechnen', `Die ${d} passt in ${w.teil} hinein. Eine 0 kommt nur, wenn sie gar nicht hineinpasst.`], [w.teil, 'begriff', `Das ist die Zahl, die du teilst. Gefragt ist, wie oft die ${d} hineinpasst.`]] });
          return zahl(`Du rechnest ${tsd(n)} : ${d} und holst die ${`${n}`[w.pos]} herunter. Jetzt teilst du ${w.teil} : ${d}. Welche Ziffer kommt ins Ergebnis?`, 0, '', `Wie oft passt die ${d} in ${w.teil}?`, `Die ${d} ist größer als ${w.teil}. Sie passt 0-mal hinein. Also kommt eine 0 ins Ergebnis. Erst danach holst du die nächste Ziffer.`, teilBild(n, d, k),
            { fallen: [...(danach ? [[danach.q, 'schritt', `Dafür musst du erst die nächste Ziffer holen. Wie oft passt die ${d} vorher in die ${w.teil}?`]] : []), [1, 'rechnen', `${d} ist größer als ${w.teil}. Wie oft passt sie dann hinein?`], [w.teil, 'begriff', `Das ist die Zahl, die du teilst. Gefragt ist, wie oft die ${d} hineinpasst.`]] });
        }
        let t, k; do { t = teilZahl(s === 3 ? 2 : s, r); k = t.weg.findIndex((w, i) => w.rest && i < t.weg.length - 1) + 1; } while (!k);
        const { n, d, weg } = t, vor = weg[k - 1], w = weg[k], neu = `${n}`[w.pos];
        return zahl(`Du rechnest ${tsd(n)} : ${d}. Im Bild bleibt ${vor.rest} übrig. Du holst die ${neu} herunter. Welche Zahl teilst du jetzt durch ${d}?`, w.teil, '', 'Der Rest bleibt vorn stehen. Die heruntergeholte Ziffer kommt rechts daneben.', `${vor.teil} − ${vor.ab} = ${vor.rest}. Die ${vor.rest} und die heruntergeholte ${neu} stehen nebeneinander: ${w.teil}. Weiter geht es mit ${w.teil} : ${d}.`, teilBild(n, d, k, { offen: true }),
          { fallen: [[+neu, 'schritt', `Der Rest zählt mit. Er steht vor der ${neu}.`], [vor.rest + +neu, 'rechnen', 'Die beiden Ziffern werden nicht addiert. Sie stehen nebeneinander.'], [+neu * 10 + vor.rest, 'stelle', 'Der Rest steht vorn, die heruntergeholte Ziffer dahinter.']] });
      },
      (s, r) => {
        if (s < 3) { // Die Null im Ergebnis kommt erst auf Stufe 3 dran.
          const { n, d, q } = teilZahl(s, r), f1 = ohneRest(n, d); let f2 = q + aus(r, [-10, 10]); if (f2 === f1) f2 = q + 10;
          return wahl(r, `Welches Ergebnis stimmt? ${tsd(n)} : ${d}`, tsd(q), [[tsd(f1), 'schritt', `Hier wurde jede Ziffer für sich geteilt. Was übrig bleibt, gehört zur nächsten Ziffer. Probe: ${tsd(f1)} · ${d} = ${tsd(f1 * d)}.`], [tsd(f2), 'rechnen', `Mach die Probe: ${tsd(f2)} · ${d} = ${tsd(f2 * d)}. Das ist nicht ${tsd(n)}.`]], `Mach die Probe: Ergebnis mal ${d} muss ${tsd(n)} ergeben.`, `${teilText(n, d)}. Probe: ${tsd(q)} · ${d} = ${tsd(n)}.`, big(`${tsd(n)} : ${d}`));
        }
        const d = z(r, s === 1 ? 2 : 3, s === 1 ? 6 : 9), a = z(r, 1, 9), b = z(r, 1, 9), c = z(r, 1, 9), [q, wo] = s === 1 ? [100 * a + c, 'mitte'] : s === 2 ? aus(r, [[100 * a + c, 'mitte'], [100 * a + 10 * b, 'ende']]) : aus(r, [[1000 * a + 10 * b + c, 'mitte'], [1000 * a + 100 * b + c, 'mitte'], [1000 * a + c, 'mitte'], [1000 * a + 100 * b + 10 * c, 'ende']]), n = q * d, ohne0 = +`${q}`.replace(/0/g, ''), anders = wo === 'mitte' ? ohne0 * 10 ** (`${q}`.length - `${ohne0}`.length) : +`${q}`.replace(/(\d)0$/, '0$1');
        return wahl(r, `Welches Ergebnis stimmt? ${tsd(n)} : ${d}`, tsd(q), [[tsd(ohne0), 'stelle', `${/0.*0/.test(`${q}`) ? 'Da fehlen zwei Nullen' : 'Da fehlt eine Null'}. Probe: ${tsd(ohne0)} · ${d} = ${tsd(ohne0 * d)}, nicht ${tsd(n)}.`], [tsd(anders), 'stelle', `${/0.*0/.test(`${q}`) ? 'Die Nullen stehen' : 'Die Null steht'} an der falschen Stelle. Probe: ${tsd(anders)} · ${d} = ${tsd(anders * d)}.`]], `Mach die Probe: Ergebnis mal ${d} muss ${tsd(n)} ergeben.`, `${teilText(n, d)}. Wo die ${d} nicht hineinpasst, steht eine 0. Probe: ${tsd(q)} · ${d} = ${tsd(n)}.`, big(`${tsd(n)} : ${d}`));
      },
      (s, r) => {
        const { n, d, q } = teilZahl(s, r), N = tsd(n);
        const [Q, e, d2] = aus(r, [[`${d} Freunde gewinnen zusammen ${N} €. Sie teilen gerecht. Wie viel Euro bekommt jeder?`, '€', d], [`Ein Seil ist ${N} cm lang. Es wird in ${d} gleich lange Stücke geschnitten. Wie lang ist ein Stück?`, 'cm', d], [`${N} Sticker werden gerecht auf ${d} Klassen verteilt. Wie viele Sticker bekommt jede Klasse?`, '', d]]);
        return zahl(Q, q, e, 'Gerecht teilen heißt: durch die Anzahl der Teile dividieren.', `Gerecht teilen: ${N} : ${d2} = ${tsd(q)}. Probe: ${tsd(q)} · ${d2} = ${N}.`, model(N, ...Array(d).fill('?')),
          { fallen: [[ohneRest(n, d), 'schritt', 'Die Rechenart passt. Was beim Teilen übrig bleibt, wandert zur nächsten Ziffer.'], [n - d, 'operation', 'Du hast abgezogen. Gerecht teilen heißt dividieren.'], [+`${q}`.replace(/0/g, ''), 'stelle', `${/0.*0/.test(`${q}`) ? 'Da fehlen zwei Nullen' : 'Da fehlt eine Null'}. Mach die Probe: Ergebnis mal ${d}.`]] });
      }
    ]
  });

  const restZahl = (s, r) => { for (;;) { const d = s === 1 ? z(r, 3, 6) : z(r, 4, 9), q = s === 1 ? z(r, 103, 289) : s === 2 ? z(r, 124, 1489) : z(r, 1035, 9989), R = z(r, 1, d - 1), n = q * d + R; if (teilWeg(n, d).filter(w => w.rest).length >= 2 && (s > 1 || n < 1000) && (s === 3 || !`${q}`.includes('0'))) return { n, d, q, R }; } };
  Fertig('schriftlich4.geteiltrest', {
    merk: 'Was am Ende übrig bleibt, ist der Rest. Er ist immer kleiner als die Zahl, durch die du teilst.',
    clip: [
      ['5 Freunde teilen 683 Murmeln. Geht das genau auf?', big('683 : 5')],
      ['Was übrig bleibt, geht mit: 5 passt in 6 einmal, in 18 dreimal, in 33 sechsmal.', teilBild(683, 5)],
      ['Am Ende bleiben 3 Murmeln. Keine Ziffer ist mehr da.', teilBild(683, 5, 9, { mark: true })],
      ['Können die 5 Freunde die 3 Murmeln noch gerecht teilen?', { k: 'punkte', n: 3 }, { frage: ['nein, zu wenige', 'ja, jeder eine'], ok: 0 }],
      ['Nein. Was übrig bleibt, heißt Rest. Er steht hinter dem Ergebnis.', teilBild(683, 5, 9, { rest: true, mark: true })],
      ['Der Rest ist immer kleiner als 5. Sonst passt die 5 noch einmal hinein.', big(['683 : 5', '= 136 Rest [3]'])],
      ['Probe: 136 · 5 = 680, plus Rest 3 sind 683.', big(['136 · 5 = 680', '680 + 3 = 683'])]
    ],
    zeig: [
      ['Wir rechnen 2 597 : 6. Die 6 passt nicht in die 2. Nimm gleich zwei Ziffern: 25.', teilBild(2597, 6, 0)],
      ['25 : 6 = 4, denn 4 · 6 = 24. Es bleibt 1. Hol die 9 herunter: 19.', teilBild(2597, 6, 1)],
      ['19 : 6 = 3, denn 3 · 6 = 18. Es bleibt 1. Hol die 7 herunter: 17.', teilBild(2597, 6, 2)],
      ['17 : 6 = 2, denn 2 · 6 = 12. Es bleiben 5. Keine Ziffer ist mehr da: Das ist der Rest.', teilBild(2597, 6, 3, { mark: true })],
      ['2 597 : 6 = 432 Rest 5. Probe: 432 · 6 = 2 592 und 2 592 + 5 = 2 597.', big(['2 597 : 6', '= 432 Rest 5'])]
    ],
    anders: [
      ['Der Rest zeigt, wie weit 683 hinter der letzten Zahl der Fünferreihe liegt. Das ist 680.', { k: 'strahl', von: 675, bis: 685, teile: 10, zeige: [0, 5, 10], marken: [[8, '683']] }],
      ['680 : 5 geht auf: Das sind 136. Die 683 liegt 3 weiter.', big(['680 : 5 = 136', '683 = 680 + [3]'])],
      ['Darum ist 683 : 5 = 136 Rest 3. Erst bei 685 geht es wieder auf: 137.', big(['683 : 5 = 136 Rest 3', '685 : 5 = 137'])],
      ['Und 4 239 : 7? Nach 42 : 7 = 6 kommt die 3. Die 7 passt nicht in die 3: Schreib 0. Dann 39 : 7 = 5 Rest 4.', teilBild(4239, 7, 9, { rest: true })]
    ],
    gen: [
      (s, r) => {
        const { n, d, q, R } = restZahl(s, r);
        return zahl(`Rechne schriftlich: ${tsd(n)} : ${d}. Welcher Rest bleibt?`, R, '', 'Teile Stelle für Stelle. Was ganz am Ende übrig bleibt, ist der Rest.', `${tsd(n)} : ${d} = ${tsd(q)} Rest ${R}. Probe: ${tsd(q)} · ${d} = ${tsd(q * d)} und ${tsd(q * d)} + ${R} = ${tsd(n)}.`, teilBild(n, d, 0),
          { fallen: [[q, 'begriff', 'Das ist das Ergebnis vor dem Rest. Gefragt ist, was übrig bleibt.'], [d - R, 'regel', 'So viel fehlt bis zur nächsten Zahl, die aufgeht. Der Rest ist das, was übrig ist.'], [R + d, 'schritt', `${R + d} ist nicht kleiner als ${d}. Da passt die ${d} noch einmal hinein.`]], schritte: [[`Teile ${tsd(n)} schriftlich durch ${d}. Welche Zahl steht vor dem Rest?`, q], [`Wie viel ist ${tsd(q)} · ${d}?`, q * d], [`Wie viel fehlt von ${tsd(q * d)} bis ${tsd(n)}?`, R]] });
      },
      (s, r) => {
        const { n, d, q, R } = restZahl(s, r), weg = teilWeg(n, d), lang = `${teilText(n, d)}. Also ${tsd(n)} : ${d} = ${tsd(q)} Rest ${R}.`, ohne0 = +`${q}`.replace(/0/g, ''), nullen = `${q}`.length - `${ohne0}`.length;
        // Auf Stufe 3 kann im Ergebnis eine Null stehen (bekannt aus „Schriftlich teilen“, hier in „Erklär es anders“, Schritt 4): Der Tipp nennt die Regel.
        return zahl(`${tsd(n)} : ${d} = ▢ Rest ${R}. Welche Zahl gehört ins Kästchen?`, q, '', s === 3 ? `Beginne links: Wie oft passt die ${d} in ${weg[0].teil}? Passt sie später einmal nicht hinein, schreib eine 0.` : `Teile schriftlich. Beginne links: Wie oft passt die ${d} in ${weg[0].teil}?`, lang.length <= 200 ? lang : `${tsd(q)} · ${d} = ${tsd(q * d)} und ${tsd(q * d)} + ${R} = ${tsd(n)}. Also ${tsd(n)} : ${d} = ${tsd(q)} Rest ${R}.`, teilBild(n, d, 0),
          { fallen: [[q + 1, 'rechnen', `Das ist zu viel: ${tsd(q + 1)} · ${d} = ${tsd((q + 1) * d)}. Das ist mehr als ${tsd(n)}.`], [ohneRest(n, d), 'schritt', 'Du hast jede Ziffer für sich geteilt. Was übrig bleibt, wandert zur nächsten Ziffer.'], [R, 'begriff', 'Das ist der Rest. Gefragt ist die Zahl davor.'], ...(nullen ? [[ohne0, 'stelle', `${nullen > 1 ? 'Da fehlen Nullen' : 'Da fehlt eine Null'}. Passt die ${d} einmal nicht hinein, kommt eine 0 ins Ergebnis.`]] : [])], schritte: [[`Wie oft passt die ${d} in ${weg[0].teil}?`, weg[0].q], ['Rechne Stelle für Stelle weiter. Welche Zahl steht vor dem Rest?', q]] });
      },
      (s, r) => {
        const { n, d, q, R } = restZahl(s, r), R2 = R + 1 < d ? R + 1 : R - 1;
        return wahl(r, `Welches Ergebnis stimmt? ${tsd(n)} : ${d}`, `${tsd(q)} Rest ${R}`, [[`${tsd(q - 1)} Rest ${R + d}`, 'regel', `Der Rest ${R + d} ist nicht kleiner als ${d}. Die ${d} passt noch einmal hinein.`], [`${tsd(q)} Rest ${R2}`, 'rechnen', `Mach die Probe: ${tsd(q)} · ${d} = ${tsd(q * d)}. Wie viel fehlt dann noch bis ${tsd(n)}?`]], `Zwei Dinge müssen stimmen: die Probe und die Größe vom Rest.`, `${tsd(q)} · ${d} = ${tsd(q * d)} und ${tsd(q * d)} + ${R} = ${tsd(n)}. Der Rest ${R} ist kleiner als ${d}. So stimmt es.`, big(`${tsd(n)} : ${d}`));
      },
      (s, r) => {
        const { n, d, q, R } = restZahl(s, r);
        return zahl(`Eine Zahl geteilt durch ${d} ergibt ${tsd(q)} Rest ${R}. Wie heißt die Zahl?`, n, '', 'Rechne rückwärts: erst malnehmen, dann den Rest dazuzählen.', `${tsd(q)} · ${d} = ${tsd(q * d)}. Dazu kommt der Rest: ${tsd(q * d)} + ${R} = ${tsd(n)}.`, big(`▢ : ${d} = ${tsd(q)} Rest ${R}`),
          { fallen: [[q * d, 'schritt', `Das ist erst ${tsd(q)} · ${d}. Der Rest kommt noch dazu.`], [q * d - R, 'operation', 'Der Rest war übrig. Er wird dazugezählt, nicht abgezogen.'], [q * R + d, 'begriff', `Nimm das Ergebnis mal ${d}. Der Rest ${R} kommt danach dazu.`]], schritte: [[`Wie viel ist ${tsd(q)} · ${d}?`, q * d], ['Zähle den Rest dazu.', n]] });
      },
      (s, r) => {
        const { n, d, q, R } = restZahl(s, r), N = tsd(n), rest = r() < .5;
        const eier = [`${N} Eier kommen in Schachteln. In jede Schachtel passen ${d} Eier.`, 'Wie viele Eier bleiben am Ende übrig?', 'Wie viele Schachteln werden ganz voll?'];
        const [lage, fRest, fZahl] = aus(r, [[eier, [`${d} Kinder teilen ${N} Murmeln gerecht.`, 'Wie viele Murmeln bleiben übrig?', 'Wie viele Murmeln bekommt jedes Kind?']], [eier, [`Ein Bäcker packt ${N} Brötchen in Tüten. In jede Tüte kommen ${d} Brötchen.`, 'Wie viele Brötchen bleiben am Ende übrig?', 'Wie viele Tüten werden ganz voll?']], [[`Eine Fabrik packt ${N} Stifte in Schachteln. In jede Schachtel passen ${d} Stifte.`, 'Wie viele Stifte bleiben am Ende übrig?', 'Wie viele Schachteln werden ganz voll?'], [`${N} Flaschen kommen in Kästen. In jeden Kasten passen ${d} Flaschen.`, 'Wie viele Flaschen bleiben am Ende übrig?', 'Wie viele Kästen werden ganz voll?']]][s - 1]);
        return zahl(`${lage} ${rest ? fRest : fZahl}`, rest ? R : q, '', `Rechne ${N} : ${d}. Lies die Frage dann noch einmal: Was ist gesucht?`, `${N} : ${d} = ${tsd(q)} Rest ${R}. ${rest ? `Übrig bleibt der Rest: ${R}.` : `Gefragt ist die Zahl vor dem Rest: ${tsd(q)}.`}`, lage.includes('Kinder teilen') ? model(N, ...Array(d).fill('?'), 'Rest') : model(N, `${d}`, `${d}`, '…', 'Rest'),
          { fallen: [[rest ? q : R, 'begriff', rest ? 'Das ist die Zahl vor dem Rest. Gefragt ist, was übrig bleibt.' : 'Das ist der Rest. Gefragt ist die Zahl davor.'], [rest ? d - R : q + 1, rest ? 'regel' : 'schritt', rest ? 'So viel fehlt, bis es wieder aufgeht. Der Rest ist das, was übrig ist.' : `Dafür reicht der Rest ${R} nicht mehr. Er ist kleiner als ${d}.`], ...(!rest && `${q}`.includes('0') ? [[+`${q}`.replace(/0/g, ''), 'stelle', `${/0.*0/.test(`${q}`) ? 'Da fehlen Nullen' : 'Da fehlt eine Null'}. Passt die ${d} einmal nicht hinein, kommt eine 0 ins Ergebnis.`]] : [])] });
      }
    ]
  });

  // Aufgaben, die klar in den Kopf oder klar aufs Papier gehören: [Aufgabe, Begründung]
  const kopfAufgabe = (s, r) => { const k = z(r, 2, 8), j = z(r, 2, 9 - Math.min(k, 7)), d = z(r, 3, 9), abc = z(r, 123, 876), f = aus(r, [1, 2]), K0 = tsd(k * 1000), J0 = tsd((j + 1) * 1000);
    return aus(r, [[[`${K0} + ${tsd(j * 1000)}`, `Die Zahlen sind glatt. Es sind ${k} Tausender und ${j} Tausender.`], [`${tsd(k * 1000 - f)} + ${abc}`, `${tsd(k * 1000 - f)} ist fast ${K0}. Rechne ${K0} + ${abc} und nimm ${f} wieder weg.`], [`${tsd((k + j + 1) * 1000)} − ${tsd((j + 1) * 1000 - f)}`, `${tsd((j + 1) * 1000 - f)} ist fast ${J0}. Zieh ${J0} ab und gib ${f} zurück.`]],
      [[`${d} · ${tsd(k * 100)}`, `${k * 100} ist glatt. Rechne ${d} · ${k} und häng zwei Nullen an.`], [`${tsd(d * k * 1000)} : ${d}`, `Die Zahl ist glatt. Die kleine Aufgabe ist ${d * k} : ${d}.`], [`${tsd(k * 1000 - f)} + ${abc}`, `${tsd(k * 1000 - f)} ist fast ${K0}. Rechne ${K0} + ${abc} und nimm ${f} wieder weg.`], [`${tsd((k + j + 1) * 1000)} − ${tsd((j + 1) * 1000 - f)}`, `${tsd((j + 1) * 1000 - f)} ist fast ${J0}. Zieh ${J0} ab und gib ${f} zurück.`]]][s === 1 ? 0 : 1]); };
  /** weder glatt noch fast glatt: weit genug weg vom nächsten Tausender und Hunderter */
  const krumm = n => n % 1000 > 110 && n % 1000 < 890 && n % 100 > 10 && n % 100 < 90;
  const papierAufgabe = (s, r) => { for (;;) { const a = z(r, 2345, 8765), b = z(r, 1234, 4321), d = z(r, 6, 9), art = s === 1 ? z(r, 0, 1) : z(r, 0, 3); if (!krumm(a) || (art < 2 && !krumm(b))) continue;
    if (art === 0 && a + b < 10000 && krumm(a + b) && spalten([a, b]).filter(c => c.u).length >= 3) return [`${tsd(a)} + ${tsd(b)}`, 'Hier ist nichts glatt. Es gibt drei Überträge.'];
    if (art === 1 && a > b + 1000 && krumm(a - b) && summe(borgt(a, b)) >= 2) return [`${tsd(a)} − ${tsd(b)}`, 'Hier ist nichts glatt. Du musst mehrmals entbündeln.'];
    if (art === 2 && ziffern(a).every(c => c > 2)) return [`${tsd(a)} · ${d}`, 'Hier ist nichts glatt. Es gibt mehrere Merkzahlen.'];
    if (art === 3 && ziffern(a - a % d).every(c => c > 0) && (w => w[0].rest && w.filter(x => x.rest).length >= 2)(teilWeg(a - a % d, d))) return [`${tsd(a - a % d)} : ${d}`, 'Hier ist nichts glatt. Beim Teilen bleibt mehrmals etwas übrig.']; } };
  Fertig('schriftlich4.wahl', {
    merk: 'Schau erst auf die Zahlen: glatt oder fast glatt im Kopf, krumm mit vielen Überträgen schriftlich.',
    clip: [
      ['Sara rechnet 999 + 458 schriftlich. Ali rechnet im Kopf.', plusBild([999, 458], 0)],
      ['Ali sieht: 999 ist fast 1 000. Er rechnet 1 000 + 458 = 1 458.', big(['999 + 458', '[1 000] + 458 = 1 458'])],
      ['Das war 1 zu viel. Also wieder 1 weg: 1 457.', big(['1 458 − 1', '= 1 457'])],
      ['Und 6 738 + 2 594? Siehst du hier einen bequemen Weg?', big('6 738 + 2 594'), { frage: ['nein, schriftlich', 'ja, im Kopf'], ok: 0 }],
      ['Hier ist nichts glatt. Drei Überträge! Schriftlich rechnest du sicherer.', plusBild([6738, 2594])],
      ['Glatte Zahlen wie 8 000 : 4 rechnest du auch im Kopf: 2 000.', big(['8 : 4 = 2', '8 000 : 4 = 2 000'])],
      ['Schau also erst auf die Zahlen. Dann wähl deinen Weg.', tab(['Zahlen', 'Weg'], ['glatt, fast glatt', 'im Kopf'], ['krumm', 'schriftlich'])]
    ],
    zeig: [
      ['Welcher Weg passt zu 4 000 − 1 998? Schau zuerst auf die Zahlen.', big('4 000 − 1 998')],
      ['Schriftlich müsstest du über drei Nullen entbündeln. Das ist mühsam.', unter('−', 4000, 1998)],
      ['1 998 ist fast 2 000. Rechne im Kopf: 4 000 − 2 000 = 2 000.', big(['4 000 − [2 000]', '= 2 000'])],
      ['Du hast 2 zu viel abgezogen. Gib sie zurück: 2 000 + 2 = 2 002.', big(['2 000 + 2', '= 2 002'])],
      ['Hier war der Kopf klüger. Bei 4 317 − 1 859 ist nichts glatt: Das rechnest du schriftlich.', tab(['Aufgabe', 'Weg'], ['4 000 − 1 998', 'im Kopf'], ['4 317 − 1 859', 'schriftlich'])]
    ],
    anders: [
      ['Du kannst auch die Überträge zählen. Prüf jede Spalte: Kommt mehr als 9 heraus?', unter('+', 2300, 4500)],
      ['2 300 + 4 500: 3 + 5 = 8 und 2 + 4 = 6. Kein Übertrag. Das geht im Kopf: 6 800.', big(['2 300 + 4 500', '= 6 800'])],
      ['6 738 + 2 594: 8 + 4, dann 3 + 9, dann 7 + 5. Dreimal mehr als 9, also schriftlich.', plusBild([6738, 2594])]
    ],
    gen: [
      (s, r) => {
        if (s === 3) {
          const imKopf = r() < .5, K1 = kopfAufgabe(2, r), P1 = papierAufgabe(2, r); let zwei; do zwei = imKopf ? papierAufgabe(2, r) : kopfAufgabe(2, r); while (zwei[0] === (imKopf ? P1 : K1)[0]);
          const [ok, warum] = imKopf ? K1 : P1, falsch = (imKopf ? [P1, zwei] : [K1, zwei]).map(([t, w]) => [t, 'regel', imKopf ? `${w} Das gehört aufs Papier.` : `${w} Das geht im Kopf.`]);
          return wahl(r, imKopf ? 'Welche Aufgabe rechnest du am besten im Kopf?' : 'Welche Aufgabe rechnest du am besten schriftlich?', ok, falsch, imKopf ? 'Such die Aufgabe mit glatten oder fast glatten Zahlen.' : 'Such die Aufgabe, bei der nichts glatt ist.', `${ok}: ${warum} ${imKopf ? 'Das geht im Kopf.' : 'Das rechnest du schriftlich.'}`);
        }
        const imKopf = r() < .5, [t, warum] = imKopf ? kopfAufgabe(s, r) : papierAufgabe(s, r);
        return wahl(r, `Welcher Weg ist bei ${t} klüger?`, imKopf ? 'im Kopf' : 'schriftlich', [imKopf ? ['schriftlich', 'regel', 'Das geht auch, ist hier aber mühsam. Schau genau hin: Die Zahlen sind glatt oder fast glatt.'] : ['im Kopf', 'regel', 'Hier ist nichts glatt. Im Kopf musst du dir dabei zu viel merken.']], 'Sind die Zahlen glatt oder fast glatt? Oder ist alles krumm?', `${warum} ${imKopf ? 'Das geht im Kopf.' : 'Das rechnest du schriftlich.'}`, big(t));
      },
      (s, r) => {
        const f = aus(r, [1, 2, 3]), k = z(r, 2, 8), abc = z(r, 123, 876), d = z(r, 3, 8), h = z(r, 2, 9), G = k * 1000;
        if (s === 1) { const x = G + abc - f, t = `${tsd(G - f)} + ${abc}`;
          return zahl(`Rechne geschickt im Kopf: ${t}`, x, '', `${tsd(G - f)} liegt ganz nah an ${tsd(G)}. Rechne damit und gleiche danach aus.`, `${tsd(G)} + ${abc} = ${tsd(G + abc)}. Das war ${f} zu viel. Also ${tsd(G + abc)} − ${f} = ${tsd(x)}.`, big(t), { fallen: [[G + abc + f, 'operation', `Mit ${tsd(G)} hast du ${f} zu viel dazugezählt. Die ${f} muss wieder weg.`], [G + abc, 'schritt', `Das ist ${tsd(G)} + ${abc}. Jetzt gleichst du noch aus: ${f} wieder weg.`]], schritte: [[`Rechne zuerst ${tsd(G)} + ${abc}.`, G + abc], [`Das war ${f} zu viel. Nimm ${f} wieder weg.`, x]] }); }
        if (s === 2) { const M = (k + z(r, 1, 9 - k)) * 1000 + aus(r, [0, 0, 250, 400, 500]), x = M - G + f, t = `${tsd(M)} − ${tsd(G - f)}`;
          return zahl(`Rechne geschickt im Kopf: ${t}`, x, '', `${tsd(G - f)} liegt ganz nah an ${tsd(G)}. Zieh erst ${tsd(G)} ab und gleiche danach aus.`, `${tsd(M)} − ${tsd(G)} = ${tsd(M - G)}. Das war ${f} zu viel abgezogen. Also ${tsd(M - G)} + ${f} = ${tsd(x)}.`, big(t), { fallen: [[M - G - f, 'operation', `Du hast ${f} zu viel abgezogen. Die bekommst du zurück: plus ${f}.`], [M - G, 'schritt', `Das ist ${tsd(M)} − ${tsd(G)}. Jetzt gleichst du noch aus: ${f} wieder dazu.`]], schritte: [[`Rechne zuerst ${tsd(M)} − ${tsd(G)}.`, M - G], [`Das war ${f} zu viel abgezogen. Gib ${f} zurück.`, x]] }); }
        const g = aus(r, [1, 2]), H = h * 100, x = d * H - d * g, t = `${d} · ${H - g}`;
        return zahl(`Rechne geschickt im Kopf: ${t}`, x, '', `${H - g} liegt ganz nah an ${H}. Rechne erst ${d} · ${H} und gleiche danach aus.`, `${d} · ${H} = ${tsd(d * H)}. Das waren ${d}-mal ${g} zu viel, also ${d * g}. ${tsd(d * H)} − ${d * g} = ${tsd(x)}.`, big(t), { fallen: [[d * H - g, 'regel', `Die ${g} war in jeder der ${d} Zahlen zu viel. Zieh ${d} · ${g} ab.`], [d * H + d * g, 'operation', `${H} ist größer als ${H - g}. Du hast also zu viel und musst abziehen.`], [d * H, 'schritt', `Das ist ${d} · ${H}. Jetzt gleichst du noch aus.`]], schritte: [[`Rechne zuerst ${d} · ${H}.`, d * H], [`Wie viel war das zu viel? Rechne ${d} · ${g}.`, d * g], ['Zieh das ab.', x]] });
      },
      (s, r) => {
        const f = aus(r, [1, 2]), k = z(r, 2, 8), abc = z(r, 123, 876), d = z(r, 3, 8), h = z(r, 2, 9), G = tsd(k * 1000), M = tsd((k + z(r, 1, 9 - k)) * 1000 + 500), H = h * 100;
        const [t, ok, falsch] = s === 1 ? [`${tsd(k * 1000 - f)} + ${abc}`, `${G} + ${abc}, dann ${f} weg`, [[`${G} + ${abc}, dann ${f} dazu`, 'operation', `Mit ${G} hast du ${f} zu viel dazugezählt. Was muss dann mit der ${f} passieren?`], [`${G} + ${abc + f}`, 'regel', 'Wird eine Zahl größer, muss die andere kleiner werden. Sonst wächst die Summe.']]]
          : s === 2 ? [`${M} − ${tsd(k * 1000 - f)}`, `${M} − ${G}, dann ${f} dazu`, [[`${M} − ${G}, dann ${f} weg`, 'operation', `Mit ${G} hast du ${f} zu viel abgezogen. Was muss dann mit der ${f} passieren?`], [`${M} − ${tsd((k - 1) * 1000)}, dann ${f} dazu`, 'ablesen', `Welche glatte Zahl liegt ganz nah an ${tsd(k * 1000 - f)}? Mit der rechnest du.`]]]
            : [`${d} · ${H - f}`, `${d} · ${H}, dann ${d} · ${f} weg`, [[`${d} · ${H}, dann ${f} weg`, 'regel', `Die ${f} war in jeder der ${d} Zahlen zu viel. Wie oft muss sie dann weg?`], [`${d} · ${H}, dann ${d} · ${f} dazu`, 'operation', `${H} ist größer als ${H - f}. Hast du dann zu viel oder zu wenig?`]]];
        return wahl(r, `Welcher Kopfweg passt zu ${t}?`, ok, falsch, 'Welche glatte Zahl liegt ganz in der Nähe? Hast du damit zu viel oder zu wenig gerechnet?', `Richtig ist: ${ok}. Erst mit der glatten Zahl rechnen, dann genau das ausgleichen, was zu viel war.`, big(t));
      },
      (s, r) => {
        const [lo, hi] = [[112, 489], [1123, 4876], [11234, 48765]][s - 1]; let a, b, n, roh, i = 0; do { a = z(r, lo, hi); b = z(r, lo, hi); n = spalten([a, b]).filter(c => c.u).length; roh = ziffern(a).reverse().filter((c, k) => c + zi(b, k) > 9).length; } while (i++ < 200 && (s === 1 ? n > 2 : n === roh));
        return zahl(`Wie viele Überträge gibt es bei ${tsd(a)} + ${tsd(b)}?`, n, '', 'Prüfe von rechts jede Spalte: Kommt mehr als 9 heraus? Ein Übertrag von rechts zählt mit.', `${spalten([a, b]).slice(0, len(a)).map((c, k) => `${STELLE[k]} ${c.s}`).join(', ')}. ${['Keinmal', 'Einmal', 'Zweimal', 'Dreimal', 'Viermal', 'Fünfmal'][n]} kommt mehr als 9 heraus. ${n > 1 ? 'Das rechnest du besser schriftlich.' : 'Das geht gut im Kopf.'}`, unter('+', a, b),
          { fallen: [...(roh !== n ? [[roh, 'schritt', 'Ein Übertrag kann den nächsten auslösen. Zähl ihn in der Spalte links daneben mit.']] : []), [len(a), 'begriff', 'So viele Spalten gibt es. Einen Übertrag gibt es nur, wenn mehr als 9 herauskommt.'], [n + 1, 'rechnen', 'Prüfe jede Spalte noch einmal: Nur bei 10 oder mehr gibt es einen Übertrag.']] });
      }
    ]
  });

  /** Eine fertige Rechnung mit genau einem typischen Fehler */
  const fehlerfall = (s, r) => {
    const art = s === 1 ? 'plus' : s === 2 ? aus(r, ['kvg', 'holen']) : aus(r, ['mal', 'mal', 'plus', 'holen', 'kvg']), gr = s === 3 ? 10 : 1;
    for (;;) {
      if (art === 'plus') {
        const a = z(r, 1200 * gr, 4800 * gr), b = z(r, 1200 * gr, 4800 * gr), sp = spalten([a, b]), n = len(a), ks = sp.map((c, i) => c.u && i < n - 1 && sp[i + 1].s !== 10 ? i : -1).filter(i => i >= 0); if (!ks.length || a % 10 === 0 || b % 10 === 0) continue;
        const k = aus(r, ks); let falsch = 0, u = 0; for (let i = 0; i < n; i++) { const t = zi(a, i) + zi(b, i) + (i === k + 1 ? 0 : u); u = Math.floor(t / 10); falsch += (i === n - 1 ? t : t % 10) * 10 ** i; }
        return { art, a, b, richtig: a + b, falsch, wo: k + 1, bild: unter('+', a, b, falsch), text: `${tsd(a)} + ${tsd(b)}`, was: 'Ein Übertrag fehlt.', tipp: 'Prüfe in jeder Spalte: Ist der Übertrag von rechts mitgerechnet?', warum: `Bei den ${STELLE[k]}n kommt ${sp[k].s} heraus. Der Übertrag 1 fehlt bei den ${STELLE[k + 1]}n. Dort gehört eine ${sp[k + 1].s % 10} hin.`, quelle: k };
      }
      if (art === 'kvg' || art === 'holen') {
        const a = z(r, 3200 * gr, 9800 * gr), b = z(r, 1100 * gr, a - 1000 * gr), g = borgt(a, b), n = len(a), o = entb(a, b).reverse(), ks = g.map((v, i) => v && i < n - 1 && !g[i + 1] && zi(b, i) - zi(a, i) + (i && g[i - 1] ? 1 : 0) !== 5 && (art === 'holen' || !(i && g[i - 1])) ? i : -1).filter(i => i >= 0); if (!ks.length || b % 10 === 0 || `${a}`.includes('0')) continue;
        const k = aus(r, ks), richtig = a - b, falsch = art === 'kvg' ? richtig + 2 * (zi(b, k) - zi(a, k)) * 10 ** k : richtig + 10 ** (k + 1), wo = art === 'kvg' ? k : k + 1;
        return { art, a, b, richtig, falsch, wo, bild: unter('−', a, b, falsch), text: `${tsd(a)} − ${tsd(b)}`, was: art === 'kvg' ? 'In einer Spalte wurde unten minus oben gerechnet.' : 'Nach dem Entbündeln wurde links nicht 1 weniger gerechnet.', tipp: 'Prüfe in jeder Spalte: oben minus unten. Wurde entbündelt, ist links 1 weniger.',
          warum: art === 'kvg' ? `${STELLE[k]}: ${zi(a, k)} − ${zi(b, k)} geht nicht. Gerechnet wurde ${zi(b, k)} − ${zi(a, k)}. Richtig: entbündeln, ${o[k]} − ${zi(b, k)} = ${o[k] - zi(b, k)}. Links ist dann 1 weniger.` : `Für die ${STELLE[k]} wurde entbündelt. Bei den ${STELLE[k + 1]}n steht oben nur noch ${o[k + 1]}: ${o[k + 1]} − ${zi(b, k + 1)} = ${o[k + 1] - zi(b, k + 1)}.`, quelle: k };
      }
      const a = z(r, s === 3 ? 1234 : 123, s === 3 ? 4987 : 987), d = z(r, 3, 9), n = len(a), us = []; let u = 0; for (let i = 0; i < n; i++) { const p = zi(a, i) * d + u; u = Math.floor(p / 10); us.push(u); }
      const ks = us.map((v, i) => v && i < n - 1 && Math.floor(zi(a, i + 1) * d / 10) === Math.floor((zi(a, i + 1) * d + v) / 10) ? i : -1).filter(i => i >= 0); if (!ks.length || `${a}`.includes('0') || `${a}`.includes('1')) continue;
      const k = aus(r, ks); let falsch = 0; u = 0; for (let i = 0; i < n; i++) { const p = zi(a, i) * d + (i === k + 1 ? 0 : u); u = Math.floor(p / 10); falsch += (i === n - 1 ? p : p % 10) * 10 ** i; }
      const kopf = `${a} · ${d}`;
      return { art, a, b: d, richtig: a * d, falsch, wo: k + 1, bild: K([kopf, `${falsch}`.padStart(kopf.length)], { strich: [0] }), text: `${tsd(a)} · ${d}`, was: 'Eine Merkzahl fehlt.', tipp: 'Prüfe nach jedem Malnehmen: Ist die Merkzahl dazugekommen?', warum: `${STELLE[k + 1]}: ${zi(a, k + 1)} · ${d} = ${zi(a, k + 1) * d}. Die Merkzahl ${us[k]} fehlt. Mit ihr sind es ${zi(a, k + 1) * d + us[k]}.`, quelle: k };
    }
  };
  Fertig('schriftlich4.fehler', {
    merk: 'Erst der Überschlag, dann Spalte für Spalte nachrechnen. So findest du die Stelle, die nicht passt.',
    clip: [
      ['Emil hat gerechnet. Irgendwo steckt ein Fehler.', unter('+', 4683, 2749, 7422)],
      ['Überschlag: 5 000 + 3 000 = 8 000. Das passt grob. Der Fehler ist klein.', big(['≈ 8 000', '7 422'])],
      ['Rechne jede Spalte nach. Einer: 3 + 9 = 12. Die 2 stimmt.', unter('+', 4683, 2749, 7422, { mark: [[0, 5], [1, 5], [2, 5]] })],
      ['Zehner: 8 + 4 = 12. Emil schreibt 2. Was fehlt hier?', unter('+', 4683, 2749, 7422, { mark: [[0, 4], [1, 4], [2, 4]] }), { frage: ['der Übertrag', 'nichts'], ok: 0 }],
      ['Der Übertrag 1 von den Einern! 8 + 4 + 1 = 13. Dort gehört eine 3 hin.', plusBild([4683, 2749], 2)],
      ['Richtig ist 7 432. Der Fehler heißt: Übertrag vergessen.', plusBild([4683, 2749])],
      ['So suchst du Fehler: erst Überschlag, dann Spalte für Spalte.', big(['1. Überschlag', '2. Spalten prüfen'])]
    ],
    zeig: [
      ['Ida rechnet 6 375 − 2 718 = 3 663. Wir prüfen Spalte für Spalte, von rechts.', unter('−', 6375, 2718, 3663)],
      ['Einer: 5 − 8 geht nicht. Ida hat 8 − 5 = 3 gerechnet, also unten minus oben. Das ist der Fehler.', unter('−', 6375, 2718, 3663, { mark: [[0, 5], [1, 5], [2, 5]] })],
      ['Richtig: einen Zehner entbündeln, 15 − 8 = 7. Dann bleiben 6 Zehner: 6 − 1 = 5.', stt(['', [6, 3, 6, 15]], ['−', [2, 7, 1, 8]], ['=', ['', '', 5, 7]])],
      ['Hunderter und Tausender stimmen: 13 − 7 = 6 und 5 − 2 = 3. Richtig ist 3 657.', minusBild(6375, 2718)]
    ],
    anders: [
      ['Ob ein Minus-Ergebnis stimmt, zeigt auch die Probe: Ergebnis plus untere Zahl ergibt die obere Zahl.', big(['6 375 − 2 718 = ?', '? + 2 718 = 6 375'])],
      ['Idas Ergebnis: 3 663 + 2 718 = 6 381. Das ist nicht 6 375. Also steckt ein Fehler drin.', plusBild([3663, 2718])],
      ['Das berichtigte Ergebnis: 3 657 + 2 718 = 6 375. Jetzt stimmt die Probe.', plusBild([3657, 2718])]
    ],
    gen: [
      (s, r) => {
        const f = fehlerfall(s, r), da = mische(r, [...Array(len(f.a)).keys()].filter(i => i !== f.quelle && zi(f.richtig, i) === zi(f.falsch, i))), o = i => `bei den ${STELLE[i]}n`;
        return wahl(r, `${aus(r, NAMEN)} hat sich verrechnet. Prüfe von rechts: An welcher Stelle steht die erste falsche Ziffer?`, o(f.wo), [...(f.quelle !== f.wo ? [[o(f.quelle), 'ablesen', 'Die Ziffer dort stimmt. Der Fehler zeigt sich erst eine Stelle weiter links.']] : []), ...da.map(i => [o(i), 'rechnen', `Rechne die ${STELLE[i]} nach: Dort stimmt die Ziffer.`])].slice(0, 2), f.tipp, `${f.warum} Richtig ist ${tsd(f.richtig)}.`, f.bild);
      },
      (s, r) => {
        const f = fehlerfall(s, r);
        return zahl(`${aus(r, NAMEN)} hat sich verrechnet. Rechne ${f.text} nach. Wie heißt das richtige Ergebnis?`, f.richtig, '', f.tipp, `${f.warum} Richtig ist ${tsd(f.richtig)}.`, f.bild,
          { fallen: [[f.falsch, 'schritt', 'Das ist das Ergebnis mit dem Fehler. Rechne jede Spalte selbst nach.'], [f.art === 'plus' ? ohneUe([f.a, f.b]) : f.art === 'mal' ? ohneMerk(f.a, f.b) : kleinVonGross(f.a, f.b), 'rechnen', f.art === 'plus' ? 'Hier fehlen alle Überträge. Ab 10 wandert der Zehner nach links.' : f.art === 'mal' ? 'Hier fehlen alle Merkzahlen. Nach jedem Malnehmen kommt die gemerkte Zahl dazu.' : 'Rechne in jeder Spalte oben minus unten. Reicht es nicht, entbündle.']], schritte: [[`Welche Ziffer gehört bei den ${STELLE[f.wo]}n ins Ergebnis?`, zi(f.richtig, f.wo)], ['Wie heißt das ganze Ergebnis richtig?', f.richtig]] });
      },
      (s, r) => {
        const f = fehlerfall(s, r), ue = 'Ein Übertrag fehlt.', kvg = 'In einer Spalte wurde unten minus oben gerechnet.', holen = 'Nach dem Entbündeln wurde links nicht 1 weniger gerechnet.';
        if (f.art === 'plus' && Math.abs(f.a - f.b) > (s === 3 ? 3000 : 300) && r() < .45) { // zweiter Plus-Fehler, damit die Antwort nicht feststeht
          const hi = Math.max(f.a, f.b), lo = Math.min(f.a, f.b), A = tsd(hi), B = tsd(lo), X = tsd(hi - lo);
          return wahl(r, `${aus(r, NAMEN)} hat sich bei ${A} + ${B} verrechnet. Was ist passiert?`, 'Es wurde minus statt plus gerechnet.', [[ue, 'begriff', `Dann wäre nur eine Ziffer um 1 zu klein. Hier ist das Ergebnis aber kleiner als ${A}.`], ['Die Zahlen stehen falsch untereinander.', 'ablesen', 'Einer stehen unter Einern, das passt. Schau lieber, wie groß das Ergebnis ist.']], 'Überschlage zuerst: Wie groß muss das Ergebnis ungefähr sein?', `Beim Plusrechnen wird es mehr. ${X} ist aber kleiner als ${A}. Hier wurde abgezogen: ${A} − ${B} = ${X}. Richtig ist ${A} + ${B} = ${tsd(hi + lo)}.`, unter('+', hi, lo, hi - lo));
        }
        const falsch = f.art === 'plus' ? [['Die Zahlen stehen falsch untereinander.', 'ablesen', 'Einer stehen unter Einern. Rechne lieber jede Spalte nach.'], ['Es wurde minus statt plus gerechnet.', 'operation', 'Das Ergebnis ist größer als beide Zahlen. Plus passt also.']]
          : f.art === 'kvg' ? [[holen, 'begriff', `Bei den ${STELLE[f.wo]}n wurde gar nicht entbündelt. Schau dort genau hin: Was wurde gerechnet?`], ['Es wurde plus statt minus gerechnet.', 'operation', 'Das Ergebnis ist kleiner als die obere Zahl. Minus passt also.']]
            : f.art === 'holen' ? [[kvg, 'begriff', `Schau auf die ${STELLE[f.wo]}: Dort ist das Ergebnis um 1 zu groß. Was wurde vergessen?`], ['Es wurde plus statt minus gerechnet.', 'operation', 'Das Ergebnis ist kleiner als die obere Zahl. Minus passt also.']]
              : [['Eine Aufgabe aus dem Einmaleins ist falsch.', 'rechnen', 'Die Malaufgaben stimmen alle. Schau, was danach noch dazukommen muss.'], ['Die Ziffern stehen in der falschen Reihenfolge.', 'ablesen', 'Die Reihenfolge stimmt. Rechne jede Stelle nach, mit Merkzahl.']];
        return wahl(r, `${aus(r, NAMEN)} hat sich bei ${f.text} verrechnet. Was ist passiert?`, f.was, falsch, f.tipp, `${f.warum} Richtig ist ${tsd(f.richtig)}.`, f.bild);
      },
      (s, r) => {
        const f = fehlerfall(s, r), stimmt = r() < .45, ja = 'Ja, es stimmt.', nein = 'Nein, da ist ein Fehler.', op = f.art === 'plus' ? '+' : f.art === 'mal' ? '·' : '−';
        return wahl(r, `${aus(r, NAMEN)} hat ${f.text} gerechnet. Stimmt das Ergebnis im Bild?`, stimmt ? ja : nein, [[stimmt ? nein : ja, 'rechnen', stimmt ? 'Rechne jede Spalte noch einmal nach. Hier passt jede Ziffer.' : `Rechne die ${STELLE[f.wo]} noch einmal nach. Dort steht eine falsche Ziffer.`]], f.tipp, stimmt ? `Jede Spalte stimmt: ${f.text} = ${tsd(f.richtig)}.` : `${f.warum} Richtig ist ${tsd(f.richtig)}.`, stimmt ? (op === '·' ? K([`${f.a} · ${f.b}`, `${f.richtig}`.padStart(`${f.a} · ${f.b}`.length)], { strich: [0] }) : unter(op, f.a, f.b, f.richtig)) : f.bild);
      }
    ]
  });
})();
