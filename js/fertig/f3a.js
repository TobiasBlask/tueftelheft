// Fertigkeiten Klasse 3 und 4: Zahlen bis 1000, Zahlen bis zur Million
(() => {
  const { z, aus, mische, tsd, zahl, wahl, big, tab } = Werk, { T } = Bau;

  // ---------- Bilder ----------
  /** Zahlenstrahl, an dem jeder Strich seine Zahl trägt. Ab 8 Schritten mit dreistelligen Zahlen als `strahl`:
   *  Dort passt sich die Schrift an, im `nl` laufen elf dreistellige Zahlen auf dem Handy ineinander. */
  const nl = (min, max, step, marks = {}) => { const n = Math.round((max - min) / step); return n > 7 && max >= 100 ? { k: 'strahl', von: min, bis: max, teile: n, zeige: Array.from({ length: n + 1 }, (_, i) => [i, `${min + i * step}`]), marken: Object.entries(marks).map(([v, t]) => [(v - min) / step, t]) } : { k: 'nl', min, max, step, marks }; };
  const dien = (h, st, e, t) => ({ k: 'dienes', ...(t ? { t } : {}), h, z: st, e });
  const reihe = (...rows) => ({ k: 'reihe', rows: rows.map(String) });
  const model = (total, ...parts) => ({ k: 'model', total: `${total}`, parts: parts.map(String) });
  /** Rechenstrich mit Sprungbögen. Die Punkte stehen ohne Lücke da (Klasse 3 schreibt 1000). */
  const sprung = (von, spruenge, x) => { const w = [von]; for (const d of spruenge) w.push(w.at(-1) + d); return { k: 'sprung', von, spruenge, punkte: w.map(String), ...x }; };
  const ziffern = n => [...String(n)];
  const ORT = ['Einer', 'Zehner', 'Hunderter', 'Tausender', 'Zehntausender', 'Hunderttausender'], ABK = ['E', 'Z', 'H', 'T', 'ZT', 'HT'], NULLEN = ['', 'eine', 'zwei', 'drei', 'vier', 'fünf'];
  /** Stellentafel. Jede Zeile: eine Zahl oder [Name, Zahl oder Liste von Zellen]. */
  const tafel = (...zeilen) => { const roh = zeilen.map(v => Array.isArray(v) ? v : ['', v]), zel = roh.map(([, n]) => Array.isArray(n) ? n.map(String) : ziffern(n)), l = Math.max(3, ...zel.map(d => d.length)); return tab(['', ...ABK.slice(0, l).reverse()], ...roh.map(([name], i) => [name, ...Array(l - zel[i].length).fill(''), ...zel[i]])); };
  /** Zahl mit einer farbigen Ziffer (i von links ab 0) */
  const markiert = (n, i) => { const d = ziffern(n), l = d.length; return d.map((c, k) => (k === i ? `[${c}]` : c) + (k < l - 1 && (l - 1 - k) % 3 === 0 ? ' ' : '')).join(''); };
  /** Zahlenstrahl von a bis b mit n Schritten. zeige: Schritte, an denen die Zahl steht. marken: [[Schritt, Text]].
   *  Bis 1000 (Klasse 3) stehen die Zahlen ohne Lücke da, darüber (Klasse 4) in Dreierpäckchen: 1 000. */
  const strahl = (a, b, n, zeige, marken = []) => ({ k: 'strahl', von: a, bis: b, teile: n, zeige: zeige.map(i => { const v = a + i * (b - a) / n; return [i, b <= 1000 ? `${v}` : tsd(v)]; }), marken });

  // ---------- Zahlwörter ----------
  const SHY = '\u00AD', EIN = ['', 'ein', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'], ZIG = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
  const bis999 = (n, vorTausend) => { const h = Math.floor(n / 100), k = n % 100; return (h ? `${EIN[h]}hundert${k ? SHY : ''}` : '') + (k === 1 ? (vorTausend ? 'ein' : 'eins') : k < 20 ? EIN[k] : (k % 10 ? `${EIN[k % 10]}und` : '') + ZIG[Math.floor(k / 10)]); };
  const wort = n => (n >= 1000 ? `${bis999(Math.floor(n / 1000), true)}tausend${n % 1000 ? SHY : ''}` : '') + bis999(n % 1000);

  // ---------- Kleine Rechenhelfer ----------
  const folge = (a, d, n = 5) => Array.from({ length: n }, (_, i) => a + i * d);
  const regel = d => `immer ${d > 0 ? 'plus' : 'minus'} ${tsd(Math.abs(d))}`;
  const drei = r => mische(r, [1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3);
  /** Erste Stelle von links, an der sich zwei gleich lange Zahlen unterscheiden: [Stellenname, Ziffer a, Ziffer b] */
  const erster = (a, b) => { const x = String(a), y = String(b); for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return [ORT[x.length - 1 - i], +x[i], +y[i]]; return [ORT[0], 0, 0]; };
  const ganz = l => l.filter(([a]) => Number.isInteger(a) && a >= 0);
  const gross = t => t[0].toUpperCase() + t.slice(1);

  // =====================================================================
  // Klasse 3: Zahlen bis 1000
  // =====================================================================
  Fertig('zahlen1000.stellen', {
    merk: 'Jede Ziffer hat ihren Platz: Hunderter, Zehner, Einer. Ein leerer Platz bekommt eine Null.',
    clip: [
      ['Ida hat viele kleine Würfel. Immer 10 werden eine Stange.', dien(0, 1, 10)],
      ['10 Stangen sind 100 Würfel. Sie werden eine Platte: ein Hunderter.', dien(1, 10, 0)],
      ['Ida legt 2 Platten, 4 Stangen und 3 einzelne Würfel.', dien(2, 4, 3)],
      ['2 Hunderter, 4 Zehner, 3 Einer. Jede Ziffer bekommt ihren Platz.', tafel(243)],
      ['So heißt die Zahl: zweihundertdreiundvierzig.', big('243')],
      ['Jetzt 3 Platten, keine Stange, 5 Würfel. Welche Zahl ist das?', dien(3, 0, 5), { frage: ['35', '305'], ok: 1 }],
      ['Der Zehnerplatz ist leer. Dort steht eine Null: 305.', tafel(305)]
    ],
    zeig: [
      ['Welche Zahl zeigt das Material? Zähle zuerst die Platten: 4 Hunderter.', dien(4, 0, 6)],
      ['Stangen liegen keine da. Also gibt es keinen Zehner.', tafel(['', ['4', '…', '…']])],
      ['Einzelne Würfel sind es 6. Das sind 6 Einer.', tafel(['', ['4', '…', '6']])],
      ['Auf den leeren Zehnerplatz kommt eine Null. Sie hält den Platz frei.', tafel(406)],
      ['Die Zahl heißt 406, gesprochen vierhundertsechs.', big('4[0]6')]
    ],
    anders: [
      ['Denk an Geld: 3 Hunderter-Scheine, 2 Zehner-Scheine und 5 Euro-Münzen.', { k: 'geld', list: [10000, 10000, 10000, 1000, 1000, 100, 100, 100, 100, 100] }],
      ['300 € und 20 € und 5 € sind zusammen 325 €.', big('300 + 20 + 5 = 325')],
      ['Ohne die Zehner-Scheine wären es 305 €. Die Null sagt: kein Zehner.', big('3[0]5 €')]
    ],
    gen: [
      (s, r) => { // Material deuten
        if (s === 3) {
          const h = z(r, 2, 7), st = z(r, 11, 18), e = z(r, 2, 9), n = 100 * h + 10 * st + e;
          return zahl(`Hier liegen ${h} Platten, ${st} Stangen und ${e} Würfel. Welche Zahl ist das?`, n, '', '10 Stangen kannst du gegen eine Platte tauschen.', `10 Stangen werden zu einer Platte. Dann sind es ${h + 1} Hunderter, ${st - 10} Zehner und ${e} Einer: ${n}.`, dien(h, st, e),
            { fallen: [[+`${h}${st}${e}`, 'stelle', 'Du hast die Anzahlen hintereinander geschrieben. Tausche zuerst 10 Stangen gegen eine Platte.'], [100 * h + 10 * (st - 10) + e, 'schritt', 'Die neue Platte aus den 10 Stangen fehlt noch bei den Hundertern.']], schritte: [['Tausche 10 Stangen gegen eine Platte. Wie viele Platten sind es dann?', h + 1], ['Wie viele Stangen bleiben übrig?', st - 10], ['Wie heißt die Zahl?', n]] });
        }
        const h = z(r, 1, 9); let st = z(r, 1, 9), e = z(r, 1, 9); if (s === 2) { if (r() < .5) st = 0; else e = 0; }
        const n = 100 * h + 10 * st + e;
        return zahl('Welche Zahl zeigt das Material?', n, '', 'Zähle Platten, Stangen und Würfel einzeln. Fehlt eine Sorte?', `${h} Hunderter, ${st || 'kein'} Zehner und ${e || 'kein'} Einer: Das ist die Zahl ${n}.`, { ...dien(h, st, e), lab: false }, { fallen: [
          ...(st ? [] : [[10 * h + e, 'stelle', 'Es liegt keine Stange da. Der Zehnerplatz braucht trotzdem eine Null.']]),
          ...(e ? [] : [[10 * h + st, 'stelle', 'Es liegt kein Würfel da. Der Einerplatz braucht trotzdem eine Null.']]),
          [100 * h + 10 * e + st, 'stelle', st ? 'Zehner und Einer sind vertauscht. Die Stangen sind die Zehner.' : 'Zehner und Einer sind vertauscht. Die Würfel sind die Einer. Sie stehen ganz rechts.'],
          [100 * e + 10 * st + h, 'stelle', 'Die Platten sind die Hunderter. Sie stehen ganz links.'],
          [h + st + e, 'begriff', 'Du hast alle Teile gezählt. Eine Platte zählt aber 100 und eine Stange 10.']],
        schritte: [['Wie viele Platten sind es?', h], ['Wie viele Stangen sind es?', st], ['Wie heißt die Zahl?', n]] });
      },
      (s, r) => { // Zahlwort schreiben
        const h = z(r, 1, 9), k = s === 1 ? 10 * z(r, 2, 9) + z(r, 1, 9) : s === 2 ? aus(r, [z(r, 1, 9), 10 * z(r, 1, 9)]) : aus(r, [z(r, 11, 19), 1, 10 * z(r, 2, 9) + 1, z(r, 12, 19)]), n = 100 * h + k, zd = Math.floor(k / 10), e = k % 10;
        const hinter = [+`${100 * h}${k}`, 'stelle', `Du hast ${100 * h} und ${k} hintereinander geschrieben. Die Zahl hat nur drei Stellen.`];
        const fallen = k < 10 ? [[10 * h + k, 'stelle', 'Es gibt keinen Zehner. Auf dem Zehnerplatz muss eine Null stehen.'], hinter]
          : e === 0 ? [[100 * h + zd, 'stelle', `Die ${zd} gehört auf den Zehnerplatz. Auf dem Einerplatz steht eine Null.`], [10 * h + zd, 'stelle', 'Der Einerplatz ist leer. Dort muss eine Null stehen.'], hinter]
            : [...(zd !== e && k !== 12 ? [[100 * h + 10 * e + zd, 'stelle', 'Beim Sprechen kommen die Einer zuerst. Geschrieben stehen die Zehner vor den Einern.']] : []), hinter];
        return zahl(`Schreibe mit Ziffern: ${wort(n)}`, n, '', 'Hör genau hin: Was kommt vor „hundert“, was danach?', k < 10 ? `${h} Hunderter, kein Zehner und ${k} Einer: Das ist ${n}.` : `${h} Hunderter und dahinter ${k}: Das ist ${n}.`, tafel(['', ['…', '…', '…']]),
          { fallen, schritte: [['Wie viele Hunderter hörst du?', h], ['Welche Zahl hörst du hinter „hundert“?', k], ['Wie heißt die ganze Zahl?', n]] });
      },
      (s, r) => { // Stellenwert
        if (s === 3) {
          const h = z(r, 2, 9), st = z(r, 2, 9), n = 100 * h + 10 * st;
          return zahl(`Du hast nur Zehnerstangen. Wie viele brauchst du für die Zahl ${n}?`, n / 10, '', 'In jeder Hunderterplatte stecken 10 Zehnerstangen.', `${h} Hunderter sind ${10 * h} Zehner. Dazu kommen ${st} Zehner: Das sind ${n / 10} Stangen.`, dien(h, st, 0),
            { fallen: [[st, 'schritt', 'Das sind nur die Zehner am Zehnerplatz. In jedem Hunderter stecken noch 10 Zehner.'], [h + st, 'begriff', 'Eine Platte ist keine Stange. Jede Platte musst du in 10 Stangen tauschen.'], [n, 'einheit', 'So viele einzelne Würfel wären es. In einer Stange stecken schon 10.']], schritte: [[`Wie viele Zehner stecken in ${h} Hundertern?`, 10 * h], [`Dazu kommen ${st} Zehner. Wie viele Stangen sind es zusammen?`, n / 10]] });
        }
        const d = drei(r), n = +d.join(''), i = s === 1 ? z(r, 0, 1) : z(r, 0, 2), a = d[i] * 10 ** (2 - i);
        return zahl(`Wie viel ist die markierte Ziffer ${d[i]} in der Zahl ${n} wert?`, a, '', 'Auf welchem Platz steht die Ziffer: Hunderter, Zehner oder Einer?', `Die ${d[i]} steht auf dem ${ORT[2 - i]}platz. Dort ist sie ${a} wert.`, big(markiert(n, i)),
          { fallen: ganz([[d[i], 'begriff', 'Das ist die Ziffer selbst. Gefragt ist, wie viel sie an ihrem Platz wert ist.'], [a / 10, 'stelle', 'Du bist einen Platz zu weit rechts. Schau noch einmal, wo die Ziffer steht.'], ...(i ? [[a * 10, 'stelle', 'Du bist einen Platz zu weit links. Schau noch einmal, wo die Ziffer steht.']] : [])]) });
      },
      (s, r) => { // zerlegen und zusammensetzen
        const h = z(r, 1, 9), st = z(r, 1, 9), e = z(r, 1, 9);
        if (s === 3) {
          const n = 100 * h + 10 * st + e, wo = z(r, 0, 1), a = wo ? 10 * st : 100 * h, text = [wo ? 100 * h : '▢', wo ? '▢' : 10 * st, e].join(' + ');
          return zahl(`${n} = ${text}. Welche Zahl gehört ins Kästchen?`, a, '', `Welche Stelle von ${n} fehlt in der Rechnung?`, `Es fehlen die ${wo ? 'Zehner' : 'Hunderter'}. ${(wo ? st : h) === 1 ? 'Ein' : wo ? st : h} ${wo ? 'Zehner' : 'Hunderter'} ${(wo ? st : h) === 1 ? 'ist' : 'sind'} ${a} wert.`, big(`${n} = ${text}`),
            { fallen: [[wo ? st : h, 'begriff', `Das ist nur die Ziffer. Auf ihrem Platz ist sie mehr wert.`], [wo ? 100 * st : 10 * h, 'stelle', `Die Ziffer steht auf dem ${wo ? 'Zehner' : 'Hunderter'}platz. Prüfe, wie viel sie dort wert ist.`]] });
        }
        const ohne = s === 2 ? z(r, 1, 2) : 0, teile = [100 * h, ...(ohne === 1 ? [] : [10 * st]), ...(ohne === 2 ? [] : [e])], n = teile.reduce((a, b) => a + b, 0);
        return zahl(`Wie heißt die Zahl? ${teile.join(' + ')}`, n, '', ohne ? 'Jeder Teil gehört auf seinen Platz. Welcher Platz bleibt leer?' : 'Jeder Teil gehört auf seinen Platz: Hunderter, Zehner, Einer.', ohne ? `${h} Hunderter, ${ohne === 1 ? `kein Zehner, ${e} Einer` : `${st} Zehner, kein Einer`}. Der leere Platz bekommt eine Null: ${n}.` : `${h} Hunderter, ${st} Zehner und ${e} Einer: ${n}.`, big([teile.join(' + '), '= ?']), { fallen: [
          [+teile.join(''), 'stelle', 'Du hast die Teile hintereinander geschrieben. Zähle sie zusammen.'],
          ...(ohne === 1 ? [[10 * h + e, 'stelle', 'Es gibt keinen Zehner. Der Zehnerplatz braucht eine Null.'], [100 * h + 10 * e, 'stelle', `Die ${e} sind Einer. Sie stehen ganz rechts.`]] : []),
          ...(ohne === 2 ? [[10 * h + st, 'stelle', 'Es gibt keinen Einer. Der Einerplatz braucht eine Null.'], [100 * h + st, 'stelle', `${10 * st} sind ${st} Zehner. Die ${st} gehört auf den Zehnerplatz.`]] : []),
          ...(ohne ? [] : [[100 * h + 10 * e + st, 'stelle', 'Zehner und Einer sind vertauscht.']])] });
      }
    ]
  });

  Fertig('zahlen1000.strahl', {
    merk: 'Am Zahlenstrahl stehen die Zahlen der Reihe nach. Schau genauer hin: Hunderter, Zehner, Einer.',
    clip: [
      ['Der Weg zum See ist 1000 Schritte lang. Wo ist Noah?', nl(0, 1000, 100, { 640: 'Noah' })],
      ['Alle 100 Schritte steht ein Schild. So sieht ein Zahlenstrahl aus.', nl(0, 1000, 100)],
      ['Noah ist am Schild 600 vorbei. Bei 700 ist er noch nicht.', nl(0, 1000, 100, { 640: 'Noah' })],
      ['Schau genauer hin: Jetzt ist jeder Strich 10 Schritte weiter. Wo steht Noah?', strahl(600, 700, 10, [0, 5, 10], [[4, 'Noah']]), { frage: ['604', '640'], ok: 1 }],
      ['4 Zehner nach der 600: Das ist 640.', strahl(600, 700, 10, [0, 5, 10], [[4, '640']])],
      ['Noah geht 7 Schritte weiter. Jetzt zählt jeder Strich 1: 647.', nl(640, 650, 1, { 647: 'Noah' })],
      ['Erst Hunderter, dann Zehner, dann Einer. So findest du jede Zahl.', tafel(647)]
    ],
    zeig: [
      ['Welche Zahl gehört zum Fragezeichen?', strahl(300, 400, 10, [0, 5, 10], [[7, '?']])],
      ['Der Strahl geht von 300 bis 400. In der Mitte steht 350.', strahl(300, 400, 10, [0, 5, 10], [[7, '?']])],
      ['Von 300 bis 350 sind es 5 Schritte. Jeder Strich ist also 10 weiter.', strahl(300, 400, 10, [0, 5, 10], [[1, '310'], [7, '?']])],
      ['Zähl ab 350 weiter: 360, 370. Zum Fragezeichen gehört die 370.', strahl(300, 400, 10, [0, 5, 10], [[7, '370']])]
    ],
    anders: [
      ['Du kannst auch von der 0 aus hüpfen. Für 370 brauchst du 3 Hunderter und 7 Zehner.', tafel(370)],
      ['Zuerst 3 große Sprünge: 100, 200, 300.', nl(0, 1000, 100, { 100: '1', 200: '2', 300: '3' })],
      ['Dann 7 kleine Sprünge zu je 10: 310, 320 und so weiter bis 370.', nl(300, 400, 10, { 370: '370' })]
    ],
    gen: [
      (s, r) => { // ablesen
        if (s === 1) {
          const i = aus(r, [2, 3, 4, 6, 7, 8, 9]), a = 100 * i;
          return zahl('Welche Zahl gehört zum Fragezeichen?', a, '', 'Von 0 bis 500 sind es 5 Schritte. Wie groß ist ein Schritt?', `Jeder Strich ist 100 weiter. ${i} Schritte nach der 0 liegt die ${a}.`, strahl(0, 1000, 10, [0, 5, 10], [[i, '?']]),
            { fallen: [[10 * i, 'stelle', 'Jeder Strich ist hier 100 wert, nicht 10. Zähl bis zur 500 nach.'], [i, 'ablesen', 'Du hast nur die Striche gezählt. Jeder Strich ist 100 wert.'], [a + 100, 'ablesen', 'Ein Strich zu weit. Der Strich bei der 0 zählt noch nicht mit.'], [a - 100, 'ablesen', 'Da fehlt ein Schritt. Zähle die Lücken zwischen den Strichen.']], schritte: [['Wie groß ist ein Schritt von Strich zu Strich?', 100], ['Welche Zahl gehört zum Fragezeichen?', a]] });
        }
        const u = 100 * z(r, 1, 9), halb = s === 3, i = aus(r, halb ? [1, 2, 3, 5, 6, 7, 8] : [2, 3, 4, 6, 7, 8, 9]), v = u + 10 * i, a = v + (halb ? 5 : 0);
        return zahl(halb ? 'Das Fragezeichen liegt genau zwischen zwei Strichen. Welche Zahl ist das?' : 'Welche Zahl gehört zum Fragezeichen?', a, '', `Von ${u} bis ${u + 50} sind es 5 Schritte. Wie groß ist ein Schritt?`, halb ? `Jeder Strich ist 10 weiter. Das Fragezeichen liegt in der Mitte zwischen ${v} und ${v + 10}: Das ist ${a}.` : `Jeder Strich ist 10 weiter. ${i} Schritte nach der ${u} liegt die ${a}.`, strahl(u, u + 100, 10, [0, 5, 10], [[i + (halb ? .5 : 0), '?']]),
          { fallen: [[u + i, 'stelle', 'Jeder Strich ist hier 10 wert, nicht 1. Zähl bis zur Mitte nach.'], ...(halb ? [[v, 'ablesen', 'Das ist der Strich davor. Das Fragezeichen liegt auf halbem Weg zum nächsten Strich.'], [v + 10, 'ablesen', 'Das ist der Strich dahinter. Das Fragezeichen liegt auf halbem Weg dorthin.']] : [[a + 10, 'ablesen', 'Ein Strich zu weit. Der Strich am Anfang zählt noch nicht mit.'], [a - 10, 'ablesen', 'Da fehlt ein Schritt. Zähle die Lücken zwischen den Strichen.']])],
          schritte: [['Wie groß ist ein Schritt von Strich zu Strich?', 10], ...(halb ? [['Welche Zahl gehört zum Strich vor dem Fragezeichen?', v]] : []), ['Welche Zahl gehört zum Fragezeichen?', a]] });
      },
      (s, r) => { // eintragen
        if (s === 1) { const i = z(r, 2, 9); return T('line', `Schiebe den Punkt auf ${wort(100 * i)}.`, 'Jeder Strich ist einen Hunderter weiter.', `Die Zahl heißt ${100 * i}. Sie liegt ${i} Hunderterschritte nach der 0.`, { min: 0, max: 1000, steps: 10, answer: i }); }
        const u = 100 * z(r, 1, 9);
        if (s === 2) { const i = z(r, 1, 9); return T('line', `Schiebe den Punkt auf ${wort(u + 10 * i)}.`, 'Schreib dir die Zahl mit Ziffern auf. Jeder Strich ist einen Zehner weiter.', `Die Zahl heißt ${u + 10 * i}. Sie liegt ${i === 1 ? 'einen Zehnerschritt' : `${i} Zehnerschritte`} nach der ${u}.`, { min: u, max: u + 100, steps: 10, answer: i }); }
        const k = z(r, 2, 4), links = r() < .5, i0 = links ? z(r, 5, 10) : z(r, 1, 5), i1 = links ? i0 - k : i0 + k;
        return T('line', `Der Punkt steht bei ${u + 10 * i0}. Schiebe ihn ${k} Zehner nach ${links ? 'links' : 'rechts'}.`, `Jeder Strich ist einen Zehner weiter. Nach ${links ? 'links werden die Zahlen kleiner' : 'rechts werden die Zahlen größer'}.`, `${k} Zehner sind ${10 * k}. ${u + 10 * i0} ${links ? '−' : '+'} ${10 * k} = ${u + 10 * i1}.`, { min: u, max: u + 100, steps: 10, start: i0, answer: i1 });
      },
      (s, r) => { // Welcher Buchstabe?
        const u = s === 3 ? 100 * z(r, 1, 9) : 0, w = s === 3 ? 10 : 100, plus = s === 1 ? 0 : w / 2;
        const orte = mische(r, s === 1 ? [1, 2, 3, 4, 5, 6, 7, 8, 9] : [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3).sort((a, b) => a - b).map(i => u + i * w + plus), j = z(r, 0, 2), x = orte[j];
        return wahl(r, `Bei welchem Buchstaben liegt die ${x}?`, 'ABC'[j], orte.map((v, i) => ['ABC'[i], 'ablesen', `Bei ${'ABC'[i]} liegt die ${v}.`]).filter((_, i) => i !== j), s === 1 ? 'Suche die Zahl unten am Zahlenstrahl.' : 'Zwischen welchen beiden Strichen liegt die Zahl?', s === 1 ? `Die ${x} steht unten am Strahl. Genau darüber ist ${'ABC'[j]}.` : `${x} liegt genau in der Mitte zwischen ${x - plus} und ${x + plus}. Dort ist ${'ABC'[j]}.`, nl(u, u + 10 * w, w, Object.fromEntries(orte.map((v, i) => [v, 'ABC'[i]]))));
      },
      (s, r) => { // Schritte gehen
        const k = z(r, 2, 5);
        if (s === 1) {
          const a = 100 * z(r, 1, 10 - k), b = a + 100 * k;
          return zahl(`Du stehst bei ${a} und machst ${k} Hunderterschritte nach rechts. Wo landest du?`, b, '', 'Ein Hunderterschritt ist 100 lang. Zähl in Hundertern weiter.', `${k} Hunderterschritte sind ${100 * k}. ${a} + ${100 * k} = ${b}.`, nl(0, 1000, 100, { [a]: 'Start' }),
            { fallen: ganz([[a + 10 * k, 'stelle', 'Das waren Zehnerschritte. Ein Hunderterschritt ist 100 lang.'], [a + k, 'stelle', 'Das waren Einerschritte. Ein Hunderterschritt ist 100 lang.'], [a - 100 * k, 'ablesen', 'Nach rechts werden die Zahlen größer.']]), schritte: [[`Wie weit sind ${k} Hunderterschritte zusammen?`, 100 * k], ['Wo landest du?', b]] });
        }
        const links = s === 3, a = links ? 100 * z(r, 2, 9) + 10 * z(r, 0, k - 1) : 100 * z(r, 1, 8) + 10 * z(r, 10 - k, 9), b = links ? a - 10 * k : a + 10 * k, lo = Math.floor(Math.min(a, b) / 50) * 50;
        return zahl(`Du stehst bei ${a} und machst ${k} Zehnerschritte nach ${links ? 'links' : 'rechts'}. Wo landest du?`, b, '', `Ein Zehnerschritt ist 10 lang. Achte auf den Hunderter, wenn du an ihm vorbeikommst.`, `${k} Zehnerschritte sind ${10 * k}. ${a} ${links ? '−' : '+'} ${10 * k} = ${b}.`, nl(lo, lo + 100, 10, { [a]: 'Start' }),
          { fallen: [[links ? b + 100 : b - 100, 'stelle', links ? 'Du bist unter einen Hunderter gegangen. Der Hunderter wird um 1 kleiner.' : b % 100 === 0 ? 'Du kommst genau beim nächsten Hunderter an. Der Hunderter wird um 1 größer.' : 'Du bist über einen Hunderter gegangen. Der Hunderter wird um 1 größer.'], [links ? a - k : a + k, 'stelle', 'Das waren Einerschritte. Ein Zehnerschritt ist 10 lang.'], [links ? a + 10 * k : a - 10 * k, 'ablesen', links ? 'Nach links werden die Zahlen kleiner.' : 'Nach rechts werden die Zahlen größer.']], schritte: [[`Wie weit sind ${k} Zehnerschritte zusammen?`, 10 * k], ['Wo landest du?', b]] });
      }
    ]
  });

  Fertig('zahlen1000.vergleich', {
    merk: 'Vergleiche von links: erst die Hunderter, dann die Zehner, dann die Einer.',
    clip: [
      ['Ben hat 412 Punkte, Sara hat 389. Wer hat mehr?', tafel(['Ben', 412], ['Sara', 389])],
      ['Sara hat die großen Ziffern 8 und 9. Aber zählt das?', big(['412', '389'])],
      ['Leg Bens Zahl mit Material: Er hat 4 Platten.', dien(4, 1, 2)],
      ['Sara hat nur 3 Platten. Ihre Stangen und Würfel füllen keine vierte Platte.', dien(3, 8, 9)],
      ['Die Hunderter entscheiden zuerst. Welche Zahl ist größer?', tafel(['Ben', 412], ['Sara', 389]), { frage: ['412', '389'], ok: 0 }],
      ['412 > 389. Die offene Seite des Zeichens zeigt zur größeren Zahl.', big('412 > 389')],
      ['Sind die Hunderter gleich, entscheiden die Zehner. Dann erst die Einer.', big(['5[3]7', '5[6]1'])]
    ],
    zeig: [
      ['Welche Zahl ist größer: 647 oder 674? Schreib beide in die Stellentafel.', tafel(647, 674)],
      ['Beginne links. Beide haben 6 Hunderter. Das entscheidet noch nichts.', big(['[6]47', '[6]74'])],
      ['Geh eine Stelle weiter: 4 Zehner gegen 7 Zehner. 7 Zehner sind mehr.', big(['6[4]7', '6[7]4'])],
      ['Also ist 674 größer. Die Einer musst du gar nicht mehr anschauen.', big('647 < 674')]
    ],
    anders: [
      ['Am Zahlenstrahl stehen die Zahlen der Größe nach. Weiter rechts heißt größer.', nl(600, 700, 10, { 647: '647', 674: '674' })],
      ['647 liegt vor der 650. 674 liegt hinter der 670, also weiter rechts.', nl(600, 700, 10, { 647: '647', 674: '674' })],
      ['Wer weiter rechts steht, ist größer: 647 < 674.', big('647 < 674')]
    ],
    gen: [
      (s, r) => { // größte oder kleinste Zahl
        if (s === 1) {
          const [hb, ha] = mische(r, [1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 2).sort((x, y) => x - y), a = 100 * ha + 10 * z(r, 0, 4) + z(r, 0, 5), b = 100 * hb + 10 * z(r, 6, 9) + z(r, 6, 9);
          return wahl(r, 'Welche Zahl ist größer?', `${a}`, [[`${b}`, 'stelle', `${b} hat hinten große Ziffern. Zuerst zählen aber die Hunderter: ${ha} gegen ${hb}.`]], 'Vergleiche zuerst die Hunderter.', `${a} hat ${ha} Hunderter, ${b} nur ${hb}. Also ist ${a} größer.`, tafel(...mische(r, [a, b])));
        }
        if (s === 2) {
          const h = z(r, 2, 9), z1 = z(r, 2, 9), z2 = z(r, 1, z1 - 1), a = 100 * h + 10 * z1 + z(r, 0, 4), b = 100 * h + 10 * z2 + z(r, 5, 9), c = 100 * (h - 1) + 90 + z(r, 5, 9);
          return wahl(r, 'Welche Zahl ist am größten?', `${a}`, [[`${b}`, 'stelle', 'Eine andere Zahl hat gleich viele Hunderter. Dann entscheiden die Zehner. Vergleiche sie.'], [`${c}`, 'stelle', `Diese Zahl hat nur ${h - 1} Hunderter. Die anderen haben ${h}.`]], 'Vergleiche zuerst die Hunderter. Sind sie gleich, schau auf die Zehner.', `${a} und ${b} haben beide ${h} Hunderter. Bei den Zehnern gewinnt ${a}: ${z1} ist mehr als ${z2}.`, tafel(...mische(r, [a, b, c])));
        }
        const [x, y, w] = drei(r).sort((p, q) => p - q), a = 100 * x + 10 * y + w, b = 100 * x + 10 * w + y, c = 100 * y + 10 * x + w;
        return wahl(r, 'Welche Zahl ist am kleinsten?', `${a}`, [[`${b}`, 'stelle', 'Eine andere Zahl hat gleich viele Hunderter. Dann entscheiden die Zehner. Vergleiche sie.'], [`${c}`, 'stelle', `Diese Zahl hat ${y} Hunderter. Das sind mehr als ${x} Hunderter.`]], 'Die kleinste Zahl hat die wenigsten Hunderter. Sind sie gleich, schau auf die Zehner.', `${a} und ${b} haben nur ${x} Hunderter. Bei den Zehnern ist ${a} kleiner: ${y} ist weniger als ${w}.`, tafel(...mische(r, [a, b, c])));
      },
      (s, r) => { // Zeichen < und >
        let a, b;
        if (s === 1) { const [p, q] = mische(r, [1, 2, 3, 4, 5, 6, 7, 8, 9]); a = 100 * p + z(r, 0, 99); b = 100 * q + z(r, 0, 99); }
        else { const [x, y, w] = drei(r); if (s === 2) { a = 100 * x + 10 * y + w; b = 100 * x + 10 * w + y; } else { a = 100 * x + 10 * y + w; b = 100 * y + 10 * x + w; } }
        const kl = a < b, ok = `${a} ${kl ? '<' : '>'} ${b}`, [ort, da, db] = erster(a, b);
        return wahl(r, 'Welcher Vergleich stimmt?', ok, [[`${a} ${kl ? '>' : '<'} ${b}`, 'begriff', 'Die offene Seite des Zeichens zeigt zur größeren Zahl. Welche Zahl ist hier größer?'], ...(s > 1 ? [[`${a} = ${b}`, 'ablesen', 'Die Ziffern sind dieselben. Sie stehen aber auf anderen Plätzen.']] : [])], 'Welche Zahl ist größer? Zu ihr zeigt die offene Seite des Zeichens.', `Der erste Unterschied von links ist bei den ${ort}n: ${da} gegen ${db}. Also gilt ${ok}.`, big(`${a} ▢ ${b}`));
      },
      (s, r) => { // ordnen
        let l;
        if (s === 1) l = drei(r).map(h => 100 * h + z(r, 0, 99));
        else if (s === 2) { const [h1, h2] = mische(r, [1, 2, 3, 4, 5, 6, 7, 8, 9]), [t1, t2] = mische(r, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]), [t3, t4] = mische(r, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]); l = [100 * h1 + 10 * t1 + z(r, 0, 9), 100 * h1 + 10 * t2 + z(r, 0, 9), 100 * h2 + 10 * t3 + z(r, 0, 9), 100 * h2 + 10 * t4 + z(r, 0, 9)]; }
        else { const [x, y, w] = drei(r); l = mische(r, [100 * x + 10 * y + w, 100 * x + 10 * w + y, 100 * y + 10 * x + w, 100 * y + 10 * w + x, 100 * w + 10 * x + y, 100 * w + 10 * y + x]).slice(0, 4); }
        const ab = s === 3 && r() < .5; l.sort((p, q) => ab ? q - p : p - q);
        return T('folge', ab ? 'Ordne die Zahlen. Tippe zuerst die größte an.' : 'Ordne die Zahlen. Tippe zuerst die kleinste an.', 'Vergleiche zuerst die Hunderter. Sind sie gleich, schau auf die Zehner.', `Der Größe nach: ${l.join(ab ? ' > ' : ' < ')}.`, { items: l.map(String) });
      },
      (s, r) => { // Ziffernkarten
        if (s === 3) {
          const [a, b] = mische(r, [1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 2).sort((x, y) => x - y), n = 100 * a + b, k = mische(r, [a, 0, b]);
          return zahl(`Lege aus den Ziffernkarten ${k[0]}, ${k[1]} und ${k[2]} die kleinste dreistellige Zahl.`, n, '', 'Die kleinste Ziffer soll nach vorn. Darf die 0 ganz vorn stehen?', `Mit der 0 vorn wäre die Zahl nicht dreistellig. Also steht vorn die ${a}, dann die 0, dann die ${b}: ${n}.`, big(k.map(c => `[${c}]`).join(' ')),
            { fallen: [[10 * a + b, 'begriff', 'Mit der 0 vorn ist die Zahl nur zweistellig. Vorn muss eine andere Ziffer stehen.'], [100 * a + 10 * b, 'stelle', 'Die 0 gehört auf den Zehnerplatz. So wird die Zahl noch kleiner.'], [100 * b + 10 * a, 'begriff', 'Das ist die größte Zahl. Gesucht ist die kleinste.']] });
        }
        const d = drei(r), [x, y, w] = [...d].sort((p, q) => p - q), gr = s === 1, n = gr ? 100 * w + 10 * y + x : 100 * x + 10 * y + w;
        return zahl(`Lege aus den Ziffernkarten ${d[0]}, ${d[1]} und ${d[2]} die ${gr ? 'größte' : 'kleinste'} dreistellige Zahl.`, n, '', gr ? 'Welche Ziffer soll auf dem Hunderterplatz stehen, damit die Zahl groß wird?' : 'Welche Ziffer soll auf dem Hunderterplatz stehen, damit die Zahl klein wird?', gr ? `Die größte Ziffer gehört nach vorn, dann die nächstgrößte: ${n}.` : `Die kleinste Ziffer gehört nach vorn, dann die nächstkleinste: ${n}.`, big(d.map(c => `[${c}]`).join(' ')),
          { fallen: [[gr ? 100 * w + 10 * x + y : 100 * x + 10 * w + y, 'stelle', gr ? 'Der Hunderter stimmt. Auf den Zehnerplatz gehört die zweitgrößte Ziffer.' : 'Der Hunderter stimmt. Auf den Zehnerplatz gehört die zweitkleinste Ziffer.'], [gr ? 100 * x + 10 * y + w : 100 * w + 10 * y + x, 'begriff', gr ? 'Das ist die kleinste Zahl. Gesucht ist die größte.' : 'Das ist die größte Zahl. Gesucht ist die kleinste.'], [+d.join(''), 'ablesen', 'Du hast die Karten nur abgeschrieben. Ordne sie um.']] });
      }
    ]
  });

  Fertig('zahlen1000.nachbarn', {
    merk: 'Nachbarzehner enden auf eine Null, Nachbarhunderter auf zwei. Die Zahl liegt dazwischen.',
    clip: [
      ['Die Zahl 347 wohnt am Zahlenstrahl. Wer wohnt nebenan?', nl(340, 350, 1, { 347: '347' })],
      ['Direkt daneben wohnen 346 und 348. Das sind Vorgänger und Nachfolger.', tab(['Vorgänger', 'Zahl', 'Nachfolger'], ['346', '347', '348'])],
      ['Die nächsten Zehnerzahlen sind 340 und 350. Das sind die Nachbarzehner.', nl(340, 350, 1, { 340: 'Zehner', 347: '347', 350: 'Zehner' })],
      ['Jetzt von weiter weg. Zwischen welchen Hunderterzahlen liegt 347?', nl(0, 1000, 100, { 347: '347' }), { frage: ['300 und 400', '340 und 350'], ok: 0 }],
      ['300 und 400 sind die Nachbarhunderter. Sie enden auf zwei Nullen.', nl(300, 400, 10, { 347: '347' })],
      ['Aufgepasst bei 399: Nachfolger, Zehner und Hunderter danach sind alle 400.', nl(390, 400, 1, { 399: '399' })]
    ],
    zeig: [
      ['Wir suchen alle Nachbarn von 582. Vorgänger und Nachfolger sind 581 und 583.', tab(['Vorgänger', 'Zahl', 'Nachfolger'], ['581', '582', '583'])],
      ['Nachbarzehner: Mach aus den Einern eine Null. Das ist 580. Ein Zehner weiter liegt 590.', nl(580, 590, 1, { 582: '582' })],
      ['Nachbarhunderter: Zehner und Einer werden zu Nullen. Das ist 500. Danach kommt 600.', nl(500, 600, 10, { 582: '582' })],
      ['582 liegt zwischen 580 und 590. Und es liegt zwischen 500 und 600.', tab(['', 'davor', 'danach'], ['Zehner', '580', '590'], ['Hunderter', '500', '600'])]
    ],
    anders: [
      ['Leg 582 mit Material: 5 Platten, 8 Stangen und 2 Würfel.', dien(5, 8, 2)],
      ['Nimm die Würfel weg: 580. Mit einer Stange mehr wären es 590. Das sind die Nachbarzehner.', dien(5, 8, 0)],
      ['Lass nur die Platten liegen: 500. Mit einer Platte mehr wären es 600. Das sind die Nachbarhunderter.', dien(5, 0, 0)]
    ],
    gen: [
      (s, r) => { // Vorgänger und Nachfolger
        const vor = r() < .5, n = s === 1 ? 100 * z(r, 1, 9) + 10 * z(r, 0, 9) + z(r, 1, 8) : s === 2 ? 100 * z(r, 1, 9) + 10 * z(r, vor ? 1 : 0, vor ? 9 : 8) + (vor ? 0 : 9) : vor ? 100 * z(r, 2, 10) : 100 * z(r, 1, 9) + 99, a = vor ? n - 1 : n + 1;
        const fallen = vor ? [[n + 1, 'begriff', 'Das ist der Nachfolger. Der Vorgänger ist um 1 kleiner.'], ...(s === 2 ? [[n + 9, 'rechnen', 'Die Einer werden zur 9. Dafür wird der Zehner um 1 kleiner.']] : []), ...(s === 3 ? [[n + 99, 'rechnen', n === 1000 ? 'Hunderter, Zehner und Einer werden zu 9. Die 1 vorn fällt dafür weg.' : 'Zehner und Einer werden zu 9. Dafür wird der Hunderter um 1 kleiner.'], [n - 91, 'rechnen', 'Auch der Zehner wird zur 9, nicht zur 0.'], [n - 100, 'stelle', 'Das ist ein ganzer Hunderter weniger. Der Vorgänger ist nur um 1 kleiner.']] : []), [n - 10, 'stelle', 'Du bist 10 zurückgegangen. Der Vorgänger ist nur um 1 kleiner.']]
          : [[n - 1, 'begriff', 'Das ist der Vorgänger. Der Nachfolger ist um 1 größer.'], ...(s === 2 ? [[n - 9, 'rechnen', 'Die Einer springen auf 0. Dafür wird der Zehner um 1 größer.']] : []), ...(s === 3 ? [[n - 99, 'rechnen', 'Zehner und Einer springen auf 0. Dafür wird der Hunderter um 1 größer.'], [n - 9, 'rechnen', 'Auch der Zehner springt auf 0. Dafür wird der Hunderter um 1 größer.']] : []), ...(n + 10 <= 1000 ? [[n + 10, 'stelle', 'Du bist 10 weitergegangen. Der Nachfolger ist nur um 1 größer.']] : [])];
        const warum = vor ? (n === 1000 ? 'Eins weniger als 1000: Alle drei Stellen werden zu 9. Das ist 999.' : n % 100 === 0 ? `Zehner und Einer werden zu 9, der Hunderter wird um 1 kleiner: ${a}.` : n % 10 === 0 ? `Die Einer werden zur 9, der Zehner wird um 1 kleiner: ${a}.` : `Eins weniger als ${n} ist ${a}.`)
          : n === 999 ? 'Nach 999 sind alle drei Stellen voll. Es kommt eine neue Stelle dazu: 1000.' : n % 100 === 99 ? `Zehner und Einer springen auf 0, der Hunderter wird um 1 größer: ${a}.` : n % 10 === 9 ? `Die Einer springen auf 0, der Zehner wird um 1 größer: ${a}.` : `Eins mehr als ${n} ist ${a}.`;
        return zahl(vor ? `Wie heißt der Vorgänger von ${n}?` : `Wie heißt der Nachfolger von ${n}?`, a, '', vor ? 'Der Vorgänger ist die Zahl direkt davor: eins weniger.' : 'Der Nachfolger ist die Zahl direkt danach: eins mehr.', warum, tab(['Vorgänger', 'Zahl', 'Nachfolger'], vor ? ['…', `${n}`, n < 1000 ? `${n + 1}` : ''] : [`${n - 1}`, `${n}`, '…']), { fallen });
      },
      (s, r) => { // Nachbarzehner
        const vor = r() < .5, n = s < 3 ? 100 * z(r, 1, 9) + 10 * z(r, 1, 8) + z(r, 1, 9) : vor ? 100 * z(r, 1, 9) + z(r, 1, 9) : 100 * z(r, 1, 9) + 90 + z(r, 1, 9), u = n - n % 10, a = vor ? u : u + 10, h = n - n % 100;
        return zahl(vor ? `Welche Zehnerzahl liegt direkt vor ${n}?` : `Welche Zehnerzahl liegt direkt nach ${n}?`, a, '', 'Eine Zehnerzahl endet auf 0.', `${n} liegt zwischen ${u} und ${u + 10}. ${vor ? 'Davor' : 'Danach'} liegt ${a}.`, s === 1 ? nl(u, u + 10, 1, { [n]: `${n}` }) : strahl(h, h + 100, 10, [0, 5, 10], [[(n - h) / 10, `${n}`]]), { fallen: [
          [vor ? u + 10 : u, 'begriff', vor ? 'Das ist die Zehnerzahl danach. Gesucht ist die davor.' : 'Das ist die Zehnerzahl davor. Gesucht ist die danach.'],
          ...(s === 3 && !vor ? [[u - 90, 'stelle', 'Die nächste Zehnerzahl liegt schon im nächsten Hunderter.']] : []),
          [vor ? h : h + 100, 'stelle', 'Das ist eine Hunderterzahl. Gesucht ist die nächste Zehnerzahl.'],
          [vor ? n - 1 : n + 1, 'begriff', vor ? 'Das ist der Vorgänger. Eine Zehnerzahl endet auf 0.' : 'Das ist der Nachfolger. Eine Zehnerzahl endet auf 0.'],
          [vor ? n - 10 : n + 10, 'regel', `Du hast 10 ${vor ? 'zurückgezählt' : 'weitergezählt'}. Eine Zehnerzahl endet aber auf 0.`]] });
      },
      (s, r) => { // Nachbarhunderter
        let vor = r() < .5, n;
        if (s === 1) n = 100 * z(r, 1, 8) + 10 * z(r, 2, 7) + z(r, 1, 9);
        else if (s === 2) n = 100 * z(r, 1, 8) + aus(r, [z(r, 1, 9), 90 + z(r, 1, 9), 10 * z(r, 1, 9)]);
        else if (r() < .6) n = z(r, 901, 999); else { n = z(r, 11, 99); vor = false; }
        const u = n - n % 100, a = vor ? u : u + 100;
        return zahl(vor ? `Welche Hunderterzahl liegt direkt vor ${n}?` : `Welche Hunderterzahl liegt direkt nach ${n}?`, a, '', 'Eine Hunderterzahl endet auf zwei Nullen.', `${n} liegt zwischen ${u} und ${u + 100}. ${vor ? 'Davor' : 'Danach'} liegt ${a}.`, nl(0, 1000, 100, { [n]: `${n}` }), { fallen: ganz([
          [vor ? u + 100 : u, 'begriff', vor ? 'Das ist die Hunderterzahl danach. Gesucht ist die davor.' : 'Das ist die Hunderterzahl davor. Gesucht ist die danach.'],
          ...(n % 10 ? [[vor ? n - n % 10 : n - n % 10 + 10, 'stelle', 'Das ist eine Zehnerzahl. Eine Hunderterzahl endet auf zwei Nullen.']] : []),
          [vor ? n - 100 : n + 100, 'regel', `Du hast 100 ${vor ? 'zurückgezählt' : 'weitergezählt'}. Eine Hunderterzahl endet aber auf zwei Nullen.`]]).filter(f => f[0] > 0) });
      },
      (s, r) => { // Zwischen welchen Nachbarn?
        const n = s < 3 ? 100 * z(r, 1, 8) + 10 * z(r, 1, 8) + z(r, 1, 9) : 100 * z(r, 1, 9) + aus(r, [z(r, 1, 9), 90 + z(r, 1, 9)]), zehner = s === 1 || (s === 3 && r() < .5), u = n - n % 10, h = n - n % 100;
        const Z = `${u} und ${u + 10}`, H = `${h} und ${h + 100}`;
        return wahl(r, `Zwischen welchen Nachbar${zehner ? 'zehnern' : 'hundertern'} liegt ${n}?`, zehner ? Z : H, [[zehner ? H : Z, 'begriff', zehner ? 'Das sind die Nachbarhunderter. Nachbarzehner liegen viel näher an der Zahl.' : 'Das sind die Nachbarzehner. Nachbarhunderter enden auf zwei Nullen.'], [`${n - 1} und ${n + 1}`, 'begriff', `Das sind Vorgänger und Nachfolger. Gesucht sind ${zehner ? 'Zehnerzahlen' : 'Hunderterzahlen'}.`]], zehner ? 'Nachbarzehner sind die Zehnerzahlen direkt davor und danach.' : 'Nachbarhunderter sind die Hunderterzahlen direkt davor und danach.', `${n} liegt zwischen ${zehner ? Z : H}. Das sind die nächsten ${zehner ? 'Zehnerzahlen' : 'Hunderterzahlen'} davor und danach.`, zehner ? strahl(h, h + 100, 10, [0, 5, 10], [[(n - h) / 10, `${n}`]]) : nl(0, 1000, 100, { [n]: `${n}` }));
      }
    ]
  });

  // Runden bis 1000: dieselben Denkfehler für reine und eingekleidete Aufgaben
  const rundung = (n, st) => { const u = n - n % st, zi = Math.floor(n % st / (st / 10)), auf = zi >= 5; return { u, o: u + st, a: auf ? u + st : u, auf, zi }; };
  const sindEs = k => k === 1 ? 'ist es 1' : `sind es ${k}`;
  const aufZehner = (q, n, einheit = '') => {
    const { u, o, a, auf, zi } = rundung(n, 10);
    return zahl(q, a, einheit, zi === 5 ? 'Die Zahl liegt genau in der Mitte. Was ist für die 5 abgemacht?' : `Liegt ${n} näher an ${u} oder an ${o}?`, zi === 5 ? `${n} liegt genau in der Mitte zwischen ${u} und ${o}. Bei 5 wird aufgerundet: ${a}.` : `Bis ${u} ${sindEs(n - u)}, bis ${o} ${sindEs(o - n)}. Also ist ${a} näher.`, nl(u, o, 1, { [n]: `${n}` }), { fallen: [
      [auf ? u : o, 'regel', auf ? `Die Einerziffer ist ${zi}. Ab 5 wird aufgerundet.` : `Die Einerziffer ist ${zi}. Bis 4 wird abgerundet.`],
      ...(auf && o % 100 === 0 ? [[o - 100, 'stelle', 'Die nächste Zehnerzahl liegt schon im nächsten Hunderter.']] : []),
      [Math.round(n / 100) * 100, 'stelle', 'Das ist auf Hunderter gerundet. Gesucht ist die nächste Zehnerzahl.']],
    schritte: [['Welche Zehnerzahl liegt direkt davor?', u], ['Welche Zehnerzahl liegt direkt danach?', o], ['Welche von beiden ist die gerundete Zahl?', a]] });
  };
  const aufHunderter = (q, n, einheit = '') => {
    const { u, o, a, auf, zi } = rundung(n, 100), e = n % 10, streit = (e >= 5) !== auf;
    return zahl(q, a, einheit, n % 100 === 50 ? 'Die Zahl liegt genau in der Mitte. Was ist für die 5 abgemacht?' : `Liegt ${n} näher an ${u} oder an ${o}? Schau auf die Zehnerziffer.`, `Die Zehnerziffer ist ${zi}. ${auf ? 'Ab 5 wird aufgerundet' : 'Bis 4 wird abgerundet'}: ${a}. Die Einer spielen keine Rolle.`, nl(u, o, 10, { [n]: `${n}` }), { fallen: [
      [auf ? u : o, streit && n % 100 !== 50 ? 'stelle' : 'regel', n % 100 === 50 ? 'Genau in der Mitte wird aufgerundet. So ist es abgemacht.' : zi === 4 && streit ? 'Du hast erst auf Zehner gerundet und dann noch einmal. Schau nur einmal hin: auf die Zehnerziffer 4.' : streit ? `Du hast auf die Einer geschaut. Beim Runden auf Hunderter entscheidet die Zehnerziffer ${zi}.` : auf ? `Die Zehnerziffer ist ${zi}. Ab 5 wird aufgerundet.` : `Die Zehnerziffer ist ${zi}. Bis 4 wird abgerundet.`],
      [Math.round(n / 10) * 10, 'stelle', n % 10 ? 'Das ist auf Zehner gerundet. Gesucht ist die nächste Hunderterzahl.' : 'Das ist die Zahl selbst. Gesucht ist die nächste Hunderterzahl.']],
    schritte: [['Welche Ziffer steht auf dem Zehnerplatz?', zi], ['Wie heißt die gerundete Zahl?', a]] });
  };
  const RUND3 = [['Im Zoo waren am Samstag', 'Besucher'], ['In die Schule gehen', 'Kinder'], ['Das dicke Buch hat', 'Seiten'], ['Im Hochhaus gibt es', 'Fenster'], ['Auf dem Parkplatz stehen', 'Autos'], ['Der Bauer erntet', 'Kürbisse']];

  Fertig('zahlen1000.runden', {
    merk: 'Runden heißt: Nimm den näheren Nachbarn. Bei 0 bis 4 rundest du ab, bei 5 bis 9 auf.',
    clip: [
      ['Im Zirkus sitzen 287 Leute. Papa sagt: ungefähr 290.', big(['287', 'ungefähr 290'])],
      ['Papa hat gerundet: 290 ist nah dran und man merkt es sich besser.', nl(280, 290, 1, { 287: '287' })],
      ['Bis 280 sind es 7 Schritte, bis 290 nur 3. Papa rundet auf.', nl(280, 290, 1, { 287: '287' })],
      ['Und 283? Welche Zehnerzahl liegt näher?', nl(280, 290, 1, { 283: '283' }), { frage: ['280', '290'], ok: 0 }],
      ['283 liegt näher an 280. Du rundest ab.', nl(280, 290, 1, { 283: '283' })],
      ['Und 285, genau in der Mitte? Abgemacht ist: aufrunden.', nl(280, 290, 1, { 285: '285' })],
      ['Die Regel: bei 0 bis 4 abrunden, ab 5 aufrunden.', tab(['Einer', 'du rundest'], ['0 bis 4', 'ab'], ['5 bis 9', 'auf'])],
      ['Bei Hundertern entscheiden genauso die Zehner: 287 wird zu 300.', nl(200, 300, 10, { 287: '287' })]
    ],
    zeig: [
      ['Wir runden 364 auf Hunderter. Die Nachbarhunderter sind 300 und 400.', nl(300, 400, 10, { 364: '364' })],
      ['Die Mitte ist 350. Die 364 liegt dahinter, also näher an 400.', nl(300, 400, 10, { 350: 'Mitte', 364: '364' })],
      ['Das siehst du auch an der Zehnerziffer: Es ist eine 6. Ab 5 wird aufgerundet.', big('3[6]4')],
      ['Die Einer spielen dabei keine Rolle. Nur die Zehnerziffer entscheidet.', big('36[4]')],
      ['Gerundet sind es 400. Du schreibst 364 ≈ 400. Das Zeichen ≈ heißt: ungefähr.', big('364 ≈ 400')]
    ],
    anders: [
      ['Leg 364 mit Material. 3 Platten sind voll. Dazu kommt ein Rest von 64.', dien(3, 6, 4)],
      ['Eine halbe Platte wäre 50. Der Rest 64 ist mehr als eine halbe Platte.', big(['Rest: 64', 'halbe Platte: 50'])],
      ['Mehr als die Hälfte: Du füllst auf zur nächsten vollen Platte. Es werden 400.', dien(4, 0, 0)],
      ['Bei 338 ist der Rest 38. Das ist weniger als 50. Du bleibst bei 300.', dien(3, 3, 8)]
    ],
    gen: [
      (s, r) => { const h = z(r, 1, 9), n = s === 1 ? 100 * h + 10 * z(r, 1, 8) + aus(r, [1, 2, 3, 4, 6, 7, 8, 9]) : s === 2 ? 100 * h + 10 * z(r, 1, 8) + aus(r, [5, 5, 4, 6, z(r, 1, 9)]) : 100 * h + aus(r, [90 + z(r, 5, 9), z(r, 1, 4), 90 + z(r, 5, 9)]); return aufZehner(`Runde ${n} auf Zehner.`, n); },
      (s, r) => {
        const h = z(r, 1, 8), zi = z(r, 0, 9), auf = zi >= 5; let n;
        if (s === 1) n = 100 * h + 10 * aus(r, [1, 2, 3, 6, 7, 8]) + z(r, 0, 4); else if (s === 2) n = 100 * h + 10 * zi + (auf ? z(r, 0, 4) : z(r, 5, 9)); else n = aus(r, [100 * h + 50, 100 * h + 40 + z(r, 5, 9), 950 + z(r, 0, 49), z(r, 51, 99), 100 * h + 50 + z(r, 1, 4)]);
        if (s === 1 && n % 100 >= 50) n += 5;
        return aufHunderter(`Runde ${n} auf Hunderter.`, n);
      },
      (s, r) => { // Welche Zahl passt zur gerundeten?
        if (s === 1) { const n = 100 * z(r, 1, 9) + 10 * z(r, 1, 8) + aus(r, [1, 2, 3, 4, 6, 7, 8, 9]), { u, o, a, auf } = rundung(n, 10), fern = auf ? u : o; return wahl(r, `Welche Zehnerzahl liegt näher an ${n}?`, `${a}`, [[`${fern}`, 'ablesen', `Zähle die Schritte: Wie weit ist es bis ${u}? Und wie weit bis ${o}?`]], 'Zähle die Schritte bis zu beiden Zehnerzahlen.', `Bis ${a} ${sindEs(Math.abs(n - a))}, bis ${fern} ${sindEs(Math.abs(n - fern))}. Also liegt ${a} näher.`, nl(u, o, 1, { [n]: `${n}` })); }
        if (s === 2) {
          const t = 100 * z(r, 1, 9) + 10 * z(r, 1, 8), ok = t + aus(r, [-5, -4, -3, -2, -1, 1, 2, 3, 4]), f1 = t + z(r, 5, 9), f2 = t - z(r, 6, 9);
          return wahl(r, `Eine Zahl wurde auf Zehner gerundet. Heraus kam ${t}. Welche Zahl kann es gewesen sein?`, `${ok}`, [[`${f1}`, 'regel', `${f1} wird zu ${t + 10} gerundet. Ab der Einerziffer 5 geht es hoch.`], [`${f2}`, 'regel', `${f2} wird zu ${t - 10} gerundet. Diese Zehnerzahl liegt näher.`]], `Runde jede Zahl auf Zehner. Bei welcher kommt ${t} heraus?`, `Alle Zahlen von ${t - 5} bis ${t + 4} werden zu ${t} gerundet. Dazu gehört ${ok}.`, nl(t - 10, t + 10, 5, { [t]: `${t}` }));
        }
        const t = 100 * z(r, 2, 9), ok = r() < .5 ? t - z(r, 41, 50) : t + z(r, 40, 49), f1 = t + z(r, 50, 59), f2 = t - z(r, 51, 60);
        return wahl(r, `Eine Zahl wurde auf Hunderter gerundet. Heraus kam ${t}. Welche Zahl kann es gewesen sein?`, `${ok}`, [[`${f1}`, 'regel', `${f1} wird zu ${t + 100} gerundet. Die Zehnerziffer ist 5.`], [`${f2}`, 'regel', `${f2} wird zu ${t - 100} gerundet. Die Zehnerziffer ist 4.`]], `Runde jede Zahl auf Hunderter. Bei welcher kommt ${t} heraus?`, `Alle Zahlen von ${t - 50} bis ${t + 49} werden zu ${t} gerundet. Dazu gehört ${ok}.`, nl(t - 100, t + 100, 50, { [t]: `${t}` }));
      },
      (s, r) => { // im Alltag
        const [anfang, ding] = aus(r, RUND3), h = z(r, 1, 8), zi = z(r, 0, 9);
        if (s === 1) { const n = 100 * h + 10 * z(r, 1, 8) + aus(r, [1, 2, 3, 4, 6, 7, 8, 9]); return aufZehner(`${anfang} ${n} ${ding}. Wie viele sind das ungefähr? Runde auf Zehner.`, n, ding); }
        const n = s === 2 ? 100 * h + 10 * aus(r, [1, 2, 3, 6, 7, 8]) + z(r, 1, 9) : 100 * h + 10 * zi + (zi >= 5 ? z(r, 1, 4) : z(r, 5, 9));
        return aufHunderter(`${anfang} ${n} ${ding}. Wie viele sind das ungefähr? Runde auf Hunderter.`, n, ding);
      }
    ]
  });

  const ANDERS = { 2: 20, 5: 50, 10: 100, 15: 10, 20: 2, 25: 20, 30: 3, 40: 4, 50: 5, 75: 70, 100: 10, 125: 120 };
  /** Startzahl für eine Folge mit Abstand d, die bis 1000 passt */
  const start3 = (r, d, fein, n = 5) => { const e = Math.abs(d), u = fein ? (e % 10 ? 5 : 10) : e, weg = (n - 1) * e; return d > 0 ? u * z(r, 1, Math.floor((1000 - weg) / u)) : u * z(r, Math.ceil((weg + u) / u), Math.floor(1000 / u)); };

  Fertig('zahlen1000.folgen', {
    merk: 'Rechne den Abstand zwischen zwei Nachbarn aus. Das ist die Regel. Damit rechnest du weiter.',
    clip: [
      ['Emil zählt seine Schritte: 250, 300, 350. Und dann?', reihe(250, 300, 350, '?')],
      ['Schau auf den Abstand: von 250 bis 300 sind es 50. Von 300 bis 350 auch.', sprung(250, [50, 50])],
      ['Die Regel heißt: immer plus 50. Welche Zahl kommt nach 350?', reihe(250, 300, 350, '?'), { frage: ['360', '400'], ok: 1 }],
      ['350 plus 50 sind 400. Dann kommen 450 und 500.', reihe(250, 300, 350, 400, 450, 500)],
      ['Folgen können auch rückwärts laufen: 720, 710, 700. Immer minus 10.', reihe(720, 710, 700, '?')],
      ['Nach 700 kommt 690. Am Hunderter ändern sich zwei Stellen.', reihe(720, 710, 700, 690)],
      ['Finde immer zuerst die Regel. Dann rechne Schritt für Schritt.', big(['+ 50', '− 10'])]
    ],
    zeig: [
      ['Wie geht die Folge weiter? 275, 300, 325 und dann?', reihe(275, 300, 325, '?')],
      ['Von 275 bis 300 sind es 25. Von 300 bis 325 auch. Die Regel: immer plus 25.', big(['275 + 25 = 300', '300 + 25 = 325'])],
      ['Rechne mit der Regel weiter: 325 + 25 = 350.', big('325 + 25 = 350')],
      ['Probe: Der Abstand ist überall 25. Die Folge stimmt.', reihe(275, 300, 325, 350)]
    ],
    anders: [
      ['Ein Frosch hüpft am Zahlenstrahl. Jeder Sprung ist gleich weit.', sprung(275, [25, 25], { bogen: ['?', '?'] })],
      ['Er landet bei 300 und dann bei 325. Jeder Sprung ist also 25 lang.', sprung(275, [25, 25])],
      ['Der nächste Sprung ist wieder 25 lang. Der Frosch landet bei 350.', sprung(275, [25, 25, 25])]
    ],
    gen: [
      (s, r) => { // fortsetzen
        const d = s === 1 ? aus(r, [10, 100, 5, 2, 50]) : s === 2 ? aus(r, [20, 25, 50, 30, -10, -100, -5]) : aus(r, [-20, -25, -50, -15, -30, 15, 125, 75, 40]), e = Math.abs(d), fl = folge(start3(r, d, s > 1), d), a = fl[4], v = d > 0 ? 1 : -1;
        return zahl('Wie geht die Folge weiter?', a, '', 'Wie groß ist der Abstand zwischen zwei Nachbarn? Ist er überall gleich?', `Die Regel ist ${regel(d)}. ${fl[3]} ${d > 0 ? '+' : '−'} ${e} = ${a}.`, reihe(...fl.slice(0, 4), '?'), { fallen: ganz([
          ...(e < 100 && Math.floor(fl[3] / 100) !== Math.floor(a / 100) ? [[a - v * 100, 'stelle', d > 0 ? a % 100 === 0 ? 'Du kommst genau beim nächsten Hunderter an. Der Hunderter wird um 1 größer.' : 'Du bist über einen Hunderter gegangen. Der Hunderter wird um 1 größer.' : 'Du bist unter einen Hunderter gegangen. Der Hunderter wird um 1 kleiner.']] : []),
          ...(e !== 10 ? [[fl[3] + v * 10, 'regel', `Der Abstand ist hier nicht 10. Rechne nach: von ${fl[0]} bis ${fl[1]}.`]] : []),
          ...(e !== 1 ? [[fl[3] + v, 'regel', 'Die Folge zählt nicht in Einerschritten. Wie groß ist der Abstand?']] : []),
          [fl[3] - d, 'ablesen', d > 0 ? 'Die Zahlen werden größer. Du bist rückwärts gegangen.' : 'Die Zahlen werden kleiner. Du bist vorwärts gegangen.']]),
        schritte: [[`Wie groß ist der Abstand von ${fl[0]} bis ${fl[1]}?`, e], ['Wie heißt die nächste Zahl?', a]] });
      },
      (s, r) => { // Lücke
        const d = s === 1 ? aus(r, [10, 20, 100, 5, 50]) : s === 2 ? aus(r, [25, 30, 40, -10, -20, -50]) : aus(r, [-25, -30, 15, 75, 125, -15]), e = Math.abs(d), fl = folge(start3(r, d, s > 1), d), i = s === 3 ? 0 : z(r, 1, 3), a = fl[i], v = d > 0 ? 1 : -1;
        return zahl('Welche Zahl fehlt in der Folge?', a, '', i ? 'Finde die Regel dort, wo zwei Zahlen nebeneinanderstehen.' : 'Finde zuerst die Regel. Am Anfang der Folge musst du rückwärts rechnen.', i ? `Die Regel ist ${regel(d)}. ${fl[i - 1]} ${d > 0 ? '+' : '−'} ${e} = ${a}.` : `Die Regel ist ${regel(d)}. Rückwärts gerechnet: ${fl[1]} ${d > 0 ? '−' : '+'} ${e} = ${a}.`, reihe(...fl.map((x, k) => k === i ? '?' : x)), { fallen: ganz([
          ...(i ? (e !== 10 ? [[fl[i - 1] + v * 10, 'regel', 'Der Abstand ist hier nicht 10. Rechne ihn an zwei Nachbarn aus.']] : []) : [[fl[1] + d, 'ablesen', 'Die Lücke steht am Anfang. Dort musst du die Regel rückwärts anwenden.']]),
          [e, 'schritt', 'Das ist der Abstand. Gesucht ist die Zahl, die in der Lücke steht.']]),
        schritte: [['Wie groß ist der Abstand zwischen zwei Nachbarn?', e], ['Welche Zahl fehlt?', a]] });
      },
      (s, r) => { // Regel erkennen
        const d = s === 1 ? aus(r, [10, 100, 5, 2, 50, 20]) : s === 2 ? aus(r, [25, -10, -100, 30, -5, -50]) : aus(r, [-25, 15, -15, 75, 125, -30, -40]), e = Math.abs(d), fl = folge(start3(r, d, s > 1, 4), d, 4), v = d > 0 ? 1 : -1;
        return wahl(r, 'Welche Regel passt zu der Folge?', regel(d), [[regel(-d), 'ablesen', `Die Zahlen werden ${d > 0 ? 'größer' : 'kleiner'}. Also wird ${d > 0 ? 'dazugezählt' : 'abgezogen'}.`], [regel(v * ANDERS[e]), 'rechnen', `Rechne nach: Wie weit ist es von ${fl[0]} bis ${fl[1]}?`]], 'Rechne den Abstand zwischen zwei Nachbarn aus. Werden die Zahlen größer oder kleiner?', `Von ${fl[0]} bis ${fl[1]} sind es ${e}, von ${fl[1]} bis ${fl[2]} auch. Die Zahlen werden ${d > 0 ? 'größer' : 'kleiner'}: ${regel(d)}.`, reihe(...fl));
      },
      (s, r) => { // Fehler finden
        const d = s === 1 ? aus(r, [10, 100, 50]) : s === 2 ? aus(r, [20, 25, 5, 30]) : aus(r, [-10, -20, -25, -50]), e = Math.abs(d), fl = folge(start3(r, d, s > 1), d), i = z(r, 1, 3), ab = aus(r, e === 5 ? [1, -1, 2] : e === 10 ? [5, -5] : e === 25 ? [5, -5, 10] : e === 100 ? [10, -10, 50] : [10, -10, 5]), falsch = fl[i] + ab;
        return zahl('In dieser Folge ist eine Zahl falsch. Welche?', falsch, '', 'Rechne alle Abstände aus. Wo passt einer nicht zu den anderen?', `Die Regel ist ${regel(d)}. Nach ${fl[i - 1]} müsste ${fl[i]} kommen. Dort steht aber ${falsch}.`, reihe(...fl.map((x, k) => k === i ? falsch : x)), { fallen: [
          [fl[i], 'begriff', 'Das ist die Zahl, die dort stehen müsste. Gefragt ist die falsche Zahl aus der Folge.'],
          [fl[i + 1], 'ablesen', 'Diese Zahl passt zur Regel. Der Fehler steckt direkt davor.'],
          [fl[i - 1], 'ablesen', 'Diese Zahl passt zur Regel. Der Fehler steckt direkt dahinter.']],
        schritte: [['Welcher Abstand kommt in der Folge zweimal vor?', e], ['Welche Zahl passt nicht zu diesem Abstand?', falsch]] });
      }
    ]
  });

  /** Ergänzen von a bis 1000 mit den typischen Denkfehlern */
  const bis1000 = (q, a, einheit = '') => {
    const ans = 1000 - a, h = Math.ceil(a / 100) * 100, zn = Math.ceil(a / 10) * 10, pic = model(1000, a, '?');
    if (a % 100 === 0) { const k = a / 100; return zahl(q, ans, einheit, `Denk an die kleine Aufgabe: ${k} + ▢ = 10.`, `${k} + ${10 - k} = 10. Mit Hundertern heißt das: ${a} + ${ans} = 1000.`, pic, { fallen: [[10 * (10 - k), 'stelle', `Es fehlen ${10 - k} Hunderter, nicht ${10 - k} Zehner.`], [10 - k, 'stelle', `Das ist die Anzahl der Hunderter. Wie viel sind ${10 - k} Hunderter wert?`]] }); }
    if (a % 10 === 0) return zahl(q, ans, einheit, `Geh zuerst bis ${h}. Wie viel fehlt dann noch bis 1000?`, `Von ${a} bis ${h} sind es ${h - a}. Von ${h} bis 1000 sind es ${1000 - h}. Zusammen: ${ans}.`, pic, { fallen: [
      [ans + 100, 'rechnen', `Probe: ${a} + ${ans + 100} = 1100. Die Zehner füllen schon einen Hunderter auf.`], [h - a, 'schritt', `Das reicht nur bis ${h}. Von dort fehlt noch ein Stück bis 1000.`], [1000 - h, 'schritt', `Das ist nur das Stück von ${h} bis 1000. Der Weg von ${a} bis ${h} fehlt noch.`]],
    schritte: [[`Wie viel fehlt von ${a} bis ${h}?`, h - a], [`Wie viel fehlt von ${h} bis 1000?`, 1000 - h], ['Wie viel fehlt also zusammen?', ans]] });
    return zahl(q, ans, einheit, 'Geh in Schritten: zum nächsten Zehner, zum nächsten Hunderter, dann bis 1000.', `${a} + ${zn - a} = ${zn}. ${zn === h ? '' : `${zn} + ${h - zn} = ${h}. `}${h} + ${1000 - h} = 1000. Zusammen: ${ans}.`, pic, { fallen: [
      [ans + 10, 'rechnen', `Probe: ${a} + ${ans + 10} = 1010. Die Einer füllen schon einen Zehner auf.`], [ans + 100, 'rechnen', `Probe: ${a} + ${ans + 100} = 1100. Da ist ein Hunderter zu viel.`], [ans + 110, 'rechnen', 'Nur die Einer ergänzen zu 10. Zehner und Hunderter ergänzen danach zu 9.']],
    schritte: [[`Wie viel fehlt von ${a} bis ${zn}?`, zn - a], ...(zn === h ? [] : [[`Wie viel fehlt von ${zn} bis ${h}?`, h - zn]]), [`Wie viel fehlt von ${h} bis 1000?`, 1000 - h], ['Wie viel fehlt also zusammen?', ans]] });
  };
  const zahl1000 = (s, r) => s === 1 ? 100 * z(r, 1, 8) : s === 2 ? 100 * z(r, 1, 8) + 10 * z(r, 1, 9) : 100 * z(r, 1, 8) + 10 * z(r, 0, 8) + aus(r, [5, 5, z(r, 1, 9)]);
  const TAUSEND = [['Das Puzzle hat 1000 Teile.', n => `${n} Teile liegen schon.`, 'Wie viele Teile fehlen noch?', 'Teile'], ['Im Zirkuszelt gibt es 1000 Plätze.', n => `${n} Plätze sind besetzt.`, 'Wie viele Plätze sind noch frei?', 'Plätze'], ['Für das nächste Level braucht Ali 1000 Punkte.', n => `Er hat schon ${n} Punkte.`, 'Wie viele Punkte fehlen ihm noch?', 'Punkte'], ['Die Klasse will 1000 Kronkorken sammeln.', n => `${n} hat sie schon.`, 'Wie viele Kronkorken fehlen noch?', 'Kronkorken'], ['In der Packung waren 1000 Blatt Papier.', n => `${n} Blatt sind schon verbraucht.`, 'Wie viele Blatt sind noch da?', 'Blatt'], ['Ida will heute 1000 Schritte gehen.', n => `${n} Schritte hat sie schon.`, 'Wie viele Schritte fehlen noch?', 'Schritte']];

  Fertig('zahlen1000.zerlegen', {
    merk: 'Ergänze in Schritten: erst zum nächsten Hunderter, dann bis 1000.',
    clip: [
      ['Ein Puzzle hat 1000 Teile. 700 liegen. Wie viele fehlen?', model(1000, 700, '?')],
      ['Du kennst 7 + 3 = 10. Mit Hundertern geht es genauso: 700 + 300 = 1000.', big(['7 + 3 = 10', '700 + 300 = 1000'])],
      ['Es fehlen also 300 Teile.', model(1000, 700, 300)],
      ['Später liegen 650 Teile. Geh zuerst bis 700. Wie viel fehlt bis dahin?', nl(600, 1000, 50, { 650: '650' }), { frage: ['50', '150'], ok: 0 }],
      ['Von 650 bis 700 sind es 50. Von 700 bis 1000 sind es noch 300.', sprung(650, [50, 300])],
      ['Zusammen fehlen 350. Probe: 650 + 350 = 1000.', model(1000, 650, 350)]
    ],
    zeig: [
      ['Wie viel fehlt von 460 bis 1000?', model(1000, 460, '?')],
      ['Geh zuerst zum nächsten Hunderter: 460 + 40 = 500. Denk an 6 + 4 = 10.', sprung(460, [40])],
      ['Dann von 500 bis 1000. Das sind noch 500.', sprung(460, [40, 500])],
      ['Beide Schritte zusammen: 40 + 500 = 540. Es fehlen 540.', big('40 + 500 = 540')],
      ['Probe: 460 + 540 = 1000. Es stimmt.', model(1000, 460, 540)]
    ],
    anders: [
      ['Leg 460 mit Material: 4 Platten und 6 Stangen. Das Ziel sind 10 Platten, also 1000.', dien(4, 6, 0)],
      ['Mit 4 Stangen mehr wird aus den Stangen eine volle Platte. Jetzt sind es 5 Platten.', dien(5, 0, 0)],
      ['Bis 10 Platten fehlen noch 5 Platten. Das sind 500.', dien(10, 0, 0)],
      ['Dazugelegt hast du 5 Platten und 4 Stangen. Das sind 540.', dien(5, 4, 0)]
    ],
    gen: [
      (s, r) => { const a = zahl1000(s, r); return bis1000(r() < .5 ? `${a} + ▢ = 1000. Welche Zahl gehört ins Kästchen?` : `Wie viel fehlt von ${a} bis 1000?`, a); },
      (s, r) => { // zum nächsten Hunderter
        const H = 100 * z(r, 1, 10), a = s === 1 ? H - 10 * z(r, 1, 9) : H - 10 * z(r, 1, 9) - z(r, 1, 9), ans = H - a, zn = Math.ceil(a / 10) * 10, t = a % 100 / 10, pic = nl(H - 100, H, 10, { [a]: `${a}` });
        if (s === 1) return zahl(`${a} + ▢ = ${H}. Welche Zahl gehört ins Kästchen?`, ans, '', `Denk an die kleine Aufgabe: ${t} + ▢ = 10.`, `${t} + ${10 - t} = 10. Mit Zehnern heißt das: ${a} + ${ans} = ${H}.`, pic, { fallen: [[ans / 10, 'stelle', 'Das ist die Anzahl der Zehner. Wie viel sind sie wert?'], [ans + 100, 'stelle', `Das ist zu viel. Von ${a} bis ${H} ist es weniger als 100.`]] });
        return zahl(s === 2 ? `${a} + ▢ = ${H}. Welche Zahl gehört ins Kästchen?` : aus(r, [`▢ + ${a} = ${H}. Welche Zahl gehört ins Kästchen?`, `Wie viel fehlt von ${a} bis zur nächsten Hunderterzahl?`]), ans, '', 'Geh zuerst bis zur nächsten Zehnerzahl. Wie weit ist es von dort noch?', `${a} + ${zn - a} = ${zn}. ${zn} + ${H - zn} = ${H}. Zusammen: ${ans}.`, pic, { fallen: [
          [ans + 10, 'rechnen', `Probe: ${a} + ${ans + 10} = ${H + 10}. Die Einer füllen schon einen Zehner auf.`], [zn - a, 'schritt', `Das reicht nur bis ${zn}. Von dort fehlt noch ein Stück bis ${H}.`], [H - zn, 'schritt', `Das ist nur das Stück von ${zn} bis ${H}. Der Anfang fehlt noch.`]],
        schritte: [[`Wie viel fehlt von ${a} bis ${zn}?`, zn - a], [`Wie viel fehlt von ${zn} bis ${H}?`, H - zn], ['Wie viel fehlt also zusammen?', ans]] });
      },
      (s, r) => { const [anfang, mitte, frage, ding] = aus(r, TAUSEND), a = zahl1000(s, r); return bis1000(`${anfang} ${mitte(a)} ${frage}`, a, ding); },
      (s, r) => { // Welche zwei Zahlen ergeben 1000?
        const a = zahl1000(s, r), b = 1000 - a, f = s === 1 ? [[`${a} + ${b + 100}`, 'rechnen', `Rechne nach: ${a} + ${b + 100} = 1100. Das ist ein Hunderter zu viel.`], [`${a} + ${b + 10}`, 'rechnen', `Rechne nach: ${a} + ${b + 10} = 1010. Das ist ein Zehner zu viel.`]]
          : s === 2 ? [[`${a} + ${b + 100}`, 'rechnen', 'Das sind zusammen 1100. Die Zehner füllen schon einen Hunderter auf.'], [`${a} + ${b - 100}`, 'rechnen', 'Das sind zusammen nur 900. Es fehlt noch ein Hunderter.']]
            : [[`${a} + ${b + 10}`, 'rechnen', 'Das sind zusammen 1010. Die Einer füllen schon einen Zehner auf.'], [`${a} + ${b + 100}`, 'rechnen', 'Das sind zusammen 1100. Da ist ein Hunderter zu viel.']];
        return wahl(r, 'Welche zwei Zahlen ergeben zusammen genau 1000?', `${a} + ${b}`, f, `Ergänze ${a} Schritt für Schritt bis 1000. Was fehlt?`, `Probe: ${a} + ${b} = 1000. Bei den anderen Paaren kommt nicht 1000 heraus.`, model(1000, a, '?'));
      }
    ]
  });

  // =====================================================================
  // Klasse 4: Zahlen bis zur Million
  // =====================================================================
  /** Ziffern einer Zahl mit l Stellen, in der einige Plätze leer sind (nie der erste) */
  const mitNullen = (r, l, wie) => { const d = Array.from({ length: l }, () => z(r, 1, 9)); mische(r, Array.from({ length: l - 1 }, (_, i) => i + 1)).slice(0, wie).forEach(i => { d[i] = 0; }); return d; };
  const WELT = [
    ['Wie viele Menschen passen ungefähr in ein großes Fußballstadion?', '50 000', ['500', 'So viele passen schon in eine große Turnhalle. Ein Stadion ist viel größer.'], ['500 000', 'So viele Menschen wohnen in einer ganzen Großstadt.'], 'Stell dir die vollen Ränge rund um das Spielfeld vor.', 'In große Stadien passen etwa 50 000 bis 80 000 Menschen.', ['Stadion', '? Menschen']],
    ['Wie viele Einwohner hat eine Großstadt wie Hannover ungefähr?', '500 000', ['5 000', 'So viele Menschen wohnen in einem kleinen Ort.'], ['50 000', 'So viele passen in ein einziges Stadion. Eine Großstadt hat viel mehr Einwohner.'], 'Eine Großstadt hat viel mehr Einwohner, als in ein Stadion passen.', 'In Hannover wohnen über 500 000 Menschen. Das ist eine halbe Million.', ['Großstadt', '? Einwohner']],
    ['Wie viele Haare hat ein Mensch ungefähr auf dem Kopf?', '100 000', ['100', 'So wenige Haare könntest du einzeln zählen.'], ['1 000', 'Das wäre nur ein dünnes Büschel. Auf dem Kopf sind es viel mehr.'], 'Es sind so viele, dass niemand sie einzeln zählt.', 'Auf einem Kopf wachsen ungefähr 100 000 Haare.', ['Haare', 'auf dem Kopf']],
    ['Wie viele Minuten hat ein Tag?', '1 440', ['144', 'Schon 3 Stunden haben mehr Minuten: 180.'], ['14 400', 'Das sind die Minuten von 10 Tagen.'], 'Ein Tag hat 24 Stunden, eine Stunde hat 60 Minuten.', '24 · 60 = 1 440. Ein Tag hat 1 440 Minuten.', ['1 Tag', '= ? Minuten']],
    ['Wie viele Tage ist ein Kind an seinem 10. Geburtstag ungefähr alt?', '3 650', ['365', 'So viele Tage hat ein einziges Jahr.'], ['36 500', 'So viele Tage ist ein Mensch mit 100 Jahren alt.'], 'Ein Jahr hat 365 Tage.', '10 Jahre sind 10 · 365 Tage. Das sind 3 650 Tage, dazu kommen zwei oder drei Schalttage.', ['10 Jahre', '= ? Tage']],
    ['Wie lange dauert eine Million Sekunden ungefähr?', 'etwa 12 Tage', ['etwa 12 Stunden', 'Ein halber Tag hat nur etwa 43 000 Sekunden.'], ['etwa 12 Jahre', 'Das ist viel zu lang. Schon in einem Monat vergehen über zwei Millionen Sekunden.'], 'Ein Tag hat 86 400 Sekunden. Das sind fast 100 000.', 'Ein Tag hat 86 400 Sekunden. In 12 Tagen kommt ungefähr eine Million zusammen.', ['1 000 000', 'Sekunden']],
    ['Wie viele Schritte geht ein Mensch an einem Tag ungefähr?', '8 000', ['80', 'So viele Schritte sind es schon bis zum Ende der Straße.'], ['800 000', 'Dafür müsstest du viele Wochen lang gehen.'], 'Schon für 100 Meter brauchst du über 100 Schritte.', 'An einem Tag kommen bei den meisten Menschen einige Tausend Schritte zusammen, oft etwa 8 000.', ['1 Tag', '? Schritte']]
  ];

  Fertig('mio.stellen', {
    merk: 'Jede Stelle ist zehnmal so viel wert wie die rechts daneben. Leere Plätze bekommen eine Null.',
    clip: [
      ['Im Stadion jubeln 42 350 Fans. So eine große Zahl!', big('42 350')],
      ['10 Hunderterplatten gestapelt sind ein Tausenderwürfel.', dien(0, 0, 0, 1)],
      ['Und weiter: 10 Tausender sind ein Zehntausender.', dien(0, 0, 0, 10)],
      ['10 Zehntausender sind ein Hunderttausender. Immer zehnmal so viel.', tab(['Stelle', 'Wert'], ['T', '1 000'], ['ZT', '10 000'], ['HT', '100 000'])],
      ['Die Stellentafel bekommt links drei Plätze dazu. Was ist die 4 hier wert?', tafel(['', ['', '4', '2', '3', '5', '0']]), { frage: ['4 000', '40 000'], ok: 1 }],
      ['Die 4 steht bei den Zehntausendern. Sie ist 40 000 wert.', big('[4]2 350')],
      ['10 Hunderttausender sind eine Million: eine 1 mit sechs Nullen.', big('1 000 000')]
    ],
    zeig: [
      ['Welche Zahl ist das: 3 Hunderttausender, 5 Tausender und 2 Zehner?', tafel(['', ['…', '…', '…', '…', '…', '…']])],
      ['Trag ein, was du hast: 3 Hunderttausender, 5 Tausender und 2 Zehner.', tafel(['', ['3', '…', '5', '…', '2', '…']])],
      ['Die leeren Plätze bekommen eine Null. Sonst rutschen die Ziffern zusammen.', tafel(305020)],
      ['Die Zahl heißt 305 020. Ohne die Nullen stünde da nur 352.', big(['305 020', 'nicht 352'])]
    ],
    anders: [
      ['Nimm Zahlenkarten: für jede Stelle eine. Hier sind es 300 000, 5 000 und 20.', big(['300 000', '5 000', '20'])],
      ['Zähl sie zusammen. Jede Karte füllt nur ihren eigenen Platz.', big(['300 000', '+ 5 000', '+ 20'])],
      ['Zusammen: 305 020. Die Nullen zeigen die Plätze, für die es keine Karte gab.', big('[3]0[5] 0[2]0')]
    ],
    gen: [
      (s, r) => { // aus Stellen zusammensetzen
        const L = s + 3, d = mitNullen(r, L, s === 1 ? 1 : s === 2 ? z(r, 1, 2) : z(r, 2, 3)), n = +d.join(''), teile = d.map((c, i) => [c, ORT[L - 1 - i]]).filter(([c]) => c), liste = (s === 3 ? mische(r, teile) : teile).map(([c, o]) => `${c} ${o}`).join(', ');
        return zahl(`Welche Zahl ist das? ${liste}`, n, '', 'Trage die Ziffern in die Stellentafel ein. Was kommt auf die leeren Plätze?', `Jede Ziffer steht an ihrem Platz. Die leeren Plätze bekommen eine Null: ${tsd(n)}.`, tafel(['', Array(L).fill('…')]),
          { fallen: [[+teile.map(t => t[0]).join(''), 'stelle', 'Leere Plätze brauchen eine Null. Sonst rutschen die Ziffern nach rechts.'], [+String(n).replace('0', ''), 'stelle', 'Da fehlt eine Null. Zähle die Plätze in der Stellentafel.'], [n * 10, 'stelle', 'Da ist eine Null zu viel. Der letzte Platz gehört den Einern.']], schritte: [['Wie viele Plätze braucht die Zahl in der Stellentafel?', L], ['Wie heißt die Zahl?', n]] });
      },
      (s, r) => { // Stellen benennen
        const L = s === 1 ? 4 : z(r, 5, 6), d = mische(r, [1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, L), n = +d.join(''), i = z(r, 0, L - 1), p = L - 1 - i;
        if (s === 3) return zahl(`Welche Ziffer steht in ${tsd(n)} an der ${ORT[p]}stelle?`, d[i], '', 'Zähle die Plätze von rechts: Einer, Zehner, Hunderter, Tausender und so weiter.', `Von rechts gezählt: ${ORT.slice(0, p + 1).join(', ')}. An der ${ORT[p]}stelle steht die ${d[i]}.`, big(tsd(n)), { fallen: [
          ...(i > 0 ? [[d[i - 1], 'stelle', `Das ist die ${ORT[p + 1]}stelle. Du bist einen Platz zu weit links.`]] : []),
          ...(i < L - 1 ? [[d[i + 1], 'stelle', `Das ist die ${ORT[p - 1]}stelle. Du bist einen Platz zu weit rechts.`]] : []),
          [d[p], 'ablesen', 'Du hast von links gezählt. Die Stellen zählt man von rechts: Einer, Zehner, Hunderter und so weiter.']] });
        const f = [p + 1 <= L - 1 ? p + 1 : p - 2, p - 1 >= 0 ? p - 1 : p + 2];
        return wahl(r, `An welcher Stelle steht die markierte Ziffer ${d[i]}?`, ORT[p], f.map(q => [ORT[q], 'stelle', `An der ${ORT[q]}stelle steht die ${d[L - 1 - q]}. Zähle die Plätze von rechts.`]), 'Zähle die Plätze von rechts: Einer, Zehner, Hunderter und so weiter.', p === 0 ? `Die ${d[i]} steht ganz rechts. Das ist die Einerstelle.` : `Rechts von der ${d[i]} ${p === 1 ? 'steht noch eine Ziffer' : `stehen noch ${p} Ziffern`}. Das ist die ${ORT[p]}stelle.`, big(markiert(n, i)));
      },
      (s, r) => { // bündeln und zehnmal so viel
        if (s === 1) {
          const p = z(r, 2, 4), k = z(r, 2, 9), w = 10 ** p, a = 10 * k * w; // k ab 2: Bei 10 Hundertern stünde die Antwort schon im Tipp
          return zahl(`Wie viel sind ${10 * k} ${ORT[p]} zusammen?`, a, '', `10 ${ORT[p]} sind ein ${ORT[p + 1]}.`, `10 ${ORT[p]} sind ein ${ORT[p + 1]}. ${10 * k} ${ORT[p]} sind also ${k} ${ORT[p + 1]}: ${tsd(a)}.`, big(`${10 * k} ${ABK[p]} = ?`), { fallen: [[k * w, 'stelle', `Das sind nur ${k} ${ORT[p]}. Gefragt sind ${10 * k} ${ORT[p]}.`], [a * 10, 'stelle', 'Da ist eine Null zu viel. Prüfe mit der Stellentafel.'], [10 * k, 'begriff', `Das ist die Anzahl. Gefragt ist, wie viel ${10 * k} ${ORT[p]} zusammen wert sind.`]] });
        }
        if (s === 2) {
          const x = aus(r, [z(r, 2, 9) * 10 ** z(r, 2, 4), z(r, 11, 99) * 10 ** z(r, 2, 3)]), a = 10 * x;
          return zahl(`Welche Zahl ist zehnmal so groß wie ${tsd(x)}?`, a, '', 'Bei mal 10 rückt jede Ziffer einen Platz nach links.', `Jede Ziffer rückt einen Platz nach links. Hinten kommt eine Null dazu: ${tsd(a)}.`, tafel(['', x], ['· 10', Array(String(a).length).fill('…')]), { fallen: [[x + 10, 'operation', 'Zehnmal so groß heißt mal 10, nicht plus 10.'], [x * 100, 'stelle', 'Das ist hundertmal so groß. Bei mal 10 rückt jede Ziffer nur einen Platz weiter.']] });
        }
        const p = z(r, 1, 3), q = p + z(r, 1, 2), m = q === 5 ? z(r, 2, 9) : aus(r, [z(r, 2, 9), z(r, 11, 99)]), x = m * 10 ** q, a = x / 10 ** p;
        return zahl(`Wie viele ${ORT[p]} sind ${tsd(x)}?`, a, '', `In einem ${ORT[p + 1]} stecken 10 ${ORT[p]}.`, `${tsd(x)} sind ${m} ${ORT[q]}. In jedem stecken ${tsd(10 ** (q - p))} ${ORT[p]}. Das sind ${tsd(a)} ${ORT[p]}.`, big(`${tsd(x)} = ? ${ABK[p]}`), { fallen: [[x, 'begriff', `Das ist die Zahl selbst. Gefragt ist, wie viele ${ORT[p]} darin stecken.`], [a / 10, 'stelle', `Das sind zu wenige. In jedem ${ORT[p + 1]} stecken 10 ${ORT[p]}.`], [a * 10, 'stelle', 'Das sind zehnmal zu viele. Prüfe mit einer kleinen Zahl.']] });
      },
      (s, r) => { // Stellenwerte zusammenzählen
        const L = s + 3, d = mitNullen(r, L, s === 1 ? 1 : s === 2 ? z(r, 1, 2) : z(r, 2, 3)), n = +d.join(''), teile = d.map((c, i) => c * 10 ** (L - 1 - i)).filter(Boolean);
        if (s === 3) {
          const k = z(r, 0, teile.length - 1), a = teile[k], text = teile.map((t, i) => i === k ? '▢' : tsd(t)).join(' + '), zi = +String(a)[0];
          return zahl(`${tsd(n)} = ${text}. Welche Zahl gehört ins Kästchen?`, a, '', 'Vergleiche Stelle für Stelle: Welcher Teil der Zahl fehlt in der Rechnung?', `Es fehlt die ${zi} an der ${ORT[String(a).length - 1]}stelle. Dort ist sie ${tsd(a)} wert.`, big([tsd(n), `= ${text}`]), { fallen: ganz([[a < 10 ? -1 : zi, 'begriff', 'Das ist nur die Ziffer. Gefragt ist, wie viel sie an ihrem Platz wert ist.'], [a / 10, 'stelle', 'Eine Null zu wenig. Zähle die Plätze rechts von der Ziffer.'], [a * 10, 'stelle', 'Eine Null zu viel. Zähle die Plätze rechts von der Ziffer.']]) });
        }
        return zahl(`Wie heißt die Zahl? ${teile.map(tsd).join(' + ')}`, n, '', 'Jeder Teil gehört auf seinen Platz. Welche Plätze bleiben leer?', `Jeder Teil füllt seinen Platz. Die leeren Plätze bekommen eine Null: ${tsd(n)}.`, big(teile.map((t, i) => `${i ? '+ ' : ''}${tsd(t)}`)), { fallen: [
          [+d.filter(Boolean).join(''), 'stelle', 'Leere Plätze brauchen eine Null. Sonst rutschen die Ziffern nach rechts.'], [+String(n).replace('0', ''), 'stelle', 'Da fehlt eine Null. Zähle die Plätze in der Stellentafel.'], [n * 10, 'stelle', 'Da ist eine Null zu viel. Der letzte Platz gehört den Einern.']] });
      },
      (s, r) => { const [q, ok, f1, f2, hint, why, bild] = aus(r, WELT); return wahl(r, q, ok, [[f1[0], 'begriff', f1[1]], [f2[0], 'begriff', f2[1]]], hint, why, big(bild)); }
    ]
  });

  const zahlLesen = (s, r) => [s === 1 ? z(r, 2, 9) : s === 2 ? z(r, 10, 99) : aus(r, [100 * z(r, 1, 9), 100 * z(r, 1, 9) + z(r, 1, 9), 10 * z(r, 10, 99), z(r, 101, 999)]), aus(r, [z(r, 1, 9), 10 * z(r, 1, 9), z(r, 11, 99), 100 * z(r, 1, 9), 100 * z(r, 1, 9) + z(r, 1, 9), z(r, 101, 999)])];

  Fertig('mio.lesen', {
    merk: 'Teile von rechts drei Ziffern ab. Links davon stehen die Tausender.',
    clip: [
      ['Auf dem Plakat steht eine Zahl. Wer kann sie lesen?', big('240000')],
      ['Zähl von rechts drei Ziffern ab. Dort kommt eine kleine Lücke hin.', big('240 [000]')],
      ['So entstehen Dreierpäckchen. Links von der Lücke stehen die Tausender.', big('[240] 000')],
      ['Lies links 240 und häng „tausend“ an: zweihundertvierzigtausend.', big(['240', 'tausend'])],
      ['Und diese Zahl? Was sagst du zuerst?', big('42 350'), { frage: ['zweiundvierzigtausend', 'vierhundertzwanzig'], ok: 0 }],
      ['Erst links: zweiundvierzigtausend. Dann rechts: dreihundertfünfzig.', big(['[42] 350', '42 [350]'])],
      ['Rechts immer drei Ziffern: viertausendsieben hat zwei Nullen.', big('4 [007]')]
    ],
    zeig: [
      ['Wir schreiben sechzigtausendfünfundzwanzig mit Ziffern.', big(['sechzigtausend', 'fünfundzwanzig'])],
      ['Vor dem Wort „tausend“ hörst du sechzig. Das linke Päckchen ist 60.', tab(['Tausender', 'Rest'], ['60', '…'])],
      ['Danach hörst du fünfundzwanzig. Das rechte Päckchen braucht drei Ziffern: 025.', tab(['Tausender', 'Rest'], ['60', '025'])],
      ['Die Zahl heißt 60 025. Ohne die Null wären es nur 6 025.', big(['60 [0]25', 'nicht 6 025'])]
    ],
    anders: [
      ['Die Stellentafel hat zwei Hälften: links die drei Plätze der Tausender, rechts Hunderter, Zehner, Einer.', tafel(['', ['', '6', '0', '0', '2', '5']])],
      ['Lies die linke Hälfte wie eine kleine Zahl: 60. Häng das Wort „tausend“ an.', big(['[60] 025', 'sechzigtausend'])],
      ['Lies dann die rechte Hälfte: 25. Zusammen heißt das sechzigtausendfünfundzwanzig.', big(['60 [025]', 'fünfundzwanzig'])]
    ],
    gen: [
      (s, r) => { // Zahlwort schreiben
        const [t, e] = zahlLesen(s, r), n = 1000 * t + e, zt = Math.floor(t % 100 / 10), et = t % 10;
        return zahl(`Schreibe mit Ziffern: ${wort(n)}`, n, '', 'Was hörst du vor dem Wort „tausend“, was danach? Das rechte Päckchen braucht drei Ziffern.', `Vor „tausend“ steht ${t}, danach ${e}. Mit drei Ziffern im rechten Päckchen: ${tsd(n)}.`, tab(['Tausender', 'Rest'], ['…', '…']), { fallen: [
          ...(e < 100 ? [[+`${t}${e}`, 'stelle', 'Das rechte Päckchen braucht immer drei Ziffern. Fülle es vorn mit Nullen auf.']] : []),
          ...(e < 10 ? [[+`${t}0${e}`, 'stelle', 'Das rechte Päckchen braucht drei Ziffern. Da fehlt noch eine Null.']] : []),
          [+`${t}000${e}`, 'stelle', `Du hast ${tsd(1000 * t)} und ${e} hintereinander geschrieben. Die ${e} gehört in das rechte Päckchen.`],
          ...(zt >= 2 && et && zt !== et ? [[1000 * (t - 10 * zt - et + 10 * et + zt) + e, 'stelle', 'Du hörst die Einer vor den Zehnern. Geschrieben stehen die Zehner zuerst.']] : [])],
        schritte: [['Welche Zahl hörst du vor dem Wort „tausend“?', t], ['Welche Zahl hörst du danach?', e], ['Wie heißt die ganze Zahl?', n]] });
      },
      (s, r) => { // Zahl lesen
        const t = s === 1 ? z(r, 2, 9) : s === 2 ? aus(r, [10 * z(r, 2, 9), z(r, 11, 19)]) : aus(r, [100 * z(r, 2, 9), 10 * z(r, 11, 99)]), e = aus(r, [z(r, 2, 9), 10 * z(r, 2, 9), 100 * z(r, 2, 9)]), n = 1000 * t + e;
        const e2 = e < 10 ? 10 * e : e < 100 ? aus(r, [e / 10, 10 * e]) : e / 10, t2 = t < 10 ? 10 * t : t < 100 ? (t % 10 ? 10 * t : t / 10) : t / 10;
        return wahl(r, `Wie liest du die Zahl ${tsd(n)}?`, wort(n), [[wort(1000 * t + e2), 'stelle', `Schau auf das rechte Päckchen. Dort steht ${e < 100 ? `${String(e).padStart(3, '0')}, das ist ${e}` : `${e}, also ${wort(e)}`}.`], [wort(1000 * t2 + e), 'stelle', `Schau auf das linke Päckchen. Dort steht ${t}. So viele Tausender sind es.`]], 'Lies erst das linke Päckchen und sag „tausend“. Dann lies das rechte.', `Links steht ${t}, also ${wort(1000 * t)}. Rechts steht ${e}. Zusammen: ${wort(n)}.`, big(tsd(n)));
      },
      (s, r) => { // Wie viele Tausender?
        if (s === 3) {
          const t = aus(r, [z(r, 101, 999), 100 * z(r, 1, 9) + z(r, 1, 9)]), e = aus(r, [z(r, 1, 9), z(r, 11, 99)]), n = 1000 * t + e;
          return zahl(`Eine Zahl hat ${t} Tausender und dahinter noch ${e}. Wie heißt die Zahl?`, n, '', 'Hinter den Tausendern stehen immer drei Ziffern.', `Links stehen die ${t} Tausender. Rechts steht ${e}, mit Nullen auf drei Ziffern aufgefüllt: ${tsd(n)}.`, tab(['Tausender', 'Rest'], [`${t}`, '…']), { fallen: [
            [+`${t}${e}`, 'stelle', 'Hinter den Tausendern stehen immer drei Ziffern. Fülle vorn mit Nullen auf.'], ...(e < 10 ? [[+`${t}0${e}`, 'stelle', 'Da fehlt noch eine Null. Das rechte Päckchen braucht drei Ziffern.']] : []), [1000 * t + (e < 10 ? 100 * e : 10 * e), 'stelle', `Die ${e} steht ganz rechts. Die Nullen gehören davor.`]] });
        }
        const t = s === 1 ? z(r, 11, 99) : z(r, 101, 999), e = z(r, 100, 999), n = 1000 * t + e;
        return zahl(`Wie viele Tausender hat die Zahl ${tsd(n)} insgesamt?`, t, '', 'Alles, was links von der Lücke steht, sind Tausender.', `Links von der Lücke steht ${t}. Die Zahl hat ${t} Tausender und dahinter noch ${e}.`, big(tsd(n)), { fallen: [
          [t % 10, 'stelle', 'Das ist nur die Ziffer an der Tausenderstelle. In den Stellen links davon stecken auch Tausender.'], [e, 'ablesen', 'Das ist das rechte Päckchen. Die Tausender stehen links von der Lücke.'], [1000 * t, 'begriff', 'So viel sind die Tausender wert. Gefragt ist, wie viele es sind.']] });
      },
      (s, r) => { // gliedern und erkennen
        if (s === 1) {
          const L = z(r, 4, 5), S = mische(r, [1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, L).join(''), n = +S;
          return wahl(r, `Wie schreibst du ${S} richtig mit einer Lücke?`, tsd(n), [[`${S.slice(0, 3)} ${S.slice(3)}`, 'regel', 'Die drei Ziffern werden von rechts abgezählt, nicht von links.'], [L === 5 ? `${S[0]} ${S.slice(1)}` : `${S.slice(0, 2)} ${S.slice(2)}`, 'regel', 'Rechts von der Lücke müssen genau drei Ziffern stehen.']], 'Zähle von rechts drei Ziffern ab. Dort kommt die Lücke hin.', `Von rechts drei Ziffern abgezählt: ${tsd(n)}. ${L === 4 && S[0] === '1' ? 'Links steht 1 Tausender' : `Links stehen die ${S.slice(0, L - 3)} Tausender`}.`, big(S));
        }
        const t = s === 2 ? z(r, 10, 99) : aus(r, [100 * z(r, 1, 9), z(r, 101, 999)]), e = aus(r, [z(r, 1, 9), 10 * z(r, 1, 9), z(r, 11, 99)]), n = 1000 * t + e;
        return wahl(r, `Welche Zahl ist ${wort(n)}?`, tsd(n), [[tsd(+`${t}${e}`), 'stelle', 'Das rechte Päckchen braucht drei Ziffern. Fülle es vorn mit Nullen auf.'], [tsd(1000 * t + (e < 10 ? 100 * e : 10 * e)), 'stelle', `Rechts steht ${e}. ${e < 10 ? 'Diese Ziffer gehört ganz nach rechts, die Nullen davor' : 'Diese Ziffern gehören ganz nach rechts, die Null davor'}.`]], 'Was steht vor „tausend“? Das kommt nach links. Der Rest steht rechts mit drei Ziffern.', `Vor „tausend“ steht ${t}. Dahinter kommt ${e}, mit drei Ziffern geschrieben: ${tsd(n)}.`, big([wort(1000 * t), wort(e)]));
      }
    ]
  });

  Fertig('mio.strahl', {
    merk: 'Zähle am Zahlenstrahl in großen Schritten. Schau genauer hin, wenn du mehr wissen willst.',
    clip: [
      ['Der Rekord im Spiel: eine Million Punkte. Wie weit ist Ali?', strahl(0, 1000000, 10, [0, 5, 10], [[3, 'Ali']])],
      ['Der Zahlenstrahl geht bis zur Million. Jeder Strich ist 100 000 weiter.', strahl(0, 1000000, 10, [0, 5, 10], [[1, '100 000']])],
      ['Zähl mit: 100 000, 200 000 und noch ein Schritt. Wo steht Ali?', strahl(0, 1000000, 10, [0, 5, 10], [[3, 'Ali']]), { frage: ['30 000', '300 000'], ok: 1 }],
      ['Bei 300 000. Die Mitte vom Strahl ist 500 000: eine halbe Million.', strahl(0, 1000000, 10, [0, 5, 10], [[3, '300 000']])],
      ['Schau genauer hin: Jeder Strich ist jetzt 10 000 weiter. Nach 4 Schritten: 340 000.', strahl(300000, 400000, 10, [0, 5, 10], [[4, '340 000']])],
      ['Noch genauer: Jeder Strich ist jetzt 1 000 weiter. Nach 7 Schritten: 347 000.', strahl(340000, 350000, 10, [0, 5, 10], [[7, '347 000']])]
    ],
    zeig: [
      ['Welche Zahl gehört zum Fragezeichen?', strahl(200000, 300000, 10, [0, 5, 10], [[7, '?']])],
      ['Der Strahl geht von 200 000 bis 300 000. In der Mitte steht 250 000.', strahl(200000, 300000, 10, [0, 5, 10], [[7, '?']])],
      ['Bis zur Mitte sind es 5 Schritte für 50 000. Ein Schritt ist also 10 000 groß.', strahl(200000, 300000, 10, [0, 5, 10], [[1, '210 000'], [7, '?']])],
      ['Zähl ab 250 000 weiter: 260 000, 270 000. Zum Fragezeichen gehört 270 000.', strahl(200000, 300000, 10, [0, 5, 10], [[7, '270 000']])]
    ],
    anders: [
      ['Du kannst dich auch mit Hälften zurechtfinden. Die Hälfte von 1 Million ist 500 000.', strahl(0, 1000000, 4, [0, 2, 4])],
      ['Die Hälfte von 500 000 ist 250 000. Sie liegt mitten im linken Teil.', strahl(0, 1000000, 4, [0, 2, 4], [[1, '250 000']])],
      ['Rechts liegt genauso 750 000. Jetzt hat der Strahl vier gleich große Stücke.', strahl(0, 1000000, 4, [0, 2, 4], [[1, '250 000'], [3, '750 000']])],
      ['Eine Zahl wie 270 000 liegt kurz hinter 250 000. So weißt du gleich, wo sie steht.', strahl(0, 1000000, 4, [0, 2, 4], [[1.08, '270 000']])]
    ],
    gen: [
      (s, r) => { // ablesen
        const w = [100000, 10000, 1000][s - 1], u = s === 1 ? 0 : s === 2 ? 100000 * z(r, 0, 9) : 10000 * z(r, 1, 99), i = aus(r, [2, 3, 4, 6, 7, 8, 9]), a = u + i * w;
        return zahl('Welche Zahl gehört zum Fragezeichen?', a, '', `Von ${tsd(u)} bis ${tsd(u + 5 * w)} sind es 5 Schritte. Wie groß ist ein Schritt?`, `Ein Schritt ist ${tsd(w)} groß. ${i} Schritte nach ${tsd(u)} liegt ${tsd(a)}.`, strahl(u, u + 10 * w, 10, [0, 5, 10], [[i, '?']]), { fallen: [
          [u + i * w / 10, 'stelle', `Ein Schritt ist hier ${tsd(w)} groß, nicht ${tsd(w / 10)}. Zähl bis zur Mitte nach.`],
          ...(s === 1 ? [[i, 'ablesen', 'Du hast nur die Striche gezählt. Jeder Strich ist 100 000 wert.']] : []),
          [a + w, 'ablesen', 'Ein Strich zu weit. Der Strich am Anfang zählt noch nicht mit.'], [a - w, 'ablesen', 'Da fehlt ein Schritt. Zähle die Lücken zwischen den Strichen.']],
        schritte: [['Wie groß ist ein Schritt von Strich zu Strich?', w], ['Welche Zahl gehört zum Fragezeichen?', a]] });
      },
      (s, r) => { // Welcher Buchstabe?
        if (s === 3) {
          const k = z(r, 2, 9), x = 100000 * k - 1000 * z(r, 1, 9), fern = k <= 5 ? k + 3 : k - 4, orte = [k - 1, k, fern].sort((a, b) => a - b), B = i => 'ABC'[orte.indexOf(i)];
          return wahl(r, `Bei welchem Buchstaben liegt ${tsd(x)} ungefähr?`, B(k), [[B(k - 1), 'ablesen', `Bei ${B(k - 1)} liegt ${tsd(100000 * (k - 1))}. Die Zahl ${tsd(x)} ist aber fast ${tsd(100000 * k)}.`], [B(fern), 'ablesen', `Bei ${B(fern)} liegt ${tsd(100000 * fern)}. Das ist weit weg von ${tsd(x)}.`]], 'Zwischen welchen Hunderttausendern liegt die Zahl? Welchem ist sie näher?', `${tsd(x)} liegt ganz knapp vor ${tsd(100000 * k)}. Dort ist ${B(k)}.`, strahl(0, 1000000, 10, [0, 5, 10], orte.map((t, j) => [t, 'ABC'[j]])));
        }
        const w = s === 1 ? 100000 : 10000, u = s === 1 ? 0 : 100000 * z(r, 0, 9), orte = mische(r, [1, 2, 3, 4, 6, 7, 8, 9]).slice(0, 3).sort((a, b) => a - b), j = z(r, 0, 2), x = u + orte[j] * w;
        return wahl(r, `Bei welchem Buchstaben liegt ${tsd(x)}?`, 'ABC'[j], orte.map((t, i) => ['ABC'[i], 'ablesen', `Bei ${'ABC'[i]} liegt ${tsd(u + t * w)}.`]).filter((_, i) => i !== j), 'Wie groß ist ein Schritt? Zähle von einer beschrifteten Zahl aus.', `Ein Schritt ist ${tsd(w)} groß. ${tsd(x)} liegt ${orte[j] === 1 ? 'einen Schritt' : `${orte[j]} Schritte`} nach ${tsd(u)}. Dort ist ${'ABC'[j]}.`, strahl(u, u + 10 * w, 10, [0, 5, 10], orte.map((t, i) => [t, 'ABC'[i]])));
      },
      (s, r) => { // Schritte gehen
        const w = [100000, 10000, aus(r, [1000, 10000])][s - 1], k = z(r, 2, 5), links = s === 3, a = s === 1 ? w * z(r, 1, 10 - k) : s === 2 ? 100000 * z(r, 1, 8) + w * z(r, 10 - k, 9) : 10 * w * z(r, 2, 9) + w * z(r, 0, k - 1), b = links ? a - k * w : a + k * w, lo = s === 1 ? 0 : Math.floor(Math.min(a, b) / (5 * w)) * 5 * w, grenze = Math.round((links ? Math.ceil(b / (10 * w)) : Math.floor(b / (10 * w))) * 10 * w);
        return zahl(`Du stehst bei ${tsd(a)} und gehst ${k} Schritte nach ${links ? 'links' : 'rechts'}. Jeder Schritt ist ${tsd(w)} lang. Wo landest du?`, b, '', `Wie weit sind ${k} Schritte zusammen? Nach ${links ? 'links werden die Zahlen kleiner' : 'rechts werden die Zahlen größer'}.`, `${k} Schritte zu je ${tsd(w)} sind ${tsd(k * w)}. ${tsd(a)} ${links ? '−' : '+'} ${tsd(k * w)} = ${tsd(b)}.`, strahl(lo, lo + 10 * w, 10, [0, 5, 10], [[(a - lo) / w, 'Start']]), { fallen: ganz([
          ...(s > 1 ? [[links ? b + 10 * w : b - 10 * w, 'stelle', links ? 'Unterwegs wird eine Stelle leer. Dann wird auch die Ziffer links daneben kleiner.' : 'Unterwegs wird eine Stelle voll. Dann wird auch die Ziffer links daneben größer.']] : []),
          [links ? a - k * w / 10 : a + k * w / 10, 'stelle', `Ein Schritt ist ${tsd(w)} lang, nicht ${tsd(w / 10)}.`],
          [links ? a + k * w : a - k * w, 'ablesen', links ? 'Nach links werden die Zahlen kleiner.' : 'Nach rechts werden die Zahlen größer.']]),
        schritte: [[`Wie weit sind ${k} Schritte zu je ${tsd(w)} zusammen?`, k * w], ['Wo landest du?', b]] });
      },
      (s, r) => { // Hälfte und Doppeltes
        if (s === 3) {
          const x = aus(r, [250000, 350000, 450000, 150000, 125000, 75000, 35000, 45000, 25000, 15000, 375000]), a = 2 * x;
          return zahl(`Wie viel ist das Doppelte von ${tsd(x)}?`, a, '', `Rechne zuerst mit den Tausendern: das Doppelte von ${x / 1000}.`, `Das Doppelte von ${x / 1000} ist ${a / 1000}. Es sind Tausender: ${tsd(a)}.`, strahl(0, a, 2, [0, 1], [[2, '?']]), { fallen: [[x / 2, 'begriff', 'Das ist die Hälfte. Das Doppelte ist größer als die Zahl.'], [a * 10, 'stelle', 'Da ist eine Null zu viel. Das Doppelte ist nur zweimal so groß.'], [a / 10, 'stelle', 'Da fehlt eine Null. Das Doppelte kann nicht kleiner sein als die Zahl.']] });
        }
        const x = s === 1 ? aus(r, [1000000, 800000, 600000, 400000, 200000, 80000, 60000, 40000, 20000, 8000, 6000, 4000]) : aus(r, [500000, 300000, 700000, 900000, 100000, 50000, 30000, 70000, 90000, 10000]), a = x / 2, len = String(x).length, erste = +String(x).slice(0, len === 7 ? 2 : 1), gerade = erste % 2 === 0, m = gerade ? erste : 10 * erste, p = len - String(erste).length - (gerade ? 0 : 1);
        return zahl(`Wie viel ist die Hälfte von ${tsd(x)}?`, a, '', `${tsd(x)} sind ${m} ${ORT[p]}. Wie viel ist die Hälfte von ${m}?`, `${tsd(x)} sind ${m} ${ORT[p]}. Die Hälfte von ${m} ist ${m / 2}. Das sind ${tsd(a)}.`, strahl(0, x, 2, [0, 2], [[1, '?']]), { fallen: [[a / 10, 'stelle', 'Da fehlt eine Null. Probe: Das Doppelte deiner Zahl muss wieder die erste Zahl sein.'], [a * 10, 'stelle', 'Da ist eine Null zu viel. Die Hälfte kann nicht größer sein als die Zahl selbst.'], [x * 2, 'begriff', 'Das ist das Doppelte. Die Hälfte ist kleiner als die Zahl.']] });
      }
    ]
  });

  /** Warum ist eine der beiden Zahlen größer? */
  const grund = (a, b) => { if (String(a).length !== String(b).length) return `${tsd(Math.max(a, b))} hat mehr Stellen. Mehr Stellen heißt größer.`; const [ort, da, db] = erster(a, b); return `Beide haben gleich viele Stellen. Der erste Unterschied von links ist bei den ${ort}n: ${da} gegen ${db}.`; };
  const TAGE = ['Freitag', 'Samstag', 'Sonntag'];

  Fertig('mio.vergleich', {
    merk: 'Zähle erst die Stellen: Mehr Stellen heißt größer. Bei gleich vielen vergleiche von links.',
    clip: [
      ['Zwei Städte: 98 500 und 102 300 Einwohner. Wer hat mehr?', big(['98 500', '102 300'])],
      ['98 500 beginnt mit einer 9. Aber Vorsicht: Zähl zuerst die Stellen.', tafel(98500, 102300)],
      ['102 300 hat sechs Stellen, 98 500 nur fünf. Welche Zahl ist größer?', tafel(98500, 102300), { frage: ['98 500', '102 300'], ok: 1 }],
      ['Mehr Stellen heißt größer. Die 1 ist hier 100 000 wert.', big('98 500 < 102 300')],
      ['Gleich viele Stellen? Dann vergleiche von links, Stelle für Stelle.', tafel(347200, 349100)],
      ['Hier sind erst die Tausender verschieden: 7 und 9.', big(['34[7] 200', '34[9] 100'])],
      ['7 ist kleiner als 9. Also ist die erste Zahl kleiner.', big('347 200 < 349 100')]
    ],
    zeig: [
      ['Wir ordnen 56 870, 560 780 und 56 780. Die kleinste Zahl soll vorn stehen.', tafel(56870, 560780, 56780)],
      ['Zähl die Stellen: 560 780 hat sechs, die anderen haben fünf. Sie ist die größte.', big(['56 870', '[560 780]', '56 780'])],
      ['Jetzt 56 870 gegen 56 780. Von links: 5 und 6 sind gleich. Dann 8 Hunderter gegen 7.', big(['56 [8]70', '56 [7]80'])],
      ['7 Hunderter sind weniger. Die Reihenfolge ist 56 780 < 56 870 < 560 780.', big(['56 780', '< 56 870', '< 560 780'])]
    ],
    anders: [
      ['Lies nur die Tausender, also das linke Päckchen: 98 Tausend und 102 Tausend.', big(['[98] 500', '[102] 300'])],
      ['98 ist kleiner als 102. Damit ist schon alles entschieden.', big('98 < 102')],
      ['Nur wenn die Tausender gleich sind, schaust du auf das rechte Päckchen.', big(['347 [200]', '347 [900]'])]
    ],
    gen: [
      (s, r) => { // größte oder kleinste von drei Zahlen
        const kl = r() < .4;
        if (s < 3) {
          const L = s + 3, lang = 10 ** L + 100 * z(r, 1, 29) * 10 ** (L - 4), neun = z(r, 70, 98) * 10 ** (L - 2) + 10 * z(r, 1, 9), fast = 99 * 10 ** (L - 2) + z(r, 10, 99), bild = big(mische(r, [lang, neun, fast]).map(tsd));
          return kl ? wahl(r, 'Welche Zahl ist am kleinsten?', tsd(neun), [[tsd(lang), 'stelle', `Sie beginnt mit einer 1, hat aber ${L + 1} Stellen. Mehr Stellen heißt größer.`], [tsd(fast), 'ablesen', 'Eine andere Zahl hat gleich viele Stellen. Vergleiche die Ziffern der beiden von links.']], 'Zähle zuerst, wie viele Stellen jede Zahl hat.', `${tsd(neun)} und ${tsd(fast)} haben weniger Stellen als ${tsd(lang)}. Von links verglichen ist ${tsd(neun)} die kleinere.`, bild)
            : wahl(r, 'Welche Zahl ist am größten?', tsd(lang), [[tsd(neun), 'stelle', `Sie beginnt mit einer großen Ziffer, hat aber nur ${L} Stellen.`], [tsd(fast), 'stelle', 'Viele Neunen sehen groß aus. Zähle zuerst die Stellen.']], 'Zähle zuerst, wie viele Stellen jede Zahl hat.', `${tsd(lang)} hat ${L + 1} Stellen, die anderen nur ${L}. Mehr Stellen heißt größer.`, bild);
        }
        const pos = z(r, 2, 3), vorn = pos === 2 ? z(r, 10, 98) : z(r, 100, 998), hs = mische(r, [1, 3, 6, 8]).slice(0, 3), l = hs.map(h => (vorn * 10 + h) * 10 ** (5 - pos) + z(r, 1, 10 ** (5 - pos) - 1)).sort((a, b) => kl ? a - b : b - a), ort = ORT[5 - pos], v = kl ? Math.min(...hs) : Math.max(...hs);
        return wahl(r, kl ? 'Welche Zahl ist am kleinsten?' : 'Welche Zahl ist am größten?', tsd(l[0]), [[tsd(l[1]), 'ablesen', `Vorn sind alle gleich. Es entscheiden die ${ort}: Vergleiche dort die Ziffern.`], [tsd(l[2]), 'ablesen', `Schau auf die ${ort}stelle. Sie entscheidet hier.`]], 'Alle haben gleich viele Stellen. Vergleiche Ziffer für Ziffer von links.', `Vorn sind alle drei Zahlen gleich. Bei den ${ort}n hat ${tsd(l[0])} die ${kl ? 'kleinste' : 'größte'} Ziffer: ${v}.`, tafel(...mische(r, l)));
      },
      (s, r) => { // ordnen
        let l;
        if (s === 1) l = [z(r, 870, 999), 1000 + z(r, 1, 99), 1000 * z(r, 7, 9) + z(r, 100, 999), 10000 + 100 * z(r, 1, 29)];
        else if (s === 2) { const [x, y] = mische(r, [1, 2, 3, 4, 5, 6, 7, 8, 9]), R = z(r, 100, 899); l = [(10 * x + y) * 1000 + R, (10 * y + x) * 1000 + R, (10 * x + y) * 1000 + R + aus(r, [9, 90]), (100 * x + 10 * y) * 1000 + R]; }
        else { const P = z(r, 100, 998); l = [P * 1000 + z(r, 100, 199), P * 1000 + z(r, 200, 899), P * 1000 + 900 + z(r, 0, 99), (P + 1) * 1000 + z(r, 1, 99)]; }
        const ab = s === 3 && r() < .5; l.sort((p, q) => ab ? q - p : p - q);
        return T('folge', ab ? 'Ordne die Zahlen. Tippe zuerst die größte an.' : 'Ordne die Zahlen. Tippe zuerst die kleinste an.', 'Zähle erst die Stellen. Bei gleich vielen Stellen vergleiche von links.', `Der Größe nach: ${l.map(tsd).join(ab ? ' > ' : ' < ')}.`, { items: l.map(tsd) });
      },
      (s, r) => { // Welche Zahl liegt dazwischen?
        let lo, hi, ok, f;
        if (s === 1) { lo = 1000 * z(r, 11, 80); hi = lo + 1000 * z(r, 4, 9); ok = lo + 100 * z(r, 1, (hi - lo) / 100 - 1); const f1 = lo - 100 * z(r, 1, 9), f2 = hi + 100 * z(r, 1, 9); f = [[tsd(f1), 'ablesen', `${tsd(f1)} ist kleiner als ${tsd(lo)}.`], [tsd(f2), 'ablesen', `${tsd(f2)} ist größer als ${tsd(hi)}.`]]; }
        else if (s === 2) { const [x, y] = mische(r, [1, 2, 3, 4, 5, 6, 7, 8, 9]), P = 100 * z(r, 1, 9) + 10 * x + y, Q = P - 10 * x - y + 10 * y + x; lo = 1000 * P; hi = lo + 1000; ok = lo + z(r, 100, 899); const f1 = lo - z(r, 20, 400), f2 = 1000 * Q + ok % 1000; f = [[tsd(f1), 'ablesen', `${tsd(f1)} ist kleiner als ${tsd(lo)}. Schau auf die Tausender.`], [tsd(f2), 'stelle', `Hier sind zwei Ziffern vertauscht. ${tsd(f2)} ist ${f2 > hi ? `größer als ${tsd(hi)}` : `kleiner als ${tsd(lo)}`}.`]]; }
        else { const B = aus(r, [10000, 100000]); lo = B - 100 * z(r, 1, 5); hi = B + 100 * z(r, 1, 5); ok = r() < .5 ? B + 10 * z(r, 1, 9) : B - 10 * z(r, 1, 9); const f1 = Math.floor(ok / 10), f2 = hi + 1000 * z(r, 1, 9); f = [[tsd(f1), 'stelle', String(f1).length < String(lo).length ? `${tsd(f1)} hat weniger Stellen als ${tsd(lo)}. Weniger Stellen heißt kleiner.` : `${tsd(f1)} ist viel kleiner als ${tsd(lo)}. Vergleiche von links.`], [tsd(f2), 'ablesen', `${tsd(f2)} ist größer als ${tsd(hi)}. Schau auf die Tausender.`]]; }
        return wahl(r, `Welche Zahl liegt zwischen ${tsd(lo)} und ${tsd(hi)}?`, tsd(ok), f, 'Die Zahl muss größer sein als die erste und kleiner als die zweite.', `Es gilt ${tsd(lo)} < ${tsd(ok)} < ${tsd(hi)}. Die anderen Zahlen liegen außerhalb.`, big([tsd(lo), '< ▢ <', tsd(hi)]));
      },
      (s, r) => { // Zeichen < und >
        let a, b;
        if (s === 1) { const L = z(r, 3, 4); a = z(r, 7, 9) * 10 ** (L - 1) + z(r, 10, 10 ** (L - 1) - 1); b = 10 ** L + z(r, 1, 29) * 10; }
        else if (s === 2) { if (r() < .5) { const [x, y] = mische(r, [1, 2, 3, 4, 5, 6, 7, 8, 9]); a = (100 * x + y) * 1000; b = (100 * x + 10 * y) * 1000; } else { const P = z(r, 10, 98); a = 1000 * P + 90 + z(r, 1, 9); b = 1000 * P + 100 + z(r, 0, 9); } }
        else if (r() < .5) { const L = z(r, 4, 5); a = 10 ** L - 1; b = 10 ** L; } else { const P = z(r, 100, 998); a = 1000 * P + 100 * z(r, 1, 9); b = 1000 * P + 10 * z(r, 1, 9); }
        if (r() < .5) [a, b] = [b, a];
        const kl = a < b, ok = `${tsd(a)} ${kl ? '<' : '>'} ${tsd(b)}`;
        return wahl(r, 'Welcher Vergleich stimmt?', ok, [[`${tsd(a)} ${kl ? '>' : '<'} ${tsd(b)}`, 'stelle', grund(a, b)]], 'Zähle erst die Stellen. Sind es gleich viele, vergleiche von links.', `${grund(a, b)} Also gilt ${ok}.`, tafel(a, b));
      },
      (s, r) => { // Tabelle lesen
        const wenig = s === 3, l = mische(r, s === 1 ? [z(r, 870, 990), 1000 + 10 * z(r, 1, 20), 1000 + 100 * z(r, 3, 9) + 10 * z(r, 0, 9)] : s === 2 ? [1000 * z(r, 7, 9) + z(r, 100, 999), 10000 + 10 * z(r, 1, 99), 10000 + 1000 * z(r, 2, 9) + 10 * z(r, 0, 99)] : [100000 + 100 * z(r, 1, 20), 1000 * z(r, 90, 98) + z(r, 100, 999), 99000 + z(r, 100, 999)]), ziel = wenig ? Math.min(...l) : Math.max(...l), j = l.indexOf(ziel);
        return wahl(r, `An welchem Tag wurde das Video am ${wenig ? 'seltensten' : 'häufigsten'} angeschaut?`, TAGE[j], l.map((v, i) => [TAGE[i], 'stelle', `Am ${TAGE[i]} waren es ${tsd(v)} Aufrufe. An einem anderen Tag waren es ${wenig ? 'weniger' : 'mehr'}.`]).filter((_, i) => i !== j), 'Zähle erst die Stellen. Bei gleich vielen Stellen vergleiche von links.', `${tsd(ziel)} ist die ${wenig ? 'kleinste' : 'größte'} der drei Zahlen. Das war am ${TAGE[j]}.`, tab(['Tag', 'Aufrufe'], ...l.map((v, i) => [TAGE[i], tsd(v)])));
      }
    ]
  });

  Fertig('mio.nachbarn', {
    merk: 'Nachbarn finden: Tausender enden auf drei Nullen, Zehntausender auf vier, Hunderttausender auf fünf.',
    clip: [
      ['Das Auto ist schon 247 350 Kilometer gefahren.', big('247 350 km')],
      ['Papa sagt: Das sind mehr als 247 000 und weniger als 248 000.', strahl(247000, 248000, 10, [0, 10], [[3.5, '247 350']])],
      ['Das sind die Nachbartausender. Sie enden auf drei Nullen.', tab(['davor', 'Zahl', 'danach'], ['247 000', '247 350', '248 000'])],
      ['Nachbarzehntausender enden auf vier Nullen. Welche sind es hier?', big('2[4]7 350'), { frage: ['240 000 und 250 000', '247 000 und 248 000'], ok: 0 }],
      ['240 000 und 250 000. Hinter der Zehntausenderstelle stehen nur Nullen.', strahl(240000, 250000, 10, [0, 10], [[7.35, '247 350']])],
      ['Die Nachbarhunderttausender sind 200 000 und 300 000.', strahl(200000, 300000, 10, [0, 10], [[4.735, '247 350']])],
      ['Je mehr Nullen am Ende, desto weiter weg liegt der Nachbar.', tab(['', 'davor', 'danach'], ['T', '247 000', '248 000'], ['ZT', '240 000', '250 000'], ['HT', '200 000', '300 000'])]
    ],
    zeig: [
      ['Wir suchen die Nachbarn von 386 520. Zuerst die Nachbartausender.', big('386 [520]')],
      ['Mach aus den letzten drei Ziffern Nullen: 386 000. Ein Tausender weiter liegt 387 000.', tab(['davor', 'Zahl', 'danach'], ['386 000', '386 520', '387 000'])],
      ['Nachbarzehntausender haben vier Nullen am Ende: 380 000 und 390 000.', tab(['davor', 'Zahl', 'danach'], ['380 000', '386 520', '390 000'])],
      ['Nachbarhunderttausender haben fünf Nullen am Ende: 300 000 und 400 000.', tab(['davor', 'Zahl', 'danach'], ['300 000', '386 520', '400 000'])]
    ],
    anders: [
      ['Schau auf den Zahlenstrahl der Tausender. 386 520 liegt zwischen 386 000 und 387 000.', strahl(386000, 387000, 10, [0, 10], [[5.2, '386 520']])],
      ['Geh weiter weg: Jetzt siehst du die Zehntausender 380 000 und 390 000.', strahl(380000, 390000, 10, [0, 10], [[6.52, '386 520']])],
      ['Noch weiter weg: Die Zahl liegt zwischen 300 000 und 400 000.', strahl(300000, 400000, 10, [0, 10], [[8.652, '386 520']])]
    ],
    gen: [
      (s, r) => { // Vorgänger und Nachfolger an vollen Stellen
        const vor = r() < .5, p = aus(r, s === 1 ? [2, 3] : s === 2 ? [3, 4] : [4, 5]), k = 10 ** p, lang = p === s + 2, m = lang ? z(r, s === 3 ? 1 : 2, s === 3 ? 10 : 9) : 10 * z(r, 1, 9) + z(r, 1, 9), voll = m * k, n = vor ? voll : voll - 1, a = vor ? voll - 1 : voll, neu = /^10+$/.test(`${voll}`);
        const fallen = vor ? [[voll + k - 1, 'rechnen', neu ? 'Die Nullen werden zu Neunen. Die 1 vorn fällt dafür weg.' : 'Die Nullen werden zu Neunen. Die Ziffer links davon wird dafür um 1 kleiner.'], [voll + 1, 'begriff', 'Das ist der Nachfolger. Der Vorgänger ist um 1 kleiner.'], [voll - k, 'stelle', 'Das ist ein viel zu großer Schritt zurück. Der Vorgänger ist nur um 1 kleiner.'], [Math.floor(a / 10), 'stelle', 'Da fehlt eine Neun. Zähle die Stellen nach.']]
          : [[voll - k, 'rechnen', neu ? 'Alle Neunen springen auf 0. Dafür kommt vorn eine neue Stelle dazu: die 1.' : 'Die Neunen springen auf 0. Die Ziffer links davon wird dafür um 1 größer.'], [n - 1, 'begriff', 'Das ist der Vorgänger. Der Nachfolger ist um 1 größer.'], [voll * 10, 'stelle', 'Da ist eine Null zu viel. Zähle die Stellen nach.']];
        return zahl(vor ? `Wie heißt der Vorgänger von ${tsd(n)}?` : `Wie heißt der Nachfolger von ${tsd(n)}?`, a, '', vor ? 'Eins weniger: Die Nullen am Ende werden zu Neunen. Was passiert links davon?' : 'Eins mehr: Die Neunen am Ende springen auf 0. Was passiert links davon?', vor ? `${tsd(n)} − 1 = ${tsd(a)}. ${neu ? 'Alle Nullen werden zu Neunen. Die 1 vorn fällt weg: Die Zahl hat eine Stelle weniger.' : 'Die Nullen werden zu Neunen, die Ziffer davor wird um 1 kleiner.'}` : `${tsd(n)} + 1 = ${tsd(a)}. ${neu ? 'Alle Neunen springen auf 0. Vorn kommt eine neue Stelle dazu: die 1.' : 'Die Neunen springen auf 0, die Ziffer davor wird um 1 größer.'}`, tab(['Vorgänger', 'Zahl', 'Nachfolger'], vor ? ['…', tsd(n), n < 1000000 ? tsd(n + 1) : ''] : [tsd(n - 1), tsd(n), '…']), { fallen: ganz(fallen) });
      },
      (s, r) => { // Nachbartausender, -zehntausender, -hunderttausender
        let vor = r() < .5, p = s + 2, n = s === 1 ? z(r, 1100, 98900) : s === 2 ? z(r, 11000, 989000) : z(r, 110000, 989000);
        if (s === 3 && r() < .4) { p = aus(r, [3, 4]); n = 10 ** (p + 1) * z(r, 2, p === 3 ? 98 : 9) - z(r, 1, 10 ** p - 1); vor = false; }
        const w = 10 ** p; if (n % w === 0) n += 37;
        const u = n - n % w, a = vor ? u : u + w, zi = Math.floor(n / w) % 10, f = w / 10, g = 10 * w, Z = q => `${ORT[q]}zahl`;
        return zahl(`Welche ${Z(p)} liegt direkt ${vor ? 'vor' : 'nach'} ${tsd(n)}?`, a, '', `Eine ${Z(p)} endet auf ${NULLEN[p]} Nullen.`, vor ? `Alle Ziffern hinter der ${ORT[p]}stelle werden zu Nullen: ${tsd(u)}.` : `Davor liegt ${tsd(u)}. Von dort ${tsd(w)} weiter liegt ${tsd(u + w)}.`, s === 1 ? strahl(u, u + w, 10, [0, 10], [[(n - u) / w * 10, tsd(n)]]) : big(markiert(n, String(n).length - 1 - p)), { fallen: ganz([
          [vor ? u + w : u, 'begriff', vor ? `Das ist die ${Z(p)} danach. Gesucht ist die davor.` : `Das ist die ${Z(p)} davor. Gesucht ist die danach.`],
          [vor ? n - n % f : n - n % f + f, 'stelle', `Das ist eine ${Z(p - 1)}. Eine ${Z(p)} endet auf ${NULLEN[p]} Nullen.`],
          ...(p < 5 && n > g ? [[vor ? n - n % g : n - n % g + g, 'stelle', `Das ist die ${Z(p + 1)} ${vor ? 'davor' : 'danach'}. Gesucht ist die ${Z(p)} direkt ${vor ? 'davor' : 'danach'}.`]] : []),
          [vor ? n - w : n + w, 'regel', `Du hast ${tsd(w)} ${vor ? 'zurückgezählt' : 'weitergezählt'}. Eine ${Z(p)} endet aber auf ${NULLEN[p]} Nullen.`]]),
        schritte: vor ? [[`Welche Ziffer steht an der ${ORT[p]}stelle?`, zi], ['Alle Ziffern dahinter werden zu Nullen. Wie heißt die Zahl?', u]] : [[`Welche ${Z(p)} liegt direkt davor?`, u], [`Geh von dort ${tsd(w)} weiter. Wie heißt die Zahl?`, u + w]] });
      },
      (s, r) => { // Zwischen welchen Nachbarn?
        const n = krumm((s === 1 ? z(r, 11, 98) : z(r, 111, 988)) * 1000 + z(r, 101, 899)), p = aus(r, s === 1 ? [3, 4] : s === 2 ? [4, 5] : [3, 4, 5]), name = q => `Nachbar${ORT[q].toLowerCase()}`, paar = q => { const w = 10 ** q, u = n - n % w; return `${tsd(u)} und ${tsd(u + w)}`; };
        return wahl(r, `Zwischen welchen ${name(p)}n liegt ${tsd(n)}?`, paar(p), (s === 1 ? [2, 3, 4] : [3, 4, 5]).filter(q => q !== p).map(q => [paar(q), 'begriff', q > p ? `Das sind die ${name(q)}. Die ${name(p)} liegen näher an der Zahl.` : `Das sind die ${name(q)}. ${name(p)} enden auf ${NULLEN[p]} Nullen.`]), `${name(p)} sind die nächsten Zahlen davor und danach, die auf ${NULLEN[p]} Nullen enden.`, `${tsd(n)} liegt zwischen ${paar(p)}. Beide Zahlen enden auf ${NULLEN[p]} Nullen.`, big(tsd(n)));
      },
      (s, r) => { // Nachbarn eintragen
        const n = (s === 1 ? z(r, 11, 98) : z(r, 111, 988)) * 1000 + z(r, 101, 899), ps = s === 1 ? [3] : s === 2 ? [4] : [3, 4], paar = p => { const w = 10 ** p, u = n - n % w; return [u, u + w]; };
        return T('tabelle', ps.length > 1 ? `Trage die Nachbarn von ${tsd(n)} ein.` : `Trage die Nachbar${ORT[ps[0]].toLowerCase()} von ${tsd(n)} ein.`, 'Davor: Die Ziffern hinter der Stelle werden zu Nullen. Danach: Zähle an dieser Stelle eins weiter.', ps.map(p => `Nachbar${ORT[p].toLowerCase()}: ${paar(p).map(tsd).join(' und ')}. Sie enden auf ${NULLEN[p]} Nullen.`).join(' '), { rows: [['', 'davor', 'danach'], ...ps.map(p => [ORT[p], ...paar(p).map(v => `?${v}`)])] });
      }
    ]
  });

  // Runden bis zur Million
  const runde = (n, p) => { const w = 10 ** p, u = n - n % w, zi = Math.floor(n % w / (w / 10)), auf = zi >= 5; return { w, u, o: u + w, a: auf ? u + w : u, auf, zi }; };
  const rundeGross = (q, n, p, einheit = '') => {
    const { w, u, o, a, auf, zi } = runde(n, p);
    return zahl(q, a, einheit, `Welche Ziffer steht rechts neben der ${ORT[p]}stelle? Sie entscheidet.`, `Rechts neben der ${ORT[p]}stelle steht die ${zi}. ${auf ? 'Ab 5 wird aufgerundet' : 'Bis 4 wird abgerundet'}: ${tsd(a)}.`, strahl(u, o, 10, [0, 5, 10], [[(n - u) / w * 10, tsd(n)]]), { fallen: ganz([
      [auf ? u : o, 'regel', `Rechts neben der ${ORT[p]}stelle steht die ${zi}. ${auf ? 'Ab 5 wird aufgerundet' : 'Bis 4 wird abgerundet'}.`],
      [runde(n, p - 1).a, 'stelle', `Das ist auf ${ORT[p - 1]} gerundet. Gesucht sind ${ORT[p]}.`],
      ...(p < 5 && n >= 10 * w ? [[runde(n, p + 1).a, 'stelle', `Das ist auf ${ORT[p + 1]} gerundet. Gesucht sind ${ORT[p]}.`]] : []),
      ...(auf ? [[o + n % w, 'schritt', 'Die Ziffern hinter der gerundeten Stelle müssen noch zu Nullen werden.']] : []),
      [a / w, 'stelle', 'Da fehlen die Nullen. Gerundet ist die Zahl ungefähr so groß wie vorher.']]),
    schritte: [[`Welche Ziffer steht rechts neben der ${ORT[p]}stelle?`, zi], ['Wie heißt die gerundete Zahl?', a]] });
  };
  const krumm = n => n % 100 ? n : n + 37;
  const GENAU = ['eine Telefonnummer', 'eine Postleitzahl', 'eine Hausnummer', 'die Rückennummer auf einem Trikot', 'der Code für ein Fahrradschloss', 'die Nummer einer Buslinie'];
  const UNGEFAEHR = [['die Einwohnerzahl einer Stadt', 'Die Einwohnerzahl ändert sich jeden Tag. Gerundet reicht sie völlig.'], ['die Zuschauerzahl im Stadion', 'Ob es ein paar Zuschauer mehr oder weniger sind, ist hier nicht wichtig.'], ['die Zahl der Bücher in einer Bücherei', 'Bei so vielen Büchern reicht eine ungefähre Zahl.'], ['die Entfernung zum Mond in Kilometern', 'Eine so große Entfernung merkt man sich gerundet.'], ['die Zahl der Bäume in einem Wald', 'Niemand zählt alle Bäume einzeln. Eine ungefähre Zahl reicht.'], ['die Zahl der Haare auf dem Kopf', 'Niemand zählt jedes Haar. Eine ungefähre Zahl reicht.']];

  Fertig('mio.runden', {
    merk: 'Runde so genau, wie es passt. Es entscheidet die Ziffer rechts von der Stelle, auf die du rundest.',
    clip: [
      ['Im Konzert waren 48 723 Leute. Das Radio sagt: rund 49 000.', big(['48 723', 'rund 49 000'])],
      ['48 723 liegt nah an 49 000. Das kann man sich besser merken.', strahl(48000, 49000, 10, [0, 5, 10], [[7.23, '48 723']])],
      ['Das Radio rundet auf Tausender. Rechts daneben steht die 7: aufrunden.', big('48 [7]23')],
      ['Die Zeitung rundet auf Zehntausender. Welche Ziffer entscheidet jetzt?', big('[4]8 723'), { frage: ['die 8', 'die 7'], ok: 0 }],
      ['Die 8 steht rechts daneben. Aufrunden: rund 50 000.', strahl(40000, 50000, 10, [0, 5, 10], [[8.723, '48 723']])],
      ['Beides stimmt. 49 000 ist genauer als 50 000.', tab(['gerundet auf', 'Ergebnis'], ['Tausender', '49 000'], ['Zehntausender', '50 000'])],
      ['Eine Telefonnummer rundet man nie. Sie muss genau stimmen.', big(['Telefon', 'nicht runden'])]
    ],
    zeig: [
      ['Wir runden 362 480 auf Zehntausender. An der Zehntausenderstelle steht die 6.', big('3[6]2 480')],
      ['Die Nachbarzehntausender sind 360 000 und 370 000.', strahl(360000, 370000, 10, [0, 5, 10], [[2.48, '362 480']])],
      ['Rechts neben der 6 steht eine 2. Das ist weniger als 5, also wird abgerundet.', big('36[2] 480')],
      ['Die 6 bleibt stehen. Alle Ziffern dahinter werden zu Nullen.', big(['36[2 480]', '36[0 000]'])],
      ['Gerundet sind es 360 000. Du schreibst 362 480 ≈ 360 000.', big('362 480 ≈ 360 000')]
    ],
    anders: [
      ['Runden ist wie ein Blick aus der Ferne. Ganz nah siehst du: 362 480 liegt bei 362 000.', strahl(362000, 363000, 10, [0, 5, 10], [[4.8, '362 480']])],
      ['Von weiter weg erkennst du nur Zehntausender. Die Zahl liegt nah bei 360 000.', strahl(360000, 370000, 10, [0, 5, 10], [[2.48, '362 480']])],
      ['Von ganz weit weg gibt es nur Hunderttausender. Jetzt liegt sie näher an 400 000.', strahl(300000, 400000, 10, [0, 5, 10], [[6.248, '362 480']])],
      ['Je gröber du rundest, desto besser kannst du dir die Zahl merken. Sie wird aber ungenauer.', tab(['gerundet auf', 'Ergebnis'], ['Tausender', '362 000'], ['Zehntausender', '360 000'], ['Hunderttausender', '400 000'])]
    ],
    gen: [
      (s, r) => { // auf eine Stelle runden
        let p = s + 2, n = krumm(s === 1 ? z(r, 1100, 98900) : s === 2 ? z(r, 11000, 989000) : z(r, 110000, 949000));
        if (s === 3 && r() < .5) { const v = z(r, 0, 2); p = 3 + v; n = v === 0 ? 1000 * (10 * z(r, 1, 98) + 9) + z(r, 500, 999) : v === 1 ? 10000 * (10 * z(r, 1, 9) + 9) + z(r, 5000, 9999) : z(r, 950000, 999999); }
        return rundeGross(`Runde ${tsd(n)} auf ${ORT[p]}.`, n, p);
      },
      (s, r) => { // Welche Ziffer entscheidet?
        if (s === 3) { const p = z(r, 3, 4), n = (10 * (p === 3 ? z(r, 11, 98) : z(r, 1, 9)) + 4) * 10 ** p + z(r, 5, 9) * 10 ** (p - 1) + z(r, 1, 10 ** (p - 1) - 1); return rundeGross(`Runde ${tsd(n)} auf ${ORT[p]}. Schau genau hin, welche Ziffer entscheidet.`, n, p); }
        const L = s === 1 ? 5 : 6, d = mische(r, [1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, L), n = +d.join(''), p = aus(r, s === 1 ? [3, 4] : [3, 4, 5]), i = L - 1 - p;
        return wahl(r, `Du rundest ${tsd(n)} auf ${ORT[p]}. Welche Ziffer entscheidet, ob du auf- oder abrundest?`, `die ${d[i + 1]}`, [[`die ${d[i]}`, 'begriff', 'Das ist die Stelle, auf die du rundest. Es entscheidet die Ziffer rechts daneben.'], [`die ${d[L - 1]}`, 'stelle', 'Die letzte Ziffer spielt keine Rolle. Es entscheidet die Ziffer direkt rechts neben der Stelle.']], `Suche zuerst die ${ORT[p]}stelle. Schau dann einen Platz nach rechts.`, `An der ${ORT[p]}stelle steht die ${d[i]}. Rechts daneben steht die ${d[i + 1]}. Sie entscheidet.`, big(markiert(n, i)));
      },
      (s, r) => { // rückwärts: Was passt zur gerundeten Zahl?
        if (s === 3) {
          const n = 10000 * z(r, 1, 8) + 1000 * z(r, 1, 8) + 100 * z(r, 1, 8) + z(r, 11, 89), p = z(r, 2, 4), a = runde(n, p).a;
          return wahl(r, `${tsd(n)} ≈ ${tsd(a)}. Auf welche Stelle wurde gerundet?`, `auf ${ORT[p]}`, [2, 3, 4].filter(q => q !== p).map(q => [`auf ${ORT[q]}`, 'stelle', `Auf ${ORT[q]} gerundet wären es ${tsd(runde(n, q).a)}.`]), 'Zähle die Nullen am Ende der gerundeten Zahl.', `${tsd(a)} endet auf ${NULLEN[p]} Nullen. So sieht eine Zahl aus, die auf ${ORT[p]} gerundet ist.`, big([tsd(n), `≈ ${tsd(a)}`]));
        }
        const p = s + 2, w = 10 ** p, t = w * (s === 1 ? z(r, 11, 80) : z(r, 5, 98)), ok = t + aus(r, [-1, 1]) * z(r, w / 10, w / 2 - 1), f1 = t + z(r, w / 2, w * .7), f2 = t - z(r, w / 2 + 1, w * .7);
        return wahl(r, s === 1 ? `In der Zeitung steht: rund ${tsd(t)} Zuschauer. Es wurde auf Tausender gerundet. Welche genaue Zahl passt?` : `Eine Stadt hat rund ${tsd(t)} Einwohner. Es wurde auf Zehntausender gerundet. Welche genaue Zahl passt?`, tsd(ok), [[tsd(f1), 'regel', `${tsd(f1)} wird auf ${tsd(t + w)} gerundet.`], [tsd(f2), 'regel', `${tsd(f2)} wird auf ${tsd(t - w)} gerundet.`]], `Runde jede Zahl auf ${ORT[p]}. Bei welcher kommt ${tsd(t)} heraus?`, `Alle Zahlen von ${tsd(t - w / 2)} bis ${tsd(t + w / 2 - 1)} werden auf ${tsd(t)} gerundet. Dazu gehört ${tsd(ok)}.`, strahl(t - w, t + w, 4, [0, 2, 4]));
      },
      (s, r) => { // Was passt zur Sache?
        if (s === 1 || (s === 2 && r() < .5)) {
          const ok = aus(r, GENAU), [f1, f2] = mische(r, UNGEFAEHR);
          return wahl(r, 'Welche Zahl darf man nicht runden?', ok, [[f1[0], 'regel', f1[1]], [f2[0], 'regel', f2[1]]], 'Bei welcher Zahl wäre schon eine einzige andere Ziffer falsch?', `${gross(ok)} muss genau stimmen: Jede Ziffer zählt. Die anderen Zahlen darf man runden.`, big(['genau', 'oder ungefähr?']));
        }
        const n = 100000 * z(r, 1, 8) + 10000 * z(r, 1, 8) + z(r, 1001, 9998), { u, o, a, auf, zi } = runde(n, 4), h = runde(n, 5), hFalsch = h.auf ? h.u : h.o;
        return wahl(r, `Eine Stadt hat ${tsd(n)} Einwohner. Welche gerundete Angabe stimmt?`, `rund ${tsd(a)}`, [[`rund ${tsd(auf ? u : o)}`, 'regel', `Rechts neben der Zehntausenderstelle steht die ${zi}. ${auf ? 'Ab 5 wird aufgerundet' : 'Bis 4 wird abgerundet'}.`], [`rund ${tsd(hFalsch)}`, 'regel', `Von ${tsd(n)} bis ${tsd(hFalsch)} ist es weiter als bis ${tsd(h.a)}. So rundet man nicht.`]], 'Prüfe jede Angabe: Zwischen welchen Nachbarn liegt die Zahl, und welcher ist näher?', `Auf Zehntausender gerundet: Rechts daneben steht die ${zi}, also ${auf ? 'aufrunden' : 'abrunden'} auf ${tsd(a)}.`, big(tsd(n)));
      }
    ]
  });

  const ORD = ['', 'erste', 'zweite', 'dritte', 'vierte', 'fünfte'], KINDER = ['Mia', 'Ben', 'Ali', 'Lena', 'Noah', 'Ida', 'Emil', 'Sara'];
  const strasse = tab(['links', 'rechts'], ['1', '2'], ['3', '4'], ['5', '6'], ['…', '…']);

  Fertig('mio.folgen', {
    merk: 'Prüfe mehrere Abstände: Bleiben sie gleich, wachsen sie oder wird verdoppelt?',
    clip: [
      ['In Saras Straße: links die Häuser 1, 3, 5. Rechts 2, 4, 6.', strasse],
      ['Auf jeder Seite geht es in Zweierschritten weiter. Das ist eine Zahlenfolge.', reihe(1, 3, 5, 7, 9)],
      ['Regeln gibt es auch bei großen Zahlen: 20 000, 45 000, 70 000. Welche Regel ist das?', reihe('20 000', '45 000', '70 000', '?'), { frage: ['immer + 25 000', 'immer + 20 000'], ok: 0 }],
      ['Der Abstand ist immer 25 000. Die nächste Zahl ist 95 000.', reihe('20 000', '45 000', '70 000', '95 000')],
      ['Manche Folgen wachsen anders: 1 000, 2 000, 4 000, 8 000. Hier wird verdoppelt.', reihe('1 000', '2 000', '4 000', '8 000')],
      ['Prüfe deshalb immer mehrere Abstände, bevor du weiterrechnest.', big(['+ 25 000 ?', '· 2 ?'])]
    ],
    zeig: [
      ['Wie geht es weiter? 1 000, 1 100, 1 300, 1 600 und dann?', reihe('1 000', '1 100', '1 300', '1 600', '?')],
      ['Rechne die Abstände aus: erst 100, dann 200, dann 300. Sie sind nicht gleich.', tab(['von', 'bis', 'Abstand'], ['1 000', '1 100', '100'], ['1 100', '1 300', '200'], ['1 300', '1 600', '300'])],
      ['Der Abstand wächst jedes Mal um 100. Der nächste Abstand ist also 400.', big(['+ 100', '+ 200', '+ 300', '+ [400]'])],
      ['Rechne weiter: 1 600 + 400 = 2 000.', reihe('1 000', '1 100', '1 300', '1 600', '2 000')]
    ],
    anders: [
      ['Dreh es um und bau selbst eine Folge. Du brauchst eine Startzahl und eine Regel.', tab(['Start', 'Regel'], ['5 000', '+ 2 500'])],
      ['Start 5 000, Regel immer plus 2 500: 5 000, 7 500, 10 000, 12 500.', reihe('5 000', '7 500', '10 000', '12 500')],
      ['Ändere nur die Startzahl auf 6 000. Die Abstände bleiben gleich: 6 000, 8 500, 11 000.', reihe('6 000', '8 500', '11 000')],
      ['Wer eine Folge fortsetzen will, sucht also genau diese zwei Dinge: Start und Regel.', tab(['Start', 'Regel'], ['…', '…'])]
    ],
    gen: [
      (s, r) => { // gleiche Abstände mit großen Zahlen
        const d = s === 1 ? aus(r, [1000, 10000, 500, 5000, 2000]) : s === 2 ? aus(r, [2500, 25000, 50000, 20000, -1000, -10000, -5000]) : aus(r, [-2500, -25000, -50000, 15000, 125000, -15000, 200000, -20000]), e = Math.abs(d), u = s === 1 ? e : e % 5000 === 0 ? 5000 : e % 1000 === 0 ? 1000 : 500, k = z(r, 1, Math.min(Math.floor((1000000 - 4 * e) / u), 12 * e / u)), fl = folge(d > 0 ? u * k : 4 * e + u * k, d), a = fl[4];
        return zahl('Wie geht die Folge weiter?', a, '', 'Rechne den Abstand zwischen zwei Nachbarn aus. Ist er überall gleich?', `Die Regel ist ${regel(d)}. ${tsd(fl[3])} ${d > 0 ? '+' : '−'} ${tsd(e)} = ${tsd(a)}.`, reihe(...fl.slice(0, 4).map(tsd), '?'), { fallen: ganz([
          [fl[3] + d / 10, 'stelle', `Der Abstand ist ${tsd(e)}, nicht ${tsd(e / 10)}. Vergleiche zwei Nachbarn genau.`],
          [fl[3] - d, 'ablesen', d > 0 ? 'Die Zahlen werden größer. Du bist rückwärts gegangen.' : 'Die Zahlen werden kleiner. Du bist vorwärts gegangen.'],
          [e, 'schritt', 'Das ist der Abstand. Gesucht ist die nächste Zahl der Folge.']]),
        schritte: [[`Wie groß ist der Abstand von ${tsd(fl[0])} bis ${tsd(fl[1])}?`, e], ['Wie heißt die nächste Zahl?', a]] });
      },
      (s, r) => { // Abstände wachsen, verdoppeln, halbieren
        const wachsend = (k, a0) => { const fl = [0, 1, 3, 6, 10].map(i => a0 + i * k), a = a0 + 15 * k; return zahl('Wie geht die Folge weiter? Achte auf die Abstände.', a, '', 'Rechne alle Abstände aus. Was fällt dir an ihnen auf?', `Die Abstände wachsen: ${[1, 2, 3, 4].map(i => tsd(i * k)).join(', ')}. Der nächste ist ${tsd(5 * k)}. ${tsd(fl[4])} + ${tsd(5 * k)} = ${tsd(a)}.`, reihe(...fl.map(tsd), '?'), { fallen: [[fl[4] + 4 * k, 'regel', 'Der Abstand bleibt hier nicht gleich. Er wird jedes Mal größer.'], [fl[4] + k, 'regel', `Nur der erste Abstand ist ${tsd(k)}. Danach wachsen die Abstände.`], [5 * k, 'schritt', 'Das ist der nächste Abstand. Zähle ihn noch zur letzten Zahl dazu.']], schritte: [[`Die Abstände sind ${[1, 2, 3, 4].map(i => tsd(i * k)).join(', ')}. Wie groß ist der nächste?`, 5 * k], ['Wie heißt die nächste Zahl?', a]] }); };
        if (s === 1) { const k = aus(r, [1, 2, 5, 10, 100, 1000]); return wachsend(k, k * z(r, 1, 20)); }
        if (s === 3 && r() < .5) { const k = aus(r, [1000, 5000, 10000]); return wachsend(k, k * z(r, 5, 40)); }
        const m = aus(r, [250, 500, 1000, 1500, 2000, 2500, 3000, 5000]);
        if (s === 2) return zahl('Wie geht die Folge weiter? Achte auf die Abstände.', 16 * m, '', 'Die Abstände sind nicht gleich. Vergleiche jede Zahl mit der Zahl davor.', `Jede Zahl ist das Doppelte der Zahl davor. Das Doppelte von ${tsd(8 * m)} ist ${tsd(16 * m)}.`, reihe(...[1, 2, 4, 8].map(i => tsd(i * m)), '?'), { fallen: [[12 * m, 'regel', 'Der Abstand bleibt nicht gleich. Hier wird jede Zahl verdoppelt.'], [9 * m, 'regel', `Nur am Anfang ist der Abstand ${tsd(m)}. Danach wird er immer größer.`], [8 * m, 'ablesen', 'Diese Zahl steht schon in der Folge. Gesucht ist ihr Doppeltes.']], schritte: [[`Wie viel ist das Doppelte von ${tsd(m)}?`, 2 * m], [`Jede Zahl wird verdoppelt. Wie viel ist das Doppelte von ${tsd(8 * m)}?`, 16 * m]] });
        return zahl('Wie geht die Folge weiter? Achte auf die Abstände.', m, '', 'Die Abstände sind nicht gleich. Vergleiche jede Zahl mit der Zahl davor.', `Jede Zahl ist die Hälfte der Zahl davor. Die Hälfte von ${tsd(2 * m)} ist ${tsd(m)}.`, reihe(...[16, 8, 4, 2].map(i => tsd(i * m)), '?'), { fallen: [[4 * m, 'begriff', 'Die Zahlen werden kleiner. Hier wird halbiert, nicht verdoppelt.'], [0, 'regel', 'Der Abstand bleibt nicht gleich. Er wird jedes Mal halb so groß.'], [2 * m, 'ablesen', 'Diese Zahl steht schon in der Folge. Gesucht ist ihre Hälfte.']], schritte: [[`Wie viel ist die Hälfte von ${tsd(16 * m)}?`, 8 * m], [`Jede Zahl wird halbiert. Wie viel ist die Hälfte von ${tsd(2 * m)}?`, m]] });
      },
      (s, r) => { // Hausnummern
        const links = r() < .5, name = aus(r, KINDER);
        if (s === 3) {
          const ans = z(r, 6, 20), h = links ? 2 * ans - 1 : 2 * ans;
          return zahl(`Auf der ${links ? 'linken' : 'rechten'} Seite stehen die Häuser ${links ? '1, 3, 5' : '2, 4, 6'} und so weiter. Das wievielte Haus auf dieser Seite ist Nummer ${h}?`, ans, '', links ? 'Probiere es mit kleinen Nummern: Das wievielte Haus ist Nummer 5?' : 'Probiere es mit kleinen Nummern: Das wievielte Haus ist Nummer 6?', links ? `Haus 1 ist das erste, Haus 3 das zweite, Haus 5 das dritte. Rechne ${h} + 1 und nimm die Hälfte: ${ans}.` : `Haus 2 ist das erste, Haus 4 das zweite, Haus 6 das dritte. Die Hälfte von ${h} ist ${ans}.`, strasse, { fallen: [[h, 'begriff', 'Das ist die Hausnummer. Gefragt ist, das wievielte Haus auf dieser Seite es ist.'], [links ? ans - 1 : ans + 1, 'rechnen', links ? 'Fast. Prüfe mit einem kleinen Beispiel: Haus 3 ist schon das zweite Haus.' : 'Fast. Prüfe mit einem kleinen Beispiel: Haus 4 ist das zweite Haus.']] });
        }
        const h = 2 * z(r, 3, 48) + (links ? 1 : 0), k = s === 1 ? 1 : z(r, 3, 5), a = h + 2 * k, anfang = `${name} wohnt in Haus ${h}. Auf dieser Straßenseite sind alle Nummern ${links ? 'ungerade' : 'gerade'}.`;
        if (s === 1) return zahl(`${anfang} Welche Nummer hat das nächste Haus?`, a, '', 'Die Nummer dazwischen gehört zur anderen Straßenseite.', `Auf einer Straßenseite geht es in Zweierschritten: ${h} + 2 = ${a}.`, strasse, { fallen: [[h + 1, 'regel', `Die ${h + 1} steht auf der anderen Straßenseite. Auf jeder Seite geht es in Zweierschritten.`], [h - 2, 'ablesen', 'Das ist das Haus davor. Gesucht ist das nächste Haus.']] });
        return zahl(`${anfang} Welche Nummer hat das ${ORD[k]} Haus danach?`, a, '', 'Von Haus zu Haus wächst die Nummer auf einer Seite um 2.', `${k} Häuser weiter sind ${k} Zweierschritte: ${h} + ${2 * k} = ${a}.`, strasse, { fallen: [[h + k, 'regel', 'Von Haus zu Haus sind es auf einer Seite 2 Nummern, nicht 1.'], [a - 2, 'schritt', `Das ist erst das ${ORD[k - 1]} Haus danach.`], [a + 2, 'schritt', `Das ist schon das ${ORD[k + 1] || 'sechste'} Haus danach.`]], schritte: [['Um wie viel wächst die Hausnummer von Haus zu Haus auf einer Seite?', 2], [`Wie viel kommt bei ${k} Häusern dazu?`, 2 * k], ['Welche Nummer hat das Haus?', a]] });
      },
      (s, r) => { // Folge selbst bilden
        const e = s === 1 ? aus(r, [500, 1000, 2000, 250]) : s === 2 ? aus(r, [1500, 2500, 15000, 25000]) : aus(r, [500, 1500, 2500, 25000]), d = s === 3 ? -e : e, k = s === 1 ? 4 : z(r, 4, 5), u = e >= 15000 ? 5000 : 500, a0 = d > 0 ? u * z(r, 1, 20) : k * e + u * z(r, 0, 20), fl = folge(a0, d, k), a = fl[k - 1];
        return zahl(`Bilde eine Folge: Startzahl ${tsd(a0)}, Regel ${regel(d)}. Wie heißt die ${ORD[k]} Zahl?`, a, '', 'Die Startzahl ist schon die erste Zahl der Folge.', `Die Folge heißt ${fl.map(tsd).join(', ')}. Die ${ORD[k]} Zahl ist ${tsd(a)}.`, tab(['Start', 'Regel'], [tsd(a0), `${d > 0 ? '+' : '−'} ${tsd(e)}`]), { fallen: ganz([[a + d, 'schritt', 'Ein Schritt zu viel. Die Startzahl ist schon die erste Zahl.'], [a - d, 'schritt', 'Ein Schritt zu wenig. Zähle die Zahlen der Folge mit.'], [a0 - (k - 1) * d, 'ablesen', d > 0 ? 'Bei plus werden die Zahlen größer.' : 'Bei minus werden die Zahlen kleiner.']]),
          schritte: fl.slice(1).map((v, i) => [`Wie heißt die ${ORD[i + 2]} Zahl der Folge?`, v]) });
      }
    ]
  });
})();
