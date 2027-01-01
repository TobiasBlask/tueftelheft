// Fertigkeiten Klasse 2: Zahlen bis 100, Daten und Zufall
(() => {
  const { z, aus, mische, zahl, wahl, big, tab } = Werk, { T } = Bau;

  // ---------- Bilder ----------
  /** Zehnerstangen und Einer mit Beschriftung */
  const stangen = (zz, e) => ({ k: 'dienes', z: zz, e });
  /** dasselbe ohne Beschriftung, wenn die Zahl gesucht ist */
  const stumm = (zz, e) => ({ k: 'dienes', z: zz, e, lab: false });
  /** Stellentafel mit Zehnern und Einern */
  const ZE = n => tab(['Z', 'E'], [`${Math.floor(n / 10)}`, `${n % 10}`]);
  const tafel = o => ({ k: 'tafel', ...o });
  /** Drei Zeilen der Hundertertafel rund um n */
  const drei = n => { const a = Math.max(0, Math.min(7, Math.floor((n - 1) / 10) - 1)); return { von: a * 10 + 1, bis: a * 10 + 30 }; };
  const reihe = (...rows) => ({ k: 'reihe', rows: rows.map(String) });
  /** Zahlenstrahl von a bis b: Zahlen nur an den Zehnern, kurze Striche dazwischen (bis 20 Schritte jede Zahl, sonst jede fünfte). marken: [[Zahl, Text], …], „?“ wird ein gelbes Feld */
  const strahl = (a, b, marken = []) => { const fein = b - a <= 20 ? 1 : 5; return { k: 'strahl', von: a, bis: b, teile: (b - a) / fein, zeige: Array.from({ length: (b - a) / 10 + 1 }, (_, i) => i * 10 / fein), marken: marken.map(([v, t]) => [(v - a) / fein, t]) }; };
  const kugeln = (red, blue) => ({ k: 'balls', red, blue });
  const liste = (...rows) => ({ k: 'strich', rows });
  const rad = cells => ({ k: 'wheel', cells });
  /** „6 rote und 2 blaue Kugeln“, auch mit einer einzelnen Kugel richtig gebeugt */
  const rb = (a, b) => b === 1 ? `${a === 1 ? 'eine rote Kugel' : `${a} rote Kugeln`} und eine blaue Kugel` : a === 1 ? `eine rote Kugel und ${b} blaue Kugeln` : `${a} rote und ${b} blaue Kugeln`;
  /** Punkte in Zweiergruppen: Bei ungeraden Zahlen bleibt einer allein */
  const paare = n => ({ k: 'punkte', gruppen: [...Array(Math.floor(n / 2)).fill(2), ...(n % 2 ? [1] : [])] });

  // ---------- Wörter ----------
  const KIND = [['Mia', 'sie'], ['Ben', 'er'], ['Ali', 'er'], ['Lena', 'sie'], ['Noah', 'er'], ['Ida', 'sie'], ['Emil', 'er'], ['Sara', 'sie']];
  const kap = t => t[0].toUpperCase() + t.slice(1);
  const EIN = ['', 'ein', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'], ZIG = ['', 'zehn', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
  const wort = n => n === 1 ? 'eins' : n < 20 ? EIN[n] : (n % 10 ? `${EIN[n % 10]}und` : '') + ZIG[Math.floor(n / 10)];
  const zaehl = (n, d = 10) => Array.from({ length: n }, (_, i) => (i + 1) * d).join(', ');
  const par = n => n % 2 ? 'ungerade' : 'gerade';
  const mz = (n, eins, viele) => `${n} ${n === 1 ? eins : viele}`;
  /** Die 1 als Zahlwort im Wen-Fall („hat einen Zehner“), damit die Vorlesestimme richtig beugt */
  const einen = n => n === 1 ? 'einen' : `${n}`, zA = n => `${einen(n)} Zehner`, eA = n => `${einen(n)} Einer`;
  /** weibliche Wörter: „Eine Kappe“, „nur eine Hand“ statt „1 Kappe“ */
  const FEM = new Set(['Kappe', 'Hand', 'Woche', 'Spinne']), ein1 = sg => `${FEM.has(sg) ? 'Eine' : '1'} ${sg}`, nur1 = sg => `nur ${FEM.has(sg) ? 'eine' : '1'} ${sg}`;

  // =====================================================================
  // Zahlen bis 100
  // =====================================================================
  const PACK = [['Mia', 'Sticker', 'auf eine Seite', 'Seiten'], ['Ben', 'Murmeln', 'in eine Tüte', 'Tüten'], ['Ali', 'Eier', 'in eine Schachtel', 'Schachteln'], ['Lena', 'Stifte', 'in eine Dose', 'Dosen']];

  Fertig('zahlen100.zehner', {
    merk: '10 Einer sind 1 Zehner. Zehner zählst du so: 10, 20, 30 … bis 100.',
    clip: [
      ['Ben hat viele Murmeln. Einzeln zählen dauert lange.', { k: 'punkte', n: 30 }],
      ['Er packt immer 10 Murmeln in eine Tüte.', { k: 'punkte', gruppen: [10, 10, 10] }],
      ['Eine Tüte mit 10 ist 1 Zehner. Dafür liegt eine Stange.', stangen(1, 0)],
      ['Ben hat 3 Tüten. Das sind 3 Zehner. Wie viele Murmeln sind es?', stumm(3, 0), { frage: ['3', '30'], ok: 1 }],
      ['Zähle in Zehnern: 10, 20, 30. Es sind 30 Murmeln.', stangen(3, 0)],
      ['So geht es weiter bis 10 Zehner. Das sind 100.', stangen(10, 0)]
    ],
    zeig: [
      ['Hier liegen 5 Zehnerstangen. Wie viele Würfel sind das?', stumm(5, 0)],
      ['Jede Stange hat 10 Würfel. Zähle in Zehnern mit.', reihe(10, 20, 30, 40, 50)],
      ['5 Zehner sind 50.', big('5 Zehner = 50')],
      ['Vorn steht die 5 für die Zehner. Die 0 sagt: Es gibt keine einzelnen Würfel.', big('[5]0')]
    ],
    anders: [
      ['Denk an Geld. Ein Schein ist 10 Euro wert.', { k: 'geld', list: [1000] }],
      ['4 Scheine zählst du so: 10, 20, 30, 40 Euro.', { k: 'geld', list: [1000, 1000, 1000, 1000] }],
      ['4 Zehner sind 40. Das gilt bei Würfeln, bei Murmeln und bei Euro.', big('4 Zehner = 40')]
    ],
    gen: [
      (s, r) => { // Stangen zählen
        const n = z(r, ...[[2, 4], [5, 7], [8, 10]][s - 1]);
        return zahl('Wie viele Würfel sind das?', n * 10, '', 'Jede Stange hat 10 Würfel. Zähle in Zehnern.', `${n} Stangen sind ${n} Zehner. Zähle mit: ${zaehl(n)}.`, stumm(n, 0),
          { fallen: [[n, 'stelle', `Du hast die Stangen gezählt. In jeder Stange stecken 10 Würfel. Zähle in Zehnern weiter.`]], schritte: [['Wie viele Stangen siehst du?', n], ['Jede Stange hat 10 Würfel. Wie viele sind es zusammen?', n * 10]] });
      },
      (s, r) => { // Zahl in Zehner
        if (s === 3) {
          const [wer, dinge, wohin, packs] = aus(r, PACK), n = z(r, 3, 9), e = aus(r, [0, z(r, 1, 9)]), g = n * 10 + e;
          return zahl(`${wer} hat ${g} ${dinge}. Immer 10 kommen ${wohin}. Wie viele ${packs} werden voll?`, n, '', 'Wie viele Zehner stecken in der Zahl?', e ? `${g} sind ${n} Zehner und ${e} Einer. ${n} ${packs} werden voll. ${mz(e, 'Stück bleibt', 'Stück bleiben')} übrig.` : `${g} sind ${n} Zehner. Also werden ${n} ${packs} voll.`, big(`${g} ${dinge}`),
            { fallen: [[g, 'begriff', `Das sind alle ${dinge}. Gefragt sind die vollen ${packs} mit je 10.`], ...(e ? [[n + 1, 'regel', `${e === 1 ? 'Das letzte Stück reicht' : `Die letzten ${e} reichen`} nicht für 10. Zähle nur die vollen ${packs}.`], [e, 'stelle', `${mz(e, 'Stück bleibt', 'Stück bleiben')} übrig. Die vollen ${packs} zeigt die Ziffer vorn.`]] : [])] });
        }
        const n = z(r, ...[[2, 5], [6, 10]][s - 1]);
        return zahl(`Wie viele Zehner sind ${n * 10}?`, n, '', 'Zähle in Zehnern bis zur Zahl: 10, 20, 30 …', `Zähle mit: ${zaehl(n)}. Das sind ${n} Zehner.`, s === 1 ? stumm(n, 0) : big(`${n * 10}`),
          { fallen: [[n * 10, 'begriff', `${n * 10} ist die ganze Zahl. Gefragt ist, wie viele Zehnerstangen du dafür brauchst.`], ...(n === 10 ? [[1, 'stelle', 'Die 1 vorn steht hier für 100. Zähle in Zehnern bis 100. Wie viele sind es?']] : [])] });
      },
      (s, r) => { // in Zehnern zählen
        const ab = s === 2 || (s === 3 && r() < .5), a = ab ? z(r, 4, 10) * 10 : z(r, 1, 6) * 10, d = ab ? -10 : 10, f = [a, a + d, a + 2 * d, a + 3 * d], i = s === 3 ? z(r, 1, 2) : 3;
        return zahl('Zähle in Zehnern. Welche Zahl fehlt?', f[i], '', ab ? 'Die Zahlen werden kleiner. Wie weit ist es von Zahl zu Zahl?' : 'Wie weit ist es von einer Zahl zur nächsten?', `Es geht immer 10 ${ab ? 'zurück' : 'weiter'}: ${f.join(', ')}.`, reihe(...f.map((v, k) => k === i ? '?' : v)),
          { fallen: [[f[i - 1] + (ab ? -1 : 1), 'regel', `Du hast 1 ${ab ? 'zurück' : 'weiter'}gezählt. Hier ist jeder Schritt 10 groß.`], ...(i === 3 ? [[f[2] - d, 'regel', ab ? 'Die Zahlen werden kleiner. Es geht 10 zurück, nicht 10 weiter.' : 'Die Zahlen werden größer. Es geht 10 weiter, nicht 10 zurück.']] : [])] });
      }
    ]
  });

  Fertig('zahlen100.stellen', {
    merk: 'Die Zehner stehen links, die Einer rechts. 34 sind 3 Zehner und 4 Einer.',
    clip: [
      ['Lena hat 34 Perlen. Sie packt immer 10 zusammen.', { k: 'punkte', n: 34 }],
      ['Das sind 3 Zehner. 4 Perlen bleiben einzeln.', stangen(3, 4)],
      ['Die einzelnen heißen Einer.', stangen(3, 4)],
      ['Du schreibst die Zehner links und die Einer rechts.', ZE(34)],
      ['Welche Zahl ist das: 5 Zehner und 2 Einer?', stumm(5, 2), { frage: ['52', '25'], ok: 0 }],
      ['5 Zehner stehen links, 2 Einer rechts. Das ist 52.', ZE(52)],
      ['Bei 40 gibt es keine Einer. Dann steht rechts eine 0.', ZE(40)]
    ],
    zeig: [
      ['Welche Zahl ist hier gelegt? Zähle zuerst die Stangen.', stumm(4, 7)],
      ['Es sind 4 Zehnerstangen. Das sind 40.', stangen(4, 0)],
      ['Dazu kommen 7 einzelne Würfel. Das sind 7 Einer.', stangen(0, 7)],
      ['4 Zehner und 7 Einer: Die 4 kommt nach links, die 7 nach rechts.', ZE(47)],
      ['Die Zahl heißt 47.', big('40 + 7 = 47')]
    ],
    anders: [
      ['Denk an Geld: 3 Scheine zu 10 Euro und 4 Münzen zu 1 Euro.', { k: 'geld', list: [1000, 1000, 1000, 100, 100, 100, 100] }],
      ['Die Scheine sind 30 Euro wert. Die Münzen sind 4 Euro wert.', big(['30 €', '4 €'])],
      ['Zusammen sind es 34 Euro. Die Scheine sind die Zehner, die Münzen die Einer.', big('30 + 4 = 34')]
    ],
    gen: [
      (s, r) => { // Material lesen
        const zz = z(r, ...[[1, 4], [3, 9], [2, 8]][s - 1]); let e = s === 1 ? z(r, 1, 5) : s === 2 ? z(r, 1, 9) : aus(r, [0, z(r, zz + 1, 9)]); if (e === zz) e = e === 9 ? 8 : e + 1;
        const n = zz * 10 + e;
        return zahl('Welche Zahl ist hier gelegt?', n, '', 'Zähle zuerst die Stangen. Das sind die Zehner.', e ? `${zz === 1 ? 'Eine Stange ist' : `${zz} Stangen sind`} ${zz * 10}. Dazu ${mz(e, 'einzelner Würfel', 'einzelne Würfel')}: ${n}.` : `${zz} Stangen sind ${zz * 10}. Einzelne Würfel gibt es nicht. Die Zahl ist ${n}.`, stumm(zz, e),
          { fallen: e ? [[e * 10 + zz, 'stelle', `Das ist der Zahlendreher. Die Stangen sind die Zehner. Sie stehen vorn.`], [zz + e, 'stelle', 'Du hast alles einzeln gezählt. Eine Stange ist aber 10 wert.']] : [[zz, 'stelle', `${zz} ist nur die Zahl der Stangen. Jede Stange ist 10 wert. Zähle in Zehnern.`]],
            schritte: [['Wie viele Zehnerstangen siehst du?', zz], ['Wie viele einzelne Würfel siehst du?', e], ['Welche Zahl ist das?', n]] });
      },
      (s, r) => { // Ziffern deuten
        const zz = z(r, s === 1 ? 2 : 1, s === 1 ? 5 : 9); let e = z(r, s === 1 ? 1 : 0, 9); if (e === zz) e = (e + 3) % 10;
        const n = zz * 10 + e;
        if (s === 3) return zahl(`Wie viel ist die ${zz} in der Zahl ${n} wert?`, zz * 10, '', `Wo steht die ${zz}: bei den Zehnern oder bei den Einern?`, `Die ${zz} steht links, bei den Zehnern. ${mz(zz, 'Zehner ist', 'Zehner sind')} ${zz * 10}.`, big(`[${zz}]${e}`),
          { fallen: [[zz, 'stelle', `Die ${zz} steht bei den Zehnern. Jeder Zehner ist 10 wert.`], [n, 'ablesen', `${n} ist die ganze Zahl. Gefragt ist nur der Wert der ${zz}.`]] });
        const zehner = r() < .5;
        return zahl(`Wie viele ${zehner ? 'Zehner' : 'Einer'} hat die Zahl ${n}?`, zehner ? zz : e, '', 'Die Zehner stehen links, die Einer rechts.', `${n} hat ${zA(zz)} und ${eA(e)}.`, s === 1 ? stumm(zz, e) : big(`${n}`),
          { fallen: zehner ? [[e, 'stelle', `Die ${e} steht rechts, bei den Einern. Die Zehner stehen links.`], [zz * 10, 'begriff', `${zz * 10} ist der Wert der Zehner. Gefragt ist ihre Anzahl.`]] : [[zz, 'stelle', `Die ${zz} steht links, bei den Zehnern. Die Einer stehen rechts.`]] });
      },
      (s, r) => { // zerlegen und zusammensetzen
        const zz = z(r, 2, 9); let e = z(r, 1, 9); if (e === zz) e = e === 9 ? 1 : e + 1;
        const n = zz * 10 + e, Z = zz * 10;
        if (s === 3) return zahl(`Eine Zahl hat ${eA(e)} und ${zz} Zehner. Welche Zahl ist das?`, n, '', 'Welche Ziffer gehört nach vorn: die Zehner oder die Einer?', `Die Einer wurden zuerst genannt. Vorn stehen trotzdem die Zehner: ${zz} Zehner und ${e} Einer sind ${n}.`, big([`${e} Einer`, `${zz} Zehner`]),
          { fallen: [[e * 10 + zz, 'stelle', `Das ist der Zahlendreher. Die ${zz} Zehner stehen vorn, auch wenn sie später genannt werden.`], [zz + e, 'stelle', `Du hast ${zz} + ${e} gerechnet. ${zz} Zehner sind aber ${Z}.`]] });
        const art = s === 1 ? z(r, 0, 1) : z(r, 2, 3);
        const [q, ans, fallen] = [
          [`${n} = ${Z} + ▢`, e, [[n, 'ablesen', `${n} ist die ganze Zahl. Gesucht ist der Teil, der zu ${Z} noch fehlt.`], [zz, 'stelle', `${zz} sind die Zehner. Sie stecken schon in der ${Z}. Es fehlen die Einer.`]]],
          [`${n} = ▢ + ${e}`, Z, [[zz, 'stelle', `Die ${zz} steht für ${zz} Zehner. Wie viel sind ${zz} Zehner?`]]],
          [`${Z} + ${e} = ▢`, n, [...(zz + e <= 10 ? [[(zz + e) * 10, 'stelle', `Die ${e} steht für Einer, nicht für Zehner. Die Einer stehen hinten.`]] : []), [e * 10 + zz,'stelle', `Das ist der Zahlendreher. ${Z} sind ${zz} Zehner. Sie stehen vorn.`]]],
          [`▢ + ${e} = ${n}`, Z, [[zz, 'stelle', `Die ${zz} steht für ${zz} Zehner. Wie viel sind ${zz} Zehner?`], [n, 'ablesen', `${n} ist schon das Ergebnis. Gesucht ist der Teil mit den Zehnern.`]]]
        ][art];
        return zahl(`Welche Zahl gehört in das Kästchen? ${q}`, ans, '', art === 2 ? 'Setze die Zahl zusammen: vorn die Zehner, hinten die Einer.' : 'Zerlege die Zahl in Zehner und Einer.', `${n} sind ${zz} Zehner und ${e} Einer: ${Z} + ${e} = ${n}.`, { k: 'model', total: art === 2 ? '?' : `${n}`, parts: [art % 2 ? '?' : `${Z}`, art === 0 ? '?' : `${e}`] }, { fallen });
      }
    ]
  });

  Fertig('zahlen100.lesen', {
    merk: 'Du hörst zuerst die Einer. Du schreibst zuerst die Zehner: bei vierunddreißig erst die 3.',
    clip: [
      ['Ali hört: vierunddreißig. Er schreibt 43. Stimmt das?', big(['vierunddreißig', '43 ?'])],
      ['Hör genau hin: vier und dreißig.', big(['vier', 'und dreißig'])],
      ['Vier sind 4 Einer. Dreißig sind 3 Zehner.', stangen(3, 4)],
      ['Du sprichst die Einer zuerst. Darum schrieb Ali die 4 vorn.', big('[vier]unddreißig')],
      ['Vorn stehen aber die Zehner: 34, nicht 43.', ZE(34)],
      ['Wie schreibst du sechsundzwanzig?', big('sechsundzwanzig'), { frage: ['62', '26'], ok: 1 }],
      ['Sechs Einer, zwei Zehner: erst die 2, dann die 6.', ZE(26)]
    ],
    zeig: [
      ['Wir schreiben siebenundfünfzig als Zahl.', big('siebenundfünfzig')],
      ['Das Wort hat zwei Teile: sieben und fünfzig.', big(['sieben', 'und fünfzig'])],
      ['Fünfzig sind 5 Zehner. Die 5 kommt nach links.', tab(['Z', 'E'], ['5', '…'])],
      ['Sieben sind 7 Einer. Die 7 kommt nach rechts.', ZE(57)],
      ['Die Zahl heißt 57. Sprich sie zur Probe: siebenundfünfzig.', big('57')]
    ],
    anders: [
      ['Lege 34 mit Stangen und Würfeln: 3 Stangen und 4 Würfel.', stangen(3, 4)],
      ['Lege jetzt 43: 4 Stangen und 3 Würfel. Das ist mehr als 34.', stangen(4, 3)],
      ['Ein Dreher macht eine ganz andere Zahl. Das Wort am Ende nennt die Zehner.', big(['vierund[dreißig]', '[3]4'])]
    ],
    gen: [
      (s, r) => { // Wort als Zahl schreiben
        const art = s === 3 ? z(r, 0, 2) : 2;
        if (art === 0) { const e = z(r, 3, 9), n = 10 + e; return zahl(`Schreibe als Zahl: ${wort(n)}`, n, '', `Hör auf das Ende: ${wort(n)} oder ${wort(e * 10)}?`, `${kap(wort(n))} endet auf zehn. Das ist 1 Zehner und ${e} Einer: ${n}.`, big(wort(n)), { fallen: [[e * 10, 'begriff', `${e * 10} heißt ${wort(e * 10)}. Hier endet das Wort auf zehn. Das ist nur ein Zehner.`], [e * 10 + 1, 'stelle', `Das ist der Zahlendreher. Du hörst zuerst die ${e}, aber vorn steht der Zehner.`]] }); }
        if (art === 1) { const zz = z(r, 3, 9), n = zz * 10; return zahl(`Schreibe als Zahl: ${wort(n)}`, n, '', `Hör auf das Ende: ${wort(n)} oder ${wort(10 + zz)}?`, `${kap(wort(n))} sind ${zz} Zehner und keine Einer: ${n}.`, big(wort(n)), { fallen: [[10 + zz, 'begriff', `${10 + zz} heißt ${wort(10 + zz)}. Hier sind es ${zz} ganze Zehner.`], [zz, 'stelle', `${zz} ist nur die Ziffer für die Zehner. Es fehlt noch die Ziffer für die Einer.`]] }); }
        const zz = s === 1 ? z(r, 2, 5) : s === 2 ? z(r, 6, 9) : z(r, 2, 9); let e = z(r, 1, 9); if (e === zz) e = e === 9 ? 1 : e + 1;
        const n = zz * 10 + e, d = e * 10 + zz;
        return zahl(`Schreibe als Zahl: ${wort(n)}`, n, '', 'Du hörst zuerst die Einer. Welche Ziffer gehört trotzdem nach vorn?', `Du hörst zuerst ${eA(e)}, dann ${ZIG[zz]}. Das sind ${zz} Zehner. Die Zehner stehen vorn: ${n}.`, big(wort(n)),
          { fallen: [[d, 'stelle', `Das ist der Zahlendreher: ${d} heißt ${wort(d)}. Vorn stehen die ${zz} Zehner.`]], schritte: [[`Wie viele Zehner hat ${wort(n)}?`, zz], ['Wie viele Einer hat die Zahl?', e], ['Wie heißt die Zahl?', n]] });
      },
      (s, r) => { // Zahl sprechen
        if (s === 3 && r() < .5) { const e = z(r, 3, 9), n = 10 + e; return wahl(r, `Wie spricht man die Zahl ${n}?`, wort(n), [[wort(e * 10), 'begriff', `${kap(wort(e * 10))} ist ${e * 10}. Das sind ${e} Zehner. ${n} hat nur einen Zehner.`], [wort(e * 10 + 1), 'stelle', `Das ist ${e * 10 + 1}, der Zahlendreher von ${n}.`]], 'Die Zahl hat einen Zehner. Solche Zahlen enden auf zehn.', `${n} ist 1 Zehner und ${e} Einer. Man spricht: ${wort(n)}.`, big(`${n}`)); }
        const zz = s === 1 ? z(r, 2, 5) : s === 2 ? z(r, 6, 9) : z(r, 2, 9); let e = z(r, 1, 9); if (e === zz) e = e === 9 ? 1 : e + 1;
        const n = zz * 10 + e, d = e * 10 + zz, m = zz < 9 ? n + 10 : n - 10;
        return wahl(r, `Wie spricht man die Zahl ${n}?`, wort(n), [[wort(d), 'stelle', `Das ist ${d}, der Zahlendreher. Bei ${n} sprichst du zuerst die Einer, also die ${e}.`], [wort(m), 'ablesen', `Das ist ${m}. Wie heißen ${zz} Zehner?`]], 'Sprich zuerst die Einer, dann die Zehner.', `${n} hat ${zz} Zehner und ${eA(e)}. Du sprichst die Einer zuerst: ${wort(n)}.`, s === 1 ? stangen(zz, e) : big(`${n}`));
      },
      (s, r) => { // Stimmt das Geschriebene?
        const zz = s === 1 ? z(r, 2, 5) : s === 2 ? z(r, 6, 9) : z(r, 1, 9); let e = z(r, zz === 1 ? 3 : 1, 9); if (e === zz) e = e === 9 ? 3 : e + 1;
        const n = zz * 10 + e, d = e * 10 + zz, [wer, pron] = aus(r, KIND), falsch = r() < .6, g = falsch ? d : n, vorn = zz === 1 ? 'steht 1 Zehner' : `stehen ${zz} Zehner`;
        return wahl(r, `${wer} hört: ${wort(n)}. ${kap(pron)} schreibt ${g}. Stimmt das?`, falsch ? `Nein, richtig ist ${n}` : 'Ja, das stimmt',
          falsch ? [['Ja, das stimmt', 'stelle', `${g} heißt ${wort(g)}. Bei ${wort(n)} ${vorn} vorn.`]] : [[`Nein, richtig ist ${d}`, 'stelle', `${d} heißt ${wort(d)}. Bei ${wort(n)} ${vorn} vorn.`]],
          'Was hörst du zuerst: die Zehner oder die Einer?', `${kap(wort(n))}: Du hörst zuerst ${eA(e)}, dann ${ZIG[zz]}. Geschrieben wird ${n}.`, big([wort(n), `${g} ?`]));
      }
    ]
  });

  Fertig('zahlen100.tafel', {
    merk: 'Hundertertafel: Ein Feld nach rechts ist 1 mehr. Ein Feld nach unten ist 10 mehr.',
    clip: [
      ['Auf der Hundertertafel stehen alle Zahlen bis 100.', tafel({})],
      ['In jeder Reihe stehen 10 Zahlen.', tafel({ von: 1, bis: 30, mark: [11, 12, 13, 14, 15, 16, 17, 18, 19, 20] })],
      ['Ein Feld nach rechts ist immer 1 mehr.', tafel({ von: 21, bis: 50, mark: [34], mark2: [35] })],
      ['Ein Feld nach unten ist eine ganze Reihe weiter: 10 mehr.', tafel({ von: 21, bis: 50, mark: [34], mark2: [44] })],
      ['Welche Zahl steht genau unter der 27?', tafel({ von: 11, bis: 40, leer: true, mark: [27], frage: [37] }), { frage: ['28', '37'], ok: 1 }],
      ['Unter 27 steht 37. Das sind 10 mehr.', tafel({ von: 11, bis: 40, mark: [27], mark2: [37] })],
      ['Das ist eine Spalte. Hier bleiben die Einer gleich.', tafel({ von: 1, bis: 50, mark: [7, 17, 27, 37, 47] })]
    ],
    zeig: [
      ['Welche Zahl gehört auf das gelbe Feld?', tafel({ von: 41, bis: 70, leer: true, mark2: [55, 46], frage: [56] })],
      ['Links daneben steht 55. Ein Feld nach rechts ist 1 mehr: 56.', tafel({ von: 41, bis: 70, leer: true, mark2: [55], frage: [56] })],
      ['Prüfe von oben: Über dem Feld steht 46. Ein Feld nach unten ist 10 mehr: 56.', tafel({ von: 41, bis: 70, leer: true, mark2: [46], frage: [56] })],
      ['Beide Wege führen zur 56.', tafel({ von: 41, bis: 70, leer: true, mark: [56], mark2: [55, 46] })]
    ],
    anders: [
      ['Jede volle Reihe ist 1 Zehner. Bis zur 30 sind es 3 volle Reihen.', tafel({ von: 1, bis: 40, mark2: Array.from({ length: 30 }, (_, i) => i + 1) })],
      ['Von dort gehst du 4 Felder weiter. Das sind 4 Einer.', tafel({ von: 1, bis: 40, mark2: Array.from({ length: 30 }, (_, i) => i + 1), mark: [31, 32, 33, 34] })],
      ['3 Zehner und 4 Einer: Du stehst auf 34. So findest du jede Zahl.', ZE(34)]
    ],
    gen: [
      (s, r) => { // Zahl auf dem gelben Feld
        const n = z(r, 1, 8) * 10 + z(r, 2, 9), links = r() < .5;
        const [a, hint, why, fallen, schritte] = s === 1 ? (links
            ? [n - 1, 'In einer Reihe geht es nach rechts immer 1 weiter.', `Links steht ${n - 1}. Ein Feld nach rechts ist 1 mehr: ${n}.`, [[n + 9, 'regel', 'Nach rechts ist es nur 1 mehr. 10 mehr ist es ein Feld nach unten.']]]
            : [n + 1, 'In einer Reihe geht es nach links immer 1 zurück.', `Rechts steht ${n + 1}. Ein Feld nach links ist 1 weniger: ${n}.`, [[n + 2, 'regel', `Das gelbe Feld liegt links von ${n + 1}. Nach links wird es 1 weniger.`], [n - 9, 'regel', 'Nach links ist es nur 1 weniger. 10 weniger ist es ein Feld nach oben.']]])
          : s === 2 ? (links
            ? [n - 10, 'In einer Spalte geht es nach unten immer 10 weiter.', `Darüber steht ${n - 10}. Ein Feld nach unten ist 10 mehr: ${n}.`, [[n - 9, 'regel', 'Nach unten ist es 10 mehr, nicht 1 mehr.']]]
            : [n + 10, 'In einer Spalte geht es nach oben immer 10 zurück.', `Darunter steht ${n + 10}. Ein Feld nach oben ist 10 weniger: ${n}.`, [[n + 9, 'regel', 'Nach oben ist es 10 weniger, nicht 1 weniger.'], ...(n + 20 <= 100 ? [[n + 20, 'regel', `Das gelbe Feld liegt über ${n + 10}. Nach oben wird es weniger.`]] : [])]])
          : (links
            ? [n - 11, 'Geh in zwei Schritten: erst nach unten, dann nach rechts.', `Unter ${n - 11} steht ${n - 1}. Ein Feld weiter rechts steht ${n}.`, [[n - 1, 'schritt', 'Das ist das Feld genau darunter. Geh noch 1 Feld nach rechts.'], [n - 10, 'schritt', 'Das ist das Feld rechts daneben. Geh noch 1 Feld nach unten.']], [[`Welche Zahl steht genau unter ${n - 11}?`, n - 1], ['Welche Zahl steht ein Feld weiter rechts?', n]]]
            : [n - 9, 'Geh in zwei Schritten: erst nach unten, dann nach links.', `Unter ${n - 9} steht ${n + 1}. Ein Feld weiter links steht ${n}.`, [[n + 1, 'schritt', 'Das ist das Feld genau darunter. Geh noch 1 Feld nach links.'], [n - 10, 'schritt', 'Das ist das Feld links daneben. Geh noch 1 Feld nach unten.']], [[`Welche Zahl steht genau unter ${n - 9}?`, n + 1], ['Welche Zahl steht ein Feld weiter links?', n]]]);
        return zahl('Welche Zahl gehört auf das gelbe Feld?', n, '', hint, why, tafel({ ...drei(n), leer: true, mark2: [a], frage: [n] }), { fallen, ...(schritte ? { schritte } : {}) });
      },
      (s, r) => { // Wege auf der Tafel
        const a = z(r, 3, 6) * 10 + z(r, 3, 7), R = { rechts: 1, links: -1, unten: 10, oben: -10 }, H = 'Wird die Zahl größer oder kleiner? Um 1 oder um 10?', feld = k => k === 1 ? '1 Feld' : `${k} Felder`;
        if (s === 3) {
          const v = aus(r, ['unten', 'oben']), h = aus(r, ['rechts', 'links']), kv = z(r, 1, 2), kh = z(r, 1, 2), mitte = a + kv * R[v], n = mitte + kh * R[h];
          return zahl(`Du stehst auf ${a}. Gehe ${feld(kv)} nach ${v} und ${feld(kh)} nach ${h}. Wo landest du?`, n, '', 'Geh die beiden Wege nacheinander. Nach oben und unten sind es Zehner.', `Nach ${v}: ${a} ${R[v] > 0 ? '+' : '−'} ${kv * 10} = ${mitte}. Nach ${h}: ${mitte} ${R[h] > 0 ? '+' : '−'} ${kh} = ${n}.`, tafel({ leer: true, mark: [a] }),
            { fallen: [[a + kv * R[v] / 10 + kh * R[h] * 10, 'regel', 'Du hast 1 und 10 vertauscht. Oben und unten sind Zehner, zur Seite sind Einer.'], [mitte, 'schritt', `Das ist die Zahl nach dem ersten Weg. Geh noch ${feld(kh)} nach ${h}.`]], schritte: [[`Gehe zuerst nach ${v}. Auf welcher Zahl bist du dann?`, mitte], [`Gehe jetzt nach ${h}. Wo landest du?`, n]] });
        }
        const wo = aus(r, Object.keys(R)), d = R[wo], quer = Math.abs(d) === 1, k = s === 1 ? 1 : quer ? 2 : z(r, 2, 3), n = a + k * d, mehr = d > 0 ? 'mehr' : 'weniger';
        return zahl(`Du stehst auf ${a}. Gehe ${feld(k)} nach ${wo}. Auf welcher Zahl landest du?`, n, '', H, `Nach ${wo} ist jedes Feld ${Math.abs(d)} ${mehr}. ${a} ${d > 0 ? '+' : '−'} ${k * Math.abs(d)} = ${n}.`, tafel(s === 1 ? { ...drei(a), leer: true, mark: [a] } : { leer: true, mark: [a] }),
          { fallen: [[a + k * (quer ? d * 10 : d / 10), 'regel', quer ? `Zur Seite ist jedes Feld nur 1 ${mehr}. 10 sind es nach oben und unten.` : `Nach ${wo} ist jedes Feld 10 ${mehr}, nicht 1.`], [a - k * d, 'ablesen', `Das ist die andere Richtung. Nach ${wo} wird die Zahl ${d > 0 ? 'größer' : 'kleiner'}.`]],
            ...(k > 1 ? { schritte: Array.from({ length: k }, (_, i) => [i ? `Und nach ${i + 1} Feldern?` : 'Auf welcher Zahl bist du nach einem Feld?', a + (i + 1) * d]) } : {}) });
      },
      (s, r) => { // Reihe und Spalte
        const zz = z(r, 1, 8), e = z(r, 1, 9), a = zz * 10 + e;
        if (s === 3) { const ende = (zz + 1) * 10; return wahl(r, `Welche Zahl steht in derselben Reihe wie ${a}?`, `${ende}`, [[`${zz * 10}`, 'regel', `${zz * 10} steht am Ende der Reihe davor. Die Reihe von ${a} geht nach rechts weiter.`], [`${a + 10}`, 'begriff', `${a + 10} steht unter ${a}. Das ist dieselbe Spalte, nicht dieselbe Reihe.`]], 'Eine Reihe geht von links nach rechts. Mit welcher Zahl endet sie?', `Die Reihe von ${a} beginnt mit ${zz * 10 + 1} und endet mit ${ende}.`, tafel({ ...drei(a), leer: true, mark: [a] })); }
        let z2 = z(r, 0, 9); if (z2 === zz) z2 = (zz + 2) % 10; let e2 = z(r, 1, 9); if (e2 === e) e2 = e === 9 ? 1 : e + 1;
        const b = z2 * 10 + e, c = zz * 10 + e2, d = e * 10 + zz;
        return wahl(r, `Welche Zahl steht in derselben Spalte wie ${a}?`, `${b}`, [[`${c}`, 'begriff', `${c} steht in derselben Reihe wie ${a}. In einer Spalte sind die Einer gleich.`], zz !== e ? [`${d}`, 'stelle', `${d} ist der Zahlendreher von ${a}. In einer Spalte sind die Einer gleich.`] : [`${a + 11}`, 'ablesen', `${a + 11} liegt schräg darunter. In einer Spalte sind die Einer gleich.`]], 'Eine Spalte geht von oben nach unten. Was bleibt dort gleich?', `In einer Spalte geht es immer 10 weiter. Die Einer bleiben gleich: Auch ${b} hat ${eA(e)}.`, tafel(s === 1 ? { mark: [a] } : { leer: true, mark: [a] }));
      }
    ]
  });

  Fertig('zahlen100.strahl', {
    merk: 'Am Zahlenstrahl suchst du erst die Zehnerzahl. Dann zählst du die kleinen Striche weiter.',
    clip: [
      ['Du kennst den Zahlenstrahl bis 20. Jetzt geht er bis 100.', strahl(0, 100)],
      ['Die langen Striche sind die Zehnerzahlen: 10, 20, 30.', strahl(0, 100, [[10, ''], [20, ''], [30, '']])],
      ['Schau genauer hin. Hier ist jeder kleine Strich 1 mehr.', strahl(30, 40)],
      ['Wo liegt 34? Suche zuerst die 30.', strahl(30, 40, [[30, '']])],
      ['Gehe dann 4 Striche weiter. 30 und 4 sind 34.', strahl(30, 40, [[34, '34']])],
      ['Welche Zahl gehört zum Fragezeichen?', strahl(50, 60, [[57, '?']]), { frage: ['57', '75'], ok: 0 }],
      ['Nach der 50 sind es 7 Striche. Das ist 57.', strahl(50, 60, [[57, '57']])]
    ],
    zeig: [
      ['Welche Zahl gehört zum Fragezeichen?', strahl(60, 70, [[68, '?']])],
      ['Links vom Fragezeichen steht die Zehnerzahl 60. Von dort zählst du.', strahl(60, 70, [[60, ''], [68, '?']])],
      ['Zähle die kleinen Striche: 61, 62, 63 … bis 68. Das sind 8 Striche.', strahl(60, 70, [[68, '?']])],
      ['Zum Fragezeichen gehört die 68. Probe: Bis zur 70 fehlen noch 2 Striche.', strahl(60, 70, [[68, '68']])]
    ],
    anders: [
      ['Schneide die Hundertertafel in Reihen.', tafel({ von: 1, bis: 30 })],
      ['Lege die Reihen hintereinander. Nach 10 kommt 11, nach 20 kommt 21.', strahl(0, 20, [[10, ''], [20, '']])],
      ['So entsteht der Zahlenstrahl. Jede Reihe endet an einem langen Strich.', strahl(0, 100)]
    ],
    gen: [
      (s, r) => { // Marke ablesen
        if (s === 3) { const n = z(r, 0, 9) * 10 + 5; return zahl('Welche Zahl gehört zum Fragezeichen?', n, '', 'Das Fragezeichen steht über einem kleinen Strich. Wo liegt dieser Strich?', `Der kleine Strich liegt genau in der Mitte zwischen ${n - 5} und ${n + 5}. Das ist ${n}.`, strahl(0, 100, [[n, '?']]), { fallen: [[n - 4, 'ablesen', `Der kleine Strich ist nicht 1 weiter. Er liegt in der Mitte zwischen ${n - 5} und ${n + 5}.`], [n + 5, 'ablesen', `${n + 5} steht am langen Strich rechts daneben. Das Fragezeichen steht davor.`]] }); }
        const lang = s === 2, a = z(r, 1, lang ? 7 : 8) * 10; let n = a + z(r, 1, lang ? 19 : 9); if (n % 10 === 0) n += z(r, 1, 9);
        const u = Math.floor(n / 10) * 10, e = n - u, d = e * 10 + u / 10;
        return zahl('Welche Zahl gehört zum Fragezeichen?', n, '', 'Suche die Zehnerzahl links vom Fragezeichen. Zähle von dort die kleinen Striche.', `Links vom Fragezeichen steht ${u}. Von dort ${e === 1 ? 'ist es 1 Strich' : `sind es ${e} Striche`}: ${n}.`, strahl(a, a + (lang ? 20 : 10), [[n, '?']]),
          { fallen: [[n + 1, 'ablesen', `Der Strich bei ${u} zählt nicht mit. Zähle erst ab dem nächsten Strich.`], ...(d !== n ? [[d, 'stelle', 'Das ist der Zahlendreher. Die Zehner stehen vorn. Zähle vom Zehner aus die Striche weiter.']] : []), [u + 10 - e, 'ablesen', `Du hast von rechts gezählt. Zähle von ${u} aus nach rechts.`]],
            schritte: [['Welche Zehnerzahl steht links vom Fragezeichen?', u], ['Wie viele kleine Striche sind es von dort bis zum Fragezeichen?', e], ['Welche Zahl gehört zum Fragezeichen?', n]] });
      },
      (s, r) => { // Punkt schieben
        if (s === 1) { const a = z(r, 1, 8) * 10, e = z(r, 1, 9); return T('line', `Schiebe den Punkt auf ${a + e}.`, `Suche zuerst die ${a}. Von dort geht es Strich für Strich weiter.`, `Von ${a} aus ${e === 1 ? 'ist es 1 Schritt' : `sind es ${e} Schritte`} bis ${a + e}.`, { min: a, max: a + 10, steps: 10, answer: e }); }
        if (s === 2) { const k = z(r, 1, 10); return T('line', `Schiebe den Punkt auf ${k * 10}.`, 'Jeder Strich ist ein Zehner: 10, 20, 30 …', `Von 0 aus ${k === 1 ? 'ist es 1 Zehner-Schritt' : `sind es ${k} Zehner-Schritte`} bis ${k * 10}.`, { min: 0, max: 100, steps: 10, answer: k }); }
        const k = z(r, 1, 9);
        return T('line', `Schiebe den Punkt auf die Zehnerzahl zwischen ${k * 10 - 10} und ${k * 10 + 10}.`, 'Zähle in Zehnern. Welche Zahl liegt dazwischen?', `${k * 10 - 10}, ${k * 10}, ${k * 10 + 10}: Dazwischen liegt ${k * 10}.`, { min: 0, max: 100, steps: 10, answer: k });
      },
      (s, r) => { // ungefähre Lage
        const zz = z(r, 1, 8), e = aus(r, [[1, 9], [2, 8], [3, 7]][s - 1]), n = zz * 10 + e, a = zz * 10, sp = a + 10 - e, d = e * 10 + zz, nah = e < 5 ? a : a + 10, fern = e < 5 ? a + 10 : a;
        const w = d !== n && Math.abs(d - n) > 10 ? d : n > 50 ? n - 30 : n + 30, wa = Math.floor(w / 10) * 10;
        return wahl(r, 'Welche Zahl kann zum Fragezeichen gehören?', `${n}`, [[`${sp}`, 'ablesen', `${sp} läge nah bei ${fern}. Das Fragezeichen steht aber nah bei ${nah}.`], [`${w}`, w === d ? 'stelle' : 'ablesen', `${w} liegt zwischen ${wa} und ${wa + 10}. Das Fragezeichen steht aber zwischen ${a} und ${a + 10}.`]],
          'Zwischen welchen Zehnerzahlen steht das Fragezeichen? Welche davon ist näher?', `Das Fragezeichen steht zwischen ${a} und ${a + 10}, näher an ${nah}. Dazu passt ${n}.`, strahl(0, 100, [[n, '?']]));
      }
    ]
  });

  Fertig('zahlen100.vergleich', {
    merk: 'Vergleiche zuerst die Zehner. Sind sie gleich, entscheiden die Einer.',
    clip: [
      ['Mia hat 38 Karten. Noah hat 52. Wer hat mehr?', tab(['Mia', 'Noah'], ['38', '52'])],
      ['Mia legt 3 Zehner und 8 Einer.', stangen(3, 8)],
      ['Noah legt 5 Zehner und 2 Einer.', stangen(5, 2)],
      ['Schau zuerst auf die Zehner. 5 Zehner sind mehr als 3.', tab(['', 'Z', 'E'], ['38', '3', '8'], ['52', '5', '2'])],
      ['Mias 8 Einer helfen nicht. Das ist weniger als 1 Zehner.', stumm(1, 8)],
      ['Noah hat mehr. Du schreibst 38 < 52.', big('38 < 52')],
      ['Was ist größer: 47 oder 43?', tab(['', 'Z', 'E'], ['47', '4', '7'], ['43', '4', '3']), { frage: ['47', '43'], ok: 0 }],
      ['Die Zehner sind gleich. Dann entscheiden die Einer.', big('47 > 43')]
    ],
    zeig: [
      ['Wir ordnen 64, 46 und 61. Die kleinste Zahl kommt zuerst.', reihe(64, 46, 61)],
      ['Schau auf die Zehner. 46 hat nur 4 Zehner. Sie ist die kleinste.', tab(['', 'Z', 'E'], ['64', '6', '4'], ['46', '4', '6'], ['61', '6', '1'])],
      ['64 und 61 haben beide 6 Zehner. Jetzt entscheiden die Einer.', big(['6[4]', '6[1]'])],
      ['1 Einer ist weniger als 4 Einer. Also kommt 61 vor 64.', big('61 < 64')],
      ['Fertig geordnet: 46, 61, 64.', reihe(46, 61, 64)]
    ],
    anders: [
      ['Am Zahlenstrahl werden die Zahlen nach rechts immer größer.', strahl(0, 100)],
      ['38 liegt kurz vor der 40. 52 liegt kurz hinter der 50.', strahl(0, 100, [[38, '38'], [52, '52']])],
      ['52 liegt weiter rechts. Also ist 52 größer als 38.', big('38 < 52')]
    ],
    gen: [
      (s, r) => { // größer oder kleiner
        const H = 'Vergleiche zuerst die Zehner. Sind sie gleich, zählen die Einer.';
        if (s === 3) {
          const a = z(r, 2, 7), b = z(r, a + 1, 9), c = z(r, 0, b - 1), x = a * 10 + b, y = b * 10 + a, w = a * 10 + c;
          return wahl(r, 'Welche Zahl ist die kleinste?', `${w}`, [[`${x}`, 'stelle', `${x} hat ${a} Zehner. Eine andere Zahl hat auch ${a} Zehner. Vergleiche dann die Einer.`], [`${y}`, 'stelle', `${y} hat ${b} Zehner. Das ist hier die größte Zahl.`]], H, `${w} und ${x} haben die wenigsten Zehner. ${w} hat dazu weniger Einer. Also ist ${w} die kleinste.`, reihe(...mische(r, [x, y, w])));
        }
        if (s === 1) {
          const z1 = z(r, 1, 7), z2 = z(r, z1 + 1, 9), e2 = z(r, 0, 7), e1 = z(r, e2 + 1, 9), a = z1 * 10 + e1, b = z2 * 10 + e2;
          return wahl(r, 'Welche Zahl ist größer?', `${b}`, [[`${a}`, 'stelle', `${e1 === 1 ? 'Die Einer' : `Die ${e1} Einer`} täuschen. Zuerst zählen die Zehner: ${z2} Zehner sind mehr als ${z1}.`]], H, `${b} hat ${z2} Zehner, ${a} hat nur ${einen(z1)}. Also ist ${b} größer.`, tab(['', 'Z', 'E'], ...mische(r, [[`${a}`, `${z1}`, `${e1}`], [`${b}`, `${z2}`, `${e2}`]])));
        }
        if (r() < .5) {
          const zz = z(r, 1, 9), e1 = z(r, 0, 8), e2 = z(r, e1 + 1, 9), a = zz * 10 + e1, b = zz * 10 + e2;
          return wahl(r, 'Welche Zahl ist größer?', `${b}`, [[`${a}`, 'stelle', `Beide haben ${zA(zz)}. Dann entscheiden die Einer: ${e2} ist mehr als ${e1}.`]], H, `Beide Zahlen haben ${zA(zz)}. ${b} hat mehr Einer. Also ist ${b} größer.`, reihe(...mische(r, [a, b])));
        }
        const p = z(r, 1, 8), q = z(r, p + 1, 9), a = p * 10 + q, b = q * 10 + p;
        return wahl(r, 'Welche Zahl ist größer?', `${b}`, [[`${a}`, 'stelle', 'Die Ziffern sind gleich, aber vertauscht. Welche Zahl hat mehr Zehner?']], H, `${b} hat ${q} Zehner, ${a} hat nur ${einen(p)}. Also ist ${b} größer.`, reihe(...mische(r, [a, b])));
      },
      (s, r) => { // Zeichen
        let a, b, la;
        if (s === 1) { a = z(r, 11, 99); b = z(r, 11, 99); if (Math.floor(a / 10) === Math.floor(b / 10)) b = b > 50 ? b - 20 : b + 20; la = `${a}`; }
        else if (s === 2) { if (r() < .5) { const zz = z(r, 1, 9), e = mische(r, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]); a = zz * 10 + e[0]; b = zz * 10 + e[1]; } else { const p = z(r, 1, 8), q = z(r, p + 1, 9); [a, b] = mische(r, [p * 10 + q, q * 10 + p]); } la = `${a}`; }
        else { const zz = z(r, 2, 9), e = z(r, 1, 9); a = zz * 10 + e; la = `${zz * 10} + ${e}`; b = aus(r, [a, a, zz === e ? (zz === 9 ? a - 10 : a + 10) : e * 10 + zz, a + aus(r, [-1, 1]), zz * 10]); }
        const zeichen = a < b ? '<' : a > b ? '>' : '=', links = s === 3 ? `${la} ist ${a}. ` : '';
        const falsch = zeichen === '=' ? [[`${la} < ${b}`, 'rechnen', `Rechne ${la} aus. Vergleiche das Ergebnis dann mit ${b}.`], [`${la} > ${b}`, 'rechnen', `Rechne ${la} aus. Vergleiche das Ergebnis dann mit ${b}.`]]
          : [[`${la} ${zeichen === '<' ? '>' : '<'} ${b}`, 'begriff', 'Das Zeichen ist verdreht. Die Spitze zeigt immer zur kleineren Zahl.'], [`${la} = ${b}`, 'ablesen', `${links}${a} und ${b} sind verschiedene Zahlen. Gleich sind sie nicht.`]];
        return wahl(r, 'Welcher Vergleich stimmt?', `${la} ${zeichen} ${b}`, falsch, 'Welche Seite ist größer? Die offene Seite vom Zeichen zeigt zu ihr.', `${links}${zeichen === '=' ? `${a} und ${b} sind gleich.` : `${a} ist ${a < b ? 'kleiner' : 'größer'} als ${b}.`} Du schreibst ${la} ${zeichen} ${b}.`, big(`${la} ▢ ${b}`));
      },
      (s, r) => { // ordnen
        const da = new Set();
        if (s >= 2) { const p = z(r, 1, 8), q = z(r, p + 1, 9); da.add(p * 10 + q); da.add(q * 10 + p); }
        if (s === 3) { const v = [...da][0]; da.add(v % 10 < 9 ? v + 1 : v - 2); }
        while (da.size < (s === 1 ? 3 : 4)) da.add(z(r, 11, 99));
        const auf = [...da].sort((x, y) => x - y), items = (s === 3 ? [...auf].reverse() : auf).map(String);
        return T('folge', s === 3 ? 'Ordne die Zahlen. Tippe zuerst die größte an.' : 'Ordne die Zahlen. Tippe zuerst die kleinste an.', 'Schau zuerst auf die Zehner. Bei gleichen Zehnern entscheiden die Einer.', `Richtig ist: ${items.join(', ')}. Erst zählen die Zehner, dann die Einer.`, { items });
      },
      (s, r) => { // Wer hat mehr?
        const n = s === 1 ? 2 : 3, kinder = mische(r, KIND).slice(0, n).map(k => k[0]), ding = aus(r, ['Karten', 'Sticker', 'Murmeln', 'Punkte']), wenig = s === 3;
        const zs = mische(r, [2, 3, 4, 5, 6, 7, 8, 9]).slice(0, n).sort((x, y) => wenig ? x - y : y - x); // zs[0] gehört zur gesuchten Zahl
        const w = zs.map((zz, i) => zz * 10 + (i === 0 ? (wenig ? z(r, 6, 9) : z(r, 0, 4)) : (wenig ? z(r, 0, 4) : z(r, 5, 9)))), reihenfolge = mische(r, kinder.map((k, i) => [k, w[i], zs[i]])), ziel = kinder[0];
        return wahl(r, `${reihenfolge.map(([k, v], i) => `${k} hat ${v}${i ? '' : ` ${ding}`}`).join(n === 2 ? '. ' : ', ')}. Wer hat ${n === 2 ? 'mehr' : wenig ? 'die wenigsten' : 'die meisten'}?`, ziel,
          kinder.slice(1).map((k, i) => [k, 'stelle', wenig ? `${k} hat ${w[i + 1]}. Das sind ${zs[i + 1]} Zehner. Wer hat die wenigsten Zehner?` : `${k} hat ${w[i + 1]}. Das sind nur ${zs[i + 1]} Zehner. Wer hat ${n === 2 ? 'mehr' : 'die meisten'} Zehner?`]),
          'Schau bei jeder Zahl zuerst auf die Zehner.', `${ziel} hat ${w[0]}. Das sind ${zs[0]} Zehner, ${wenig ? 'weniger' : 'mehr'} als bei ${n === 2 ? kinder[1] : 'den anderen'}. Die Einer entscheiden hier nicht.`, tab(['Kind', ding], ...reihenfolge.map(([k, v]) => [k, `${v}`])));
      }
    ]
  });

  Fertig('zahlen100.nachbarn', {
    merk: 'Vorgänger: 1 weniger. Nachfolger: 1 mehr. Nachbarzehner: die Zehnerzahl davor und danach.',
    clip: [
      ['Emil sitzt im Kino auf Platz 47. Wer sitzt daneben?', strahl(40, 50, [[47, '47']])],
      ['Links ist Platz 46, 1 weniger. Das ist der Vorgänger.', strahl(40, 50, [[46, '46'], [47, '47']])],
      ['Rechts ist Platz 48, 1 mehr. Das ist der Nachfolger.', strahl(40, 50, [[47, '47'], [48, '48']])],
      ['Die nächsten Zehnerzahlen heißen Nachbarzehner.', strahl(40, 50, [[40, ''], [47, '47'], [50, '']])],
      ['Bei 47 sind das 40 und 50.', big('40 < 47 < 50')],
      ['Was ist der Nachfolger von 69?', strahl(60, 70, [[69, '69']]), { frage: ['70', '68'], ok: 0 }],
      ['Nach 69 kommt 70. Dort beginnt ein neuer Zehner.', strahl(60, 70, [[69, '69'], [70, '70']])]
    ],
    zeig: [
      ['Wir suchen alle Nachbarn von 53.', strahl(50, 60, [[53, '53']])],
      ['1 weniger ist 52. Das ist der Vorgänger.', reihe(52, 53, '…')],
      ['1 mehr ist 54. Das ist der Nachfolger.', reihe(52, 53, 54)],
      ['Jetzt die Nachbarzehner: Vor 53 liegt 50. Nach 53 kommt 60.', strahl(50, 60, [[50, ''], [53, '53'], [60, '']])]
    ],
    anders: [
      ['Suche 53 auf der Hundertertafel.', tafel({ von: 41, bis: 60, mark: [53] })],
      ['Links steht der Vorgänger 52. Rechts steht der Nachfolger 54.', tafel({ von: 41, bis: 60, mark: [53], mark2: [52, 54] })],
      ['Am Ende der Reihe steht 60. Am Ende der Reihe darüber steht 50. Das sind die Nachbarzehner.', tafel({ von: 41, bis: 60, mark: [53], mark2: [50, 60] })]
    ],
    gen: [
      (s, r) => { // Vorgänger und Nachfolger
        const vor = r() < .5, wort_ = vor ? 'Vorgänger' : 'Nachfolger', gegen = vor ? 'Nachfolger' : 'Vorgänger';
        if (s === 3) {
          const n = z(r, 12, 98), ans = vor ? n + 1 : n - 1;
          return zahl(`Der ${wort_} einer Zahl ist ${n}. Wie heißt die Zahl?`, ans, '', `Der ${wort_} ist 1 ${vor ? 'weniger' : 'mehr'} als die Zahl. Ist die Zahl also größer oder kleiner als ${n}?`, `${n} ist der ${wort_} von ${ans}, denn ${ans} ${vor ? '−' : '+'} 1 = ${n}.`, reihe(...(vor ? [n, '?'] : ['?', n])),
            { fallen: [[vor ? n - 1 : n + 1, 'begriff', `Das ist der ${wort_} von ${n}. Hier ist aber ${n} selbst schon der ${wort_}.`]] });
        }
        if (s === 2) {
          const n = vor ? z(r, 2, 9) * 10 : z(r, 1, 8) * 10 + 9, ans = vor ? n - 1 : n + 1, lo = vor ? n - 10 : n - 9;
          return zahl(`Welche Zahl ist der ${wort_} von ${n}?`, ans, '', vor ? 'Vor dieser Zahl endet ein Zehner. Zähle 1 zurück.' : 'Nach dieser Zahl beginnt ein neuer Zehner. Zähle 1 weiter.', vor ? `Vor ${n} kommt ${ans}. Dort endet der Zehner davor.` : `Nach ${n} kommt ${ans}. Dort beginnt ein neuer Zehner.`, strahl(lo, lo + 20, [[n, `${n}`]]),
            { fallen: vor ? [[n - 10, 'stelle', 'Das sind 10 weniger. Der Vorgänger ist nur 1 weniger.'], [n + 1, 'begriff', 'Das ist der Nachfolger. Der Vorgänger steht davor: 1 weniger.'], [n + 9, 'stelle', `${n + 9} ist größer als ${n}. Der Vorgänger ist 1 weniger als ${n}.`]] : [[n + 10, 'stelle', 'Du hast einen ganzen Zehner dazugezählt. Der Nachfolger ist nur 1 mehr.'], [n - 1, 'begriff', 'Das ist der Vorgänger. Der Nachfolger kommt danach: 1 mehr.']] });
        }
        const zz = z(r, 1, 9), n = zz * 10 + z(r, 2, 8), ans = vor ? n - 1 : n + 1;
        return zahl(`Welche Zahl ist der ${wort_} von ${n}?`, ans, '', vor ? 'Der Vorgänger steht direkt vor der Zahl.' : 'Der Nachfolger steht direkt nach der Zahl.', `Der ${wort_} ist 1 ${vor ? 'weniger' : 'mehr'}: ${n} ${vor ? '−' : '+'} 1 = ${ans}.`, strahl(zz * 10, zz * 10 + 10, [[n, `${n}`]]),
          { fallen: [[vor ? n + 1 : n - 1, 'begriff', `Das ist der ${gegen}. Der ${wort_} ist 1 ${vor ? 'weniger' : 'mehr'}.`], ...(vor || n + 10 <= 100 ? [[vor ? n - 10 : n + 10, 'stelle', `Du hast einen ganzen Zehner ${vor ? 'abgezogen' : 'dazugezählt'}. Nachbarzahlen sind nur 1 entfernt.`]] : [])] });
      },
      (s, r) => { // Nachbarzehner
        const vor = r() < .5, wo = vor ? 'davor' : 'danach';
        if (s === 2) {
          const zz = z(r, 1, 8), e = z(r, 1, 9), n = zz * 10 + e, a = zz * 10;
          return wahl(r, `Zwischen welchen Zehnerzahlen liegt ${n}?`, `${a} und ${a + 10}`, [[`${n - 1} und ${n + 1}`, 'begriff', 'Das sind Vorgänger und Nachfolger. Nachbarzehner enden immer auf 0.'], [e < 5 ? `${a - 10} und ${a}` : `${a + 10} und ${a + 20}`, 'ablesen', `${n} hat ${zA(zz)}. Suche die Zehnerzahl direkt davor und die direkt danach.`]], 'Nachbarzehner sind die Zehnerzahlen direkt davor und danach.', `${n} hat ${zA(zz)} und ${eA(e)}. Davor liegt ${a}, danach kommt ${a + 10}.`, big(`▢ < ${n} < ▢`));
        }
        if (s === 3 && r() < .5) {
          const n = z(r, 2, 8) * 10, ans = vor ? n - 10 : n + 10;
          return zahl(`${n} ist selbst eine Zehnerzahl. Welche Zehnerzahl kommt direkt ${wo}?`, ans, '', 'Zähle in Zehnern: 10, 20, 30 …', `In Zehnern gezählt: ${n - 10}, ${n}, ${n + 10}. Direkt ${wo} steht ${ans}.`, reihe(...(vor ? ['?', n] : [n, '?'])),
            { fallen: [[n, 'begriff', `${n} ist die Zahl selbst. Gesucht ist die Zehnerzahl ${wo}.`], [vor ? n - 1 : n + 1, 'begriff', `Das ist der ${vor ? 'Vorgänger' : 'Nachfolger'}. Gesucht ist eine Zehnerzahl. Sie endet auf 0.`]] });
        }
        const zz = z(r, 1, 8), e = s === 3 ? aus(r, [1, 9]) : z(r, 2, 8), n = zz * 10 + e, a = zz * 10, ans = vor ? a : a + 10;
        return zahl(`Welche Zehnerzahl liegt direkt ${vor ? 'vor' : 'nach'} ${n}?`, ans, '', 'Eine Zehnerzahl endet auf 0. Welche liegt am nächsten in dieser Richtung?', `${n} liegt zwischen ${a} und ${a + 10}. Direkt ${wo} liegt ${ans}.`, s === 1 ? strahl(a, a + 10, [[n, `${n}`]]) : big(`${n}`),
          { fallen: [[vor ? a + 10 : a, 'begriff', `${vor ? a + 10 : a} kommt ${vor ? 'nach' : 'vor'} ${n}. Gefragt ist die Zehnerzahl ${wo}.`], [vor ? n - 1 : n + 1, 'begriff', `${vor ? n - 1 : n + 1} ist der ${vor ? 'Vorgänger' : 'Nachfolger'}. Eine Zehnerzahl endet auf 0.`], [vor ? a - 10 : a + 20, 'ablesen', `Das ist ein Zehner zu weit. Gesucht ist die nächste Zehnerzahl ${wo}.`]] });
      },
      (s, r) => { // Tabelle mit Nachbarn
        const mitte = () => z(r, 1, 8) * 10 + z(r, 2, 8), rand = () => z(r, 2, 9) * 10 - z(r, 0, 1);
        if (s === 3) { const a = mitte(); let b = mitte(); if (b === a) b = a > 50 ? a - 20 : a + 20; const u = n => Math.floor(n / 10) * 10;
          return T('tabelle', 'Trage die Nachbarzehner ein.', 'Nachbarzehner enden auf 0. Einer liegt vor der Zahl, einer danach.', `${a} liegt zwischen ${u(a)} und ${u(a) + 10}. ${b} liegt zwischen ${u(b)} und ${u(b) + 10}.`, { rows: [['Zehner davor', 'Zahl', 'Zehner danach'], ...[a, b].map(n => [`?${u(n)}`, `${n}`, `?${u(n) + 10}`])] }); }
        const ns = s === 1 ? [mitte()] : [mitte(), rand()];
        return T('tabelle', 'Trage Vorgänger und Nachfolger ein.', 'Der Vorgänger ist 1 weniger. Der Nachfolger ist 1 mehr.', ns.map(n => `${n - 1}, ${n}, ${n + 1}`).join(' und ') + '. Die Nachbarn sind immer nur 1 entfernt.', { rows: [['Vorgänger', 'Zahl', 'Nachfolger'], ...ns.map(n => [`?${n - 1}`, `${n}`, `?${n + 1}`])] });
      }
    ]
  });

  Fertig('zahlen100.folgen', {
    merk: 'Suche die Regel: Wie weit ist es von einer Zahl zur nächsten? Dann geh genauso weiter.',
    clip: [
      ['Sara hüpft über Steine: 2, 4, 6, 8.', reihe(2, 4, 6, 8)],
      ['Von Stein zu Stein sind es immer 2 mehr.', { k: 'sprung', von: 2, spruenge: [2, 2, 2] }],
      ['Das ist die Regel der Folge: immer plus 2.', big('immer + 2')],
      ['Nach der 8 kommt also die 10.', { k: 'sprung', von: 2, spruenge: [2, 2, 2, 2] }],
      ['Wie geht diese Folge weiter: 15, 20, 25?', reihe(15, 20, 25, '?'), { frage: ['26', '30'], ok: 1 }],
      ['Es sind immer 5 mehr. Nach 25 kommt 30.', { k: 'sprung', von: 15, spruenge: [5, 5, 5] }],
      ['Folgen können auch kleiner werden: 50, 40, 30.', big(['50   40   30', 'immer − 10'])]
    ],
    zeig: [
      ['Wie geht die Folge weiter?', reihe(31, 34, 37, '?')],
      ['Suche den Abstand: Von 31 bis 34 sind es 3.', { k: 'sprung', von: 31, spruenge: [3] }],
      ['Prüfe beim nächsten Paar: Von 34 bis 37 sind es wieder 3.', { k: 'sprung', von: 31, spruenge: [3, 3] }],
      ['Die Regel heißt: immer plus 3. Also rechnest du 37 + 3 = 40.', { k: 'sprung', von: 31, spruenge: [3, 3, 3] }]
    ],
    anders: [
      ['Färbe die Folge 4, 14, 24, 34 auf der Hundertertafel.', tafel({ von: 1, bis: 50, mark: [4, 14, 24, 34] })],
      ['Die Felder liegen genau untereinander. Nach unten heißt: 10 mehr.', tafel({ von: 1, bis: 50, mark: [4, 14, 24, 34], frage: [44] })],
      ['Das nächste Feld darunter ist 44. Die Regel siehst du hier als Muster.', tafel({ von: 1, bis: 50, mark: [4, 14, 24, 34, 44] })]
    ],
    gen: [
      (s, r) => { // fortsetzen
        const ab = s > 1 && r() < .4, d = aus(r, [[2, 5, 10], ab ? [2, 5, 10] : [2, 3, 5, 10], [3, 4, 6]][s - 1]);
        const a = s === 1 ? d * z(r, 1, 4) : ab ? (s === 2 ? d * z(r, 6, 10) : z(r, 40, 90)) : z(r, ...(s === 2 ? [1, 50] : [15, 70]));
        const f = [0, 1, 2, 3].map(i => a + (ab ? -1 : 1) * i * d), ans = f[3], v = ab ? '−' : '+';
        return zahl('Wie geht die Folge weiter?', ans, '', 'Wie weit ist es von einer Zahl zur nächsten?', `Es geht immer ${d} ${ab ? 'zurück' : 'weiter'}: ${f[2]} ${v} ${d} = ${ans}.`, reihe(f[0], f[1], f[2], '?'),
          { fallen: ab ? [[f[2] + d, 'regel', `Die Folge wird kleiner. Es geht immer ${d} zurück.`], [f[2] - 1, 'regel', `Du hast 1 zurückgezählt. Die Regel ist aber immer − ${d}.`]] : [[f[2] + 1, 'regel', `Du hast 1 weitergezählt. Die Regel ist aber immer + ${d}.`]],
            schritte: [[`Wie weit ist es von ${f[0]} bis ${f[1]}?`, d], ['Welche Zahl kommt also als nächste?', ans]] });
      },
      (s, r) => { // Lücke füllen
        const ab = s === 3 && r() < .5, d = aus(r, s === 1 ? [2, 5, 10] : [2, 3, 4, 5, 10]), a = ab ? z(r, 50, 95) : z(r, s === 1 ? 1 : 5, 60), f = [0, 1, 2, 3].map(i => a + (ab ? -1 : 1) * i * d), i = [2, 1, 0][s - 1], v = ab ? '−' : '+';
        const [x, y] = i === 2 ? [f[0], f[1]] : i === 1 ? [f[2], f[3]] : [f[1], f[2]];
        return zahl('Welche Zahl fehlt in der Folge?', f[i], '', 'Finde die Regel bei zwei Nachbarn ohne Lücke.', `Von ${x} bis ${y} sind es ${d}. Die Regel ist immer ${v} ${d}. In die Lücke gehört ${f[i]}.`, reihe(...f.map((w, k) => k === i ? '?' : w)),
          { fallen: i ? [[f[i - 1] + (ab ? -1 : 1), 'regel', `Du hast nur 1 weitergezählt. Die Regel ist aber immer ${v} ${d}.`]] : [[f[1] + (ab ? 1 : -1), 'regel', `Du hast nur 1 ${ab ? 'dazugezählt' : 'abgezogen'}. Vor ${f[1]} steht eine Zahl, die ${d} ${ab ? 'größer' : 'kleiner'} ist.`]],
            schritte: [[`Wie weit ist es von ${x} bis ${y}?`, d], ['Welche Zahl gehört in die Lücke?', f[i]]] });
      },
      (s, r) => { // Regel nennen
        const ab = s > 1 && r() < .5, d = aus(r, [[2, 5, 10], [2, 3, 5, 10], [3, 4, 6, 7]][s - 1]), a = ab ? z(r, 45, 95) : z(r, s === 1 ? 1 : 3, 50), v = ab ? '−' : '+', f = [0, 1, 2, 3].map(i => a + (ab ? -1 : 1) * i * d), d2 = d === 10 ? 1 : d === 5 ? 10 : d + 1;
        return wahl(r, 'Wie heißt die Regel der Folge?', `immer ${v} ${d}`, [[`immer ${ab ? '+' : '−'} ${d}`, 'operation', `Die Zahlen werden ${ab ? 'kleiner' : 'größer'}. Also heißt die Regel ${ab ? 'minus' : 'plus'}.`], [`immer ${v} ${d2}`, 'rechnen', `Prüfe nach: ${f[0]} ${v} ${d2} = ${f[0] + (ab ? -d2 : d2)}. In der Folge steht aber ${f[1]}.`]],
          'Wie weit ist es von der ersten Zahl zur zweiten? Wird es mehr oder weniger?', `Von ${f[0]} bis ${f[1]} sind es ${d}. Von ${f[1]} bis ${f[2]} auch. Die Regel ist immer ${v} ${d}.`, reihe(...f));
      },
      (s, r) => { // Folge bilden
        const ab = s === 3, d = aus(r, s === 1 ? [2, 5, 10] : [2, 3, 5, 10]), k = s === 1 ? 3 : 4, a = ab ? z(r, 40, 95) : z(r, 1, s === 1 ? 20 : 50), t = i => a + (ab ? -1 : 1) * i * d, wie = ['', 'erste', 'zweite', 'dritte', 'vierte'];
        return zahl(`Die Folge startet bei ${a}. Die Regel ist: immer ${ab ? '−' : '+'} ${d}. Wie heißt die ${wie[k]} Zahl?`, t(k - 1), '', `Die Startzahl ${a} ist die erste Zahl. Geh Schritt für Schritt weiter.`, `Die Folge heißt ${Array.from({ length: k }, (_, i) => t(i)).join(', ')}. Die ${wie[k]} Zahl ist ${t(k - 1)}.`, reihe(a, ...Array(k - 2).fill('…'), '?'),
          { fallen: [[t(k), 'schritt', `Die Startzahl ${a} zählt mit. Sie ist schon die erste Zahl.`], [t(k - 2), 'schritt', `Das ist erst die ${wie[k - 1]} Zahl. Geh noch einen Schritt weiter.`]],
            schritte: Array.from({ length: k - 1 }, (_, i) => [`Wie heißt die ${wie[i + 2]} Zahl?`, t(i + 1)]) });
      }
    ]
  });

  Fertig('zahlen100.gerade', {
    merk: 'Gerade Zahlen enden auf 0, 2, 4, 6 oder 8. In Paaren bleibt keiner übrig.',
    clip: [
      ['7 Kinder stellen sich zu zweit auf.', { k: 'punkte', n: 7 }],
      ['Ein Kind bleibt allein. 7 ist ungerade.', paare(7)],
      ['Bei 8 Kindern hat jedes einen Partner. 8 ist gerade.', paare(8)],
      ['Gerade Zahlen: 2, 4, 6, 8, 10. Immer 2 weiter.', tafel({ von: 1, bis: 10, mark: [2, 4, 6, 8, 10] })],
      ['Ein Zehner sind 5 Paare. Keiner bleibt übrig.', paare(10)],
      ['Darum zählen nur die Einer. Ist 53 gerade oder ungerade?', big('5[3]'), { frage: ['gerade', 'ungerade'], ok: 1 }],
      ['Die 3 am Ende ist ungerade. Also ist 53 ungerade.', big('5[3]')]
    ],
    zeig: [
      ['Ist 36 gerade oder ungerade?', stumm(3, 6)],
      ['Jede Zehnerstange sind 5 Paare. Bei den Zehnern bleibt also nichts übrig.', stangen(3, 0)],
      ['Jetzt die 6 Einer: Das sind 3 Paare. Keiner bleibt übrig.', paare(6)],
      ['Also ist 36 gerade. Du erkennst es an der 6 am Ende.', big('3[6]')]
    ],
    anders: [
      ['Gerade Zahlen sind Doppelte: 4 + 4 = 8.', { k: 'punkte', feld: [2, 4] }],
      ['Zwei gleich lange Reihen passen genau. Darum ist 8 gerade.', big('4 + 4 = 8')],
      ['Bei 9 ist eine Reihe länger. Einer bleibt übrig. Darum ist 9 ungerade.', { k: 'punkte', n: 9 }]
    ],
    gen: [
      (s, r) => { // gerade oder ungerade?
        let n, falle;
        if (s === 1) { n = z(r, 3, 16); falle = n % 2 ? `Bei ${n} bleibt ein Punkt ohne Partner. Wie heißt so eine Zahl?` : `Bei ${n} hat jeder Punkt einen Partner. Wie heißt so eine Zahl?`; }
        else if (s === 2) { const zz = z(r, 2, 9), e = aus(r, zz % 2 ? [2, 4, 6, 8] : [1, 3, 5, 7, 9]); n = zz * 10 + e; falle = `Die ${zz} vorn täuscht. Es zählen nur die Einer. Schau auf die ${e}.`; }
        else if (r() < .3) { const zz = aus(r, [1, 3, 5, 7, 9]); n = zz * 10; falle = `Die ${zz} vorn täuscht. Hinten steht die 0. Ein Zehner sind immer 5 Paare.`; }
        else { n = z(r, 51, 99); falle = `Schau nur auf die Einer. Ist die ${n % 10} gerade oder ungerade?`; }
        const h = Math.floor(n / 2), why = s === 1 ? (n % 2 ? `${n} Punkte sind ${mz(h, 'Paar', 'Paare')} und 1 einzelner Punkt. Also ist ${n} ungerade.` : `${n} Punkte sind ${mz(h, 'Paar', 'Paare')}. Keiner bleibt übrig. Also ist ${n} gerade.`) : `${n} endet auf ${n % 10}. Die ${n % 10} ist ${par(n)}. Also ist ${n} ${par(n)}.`;
        return wahl(r, `Ist ${n} gerade oder ungerade?`, par(n), [[par(n + 1), s === 1 ? 'begriff' : 'regel', falle]], s === 1 ? 'Hat jeder Punkt einen Partner?' : 'Schau nur auf die letzte Ziffer.', why, s === 1 ? paare(n) : big(`${n}`));
      },
      (s, r) => { // die nächste gerade oder ungerade Zahl
        const art = aus(r, ['gerade', 'ungerade']), vor = s === 3, n = z(r, ...[[2, 17], [21, 95], [22, 97]][s - 1]), schritt = par(n + 1) === art ? 1 : 2, ans = vor ? n - schritt : n + schritt, lo = Math.min(80, Math.max(0, Math.floor((n - 2) / 10) * 10));
        const neben = vor ? n - 1 : n + 1, zwei = vor ? n - 2 : n + 2;
        return zahl(`Welche ${art} Zahl kommt als nächste ${vor ? 'vor' : 'nach'} ${n}?`, ans, '', `Ist ${n} selbst gerade oder ungerade?`, `${n} ist ${par(n)}. Die nächste ${art} Zahl ${vor ? 'davor' : 'danach'} ist ${ans}.`, strahl(lo, lo + 20, [[n, `${n}`]]),
          { fallen: schritt === 2 ? [[neben, 'regel', `${neben} ist ${par(neben)}. ${kap(art)} Zahlen liegen immer 2 auseinander.`]] : [[zwei, 'regel', `${zwei} ist ${par(zwei)}, genau wie ${n}. Die nächste ${art} Zahl liegt direkt neben ${n}.`]] });
      },
      (s, r) => { // Welche Zahl ist gerade?
        const G = [2, 4, 6, 8], U = [1, 3, 5, 7, 9], H = 'Schau bei jeder Zahl nur auf die Einer.';
        if (s === 1) {
          const g = 2 * z(r, 1, 9), [u1, u2] = mische(r, [1, 3, 5, 7, 9, 11, 13, 15, 17, 19]);
          return wahl(r, 'Welche Zahl ist gerade?', `${g}`, [u1, u2].map(u => [`${u}`, 'begriff', `${u} ist ungerade. Beim Aufteilen in Paare bleibt 1 übrig.`]), 'Welche Zahl kannst du in Paare aufteilen?', `${g} sind ${g / 2} ${g === 2 ? 'Paar' : 'Paare'}. Es bleibt nichts übrig. Also ist ${g} gerade.`, reihe(...[g, u1, u2].sort((x, y) => x - y)));
        }
        if (s === 2) {
          const g = aus(r, U) * 10 + aus(r, G), z1 = aus(r, G), e1 = aus(r, U), w1 = z1 * 10 + e1, w2 = aus(r, U) * 10 + aus(r, U);
          return wahl(r, 'Welche Zahl ist gerade?', `${g}`, [[`${w1}`, 'regel', `Die ${z1} vorn ist gerade. Aber es zählen die Einer: ${e1} ist ungerade.`], [`${w2}`, 'begriff', `${w2} endet auf ${w2 % 10}. Das ist ungerade.`]], H, `${g} endet auf ${g % 10}. Die ${g % 10} ist gerade. Also ist ${g} gerade.`, reihe(...[g, w1, w2].sort((x, y) => x - y)));
        }
        const u = aus(r, G) * 10 + aus(r, U), z1 = aus(r, U), e1 = aus(r, G), w1 = z1 * 10 + e1; let z2 = aus(r, U); if (z2 === z1) z2 = z1 === 9 ? 7 : z1 + 2; const w2 = z2 * 10;
        return wahl(r, 'Welche Zahl ist ungerade?', `${u}`, [[`${w1}`, 'regel', `Die ${z1} vorn ist ungerade. Aber es zählen die Einer: ${e1} ist gerade.`], [`${w2}`, 'regel', `${w2} endet auf 0. Die 0 ist gerade, auch wenn vorn eine ${z2} steht.`]], H, `${u} endet auf ${u % 10}. Die ${u % 10} ist ungerade. Also ist ${u} ungerade.`, reihe(...[u, w1, w2].sort((x, y) => x - y)));
      },
      (s, r) => { // im Alltag
        if (s === 3) {
          const [[a], [b]] = mische(r, KIND), ding = aus(r, ['Sticker', 'Murmeln', 'Karten', 'Kekse']), n = z(r, 21, 99), ok = n % 2 === 0, ja = 'Ja, beide bekommen gleich viele', nein = 'Nein, 1 bleibt übrig';
          return wahl(r, `${a} teilt ${n} ${ding} gerecht mit ${b}. Geht das genau auf?`, ok ? ja : nein, [[ok ? nein : ja, 'regel', `${n} endet auf ${n % 10}. Das ist ${par(n)}. ${ok ? 'Gerade Zahlen kannst du gerecht teilen.' : 'Bei ungeraden Zahlen bleibt 1 übrig.'}`]], 'Ist die Zahl gerade oder ungerade?', `${n} endet auf ${n % 10}, ist also ${par(n)}. ${ok ? 'Beide bekommen gleich viele.' : 'Nach dem Teilen bleibt 1 übrig.'}`, big(`${n} ${ding}`));
        }
        const n = s === 1 ? z(r, 5, 16) : z(r, 17, 30), allein = n % 2 === 1, ja = 'Ja, 1 Kind bleibt allein', nein = 'Nein, alle haben einen Partner';
        return wahl(r, `${n} Kinder stellen sich zu zweit auf. Bleibt ein Kind allein?`, allein ? ja : nein, [[allein ? nein : ja, 'begriff', `${n} ist ${par(n)}. ${allein ? 'Da bleibt immer 1 übrig.' : 'Da geht es genau auf.'}`]], 'Zu zweit heißt: in Paaren. Ist die Zahl gerade oder ungerade?', `${n} ist ${par(n)}. ${allein ? 'Ein Kind findet keinen Partner.' : 'Jedes Kind findet einen Partner.'}`, s === 1 ? paare(n) : big(`${n} Kinder`));
      }
    ]
  });

  // =====================================================================
  // Daten und Zufall
  // =====================================================================
  const THEMEN = [['Hund', 'Katze', 'Hase', 'Fisch'], ['Apfel', 'Banane', 'Birne', 'Kirsche'], ['Fußball', 'Turnen', 'Tanzen', 'Reiten'], ['Schoko', 'Vanille', 'Erdbeer', 'Zitrone']];

  Fertig('daten2.strich', {
    merk: 'Der fünfte Strich liegt quer. So zählst du in Fünfern: 5, 10, 15 …',
    clip: [
      ['Die 2a fragt: Welches Tier magst du am liebsten?', { k: 'zitat', t: 'Welches Tier magst du am liebsten?' }],
      ['Für jede Antwort kommt ein Strich in die Liste.', liste(['Hund', 4], ['Katze', 2])],
      ['Der fünfte Strich liegt quer. Das ist ein Bündel.', liste(['Hund', 5], ['Katze', 2])],
      ['Zähle in Fünfern statt einzeln: 5, 10. Und 2 dazu sind 12.', liste(['Hund', 12])],
      ['Wie viele Striche hat die Katze?', liste(['Katze', 8]), { frage: ['8', '7'], ok: 0 }],
      ['Ein Bündel sind 5. Und 3 dazu sind 8.', liste(['Katze', 8])],
      ['Die Zahlen kommen in eine Tabelle. So sieht man alles.', tab(['Tier', 'Kinder'], ['Hund', '12'], ['Katze', '8'])]
    ],
    zeig: [
      ['Die Kinder haben abgestimmt. Wie viele mögen Äpfel, wie viele Bananen?', liste(['Apfel', 14], ['Banane', 9])],
      ['Apfel: Zähle die Bündel in Fünfern: 5, 10. Dazu 4 einzelne Striche: 14.', liste(['Apfel', 14])],
      ['Banane: Ein Bündel sind 5. Dazu 4 einzelne Striche: 9.', liste(['Banane', 9])],
      ['Schreibe die Zahlen in die Tabelle. Jetzt siehst du: Apfel hat mehr Stimmen.', tab(['Obst', 'Kinder'], ['Apfel', '14'], ['Banane', '9'])]
    ],
    anders: [
      ['Ein Bündel ist wie ein voller Fünfer im Zwanzigerfeld.', { k: 'feld', rot: 5, n: 20 }],
      ['12 Striche sind 2 volle Fünfer und 2 einzelne Plättchen.', { k: 'feld', rot: 12, n: 20 }],
      ['Im Feld und in der Liste zählst du gleich: 5, 10, und 2 dazu.', big('5 + 5 + 2 = 12')]
    ],
    gen: [
      (s, r) => { // Striche zählen
        const name = aus(r, aus(r, THEMEN)), n = z(r, ...[[6, 12], [13, 20], [21, 30]][s - 1]), b = Math.floor(n / 5), rest = n % 5;
        return zahl(`Wie viele Striche stehen bei ${name}?`, n, '', 'Ein Bündel mit Querstrich sind 5 Striche. Zähle in Fünfern.', `${mz(b, 'Bündel ist', 'Bündel sind')} ${b * 5}.${rest ? ` Dazu ${mz(rest, 'einzelner Strich', 'einzelne Striche')}: ${n}.` : ` Einzelne Striche gibt es nicht. Es sind ${n}.`}`, liste([name, n]),
          { fallen: [[n - b, 'ablesen', 'Der Querstrich zählt mit. Ein volles Bündel sind 5 Striche, nicht 4.'], [b + rest, 'ablesen', 'Du hast jedes Bündel nur einmal gezählt. In jedem Bündel stecken 5 Striche.']],
            schritte: [['Wie viele volle Bündel siehst du?', b], ['Wie viele Striche stecken in den Bündeln?', b * 5], ...(rest ? [['Wie viele sind es mit den einzelnen Strichen?', n]] : [])] });
      },
      (s, r) => { // Fragen an die Liste
        const [A, B, C] = mische(r, aus(r, THEMEN));
        if (s === 3) {
          const b = z(r, 4, 12), a = b + z(r, 2, 8);
          return zahl(`Wie viele Striche hat ${A} mehr als ${B}?`, a - b, '', 'Zähle beide Zeilen. Wie groß ist der Unterschied?', `${A} hat ${a} Striche, ${B} hat ${b}. Der Unterschied ist ${a} − ${b} = ${a - b}.`, liste(...mische(r, [[A, a], [B, b]])),
            { fallen: [[a + b, 'operation', 'Mehr als fragt nach dem Unterschied. Rechne minus, nicht plus.'], [a, 'schritt', `${a} sind alle Striche von ${A}. Zieh davon die ${b} von ${B} ab.`]], schritte: [[`Wie viele Striche hat ${A}?`, a], [`Wie viele Striche hat ${B}?`, b], ['Wie groß ist der Unterschied?', a - b]] });
        }
        const w = mische(r, s === 1 ? [3, 4, 5, 6, 7, 8, 9, 10, 11, 12] : [3, 4, 5, 6, 7, 8, 9, 10]).slice(0, 3), rows = [[A, w[0]], [B, w[1]], [C, w[2]]];
        if (s === 1) {
          const [top, mid, low] = [...rows].sort((x, y) => y[1] - x[1]);
          return wahl(r, 'Was haben die meisten Kinder gewählt?', top[0], [[low[0], 'ablesen', `${low[0]} hat die wenigsten Striche. Gesucht sind die meisten.`], [mid[0], 'ablesen', `${mid[0]} hat ${mid[1]} Striche. Eine andere Zeile hat noch mehr. Zähle nach.`]], 'Wo stehen die meisten Striche? Zähle in Fünfern.', `${top[0]} hat ${top[1]} Striche. Das sind die meisten.`, liste(...rows));
        }
        const sum = w[0] + w[1] + w[2];
        return zahl('Jedes Kind hat einen Strich gemacht. Wie viele Kinder haben abgestimmt?', sum, '', 'Zähle die Striche in jeder Zeile. Rechne dann alles zusammen.', `${w[0]} + ${w[1]} + ${w[2]} = ${sum}. So viele Kinder haben abgestimmt.`, liste(...rows),
          { fallen: [[Math.max(...w), 'schritt', 'Das ist nur eine Zeile. Zähle die Striche aus allen drei Zeilen zusammen.'], [3, 'ablesen', '3 ist die Zahl der Zeilen. Gefragt sind alle Striche zusammen.']], schritte: [[`Wie viele Striche hat ${A}?`, w[0]], [`Wie viele haben ${A} und ${B} zusammen?`, w[0] + w[1]], ['Wie viele sind es mit allen drei Zeilen?', sum]] });
      },
      (s, r) => { // Tabelle füllen
        const k = s === 1 ? 2 : 3, ns = mische(r, aus(r, THEMEN)).slice(0, k), w = mische(r, s === 3 ? [11, 12, 13, 14, 16, 17, 18, 19] : [3, 4, 6, 7, 8, 9, 11, 12]).slice(0, k), rows = ns.map((n, i) => [n, w[i]]);
        return T('tabelle', 'Zähle die Striche. Trage die Zahlen in die Tabelle ein.', 'Ein Bündel mit Querstrich sind 5 Striche.', `${rows.map(([n, v]) => `${n}: ${v}`).join(', ')}. Jedes Bündel zählt 5.`, { pic: liste(...rows), rows: [['', 'Anzahl'], ...rows.map(([n, v]) => [n, `?${v}`])] });
      },
      (s, r) => { // selbst bündeln
        const [wer, pron] = aus(r, KIND), dinge = aus(r, ['Vögel', 'Autos', 'Fahrräder', 'Hunde']);
        if (s === 3) {
          let n = z(r, 11, 29); if (n % 5 === 0) n += z(r, 1, 4); const b = Math.floor(n / 5), rest = n % 5;
          return zahl(`${wer} zählt ${n} ${dinge} mit Strichen. Wie viele einzelne Striche stehen neben den vollen Bündeln?`, rest, '', 'Zähle in Fünfern bis kurz vor die Zahl. Wie viele fehlen dann noch?', `${b} Bündel sind ${b * 5}. Bis ${n} ${rest === 1 ? 'fehlt noch 1' : `fehlen noch ${rest}`}. So viele Striche stehen einzeln.`, big(`${n} ${dinge}`),
            { fallen: [[b, 'begriff', `${b} ist die Zahl der vollen Bündel. Gefragt sind die Striche, die übrig bleiben.`], [n, 'ablesen', `${n} sind alle Striche. Die meisten stecken in Bündeln.`]], schritte: [['Wie viele volle Bündel gibt es?', b], ['Wie viele Striche stecken in den Bündeln?', b * 5], ['Wie viele Striche bleiben einzeln?', rest]] });
        }
        const n = z(r, ...(s === 1 ? [5, 14] : [15, 30])), b = Math.floor(n / 5), rest = n % 5;
        return zahl(`${wer} zählt ${n} ${dinge} mit Strichen. Wie viele volle Bündel zeichnet ${pron}?`, b, '', 'Ein volles Bündel sind 5 Striche. Zähle in Fünfern: 5, 10, 15 …', `Zähle in Fünfern: ${zaehl(b, 5)}. Das ${b === 1 ? 'ist 1 volles' : `sind ${b} volle`} Bündel.${rest ? ` ${mz(rest, 'Strich bleibt', 'Striche bleiben')} einzeln.` : ''}`, big(`${n} ${dinge}`),
          { fallen: [[n, 'begriff', `${n} sind alle Striche. Ein Bündel sind 5 Striche zusammen.`], ...(rest ? [[b + 1, 'regel', `${rest === 1 ? 'Der letzte Strich ist' : `Die letzten ${rest} Striche sind`} noch kein volles Bündel.`]] : [])] });
      }
    ]
  });

  const FACH = ['Mathe', 'Deutsch', 'Sport', 'Kunst', 'Musik', 'Werken'], TAG = [['Mo', 'Montag'], ['Di', 'Dienstag'], ['Mi', 'Mittwoch']];
  /** Stundenplan mit 3 Stunden: p[Tag][Stunde], in keiner Spalte steht ein Fach doppelt */
  const stundenplan = (r, tage) => { const p = tage.map(() => mische(r, FACH).slice(0, 3)); return { p, bild: tab(['', ...tage.map(t => t[0])], ...[0, 1, 2].map(st => [`${st + 1}.`, ...p.map(sp => sp[st])])) }; };
  const SAMMEL = [['Kastanien', 'gesammelt'], ['Seiten', 'gelesen'], ['Muscheln', 'gefunden'], ['Bilder', 'gemalt']];
  const PLAN1 = tab(['', 'Mo', 'Di', 'Mi'], ['1.', 'Mathe', 'Deutsch', 'Sport'], ['2.', 'Deutsch', 'Mathe', 'Kunst'], ['3.', 'Musik', 'Sport', 'Mathe']);
  const BUCH = tab(['', 'Mo', 'Di'], ['2a', '6', '9'], ['2b', '8', '4']);

  Fertig('daten2.plan', {
    merk: 'Suche die Zeile und die Spalte. Wo sie sich treffen, steht die Antwort.',
    clip: [
      ['Noah fragt: Wann haben wir Sport?', { k: 'zitat', t: 'Wann haben wir Sport?' }],
      ['Das steht im Stundenplan. Der Plan ist eine Tabelle.', PLAN1],
      ['Oben stehen die Tage. Das ist die Spalte vom Dienstag.', tab(['', 'Di'], ['1.', 'Deutsch'], ['2.', 'Mathe'], ['3.', 'Sport'])],
      ['Links stehen die Stunden. Das ist die Zeile der ersten Stunde.', tab(['', 'Mo', 'Di', 'Mi'], ['1.', 'Mathe', 'Deutsch', 'Sport'])],
      ['Was hat Noah am Dienstag in der ersten Stunde?', PLAN1, { frage: ['Deutsch', 'Mathe'], ok: 0 }],
      ['Spalte und Zeile treffen sich bei Deutsch.', tab(['', 'Di'], ['1.', 'Deutsch'])],
      ['Und Sport? Sport ist am Dienstag und am Mittwoch.', PLAN1]
    ],
    zeig: [
      ['Die Tabelle zeigt geliehene Bücher. Wie viele hat die Klasse 2b am Dienstag geliehen?', BUCH],
      ['Suche links die Zeile 2b. Fahre mit dem Finger nach rechts.', tab(['', 'Mo', 'Di'], ['2b', '8', '4'])],
      ['Suche oben die Spalte Di für Dienstag. Fahre mit dem Finger nach unten.', tab(['', 'Di'], ['2a', '9'], ['2b', '4'])],
      ['Die Finger treffen sich bei der 4. Die Klasse 2b hat 4 Bücher geliehen.', big('2b, Di: 4')]
    ],
    anders: [
      ['Eine Tabelle ist wie ein Regal mit Fächern.', { k: 'raster', w: 3, h: 3, dinge: [[1, 1, 'stern', 'gelb']] }],
      ['Jedes Fach hat eine Zeile und eine Spalte. Der Stern liegt in Zeile 2 und Spalte B.', { k: 'raster', w: 3, h: 3, namen: true, dinge: [[1, 1, 'stern', 'gelb']] }],
      ['In einer Tabelle liegt in jedem Fach ein Wort oder eine Zahl.', BUCH]
    ],
    gen: [
      (s, r) => { // Stundenplan lesen
        const tage = s === 1 ? aus(r, [[0, 1], [1, 2], [0, 2]]).map(i => TAG[i]) : TAG;
        let plan, ti, st;
        do { plan = stundenplan(r, tage); ti = z(r, 0, tage.length - 1); st = z(r, 0, 2); } while (s === 3 && plan.p.filter(sp => sp[st] === plan.p[ti][st]).length > 1);
        const { p, bild } = plan, X = p[ti][st], [, lang] = tage[ti], ORD = ['ersten', 'zweiten', 'dritten'], nr = `${ORD[st]} Stunde`;
        if (s === 3) return wahl(r, `An welchem Tag hat die Klasse in der ${nr} ${X}?`, lang, tage.map(([, l], i) => [l, 'ablesen', `Am ${l} steht in der ${nr} ${p[i][st]}.`]).filter((_, i) => i !== ti), `Suche links die Zeile der ${nr}. Fahre nach rechts bis ${X}.`, `In der Zeile der ${nr} steht ${X} in der Spalte vom ${lang}.`, bild);
        const st2 = (st + 1 + z(r, 0, 1)) % 3, ti2 = (ti + 1 + z(r, 0, tage.length - 2)) % tage.length;
        return wahl(r, `Was hat die Klasse am ${lang} in der ${nr}?`, X, [[p[ti][st2], 'ablesen', `${p[ti][st2]} steht auch am ${lang}, aber in der ${ORD[st2]} Stunde.`], [p[ti2][st], 'ablesen', `${p[ti2][st]} steht in der ${nr}, aber am ${tage[ti2][1]}.`]], `Suche oben den ${lang}. Suche links die Zeile der ${nr}.`, `Die Spalte vom ${lang} und die Zeile der ${nr} treffen sich bei ${X}.`, bild);
      },
      (s, r) => { // Tabelle mit Zahlen
        const [ding, verb] = aus(r, SAMMEL), kinder = mische(r, KIND).slice(0, 3).map(k => k[0]), [lo, hi] = [[2, 9], [3, 15], [5, 20]][s - 1];
        const w = kinder.map(() => TAG.map(() => z(r, lo, hi))), ki = z(r, 0, 2), ti = z(r, 0, 2), k2 = (ki + 1) % 3, t2 = (ti + 1) % 3, k = kinder[ki], [, tag] = TAG[ti];
        if (s === 3 && w[ki][ti] === w[k2][ti]) w[ki][ti] += 3;
        const bild = tab(['', 'Mo', 'Di', 'Mi'], ...kinder.map((n, i) => [n, ...w[i].map(String)]));
        if (s === 1) return zahl(`Wie viele ${ding} hat ${k} am ${tag} ${verb}?`, w[ki][ti], '', `Suche links ${k} und oben den ${tag}.`, `Die Zeile von ${k} und die Spalte vom ${tag} treffen sich bei ${w[ki][ti]}.`, bild,
          { fallen: [[w[k2][ti], 'ablesen', `Das ist die Zahl von ${kinder[k2]}. Bleib in der Zeile von ${k}.`], [w[ki][t2], 'ablesen', `Das ist die Zahl vom ${TAG[t2][1]}. Bleib in der Spalte vom ${tag}.`]] });
        if (s === 2) {
          const [a, b, c] = w[ki], sum = a + b + c;
          return zahl(`Wie viele ${ding} hat ${k} an allen 3 Tagen zusammen ${verb}?`, sum, '', `Die Zahlen von ${k} stehen alle in einer Zeile.`, `In der Zeile von ${k} steht: ${a} + ${b} + ${c} = ${sum}.`, bild,
            { fallen: [[w[0][ti] + w[1][ti] + w[2][ti], 'ablesen', `Du hast eine Spalte zusammengezählt. Die Zahlen von ${k} stehen in einer Zeile.`], [a + b, 'schritt', 'Da fehlt noch der Mittwoch. Es sind 3 Tage.']], schritte: [['Wie viele sind es am Montag und Dienstag zusammen?', a + b], ['Wie viele sind es mit dem Mittwoch dazu?', sum]] });
        }
        const [gr, kl] = w[ki][ti] > w[k2][ti] ? [ki, k2] : [k2, ki], a = w[gr][ti], b = w[kl][ti], G = kinder[gr], K = kinder[kl];
        return zahl(`Am ${tag}: Wie viele ${ding} hat ${G} mehr ${verb} als ${K}?`, a - b, '', `Suche in der Spalte vom ${tag} die Zahlen von beiden Kindern.`, `${G} hat ${a}, ${K} hat ${b}. Der Unterschied ist ${a} − ${b} = ${a - b}.`, bild,
          { fallen: [[a + b, 'operation', 'Mehr als fragt nach dem Unterschied. Rechne minus, nicht plus.'], [a, 'schritt', `${a} ist die Zahl von ${G}. Zieh davon die Zahl von ${K} ab.`]], schritte: [[`Welche Zahl steht am ${tag} bei ${G}?`, a], [`Welche Zahl steht am ${tag} bei ${K}?`, b], ['Wie groß ist der Unterschied?', a - b]] });
      },
      (s, r) => { // Stimmt die Behauptung?
        const [ding] = aus(r, SAMMEL), [A, B, C, sagt] = mische(r, KIND).map(k => k[0]);
        let w, satz, wahr, grund, hint;
        if (s === 3) {
          w = [z(r, 5, 14), z(r, 5, 14), z(r, 15, 28)]; if (w[0] + w[1] === w[2]) w[2] += 2;
          satz = `${A} und ${B} haben zusammen mehr ${ding} als ${C}.`; wahr = w[0] + w[1] > w[2]; grund = `${w[0]} + ${w[1]} = ${w[0] + w[1]}. Das ist ${wahr ? 'mehr' : 'weniger'} als ${w[2]}.`; hint = 'Rechne zuerst die beiden Zahlen zusammen. Vergleiche dann.';
        } else {
          w = mische(r, Array.from({ length: 50 }, (_, i) => i + 11)).slice(0, 3);
          if (s === 1) { satz = `${A} hat mehr ${ding} als ${B}.`; wahr = w[0] > w[1]; grund = `${A} hat ${w[0]}, ${B} hat ${w[1]}. ${w[0]} ist ${wahr ? 'mehr' : 'weniger'} als ${w[1]}.`; hint = 'Suche die Zahlen von beiden Kindern in der Tabelle.'; }
          else { const viel = r() < .5, ziel = viel ? Math.max(...w) : Math.min(...w), wer = [A, B, C][w.indexOf(ziel)]; satz = `${A} hat die ${viel ? 'meisten' : 'wenigsten'} ${ding}.`; wahr = wer === A; grund = `Die ${viel ? 'größte' : 'kleinste'} Zahl ist ${ziel}. Sie steht bei ${wer}.`; hint = 'Vergleiche alle drei Zahlen. Schau zuerst auf die Zehner.'; }
        }
        const ja = 'Ja, das stimmt', nein = 'Nein, das stimmt nicht';
        return wahl(r, `${sagt} sagt: ${satz} Stimmt das?`, wahr ? ja : nein, [[wahr ? nein : ja, s === 3 ? 'rechnen' : 'ablesen', `Schau in die Tabelle: ${grund}`]], hint, grund, tab(['Kind', ding], [A, `${w[0]}`], [B, `${w[1]}`], [C, `${w[2]}`]));
      }
    ]
  });

  const FRAGE = 'Ist das sicher, möglich oder unmöglich?';
  /** Denkfehler zu sicher (0), möglich (1), unmöglich (2) */
  const URTEIL = ['sicher', 'möglich', 'unmöglich'];
  const IRRTUM = [
    [['möglich', 'begriff', 'Möglich heißt: Es kann auch anders kommen. Hier kommt es aber immer so.'], ['unmöglich', 'begriff', 'Unmöglich heißt: Es passiert nie. Hier passiert es aber jedes Mal.']],
    [['sicher', 'begriff', 'Sicher heißt: Es passiert immer. Hier kann es aber auch anders kommen.'], ['unmöglich', 'begriff', 'Unmöglich heißt: Es passiert nie. Hier kann es aber klappen.']],
    [['möglich', 'begriff', 'Möglich heißt: Es kann klappen. Hier klappt es aber nie.'], ['sicher', 'begriff', 'Sicher heißt: Es passiert immer. Hier passiert es aber nie.']]
  ];
  const RADFARBE = { gelb: ['Gelb', 'gelbes'], blau: ['Blau', 'blaues'], pink: ['Pink', 'pinkes'], green: ['Grün', 'grünes'] };

  Fertig('daten2.zufall', {
    merk: 'Sicher passiert immer. Unmöglich passiert nie. Möglich kann passieren, muss aber nicht.',
    clip: [
      ['Ida würfelt. Sie wünscht sich eine 6.', { k: 'wuerfel', list: [6] }],
      ['Die 6 kann kommen. Sie muss aber nicht. Das ist möglich.', { k: 'dice' }],
      ['Eine 7 hat der Würfel nicht. Eine 7 ist unmöglich.', { k: 'dice' }],
      ['Eine Zahl von 1 bis 6 kommt immer. Das ist sicher.', { k: 'dice' }],
      ['Im Beutel sind nur blaue Kugeln. Ist Blau sicher?', kugeln(0, 5), { frage: ['sicher', 'nur möglich'], ok: 0 }],
      ['Es gibt nichts anderes im Beutel. Blau ist sicher.', kugeln(0, 5)],
      ['Und Rot? Keine Kugel ist rot. Rot ist unmöglich.', kugeln(0, 5)]
    ],
    zeig: [
      ['Im Beutel sind 3 rote und 2 blaue Kugeln. Du ziehst eine, ohne hinzusehen.', kugeln(3, 2)],
      ['Ziehst du Rot? Es gibt rote Kugeln, aber auch blaue. Das ist möglich.', kugeln(3, 2)],
      ['Ziehst du Grün? Schau in den Beutel: Keine Kugel ist grün. Das ist unmöglich.', kugeln(3, 2)],
      ['Ziehst du Rot oder Blau? Etwas anderes gibt es nicht. Das ist sicher.', tab(['Ich ziehe', 'Das ist'], ['Rot', 'möglich'], ['Grün', 'unmöglich'], ['Rot oder Blau', 'sicher'])]
    ],
    anders: [
      ['Ein Glücksrad hat gelbe und blaue Felder. Es dreht sich und bleibt stehen.', rad(['gelb', 'blau', 'gelb', 'blau', 'gelb', 'blau'])],
      ['Es kann auf Gelb stehen bleiben oder auf Blau. Beides ist möglich.', rad(['gelb', 'blau', 'gelb', 'blau', 'gelb', 'blau'])],
      ['Ist das ganze Rad gelb, dann ist Gelb sicher. Blau ist dann unmöglich.', rad(Array(6).fill('gelb'))]
    ],
    gen: [
      (s, r) => { // Kugeln ziehen
        const H = 'Schau in den Beutel: Welche Farben gibt es dort?', rot = r() < .5, F = rot ? 'rot' : 'blau', G = rot ? 'blau' : 'rot', beutel = (f, g) => rot ? kugeln(f, g) : kugeln(g, f), q = `Du ziehst eine Kugel. Sie ist ${F}. ${FRAGE}`;
        if (s === 1) {
          const n = z(r, 3, 8), art = z(r, 0, 2);
          if (art === 0) return wahl(r, q, 'sicher', [['möglich', 'begriff', `Es gibt nur ${F}e Kugeln. Etwas anderes kann gar nicht kommen.`], IRRTUM[0][1]], H, `Im Beutel sind nur ${F}e Kugeln. Jede gezogene Kugel ist ${F}. Das ist sicher.`, beutel(n, 0));
          if (art === 1) return wahl(r, q, 'unmöglich', [['möglich', 'ablesen', `Schau genau hin: Im Beutel liegt keine ${F}e Kugel.`], IRRTUM[2][1]], H, `Im Beutel sind nur ${G}e Kugeln. Eine ${F}e Kugel kann nicht kommen. Das ist unmöglich.`, beutel(0, n));
          return wahl(r, q, 'möglich', [['sicher', 'regel', `Es gibt auch ${G}e Kugeln. ${kap(F)} kann kommen, muss aber nicht.`], ['unmöglich', 'ablesen', `Im Beutel liegen ${F}e Kugeln. Also kann ${kap(F)} kommen.`]], H, `Im Beutel sind ${F}e und ${G}e Kugeln. ${kap(F)} kann kommen, muss aber nicht. Das ist möglich.`, beutel(z(r, 2, 5), z(r, 2, 5)));
        }
        if (s === 2) {
          const viel = z(r, 6, 9), art = z(r, 0, 4); // zum Vergleich auch Beutel mit nur einer Farbe, damit nicht jede Antwort „möglich“ heißt
          if (art === 0) return wahl(r, q, 'sicher', [['möglich', 'begriff', `Es gibt nur ${F}e Kugeln. Etwas anderes kann gar nicht kommen.`], IRRTUM[0][1]], H, `Im Beutel sind nur ${F}e Kugeln. Jede gezogene Kugel ist ${F}. Das ist sicher.`, beutel(viel, 0));
          if (art === 1) return wahl(r, q, 'unmöglich', [['möglich', 'ablesen', `Schau genau hin: Im Beutel liegt keine ${F}e Kugel.`], IRRTUM[2][1]], H, `Im Beutel sind nur ${G}e Kugeln. Eine ${F}e Kugel kann nicht kommen. Das ist unmöglich.`, beutel(0, viel));
          if (r() < .5) return wahl(r, q, 'möglich', [['unmöglich', 'regel', `Es gibt nur eine ${F}e Kugel. Aber auch sie kann gezogen werden.`], ['sicher', 'ablesen', `Fast alle Kugeln sind ${G}. ${kap(F)} ist nicht sicher.`]], H, `Eine Kugel ist ${F}. Sie kommt selten, aber sie kann kommen. Das ist möglich.`, beutel(1, viel));
          return wahl(r, q, 'möglich', [['sicher', 'regel', `${kap(F)} kommt oft. Aber die eine ${G}e Kugel kann auch kommen.`], ['unmöglich', 'ablesen', `Im Beutel liegen viele ${F}e Kugeln. ${kap(F)} kann kommen.`]], H, `Fast alle Kugeln sind ${F}. Aber eine Kugel ist ${G}. Darum ist ${kap(F)} nur möglich, nicht sicher.`, beutel(viel, 1));
        }
        const art = z(r, 0, 3), a = z(r, 2, 4), b = z(r, 2, 5);
        if (art === 0) return wahl(r, `Du ziehst eine Kugel. Sie ist rot oder blau. ${FRAGE}`, 'sicher', [['möglich', 'regel', 'Im Beutel sind nur rote und blaue Kugeln. Eine von beiden Farben kommt immer.'], IRRTUM[0][1]], H, 'Andere Farben gibt es im Beutel nicht. Rot oder Blau kommt immer. Das ist sicher.', kugeln(a, b));
        if (art === 1) return wahl(r, `Du ziehst eine Kugel. Sie ist grün. ${FRAGE}`, 'unmöglich', [['möglich', 'ablesen', 'Im Beutel sind nur rote und blaue Kugeln. Grün gibt es dort nicht.'], IRRTUM[2][1]], H, 'Im Beutel liegt keine grüne Kugel. Grün kann nie kommen. Das ist unmöglich.', kugeln(a, b));
        if (art === 2) return wahl(r, `Du ziehst 2 Kugeln. Beide sind rot. ${FRAGE}`, 'unmöglich', [['möglich', 'ablesen', 'Es gibt nur eine rote Kugel. Für zwei rote reicht das nicht.'], IRRTUM[2][1]], 'Wie viele rote Kugeln liegen im Beutel?', 'Im Beutel liegt nur eine rote Kugel. Zwei rote kannst du nicht ziehen. Das ist unmöglich.', kugeln(1, b));
        return wahl(r, `Du ziehst 2 Kugeln. Beide sind rot. ${FRAGE}`, 'möglich', [['sicher', 'regel', 'Es können auch blaue Kugeln dabei sein. Zwei rote sind nicht sicher.'], ['unmöglich', 'ablesen', `Es gibt ${a} rote Kugeln. Zwei davon können kommen.`]], 'Wie viele rote Kugeln liegen im Beutel?', `Im Beutel liegen ${a} rote Kugeln. Zwei rote können kommen. Es können aber auch blaue dabei sein.`, kugeln(a, b));
      },
      (s, r) => { // würfeln
        const k = z(r, 1, 6), m = z(r, 2, 5), sechs = { k: 'dice' }, zwei = (a, b) => ({ k: 'wuerfel', list: [a, b] }), W2 = 'Du würfelst mit 2 Würfeln.';
        const [a, ri, why, pic] = aus(r, [
          [[`Du würfelst eine ${k}.`, 1, `Die ${k} kann kommen. Es kann aber auch eine andere Zahl kommen.`, sechs], ['Du würfelst eine 7.', 2, 'Der Würfel hat nur die Zahlen 1 bis 6. Eine 7 gibt es nicht.', sechs], ['Du würfelst eine 0.', 2, 'Der Würfel hat nur die Zahlen 1 bis 6. Eine 0 gibt es nicht.', sechs], ['Du würfelst eine Zahl von 1 bis 6.', 0, 'Andere Zahlen hat der Würfel nicht. Eine davon kommt immer.', sechs]],
          [['Du würfelst eine Zahl kleiner als 7.', 0, 'Alle Zahlen auf dem Würfel sind kleiner als 7. Das klappt immer.', sechs], ['Du würfelst eine Zahl größer als 6.', 2, 'Die größte Zahl auf dem Würfel ist 6. Mehr geht nicht.', sechs], ['Du würfelst eine gerade Zahl.', 1, 'Gerade sind 2, 4 und 6. Es kann aber auch 1, 3 oder 5 kommen.', sechs], [`Du würfelst eine Zahl größer als ${m}.`, 1, `Es gibt Zahlen über ${m}, zum Beispiel die 6. Es kann aber auch eine kleinere kommen.`, sechs], ['Du würfelst eine Zahl größer als 0.', 0, 'Alle Zahlen auf dem Würfel sind größer als 0. Das klappt immer.', sechs]],
          [[`${W2} Zusammen sind es 13 Punkte.`, 2, 'Das Größte sind zwei Sechsen: 6 + 6 = 12. Mehr als 12 geht nicht.', zwei(6, 6)], [`${W2} Zusammen sind es 12 Punkte.`, 1, 'Zwei Sechsen sind 12. Das kann kommen, muss aber nicht.', zwei(6, 6)], [`${W2} Zusammen ist es 1 Punkt.`, 2, 'Das Kleinste sind zwei Einsen: 1 + 1 = 2. Weniger geht nicht.', zwei(1, 1)], [`${W2} Zusammen sind es mehr als 1.`, 0, 'Das Kleinste sind zwei Einsen: 1 + 1 = 2. Es ist also immer mehr als 1.', zwei(1, 1)], [`${W2} Beide zeigen die ${k}.`, 1, 'Zwei gleiche Zahlen können kommen. Die Würfel können aber auch verschieden sein.', zwei(k, k)]]
        ][s - 1]);
        return wahl(r, `${a} ${FRAGE}`, URTEIL[ri], IRRTUM[ri], s === 3 ? 'Was ist das Kleinste und das Größte mit 2 Würfeln?' : 'Welche Zahlen hat ein Würfel?', `${why} Das ist ${URTEIL[ri]}.`, pic);
      },
      (s, r) => { // Glücksrad
        const [c1, c2, c3] = mische(r, ['gelb', 'blau', 'pink', 'green']), n = aus(r, [6, 8]), N = c => RADFARBE[c][0], H = 'Welche Farben hat das Rad?', satz = c => `Das Rad wird gedreht. Es bleibt auf ${N(c)} stehen. ${FRAGE}`;
        if (s === 1) {
          const art = z(r, 0, 2);
          if (art === 0) return wahl(r, satz(c1), 'sicher', [['möglich', 'begriff', `Alle Felder sind in ${N(c1)}. Etwas anderes kann gar nicht kommen.`], IRRTUM[0][1]], H, `Jedes Feld hat die Farbe ${N(c1)}. Das Rad bleibt immer auf ${N(c1)} stehen. Das ist sicher.`, rad(Array(n).fill(c1)));
          if (art === 1) return wahl(r, satz(c2), 'unmöglich', [['möglich', 'ablesen', `Schau genau hin: Das Rad hat kein ${RADFARBE[c2][1]} Feld.`], IRRTUM[2][1]], H, `Das Rad hat kein ${RADFARBE[c2][1]} Feld. Dort kann es nie stehen bleiben. Das ist unmöglich.`, rad(Array(n).fill(c1)));
          return wahl(r, satz(c1), 'möglich', [['sicher', 'regel', `Es gibt auch Felder in ${N(c2)}. ${N(c1)} kann kommen, muss aber nicht.`], ['unmöglich', 'ablesen', `Das Rad hat Felder in ${N(c1)}. Dort kann es stehen bleiben.`]], H, `Das Rad hat Felder in ${N(c1)} und in ${N(c2)}. ${N(c1)} kann kommen, muss aber nicht. Das ist möglich.`, rad(Array.from({ length: n }, (_, i) => i % 2 ? c2 : c1)));
        }
        if (s === 2) {
          const bild = rad(mische(r, [c1, ...Array(n - 1).fill(c2)])), art = z(r, 0, 4); // zum Vergleich auch „sicher“ und „unmöglich“, damit nicht jede Antwort „möglich“ heißt
          if (art === 0) return wahl(r, satz(c2), 'sicher', [['möglich', 'begriff', `Alle Felder sind in ${N(c2)}. Etwas anderes kann gar nicht kommen.`], IRRTUM[0][1]], H, `Jedes Feld hat die Farbe ${N(c2)}. Das Rad bleibt immer auf ${N(c2)} stehen. Das ist sicher.`, rad(Array(n).fill(c2)));
          if (art === 1) return wahl(r, satz(c3), 'unmöglich', [['möglich', 'ablesen', `Schau genau hin: Das Rad hat kein ${RADFARBE[c3][1]} Feld.`], IRRTUM[2][1]], H, `Das Rad hat kein ${RADFARBE[c3][1]} Feld. Dort kann es nie stehen bleiben. Das ist unmöglich.`, bild);
          if (r() < .5) return wahl(r, satz(c1), 'möglich', [['unmöglich', 'regel', `Es gibt nur 1 ${RADFARBE[c1][1]} Feld. Aber auch dort kann das Rad stehen bleiben.`], ['sicher', 'ablesen', `Fast alle Felder sind in ${N(c2)}. ${N(c1)} ist nicht sicher.`]], H, `Ein Feld hat die Farbe ${N(c1)}. Das kommt selten, aber es kann kommen. Das ist möglich.`, bild);
          return wahl(r, satz(c2), 'möglich', [['sicher', 'regel', `${N(c2)} kommt oft. Aber das eine ${RADFARBE[c1][1].replace(/s$/, '')} Feld kann auch kommen.`], ['unmöglich', 'ablesen', `Das Rad hat viele Felder in ${N(c2)}. Dort kann es stehen bleiben.`]], H, `Fast alle Felder sind in ${N(c2)}. Aber 1 Feld hat die Farbe ${N(c1)}. Darum ist ${N(c2)} nur möglich.`, bild);
        }
        const q = `Das Rad wird gedreht. Es bleibt auf ${N(c1)} oder ${N(c2)} stehen. ${FRAGE}`, halb = Array.from({ length: n }, (_, i) => i % 2 ? c2 : c1), art = z(r, 0, 2);
        if (art === 0) return wahl(r, q, 'sicher', [['möglich', 'regel', `Das Rad hat nur Felder in ${N(c1)} und ${N(c2)}. Eine der beiden Farben kommt immer.`], IRRTUM[0][1]], H, `Andere Farben hat das Rad nicht. ${N(c1)} oder ${N(c2)} kommt immer. Das ist sicher.`, rad(halb));
        if (art === 1) return wahl(r, q, 'möglich', [['sicher', 'ablesen', `Es gibt auch 1 ${RADFARBE[c3][1]} Feld. Dort kann das Rad auch stehen bleiben.`], IRRTUM[1][1]], H, `Das Rad hat auch 1 ${RADFARBE[c3][1]} Feld. Darum ist ${N(c1)} oder ${N(c2)} nicht sicher, nur möglich.`, rad(mische(r, [c3, ...halb.slice(1)])));
        return wahl(r, satz(c3), 'unmöglich', [['möglich', 'ablesen', `Schau genau hin: Das Rad hat kein ${RADFARBE[c3][1]} Feld.`], IRRTUM[2][1]], H, `Das Rad hat nur Felder in ${N(c1)} und ${N(c2)}. Auf ${N(c3)} kann es nie stehen bleiben. Das ist unmöglich.`, rad(halb));
      }
    ]
  });

  Fertig('daten2.haeufig', {
    merk: 'Wovon mehr da ist, das kommt öfter. Sicher ist es aber nicht.',
    clip: [
      ['Im Beutel sind 8 rote und 2 blaue Kugeln.', kugeln(8, 2)],
      ['Ali zieht 20-mal. Jede Kugel legt er zurück.', kugeln(8, 2)],
      ['Für jede Kugel macht er einen Strich.', liste(['Rot', 15], ['Blau', 5])],
      ['Rot kam viel öfter. Es gibt ja auch mehr rote Kugeln.', liste(['Rot', 15], ['Blau', 5])],
      ['Neuer Beutel: eine rote Kugel und 9 blaue. Was kommt wohl öfter?', kugeln(1, 9), { frage: ['Rot', 'Blau'], ok: 1 }],
      ['Blau kommt öfter. Rot ist selten, aber möglich.', liste(['Rot', 2], ['Blau', 18])],
      ['Gleich viele? Dann kommen beide etwa gleich oft.', kugeln(5, 5)]
    ],
    zeig: [
      ['Das Glücksrad hat 6 gleich große Felder: 5 gelbe und 1 blaues.', rad(['gelb', 'gelb', 'blau', 'gelb', 'gelb', 'gelb'])],
      ['Das Rad kann auf jedem Feld stehen bleiben. Kein Feld kommt öfter als ein anderes.', rad(['gelb', 'gelb', 'blau', 'gelb', 'gelb', 'gelb'])],
      ['Gelb hat 5 Felder, Blau nur 1. Also kommt Gelb wohl öfter.', tab(['Farbe', 'Felder'], ['Gelb', '5'], ['Blau', '1'])],
      ['Mia dreht 12-mal. Ihre Liste zeigt: Gelb kam 10-mal, Blau nur 2-mal.', liste(['Gelb', 10], ['Blau', 2])]
    ],
    anders: [
      ['Ben gewinnt bei Rot. Ida gewinnt bei Blau. Ist das Spiel gerecht?', kugeln(6, 2)],
      ['Für Ben sind 6 Kugeln im Beutel, für Ida nur 2. Ben gewinnt wohl öfter.', tab(['Kind', 'Kugeln'], ['Ben', '6'], ['Ida', '2'])],
      ['Gerecht wird es mit gleich vielen Kugeln: 4 rote und 4 blaue.', kugeln(4, 4)]
    ],
    gen: [
      (s, r) => { // Was kommt öfter?
        const gleich = 'beide etwa gleich oft';
        if (s === 3) {
          const [c1, c2, c3] = mische(r, ['gelb', 'blau', 'pink', 'green']), [n1, n2, n3] = aus(r, [[4, 3, 1], [5, 2, 1], [4, 2, 2], [3, 2, 1]]), N = c => RADFARBE[c][0];
          return wahl(r, 'Das Rad wird oft gedreht. Welche Farbe kommt wohl am häufigsten?', N(c1), [[N(c2), n2], [N(c3), n3]].map(([f, k]) => [f, 'ablesen', `${f} hat ${k === 1 ? 'nur 1 Feld' : `${k} Felder`}. Eine andere Farbe hat mehr. Zähle nach.`]), 'Zähle für jede Farbe die Felder.', `${N(c1)} hat ${n1} Felder. Das sind die meisten. Darum kommt ${N(c1)} wohl am häufigsten.`, rad(mische(r, [...Array(n1).fill(c1), ...Array(n2).fill(c2), ...Array(n3).fill(c3)])));
        }
        const q = 'Du ziehst oft und legst die Kugel immer zurück. Welche Farbe kommt wohl öfter?', H = 'Zähle die roten und die blauen Kugeln.';
        if (s === 2 && r() < .35) { const n = z(r, 3, 5); return wahl(r, q, gleich, ['Rot', 'Blau'].map(f => [f, 'regel', 'Zähle nach: Gibt es von einer Farbe wirklich mehr Kugeln?']), H, `Es gibt gleich viele: ${n} rote und ${n} blaue. Beide Farben kommen etwa gleich oft.`, kugeln(n, n)); }
        const klein = s === 1 ? z(r, 1, 3) : z(r, 3, 5), gross = klein + (s === 1 ? z(r, 3, 5) : 1), rot = r() < .5, a = rot ? gross : klein, b = rot ? klein : gross, sieger = rot ? 'Rot' : 'Blau';
        return wahl(r, q, sieger, [[rot ? 'Blau' : 'Rot', 'ablesen', `Zähle nach: ${rb(a, b)}. Wovon gibt es mehr?`], [gleich, 'regel', 'Es gibt zwei Farben, aber nicht gleich viele Kugeln. Mehr Kugeln heißt: kommt öfter.']], H, `Es gibt ${rb(a, b)}. Von ${sieger} sind mehr da. Darum kommt ${sieger} wohl öfter.`, kugeln(a, b));
      },
      (s, r) => { // Von der Liste zum Beutel
        const [wer] = aus(r, KIND);
        if (s === 3) {
          const [x, y, zc] = mische(r, [z(r, 10, 14), z(r, 6, 8), z(r, 2, 4)]), rows = [['Rot', x], ['Blau', y], ['Gelb', zc]], [top, mid, low] = [...rows].sort((p, q) => q[1] - p[1]);
          return wahl(r, `${wer} zieht oft und legt immer zurück. Von welcher Farbe sind wohl die meisten Kugeln im Beutel?`, top[0], [[low[0], 'ablesen', `${low[0]} kam nur ${low[1]}-mal. Das ist am seltensten.`], [mid[0], 'ablesen', `${mid[0]} kam ${mid[1]}-mal. Eine andere Farbe kam noch öfter.`]], 'Welche Farbe hat die meisten Striche?', `${top[0]} kam ${top[1]}-mal. Das ist am häufigsten. Davon sind wohl die meisten Kugeln im Beutel.`, liste(...rows));
        }
        const a = s === 1 ? aus(r, [z(r, 15, 18), z(r, 2, 5)]) : aus(r, [z(r, 14, 17), z(r, 3, 6), z(r, 9, 11)]), B = ['8 rote und 2 blaue', '2 rote und 8 blaue', '5 rote und 5 blaue'], i = a >= 14 ? 0 : a <= 6 ? 1 : 2;
        const falsch = [[B[0], 'ablesen', 'Bei so vielen roten Kugeln käme Rot viel öfter als Blau.'], [B[1], 'ablesen', 'Bei so vielen blauen Kugeln käme Blau viel öfter als Rot.'], [B[2], 'regel', 'Bei gleich vielen Kugeln kämen beide Farben etwa gleich oft.']].filter((_, k) => k !== i);
        return wahl(r, `${wer} zieht 20-mal und legt immer zurück. Welcher Beutel passt zur Liste?`, B[i], falsch, 'Welche Farbe kam öfter? Oder kamen beide etwa gleich oft?', `Rot kam ${a}-mal, Blau ${20 - a}-mal. ${i === 2 ? 'Das ist etwa gleich oft. Dazu passen gleich viele Kugeln.' : `${i ? 'Blau' : 'Rot'} kam viel öfter. Dazu passt der Beutel mit mehr ${i ? 'blauen' : 'roten'} Kugeln.`}`, liste(['Rot', a], ['Blau', 20 - a]));
      },
      (s, r) => { // gerechtes Spiel
        const [[A], [B]] = mische(r, KIND), gleich = 'beide etwa gleich oft';
        if (s === 3) {
          const b = z(r, 1, 4), a = b + z(r, 2, 5);
          return zahl(`${A} gewinnt bei Rot, ${B} bei Blau. Wie viele blaue Kugeln müssen dazu, damit das Spiel gerecht ist?`, a - b, '', 'Gerecht heißt: gleich viele rote und blaue Kugeln.', `Es gibt ${rb(a, b)}. Bis ${a} blaue ${a - b === 1 ? 'fehlt noch 1' : `fehlen noch ${a - b}`}.`, kugeln(a, b),
            { fallen: [[a, 'schritt', `Am Ende sollen es ${a} blaue sein. ${b === 1 ? 'Eine ist' : `${b} sind`} schon da.`], [a + b, 'operation', 'Du hast alle Kugeln gezählt. Gefragt ist, wie viele blaue noch fehlen.']], schritte: [['Wie viele rote Kugeln gibt es?', a], ['Wie viele blaue Kugeln gibt es schon?', b], ['Wie viele blaue Kugeln fehlen noch?', a - b]] });
        }
        const fair = s === 2 && r() < .4, klein = z(r, 2, 4), gross = fair ? klein : klein + z(r, 2, 4), rot = r() < .5, a = rot ? gross : klein, b = rot ? klein : gross, sieger = rot ? A : B, q = `${A} gewinnt bei Rot. ${B} gewinnt bei Blau. Wer gewinnt wohl öfter?`, H = 'Wie viele Kugeln gibt es für jedes Kind?';
        if (fair) return wahl(r, q, gleich, [A, B].map(k => [k, 'regel', 'Zähle nach: Gibt es für ein Kind wirklich mehr Kugeln?']), H, `Es gibt gleich viele rote und blaue Kugeln. Das Spiel ist gerecht. Beide gewinnen etwa gleich oft.`, kugeln(a, b));
        return wahl(r, q, sieger, [[rot ? B : A, 'ablesen', `Zähle nach: ${a} rote und ${b} blaue Kugeln. Für wen gibt es mehr?`], [gleich, 'regel', 'Zwei Kinder, aber ungleich viele Kugeln. Das Spiel ist nicht gerecht.']], H, `Es gibt ${a} rote und ${b} blaue Kugeln. Für ${sieger} sind mehr Kugeln im Beutel. ${sieger} gewinnt wohl öfter.`, kugeln(a, b));
      },
      (s, r) => { // Öfter heißt nicht sicher
        const [wer, pron] = aus(r, KIND);
        const auchJa = r() < .35; // zum Vergleich auch Aussagen, die stimmen, damit nicht jede Antwort „Nein“ heißt
        if (s === 1) { const n = z(r, 5, 9);
          if (auchJa) return wahl(r, `Im Beutel sind ${n} rote Kugeln und keine blaue. ${wer} sagt: Ich ziehe sicher Rot. Stimmt das?`, 'Ja, Rot ist sicher', [['Nein, Blau ist auch möglich', 'ablesen', 'Schau in den Beutel: Es gibt keine blaue Kugel. Blau kann nicht kommen.']], 'Gibt es im Beutel noch eine andere Farbe?', 'Im Beutel sind nur rote Kugeln. Etwas anderes kann nicht kommen. Darum ist Rot sicher.', kugeln(n, 0));
          return wahl(r, `Im Beutel sind ${n} rote Kugeln und eine blaue. ${wer} sagt: Ich ziehe sicher Rot. Stimmt das?`, 'Nein, Blau ist auch möglich', [['Ja, Rot ist sicher', 'regel', 'Rot kommt oft. Aber die blaue Kugel kann auch kommen. Sicher ist es nicht.']], 'Gibt es im Beutel noch eine andere Farbe?', 'Rot kommt wohl öfter. Aber eine Kugel ist blau. Darum ist Rot nicht sicher.', kugeln(n, 1)); }
        if (s === 2) { const n = z(r, 3, 5);
          if (auchJa) return wahl(r, `${wer} zieht 3-mal Rot und legt immer zurück. ${kap(pron)} sagt: Rot kann noch einmal kommen. Stimmt das?`, 'Ja, Rot kann wieder kommen', [['Nein, jetzt ist Blau dran', 'regel', 'Die Kugeln merken sich nichts. Bei jedem Zug kann jede Kugel kommen.']], 'Ändert sich etwas im Beutel, wenn die Kugel zurückgelegt wird?', 'Die Kugel wird zurückgelegt. Der Beutel ist wie vorher. Rot und Blau sind beide wieder möglich.', kugeln(n, n));
          return wahl(r, `${wer} zieht 3-mal Rot und legt immer zurück. ${kap(pron)} sagt: Jetzt kommt sicher Blau. Stimmt das?`, 'Nein, Rot kann wieder kommen', [['Ja, jetzt ist Blau dran', 'regel', 'Die Kugeln merken sich nichts. Bei jedem Zug kann jede Kugel kommen.']], 'Ändert sich etwas im Beutel, wenn die Kugel zurückgelegt wird?', 'Die Kugel wird zurückgelegt. Der Beutel ist wie vorher. Rot und Blau sind beide wieder möglich.', kugeln(n, n)); }
        const n = z(r, 3, 5), H3 = 'Gleich viele Kugeln: Heißt etwa gleich oft auch genau gleich oft?';
        if (auchJa) return wahl(r, `Im Beutel sind gleich viele rote und blaue Kugeln. ${wer} zieht 10-mal und legt immer zurück. Kann auch 6-mal Rot kommen?`, 'Ja, 6-mal Rot ist möglich', [['Nein, es sind genau 5-mal', 'regel', 'Gleich viele Kugeln heißt: etwa gleich oft. Genau gleich muss es nicht sein.']], H3, 'Rot und Blau kommen etwa gleich oft. Es können aber auch 4 oder 6 rote sein. 6-mal Rot ist möglich.', kugeln(n, n));
        return wahl(r, `Im Beutel sind gleich viele rote und blaue Kugeln. ${wer} zieht 10-mal und legt immer zurück. Kommt sicher genau 5-mal Rot?`, 'Nein, es kann auch 4-mal oder 6-mal sein', [['Ja, genau 5-mal', 'regel', 'Gleich viele Kugeln heißt: etwa gleich oft. Genau gleich muss es nicht sein.']], H3, 'Rot und Blau kommen etwa gleich oft. Es können aber auch 4 oder 6 rote sein. Sicher ist die 5 nicht.', kugeln(n, n));
      }
    ]
  });

  // Mützen und Schals: Jede Spalte im Bild ist eine Möglichkeit, oben die Mütze, darunter der Schal
  const FORMFARBE = { rot: 'rot', blau: 'blau', lila: 'lila', gelb: 'gelb', grün: 'green', pink: 'pink' };
  const muetze = c => ({ f: 'halbkreis', c: FORMFARBE[c] }), schal = c => ({ f: 'rechteck', c: FORMFARBE[c], g: .8 });
  const anziehen = moegl => ({ k: 'formen', pro: moegl.length, list: [...moegl.map(([m]) => muetze(m)), ...moegl.map(([, sc]) => schal(sc))] });
  const KOMBI = [
    { q: (w, a, b) => `${w} hat ${a} Mützen und ${b} Schals. Wie viele Möglichkeiten für Mütze und Schal gibt es?`, fa: { f: 'halbkreis' }, fb: { f: 'rechteck', g: .8 }, jede: 'Jede Mütze', jedem: 'jedem Schal', einer: 'einer Mütze', eine: 'eine Mütze', As: 'Mützen' },
    { q: (w, a, b) => `${w} hat ${a} T-Shirts und ${b} Hosen. Wie viele Möglichkeiten zum Anziehen gibt es?`, fa: { f: 'quadrat' }, fb: { f: 'rechteck', g: .8, d: 90 }, jede: 'Jedes T-Shirt', jedem: 'jeder Hose', einer: 'einem T-Shirt', eine: 'ein T-Shirt', As: 'T-Shirts' },
    { q: (w, a, b) => `${w} baut Häuser aus einem Würfel und einem Dach. Es gibt ${a} Würfel und ${b} Dächer. Wie viele verschiedene Häuser sind möglich?`, fa: { f: 'quadrat' }, fb: { f: 'dreieck' }, jede: 'Jeder Würfel', jedem: 'jedem Dach', einer: 'einem Würfel', eine: 'einen Würfel', As: 'Würfeln' }
  ];
  const ADJ = { rot: 'rote', blau: 'blaue', gelb: 'gelbe', grün: 'grüne', pink: 'pinke' };

  Fertig('daten2.kombi', {
    merk: 'Halte eins fest und wechsle das andere der Reihe nach. So vergisst du keine Möglichkeit.',
    clip: [
      ['Lena hat 2 Mützen und 3 Schals.', { k: 'formen', list: [muetze('rot'), muetze('blau'), schal('gelb'), schal('grün'), schal('pink')] }],
      ['Sie trägt eine Mütze und einen Schal. Was ist alles möglich?', { k: 'formen', pro: 1, list: [{ ...muetze('rot'), cap: 'Mütze' }, { ...schal('gelb'), cap: 'Schal' }] }],
      ['Nimm zuerst die rote Mütze. Dazu passt jeder Schal.', anziehen([['rot', 'gelb'], ['rot', 'grün'], ['rot', 'pink']])],
      ['Jede Spalte ist eine Möglichkeit. Mit Rot sind es 3.', anziehen([['rot', 'gelb'], ['rot', 'grün'], ['rot', 'pink']])],
      ['Dann die blaue Mütze. Wieder passt jeder Schal.', anziehen([['blau', 'gelb'], ['blau', 'grün'], ['blau', 'pink']])],
      ['Wie viele Möglichkeiten sind es zusammen?', anziehen([['rot', 'gelb'], ['rot', 'grün'], ['rot', 'pink'], ['blau', 'gelb'], ['blau', 'grün'], ['blau', 'pink']]), { frage: ['5', '6'], ok: 1 }],
      ['3 und 3 sind 6. Der Reihe nach vergisst du keine.', big('3 + 3 = 6')]
    ],
    zeig: [
      ['Ben hat 2 Hosen und 3 T-Shirts. Wie kann er sich anziehen?', tab(['Hosen', 'T-Shirts'], ['blau', 'rot'], ['grau', 'gelb'], ['', 'grün'])],
      ['Halte die blaue Hose fest. Dazu kommt erst rot, dann gelb, dann grün.', tab(['Hose', 'T-Shirt'], ['blau', 'rot'], ['blau', 'gelb'], ['blau', 'grün'])],
      ['Jetzt die graue Hose. Wieder rot, gelb und grün.', tab(['Hose', 'T-Shirt'], ['grau', 'rot'], ['grau', 'gelb'], ['grau', 'grün'])],
      ['Zähle alle Zeilen: 3 mit Blau und 3 mit Grau. Das sind 6 Möglichkeiten.', tab(['Hose', 'T-Shirt'], ['blau', 'rot'], ['blau', 'gelb'], ['blau', 'grün'], ['grau', 'rot'], ['grau', 'gelb'], ['grau', 'grün'])]
    ],
    anders: [
      ['Mach eine Tabelle. Links stehen die Mützen, oben die Schals.', tab(['', 'gelb', 'grün', 'pink'], ['rot', '', '', ''], ['blau', '', '', ''])],
      ['Jedes Feld ist eine Möglichkeit. Die rote Mütze hat 3 Felder.', tab(['', 'gelb', 'grün', 'pink'], ['rot', '1', '2', '3'], ['blau', '', '', ''])],
      ['Die blaue Mütze hat auch 3 Felder. Zusammen sind es 6 Möglichkeiten.', tab(['', 'gelb', 'grün', 'pink'], ['rot', '1', '2', '3'], ['blau', '4', '5', '6'])]
    ],
    gen: [
      (s, r) => { // alle Möglichkeiten zählen
        const K = aus(r, KOMBI), [a, b] = aus(r, [[[2, 2], [2, 3], [3, 2]], [[2, 3], [2, 4], [3, 3], [4, 2]], [[3, 3], [3, 4], [2, 5], [4, 3]]][s - 1]), [wer] = aus(r, KIND);
        const ca = ['rot', 'blau', 'lila', 'grau'].slice(0, a), cb = ['gelb', 'green', 'pink', 'orange', 'weiss'].slice(0, b);
        return zahl(K.q(wer, a, b), a * b, '', `Nimm zuerst nur ${K.eine}. Wie viele Möglichkeiten gibt es damit?`, `${K.jede} passt zu ${K.jedem}. Mit ${K.einer} gibt es ${b} Möglichkeiten. Bei ${a} ${K.As}: ${Array(a).fill(b).join(' + ')} = ${a * b}.`, { k: 'formen', list: [...ca.map(c => ({ ...K.fa, c })), ...cb.map(c => ({ ...K.fb, c }))] },
          { fallen: [[a + b, 'operation', `Du hast nur die Dinge gezählt. ${K.jede} passt aber zu ${K.jedem}.`], [b, 'schritt', `Das sind nur die Möglichkeiten mit ${K.einer}. Es gibt aber ${a} davon.`]], schritte: [[`Wie viele Möglichkeiten gibt es mit ${K.einer}?`, b], ['Wie viele sind es zusammen?', a * b]] });
      },
      (s, r) => { // Welche Möglichkeit fehlt?
        const M = mische(r, ['rot', 'blau']), S = mische(r, ['gelb', 'grün', 'pink']).slice(0, s === 1 ? 2 : 3), alle = M.flatMap(m => S.map(sc => [m, sc])), i = z(r, 0, alle.length - 1), [fm, fs] = alle[i], da = alle.filter((_, k) => k !== i), name = ([m, sc]) => `Mütze ${m}, Schal ${sc}`;
        const schon = aus(r, da), doppelt = `Mütze ${S[0]}, Schal ${S[1]}`;
        return wahl(r, 'In der Liste fehlt eine Möglichkeit. Welche?', name(alle[i]), [[name(schon), 'ablesen', 'Das steht schon in der Liste. Eine andere Möglichkeit fehlt.'], [doppelt, 'begriff', `Eine ${ADJ[S[0]]} Mütze gibt es hier nicht. ${kap(S[0])} ist eine Farbe der Schals.`]], 'Jede Mütze braucht jeden Schal einmal. Zähle für jede Mütze die Zeilen.', `Die ${ADJ[fm]} Mütze steht nur ${S.length - 1}-mal in der Liste. Es fehlt: Mütze ${fm}, Schal ${fs}.`, tab(['Mütze', 'Schal'], ...(s === 3 ? mische(r, da) : da)));
      },
      (s, r) => { // Bild lesen: Jede Spalte ist eine Möglichkeit
        const [m1, m2] = mische(r, ['rot', 'blau']), S = mische(r, ['gelb', 'grün', 'pink']), [wer] = aus(r, KIND);
        if (s === 1) {
          const b = z(r, 2, 3), alle = [m1, m2].flatMap(m => S.slice(0, b).map(sc => [m, sc])), n = alle.length;
          return zahl('Jede Spalte zeigt eine Mütze und einen Schal. Wie viele Möglichkeiten siehst du?', n, '', 'Eine Spalte ist eine Möglichkeit: oben die Mütze, unten der Schal.', `Es sind ${n} Spalten. Jede Spalte ist eine Möglichkeit: ${b} + ${b} = ${n}.`, anziehen(alle),
            { fallen: [[2 * n, 'ablesen', 'Du hast alle Formen gezählt. Mütze und Schal zusammen sind nur eine Möglichkeit.'], [2 + b, 'begriff', `Du hast die Farben gezählt: 2 Mützen und ${b} Schals. Gefragt sind die Spalten.`]] });
        }
        if (s === 2) {
          const b = z(r, 2, 3), da = S.slice(0, b).map(sc => [m1, sc]);
          return zahl(`Das Bild zeigt alle Möglichkeiten mit der ${ADJ[m1]}n Mütze. Es gibt noch eine ${ADJ[m2]} Mütze. Wie viele Möglichkeiten sind es zusammen?`, 2 * b, '', `Zur ${ADJ[m2]}n Mütze passen dieselben Schals.`, `Mit der ${ADJ[m1]}n Mütze sind es ${b}. Mit der ${ADJ[m2]}n Mütze auch: ${b} + ${b} = ${2 * b}.`, anziehen(da),
            { fallen: [[b, 'schritt', `Das sind nur die Möglichkeiten im Bild. Die ${ADJ[m2]} Mütze fehlt noch.`], [b + 1, 'regel', `Die ${ADJ[m2]} Mütze passt zu jedem Schal, nicht nur zu einem. Es kommen ${b} dazu.`]],
              schritte: [['Wie viele Möglichkeiten zeigt das Bild?', b], [`Wie viele kommen mit der ${ADJ[m2]}n Mütze dazu?`, b], ['Wie viele sind es zusammen?', 2 * b]] });
        }
        const [a, b] = aus(r, [[2, 3], [3, 2]]), alle = [m1, m2, 'lila'].slice(0, a).flatMap(m => S.slice(0, b).map(sc => [m, sc])), k = z(r, b, 5), fehlt = 6 - k;
        return zahl(`${wer} hat ${a} Mützen und ${b} Schals. Das Bild zeigt erst ${k} Möglichkeiten. Wie viele fehlen noch?`, fehlt, '', 'Jede Mütze passt zu jedem Schal. Wie viele Möglichkeiten gibt es zusammen?', `Zusammen gibt es ${Array(a).fill(b).join(' + ')} = 6 Möglichkeiten. Im Bild sind ${k}. Es ${fehlt === 1 ? 'fehlt noch 1' : `fehlen noch ${fehlt}`}.`, anziehen(alle.slice(0, k)),
          { fallen: [[6, 'schritt', 'Das sind alle Möglichkeiten. Gefragt ist, wie viele im Bild noch fehlen.'], [k, 'ablesen', `${k} Möglichkeiten sind schon im Bild. Gefragt sind die, die noch fehlen.`]],
            schritte: [['Wie viele Möglichkeiten gibt es zusammen?', 6], ['Wie viele fehlen im Bild noch?', fehlt]] });
      }
    ]
  });

  const WARE = [['Ball', 'Bälle'], ['Buch', 'Bücher'], ['Comic', 'Comics'], ['Kappe', 'Kappen'], ['Teddy', 'Teddys'], ['Malbuch', 'Malbücher']];
  const TEILE = [[['Fahrrad', 'Fahrräder', 'Räder', 2], ['Hand', 'Hände', 'Finger', 5], ['Vogel', 'Vögel', 'Beine', 2]], [['Hund', 'Hunde', 'Beine', 4], ['Dreirad', 'Dreiräder', 'Räder', 3], ['Auto', 'Autos', 'Räder', 4], ['Kleeblatt', 'Kleeblätter', 'Blätter', 3]], [['Käfer', 'Käfer', 'Beine', 6], ['Woche', 'Wochen', 'Tage', 7], ['Spinne', 'Spinnen', 'Beine', 8]]];
  const preistab = (pl, werte, zeigen) => tab([pl, ...werte.map((_, i) => `${i + 1}`)], ['Euro', ...werte.map((v, i) => zeigen(i) === true ? `${v}` : zeigen(i))]);

  Fertig('daten2.preis', {
    merk: 'Jedes Stück kostet gleich viel. Für jedes Stück mehr kommt derselbe Preis dazu.',
    clip: [
      ['Ein Ball kostet 2 Euro.', tab(['Bälle', '1'], ['Euro', '2'])],
      ['Emil kauft 2 Bälle. Er zahlt 2 Euro und noch 2 Euro.', { k: 'geld', list: [200, 200] }],
      ['2 Bälle kosten also 4 Euro.', tab(['Bälle', '1', '2'], ['Euro', '2', '4'])],
      ['Für jeden Ball mehr kommen 2 Euro dazu.', tab(['Bälle', '1', '2', '3'], ['Euro', '2', '4', '6'])],
      ['Was kosten 4 Bälle?', tab(['Bälle', '1', '2', '3', '4'], ['Euro', '2', '4', '6', '▢']), { frage: ['7 Euro', '8 Euro'], ok: 1 }],
      ['3 Bälle kosten 6 Euro. 6 und 2 sind 8: 4 Bälle kosten 8 Euro.', tab(['Bälle', '1', '2', '3', '4'], ['Euro', '2', '4', '6', '8'])],
      ['Je mehr Bälle, desto mehr Euro.', tab(['Bälle', '1', '2', '3', '4'], ['Euro', '2', '4', '6', '8'])]
    ],
    zeig: [
      ['Ein Heft kostet 3 Euro. Was kosten 4 Hefte?', tab(['Hefte', '1', '2', '3', '4'], ['Euro', '3', '…', '…', '▢'])],
      ['Geh Schritt für Schritt. 2 Hefte kosten 3 + 3 = 6 Euro.', tab(['Hefte', '1', '2', '3', '4'], ['Euro', '3', '6', '…', '▢'])],
      ['Für 3 Hefte kommen wieder 3 Euro dazu. Das sind 9 Euro.', tab(['Hefte', '1', '2', '3', '4'], ['Euro', '3', '6', '9', '▢'])],
      ['Für 4 Hefte noch einmal 3 Euro dazu. Das sind 12 Euro.', tab(['Hefte', '1', '2', '3', '4'], ['Euro', '3', '6', '9', '12'])],
      ['In der unteren Zeile geht es immer 3 weiter: 3, 6, 9, 12.', reihe(3, 6, 9, 12)]
    ],
    anders: [
      ['Lege für jedes Heft 3 Münzen zu 1 Euro hin.', { k: 'geld', list: [100, 100, 100] }],
      ['4 Hefte sind 4 Häufchen mit je 3 Euro.', { k: 'punkte', gruppen: [3, 3, 3, 3] }],
      ['Zähle alle Münzen: 3, 6, 9, 12. Es sind 12 Euro.', big('3 + 3 + 3 + 3 = 12')]
    ],
    gen: [
      (s, r) => { // Preis für mehrere Stück
        const [sg, pl] = aus(r, WARE), p = aus(r, [[2, 5, 10], [2, 3, 4, 5], [3, 4, 6, 8]][s - 1]), n = z(r, ...[[2, 4], [3, 5], [4, 5]][s - 1]), werte = Array.from({ length: n }, (_, i) => (i + 1) * p);
        return zahl(`${ein1(sg)} kostet ${p} Euro. Was kosten ${n} ${pl}?`, n * p, '€', `Für jedes Stück mehr kommen ${p} Euro dazu.`, `${n} ${pl} kosten ${n}-mal ${p} Euro: ${Array(n).fill(p).join(' + ')} = ${n * p} Euro.`, preistab(pl, werte, i => i === n - 1 ? '▢' : s === 1 || i === 0 ? true : '…'),
          { fallen: [[p + n, 'operation', `Du hast ${p} + ${n} gerechnet. Aber jedes von den ${n} Stück kostet ${p} Euro.`], ...(n > 2 ? [[p * (n - 1), 'schritt', `Das kosten ${n - 1} Stück. Ein Stück fehlt noch.`]] : []), [p, 'schritt', `Das kostet nur 1 Stück. Gefragt sind ${n} Stück.`]],
            schritte: n <= 4 ? werte.slice(1).map((v, i) => [`Was kosten ${i + 2} ${pl}?`, v]) : [[`Was kosten 2 ${pl}?`, 2 * p], [`Was kosten ${n - 1} ${pl}?`, (n - 1) * p], [`Und was kosten ${n} ${pl}?`, n * p]] });
      },
      (s, r) => { // Tabelle füllen
        const [sg, pl] = aus(r, WARE), p = aus(r, [[2, 5, 10], [2, 3, 4, 5], [3, 4, 5, 6]][s - 1]), n = s === 3 ? 5 : 4, werte = Array.from({ length: n }, (_, i) => (i + 1) * p), oben = s === 3 ? z(r, 2, 3) : -1, ab = s === 1 ? 2 : s === 2 ? 1 : 3;
        return T('tabelle', `${ein1(sg)} kostet ${p} Euro. Fülle die Lücken in der Tabelle.`, `Von Spalte zu Spalte kommen immer ${p} Euro dazu.`, `Unten geht es immer ${p} weiter: ${werte.join(', ')}.${oben > 0 ? ` Oben wird gezählt: 1, 2, 3, 4, 5.` : ''}`,
          { rows: [[pl, ...werte.map((_, i) => i === oben ? `?${i + 1}` : `${i + 1}`)], ['Euro', ...werte.map((v, i) => i >= ab ? `?${v}` : `${v}`)]] });
      },
      (s, r) => { // nicht nur Geld
        const [sg, pl, teile, k] = aus(r, TEILE[s - 1]), n = z(r, ...[[2, 4], [3, 5], [3, 4]][s - 1]);
        return zahl(`${ein1(sg)} hat ${k} ${teile}. Wie viele ${teile} haben ${n} ${pl}?`, n * k, '', `Zähle in Schritten: immer ${k} ${teile} dazu.`, `${n} ${pl}: ${Array(n).fill(k).join(' + ')} = ${n * k} ${teile}.`, { k: 'punkte', gruppen: Array(n).fill(k) },
          { fallen: [[k + n, 'operation', `Du hast ${k} + ${n} gerechnet. Es sind aber ${n}-mal ${k} ${teile}.`], ...(n > 2 ? [[k * (n - 1), 'schritt', `So viele ${teile} haben ${n - 1} ${pl}. Gefragt sind aber ${n} ${pl}.`]] : []), [k, 'schritt', `So viele ${teile} hat ${nur1(sg)}. Gefragt sind ${n} ${pl}.`]],
            ...(n > 2 ? { schritte: Array.from({ length: n - 1 }, (_, i) => [`Wie viele ${teile} haben ${i + 2} ${pl}?`, (i + 2) * k]) } : {}) });
      },
      (s, r) => { // doppelt so viele
        const [, pl] = aus(r, WARE), a = s === 1 ? 2 : s === 2 ? z(r, 2, 3) : z(r, 3, 5), b = s === 1 ? aus(r, [2, 4, 6, 8, 10]) : s === 2 ? z(r, 5, 12) : z(r, 7, 25);
        return zahl(`${a} ${pl} kosten ${b} Euro. Was kosten ${2 * a} ${pl}?`, 2 * b, '€', `${2 * a} ist das Doppelte von ${a}. Was passiert dann mit dem Preis?`, `${2 * a} ${pl} sind doppelt so viele wie ${a}. Dann kostet es auch doppelt so viel: ${b} + ${b} = ${2 * b} Euro.`, tab([pl, `${a}`, `${2 * a}`], ['Euro', `${b}`, '▢']),
          { fallen: [[b + a, 'regel', `Du hast ${a} dazugezählt. Doppelt so viele ${pl} kosten aber doppelt so viel: ${b} + ${b}.`], [2 * a, 'ablesen', `${2 * a} ist die Zahl der ${pl}. Gefragt ist der Preis in Euro.`], [b, 'schritt', `${b} Euro kosten schon ${a} ${pl}. Für ${2 * a} ${pl} ist es mehr.`]] });
      },
      (s, r) => { // je mehr, desto mehr
        const [, pl] = aus(r, WARE), [[A, pron], [B]] = mische(r, KIND), p = aus(r, [2, 3, 5]);
        if (s === 1) {
          const a = z(r, 2, 4), x = a * p, mehr = r() < .5, wort_ = mehr ? 'mehr' : 'weniger', gegen = mehr ? 'weniger' : 'mehr';
          return wahl(r, `${a} ${pl} kosten ${x} Euro. ${A} kauft ${wort_} ${pl}. Wie viel zahlt ${pron} dann?`, `${wort_} als ${x} Euro`, [[`${gegen} als ${x} Euro`, 'regel', `${kap(wort_)} ${pl} kosten ${wort_} Geld, nicht ${gegen}.`], [`genau ${x} Euro`, 'regel', `${x} Euro kosten genau ${a} ${pl}. ${A} kauft aber ${wort_}.`]], 'Jedes Stück kostet Geld. Was passiert bei mehr Stück? Und bei weniger?', `Jedes Stück kostet gleich viel. ${kap(wort_)} ${pl} kosten darum ${wort_} als ${x} Euro.`, tab([pl, `${a}`, wort_], ['Euro', `${x}`, '▢']));
        }
        let n1 = z(r, 2, 6), n2 = z(r, 2, 6); if (n1 === n2) n2 = n1 === 6 ? 3 : n1 + 1;
        const [G, K, ng, nk] = n1 > n2 ? [A, B, n1, n2] : [B, A, n2, n1];
        if (s === 2) return wahl(r, `${A} kauft ${n1} ${pl}. ${B} kauft ${n2} ${pl}. Jedes Stück kostet gleich viel. Wer zahlt mehr?`, G, [[K, 'regel', `${K} kauft nur ${nk} ${pl}. Weniger ${pl} kosten weniger.`], ['beide gleich viel', 'regel', `Gleich viel zahlen beide nur, wenn sie gleich viele ${pl} kaufen.`]], 'Je mehr Stück, desto mehr Euro.', `${G} kauft mehr ${pl}: ${ng} statt ${nk}. Je mehr ${pl}, desto mehr Euro.`, tab(['Kind', pl], [A, `${n1}`], [B, `${n2}`]));
        return wahl(r, `${A} zahlt ${n1 * p} Euro für ${pl}. ${B} zahlt ${n2 * p} Euro. Jedes Stück kostet gleich viel. Wer hat mehr ${pl}?`, G, [[K, 'regel', `${K} zahlt weniger. Dann sind es auch weniger ${pl}.`], ['beide gleich viele', 'regel', `Gleich viele sind es nur bei gleichem Preis. ${n1 * p} und ${n2 * p} Euro sind verschieden.`]], 'Wer mehr zahlt, hat mehr Stück bekommen.', `${G} zahlt mehr: ${ng * p} statt ${nk * p} Euro. Für mehr Euro gibt es mehr ${pl}.`, tab(['Kind', 'Euro'], [A, `${n1 * p}`], [B, `${n2 * p}`]));
      }
    ]
  });
})();
