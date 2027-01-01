// Fertigkeiten Klasse 2 und 3: Formen, Körper, Spiegeln, Würfelgebäude, Linien, Umfang und Fläche
(() => {
  const { z, aus, mische, zahl, wahl, big, tab } = Werk, { T } = Bau;
  const FARBEN = ['gelb', 'blau', 'green', 'pink'], BUNT = ['rot', 'blau', 'gelb', 'green', 'lila', 'orange'];
  const KINDER = [['Mia', 'sie'], ['Ben', 'er'], ['Ali', 'er'], ['Lena', 'sie'], ['Noah', 'er'], ['Ida', 'sie'], ['Emil', 'er'], ['Sara', 'sie']];
  const r2 = v => Math.round(v * 100) / 100, summe = l => l.reduce((a, b) => a + b, 0);

  // ---------- Bilder ----------
  const form = (...l) => ({ k: 'formen', list: l.map(x => typeof x === 'string' ? { f: x, c: 'gelb' } : x) });
  const R = (w, h, zellen, x) => ({ k: 'raster', w, h, zellen, ...x });
  /** Kästchen aus Zeilen wie ['##.', '#..'] */
  const zellen = (reihen, c, dx = 0, dy = 0) => reihen.flatMap((zeile, y) => [...zeile].flatMap((ch, x) => ch === '#' ? [[x + dx, y + dy, c]] : []));
  const KOE = { Kugel: { s: 'kugel', c: 'pink' }, Zylinder: { s: 'zylinder', c: 'green' }, 'Würfel': { s: 'quader', a: 2, b: 2, c: 2 }, Quader: { s: 'quader', a: 3.2, b: 1.6, c: 2 }, Pyramide: { s: 'pyramide', c: 'gelb' } };
  /** Körper mit Namen darunter. Die Kugel braucht immer einen Namen, sonst zeigt das Bild einen Radius. */
  const koerper = (...namen) => ({ k: 'solid', list: namen.map(n => ({ ...KOE[n], cap: n })) });
  const marke = (x, y, d = .24) => [[[x - d, y], [x, y + d], [x + d, y], [x, y - d]], 'pink'];
  const mitte = pts => [summe(pts.map(p => p[0])) / pts.length, summe(pts.map(p => p[1])) / pts.length];
  const DREI = [[1, 1], [7, 1], [4, 5]], VIER = [[1, 1], [7, 1], [6, 5], [2, 4]], HAUS = [[1, 1], [6, 1], [6, 4], [3.5, 6], [1, 4]];
  /** Vieleck. ecken: so viele Ecken bekommen eine Marke und eine Nummer, seiten: so viele Seiten bekommen eine Nummer */
  const vieleck = (pts, { ecken = 0, seiten = 0, c = 'gelb' } = {}) => {
    const m = mitte(pts), raus = (p, d) => { const l = Math.hypot(p[0] - m[0], p[1] - m[1]) || 1; return [r2(p[0] + (p[0] - m[0]) / l * d), r2(p[1] + (p[1] - m[1]) / l * d)]; };
    return { k: 'figur', nogrid: true, label: `Form mit ${pts.length} Ecken`, poly: [[pts, c], ...pts.slice(0, ecken).map(p => marke(...p))], lab: [...pts.slice(0, ecken).map((p, i) => [...raus(p, .7), `${i + 1}`]), ...pts.slice(0, seiten).map((p, i) => { const q = pts[(i + 1) % pts.length]; return [...raus([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], .6), `${i + 1}`]; })] };
  };
  /** Dieselbe Form aus einzelnen Stäbchen gelegt */
  const staebchen = pts => ({ k: 'figur', nogrid: true, label: `${pts.length} Stäbchen`, poly: pts.map((p, i) => { const q = pts[(i + 1) % pts.length]; return [[[r2(p[0] + (q[0] - p[0]) * .1), r2(p[1] + (q[1] - p[1]) * .1)], [r2(p[0] + (q[0] - p[0]) * .9), r2(p[1] + (q[1] - p[1]) * .9)]]]; }) });

  // ---------- Klasse 2: Ecken und Seiten ----------
  const ECKNAME = { 3: 'Dreieck', 4: 'Viereck', 5: 'Fünfeck', 6: 'Sechseck', 8: 'Achteck' };
  Fertig('formen2.figuren', {
    merk: 'Zähle die Ecken. Eine Form hat genauso viele Seiten wie Ecken.',
    clip: [
      ['Ben fährt mit dem Finger um das Dreieck.', vieleck(DREI)],
      ['An jeder Ecke biegt er ab. Er zählt 3 Ecken.', vieleck(DREI, { ecken: 3 })],
      ['Von Ecke zu Ecke läuft eine Seite. Es sind 3 Seiten.', vieleck(DREI, { seiten: 3 })],
      ['Dieses Viereck hat 4 Ecken. Wie viele Seiten hat es?', vieleck(VIER, { ecken: 4, c: 'blau' }), { frage: ['3 Seiten', '4 Seiten'], ok: 1 }],
      ['4 Seiten. Ecken und Seiten sind immer gleich viele.', vieleck(VIER, { seiten: 4, c: 'blau' })],
      ['Der Name zählt die Ecken. Ein Fünfeck hat 5.', form({ f: 'dreieck', c: 'gelb', cap: '3' }, { f: 'raute', c: 'blau', cap: '4' }, { f: 'fuenfeck', c: 'pink', cap: '5' }, { f: 'sechseck', c: 'green', cap: '6' })]
    ],
    zeig: [
      ['Wie viele Ecken hat diese Form? Such dir eine Ecke zum Anfangen.', vieleck(HAUS, { ecken: 1, c: 'green' })],
      ['Fahre außen herum und zähle jede Ecke: 1, 2, 3, 4, 5.', vieleck(HAUS, { ecken: 5, c: 'green' })],
      ['Bei der ersten Ecke hörst du auf. Sonst zählst du sie doppelt.', vieleck(HAUS, { ecken: 5, c: 'green' })],
      ['5 Ecken: Die Form ist ein Fünfeck. Sie hat auch 5 Seiten.', vieleck(HAUS, { seiten: 5, c: 'green' })]
    ],
    anders: [
      ['Lege die Form mit Stäbchen nach. Jede Seite ist ein Stäbchen.', staebchen(DREI)],
      ['Für das Dreieck brauchst du 3 Stäbchen. Es hat 3 Seiten.', staebchen(DREI)],
      ['2 Stäbchen stoßen zusammen: Da ist eine Ecke. Das passiert 3-mal.', vieleck(DREI, { ecken: 3 })],
      ['Mit 4 Stäbchen wird es ein Viereck: 4 Seiten und 4 Ecken.', staebchen(VIER)]
    ],
    gen: [
      (s, r) => {
        const [f, n] = aus(r, [[['dreieck', 3], ['quadrat', 4], ['rechteck', 4], ['ldreieck', 3], ['kreis', 0]], [['raute', 4], ['trapez', 4], ['fuenfeck', 5], ['sechseck', 6], ['drachen', 4], ['parallelogramm', 4]], [['achteck', 8], ['stern', 10], ['pfeil', 7], ['sechseck', 6], ['fuenfeck', 5]]][s - 1]);
        const c = aus(r, BUNT), d = s === 1 || !n ? 0 : aus(r, [0, 0, 90, 180]), seiten = n && r() < .4, was = seiten ? 'Seiten' : 'Ecken', eine = seiten ? 'Seite' : 'Ecke', pic = form({ f, c, d });
        if (!n) return zahl('Wie viele Ecken hat diese Form?', 0, 'Ecken', 'An einer Ecke biegt der Rand scharf ab. Findest du so eine Stelle?', 'Der Kreis ist überall rund. Er hat 0 Ecken.', pic, { fallen: [[1, 'begriff', 'Ein Kreis ist überall rund. Er hat keine Ecke.']] });
        return zahl(`Wie viele ${was} hat diese Form?`, n, was, 'Fahre mit dem Finger außen herum. Merke dir, wo du anfängst.', `Einmal außen herum gezählt: Die Form hat ${n} ${was}.${ECKNAME[n] ? ` Sie ist ein ${ECKNAME[n]}.` : ''}`, pic,
          { fallen: [...(f === 'stern' ? [[5, 'ablesen', seiten ? 'Du hast nur die Zacken gezählt. Jede Zacke hat zwei Seiten.' : 'Du hast nur die Spitzen gezählt. Dazwischen liegen auch Ecken.']] : []), [n + 1, 'ablesen', `Du hast eine ${eine} doppelt gezählt. Merke dir, wo du anfängst.`], [n - 1, 'ablesen', `Eine ${eine} fehlt noch. Fahre einmal ganz herum.`]] });
      },
      (s, r) => {
        const [f, n] = aus(r, [[['dreieck', 3], ['ldreieck', 3], ['quadrat', 4], ['rechteck', 4]], [['raute', 4], ['trapez', 4], ['drachen', 4], ['parallelogramm', 4], ['fuenfeck', 5], ['dreieck', 3]], [['sechseck', 6], ['fuenfeck', 5], ['trapez', 4], ['ldreieck', 3], ['drachen', 4]]][s - 1]);
        const andere = mische(r, [3, 4, 5, 6].filter(k => k !== n && Math.abs(k - n) <= 2)).slice(0, 2);
        return wahl(r, 'Wie heißt diese Form?', ECKNAME[n], andere.map(k => [ECKNAME[k], 'begriff', 'Zähle die Ecken noch einmal. Tippe dabei jede Ecke an.']), 'Zähle die Ecken. Die Zahl steckt im Namen.', `Die Form hat ${n} Ecken. Also ist sie ein ${ECKNAME[n]}. Das gilt auch, wenn sie schief liegt.`, form({ f, c: aus(r, BUNT), d: aus(r, s === 1 ? [0, 180] : [0, 90, 180, 270]) }));
      },
      (s, r) => {
        const n = s + 3, drei = r() < .4, V = s === 1 ? ['quadrat', 'rechteck'] : ['quadrat', 'rechteck', 'raute', 'trapez', 'drachen', 'parallelogramm'], D = s === 1 ? ['dreieck'] : ['dreieck', 'ldreieck'], ziel = drei ? D : V;
        const k = z(r, drei ? 1 : 2, drei ? 3 : n - 1), rest = mische(r, ['kreis', 'fuenfeck', 'sechseck', 'oval', ...(drei ? V : D)]), da = mische(r, [...Array.from({ length: k }, (_, i) => mische(r, ziel)[i % ziel.length]), ...rest.slice(0, n - k)]);
        const schlicht = da.filter(f => drei ? f === 'dreieck' : f === 'quadrat' || f === 'rechteck').length, name = drei ? 'Dreiecke' : 'Vierecke';
        return zahl(`Wie viele ${name} siehst du?`, k, name, `Zähle bei jeder Form die Ecken. ${name} haben ${drei ? 3 : 4}.`, `${k === 1 ? 'Eine Form hat' : `${k} Formen haben`} genau ${drei ? 3 : 4} Ecken. Nur diese zählen als ${name}.`, form(...da.map(f => ({ f, c: aus(r, BUNT), d: s === 3 ? aus(r, [0, 0, 180]) : 0 }))),
          { fallen: [[schlicht, 'begriff', drei ? 'Auch ein schiefes Dreieck hat 3 Ecken. Es zählt mit.' : 'Auch schiefe Formen mit 4 Ecken sind Vierecke.'], [n, 'ablesen', `Das sind alle Formen. Gefragt sind nur die ${name}.`]] });
      },
      (s, r) => {
        const F = { 3: 'dreieck', 4: 'quadrat', 5: 'fuenfeck', 6: 'sechseck', 8: 'achteck' }, [kind, er] = aus(r, KINDER);
        if (s === 1) { const n = aus(r, [3, 4, 5, 6, 8]); return zahl(`Eine Form hat ${n} Ecken. Wie viele Seiten hat sie?`, n, 'Seiten', 'Von jeder Ecke läuft eine Seite zur nächsten Ecke.', `Ecken und Seiten sind gleich viele: ${n} Ecken, ${n} Seiten.`, form({ f: F[n], c: aus(r, BUNT) }), { fallen: [[n - 1, 'regel', 'Von der letzten Ecke zurück zur ersten läuft auch eine Seite.'], [n + 1, 'regel', 'Ecken und Seiten sind gleich viele. Zähle im Bild nach.']] }); }
        if (s === 2) { const n = aus(r, [3, 4, 5, 6]); return zahl(`${kind} legt ein ${ECKNAME[n]} aus Stäbchen. Jede Seite ist 1 Stäbchen. Wie viele Stäbchen sind es?`, n, 'Stäbchen', `Wie viele Ecken hat ein ${ECKNAME[n]}? So viele Seiten hat es auch.`, `Ein ${ECKNAME[n]} hat ${n} Ecken und ${n} Seiten. Das sind ${n} Stäbchen.`, form({ f: F[n], c: aus(r, BUNT) }), { fallen: [[n - 1, 'regel', 'Ein Stäbchen fehlt noch. Die Form muss ganz zu sein.'], [n + 1, 'regel', 'Ecken und Seiten sind gleich viele. Zähle im Bild nach.']] }); }
        const [a, b] = mische(r, [3, 4, 5, 6]);
        return zahl(`${kind} legt ein ${ECKNAME[a]} aus Stäbchen. Daneben legt ${er} ein ${ECKNAME[b]}. Wie viele Stäbchen sind es zusammen?`, a + b, 'Stäbchen', 'Jede Seite ist 1 Stäbchen. Zähle erst jede Form für sich.', `Das ${ECKNAME[a]} braucht ${a} Stäbchen, das ${ECKNAME[b]} braucht ${b}. ${a} + ${b} = ${a + b}.`, form({ f: F[a], c: 'gelb' }, { f: F[b], c: 'blau' }),
          { fallen: [[a, 'schritt', `Das ist nur das ${ECKNAME[a]}. Das ${ECKNAME[b]} braucht auch Stäbchen.`], [b, 'schritt', `Das ist nur das ${ECKNAME[b]}. Das ${ECKNAME[a]} braucht auch Stäbchen.`]], schritte: [[`Wie viele Stäbchen braucht das ${ECKNAME[a]}?`, a], [`Das ${ECKNAME[b]} braucht ${b}. Wie viele sind es zusammen?`, a + b]] });
      }
    ]
  });

  // ---------- Klasse 2: Rollen, kippen, stapeln ----------
  const bogen = (cx, cy, rx, ry, a0, a1, n = 10) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return [r2(cx + rx * Math.cos(a)), r2(cy + ry * Math.sin(a))]; });
  /** Dose von der Seite. Liegend zeigt ihr flacher Kreis nach rechts, stehend nach oben. Das Körperbild kann keine liegende Dose zeigen. */
  const dose = (x, y, liegt) => liegt ? [[[...bogen(x, y, .5, 1.1, 90, 270), ...bogen(x + 3, y, .5, 1.1, -90, 90)], 'green'], [bogen(x + 3, y, .5, 1.1, 0, 360, 20), 'gelb']] : [[[...bogen(x, y, 1.1, .5, 180, 360), ...bogen(x, y + 3, 1.1, .5, 0, 180)], 'green'], [bogen(x, y + 3, 1.1, .5, 0, 360, 20), 'gelb']];
  const DOSEN = { k: 'figur', nogrid: true, label: 'Eine Dose liegt und rollt, eine Dose steht fest', poly: [...dose(1, 2.1, true), ...dose(7.6, 1, false)], lab: [[2.5, 0, 'liegt: rollt'], [7.6, -.4, 'steht fest']] };
  const ABDRUCK = { k: 'figur', nogrid: true, label: 'Abdruck der Kugel: ein Punkt. Abdruck der liegenden Dose: ein Strich', poly: [[bogen(2, 2, .16, .16, 0, 360, 12), 'pink'], [[[5, 2], [8, 2]]]], lab: [[2, .6, 'Kugel'], [6.5, .6, 'Dose liegt']] };
  const KEIN = { Kugel: 'Eine Kugel ist überall rund. Sie hat keine flache Seite.', Zylinder: 'Ein Zylinder hat zwei flache Kreise und eine runde Seite.', 'Würfel': 'Ein Würfel hat nur flache Seiten. Alle sind gleich große Quadrate.', Quader: 'Ein Quader hat nur flache Seiten und 8 Ecken.' };
  Fertig('formen2.koerper', {
    merk: 'Runde Körper rollen. Körper mit flachen Seiten kippen und lassen sich stapeln.',
    clip: [
      ['Emil baut eine Rampe. Was rollt hinunter?', koerper('Kugel', 'Würfel')],
      ['Die Kugel rollt. Sie ist überall rund.', koerper('Kugel')],
      ['Der Würfel rollt nicht. Seine Seiten sind flach. Er kippt nur.', koerper('Würfel')],
      ['Die Dose ist ein Zylinder. Kann sie rollen?', koerper('Zylinder'), { frage: ['ja, wenn sie liegt', 'nein, nie'], ok: 0 }],
      ['Liegend rollt sie auf der runden Seite. Stehend steht sie fest.', DOSEN],
      ['Auf flache Seiten kannst du stapeln. Auf die Kugel nicht.', tab(['', 'rollt', 'stapeln'], ['Kugel', 'ja', 'nein'], ['Zylinder', 'ja', 'ja'], ['Würfel', 'nein', 'ja'], ['Quader', 'nein', 'ja'])]
    ],
    zeig: [
      ['Rollt ein Schuhkarton die Rampe hinunter? Er ist ein Quader.', koerper('Quader')],
      ['Schau auf seine Seiten. Alle sind flach. Keine ist rund.', koerper('Quader')],
      ['Ohne runde Seite rollt nichts. Der Quader kippt oder rutscht nur.', big(['rund: rollt', 'flach: kippt'])],
      ['Flache Seiten liegen fest. Darum kannst du Quader gut stapeln.', koerper('Quader', 'Würfel')]
    ],
    anders: [
      ['Tauche die Körper in Farbe. Drücke sie auf Papier wie einen Stempel.', koerper('Würfel', 'Zylinder', 'Kugel')],
      ['Der Würfel stempelt ein Quadrat. Die stehende Dose stempelt einen Kreis.', form({ f: 'quadrat', c: 'blau', cap: 'Würfel' }, { f: 'kreis', c: 'green', cap: 'Zylinder' })],
      ['Die Kugel stempelt nur einen Punkt. Die liegende Dose nur einen Strich.', ABDRUCK],
      ['Große Fläche: Der Körper steht fest. Punkt oder Strich: Er rollt.', tab(['Abdruck', 'Körper'], ['Fläche', 'steht fest'], ['Strich', 'rollt'], ['Punkt', 'rollt'])]
    ],
    gen: [
      (s, r) => {
        const k = aus(r, ['Würfel', 'Quader']);
        const [q, gut, why, f] = aus(r, [[
          ['Welcher Körper rollt in jede Richtung?', 'Kugel', 'Die Kugel ist überall rund. Darum rollt sie in jede Richtung.', [['Zylinder', 'Der Zylinder rollt nur liegend. Und nur geradeaus.'], [k, `Der ${k} hat nur flache Seiten. Er kippt.`]]],
          ['Welcher Körper kann nicht rollen?', k, `Der ${k} hat nur flache Seiten. Er kann nur kippen oder rutschen.`, [['Kugel', 'Die Kugel ist überall rund. Sie rollt immer.'], ['Zylinder', 'Liegt der Zylinder auf der runden Seite, rollt er.']]]
        ], [
          ['Welcher Körper kann rollen und auch fest stehen?', 'Zylinder', 'Der Zylinder rollt liegend. Auf seinen flachen Kreisen steht er fest.', [['Kugel', 'Die Kugel rollt, aber sie steht nie fest.'], [k, `Der ${k} steht fest, aber er rollt nicht.`]]],
          ['Auf welchen Körper kannst du nichts stapeln?', 'Kugel', 'Die Kugel hat keine flache Seite. Alles rutscht herunter.', [['Zylinder', 'Stehend hat der Zylinder oben eine flache Seite.'], [k, `Der ${k} hat oben eine flache Seite. Darauf kannst du stapeln.`]]],
          ['Die Rampe ist schief. Welcher Körper rollt nie hinunter?', k, `Der ${k} hat nur flache Seiten. Darum rollt er nie.`, [['Kugel', 'Die Kugel rollt sofort los.'], ['Zylinder', 'Liegend rollt der Zylinder los.']]]
        ], [
          ['Welcher Körper hat zwei flache Seiten und eine runde?', 'Zylinder', 'Der Zylinder hat oben und unten einen flachen Kreis. Rundherum ist er rund.', [['Kugel', 'Die Kugel hat gar keine flache Seite.'], [k, `Der ${k} hat nur flache Seiten. Es sind 6.`]]],
          ['Welcher Körper hat gar keine flache Seite?', 'Kugel', 'Die Kugel ist überall rund. Eine flache Seite gibt es nicht.', [['Zylinder', 'Der Zylinder hat oben und unten einen flachen Kreis.'], [k, `Der ${k} hat nur flache Seiten.`]]],
          ['Welcher Körper hat nur flache Seiten?', k, `Der ${k} hat 6 flache Seiten. Nichts an ihm ist rund.`, [['Kugel', 'Die Kugel ist überall rund.'], ['Zylinder', 'Der Zylinder ist rundherum rund. Nur oben und unten ist er flach.']]],
          ['Du willst einen hohen Turm bauen. Welcher Körper gehört ganz nach oben?', 'Kugel', 'Auf der Kugel hält nichts. Sie kann nur ganz oben liegen.', [['Zylinder', 'Auf den stehenden Zylinder passt noch etwas. Er muss nicht nach oben.'], [k, `Auf den ${k} passt noch etwas. Er muss nicht nach oben.`]]]
        ]][s - 1]);
        return wahl(r, q, gut, f.map(([name, satz]) => [name, 'begriff', satz]), 'Schau auf die Seiten: Welche sind rund, welche sind flach?', why, koerper(...mische(r, ['Kugel', 'Zylinder', k])));
      },
      (s, r) => {
        const [ding, gut] = aus(r, [[['Ein Ball', 'Kugel'], ['Eine Dose', 'Zylinder'], ['Ein Spielwürfel', 'Würfel'], ['Ein Schuhkarton', 'Quader'], ['Eine Murmel', 'Kugel']], [['Eine Orange', 'Kugel'], ['Eine Kerze', 'Zylinder'], ['Ein Buch', 'Quader'], ['Ein Ziegelstein', 'Quader'], ['Ein Zauberwürfel', 'Würfel'], ['Eine Erbse', 'Kugel'], ['Eine Rolle Küchenpapier', 'Zylinder']], [['Eine Seifenblase', 'Kugel'], ['Ein Baumstamm', 'Zylinder'], ['Eine Streichholzschachtel', 'Quader'], ['Ein Schrank', 'Quader'], ['Eine Batterie', 'Zylinder'], ['Ein Eiswürfel', 'Würfel'], ['Eine Perle', 'Kugel'], ['Eine Milchpackung', 'Quader']]][s - 1]);
        // Ein Würfel ist auch ein besonderer Quader. Darum steht der Quader nie als falsche Antwort neben dem Würfel.
        const f = mische(r, ['Kugel', 'Zylinder', 'Würfel', 'Quader'].filter(n => n !== gut && !(gut === 'Würfel' && n === 'Quader'))).slice(0, 2);
        const why = { Kugel: 'ist überall rund. Das ist eine Kugel.', Zylinder: 'hat zwei flache Kreise und ist rundherum rund. Das ist ein Zylinder.', 'Würfel': 'hat nur flache Seiten, alle gleich groß. Das ist ein Würfel.', Quader: 'hat nur flache Seiten, aber nicht alle sind gleich groß. Das ist ein Quader.' }[gut];
        return wahl(r, `${ding}. Welcher Körper ist das?`, gut, f.map(n => [n, 'begriff', KEIN[n]]), 'Hat das Ding runde Seiten, flache Seiten oder beides?', `${ding} ${why}`, koerper(...mische(r, [gut, ...f])));
      },
      (s, r) => {
        const n = s === 1 ? 3 : 4, l = mische(r, ['Zylinder', ...mische(r, ['Kugel', 'Würfel', 'Quader', ...(s > 1 ? ['Kugel', 'Zylinder', 'Würfel'] : [])]).slice(0, n - 1)]), anz = k => l.filter(x => x === k).length, roll = s < 3 || r() < .5;
        const a = roll ? anz('Kugel') + anz('Zylinder') : n - anz('Kugel');
        return zahl(roll ? 'Wie viele dieser Körper können rollen?' : 'Auf wie viele dieser Körper kannst du etwas stapeln?', a, 'Körper', roll ? 'Rollen kann jeder Körper mit einer runden Seite.' : 'Stapeln kannst du auf jeder flachen Seite.', roll ? `Kugel und Zylinder haben eine runde Seite. Davon gibt es hier ${a}.` : `Nur auf der Kugel hält nichts. Auf ${a} Körpern kannst du stapeln.`, koerper(...l),
          { fallen: roll ? [[anz('Kugel'), 'begriff', 'Der Zylinder rollt auch, wenn er auf der runden Seite liegt.'], [n, 'ablesen', 'Würfel und Quader haben nur flache Seiten. Sie rollen nicht.']] : [[n - anz('Kugel') - anz('Zylinder'), 'begriff', 'Der Zylinder hat auch flache Seiten. Stehend trägt er etwas.'], [n, 'ablesen', 'Auf der Kugel bleibt nichts liegen. Sie hat keine flache Seite.']] });
      }
    ]
  });

  // ---------- Klasse 2: Spiegeln ----------
  /** Zusammenhängendes Muster aus n Kästchen, das an der Spiegellinie beginnt. Feld bw mal bh, Linie rechts davon (oder unten, wenn quer). */
  const muster = (r, bw, bh, n, quer) => {
    const da = [quer ? [z(r, 0, bw - 1), bh - 1] : [bw - 1, z(r, 0, bh - 1)]], hat = (x, y) => da.some(c => c[0] === x && c[1] === y);
    for (let i = 0; da.length < n && i < 300; i++) { const [x, y] = aus(r, da), [dx, dy] = aus(r, [[1, 0], [-1, 0], [0, 1], [0, -1]]), u = x + dx, v = y + dy; if (u >= 0 && u < bw && v >= 0 && v < bh && !hat(u, v)) da.push([u, v]); }
    return da;
  };
  const farbig = (l, c) => l.map(k => [k[0], k[1], c]);
  const SP = [[2, 0, 'gelb'], [2, 1, 'gelb'], [1, 1, 'green'], [0, 2, 'blau']], SPB = [[3, 0, 'gelb'], [3, 1, 'gelb'], [4, 1, 'green'], [5, 2, 'blau']], LINKS = [[2, 0], [2, 1], [1, 1], [0, 1]], RECHTS = [[3, 0], [3, 1], [4, 1], [5, 1]];
  Fertig('formen2.spiegel', {
    merk: 'Das Spiegelbild liegt gleich weit vom Spiegel weg. Nur auf der anderen Seite.',
    clip: [
      ['Lena stellt einen Spiegel an ihr Muster.', R(6, 3, SP, { achse: ['v', 3] })],
      ['Die rote Linie ist der Spiegel. Rechts ist das Spiegelbild.', R(6, 3, [...SP, ...SPB], { achse: ['v', 3] })],
      ['Gelb liegt direkt am Spiegel. Sein Bild auch.', R(6, 3, [SP[0], SP[1], SPB[0], SPB[1]], { achse: ['v', 3] })],
      ['Blau ist das dritte Kästchen vom Spiegel. Und sein Bild?', R(6, 3, [SP[3]], { achse: ['v', 3], dinge: [[3, 2, '?'], [5, 2, '?']] }), { frage: ['auch das dritte', 'das erste'], ok: 0 }],
      ['Auch das dritte. Gleich weit weg, nur gegenüber.', R(6, 3, [SP[3], SPB[3]], { achse: ['v', 3] })],
      ['Falte am Spiegel: Jedes Kästchen trifft sein Bild.', R(6, 3, [...SP, ...SPB], { achse: ['v', 3] })]
    ],
    zeig: [
      ['Wir spiegeln die blaue Figur. Die rote Linie ist der Spiegel.', R(6, 2, farbig(LINKS, 'blau'), { achse: ['v', 3] })],
      ['Fang am Spiegel an. Oben liegt ein Kästchen direkt an der Linie.', R(6, 2, [[2, 0, 'gelb'], ...farbig(LINKS.slice(1), 'blau')], { achse: ['v', 3] })],
      ['Sein Bild liegt auch direkt an der Linie. In derselben Reihe.', R(6, 2, [[2, 0, 'gelb'], [3, 0, 'gelb'], ...farbig(LINKS.slice(1), 'blau')], { achse: ['v', 3] })],
      ['Unten: Das erste, das zweite und das dritte Kästchen vom Spiegel aus.', R(6, 2, [...farbig(LINKS, 'blau'), [3, 0, 'blau'], [3, 1, 'gelb'], [4, 1, 'gelb'], [5, 1, 'gelb']], { achse: ['v', 3] })],
      ['Fertig. Falte in Gedanken: Beide Seiten liegen genau aufeinander.', R(6, 2, farbig([...LINKS, ...RECHTS], 'blau'), { achse: ['v', 3] })]
    ],
    anders: [
      ['Male einen Klecks auf ein Blatt. Falte das Blatt an der roten Linie.', R(6, 3, [[1, 0, 'lila'], [1, 1, 'lila'], [2, 1, 'lila']], { achse: ['v', 3] })],
      ['Drück fest. Der Klecks druckt sich auf der anderen Seite ab.', R(6, 3, [[1, 0, 'lila'], [1, 1, 'lila'], [2, 1, 'lila']], { achse: ['v', 3], dinge: [[3, 1, '?'], [4, 1, '?'], [4, 0, '?']] })],
      ['Klapp auf. Der Abdruck ist das Spiegelbild. Er liegt genau gegenüber.', R(6, 3, [[1, 0, 'lila'], [1, 1, 'lila'], [2, 1, 'lila'], [3, 1, 'lila'], [4, 1, 'lila'], [4, 0, 'lila']], { achse: ['v', 3] })]
    ],
    gen: [
      (s, r) => {
        const quer = s === 3 && r() < .5, [w, h] = s === 1 ? [4, 3] : s === 2 ? [6, 3] : quer ? [4, 6] : [6, 4], m = muster(r, quer ? w : w / 2, quer ? h / 2 : h, s + 2 + z(r, 0, 1), quer);
        return T('male', quer ? 'Der Spiegel liegt quer. Male das Spiegelbild unten an.' : 'Male das Spiegelbild auf der rechten Seite an.', 'Fang an der roten Linie an. Das Spiegelbild liegt gleich weit weg.', 'Jedes Kästchen hat sein Bild gleich weit vom Spiegel, auf der anderen Seite.', { w, h, zellen: farbig(m, 'blau'), achse: quer ? ['h', h / 2] : ['v', w / 2], answer: m.map(([x, y]) => quer ? [x, h - 1 - y] : [w - 1 - x, y]) });
      },
      (s, r) => {
        const quer = s === 3 && r() < .5, h = s === 1 ? 2 : 3, a = aus(r, [0, 2]), b = z(r, 0, quer ? 3 : h - 1), b2 = aus(r, [...Array(quer ? 4 : h).keys()].filter(i => i !== b));
        // a: Abstand zur Linie (0 = das dritte Kästchen, 2 = direkt an der Linie), b: Reihe oder Spalte
        const zu = (u, v) => quer ? [v, u] : [u, v], orte = [zu(5 - a, b), zu(a + 3, b), zu(5 - a, b2)].map((c, i) => [...c, i]).sort((p, q) => p[1] - q[1] || p[0] - q[0]), L = i => 'ABC'[orte.findIndex(o => o[2] === i)];
        return wahl(r, quer ? 'Der Spiegel liegt quer. Wo ist das Spiegelbild vom blauen Kästchen?' : 'Wo ist das Spiegelbild vom blauen Kästchen?', L(0), [[L(1), 'regel', 'Das ist verschoben, nicht gespiegelt. Zähle die Kästchen bis zur roten Linie.'], [L(2), 'ablesen', quer ? 'Das Spiegelbild bleibt in derselben Spalte.' : 'Das Spiegelbild bleibt in derselben Reihe.']],
          'Zähle vom blauen Kästchen bis zur roten Linie. Auf der anderen Seite ist es gleich weit.', `Von der Linie aus ist das blaue Kästchen das ${a ? 'erste' : 'dritte'}. Sein Spiegelbild ${L(0)} ist auf der anderen Seite auch das ${a ? 'erste' : 'dritte'}.`,
          R(quer ? 4 : 6, quer ? 6 : h, [[...zu(a, b), 'blau']], { achse: [quer ? 'h' : 'v', 3], dinge: orte.map(([x, y], i) => [x, y, 'ABC'[i]]) }));
      },
      (s, r) => {
        const [w, h] = s === 1 ? [4, 3] : s === 2 ? [6, 3] : [6, 4], m = muster(r, w / 2, h, s === 1 ? z(r, 2, 4) : s === 2 ? z(r, 4, 6) : z(r, 6, 9)), k = m.length;
        return zahl(`Links sind ${k} Kästchen bunt. Wie viele sind es mit dem Spiegelbild?`, 2 * k, 'Kästchen', 'Das Spiegelbild hat genauso viele Kästchen wie das Muster links.', `Links ${k}, im Spiegelbild noch einmal ${k}: ${k} + ${k} = ${2 * k}.`, R(w, h, farbig(m, aus(r, BUNT)), { achse: ['v', w / 2] }),
          { fallen: [[k, 'schritt', 'Das ist nur die linke Seite. Das Spiegelbild kommt noch dazu.']], schritte: [['Wie viele Kästchen hat das Spiegelbild?', k], [`Wie viel ist ${k} + ${k}?`, 2 * k]] });
      },
      (s, r) => {
        const [w, h] = s === 1 ? [4, 3] : [6, s + 1], m = muster(r, w / 2, h, s + 1 + z(r, 0, 1)), echt = m.map(([x, y]) => [w - 1 - x, y]), schieb = m.map(([x, y]) => [x + w / 2, y]);
        const geht = !echt.every(c => schieb.some(d => d[0] === c[0] && d[1] === c[1])), ok = !geht || r() < .45, [kind] = aus(r, KINDER);
        return wahl(r, `${kind} hat das blaue Muster gespiegelt. Stimmt das gelbe Spiegelbild?`, ok ? 'Ja, es stimmt' : 'Nein, es stimmt nicht', [ok ? ['Nein, es stimmt nicht', 'ablesen', 'Prüfe jedes Kästchen: Es liegt gleich weit von der Linie weg wie sein Bild.'] : ['Ja, es stimmt', 'regel', 'Das Muster wurde nur verschoben. Zähle bis zur Linie. Blau und Gelb müssen gleich weit weg sein.']],
          'Prüfe Reihe für Reihe. Zähle die Kästchen bis zur Linie. Sind Blau und Gelb gleich weit weg?', ok ? 'Jedes gelbe Kästchen liegt gleich weit von der Linie weg wie sein blaues Gegenstück.' : 'Hier wurde verschoben. Beim Spiegeln liegt das Bild gleich weit von der Linie weg, nur auf der anderen Seite.',
          R(w, h, [...farbig(m, 'blau'), ...farbig(ok ? echt : schieb, 'gelb')], { achse: ['v', w / 2] }));
      }
    ]
  });

  // ---------- Klasse 2: Symmetrisch oder nicht? ----------
  // Figuren im Kästchengitter. ax: Faltlinie. Die ersten fünf sind symmetrisch.
  const FIG = {
    tanne: { p: [[3, 0], [5, 0], [5, 1], [7, 1], [5, 3], [6, 3], [4, 5], [2, 3], [3, 3], [1, 1], [3, 1]], ax: 4, name: 'Die Tanne' },
    haus: { p: [[1, 0], [7, 0], [7, 3], [4, 5], [1, 3]], ax: 4, name: 'Das Haus' },
    pfeil: { p: [[3, 0], [5, 0], [5, 3], [7, 3], [4, 6], [1, 3], [3, 3]], ax: 4, name: 'Der Pfeil' },
    herz: { p: [[4, 0], [7, 3], [7, 4], [6, 5], [5, 5], [4, 4], [3, 5], [2, 5], [1, 4], [1, 3]], ax: 4, name: 'Das Herz' },
    falter: { p: [[4, 1], [6, 0], [7, 1], [7, 4], [6, 5], [4, 3], [2, 5], [1, 4], [1, 1], [2, 0]], ax: 4, name: 'Der Schmetterling' },
    fahne: { p: [[3, 0], [4, 0], [4, 3], [7, 4], [4, 5], [3, 5]], ax: 3.5, name: 'Die Fahne', warum: 'Das Tuch der Fahne hängt nur auf einer Seite der Linie.' },
    stiefel: { p: [[2, 0], [7, 0], [7, 2], [4, 2], [4, 5], [2, 5]], ax: 4.5, name: 'Der Stiefel', warum: 'Der Stiefel hat nur auf einer Seite eine Spitze.' },
    schief: { p: [[1, 0], [7, 0], [7, 3], [6, 5], [1, 3]], ax: 4, name: 'Das schiefe Haus', warum: 'Die Dachspitze liegt nicht auf der Linie. Eine Dachseite ist länger.' },
    treppe: { p: [[1, 0], [7, 0], [7, 1], [5, 1], [5, 2], [3, 2], [3, 3], [1, 3]], ax: 4, name: 'Die Treppe', warum: 'Die Treppe hat nur auf einer Seite Stufen.' }
  };
  const HALB = [[4, 0], [3, 0], [3, 1], [1, 1], [3, 3], [2, 3], [4, 5]];
  /** Figur mit roter Faltlinie. quer: Figur liegt auf der Seite, daneben: Linie um so viel verschoben, marken: Ecken hervorheben */
  const faltbild = (name, { c = 'green', quer, daneben = 0, marken = [], p = FIG[name].p, linie = true } = {}) => {
    const dreh = ([x, y]) => quer ? [y, x] : [x, y], hoch = Math.max(...p.map(q => q[1])), ax = FIG[name].ax + daneben;
    return { k: 'figur', label: FIG[name].name.replace(/^\S+ /, ''), poly: [[p.map(dreh), c], ...marken.map(q => marke(...dreh(q)))], dash: linie ? [[dreh([ax, -.5]), dreh([ax, hoch + .5])]] : [] };
  };
  Fertig('formen2.achse', {
    merk: 'Falte in Gedanken. Beide Hälften passen genau? Dann ist die Figur symmetrisch.',
    clip: [
      ['Ida faltet ein Blatt. Sie schneidet eine halbe Tanne aus.', faltbild('tanne', { p: HALB })],
      ['Sie klappt auf. Eine ganze Tanne!', faltbild('tanne')],
      ['Links und rechts sind gleich. Das heißt symmetrisch.', faltbild('tanne', { marken: [[1, 1], [7, 1]] })],
      ['Die Faltlinie in der Mitte heißt Spiegelachse.', faltbild('tanne')],
      ['Und die Fahne? Falte in Gedanken an der roten Linie.', faltbild('fahne', { c: 'pink' }), { frage: ['passt genau', 'passt nicht'], ok: 1 }],
      ['Die Hälften passen nicht. Die Fahne ist nicht symmetrisch.', faltbild('fahne', { c: 'pink' })]
    ],
    zeig: [
      ['Ist der Schmetterling symmetrisch? Die rote Linie ist die Faltlinie.', faltbild('falter', { c: 'blau' })],
      ['Schau auf die markierte Ecke links. Sie ist 3 Kästchen von der Linie weg.', faltbild('falter', { c: 'blau', marken: [[1, 1]] })],
      ['Rechts liegt eine Ecke auf gleicher Höhe. Auch 3 Kästchen weit weg.', faltbild('falter', { c: 'blau', marken: [[1, 1], [7, 1]] })],
      ['So ist es bei jeder Ecke. Beim Falten liegt alles genau aufeinander.', faltbild('falter', { c: 'blau', marken: [[1, 4], [7, 4], [2, 5], [6, 5]] })],
      ['Der Schmetterling ist symmetrisch. Die Linie ist seine Spiegelachse.', faltbild('falter', { c: 'blau' })]
    ],
    anders: [
      ['Stell einen Spiegel auf die rote Linie. Schau von links hinein.', faltbild('tanne', { p: HALB })],
      ['Siehst du wieder die ganze Tanne? Dann ist sie symmetrisch.', faltbild('tanne')],
      ['Beim schiefen Haus zeigt der Spiegel ein anderes Haus. Es ist nicht symmetrisch.', faltbild('schief', { c: 'gelb' })]
    ],
    gen: [
      (s, r) => {
        const art = s === 3 && r() < .3 ? 'daneben' : r() < .5 ? 'ja' : 'nein', name = aus(r, art === 'nein' ? ['fahne', 'stiefel', 'schief', 'treppe'] : ['tanne', 'haus', 'pfeil', 'herz', 'falter']), F = FIG[name];
        const warum = art === 'daneben' ? 'Die Linie liegt nicht in der Mitte. Ein Teil ist größer als der andere.' : F.warum;
        return wahl(r, 'Falte in Gedanken an der roten Linie. Passen beide Hälften genau aufeinander?', art === 'ja' ? 'Ja' : 'Nein', [art === 'ja' ? ['Nein', 'ablesen', 'Zähle nach: Jede Ecke hat ein Gegenstück, gleich weit von der Linie weg.'] : ['Ja', 'ablesen', warum]],
          'Such dir eine Ecke. Hat sie auf der anderen Seite ein Gegenstück?', art === 'ja' ? `${F.name} ist symmetrisch: Jede Ecke hat ein Gegenstück, gleich weit von der Linie weg.` : `${warum} Die Hälften passen nicht aufeinander.`,
          faltbild(name, { c: aus(r, FARBEN), quer: s > 1 && r() < .4, daneben: art === 'daneben' ? aus(r, [-1, 1]) : 0 }));
      },
      (s, r) => {
        const quer = s === 3, gut = aus(r, quer ? ['C', 'D', 'E'] : ['A', 'M', 'T', 'U', 'V', 'W', 'Y']), f = mische(r, s === 1 ? ['F', 'G', 'J', 'L', 'P', 'R'] : ['F', 'G', 'J', 'L', 'P', 'R', 'N', 'S', 'Z']).slice(0, 2);
        return wahl(r, 'Welcher Buchstabe ist symmetrisch?', gut, f.map(b => [b, 'ablesen', 'NSZ'.includes(b) ? `Das ${b} sieht auf dem Kopf gleich aus. Beim Falten passen die Hälften aber nicht.` : `Falte das ${b} in Gedanken. Die beiden Hälften sehen verschieden aus.`]),
          quer ? 'Die Faltlinie kann auch quer liegen. Probiere beide Richtungen.' : 'Denk dir eine Faltlinie von oben nach unten. Sehen links und rechts gleich aus?', quer ? `Beim ${gut} läuft die Faltlinie quer. Oben und unten sehen gleich aus.` : `Beim ${gut} läuft die Faltlinie von oben nach unten. Links und rechts sehen gleich aus.`, big(mische(r, [gut, ...f]).join('\u2003')));
      },
      (s, r) => {
        const [w, h] = s === 1 ? [4, 3] : s === 2 ? [6, 3] : [6, 4], m = mische(r, muster(r, w / 2, h, s + 2 + z(r, 0, 1))), fehlt = z(r, s === 1 ? 1 : 2, Math.min(m.length - 1, s + 1)), sp = ([x, y]) => [w - 1 - x, y];
        // Stufe 3: Es fehlen Kästchen auf beiden Seiten, aber nie beide Partner.
        const soll = m.slice(0, fehlt).map(c => s === 3 && r() < .4 ? c : sp(c)), da = [...m, ...m.map(sp)].filter(c => !soll.some(d => d[0] === c[0] && d[1] === c[1]));
        return T('male', 'Das Muster soll symmetrisch werden. Male nur die fehlenden Kästchen an.', 'Jedes bunte Kästchen braucht ein Gegenstück auf der anderen Seite der Linie.', 'Jetzt passt beim Falten jedes Kästchen genau auf sein Gegenstück.', { w, h, zellen: farbig(da, 'green'), c: 'green', achse: ['v', w / 2], answer: soll });
      },
      (s, r) => {
        const [w, h] = s === 1 ? [4, 3] : s === 2 ? [6, 3] : [6, 4], m = muster(r, w / 2, h, s === 1 ? z(r, 3, 4) : s === 2 ? z(r, 5, 6) : z(r, 7, 9)), n = m.length, fehlt = z(r, 1, Math.min(n - 1, s + 1)), da = mische(r, m.map(([x, y]) => [w - 1 - x, y])).slice(fehlt);
        return zahl('Das Muster soll symmetrisch werden. Wie viele Kästchen fehlen rechts noch?', fehlt, 'Kästchen', 'Jedes Kästchen links braucht rechts ein Gegenstück. Welche haben noch keins?', `Links sind ${n} Kästchen bunt, rechts erst ${n - fehlt}. Es ${fehlt === 1 ? 'fehlt' : 'fehlen'} noch ${fehlt}.`, R(w, h, farbig([...m, ...da], aus(r, BUNT)), { achse: ['v', w / 2] }),
          { fallen: [[n, 'schritt', 'So viele sind links bunt. Rechts sind aber schon welche da.'], [n - fehlt, 'ablesen', 'So viele sind rechts schon bunt. Gefragt ist, wie viele noch fehlen.']] });
      }
    ]
  });

  // ---------- Klasse 2: Würfelgebäude ----------
  const bau = (plan, c = 'gelb') => ({ k: 'bau', plan, c });
  /** Zählt ein Gebäude aus. Versteckt ist ein Würfel, wenn über, vor und rechts neben ihm ein Würfel liegt. Gilt für Pläne, die nach vorn und rechts nicht höher werden. */
  const bauInfo = plan => {
    const H = (x, y) => (plan[y] || [])[x] || 0, versteckt = [0, 0, 0, 0];
    plan.forEach((reihe, y) => reihe.forEach((h, x) => { for (let k = 0; k + 1 < h; k++) if (H(x, y + 1) > k && H(x + 1, y) > k) versteckt[k]++; }));
    const alle = plan.flat().filter(Boolean);
    return { n: summe(alle), weg: summe(versteckt), versteckt, tuerme: alle.length, hoch: Math.max(...alle), zweite: alle.filter(h => h > 1).length, alle };
  };
  const gebaeude = (s, r) => {
    if (s === 1) for (;;) { const l = Array.from({ length: z(r, 2, 3) }, () => z(r, 1, 3)); if (summe(l) <= 6 && Math.max(...l) > 1) return r() < .6 ? [l] : l.map(h => [h]); }
    for (let i = 0; i < 300; i++) {
      const [Z, S] = s === 2 ? [2, 2] : aus(r, [[2, 3], [3, 2], [3, 3]]), p = [];
      for (let y = 0; y < Z; y++) { p.push([]); for (let x = 0; x < S; x++) p[y].push(x + y === 0 ? z(r, 2, 3) : z(r, x + y === 1 ? 1 : 0, Math.min(y ? p[y - 1][x] : 3, x ? p[y][x - 1] : 3))); }
      const b = bauInfo(p); if (s === 2 ? b.n <= 9 : b.n >= 8 && b.n <= 15 && b.weg >= 2) return p;
    }
    return s === 2 ? [[2, 1], [1, 1]] : [[3, 2, 1], [2, 1, 0], [1, 0, 0]];
  };
  const tuerme = b => `Turm für Turm: ${b.alle.join(' + ')} = ${b.n}`;
  Fertig('formen2.bauen', {
    merk: 'Zähle Turm für Turm. Unter jedem oberen Würfel liegt noch einer.',
    clip: [
      ['Noah baut mit Würfeln. Wie viele sind es?', bau([[2, 1], [1, 1]])],
      ['Du siehst 4 Würfel. Aber einer ist versteckt.', bau([[2, 1], [1, 1]])],
      ['Der obere Würfel schwebt nicht. Unter ihm liegt noch einer.', bau([[2]])],
      ['Zähle Turm für Turm. Der hohe Turm hat 2 Würfel.', bau([[2]])],
      ['Dazu kommen 3 einzelne Würfel. Wie viele sind es zusammen?', bau([[2, 1], [1, 1]]), { frage: ['4 Würfel', '5 Würfel'], ok: 1 }],
      ['2 + 1 + 1 + 1 = 5. Es sind 5 Würfel.', big('2 + 1 + 1 + 1 = 5')]
    ],
    zeig: [
      ['Wie viele Würfel sind es? Wir zählen Turm für Turm.', bau([[3, 2], [1, 1]], 'blau')],
      ['Hinten steht der höchste Turm: 3 Würfel übereinander.', bau([[3]], 'blau')],
      ['Rechts daneben stehen 2 Würfel übereinander.', bau([[3, 2]], 'blau')],
      ['Dazu kommen noch 2 einzelne Würfel.', bau([[3, 2], [1, 1]], 'blau')],
      ['3 + 2 + 1 + 1 = 7. Das Gebäude hat 7 Würfel.', big('3 + 2 + 1 + 1 = 7')]
    ],
    anders: [
      ['Zähle Stockwerk für Stockwerk, wie in einem Haus.', bau([[3, 2], [1, 1]], 'green')],
      ['Ganz unten liegen 4 Würfel. Das ist das erste Stockwerk.', bau([[1, 1], [1, 1]], 'green')],
      ['Nur 2 Türme gehen höher. Im zweiten Stockwerk liegen 2 Würfel. Ganz oben liegt 1.', bau([[3, 2]], 'green')],
      ['4 + 2 + 1 = 7. Wieder 7 Würfel.', big('4 + 2 + 1 = 7')]
    ],
    gen: [
      (s, r) => {
        const p = gebaeude(s, r), b = bauInfo(p);
        return zahl('Wie viele Würfel hat das Gebäude?', b.n, 'Würfel', s === 1 ? 'Zähle Turm für Turm, von unten nach oben.' : 'Kein Würfel schwebt. Unter jedem oberen Würfel liegt noch einer.', `${tuerme(b)} Würfel.`, bau(p, aus(r, BUNT)), {
          fallen: [...(b.weg ? [[b.n - b.weg, 'ablesen', b.weg === 1 ? 'Du hast nur die Würfel gezählt, die du siehst. Einer ist hinten unten versteckt.' : 'Du hast nur die Würfel gezählt, die du siehst. Hinten unten sind noch welche versteckt.']] : []), [b.tuerme, 'schritt', 'Du hast die Türme gezählt. Manche Türme haben mehr als einen Würfel.']],
          ...(s > 1 ? { schritte: [['Wie viele Würfel hat der höchste Turm?', b.hoch], ['Zähle alle Türme zusammen. Wie viele Würfel sind es?', b.n]] } : {})
        });
      },
      (s, r) => {
        const p = gebaeude(s, r), b = bauInfo(p), [kind] = aus(r, KINDER), ok = r() < .4, x = ok ? b.n : b.weg ? b.n - b.weg : b.tuerme, d = b.n - x;
        return wahl(r, `${kind} zählt ${x} Würfel. Stimmt das?`, ok ? 'Ja, das stimmt' : 'Nein, es sind mehr', [ok ? ['Nein, es sind mehr', 'rechnen', `Zähle nach. ${tuerme(b)}. ${kind} hat recht.`] : ['Ja, das stimmt', b.weg ? 'ablesen' : 'schritt', b.weg ? `${kind} hat nur gezählt, was man sieht. Hinten unten ist noch etwas versteckt.` : `${kind} hat nur die Türme gezählt. Manche Türme haben mehr als einen Würfel.`]],
          'Zähle selbst nach: Turm für Turm, von unten nach oben.', `${tuerme(b)}. ${ok ? `${kind} hat richtig gezählt.` : `${kind} hat ${d === 1 ? 'einen Würfel' : `${d} Würfel`} übersehen.`}`, bau(p, aus(r, BUNT)));
      },
      (s, r) => {
        const p = gebaeude(s, r), b = bauInfo(p), [kind] = aus(r, KINDER), dazu = r() < .6, k = dazu ? z(r, 1, s + 1) : 1, a = b.n + (dazu ? k : -1);
        return zahl(dazu ? `${kind} baut noch ${k === 1 ? 'einen' : k} Würfel dazu. Wie viele Würfel sind es dann?` : `${kind} nimmt oben einen Würfel weg. Wie viele Würfel bleiben?`, a, 'Würfel', 'Zähle erst, wie viele Würfel es jetzt sind. Turm für Turm.', `${tuerme(b)}. ${dazu ? `${b.n} + ${k}` : `${b.n} − 1`} = ${a}.`, bau(p, aus(r, BUNT)), {
          fallen: [[b.n, 'schritt', dazu ? 'So viele sind es jetzt. Gefragt ist, wie viele es nach dem Dazubauen sind.' : 'So viele sind es jetzt. Gefragt ist, wie viele es nach dem Wegnehmen sind.'], ...(b.weg ? [[a - b.weg, 'ablesen', 'Denk an die versteckten Würfel hinten unten.']] : [])],
          schritte: [['Wie viele Würfel hat das Gebäude jetzt?', b.n], [dazu ? `Wie viele sind es mit ${k} mehr?` : 'Wie viele sind es mit einem weniger?', a]]
        });
      },
      (s, r) => {
        const p = gebaeude(s, r), b = bauInfo(p), pic = bau(p, aus(r, BUNT));
        if (s === 1) return zahl('Wie viele Würfel hat der höchste Turm?', b.hoch, 'Würfel', 'Such den Turm, der am weitesten nach oben reicht.', `Der höchste Turm hat ${b.hoch} Würfel übereinander.`, pic, { fallen: [[b.n, 'ablesen', 'Das sind alle Würfel. Gefragt ist nur der höchste Turm.'], [b.tuerme, 'begriff', 'Das ist die Zahl der Türme. Gefragt ist, wie hoch der höchste ist.']] });
        if (s === 2) return zahl('Wie viele Würfel liegen ganz unten auf dem Tisch?', b.tuerme, 'Würfel', 'Jeder Turm steht mit genau einem Würfel auf dem Tisch.', `Es sind ${b.tuerme} Türme. Jeder steht mit einem Würfel auf dem Tisch.`, pic, { fallen: [[b.n, 'ablesen', 'Das sind alle Würfel. Gefragt sind nur die ganz unten.'], [b.tuerme - b.versteckt[0], 'ablesen', 'Unter dem hohen Turm liegt auch ein Würfel auf dem Tisch. Du siehst ihn nur nicht.']] });
        return zahl('Wie viele Würfel liegen im zweiten Stockwerk?', b.zweite, 'Würfel', 'Das zweite Stockwerk liegt direkt über den Würfeln auf dem Tisch.', `${b.zweite} ${b.zweite === 1 ? 'Turm hat' : 'Türme haben'} 2 Würfel oder mehr. So viele Würfel liegen im zweiten Stockwerk.`, pic, { fallen: [[b.tuerme, 'ablesen', 'Das ist das erste Stockwerk, ganz unten. Das zweite liegt darüber.'], [b.zweite - b.versteckt[1], 'ablesen', b.versteckt[1] === 1 ? 'Ein Würfel im zweiten Stockwerk ist versteckt. Über ihm liegt noch einer.' : 'Im zweiten Stockwerk sind Würfel versteckt. Über ihnen liegen noch welche.'], [b.n, 'ablesen', 'Das sind alle Würfel. Gefragt ist nur das zweite Stockwerk.']] });
      }
    ]
  });

  // ---------- Klasse 2: Formen auslegen ----------
  const zentriert = (reihen, c, w = 6) => { const sw = Math.max(...reihen.map(x => x.length)); return R(Math.max(w, sw + 2), reihen.length + 2, zellen(reihen, c, Math.floor((Math.max(w, sw + 2) - sw) / 2), 1)); };
  /** n Quadrate in einer Reihe. Die ersten sind in 2 Dreiecke geteilt. */
  const dreiQuadrate = (n, geteilt = n) => ({ k: 'figur', nogrid: true, label: n === 1 ? '1 Quadrat aus 2 Dreiecken' : `${n} Quadrate, ${geteilt} davon aus 2 Dreiecken`, poly: Array.from({ length: n }, (_, i) => { const x = r2(.5 + 2.3 * i); return i < geteilt ? [[[[x, 1], [x + 2, 1], [x, 3]], 'gelb'], [[[x + 2, 1], [x + 2, 3], [x, 3]], 'blau']] : [[[[x, 1], [x + 2, 1], [x + 2, 3], [x, 3]], 'green']]; }).flat() });
  Fertig('formen2.legen', {
    merk: 'Umlegen ändert die Form. Die Anzahl der Plättchen bleibt gleich.',
    clip: [
      ['Mia hat 4 Plättchen. Sie legt ein Quadrat.', zentriert(['##', '##'], 'rot')],
      ['Sie legt um. Jetzt ist es eine lange Stange.', zentriert(['####'], 'rot')],
      ['Noch einmal umlegen: ein L.', zentriert(['#.', '#.', '##'], 'rot')],
      ['Sind es jetzt mehr Plättchen?', zentriert(['#.', '#.', '##'], 'rot'), { frage: ['nein, immer noch 4', 'ja, mehr'], ok: 0 }],
      ['Nein. Keins kam dazu, keins ging weg. Es bleiben 4.', zentriert(['#.', '#.', '##'], 'rot')],
      ['Drei Formen, immer 4 Plättchen. Alle sind gleich groß.', R(9, 4, [...zellen(['##', '##'], 'rot', 0, 1), ...zellen(['####'], 'rot', 3, 0), ...zellen(['#.', '#.', '##'], 'rot', 7, 1)])]
    ],
    zeig: [
      ['Wie viele Plättchen hat die Treppe? Zähle Reihe für Reihe.', zentriert(['#..', '##.', '###'], 'blau')],
      ['Oben liegt 1 Plättchen.', R(6, 5, [[1, 1, 'gelb'], ...zellen(['##.', '###'], 'blau', 1, 2)])],
      ['In der Mitte liegen 2. Unten liegen 3.', R(6, 5, [[1, 1, 'blau'], ...zellen(['##.'], 'gelb', 1, 2), ...zellen(['###'], 'green', 1, 3)])],
      ['1 + 2 + 3 = 6. Die Treppe hat 6 Plättchen.', big('1 + 2 + 3 = 6')]
    ],
    anders: [
      ['Schneide ein Quadrat schräg durch. Du bekommst 2 Dreiecke.', dreiQuadrate(1)],
      ['Lege die 2 Dreiecke anders zusammen. Jetzt ist es ein großes Dreieck.', { k: 'figur', nogrid: true, label: 'Großes Dreieck aus 2 Dreiecken', poly: [[[[1, 1], [3, 1], [3, 3]], 'gelb'], [[[3, 1], [5, 1], [3, 3]], 'blau']] }],
      ['Die Form ist neu. Aber es ist immer noch gleich viel Papier.', { k: 'figur', nogrid: true, label: 'Schiefes Viereck aus 2 Dreiecken', poly: [[[[1, 1], [3, 1], [3, 3]], 'gelb'], [[[3, 1], [5, 3], [3, 3]], 'blau']] }]
    ],
    gen: [
      (s, r) => {
        const reihen = aus(r, [[['##', '##'], ['#.', '##'], ['###', '###'], ['.#.', '###'], ['##', '#.', '#.'], ['##', '##', '##'], ['####'], ['#.', '#.', '##']], [['#..', '##.', '###'], ['###', '#..', '#..'], ['###', '.#.', '.#.'], ['#.#', '###'], ['####', '####'], ['###', '###', '###'], ['#..#', '####'], ['.#.', '###', '.#.']], [['####', '####', '####'], ['####', '#..#', '####'], ['###', '#.#', '###'], ['#####', '#####', '#####'], ['####', '####', '####', '####'], ['#...', '##..', '###.', '####'], ['.##.', '####', '####', '.##.'], ['#####', '#...#', '#...#']]][s - 1]);
        const je = reihen.map(x => [...x].filter(ch => ch === '#').length), n = summe(je), bw = reihen[0].length, bh = reihen.length, voll = n === bw * bh;
        return zahl('Wie viele Plättchen hat diese Form?', n, 'Plättchen', 'Zähle Reihe für Reihe. Tippe in Gedanken jedes Plättchen einmal an.', bh === 1 ? `In der Reihe liegen ${n} Plättchen.` : `Reihe für Reihe: ${je.join(' + ')} = ${n} Plättchen.`, zentriert(reihen, aus(r, BUNT)),
          { fallen: [...(voll ? [] : [[bw * bh, 'ablesen', 'Du hast auch leere Kästchen mitgezählt. Zähle nur die bunten.']]), ...(voll && bw > 2 && bh > 2 ? [[2 * (bw + bh) - 4, 'ablesen', 'Du hast nur außen herum gezählt. In der Mitte liegen auch Plättchen.']] : []), ...(bh > 1 ? [[Math.max(...je), 'schritt', `Das ist nur eine Reihe. Es sind ${bh} Reihen.`]] : [])] });
      },
      (s, r) => {
        const n = s === 1 ? z(r, 3, 5) : s === 2 ? z(r, 6, 9) : z(r, 10, 14);
        if (r() < .5) return T('male', `Lege eine Form aus ${n} Plättchen. Tippe ${n} Kästchen an.`, 'Zähle beim Antippen mit. Die Form darfst du dir aussuchen.', `Jede Form aus ${n} Kästchen ist richtig. Es gibt viele verschiedene.`, { w: 5, h: 4, c: 'gelb', anzahl: n });
        const da = muster(r, 5, 4, z(r, 1, s + 1) + (s === 3 ? 2 : 0)), k = da.length;
        return T('male', `${k === 1 ? '1 Plättchen liegt' : `${k} Plättchen liegen`} schon. Lege weiter, bis es ${n} sind.`, `Zähle von ${k} aus weiter, bis du bei ${n} bist.`, n - k === 1 ? `Von ${k} bis ${n} fehlt 1 Plättchen.` : `Von ${k} bis ${n} fehlen ${n - k} Plättchen.`, { w: 5, h: 4, zellen: farbig(da, 'gelb'), c: 'gelb', anzahl: n - k });
      },
      (s, r) => {
        // rot: eine lange Reihe (ab Stufe 3 ein L), blau: ein Block aus zwei Reihen
        const b = z(r, s === 1 ? 4 : 5, 8), a = Math.max(3, Math.min(s === 3 ? 7 : 6, b + aus(r, s === 1 ? [-3, -2, 2, 3] : [-1, 0, 0, 1]))), oben = Math.ceil(b / 2);
        const rot = s === 3 ? ['#'.repeat(a - 1), '#'] : ['#'.repeat(a)], dy = rot.length + 1, gut = a === b ? 'beide gleich viele' : a > b ? 'die rote' : 'die blaue', laenger = rot[0].length > oben;
        return wahl(r, 'Welche Form hat mehr Plättchen: die rote oder die blaue?', gut, ['die rote', 'die blaue', 'beide gleich viele'].filter(x => x !== gut).map(x => [x, 'ablesen', x === 'die rote' && laenger ? 'Die rote Form ist länger. Zähle aber die Plättchen in beiden Formen genau nach.' : 'Zähle die Plättchen in beiden Formen noch einmal genau nach.']),
          'Lass dich von der Länge nicht täuschen. Zähle die Plättchen in jeder Form.', a === b ? `Rot hat ${a} Plättchen, blau auch ${b}. Die Formen sind verschieden, die Anzahl ist gleich.` : `Rot hat ${a} Plättchen, blau hat ${b}. ${b > a ? 'Blau' : 'Rot'} hat mehr.`,
          R(7, dy + 2, [...zellen(rot, 'rot'), ...zellen(['#'.repeat(oben), '#'.repeat(b - oben)], 'blau', 0, dy)]));
      },
      (s, r) => {
        const [kind, er] = aus(r, KINDER);
        if (s === 3) { const n = z(r, 3, 8); return zahl(`${kind} hat ${2 * n} Dreiecke. Immer 2 Dreiecke ergeben 1 Quadrat. Wie viele Quadrate kann ${er} legen?`, n, 'Quadrate', 'Lege die Dreiecke in Gedanken zu Paaren zusammen.', `Immer 2 Dreiecke ergeben 1 Quadrat. Die Hälfte von ${2 * n} ist ${n}.`, dreiQuadrate(1), { fallen: [[4 * n, 'operation', 'Es werden weniger Quadrate als Dreiecke. Immer 2 Dreiecke ergeben 1 Quadrat.'], [2 * n - 2, 'operation', 'Nicht 2 abziehen. Teile die Dreiecke in Zweierpaare.'], [2 * n, 'schritt', 'Das ist die Zahl der Dreiecke. Für jedes Quadrat brauchst du 2 davon.']] }); }
        const n = s === 1 ? z(r, 2, 4) : z(r, 5, 8);
        return zahl(`In 1 Quadrat passen 2 Dreiecke. Wie viele Dreiecke passen in ${n} Quadrate?`, 2 * n, 'Dreiecke', `Jedes der ${n} Quadrate braucht 2 Dreiecke.`, `In jedes Quadrat passen 2 Dreiecke. Das Doppelte von ${n} ist ${2 * n}.`, dreiQuadrate(n, 1), { fallen: [[n, 'schritt', 'Das ist die Zahl der Quadrate. In jedes Quadrat passen 2 Dreiecke.'], [n + 2, 'operation', `In jedes der ${n} Quadrate passen 2 Dreiecke. Verdopple die ${n}.`]] });
      }
    ]
  });

  // ---------- Klasse 3: Ecken, Kanten, Flächen ----------
  /** Kantenmodell von Würfel (b = 4) oder Quader. ecken: 'ABCDEFGH' (A bis D unten, E bis H oben), rot: Kantengruppen ('unten', 'oben', 'hoch') oder einzelne Kanten ('AB') als rote Strichlinie */
  const kanten = (b = 4, { ecken = '', rot = [] } = {}) => {
    const P = { A: [1, 1], B: [1 + b, 1], C: [2.6 + b, 2.4], D: [2.6, 2.4], E: [1, 5], F: [1 + b, 5], G: [2.6 + b, 6.4], H: [2.6, 6.4] };
    const alle = Object.entries({ unten: ['AB', 'BC', 'CD', 'DA'], oben: ['EF', 'FG', 'GH', 'HE'], hoch: ['AE', 'BF', 'CG', 'DH'] }).flatMap(([g, l]) => l.map(k => [k, rot.includes(g) || rot.includes(k)]));
    return { k: 'figur', nogrid: true, label: b === 4 ? 'Kantenmodell eines Würfels' : 'Kantenmodell eines Quaders', poly: [...alle.filter(e => !e[1]).map(([k]) => [[P[k[0]], P[k[1]]]]), ...[...ecken].map(e => marke(...P[e]))], dash: alle.filter(e => e[1]).map(([k]) => [P[k[0]], P[k[1]]]) };
  };
  const solid = (name, x) => ({ k: 'solid', ...KOE[name], ...x });
  const ZAEHL = {
    kant: {
      Ecken: { why: '4 Ecken unten und 4 Ecken oben: 4 + 4 = 8.', fallen: [[4, 'schritt', 'Das sind nur die Ecken unten. Oben sind noch einmal so viele.'], [12, 'begriff', '12 ist die Zahl der Kanten. Ecken sind die spitzen Stellen.'], [6, 'begriff', '6 ist die Zahl der Flächen. Ecken sind die spitzen Stellen.'], [7, 'ablesen', 'Eine Ecke ist hinten versteckt. Drehe den Körper.']], schritte: [['Wie viele Ecken liegen unten?', 4], ['Oben sind es genauso viele. Wie viele Ecken sind es zusammen?', 8]] },
      Kanten: { why: '4 Kanten unten, 4 oben und 4 dazwischen: 4 + 4 + 4 = 12.', fallen: [[8, 'schritt', 'Unten und oben sind es zusammen 8 Kanten. Dazwischen stehen auch noch Kanten.'], [6, 'begriff', '6 ist die Zahl der Flächen. Kanten sind die Linien, an denen zwei Flächen zusammenstoßen.'], [9, 'ablesen', 'Du hast nur die Kanten vorn gezählt. Hinten sind noch Kanten versteckt.']], schritte: [['Wie viele Kanten liegen unten?', 4], ['Wie viele sind es zusammen mit den Kanten oben?', 8], ['4 Kanten stehen dazwischen. Wie viele sind es insgesamt?', 12]] },
      'Flächen': { why: 'Boden, Deckel und 4 Flächen außen herum: 1 + 1 + 4 = 6.', fallen: [[4, 'schritt', 'Das sind die Flächen außen herum. Boden und Deckel zählen auch.'], [3, 'ablesen', 'Du siehst nur 3 Flächen. Hinten und unten sind noch einmal so viele.'], [8, 'begriff', '8 ist die Zahl der Ecken. Flächen sind die glatten Seiten.'], [12, 'begriff', '12 ist die Zahl der Kanten. Flächen sind die glatten Seiten.']], schritte: [['Wie viele Flächen stehen außen herum?', 4], ['Dazu kommen Boden und Deckel. Wie viele Flächen sind es?', 6]] }
    },
    pyr: {
      Ecken: { why: '4 Ecken am Boden und die Spitze: 4 + 1 = 5.', fallen: [[4, 'schritt', 'Das sind die Ecken am Boden. Die Spitze zählt auch.'], [8, 'begriff', '8 ist die Zahl der Kanten. Ecken sind die spitzen Stellen.']], schritte: [['Wie viele Ecken hat der Boden?', 4], ['Dazu kommt die Spitze. Wie viele Ecken sind es?', 5]] },
      Kanten: { why: '4 Kanten am Boden und 4 Kanten zur Spitze: 4 + 4 = 8.', fallen: [[4, 'schritt', 'Das sind die Kanten am Boden. Von jeder Ecke am Boden führt noch eine Kante zur Spitze.'], [5, 'begriff', '5 ist die Zahl der Ecken. Kanten sind die Linien dazwischen.']], schritte: [['Wie viele Kanten hat der Boden?', 4], ['Von jeder Ecke am Boden führt eine Kante zur Spitze. Wie viele sind es zusammen?', 8]] },
      'Flächen': { why: 'Der Boden und 4 Dreiecke außen herum: 1 + 4 = 5.', fallen: [[4, 'schritt', 'Das sind die Dreiecke. Der Boden zählt auch.'], [8, 'begriff', '8 ist die Zahl der Kanten. Flächen sind die glatten Seiten.']], schritte: [['Wie viele Dreiecke stehen außen herum?', 4], ['Dazu kommt der Boden. Wie viele Flächen sind es?', 5]] }
    }
  };
  Fertig('geo3.koerper', {
    merk: 'Würfel und Quader haben 8 Ecken, 12 Kanten und 6 Flächen.',
    clip: [
      ['Noah baut einen Würfel aus Knetkugeln und Stäbchen.', kanten(4, { ecken: 'ABCDEFGH' })],
      ['Jede Kugel ist eine Ecke. Unten 4, oben 4: Das sind 8 Ecken.', kanten(4, { ecken: 'ABCDEFGH' })],
      ['Jedes Stäbchen ist eine Kante. Sie verbindet zwei Ecken.', kanten(4, { ecken: 'AB', rot: ['AB'] })],
      ['Unten liegen 4 Kanten, oben 4. Wie viele stehen dazwischen?', kanten(4, { rot: ['hoch'] }), { frage: ['2 Kanten', '4 Kanten'], ok: 1 }],
      ['Auch 4. Zusammen sind es 4 + 4 + 4 = 12 Kanten.', kanten(4, { rot: ['hoch'] })],
      ['Noah klebt Papier auf: Boden, Deckel, 4 Wände. 6 Flächen, alles Quadrate.', solid('Würfel')],
      ['Ein Quader hat genauso viele. Nur sind seine Flächen Rechtecke.', solid('Quader')]
    ],
    zeig: [
      ['Wir zählen am Quader. Zuerst die Ecken: 4 unten und 4 oben. Das sind 8.', kanten(6, { ecken: 'ABCDEFGH' })],
      ['Jetzt die Kanten: 4 unten, 4 oben und 4, die dazwischen stehen. Das sind 12.', kanten(6, { rot: ['hoch'] })],
      ['Zuletzt die Flächen: Boden, Deckel und 4 außen herum. Das sind 6.', solid('Quader')],
      ['Der Quader hat 8 Ecken, 12 Kanten und 6 Flächen. Genau wie der Würfel.', tab(['', 'Würfel', 'Quader'], ['Ecken', '8', '8'], ['Kanten', '12', '12'], ['Flächen', '6', '6'])]
    ],
    anders: [
      ['Nimm eine Schachtel in die Hand. Leg die flache Hand darauf: Das ist eine Fläche.', solid('Quader')],
      ['Fahre mit dem Finger am Rand entlang. Dort stoßen zwei Flächen zusammen: eine Kante.', kanten(6, { rot: ['EF'] })],
      ['Wo es piekst, ist eine Ecke. Dort treffen sich 3 Kanten.', kanten(6, { ecken: 'F', rot: ['EF', 'FG', 'BF'] })],
      ['Eine Kugel fühlt sich überall gleich an: keine Ecke, keine Kante.', koerper('Kugel')]
    ],
    gen: [
      (s, r) => {
        if (s === 2 && r() < .3) { const k = aus(r, ['Kugel', 'Zylinder']); return zahl(`Wie viele Ecken hat ${k === 'Kugel' ? 'eine Kugel' : 'ein Zylinder'}?`, 0, 'Ecken', 'Eine Ecke ist eine spitze Stelle. Dort treffen sich Kanten.', k === 'Kugel' ? 'Die Kugel ist überall rund. Sie hat 0 Ecken.' : 'Der Zylinder hat zwei Kreise und eine runde Seite. Nirgends ist er spitz: 0 Ecken.', koerper(k), { fallen: [k === 'Kugel' ? [1, 'begriff', 'Die Kugel ist überall gleich rund. Sie hat keine spitze Stelle.'] : [2, 'begriff', 'Die zwei Kreise sind Flächen, keine Ecken. Ecken sind spitz.']] }); }
        const name = aus(r, s === 3 ? ['Pyramide', 'Pyramide', 'Quader'] : ['Würfel', 'Quader']), was = aus(r, ['Ecken', 'Kanten', 'Flächen']), pyr = name === 'Pyramide', Z = ZAEHL[pyr ? 'pyr' : 'kant'][was];
        const pic = pyr ? solid('Pyramide', { c: aus(r, FARBEN) }) : name === 'Würfel' ? solid('Würfel') : { k: 'solid', s: 'quader', a: aus(r, [3, 3.5, 4]), b: aus(r, [1.5, 2]), c: aus(r, [1.5, 2, 2.5]) };
        return zahl(`Wie viele ${was} hat ${pyr ? 'diese Pyramide' : name === 'Würfel' ? 'ein Würfel' : 'ein Quader'}?`, Z.schritte.at(-1)[1], was, pyr ? 'Zähle erst am Boden. Vergiss die Spitze nicht.' : { Ecken: 'Zähle erst die Ecken unten, dann die Ecken oben.', Kanten: 'Zähle erst unten, dann oben, dann die Kanten dazwischen.', 'Flächen': 'Denk an Boden und Deckel. Dazu kommen die Flächen außen herum.' }[was], Z.why, pic, { fallen: Z.fallen, schritte: Z.schritte });
      },
      (s, r) => {
        if (s === 1) {
          const [name, q, gut, why, f] = aus(r, [
            ['Würfel', 'Welche Form haben alle Flächen vom Würfel?', 'Quadrate', 'Alle 6 Flächen vom Würfel sind gleich große Quadrate.', [['Dreiecke', 'Dreiecke laufen spitz zu. Jede Fläche vom Würfel hat 4 Ecken.'], ['Kreise', 'Kreise sind rund. Am Würfel ist nichts rund.']]],
            ['Quader', 'Welche Form haben die Flächen vom Quader?', 'Rechtecke', 'Alle 6 Flächen vom Quader sind Rechtecke. Gegenüber liegt immer ein gleich großes.', [['Dreiecke', 'Dreiecke laufen spitz zu. Jede Fläche vom Quader hat 4 Ecken.'], ['Kreise', 'Kreise sind rund. Am Quader ist nichts rund.']]],
            ['Zylinder', 'Welche Form hat der Boden vom Zylinder?', 'ein Kreis', 'Boden und Deckel vom Zylinder sind Kreise.', [['ein Quadrat', 'Ein Quadrat hat Ecken. Der Zylinder hat keine.'], ['ein Dreieck', 'Ein Dreieck hat Ecken. Der Zylinder hat keine.']]],
            ['Pyramide', 'Welche Form haben die schrägen Flächen der Pyramide?', 'Dreiecke', 'Die 4 schrägen Flächen laufen oben zur Spitze zusammen. Es sind Dreiecke.', [['Quadrate', 'Ein Viereck ist nur der Boden. Die schrägen Flächen laufen spitz zu.'], ['Kreise', 'Kreise sind rund. An der Pyramide ist nichts rund.']]]
          ]);
          return wahl(r, q, gut, f.map(([t, satz]) => [t, 'begriff', satz]), 'Dreh den Körper und schau dir eine Fläche genau an.', why, name === 'Quader' ? { k: 'solid', s: 'quader', a: aus(r, [3, 3.5, 4]), b: aus(r, [1.5, 2]), c: aus(r, [1.5, 2, 2.5]) } : name === 'Würfel' ? solid('Würfel') : solid(name, { c: aus(r, FARBEN) }));
        }
        const [q, gut, why, f] = aus(r, [
          ['Ich habe 6 Flächen. Alle sind gleich große Quadrate. Wer bin ich?', 'Würfel', 'Nur beim Würfel sind alle 6 Flächen gleich große Quadrate.', [['Quader', 'Das stimmt nur für einen besonderen Quader. Sonst sind die Flächen verschieden groß.'], ['Pyramide', 'Die Pyramide hat Dreiecke als Flächen und nur 5 davon.']]],
          ['Ich habe keine Ecke und keine Kante. Wer bin ich?', 'Kugel', 'Die Kugel ist überall rund: keine Ecke, keine Kante.', [['Zylinder', 'Der Zylinder hat oben und unten einen Rand. Dort ist eine runde Kante.'], ['Würfel', 'Der Würfel hat 8 Ecken und 12 Kanten.']]],
          ['Ich habe 2 Kreise als Flächen, aber keine Ecke. Wer bin ich?', 'Zylinder', 'Boden und Deckel vom Zylinder sind Kreise. Eine Ecke hat er nicht.', [['Kugel', 'Die Kugel hat gar keine flache Fläche.'], ['Quader', 'Der Quader hat Rechtecke als Flächen und 8 Ecken.']]],
          ['Ich habe 5 Ecken. Eine davon ist meine Spitze. Wer bin ich?', 'Pyramide', 'Die Pyramide hat 4 Ecken am Boden und eine Spitze: 5 Ecken.', [['Würfel', 'Der Würfel hat 8 Ecken und keine Spitze.'], ['Zylinder', 'Der Zylinder hat gar keine Ecke.']]],
          ['Ich habe 8 Ecken. Meine Flächen sind Rechtecke, nicht alle gleich groß. Wer bin ich?', 'Quader', 'Der Quader hat 8 Ecken und 6 Rechtecke als Flächen.', [['Würfel', 'Beim Würfel sind alle Flächen gleich groß.'], ['Pyramide', 'Die Pyramide hat nur 5 Ecken.']]],
          ...(s === 3 ? [
            ['Ich habe 12 Kanten. Alle sind gleich lang. Wer bin ich?', 'Würfel', 'Nur beim Würfel sind alle 12 Kanten gleich lang.', [['Quader', 'Das stimmt nur für einen besonderen Quader. Sonst gibt es lange und kurze Kanten.'], ['Pyramide', 'Die Pyramide hat nur 8 Kanten.']]],
            ['Ich habe 8 Kanten und 5 Flächen. Wer bin ich?', 'Pyramide', 'Die Pyramide hat 4 Kanten am Boden, 4 zur Spitze und 5 Flächen.', [['Würfel', 'Der Würfel hat 12 Kanten und 6 Flächen.'], ['Quader', 'Der Quader hat 12 Kanten und 6 Flächen.']]],
            ['Ich habe 12 Kanten: 4 lange, 4 mittlere und 4 kurze. Wer bin ich?', 'Quader', 'Beim Quader gibt es jede Kantenlänge 4-mal. Zusammen sind es 12 Kanten.', [['Würfel', 'Beim Würfel sind alle 12 Kanten gleich lang.'], ['Pyramide', 'Die Pyramide hat nur 8 Kanten.']]]
          ] : [])
        ]);
        return wahl(r, q, gut, f.map(([t, satz]) => [t, 'begriff', satz]), 'Geh die Körper der Reihe nach durch. Auf welchen passt alles?', why, koerper(...mische(r, [gut, ...f.map(x => x[0])])));
      },
      (s, r) => {
        const [kind, er] = aus(r, KINDER), name = aus(r, ['Würfel', 'Quader']), kugeln = r() < .5, je = kugeln ? 8 : 12, ding = kugeln ? 'Knetkugeln' : 'Stäbchen', pic = kanten(name === 'Würfel' ? 4 : 6, kugeln ? { ecken: 'ABCDEFGH' } : {});
        const verwechselt = kugeln ? '12 ist die Zahl der Kanten. Die Knetkugeln sitzen aber an den Ecken.' : '8 ist die Zahl der Ecken. Die Stäbchen sind aber die Kanten.', grund = kugeln ? `Ein ${name} hat 8 Ecken` : `Ein ${name} hat 12 Kanten`;
        if (s === 1) return zahl(`${kind} baut einen ${name} aus Knetkugeln und Stäbchen. Wie viele ${ding} braucht ${er}?`, je, ding, kugeln ? 'Jede Knetkugel wird eine Ecke.' : 'Jedes Stäbchen wird eine Kante.', `${grund}. Also sind es ${je} ${ding}.`, pic, { fallen: [[kugeln ? 12 : 8, 'begriff', verwechselt], [6, 'begriff', '6 ist die Zahl der Flächen. Die werden nicht gebaut, sie bleiben offen.']] });
        if (s === 2) { const da = z(r, 3, je - 2); return zahl(`${kind} baut einen ${name}. ${da} ${ding} hat ${er} schon verbaut. Wie viele fehlen noch?`, je - da, ding, kugeln ? 'Wie viele Ecken hat der Körper insgesamt?' : 'Wie viele Kanten hat der Körper insgesamt?', `${grund}. ${je} − ${da} = ${je - da}.`, pic, { fallen: [[je, 'schritt', `So viele braucht ${er} insgesamt. Ein Teil ist aber schon verbaut.`], ...((kugeln ? 12 : 8) - da > 0 ? [[(kugeln ? 12 : 8) - da, 'begriff', verwechselt]] : [])], schritte: [[`Wie viele ${ding} braucht ein ${name} insgesamt?`, je], [`${da} sind schon verbaut. Wie viele fehlen?`, je - da]] }); }
        const n = z(r, 2, kugeln ? 5 : 4);
        return zahl(`${kind} baut ${n} ${name} aus Knetkugeln und Stäbchen. Wie viele ${ding} braucht ${er} für alle zusammen?`, je * n, ding, kugeln ? 'Wie viele Ecken hat einer? Das brauchst du mehrmals.' : 'Wie viele Kanten hat einer? Das brauchst du mehrmals.', `${grund}. Für ${n} sind es ${n} · ${je} = ${je * n} ${ding}.`, pic, { fallen: [[je, 'schritt', `Das reicht nur für einen. Es sind aber ${n}.`], [(kugeln ? 12 : 8) * n, 'begriff', verwechselt]], schritte: [[`Wie viele ${ding} braucht einer?`, je], [`Wie viele sind es für ${n}?`, je * n]] });
      }
    ]
  });

  // ---------- Klasse 3: Würfelnetze ----------
  // Alle 11 Würfelnetze als Kästchenlisten. Die ersten sechs haben eine Viererreihe, dann sind die Kästchen 4 und 5 Deckel und Boden.
  const NETZE = [...[[0, 0], [0, 1], [0, 2], [0, 3], [1, 1], [1, 2]].map(([o, u]) => [[0, 1], [1, 1], [2, 1], [3, 1], [o, 0], [u, 2]]), ...[1, 2, 3].map(u => [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [u, 2]]), [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]], [[0, 0], [1, 0], [2, 0], [2, 1], [3, 1], [4, 1]]];
  const KREUZ = NETZE[4], REIHE6 = [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [5, 0]];
  // Keine Würfelnetze, mit dem Grund. ab: erst ab dieser Stufe
  const KEINNETZ = [
    { n: REIHE6, ab: 1, w: 'Sechs in einer Reihe wickeln sich doppelt herum. Deckel und Boden fehlen.' },
    { n: [[0, 1], [1, 1], [2, 1], [3, 1], [1, 0]], ab: 1, w: 'Es sind nur 5 Quadrate. Eine Seite vom Würfel bleibt offen.' },
    { n: [[0, 1], [1, 1], [2, 1], [3, 1], [1, 0], [1, 2], [2, 2]], ab: 1, w: 'Es sind 7 Quadrate. Ein Würfel hat nur 6 Flächen.' },
    { n: [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]], ab: 1, w: 'Aus dem Block wird kein Würfel. Beim Falten landen Quadrate aufeinander.' },
    { n: [[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [2, 0]], ab: 2, w: 'Deckel und Boden hängen auf derselben Seite. Sie landen aufeinander.' },
    { n: [[0, 1], [1, 1], [2, 1], [3, 1], [1, 0], [3, 0]], ab: 2, w: 'Deckel und Boden hängen auf derselben Seite. Sie landen aufeinander.' },
    { n: [[0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [2, 0]], ab: 2, w: 'Fünf in einer Reihe: Das fünfte Quadrat landet auf dem ersten.' },
    { n: [[0, 0], [1, 0], [0, 1], [1, 1], [2, 1], [3, 1]], ab: 3, w: 'Vier Quadrate im Block lassen sich nicht um eine Würfelecke falten.' },
    { n: [[0, 0], [1, 0], [2, 0], [0, 1], [0, 2], [1, 2]], ab: 3, w: 'Beim Falten landen zwei Quadrate auf anderen. Zwei Seiten vom Würfel bleiben offen.' },
    { n: [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2], [3, 2]], ab: 3, w: 'Beim Falten landen zwei Quadrate aufeinander. Eine Seite bleibt offen.' }
  ];
  /** Spiegelt ein Netz zufällig. Schmale Netze werden auch gedreht. */
  const wende = (r, n) => { const w = Math.max(...n.map(c => c[0])), h = Math.max(...n.map(c => c[1])), a = r() < .5, b = r() < .5, t = w <= 3 && r() < .5; return n.map(([x, y]) => [a ? w - x : x, b ? h - y : y]).map(([x, y]) => t ? [y, x] : [x, y]); };
  const netzbild = (n, { namen, bunt = [], c = 'gelb' } = {}) => { const h = Math.max(...n.map(k => k[1])); return { k: 'figur', nogrid: true, label: `Netz aus ${n.length} Quadraten`, poly: n.map(([x, y], i) => [[[2 * x, 2 * (h - y)], [2 * x + 2, 2 * (h - y)], [2 * x + 2, 2 * (h - y) + 2], [2 * x, 2 * (h - y) + 2]], bunt.includes(i) ? 'pink' : c]), ...(namen ? { lab: n.map(([x, y], i) => [2 * x + 1, 2 * (h - y) + 1, namen[i]]) } : {}) }; };
  const nachbarn = (n, i) => n.filter(k => Math.abs(k[0] - n[i][0]) + Math.abs(k[1] - n[i][1]) === 1).length;
  Fertig('geo3.netz', {
    merk: 'Ein Würfelnetz hat 6 Quadrate. Beim Falten darf keins auf einem anderen landen.',
    clip: [
      ['Sara schneidet einen Würfel aus Pappe auf.', solid('Würfel')],
      ['Flach ausgebreitet liegen 6 Quadrate da. Das ist ein Würfelnetz.', netzbild(KREUZ)],
      ['Es sind 6, weil der Würfel 6 Flächen hat.', netzbild(KREUZ, { namen: ['1', '2', '3', '4', '5', '6'] })],
      ['Zurückfalten: Die 4 Quadrate in der Reihe werden die Wände.', netzbild(KREUZ, { bunt: [0, 1, 2, 3] })],
      ['Die zwei anderen klappen zu: Deckel und Boden.', netzbild(KREUZ, { bunt: [4, 5] })],
      ['6 Quadrate in einer Reihe: Wird das auch ein Würfel?', netzbild(REIHE6, { c: 'blau' }), { frage: ['ja', 'nein'], ok: 1 }],
      ['Nein. Die Reihe wickelt sich doppelt. Deckel und Boden fehlen.', netzbild(REIHE6, { c: 'blau', bunt: [4, 5] })]
    ],
    zeig: [
      ['Wird daraus ein Würfel? Zähle zuerst: 6 Quadrate. Das passt.', netzbild(NETZE[1], { namen: ['1', '2', '3', '4', '5', '6'] })],
      ['Die 4 Quadrate in der Reihe faltest du zu einem Ring. Das sind die Wände.', netzbild(NETZE[1], { bunt: [0, 1, 2, 3] })],
      ['Ein Quadrat hängt oben: Es wird der Deckel. Eins hängt unten: der Boden.', netzbild(NETZE[1], { bunt: [4, 5] })],
      ['Kein Quadrat liegt doppelt, keine Seite bleibt offen. Es ist ein Würfelnetz.', solid('Würfel')]
    ],
    anders: [
      ['Stell einen Würfel auf Papier. Male um seinen Boden herum ein Quadrat.', netzbild([[1, 1]])],
      ['Kippe ihn über eine Kante auf die nächste Fläche. Male wieder herum.', netzbild([[1, 1], [2, 1]], { bunt: [1] })],
      ['Kippe weiter, bis jede der 6 Flächen einmal auf dem Papier lag.', netzbild(NETZE[1], { bunt: [5] })],
      ['Liegen am Ende 6 Quadrate nebeneinander, keins doppelt? Dann ist dein Bild ein Würfelnetz.', netzbild(NETZE[1])]
    ],
    gen: [
      (s, r) => {
        const c = aus(r, ['gelb', 'blau', 'green']), hint = 'Zähle erst die Quadrate. Falte dann in Gedanken: Landet eins auf einem anderen?';
        if (r() < .5) { const i = s === 1 ? z(r, 0, 5) : s === 2 ? z(r, 0, 8) : z(r, 6, 10), warum = i < 6 ? 'Die Viererreihe wird zum Ring. Die zwei anderen Quadrate klappen als Deckel und Boden zu.' : 'Es sind 6 Quadrate, und beim Falten landet keins auf einem anderen. Jede Würfelseite bekommt eins.'; return wahl(r, 'Kann man daraus einen Würfel falten?', 'Ja', [['Nein', 'regel', `Doch: ${warum}`]], hint, warum, netzbild(wende(r, NETZE[i]), { c })); }
        const f = aus(r, KEINNETZ.filter(x => x.ab <= s && x.ab >= s - 1));
        return wahl(r, 'Kann man daraus einen Würfel falten?', 'Nein', [['Ja', 'regel', f.w]], hint, f.w, netzbild(wende(r, f.n), { c }));
      },
      (s, r) => {
        const ni = s === 1 ? z(r, 0, 5) : z(r, 0, 10), n = wende(r, NETZE[ni]), enden = mische(r, n.map((_, i) => i).filter(i => nachbarn(n, i) === 1)), weg = s === 1 ? [aus(r, [4, 5])] : enden.slice(0, s - 1), reihe = ni < 6 && weg.every(i => i > 3);
        return T('netz', weg.length === 1 ? 'Ein Quadrat fehlt. Ergänze es zu einem Würfelnetz.' : 'Zwei Quadrate fehlen. Ergänze sie zu einem Würfelnetz.', reihe ? 'Die Viererreihe wird der Ring. Deckel und Boden hängen auf verschiedenen Seiten.' : 'Falte in Gedanken. Kein Quadrat darf auf einem anderen landen.', 'Jetzt sind es 6 Quadrate, und jede Würfelseite bekommt genau eins.', { w: Math.max(...n.map(k => k[0])) + 1, h: Math.max(...n.map(k => k[1])) + 1, given: n.filter((_, i) => !weg.includes(i)), solution: weg.map(i => n[i]) });
      },
      (s, r) => {
        if (s === 3) for (let i = 0; i < 80; i++) {
          const n = wende(r, aus(r, NETZE)), rand = n.flatMap(([x, y]) => [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]).filter(k => !n.some(q => q[0] === k[0] && q[1] === k[1]));
          const roh = [...n, aus(r, rand)], x0 = Math.min(...roh.map(k => k[0])), y0 = Math.min(...roh.map(k => k[1])), alle = roh.map(([x, y]) => [x - x0, y - y0]), gut = alle.map((_, j) => Mathe.isCubeNet(alle.filter((_, k) => k !== j))), nein = mische(r, alle.map((_, j) => j).filter(j => !gut[j]));
          if (nein.length < 2 || Math.max(...alle.map(k => k[1])) > 3) continue;
          const reihe = alle.map((_, j) => j).sort((p, q) => alle[p][1] - alle[q][1] || alle[p][0] - alle[q][0]), L = j => 'ABCDEFG'[reihe.indexOf(j)], ja = aus(r, alle.map((_, j) => j).filter(j => gut[j]));
          // Warum der Rest kein Netz ist: Er zerfällt, er enthält einen Viererblock, oder zwei Quadrate landen aufeinander.
          const grund = j => { const rest = alle.filter((_, k) => k !== j), da = (x, y) => rest.some(q => q[0] === x && q[1] === y), teil = [rest[0]]; for (const c of teil) rest.forEach(q => { if (!teil.includes(q) && Math.abs(q[0] - c[0]) + Math.abs(q[1] - c[1]) === 1) teil.push(q); }); return teil.length < 6 ? `Ohne ${L(j)} hängen die Quadrate nicht mehr alle zusammen.` : rest.some(([x, y]) => da(x + 1, y) && da(x, y + 1) && da(x + 1, y + 1)) ? `Ohne ${L(j)} bleiben vier Quadrate im Block. Die lassen sich nicht um eine Würfelecke falten.` : `Ohne ${L(j)} landen beim Falten zwei Quadrate aufeinander.`; };
          return wahl(r, 'Ein Quadrat ist zu viel. Welches kann weg, damit ein Würfelnetz übrig bleibt?', L(ja), nein.slice(0, 2).map(j => [L(j), 'regel', grund(j)]), 'Decke in Gedanken ein Quadrat ab. Lässt sich der Rest zum Würfel falten?', `Ohne ${L(ja)} bleiben 6 Quadrate, die sich zum Würfel falten lassen: Keins landet auf einem anderen.`, netzbild(alle, { namen: alle.map((_, j) => L(j)), c: aus(r, ['gelb', 'blau', 'green']) }));
        }
        const [kind, er] = aus(r, KINDER);
        if (s > 1 && r() < .5) { const m = z(r, 2, s === 2 ? 5 : 9); return zahl(`${kind} bastelt ${m} Würfel. Für jeden zeichnet ${er} ein Netz. Wie viele Quadrate sind das zusammen?`, 6 * m, 'Quadrate', 'Wie viele Quadrate hat ein Würfelnetz?', `Jedes Netz hat 6 Quadrate. Für ${m} Würfel sind es ${m} · 6 = ${6 * m}.`, netzbild(KREUZ), { fallen: [[6, 'schritt', `Das ist ein Netz. ${kind} braucht ${m}.`], [6 + m, 'operation', `Jedes der ${m} Netze hat 6 Quadrate. Rechne ${m} · 6.`]], schritte: [['Wie viele Quadrate hat ein Würfelnetz?', 6], [`Wie viele sind es für ${m} Netze?`, 6 * m]] }); }
        let n = wende(r, aus(r, NETZE)); const k = s === 1 ? z(r, 3, 5) : z(r, 2, 4);
        while (n.length > k) { const weg = aus(r, n.map((_, i) => i).filter(i => nachbarn(n, i) === 1)); n = n.filter((_, i) => i !== weg); }
        return zahl('Das soll ein Würfelnetz werden. Wie viele Quadrate fehlen noch?', 6 - k, 'Quadrate', 'Ein Würfel hat 6 Flächen. Jede braucht ein Quadrat.', `Ein Würfelnetz hat 6 Quadrate. ${k} liegen schon da: 6 − ${k} = ${6 - k}.`, netzbild(n, { c: aus(r, ['gelb', 'blau', 'green']) }), { fallen: [[k, 'ablesen', 'So viele Quadrate liegen schon da. Gefragt ist, wie viele bis 6 noch fehlen.'], [8 - k, 'begriff', 'Ein Würfel hat 6 Flächen. 8 ist die Zahl der Ecken.']] });
      }
    ]
  });

  // ---------- Klasse 3: Punkt, Strecke, Gerade ----------
  const kreuz = (x, y, d = .2) => [[[[x - d, y - d], [x + d, y + d]]], [[[x - d, y + d], [x + d, y - d]]]];
  /** strecken: [[p, q, Name, Name]] mit Endpunkten, geraden: [[p, q, Name]] ohne Endpunkte, punkte: [[p, Name]], gedacht: rote Strichlinien */
  const linien = ({ strecken = [], geraden = [], punkte = [], gedacht = [], extra = [], lab = [], gitter = false }) => ({ k: 'figur', nogrid: !gitter, label: 'Punkte und Linien', poly: [...strecken.flatMap(([p, q]) => [[[p, q]], ...kreuz(...p), ...kreuz(...q)]), ...geraden.map(([p, q]) => [[p, q]]), ...punkte.flatMap(([p]) => kreuz(...p)), ...extra], dash: gedacht,
    lab: [...strecken.flatMap(([p, q, a, b]) => [...(a ? [[p[0], r2(p[1] + .65), a]] : []), ...(b ? [[q[0], r2(q[1] + .65), b]] : [])]), ...geraden.flatMap(([p, q, n]) => n ? [[r2(q[0] - .7), r2(q[1] - (q[1] - p[1]) / (q[0] - p[0] || 1) * .7 + .6), n]] : []), ...punkte.flatMap(([p, n]) => n ? [[p[0], r2(p[1] + .65), n]] : []), ...lab] });
  /** Offener Linienzug als Hin-und-zurück-Weg, damit nichts gefüllt wird */
  const zug = pts => [[[...pts, ...pts.slice(1, -1).reverse()]]];
  const krumm = (x0, y0, l) => zug(Array.from({ length: 17 }, (_, i) => [r2(x0 + i * l / 16), r2(y0 + .55 * Math.sin(i * Math.PI / 4))]));
  const DREILINIEN = linien({ strecken: [[[1, 5], [6, 5]]], geraden: [[[0, 1], [8, 1]]], extra: krumm(1, 3, 5), lab: [[8.8, 5, 'a'], [8.8, 3, 'b'], [8.8, 1, 'c']] });
  const BEIDE = linien({ strecken: [[[2, 3], [6, 3], 'A', 'B']], geraden: [[[0, 1], [9, 1], 'g']] });
  Fertig('geo3.linien', {
    merk: 'Eine Strecke hat Anfang und Ende. Eine Gerade geht in beide Richtungen immer weiter.',
    clip: [
      ['Ben spannt eine Schnur von Pflock A zu Pflock B.', linien({ strecken: [[[1, 1], [7, 1], 'A', 'B']] })],
      ['Die Pflöcke sind Punkte. Punkte bekommen große Buchstaben: A und B.', linien({ punkte: [[[1, 1], 'A'], [[7, 1], 'B']] })],
      ['Die gerade Linie von A nach B ist eine Strecke.', linien({ strecken: [[[1, 1], [7, 1], 'A', 'B']] })],
      ['Sie hat Anfang und Ende. Darum kannst du sie messen: 6 cm.', { k: 'lineal', von: 0, bis: 6, max: 8, c: 'blau' }],
      ['Denk dir die Linie immer weiter, in beide Richtungen. Hört sie auf?', linien({ strecken: [[[3, 1], [6, 1], 'A', 'B']], gedacht: [[[0, 1], [3, 1]], [[6, 1], [9, 1]]] }), { frage: ['ja', 'nein, nie'], ok: 1 }],
      ['Nein. So eine Linie heißt Gerade. Messen kannst du sie nicht.', linien({ geraden: [[[0, 1], [9, 1], 'g']] })],
      ['Strecke: von Punkt zu Punkt. Gerade: ohne Anfang und Ende.', BEIDE]
    ],
    zeig: [
      ['Welche Linie ist eine Strecke? Prüfe jede Linie mit zwei Fragen.', DREILINIEN],
      ['Erste Frage: Ist die Linie gerade? Linie b ist krumm. Sie fällt weg.', linien({ extra: krumm(1, 3, 5), lab: [[8.8, 3, 'b']] })],
      ['Zweite Frage: Hat sie Endpunkte? Linie c hat keine. Sie läuft immer weiter: eine Gerade.', linien({ geraden: [[[0, 1], [8, 1]]], lab: [[8.8, 1, 'c']] })],
      ['Linie a ist gerade und hat zwei Endpunkte. Nur a ist eine Strecke.', linien({ strecken: [[[1, 1], [6, 1]]], lab: [[8.8, 1, 'a']] })]
    ],
    anders: [
      ['Zeichne zwei Punkte. Lege das Lineal an beide an.', linien({ punkte: [[[2, 1], 'C'], [[6, 1], 'D']] })],
      ['Zieh den Stift von Punkt zu Punkt. Das ist die Strecke von C nach D.', linien({ strecken: [[[2, 1], [6, 1], 'C', 'D']] })],
      ['Zieh die Linie über beide Punkte hinaus bis zum Blattrand. Denk sie dir noch weiter.', linien({ geraden: [[[0, 1], [9, 1]]], punkte: [[[2, 1], 'C'], [[6, 1], 'D']] })],
      ['Das ist die Gerade durch C und D. Auf dein Blatt passt immer nur ein Stück von ihr.', linien({ geraden: [[[0, 1], [9, 1], 'g']], punkte: [[[2, 1], 'C'], [[6, 1], 'D']] })]
    ],
    gen: [
      (s, r) => {
        const [kind] = aus(r, KINDER), ST = ['eine Strecke', 'Eine Strecke ist der gerade Weg zwischen zwei Punkten.'], GE = ['eine Gerade', 'Eine Gerade hört nie auf. Sie hat keinen Endpunkt.'], PU = ['ein Punkt', 'Ein Punkt ist nur eine einzige Stelle. Er hat keine Länge.'];
        if (s === 1) {
          const [a, b] = aus(r, [['A', 'B'], ['C', 'D'], ['P', 'Q'], ['M', 'N']]), art = aus(r, ['Strecke', 'Gerade', 'Punkt']), v = z(r, 0, 2);
          const pic = art === 'Strecke' ? linien({ strecken: [[...[[[1, 1], [6, 1]], [[1, 1], [6, 3]], [[2, 3], [7, 1]]][v], a, b]] }) : art === 'Gerade' ? linien({ geraden: [[...[[[0, 1], [9, 1]], [[0, 1], [9, 3]], [[0, 3], [9, 1]]][v], aus(r, ['g', 'h'])]] }) : linien({ punkte: [[[[4, 1], [2, 2], [6, 1]][v], a]] });
          const X = { Strecke: ['eine Strecke', 'Die Linie ist gerade und hört an zwei Punkten auf. Das ist eine Strecke.', [['eine Gerade', 'Eine Gerade hat kein Ende. Diese Linie hört an zwei Punkten auf.'], ['einen Punkt', 'Ein Punkt ist nur eine Stelle. Hier ist eine Linie zwischen zwei Punkten.']]], Gerade: ['eine Gerade', 'Die Linie hat keine Endpunkte. Sie geht in beide Richtungen immer weiter: eine Gerade.', [['eine Strecke', 'Eine Strecke hat zwei Endpunkte. Diese Linie hat keinen.'], ['einen Punkt', 'Ein Punkt ist nur eine Stelle. Hier ist eine lange Linie.']]], Punkt: ['einen Punkt', 'Das Kreuz zeigt eine einzige Stelle. Das ist ein Punkt.', [['eine Strecke', 'Eine Strecke ist eine Linie zwischen zwei Punkten. Siehst du hier eine Linie?'], ['eine Gerade', 'Eine Gerade ist eine Linie ohne Ende. Siehst du hier eine Linie?']]] }[art];
          return wahl(r, 'Was zeigt das Bild?', X[0], X[2].map(([t, satz]) => [t, 'begriff', satz]), 'Ist es eine Linie? Hat sie Endpunkte?', X[1], pic);
        }
        const [q, gut, why, f, pic, tipp] = aus(r, s === 2 ? [
          ['Welche Linie kannst du mit dem Lineal ausmessen?', 'die Strecke', 'Die Strecke geht von Punkt zu Punkt. Ihre Länge kannst du messen.', [['die Gerade', 'Die Gerade hört nie auf. Da findet das Lineal kein Ende.'], ['keine von beiden', 'Eine der beiden Linien hat Anfang und Ende. Die kannst du messen.']], BEIDE],
          ['Welche Linie hat keinen Anfang und kein Ende?', 'die Gerade', 'Die Gerade geht in beide Richtungen immer weiter.', [['die Strecke', 'Die Strecke beginnt an einem Punkt und endet an einem anderen.'], ['keine von beiden', 'Eine der beiden Linien läuft in beide Richtungen immer weiter.']], BEIDE],
          [`${kind} verlängert eine Strecke über beide Endpunkte hinaus, immer weiter. Was entsteht?`, GE[0], 'Ohne Endpunkte geht die Linie immer weiter. Das ist eine Gerade.', [['eine längere Strecke', 'Eine Strecke hätte wieder zwei Endpunkte. Hier hört die Linie nie auf.'], PU], linien({ strecken: [[[3, 1], [6, 1], 'A', 'B']], gedacht: [[[0, 1], [3, 1]], [[6, 1], [9, 1]]] })],
          [`${kind} zeichnet auf einer Geraden zwei Punkte C und D. Was liegt zwischen C und D?`, ST[0], 'Zwischen C und D liegt ein gerades Stück mit Anfang und Ende: eine Strecke.', [GE, PU], linien({ geraden: [[[0, 1], [9, 1], 'g']], punkte: [[[3, 1], 'C'], [[6, 1], 'D']] })],
          ['Wie viele Endpunkte hat eine Strecke?', 'zwei', 'Eine Strecke beginnt an einem Punkt und endet an einem anderen. Das sind zwei Endpunkte.', [['keinen', 'Keinen Endpunkt hat die Gerade. Die Strecke hört an beiden Seiten auf.'], ['einen', 'Die Strecke hört an beiden Seiten auf, nicht nur an einer.']], linien({ strecken: [[[2, 1], [7, 1], 'A', 'B']] })],
          ['Wie viele Endpunkte hat eine Gerade?', 'keinen', 'Die Gerade geht in beide Richtungen immer weiter. Sie hat keinen Endpunkt.', [['zwei', 'Zwei Endpunkte hat die Strecke. Die Gerade hört nie auf.'], ['einen', 'Die Gerade hört an keiner Seite auf.']], linien({ geraden: [[[0, 1], [9, 1], 'g']] })]
        ] : [
          ['Die Kante von einem Tisch: Was ist das?', ST[0], 'Die Tischkante ist gerade und hat Anfang und Ende. Sie ist eine Strecke.', [['eine Gerade', 'Die Tischkante hört an den Ecken auf. Eine Gerade hört nie auf.'], PU], BEIDE],
          ['Eine gespannte Wäscheleine zwischen zwei Pfosten: Was ist das?', ST[0], 'Die Leine ist gerade und hört an den Pfosten auf. Sie ist eine Strecke.', [['eine Gerade', 'Die Leine hört an den Pfosten auf. Eine Gerade hört nie auf.'], PU], BEIDE],
          ['Die Ecke von einem Blatt Papier: Was ist das?', PU[0], 'Die Ecke ist eine einzige Stelle ohne Länge. Das ist ein Punkt.', [['eine Strecke', 'Eine Strecke ist eine Linie. Die Ecke ist nur eine einzige Stelle.'], ['eine Gerade', 'Eine Gerade ist eine Linie ohne Ende. Die Ecke ist nur eine Stelle.']], { k: 'figur', nogrid: true, label: 'Blatt Papier', poly: [[[[2, 1], [7, 1], [7, 5], [2, 5]], 'gelb']] }, 'Ist die Ecke eine Linie? Oder nur eine einzige Stelle?'],
          ['Passt eine ganze Gerade auf ein Blatt Papier?', 'Nein, nur ein Stück davon', 'Eine Gerade geht in beide Richtungen immer weiter. Du zeichnest ein Stück und denkst dir den Rest.', [['Ja, auf ein großes Blatt', 'Kein Blatt ist groß genug. Die Gerade hört nie auf.'], ['Ja, immer', 'Die Gerade hört nie auf. Kein Blatt ist groß genug.']], linien({ geraden: [[[0, 1], [9, 1], 'g']] })],
          ['Wie viele Strecken kannst du zwischen zwei Punkten A und B zeichnen?', 'genau eine', 'Die Strecke ist der gerade Weg von A nach B. Davon gibt es nur einen.', [['zwei', 'Eine Strecke ist der gerade Weg. Gibt es wirklich zwei verschiedene gerade Wege?'], ['beliebig viele', 'Krumme Wege gibt es viele. Eine Strecke ist aber immer gerade.']], linien({ punkte: [[[2, 1], 'A'], [[7, 1], 'B']] }), 'Eine Strecke ist der gerade Weg. Wie viele gerade Wege gibt es von A nach B?'],
          ['Auf einer Geraden liegen die Punkte A, B und C. In wie viele Strecken teilt B das Stück von A bis C?', 'in zwei', 'Von A nach B und von B nach C: Das sind zwei Strecken.', [['in drei', 'Du hast die Punkte gezählt. Strecken liegen zwischen den Punkten.'], ['in vier', 'Außen geht die Gerade immer weiter. Das sind keine Strecken.']], linien({ geraden: [[[0, 1], [9, 1]]], punkte: [[[2, 1], 'A'], [[5, 1], 'B'], [[7, 1], 'C']] }), 'Fahre von A bis C. Jedes Stück zwischen zwei Punkten ist eine Strecke.']
        ]);
        return wahl(r, q, gut, f.map(([t, satz]) => [t, 'begriff', satz]), tipp || 'Denk an die zwei Fragen: Ist die Linie gerade? Hat sie Anfang und Ende?', why, pic);
      },
      (s, r) => {
        if (s === 3 && r() < .3) {
          const n = aus(r, [4, 5]), pts = n === 4 ? [[1, 1], [5, 1], [5, 5], [1, 5]] : [[2, 1], [6, 1], [7.2, 4.6], [4, 6.8], [.8, 4.6]], alle = pts.flatMap((p, i) => pts.slice(i + 1).map(q => [[p, q]])), a = n * (n - 1) / 2;
          return zahl('Jeder Punkt ist mit jedem anderen verbunden. Wie viele Strecken sind es?', a, 'Strecken', 'Zähle erst die Strecken außen herum. Zähle dann die Strecken innen.', `Außen herum sind es ${n} Strecken, innen noch ${a - n}. Zusammen ${n} + ${a - n} = ${a}.`, { k: 'figur', nogrid: true, label: `${n} Punkte, alle verbunden`, poly: [...alle, ...pts.flatMap(p => kreuz(...p))] }, { fallen: [[n, 'schritt', 'Das sind die Strecken außen herum. Innen liegen auch noch Strecken.'], [a - n, 'schritt', 'Das sind nur die Strecken innen. Die Strecken außen herum zählen auch.'], ...(n === 4 ? [[8, 'begriff', 'Wo sich zwei Strecken kreuzen, hört keine auf. Eine Strecke geht von Punkt zu Punkt.']] : [])], schritte: [['Wie viele Strecken liegen außen herum?', n], ['Wie viele Strecken liegen innen?', a - n], ['Wie viele sind es zusammen?', a]] });
        }
        const zu = s > 1 && r() < .4, n = zu ? z(r, 3, s === 2 ? 5 : 6) : s === 1 ? z(r, 2, 4) : s === 2 ? z(r, 3, 5) : z(r, 4, 7);
        if (zu) { const pts = { 3: DREI, 4: VIER, 5: HAUS, 6: [[2, 1], [6, 1], [8, 3], [6, 5], [2, 5], [.5, 3]] }[n]; return zahl('Aus wie vielen Strecken besteht die Figur?', n, 'Strecken', 'Jede Strecke geht von einem Punkt zum nächsten. Merke dir, wo du anfängst.', `Die Figur hat ${n} Punkte. Von jedem geht es zum nächsten und am Ende zurück zum ersten: ${n} Strecken.`, { k: 'figur', nogrid: true, label: `Figur aus ${n} Strecken`, poly: [...pts.map((p, i) => [[p, pts[(i + 1) % n]]]), ...pts.flatMap(p => kreuz(...p))] }, { fallen: [[n - 1, 'schritt', 'Die Strecke zurück zum ersten Punkt zählt auch.'], [n + 1, 'ablesen', 'Du hast eine Strecke doppelt gezählt. Merke dir, wo du anfängst.']] }); }
        const oben = r() < .5, pts = Array.from({ length: n + 1 }, (_, i) => [r2(.5 + i * 8 / n), (i % 2 === 0) === oben ? z(r, 3, 4) : z(r, 1, 2)]); // Zickzack, damit nie drei Punkte auf einer Linie liegen
        return zahl('Aus wie vielen Strecken besteht der Weg?', n, 'Strecken', 'Jede Strecke geht von einem Punkt zum nächsten. Zähle sie der Reihe nach.', `Der Weg hat ${n + 1} Punkte. Dazwischen liegen ${n} Strecken.`, { k: 'figur', nogrid: true, label: `Weg aus ${n} Strecken`, poly: [...zug(pts), ...pts.flatMap(p => kreuz(...p))] }, { fallen: [[n + 1, 'begriff', 'Du hast die Punkte gezählt. Strecken sind die Linien dazwischen.'], [n - 1, 'ablesen', 'Eine Strecke fehlt noch. Zähle von Punkt zu Punkt.']] });
      },
      (s, r) => {
        if (s === 3) { const a = z(r, 2, 6), b = z(r, 2, 5); return zahl('Jedes Kästchen ist 1 cm lang. Wie lang ist der Weg von A über B nach C?', a + b, 'cm', 'Miss jede Strecke einzeln. Zähle die Kästchen.', `Die Strecke von A nach B ist ${a} cm lang, die von B nach C ${b} cm. Zusammen ${a} + ${b} = ${a + b} cm.`, linien({ gitter: true, strecken: [[[1, 1], [1 + a, 1]], [[1 + a, 1], [1 + a, 1 + b]]], lab: [[.4, 1, 'A'], [1.6 + a, 1, 'B'], [1.6 + a, 1 + b, 'C']] }), { fallen: [[a, 'schritt', 'Das ist nur die Strecke von A nach B. Der Weg geht weiter bis C.'], [b, 'schritt', 'Das ist nur die Strecke von B nach C. Die erste Strecke gehört auch dazu.'], [a + b + 1, 'ablesen', 'Zähle die Kästchen zwischen den Punkten, nicht die Gitterlinien.']], schritte: [['Wie lang ist die Strecke von A nach B?', a], ['Wie lang ist die Strecke von B nach C?', b], ['Wie lang ist der ganze Weg?', a + b]] }); }
        const hoch = s === 2 && r() < .5, l = z(r, 2, s === 1 || hoch ? 6 : 8), a = s === 1 ? 1 : z(r, 1, 2), p = hoch ? [1, a] : [a, 1], q = hoch ? [1, a + l] : [a + l, 1];
        return zahl('Jedes Kästchen ist 1 cm lang. Wie lang ist die Strecke von A nach B?', l, 'cm', 'Zähle die Kästchen zwischen A und B.', `Zwischen A und B liegen ${l} Kästchen. Die Strecke ist ${l} cm lang.`, linien({ gitter: true, strecken: [[p, q]], lab: hoch ? [[1.6, a, 'A'], [1.6, a + l, 'B']] : [[a, 1.65, 'A'], [a + l, 1.65, 'B']] }), { fallen: [[l + 1, 'ablesen', 'Du hast die Gitterlinien gezählt. Zähle die Kästchen zwischen A und B.'], [l - 1, 'ablesen', 'Ein Kästchen fehlt noch. Zähle von A bis ganz zu B.']] });
      }
    ]
  });

  // ---------- Klasse 3: Rechter Winkel ----------
  const FETZEN = [[1, 1.6], [2.6, .8], [4.4, 1.3], [6.4, .7], [7.6, 2.4], [7, 4.4], [5.2, 5.2], [3.2, 4.7], [1.3, 4]], FALT1 = [[1, 1], [7.6, 1], [7.9, 2.5], [6.6, 4.1], [4.6, 3.6], [2.9, 4.4], [1.4, 3.1]], FALT2 = [[1, 1], [5.2, 1], [5.5, 2.4], [4.3, 3.8], [2.7, 3.4], [1, 4.3]];
  /** Kleines Quadrat in der Ecke v zwischen den Richtungen a und b: das Zeichen für den rechten Winkel */
  const eckzeichen = (v, a, b, g = .6) => { const u = a.map(t => t / Math.hypot(...a) * g), w = b.map(t => t / Math.hypot(...b) * g); return [[v, [v[0] + u[0], v[1] + u[1]], [v[0] + u[0] + w[0], v[1] + u[1] + w[1]], [v[0] + w[0], v[1] + w[1]]].map(p => p.map(r2)), 'pink']; };
  const papier = (pts, { zeichen, kante = [], c = 'gelb', heft } = {}) => ({ k: 'figur', nogrid: true, label: 'Gefaltetes Papier', poly: [...(heft ? [[[[1, 1], [8.5, 1], [8.5, 5.6], [1, 5.6]], 'blau']] : []), [pts, c], ...(zeichen ? [eckzeichen([1, 1], [1, 0], [0, 1])] : [])], dash: kante });
  const winkelbild = (a, b, { zeichen, gitter = true } = {}) => { const v = [Math.max(0, -a[0], -b[0]) + 1, Math.max(0, -a[1], -b[1]) + 1]; return { k: 'figur', nogrid: !gitter, label: 'Winkel', poly: [...(zeichen ? [eckzeichen(v, a, b)] : []), [[v, [v[0] + a[0], v[1] + a[1]]]], [[v, [v[0] + b[0], v[1] + b[1]]]]] }; };
  /** Zählt die rechten Winkel eines Vielecks (Skalarprodukt der beiden Seiten ist 0) */
  const rechte = pts => pts.filter((p, i) => { const a = pts[(i + pts.length - 1) % pts.length], b = pts[(i + 1) % pts.length]; return Math.abs((a[0] - p[0]) * (b[0] - p[0]) + (a[1] - p[1]) * (b[1] - p[1])) < 1e-9; });
  const ecken4 = (pts, c = 'blau') => ({ k: 'figur', nogrid: true, label: 'Rechteck mit 4 rechten Winkeln', poly: [[pts, c], ...pts.map((p, i) => { const a = pts[(i + 3) % 4], b = pts[(i + 1) % 4]; return eckzeichen(p, [a[0] - p[0], a[1] - p[1]], [b[0] - p[0], b[1] - p[1]]); })] });
  const RDREI = [[1, 1], [6, 1], [1, 4]];
  const dreieckMit = (...zeichen) => ({ k: 'figur', label: 'Dreieck im Gitter', poly: [[RDREI, 'gelb'], ...zeichen.map(i => i === 0 ? eckzeichen([1, 1], [1, 0], [0, 1]) : marke(...RDREI[i]))] });
  Fertig('geo3.winkel', {
    merk: 'Falte ein Blatt zweimal, Kante auf Kante: Die Ecke ist ein rechter Winkel.',
    clip: [
      ['Lena reißt ein Stück Papier ab. Keine Kante ist gerade.', papier(FETZEN)],
      ['Sie faltet es einmal. Die Faltkante ist gerade.', papier(FALT1, { kante: [[[1, 1], [7.6, 1]]] })],
      ['Sie faltet noch einmal: Faltkante genau auf Faltkante.', papier(FALT2, { kante: [[[1, 4.3], [1, 1], [5.2, 1]]] })],
      ['Diese Ecke heißt rechter Winkel. Ein kleines Quadrat markiert ihn.', papier(FALT2, { zeichen: true })],
      ['Das gefaltete Papier ist jetzt ihr Faltwinkel. Passt er genau in die Heftecke?', papier(FALT2, { heft: true }), { frage: ['ja', 'nein'], ok: 0 }],
      ['Ja. Das Heft hat 4 rechte Winkel.', ecken4([[1, 1], [8, 1], [8, 5.5], [1, 5.5]])],
      ['Ist eine Ecke enger oder weiter als der Faltwinkel? Dann ist sie kein rechter Winkel.', { k: 'figur', nogrid: true, label: 'Ein enger und ein weiter Winkel', poly: [[[[1, 1], [4, 1]]], [[[1, 1], [3, 3.5]]], [[[7.5, 1], [10.5, 1]]], [[[7.5, 1], [5.8, 3.5]]]], lab: [[2.5, .2, 'enger'], [8.5, .2, 'weiter']] }]
    ],
    zeig: [
      ['Hat das Dreieck einen rechten Winkel? Wir prüfen jede Ecke mit dem Faltwinkel.', dreieckMit()],
      ['Ecke unten links: Der Faltwinkel passt genau. Beide Seiten liegen an.', dreieckMit(0)],
      ['Ecke unten rechts: Sie ist enger als der Faltwinkel. Kein rechter Winkel.', dreieckMit(0, 1)],
      ['Ecke oben: auch enger. Das Dreieck hat genau einen rechten Winkel.', dreieckMit(0, 1, 2)]
    ],
    anders: [
      ['Schau auf die Uhr um 3. Der große Zeiger zeigt nach oben, der kleine nach rechts.', { k: 'uhr', h: 3, m: 0 }],
      ['Der kleine Zeiger hat eine Vierteldrehung gemacht. Zwischen den Zeigern ist ein rechter Winkel.', { k: 'uhr', list: [{ h: 12, m: 0, cap: '12 Uhr' }, { h: 3, m: 0, cap: '3 Uhr' }] }],
      ['Um 9 Uhr ist es wieder ein rechter Winkel. Um 6 Uhr nicht: Da ist es eine gerade Linie.', { k: 'uhr', list: [{ h: 9, m: 0, cap: '9 Uhr' }, { h: 6, m: 0, cap: '6 Uhr' }] }]
    ],
    gen: [
      (s, r) => {
        const art = aus(r, ['recht', 'recht', 'enger', 'weiter']), schraeg = s === 3 ? [[[2, 1], [-1, 2]], [[1, 2], [-2, 1]], [[2, -1], [1, 2]], [[2, 2], [-2, 2]]] : [[[2, 2], [-2, 2]], [[2, 2], [2, -2]], [[-2, -2], [2, -2]]];
        const [a, b] = aus(r, { recht: s === 1 ? [[[3, 0], [0, 3]], [[-3, 0], [0, 3]], [[3, 0], [0, -3]], [[-4, 0], [0, -2]], [[4, 0], [0, 2]]] : s === 2 ? [[[3, 0], [0, 3]], [[-3, 0], [0, -3]], ...schraeg] : schraeg, enger: s === 3 ? [[[3, 0], [1, 2]], [[0, 3], [2, 1]], [[-3, 0], [-1, 2]], [[2, 2], [0, 3]]] : [[[3, 0], [2, 2]], [[0, 3], [2, 2]], [[-3, 0], [-2, 2]], [[3, 0], [3, 1]]], weiter: s === 3 ? [[[3, 0], [-1, 3]], [[0, 3], [2, -1]], [[-3, 0], [1, 3]], [[2, 2], [-3, 0]]] : [[[3, 0], [-2, 2]], [[0, 3], [2, -2]], [[-3, 0], [2, 2]], [[3, 0], [-3, 1]]] }[art]);
        const gut = { recht: 'Ja', enger: 'Nein, er ist enger', weiter: 'Nein, er ist weiter' }[art], liegtSchraeg = art === 'recht' && a[0] && a[1];
        const f = { recht: [['Nein, er ist enger', 'ablesen', liegtSchraeg ? 'Der Winkel liegt schräg. Dreh den Faltwinkel in Gedanken mit. Passt er dann?' : 'Lege in Gedanken den Faltwinkel an. Passen beide Seiten genau?'], ['Nein, er ist weiter', 'ablesen', liegtSchraeg ? 'Der Winkel liegt schräg. Dreh den Faltwinkel in Gedanken mit. Passt er dann?' : 'Lege in Gedanken den Faltwinkel an. Passen beide Seiten genau?']], enger: [['Ja', 'ablesen', 'Lege in Gedanken den Faltwinkel an. Passt er genau in die Ecke?'], ['Nein, er ist weiter', 'begriff', 'Weiter heißt: mehr geöffnet als der Faltwinkel. Schau noch einmal genau hin.']], weiter: [['Ja', 'ablesen', 'Lege in Gedanken den Faltwinkel an. Füllt er die Ecke genau aus?'], ['Nein, er ist enger', 'begriff', 'Enger heißt: weniger geöffnet als der Faltwinkel. Schau noch einmal genau hin.']] }[art];
        return wahl(r, 'Ist das ein rechter Winkel?', gut, f, 'Stell dir den Faltwinkel vor. Passt er genau in die Ecke? Die Kästchen helfen dir.', { recht: 'Der Faltwinkel passt genau hinein. Es ist ein rechter Winkel.', enger: 'Der Winkel ist weniger geöffnet als der Faltwinkel. Er ist enger als ein rechter Winkel.', weiter: 'Der Winkel ist mehr geöffnet als der Faltwinkel. Er ist weiter als ein rechter Winkel.' }[art], winkelbild(a, b));
      },
      (s, r) => {
        const a = z(r, 3, 6), b = z(r, 2, 4), spiegeln = r() < .5;
        const roh = aus(r, [[[[1, 1], [1 + a, 1], [1 + a, 1 + b], [1, 1 + b]], [[1, 1], [1 + b, 1], [1 + b, 1 + b], [1, 1 + b]], [[1, 1], [1 + a, 1], [1, 1 + b]], [[1, 1], [2 + a, 1], [1, 2 + b]]], [[[1, 1], [6, 1], [4, 4], [1, 4]], [[1, 1], [5, 1], [7, 4], [3, 4]], [[1, 1], [7, 1], [4, 5]], [[1, 1], [5, 1], [5, 3], [3, 4], [1, 3]], [[1, 1], [7, 1], [5, 4], [1, 4]], [[1, 1], [4, 1], [6, 4], [3, 4]]], [[[4, 1], [7, 4], [4, 7], [1, 4]], [[4, 1], [6, 4], [4, 7], [2, 4]], [[1, 3], [4, 6], [7, 3]], [[1, 1], [5, 1], [5, 3], [3, 5], [1, 3]], [[1, 1], [7, 1], [5, 4], [3, 4]], [[3, 1], [6, 4], [4, 6], [1, 3]]]][s - 1]);
        const mx = Math.max(...roh.map(p => p[0])), pts = roh.map(([x, y]) => [spiegeln ? mx + 1 - x : x, y]), n = rechte(pts).length, e = pts.length;
        return zahl('Wie viele rechte Winkel hat die Figur?', n, 'rechte Winkel', 'Prüfe jede Ecke einzeln mit dem Faltwinkel. Die Kästchen helfen dir.', n === 0 ? 'In keine Ecke passt der Faltwinkel genau. Die Figur hat 0 rechte Winkel.' : n === e ? `Der Faltwinkel passt genau in alle ${n} Ecken.` : `Der Faltwinkel passt genau in ${n === 1 ? 'eine Ecke' : `${n} Ecken`}. Die anderen Ecken sind enger oder weiter.`, { k: 'figur', label: `Figur mit ${e} Ecken`, poly: [[pts, aus(r, FARBEN)]] },
          { fallen: [[e, 'begriff', 'Du hast alle Ecken gezählt. Rechte Winkel sind nur die Ecken, in die der Faltwinkel genau passt.'], ...(n ? [[n - 1, 'schritt', n === e && s === 3 ? 'Die Figur steht auf der Spitze. Dreh den Faltwinkel mit: Er passt in jede Ecke.' : 'Ein rechter Winkel fehlt noch. Prüfe jede Ecke einzeln.']] : []), ...(n === e && s === 3 ? [[0, 'ablesen', 'Die Figur steht auf der Spitze. Dreh den Faltwinkel mit: Er passt in jede Ecke.']] : [])] });
      },
      (s, r) => {
        const gut = aus(r, [3, 9]), f = mische(r, s === 1 ? [6, 12, 1, 5] : s === 2 ? [2, 4, 8, 10, 6] : [1, 2, 4, 5, 7, 8, 10, 11]).slice(0, 2);
        return wahl(r, 'Bei welcher Uhrzeit bilden die Zeiger einen rechten Winkel?', `${gut} Uhr`, f.map(h => [`${h} Uhr`, 'ablesen', h === 6 ? 'Um 6 Uhr zeigen die Zeiger in entgegengesetzte Richtungen. Das ist eine gerade Linie.' : h === 12 ? 'Um 12 Uhr liegen beide Zeiger übereinander.' : [1, 2, 10, 11].includes(h) ? `Um ${h} Uhr stehen die Zeiger enger zusammen als der Faltwinkel.` : `Um ${h} Uhr sind die Zeiger weiter geöffnet als der Faltwinkel.`]),
          'Der große Zeiger zeigt nach oben. Wohin muss der kleine zeigen?', `Um ${gut} Uhr zeigt der große Zeiger nach oben und der kleine genau zur Seite. Das ist ein rechter Winkel.`, { k: 'uhr', list: mische(r, [gut, ...f]).map(h => ({ h, m: 0, cap: `${h} Uhr` })) });
      }
    ]
  });

  // ---------- Klasse 3: Parallel und senkrecht ----------
  const strich = (p, q) => [[p, q]];
  const geraden = (l, { gitter = true, rot = [], zeichen = [], lab = [], extra = [] } = {}) => ({ k: 'figur', nogrid: !gitter, label: 'Geraden', poly: [...extra, ...zeichen.map(([v, a, b]) => eckzeichen(v, a, b)), ...l.map(([p, q]) => strich(p, q))], dash: rot, lab });
  // Paare von Geraden nach Stufe: [Gerade 1, Gerade 2, knapp?]. knapp: fast parallel, ohne Kreuzung im Bild
  const PAARE = {
    parallel: [[[[[0, 1], [8, 1]], [[0, 4], [8, 4]]], [[[2, 0], [2, 6]], [[5, 0], [5, 6]]], [[[0, 2], [8, 2]], [[0, 5], [8, 5]]]], [[[[0, 0], [5, 5]], [[3, 0], [8, 5]]], [[[0, 5], [5, 0]], [[3, 5], [8, 0]]], [[[1, 0], [1, 6]], [[3, 0], [3, 6]]]], [[[[0, 0], [8, 4]], [[0, 2], [8, 6]]], [[[0, 4], [8, 0]], [[0, 6], [8, 2]]], [[[1, 0], [4, 6]], [[4, 0], [7, 6]]]]],
    senkrecht: [[[[[0, 3], [8, 3]], [[4, 0], [4, 6]]], [[[0, 1], [8, 1]], [[2, 0], [2, 5]]], [[[0, 1], [8, 1]], [[5, 0], [5, 5]]]], [[[[1, 0], [6, 5]], [[1, 5], [6, 0]]], [[[0, 4], [8, 4]], [[6, 0], [6, 6]]], [[[2, 0], [7, 5]], [[7, 1], [3, 5]]]], [[[[0, 1], [8, 5]], [[5, 0], [2, 6]]], [[[0, 5], [8, 1]], [[3, 0], [6, 6]]], [[[1, 0], [3, 6]], [[0, 4], [6, 2]]]]],
    keins: [[[[[0, 1], [8, 1]], [[1, 0], [6, 5]]], [[[4, 0], [4, 6]], [[1, 1], [7, 5]]], [[[0, 3], [8, 3]], [[2, 6], [6, 0]]]], [[[[0, 1], [8, 1]], [[0, 2], [8, 4]], 1], [[[0, 5], [8, 5]], [[0, 4], [8, 1]], 1], [[[0, 0], [6, 6]], [[2, 6], [5, 0]]]], [[[[0, 0], [8, 4]], [[0, 2], [8, 5]], 1], [[[0, 1], [8, 5]], [[3, 0], [5, 6]]], [[[1, 0], [2, 6]], [[4, 0], [7, 6]], 1]]]
  };
  const LAGE = ['parallel', 'senkrecht', 'keins von beiden'];
  const BILD = {
    leiter: geraden([[[2, 0], [2, 7]], [[5, 0], [5, 7]], ...[1, 2, 3, 4, 5, 6].map(y => [[2, y], [5, y]])], { gitter: false }),
    tor: geraden([[[0, 0], [9, 0]], [[1, 0], [1, 4]], [[8, 0], [8, 4]], [[1, 4], [8, 4]]], { gitter: false }),
    fenster: geraden([[[4, 0], [4, 6]], [[1, 3], [7, 3]]], { gitter: false, extra: [[[[1, 0], [7, 0], [7, 6], [1, 6]], 'blau']] }),
    zelt: geraden([[[0, 0], [9, 0]], [[1, 0], [4.5, 5]], [[8, 0], [4.5, 5]]], { gitter: false }),
    gleis: geraden([[[0, 1], [9, 1]], [[0, 3], [9, 3]], ...[1, 3, 5, 7].map(x => [[x, .4], [x, 3.6]])], { gitter: false })
  };
  const SCHIENEN = [[[0, 1], [9, 1]], [[0, 3], [9, 3]]], GH = [[[0, 4], [8, 4]], [[0, 1], [8, 1]]], BLATT = [[[[1, 1], [8, 1], [8, 6], [1, 6]], 'gelb']];
  Fertig('geo3.parallel', {
    merk: 'Parallel: überall gleicher Abstand. Senkrecht: Die Linien treffen sich im rechten Winkel.',
    clip: [
      ['Zwei Schienen laufen nebeneinander. Treffen sie sich?', geraden(SCHIENEN, { gitter: false })],
      ['Nein. Ihr Abstand ist überall gleich groß.', geraden(SCHIENEN, { rot: [[[2, 1], [2, 3]], [[7, 1], [7, 3]]] })],
      ['Solche Geraden heißen parallel.', geraden(SCHIENEN, { gitter: false, lab: [[8.3, 3.6, 'g'], [8.3, 1.6, 'h']] })],
      ['Eine Schwelle liegt quer. Sie trifft die Schiene im rechten Winkel.', geraden([...SCHIENEN, [[4, .3], [4, 3.7]]], { gitter: false, zeichen: [[[4, 1], [1, 0], [0, 1]]] })],
      ['Das heißt: Schwelle und Schiene sind senkrecht zueinander.', geraden([...SCHIENEN, [[4, .3], [4, 3.7]]], { gitter: false, zeichen: [[[4, 1], [1, 0], [0, 1]], [[4, 3], [1, 0], [0, 1]]] })],
      ['Das H: Wie liegen die beiden langen Striche zueinander?', big('H'), { frage: ['parallel', 'senkrecht'], ok: 0 }],
      ['Parallel. Und der Querstrich steht senkrecht auf beiden.', big('H')]
    ],
    zeig: [
      ['Sind die Geraden g und h parallel? Miss den Abstand an zwei Stellen.', geraden(GH, { lab: [[8.7, 4, 'g'], [8.7, 1, 'h']] })],
      ['Links liegen 3 Kästchen zwischen g und h.', geraden(GH, { rot: [[[1, 1], [1, 4]]], lab: [[8.7, 4, 'g'], [8.7, 1, 'h']] })],
      ['Rechts sind es auch 3 Kästchen. Der Abstand bleibt gleich.', geraden(GH, { rot: [[[1, 1], [1, 4]], [[7, 1], [7, 4]]], lab: [[8.7, 4, 'g'], [8.7, 1, 'h']] })],
      ['Überall gleicher Abstand: g und h sind parallel. Sie treffen sich nie.', geraden(GH, { lab: [[8.7, 4, 'g'], [8.7, 1, 'h']] })]
    ],
    anders: [
      ['Falte ein Blatt einmal und klapp es auf. Du siehst eine gerade Faltlinie.', geraden([], { gitter: false, extra: BLATT, rot: [[[4.5, 1], [4.5, 6]]] })],
      ['Falte quer dazu, Faltlinie genau auf Faltlinie. Die neue Linie ist senkrecht zur ersten.', geraden([], { gitter: false, extra: BLATT, rot: [[[4.5, 1], [4.5, 6]], [[1, 4], [8, 4]]], zeichen: [[[4.5, 4], [1, 0], [0, 1]]] })],
      ['Falte noch eine Linie genauso. Auch sie ist senkrecht zur ersten.', geraden([], { gitter: false, extra: BLATT, rot: [[[4.5, 1], [4.5, 6]], [[1, 4], [8, 4]], [[1, 2.2], [8, 2.2]]], zeichen: [[[4.5, 4], [1, 0], [0, 1]], [[4.5, 2.2], [1, 0], [0, 1]]] })],
      ['Die zwei Querlinien sind parallel: Beide stehen senkrecht auf derselben Linie.', geraden([], { gitter: false, extra: BLATT, rot: [[[4.5, 1], [4.5, 6]], [[1, 4], [8, 4]], [[1, 2.2], [8, 2.2]]] })]
    ],
    gen: [
      (s, r) => {
        const art = aus(r, ['parallel', 'senkrecht', 'keins']), [g, h, knapp] = aus(r, [...PAARE[art][s - 1], ...(s > 1 ? PAARE[art][s - 2] : [])]), fx = r() < .5, fy = r() < .5, um = l => l.map(([x, y]) => [fx ? 8 - x : x, fy ? 6 - y : y]);
        const F = { parallel: [['senkrecht', 'begriff', 'Senkrecht heißt: Die Geraden treffen sich im rechten Winkel. Diese treffen sich nie.'], ['keins von beiden', 'ablesen', 'Miss den Abstand an zwei Stellen in Kästchen. Er ist überall gleich.']], senkrecht: [['parallel', 'begriff', 'Parallele Geraden treffen sich nie. Diese treffen sich.'], ['keins von beiden', 'ablesen', 'Lege den Faltwinkel an den Treffpunkt. Er passt genau.']], keins: knapp ? [['parallel', 'ablesen', 'Miss den Abstand an beiden Enden. Er ist nicht gleich. Verlängert treffen sich die Geraden.'], ['senkrecht', 'begriff', 'Senkrecht heißt: Sie treffen sich im rechten Winkel. Hier gibt es keinen rechten Winkel.']] : [['senkrecht', 'ablesen', 'Die Geraden kreuzen sich, aber nicht im rechten Winkel. Der Faltwinkel passt nicht.'], ['parallel', 'begriff', 'Parallele Geraden treffen sich nie. Diese kreuzen sich.']] }[art];
        const why = { parallel: 'Der Abstand ist überall gleich groß. Die Geraden treffen sich nie: Sie sind parallel.', senkrecht: 'Die Geraden treffen sich im rechten Winkel. Sie sind senkrecht zueinander.', keins: knapp ? 'Der Abstand ändert sich, also sind sie nicht parallel. Einen rechten Winkel bilden sie auch nicht.' : 'Die Geraden kreuzen sich, also sind sie nicht parallel. Der Winkel ist kein rechter, also sind sie auch nicht senkrecht.' }[art];
        return wahl(r, 'Wie liegen die beiden Geraden zueinander?', art === 'keins' ? LAGE[2] : art, F, 'Treffen sich die Geraden? Dann prüfe den Winkel. Sonst miss den Abstand an zwei Stellen.', why, geraden([um(g), um(h)]));
      },
      (s, r) => {
        const art = s === 3 && r() < .4 ? 'beides' : r() < .5 ? 'par' : 'senk';
        const PAR = { H: 'Beim H laufen die zwei langen Striche mit gleichem Abstand nebeneinander.', N: 'Beim N laufen die zwei geraden Striche außen mit gleichem Abstand nebeneinander.', Z: 'Beim Z haben der obere und der untere Strich überall den gleichen Abstand.', E: 'Beim E haben die drei kurzen Striche überall den gleichen Abstand.', F: 'Beim F haben die zwei kurzen Striche überall den gleichen Abstand.' }, SENK = { L: 'Beim L treffen sich die zwei Striche im rechten Winkel.', T: 'Beim T trifft der Querstrich den langen Strich im rechten Winkel.', H: 'Beim H trifft der Querstrich die langen Striche im rechten Winkel.', E: 'Beim E treffen die kurzen Striche den langen im rechten Winkel.', F: 'Beim F treffen die kurzen Striche den langen im rechten Winkel.' };
        const gut = aus(r, art === 'par' ? (s === 1 ? ['H', 'E', 'F'] : Object.keys(PAR)) : art === 'senk' ? (s === 1 ? ['L', 'T'] : Object.keys(SENK)) : ['H', 'E', 'F']);
        const f = mische(r, art === 'par' ? ['L', 'T', 'V', 'A', 'Y'] : art === 'senk' ? ['V', 'N', 'Z', 'A', 'W', 'Y'] : ['N', 'Z', 'L', 'T', 'V']).slice(0, 2);
        const satz = b => art === 'par' || (art === 'beides' && 'LTV'.includes(b)) ? `Beim ${b} treffen sich alle Striche. Parallele Striche treffen sich nie.` : `Beim ${b} treffen sich die Striche schräg. Der Faltwinkel passt nicht.`;
        return wahl(r, art === 'par' ? 'In welchem Buchstaben sind zwei Striche parallel?' : art === 'senk' ? 'In welchem Buchstaben stehen zwei Striche senkrecht aufeinander?' : 'Welcher Buchstabe hat parallele Striche und auch einen rechten Winkel?', gut, f.map(b => [b, art === 'par' ? 'begriff' : 'ablesen', satz(b)]),
          art === 'senk' ? 'Senkrecht heißt: Zwei Striche treffen sich im rechten Winkel.' : art === 'par' ? 'Parallel heißt: überall gleicher Abstand. Die Striche treffen sich nie.' : 'Prüfe beides: Haben zwei Striche überall gleichen Abstand? Passt irgendwo der Faltwinkel?', art === 'par' ? `${PAR[gut]} Sie sind parallel.` : art === 'senk' ? `${SENK[gut]} Sie sind senkrecht zueinander.` : `${PAR[gut]} ${SENK[gut].replace(`Beim ${gut} `, 'Außerdem ')}`, big(mische(r, [gut, ...f]).join('\u2003')));
      },
      (s, r) => {
        const [q, lage, bild, eigen] = aus(r, [[
          ['Schau auf zwei Sprossen der Leiter. Wie liegen sie zueinander?', 0, 'leiter'], ['Schau auf die beiden Pfosten vom Tor. Wie stehen sie zueinander?', 0, 'tor'], ['Schau auf Pfosten und Latte vom Tor. Wie stehen sie zueinander?', 1, 'tor'], ['Schau auf die beiden Schienen. Wie liegen sie zueinander?', 0, 'gleis'], ['Schau auf die zwei Streben im Fensterkreuz. Wie liegen sie zueinander?', 1, 'fenster']
        ], [
          ['Schau auf eine Sprosse und eine Seitenstange der Leiter. Wie liegen sie zueinander?', 1, 'leiter'], ['Schau auf eine Schiene und eine Schwelle. Wie liegen sie zueinander?', 1, 'gleis'], ['Schau auf zwei Schwellen. Wie liegen sie zueinander?', 0, 'gleis'], ['Schau auf die beiden Zeltstangen. Wie stehen sie zueinander?', 2, 'zelt', 'Die Zeltstangen treffen sich oben an der Spitze. Parallele Linien treffen sich nie.'], ['Schau auf den linken und den rechten Fensterrand. Wie liegen sie zueinander?', 0, 'fenster']
        ], [
          ['Schau auf eine Zeltstange und den Boden. Wie liegen sie zueinander?', 2, 'zelt', 'Die Zeltstange trifft den Boden. Parallele Linien treffen sich nie.'], ['Schau auf die Latte vom Tor und den Boden. Wie liegen sie zueinander?', 0, 'tor'], ['Schau auf die beiden Seitenstangen der Leiter. Wie liegen sie zueinander?', 0, 'leiter'], ['Schau auf den oberen Fensterrand und die Strebe, die nach unten läuft. Wie liegen sie zueinander?', 1, 'fenster'], ['Schau auf den Pfosten vom Tor und den Boden. Wie stehen sie zueinander?', 1, 'tor']
        ]][s - 1]);
        const F = [[[LAGE[1], 'begriff', 'Senkrecht wären sie, wenn sie sich im rechten Winkel treffen. Sie treffen sich aber nie.'], [LAGE[2], 'ablesen', 'Ihr Abstand ist überall gleich. Wie heißt das bei Linien?']], [[LAGE[0], 'begriff', 'Parallele Linien treffen sich nie. Diese beiden treffen sich.'], [LAGE[2], 'ablesen', 'Wo sie sich treffen, passt der Faltwinkel genau.']], [[LAGE[0], 'begriff', eigen], [LAGE[1], 'ablesen', 'Sie treffen sich, aber schräg. Der Faltwinkel passt nicht.']]][lage];
        return wahl(r, q, LAGE[lage], F, 'Treffen sich die beiden Linien? Wenn ja: Passt der Faltwinkel?', ['Der Abstand ist überall gleich groß, und sie treffen sich nie. Sie sind parallel.', 'Sie treffen sich im rechten Winkel. Sie sind senkrecht zueinander.', 'Sie treffen sich, also sind sie nicht parallel. Der Winkel ist kein rechter, also auch nicht senkrecht.'][lage], BILD[bild]);
      },
      (s, r) => {
        const k = z(r, 1, Math.min(3, s + 1)), m = z(r, 1, 2), art = s === 1 ? 0 : s === 2 ? aus(r, [0, 1]) : 2;
        // art 0: rote Gerade liegt quer, 1: sie steht, 2: sie läuft schräg.
        // Jede Gerade läuft von Bildrand zu Bildrand. Keine endet an einer anderen, nie treffen sich drei in einem Punkt.
        const roh = art === 2 ? { rot: [[0, 0], [6, 6]], par: [[[2, 0], [8, 6]], [[0, 2], [4, 6]], [[4, 0], [8, 4]], [[0, 4], [2, 6]]], rest: aus(r, [[[[0, 1], [8, 1]], [[0, 3], [8, 3]], [[0, 5], [8, 5]]], [[[1, 0], [1, 6]], [[3, 0], [3, 6]], [[5, 0], [5, 6]]], [[[0, 5], [5, 0]], [[1, 6], [7, 0]], [[3, 6], [8, 1]]]]) } : { rot: [[0, 3], [8, 3]], par: [[[0, 1], [8, 1]], [[0, 2], [8, 2]], [[0, 4], [8, 4]], [[0, 5], [8, 5]]], rest: [[[1, 0], [3, 6]], [[4, 0], [4, 6]], [[5, 6], [7, 0]]] };
        const um = ([p, q]) => art === 1 ? [[p[1], p[0]], [q[1], q[0]]] : [p, q], par = mische(r, roh.par).slice(0, k), rest = mische(r, roh.rest).slice(0, m);
        return zahl('Wie viele Geraden sind parallel zur roten Geraden?', k, 'Geraden', 'Parallel heißt: überall gleicher Abstand, kein Treffpunkt. Prüfe jede Gerade einzeln.', `${k === 1 ? 'Eine Gerade läuft' : `${k} Geraden laufen`} mit überall gleichem Abstand neben der roten. Die ${m === 1 ? 'andere kreuzt' : 'anderen kreuzen'} sie.`, geraden([...par, ...rest].map(um), { rot: [um(roh.rot)] }),
          { fallen: [[k + m, 'begriff', 'Du hast alle Geraden gezählt. Parallel sind nur die, die überall gleich weit von der roten weg sind.'], [k + 1, 'ablesen', 'Die rote Gerade selbst zählt nicht mit.'], [m, 'begriff', 'Du hast die Geraden gezählt, die die rote kreuzen. Parallele kreuzen sie nie.']] });
      }
    ]
  });

  // ---------- Klasse 3: Symmetrieachsen zählen ----------
  const QUAD = [[1, 1], [5, 1], [5, 5], [1, 5]], RECHT = [[1, 1], [7, 1], [7, 5], [1, 5]], GDREI = [[1, 1], [7, 1], [4, 3.5]], PARA = [[1, 1], [6, 1], [8, 4], [3, 4]], RAUTE = [[4.5, 1], [8, 3], [4.5, 5], [1, 3]], HAUS2 = [[1, 1], [7, 1], [7, 4], [4, 6], [1, 4]];
  const QL = { hoch: [[3, .4], [3, 5.6]], quer: [[.4, 3], [5.6, 3]], d1: [[.5, .5], [5.5, 5.5]], d2: [[.5, 5.5], [5.5, .5]] }, RL = { hoch: [[4, .4], [4, 5.6]], quer: [[.4, 3], [7.6, 3]], d1: [[.5, .67], [7.5, 5.33]], d2: [[.5, 5.33], [7.5, .67]] };
  const achsen = (pts, l = [], c = 'gelb') => ({ k: 'figur', nogrid: true, label: l.length ? `Figur mit ${l.length === 1 ? 'einer Faltlinie' : `${l.length} Faltlinien`}` : 'Figur', poly: [[pts, c]], dash: l });
  // [Figur, rote Linie, Symmetrieachse?, Grund, wenn nicht]
  const ACHSFRAGEN = [[
    [QUAD, QL.hoch, 1], [QUAD, QL.quer, 1], [RECHT, RL.hoch, 1], [RECHT, RL.quer, 1], [HAUS2, [[4, .4], [4, 6.6]], 1],
    [QUAD, [[2, .4], [2, 5.6]], 0, 'Die Linie liegt nicht in der Mitte. Ein Teil ist größer als der andere.'], [HAUS2, [[.4, 3], [7.6, 3]], 0, 'Beim Falten landet das spitze Dach auf dem flachen Boden. Das passt nicht.'], [RECHT, [[3, .4], [3, 5.6]], 0, 'Die Linie liegt nicht in der Mitte. Ein Teil ist größer als der andere.']
  ], [
    [QUAD, QL.d1, 1], [QUAD, QL.d2, 1], [GDREI, [[4, .4], [4, 4.1]], 1],
    [RECHT, RL.d1, 0, 'Falte schräg: Die Ecken landen nicht aufeinander. Beim Rechteck passen nur die Mittellinien.'], [RECHT, RL.d2, 0, 'Falte schräg: Die Ecken landen nicht aufeinander. Beim Rechteck passen nur die Mittellinien.'], [GDREI, [[.4, .83], [6, 2.39]], 0, 'Falte schräg: Die Ecken landen nicht aufeinander. Hier passt nur die Linie durch die obere Spitze.']
  ], [
    [RAUTE, [[4.5, .4], [4.5, 5.6]], 1], [RAUTE, [[.4, 3], [8.6, 3]], 1], [QUAD, QL.d1, 1],
    [PARA, [[4.5, .4], [4.5, 4.6]], 0, 'Beim Falten kippen die schrägen Seiten in verschiedene Richtungen. Sie treffen sich nicht.'], [PARA, [[.5, .75], [8.5, 4.25]], 0, 'Falte schräg: Die beiden Ecken daneben landen nicht aufeinander.'], [RAUTE, [[1.7, 1.4], [7.3, 4.6]], 0, 'Diese Linie geht durch keine Ecke. Bei der Raute passen nur die Linien von Ecke zu Ecke.'], [RECHT, RL.d1, 0, 'Falte schräg: Die Ecken landen nicht aufeinander. Beim Rechteck passen nur die Mittellinien.']
  ]];
  // Form, Anzahl der Symmetrieachsen, Denkfehler
  const ACHSZAHL = [[
    ['quadrat', 4, [[2, 'schritt', 'Auch schräg von Ecke zu Ecke passt es. Zähle diese Faltlinien dazu.']]], ['rechteck', 2, [[4, 'regel', 'Schräg gefaltet landen die Ecken nicht aufeinander. Nur die Mittellinien passen.']]], ['dreieck', 3, [[1, 'schritt', 'Alle Seiten sind gleich lang. Du kannst von jeder Ecke aus falten.']]], ['pfeil', 1, [[2, 'regel', 'Nur entlang des Pfeils passt es. Quer landet die Spitze auf dem Schaft.']]], ['drachen', 1, [[2, 'regel', 'Nur die Linie von Spitze zu Spitze passt. Quer sind die Teile verschieden groß.']]]
  ], [
    ['raute', 2, [[4, 'regel', 'Bei der Raute passen nur die Linien von Ecke zu Ecke. Wie viele sind das?'], [0, 'ablesen', 'Falte von Ecke zu Ecke: Das passt. Wie viele solche Linien gibt es?']]], ['trapez', 1, [[2, 'regel', 'Quer passt es nicht: Oben und unten sind verschieden breit. Nur von oben nach unten passt es.']]], ['parallelogramm', 0, [[2, 'regel', 'Probier es in Gedanken: Landen die schrägen Seiten beim Falten aufeinander?'], [1, 'regel', 'Probier es in Gedanken: Landen die schrägen Seiten beim Falten aufeinander?']]], ['halbkreis', 1, [[2, 'regel', 'Quer gefaltet passt es nicht: Der Bogen und die gerade Seite landen nicht aufeinander.']]], ['oval', 2, [[1, 'schritt', 'Probiere beide Faltlinien durch die Mitte: von oben nach unten und quer.'], [4, 'regel', 'Schräg gefaltet passt das Oval nicht. Nur von oben nach unten und quer.']]], ['rechteck', 2, [[4, 'regel', 'Schräg gefaltet landen die Ecken nicht aufeinander. Nur die Mittellinien passen.']]]
  ], [
    ['fuenfeck', 5, [[1, 'schritt', 'Du kannst von jeder Ecke aus falten. Zähle die Ecken.'], [10, 'regel', 'Jede Faltlinie geht durch eine Ecke und die Mitte der Seite gegenüber. Zähle jede nur einmal.']]], ['sechseck', 6, [[3, 'schritt', 'Das sind nur die Faltlinien durch die Ecken. Durch die Seitenmitten gehen noch einmal so viele.']]], ['achteck', 8, [[4, 'schritt', 'Das sind nur die Faltlinien durch die Ecken. Durch die Seitenmitten gehen noch einmal so viele.']]], ['stern', 5, [[10, 'ablesen', 'Jede Faltlinie geht durch eine Spitze und die Kerbe gegenüber. Zähle jede nur einmal.'], [1, 'schritt', 'Du kannst von jeder Spitze aus falten. Zähle die Spitzen.']]], ['quadrat', 4, [[2, 'schritt', 'Auch schräg von Ecke zu Ecke passt es. Zähle diese Faltlinien dazu.']]], ['parallelogramm', 0, [[2, 'regel', 'Probier es in Gedanken: Landen die schrägen Seiten beim Falten aufeinander?']]]
  ]];
  /** Welche Faltlinien passen: für die Erklärung nach der Aufgabe */
  const ACHSWO = { quadrat: 'Es passen 4 Faltlinien: von oben nach unten, quer und zweimal schräg von Ecke zu Ecke.', rechteck: 'Es passen 2 Faltlinien: von oben nach unten und quer durch die Mitte. Schräg passt es nicht.', dreieck: 'Alle 3 Seiten sind gleich lang. Von jeder Ecke geht eine Faltlinie zur Mitte der Seite gegenüber: 3.', pfeil: 'Nur eine Faltlinie passt: mitten durch den Pfeil, von der Spitze bis zum Ende.', drachen: 'Nur eine Faltlinie passt: von der oberen Spitze zur unteren.', raute: 'Es passen 2 Faltlinien von Ecke zu Ecke: eine von oben nach unten, eine quer.', trapez: 'Nur eine Faltlinie passt: von oben nach unten durch die Mitte. Links und rechts sind dann gleich.', halbkreis: 'Nur eine Faltlinie passt: von oben nach unten mitten durch den Bogen.', oval: 'Es passen 2 Faltlinien: von oben nach unten und quer durch die Mitte. Schräg passt es nicht.', fuenfeck: 'Von jeder der 5 Ecken geht eine Faltlinie zur Mitte der Seite gegenüber. Das sind 5.', sechseck: '3 Faltlinien gehen von Ecke zu Ecke, 3 von Seitenmitte zu Seitenmitte. Zusammen sind es 6.', achteck: '4 Faltlinien gehen von Ecke zu Ecke, 4 von Seitenmitte zu Seitenmitte. Zusammen sind es 8.', stern: 'Von jeder der 5 Spitzen geht eine Faltlinie zur Kerbe gegenüber. Das sind 5.' };
  Fertig('geo3.achsen', {
    merk: 'Jede Faltlinie, bei der beide Hälften genau aufeinander passen, ist eine Symmetrieachse.',
    clip: [
      ['Ein Quadrat aus Papier. Wie oft kannst du es passend falten?', achsen(QUAD)],
      ['Von oben nach unten durch die Mitte: Beide Hälften passen.', achsen(QUAD, [QL.hoch])],
      ['Quer passt es auch. So eine Faltlinie heißt Symmetrieachse oder Spiegelachse.', achsen(QUAD, [QL.hoch, QL.quer])],
      ['Und schräg von Ecke zu Ecke? Passen die Hälften?', achsen(QUAD, [QL.d1]), { frage: ['ja', 'nein'], ok: 0 }],
      ['Ja, in beide Richtungen. Das Quadrat hat 4 Symmetrieachsen.', achsen(QUAD, Object.values(QL))],
      ['Das Rechteck hat nur 2. Schräg gefaltet passen die Ecken nicht.', achsen(RECHT, [RL.d1], 'blau')],
      ['Probier jede Faltlinie aus. Zähle nur die, die passen.', achsen(RECHT, [RL.hoch, RL.quer], 'blau')]
    ],
    zeig: [
      ['Wie viele Symmetrieachsen hat das Rechteck? Wir testen vier Faltlinien.', achsen(RECHT, [], 'blau')],
      ['Von oben nach unten durch die Mitte: Links und rechts passen genau. Das ist die erste.', achsen(RECHT, [RL.hoch], 'blau')],
      ['Quer durch die Mitte: Oben und unten passen genau. Das ist die zweite.', achsen(RECHT, [RL.hoch, RL.quer], 'blau')],
      ['Schräg von Ecke zu Ecke: Die Ecken landen nicht aufeinander. Keine Achse.', achsen(RECHT, [RL.d1], 'blau')],
      ['Die andere Schräge passt auch nicht. Das Rechteck hat 2 Symmetrieachsen.', achsen(RECHT, [RL.hoch, RL.quer], 'blau')]
    ],
    anders: [
      ['Stell einen kleinen Spiegel mitten auf das Dreieck. Es hat drei gleich lange Seiten.', form({ f: 'dreieck', c: 'green', g: 1.2 })],
      ['Dreh den Spiegel langsam. Siehst du wieder das ganze Dreieck, steht er auf einer Symmetrieachse.', achsen([[1, 1], [7, 1], [4, 6.2]], [[[4, .4], [4, 6.8]]], 'green')],
      ['Das passiert 3-mal: einmal von jeder Ecke zur Mitte der Seite gegenüber.', achsen([[1, 1], [7, 1], [4, 6.2]], [[[4, .4], [4, 6.8]], [[.5, .71], [6, 3.89]], [[7.5, .71], [2, 3.89]]], 'green')]
    ],
    gen: [
      (s, r) => {
        const [f, n, fallen] = aus(r, ACHSZAHL[s - 1]);
        return zahl('Wie viele Symmetrieachsen hat diese Figur?', n, 'Achsen', 'Probiere Faltlinien: von oben nach unten, quer und schräg. Zähle nur, was genau passt.', ACHSWO[f] || 'Keine Faltlinie lässt die Hälften genau aufeinander passen. Die Figur hat 0 Symmetrieachsen.', form({ f, c: aus(r, BUNT), g: 1.15, d: ['quadrat', 'fuenfeck', 'sechseck', 'achteck', 'stern', 'dreieck'].includes(f) ? 0 : aus(r, [0, 0, 180]) }), { fallen });
      },
      (s, r) => {
        const [pts, linie, ja, grund] = aus(r, ACHSFRAGEN[s - 1]);
        return wahl(r, 'Ist die rote Linie eine Symmetrieachse?', ja ? 'Ja' : 'Nein', [ja ? ['Nein', 'ablesen', 'Falte in Gedanken an der Linie: Beide Hälften liegen genau aufeinander.'] : ['Ja', 'regel', grund]], 'Falte in Gedanken an der roten Linie. Wo landen die Ecken?', ja ? 'Beim Falten an der roten Linie passen beide Hälften genau aufeinander.' : `${grund} Die Linie ist keine Symmetrieachse.`, achsen(pts, [linie], aus(r, FARBEN)));
      },
      (s, r) => {
        const EINS = { A: 'Quer gefaltet passt das A nicht: Oben ist es spitz, unten offen.', M: 'Quer gefaltet passt das M nicht: Oben und unten sehen verschieden aus.', T: 'Quer gefaltet passt das T nicht: Der Querstrich ist nur oben.', U: 'Quer gefaltet passt das U nicht: Oben ist es offen, unten rund.', V: 'Quer gefaltet passt das V nicht: Oben ist es offen, unten spitz.', Y: 'Quer gefaltet passt das Y nicht: Oben ist es offen, unten ein Strich.', C: 'Von oben nach unten gefaltet passt das C nicht: Links ist es zu, rechts offen.', D: 'Von oben nach unten gefaltet passt das D nicht: Links ist es gerade, rechts rund.', E: 'Von oben nach unten gefaltet passt das E nicht: Nur rechts sind Striche.' };
        const b = aus(r, s === 1 ? ['A', 'T', 'V', 'F', 'L', 'P', 'M', 'R'] : s === 2 ? ['H', 'U', 'Y', 'C', 'G', 'J', 'E', 'D'] : ['N', 'S', 'Z', 'H', 'C', 'E', 'N', 'Z']), n = b === 'H' ? 2 : EINS[b] ? 1 : 0;
        const fallen = n === 2 ? [[1, 'schritt', 'Probiere beim H beide Faltlinien durch die Mitte: von oben nach unten und quer.'], [4, 'regel', 'Schräge Faltlinien passen beim H nicht. Nur von oben nach unten und quer.']] : n === 1 ? [[2, 'regel', EINS[b]], [0, 'ablesen', 'Probiere noch einmal beide Faltlinien: von oben nach unten und quer.']] : 'NSZ'.includes(b) ? [[2, 'regel', `Das ${b} sieht auf dem Kopf gleich aus. Beim Falten passen die Hälften aber nicht.`], [1, 'regel', `Das ${b} sieht auf dem Kopf gleich aus. Beim Falten passen die Hälften aber nicht.`]] : [[1, 'regel', `Probier es in Gedanken: Passen die Hälften beim ${b} wirklich aufeinander?`]];
        return zahl(`Wie viele Symmetrieachsen hat der Buchstabe ${b}?`, n, 'Achsen', 'Probiere zwei Faltlinien durch die Mitte: eine von oben nach unten, eine quer.', n === 2 ? 'Beim H passen zwei Faltlinien: von oben nach unten und quer. Es hat 2 Symmetrieachsen.' : n === 1 ? `Beim ${b} passt nur die Faltlinie ${'CDE'.includes(b) ? 'quer' : 'von oben nach unten'} durch die Mitte. Es hat 1 Symmetrieachse.` : `Beim ${b} passt keine Faltlinie. Es hat 0 Symmetrieachsen.`, big(b), { fallen });
      }
    ]
  });

  // ---------- Klasse 3: Umfang ----------
  /** Vieleck mit beschrifteten Seiten. texte[i] steht an der Seite von Punkt i zum nächsten. */
  const seitenbild = (pts, texte, c = 'green', gitter = false) => {
    const m = mitte(pts);
    return { k: 'figur', nogrid: !gitter, label: `Figur mit den Seiten ${texte.filter(Boolean).join(', ')}`, poly: [[pts, c]], lab: pts.flatMap((p, i) => { if (!texte[i]) return []; const q = pts[(i + 1) % pts.length], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, l = Math.hypot(q[0] - p[0], q[1] - p[1]); let n = [(q[1] - p[1]) / l, (p[0] - q[0]) / l]; if (n[0] * (mx - m[0]) + n[1] * (my - m[1]) < 0) n = [-n[0], -n[1]]; return [[r2(mx + n[0] * (.4 + .15 * texte[i].length)), r2(my + n[1] * .6), texte[i]]]; }) };
  };
  const recht = (a, b, la, lb, zaun) => { const f = Math.min(8 / a, 5 / b); return { k: 'rects', plain: true, ...(zaun ? { fence: true } : {}), list: [{ w: r2(a * f), h: r2(Math.max(b * f, 1.2)), lw: la, lh: lb }] }; };
  const rechteckbild = (a, b, e) => { const f = Math.min(6 / a, 4 / b), w = r2(Math.max(a * f, 1.6)), h = r2(Math.max(b * f, 1.4)); return seitenbild([[1.5, 1], [1.5 + w, 1], [1.5 + w, 1 + h], [1.5, 1 + h]], [`${a} ${e}`, `${b} ${e}`, `${a} ${e}`, `${b} ${e}`]); };
  const rand = pts => summe(pts.map((p, i) => { const q = pts[(i + 1) % pts.length]; return Math.abs(q[0] - p[0]) + Math.abs(q[1] - p[1]); })), inhalt = pts => Math.abs(summe(pts.map((p, i) => { const q = pts[(i + 1) % pts.length]; return p[0] * q[1] - q[0] * p[1]; }))) / 2;
  const D345 = [[1.5, 1], [5.5, 1], [1.5, 4]];
  Fertig('geo3.umfang', {
    merk: 'Der Umfang ist der Weg einmal außen herum. Zähle alle Seiten zusammen.',
    clip: [
      ['Emil baut einen Zaun um das Kaninchengehege.', recht(4, 3, '4 m', '3 m', true)],
      ['Wie viel Zaun braucht er? Er geht einmal außen herum.', recht(4, 3, '4 m', '3 m', true)],
      ['Er misst jede Seite: 4 m, 3 m, 4 m und 3 m.', rechteckbild(4, 3, 'm')],
      ['Alle Seiten zusammen: 4 + 3 + 4 + 3 = 14. Er braucht 14 m Zaun.', big(['4 + 3 + 4 + 3', '= 14 m'])],
      ['Dieser Weg einmal außen herum heißt Umfang.', rechteckbild(4, 3, 'm')],
      ['Ein Dreieck hat die Seiten 5 cm, 4 cm und 3 cm. Wie findest du den Umfang?', seitenbild(D345, ['4 cm', '5 cm', '3 cm'], 'gelb'), { frage: ['5 + 4', '5 + 4 + 3'], ok: 1 }],
      ['Jede Seite gehört dazu: 5 + 4 + 3 = 12 cm.', big('5 + 4 + 3 = 12 cm')]
    ],
    zeig: [
      ['Wie groß ist der Umfang? Das Rechteck ist 6 cm lang und 2 cm breit.', recht(6, 2, '6 cm', '2 cm')],
      ['Ein Rechteck hat 4 Seiten. Gegenüber liegt immer eine gleich lange Seite.', rechteckbild(6, 2, 'cm')],
      ['Geh in Gedanken außen herum und zähle zusammen: 6 + 2 + 6 + 2.', big('6 + 2 + 6 + 2')],
      ['6 + 2 = 8, und noch einmal 8 dazu: Der Umfang ist 16 cm.', big(['8 + 8 = 16', 'Umfang: 16 cm'])]
    ],
    anders: [
      ['Lege einen Faden genau um das Dreieck, einmal außen herum. Schneide ihn ab.', seitenbild(D345, ['4 cm', '5 cm', '3 cm'], 'gelb')],
      ['Zieh den Faden gerade und lege ihn ans Lineal. Er ist 12 cm lang.', { k: 'lineal', von: 0, bis: 12, max: 13, c: 'pink' }],
      ['So lang ist der Umfang. Gerechnet kommt dasselbe heraus: 4 + 5 + 3 = 12.', big('4 + 5 + 3 = 12 cm')]
    ],
    gen: [
      (s, r) => {
        const e = aus(r, ['cm', 'm']);
        if (r() < .3) { const a = s === 1 ? z(r, 2, 5) : s === 2 ? z(r, 6, 12) : z(r, 13, 25); return zahl(`Ein Quadrat hat ${a} ${e} lange Seiten. Wie groß ist sein Umfang?`, 4 * a, e, 'Ein Quadrat hat 4 gleich lange Seiten. Geh einmal außen herum.', `${a} + ${a} + ${a} + ${a} = ${4 * a}. Der Umfang ist ${4 * a} ${e}.`, recht(a, a, `${a} ${e}`, ''), { fallen: [[2 * a, 'schritt', 'Das sind nur 2 Seiten. Ein Quadrat hat 4.'], [a, 'schritt', 'Das ist eine Seite. Der Umfang geht einmal ganz außen herum.'], [3 * a, 'schritt', 'Eine Seite fehlt noch. Ein Quadrat hat 4 Seiten.']], schritte: [['Wie lang sind 2 Seiten zusammen?', 2 * a], ['Wie lang sind alle 4 Seiten zusammen?', 4 * a]] }); }
        const a = s === 1 ? z(r, 3, 9) : s === 2 ? z(r, 6, 15) : z(r, 16, 38), b = s === 1 ? z(r, 2, a - 1) : s === 2 ? z(r, 3, Math.min(9, a - 1)) : z(r, 11, a - 3), U = 2 * (a + b);
        return zahl(s === 1 ? 'Wie groß ist der Umfang vom Rechteck?' : `Ein Rechteck ist ${a} ${e} lang und ${b} ${e} breit. Wie groß ist sein Umfang?`, U, e, s === 1 ? 'Geh in Gedanken einmal außen herum. Zähle alle 4 Seiten zusammen.' : 'Gegenüber liegt immer eine gleich lange Seite. Es sind 4 Seiten.', `${a} + ${b} + ${a} + ${b} = ${U}. Der Umfang ist ${U} ${e}.`, s === 1 ? rechteckbild(a, b, e) : recht(a, b, `${a} ${e}`, `${b} ${e}`),
          { fallen: [[a + b, 'schritt', 'Das sind nur 2 Seiten. Außen herum sind es 4.'], [a * b, 'begriff', 'Du hast malgenommen. Beim Umfang zählst du alle 4 Seiten zusammen.'], [2 * a + b, 'schritt', 'Eine kurze Seite fehlt noch.']], schritte: [['Wie lang sind eine lange und eine kurze Seite zusammen?', a + b], ['Jede Länge gibt es zweimal. Wie groß ist der Umfang?', U]] });
      },
      (s, r) => {
        // Die Zahlen an den Seiten sind die gezeichneten Längen mal einem Faktor. So passt das Bild zu den Zahlen.
        const e = aus(r, ['cm', 'm']), pts = aus(r, [[[[1.5, 1], [7.5, 1], [3.5, 5]], [[1.5, 1], [5.5, 1], [1.5, 4]], [[1.5, 1], [7.5, 1], [5.5, 4.5]]], [[[1.5, 1], [7.5, 1], [3.5, 5]], [[1.5, 1], [7.5, 1], [6.5, 4.5], [2.5, 4]]], [[[1.5, 1], [6.5, 1], [7, 3.5], [4, 5.5], [1.3, 3.5]], [[2.5, 1], [6.5, 1], [8.5, 3], [6.5, 5], [2.5, 5], [1, 3]]]][s - 1]);
        const f = (s === 1 ? z(r, 8, 15) : s === 2 ? z(r, 15, 30) : z(r, 20, 35)) / 10, L = pts.map((p, i) => { const q = pts[(i + 1) % pts.length]; return Math.max(2, Math.round(Math.hypot(q[0] - p[0], q[1] - p[1]) * f)); }), n = L.length, U = summe(L);
        return zahl('Wie groß ist der Umfang der Figur?', U, e, `Die Figur hat ${n} Seiten. Zähle alle zusammen.`, `${L.join(' + ')} = ${U}. Der Umfang ist ${U} ${e}.`, seitenbild(pts, L.map(v => `${v} ${e}`), aus(r, FARBEN)),
          { fallen: [[U - L[n - 1], 'schritt', `Eine Seite fehlt noch. Die Figur hat ${n} Seiten.`], [U - L[0], 'schritt', `Eine Seite fehlt noch. Die Figur hat ${n} Seiten.`]], ...(n > 3 ? { schritte: [[`Rechne zuerst ${L[0]} + ${L[1]}.`, L[0] + L[1]], ['Zähle die übrigen Seiten dazu. Wie groß ist der Umfang?', U]] } : {}) });
      },
      (s, r) => {
        const w = z(r, s === 1 ? 2 : 3, s === 1 ? 5 : 7), h = z(r, s === 1 ? 1 : 2, s === 1 ? 3 : 4), x = 1 + w, y = 1 + h, a = z(r, 1, w - 1), b = z(r, 1, Math.max(1, h - 1));
        const art = s === 1 ? 'rechteck' : s === 2 ? aus(r, ['rechteck', 'ecke']) : aus(r, ['ecke', 'treppe', 'u']);
        const pts = art === 'rechteck' || h < 2 ? [[1, 1], [x, 1], [x, y], [1, y]] : art === 'ecke' ? [[1, 1], [x, 1], [x, 1 + b], [1 + a, 1 + b], [1 + a, y], [1, y]] : art === 'treppe' && w > 2 && h > 2 ? [[1, 1], [x, 1], [x, 2], [x - 1, 2], [x - 1, 3], [x - 2, 3], [x - 2, y], [1, y]] : w > 2 ? [[1, 1], [x, 1], [x, y], [x - 1, y], [x - 1, 2], [2, 2], [2, y], [1, y]] : [[1, 1], [x, 1], [x, y], [1, y]];
        const U = rand(pts), A = inhalt(pts), eck = pts.length === 4;
        return zahl('Jedes Kästchen ist 1 cm lang. Wie groß ist der Umfang der Figur?', U, 'cm', 'Fahre am Rand entlang und zähle jede Kästchenseite. Merke dir, wo du anfängst.', eck ? `Unten ${w}, rechts ${h}, oben ${w}, links ${h}: ${w} + ${h} + ${w} + ${h} = ${U} cm.` : `Einmal am Rand entlang gezählt sind es ${U} Kästchenseiten. Der Umfang ist ${U} cm.`, { k: 'figur', label: 'Figur im Kästchengitter', poly: [[pts, aus(r, FARBEN)]] },
          { fallen: [[A, 'begriff', 'Du hast die Kästchen in der Figur gezählt. Der Umfang ist nur der Rand außen herum.'], ...(eck && h > 1 ? [[U - 4, 'ablesen', 'Zähle die Kästchenseiten am Rand, nicht die Kästchen. An jeder Ecke sind es zwei Seiten.']] : []), [U / 2, 'schritt', 'Das ist erst der halbe Weg. Geh ganz herum, bis du wieder am Anfang bist.']] });
      },
      (s, r) => {
        const [kind, er] = aus(r, KINDER);
        if (s === 1 && r() < .5) { const a = z(r, 2, 5); return zahl(`Ein quadratischer Sandkasten hat ${a} m lange Seiten. Wie lang ist sein Rand außen herum?`, 4 * a, 'm', 'Der Sandkasten hat 4 gleich lange Seiten.', `${a} + ${a} + ${a} + ${a} = ${4 * a}. Der Rand ist ${4 * a} m lang.`, recht(a, a, `${a} m`, ''), { fallen: [[2 * a, 'schritt', 'Das sind nur 2 Seiten. Der Sandkasten hat 4.'], [a, 'schritt', 'Das ist nur eine Seite. Der Rand geht ganz außen herum.']] }); }
        const a = s === 1 ? z(r, 3, 9) : s === 2 ? z(r, 6, 15) : 10 * z(r, 2, 6), b = s === 1 ? z(r, 2, a - 1) : s === 2 ? z(r, 3, Math.min(9, a - 1)) : 5 * z(r, 2, 2 * a / 10 - 1), U = 2 * (a + b), pic = recht(a, b, `${a} m`, `${b} m`, true);
        const F = [[a + b, 'schritt', 'Das sind nur 2 Seiten. Außen herum sind es 4.'], [a * b, 'begriff', 'Du hast malgenommen. Außen herum zählst du alle 4 Seiten zusammen.']], S = ['Wie lang sind eine lange und eine kurze Seite zusammen?', a + b];
        if (s === 3 && r() < .5) return zahl(`Ein Platz ist ${a} m lang und ${b} m breit. ${kind} läuft 2-mal außen herum. Wie viele Meter läuft ${er}?`, 2 * U, 'm', 'Wie lang ist eine Runde? Das ist der Umfang vom Platz.', `Eine Runde: ${a} + ${b} + ${a} + ${b} = ${U} m. Zwei Runden: ${U} + ${U} = ${2 * U} m.`, pic, { fallen: [[U, 'schritt', `Das ist eine Runde. ${kind} läuft 2.`], ...F], schritte: [S, ['Wie lang ist eine Runde?', U], ['Wie lang sind 2 Runden?', 2 * U]] });
        if (s === 3) return zahl(`Ein Garten ist ${a} m lang und ${b} m breit. Am Tor bleiben 2 m frei. Wie viele Meter Zaun braucht man?`, U - 2, 'm', 'Rechne erst den ganzen Umfang aus. Was ist mit dem Tor?', `Umfang: ${a} + ${b} + ${a} + ${b} = ${U} m. Ohne das Tor: ${U} − 2 = ${U - 2} m.`, pic, { fallen: [[U, 'schritt', 'Das ist der ganze Umfang. Am Tor steht kein Zaun.'], [U + 2, 'operation', 'Am Tor fehlt der Zaun. Zieh die 2 m ab.'], ...F], schritte: [S, ['Wie groß ist der Umfang vom Garten?', U], ['Am Tor bleiben 2 m frei. Wie viel Zaun ist es?', U - 2]] });
        return zahl(aus(r, [`Ein Gehege ist ${a} m lang und ${b} m breit. Wie viele Meter Zaun braucht man außen herum?`, `${kind} legt ein Seil außen um ein Beet. Das Beet ist ${a} m lang und ${b} m breit. Wie lang ist das Seil?`, `${kind} geht einmal um den Schulgarten. Der Garten ist ${a} m lang und ${b} m breit. Wie viele Meter sind das?`]), U, 'm', 'Einmal außen herum: Das ist der Umfang. Es sind 4 Seiten.', `${a} + ${b} + ${a} + ${b} = ${U}. Außen herum sind es ${U} m.`, pic, { fallen: [...F, [2 * a + b, 'schritt', 'Eine kurze Seite fehlt noch.']], schritte: [S, ['Jede Länge gibt es zweimal. Wie lang ist der Weg außen herum?', U]] });
      }
    ]
  });

  // ---------- Klasse 3: Flächen auslegen ----------
  const voll = (w, h, c, dx = 0, dy = 0) => Array.from({ length: w * h }, (_, i) => [dx + i % w, dy + Math.floor(i / w), c]);
  const TEPPICH = (lang, breit) => ({ k: 'rects', plain: false, list: [{ w: 6, h: 2, lw: '', lh: '', ...(lang ? { mid: lang } : {}) }, { w: 5, h: 3, lw: '', lh: '', ...(breit ? { mid: breit } : {}) }] });
  Fertig('geo3.flaeche', {
    merk: 'Lege die Fläche mit gleich großen Quadraten aus und zähle: So groß ist sie.',
    clip: [
      ['Welcher Teppich ist größer: der lange oder der breite?', { k: 'rects', plain: true, list: [{ w: 6, h: 2, lw: '', lh: '' }, { w: 5, h: 3, lw: '', lh: '' }] }],
      ['Ida legt beide mit gleich großen Quadraten aus.', TEPPICH()],
      ['Der lange Teppich: 2 Reihen mit je 6 Quadraten. Das sind 12.', R(6, 2, voll(6, 2, 'green'))],
      ['Der breite Teppich: 3 Reihen mit je 5 Quadraten. Wie viele sind das?', R(5, 3, voll(5, 3, 'green')), { frage: ['8 Quadrate', '15 Quadrate'], ok: 1 }],
      ['15 Quadrate. Der breite Teppich hat die größere Fläche.', TEPPICH('12', '15')],
      ['So misst du eine Fläche: Kästchen für Kästchen auslegen und zählen.', TEPPICH('12', '15')]
    ],
    zeig: [
      ['Wie groß ist diese Fläche? Sie ist schon mit Kästchen ausgelegt.', R(5, 3, zellen(['##...', '##...', '#####'], 'blau'))],
      ['Zähle Reihe für Reihe. In der oberen Reihe liegen 2 Kästchen.', R(5, 3, [...zellen(['##...'], 'gelb'), ...zellen(['##...', '#####'], 'blau', 0, 1)])],
      ['In der zweiten Reihe liegen auch 2. In der unteren Reihe liegen 5.', R(5, 3, [...zellen(['##...'], 'blau'), ...zellen(['##...'], 'gelb', 0, 1), ...zellen(['#####'], 'green', 0, 2)])],
      ['2 + 2 + 5 = 9. Die Fläche ist 9 Kästchen groß.', big('2 + 2 + 5 = 9')]
    ],
    anders: [
      ['Schneide von der Fläche das lange Ende ab: 3 Kästchen.', R(5, 3, [...zellen(['##...', '##...', '##...'], 'blau'), ...zellen(['..###'], 'gelb', 0, 2)])],
      ['Stell das Stück hochkant daneben. Jetzt ist es ein Quadrat.', R(5, 3, [...zellen(['##...', '##...', '##...'], 'blau'), ...zellen(['..#..', '..#..', '..#..'], 'gelb')])],
      ['3 Reihen mit je 3 Kästchen: 3 · 3 = 9. Umlegen ändert die Größe nicht.', big(['3 · 3 = 9', 'wieder 9 Kästchen'])]
    ],
    gen: [
      (s, r) => {
        const w = s === 1 ? z(r, 2, 5) : s === 2 ? z(r, 4, 6) : z(r, 6, 9), h = s === 1 ? z(r, 2, 3) : s === 2 ? z(r, 3, 5) : z(r, 4, 6);
        return zahl('Wie viele Kästchen groß ist die Fläche?', w * h, 'Kästchen', 'Zähle eine Reihe. Wie viele gleiche Reihen gibt es?', `${h} Reihen mit je ${w} Kästchen: ${h} · ${w} = ${w * h}.`, R(w, h, voll(w, h, aus(r, BUNT))),
          { fallen: [[2 * (w + h), 'begriff', 'Das ist der Umfang, der Weg außen herum. Die Fläche sind alle Kästchen innen.'], [w + h, 'operation', `${h} Reihen mit je ${w} Kästchen: Das ist ${h} · ${w}, nicht ${h} + ${w}.`], ...(w > 2 && h > 2 ? [[2 * (w + h) - 4, 'ablesen', 'Du hast nur die Kästchen am Rand gezählt. Die in der Mitte gehören auch zur Fläche.']] : [])], schritte: [['Wie viele Kästchen liegen in einer Reihe?', w], ['Wie viele Reihen sind es?', h], ['Wie viele Kästchen sind es zusammen?', w * h]] });
      },
      (s, r) => {
        const w2 = s === 1 ? z(r, 3, 4) : s === 2 ? z(r, 4, 5) : z(r, 5, 7), w1 = z(r, 1, w2 - (s === 1 ? 2 : 1) - (s === 3 ? 1 : 0)), h1 = z(r, 1, s === 1 ? 2 : 3), h2 = z(r, 1, s === 1 ? 2 : 3), a1 = w1 * h1, a2 = w2 * h2, c = aus(r, BUNT), rechts = r() < .5;
        const teil = (w, h, a) => h === 1 ? `${a}` : `${h} · ${w} = ${a}`;
        return zahl('Wie viele Kästchen groß ist die farbige Fläche?', a1 + a2, 'Kästchen', 'Zerlege die Fläche in zwei Rechtecke. Zähle jedes für sich.', `Oben: ${teil(w1, h1, a1)}. Unten: ${teil(w2, h2, a2)}. Zusammen ${a1} + ${a2} = ${a1 + a2} Kästchen.`, R(w2, h1 + h2, [...voll(w1, h1, c, rechts ? w2 - w1 : 0), ...voll(w2, h2, c, 0, h1)]),
          { fallen: [[w2 * (h1 + h2), 'ablesen', 'Du hast die leeren Kästchen in der Ecke mitgezählt. Zähle nur die farbigen.'], [2 * (w2 + h1 + h2), 'begriff', 'Das ist der Umfang, der Weg außen herum. Die Fläche sind alle farbigen Kästchen.'], [a2, 'schritt', 'Das ist nur der untere Teil. Der obere Teil gehört auch zur Fläche.']], schritte: [['Wie viele Kästchen hat der obere Teil?', a1], ['Wie viele Kästchen hat der untere Teil?', a2], ['Wie viele sind es zusammen?', a1 + a2]] });
      },
      (s, r) => {
        // rot: breit und flach, blau: schmal und hoch
        const [p, q] = aus(r, [[2, 2], [2, 3], [3, 3], [3, 4], [2, 4]]), b = p * q, h1 = s === 3 ? 2 : aus(r, [1, 2]), d = aus(r, s === 1 ? [-4, -3, 3, 4] : [-2, -1, 0, 0, 1, 2]), w1 = Math.max(p + 1, Math.min(8, Math.round((b + d) / h1))), a = w1 * h1, gut = a === b ? 'beide sind gleich groß' : a > b ? 'die rote' : 'die blaue';
        return wahl(r, 'Welche Fläche ist größer: die rote oder die blaue?', gut, ['die rote', 'die blaue', 'beide sind gleich groß'].filter(x => x !== gut).map(x => [x, 'ablesen', x === 'die rote' && h1 < q ? 'Rot ist breiter, aber nicht so hoch. Zähle die Kästchen in beiden Flächen genau nach.' : 'Zähle die Kästchen in beiden Flächen noch einmal genau nach.']), 'Die Form täuscht. Zähle bei beiden Flächen die Kästchen.', a === b ? `Rot hat ${a} Kästchen, blau auch. Die Flächen sehen verschieden aus, sind aber gleich groß.` : `Rot hat ${a} Kästchen, blau hat ${b}. Die ${a > b ? 'rote' : 'blaue'} Fläche ist größer.`,
          R(w1, h1 + 1 + q, [...voll(w1, h1, 'rot'), ...voll(p, q, 'blau', 0, h1 + 1)]));
      },
      (s, r) => {
        const w = s === 1 ? z(r, 3, 4) : s === 2 ? z(r, 4, 6) : z(r, 6, 9), h = s === 1 ? z(r, 2, 3) : s === 2 ? z(r, 3, 4) : z(r, 4, 6), c = aus(r, BUNT);
        return zahl('Eine Reihe und eine Spalte sind schon ausgelegt. Wie viele Kästchen passen insgesamt in das Rechteck?', w * h, 'Kästchen', 'Wie viele Kästchen passen in eine Reihe? Wie viele Reihen passen untereinander?', `In eine Reihe passen ${w} Kästchen. Es gibt ${h} Reihen: ${h} · ${w} = ${w * h}.`, R(w, h, [...voll(w, 1, c), ...voll(1, h - 1, c, 0, 1)]),
          { fallen: [[w + h - 1, 'schritt', 'So viele liegen schon. Gefragt ist, wie viele insgesamt hineinpassen.'], [w + h, 'operation', `In jede der ${h} Reihen passen ${w} Kästchen. Rechne ${h} · ${w}.`], [w * h - (w + h - 1), 'schritt', 'Das sind nur die leeren Plätze. Die ausgelegten Kästchen zählen auch.']], schritte: [['Wie viele Kästchen passen in eine Reihe?', w], ['Wie viele Reihen passen untereinander?', h], ['Wie viele Kästchen sind es insgesamt?', w * h]] });
      },
      (s, r) => {
        const n = s === 1 ? z(r, 4, 6) : s === 2 ? z(r, 7, 10) : z(r, 11, 16);
        if (r() < .5) return T('male', `Male eine Fläche an, die genau ${n} Kästchen groß ist.`, 'Zähle beim Antippen mit. Die Form darfst du dir aussuchen.', `Jede Fläche aus ${n} Kästchen ist richtig, egal welche Form sie hat.`, { w: 6, h: 4, c: 'green', anzahl: n });
        const p = s === 1 ? 2 : z(r, 2, 3), q = s === 3 ? 3 : aus(r, [1, 2]), k = Math.min(p * q, n - 1) === p * q ? p * q : p;
        return T('male', `Die Fläche soll ${n} Kästchen groß werden. ${k} sind schon angemalt. Male weiter.`, `Zähle von ${k} aus weiter, bis du bei ${n} bist.`, n - k === 1 ? `Von ${k} bis ${n} fehlt 1 Kästchen.` : `Von ${k} bis ${n} fehlen ${n - k} Kästchen.`, { w: 6, h: 4, zellen: voll(p, k / p, 'green'), c: 'green', anzahl: n - k });
      }
    ]
  });
})();
