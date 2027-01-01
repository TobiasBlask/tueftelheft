// Fertigkeiten Klasse 3: Rechnen bis 1000 (im Kopf, halbschriftlich, schriftlich), Daten und Zufall
(() => {
  const { z, aus, mische, zahl, wahl, big, tab } = Werk, { T } = Bau;

  // ---------- Hilfen ----------
  const KINDER = ['Mia', 'Ben', 'Ali', 'Lena', 'Noah', 'Ida', 'Emil', 'Sara', 'Paul', 'Nele', 'Tom', 'Lea'];
  const STELLE = ['Einer', 'Zehner', 'Hunderter'];
  const zf = (n, i) => Math.floor(n / 10 ** i) % 10; // Ziffer an der Stelle i (0 = Einer)
  const n3 = (h, zz, e) => 100 * h + 10 * zz + e;
  const pad = (v, n = 5) => String(v).padStart(n);
  const gz = t => `„${t}“`;
  const ein = (n, einzahl, mehrzahl) => n === 1 ? einzahl : mehrzahl;
  const modell = (total, ...parts) => ({ k: 'model', total: `${total}`, parts: parts.map(String) });
  const dienes = (h, zz, e) => ({ k: 'dienes', h, z: zz, e });
  const reihe = (...rows) => ({ k: 'reihe', rows: rows.map(String) });
  /** Rechenstrich. offen: Zwischenstände und Ziel sind „?“ (sonst stehen alle Zahlen da) */
  const sprung = (von, spruenge, offen) => ({ k: 'sprung', von, spruenge, ...(offen ? { frage: true, punkte: [`${von}`, ...spruenge.map(() => '?')] } : {}) });
  /** Zahlenstrahl von einem Hunderter zum nächsten (weit = 2: über zwei Hunderter), die Zahl n ist markiert */
  const lage = (n, weit = 1, von = Math.floor(n / 100) * 100) => ({ k: 'strahl', von, bis: von + 100 * weit, teile: 10 * weit, zeige: weit === 1 ? [0, 5, 10] : [0, 10, 20], marken: [[(n - von) / 10, `${n}`]] });
  /** Zwei Ziffern, deren Summe höchstens max ist (kein Übertrag) */
  const ohne = (r, lo = 1, max = 9) => { const x = z(r, lo, max - lo); return [x, z(r, lo, max - x)]; };
  /** Zwei Ziffern, deren Summe mindestens min ist (Übertrag; min 9, wenn schon einer ankommt) */
  const mit = (r, min = 10) => { const x = z(r, 2, 9); return [x, z(r, Math.max(1, min - x), 9)]; };

  // ---------- Schriftlich rechnen: Rechenweg und Bild im Kästchenheft ----------
  /** Addieren Stelle für Stelle: x + y + Übertrag u = s */
  const plusWeg = (a, b) => { const w = []; for (let i = 0, u = 0; i < 3; i++) { const s = zf(a, i) + zf(b, i) + u; w.push({ x: zf(a, i), y: zf(b, i), u, s }); u = s > 9 ? 1 : 0; } return w; };
  /** stand: so viele Stellen sind schon gerechnet. x: { ue: Übertragszeile zeigen, mark: diese Stelle hervorheben } */
  const plusBild = (a, b, stand = 0, x = {}) => {
    const w = plusWeg(a, b), mitUe = x.ue ?? w.some(e => e.s > 9), erg = [...'     '], ue = [...'     '];
    for (let i = 0; i < stand; i++) { erg[4 - i] = `${w[i].s % 10}`; if (w[i].s > 9) ue[3 - i] = '1'; }
    return { k: 'kaestchen', rows: [pad(a), '+' + pad(b, 4), ...(mitUe ? [ue.join('')] : []), erg.join('')], strich: [mitUe ? 2 : 1], ...(mitUe ? { klein: [2] } : {}), ...(x.mark !== undefined ? { mark: [[0, 4 - x.mark], [1, 4 - x.mark]] } : {}) };
  };
  /** Was in jeder Stelle addiert wird. Eine Null zählt mit, solange die Zahl dort eine Ziffer hat. */
  const plusGlieder = (a, b) => plusWeg(a, b).map((e, i) => [[a, e.x], [b, e.y]].filter(([n]) => !i || n >= 10 ** i).map(([, v]) => v).concat(e.u ? [1] : []));
  const plusWarum = (a, b) => { const g = plusGlieder(a, b); return plusWeg(a, b).map((e, i) => !g[i].length ? '' : `${STELLE[i]}: ${g[i].length > 1 ? `${g[i].join(' + ')} = ${e.s}` : `${e.s} bleibt`}${e.s > 9 ? `, schreibe ${e.s % 10}, Übertrag 1` : ''}. `).join('') + `Summe: ${a + b}.`; };
  const plusSchritte = (a, b) => { const g = plusGlieder(a, b); return [...plusWeg(a, b).map((e, i) => [g[i], e.s, i]).filter(([l]) => l.length > 1).map(([l, s, i]) => [`${STELLE[i]}: ${l.join(' + ')} = ?`, s]), ['Wie heißt die Summe?', a + b]]; };
  /** Abziehen mit Entbündeln, Stelle für Stelle. x: oben nach dem Holen, y: unten, alt: oben vor dem Holen, holt: 0 nein, 1 vom Nachbarn, 2 über eine Null hinweg, kl: kleine Ziffern über der Aufgabe */
  const minusWeg = (a, b) => {
    const o = [0, 1, 2].map(i => zf(a, i)), kl = [null, null, null], w = [];
    for (let i = 0; i < 3; i++) {
      const y = zf(b, i), alt = o[i]; let holt = 0;
      if (o[i] < y) { let j = i + 1; while (o[j] === 0) j++; holt = j - i; o[j]--; kl[j] = o[j]; for (let k = j - 1; k > i; k--) { o[k] = 9; kl[k] = 9; } o[i] += 10; }
      w.push({ x: o[i], y, alt, holt, kl: [...kl] });
    }
    return w;
  };
  /** stand: so viele Stellen sind schon gerechnet. x: { kl: Zeile für die kleinen Ziffern zeigen, mark: Stelle hervorheben } */
  const minusBild = (a, b, stand = 0, x = {}) => {
    const w = minusWeg(a, b), mitKl = x.kl ?? w.some(e => e.holt), o = mitKl ? 1 : 0, kl = [...'     ']; let erg = [...'     '];
    for (let i = 0; i < stand; i++) erg[4 - i] = `${w[i].x - w[i].y}`;
    if (stand === 3) erg = [...pad(a - b)]; // vorne schreibt man keine Null
    if (stand) w[stand - 1].kl.forEach((v, i) => { if (v !== null) kl[4 - i] = `${v}`; });
    return { k: 'kaestchen', rows: [...(mitKl ? [kl.join('')] : []), pad(a), '−' + pad(b, 4), erg.join('')], strich: [1 + o], ...(mitKl ? { klein: [0], kleinMitte: true } : {}), ...(x.mark !== undefined ? { mark: [[o, 4 - x.mark], [o + 1, 4 - x.mark]] } : {}) };
  };
  /** Rechenweg in Worten. Wurde links schon geholt, sagt der Satz zuerst, was oben noch da ist (wie in Klasse 5). */
  const minusWarum = (a, b) => { const w = minusWeg(a, b), null2 = w[0].holt === 2; return w.map((e, i) => {
    const n = STELLE[i], d = e.x - e.y, oben = zf(a, i), hat = !i || b >= 10 ** i, rest = null2 || e.alt === oben ? '' : e.alt ? `Von ${oben} ${e.alt === 1 ? 'ist' : 'sind'} noch ${e.alt} da. ` : 'Oben steht jetzt 0. ';
    if (e.holt === 2) return `${n}: ${e.alt} − ${e.y} geht nicht, die Zehner sind leer. Tausche 1 Hunderter in 10 Zehner, 1 Zehner in 10 Einer. Oben steht jetzt ${zf(a, 2) - 1}, 9, ${e.x}: ${e.x} − ${e.y} = ${d}.`;
    if (e.holt) return `${n}: ${rest}${e.alt} − ${e.y} geht nicht. Hol einen ${STELLE[i + 1]}: ${e.x} − ${e.y} = ${d}.`;
    return hat ? `${n}: ${rest}${e.x} − ${e.y} = ${d}.` : rest ? `${n}: ${rest.trim()}` : `${n}: ${e.x} bleibt.`;
  }).join(' '); };
  const minusSchritte = (a, b) => [...minusWeg(a, b).map((e, i) => [e, i]).filter(([e, i]) => e.y || e.holt || e.x !== zf(a, i)).map(([e, i]) => [`${STELLE[i]}: ${e.x} − ${e.y} = ?`, e.x - e.y]), ['Wie heißt die Differenz?', a - b]];
  // Typische Fehler
  const ohneUe = (a, b) => [0, 1, 2].reduce((x, i) => x + (i < 2 ? (zf(a, i) + zf(b, i)) % 10 : zf(a, i) + zf(b, i)) * 10 ** i, 0); // Übertrag vergessen
  const angehaengt = (a, b) => +[2, 1, 0].map(i => zf(a, i) + zf(b, i)).join(''); // 458 + 236 = 6814
  const jeZiffer = (a, b) => [0, 1, 2].reduce((x, i) => x + Math.abs(zf(a, i) - zf(b, i)) * 10 ** i, 0); // immer größere minus kleinere Ziffer
  // Zahlenpaare für das schriftliche Rechnen, passend zur Stufe
  const plusOhne = (r, s) => { const [h1, h2] = ohne(r), [z1, z2] = ohne(r, s === 3 ? 0 : 1), [e1, e2] = ohne(r, s === 3 ? 0 : 1), zk = z2 || 1; return s === 2 || (s === 3 && r() < .4) ? [n3(z(r, 1, 9), Math.min(z1, 9 - zk), e1), n3(0, zk, e2)] : [n3(h1, z1, e1), n3(h2, z2, e2)]; }; // zk: die kurze Zahl hat immer einen Zehner, ohne dass ein Übertrag entsteht
  const plusMit = (r, s) => {
    if (s === 1) { const [e1, e2] = mit(r), [z1, z2] = ohne(r, 1, 8), [h1, h2] = ohne(r); return [n3(h1, z1, e1), n3(h2, z2, e2)]; }
    if (s === 2 && r() < .5) { const [e1, e2] = mit(r), [z1, z2] = ohne(r, 1, 8); return [n3(z(r, 1, 9), z1, e1), n3(0, z2, e2)]; }
    if (s === 2) { const [e1, e2] = ohne(r), [z1, z2] = mit(r), [h1, h2] = ohne(r, 1, 8); return [n3(h1, z1, e1), n3(h2, z2, e2)]; }
    const [e1, e2] = mit(r), [z1, z2] = mit(r, 9), [h1, h2] = ohne(r, 1, 8); return [n3(h1, z1, e1), n3(h2, z2, e2)];
  };
  const unter = (r, lo = 1) => { const x = z(r, lo + 1, 9); return [x, z(r, lo, x - 1)]; }; // oben größer als unten
  const minusOhne = (r, s) => {
    const [h1, h2] = unter(r), [z1, z2] = unter(r), [e1, e2] = unter(r);
    if (s === 1) return [n3(h1, z1, e1), n3(h2, z2, e2)];
    if (s === 2) return r() < .5 ? [n3(h1, z1, e1), n3(0, z2, e2)] : [n3(h1, 0, e1), n3(h2, 0, e2)];
    const p = z(r, 0, 2); return [n3(h1, z1, e1), n3(p === 2 ? h1 : h2, p === 1 ? z1 : z2, p === 0 ? e1 : e2)]; // eine Stelle ist oben und unten gleich
  };
  const minusMit = (r, s, ohne5) => {
    for (;;) {
      const h1 = z(r, 2, 9), h2 = z(r, 1, h1 - 1), art = s === 2 ? z(r, 0, 1) : 0; let e1, e2, z1, z2;
      if (s === 2 && art) { e1 = z(r, 1, 9); e2 = z(r, 1, e1); z1 = z(r, 0, 8); z2 = z(r, z1 + 1, 9); } // nur bei den Zehnern holen
      else { e1 = z(r, 0, 8); e2 = z(r, e1 + 1, 9); if (s === 1) { z1 = z(r, 1, 9); z2 = z(r, 0, z1 - 1); } else if (s === 2) { z1 = z(r, 1, 9); z2 = z(r, z1, 9); } else { z1 = 0; z2 = z(r, 0, 9); } }
      if (ohne5 && (e2 - e1 === 5 || z2 - z1 === 5)) continue;
      return [n3(h1, z1, e1), n3(h2, z2, e2)];
    }
  };

  // ==================== Rechnen bis 1000 ====================
  Fertig('rechnen1000.kopf', {
    merk: 'Rechne mit Hundertern und Zehnern wie mit Einern: 3 + 4 = 7, also 300 + 400 = 700.',
    clip: [
      ['Mia hat 300 Sticker. Sie bekommt 400 dazu.', modell('?', 300, 400)],
      ['300 sind 3 Hunderter. 400 sind 4 Hunderter.', tab(['', 'H', 'Z', 'E'], ['', '3', '0', '0'], ['+', '4', '0', '0'])],
      ['Hunderter zählst du zusammen wie Äpfel: 3 + 4 = 7.', dienes(7, 0, 0)],
      ['7 Hunderter sind 700. Also ist 300 + 400 = 700.', big(['3 + 4 = 7', '300 + 400 = 700'])],
      ['Das klappt auch mit Zehnern. Wie viel ist 50 + 30?', big(['5 + 3 = 8', '50 + 30 = ?']), { frage: ['80', '800'], ok: 0 }],
      ['5 Zehner und 3 Zehner sind 8 Zehner. Das sind 80.', dienes(0, 8, 0)],
      ['Die kleine Aufgabe hilft der großen. Das geht auch bei minus.', big(['8 − 3 = 5', '80 − 30 = 50', '800 − 300 = 500'])]
    ],
    zeig: [
      ['Wir rechnen 70 + 60. Das sind 7 Zehner und 6 Zehner.', big('70 + 60')],
      ['Die kleine Aufgabe heißt 7 + 6 = 13. Also sind es 13 Zehner.', dienes(0, 13, 0)],
      ['10 Zehner sind 1 Hunderter. Aus 13 Zehnern werden 1 Hunderter und 3 Zehner.', dienes(1, 3, 0)],
      ['Also ist 70 + 60 = 130.', big(['7 + 6 = 13', '70 + 60 = 130'])]
    ],
    anders: [
      ['Denk an Geld: 300 € sind 3 Hunderter-Scheine.', { k: 'geld', list: [10000, 10000, 10000] }],
      ['Du bekommst 4 Scheine dazu. Jetzt hast du 7 Scheine.', { k: 'geld', list: [10000, 10000, 10000, 10000, 10000, 10000, 10000] }],
      ['Jeder Schein ist 100 € wert. 7 Scheine sind 700 €.', big('300 € + 400 € = 700 €')]
    ],
    gen: [
      // Reine Hunderter, reine Zehner, über den Hunderter
      (s, r) => {
        const plus = r() < .5;
        if (s === 1) {
          const x = z(r, 1, 8), y = z(r, 1, 9 - x), a = 100 * x, b = 100 * y, c = a + b;
          return plus
            ? zahl(`Rechne im Kopf: ${a} + ${b}.`, c, '', `Die kleine Aufgabe ${x} + ${y} hilft dir.`, `${x} Hunderter + ${y} Hunderter = ${x + y} Hunderter. Das sind ${c}.`, modell('?', a, b), { fallen: [[10 * (x + y), 'stelle', `Das wären ${x + y} Zehner. Es sind aber ${x + y} Hunderter.`], [x + y, 'stelle', `${x + y} ist das Ergebnis der kleinen Aufgabe. Hier sind es Hunderter.`], [Math.abs(a - b), 'operation', 'Du hast minus gerechnet. Schau auf das Zeichen.']] })
            : zahl(`Rechne im Kopf: ${c} − ${b}.`, a, '', `Die kleine Aufgabe ${x + y} − ${y} hilft dir.`, `${x + y} Hunderter − ${y} Hunderter = ${x} Hunderter. Das sind ${a}.`, modell(c, b, '?'), { fallen: [[10 * x, 'stelle', `Die kleine Aufgabe ergibt ${x}. Das sind hier Hunderter, keine Zehner.`], [x, 'stelle', `${x} ist das Ergebnis der kleinen Aufgabe. Hier sind es Hunderter.`], [c + b, 'operation', 'Du hast plus gerechnet. Schau auf das Zeichen.']] });
        }
        if (s === 2) {
          const x = z(r, 2, 9), y = z(r, 11 - x, 9), a = 10 * x, b = 10 * y, c = a + b, e = (x + y) % 10;
          return plus
            ? zahl(`Rechne im Kopf: ${a} + ${b}.`, c, '', `Die kleine Aufgabe ${x} + ${y} hilft dir. Wie viele Zehner sind es?`, `${x} Zehner + ${y} Zehner = ${x + y} Zehner. 10 Zehner sind 1 Hunderter, also ${c}.`, modell('?', a, b), { fallen: [[100 * (x + y), 'stelle', `Du hast eine Null zu viel. Wie viel sind ${x + y} Zehner?`], [x + y, 'stelle', `${x + y} ist das Ergebnis der kleinen Aufgabe. Hier sind es Zehner.`], [100 + e, 'stelle', `Die ${e} steht für Zehner. Sie gehört auf den Zehnerplatz.`]] })
            : zahl(`Rechne im Kopf: ${c} − ${b}.`, a, '', `${c} sind ${x + y} Zehner. Die kleine Aufgabe ${x + y} − ${y} hilft dir.`, `${x + y} Zehner − ${y} Zehner = ${x} Zehner. Das sind ${a}.`, modell(c, b, '?'), { fallen: [[x, 'stelle', `${x} ist das Ergebnis der kleinen Aufgabe. Hier sind es Zehner.`], [100 * x, 'stelle', `Du hast eine Null zu viel. Wie viel sind ${x} Zehner?`], [c + b, 'operation', 'Du hast plus gerechnet. Schau auf das Zeichen.']] });
        }
        const h = z(r, 1, 8), x = z(r, 2, 9), y = z(r, 11 - x, 9), a = n3(h, x, 0), b = 10 * y, c = a + b, voll = 100 * (h + 1);
        return plus
          ? zahl(`Rechne im Kopf: ${a} + ${b}.`, c, '', 'Geh erst bis zum nächsten Hunderter. Dann kommt der Rest dazu.', `${a} + ${voll - a} = ${voll}. Dann noch ${c - voll} dazu: ${c}.`, lage(a, 2), { fallen: [[c - 100, 'rechnen', 'Du bist über den Hunderter gegangen. Der neue Hunderter fehlt noch.'], [a + 100 * y, 'stelle', `${b} sind ${y} Zehner, nicht ${y} Hunderter.`]], schritte: [[`Bis zum Hunderter: ${a} + ${voll - a} = ?`, voll], [`Jetzt noch ${c - voll} dazu.`, c]] })
          : zahl(`Rechne im Kopf: ${c} − ${b}.`, a, '', 'Geh erst zurück bis zum Hunderter. Dann geht der Rest weg.', `${c} − ${c - voll} = ${voll}. Dann noch ${voll - a} weg: ${a}.`, lage(c, 2, 100 * h), { fallen: [[a + 100, 'rechnen', 'Du gehst unter den Hunderter. Dann ist es ein Hunderter weniger.'], [voll + 10 * (10 - x), 'rechnen', `Es ${ein((c - voll) / 10, 'ist', 'sind')} nur ${(c - voll) / 10} Zehner da, ${y} sollen weg. Geh über den Hunderter zurück.`]], schritte: [[`Zurück zum Hunderter: ${c} − ${c - voll} = ?`, voll], [`Jetzt noch ${voll - a} weg.`, a]] });
      },
      // Platzhalter an verschiedenen Stellen
      (s, r) => {
        const k = s === 1 ? 100 : s === 2 ? 10 : aus(r, [10, 100]), x = k === 100 ? z(r, 1, 8) : z(r, 2, 9), y = k === 100 ? z(r, 1, 9 - x) : z(r, 11 - x, 9), a = k * x, b = k * y, c = a + b, was = k === 100 ? 'Hunderter' : 'Zehner';
        const form = s === 1 ? 0 : s === 2 ? z(r, 0, 1) : z(r, 2, 3);
        if (form === 0) return zahl(`Welche Zahl gehört ins Kästchen? ${a} + ▢ = ${c}`, b, '', `Die kleine Aufgabe hilft: ${x} + ▢ = ${x + y}.`, `${x} + ${y} = ${x + y}, also ${a} + ${b} = ${c}.`, modell(c, a, '?'), { fallen: [[a + c, 'operation', `Du hast ${a} + ${c} gerechnet. Gesucht ist, was von ${a} bis ${c} noch fehlt.`], [y, 'stelle', `${y} löst die kleine Aufgabe. Hier ${ein(y, 'fehlt', 'fehlen')} ${y} ${was}.`]] });
        if (form === 1) return zahl(`Welche Zahl gehört ins Kästchen? ${c} − ▢ = ${a}`, b, '', `Die kleine Aufgabe hilft: ${x + y} − ▢ = ${x}.`, `${x + y} − ${y} = ${x}, also ${c} − ${b} = ${a}.`, modell(c, '?', a), { fallen: [[c + a, 'operation', `Gesucht ist, was von ${c} weggeht, damit ${a} bleibt.`], [y, 'stelle', `${y} löst die kleine Aufgabe. Hier ${ein(y, 'fehlt', 'fehlen')} ${y} ${was}.`]] });
        if (form === 2) return zahl(`Welche Zahl gehört ins Kästchen? ▢ − ${b} = ${a}`, c, '', 'Rechne rückwärts: Was weggenommen wurde, kommt wieder dazu.', `Rückwärts: ${a} + ${b} = ${c}. Probe: ${c} − ${b} = ${a}.`, modell('?', b, a), { fallen: [[Math.abs(a - b), 'operation', `Die gesuchte Zahl ist größer als ${a}. Rechne ${a} + ${b}.`], [x + y, 'stelle', `${x + y} löst die kleine Aufgabe. Hier sind es ${x + y} ${was}.`]] });
        return zahl(`Welche Zahl gehört ins Kästchen? ▢ + ${b} = ${c}`, a, '', 'Rechne rückwärts: Was dazukam, geht wieder weg.', `Rückwärts: ${c} − ${b} = ${a}. Probe: ${a} + ${b} = ${c}.`, modell(c, '?', b), { fallen: [[c + b, 'operation', `Die gesuchte Zahl ist kleiner als ${c}. Rechne ${c} − ${b}.`], [x, 'stelle', `${x} löst die kleine Aufgabe. Hier ${ein(x, 'ist', 'sind')} es ${x} ${was}.`]] });
      },
      // Hunderter und Zehner gemischt
      (s, r) => {
        const plus = r() < .5;
        if (s === 1) {
          const h = z(r, 1, 8), x = z(r, 1, 8), zehner = r() < .5, y = zehner ? z(r, 1, 9 - x) : z(r, 1, 9 - h), a = n3(h, x, 0), b = (zehner ? 10 : 100) * y, c = a + b, falsch = zehner ? 100 * y : 10 * y;
          const warum = zehner ? `Nur die Zehner ändern sich: ${plus ? `${x} + ${y} = ${x + y}` : `${x + y} − ${y} = ${x}`}. Also ${plus ? c : a}.` : `Nur die Hunderter ändern sich: ${plus ? `${h} + ${y} = ${h + y}` : `${h + y} − ${y} = ${h}`}. Also ${plus ? c : a}.`;
          const satz = zehner ? `${b} ${ein(y, 'ist', 'sind')} ${y} Zehner. ${ein(y, 'Er gehört', 'Sie gehören')} zu den Zehnern, nicht zu den Hundertern.` : `${b} ${ein(y, 'ist', 'sind')} ${y} Hunderter. ${ein(y, 'Er gehört', 'Sie gehören')} zu den Hundertern, nicht zu den Zehnern.`;
          return plus
            ? zahl(`Rechne im Kopf: ${a} + ${b}.`, c, '', 'Welche Stelle ändert sich: die Zehner oder die Hunderter?', warum, dienes(h, x, 0), { fallen: [[a + falsch, 'stelle', satz], [c - a === a ? -1 : Math.abs(a - b), 'operation', 'Du hast minus gerechnet. Schau auf das Zeichen.']] })
            : zahl(`Rechne im Kopf: ${c} − ${b}.`, a, '', 'Welche Stelle ändert sich: die Zehner oder die Hunderter?', warum, dienes(zf(c, 2), zf(c, 1), 0), { fallen: [[c - falsch, 'stelle', satz], [c + b, 'operation', 'Du hast plus gerechnet. Schau auf das Zeichen.']].filter(f => f[0] >= 0) });
        }
        const [h1, h2] = ohne(r, 1, 8), [x1, x2] = s === 2 ? ohne(r) : mit(r, 11), a = n3(h1, x1, 0), b = n3(h2, x2, 0), c = a + b;
        if (plus) return zahl(`Rechne im Kopf: ${a} + ${b}.`, c, '', `Zerlege ${b} in ${100 * h2} und ${10 * x2}. Fang mit den Hundertern an.`, `${a} + ${100 * h2} = ${a + 100 * h2}. Dann noch ${10 * x2} dazu: ${c}.`, sprung(a, [100 * h2, 10 * x2], true), {
          fallen: [[a + 100 * h2, 'schritt', `Das ist erst ${a} + ${100 * h2}. Der Rest von ${b} kommt noch dazu.`], ...(s === 3 ? [[c - 100, 'rechnen', `Bei den Zehnern sind es ${x1 + x2}. Das gibt einen neuen Hunderter.`]] : [[c / 10, 'stelle', 'Am Ende fehlt die Null. Es sind Hunderter und Zehner, keine Einer.']])],
          schritte: [[`Erst die Hunderter: ${a} + ${100 * h2} = ?`, a + 100 * h2], [`Jetzt noch ${10 * x2} dazu.`, c]]
        });
        return zahl(`Rechne im Kopf: ${c} − ${b}.`, a, '', `Zerlege ${b} in ${100 * h2} und ${10 * x2}. Fang mit den Hundertern an.`, `${c} − ${100 * h2} = ${c - 100 * h2}. Dann noch ${10 * x2} weg: ${a}.`, sprung(c, [-100 * h2, -10 * x2], true), {
          fallen: [[c - 100 * h2, 'schritt', `Das ist erst ${c} − ${100 * h2}. Der Rest von ${b} muss auch noch weg.`], ...(s === 3 ? [[a + 100, 'rechnen', 'Du gehst unter einen Hunderter. Dann ist es ein Hunderter weniger.'], [jeZiffer(c, b), 'rechnen', 'Bei den Zehnern reicht es nicht. Geh über den Hunderter zurück.']] : [[a / 10, 'stelle', 'Am Ende fehlt die Null. Es sind Hunderter und Zehner, keine Einer.']])],
          schritte: [[`Erst die Hunderter: ${c} − ${100 * h2} = ?`, c - 100 * h2], [`Jetzt noch ${10 * x2} weg.`, a]]
        });
      }
    ]
  });

  // Zerlegung der zweiten Zahl in Hunderter, Zehner, Einer (ohne Nullen)
  const teile = b => [100 * zf(b, 2), 10 * zf(b, 1), zf(b, 0)].filter(Boolean);
  const und = l => l.length > 1 ? `${l.slice(0, -1).join(', ')} und ${l.at(-1)}` : `${l[0]}`;
  Fertig('rechnen1000.halb', {
    merk: 'Zerlege die zweite Zahl: erst die Hunderter, dann die Zehner, dann die Einer.',
    clip: [
      ['Ben hat 345 Punkte. Im Spiel gewinnt er 230 dazu.', big('345 + 230')],
      ['Alles auf einmal ist viel. Zerlege die 230 in 200 und 30.', modell(230, 200, 30)],
      ['Erst die Hunderter dazu: 345 + 200. Wie viel ist das?', big('345 + 200 = ?'), { frage: ['545', '365'], ok: 0 }],
      ['Nur die Hunderter ändern sich: 545. Schreib das Zwischenergebnis auf.', big('345 + 200 = 545')],
      ['Jetzt die Zehner: 545 + 30 = 575.', big(['345 + 200 = 545', '545 + 30 = 575'])],
      ['Am Rechenstrich sind das zwei Sprünge: ein großer und ein kleiner.', sprung(345, [200, 30])],
      ['Minus geht genauso: erst die Hunderter weg, dann die Zehner.', big(['575 − 200 = 375', '375 − 30 = 345'])]
    ],
    zeig: [
      ['Wir rechnen 468 − 235. Zerlege die 235 in 200, 30 und 5.', modell(235, 200, 30, 5)],
      ['Erst die Hunderter weg: 468 − 200 = 268.', big('468 − 200 = 268')],
      ['Dann die Zehner weg: 268 − 30 = 238.', big(['468 − 200 = 268', '268 − 30 = 238'])],
      ['Zuletzt die Einer weg: 238 − 5 = 233.', big(['468 − 200 = 268', '268 − 30 = 238', '238 − 5 = 233'])],
      ['Also ist 468 − 235 = 233.']
    ],
    anders: [
      ['Leg die erste Zahl mit Material: 345 sind 3 Hunderter, 4 Zehner, 5 Einer.', dienes(3, 4, 5)],
      ['Leg 230 dazu und schieb Gleiches zusammen: 5 Hunderter, 7 Zehner, 5 Einer.', dienes(5, 7, 5)],
      ['Du rechnest jede Sorte für sich. Das Ergebnis ist dasselbe: 575.', big(['300 + 200 = 500', '40 + 30 = 70', '5 + 0 = 5'])]
    ],
    gen: [
      (s, r) => {
        let a, b;
        if (s === 1) { const [h1, h2] = ohne(r), [z1, z2] = ohne(r); a = n3(h1, z1, z(r, 1, 9)); b = n3(h2, z2, 0); } else if (s === 2) [a, b] = plusOhne(r, 1); else [a, b] = plusMit(r, aus(r, [1, 3]));
        const t = teile(b), zw = t.map((_, i) => a + t.slice(0, i + 1).reduce((x, y) => x + y, 0)), c = a + b;
        return zahl(`Rechne in Schritten: ${a} + ${b}.`, c, '', `Zerlege ${b} in ${und(t)}. Fang mit den Hundertern an.`, t.map((p, i) => `${i ? zw[i - 1] : a} + ${p} = ${zw[i]}`).join(', ') + '.', sprung(a, t, true), {
          fallen: [[zw[0], 'schritt', `Das ist erst ${a} + ${t[0]}. Der Rest von ${b} fehlt noch.`], [ohneUe(a, b), 'rechnen', 'Über den Zehner oder Hunderter hinweg wird die nächste Stelle um 1 größer.'], [a + t[0] / 10 + (b - t[0]), 'stelle', `Die ${zf(b, 2)} in ${b} steht für ${t[0]}.`]],
          schritte: t.map((p, i) => [`${i ? zw[i - 1] : a} + ${p} = ?`, zw[i]])
        });
      },
      (s, r) => {
        let a, b;
        if (s === 1) { const [h1, h2] = unter(r), [z1, z2] = unter(r); a = n3(h1, z1, z(r, 1, 9)); b = n3(h2, z2, 0); } else if (s === 2) [a, b] = minusOhne(r, 1); else [a, b] = minusMit(r, z(r, 1, 2));
        const t = teile(b), zw = t.map((_, i) => a - t.slice(0, i + 1).reduce((x, y) => x + y, 0)), c = a - b;
        return zahl(`Rechne in Schritten: ${a} − ${b}.`, c, '', `Zerlege ${b} in ${und(t)}. Nimm zuerst die Hunderter weg.`, t.map((p, i) => `${i ? zw[i - 1] : a} − ${p} = ${zw[i]}`).join(', ') + '.', sprung(a, t.map(p => -p), true), {
          fallen: [[zw[0], 'schritt', `Das ist erst ${a} − ${t[0]}. Der Rest von ${b} muss noch weg.`], [jeZiffer(a, b), 'rechnen', 'Reicht es in einer Stelle nicht, geh über den Zehner oder Hunderter zurück.'], [a + b, 'operation', 'Du hast plus gerechnet. Schau auf das Zeichen.']],
          schritte: t.map((p, i) => [`${i ? zw[i - 1] : a} − ${p} = ?`, zw[i]])
        });
      },
      // Das Zwischenergebnis steht schon da
      (s, r) => {
        const name = aus(r, KINDER), plus = s === 1 || (s === 3 && r() < .5); let a, b;
        if (s === 1) { const [h1, h2] = ohne(r), [z1, z2] = ohne(r); a = n3(h1, z1, z(r, 1, 9)); b = n3(h2, z2, 0); } else if (s === 2) { const [h1, h2] = unter(r), [z1, z2] = unter(r); a = n3(h1, z1, z(r, 1, 9)); b = n3(h2, z2, 0); } else [a, b] = plus ? plusMit(r, 1) : minusMit(r, 1);
        const p = 100 * zf(b, 2), rest = b - p, zw = plus ? a + p : a - p, c = plus ? a + b : a - b, op = plus ? '+' : '−';
        return zahl(`${name} rechnet ${a} ${op} ${b} in Schritten und hat schon ${a} ${op} ${p} = ${zw}. Was kommt am Ende heraus?`, c, '', `Von ${b} sind ${p} schon verrechnet. Was fehlt noch?`, `Von ${b} fehlen noch ${rest}: ${zw} ${op} ${rest} = ${c}.`, { k: 'sprung', von: a, spruenge: plus ? [p, rest] : [-p, -rest], frage: true, bogen: [`${op} ${p}`, `${op} ?`] }, {
          fallen: [[plus ? zw + b : zw - b, 'rechnen', `Die ${p} sind schon verrechnet. Es fehlt nur noch der Rest von ${b}.`], ...(s < 3 ? [[plus ? zw + rest / 10 : zw - rest / 10, 'stelle', `Die ${zf(b, 1)} in ${b} steht für ${rest}.`]] : [[plus ? ohneUe(a, b) : c + 10, 'rechnen', plus ? 'Bei den Einern geht es über den Zehner. Ein Zehner kommt dazu.' : 'Bei den Einern geht es unter den Zehner. Ein Zehner geht weg.']])].filter(f => f[0] >= 0),
          schritte: [[`Wie viel von ${b} fehlt noch, wenn ${p} schon verrechnet sind?`, rest], [`${zw} ${op} ${rest} = ?`, c]]
        });
      }
    ]
  });

  const rund100 = n => Math.round(n / 100) * 100;
  /** Zahl in der Nähe eines Hunderters, nie genau in der Mitte */
  const nahe = (r, hunderter, weit) => hunderter + (r() < .5 ? -1 : 1) * z(r, 4, weit);
  const PREISE = [['das Rad', 'der Helm'], ['das Zelt', 'der Schlafsack'], ['die Gitarre', 'der Koffer'], ['der Roller', 'die Schoner'], ['das Teleskop', 'das Stativ']];
  Fertig('rechnen1000.ueberschlag', {
    merk: 'Überschlag: Runde die Zahlen und rechne im Kopf. So weißt du, was ungefähr herauskommt.',
    clip: [
      ['Ida hat 800 €. Reicht das für Rad und Anhänger?', tab(['', 'Preis'], ['Rad', '389 €'], ['Anhänger', '298 €'])],
      ['Genau rechnen dauert. Oft reicht: Wie viel ist es ungefähr?', big('389 + 298')],
      ['Runde den Preis vom Rad: 389 liegt nah an 400.', lage(389)],
      ['Und der Anhänger für 298 €? Welcher Hunderter ist am nächsten?', lage(298), { frage: ['200', '300'], ok: 1 }],
      ['Jetzt im Kopf: 400 + 300 = 700. Das ist der Überschlag.', big(['389 + 298', '≈ 400 + 300 = 700'])],
      ['Die zwei Wellen heißen ungefähr. 700 € sind weniger als 800 €. Es reicht.', big('389 + 298 ≈ 700')],
      ['Der Überschlag zeigt dir auch, ob ein Ergebnis stimmen kann.', big(['389 + 298 = 487 ?', 'Überschlag: 700'])]
    ],
    zeig: [
      ['Wir überschlagen 612 − 287. Zuerst runden wir beide Zahlen auf Hunderter.', big('612 − 287')],
      ['612 liegt nah an 600. Die Zehnerziffer 1 ist kleiner als 5, also runter.', lage(612)],
      ['287 liegt nah an 300. Die Zehnerziffer 8 ist größer als 5, also hoch.', lage(287)],
      ['Jetzt im Kopf: 600 − 300 = 300. Das Ergebnis liegt in der Nähe von 300.', big(['612 − 287', '≈ 600 − 300 = 300'])],
      ['Genau gerechnet sind es 325. Der Überschlag passt gut dazu.']
    ],
    anders: [
      ['Noah rechnet 412 + 389 = 701. Kann das stimmen? Prüf es mit runden Zahlen.', big('412 + 389 = 701 ?')],
      ['412 ist ungefähr 400, 389 auch. Zusammen ungefähr 800. Die 701 ist zu weit weg.', big(['400 + 400 = 800', '701 ?'])],
      ['Noah rechnet neu und bekommt 801. Das passt zum Überschlag.', big(['412 + 389 = 801', '≈ 800'])]
    ],
    gen: [
      (s, r) => {
        if (s === 3) { // auf Zehner runden
          let a, b; do { a = 10 * z(r, 3, 9) + aus(r, [1, 2, 3, 4, 6, 7, 8, 9]); b = 10 * z(r, 2, 8) + aus(r, [1, 2, 3, 4, 6, 7, 8, 9]); } while (a <= b + 10);
          const plus = r() < .5, ra = Math.round(a / 10) * 10, rb = Math.round(b / 10) * 10, c = plus ? ra + rb : ra - rb, op = plus ? '+' : '−', ab = Math.floor(a / 10) * 10 + (plus ? 1 : -1) * Math.floor(b / 10) * 10;
          return zahl(`Überschlage ${a} ${op} ${b}. Runde dazu beide Zahlen auf Zehner.`, c, '', 'Schau auf die Einer: bis 4 runter, ab 5 hoch. Dann rechne mit den Zehnerzahlen.', `${a} ≈ ${ra} und ${b} ≈ ${rb}. Überschlag: ${ra} ${op} ${rb} = ${c}.`, big([`${a} ${op} ${b}`, `≈ ? ${op} ?`]), {
            fallen: [[plus ? a + b : a - b, 'begriff', 'Das ist genau gerechnet. Beim Überschlag rundest du zuerst und rechnest dann im Kopf.'], [ab, 'regel', 'Du hast nur die Einer weggelassen. Ab 5 Einern geht es zum nächsten Zehner hoch.'], [rund100(a) + (plus ? 1 : -1) * rund100(b), 'stelle', 'Du hast auf Hunderter gerundet. Hier sollst du auf Zehner runden.']].filter(f => f[0] >= 0),
            schritte: [[`Runde ${a} auf Zehner.`, ra], [`Runde ${b} auf Zehner.`, rb], [`Rechne ${ra} ${op} ${rb}.`, c]]
          });
        }
        const plus = r() < .5, weit = s === 1 ? 28 : 46; let ha, hb; do { ha = z(r, 2, 8); hb = z(r, 1, 6); } while (plus ? ha + hb > 9 : ha <= hb);
        const a = nahe(r, 100 * ha, weit), b = nahe(r, 100 * hb, weit), ra = 100 * ha, rb = 100 * hb, c = plus ? ra + rb : ra - rb, op = plus ? '+' : '−', runter = Math.floor(a / 100) * 100 + (plus ? 1 : -1) * Math.floor(b / 100) * 100;
        return zahl(`Überschlage ${a} ${op} ${b}. Runde dazu beide Zahlen auf Hunderter.`, c, '', 'Welcher Hunderter liegt am nächsten? Rechne dann mit den runden Zahlen.', `${a} ≈ ${ra} und ${b} ≈ ${rb}. Überschlag: ${ra} ${op} ${rb} = ${c}.`, big([`${a} ${op} ${b}`, `≈ ? ${op} ?`]), {
          fallen: [[plus ? a + b : a - b, 'begriff', 'Das ist genau gerechnet. Beim Überschlag rundest du zuerst und rechnest dann im Kopf.'], [runter, 'regel', 'Du hast nur die Hunderterziffern genommen. Ab 5 Zehnern geht es zum nächsten Hunderter hoch.']].filter(f => f[0] >= 0),
          schritte: [[`Runde ${a} auf Hunderter.`, ra], [`Runde ${b} auf Hunderter.`, rb], [`Rechne ${ra} ${op} ${rb}.`, c]]
        });
      },
      // Kann das Ergebnis stimmen?
      (s, r) => {
        const name = aus(r, KINDER), plus = s === 1 || r() < .5, weit = s === 1 ? 25 : 45, op = plus ? '+' : '−'; let ha, hb, a, b, genau, ue;
        // Das richtige Ergebnis liegt höchstens 60 neben dem Überschlag, ein falsches mindestens 200. So ist die Antwort eindeutig.
        do { do { ha = z(r, 3, 8); hb = z(r, 1, 5); } while (plus ? ha + hb > 9 : ha - hb < 2); a = nahe(r, 100 * ha, weit); b = nahe(r, 100 * hb, weit); genau = plus ? a + b : a - b; ue = plus ? 100 * (ha + hb) : 100 * (ha - hb); } while (Math.abs(genau - ue) > 60);
        const weg = [-300, -200, 200, 300].filter(d => genau + d > 20 && genau + d <= 1000 && Math.abs(genau + d - ue) >= 200), knapp = weg.filter(d => Math.abs(d) === 200);
        const stimmt = r() < .4, x = stimmt ? genau : genau + aus(r, s === 3 && knapp.length ? knapp : weg), JA = 'Das kann stimmen.', NEIN = 'Das kann nicht stimmen.';
        return wahl(r, `${name} rechnet ${a} ${op} ${b} = ${x}. Prüfe mit einem Überschlag.`, stimmt ? JA : NEIN, [stimmt ? [NEIN, 'rechnen', `Der Überschlag ergibt ${ue}. ${x} liegt ganz in der Nähe.`] : [JA, 'schritt', `Der Überschlag ergibt ${ue}. Davon ist ${x} weit entfernt.`]], 'Runde beide Zahlen auf Hunderter und rechne im Kopf. Liegt das Ergebnis in der Nähe?', `Überschlag: ${100 * ha} ${op} ${100 * hb} = ${ue}. ${stimmt ? `${x} liegt nah dabei.` : `${x} ist zu weit weg. Richtig ist ${genau}.`}`, big([`${a} ${op} ${b} = ${x} ?`, `≈ ? ${op} ?`]));
      },
      // Reicht das Geld?
      (s, r) => {
        const name = aus(r, KINDER), [d1, d2] = aus(r, PREISE); let ha, hb; do { ha = z(r, 2, 6); hb = z(r, 1, 4); } while (ha + hb > 8);
        if (hb > ha) [ha, hb] = [hb, ha]; // das Erste ist das Teurere (Roller vor Schonern)
        const a = nahe(r, 100 * ha, s === 1 ? 25 : 45), b = nahe(r, 100 * hb, s === 1 ? 25 : 45), ue = 100 * (ha + hb), bild = tab(['', 'Preis'], [d1.split(' ')[1], `${a} €`], [d2.split(' ')[1], `${b} €`]);
        if (s === 3) return zahl(`${d1[0].toUpperCase() + d1.slice(1)} kostet ${a} €, ${d2} ${b} €. Wie viel Euro sind das ungefähr zusammen? Runde auf Hunderter.`, ue, '€', 'Runde beide Preise auf Hunderter. Rechne dann im Kopf.', `${a} € ≈ ${100 * ha} € und ${b} € ≈ ${100 * hb} €. Zusammen ungefähr ${ue} €.`, bild, {
          fallen: [[a + b, 'begriff', 'Das ist der genaue Preis. Gefragt ist der Überschlag mit runden Zahlen.'], [Math.floor(a / 100) * 100 + Math.floor(b / 100) * 100, 'regel', 'Du hast nur die Hunderterziffern genommen. Ab 5 Zehnern geht es hoch.']],
          schritte: [[`Runde ${a} € auf Hunderter.`, 100 * ha], [`Runde ${b} € auf Hunderter.`, 100 * hb], [`Rechne ${100 * ha} + ${100 * hb}.`, ue]]
        });
        const reicht = r() < .5, geld = ue + (reicht ? 100 : -100), JA = 'Ja, es reicht.', NEIN = 'Nein, es reicht nicht.';
        return wahl(r, `${name} hat ${geld} €. ${d1[0].toUpperCase() + d1.slice(1)} kostet ${a} €, ${d2} ${b} €. Reicht das Geld? Überschlage.`, reicht ? JA : NEIN, [reicht ? [NEIN, 'rechnen', `Überschlag: ${100 * ha} € + ${100 * hb} € = ${ue} €. Das ist weniger als ${geld} €.`] : [JA, 'rechnen', `Überschlag: ${100 * ha} € + ${100 * hb} € = ${ue} €. Das ist mehr als ${geld} €.`]], 'Runde beide Preise auf Hunderter. Vergleiche die Summe mit dem Geld.', `${a} € ≈ ${100 * ha} €, ${b} € ≈ ${100 * hb} €. Zusammen ungefähr ${ue} €. ${reicht ? `Das ist weniger als ${geld} €.` : `Das ist mehr als ${geld} €.`}`, bild);
      }
    ]
  });

  Fertig('rechnen1000.plus', {
    merk: 'Schreib Einer unter Einer, Zehner unter Zehner. Fang beim Addieren bei den Einern an.',
    clip: [
      ['Lena hat 243 Perlen. Ali schenkt ihr 325 dazu.', big('243 + 325')],
      ['Mit Material: 243 sind 2 Hunderter, 4 Zehner und 3 Einer.', dienes(2, 4, 3)],
      ['Dazu kommen 3 Hunderter, 2 Zehner, 5 Einer. Leg Gleiches zu Gleichem.', dienes(5, 6, 8)],
      ['Darum schreibst du Einer unter Einer, Zehner unter Zehner.', plusBild(243, 325)],
      ['Fang bei den Einern an: 3 + 5. Was schreibst du darunter?', plusBild(243, 325, 0, { mark: 0 }), { frage: ['8', '5'], ok: 0 }],
      ['Dann die Zehner: 4 + 2 = 6. Dann die Hunderter: 2 + 3 = 5.', plusBild(243, 325, 3)],
      ['Unten steht die Summe: 568. Du hast schriftlich addiert.', plusBild(243, 325, 3)]
    ],
    zeig: [
      ['Wir addieren 416 + 52. Die 52 hat keine Hunderter.', big('416 + 52')],
      ['Schreib Einer unter Einer: Die 2 steht unter der 6, die 5 unter der 1.', plusBild(416, 52)],
      ['Einer: 6 + 2 = 8. Schreib die 8 unter die Einer.', plusBild(416, 52, 1, { mark: 0 })],
      ['Zehner: 1 + 5 = 6. Hunderter: Nur die 4 ist da, sie bleibt.', plusBild(416, 52, 3)],
      ['Die Summe ist 468.']
    ],
    anders: [
      ['Denk an Geld. 243 €: 2 Hunderter, 4 Zehner, 3 Münzen. Dazu kommen 325 €.', tab(['', '100 €', '10 €', '1 €'], ['', '2', '4', '3'], ['+', '3', '2', '5'])],
      ['Sortiere: Hunderter zu Hundertern, Zehner zu Zehnern, Münzen zu Münzen.', tab(['', '100 €', '10 €', '1 €'], ['', '2', '4', '3'], ['+', '3', '2', '5'], ['=', '5', '6', '8'])],
      ['Genau das machst du beim schriftlichen Addieren: jede Sorte für sich.', plusBild(243, 325, 3)]
    ],
    gen: [
      (s, r) => {
        const [a, b] = plusOhne(r, s), c = a + b;
        return zahl(`Rechne schriftlich: ${a} + ${b}.`, c, '', 'Einer stehen unter Einern. Fang rechts bei den Einern an.', plusWarum(a, b), plusBild(a, b), {
          fallen: [...(b < 100 ? [[a + 10 * b, 'stelle', `Die ${b} ist verrutscht. Ihre Einer gehören unter die Einer von ${a}.`], [c % 100, 'schritt', zf(a, 2) === 1 ? 'Der Hunderter fehlt. Unten steht dort nichts, also bleibt er.' : 'Die Hunderter fehlen. Unten steht dort nichts, also bleiben sie.']] : []), [Math.abs(a - b), 'operation', 'Du hast minus gerechnet. Hier steht ein Plus.']].filter(f => f[0] > 0),
          schritte: plusSchritte(a, b)
        });
      },
      // Stehen die Zahlen richtig untereinander?
      (s, r) => {
        const name = aus(r, KINDER), a = n3(z(r, 1, 8), z(r, 1, 5), z(r, 1, 5)), b = s === 1 ? z(r, 1, 4) : n3(0, z(r, 1, 4), z(r, 1, 4));
        if (s === 3) return zahl(`${name} rechnet ${a} + ${b}. Schreib die Zahlen richtig untereinander. Wie heißt die Summe?`, a + b, '', `Die ${b} hat keine Hunderter. Wo stehen ihre Einer?`, plusWarum(a, b), big(`${a} + ${b}`), {
          fallen: [[a + 10 * b, 'stelle', `Die ${b} ist verrutscht. Du hast ${a} + ${10 * b} gerechnet.`], [(a + b) % 100, 'schritt', zf(a, 2) === 1 ? `Der Hunderter fehlt. Bei der ${b} steht dort nichts, also bleibt er.` : `Die Hunderter fehlen. Bei der ${b} steht dort nichts, also bleiben sie.`]],
          schritte: plusSchritte(a, b)
        });
        const gut = r() < .4, zeile = gut ? '+' + pad(b, 4) : ('+ ' + b).padEnd(5), JA = 'Ja, so stimmt es.', RE = `Nein, die ${b} muss nach rechts.`, LI = `Nein, die ${b} muss nach links.`, e = b % 10;
        return wahl(r, `${name} will ${a} + ${b} rechnen. Stehen die Zahlen richtig untereinander?`, gut ? JA : RE, gut
          ? [[RE, 'stelle', 'Die Einer stehen schon untereinander. Weiter rechts ist kein Platz mehr.'], [LI, 'stelle', `Dann stünde die ${e} nicht mehr unter den Einern. Einer gehören unter Einer.`]]
          : [[JA, 'stelle', `Die ${e} steht für die Einer. Sie steht hier aber nicht unter den Einern von ${a}.`], [LI, 'stelle', `Dann wäre die ${e} noch weiter weg von den Einern. Einer gehören unter Einer.`]],
        'Such die Einer der beiden Zahlen. Stehen sie genau untereinander?', gut ? `Die Einer ${a % 10} und ${e} stehen untereinander. So stimmt es.` : `Die ${e} steht für die Einer. Sie gehört ganz nach rechts unter die ${a % 10} von ${a}. Also muss die ${b} nach rechts.`, { k: 'kaestchen', rows: [pad(a), zeile, '     '], strich: [1] });
      },
      // Welche Ziffer fehlt?
      (s, r) => {
        const [a, b] = plusOhne(r, 1), c = a + b, i = z(r, 0, 2), x = zf(a, i), y = zf(b, i), zeile = s === 1 ? 2 : s === 2 ? 1 : 0, bild = plusBild(a, b, 3), n = STELLE[i];
        bild.rows = bild.rows.map((t, j) => j === zeile ? t.slice(0, 4 - i) + '?' + t.slice(5 - i) : t);
        if (s === 1) return zahl('Welche Ziffer gehört an die Stelle vom Fragezeichen?', x + y, '', `Schau nur auf die ${n}: ${x} + ${y}.`, `${n}: ${x} + ${y} = ${x + y}. Es fehlt die ${x + y}.`, bild, { fallen: [[Math.abs(x - y), 'operation', 'Du hast minus gerechnet. Hier wird addiert.'], [zf(c, (i + 1) % 3), 'ablesen', `Das ist die Ziffer einer anderen Stelle. Gefragt sind die ${n}.`]] });
        const fehlt = s === 2 ? y : x, da = s === 2 ? x : y;
        return zahl('Welche Ziffer gehört an die Stelle vom Fragezeichen?', fehlt, '', `Schau nur auf die ${n}: ${s === 2 ? `${da} + ▢` : `▢ + ${da}`} = ${x + y}.`, `${n}: ${x} + ${y} = ${x + y}. Es fehlt die ${fehlt}.`, bild, { fallen: [[x + y + da, 'operation', `Du hast ${x + y} + ${da} gerechnet. Gefragt ist: ${da} und wie viel sind ${x + y}?`], [x + y, 'ablesen', `${x + y} steht schon unten. Gesucht ist die Ziffer, die mit ${da} zusammen ${x + y} ergibt.`]] });
      }
    ]
  });

  Fertig('rechnen1000.uebertrag', {
    merk: 'Ab 10 tauschst du: 10 Einer werden 1 Zehner. Dieser Übertrag wandert eine Stelle nach links.',
    clip: [
      ['Emil hat 347 Karten, Sara 285. Wie viele zusammen?', big('347 + 285')],
      ['Einer: 7 + 5 = 12. Zu viele für eine Stelle.', dienes(0, 0, 12)],
      ['Tausche 10 Einer in einen Zehner. 2 Einer bleiben.', { k: 'dienes', h: 0, z: 1, e: 2 }],
      ['Schreib die 2 hin und die 1 klein zu den Zehnern: der Übertrag.', plusBild(347, 285, 1)],
      ['Zehner: 4 + 8 und der Übertrag 1. Wie viele sind das?', plusBild(347, 285, 1, { mark: 1 }), { frage: ['13', '12'], ok: 0 }],
      ['13 Zehner sind 1 Hunderter und 3 Zehner. Schreib 3, Übertrag 1.', plusBild(347, 285, 2)],
      ['Hunderter: 3 + 2 + 1 = 6. Summe: 632.', plusBild(347, 285, 3)],
      ['Der Übertrag wandert nach links. Darum fängst du rechts an.', plusBild(347, 285, 3)]
    ],
    zeig: [
      ['Wir rechnen 458 + 236. Fang rechts an, denn der Übertrag wandert nach links.', plusBild(458, 236)],
      ['Einer: 8 + 6 = 14. Schreib 4. Die 1 ist ein Zehner: Das ist der Übertrag.', plusBild(458, 236, 1)],
      ['Zehner: 5 + 3 + 1 = 9. Der Übertrag zählt mit.', plusBild(458, 236, 2)],
      ['Hunderter: 4 + 2 = 6. Die Summe ist 694.', plusBild(458, 236, 3)],
      ['Überschlag zur Kontrolle: 500 + 200 = 700. Das passt.']
    ],
    anders: [
      ['Rechne in der Stellentafel erst jede Stelle für sich, ohne zu tauschen.', tab(['', 'H', 'Z', 'E'], ['', '3', '4', '7'], ['+', '2', '8', '5'], ['=', '5', '12', '12'])],
      ['12 Einer sind 1 Zehner und 2 Einer. Jetzt sind es 13 Zehner.', tab(['', 'H', 'Z', 'E'], ['', '5', '12', '12'], ['=', '5', '13', '2'])],
      ['13 Zehner sind 1 Hunderter und 3 Zehner. Jetzt sind es 6 Hunderter: 632.', tab(['', 'H', 'Z', 'E'], ['', '5', '13', '2'], ['=', '6', '3', '2'])]
    ],
    gen: [
      (s, r) => {
        const [a, b] = plusMit(r, s), w = plusWeg(a, b), voll = w.find(e => e.s > 9).s;
        return zahl(`Rechne schriftlich: ${a} + ${b}.`, a + b, '', 'Sind es 10 oder mehr? Dann schreib nur die Einerziffer hin. Die 1 wandert nach links.', plusWarum(a, b), plusBild(a, b, 0, { ue: true }), {
          fallen: [[ohneUe(a, b), 'rechnen', 'Hier fehlt ein Übertrag. Ab 10 wandert eine 1 zur nächsten Stelle nach links.'], [angehaengt(a, b), 'stelle', `Unter jede Stelle passt nur eine Ziffer. Von ${voll} schreibst du ${voll % 10} hin, die 1 wandert weiter.`], [a - b, 'operation', 'Du hast minus gerechnet. Hier steht ein Plus.']].filter(f => f[0] >= 0),
          schritte: plusSchritte(a, b)
        });
      },
      // Fehler finden
      (s, r) => {
        const name = aus(r, KINDER), [a, b] = plusMit(r, s), c = a + b, w = plusWeg(a, b), i = aus(r, [0, 1].filter(k => w[k].s > 9)), art = aus(r, s === 1 && c < 900 ? ['vergessen', 'vergessen', 'richtig', 'zuviel'] : ['vergessen', 'vergessen', 'richtig']);
        const x = art === 'richtig' ? c : art === 'vergessen' ? c - 10 ** (i + 1) /* genau ein Übertrag fehlt: der von der Stelle i */ : c + 100, OK = 'Die Rechnung stimmt.', VER = 'Ein Übertrag wurde vergessen.', ZU = 'Ein Übertrag ist zu viel.';
        const warum = art === 'richtig' ? `Gerechnet mit Übertrag kommt ${c} heraus. Die Rechnung stimmt.` : art === 'vergessen' ? `Bei den ${STELLE[i]}n sind es ${w[i].s}. Die 1 muss zur nächsten Stelle. Richtig ist ${c}.` : `Nur bei den Einern gibt es einen Übertrag. Bei den Hundertern kommt keiner dazu. Richtig ist ${c}.`;
        const falsch = art === 'richtig' ? [[VER, 'rechnen', 'Rechne selbst nach. Schreib dabei jeden Übertrag auf.'], [ZU, 'rechnen', 'Rechne selbst nach. Schreib dabei jeden Übertrag auf.']] : art === 'vergessen' ? [[OK, 'rechnen', `Bei den ${STELLE[i]}n sind es ${w[i].s}. Wo ist die 1 geblieben?`], [ZU, 'rechnen', 'Das Ergebnis ist zu klein, nicht zu groß. Rechne selbst nach.']] : [[OK, 'rechnen', `Bei den Hundertern ist ${w[2].x} + ${w[2].y} = ${w[2].x + w[2].y}. Dort kommt kein Übertrag an.`], [VER, 'rechnen', 'Das Ergebnis ist zu groß, nicht zu klein. Rechne selbst nach.']];
        return wahl(r, `${name} rechnet ${a} + ${b} = ${x}. Prüfe nach. Was stimmt?`, art === 'richtig' ? OK : art === 'vergessen' ? VER : ZU, falsch, 'Rechne selbst nach, Stelle für Stelle. Wo sind es 10 oder mehr?', warum, { k: 'kaestchen', rows: [pad(a), '+' + pad(b, 4), pad(x)], strich: [1] });
      },
      // Material, bei dem noch nicht getauscht wurde
      (s, r) => {
        const h = z(r, 1, 7), zz = s === 1 ? z(r, 0, 8) : s === 2 ? z(r, 10, 15) : z(r, 9, 14), e = s === 2 ? z(r, 0, 9) : z(r, 10, 18), c = n3(h, zz, e), z2 = zz + (e > 9 ? 1 : 0);
        const warum = [e > 9 ? `${e} Einer sind 1 Zehner und ${e - 10} Einer.` : '', z2 > 9 ? `${z2} Zehner sind 1 Hunderter und ${z2 - 10} Zehner.` : '', `Die Zahl heißt ${c}.`].filter(Boolean).join(' ');
        return zahl('Hier wurde noch nicht getauscht. Welche Zahl liegt da?', c, '', s === 2 ? '10 Zehner sind 1 Hunderter. Tausche zuerst.' : '10 Einer sind 1 Zehner. Tausche zuerst.', warum, dienes(h, zz, e), {
          fallen: [[+`${h}${zz}${e}`, 'stelle', 'Du hast die Anzahlen hintereinander geschrieben. Tausche erst 10 Kleine gegen 1 Großes.'], [n3(h, zz % 10, e % 10), 'rechnen', 'Beim Tauschen entsteht etwas Neues: ein Zehner oder ein Hunderter. Der fehlt noch.'], [n3(h, z2 % 10, e % 10), 'rechnen', 'Aus 10 Zehnern wird 1 Hunderter. Der fehlt noch.']],
          schritte: [...(e > 9 ? [['Wie viele Einer bleiben nach dem Tauschen einzeln?', e - 10], ['Wie viele Zehner sind es dann?', z2]] : []), ['Welche Zahl ist es?', c]]
        });
      }
    ]
  });

  Fertig('rechnen1000.minus', {
    merk: 'Die größere Zahl steht oben. Rechne in jeder Stelle oben minus unten. Fang bei den Einern an.',
    clip: [
      ['Noah hat 568 Sticker. 325 verschenkt er.', big('568 − 325')],
      ['Leg 568 mit Material: 5 Hunderter, 6 Zehner, 8 Einer.', dienes(5, 6, 8)],
      ['Nimm 3 Hunderter, 2 Zehner und 5 Einer weg. Das bleibt übrig.', dienes(2, 4, 3)],
      ['So schreibst du es auf: Die größere Zahl steht oben.', minusBild(568, 325)],
      ['Einer: 8 − 5. Was schreibst du unter die Einer?', minusBild(568, 325, 0, { mark: 0 }), { frage: ['3', '13'], ok: 0 }],
      ['Zehner: 6 − 2 = 4. Hunderter: 5 − 3 = 2.', minusBild(568, 325, 3)],
      ['Es bleiben 243. Das Ergebnis heißt Differenz. Du hast subtrahiert.', minusBild(568, 325, 3)]
    ],
    zeig: [
      ['Wir subtrahieren 679 − 54. Einer unter Einer, Zehner unter Zehner.', minusBild(679, 54)],
      ['Einer: 9 − 4 = 5.', minusBild(679, 54, 1, { mark: 0 })],
      ['Zehner: 7 − 5 = 2.', minusBild(679, 54, 2, { mark: 1 })],
      ['Hunderter: Unten steht nichts. Die 6 bleibt. Die Differenz ist 625.', minusBild(679, 54, 3)]
    ],
    anders: [
      ['Denk an Geld. Du hast 568 €: 5 Hunderter, 6 Zehner und 8 Münzen.', tab(['', '100 €', '10 €', '1 €'], ['hast du', '5', '6', '8'])],
      ['Du bezahlst 325 €. Du gibst 3 Hunderter, 2 Zehner und 5 Münzen ab.', tab(['', '100 €', '10 €', '1 €'], ['hast du', '5', '6', '8'], ['gibst ab', '3', '2', '5'])],
      ['Übrig sind 2 Hunderter, 4 Zehner und 3 Münzen. Das sind 243 €.', tab(['', '100 €', '10 €', '1 €'], ['hast du', '5', '6', '8'], ['gibst ab', '3', '2', '5'], ['bleibt', '2', '4', '3'])]
    ],
    gen: [
      (s, r) => {
        const [a, b] = minusOhne(r, s), d = a - b;
        return zahl(`Rechne schriftlich: ${a} − ${b}.`, d, '', 'Rechne in jeder Stelle oben minus unten. Fang bei den Einern an.', `${minusWarum(a, b)} Differenz: ${d}.`, minusBild(a, b), {
          fallen: [[a + b, 'operation', 'Du hast addiert. Hier steht ein Minus.'], ...(b < 100 ? [[a - 10 * b, 'stelle', `Die ${b} ist verrutscht. Ihre Einer gehören unter die Einer von ${a}.`], [d % 100, 'schritt', zf(a, 2) === 1 ? 'Der Hunderter bleibt stehen. Unten steht dort nichts.' : 'Die Hunderter bleiben stehen. Unten steht dort nichts.']] : []), ...(d % 10 === 0 ? [[d / 10, 'stelle', 'Bei den Einern bleibt nichts übrig. Was schreibst du dann an diese Stelle?']] : []), ...(d > 99 && zf(d, 1) === 0 ? [[10 * zf(d, 2) + zf(d, 0), 'stelle', 'Bei den Zehnern bleibt nichts übrig. Was schreibst du dann an diese Stelle?']] : [])].filter(f => f[0] >= 0),
          schritte: minusSchritte(a, b)
        });
      },
      // Welche Ziffer fehlt?
      (s, r) => {
        const [a, b] = minusOhne(r, 1), i = z(r, 0, 2), x = zf(a, i), y = zf(b, i), d = x - y, zeile = s === 1 ? 2 : s === 2 ? 1 : 0, bild = minusBild(a, b, 3), n = STELLE[i];
        bild.rows = bild.rows.map((t, j) => j === zeile ? t.slice(0, 4 - i) + '?' + t.slice(5 - i) : t);
        if (s === 1) return zahl('Welche Ziffer gehört an die Stelle vom Fragezeichen?', d, '', `Schau nur auf die ${n}: ${x} − ${y}.`, `${n}: ${x} − ${y} = ${d}. Es fehlt die ${d}.`, bild, { fallen: [[x + y, 'operation', 'Du hast plus gerechnet. Hier wird subtrahiert.'], [zf(a - b, (i + 1) % 3), 'ablesen', `Das ist die Ziffer einer anderen Stelle. Gefragt sind die ${n}.`]] });
        if (s === 2) return zahl('Welche Ziffer gehört an die Stelle vom Fragezeichen?', y, '', `Schau nur auf die ${n}: ${x} − ▢ = ${d}.`, `${n}: ${x} − ${y} = ${d}. Es fehlt die ${y}.`, bild, { fallen: [[x + d, 'operation', `Du hast ${x} + ${d} gerechnet. Gefragt ist: Was geht von ${x} weg, damit ${d} bleibt?`], [d, 'ablesen', `${d} steht schon unten. Gesucht ist, was von ${x} weggeht.`]] });
        return zahl('Welche Ziffer gehört an die Stelle vom Fragezeichen?', x, '', `Schau nur auf die ${n}: ▢ − ${y} = ${d}. Rechne rückwärts.`, `${n}: ${x} − ${y} = ${d}. Rückwärts: ${d} + ${y} = ${x}. Es fehlt die ${x}.`, bild, { fallen: [[Math.abs(d - y), 'operation', `Oben steht die größere Ziffer. Rechne rückwärts: ${d} + ${y}.`], [d, 'ablesen', `${d} steht schon unten. Gesucht ist die Ziffer, von der ${y} weggeht.`]] });
      },
      // In welcher Stelle steckt der Fehler?
      (s, r) => {
        const name = aus(r, KINDER), [a, b] = minusOhne(r, 1), d = a - b, i = z(r, 0, 2), x = zf(a, i), y = zf(b, i), gut = x - y;
        const kandidaten = (s === 1 ? [x + y] : s === 2 ? [gut + 1, gut - 1] : [y, x, gut + 2]).filter(v => v >= (i === 2 ? 1 : 0) && v <= 9 && v !== gut), bad = kandidaten.length ? aus(r, kandidaten) : gut + 1, falsch = d + (bad - gut) * 10 ** i, WO = ['Bei den Einern', 'Bei den Zehnern', 'Bei den Hundertern'];
        return wahl(r, `${name} hat sich an einer Stelle verrechnet. Wo steckt der Fehler?`, WO[i], [0, 1, 2].filter(k => k !== i).map(k => [WO[k], 'rechnen', `${WO[k]} stimmt es: ${zf(a, k)} − ${zf(b, k)} = ${zf(a, k) - zf(b, k)}.`]), 'Rechne jede Stelle nach: oben minus unten.', `${WO[i]} ist ${x} − ${y} = ${gut}, nicht ${bad}. Richtig ist ${d}.`, { k: 'kaestchen', rows: [pad(a), '−' + pad(b, 4), pad(falsch)], strich: [1] });
      }
    ]
  });

  Fertig('rechnen1000.minusue', {
    merk: 'Reicht es oben nicht, hol 10 von der Stelle links. Dort ist dann 1 weniger.',
    clip: [
      ['Ben hat 352 Murmeln. 137 gibt er ab.', big('352 − 137')],
      ['Einer: 2 − 7 geht nicht. Oben sind zu wenige Einer.', minusBild(352, 137, 0, { mark: 0 })],
      ['Mit Material: 5 Zehner, 2 Einer. Woher nimmst du mehr Einer?', dienes(3, 5, 2), { frage: ['von den Zehnern', 'von unten'], ok: 0 }],
      ['Tausche einen Zehner in 10 Einer: 4 Zehner, 12 Einer. Es sind immer noch 352.', dienes(3, 4, 12)],
      ['Jetzt geht es: 12 − 7 = 5. Die kleine 4 zeigt: Es sind noch 4 Zehner.', minusBild(352, 137, 1)],
      ['Zehner: 4 − 3 = 1. Hunderter: 3 − 1 = 2.', minusBild(352, 137, 3)],
      ['Die Differenz ist 215. Das Tauschen heißt Entbündeln.', minusBild(352, 137, 3)]
    ],
    zeig: [
      ['Wir rechnen 523 − 187. Fang bei den Einern an.', minusBild(523, 187)],
      ['Einer: 3 − 7 geht nicht. Ich hole einen Zehner: 13 − 7 = 6.', minusBild(523, 187, 1)],
      ['Zehner: Von 2 ist noch 1 da. 1 − 8 geht nicht. Ich hole einen Hunderter: 11 − 8 = 3.', minusBild(523, 187, 2)],
      ['Hunderter: Von 5 sind noch 4 da. 4 − 1 = 3.', minusBild(523, 187, 3)],
      ['Die Differenz ist 336.']
    ],
    anders: [
      ['503 − 178: Die Zehner sind leer. In der Stellentafel tauschst du vor dem Rechnen.', tab(['', 'H', 'Z', 'E'], ['', '5', '0', '3'], ['−', '1', '7', '8'])],
      ['Tausche 1 Hunderter in 10 Zehner: 4 Hunderter, 10 Zehner, 3 Einer.', tab(['', 'H', 'Z', 'E'], ['', '4', '10', '3'], ['−', '1', '7', '8'])],
      ['Tausche einen Zehner in 10 Einer: 4 Hunderter, 9 Zehner, 13 Einer.', tab(['', 'H', 'Z', 'E'], ['', '4', '9', '13'], ['−', '1', '7', '8'])],
      ['Jetzt reicht es überall: 13 − 8 = 5, 9 − 7 = 2, 4 − 1 = 3. Im Heft stehen 4 und 9 klein oben.', minusBild(503, 178, 3)]
    ],
    gen: [
      (s, r) => {
        const [a, b] = minusMit(r, s), d = a - b, w = minusWeg(a, b), lang = `${minusWarum(a, b)} Differenz: ${d}.`;
        return zahl(`Rechne schriftlich: ${a} − ${b}.`, d, '', s === 3 ? 'Die Zehner sind leer. Tausche zuerst 1 Hunderter in 10 Zehner. Dann 1 Zehner in 10 Einer.' : 'Reicht es oben nicht, hol 10 von der Stelle links. Dort ist dann 1 weniger.', lang.length <= 200 ? lang : minusWarum(a, b), minusBild(a, b, 0, { kl: true }), {
          fallen: [[jeZiffer(a, b), 'rechnen', `Du hast in ${[0, 1, 2].filter(k => zf(a, k) < zf(b, k)).length > 1 ? 'zwei Stellen' : 'einer Stelle'} unten minus oben gerechnet. Es heißt immer oben minus unten.`], ...(s === 3 ? [[d + 10, 'rechnen', 'Von den 10 Zehnern geht 1 zu den Einern. Es bleiben nur 9 Zehner.'], [d + 100, 'rechnen', 'Der geholte Hunderter fehlt oben. Dort ist jetzt 1 weniger.'], [d + 110, 'rechnen', 'Wer holt, hat links 1 weniger. Das gilt für Hunderter und Zehner.']] : [0, 1].filter(i => w[i].holt).map(i => [d + 10 ** (i + 1), 'rechnen', `Der geholte ${STELLE[i + 1]} fehlt oben. Dort ist jetzt 1 weniger.`])), [a + b, 'operation', 'Du hast addiert. Hier steht ein Minus.']],
          schritte: minusSchritte(a, b)
        });
      },
      // Fehler finden
      (s, r) => {
        const name = aus(r, KINDER), [a, b] = minusMit(r, s, true), d = a - b, w = minusWeg(a, b), i = w.findIndex(e => e.holt), art = aus(r, ['dreher', 'vergessen', 'richtig']);
        const x = art === 'richtig' ? d : art === 'dreher' ? jeZiffer(a, b) : d + 10 ** (i + 1), OK = 'Alles ist richtig.', DR = 'Unten minus oben gerechnet.', VE = 'Geholt, aber links ist nicht 1 weniger.';
        const warum = art === 'richtig' ? `Probe: ${d} + ${b} = ${a}. Die Rechnung stimmt.` : art === 'dreher' ? `Bei den ${STELLE[i]}n wurde ${w[i].y} − ${w[i].alt} gerechnet. Richtig: holen, dann ${w[i].x} − ${w[i].y}. Ergebnis: ${d}.` : w[i].holt === 2 ? `Aus 1 Hunderter wurden 10 Zehner. 1 davon ging zu den Einern. Es bleiben 9 Zehner. Richtig ist ${d}.` : `Für die ${STELLE[i]} wurde 1 ${STELLE[i + 1]} geholt. Dort ist dann 1 weniger. Richtig ist ${d}.`;
        const falsch = art === 'richtig' ? [[DR, 'rechnen', `Rechne nach: ${w[i].x} − ${w[i].y} = ${w[i].x - w[i].y}. So steht es auch da.`], [VE, 'rechnen', `Mach die Probe: Wie viel ist ${d} + ${b}?`]] : art === 'dreher' ? [[OK, 'rechnen', `Bei den ${STELLE[i]}n geht ${w[i].alt} − ${w[i].y} nicht. Was wurde stattdessen gerechnet?`], [VE, 'rechnen', `Hier wurde gar nicht geholt. Bei den ${STELLE[i]}n wurde ${w[i].y} − ${w[i].alt} gerechnet.`]] : [[OK, 'rechnen', `Mach die Probe: ${x} + ${b} = ${x + b}, nicht ${a}.`], [DR, 'rechnen', `Die ${STELLE[i]} stimmen: ${w[i].x} − ${w[i].y} = ${w[i].x - w[i].y}. Der Fehler steckt eine Stelle weiter links.`]];
        return wahl(r, `${name} rechnet ${a} − ${b} = ${x}. Prüfe nach. Was ist passiert?`, art === 'richtig' ? OK : art === 'dreher' ? DR : VE, falsch, 'Rechne selbst nach. Vergleiche dann Stelle für Stelle.', warum, { k: 'kaestchen', rows: [pad(a), '−' + pad(b, 4), pad(x)], strich: [1] });
      },
      // Entbündeln mit Material
      (s, r) => {
        const h = z(r, 2, 8), e = z(r, 0, 8);
        if (s === 1) { const zz = z(r, 1, 9), a = n3(h, zz, e); return zahl(`Du tauschst bei ${a} einen Zehner in Einer. Wie viele Einer sind es dann?`, e + 10, '', 'Eine Zehnerstange besteht aus 10 Einern.', `Aus 1 Zehner werden 10 Einer: ${e} + 10 = ${e + 10}. Es ${ein(zz - 1, 'bleibt', 'bleiben')} ${zz - 1} Zehner.`, dienes(h, zz, e), { fallen: [[10, 'schritt', 'Die 10 neuen Einer kommen zu den alten Einern dazu.'], [e + 1, 'begriff', 'Ein Zehner bringt mehr als einen Einer. Wie viele Einer stecken in einem Zehner?'], [zz - 1, 'ablesen', 'So viele Zehner bleiben. Gefragt sind die Einer.']] }); }
        if (s === 2) { const zz = z(r, 0, 8), a = n3(h, zz, e), nach = r() < .5; return nach
          ? zahl(`Du tauschst bei ${a} einen Hunderter in Zehner. Wie viele Zehner sind es dann?`, zz + 10, '', 'Eine Hunderterplatte besteht aus 10 Zehnerstangen.', `Aus 1 Hunderter werden 10 Zehner: ${zz} + 10 = ${zz + 10}. Es ${ein(h - 1, 'bleibt', 'bleiben')} ${h - 1} Hunderter.`, dienes(h, zz, e), { fallen: [[10, 'schritt', 'Die 10 neuen Zehner kommen zu den alten Zehnern dazu.'], [zz + 1, 'begriff', 'Ein Hunderter bringt mehr als einen Zehner. Wie viele Zehner stecken in einem Hunderter?'], [zz + 100, 'begriff', 'Ein Hunderter sind 100 Einer. Gefragt sind aber Zehner.']] })
          : zahl(`Du tauschst bei ${a} einen Hunderter in Zehner. Wie viele Hunderter bleiben?`, h - 1, '', 'Der getauschte Hunderter ist jetzt nicht mehr bei den Hundertern.', `Ein Hunderter wird getauscht: ${h} − 1 = ${h - 1}. Es ${ein(h - 1, 'bleibt', 'bleiben')} ${h - 1} Hunderter.`, dienes(h, zz, e), { fallen: [[h, 'schritt', 'Ein Hunderter wurde getauscht. Er liegt jetzt bei den Zehnern.'], [zz + 10, 'ablesen', 'So viele Zehner sind es dann. Gefragt sind die Hunderter.']] }); }
        const a = n3(h, 0, e), einer = r() < .5;
        return einer
          ? zahl(`Bei ${a} sind die Zehner leer. Du tauschst 1 Hunderter in Zehner, dann 1 Zehner in Einer. Wie viele Einer sind es?`, e + 10, '', 'Am Ende wird ein Zehner zu 10 Einern.', `Aus 1 Hunderter werden 10 Zehner. Aus 1 Zehner werden 10 Einer: ${e} + 10 = ${e + 10}.`, dienes(h, 0, e), { fallen: [[e + 100, 'begriff', 'Der Hunderter wird erst zu Zehnern. Nur einer davon wird zu Einern.'], [10, 'schritt', 'Die 10 neuen Einer kommen zu den alten Einern dazu.']] })
          : zahl(`Bei ${a} sind die Zehner leer. Du tauschst 1 Hunderter in Zehner, dann 1 Zehner in Einer. Wie viele Zehner bleiben?`, 9, '', 'Aus dem Hunderter werden 10 Zehner. Einer davon wird weitergetauscht.', 'Aus 1 Hunderter werden 10 Zehner. Einer davon wird zu Einern. Es bleiben 9 Zehner.', dienes(h, 0, e), { fallen: [[10, 'schritt', 'Von den 10 Zehnern wird einer weitergetauscht. Wie viele bleiben?'], [0, 'schritt', 'Die Zehner bleiben nicht leer. Aus dem Hunderter sind 10 Zehner geworden.']] });
      }
    ]
  });

  Fertig('rechnen1000.probe', {
    merk: 'Probe: Rechne rückwärts. Ergebnis plus abgezogene Zahl muss wieder die erste Zahl sein.',
    clip: [
      ['Ali rechnet 523 − 187 = 346. Stimmt das?', big('523 − 187 = 346 ?')],
      ['523 hat zwei Teile: was weggeht und was bleibt.', modell(523, 187, 'bleibt')],
      ['Beide Teile zusammen müssen wieder 523 sein. Das ist die Umkehraufgabe.', modell('523 ?', 187, 346)],
      ['Ali rechnet zur Probe 346 + 187. Kommt 523 heraus?', plusBild(346, 187, 3), { frage: ['ja', 'nein'], ok: 1 }],
      ['533 ist nicht 523. In Alis Rechnung steckt ein Fehler.', big(['346 + 187 = 533', 'nicht 523'])],
      ['Neu gerechnet: 336. Die Probe ergibt jetzt 523. Es stimmt.', plusBild(336, 187, 3)]
    ],
    zeig: [
      ['Wir prüfen 648 − 215 = 433.', big('648 − 215 = 433')],
      ['Die Umkehraufgabe rechnet rückwärts: Ergebnis plus abgezogene Zahl.', big(['648 − 215 = 433', '433 + 215 = ?'])],
      ['Rechne schriftlich: 433 + 215 = 648.', plusBild(433, 215, 3)],
      ['Es kommt wieder 648 heraus. Die Rechnung stimmt.']
    ],
    anders: [
      ['648 − 215 ist ein Sprung nach links: von 648 zur 433.', sprung(648, [-215])],
      ['Die Probe ist der Sprung zurück: von 433 wieder 215 nach rechts.', sprung(433, [215])],
      ['Landest du wieder bei 648, war der erste Sprung richtig.', big(['648 − 215 = 433', '433 + 215 = 648'])],
      ['Eine Plusaufgabe prüfst du genauso mit minus: 433 + 215 = 648, also 648 − 215 = 433.']
    ],
    gen: [
      // Welche Probe passt?
      (s, r) => {
        const minus = s === 1 || (s === 3 && r() < .5), [x, y] = s === 1 ? plusOhne(r, 1) : plusMit(r, z(r, 1, 3)), c = x + y;
        return minus
          ? wahl(r, `Welche Probe passt zu ${c} − ${y} = ${x}?`, `${x} + ${y} = ${c}`, [[`${c} + ${y} = ${x}`, 'begriff', `${c} ist die größte Zahl. Sie muss bei der Probe herauskommen.`], [`${x} − ${y} = ${c}`, 'operation', 'Die Umkehraufgabe von minus ist plus.']], 'Die Umkehraufgabe macht die Rechnung rückgängig.', `Was weggenommen wurde, kommt wieder dazu: ${x} + ${y} = ${c}.`, modell(c, y, x))
          : wahl(r, `Welche Probe passt zu ${x} + ${y} = ${c}?`, `${c} − ${y} = ${x}`, [[`${x} − ${y} = ${c}`, 'begriff', `Bei der Probe startest du beim Ergebnis ${c}.`], [`${c} + ${y} = ${x}`, 'operation', 'Die Umkehraufgabe von plus ist minus.']], 'Die Umkehraufgabe macht die Rechnung rückgängig.', `Was dazukam, geht wieder weg: ${c} − ${y} = ${x}.`, modell(c, x, y));
      },
      // Stimmt das Ergebnis? Mach die Probe.
      (s, r) => {
        const name = aus(r, KINDER), [p, q] = s === 1 ? plusOhne(r, 1) : plusMit(r, z(r, 1, 3)), c = p + q, stimmt = r() < .4, JA = 'Ja, es stimmt.', NEIN = 'Nein, es stimmt nicht.';
        if (s < 3) { // Minusaufgabe c − q = p, Probe mit plus
          const x = stimmt ? p : p + aus(r, (s === 1 ? [10, -10, 100, -100] : [10, 100, -1, -10, jeZiffer(c, q) - p]).filter(d => d && p + d > 0 && c + d <= 1000));
          return wahl(r, `${name} rechnet ${c} − ${q} = ${x}. Mach die Probe. Stimmt das Ergebnis?`, x === p ? JA : NEIN, [x === p ? [NEIN, 'rechnen', `Rechne die Probe zu Ende: Wie viel ist ${x} + ${q}?`] : [JA, 'schritt', `Rechne die Probe zu Ende: Wie viel ist ${x} + ${q}?`]], `Rechne ${x} + ${q}. Kommt ${c} heraus?`, `Probe: ${x} + ${q} = ${x + q}. ${x === p ? `Das ist wieder ${c}. Es stimmt.` : `Das ist nicht ${c}. Richtig ist ${p}.`}`, big([`${c} − ${q} = ${x}`, `Probe: ${x} + ${q} = ?`]));
        }
        const x = stimmt ? c : aus(r, [ohneUe(p, q), c + 10, c - 10, c - 100].filter(v => v !== c && v <= 1000 && v > q)); // Plusaufgabe p + q = c, Probe mit minus
        return wahl(r, `${name} rechnet ${p} + ${q} = ${x}. Mach die Probe. Stimmt das Ergebnis?`, x === c ? JA : NEIN, [x === c ? [NEIN, 'rechnen', `Rechne die Probe zu Ende: Wie viel ist ${x} − ${q}?`] : [JA, 'schritt', `Rechne die Probe zu Ende: Wie viel ist ${x} − ${q}?`]], `Rechne ${x} − ${q}. Kommt ${p} heraus?`, `Probe: ${x} − ${q} = ${x - q}. ${x === c ? `Das ist wieder ${p}. Es stimmt.` : `Das ist nicht ${p}. Richtig ist ${c}.`}`, big([`${p} + ${q} = ${x}`, `Probe: ${x} − ${q} = ?`]));
      },
      // Platzhalter mit der Umkehraufgabe
      (s, r) => {
        const [x, y] = s === 1 ? plusOhne(r, 1) : plusMit(r, z(r, 1, 3)), c = x + y, form = s === 1 ? 0 : s === 2 ? z(r, 0, 1) : 2;
        if (form === 0) return zahl(`Welche Zahl gehört ins Kästchen? ▢ − ${y} = ${x}`, c, '', 'Rechne rückwärts: Was weggenommen wurde, kommt wieder dazu.', `Umkehraufgabe: ${x} + ${y} = ${c}. Probe: ${c} − ${y} = ${x}.`, modell('?', y, x), { fallen: [[Math.abs(x - y), 'operation', `Die gesuchte Zahl ist größer als ${x}. Rechne ${x} + ${y}.`], [ohneUe(x, y), 'rechnen', 'Die Umkehraufgabe passt. Beim Übertrag ging etwas verloren.']], schritte: [[`Rechne die Umkehraufgabe: ${x} + ${y}.`, c]] });
        if (form === 1) return zahl(`Welche Zahl gehört ins Kästchen? ▢ + ${y} = ${c}`, x, '', 'Rechne rückwärts: Was dazukam, geht wieder weg.', `Umkehraufgabe: ${c} − ${y} = ${x}. Probe: ${x} + ${y} = ${c}.`, modell(c, '?', y), { fallen: [[c + y, 'operation', `Die gesuchte Zahl ist kleiner als ${c}. Rechne ${c} − ${y}.`], [jeZiffer(c, y), 'rechnen', 'Die Umkehraufgabe passt. Rechne in jeder Stelle oben minus unten.']], schritte: [[`Rechne die Umkehraufgabe: ${c} − ${y}.`, x]] });
        return zahl(`Welche Zahl gehört ins Kästchen? ${c} − ▢ = ${x}`, y, '', `Von ${c} geht etwas weg und ${x} bleiben. Wie groß ist der Unterschied?`, `Gesucht ist der Unterschied: ${c} − ${x} = ${y}. Probe: ${c} − ${y} = ${x}.`, modell(c, '?', x), { fallen: [[c + x, 'operation', `Von ${c} wird etwas weggenommen. Das kann nicht mehr als ${c} sein.`], [jeZiffer(c, x), 'rechnen', 'Die Rechnung passt. Rechne in jeder Stelle oben minus unten.']], schritte: [[`Rechne ${c} − ${x}.`, y]] });
      }
    ]
  });

  // Rechengeschichten: [Text, plus?, Bild, Erklärung, Satz zur falschen Rechenart]
  const GESCHICHTEN = [
    (n, a, b) => [`${n} hat ${a} Sticker gesammelt. Zum Geburtstag kommen ${b} dazu. Wie viele Sticker sind es jetzt?`, true, 'Es kommt etwas dazu, also plus', 'So würden es weniger. Hier kommen aber Sticker dazu.'],
    (n, a, b) => [`Beim Stadtlauf starten ${a} Erwachsene und ${b} Kinder. Wie viele Läufer sind es zusammen?`, true, 'Beide Gruppen kommen zusammen, also plus', 'Gefragt sind alle Läufer zusammen. Das ist plus.'],
    (n, a, b) => [`Am Samstag kamen ${a} Gäste ins Freibad, am Sonntag ${b}. Wie viele Gäste waren es an beiden Tagen?`, true, 'Beide Tage kommen zusammen, also plus', 'Gefragt sind beide Tage zusammen. Das ist plus.'],
    (n, a, b) => [`Im Kino sind ${a} Plätze. ${b} sind besetzt. Wie viele Plätze sind noch frei?`, false, 'Gesucht ist der Rest, also minus', 'So wären es mehr Plätze, als das Kino hat. Gesucht ist der Rest.'],
    (n, a, b) => [`Ein Buch hat ${a} Seiten. ${n} hat schon ${b} gelesen. Wie viele Seiten fehlen noch?`, false, 'Gesucht ist, was noch fehlt, also minus', 'So wäre es mehr, als das Buch Seiten hat. Gesucht ist, was fehlt.'],
    (n, a, b) => [`Am Samstag kamen ${a} Gäste in den Zoo, am Sonntag ${b}. Wie viele Gäste mehr kamen am Samstag?`, false, 'Gesucht ist der Unterschied, also minus', '„Wie viele mehr“ fragt nach dem Unterschied. Das ist minus.'],
    (n, a, b) => [`Der Weg ist ${a} m lang. ${n} ist schon ${b} m gegangen. Wie viele Meter fehlen noch?`, false, 'Gesucht ist, was noch fehlt, also minus', 'So wäre es länger als der ganze Weg. Gesucht ist, was fehlt.']
  ];
  const sachZahlen = (r, s, plus) => plus ? (s === 1 ? plusOhne(r, 1) : plusMit(r, z(r, s - 1, 3))).sort((a, b) => b - a) : (s === 1 ? minusOhne(r, 1) : minusMit(r, s));
  Fertig('rechnen1000.sach', {
    merk: 'Lies genau: Was ist gesucht? Kommt etwas dazu, geht etwas weg oder suchst du den Unterschied?',
    clip: [
      ['Im Zoo waren am Samstag 412 Gäste, am Sonntag 385.', tab(['Tag', 'Gäste'], ['Samstag', '412'], ['Sonntag', '385'])],
      ['Zwei Zahlen, aber noch keine Aufgabe. Erst die Frage sagt, was du rechnest.', big('412   385   ?')],
      ['Frage 1: Wie viele Gäste waren es zusammen? Das ist plus.', modell('?', 412, 385)],
      ['Frage 2: Wie viele mehr kamen am Samstag? Was rechnest du?', modell(412, 385, '?'), { frage: ['412 + 385', '412 − 385'], ok: 1 }],
      ['Gesucht ist der Unterschied. Den findest du mit minus: 412 − 385 = 27.', modell(412, 385, 27)],
      ['Am Ende antwortest du im Satz und prüfst, ob die Zahl passen kann.', { k: 'zitat', t: 'Am Samstag kamen 27 Gäste mehr.' }]
    ],
    zeig: [
      ['Eine Schule hat 365 Kinder. 148 sind in Klasse 1 und 2. Wie viele sind in Klasse 3 und 4?', modell(365, 148, '?')],
      ['Das Ganze sind 365 Kinder. Ein Teil sind 148. Gesucht ist der andere Teil.', modell(365, 148, '?')],
      ['Ein Teil fehlt, also minus: 365 − 148.', minusBild(365, 148)],
      ['Schriftlich gerechnet: 217.', minusBild(365, 148, 3)],
      ['Antwort: 217 Kinder sind in Klasse 3 und 4. Probe: 217 + 148 = 365, das passt.']
    ],
    anders: [
      ['Sind dir die Zahlen zu groß? Spiel die Geschichte mit kleinen Zahlen nach.', { k: 'punkte', gruppen: [5, 3] }],
      ['Samstag 5 Gäste, Sonntag 3. Du siehst: Am Samstag waren es 2 mehr. Das ist 5 − 3.', big('5 − 3 = 2')],
      ['Mit großen Zahlen rechnest du genauso: 412 − 385 = 27.', big('412 − 385 = 27')]
    ],
    gen: [
      (s, r) => {
        const g = aus(r, GESCHICHTEN), plus = g('', 2, 1)[1], [a, b] = sachZahlen(r, s, plus), [q, , warum, satz] = g(aus(r, KINDER), a, b), c = plus ? a + b : a - b;
        return zahl(q, c, q.includes(' m ') ? 'm' : '', 'Kommt etwas dazu, geht etwas weg oder suchst du einen Unterschied?', `${warum}: ${a} ${plus ? '+' : '−'} ${b} = ${c}.`, plus ? modell('?', a, b) : modell(a, b, '?'), {
          fallen: [[plus ? a - b : a + b, 'operation', satz], [plus ? ohneUe(a, b) : jeZiffer(a, b), 'rechnen', plus ? 'Die Rechenart passt. Beim Übertrag ging etwas verloren.' : 'Die Rechenart passt. Rechne in jeder Stelle oben minus unten.']].filter(f => f[0] >= 0),
          ...(s > 1 ? { schritte: [[`Rechne ${a} ${plus ? '+' : '−'} ${b}.`, c]] } : {})
        });
      },
      // Welche Rechnung passt?
      (s, r) => {
        const g = aus(r, GESCHICHTEN), plus = g('', 2, 1)[1], [a, b] = sachZahlen(r, s, plus), [q, , warum, satz] = g(aus(r, KINDER), a, b), gut = `${a} ${plus ? '+' : '−'} ${b}`, schlecht = `${a} ${plus ? '−' : '+'} ${b}`;
        return wahl(r, `${q} Welche Rechnung passt?`, gut, [[schlecht, 'operation', satz]], 'Kommt etwas dazu, geht etwas weg oder suchst du einen Unterschied?', `${warum}: ${gut} = ${plus ? a + b : a - b}.`, plus ? modell('?', a, b) : modell(a, b, '?'));
      },
      // Zwei Schritte
      (s, r) => {
        const k = s === 1 ? 10 : 1, a = k * z(r, s === 1 ? 40 : 400, s === 1 ? 90 : 900), b = k * z(r, s === 1 ? 11 : 105, s === 1 ? 30 : 290), c = k * z(r, s === 1 ? 2 : s === 2 ? 12 : 26, s === 1 ? 9 : s === 2 ? 25 : 95), art = z(r, 0, 2);
        if (art === 0) return zahl(`In der Bücherei stehen ${a} Bücher. ${b} werden ausgeliehen, ${c} kommen zurück. Wie viele Bücher stehen jetzt da?`, a - b + c, '', 'Rechne in zwei Schritten: erst die ausgeliehenen Bücher, dann die zurückgebrachten.', `Erst ${a} − ${b} = ${a - b}. Dann kommen ${c} zurück: ${a - b} + ${c} = ${a - b + c}.`, reihe(a, `− ${b}`, '?', `+ ${c}`, '?'), { fallen: [[a - b, 'schritt', 'So viele sind es nach dem Ausleihen. Es kommen aber noch Bücher zurück.'], [a - b - c, 'operation', 'Die zurückgebrachten Bücher kommen dazu, sie gehen nicht weg.'], [a + b + c, 'operation', 'Ausgeliehene Bücher sind weg. Nur die zurückgebrachten kommen dazu.']], schritte: [[`Nach dem Ausleihen: ${a} − ${b} = ?`, a - b], [`Dann kommen ${c} zurück: ${a - b} + ${c} = ?`, a - b + c]] });
        if (art === 1) return zahl(`Im Zug sitzen ${a} Leute. Am Bahnhof steigen ${b} aus und ${c} ein. Wie viele Leute sind jetzt im Zug?`, a - b + c, '', 'Rechne in zwei Schritten: erst aussteigen, dann einsteigen.', `Erst ${a} − ${b} = ${a - b}. Dann steigen ${c} ein: ${a - b} + ${c} = ${a - b + c}.`, reihe(a, `− ${b}`, '?', `+ ${c}`, '?'), { fallen: [[a - b, 'schritt', 'So viele sind es nach dem Aussteigen. Es steigen aber noch Leute ein.'], [a - b - c, 'operation', 'Wer einsteigt, kommt dazu.'], [a + b - c, 'operation', 'Du hast Aussteigen und Einsteigen vertauscht.']], schritte: [[`Nach dem Aussteigen: ${a} − ${b} = ?`, a - b], [`Dann steigen ${c} ein: ${a - b} + ${c} = ?`, a - b + c]] });
        return zahl(`Ein Album hat Platz für ${a} Sticker. ${b} kleben schon, heute kommen ${c} dazu. Wie viele Plätze sind dann noch frei?`, a - b - c, '', 'Rechne in zwei Schritten: Wie viele Sticker kleben dann im Album?', `Im Album kleben dann ${b} + ${c} = ${b + c} Sticker. Frei sind ${a} − ${b + c} = ${a - b - c}.`, modell(a, b, c, '?'), { fallen: [[b + c, 'schritt', 'So viele Sticker kleben dann im Album. Gefragt sind die freien Plätze.'], [a - b, 'schritt', 'Die neuen Sticker von heute brauchen auch Platz.'], [a - b + c, 'operation', 'Die neuen Sticker füllen Plätze. Es werden weniger freie Plätze.']], schritte: [[`Wie viele Sticker kleben dann? ${b} + ${c} = ?`, b + c], [`Wie viele Plätze bleiben frei? ${a} − ${b + c} = ?`, a - b - c]] });
      }
    ]
  });

  // ==================== Daten und Zufall ====================
  const FARBEN = ['blau', 'gelb', 'pink', 'green'];
  /** Balkendiagramm mit liegenden Balken im Kästchengitter. werte: Zahl oder null (noch kein Balken), je: so viel zählt ein Kästchen, alle: Werte, nach denen sich die Achse richtet */
  const balken = (namen, werte, je = 1, alle = werte) => {
    const n = namen.length, lang = Math.max(...alle.map(v => (v || 0) / je)), k = Math.min(34, 380 / (lang + 1)), schritt = (Math.floor(lang) + 1) * je > 99 ? 2 : 1, poly = [], lab = [];
    namen.forEach((name, i) => { const y = 2 * (n - 1 - i), v = werte[i]; if (v) poly.push([[[0, y], [v / je, y], [v / je, y + 1], [0, y + 1]], FARBEN[i % 4]]); lab.push([-(String(name).length * 5.2 + 13) / k, y + .5, name]); });
    for (let i = 0; i <= Math.floor(lang) + 1; i += schritt) lab.push([i, -.68, `${i * je}`]);
    if (alle !== werte) poly.push([[[lang, 0]], 'gelb']); // unsichtbarer Punkt: Das Gitter reicht so weit wie im vollen Diagramm
    return { k: 'figur', poly, lab, label: `Balkendiagramm: ${namen.map((x, i) => `${x} ${werte[i] ?? '?'}`).join(', ')}` };
  };
  const saeulen = (namen, werte) => ({ k: 'chart', labels: namen, vals: werte, max: Math.max(10, ...werte) });
  const striche = (namen, werte) => ({ k: 'strich', rows: namen.map((n, i) => [n, werte[i]]) });
  const UMFRAGEN = [['Lieblingstier', ['Hund', 'Katze', 'Pferd', 'Hase']], ['Lieblingsobst', ['Apfel', 'Banane', 'Kirsche', 'Birne']], ['Lieblingssport', ['Fußball', 'Turnen', 'Tanzen', 'Judo']], ['Lieblingseis', ['Schoko', 'Vanille', 'Erdbeere', 'Zitrone']], ['Lieblingsfarbe', ['Rot', 'Blau', 'Grün', 'Gelb']], ['Lieblingsfach', ['Mathe', 'Sport', 'Kunst', 'Musik']]];
  /** n verschiedene Werte aus lo bis hi, jeweils mal je */
  const werte = (r, n, lo, hi, je = 1) => mische(r, Array.from({ length: hi - lo + 1 }, (_, i) => lo + i)).slice(0, n).map(v => v * je);
  const umfrage = (r, n) => { const [titel, alle] = aus(r, UMFRAGEN); return [titel, mische(r, alle).slice(0, n)]; };

  Fertig('daten3.balken', {
    merk: 'Die Länge vom Balken zeigt die Anzahl. Schau zuerst auf die Achse: Wie viel zählt ein Kästchen?',
    clip: [
      ['Die 3a hat gefragt: Was ist dein Lieblingstier?', striche(['Hund', 'Katze', 'Pferd'], [9, 7, 4])],
      ['Daraus wird ein Balkendiagramm: ein Balken für jedes Tier.', balken(['Hund', 'Katze', 'Pferd'], [9, 7, 4])],
      ['Je länger der Balken, desto mehr Kinder. Die Zahl steht unten an der Achse.', balken(['Hund', 'Katze', 'Pferd'], [9, 7, 4])],
      ['Der Balken für Katze endet bei 7. Also 7 Kinder.', balken(['Hund', 'Katze', 'Pferd'], [null, 7, null], 1, [9, 7, 4])],
      ['Welches Tier wurde am seltensten genannt?', balken(['Hund', 'Katze', 'Pferd'], [9, 7, 4]), { frage: ['Pferd', 'Hund'], ok: 0 }],
      ['Achtung: Hier zählt ein Kästchen 2 Kinder. Schau zuerst auf die Achse.', balken(['Hund', 'Katze', 'Pferd'], [18, 14, 8], 2)],
      ['So siehst du auf einen Blick, was viel und was wenig ist.', balken(['Hund', 'Katze', 'Pferd'], [18, 14, 8], 2)]
    ],
    zeig: [
      ['Wie viele Kinder schwimmen? Schau zuerst auf die Achse: 0, 2, 4, 6. Ein Kästchen zählt 2.', balken(['Fußball', 'Turnen', 'Schwimmen'], [12, 8, 5], 2)],
      ['Geh am Balken für Schwimmen bis zum Ende. Dann gerade nach unten zur Achse.', balken(['Fußball', 'Turnen', 'Schwimmen'], [null, null, 5], 2, [12, 8, 5])],
      ['Der Balken endet genau zwischen 4 und 6. Dazwischen liegt die 5.', balken(['Fußball', 'Turnen', 'Schwimmen'], [null, null, 5], 2, [12, 8, 5])],
      ['Also schwimmen 5 Kinder.']
    ],
    anders: [
      ['Jedes Kind legt einen Stein in die Reihe von seinem Lieblingstier. Bei Hund liegen 9 Steine.', { k: 'punkte', feld: [1, 9] }],
      ['Schieb die Steine zusammen. Dann hast du einen Balken, 9 Kästchen lang.', balken(['Hund'], [9])],
      ['Für jedes Tier gibt es so einen Balken. Der längste gehört zu den meisten Kindern.', balken(['Hund', 'Katze', 'Pferd'], [9, 7, 4])]
    ],
    gen: [
      // Einen Wert ablesen
      (s, r) => {
        const [titel, namen] = umfrage(r, s === 1 ? 3 : 4), je = s === 1 ? 1 : s === 2 ? aus(r, [2, 5]) : aus(r, [2, 10]), i = z(r, 0, namen.length - 1), j = (i + 1) % namen.length;
        const v = s === 1 ? werte(r, namen.length, 2, 10) : werte(r, namen.length, 1, je === 10 ? 8 : 9, je), halb = s === 3;
        if (halb) v[i] += je / 2;
        const a = v[i], lo = Math.floor(a / je) * je, q = `${titel} in der ${v.reduce((x, y) => x + y) > 32 ? 'Schule' : 'Klasse'}: Wie viele Kinder haben ${gz(namen[i])} gewählt?`, bild = balken(namen, v, je);
        if (halb) return zahl(q, a, 'Kinder', 'Der Balken endet zwischen zwei Strichen. Welche Zahlen stehen dort an der Achse?', `Der Balken endet genau zwischen ${lo} und ${lo + je}. In der Mitte liegt ${a}.`, bild, { fallen: [[lo, 'ablesen', `Der Balken geht über die ${lo} hinaus. Er endet in der Mitte zwischen ${lo} und ${lo + je}.`], [lo + je, 'ablesen', `Bis ${lo + je} reicht der Balken nicht. Er endet in der Mitte zwischen ${lo} und ${lo + je}.`]] });
        return zahl(q, a, 'Kinder', je === 1 ? 'Geh am Ende vom Balken gerade nach unten zur Achse.' : 'Schau zuerst auf die Achse: Wie viel zählt ein Kästchen?', je === 1 ? `Der Balken für ${namen[i]} ist ${a} Kästchen lang. Er endet bei ${a}.` : `Ein Kästchen zählt ${je}. Der Balken ist ${a / je} Kästchen lang: ${a / je} · ${je} = ${a}.`, bild, {
          fallen: [...(je > 1 ? [[a / je, 'ablesen', `Du hast die Kästchen gezählt. Ein Kästchen zählt hier ${je} Kinder.`]] : []), [v[j], 'ablesen', `Das ist der Balken für ${namen[j]}. Gefragt ist ${namen[i]}.`]],
          ...(je > 1 ? { schritte: [['Wie viele Kästchen ist der Balken lang?', a / je], [`Ein Kästchen zählt ${je} Kinder. Wie viele Kinder sind es?`, a]] } : {})
        });
      },
      // Mit dem Diagramm rechnen
      (s, r) => {
        const [titel, namen] = umfrage(r, 3), je = s === 1 ? 1 : s === 2 ? aus(r, [1, 2]) : 5, v = werte(r, 3, s === 1 ? 2 : 1, s === 3 ? 7 : 9, je), [i, j] = v[0] > v[1] ? [0, 1] : [1, 0], summe = v[0] + v[1] + v[2];
        if (s === 2) return zahl(`${titel}: Wie viele Kinder mehr haben ${gz(namen[i])} gewählt als ${gz(namen[j])}?`, v[i] - v[j], 'Kinder', 'Lies beide Balken ab. Gesucht ist der Unterschied.', `${namen[i]}: ${v[i]}. ${namen[j]}: ${v[j]}. Der Unterschied ist ${v[i]} − ${v[j]} = ${v[i] - v[j]}.`, balken(namen, v, je), {
          fallen: [[v[i] + v[j], 'operation', '„Wie viele mehr“ fragt nach dem Unterschied: größere Zahl minus kleinere.'], [v[i], 'schritt', `So viele haben ${namen[i]} gewählt. Zieh noch die Kinder von ${namen[j]} ab.`], ...(je > 1 ? [[(v[i] - v[j]) / je, 'ablesen', `Das ist der Unterschied in Kästchen. Ein Kästchen zählt ${je} Kinder.`]] : [])],
          schritte: [[`Wie viele Kinder haben ${namen[i]} gewählt?`, v[i]], [`Wie viele Kinder haben ${namen[j]} gewählt?`, v[j]], ['Wie groß ist der Unterschied?', v[i] - v[j]]]
        });
        return zahl(`${titel}: Jedes Kind hat einmal gewählt. Wie viele Kinder haben insgesamt abgestimmt?`, summe, 'Kinder', 'Lies alle drei Balken ab. Achte auf die Achse. Zähle dann zusammen.', `${v.join(' + ')} = ${summe}.`, balken(namen, v, je), {
          fallen: [[Math.max(...v), 'schritt', 'Das ist nur der größte Wert. Gefragt sind alle Kinder zusammen.'], [v[0] + v[1], 'schritt', `Es fehlt noch ${namen[2]}. Zähle alle drei zusammen.`], ...(je > 1 ? [[summe / je, 'ablesen', `Das sind die Kästchen. Ein Kästchen zählt ${je} Kinder.`]] : [])],
          schritte: [[`Wie viele sind es bei ${namen[0]} und ${namen[1]} zusammen?`, v[0] + v[1]], [`Jetzt noch ${namen[2]} dazu.`, summe]]
        });
      },
      // Aussagen zum Diagramm
      (s, r) => {
        const [titel, namen] = umfrage(r, 3), je = s === 3 ? 2 : 1, v = werte(r, 3, 2, 9, je), ord = [0, 1, 2].sort((a, b) => v[b] - v[a]), [gr, mi, kl] = ord;
        if (s === 1) return wahl(r, `${titel}: Was wurde am häufigsten gewählt?`, namen[gr], [[namen[kl], 'begriff', 'Das ist der kürzeste Balken. Am häufigsten heißt: der längste Balken.'], [namen[mi], 'ablesen', 'Ein anderer Balken ist noch länger.']], 'Am häufigsten heißt: am meisten Kinder. Welcher Balken ist am längsten?', `Der längste Balken gehört zu ${namen[gr]}: ${v[gr]} Kinder.`, balken(namen, v));
        if (s === 2) return wahl(r, `${titel}: Was wurde am seltensten gewählt?`, namen[kl], [[namen[gr], 'begriff', 'Das ist der längste Balken. Am seltensten heißt: der kürzeste Balken.'], [namen[mi], 'ablesen', 'Ein anderer Balken ist noch kürzer.']], 'Am seltensten heißt: am wenigsten Kinder. Welcher Balken ist am kürzesten?', `Der kürzeste Balken gehört zu ${namen[kl]}: ${v[kl]} Kinder.`, balken(namen, v));
        const d = v[gr] - v[kl];
        return wahl(r, `${titel}: Welcher Satz passt zum Diagramm?`, `${namen[gr]} hat ${d} Stimmen mehr als ${namen[kl]}.`, [[`${namen[kl]} hat ${d} Stimmen mehr als ${namen[gr]}.`, 'ablesen', `Der Balken für ${namen[gr]} ist der längere. Also hat ${namen[gr]} mehr Stimmen.`], [`${namen[gr]} hat ${d / je} Stimmen mehr als ${namen[kl]}.`, 'ablesen', `Das ist der Unterschied in Kästchen. Ein Kästchen zählt ${je} Stimmen.`]], 'Lies beide Balken an der Achse ab. Ein Kästchen zählt nicht immer 1.', `${namen[gr]}: ${v[gr]}. ${namen[kl]}: ${v[kl]}. Der Unterschied ist ${d}.`, balken(namen, v, je));
      }
    ]
  });

  Fertig('daten3.erstellen', {
    merk: 'Erst zählen, dann zeichnen: Jeder Balken wird so lang, wie die Zahl in der Liste sagt.',
    clip: [
      ['Welches Eis mag die 3b am liebsten? Ali fragt alle.', striche(['Schoko', 'Vanille', 'Erdbeere'], [3, 2, 1])],
      ['Für jede Antwort macht er einen Strich. Der fünfte Strich liegt quer.', striche(['Schoko', 'Vanille', 'Erdbeere'], [8, 5, 6])],
      ['Dann zählt er die Striche und schreibt die Zahlen auf.', tab(['Sorte', 'Kinder'], ['Schoko', '8'], ['Vanille', '5'], ['Erdbeere', '6'])],
      ['Jetzt das Diagramm: Der Balken für Schoko wird 8 Kästchen lang.', balken(['Schoko', 'Vanille', 'Erdbeere'], [8, null, null])],
      ['Vanille hat 5 Striche. Wie lang wird der Balken?', balken(['Schoko', 'Vanille', 'Erdbeere'], [8, null, null]), { frage: ['5 Kästchen', '8 Kästchen'], ok: 0 }],
      ['Erdbeere bekommt 6 Kästchen. Fertig ist das Diagramm.', balken(['Schoko', 'Vanille', 'Erdbeere'], [8, 5, 6])],
      ['Schreib Namen und Zahlen dazu. Sonst kann niemand dein Diagramm lesen.', balken(['Schoko', 'Vanille', 'Erdbeere'], [8, 5, 6])]
    ],
    zeig: [
      ['Diese Zahlen sind groß. So lange Balken passen nicht aufs Blatt.', tab(['Sport', 'Kinder'], ['Fußball', '12'], ['Turnen', '8'], ['Tanzen', '6'])],
      ['Darum zählt jetzt ein Kästchen 2 Kinder. An der Achse steht 0, 2, 4, 6 und so weiter.', balken(['Fußball', 'Turnen', 'Tanzen'], [12, null, null], 2)],
      ['12 Kinder sind 6 Kästchen, denn 6 · 2 = 12.', balken(['Fußball', 'Turnen', 'Tanzen'], [12, null, null], 2)],
      ['8 Kinder sind 4 Kästchen. 6 Kinder sind 3 Kästchen.', balken(['Fußball', 'Turnen', 'Tanzen'], [12, 8, 6], 2)]
    ],
    anders: [
      ['Du kannst auch Türme bauen: Für jeden Strich kommt ein Klotz auf den Turm.', striche(['Schoko', 'Vanille', 'Erdbeere'], [8, 5, 6])],
      ['So ein Turm heißt Säule. Die Säule für Schoko ist 8 hoch.', saeulen(['Schoko', 'Vanille', 'Erdbeere'], [8, 5, 6])],
      ['Legst du die Säulen auf die Seite, sind es Balken. Beide Diagramme zeigen dasselbe.', balken(['Schoko', 'Vanille', 'Erdbeere'], [8, 5, 6])]
    ],
    gen: [
      // Selbst bauen: Säulen stapeln oder Tabelle füllen
      (s, r) => {
        const [titel, namen] = umfrage(r, s === 2 ? 4 : 3);
        if (s === 3) { // kleines Rätsel
          const x = z(r, 2, 5), k = z(r, 1, x - 1), v = [x, 2 * x, x - k];
          return T('stacks', `${titel}: ${namen[0]} ${x}. ${namen[1]}: doppelt so viele. ${namen[2]}: ${k} weniger als ${namen[0]}. Baue das Diagramm.`, `Rechne zuerst aus, wie hoch die Säulen für ${namen[1]} und ${namen[2]} werden.`, `${namen[1]}: 2 · ${x} = ${2 * x}. ${namen[2]}: ${x} − ${k} = ${x - k}.`, { labels: namen, start: [0, 0, 0], goal: { exact: v }, solution: v });
        }
        if (r() < .4) { const v = werte(r, namen.length, 3, s === 1 ? 12 : 19); return T('tabelle', 'Zähle die Striche. Trage die Zahlen in die Tabelle ein.', 'Ein Bündel mit Querstrich sind 5 Striche.', `${namen.map((n, i) => `${n}: ${v[i]}`).join(', ')}. Volle Bündel zählst du in Fünferschritten.`, { pic: striche(namen, v), rows: [[titel, 'Kinder'], ...namen.map((n, i) => [n, `?${v[i]}`])] }); }
        const v = werte(r, namen.length, 1, s === 1 ? 7 : 10);
        return T('stacks', `${titel}: ${namen.map((n, i) => `${n} ${v[i]}`).join(', ')}. Baue das Diagramm.`, 'Eine Säule ist ein stehender Balken. Mach jede so hoch wie die Zahl hinter dem Namen.', `Die Säule für ${namen[0]} ist ${v[0]} hoch, die für ${namen[1]} ist ${v[1]} hoch. So passt das Diagramm zur Liste.`, { labels: namen, start: namen.map(() => 0), goal: { exact: v }, solution: v });
      },
      // Wie lang wird der Balken?
      (s, r) => {
        const [titel, namen] = umfrage(r, 3), je = [1, 2, 5][s - 1], v = s === 1 ? werte(r, 3, 6, 14) : werte(r, 3, 2, s === 2 ? 9 : 6, je), i = z(r, 0, 2), j = (i + 1) % 3, a = v[i], bild = striche(namen, v);
        if (s === 1) return zahl(`${titel}: Ein Kästchen zählt 1 Kind. Wie viele Kästchen lang wird der Balken für ${gz(namen[i])}?`, a, 'Kästchen', 'Zähle die Striche. Ein Bündel mit Querstrich sind 5.', `${namen[i]}: ${a < 10 ? '1 volles Bündel' : '2 volle Bündel'}${a % 5 ? ` und ${a % 5 === 1 ? '1 einzelner Strich' : `${a % 5} einzelne Striche`}` : ''}. Das sind ${a} Striche.`, bild, { fallen: [[a - Math.floor(a / 5), 'ablesen', 'Der Querstrich zählt mit. Ein volles Bündel sind 5 Striche.'], [Math.ceil(a / 5), 'ablesen', 'Du hast die Bündel gezählt. In jedem vollen Bündel stecken 5 Striche.'], [v[j], 'ablesen', `Das ist die Zeile für ${namen[j]}. Gefragt ist ${namen[i]}.`]] });
        return zahl(`${titel}: Ein Kästchen zählt ${je} Kinder. Wie viele Kästchen lang wird der Balken für ${gz(namen[i])}?`, a / je, 'Kästchen', je === 5 ? 'Jedes volle Bündel sind 5 Kinder. Wie viele Bündel siehst du?' : `Zähle erst die Striche. Immer ${je} Kinder teilen sich ein Kästchen.`, je === 5 ? `${namen[i]}: ${a / 5} volle Bündel, das sind ${a} Kinder. Jedes Bündel füllt ein Kästchen: ${a} : 5 = ${a / 5}.` : `${namen[i]}: ${a} Kinder. Immer ${je} Kinder sind ein Kästchen: ${a} : ${je} = ${a / je}.`, bild, {
          fallen: [[a, 'schritt', `${a} Kinder stimmt. Ein Kästchen zählt aber ${je} Kinder. Der Balken wird kürzer.`], [a * je, 'operation', `Der Balken wird kürzer, nicht länger: Immer ${je} Kinder teilen sich ein Kästchen.`]],
          schritte: je === 5 ? [[`Wie viele volle Bündel hat ${namen[i]}?`, a / 5], ['Jedes Bündel füllt ein Kästchen. Wie viele Kästchen sind es?', a / 5]] : [[`Wie viele Striche hat ${namen[i]}?`, a], [`Immer ${je} Kinder sind ein Kästchen. Wie viele Kästchen sind das?`, a / je]]
        });
      },
      // Passt das Diagramm zur Liste?
      (s, r) => {
        const [titel, namen] = umfrage(r, s === 2 ? 4 : 3), je = s === 3 ? 2 : 1, v = werte(r, namen.length, 2, 9, je), passt = r() < .34, i = z(r, 0, namen.length - 1), j = (i + 1 + z(r, 0, namen.length - 2)) % namen.length, gez = [...v];
        if (!passt) gez[i] += (gez[i] > 2 * je && r() < .5 ? -1 : 1) * je * (s === 1 ? 2 : 1);
        const JA = 'Ja, alles passt.', nein = k => `Nein, der Balken für ${namen[k]} ist falsch.`;
        return wahl(r, `Liste: ${namen.map((n, k) => `${n} ${v[k]}`).join(', ')}. Passt das Diagramm zur Liste?`, passt ? JA : nein(i), passt
          ? [[nein(i), 'ablesen', `Der Balken für ${namen[i]} endet bei ${v[i]}. Das passt zur Liste.`], [nein(j), 'ablesen', `Der Balken für ${namen[j]} endet bei ${v[j]}. Das passt zur Liste.`]]
          : [[JA, 'ablesen', 'Vergleiche jeden Balken mit der Liste. Endet wirklich jeder bei der richtigen Zahl?'], [nein(j), 'ablesen', `Der Balken für ${namen[j]} endet bei ${v[j]}. Das passt zur Liste.`]],
        'Vergleiche Balken für Balken mit der Liste. Lies an der Achse ab.', passt ? 'Jeder Balken endet bei der Zahl aus der Liste. Alles passt.' : `${namen[i]} hat in der Liste ${v[i]}. Der Balken endet aber bei ${gez[i]}.`, balken(namen, gez, je));
      }
    ]
  });

  const LINIEN = [['Schule', 'Markt', 'Bahnhof', 'Zoo'], ['Rathaus', 'Park', 'Schwimmbad', 'Kino'], ['Brücke', 'Post', 'Museum', 'Hafen']];
  const uhr = (h, m) => `${h}:${String(m).padStart(2, '0')}`;
  /** Fahrplan mit zwei Bussen. Alle Zeiten liegen in derselben Stunde h. */
  const fahrplan = (r, n) => {
    const halte = aus(r, LINIEN).slice(0, n), h = aus(r, [7, 8, 13, 14, 15]), m1 = [5 * z(r, 0, n === 3 ? 2 : 1)], ab = aus(r, [20, 25, 30]);
    for (let i = 1; i < n; i++) m1.push(m1[i - 1] + z(r, 3, n === 3 ? 8 : 7));
    const m2 = m1.map(m => m + ab);
    return { halte, h, m: [m1, m2], ab, bild: tab(['Haltestelle', 'Bus 1', 'Bus 2'], ...halte.map((x, i) => [x, uhr(h, m1[i]), uhr(h, m2[i])])) };
  };
  Fertig('daten3.tabelle', {
    merk: 'In der Tabelle suchst du die Zeile und die Spalte. Wo sie sich treffen, steht die Antwort.',
    clip: [
      ['Mia will mit dem Bus zum Schwimmbad. Wann fährt er?', tab(['Haltestelle', 'Bus 1', 'Bus 2'], ['Schule', '7:10', '7:40'], ['Markt', '7:18', '7:48'], ['Schwimmbad', '7:25', '7:55'])],
      ['Das ist ein Fahrplan. Jede Zeile ist eine Haltestelle, jede Spalte ein Bus.', tab(['Haltestelle', 'Bus 1', 'Bus 2'], ['Schule', '7:10', '7:40'], ['Markt', '7:18', '7:48'], ['Schwimmbad', '7:25', '7:55'])],
      ['Mia steht am Markt. Such zuerst die Zeile Markt.', tab(['Haltestelle', 'Bus 1', 'Bus 2'], ['Markt', '7:18', '7:48'])],
      ['Dann die Spalte Bus 1. Zeile und Spalte treffen sich bei 7:18 Uhr.', tab(['Haltestelle', 'Bus 1'], ['Schule', '7:10'], ['Markt', '7:18'], ['Schwimmbad', '7:25'])],
      ['Wann ist Bus 2 am Schwimmbad?', tab(['Haltestelle', 'Bus 1', 'Bus 2'], ['Schule', '7:10', '7:40'], ['Markt', '7:18', '7:48'], ['Schwimmbad', '7:25', '7:55']), { frage: ['7:55 Uhr', '7:48 Uhr'], ok: 0 }],
      ['Eine Spalte von oben nach unten zeigt den Weg von einem Bus.', tab(['Haltestelle', 'Bus 2'], ['Schule', '7:40'], ['Markt', '7:48'], ['Schwimmbad', '7:55'])],
      ['Von 7:18 Uhr bis 7:25 Uhr sind es 7 Minuten. So lange fährt Mia.', tab(['Haltestelle', 'Bus 1'], ['Markt', '7:18'], ['Schwimmbad', '7:25'])]
    ],
    zeig: [
      ['Was kostet die Tageskarte für ein Kind? Die Tabelle zeigt die Preise im Schwimmbad.', tab(['', '1 Stunde', 'Tageskarte'], ['Kind', '2 €', '4 €'], ['Erwachsener', '4 €', '7 €'])],
      ['Such zuerst die Zeile: Kind.', tab(['', '1 Stunde', 'Tageskarte'], ['Kind', '2 €', '4 €'])],
      ['Such dann die Spalte: Tageskarte.', tab(['', 'Tageskarte'], ['Kind', '4 €'], ['Erwachsener', '7 €'])],
      ['Zeile und Spalte treffen sich bei 4 €. So viel kostet die Tageskarte für ein Kind.']
    ],
    anders: [
      ['Ohne Tabelle brauchst du viele Sätze: Bus 1 fährt um 7:10 Uhr an der Schule ab.', { k: 'zitat', t: 'Bus 1 fährt um 7:10 Uhr an der Schule ab.' }],
      ['Und um 7:18 Uhr am Markt. Bus 2 fährt um 7:40 Uhr an der Schule ab. Das wird lang!', { k: 'zitat', t: 'Bus 1 ist um 7:18 Uhr am Markt. Bus 2 fährt um 7:40 Uhr an der Schule ab. Bus 2 ist um 7:48 Uhr am Markt.' }],
      ['Die Tabelle sagt dasselbe kürzer: links der Ort, oben der Bus, im Feld die Zeit.', tab(['Haltestelle', 'Bus 1', 'Bus 2'], ['Schule', '7:10', '7:40'], ['Markt', '7:18', '7:48'])]
    ],
    gen: [
      // Fahrplan lesen
      (s, r) => {
        const f = fahrplan(r, s === 1 ? 3 : 4), n = f.halte.length, k = z(r, 0, 1), i = z(r, 0, n - 1), j = (i + 1 + z(r, 0, n - 2)) % n, zeit = (b, x) => `${uhr(f.h, f.m[b][x])} Uhr`;
        if (s === 1) return wahl(r, `Wann fährt Bus ${k + 1} an der Haltestelle ${f.halte[i]} ab?`, zeit(k, i), [[zeit(1 - k, i), 'ablesen', `Das ist die Spalte von Bus ${2 - k}. Bleib in der Spalte von Bus ${k + 1}.`], [zeit(k, j), 'ablesen', `Das ist die Zeile ${f.halte[j]}. Such die Zeile ${f.halte[i]}.`]], 'Such erst die Zeile mit der Haltestelle. Geh dann in die Spalte vom Bus.', `In der Zeile ${f.halte[i]} steht bei Bus ${k + 1}: ${zeit(k, i)}.`, f.bild);
        if (s === 2) { const [p, l] = mische(r, f.halte.map((_, x) => x).filter(x => x !== i)); return wahl(r, `An welcher Haltestelle ist Bus ${k + 1} um ${zeit(k, i)}?`, f.halte[i], [[f.halte[p], 'ablesen', `An der Haltestelle ${f.halte[p]} ist Bus ${k + 1} um ${zeit(k, p)}.`], [f.halte[l], 'ablesen', `An der Haltestelle ${f.halte[l]} ist Bus ${k + 1} um ${zeit(k, l)}.`]], `Such die Zeit in der Spalte von Bus ${k + 1}. Lies dann links die Haltestelle ab.`, `${zeit(k, i)} steht bei Bus ${k + 1} in der Zeile ${f.halte[i]}.`, f.bild); }
        const name = aus(r, KINDER), ziel = n - 1, mitZwei = r() < .5, soll = mitZwei ? f.m[1][ziel] + z(r, 1, 3) : f.m[0][ziel] + z(r, 1, 6), gut = mitZwei ? 1 : 0;
        return wahl(r, `${name} will bis ${uhr(f.h, soll)} Uhr an der Haltestelle ${f.halte[ziel]} sein. Wann fährt der späteste passende Bus an der Haltestelle ${f.halte[0]} ab?`, zeit(gut, 0), [mitZwei ? [zeit(0, 0), 'ablesen', `Dieser Bus passt auch. Bus 2 fährt aber später und ist um ${zeit(1, ziel)} da.`] : [zeit(1, 0), 'ablesen', `Bus 2 ist erst um ${zeit(1, ziel)} da. Das ist zu spät.`], [zeit(gut, ziel), 'ablesen', `Das ist die Ankunft an der Haltestelle ${f.halte[ziel]}. Gefragt ist die Abfahrt an der Haltestelle ${f.halte[0]}.`]], `Schau in die Zeile ${f.halte[ziel]}: Welcher Bus ist bis ${uhr(f.h, soll)} Uhr dort?`, `Bus ${gut + 1} ist um ${zeit(gut, ziel)} an der Haltestelle ${f.halte[ziel]}. Er fährt um ${zeit(gut, 0)} an der Haltestelle ${f.halte[0]} ab.`, f.bild);
      },
      // Minuten aus dem Fahrplan
      (s, r) => {
        const f = fahrplan(r, s === 1 ? 3 : 4), n = f.halte.length, k = z(r, 0, 1), zeit = (b, x) => `${uhr(f.h, f.m[b][x])} Uhr`;
        if (s === 1 || (s === 2 && r() < .5)) {
          const i = z(r, 0, n - 2), j = z(r, i + 1, n - 1), d = f.m[k][j] - f.m[k][i];
          return zahl(`Wie viele Minuten braucht Bus ${k + 1} von der Haltestelle ${f.halte[i]} bis zur Haltestelle ${f.halte[j]}?`, d, 'min', 'Lies beide Zeiten in derselben Spalte ab. Zähle dann von der ersten zur zweiten.', `Bus ${k + 1}: ${f.halte[i]} ${zeit(k, i)}, ${f.halte[j]} ${zeit(k, j)}. Das sind ${d} Minuten.`, f.bild, {
            fallen: [[f.ab, 'ablesen', 'Das ist der Abstand zwischen Bus 1 und Bus 2. Bleib in einer Spalte.'], [f.m[k][j], 'schritt', `Um ${zeit(k, j)} kommt der Bus an. Gefragt ist, wie lange die Fahrt dauert.`], [f.m[k][j] + f.m[k][i], 'operation', 'Du hast die Minuten zusammengezählt. Gesucht ist der Unterschied.']],
            schritte: f.m[k][i] ? [[`Wie viele Minuten nach ${f.h} Uhr fährt der Bus an der Haltestelle ${f.halte[i]} ab?`, f.m[k][i]], [`Wie viele Minuten nach ${f.h} Uhr ist er an der Haltestelle ${f.halte[j]}?`, f.m[k][j]], ['Wie viele Minuten liegen dazwischen?', d]]
              : [[`Abfahrt um ${zeit(k, i)}. Wie viele Minuten später ist der Bus an der Haltestelle ${f.halte[j]}?`, d]] // Abfahrt zur vollen Stunde: keine Frage mit der Antwort 0
          });
        }
        const i = z(r, 0, n - 1);
        if (s === 2) return zahl(`Bus 1 ist weg. Wie viele Minuten später fährt Bus 2 an der Haltestelle ${f.halte[i]} ab?`, f.ab, 'min', `Bleib in der Zeile ${f.halte[i]}. Vergleiche die beiden Zeiten.`, `Bus 1: ${zeit(0, i)}. Bus 2: ${zeit(1, i)}. Das sind ${f.ab} Minuten später.`, f.bild, { fallen: [[f.m[0][n - 1] - f.m[0][0], 'ablesen', 'Das ist die Fahrzeit von Bus 1. Bleib in einer Zeile und vergleiche die Busse.'], [f.m[1][i], 'schritt', `Um ${zeit(1, i)} fährt Bus 2. Gefragt ist der Abstand zu Bus 1.`]] });
        const name = aus(r, KINDER), da = f.m[0][i] + z(r, 2, f.ab - 3);
        return zahl(`${name} kommt um ${uhr(f.h, da)} Uhr zur Haltestelle ${f.halte[i]}. Wie viele Minuten dauert es bis zum nächsten Bus?`, f.m[1][i] - da, 'min', 'Welcher Bus ist schon weg? Welcher kommt noch?', `Bus 1 ist um ${zeit(0, i)} schon weg. Bus 2 kommt um ${zeit(1, i)}. Von ${uhr(f.h, da)} Uhr bis dahin sind es ${f.m[1][i] - da} Minuten.`, f.bild, {
          fallen: [[da - f.m[0][i], 'ablesen', `Bus 1 ist um ${zeit(0, i)} schon weg. Der nächste Bus ist Bus 2.`], [f.ab, 'schritt', `So weit liegen die Busse auseinander. ${name} kommt aber erst um ${uhr(f.h, da)} Uhr.`]],
          schritte: [[`Wie viele Minuten nach ${f.h} Uhr fährt Bus 2 an der Haltestelle ${f.halte[i]} ab?`, f.m[1][i]], [`${name} ist ${da} Minuten nach ${f.h} Uhr da. Wie lange dauert es noch?`, f.m[1][i] - da]]
        });
      },
      // Tabelle mit Zeilen und Spalten
      (s, r) => {
        const klassen = ['3a', '3b', '3c'], m = klassen.map(() => z(r, 9, 14)), j = klassen.map(() => z(r, 9, 14)), i = z(r, 0, 2), k = (i + 1) % 3, bild = tab(['Klasse', 'Mädchen', 'Jungen'], ...klassen.map((x, y) => [x, `${m[y]}`, `${j[y]}`])), mae = r() < .5, [a, b, wer, andere] = mae ? [m, j, 'Mädchen', 'Jungen'] : [j, m, 'Jungen', 'Mädchen'];
        if (s === 1) return zahl(`Wie viele ${wer} sind in der Klasse ${klassen[i]}?`, a[i], '', `Such die Zeile ${klassen[i]}. Geh dann in die Spalte ${wer}.`, `In der Zeile ${klassen[i]} steht bei ${wer}: ${a[i]}.`, bild, { fallen: [[b[i], 'ablesen', `Das sind die ${andere}. Geh in die Spalte ${wer}.`], [a[k], 'ablesen', `Das ist die Zeile ${klassen[k]}. Such die Zeile ${klassen[i]}.`]] });
        if (s === 2) return zahl(`Wie viele Kinder sind in der Klasse ${klassen[i]}?`, m[i] + j[i], '', 'Zu einer Klasse gehören Mädchen und Jungen. Bleib in einer Zeile.', `Zeile ${klassen[i]}: ${m[i]} Mädchen + ${j[i]} Jungen = ${m[i] + j[i]} Kinder.`, bild, { fallen: [[m[i], 'schritt', 'Das sind nur die Mädchen. Die Jungen gehören auch zur Klasse.'], [j[i], 'schritt', 'Das sind nur die Jungen. Die Mädchen gehören auch zur Klasse.'], [m[k] + j[k], 'ablesen', `Das ist die Zeile ${klassen[k]}. Such die Zeile ${klassen[i]}.`]], schritte: [[`Wie viele Mädchen sind in der ${klassen[i]}?`, m[i]], [`Wie viele Jungen sind in der ${klassen[i]}?`, j[i]], ['Wie viele Kinder sind das zusammen?', m[i] + j[i]]] });
        const summe = a[0] + a[1] + a[2];
        return zahl(`Wie viele ${wer} sind es in allen drei Klassen zusammen?`, summe, '', `Bleib in der Spalte ${wer}. Zähle alle drei Zahlen zusammen.`, `Spalte ${wer}: ${a.join(' + ')} = ${summe}.`, bild, { fallen: [[m[0] + j[0], 'ablesen', `Du hast eine Zeile addiert. Gefragt ist die Spalte ${wer}.`], [a[0] + a[1], 'schritt', 'Es fehlt noch die Klasse 3c.'], [b[0] + b[1] + b[2], 'ablesen', `Das ist die Spalte ${andere}. Gefragt sind die ${wer}.`]], schritte: [[`Wie viele ${wer} sind es in der 3a und 3b zusammen?`, a[0] + a[1]], [`Jetzt noch die ${a[2]} aus der 3c dazu.`, summe]] });
      }
    ]
  });

  const FNAME = { blau: 'Blau', gelb: 'Gelb', pink: 'Pink', green: 'Grün' };
  const rad = (r, anz) => ({ k: 'wheel', cells: mische(r, Object.entries(anz).flatMap(([c, n]) => Array(n).fill(c))) });
  const beutel = (red, blue) => ({ k: 'balls', red, blue });
  Fertig('daten3.chance', {
    merk: 'Wovon mehr da ist, das kommt wahrscheinlicher. Sicher ist es trotzdem nicht.',
    clip: [
      ['Im Beutel sind 6 rote und 2 blaue Kugeln. Du ziehst blind.', beutel(6, 2)],
      ['Welche Farbe ziehst du wohl eher?', beutel(6, 2), { frage: ['Rot', 'Blau'], ok: 0 }],
      ['Rot! Es gibt mehr rote Kugeln. Darum ist Rot wahrscheinlicher.', beutel(6, 2)],
      ['Blau ist weniger wahrscheinlich, aber möglich. Manchmal kommt Blau.', beutel(6, 2)],
      ['Beim Glücksrad zählst du Felder: 5 gelbe, 3 blaue. Gelb ist wahrscheinlicher.', { k: 'wheel', cells: ['gelb', 'blau', 'gelb', 'gelb', 'blau', 'gelb', 'blau', 'gelb'] }],
      ['Gleich viele Felder? Dann sind beide Farben gleich wahrscheinlich.', { k: 'wheel', cells: ['gelb', 'blau', 'gelb', 'blau', 'gelb', 'blau', 'gelb', 'blau'] }],
      ['Frag immer: Wovon gibt es mehr? Das kommt eher dran.', beutel(6, 2)]
    ],
    zeig: [
      ['Das Rad hat 8 gleich große Felder. Bleibt der Zeiger eher auf Pink oder auf Grün stehen?', { k: 'wheel', cells: ['green', 'green', 'pink', 'green', 'green', 'green', 'pink', 'green'] }],
      ['Zähle die pinken Felder: 2. Zähle die grünen Felder: 6.', { k: 'wheel', cells: ['green', 'green', 'pink', 'green', 'green', 'green', 'pink', 'green'] }],
      ['6 ist mehr als 2. Für Grün gibt es mehr Felder, auf denen der Zeiger landen kann.'],
      ['Grün ist wahrscheinlicher. Pink ist weniger wahrscheinlich, aber möglich.']
    ],
    anders: [
      ['Probier es aus: Zieh 20-mal eine Kugel und leg sie jedes Mal wieder zurück.', beutel(6, 2)],
      ['Mach für jede gezogene Kugel einen Strich. So könnte deine Liste aussehen.', striche(['Rot', 'Blau'], [15, 5])],
      ['Rot kam viel öfter. Das passt: Von Rot sind mehr Kugeln im Beutel.']
    ],
    gen: [
      // Kugeln im Beutel
      (s, r) => {
        const ROT = 'Rot', BLAU = 'Blau', GLEICH = 'Beide gleich wahrscheinlich';
        if (s === 3) {
          const a = z(r, 4, 9), art = z(r, 0, 2), UN = 'unmöglich', MOE = 'möglich, aber wenig wahrscheinlich', SI = 'sicher';
          if (art === 0) return wahl(r, `Im Beutel sind ${a} rote Kugeln und keine blaue. Eine blaue Kugel zu ziehen ist …`, UN, [[MOE, 'begriff', 'Im Beutel ist keine einzige blaue Kugel. Was nicht drin ist, kannst du nicht ziehen.'], [SI, 'begriff', 'Sicher ist hier Rot. Eine blaue Kugel gibt es gar nicht.']], 'Gibt es im Beutel überhaupt eine blaue Kugel?', 'Es ist keine blaue Kugel im Beutel. Also ist Blau unmöglich.', beutel(a, 0));
          if (art === 1) return wahl(r, `Im Beutel sind ${a} rote Kugeln und keine blaue. Eine rote Kugel zu ziehen ist …`, SI, [[MOE, 'begriff', 'Alle Kugeln sind rot. Etwas anderes als Rot kann gar nicht kommen.'], [UN, 'begriff', 'Unmöglich ist hier Blau. Rote Kugeln gibt es genug.']], 'Welche Farben kannst du überhaupt ziehen?', 'Alle Kugeln sind rot. Also ziehst du sicher eine rote.', beutel(a, 0));
          return wahl(r, `Im Beutel sind ${a} rote Kugeln und 1 blaue. Die blaue Kugel zu ziehen ist …`, MOE, [[UN, 'begriff', 'Eine blaue Kugel ist im Beutel. Also kann sie auch gezogen werden.'], [SI, 'begriff', `Sicher wäre es nur, wenn alle Kugeln blau wären. ${a} sind rot.`]], 'Ist eine blaue Kugel im Beutel? Und wie viele rote sind es?', `Eine blaue Kugel gegen ${a} rote: Blau ist möglich, aber weniger wahrscheinlich als Rot.`, beutel(a, 1));
        }
        const gleich = s === 2 && r() < .34, a = z(r, 2, 8), b = gleich ? a : s === 1 ? (a > 5 ? z(r, 1, a - 3) : z(r, a + 3, a + 5)) : (r() < .5 && a > 2 ? a - 1 : a + 1), mehr = a > b ? ROT : BLAU, wenig = a > b ? BLAU : ROT;
        if (gleich) return wahl(r, `Im Beutel sind ${a} rote und ${b} blaue Kugeln. Du ziehst eine, ohne hinzusehen. Welche Farbe ist wahrscheinlicher?`, GLEICH, [[ROT, 'ablesen', 'Vergleiche die Zahlen: Gibt es von einer Farbe wirklich mehr Kugeln?'], [BLAU, 'ablesen', 'Vergleiche die Zahlen: Gibt es von einer Farbe wirklich mehr Kugeln?']], 'Zähle die roten und die blauen Kugeln. Gibt es von einer Farbe mehr?', `Es sind ${a} rote und ${b} blaue Kugeln. Gleich viele heißt: gleich wahrscheinlich.`, beutel(a, b));
        return wahl(r, `Im Beutel sind ${a} rote und ${b} blaue Kugeln. Du ziehst eine, ohne hinzusehen. Welche Farbe ist wahrscheinlicher?`, mehr, [[wenig, 'begriff', `Von ${wenig} sind weniger Kugeln da. Wovon mehr da ist, das kommt wahrscheinlicher.`], [GLEICH, 'begriff', `Gleich wahrscheinlich wäre es nur bei gleich vielen Kugeln. Es sind ${a} und ${b}.`]], 'Zähle die roten und die blauen Kugeln. Gibt es von einer Farbe mehr?', `Es sind ${a} rote und ${b} blaue Kugeln. Von ${mehr} gibt es mehr. Also ist ${mehr} wahrscheinlicher.`, beutel(a, b));
      },
      // Glücksrad
      (s, r) => {
        const [c1, c2, c3] = mische(r, FARBEN), N = FNAME, kl = c => N[c].toLowerCase(), GLEICH = 'Beide gleich wahrscheinlich';
        if (s === 1) { const n = aus(r, [6, 8, 10]), a = z(r, n / 2 + 1, n - 1), b = n - a; return wahl(r, 'Das Glücksrad wird gedreht. Auf welcher Farbe bleibt der Zeiger wahrscheinlicher stehen?', N[c1], [[N[c2], 'begriff', `Nur ${b} von ${n} Feldern ${b === 1 ? 'ist' : 'sind'} ${kl(c2)}. Wie viele Felder hat die andere Farbe?`], [GLEICH, 'begriff', `Gleich wahrscheinlich wäre es bei gleich vielen Feldern. Es sind ${a} und ${b}.`]], 'Zähle die Felder jeder Farbe. Wovon gibt es mehr?', `${a} Felder sind ${kl(c1)}, nur ${b} ${b === 1 ? 'ist' : 'sind'} ${kl(c2)}. Also ist ${N[c1]} wahrscheinlicher.`, rad(r, { [c1]: a, [c2]: b })); }
        if (s === 2) { const [a, b, c] = aus(r, [[5, 2, 1], [4, 3, 1], [5, 3, 2], [6, 3, 1], [5, 4, 3], [6, 4, 2], [7, 3, 2]]), n = a + b + c, viel = r() < .5; return viel
          ? wahl(r, 'Das Glücksrad wird gedreht. Welche Farbe ist am wahrscheinlichsten?', N[c1], [[N[c2], 'ablesen', `${N[c2]} hat ${b} Felder. Eine andere Farbe hat mehr.`], [N[c3], 'begriff', `${N[c3]} hat die wenigsten Felder. Am wahrscheinlichsten ist die Farbe mit den meisten.`]], 'Zähle die Felder jeder Farbe. Welche Farbe hat die meisten?', `Von ${n} Feldern sind ${a} ${kl(c1)}, ${b} ${kl(c2)} und ${c} ${kl(c3)}. ${N[c1]} hat die meisten.`, rad(r, { [c1]: a, [c2]: b, [c3]: c }))
          : wahl(r, 'Das Glücksrad wird gedreht. Welche Farbe ist am wenigsten wahrscheinlich?', N[c3], [[N[c2], 'ablesen', `${N[c2]} hat ${b} Felder. Eine andere Farbe hat noch weniger.`], [N[c1], 'begriff', `${N[c1]} hat die meisten Felder. Gesucht ist die Farbe mit den wenigsten.`]], 'Zähle die Felder jeder Farbe. Welche Farbe hat die wenigsten?', `Von ${n} Feldern sind ${a} ${kl(c1)}, ${b} ${kl(c2)} und ${c} ${kl(c3)}. ${N[c3]} hat die wenigsten.`, rad(r, { [c1]: a, [c2]: b, [c3]: c })); }
        const [n1, n2] = mische(r, KINDER), [a, b, c] = aus(r, [[5, 3, 2], [4, 2, 2], [6, 4, 2], [5, 2, 1], [6, 3, 1], [7, 3, 2], [4, 3, 3], [5, 4, 3], [3, 2, 2]]), zus = b + c, gut = a > zus ? n1 : a < zus ? n2 : GLEICH;
        const falsch = [[n1, 'schritt', `${N[c1]} hat die meisten Felder. Zähle aber ${N[c2]} und ${N[c3]} zusammen.`], [n2, 'schritt', `Zähle nach: Wie viele Felder haben ${N[c2]} und ${N[c3]} zusammen? Wie viele hat ${N[c1]}?`], [GLEICH, 'rechnen', `Zähle nach: Sind es für ${N[c1]} wirklich so viele Felder wie für ${N[c2]} und ${N[c3]} zusammen?`]].filter(f => f[0] !== gut);
        return wahl(r, `${n1} gewinnt bei ${N[c1]}. ${n2} gewinnt bei ${N[c2]} oder ${N[c3]}. Wer gewinnt wahrscheinlicher?`, gut, a === zus ? [[n1, 'schritt', `Zähle nach: Wie viele Felder haben ${N[c2]} und ${N[c3]} zusammen?`], [n2, 'rechnen', `Zähle nach: Wie viele Felder hat ${N[c1]}? Wie viele haben die beiden anderen zusammen?`]] : falsch, `Zähle die Felder für ${n1}. Zähle dann beide Farben von ${n2} zusammen.`, `${n1}: ${a} Felder. ${n2}: ${b} + ${c} = ${zus} Felder. ${a === zus ? 'Gleich viele, also gleich wahrscheinlich.' : `${gut} hat mehr Felder.`}`, rad(r, { [c1]: a, [c2]: b, [c3]: c }));
      },
      // Rad selbst färben, begründen
      (s, r) => {
        if (s === 1) { const n = aus(r, [6, 8, 10, 12]); return T('wheel', `Das Rad hat ${n} Felder. Färbe es so, dass Blau und Gelb gleich wahrscheinlich sind.`, 'Gleich wahrscheinlich heißt: gleich viele Felder für jede Farbe.', `Die Hälfte von ${n} ist ${n / 2}. Mit ${n / 2} blauen und ${n / 2} gelben Feldern sind beide gleich wahrscheinlich.`, { n, colors: ['gelb', 'blau'], goal: { blau: n / 2 } }); }
        if (s === 2) { const n = aus(r, [6, 8, 10]), k = aus(r, [2, 4]), art = z(r, 0, 2);
          if (art === 0) return T('wheel', `Das Rad hat ${n} Felder. Färbe es so, dass Blau sicher ist.`, 'Sicher heißt: Der Zeiger kann nur auf Blau stehen bleiben.', `Sicher ist Blau nur, wenn alle ${n} Felder blau sind.`, { n, colors: ['gelb', 'blau'], goal: { blau: n } });
          if (art === 1) return T('wheel', `Das Rad hat ${n} Felder. Blau soll genau ${k} Felder mehr haben als Gelb. Färbe das Rad.`, `Fang mit gleich vielen an. Färbe dann noch ${k / 2 === 1 ? 'ein Feld' : `${k / 2} Felder`} um.`, `${(n + k) / 2} blaue und ${(n - k) / 2} gelbe Felder: Das sind ${k} mehr. Blau ist dann wahrscheinlicher.`, { n, colors: ['gelb', 'blau'], goal: { blau: (n + k) / 2 } });
          return T('wheel', `Das Rad hat ${n} Felder. Färbe es so, dass Blau möglich ist, aber so unwahrscheinlich wie es geht.`, 'Möglich heißt: Es gibt mindestens ein blaues Feld.', `Mit nur 1 blauen Feld ist Blau möglich. Weniger geht nicht, denn ohne blaues Feld wäre Blau unmöglich.`, { n, colors: ['gelb', 'blau'], goal: { blau: 1 } }); }
        const name = aus(r, KINDER), a = z(r, 5, 8), b = z(r, 2, a - 2), rotMehr = r() < .5, [rot, blau] = rotMehr ? [a, b] : [b, a], mehr = rotMehr ? 'Rot' : 'Blau', wenig = rotMehr ? 'Blau' : 'Rot', oft = rotMehr ? 'Blau' : 'Rot';
        return wahl(r, `${rot} rote und ${blau} blaue Kugeln. ${name} hat dreimal ${oft} gezogen und immer zurückgelegt. Was ist beim nächsten Zug wahrscheinlicher?`, `${mehr}, denn davon gibt es mehr Kugeln.`, [[`${oft}, denn ${oft} hat gerade Glück.`, 'regel', 'Der Beutel merkt sich nicht, was vorher kam. Es zählt nur, wovon mehr drin ist.'], ['Beide gleich, denn es ist Zufall.', 'begriff', 'Zufall heißt nicht gleich wahrscheinlich. Wovon mehr da ist, das kommt eher.']], 'Was liegt jetzt im Beutel? Nur das zählt für den nächsten Zug.', `Im Beutel sind wieder ${rot} rote und ${blau} blaue Kugeln. Von ${mehr} gibt es mehr, also ist ${mehr} wahrscheinlicher als ${wenig}.`, beutel(rot, blau));
      }
    ]
  });

  // Dinge zum Kombinieren: [Satz, Mehrzahl 1, Mehrzahl 2, Einzahl 1 (wen?), Einzahl 2 (wen?), Kurzname 1, Kurzname 2]
  const KOMBIS = [
    [(n, a, b) => `${n} hat ${a} Hosen und ${b} Pullis.`, 'Hosen', 'Pullis', 'eine Hose', 'einen Pulli', 'Hose', 'Pulli'],
    [(n, a, b) => `${n} hat ${a} Mützen und ${b} Schals.`, 'Mützen', 'Schals', 'eine Mütze', 'einen Schal', 'Mütze', 'Schal'],
    [(n, a, b) => `In der Eisdiele gibt es ${a} Waffeln und ${b} Eissorten.`, 'Waffeln', 'Eissorten', 'eine Waffel', 'eine Sorte', 'Waffel', 'Sorte'],
    [(n, a, b) => `Im Spiel gibt es ${a} Figuren und ${b} Hüte.`, 'Figuren', 'Hüte', 'eine Figur', 'einen Hut', 'Figur', 'Hut'],
    [(n, a, b) => `In der Mensa gibt es ${a} Nudelsorten und ${b} Soßen.`, 'Nudelsorten', 'Soßen', 'eine Nudelsorte', 'eine Soße', 'Nudel', 'Soße']
  ];
  const wem = t => t.endsWith('e') ? t + 'n' : t; // Mehrzahl im Wem-Fall: mit den Hüten
  Fertig('daten3.kombi', {
    merk: 'Halte eins fest und wechsle das andere durch. Dann hilft Mal: 3 Hosen · 4 Pullis = 12.',
    clip: [
      ['Lena hat 3 Hosen und 4 Pullis. Was kann sie anziehen?', tab(['3 Hosen', '4 Pullis'], ['blau', 'rot'], ['grau', 'gelb'], ['schwarz', 'grün'], ['', 'pink'])],
      ['Beim wilden Probieren vergisst man oft etwas. Besser geht es mit Plan.', big('? ? ?')],
      ['Halte die blaue Hose fest. Dazu passt jeder der 4 Pullis.', tab(['Hose', 'Pulli'], ['blau', 'rot'], ['blau', 'gelb'], ['blau', 'grün'], ['blau', 'pink'])],
      ['Jeder Punkt ist eine Möglichkeit. Graue Hose: wieder 4. Und die schwarze Hose?', { k: 'punkte', feld: [2, 4] }, { frage: ['auch 4', 'nur 3'], ok: 0 }],
      ['3 Hosen, jede mit 4 Pullis: 4 + 4 + 4 = 12 Möglichkeiten.', { k: 'punkte', feld: [3, 4] }],
      ['Das ist eine Malaufgabe: 3 · 4 = 12. So zählst du geschickt.', big('3 · 4 = 12')]
    ],
    zeig: [
      ['Eis gibt es im Becher oder in der Waffel. Dazu eine Sorte: Schoko, Vanille oder Erdbeere.', tab(['', 'Schoko', 'Vanille', 'Erdbeere'], ['Becher', '', '', ''], ['Waffel', '', '', ''])],
      ['Mach eine Tabelle: links Becher und Waffel, oben die 3 Sorten.', tab(['', 'Schoko', 'Vanille', 'Erdbeere'], ['Becher', '', '', ''], ['Waffel', '', '', ''])],
      ['Jedes Feld ist eine Möglichkeit. In jeder Zeile sind 3 Felder.', tab(['', 'Schoko', 'Vanille', 'Erdbeere'], ['Becher', '1', '2', '3'], ['Waffel', '4', '5', '6'])],
      ['2 Zeilen mit je 3 Feldern: 2 · 3 = 6 Möglichkeiten.', big('2 · 3 = 6')]
    ],
    anders: [
      ['Schreib alle Möglichkeiten geordnet auf. Erst alles mit B für Becher: BS, BV, BE.', reihe('BS', 'BV', 'BE')],
      ['Dann alles mit W für Waffel: WS, WV, WE.', reihe('BS', 'BV', 'BE', 'WS', 'WV', 'WE')],
      ['Zähl nach: 6. Mit dieser Ordnung fehlt keine Möglichkeit und keine ist doppelt.']
    ],
    gen: [
      (s, r) => {
        const [satz, viele1, viele2, ein1, ein2, kurz1, kurz2] = aus(r, KOMBIS), name = aus(r, KINDER), a = s === 1 ? 2 : z(r, 3, s === 2 ? 4 : 5), b = s === 1 ? z(r, 2, 4) : z(r, 3, s === 2 ? 5 : 6), n = a * b, alle = a === 2 ? 'beiden' : `allen ${a}`;
        if (s === 3 && r() < .5) return zahl(`${satz(name, a, b)} Jetzt kommt 1 ${kurz2} dazu. Wie viele neue Möglichkeiten gibt es dadurch?`, a, '', `Wozu passt das Neue? Zähle die ${viele1}.`, `Das Neue passt zu allen ${a} ${viele1}. Das sind ${a} neue Möglichkeiten.`, tab([viele1, viele2], [`${a}`, `${b} + 1`]), { fallen: [[1, 'schritt', `Das Neue passt nicht nur einmal. Es passt zu allen ${viele1}.`], [b + 1, 'ablesen', `So viele ${viele2} gibt es dann. Gefragt sind die neuen Möglichkeiten.`], [a * (b + 1), 'schritt', 'So viele Möglichkeiten sind es dann insgesamt. Gefragt sind nur die neuen.']] });
        if (s === 3) return zahl(`Es gibt ${a} ${viele1}. Zusammen mit den ${wem(viele2)} sind es ${n} Möglichkeiten. Wie viele ${viele2} gibt es?`, b, '', `Jede Möglichkeit hat ${ein1} und ${ein2}. Überlege: ${a} · ▢ = ${n}.`, `${a} · ${b} = ${n}. Also gibt es ${b} ${viele2}.`, big(`${a} · ▢ = ${n}`), { fallen: [[n - a, 'operation', `Die Möglichkeiten entstehen durch Malnehmen: ${a} · ▢ = ${n}.`], [n, 'ablesen', `${n} sind alle Möglichkeiten. Gefragt sind nur die ${viele2}.`], [n * a, 'operation', `Es sind weniger ${viele2} als Möglichkeiten. Überlege: ${a} · ▢ = ${n}.`]], schritte: [[`Welche Zahl passt? ${a} · ▢ = ${n}`, b]] });
        const bild = s === 1 ? tab(['', ...Array.from({ length: b }, (_, i) => `${kurz2} ${i + 1}`)], ...Array.from({ length: a }, (_, i) => [`${kurz1} ${i + 1}`, ...Array(b).fill('')])) : reihe(...Array.from({ length: b }, (_, i) => `${kurz1[0]}1 ${kurz2[0]}${i + 1}`), '…');
        return zahl(`${satz(name, a, b)} Wie viele Möglichkeiten gibt es, ${ein1} und ${ein2} zu wählen?`, n, '', s === 1 ? 'Jedes leere Feld in der Tabelle ist eine Möglichkeit.' : `Halte zuerst ${ein1} fest. Wie viele Möglichkeiten gibt es dann? So ist es bei ${alle} ${viele1}.`, `Halte ${ein1} fest: Dazu gibt es ${b} ${viele2}. So ist es bei ${alle} ${viele1}: ${a} · ${b} = ${n}.`, bild, {
          fallen: [[a + b, 'operation', `Du hast zusammengezählt. Bei ${alle} ${viele1} hast du aber ${b} ${viele2} zur Wahl: ${a} · ${b}.`], [b, 'schritt', `So viele sind es, wenn du nur ${ein1} nimmst. Es gibt aber ${a} ${viele1}.`], [a, 'schritt', `So viele ${viele1} gibt es. Jedes Mal hast du aber noch ${b} ${viele2} zur Wahl.`]],
          schritte: [[`Du nimmst nur ${ein1}. Wie viele Möglichkeiten gibt es dann?`, b], [`Es sind ${a} ${viele1}. Wie viele Möglichkeiten sind es zusammen?`, n]]
        });
      },
      // Welche Karte fehlt in der Liste?
      (s, r) => {
        const B = ['A', 'B', 'C'].slice(0, s === 1 ? 2 : 3), Z = [1, 2, 3, 4].slice(0, s === 3 ? 4 : 3), alle = B.flatMap(b => Z.map(n => `${b}${n}`)), fehlt = aus(r, alle), da = alle.filter(k => k !== fehlt), doppelt = aus(r, da), gibtsNicht = r() < .5 ? `${fehlt[0]}${Z.length + 1}` : `${'ABCD'[B.length]}${fehlt[1]}`;
        return wahl(r, `Karten haben einen Buchstaben (${B.join(', ')}) und eine Zahl (${Z.join(', ')}). Welche Karte fehlt in der Liste?`, fehlt, [[doppelt, 'ablesen', `${doppelt} steht schon in der Liste. Geh die Liste geordnet durch.`], [gibtsNicht, 'begriff', `${gibtsNicht} kann es nicht geben. Es gibt nur ${B.join(', ')} und ${Z.join(', ')}.`]], `Geh geordnet vor: erst alle Karten mit ${B[0]}, dann alle mit ${B[1]}.`, `Zu ${fehlt[0]} gehören ${Z.map(n => `${fehlt[0]}${n}`).join(', ')}. In der Liste fehlt ${fehlt}.`, reihe(...(s === 1 ? da : mische(r, da))));
      },
      // Tabelle: mit jedem Teil kommen gleich viele Möglichkeiten dazu
      (s, r) => {
        const [, viele1, viele2, ein1] = aus(r, KOMBIS), b = z(r, 2, s === 1 ? 4 : 6), bis = s === 1 ? 3 : s === 2 ? 4 : 5;
        return T('tabelle', `Es gibt ${b} ${viele2}. Wie viele Möglichkeiten sind es mit 1 bis ${bis} ${viele1}? Fülle die Tabelle.`, `Von Spalte zu Spalte kommen immer ${b} Möglichkeiten dazu.`, `Kommt ${ein1} dazu, passt sie zu ${b === 2 ? 'beiden' : `allen ${b}`} ${wem(viele2)}. Darum kommen jedes Mal ${b} dazu: ${Array.from({ length: bis }, (_, i) => (i + 1) * b).join(', ')}. Das ist die Reihe mit ${b}.`, { rows: [[viele1, ...Array.from({ length: bis }, (_, i) => `${i + 1}`)], ['Möglichkeiten', `${b}`, ...Array.from({ length: bis - 1 }, (_, i) => `?${(i + 2) * b}`)]] });
      }
    ]
  });

  // Päckchen: n Aufgaben, bei denen sich die Zahlen gleichmäßig ändern
  const paeckchen = (op, a, b, da, db, n = 4) => Array.from({ length: n }, (_, i) => { const x = a + i * da, y = b + i * db; return [x, y, op === '+' ? x + y : op === '−' ? x - y : x * y]; });
  const aendert = (d, wer) => d === 0 ? `${wer} bleibt gleich` : `${wer} wird immer um ${Math.abs(d)} ${d > 0 ? 'größer' : 'kleiner'}`;
  /** Warum sich das Ergebnis so ändert */
  const grund = (op, da, db) => {
    if (op === '+') return da + db === 0 ? 'Was bei der einen Zahl dazukommt, geht bei der anderen weg.' : da > 0 && db > 0 ? `Beide Zahlen werden größer: ${da} und ${db} dazu sind ${da + db} mehr.` : da && db ? `Es kommen ${Math.max(da, db)} dazu und ${-Math.min(da, db)} gehen weg. Das sind ${Math.abs(da + db)} ${da + db > 0 ? 'mehr' : 'weniger'}.` : da + db > 0 ? 'Wird bei plus eine Zahl größer, wird auch die Summe größer.' : 'Wird bei plus eine Zahl kleiner, wird auch die Summe kleiner.';
    if (da === db) return 'Beide Zahlen ändern sich gleich. Ihr Unterschied bleibt derselbe.';
    if (da > db && db > 0) return `Die erste Zahl wächst um ${da}. Es ${ein(db, 'wird', 'werden')} aber ${db} mehr weggenommen. Also bleiben ${da - db} mehr übrig.`;
    if (da && db) return 'Beide Zahlen ändern sich. Schau auf beide.';
    if (db > 0) return 'Es wird mehr weggenommen. Dann bleibt weniger übrig.';
    if (db < 0) return 'Es wird weniger weggenommen. Dann bleibt mehr übrig.';
    return da > 0 ? 'Die erste Zahl wird größer. Dann bleibt auch mehr übrig.' : 'Die erste Zahl wird kleiner. Dann bleibt auch weniger übrig.';
  };
  const knapp = t => t.replace(/^Die erste Zahl wird (größer|kleiner)\. /, ''); // steht im Satz davor schon da
  const MUSTER = [
    [['+', 1, 0], ['+', 0, 1], ['+', 10, 0], ['+', 2, 0], ['+', 0, 5]],
    [['−', 1, 0], ['−', 0, 1], ['−', 0, 10], ['+', 1, -1], ['−', 1, 1], ['−', 10, 0], ['+', -1, 0]],
    [['+', 10, 1], ['+', 100, -10], ['−', 10, 1], ['+', 5, -5], ['−', 10, 10], ['−', 0, -1], ['−', -10, 0]]
  ];
  const start = (r, s, op, da = 0) => s === 3 ? [z(r, da > 10 ? 21 : 41, da > 10 ? 38 : 68) * 10 + z(r, 1, 9), // bei + 100 kleiner anfangen, damit alles unter 1000 bleibt
    z(r, 12, 19) * 10 + z(r, 1, 6)] : op === '+' ? [z(r, 21, 60), z(r, 11, 30)] : [z(r, 71, 95), z(r, 11, 30)];
  Fertig('daten3.muster', {
    merk: 'Schau, wie sich die Zahlen von Aufgabe zu Aufgabe ändern. Dann kennst du das nächste Ergebnis.',
    clip: [
      ['Ein Päckchen Aufgaben. Siehst du, was sich ändert?', big(['23 + 14 = 37', '24 + 14 = 38', '25 + 14 = 39'])],
      ['Die erste Zahl wird immer um 1 größer. Die zweite bleibt gleich.', big(['[23] + 14 = 37', '[24] + 14 = 38', '[25] + 14 = 39'])],
      ['Darum wird auch das Ergebnis immer um 1 größer: 37, 38, 39.', big(['23 + 14 = [37]', '24 + 14 = [38]', '25 + 14 = [39]'])],
      ['Die nächste Aufgabe heißt 26 + 14. Was kommt heraus?', big(['24 + 14 = 38', '25 + 14 = 39', '26 + 14 = ?']), { frage: ['40', '41'], ok: 0 }],
      ['40. Du musst nicht neu rechnen. Das Muster verrät es dir.', big(['25 + 14 = 39', '26 + 14 = [40]'])],
      ['Neues Päckchen: Eine Zahl wird um 1 größer, die andere um 1 kleiner.', big(['23 + 14 = 37', '24 + 13 = 37', '25 + 12 = 37'])],
      ['Was dazukommt, geht wieder weg. Das Ergebnis bleibt immer 37.', big(['23 + 14 = [37]', '24 + 13 = [37]', '25 + 12 = [37]'])]
    ],
    zeig: [
      ['Schau genau hin: Was ändert sich in diesem Päckchen?', big(['50 − 21 = 29', '50 − 22 = 28', '50 − 23 = 27'])],
      ['Die erste Zahl bleibt 50. Es wird immer 1 mehr weggenommen.', big(['50 − [21] = 29', '50 − [22] = 28', '50 − [23] = 27'])],
      ['Wer mehr wegnimmt, behält weniger. Das Ergebnis wird immer um 1 kleiner.', big(['50 − 21 = [29]', '50 − 22 = [28]', '50 − 23 = [27]'])],
      ['Also geht es weiter mit 50 − 24 = 26.', big(['50 − 23 = 27', '50 − 24 = [26]'])]
    ],
    anders: [
      ['Leg 5 rote und 3 blaue Plättchen. Zusammen sind es 8.', { k: 'feld', rot: 5, blau: 3 }],
      ['Dreh ein blaues Plättchen um. Jetzt sind es 6 rote und 2 blaue. Es sind immer noch 8.', { k: 'feld', rot: 6, blau: 2 }],
      ['Kein Plättchen kam dazu, keins ging weg. Darum bleibt das Ergebnis gleich.', big(['5 + 3 = 8', '6 + 2 = 8', '7 + 1 = 8'])]
    ],
    gen: [
      // Das nächste Ergebnis
      (s, r) => {
        if (s === 3 && r() < .4) {
          const b = z(r, 3, 9), a = z(r, 2, 6), P = paeckchen('·', a, b, 1, 0), c = P[3][2];
          return zahl('Wie heißt das Ergebnis der letzten Aufgabe? Nutze das Muster.', c, '', 'Um wie viel wachsen die Ergebnisse von Aufgabe zu Aufgabe?', `Die erste Zahl wird um 1 größer. Es kommt jedes Mal eine ${b} dazu: ${P[2][2]} + ${b} = ${c}.`, big([...P.slice(0, 3).map(([x, y, e]) => `${x} · ${y} = ${e}`), `${P[3][0]} · ${b} = ?`]), { fallen: [[P[2][2] + 1, 'regel', 'Bei mal kommt jedes Mal die ganze zweite Zahl dazu, nicht nur 1.'], [P[2][2], 'schritt', 'Das ist das Ergebnis der dritten Aufgabe. Gesucht ist die vierte.'], [P[2][2] + a + 3, 'regel', 'Es kommt immer die zweite Zahl dazu, nicht die erste.']] });
        }
        const [op, da, db] = aus(r, MUSTER[s - 1]), [a, b] = start(r, s, op, da), P = paeckchen(op, a, b, da, db), D = P[1][2] - P[0][2], c = P[3][2], vor = P[2][2];
        return zahl('Wie heißt das Ergebnis der letzten Aufgabe? Nutze das Muster.', c, '', 'Vergleiche die Aufgaben von oben nach unten. Was ändert sich, was bleibt gleich?', `${da && db && D ? grund(op, da, db) : `${aendert(da, 'Die erste Zahl')}, ${aendert(db, 'die zweite')}. ${knapp(grund(op, da, db))}`} ${D ? `Das Ergebnis wird um ${Math.abs(D)} ${D > 0 ? 'größer' : 'kleiner'}: ${c}.` : `Das Ergebnis bleibt ${c}.`}`, big([...P.slice(0, 3).map(([x, y, e]) => `${x} ${op} ${y} = ${e}`), `${P[3][0]} ${op} ${P[3][1]} = ?`]), {
          fallen: D ? [[vor - D, 'regel', grund(op, da, db)], [vor, 'schritt', 'Das ist das Ergebnis der dritten Aufgabe. Gesucht ist die vierte.'], ...(da && db ? [[vor + da, 'schritt', 'Auch die zweite Zahl ändert sich. Schau auf beide Zahlen.']] : [])] : [[vor + Math.abs(da), 'regel', grund(op, da, db)], [vor - Math.abs(da), 'regel', grund(op, da, db)]]
        });
      },
      // Was passiert mit dem Ergebnis?
      (s, r) => {
        if (s === 3 && r() < .3) {
          const b = z(r, 3, 9), a = z(r, 2, 6), P = paeckchen('·', a, b, 1, 0, 3);
          return wahl(r, 'Schau dir das Päckchen an. Was passiert mit dem Ergebnis von Aufgabe zu Aufgabe?', `Es wird immer um ${b} größer.`, [['Es wird immer um 1 größer.', 'regel', 'Die erste Zahl wächst um 1. Dadurch kommt aber jedes Mal die ganze zweite Zahl dazu.'], ['Es bleibt immer gleich.', 'regel', 'Eine Zahl wird größer. Dann ändert sich auch das Ergebnis.']], 'Rechne zwei Aufgaben aus und vergleiche die Ergebnisse.', `${P[0][0]} · ${b} = ${P[0][2]}, ${P[1][0]} · ${b} = ${P[1][2]}. Jedes Mal kommt eine ${b} dazu.`, big(P.map(([x, y]) => `${x} · ${y}`)));
        }
        const [op, da, db] = aus(r, MUSTER[s - 1]), [a, b] = start(r, s, op, da), P = paeckchen(op, a, b, da, db, 3), D = P[1][2] - P[0][2], d = Math.abs(D) || Math.abs(da), GR = `Es wird immer um ${d} größer.`, KL = `Es wird immer um ${d} kleiner.`, GL = 'Es bleibt immer gleich.', gut = D > 0 ? GR : D < 0 ? KL : GL;
        return wahl(r, 'Schau dir das Päckchen an. Was passiert mit dem Ergebnis von Aufgabe zu Aufgabe?', gut, [GR, KL, GL].filter(o => o !== gut).map(o => [o, 'regel', o === GL ? (da && db ? 'Die Änderungen heben sich hier nicht auf. Das Ergebnis ändert sich.' : 'Eine Zahl ändert sich, die andere nicht. Dann ändert sich auch das Ergebnis.') : grund(op, da, db)]), 'Vergleiche die Zahlen von oben nach unten. Was wird größer, was wird kleiner?', `${grund(op, da, db)} ${P[0][0]} ${op} ${P[0][1]} = ${P[0][2]}, ${P[1][0]} ${op} ${P[1][1]} = ${P[1][2]}.`, big(P.map(([x, y]) => `${x} ${op} ${y}`)));
      },
      // Eine Aufgabe hilft der Nachbaraufgabe
      (s, r) => {
        if (s === 3) {
          const x = z(r, 3, 8), y = z(r, 3, 9), p = x * y, hoch = r() < .6;
          return zahl(`Du weißt: ${x} · ${y} = ${p}. Wie viel ist dann ${hoch ? x + 1 : x - 1} · ${y}?`, hoch ? p + y : p - y, '', `Es ist eine ${y} ${hoch ? 'mehr' : 'weniger'} als vorher.`, `${hoch ? x + 1 : x - 1} · ${y} ist eine ${y} ${hoch ? 'mehr' : 'weniger'} als ${x} · ${y}: ${p} ${hoch ? '+' : '−'} ${y} = ${hoch ? p + y : p - y}.`, big([`${x} · ${y} = ${p}`, `${hoch ? x + 1 : x - 1} · ${y} = ?`]), { fallen: [[hoch ? p + 1 : p - 1, 'regel', `Es ${hoch ? 'kommt' : 'geht'} einmal die ganze zweite Zahl ${hoch ? 'dazu' : 'weg'}, nicht nur 1.`], [hoch ? p + x : p - x, 'regel', `Es ${hoch ? 'kommt' : 'geht'} einmal die zweite Zahl ${hoch ? 'dazu' : 'weg'}, nicht die erste.`], [hoch ? p - y : p + y, 'regel', `Die erste Zahl wird ${hoch ? 'größer' : 'kleiner'}. Dann wird auch das Ergebnis ${hoch ? 'größer' : 'kleiner'}.`]] });
        }
        const [op, da, db] = aus(r, s === 1 ? [['+', 1, 0], ['+', 0, 1], ['+', 10, 0], ['+', 0, 2], ['+', -1, 0]] : [['−', 0, 1], ['−', 1, 0], ['+', 2, -2], ['−', 0, 10], ['−', 1, 1], ['+', 1, -1], ['−', 0, -1]]), a = z(r, 56, 88), b = z(r, 23, 45), c = op === '+' ? a + b : a - b, D = op === '+' ? da + db : da - db, neu = c + D;
        return zahl(`Du weißt: ${a} ${op} ${b} = ${c}. Wie viel ist dann ${a + da} ${op} ${b + db}?`, neu, '', 'Vergleiche die beiden Aufgaben. Was hat sich geändert, und um wie viel?', `${aendert(da, 'Die erste Zahl')}, ${aendert(db, 'die zweite')}. ${knapp(grund(op, da, db))} Ergebnis: ${neu}.`.replace(/ immer/g, ''), big([`${a} ${op} ${b} = ${c}`, `${a + da} ${op} ${b + db} = ?`]), {
          fallen: D ? [[c - D, 'regel', grund(op, da, db)], [c, 'schritt', 'Das ist das Ergebnis der ersten Aufgabe. Eine Zahl hat sich aber geändert.']] : [[c + Math.abs(da), 'regel', grund(op, da, db)], [c - Math.abs(da), 'regel', grund(op, da, db)], [c + 2 * Math.abs(da), 'regel', grund(op, da, db)]]
        });
      }
    ]
  });
})();
