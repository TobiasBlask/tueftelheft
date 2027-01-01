// Fertigkeiten Klasse 10: Trigonometrie, Körper, Exponentielles, Potenzen, Sinus, Grenzprozesse
(() => {
  const { z, aus, mische, rund, de, mi, kl, tsd, br, brT, zahl, wahl, tab, welt } = Werk;
  // Zeilen über 17 Zeichen vor „=“, „+“ oder „·“ umbrechen, damit sie auf 335 px passen
  const sicht = l => l.replace(/\^\{([^}]+)\}/g, '$1').replace(/\{([^/}]+)\/([^}]+)\}/g, (_, a, b) => a.length > b.length ? a : b).replace(/[[\]]/g, '').length;
  const teile = l => {
    if (sicht(l) <= 17) return [l];
    const frei = z => { let n = 0, treffer = -1; [...l].forEach((c, i) => { if ('({['.includes(c)) n++; else if (')}]'.includes(c)) n--; else if (!n && i > 5 && z.includes(c) && l[i - 1] === ' ' && l[i + 1] === ' ') treffer = i; }); return treffer; };
    const i = [frei('=≈<'), frei('+−'), frei('·')].find(k => k > 0);
    return i ? [l.slice(0, i - 1), l.slice(i)] : [l];
  };
  const big = t => { const l = [].concat(t).flatMap(e => teile(String(e))); return Werk.big(l.length > 1 ? l : l[0]); };
  const PI = Math.PI, SIN = w => Math.sin(w * PI / 180), COS = w => Math.cos(w * PI / 180), TAN = w => Math.tan(w * PI / 180);
  const dial = (v, at, o = {}, bis) => ({ k: 'dial', v, o, at, ...(bis === undefined ? {} : { bis }) }), reihe = (...rows) => ({ k: 'reihe', rows });
  const koerper = (s, c = 'blau') => ({ k: 'solid', s, c }), S = (a, b, c, d) => ({ a, b, c, d });
  const ebene = (win, fs, pts, x) => ({ k: 'plane', win, fs, ...(pts ? { pts } : {}), ...x });
  const RUNDE = ['Runde auf Ganze.', 'Runde auf eine Nachkommastelle.', 'Runde auf zwei Nachkommastellen.', 'Runde auf drei Nachkommastellen.'];
  // Denkfehler weglassen, die zu nah an der richtigen Antwort liegen oder sich nicht eintippen lassen
  const klar = (l, a, tol, sign) => (l || []).filter(([x]) => Number.isFinite(x) && Math.abs(x - a) > 2 * tol + 1e-9 && (sign || x >= 0));
  /** Gerundete Zahlenaufgabe: x genau, d Nachkommastellen. Der letzte Schritt darf reiner Text sein, die Antwort kommt dazu. */
  const rzahl = (q, x, d, einheit, hint, why, pic, { fallen, schritte, tr = 'Taschenrechner: ', ...rest } = {}) => {
    const a = rund(x, d), tol = rund(.5 * 10 ** -d + Math.abs(x) * .0008, 6);
    return zahl(`${q} ${tr}${RUNDE[d]}`, a, einheit, hint, why, pic, { tol, fallen: klar(fallen, a, tol, rest.sign).map(([v, ...f]) => [rund(v, Math.abs(v) < 3 ? 2 : d), ...f]), ...(schritte ? { schritte: schritte.map(e => typeof e === 'string' ? [e, a] : e) } : {}), ...rest });
  };
  const gl = (x, d) => `${Math.abs(rund(x, d) - x) < 1e-9 ? '=' : '≈'} ${de(x, d)}`;
  // Dreiecke maßstäblich: Punkte in beliebiger Einheit, y nach oben
  const passt = (p, W = 240, H = 150) => { const xs = p.map(q => q[0]), ys = p.map(q => q[1]), x0 = Math.min(...xs), y1 = Math.max(...ys), k = Math.min(W / (Math.max(...xs) - x0), H / (y1 - Math.min(...ys))); return p.map(([x, y]) => [rund(40 + (x - x0) * k, 1), rund(20 + (y1 - y) * k, 1)]); };
  /** Rechtwinklig bei C, Winkel w bei A, um dreh Grad gedreht */
  const re = (w, s, dreh = 0) => ({ k: 'dreieck', pts: passt([[0, 0], [COS(w), SIN(w)], [COS(w), 0]].map(([x, y]) => [x * COS(dreh) - y * SIN(dreh), x * SIN(dreh) + y * COS(dreh)])), r: 'C', s });
  /** Winkel α bei A und β bei B, Seite c liegt unten */
  const wsw = (al, be, s) => { const b = SIN(be) / SIN(al + be); return { k: 'dreieck', pts: passt([[0, 0], [1, 0], [b * COS(al), b * SIN(al)]]), s }; };
  /** Seiten a und b, Winkel γ bei C (C links unten) */
  const sws = (a, b, g, s) => ({ k: 'dreieck', pts: passt([[b, 0], [a * COS(g), a * SIN(g)], [0, 0]]), ...(g === 90 ? { r: 'C' } : {}), s });
  const RAD = 'Dein Taschenrechner steht auf RAD. Stelle ihn für Grad auf DEG um.';

  // ---------- Sinus, Kosinus, Tangens ----------
  const TRI = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20], [20, 21, 29], [15, 20, 25]];
  const wk = (a, b) => Math.atan2(a, b) * 180 / PI;
  Fertig('trigo.benennen', {
    merk: 'Vom Winkel aus: gegenüber die Gegenkathete, an ihm die Ankathete. Die Hypotenuse bleibt.',
    clip: [
      ['Im rechtwinkligen Dreieck hat jede Seite einen Namen.', re(35, {})],
      ['Die Hypotenuse kennst du. Sie liegt gegenüber vom rechten Winkel.', re(35, { c: 'Hypotenuse' })],
      ['Für die zwei Katheten wählst du einen Winkel. Hier α.', re(35, { A: 'α', c: 'Hypotenuse' })],
      ['Gegenüber von α liegt die Gegenkathete.', re(35, { A: 'α', a: 'Gegenkathete' })],
      ['Die Kathete, die an α liegt, heißt Ankathete.', re(35, { A: 'α', a: 'Gegenkathete', b: 'Ankathete' })],
      ['Jetzt schaust du von β aus. Wie heißt die untere Seite nun?', re(35, { B: 'β', b: '?' }), { frage: ['Ankathete', 'Gegenkathete'], ok: 1 }],
      ['Gegenkathete! Von β aus liegt sie gegenüber.', re(35, { B: 'β', b: 'Gegenkathete', a: 'Ankathete' })],
      ['Die Namen hängen vom Winkel ab. Die Hypotenuse bleibt.', re(35, { A: 'α', B: 'β', c: 'Hypotenuse' })]
    ],
    zeig: [
      ['Ein Dreieck mit 3 cm, 4 cm und 5 cm. Wir schauen vom Winkel α aus.', re(wk(3, 4), { A: 'α', a: '3 cm', b: '4 cm', c: '5 cm' })],
      ['Gegenüber vom rechten Winkel liegt die Hypotenuse. Sie ist 5 cm lang.', re(wk(3, 4), { A: 'α', c: '5 cm' })],
      ['Gegenüber von α liegt die Gegenkathete. Sie ist 3 cm lang.', re(wk(3, 4), { A: 'α', a: '3 cm' })],
      ['An α liegen zwei Seiten. Die Hypotenuse ist vergeben, also ist die 4 cm lange die Ankathete.', re(wk(3, 4), { A: 'α', b: '4 cm' })],
      ['Mit den Namen bildest du Brüche. Gegenkathete durch Hypotenuse heißt Sinus von α: {3/5}.', big(['sin α = {Gegenkathete/Hypotenuse}', '= {3/5}'])]
    ],
    anders: [
      ['Du stehst bei α und leuchtest mit einer Taschenlampe ins Dreieck.', re(40, { A: 'α' })],
      ['Der Lichtfleck landet auf der Gegenkathete. Diese Seite berührt dich nicht.', re(40, { A: 'α', a: 'Licht' })],
      ['Zwei Seiten starten bei dir. Die längere ist die Hypotenuse, die kürzere die Ankathete.', re(40, { A: 'α', c: 'längere', b: 'kürzere' })],
      ['Gehst du zur Ecke β, fällt das Licht auf die andere Kathete. Die Namen tauschen.', re(40, { B: 'β', b: 'Licht' })]
    ],
    gen: [
      (s, r) => {
        const [a, b, c] = mischTri(r, s), beiB = s > 1 && r() < .5, art = aus(r, s === 1 ? ['Gegenkathete', 'Ankathete'] : ['Gegenkathete', 'Ankathete', 'Ankathete', 'Gegenkathete', 'Hypotenuse']), g = beiB ? b : a, n = beiB ? a : b, W = beiB ? 'β' : 'α';
        const x = { Gegenkathete: g, Ankathete: n, Hypotenuse: c }[art];
        return zahl(`Schau vom Winkel ${W} aus. Wie lang ist die ${art}?`, x, 'cm', { Gegenkathete: `Welche Seite berührt ${W} nicht?`, Ankathete: `Zwei Seiten liegen an ${W}. Welche davon ist nicht die längste?`, Hypotenuse: 'Suche den rechten Winkel. Welche Seite liegt ihm gegenüber?' }[art],
          { Gegenkathete: `Die Gegenkathete liegt gegenüber von ${W}. Sie berührt ${W} nicht. Das ist die Seite mit ${g} cm.`, Ankathete: `An ${W} liegen ${n} cm und ${c} cm. Die ${c} cm sind die Hypotenuse, also ist ${n} cm die Ankathete.`, Hypotenuse: `Die Hypotenuse liegt gegenüber vom rechten Winkel. Das ist die Seite mit ${c} cm. Von welchem Winkel du schaust, ist dafür egal.` }[art],
          re(wk(a, b), { [beiB ? 'B' : 'A']: W, a: `${a} cm`, b: `${b} cm`, c: `${c} cm` }, s === 3 ? aus(r, [90, 180, 270]) : 0), {
            fallen: [...(x !== g ? [[g, 'begriff', `Diese Seite liegt gegenüber von ${W}. Gesucht ist eine andere.`]] : []), ...(x !== n ? [[n, 'begriff', `Diese Seite liegt direkt an ${W}. Gesucht ist eine andere.`]] : []), ...(x !== c ? [[c, 'begriff', 'Das ist die Seite gegenüber vom rechten Winkel, also die Hypotenuse.']] : [])],
            schritte: art === 'Hypotenuse' ? [['Wie lang ist die Seite gegenüber vom rechten Winkel?', c]] : [['Wie lang ist die Hypotenuse, gegenüber vom rechten Winkel?', c], [`Wie lang ist die Seite gegenüber von ${W}?`, g], ...(art === 'Ankathete' ? [['Welche Länge bleibt für die Ankathete?', n]] : [])]
          });
      },
      (s, r) => {
        const [a, b, c] = mischTri(r, s), beiB = s === 3 && r() < .6, g = beiB ? b : a, n = beiB ? a : b, W = beiB ? 'β' : 'α', f = s === 1 ? 'sin' : aus(r, ['sin', 'cos', 'tan']);
        const V = { sin: [g, c, 'Gegenkathete durch Hypotenuse'], cos: [n, c, 'Ankathete durch Hypotenuse'], tan: [g, n, 'Gegenkathete durch Ankathete'] }, [o, u, wort] = V[f], name = { sin: 'Sinus', cos: 'Kosinus', tan: 'Tangens' };
        const [oben, , unten] = wort.split(' ');
        return zahl(`Der ${name[f]} ist ${wort}. Wie groß ist ${f} ${W} hier? Schreibe einen Bruch.`, o / u, '', `Benenne die Seiten von ${W} aus. Welche ist die ${oben}, welche die ${unten}?`, `Von ${W} aus: ${oben} ${o} cm, ${unten} ${u} cm. Also ${f} ${W} = ${o} : ${u} = ${br(o, u)}.`,
          re(wk(a, b), { [beiB ? 'B' : 'A']: W, a: `${a} cm`, b: `${b} cm`, c: `${c} cm` }), {
            frac: true, show: brT(o, u), fallen: [...['sin', 'cos', 'tan'].filter(k => k !== f).map(k => [V[k][0] / V[k][1], 'begriff', `Das ist ${V[k][2]}. Benenne die Seiten noch einmal von ${W} aus.`]), [u / o, 'begriff', `Du hast die richtigen Seiten. Die ${oben} gehört nach oben.`]],
            schritte: [[`Wie lang ist die ${oben} von ${W} aus gesehen?`, o], [`Wie lang ist die ${unten}${unten === 'Ankathete' ? ` von ${W} aus` : ''}?`, u], ['Teile die erste durch die zweite Zahl. Schreibe den Bruch.', o / u]]
          });
      }
    ]
  });
  function mischTri(r, s) { const [a, b, c] = TRI[z(r, 0, 1 + 2 * s)]; return r() < .5 ? [a, b, c] : [b, a, c]; }

  const FN3 = { sin: [SIN, Math.sin, 'Gegenkathete', 'Hypotenuse', 'a', 'c'], cos: [COS, Math.cos, 'Ankathete', 'Hypotenuse', 'b', 'c'], tan: [TAN, Math.tan, 'Gegenkathete', 'Ankathete', 'a', 'b'] };
  Fertig('trigo.seite', {
    merk: 'Erst die zwei Seiten benennen. Dann weißt du, ob sin, cos oder tan passt.',
    clip: [
      ['Wie hoch fliegt der Drachen? Schnur und Winkel reichen.', re(30, { a: '?' })],
      ['Die Schnur ist 40 m lang und steigt mit 30° an.', re(30, { A: '30°', c: '40 m', a: '?' })],
      ['Von 30° aus ist die Höhe die Gegenkathete, die Schnur die Hypotenuse.', re(30, { A: '30°', c: 'Hypotenuse', a: 'Gegenkathete' })],
      ['Bei 30° ist die Gegenkathete immer halb so lang wie die Hypotenuse.', { k: 'figur', nogrid: true, poly: [[[[0, 0], [2.31, 0], [2.31, 1.33]]], [[[3.6, 0], [10.53, 0], [10.53, 4]], 'blau']], lab: [[.75, 1.15, '2 m'], [3, .5, '1 m'], [6.5, 2.6, '6 m'], [11.3, 1.8, '3 m'], [5.9, .3, '30°']] }],
      ['Dieser Anteil heißt Sinus von 30°: 0,5.', big(['sin 30° = {Gegenkathete/Hypotenuse}', '= 0,5'])],
      ['Wie hoch fliegt der Drachen also?', tab(['Hypotenuse', 'Gegenkathete'], ['2 m', '1 m'], ['6 m', '3 m'], ['40 m', '?']), { frage: ['20 m', '80 m'], ok: 0 }],
      ['20 m! Das ist 40 mal sin 30°, also mal 0,5.', big(['40 · sin 30°', '= 40 · 0,5 = [20]'])],
      ['Andere Seitenpaare? Benenne sie. Dann passt Kosinus oder Tangens.', big(['sin = {gegen/Hyp}', 'cos = {an/Hyp}', 'tan = {gegen/an}'])]
    ],
    zeig: [
      ['Der Winkel ist 40°, die Ankathete 10 cm. Gesucht ist die Gegenkathete a.', re(40, { A: '40°', b: '10 cm', a: 'a = ?' })],
      ['Gegenkathete und Ankathete: Dieses Paar gehört zum Tangens.', big('tan α = {Gegenkathete/Ankathete}')],
      ['Setze ein, was du kennst.', big('tan 40° = {a/10}')],
      ['Rechne beide Seiten mal 10. Der Taschenrechner sagt: tan 40° ≈ 0,839.', big(['a = 10 · tan 40°', '≈ 10 · 0,839'])],
      ['Die Gegenkathete a ist ungefähr 8,4 cm lang.', re(40, { A: '40°', b: '10 cm', a: '8,4 cm' })]
    ],
    anders: [
      ['Ein Drachen fliegt an 40 m Schnur, Winkel 30°. Wie hoch? Zeichne es maßstäblich: 1 cm steht für 10 m.', re(30, { A: '30°', c: '4 cm', a: '?' })],
      ['Zeichne 30° und eine 4 cm lange Schnur. Dann miss die Höhe: 2 cm.', re(30, { A: '30°', c: '4 cm', a: '2 cm' })],
      ['2 cm stehen für 20 m. So hoch fliegt der Drachen.', big('2 cm → 20 m')],
      ['Der Sinus erspart dir das Zeichnen und Messen: 40 · sin 30° = 20.', big(['40 · sin 30°', '= 40 · 0,5 = 20'])]
    ],
    gen: [
      (s, r) => {
        const f = aus(r, ['sin', 'cos', 'tan']), [F, R, such, geg, xs, gs] = FN3[f];
        if (s === 1) {
          const w = { sin: 30, cos: 60, tan: 45 }[f], v = f === 'tan' ? 1 : .5, L = f === 'tan' ? z(r, 3, 15) : 2 * z(r, 2, 12), x = L * v;
          return zahl(`Winkel α = ${w}°, ${geg} ${L} cm. Wie lang ist die ${such}? Es gilt ${f} ${w}° = ${de(v)}.`, x, 'cm', `${f} ${w}° ist ${such} durch ${geg}. Wie kommst du von der ${geg} zur ${such}?`, `${f} ${w}° ist ${such} durch ${geg}. Rechne beide Seiten mal ${geg}. Dann steht die ${such} allein: ${L} cm · ${de(v)} = ${de(x)} cm.`, re(w, { A: `${w}°`, [gs]: `${L} cm`, [xs]: '?' }), {
            fallen: f === 'tan' ? [[L / 2, 'begriff', 'Die Hälfte passt bei sin 30° oder cos 60°. Hier ist der Tangens 1.'], [L * 2, 'begriff', 'Verdoppeln passt hier nicht. Der Tangens ist 1.']] : [[L * 2, 'operation', `Die ${such} ist kürzer als die Hypotenuse. Nimm mal 0,5, statt zu teilen.`], [L, 'schritt', `Das ist die Hypotenuse. Gesucht ist die ${such}.`]],
            schritte: [[`Wie lang ist die ${geg}?`, L], [`Wie viel ist ${L} · ${de(v)}?`, x]]
          });
        }
        const teil = s === 3 && r() < .65, w = aus(r, [25, 28, 32, 35, 38, 41, 50, 54, 58, 62, 65]), L = z(r, 4, 25), x = teil ? L / F(w) : L * F(w), [su, ge, xx, gg] = teil ? [geg, such, gs, xs] : [such, geg, xs, gs], and = { sin: ['cos', 'tan'], cos: ['sin', 'tan'], tan: ['sin', 'cos'] }[f], op = teil ? (v => L / v) : (v => L * v);
        return rzahl(`Winkel α = ${w}°, ${ge} ${L} cm. Wie lang ist die ${su}?`, x, 1, 'cm', `Zum Paar ${such} und ${geg} gehört sin, cos oder tan. Welcher ist es?`, `${f} ${w}° = ${such} durch ${geg}. Rechne beide Seiten mal ${geg}${teil ? `, dann durch ${f} ${w}°` : ''}. Dann steht die ${su} allein: ${L} ${teil ? ':' : '·'} ${f} ${w}° ≈ ${de(x, 1)} cm.`, re(w, { A: `${w}°`, [gg]: `${L} cm`, [xx]: '?' }), {
          fallen: [[teil ? L * F(w) : L / F(w), 'operation', `${f} stimmt. Prüfe beim Umstellen, ob du malnehmen oder teilen musst.`], ...and.map(k => [op(FN3[k][0](w)), 'begriff', `Hier hast du ${k} benutzt. Schau, welche Seiten bekannt und gesucht sind.`]), [op(R(w)), 'einheit', RAD]],
          schritte: [[`Wie lang ist die bekannte Seite, die ${ge}?`, L], `Tippe ein: ${L} ${teil ? ':' : '·'} ${f} ${w}°. Was kommt gerundet heraus?`]
        });
      },
      (s, r) => {
        if (s === 1) {
          if (r() < .5) { const d = z(r, 8, 40); return zahl(`Du stehst ${d} m vor einem Baum und siehst die Spitze unter 45°. Wie hoch ist er? Lass deine Augenhöhe weg. tan 45° = 1.`, d, 'm', 'Der Abstand ist die Ankathete, die Höhe die Gegenkathete. Dazu gehört der Tangens.', `tan 45° ist Höhe durch Abstand. Bei 45° ist das 1: Höhe und Abstand sind gleich lang. Der Baum ist ${d} m hoch.`, re(45, { A: '45°', b: `${d} m`, a: '?' }), { fallen: [[d / 2, 'begriff', 'Die Hälfte gehört zu 30° und der Hypotenuse. Bei 45° sind beide Katheten gleich.'], [45, 'ablesen', '45 ist der Winkel. Gesucht ist die Höhe in Metern.'], [2 * d, 'begriff', 'So hoch wäre er bei einem steileren Blick. tan 45° ist 1.']] }); }
          const L = 10 * z(r, 2, 9); return zahl(`Eine Drachenschnur ist ${L} m lang und straff. Sie steigt mit 30° an. Wie hoch ist der Drachen? sin 30° = 0,5.`, L / 2, 'm', 'Die Schnur ist die Hypotenuse, die Höhe die Gegenkathete.', `sin 30° ist Höhe durch Schnur. Bei 30° ist das 0,5: Die Höhe ist halb so lang wie die Schnur. ${L} m · 0,5 = ${L / 2} m.`, re(30, { A: '30°', c: `${L} m`, a: '?' }), { fallen: [[L * 2, 'operation', 'Höher als die Schnur lang ist? Das geht nicht. Nimm mal 0,5.'], [L * 30, 'regel', 'Rechne nicht mit 30, sondern mit dem Sinus von 30°.'], ...(L > 30 ? [[L - 30, 'operation', 'Winkel und Länge kann man nicht voneinander abziehen.']] : [])] });
        }
        if (s === 2) {
          if (r() < .5) { const L = z(r, 3, 8), w = z(r, 65, 75), x = L * SIN(w); return rzahl(`Eine ${L} m lange Leiter steht mit ${w}° zum Boden an der Wand. Wie hoch reicht sie?`, x, 1, 'm', 'Die Leiter ist die Hypotenuse. Die Höhe liegt gegenüber vom Winkel.', `Gegenkathete und Hypotenuse gehören zum Sinus: sin ${w}° = Höhe durch Leiter. Rechne beide Seiten mal Leiter: Höhe = ${L} m · sin ${w}° ≈ ${de(x, 1)} m.`, re(w, { A: `${w}°`, c: `${L} m`, a: '?' }), { fallen: [[L * COS(w), 'begriff', 'So weit steht die Leiter unten von der Wand weg. Gesucht ist die Höhe.'], [L * TAN(w), 'begriff', 'Der Tangens braucht den Abstand zur Wand. Du kennst die Leiter, also die Hypotenuse.'], [L * Math.sin(w), 'einheit', RAD]], schritte: [['Wie lang ist die Hypotenuse?', L], `Tippe ein: ${L} · sin ${w}°. Was kommt gerundet heraus?`] }); }
          const d = z(r, 15, 60), w = z(r, 25, 40), x = d * TAN(w); return rzahl(`Du siehst eine Turmspitze unter ${w}°. Der Turm ist ${d} m weg. Wie hoch ist er ungefähr?`, x, 0, 'm', 'Der Abstand ist die Ankathete, die Höhe die Gegenkathete.', `Gegenkathete und Ankathete gehören zum Tangens: tan ${w}° = Höhe durch Abstand. Rechne beide Seiten mal Abstand: Höhe = ${d} m · tan ${w}° ≈ ${de(x, 0)} m.`, re(w, { A: `${w}°`, b: `${d} m`, a: '?' }), { fallen: [[d * SIN(w), 'begriff', 'Der Sinus braucht die Hypotenuse. Du kennst den Abstand am Boden.'], [d / TAN(w), 'operation', 'Der Tangens stimmt. Nimm mal, statt zu teilen.'], [d * Math.tan(w), 'einheit', RAD]], schritte: [['Wie lang ist die Ankathete am Boden?', d], `Tippe ein: ${d} · tan ${w}°. Was kommt gerundet heraus?`] });
        }
        if (r() < .5) { const h = z(r, 25, 60) / 10, w = z(r, 65, 75), x = h / SIN(w); return rzahl(`Eine Leiter soll ${de(h)} m hoch reichen, mit ${w}° zum Boden. Wie lang ist sie?`, x, 1, 'm', 'Die Leiter ist länger als die Höhe. Sie ist die Hypotenuse.', `sin ${w}° = Höhe durch Leiter. Rechne beide Seiten mal Leiter, dann durch sin ${w}°. Dann steht die Leiter allein: ${de(h)} : sin ${w}° ≈ ${de(x, 1)} m.`, re(w, { A: `${w}°`, a: `${de(h)} m`, c: '?' }), { fallen: [[h * SIN(w), 'operation', 'Die Leiter wäre kürzer als die Höhe. Stelle noch einmal um.'], [h / COS(w), 'begriff', 'Die Höhe liegt gegenüber vom Winkel. Dazu passt nicht der Kosinus.'], [h / TAN(w), 'begriff', 'Das ist der Abstand zur Wand. Gesucht ist die Leiter.']], schritte: [['Wie hoch soll die Leiter reichen (in m)?', h], `Tippe ein: ${de(h)} : sin ${w}°. Was kommt gerundet heraus?`] }); }
        const d = z(r, 15, 30), w = z(r, 25, 50), au = aus(r, [1.5, 1.6, 1.7]), x = d * TAN(w) + au;
        return rzahl(`Baumspitze unter ${w}°, Abstand ${d} m, Augenhöhe ${de(au)} m. Wie hoch ist der Baum?`, x, 1, 'm', 'Der Tangens liefert die Höhe über deinen Augen. Was fehlt noch?', `tan ${w}° = Höhe durch Abstand. Das gibt nur die Höhe ab deinen Augen: ${d} · tan ${w}° ≈ ${de(d * TAN(w), 1)}. Deine Augen sind ${de(au)} m über dem Boden. Zusammen ungefähr ${de(x, 1)} m.`, re(w, { A: `${w}°`, b: `${d} m`, a: 'ab Auge' }), { fallen: [[x - au, 'schritt', 'Das ist die Höhe über deinen Augen. Deine Augenhöhe kommt noch dazu.'], [d * SIN(w) + au, 'begriff', 'Der Sinus braucht die Hypotenuse. Du kennst den Abstand am Boden.'], [d * Math.tan(w) + au, 'einheit', RAD]], schritte: [['Wie lang ist die Ankathete am Boden?', d], ['Wie hoch sind deine Augen (in m)?', au], `Tippe ein: ${d} · tan ${w}° + ${de(au)}. Was kommt gerundet heraus?`] });
      }
    ]
  });

  Fertig('trigo.winkel', {
    merk: 'Erst die zwei Seiten teilen, dann mit der Umkehrtaste zum Winkel.',
    clip: [
      ['Eine Rutsche ist 4 m lang und 2 m hoch. Wie steil ist sie?', re(30, { A: '?', a: '2 m', c: '4 m' })],
      ['Vom Winkel aus kennst du Gegenkathete und Hypotenuse. Dazu passt der Sinus.', re(30, { A: 'α', a: 'Gegenkathete', c: 'Hypotenuse' })],
      ['Teile: 2 durch 4 ist 0,5. Der Sinus von α ist 0,5.', big(['sin α = {2/4}', '= 0,5'])],
      ['Jetzt rückwärts: Welcher Winkel hat den Sinus 0,5?', big('sin [?] = 0,5'), { frage: ['45°', '30°'], ok: 1 }],
      ['30°! Bei 45° wäre der Sinus schon 0,71.', dial('trig', 45, {}, 30)],
      ['Der Taschenrechner findet jeden Winkel: mit der Umkehrtaste sin hoch minus 1.', big('sin^{−1}(0,5) = 30°')],
      ['Merke: Seiten benennen, teilen, dann die Umkehrtaste.', reihe('Seiten benennen', 'teilen', 'Umkehrtaste', 'Winkel')]
    ],
    zeig: [
      ['Gegenkathete 5 cm, Hypotenuse 8 cm. Wie groß ist der Winkel α?', re(38.7, { A: '?', a: '5 cm', c: '8 cm' })],
      ['Gegenkathete und Hypotenuse: Das ist der Sinus.', big('sin α = {5/8}')],
      ['Wir teilen: 5 durch 8 ist 0,625.', big('sin α = 0,625')],
      ['Jetzt rückwärts mit der Umkehrtaste. Der Taschenrechner steht auf DEG.', big('sin^{−1}(0,625)')],
      ['Der Winkel α ist ungefähr 38,7° groß.', re(38.7, { A: '38,7°', a: '5 cm', c: '8 cm' })]
    ],
    anders: [
      ['Ohne Umkehrtaste: Wir suchen den Winkel, dessen Sinus 0,625 ist.', big('sin ? = 0,625')],
      ['Probiere 30°. Der Sinus ist 0,5. Das ist zu klein.', dial('trig', 30)],
      ['Probiere 45°. Der Sinus ist ungefähr 0,71. Das ist zu groß.', dial('trig', 45)],
      ['Bei 40° sind es 0,64. Knapp darunter liegt der gesuchte Winkel: 38,7°.', dial('trig', 40)]
    ],
    gen: [
      (s, r) => {
        const f = aus(r, ['sin', 'cos', 'tan']), [F, , o, u, os, us] = FN3[f];
        if (s === 1) {
          const v = z(r, 2, 12), n = f === 'tan' ? v : 2 * v, w = { sin: 30, cos: 60, tan: 45 }[f];
          return zahl(`${o} ${v} cm, ${u} ${n} cm. Wie groß ist α? Du weißt: sin 30° = 0,5, cos 60° = 0,5, tan 45° = 1.`, w, '°', `Teile zuerst: ${o} durch ${u}. Gehört zu diesem Paar sin, cos oder tan?`, `${o} durch ${u} ist ${f} α: ${v} : ${n} = ${de(v / n)}. Jetzt rückwärts: Welcher Winkel hat ${f} = ${de(v / n)}? Das ist ${w}°.`, re(w, { A: '?', [os]: `${v} cm`, [us]: `${n} cm` }), {
            fallen: [[f === 'tan' ? 90 : 90 - w, 'begriff', f === 'tan' ? 'Bei C ist schon ein rechter Winkel. Für α bleibt weniger.' : `Das ist der andere spitze Winkel. Schau, ob die ${o} an α liegt oder gegenüber.`], [v / n, 'schritt', 'Das ist das Verhältnis der Seiten. Welcher Winkel gehört dazu?']],
            schritte: [[`Wie viel ist ${v} : ${n}?`, v / n], [`Welcher Winkel hat ${{ sin: 'den Sinus', cos: 'den Kosinus', tan: 'den Tangens' }[f]} ${de(v / n)}?`, w]]
          });
        }
        const n = z(r, 7, 20), v0 = z(r, Math.ceil(n * .35), Math.floor(n * (f === 'tan' ? 1.6 : .85))), v = v0 === n ? n - 2 : v0, q = v / n, A = { sin: Math.asin, cos: Math.acos, tan: Math.atan }[f](q) * 180 / PI, beta = s === 3 && r() < .5, x = beta ? 90 - A : A, d = s === 3 ? 1 : 0;
        const s2 = { [os]: `${v} cm`, [us]: `${n} cm`, [beta ? 'B' : 'A']: '?' };
        const and = { sin: Math.acos, cos: Math.asin, tan: Math.asin }[f](q) * 180 / PI;
        return rzahl(beta ? 'Wie groß ist der Winkel mit dem Fragezeichen?' : s === 3 ? 'Wie groß ist der Winkel α beim Fragezeichen?' : `${o} ${v} cm, ${u} ${n} cm. Wie groß ist α?`, x, d, '°', 'Benenne die zwei Seiten vom Winkel aus. Dann teile und nimm die Umkehrtaste.', beta ? `Vom Fragezeichen aus: ${f === 'tan' ? n : v} cm ist die ${f === 'sin' ? 'Ankathete' : 'Gegenkathete'}, ${f === 'tan' ? `${v} cm die Ankathete` : `${n} cm die Hypotenuse`}. Dazu passt ${{ sin: 'cos', cos: 'sin', tan: 'tan' }[f]}: ${f === 'tan' ? `${n} : ${v}` : `${v} : ${n}`} ${gl(f === 'tan' ? n / v : q, 3)}. Die Umkehrtaste gibt ${Math.abs(rund(x, d) - x) < 1e-9 ? '' : 'ungefähr '}${de(x, d)}°.` : `${o} durch ${u} ist ${f} α: ${v} : ${n} ${gl(q, 3)}. Die Umkehrtaste von ${f} findet den Winkel dazu: α ${gl(x, d)}°.`, re(A, s2), {
          fallen: [[90 - x, 'begriff', 'Das ist der andere spitze Winkel. Welche Seite liegt gegenüber vom Fragezeichen?'], ...(beta ? [] : [[and, 'begriff', `Welche Umkehrtaste passt zu ${o} und ${u}?`]]), [x * PI / 180, 'einheit', RAD], [q, 'schritt', 'Das ist das Verhältnis der Seiten. Jetzt fehlt die Umkehrtaste.']],
          schritte: beta ? [['Wie groß ist der rechte Winkel?', 90], 'Teile die zwei Seiten und nimm die passende Umkehrtaste. Welcher Winkel ist es?'] : [[`Wie lang ist die ${o}?`, v], [`Wie lang ist die ${u}?`, n], `Tippe ein: ${f} rückwärts von ${v} : ${n}. Wie groß ist α gerundet?`]
        });
      },
      (s, r) => {
        if (s === 1) {
          if (r() < .5) { const h = z(r, 2, 25); return zahl(`Ein ${h} m hoher Mast wirft ${h} m Schatten. Unter welchem Winkel trifft die Sonne den Boden? Du weißt: sin 30° = 0,5, tan 45° = 1.`, 45, '°', 'Vom Winkel am Boden aus: Der Mast liegt gegenüber, der Schatten liegt an.', `Mast durch Schatten ist Gegenkathete durch Ankathete, also der Tangens: ${h} : ${h} = 1. Den Tangens 1 hat der Winkel 45°.`, re(45, { A: '?', a: `${h} m`, b: `${h} m` }), { fallen: [[90, 'begriff', 'Der rechte Winkel liegt zwischen Mast und Boden. Gesucht ist der am Schattenende.'], [30, 'begriff', 'Bei 30° wäre der Mast kürzer als der Schatten.'], [1, 'schritt', 'Das ist der Tangens. Welcher Winkel gehört dazu?']] }); }
          const h = z(r, 5, 30); return zahl(`Eine straffe Schnur ist ${2 * h} m lang. Der Drachen fliegt ${h} m hoch. Wie steil ist die Schnur? Du weißt: sin 30° = 0,5, tan 45° = 1.`, 30, '°', 'Vom Winkel am Boden aus: Die Höhe liegt gegenüber, die Schnur ist die Hypotenuse.', `Höhe durch Schnur ist Gegenkathete durch Hypotenuse, also der Sinus: ${h} : ${2 * h} = 0,5. Den Sinus 0,5 hat der Winkel 30°.`, re(30, { A: '?', a: `${h} m`, c: `${2 * h} m` }), { fallen: [[60, 'begriff', 'Das ist der Winkel oben beim Drachen. Gesucht ist der am Boden.'], [45, 'regel', 'Die Hälfte der Länge heißt nicht die Hälfte von 90°.'], [.5, 'schritt', 'Das ist der Sinus. Welcher Winkel gehört dazu?']] });
        }
        if (s === 2) { const L = z(r, 3, 7), d = rund(L * z(r, 24, 38) / 100, 1), x = Math.acos(d / L) * 180 / PI; return rzahl(`Eine ${L} m lange Leiter steht unten ${de(d)} m von der Wand weg. Welchen Winkel hat sie zum Boden?`, x, 0, '°', 'Die Leiter ist die Hypotenuse, der Abstand liegt am Winkel.', `Abstand durch Leiter ist Ankathete durch Hypotenuse, also cos α: ${de(d)} : ${L} ${gl(d / L, 3)}. Die Umkehrtaste von cos gibt α ≈ ${de(x, 0)}°.`, re(x, { A: '?', b: `${de(d)} m`, c: `${L} m` }), { fallen: [[90 - x, 'begriff', 'Das ist der Winkel oben an der Wand. Gesucht ist der am Boden.'], [Math.atan(d / L) * 180 / PI, 'begriff', 'Die Leiter ist keine Kathete, sie ist die Hypotenuse.'], [x * PI / 180, 'einheit', RAD]], schritte: [['Wie lang ist die Ankathete am Boden (in m)?', d], ['Wie lang ist die Hypotenuse (in m)?', L], `Tippe ein: cos rückwärts von ${de(d)} : ${L}. Wie groß ist der Winkel gerundet?`] }); }
        const h = z(r, 15, 19), t = z(r, 25, 31), n = z(r, 9, 15), x = Math.atan(h / t) * 180 / PI;
        return rzahl(`Eine Treppe hat ${n} Stufen. Jede ist ${h} cm hoch und ${t} cm tief. Wie steil ist sie?`, x, 1, '°', 'Schau dir eine einzige Stufe an. Welche Seiten kennst du?', `Jede Stufe ist gleich steil, darum reicht eine. Höhe durch Tiefe ist tan α: ${h} : ${t} ${gl(h / t, 3)}. Die Umkehrtaste von tan gibt α ≈ ${de(x, 1)}°.`, re(x, { A: '?', a: `${h} cm`, b: `${t} cm` }), { fallen: [[90 - x, 'begriff', 'Das ist der Winkel zur Wand. Gesucht ist der zum Boden.'], [Math.asin(h / t) * 180 / PI, 'begriff', 'Die Tiefe ist keine Hypotenuse. Sie liegt waagerecht am Winkel.'], [x * PI / 180, 'einheit', RAD]], schritte: [['Wie hoch ist eine Stufe (in cm)?', h], ['Wie tief ist eine Stufe (in cm)?', t], `Tippe ein: tan rückwärts von ${h} : ${t}. Wie groß ist der Winkel gerundet?`] });
      }
    ]
  });

  const hang = (p, u = '100 m', h = `${p} m`) => ({ k: 'figur', nogrid: true, poly: [[[[0, 0], [10, 0], [10, p / 10]]]], lab: [[5, -.7, u], [9, Math.max(p / 10 + .7, 1.6), h]] });
  Fertig('trigo.steigung', {
    merk: 'Steigung in Prozent: Meter hoch auf 100 m waagerecht. Hoch durch waagerecht ist tan α.',
    clip: [
      ['100 % Steigung: Ist das eine senkrechte Wand?', big('100 % ↑')],
      ['Steigung in Prozent heißt: Meter hoch auf 100 m waagerecht.', hang(12, '100 m', '?')],
      ['12 % sind also 12 m hoch.', hang(12)],
      ['Und 100 %? Wie steil ist das?', re(45, { a: '100 m', b: '100 m', A: '?' }), { frage: ['90 Grad', '45 Grad'], ok: 1 }],
      ['45 Grad! Hoch und waagerecht sind gleich lang.', re(45, { a: '100 m', b: '100 m', A: '45°' })],
      ['Hoch durch waagerecht ist Gegenkathete durch Ankathete: der Tangens.', big('tan α = {hoch/waagerecht}')],
      ['Der Tangens rechnet um: tan 45° ist 1. Das sind 100 %.', big(['tan 45° = 1', '= 100 %'])]
    ],
    zeig: [
      ['Auf dem Schild steht 12 % Steigung. Wie groß ist der Winkel?', big('12 %')],
      ['12 % heißt: 12 m hoch auf 100 m waagerecht.', hang(12)],
      ['Hoch durch waagerecht ist Gegenkathete durch Ankathete. Das ist der Tangens: 0,12.', big(['tan α = {12/100}', '= 0,12'])],
      ['Rückwärts mit der Umkehrtaste. Der Winkel ist ungefähr 6,8°.', big('tan^{−1}(0,12) ≈ 6,8°')]
    ],
    anders: [
      ['Denk an eine Gerade. Du gehst 1 nach rechts und 0,5 nach oben.', ebene([0, 6, 0, 4], [{ f: 'lin', p: { m: .5, b: 0 } }])],
      ['Die Steigung ist m = 0,5. In Prozent sind das 50 %.', big('0,5 = 50 %')],
      ['Der Winkel dazu ist ungefähr 27°, nicht die Hälfte von 45°. Prozent und Grad wachsen verschieden.', re(26.6, { A: '27°', b: '1', a: '0,5' })]
    ],
    gen: [
      (s, r) => {
        if (s === 1) { const p = z(r, 2, 20), k = aus(r, [1, 2, 3, 5]), u = 100 * k, h = p * k; return zahl(`Eine Straße steigt auf ${u} m waagerecht um ${h} m. Wie viel Prozent Steigung hat sie?`, p, '%', 'Wie viele Meter sind es auf 100 m?', `Steigung ist hoch durch waagerecht: ${h} : ${u} = ${de(p / 100)}. Das sind ${p} Hundertstel, also ${p} %. Auf 100 m geht es ${p} m hoch.`, hang(p, `${u} m`, `${h} m`), { fallen: [[h, 'schritt', `Das sind die Meter auf ${u} m. Rechne auf 100 m um.`], [p / 100, 'schritt', 'Das ist die Steigung als Zahl. In Prozent nimmst du mal 100.'], [rund(u / h, 1), 'operation', 'Teile Höhe durch waagerecht, nicht umgekehrt.']], schritte: k > 1 ? [[`Wie oft passen 100 m in ${u} m?`, k], ['Wie viele Meter geht es auf 100 m hoch?', p]] : [['Wie viele Meter geht es auf 100 m hoch?', p]] }); }
        if (s === 2) { const p = z(r, 5, 30), x = Math.atan(p / 100) * 180 / PI; return rzahl(`Eine Straße hat ${p} % Steigung. Wie groß ist ihr Winkel?`, x, 1, '°', `${p} % heißt: ${p} m hoch auf 100 m waagerecht.`, `Hoch durch waagerecht ist Gegenkathete durch Ankathete, also tan α = ${p} : 100 = ${de(p / 100)}. Die Umkehrtaste von tan gibt α ≈ ${de(x, 1)}°.`, hang(p), { fallen: [[p, 'begriff', `${p} % sind nicht ${p}°. Rechne mit dem Tangens rückwärts.`], [p * .45, 'regel', 'Der Winkel wächst nicht gleichmäßig mit der Prozentzahl. Nimm den Tangens rückwärts.'], [p * .9, 'regel', '100 % sind 45°, nicht 90°. Nimm den Tangens rückwärts.'], [x * PI / 180, 'einheit', RAD]], schritte: [['Wie groß ist tan α als Dezimalzahl?', p / 100], `Tippe ein: tan rückwärts von ${de(p / 100)}. Wie groß ist der Winkel gerundet?`] }); }
        const w = z(r, 3, 35), x = 100 * TAN(w); return rzahl(`Ein Hang hat ${w}° Neigung. Wie viel Prozent Steigung sind das?`, x, 0, '%', 'Der Tangens vom Winkel ist die Steigung als Zahl.', `tan ${w}° ≈ ${de(TAN(w), 3)}. Das ist hoch durch waagerecht: ${de(TAN(w), 3)} m hoch auf 1 m. Auf 100 m sind es ungefähr ${de(x, 0)} m, also ${de(x, 0)} %.`, re(w, { A: `${w}°`, b: '100 m', a: '?' }), { fallen: [[w, 'begriff', 'Grad und Prozent sind nicht dasselbe. Nimm den Tangens.'], [100 * SIN(w), 'begriff', 'Der Sinus rechnet mit der schrägen Strecke. Steigung meint die waagerechte.'], [TAN(w), 'schritt', 'Das ist die Steigung als Zahl. Für Prozent noch mal 100.']], schritte: [['Wie viel Prozent Steigung sind 45°?', 100], `Tippe ein: 100 · tan ${w}°. Was kommt gerundet heraus?`] });
      },
      (s, r) => {
        if (s === 1) { const p = 5 * z(r, 1, 4), k = z(r, 2, 9), x = p * k; return zahl(`Ein Weg hat ${p} % Steigung. Wie viele Meter höher bist du nach ${100 * k} m waagerecht?`, x, 'm', `Auf 100 m geht es ${p} m hoch.`, `${p} % heißt: ${p} m hoch auf je 100 m. In ${100 * k} m stecken ${k} mal 100 m. Also ${k} · ${p} m = ${x} m.`, hang(p, `${100 * k} m`, '?'), { fallen: [[p, 'schritt', `So viel ist es auf 100 m. Du gehst aber ${100 * k} m.`], [x * 10, 'stelle', 'Das ist eine Stelle zu groß. Rechne zuerst für 100 m.'], [100 * k / p, 'operation', 'Hier wird malgenommen: Prozentsatz mal Strecke.']], schritte: [['Wie viele Meter geht es auf 100 m hoch?', p], [`Und auf ${100 * k} m?`, x]] }); }
        if (s === 2) { const p = z(r, 5, 12), km = z(r, 3, 15) / 2, x = p * 10 * km; return zahl(`Ein Pass hat im Schnitt ${p} % Steigung. Wie viele Höhenmeter sind das auf ${de(km)} km waagerecht?`, x, 'm', `Rechne ${de(km)} km zuerst in Meter um.`, `Rechne in Meter um: ${de(km)} km = ${tsd(km * 1000)} m. Das sind ${km * 10} mal 100 m. Auf je 100 m geht es ${p} m hoch: ${km * 10} · ${p} m = ${tsd(x)} m.`, hang(p, `${de(km)} km`, '?'), { fallen: [[p * km, 'einheit', 'Rechne die Kilometer zuerst in Meter um.'], [x * 10, 'stelle', 'Das ist eine Stelle zu groß. Prozent heißt durch 100.']], schritte: [[`Wie viele Meter sind ${de(km)} km?`, km * 1000], [`Wie viel sind ${p} % davon?`, x]] }); }
        const m = z(r, 1, 11) / 4, x = Math.atan(m) * 180 / PI, g = `y = ${m === 1 ? '' : de(m)}x`; return rzahl(`Welchen Winkel hat die Gerade ${g} mit der x-Achse?`, x, 1, '°', 'Die Steigung m ist der Tangens vom Winkel.', `m = ${de(m)} heißt: ${de(m)} hoch auf 1 nach rechts. Hoch durch waagerecht ist tan α = ${de(m)}. Die Umkehrtaste von tan gibt α ${gl(x, 1)}°.`, ebene([0, 6, 0, 4], [{ f: 'lin', p: { m, b: 0 } }]), { fallen: [[45 * m, 'regel', 'm = 1 sind 45°. Aber der Winkel wächst nicht gleichmäßig mit m.'], [90 - x, 'begriff', 'Das ist der Winkel zur y-Achse. Gesucht ist der zur x-Achse.'], [x * PI / 180, 'einheit', RAD]], schritte: [['Wie groß ist die Steigung m?', m], `Tippe ein: tan rückwärts von ${de(m)}. Wie groß ist der Winkel gerundet?`] });
      }
    ]
  });

  const HOEHE = { k: 'figur', nogrid: true, poly: [[[[0, 0], [9.7, 0], [6.1, 3.5]]]], dash: [[[6.1, 0], [6.1, 3.5]]], lab: [[6.6, 1.3, 'h'], [1.7, .45, '30°'], [8.5, .5, '45°'], [8.8, 2.2, '5'], [2.6, 2.3, 'b']] };
  Fertig('trigo.sinussatz', {
    merk: 'Seite durch Sinus vom Winkel gegenüber: Das ist im ganzen Dreieck gleich.',
    clip: [
      ['Kein rechter Winkel! Wie lang ist b trotzdem?', wsw(30, 45, { A: '30°', B: '45°', a: '5 cm', b: 'b = ?' })],
      ['Die Höhe h hilft: Sie teilt das Dreieck in zwei rechtwinklige.', HOEHE],
      ['Rechts ist die 5 die Hypotenuse: h ist 5 mal sin 45°, etwa 3,54.', big(['h = 5 · sin 45°', '≈ 3,54'])],
      ['Links ist b die Hypotenuse: h ist b mal sin 30°, also b mal 0,5. Was ist b?', big(['h = b · sin 30°', '3,54 = b · 0,5']), { frage: ['3,54 : 0,5', '3,54 · 0,5'], ok: 0 }],
      ['Teilen! b ist 3,54 durch 0,5. Das sind rund 7,1 cm.', wsw(30, 45, { A: '30°', B: '45°', a: '5 cm', b: '7,1 cm' })],
      ['Beide Male dasselbe h. Das geht in jedem Dreieck.', big(['5 · sin 45° = b · sin 30°', '{5/sin 30°} = {b/sin 45°}'])],
      ['Sinussatz: Seite durch Sinus vom Winkel gegenüber ist überall gleich.', big(['{a/sin α} = {b/sin β}'])]
    ],
    zeig: [
      ['a = 8 cm, α = 40°, β = 65°. Wie lang ist b?', wsw(40, 65, { A: '40°', B: '65°', a: '8 cm', b: '?' })],
      ['a und α liegen gegenüber. Das ist unser ganzes Paar.', wsw(40, 65, { A: '40°', a: '8 cm' })],
      ['Zum gesuchten b gehört β = 65°. Beide Brüche sind gleich.', big('{b/sin 65°} = {8/sin 40°}')],
      ['Rechne beide Seiten mal sin 65°. Dann steht b allein.', big('b = {8/sin 40°} · sin 65°')],
      ['Der Taschenrechner sagt: 8 : sin 40° ≈ 12,45. Mal sin 65° sind es rund 11,3 cm.', wsw(40, 65, { A: '40°', B: '65°', a: '8 cm', b: '11,3 cm' })]
    ],
    anders: [
      ['Dem größeren Winkel liegt die längere Seite gegenüber. Aber wie viel länger ist sie?', wsw(30, 45, { A: '30°', B: '45°', C: '105°', a: '5', b: '7,1', c: '9,7' })],
      ['Teile jede Seite durch den Sinus vom Winkel gegenüber. Jedes Mal kommt rund 10 heraus.', tab(['Seite', 'Winkel', 'Seite : sin'], ['5', '30°', '5 : 0,5 = 10'], ['7,1', '45°', '7,1 : 0,707 ≈ 10'], ['9,7', '105°', '9,7 : 0,966 ≈ 10'])],
      ['Kennst du ein ganzes Paar, dann kennst du diese Zahl. Hier: 5 und 30° liefern die 10.', wsw(30, 45, { A: '30°', a: '5' })],
      ['Jede andere Seite ist dann 10 mal der Sinus ihres Winkels: b = 10 · sin 45° ≈ 7,1.', big(['b = 10 · sin 45°', '≈ 7,1'])]
    ],
    gen: [
      (s, r) => {
        if (s === 1) {
          const T = { 30: .5, 37: .6, 44: .7, 53: .8, 64: .9, 90: 1 }, [al, be] = aus(r, [[30, 37], [30, 44], [30, 53], [30, 64], [30, 90], [37, 53], [37, 64], [53, 30], [53, 37], [53, 64], [37, 30], [44, 53]]), d = 2 * z(r, 3, 9), a = rund(d * T[al], 1), b = rund(d * T[be], 1), t = w => `sin ${w}° ${w === 30 || w === 90 ? '=' : '≈'} ${de(T[w])}`;
          return zahl(`a = ${de(a)} cm, α = ${al}°, β = ${be}°. Wie lang ist b ungefähr? Rechne mit ${t(al)} und ${t(be)}.`, b, 'cm', 'Teile a durch den Sinus von α. Bei b und β kommt dasselbe heraus.', `Seite durch Sinus vom Winkel gegenüber ist überall gleich. Bei a und α: ${de(a)} : ${de(T[al])} = ${d}. Also ist b = ${d} · sin β = ${d} · ${de(T[be])} = ${de(b)} cm.`, wsw(al, be, { A: `${al}°`, B: `${be}°`, a: `${de(a)} cm`, b: '?' }), {
            tol: rund(.015 * b, 3), fallen: klar([[a * T[al] / T[be], 'formel', 'Zu jeder Seite gehört der Winkel gegenüber. Bei dir sind sie vertauscht.'], [d, 'schritt', 'Das ist der gemeinsame Wert. Jetzt noch mal den Sinus von β.'], [a * be / al, 'regel', 'Rechne mit dem Sinus der Winkel, nicht mit den Winkeln selbst.']], b, .015 * b).map(([v, ...f]) => [rund(v, 1), ...f]),
            schritte: [[`Wie viel ist ${de(a)} : ${de(T[al])}?`, d], [`Wie viel ist ${d} · ${de(T[be])}?`, b]]
          });
        }
        const al = z(r, 32, 75), a = z(r, 4, 20);
        if (s === 2) { let be = z(r, 32, 75); if (Math.abs(be - al) < 6) be = al > 55 ? al - 15 : al + 15; const x = a / SIN(al) * SIN(be); return rzahl(`a = ${a} cm, α = ${al}°, β = ${be}°. Wie lang ist b?`, x, 1, 'cm', 'a und α sind ein Paar, b und β auch.', `Seite durch Sinus vom Winkel gegenüber ist überall gleich: b : sin ${be}° = ${a} : sin ${al}°. Mal sin ${be}° auf beiden Seiten: b = ${a} : sin ${al}° · sin ${be}° ≈ ${de(x, 1)} cm.`, wsw(al, be, { A: `${al}°`, B: `${be}°`, a: `${a} cm`, b: '?' }), { fallen: [[a * SIN(al) / SIN(be), 'formel', 'Zu jeder Seite gehört der Winkel gegenüber. Bei dir sind sie vertauscht.'], [a * be / al, 'regel', 'Rechne mit dem Sinus der Winkel, nicht mit den Winkeln selbst.'], [a / Math.sin(al) * Math.sin(be), 'einheit', RAD]], schritte: [['Welcher Winkel liegt gegenüber von a (in Grad)?', al], ['Welcher Winkel liegt gegenüber von b (in Grad)?', be], `Tippe ein: ${a} : sin ${al}° · sin ${be}°. Was kommt gerundet heraus?`] }); }
        if (r() < .5) { let be = z(r, 32, 75); if (Math.abs(be - al) < 6) be = al > 55 ? al - 15 : al + 15; const ga = 180 - al - be, x = a / SIN(al) * SIN(ga); return rzahl(`a = ${a} cm, α = ${al}°, β = ${be}°. Wie lang ist c?`, x, 1, 'cm', 'Zu c gehört der Winkel γ. Wie groß ist er?', `Zu c gehört der Winkel gegenüber, also γ. Alle drei Winkel sind zusammen 180°: γ = ${ga}°. Dann c = ${a} : sin ${al}° · sin ${ga}° ≈ ${de(x, 1)} cm.`, wsw(al, be, { A: `${al}°`, B: `${be}°`, a: `${a} cm`, c: '?' }), { fallen: [[a / SIN(al) * SIN(be), 'begriff', 'Das ist die Seite b. Zu c gehört der dritte Winkel γ.'], [a * SIN(al) / SIN(ga), 'formel', 'Zu jeder Seite gehört der Winkel gegenüber. Bei dir sind sie vertauscht.'], [a / Math.sin(al) * Math.sin(ga), 'einheit', RAD]], schritte: [['Wie groß ist der dritte Winkel γ (in Grad)?', ga], `Tippe ein: ${a} : sin ${al}° · sin ${ga}°. Was kommt gerundet heraus?`] }); }
        const A = z(r, 8, 20), b = z(r, Math.ceil(A * .45), Math.floor(A * .9)), q = b * SIN(al) / A, x = Math.asin(q) * 180 / PI;
        return rzahl(`a = ${A} cm, b = ${b} cm, α = ${al}°. Wie groß ist β?`, x, 1, '°', 'Schreibe die Winkel nach oben: sin β durch b ist gleich sin α durch a.', `b und β sind ein Paar, a und α auch: sin β : ${b} = sin ${al}° : ${A}. Mal ${b} auf beiden Seiten: sin β ≈ ${de(q, 3)}. Die Umkehrtaste von sin gibt β ≈ ${de(x, 1)}°.`, wsw(al, x, { A: `${al}°`, B: '?', a: `${A} cm`, b: `${b} cm` }), { fallen: [[al * b / A, 'regel', 'Winkel und Seiten wachsen nicht im gleichen Maß. Rechne mit dem Sinus.'], [180 - al - x, 'begriff', 'Das ist der dritte Winkel γ. Gesucht ist β, gegenüber von b.'], [q, 'schritt', 'Das ist sin β. Jetzt fehlt die Umkehrtaste.']], schritte: [['Welche Seite liegt gegenüber von β (in cm)?', b], `Tippe ein: sin rückwärts von (${b} · sin ${al}° : ${A}). Wie groß ist β gerundet?`] });
      }
    ]
  });

  Fertig('trigo.kosinussatz', {
    merk: 'Zwei Seiten und der Winkel dazwischen: a² + b² rechnen, 2 · a · b · cos γ abziehen, Wurzel ziehen.',
    clip: [
      ['Pythagoras ohne rechten Winkel? Das geht!', big('a² + b² = c² ?')],
      ['Hier stimmt er noch: 90° zwischen a und b.', sws(5, 8, 90, { a: 'a', b: 'b', c: 'c' })],
      ['Jetzt klappen wir a herunter auf 60°. Was macht c?', sws(5, 8, 60, { a: 'a', b: 'b', c: '?', C: '60°' }), { frage: ['wird länger', 'wird kürzer'], ok: 1 }],
      ['Kürzer! Also ziehst du etwas ab: 2 mal a mal b mal Kosinus vom Winkel dazwischen.', big(['c² = a² + b²', '[− 2ab · cos γ]'])],
      ['Probe bei 90°: cos 90° ist 0. Nichts wird abgezogen. Pythagoras!', big(['cos 90° = 0', 'c² = a² + b² − [0]'])],
      ['Bei 60°, mit a = 5 und b = 8: 2 mal 5 mal 8 mal 0,5 ist 40.', big(['2 · 5 · 8 · cos 60°', '= 80 · 0,5 = [40]'])],
      ['25 plus 64 minus 40 ist 49. Das ist c hoch 2.', big(['c² = 5² + 8² − 40', '= 25 + 64 − 40 = 49'])],
      ['Wurzel ziehen: c ist 7.', sws(5, 8, 60, { a: '5', b: '8', c: '7', C: '60°' })]
    ],
    zeig: [
      ['a = 6 cm, b = 9 cm, γ = 50°. Wie lang ist c?', sws(6, 9, 50, { a: '6 cm', b: '9 cm', C: '50°', c: '?' })],
      ['Erst wie bei Pythagoras: 36 + 81 = 117.', big('6² + 9² = 117')],
      ['Dann der Teil zum Abziehen: 2 · 6 · 9 · cos 50° ist ungefähr 69,4.', big('108 · cos 50° ≈ 69,4')],
      ['Abziehen: 117 − 69,4 = 47,6. Das ist c².', big('c² ≈ 47,6')],
      ['Die Wurzel daraus: c ist ungefähr 6,9 cm lang.', big('c ≈ 6,9 cm')]
    ],
    anders: [
      ['Es geht auch mit zweimal Pythagoras. Zeichne im Dreieck mit 5, 8 und 60° die Höhe h ein.', { k: 'figur', nogrid: true, poly: [[[[0, 0], [8, 0], [2.5, 4.33]]]], dash: [[[2.5, 0], [2.5, 4.33]]], lab: [[.55, 2.5, '5'], [1.15, .35, '60°'], [2.95, 1.9, 'h'], [4, -.75, '8'], [5.8, 2.7, 'c']] }],
      ['Links ist die 5 die Hypotenuse. Unten liegt die Ankathete: 5 · cos 60° = 2,5.', big(['5 · cos 60°', '= 5 · 0,5 = 2,5'])],
      ['Pythagoras links: h² = 5² − 2,5² = 18,75. Rechts bleiben unten 8 − 2,5 = 5,5.', { k: 'figur', nogrid: true, poly: [[[[0, 0], [8, 0], [2.5, 4.33]]]], dash: [[[2.5, 0], [2.5, 4.33]]], lab: [[.55, 2.5, '5'], [3.9, 1.9, 'h² = 18,75'], [1.25, -.75, '2,5'], [5.25, -.75, '5,5'], [5.8, 2.7, 'c']] }],
      ['Pythagoras rechts: c² = 18,75 + 5,5² = 49. Also c = 7, genau wie mit dem Kosinussatz.', big(['c² = 18,75 + 30,25', '= 49'])]
    ],
    gen: [
      (s, r) => {
        const RE = 'Das wäre c bei einem rechten Winkel. Ziehe noch 2 · a · b · cos γ ab.';
        if (s === 1) {
          const [a0, b0, c0] = aus(r, [[3, 8, 7], [5, 8, 7], [7, 15, 13], [8, 15, 13], [5, 21, 19], [16, 21, 19]]), k = a0 < 6 && b0 < 10 ? z(r, 1, 3) : 1, [a, b] = r() < .5 ? [a0 * k, b0 * k] : [b0 * k, a0 * k], c = c0 * k, q = a * a + b * b;
          return zahl(`a = ${a} cm, b = ${b} cm, γ = 60°. Wie lang ist c? Es gilt cos 60° = 0,5.`, c, 'cm', 'c² = a² + b² − 2 · a · b · cos γ', `Erst wie bei Pythagoras: ${a * a} + ${b * b} = ${q}. Bei 60° ist c kürzer als bei 90°. Darum ziehst du 2 · ${a} · ${b} · cos 60° = ${a * b} ab: c² = ${c * c}, also c = ${c} cm.`, sws(a, b, 60, { a: `${a} cm`, b: `${b} cm`, C: '60°', c: '?' }), {
            fallen: [[c * c, 'schritt', 'Das ist c². Ziehe noch die Wurzel.'], [rund(Math.sqrt(q), 1), 'regel', RE], [rund(Math.sqrt(q + a * b), 1), 'vorzeichen', 'Bei 60° wird abgezogen, nicht dazugezählt.'], [a + b, 'operation', 'So lang wäre c, wenn beide Seiten in einer Linie liegen.']],
            schritte: [[`Wie viel ist ${a}² + ${b}²?`, q], [`Wie viel ist 2 · ${a} · ${b} · 0,5?`, a * b], ['Ziehe das ab. Wie groß ist c²?', c * c], ['Welche Zahl ergibt mal sich selbst so viel?', c]]
          });
        }
        if (s === 2 || r() < .4) {
          const a = z(r, 4, 14), b = z(r, 4, 14), g = s === 2 ? aus(r, [35, 40, 48, 52, 65, 70, 75]) : aus(r, [100, 105, 110, 115, 120, 125]), q = a * a + b * b, k = 2 * a * b, x = Math.sqrt(q - k * COS(g)), rd = q - k * Math.cos(g);
          return rzahl(`a = ${a} cm, b = ${b} cm, γ = ${g}°. Wie lang ist c?`, x, 1, 'cm', 'c² = a² + b² − 2 · a · b · cos γ', `Wie bei Pythagoras: a² + b² = ${q}. Dann 2 · a · b · cos γ abziehen: c² = ${q} − ${k} · cos ${g}° ≈ ${de(q - k * COS(g), 1)}.${g > 90 ? ' Der Kosinus ist negativ, darum wird c² größer.' : ''} Die Wurzel: c ≈ ${de(x, 1)} cm.`, sws(a, b, g, { a: `${a} cm`, b: `${b} cm`, C: `${g}°`, c: '?' }), {
            fallen: [[Math.sqrt(q), 'regel', RE], [x * x, 'schritt', 'Das ist c². Ziehe noch die Wurzel.'], [Math.sqrt(q + k * COS(g)), 'vorzeichen', g > 90 ? 'Der Kosinus ist hier negativ. Minus mal Minus ergibt Plus.' : '2 · a · b · cos γ wird abgezogen, nicht dazugezählt.'], [Math.sqrt(Math.abs((q - k) * COS(g))), 'vorrang', 'Erst 2 · a · b · cos γ ausrechnen, dann abziehen. Punkt vor Strich.'], [Math.sqrt(rd), 'einheit', RAD]],
            schritte: [[`Wie viel ist ${a}² + ${b}²?`, q], [`Wie viel ist 2 · ${a} · ${b}?`, k], `Tippe ein: Wurzel aus (${q} − ${k} · cos ${g}°). Was kommt gerundet heraus?`]
          });
        }
        const a = z(r, 6, 14), b = z(r, 6, 14), lo = Math.abs(a - b) + 2, hi = a + b - 2, c = z(r, Math.max(lo, 4), Math.min(hi, 20)), o = a * a + b * b - c * c, x = Math.acos(o / (2 * a * b)) * 180 / PI;
        return rzahl(`a = ${a} cm, b = ${b} cm, c = ${c} cm. Wie groß ist der Winkel γ?`, x, 0, '°', 'Stelle um: cos γ = (a² + b² − c²) durch (2 · a · b).', `a² + b² − c² = ${a * a + b * b} − ${c * c} = ${mi(o)}. Das ist 2 · a · b · cos γ. Teile durch 2 · a · b = ${2 * a * b}: cos γ ${gl(o / (2 * a * b), 3)}. Die Umkehrtaste gibt γ ${gl(x, 0)}°.`, sws(a, b, x, { a: `${a} cm`, b: `${b} cm`, c: `${c} cm`, C: '?' }), {
          fallen: [[180 - x, 'vorzeichen', 'Der Kosinus hat bei dir das andere Vorzeichen. Es heißt a² + b² − c².'], [wk(a, b), 'regel', 'Der Tangens gilt nur mit rechtem Winkel. Hier brauchst du den Kosinussatz.'], [x * PI / 180, 'einheit', RAD]],
          schritte: [[`Wie viel ist ${a}² + ${b}²?`, a * a + b * b], [`Wie viel ist 2 · ${a} · ${b}?`, 2 * a * b], `Tippe ein: cos rückwärts von ((${a * a + b * b} − ${c * c}) : ${2 * a * b}). Was kommt heraus?`]
        });
      },
      (s, r) => {
        const [a, b, g] = s === 1 ? [...aus(r, [[3, 8], [5, 8], [8, 3], [8, 5], [7, 15], [8, 15]]), 60] : [z(r, 8, 30) * 10, z(r, 8, 30) * 10, s === 2 ? aus(r, [40, 50, 55, 70, 80]) : aus(r, [95, 105, 110, 130])], u = s === 1 ? 'km' : 'm', x = Math.sqrt(a * a + b * b - 2 * a * b * COS(g)), q = a * a + b * b, pic = sws(a, b, g, { a: `${a} ${u}`, b: `${b} ${u}`, C: `${g}°`, c: '?' });
        const f = [[Math.sqrt(q), 'regel', 'Pythagoras gilt nur bei 90°. Ziehe noch 2 · a · b · cos γ ab.'], [a + b, 'operation', 'Das ist der Weg über den Startpunkt. Gesucht ist die gerade Strecke.'], [x * x, 'schritt', 'Das ist das Quadrat der Strecke. Ziehe noch die Wurzel.']];
        return s === 1 ? zahl(`Zwei Boote starten im Hafen im Winkel von 60°. Sie fahren ${a} km und ${b} km. Wie weit sind sie auseinander? cos 60° = 0,5.`, rund(x), 'km', 'Zwei Seiten und der Winkel dazwischen: Kosinussatz.', `Hafen und Boote bilden ein Dreieck. Wie bei Pythagoras: ${a * a} + ${b * b} = ${q}. Bei 60° ziehst du 2 · ${a} · ${b} · 0,5 = ${a * b} ab. Es bleibt ${rund(x * x)}. Die Wurzel: ${rund(x)} km.`, pic, { fallen: f.map(([v, ...t]) => [rund(v, 1), ...t]), schritte: [[`Wie viel ist ${a}² + ${b}²?`, q], [`Wie viel ist 2 · ${a} · ${b} · 0,5?`, a * b], ['Ziehe ab und ziehe die Wurzel. Was kommt heraus?', rund(x)]] })
          : rzahl(`Zwei Bojen sind ${a} m und ${b} m von dir weg, dazwischen ${g}°. Wie weit sind sie auseinander?`, x, 0, 'm', 'Zwei Seiten und der Winkel dazwischen: Kosinussatz.', `Du und die Bojen bilden ein Dreieck. a² + b² = ${tsd(q)}. Davon 2 · a · b · cos γ abziehen, dann die Wurzel: Wurzel aus (${tsd(q)} − ${tsd(2 * a * b)} · cos ${g}°) ≈ ${de(x, 0)} m.`, pic, { fallen: f, schritte: [[`Wie viel ist ${a}² + ${b}²?`, q], [`Wie viel ist 2 · ${a} · ${b}?`, 2 * a * b], 'Ziehe 2 · a · b · cos γ ab und ziehe die Wurzel. Was kommt gerundet heraus?'] });
      }
    ]
  });

  // ---------- Zylinder, Kegel, Kugel ----------
  const DM = 'Du hast mit dem Durchmesser gerechnet. In die Formel gehört der Radius, also die Hälfte.', OPI = 'Da fehlt noch das Pi.', Z3 = 'So viel passt in den Zylinder. Ein Kegel ist ein Drittel davon.';
  Fertig('koerper2.zylinder', {
    merk: 'Fläche vom Kreis unten mal Höhe. Wie ein Stapel Münzen.',
    clip: [
      ['Breite Dose oder hohe Dose: Wo passt mehr rein?', koerper('zylinder')],
      ['Unten ist ein Kreis. Seine Fläche ist Pi mal r hoch 2.', big('A = π · r²')],
      ['Diese Fläche stapelst du bis oben. Also mal Höhe.', big(['V = π · r²', '[· h]'])],
      ['A ist doppelt so breit, B doppelt so hoch. Wer gewinnt?', tab(['Dose', 'Radius', 'Höhe'], ['A', '4 cm', '5 cm'], ['B', '2 cm', '10 cm']), { frage: ['Dose A', 'Dose B'], ok: 0 }],
      ['A! 4 mal 4 mal 5 ist 80. Bei B sind es 2 mal 2 mal 10, also 40.', tab(['Dose', 'Volumen'], ['A', '80 · π cm³'], ['B', '40 · π cm³'])],
      ['Der Radius zählt zweimal, die Höhe nur einmal.', big('V = π · [r · r] · h')]
    ],
    zeig: [
      ['Ein Zylinder hat 3 cm Radius und ist 10 cm hoch. Wie groß ist sein Volumen?', koerper('zylinder')],
      ['Zuerst der Kreis unten: r² ist 3 · 3 = 9.', big('π · 9')],
      ['Jetzt mal die Höhe: 9 · 10 = 90.', big('V = 90 · π')],
      ['Mit dem Taschenrechner sind das ungefähr 282,7 cm³.', big('V ≈ 282,7 cm³')]
    ],
    anders: [
      ['Stell den Zylinder in eine passende Schachtel: 6 cm breit, 6 cm tief, 10 cm hoch.', { k: 'solid', s: 'quader', a: 6, b: 10, c: 6 }],
      ['In die Schachtel passen 6 · 6 · 10 = 360 cm³.', big('360 cm³')],
      ['In den Ecken bleibt Luft. Der Kreis füllt gut drei Viertel vom Quadrat.', { k: 'torte', list: [['Zylinder', 78.5, 'blau'], ['Luft', 21.5, 'gelb']] }],
      ['Drei Viertel von 360 sind 270. Genau gerechnet: π · 3² · 10 ≈ 282,7.', big(['Schätzung: 270', 'genau: 282,7'])]
    ],
    gen: [
      (s, r) => {
        if (s === 1) { const R = z(r, 2, 6), h = z(r, 2, 10), x = R * R * h; return zahl(`Ein Zylinder hat ${R} cm Radius und ${h} cm Höhe. Wie groß ist sein Volumen? Schreibe die Zahl vor π.`, x, '· π cm³', `Kreisfläche unten: π · ${R}². Dann mal die Höhe.`, `Der Kreis unten ist π · ${R}² = ${R * R} · π groß. Diese Fläche stapelst du ${h} cm hoch: ${R * R} · ${h} = ${x}. Also ${x} · π cm³.`, koerper('zylinder'), { fallen: [[2 * R * h, 'vorrang', `${R}² heißt ${R} · ${R}, nicht 2 · ${R}.`], [R * h, 'formel', 'Der Radius kommt zweimal vor: r · r · h.'], [R * R, 'schritt', 'Das ist der Kreis unten. Jetzt fehlt noch die Höhe.'], [R * h * h, 'formel', 'Hoch 2 gehört zum Radius, nicht zur Höhe.']], schritte: [[`Wie viel ist ${R}²?`, R * R], ['Und das mal die Höhe?', x]] }); }
        const D = s === 3, R = D ? z(r, 5, 25) / 2 : z(r, 2, 9), h = z(r, 4, 20), x = PI * R * R * h, d = 0;
        return rzahl(`Ein Zylinder hat ${D ? `${de(2 * R)} cm Durchmesser` : `${R} cm Radius`} und ${h} cm Höhe. Wie groß ist das Volumen?`, x, d, 'cm³', D ? 'In die Formel gehört der Radius. Halbiere zuerst den Durchmesser.' : 'Kreisfläche mal Höhe: π · r² · h', `${D ? `Die Formel braucht den Radius, also den halben Durchmesser: ${de(R)} cm. ` : ''}Kreisfläche unten mal Höhe, wie ein Stapel Münzen: π · ${de(R)}² · ${h} ≈ ${tsd(rund(x, 0))} cm³.`, koerper('zylinder'), { fallen: [...(D ? [[4 * x, 'begriff', DM]] : []), [2 * PI * R * h, 'formel', 'Das ist der Mantel, also die Fläche außen. Für das Volumen brauchst du π · r² · h.'], [R * R * h, 'schritt', OPI], [PI * R * h, 'formel', 'Der Radius kommt zweimal vor: r · r · h.']], schritte: [...(D ? [['Wie groß ist der Radius (in cm)?', R]] : []), [`Wie viel ist ${de(R)}²?`, R * R], `Tippe ein: π · ${de(R * R, 4)} · ${h}. Was kommt gerundet heraus?`] });
      },
      (s, r) => {
        if (s === 1) { const G = z(r, 5, 20), h = z(r, 3, 9), V = G * h; return zahl(`In einen Zylinder passen ${V} cm³. Der Kreis unten ist ${G} cm² groß. Wie hoch ist der Zylinder?`, h, 'cm', 'Kreisfläche mal Höhe ergibt das Volumen. Rechne rückwärts.', `Kreisfläche mal Höhe ist das Volumen: ${G} · Höhe = ${V}. Rückwärts teilst du: ${V} : ${G} = ${h}. Der Zylinder ist ${h} cm hoch.`, koerper('zylinder', 'green'), { fallen: [[V * G, 'operation', 'Das Volumen kennst du schon. Rechne rückwärts und teile.'], [V - G, 'operation', 'Das Volumen entsteht durch Malnehmen. Rückwärts heißt teilen.'], [rund(3 * V / G), 'regel', 'Durch 3 gilt nur bei spitzen Körpern. Ein Zylinder ist oben nicht spitz.']], schritte: [['Wie groß ist das Volumen (in cm³)?', V], [`Welche Zahl mal ${G} ergibt ${V}?`, h]] }); }
        if (s === 2) { const R = aus(r, [2.5, 3, 3.5, 4]), h = z(r, 8, 14), x = PI * R * R * h; return rzahl(`Ein Glas ist innen ${h} cm hoch, der Radius ist ${de(R)} cm. Wie viel ml passen hinein?`, x, 0, 'ml', '1 cm³ ist genau 1 ml. Rechne das Volumen aus.', `Das Glas ist ein Zylinder: Kreisfläche unten mal Höhe. π · ${de(R)}² · ${h} ≈ ${de(x, 0)} cm³. 1 cm³ ist 1 ml. Es passen ${de(x, 0)} ml hinein.`, koerper('zylinder', 'green'), { fallen: [[2 * PI * R * h, 'formel', 'Das ist die Fläche vom Mantel. Für den Inhalt brauchst du π · r² · h.'], [x / 1000, 'einheit', 'Das wären Liter. Gefragt sind Milliliter, und 1 cm³ ist 1 ml.'], [PI * R * h, 'formel', 'Der Radius kommt zweimal vor: r · r · h.']], schritte: [[`Wie viel ist ${de(R)}²?`, R * R], `Tippe ein: π · ${de(R * R, 4)} · ${h}. Was kommt gerundet heraus?`] }); }
        const R = z(r, 4, 10) * 5, h = z(r, 6, 12) * 10, x = PI * R * R * h / 1000;
        return rzahl(`Eine Regentonne ist ${h} cm hoch und hat ${2 * R} cm Durchmesser. Wie viele Liter passen hinein?`, x, 0, 'l', '1 Liter sind 1000 cm³. Halbiere zuerst den Durchmesser.', `Der Radius ist der halbe Durchmesser: ${R} cm. Kreisfläche mal Höhe: π · ${R}² · ${h} ≈ ${tsd(rund(x * 1000, 0))} cm³. 1000 cm³ sind 1 Liter, also ungefähr ${de(x, 0)} l.`, koerper('zylinder', 'green'), { fallen: [[4 * x, 'begriff', DM], [x * 1000, 'einheit', 'Das sind cm³. Teile für Liter noch durch 1000.'], [x * 10, 'stelle', '1 Liter sind 1000 cm³, nicht 100.'], [x / PI, 'schritt', OPI]], schritte: [['Wie groß ist der Radius (in cm)?', R], [`Wie viel ist ${R}² · ${h}?`, R * R * h], 'Nimm das mal π und teile durch 1000. Wie viel Liter sind es gerundet?'] });
      }
    ]
  });

  Fertig('koerper2.mantel', {
    merk: 'Etikett abrollen: Umfang mal Höhe. Dazu kommen zwei Kreise.',
    clip: [
      ['Wie groß ist das Etikett rund um eine Dose?', koerper('zylinder', 'gelb')],
      ['Schneide das Etikett auf und roll es ab. Es ist ein Rechteck.', { k: 'rects', plain: true, list: [{ w: 9, h: 4, lw: '', lh: '' }] }],
      ['Eine Seite ist die Höhe der Dose. Und die andere?', { k: 'rects', plain: true, list: [{ w: 9, h: 4, lw: '?', lh: 'h' }] }, { frage: ['der Durchmesser', 'der Umfang'], ok: 1 }],
      ['Der Umfang! Das Etikett geht einmal rundherum.', { k: 'rects', plain: true, list: [{ w: 9, h: 4, lw: '2 · π · r', lh: 'h' }] }],
      ['Diese Fläche heißt Mantel: Umfang mal Höhe, also 2 mal Pi mal r mal h.', big('M = 2 · π · r · h')],
      ['Radius 2, Höhe 5: 2 mal 2 mal 5 ist 20. Der Mantel hat 20 Pi.', big(['M = 2 · π · 2 · 5', '= [20] · π'])],
      ['Mit Deckel und Boden, zwei Kreisen, ist es die ganze Oberfläche.', big(['O = Mantel', '+ 2 · Kreis'])]
    ],
    zeig: [
      ['Eine Dose hat 3 cm Radius und ist 8 cm hoch. Wie groß ist ihre Oberfläche?', koerper('zylinder', 'gelb')],
      ['Der Mantel ist ein Rechteck: 2 · π · 3 breit und 8 hoch.', { k: 'rects', plain: true, list: [{ w: 9, h: 4, lw: '2 · π · 3', lh: '8' }] }],
      ['Das sind 48 · π, ungefähr 150,8 cm².', big('48 · π ≈ 150,8')],
      ['Deckel und Boden sind zwei Kreise: 2 · π · 9, ungefähr 56,5 cm².', big('18 · π ≈ 56,5')],
      ['Zusammen ungefähr 207,3 cm².', big('150,8 + 56,5 = 207,3')]
    ],
    anders: [
      ['Nimm ein Blatt Papier: 20 cm breit, 10 cm hoch. Es hat 200 cm².', { k: 'rects', plain: true, list: [{ w: 6, h: 3, lw: '20 cm', lh: '10 cm', mid: '200 cm²' }] }],
      ['Roll es zu einer Röhre. Kein Papier kommt dazu, keins geht weg.', koerper('zylinder')],
      ['Der Mantel hat also auch 200 cm². Aus den 20 cm ist der Umfang geworden.', big('Umfang · Höhe')]
    ],
    gen: [
      (s, r) => {
        if (s === 1) {
          if (r() < .5) { const u = z(r, 10, 40), h = z(r, 3, 12); return zahl(`Eine Dose hat ${u} cm Umfang und ist ${h} cm hoch. Wie groß ist das Etikett rundherum?`, u * h, 'cm²', 'Roll das Etikett ab. Welche Form entsteht?', `Abgerollt ist das Etikett ein Rechteck. Es ist so breit wie der Umfang und so hoch wie die Dose: ${u} cm · ${h} cm = ${u * h} cm².`, { k: 'rects', plain: true, list: [{ w: 9, h: 4, lw: `${u} cm`, lh: `${h} cm`, mid: '?' }] }, { fallen: [[2 * (u + h), 'begriff', 'Das ist der Rand vom Rechteck. Gesucht ist die Fläche.'], [u + h, 'operation', 'Eine Fläche entsteht durch Malnehmen.'], [u * h / 2, 'formel', 'Halbiert wird beim Dreieck. Das Etikett ist ein Rechteck.']] }); }
          const M = 10 * z(r, 6, 20), K = z(r, 8, 40), x = M + 2 * K; return zahl(`Der Mantel einer Dose ist ${M} cm² groß, der Boden ${K} cm². Wie groß ist die ganze Oberfläche mit Deckel?`, x, 'cm²', 'Welche Teile hat die Dose? Zähle sie auf.', `Die Dose hat drei Teile: Mantel, Boden und Deckel. Der Deckel ist so groß wie der Boden: ${M} + ${K} + ${K} = ${x} cm².`, koerper('zylinder', 'gelb'), { fallen: [[M + K, 'schritt', 'Ein Teil fehlt noch. Der Deckel ist so groß wie der Boden.'], [M, 'schritt', 'Das ist der Mantel. Deckel und Boden kommen noch dazu.'], [M * K, 'operation', 'Die Teile werden zusammengezählt.']], schritte: [['Wie groß sind Deckel und Boden zusammen?', 2 * K], ['Wie groß ist alles zusammen?', x]] });
        }
        if (s === 2) { const R = z(r, 2, 9), h = z(r, 3, 15), x = 2 * PI * R * h; return rzahl(`Ein Zylinder hat ${R} cm Radius und ${h} cm Höhe. Wie groß ist sein Mantel?`, x, 0, 'cm²', 'Umfang mal Höhe: 2 · π · r · h', `Abgerollt ist der Mantel ein Rechteck. Es ist so breit wie der Umfang 2 · π · ${R} und so hoch wie der Zylinder: 2 · π · ${R} · ${h} ≈ ${de(x, 0)} cm².`, koerper('zylinder', 'gelb'), { fallen: [[PI * R * R * h, 'formel', 'Das ist das Volumen. Gesucht ist die Fläche außen herum.'], [x / 2, 'formel', 'Der Umfang ist 2 · π · r. Die 2 fehlt noch.'], [2 * R * h, 'schritt', OPI], [x + 2 * PI * R * R, 'ablesen', 'Das ist die ganze Oberfläche. Gefragt ist der Mantel.']], schritte: [[`Wie viel ist 2 · ${R} · ${h}?`, 2 * R * h], 'Und das mal π? Runde.'] }); }
        const R = z(r, 4, 16) / 2, h = z(r, 5, 20), M = 2 * PI * R * h, x = M + 2 * PI * R * R; return rzahl(`Eine Dose hat ${de(2 * R)} cm Durchmesser und ist ${h} cm hoch. Oberfläche mit Deckel und Boden?`, x, 0, 'cm²', 'Drei Teile: ein Rechteck und zwei Kreise. Nimm den Radius.', `Der Radius ist der halbe Durchmesser: ${de(R)} cm. Mantel ist Umfang mal Höhe: 2 · π · ${de(R)} · ${h} ≈ ${de(M, 1)}. Deckel und Boden: 2 · π · ${de(R)}² ≈ ${de(x - M, 1)}. Zusammen ungefähr ${de(x, 0)} cm².`, koerper('zylinder', 'gelb'), { fallen: [[M, 'schritt', 'Das ist der Mantel. Deckel und Boden kommen noch dazu.'], [M + PI * R * R, 'schritt', 'Ein Kreis fehlt noch. Es gibt Deckel und Boden.'], [2 * M + 8 * PI * R * R, 'begriff', DM], [PI * R * R * h, 'formel', 'Das ist das Volumen. Gesucht sind alle Flächen außen.']], schritte: [['Wie groß ist der Radius (in cm)?', R], [`Mantel ohne π: Wie viel ist 2 · ${de(R)} · ${h}?`, 2 * R * h], [`Zwei Kreise ohne π: Wie viel ist 2 · ${de(R)}²?`, 2 * R * R], 'Zähle beides zusammen und nimm mal π. Was kommt gerundet heraus?'] });
      },
      (s, r) => {
        if (s < 3) { const R = z(r, 2, s === 1 ? 6 : 9), h = z(r, 3, s === 1 ? 9 : 15), M = 2 * R * h, x = s === 1 ? M : M + 2 * R * R; return zahl(`Ein Zylinder hat ${R} cm Radius und ${h} cm Höhe. Wie groß ist ${s === 1 ? 'sein Mantel' : 'seine ganze Oberfläche'}? Schreibe die Zahl vor π.`, x, '· π cm²', s === 1 ? 'Umfang mal Höhe: 2 · π · r · h' : 'Mantel: 2 · π · r · h. Dazu zwei Kreise mit π · r².', s === 1 ? `Abgerollt ist der Mantel ein Rechteck: Umfang 2 · π · ${R} mal Höhe ${h}. Ohne π gerechnet: 2 · ${R} · ${h} = ${x}. Also ${x} · π cm².` : `Mantel ist Umfang mal Höhe: 2 · ${R} · ${h} = ${M}. Deckel und Boden sind zwei Kreise: 2 · ${R}² = ${2 * R * R}. Überall gehört π dazu. Zusammen ${x} · π cm².`, koerper('zylinder', 'gelb'), { fallen: [...(s === 2 ? [[M, 'schritt', 'Das ist der Mantel. Deckel und Boden kommen noch dazu.'], [M + R * R, 'schritt', 'Ein Kreis fehlt noch. Es gibt Deckel und Boden.']] : []), [R * R * h, 'formel', 'Das ist das Volumen. Gesucht ist eine Fläche.'], [R * h, 'formel', 'Der Umfang ist 2 · π · r. Die 2 fehlt noch.'], ...(s === 1 ? [[2 * (R + h), 'operation', 'Umfang mal Höhe: Hier wird malgenommen.']] : [])], schritte: s === 1 ? [[`Wie viel ist 2 · ${R}?`, 2 * R], ['Und das mal die Höhe?', x]] : [[`Mantel ohne π: Wie viel ist 2 · ${R} · ${h}?`, M], [`Zwei Kreise ohne π: Wie viel ist 2 · ${R}²?`, 2 * R * R], ['Wie viel ist das zusammen?', x]] }); }
        const D = z(r, 10, 15) / 10, h = z(r, 24, 36) / 10, x = PI * D * h; return rzahl(`Eine Litfaßsäule hat ${de(D)} m Durchmesser und ist ${de(h)} m hoch. Fläche für Plakate?`, x, 1, 'm²', 'Plakate kleben rundherum. Deckel und Boden zählen nicht.', `Plakate kleben nur auf dem Mantel. Abgerollt ist er ein Rechteck: Umfang mal Höhe. Der Umfang ist π mal Durchmesser: π · ${de(D)} · ${de(h)} ≈ ${de(x, 1)} m².`, koerper('zylinder', 'pink'), { fallen: [[2 * x, 'begriff', 'Umfang ist π mal Durchmesser oder 2 · π mal Radius. Bei dir ist die 2 zu viel.'], [x + PI * D * D / 2, 'ablesen', 'Oben und unten klebt kein Plakat. Gefragt ist der Mantel.'], [PI * D * D / 4 * h, 'formel', 'Das ist das Volumen. Gesucht ist die Fläche rundherum.']], schritte: [[`Wie viel ist ${de(D)} · ${de(h)}?`, rund(D * h)], 'Und das mal π? Runde.'] });
      }
    ]
  });

  Fertig('koerper2.pyramide', {
    merk: 'Denk dir den Quader drum herum und teile durch 3.',
    clip: [
      ['Oben spitz kostet Platz. Aber wie viel?', koerper('pyramide', 'gelb')],
      ['Links ein Quader, rechts eine Pyramide. Gleicher Boden, gleiche Höhe.', { k: 'solid', list: [{ s: 'quader', a: 3, b: 3, c: 3 }, { s: 'pyramide', c: 'gelb' }] }],
      ['Füll die Pyramide mit Sand und kipp ihn in den Quader. Wie oft passt das?', { k: 'solid', list: [{ s: 'pyramide', c: 'gelb', cap: 'Sand' }, { s: 'quader', a: 3, b: 3, c: 3, cap: '?-mal' }] }, { frage: ['2-mal', '3-mal'], ok: 1 }],
      ['Genau 3-mal! Die Pyramide hat ein Drittel vom Quader.', { k: 'bars', rows: [[1, 3]] }],
      ['Boden 6 mal 6, Höhe 10: Der Quader hat 360.', big('6 · 6 · 10 = 360')],
      ['Geteilt durch 3. Die Pyramide hat 120!', big('360 : 3 = [120]')],
      ['Der Boden heißt Grundfläche G. Also: G mal Höhe, dann durch 3.', big('V = {1/3} · G · h')]
    ],
    zeig: [
      ['Der Boden ist ein Quadrat mit 5 cm Seite. Die Pyramide ist 12 cm hoch.', koerper('pyramide', 'gelb')],
      ['Zuerst der Boden: 5 · 5 = 25 cm².', big('G = 25 cm²')],
      ['Der Quader drum herum hätte 25 · 12 = 300 cm³.', { k: 'solid', s: 'quader', a: 5, b: 12, c: 5 }],
      ['Die Pyramide ist ein Drittel davon: 100 cm³.', big('300 : 3 = 100')]
    ],
    anders: [
      ['Nimm einen Würfel mit 6 cm Kante. Er hat 6 · 6 · 6 = 216 cm³.', { k: 'solid', s: 'quader', a: 6, b: 6, c: 6 }],
      ['Verbinde alle Ecken mit der Mitte. So entstehen 6 gleiche Pyramiden.', big('6 Pyramiden')],
      ['Jede hat 216 : 6 = 36 cm³. Sie ist 3 cm hoch, denn die Spitze liegt in der Mitte.', koerper('pyramide', 'gelb')],
      ['Probe: Boden 36 mal Höhe 3 ist 108. Durch 3 sind es wieder 36.', big('36 · 3 : 3 = 36')]
    ],
    gen: [
      (s, r) => {
        const D3 = 'So groß wäre der Quader. Eine Pyramide ist ein Drittel davon.', H2 = 'Durch 2 teilst du beim Dreieck. Bei der Pyramide ist es ein Drittel.';
        if (s === 1) { const G = 3 * z(r, 3, 15), h = z(r, 2, 10), x = G * h / 3; return zahl(`Eine Pyramide hat ${G} cm² Grundfläche und ist ${h} cm hoch. Wie groß ist ihr Volumen?`, x, 'cm³', 'Rechne Grundfläche mal Höhe. Was fehlt noch bei einem spitzen Körper?', `Der Quader drum herum hätte ${G} · ${h} = ${G * h} cm³. Die Pyramide ist oben spitz. Sie füllt genau ein Drittel davon: ${G * h} : 3 = ${x} cm³.`, koerper('pyramide', 'gelb'), { fallen: [[G * h, 'schritt', D3], [G * h / 2, 'formel', H2], [G + h, 'operation', 'Volumen heißt malnehmen, nicht zusammenzählen.']], schritte: [[`Wie viel ist ${G} · ${h}?`, G * h], ['Und ein Drittel davon?', x]] }); }
        if (s === 2) { let a = z(r, 3, 12), h = z(r, 4, 15); if (a * a * h % 3) h = 3 * z(r, 2, 5); const Q = a * a * h, x = Q / 3; return zahl(`Der Boden einer Pyramide ist ein Quadrat mit ${a} cm Seite. Sie ist ${h} cm hoch. Wie groß ist ihr Volumen?`, x, 'cm³', 'Wie groß ist das Quadrat unten?', `Der Boden ist ${a} · ${a} = ${a * a} cm². Der Quader drum herum hätte ${a * a} · ${h} = ${Q} cm³. Die Pyramide ist ein Drittel davon: ${Q} : 3 = ${x} cm³.`, koerper('pyramide', 'gelb'), { fallen: [[Q, 'schritt', D3], [Q / 2, 'formel', H2], [rund(a * h / 3, 1), 'schritt', `Der Boden ist ein Quadrat: ${a} · ${a}.`], [rund(4 * a * h / 3, 1), 'begriff', 'Du hast den Umfang vom Boden genommen. Gebraucht wird die Fläche.']], schritte: [['Wie groß ist die Grundfläche (in cm²)?', a * a], ['Wie viel ist das mal die Höhe?', Q], ['Und ein Drittel davon?', x]] }); }
        const a = z(r, 4, 12), b = a + z(r, 1, 6), h = 3 * z(r, 2, 6), V = a * b * h / 3; return zahl(`Eine Pyramide hat ${V} cm³ Volumen. Ihr Boden ist ein Rechteck, ${a} cm mal ${b} cm. Wie hoch ist sie?`, h, 'cm', 'Rechne rückwärts: Wie groß wäre der Quader drum herum?', `Rückwärts: Der Quader drum herum hat dreimal so viel, 3 · ${V} = ${3 * V} cm³. Sein Boden ist ${a} · ${b} = ${a * b} cm². Volumen durch Boden ist die Höhe: ${3 * V} : ${a * b} = ${h} cm.`, koerper('pyramide', 'gelb'), { fallen: [[h / 3, 'schritt', 'So hoch wäre ein Quader. Die Pyramide muss dafür höher sein.'], [h / 9, 'operation', 'Rückwärts wird aus durch 3 ein mal 3.'], [rund(V / (a + b), 1), 'begriff', 'Teile durch die Grundfläche. Das ist Länge mal Breite.']], schritte: [['Wie groß ist der Boden (in cm²)?', a * b], [`Wie viel ist 3 · ${V}?`, 3 * V], [`Wie viel ist ${3 * V} : ${a * b}?`, h]] });
      },
      (s, r) => {
        if (s === 1) { const x = z(r, 4, 40), q = r() < .5; return zahl(q ? `Ein Quader hat ${3 * x} cm³. Eine Pyramide hat den gleichen Boden und die gleiche Höhe. Wie groß ist ihr Volumen?` : `Eine Pyramide hat ${x} cm³. Ein Quader hat den gleichen Boden und die gleiche Höhe. Wie groß ist sein Volumen?`, q ? x : 3 * x, 'cm³', 'Wie viele Pyramiden füllen den Quader?', q ? `Drei Pyramiden voll Sand füllen den Quader. Die Pyramide hat also ein Drittel davon: ${3 * x} : 3 = ${x} cm³.` : `Drei Pyramiden voll Sand füllen den Quader. Der Quader hat also dreimal so viel: 3 · ${x} = ${3 * x} cm³.`, { k: 'solid', list: [{ s: 'quader', a: 3, b: 3, c: 3 }, { s: 'pyramide', c: 'gelb' }] }, { fallen: q ? [[9 * x, 'operation', 'Die Pyramide ist kleiner als der Quader.'], [1.5 * x, 'formel', 'Es ist nicht die Hälfte. Wie oft passt die Pyramide hinein?'], [3 * x, 'begriff', 'Oben spitz heißt: Es passt weniger hinein.']] : [[rund(x / 3, 1), 'operation', 'Der Quader ist größer als die Pyramide.'], [2 * x, 'formel', 'Zwei Pyramiden reichen noch nicht.'], [x, 'begriff', 'Der Quader ist oben nicht spitz. Es passt mehr hinein.']] }); }
        if (s === 2) { const a = z(r, 2, 4), h = z(r, 18, 30) / 10, x = a * a * h / 3; return rzahl(`Ein Zelt ist eine Pyramide. Der Boden ist ${a} m mal ${a} m, die Höhe ${de(h)} m. Rauminhalt?`, x, 1, 'm³', 'Boden mal Höhe, dann ein Drittel.', `Der Quader um das Zelt hätte ${a} · ${a} · ${de(h)} = ${de(a * a * h)} m³. Das Zelt ist oben spitz. Es hat ein Drittel davon: ${de(a * a * h)} : 3 ${gl(x, 1)} m³.`, koerper('pyramide', 'green'), { tr: '', fallen: [[3 * x, 'schritt', 'So viel hätte ein Quader. Das Zelt ist oben spitz.'], [1.5 * x, 'formel', 'Bei der Pyramide ist es ein Drittel, nicht die Hälfte.'], [a * h / 3, 'schritt', 'Der Boden ist Länge mal Breite.']], schritte: [['Wie groß ist der Boden (in m²)?', a * a], ['Wie viel ist das mal die Höhe?', rund(a * a * h)], 'Und ein Drittel davon? Runde.'] }); }
        const [n, a, h] = aus(r, [['Die Cheops-Pyramide', 230, 139], ['Die Chephren-Pyramide', 215, 136], ['Die Glaspyramide am Louvre', 35, 22], ['Die Mykerinos-Pyramide', 105, 65], ['Die Rote Pyramide', 220, 105]]), x = a * a * h / 3;
        return rzahl(`${n} ist etwa ${h} m hoch, der Boden etwa ${a} m mal ${a} m. Rauminhalt?`, x, 0, 'm³', 'Boden mal Höhe, dann ein Drittel.', `Boden: ${a} · ${a} = ${tsd(a * a)} m². Mal ${h} gibt den Quader drum herum. Die Pyramide ist ein Drittel davon: ungefähr ${tsd(rund(x, 0))} m³.`, koerper('pyramide', 'gelb'), { fallen: [[3 * x, 'schritt', 'So groß wäre ein Quader. Eine Pyramide ist ein Drittel davon.'], [1.5 * x, 'formel', 'Bei der Pyramide ist es ein Drittel, nicht die Hälfte.'], [a * h / 3, 'schritt', 'Der Boden ist ein Quadrat. Nimm die Seite mal sich selbst.']], schritte: [['Wie groß ist der Boden (in m²)?', a * a], ['Wie viel ist das mal die Höhe?', a * a * h], 'Und ein Drittel davon? Runde.'] });
      }
    ]
  });

  Fertig('koerper2.kegel', {
    merk: 'Rechne erst den Zylinder aus, dann teile durch 3.',
    clip: [
      ['Eistüte oder Eisbecher: Wo ist mehr drin?', { k: 'solid', list: [{ s: 'kegel', c: 'gelb' }, { s: 'zylinder' }] }],
      ['Die Tüte ist ein Kegel, der Becher ein Zylinder. Gleich breit, gleich hoch.', dial('fuell', 0)],
      ['Du schüttest eine volle Tüte in den Becher. Wie voll wird er?', koerper('zylinder'), { frage: ['halb voll', 'ein Drittel voll'], ok: 1 }],
      ['Ein Drittel! Erst nach drei Tüten ist er voll.', dial('fuell', 0, {}, 3)],
      ['Also: Zylinder ausrechnen, durch 3 teilen.', big('V = {1/3} · π · r² · h')],
      ['Radius 3, Höhe 4: 36 Pi durch 3 sind 12 Pi.', big(['π · 3 · 3 · 4 = 36 · π', '36 · π : 3 = 12 · π'])]
    ],
    zeig: [
      ['Ein Kegel hat 4 cm Radius und ist 9 cm hoch. Wie groß ist sein Volumen?', koerper('kegel', 'pink')],
      ['Zuerst der Zylinder: 4² · 9 = 16 · 9 = 144, also 144 · π.', koerper('zylinder')],
      ['Der Kegel ist ein Drittel davon: 48 · π.', big('144 · π : 3 = 48 · π')],
      ['Das sind ungefähr 150,8 cm³.', big('V ≈ 150,8 cm³')]
    ],
    anders: [
      ['Eine Pyramide mit 4 Ecken am Boden hat ein Drittel von Boden mal Höhe.', koerper('pyramide', 'gelb')],
      ['Gib dem Boden mehr und mehr Ecken. Er wird immer runder.', dial('ngon', 4, {}, 60)],
      ['Am Ende ist der Boden ein Kreis und aus der Pyramide ein Kegel. Das Drittel bleibt.', koerper('kegel', 'gelb')]
    ],
    gen: [
      (s, r) => {
        if (s === 1) { let R = z(r, 2, 6), h = z(r, 2, 9); if (R * R * h % 3) h = 3 * z(r, 1, 4); const Q = R * R * h, x = Q / 3; return zahl(`Ein Kegel hat ${R} cm Radius und ${h} cm Höhe. Wie groß ist sein Volumen? Schreibe die Zahl vor π.`, x, '· π cm³', 'Rechne zuerst den Zylinder aus: r² · h.', `Der Zylinder drum herum hat ${R}² · ${h} = ${Q}, also ${Q} · π. Drei Kegel füllen ihn. Ein Kegel ist ein Drittel: ${Q} : 3 = ${x}. Also ${x} · π cm³.`, koerper('kegel', 'pink'), { fallen: [[Q, 'schritt', Z3], [Q / 2, 'formel', 'Es ist nicht die Hälfte. Drei Kegel füllen den Zylinder.'], [rund(2 * R * h / 3, 1), 'vorrang', `${R}² heißt ${R} · ${R}, nicht 2 · ${R}.`]], schritte: [[`Wie viel ist ${R}² · ${h}?`, Q], ['Und ein Drittel davon?', x]] }); }
        const D = s === 3, R = D ? z(r, 5, 21) / 2 : z(r, 2, 9), h = z(r, 4, 20), x = PI * R * R * h / 3, d = s === 2 ? 1 : 0;
        return rzahl(`Ein Kegel hat ${D ? `${de(2 * R)} cm Durchmesser` : `${R} cm Radius`} und ${h} cm Höhe. Volumen?`, x, d, 'cm³', D ? 'Halbiere zuerst den Durchmesser.' : 'Ein Drittel von π · r² · h', `${D ? `Der Radius ist der halbe Durchmesser: ${de(R)} cm. ` : ''}Der Zylinder drum herum hat π · ${de(R)}² · ${h}. Der Kegel ist ein Drittel davon: π · ${de(R)}² · ${h} : 3 ≈ ${de(x, d)} cm³.`, koerper('kegel', 'pink'), { fallen: [[3 * x, 'schritt', Z3], ...(D ? [[4 * x, 'begriff', DM]] : []), [1.5 * x, 'formel', 'Es ist nicht die Hälfte. Drei Kegel füllen den Zylinder.'], [x / PI, 'schritt', OPI]], schritte: [...(D ? [['Wie groß ist der Radius (in cm)?', R]] : []), [`Wie viel ist ${de(R)}² · ${h}?`, R * R * h], 'Nimm das mal π und teile durch 3. Was kommt gerundet heraus?'] });
      },
      (s, r) => {
        if (s === 1) { const x = z(r, 5, 60), q = r() < .5; return zahl(q ? `In einen Zylinder passen ${3 * x} ml. Wie viel passt in einen Kegel mit gleichem Radius und gleicher Höhe?` : `In einen Kegel passen ${x} ml. Wie viel passt in einen Zylinder mit gleichem Radius und gleicher Höhe?`, q ? x : 3 * x, 'ml', 'Wie oft kannst du den Kegel in den Zylinder umfüllen?', q ? `Drei volle Kegel füllen den Zylinder. In einen Kegel passt also ein Drittel: ${3 * x} : 3 = ${x} ml.` : `Drei volle Kegel füllen den Zylinder. In ihn passt also dreimal so viel: 3 · ${x} = ${3 * x} ml.`, dial('fuell', 0), { fallen: q ? [[9 * x, 'operation', 'In den Kegel passt weniger als in den Zylinder.'], [1.5 * x, 'formel', 'Es ist nicht die Hälfte. Schiebe den Regler und zähle.']] : [[rund(x / 3, 1), 'operation', 'In den Zylinder passt mehr als in den Kegel.'], [2 * x, 'formel', 'Zwei Füllungen reichen noch nicht. Schiebe den Regler und zähle.']] }); }
        if (s === 2) { const R = aus(r, [2, 2.5, 3]), h = z(r, 9, 14), x = PI * R * R * h / 3; return rzahl(`Eine Eistüte ist innen ${h} cm tief und hat oben ${de(R)} cm Radius. Wie viel ml passen hinein?`, x, 0, 'ml', '1 cm³ ist genau 1 ml. Eine Eistüte ist ein Kegel.', `Die Tüte ist ein Kegel, also ein Drittel vom Zylinder: π · ${de(R)}² · ${h} : 3 ≈ ${de(x, 0)} cm³. 1 cm³ ist 1 ml. Es passen ${de(x, 0)} ml hinein.`, koerper('kegel', 'gelb'), { fallen: [[3 * x, 'schritt', Z3], [1.5 * x, 'formel', 'Es ist nicht die Hälfte. Drei Kegel füllen den Zylinder.'], [x / PI, 'schritt', OPI]], schritte: [[`Wie viel ist ${de(R)}² · ${h}?`, rund(R * R * h)], 'Nimm das mal π und teile durch 3. Was kommt gerundet heraus?'] }); }
        const D = z(r, 4, 14), R = D / 2, h = z(r, 4 * R, 6 * R) / 10, x = PI * R * R * h / 3; return rzahl(`Ein Sandhaufen ist ein Kegel: ${de(h)} m hoch, ${D} m Durchmesser. Wie viel Sand?`, x, 1, 'm³', 'Halbiere zuerst den Durchmesser.', `Der Radius ist der halbe Durchmesser: ${de(R)} m. Der Kegel ist ein Drittel vom Zylinder: π · ${de(R)}² · ${de(h)} : 3 ≈ ${de(x, 1)} m³.`, koerper('kegel', 'gelb'), { fallen: [[4 * x, 'begriff', DM], [3 * x, 'schritt', Z3], [x / PI, 'schritt', OPI]], schritte: [['Wie groß ist der Radius (in m)?', R], [`Wie viel ist ${de(R)}² · ${de(h)}?`, rund(R * R * h)], 'Nimm das mal π und teile durch 3. Was kommt gerundet heraus?'] });
      }
    ]
  });

  const schnitt = (h, r, s) => ({ k: 'dreieck', pts: passt([[0, h], [r, 0], [0, 0]]), r: 'C', s });
  const NETZ = { k: 'figur', nogrid: true, poly: [[[[5, 5], [11, 5], [11, 11], [5, 11]]], [[[5, 5], [11, 5], [8, 0]], 'blau'], [[[11, 5], [11, 11], [16, 8]], 'blau'], [[[5, 11], [11, 11], [8, 16]], 'blau'], [[[5, 5], [5, 11], [0, 8]], 'blau']], lab: [[8, 8, 'Boden']] };
  Fertig('koerper2.kegelmantel', {
    merk: 'Erst die schräge Länge mit Pythagoras, dann alle Flächen zusammenzählen.',
    clip: [
      ['Ein Zelt wie eine Pyramide: Wie viel Stoff brauchst du?', koerper('pyramide', 'gelb')],
      ['Aufgeklappt: vier Dreiecke. Mit Boden noch ein Quadrat.', NETZ],
      ['Der Boden ist 6 m mal 6 m, das Zelt innen 4 m hoch. Wie hoch ist ein Seitendreieck?', schnitt(4, 3, { b: '4 m', c: '?' }), { frage: ['auch 4 m', 'mehr als 4 m'], ok: 1 }],
      ['Mehr! Es liegt schräg. Mitte bis Rand 3, hoch 4: Pythagoras ergibt 5.', schnitt(4, 3, { b: '4 m', a: '3 m', c: '5 m' })],
      ['Ein Dreieck: 6 mal 5 durch 2 ist 15. Vier davon: 60.', big(['6 · 5 : 2 = 15', '4 · 15 = [60]'])],
      ['Mit dem Boden, 6 mal 6, sind es 96.', big(['60 + 36 = [96]', '96 m² Stoff'])],
      ['Beim Kegel genauso: erst die Schräge s, dann der Mantel Pi mal r mal s.', big(['Kegel:', 'M = π · r · s'])]
    ],
    zeig: [
      ['Ein Kegel hat 6 cm Radius und ist 8 cm hoch. Wie groß ist seine Oberfläche mit Boden?', koerper('kegel', 'pink')],
      ['Zuerst die schräge Länge s. Radius und Höhe bilden einen rechten Winkel: 6² + 8² = 100, also s = 10.', schnitt(8, 6, { b: '8', a: '6', c: 's = 10' })],
      ['Der Mantel ist π · r · s. Das sind π · 6 · 10 = 60 · π.', big(['M = π · 6 · 10', '= 60 · π'])],
      ['Der Boden ist ein Kreis: π · 6² = 36 · π.', big(['π · 6² = 36 · π'])],
      ['Zusammen sind es 96 · π. Das sind ungefähr 301,6 cm².', big(['60 · π + 36 · π', '= 96 · π ≈ 301,6'])]
    ],
    anders: [
      ['Warum π · r · s? Schneide einen Kegel mit r = 3 und s = 5 auf. Der Mantel ist ein Kreisausschnitt.', dial('bogen', 216, { step: 1 })],
      ['Der Kreis dazu hat den Radius 5. Sein ganzer Rand wäre 2 · π · 5 = 10 · π lang.', big('2 · π · 5 = 10 · π')],
      ['Der Bogen ist aber so lang wie der Rand vom Kegelboden: 2 · π · 3 = 6 · π. Das sind {3/5} vom Kreis.', { k: 'bars', rows: [[3, 5]] }],
      ['Also ist der Mantel {3/5} der Kreisfläche: {3/5} · π · 25 = 15 · π. Das ist genau π · 3 · 5.', big(['{3/5} · 25 · π = 15 · π', 'π · 3 · 5 = 15 · π'])]
    ],
    gen: [
      (s, r) => {
        const pic = koerper('pyramide', 'gelb');
        if (s < 3) { const a = z(r, 2, 6) * (s === 1 ? 2 : 1) + (s === 2 ? 2 : 0), hs = z(r, Math.ceil(a / 2) + 1, a + 5), D = a * hs / 2, M = 4 * D, x = s === 1 ? M : M + a * a;
          return zahl(`Pyramide mit ${a} cm mal ${a} cm Boden. Jedes Seitendreieck ist ${hs} cm hoch. Wie groß ist ${s === 1 ? 'der Mantel ohne Boden' : 'die Oberfläche mit Boden'}?`, x, 'cm²', 'Wie viele Dreiecke hat der Mantel? Rechne zuerst eins aus.', `Der Mantel besteht aus vier gleichen Dreiecken. Eins ist Grundseite mal Höhe durch 2: ${a} · ${hs} : 2 = ${de(D)}. Vier davon: ${M} cm².${s === 2 ? ` Dazu der Boden, ${a} · ${a} = ${a * a}: zusammen ${x} cm².` : ''}`, pic, { fallen: [[D, 'schritt', 'Das ist ein Dreieck. Der Mantel hat vier.'], ...(s === 1 ? [[2 * M, 'formel', 'Beim Dreieck teilst du noch durch 2.'], [M + a * a, 'ablesen', 'Der Boden zählt hier nicht mit.']] : [[M, 'schritt', 'Das ist der Mantel. Der Boden kommt noch dazu.'], [2 * M + a * a, 'formel', 'Beim Dreieck teilst du noch durch 2.']]), [rund(a * a * hs / 3, 1), 'formel', 'Das sieht nach Volumen aus. Gesucht sind die Flächen außen.']], schritte: [['Wie groß ist ein Seitendreieck (in cm²)?', D], ['Wie groß sind alle vier?', M], ...(s === 2 ? [['Wie groß ist alles mit dem Boden?', x]] : [])] }); }
        const [m, h, hs] = aus(r, [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15], [8, 15, 17], [12, 9, 15]]), a = 2 * m, M = 2 * a * hs, x = M + a * a;
        return zahl(`Eine Pyramide ist ${h} cm hoch, ihr Boden ist ${a} cm mal ${a} cm. Wie groß ist die Oberfläche mit Boden?`, x, 'cm²', 'Du brauchst die Höhe der Seitendreiecke. Wo steckt ein rechter Winkel?', `Die Seitendreiecke liegen schräg und sind höher als ${h} cm. Pythagoras mit der halben Bodenseite ${m}: √(${m}² + ${h}²) = ${hs}. Vier Dreiecke: 4 · ${a} · ${hs} : 2 = ${M}. Mit Boden ${x} cm².`, pic, { fallen: [[2 * a * h + a * a, 'begriff', 'Du hast die Höhe innen genommen. Die Seitendreiecke liegen schräg und sind höher.'], [M, 'schritt', 'Das ist der Mantel. Der Boden kommt noch dazu.'], [2 * M + a * a, 'formel', 'Beim Dreieck teilst du noch durch 2.'], [a * a * h / 3, 'formel', 'Das ist das Volumen. Gesucht sind die Flächen außen.']], schritte: [['Von der Mitte des Bodens bis zum Rand: Wie viele cm sind das?', m], [`Pythagoras: Welche Länge gehört zu ${m}² + ${h}²?`, hs], ['Wie groß sind alle vier Dreiecke zusammen?', M], ['Und mit dem Boden?', x]] });
      },
      (s, r) => {
        const [R, h, l] = aus(r, [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]].slice(0, s === 1 ? 6 : 7)), pic = schnitt(h, R, { b: `${h} cm`, a: `${R} cm`, c: '?' });
        if (s === 1) return zahl(`Ein Kegel hat ${R} cm Radius und ist ${h} cm hoch. Wie lang ist die schräge Linie von der Spitze zum Rand?`, l, 'cm', 'Höhe und Radius bilden einen rechten Winkel.', `Radius, Höhe und die schräge Linie bilden ein rechtwinkliges Dreieck. Die schräge Linie ist die Hypotenuse: ${R}² + ${h}² = ${l * l}, und √${l * l} = ${l}. Sie ist ${l} cm lang.`, pic, { fallen: [[R + h, 'operation', 'Der schräge Weg ist kürzer als beide Seiten zusammen. Nimm Pythagoras.'], [l * l, 'schritt', 'Das ist das Quadrat der Länge. Ziehe noch die Wurzel.']], schritte: [[`Wie viel ist ${R}² + ${h}²?`, l * l], ['Welche Zahl ergibt mal sich selbst so viel?', l]] });
        if (s === 2) { const q = z(r, 5, 9), t = q + z(r, 10, 16), x = PI * q * t; return rzahl(`Ein Partyhut ist ein Kegel. Radius ${q} cm, schräge Länge ${t} cm. Wie viel Papier ist das?`, x, 0, 'cm²', 'Mantel vom Kegel: π · r · s. Einen Boden hat der Hut nicht.', `Der Hut hat keinen Boden, nur den Mantel. Aufgeschnitten ist er ein Kreisausschnitt mit der Fläche π · r · s: π · ${q} · ${t} ≈ ${de(x, 0)} cm².`, koerper('kegel', 'pink'), { fallen: [[x + PI * q * q, 'ablesen', 'Ein Hut ist unten offen. Der Kreis zählt nicht mit.'], [2 * x, 'formel', 'Beim Kegel ist der Mantel π · r · s, ohne die 2.'], [q * t, 'schritt', OPI]], schritte: [[`Wie viel ist ${q} · ${t}?`, q * t], 'Und das mal π? Runde.'] }); }
        const x = PI * R * l + PI * R * R; return rzahl(`Ein Kegel hat ${R} cm Radius und ${h} cm Höhe. Oberfläche mit Boden?`, x, 0, 'cm²', 'Zuerst die schräge Länge s mit Pythagoras.', `Der Mantel braucht die schräge Länge s. Pythagoras: √(${R}² + ${h}²) = ${l}. Mantel π · ${R} · ${l}, Boden π · ${R}². Zusammen ${R * l + R * R} · π ≈ ${de(x, 0)} cm².`, pic, { fallen: [[PI * R * h + PI * R * R, 'begriff', 'Du hast die Höhe innen genommen. Der Mantel braucht die schräge Länge.'], [PI * R * l, 'schritt', 'Das ist der Mantel. Der Boden kommt noch dazu.'], [PI * R * R * h / 3, 'formel', 'Das ist das Volumen. Gesucht sind die Flächen außen.']], schritte: [['Wie lang ist die schräge Länge s (in cm)?', l], [`Mantel ohne π: Wie viel ist ${R} · ${l}?`, R * l], [`Boden ohne π: Wie viel ist ${R}²?`, R * R], 'Zähle beides zusammen und nimm mal π. Runde.'] });
      }
    ]
  });

  Fertig('koerper2.kugel', {
    merk: 'Volumen: {4/3} · π · r³. Oberfläche: 4 · π · r². Rechne zuerst die Potenz von r aus.',
    clip: [
      ['Kugel doppelt so breit. Auch doppelt so viel Eis?', koerper('kugel', 'pink')],
      ['Für das Volumen gibt es eine Formel: vier Drittel mal Pi mal r hoch 3.', big('V = {4/3} · π · r³')],
      ['Radius 3: 3 mal 3 mal 3 ist 27. Vier Drittel davon sind 36.', big(['3³ = 27', '{4/3} · 27 = 36', 'V = 36 · π'])],
      ['Jetzt doppelt so breit, Radius 6. Wie groß ist r hoch 3 nun?', big(['r = 6', '6³ = ?']), { frage: ['54', '216'], ok: 1 }],
      ['216! Das ist 8-mal so viel wie 27, denn 2 mal 2 mal 2 ist 8.', { k: 'solid', s: 'quader', a: 2, b: 2, c: 2, grid: true }],
      ['Also 8-mal so viel Eis!', tab(['Radius', 'Volumen'], ['3', '36 · π'], ['6', '288 · π'])],
      ['Die Oberfläche hat r hoch 2. Sie wird 4-mal so groß.', big(['O = 4 · π · r²', '2 · 2 = [4]'])],
      ['Merke: Volumen hoch 3, Fläche hoch 2.', tab(['', 'Radius mal 2'], ['Fläche', 'mal 4'], ['Volumen', 'mal 8'])]
    ],
    zeig: [
      ['Eine Kugel hat 6 cm Radius. Wie groß ist ihr Volumen?', koerper('kugel')],
      ['Zuerst r³: 6 · 6 · 6 = 216.', big('6³ = 216')],
      ['Mal 4, durch 3: Das sind 288. Also 288 · π.', big('{4/3} · 216 = 288')],
      ['Das sind ungefähr 904,8 cm³.', big('V ≈ 904,8 cm³')],
      ['Die Oberfläche ist 4 · π · 6² = 144 · π, ungefähr 452,4 cm².', big('O ≈ 452,4 cm²')]
    ],
    anders: [
      ['Pack eine Kugel mit 3 cm Radius in eine genau passende Dose.', { k: 'solid', list: [{ s: 'kugel', c: 'pink' }, { s: 'zylinder' }] }],
      ['Die Dose ist 6 cm hoch. Ihr Volumen ist π · 9 · 6 = 54 · π.', big('54 · π')],
      ['Die Kugel füllt genau zwei Drittel davon. Das sind 36 · π.', { k: 'bars', rows: [[2, 3]] }],
      ['Die Formel sagt dasselbe: {4/3} · π · 27 = 36 · π.', big('{4/3} · π · 27 = 36 · π')]
    ],
    gen: [
      (s, r) => {
        const vol = r() < .5;
        if (s === 1) { const R = vol ? 3 * z(r, 1, 3) : z(r, 2, 10), x = vol ? 4 * R ** 3 / 3 : 4 * R * R; return zahl(`Eine Kugel hat ${R} cm Radius. Wie groß ist ${vol ? 'ihr Volumen' : 'ihre Oberfläche'}? Schreibe die Zahl vor π.`, x, vol ? '· π cm³' : '· π cm²', vol ? 'Volumen: {4/3} · π · r³' : 'Oberfläche: 4 · π · r²', vol ? `Zuerst die Potenz: ${R}³ = ${R} · ${R} · ${R} = ${R ** 3}. Die Formel nimmt davon vier Drittel: ${R ** 3} · 4 : 3 = ${x}. Also ${x} · π cm³.` : `Zuerst die Potenz: ${R}² = ${R * R}. Mit π ist das eine Kreisfläche. Die Oberfläche der Kugel ist 4-mal so groß: 4 · ${R * R} = ${x}. Also ${x} · π cm².`, koerper('kugel', vol ? 'blau' : 'gelb'), { fallen: vol ? [[4 * R * R, 'formel', 'Das ist die Oberfläche. Beim Volumen steht r³.'], [R ** 3, 'schritt', 'Das ist r³. Jetzt noch mal 4 und durch 3.'], [4 * R, 'vorrang', `${R}³ heißt ${R} · ${R} · ${R}, nicht 3 · ${R}.`], [4 * R ** 3, 'schritt', 'Jetzt noch durch 3 teilen.']] : [[rund(4 * R ** 3 / 3, 1), 'formel', 'Das ist das Volumen. Bei der Oberfläche steht r².'], [R * R, 'schritt', 'Das ist ein Kreis. Die Kugel hat 4 davon.'], [8 * R, 'vorrang', `${R}² heißt ${R} · ${R}, nicht 2 · ${R}.`], [16 * R * R, 'vorrang', 'Quadriere zuerst den Radius, dann nimm mal 4.']], schritte: vol ? [[`Wie viel ist ${R}³?`, R ** 3], ['Und das mal 4?', 4 * R ** 3], ['Und geteilt durch 3?', x]] : [[`Wie viel ist ${R}²?`, R * R], ['Und das mal 4?', x]] }); }
        const D = s === 3, [ding, dd] = aus(r, [['Ein Fußball', 22], ['Ein Handball', 18], ['Ein Tennisball', 6.6], ['Eine Billardkugel', 5.7], ['Ein Basketball', 24], ['Eine Bowlingkugel', 21.6]]), R3 = D ? dd / 2 : z(r, 2, 12), xx = vol ? 4 * PI * R3 ** 3 / 3 : 4 * PI * R3 * R3;
        return rzahl(D ? `${ding} hat ${de(dd)} cm Durchmesser. Wie groß ist ${vol ? 'das Volumen' : 'die Oberfläche'}?` : `Eine Kugel hat ${R3} cm Radius. Wie groß ist ${vol ? 'ihr Volumen' : 'ihre Oberfläche'}?`, xx, 0, vol ? 'cm³' : 'cm²', `${D ? 'Halbiere zuerst den Durchmesser. ' : ''}${vol ? 'Volumen: {4/3} · π · r³' : 'Oberfläche: 4 · π · r²'}`, `${D ? `Der Radius ist der halbe Durchmesser: ${de(R3)} cm. ` : ''}${vol ? `Zuerst die Potenz: ${de(R3)}³ ${gl(R3 ** 3, 3)}. Dann mal {4/3} und mal π: ungefähr ${tsd(rund(xx, 0))} cm³.` : `Zuerst die Potenz: ${de(R3)}² ${gl(R3 * R3, 4)}. Mit π ist das eine Kreisfläche. Die Oberfläche der Kugel ist 4-mal so groß: 4 · π · ${de(R3)}² ≈ ${tsd(rund(xx, 0))} cm².`}`, koerper('kugel', vol ? 'blau' : 'gelb'), {
          fallen: [...(D ? [[vol ? 8 * xx : 4 * xx, 'begriff', DM]] : []), vol ? [4 * PI * R3 * R3, 'formel', 'Das ist die Oberfläche. Beim Volumen steht r³.'] : [4 * PI * R3 ** 3 / 3, 'formel', 'Das ist das Volumen. Bei der Oberfläche steht r².'], vol ? [PI * R3 ** 3, 'schritt', 'Es fehlt noch der Faktor vier Drittel.'] : [PI * R3 * R3, 'schritt', 'Das ist ein Kreis. Die Kugel hat 4 davon.'], [xx / PI, 'schritt', OPI]],
          schritte: [...(D ? [['Wie groß ist der Radius (in cm)?', R3]] : []), [`Wie viel ist ${de(R3)}${vol ? '³' : '²'}?${D && vol ? ' Schreibe alle Stellen.' : ''}`, rund(vol ? R3 ** 3 : R3 * R3)], vol ? 'Nimm das mal 4 und mal π, dann durch 3. Runde.' : 'Nimm das mal 4 und mal π. Runde.']
        });
      },
      (s, r) => {
        const vol = r() < .5, ih = vol ? 'ihr Volumen' : 'ihre Oberfläche';
        if (s < 3) { const k = z(r, 2, s === 1 ? 5 : 10), x = vol ? k ** 3 : k * k; return zahl(`Der Radius einer Kugel wird ${k}-mal so groß. Wievielmal so groß wird ${ih}?`, x, '-mal', `Wie oft kommt der Radius in der Formel für ${vol ? 'das Volumen' : 'die Oberfläche'} vor?`, vol ? `In der Formel für das Volumen steht r³, also r · r · r. Jedes r wird ${k}-mal so groß: ${k} · ${k} · ${k} = ${x}.` : `In der Formel für die Oberfläche steht r², also r · r. Jedes r wird ${k}-mal so groß: ${k} · ${k} = ${x}.`, koerper('kugel', vol ? 'blau' : 'gelb'), { fallen: [[k, 'regel', `Der Radius kommt ${vol ? 'dreimal' : 'zweimal'} vor. Darum wächst es schneller.`], [vol ? k * k : k ** 3, 'formel', vol ? 'Das passt zur Oberfläche. Beim Volumen steht r³.' : 'Das passt zum Volumen. Bei der Oberfläche steht r².'], [vol ? 3 * k : 2 * k, 'vorrang', vol ? 'Hoch 3 heißt dreimal malnehmen, nicht mal 3.' : 'Hoch 2 heißt zweimal malnehmen, nicht mal 2.']], schritte: [[`Welche Hochzahl hat r in der Formel für ${vol ? 'das Volumen' : 'die Oberfläche'}?`, vol ? 3 : 2], [`Wie viel ist ${k}${vol ? '³' : '²'}?`, x]] }); }
        const k = z(r, 2, vol ? 5 : 9), x = vol ? k ** 3 : k * k; return zahl(`${vol ? 'Das Volumen' : 'Die Oberfläche'} einer Kugel wird ${x}-mal so groß. Wievielmal so groß wird der Radius?`, k, '-mal', `In der Formel für ${vol ? 'das Volumen steht r³' : 'die Oberfläche steht r²'}. Rechne rückwärts.`, vol ? `Im Volumen steckt der Radius dreimal: r · r · r. Gesucht ist die Zahl mit ? · ? · ? = ${x}. Das ist ${k}, denn ${k} · ${k} · ${k} = ${x}.` : `In der Oberfläche steckt der Radius zweimal: r · r. Gesucht ist die Zahl mit ? · ? = ${x}. Das ist ${k}, denn ${k} · ${k} = ${x}.`, koerper('kugel', vol ? 'blau' : 'gelb'), { fallen: [[x, 'regel', 'Der Radius wächst langsamer. Rechne die Hochzahl rückwärts.'], [vol ? rund(x / 3, 1) : x / 2, 'operation', 'Rückwärts von hoch ist die Wurzel, nicht das Teilen.'], [x * x, 'operation', 'Rechne rückwärts: Der Radius wächst weniger stark.']], schritte: [[vol ? `Welche Zahl passt überall: ? · ? · ? = ${x}` : `Welche Zahl mal sich selbst ergibt ${x}?`, k]] });
      }
    ]
  });

  // ---------- Exponentielles Wachstum ----------
  const expo = (a, b, c) => ({ f: 'exp', p: { a, b }, c }), gls = (a, b) => `y = ${de(a)} · ${de(b)}^{x}`;
  const WETT = { a: 10, d: 10, e: 1, q: 2 };
  /** Prozentstreifen: a Kästchen gelb, daneben b Kästchen blau, Beschriftung in den Teilen, darüber und unter dem blauen Teil */
  const proz = (a, b, la, lb, oben, unten) => ({ k: 'figur', nogrid: true, poly: [[[[0, 0], [a, 0], [a, 2], [0, 2]]], [[[a, 0], [a + b, 0], [a + b, 2], [a, 2]], 'blau']], lab: [[a / 2, .9, la], ...(lb ? [[a + b / 2, .9, lb]] : []), [(a + b) / 2, 2.6, oben], ...(unten ? [[a + b / 2, -.7, unten]] : [])] });
  Fertig('exponential.unterscheiden', {
    merk: 'Gleicher Abstand: linear. Gleicher Faktor: exponentiell. Prüfe mit Minus und mit Geteilt.',
    clip: [
      ['Täglich 10 € dazu oder täglich das Doppelte: Was wird mehr?', dial('grow', 0, WETT)],
      ['Gelb hat 10 € und bekommt täglich 10 €. Blau hat einen Euro und verdoppelt täglich.', tab(['Tag', 0, 1, 2, 3], ['Gelb', 10, 20, 30, 40], ['Blau', 1, 2, 4, 8])],
      ['Nach 3 Tagen führt Gelb mit 40 zu 8. Wer hat nach 8 Tagen mehr?', dial('grow', 3, WETT), { frage: ['Gelb', 'Blau'], ok: 1 }],
      ['Blau! 16, 32, 64, 128, 256. Gelb kommt bis 90.', dial('grow', 3, WETT, 8)],
      ['Gelb: immer plus 10. Gleicher Abstand heißt linear.', big(['10, 20, 30, 40', 'immer [+ 10]'])],
      ['Blau: immer mal 2. Gleicher Faktor heißt exponentiell.', big(['1, 2, 4, 8', 'immer [· 2]'])],
      ['So prüfst du: Abstände mit Minus, Faktoren mit Geteilt.', big(['30 − 20 = [10]', '8 : 4 = [2]'])]
    ],
    zeig: [
      ['Ändert sich y in dieser Tabelle linear oder exponentiell?', tab(['x', 0, 1, 2, 3], ['y', 5, 15, 45, 135])],
      ['Erst die Abstände: 15 − 5 = 10, 45 − 15 = 30, 135 − 45 = 90. Sie sind verschieden, also nicht linear.', reihe('+ 10', '+ 30', '+ 90')],
      ['Dann die Faktoren: 15 : 5 = 3, 45 : 15 = 3, 135 : 45 = 3.', reihe('· 3', '· 3', '· 3')],
      ['Der Faktor ist immer 3. Also ändert sich y exponentiell.', big(['5, 15, 45, 135', 'immer [· 3]'])]
    ],
    anders: [
      ['Leg Papier auf Papier. Jedes Mal kommt ein Blatt dazu: 1, 2, 3, 4. Das ist linear.', reihe('1', '2', '3', '4')],
      ['Jetzt falte ein Blatt immer wieder. Es verdoppelt sich: 1, 2, 4, 8 Lagen. Das ist exponentiell.', reihe('1', '2', '4', '8')],
      ['Nach 7-mal Falten sind es 128 Lagen. Beim Stapeln wären es nach 7 Schritten 8 Blätter.', tab(['', 'nach 7'], ['stapeln', '8'], ['falten', '128'])]
    ],
    gen: [
      (s, r) => {
        const L = 'Linear', E = 'Exponentiell', K = 'Keins von beiden', art = s < 3 ? aus(r, [L, E]) : aus(r, [L, E, K]);
        const a = s === 1 ? z(r, 1, 6) : z(r, 2, 12) * 4, q = s === 1 ? z(r, 2, 3) : aus(r, [2, .5, 1.5]), d = s === 1 ? z(r, 2, 9) : z(r, 3, 20) * (r() < .3 ? -1 : 1), e = z(r, 1, 6);
        const st = art === L ? (d < 0 ? a - 3 * d : a) : a, v = [0, 1, 2, 3].map(i => art === L ? st + d * i : art === E ? rund(a * q ** i) : e + (i + 1) ** 2);
        return wahl(r, 'Wie ändert sich y in der Tabelle?', art, [...(art !== L ? [[L, 'begriff', 'Bei linear ist der Abstand immer gleich. Rechne die Abstände aus.']] : []), ...(art !== E ? [[E, 'begriff', 'Bei exponentiell ist der Faktor immer gleich. Teile jede Zahl durch die davor.']] : []), ...(s === 3 && art !== K ? [[K, 'schritt', 'Prüfe beides: erst die Abstände, dann die Faktoren.']] : [])],
          'Erst die Abstände ausrechnen. Dann jede Zahl durch die davor teilen.', art === L ? `Prüfe die Abstände mit Minus: ${[1, 2, 3].map(i => `${v[i]} − ${v[i - 1]} = ${mi(d)}`).join('; ')}. Der Abstand ist immer ${mi(d)}. Gleicher Abstand heißt linear.` : art === E ? `Die Abstände sind verschieden, also nicht linear. Teile jede Zahl durch die davor: ${[1, 2, 3].map(i => `${de(v[i], 3)} : ${de(v[i - 1], 3)} = ${de(q)}`).join('; ')}. Gleicher Faktor heißt exponentiell.` : `Die Abstände sind ${v[1] - v[0]}, ${v[2] - v[1]} und ${v[3] - v[2]}. Sie sind verschieden, also nicht linear. Die Faktoren ${v[1]} : ${v[0]} und ${v[2]} : ${v[1]} sind auch verschieden. Also keins von beiden.`, tab(['x', 0, 1, 2, 3], ['y', ...v.map(x => de(x, 3))]));
      },
      (s, r) => {
        const w = welt(r), e = r() < .5, d = z(r, 2, 4 + 3 * s), q = aus(r, s === 1 ? [2, 3] : [2, 3, 4]), a = (s === 3 ? 10 : 1) * z(r, 2, 6), n = 2 + s, x = e ? a * q ** n : a + d * n, mal = { 2: 'verdoppeln', 3: 'verdreifachen', 4: 'vervierfachen' }[q];
        return zahl(e ? `Im Spiel hast du ${a} ${w.sammeln}. Sie ${mal} sich jeden Tag. Wie viele sind es nach ${n} Tagen?` : `Im Spiel hast du ${a} ${w.sammeln}. Jeden Tag kommen ${d} dazu. Wie viele sind es nach ${n} Tagen?`, x, '', e ? 'Jeden Tag wird malgenommen. Wie oft?' : 'Jeden Tag kommt gleich viel dazu. Wie oft?', e ? `${mal[0].toUpperCase()}${mal.slice(1)} heißt mal ${q}. Das passiert jeden Tag neu, also ${n}-mal hintereinander: ${a} · ${q}^{${n}} = ${a} · ${q ** n} = ${tsd(x)}.` : `Jeden Tag kommt gleich viel dazu. In ${n} Tagen sind das ${n} · ${d} = ${n * d}. Mit dem Anfang: ${a} + ${n * d} = ${x}.`, reihe(`${a}`, `${e ? a * q : a + d}`, '…', '?'), {
          fallen: e ? [[a * q * n, 'operation', `Nicht ${n}-mal dazulegen. Jeden Tag wird neu malgenommen.`], [a * q ** (n - 1), 'ablesen', 'Da fehlt ein Tag. Zähle die Schritte.'], [a + q * n, 'operation', `Sie ${mal} sich. Das heißt malnehmen, nicht dazulegen.`]] : [[a * d * n, 'operation', 'Es kommt gleich viel dazu. Das ist Plus, nicht Mal.'], [x - d, 'ablesen', 'Da fehlt ein Tag. Zähle die Schritte.'], [x - a, 'schritt', 'Das kam dazu. Den Anfang hattest du schon.']],
          schritte: e ? [[`Wie viele sind es nach 1 Tag?`, a * q], ['Und nach 2 Tagen?', a * q * q], [`Und nach ${n} Tagen?`, x]] : [[`Wie viele kommen in ${n} Tagen dazu?`, n * d], ['Und mit dem Anfang?', x]]
        });
      }
    ]
  });

  Fertig('exponential.faktor', {
    merk: '100 % sind schon da. Prozent dazu oder weg, dann durch 100: Das ist der Faktor.',
    clip: [
      ['Plus 20 % in einem Schritt: Mit welcher Zahl nimmst du mal?', big('+ 20 % = · ?')],
      ['Nimm 100 Fans. 20 % davon sind 20. Zusammen sind es 120.', proz(10, 2, '100', '20', 'zusammen 120')],
      ['Aus 100 werden 120. Das ist mal 1,2.', big('100 · [1,2] = 120')],
      ['Denn 100 % sind schon da, 20 % kommen dazu. 120 % sind 1,2.', big(['100 % + 20 %', '= 120 % = [1,2]'])],
      ['Diese Zahl heißt Wachstumsfaktor. Und bei 20 % weniger?', big('− 20 % = · ?'), { frage: ['mal 0,2', 'mal 0,8'], ok: 1 }],
      ['Mal 0,8! Von 100 % gehen 20 % weg. 80 % bleiben.', proz(8, 2, '80 % bleiben', '20 %', 'vorher 100 %')],
      ['Mal 0,2 behält die 20 %, die eigentlich weg sollen.', big(['100 · 0,2 = 20', '100 · [0,8] = 80'])],
      ['Faktor über 1: Es wächst. Faktor unter 1: Es schrumpft.', tab(['Faktor', ''], ['1,2', 'wächst'], ['0,8', 'schrumpft'])]
    ],
    zeig: [
      ['Ein Baum wächst jedes Jahr um 5 %. Mit welchem Faktor rechnest du?', big('+ 5 % = · ?')],
      ['Vorher sind es 100 %. Dazu kommen 5 %. Das sind 105 %.', proz(10, .5, '100 %', '', 'zusammen 105 %', '5 %')],
      ['Teile durch 100: 105 % = 1,05. Nicht 1,5, denn das wären 150 %.', big(['105 : 100', '= [1,05]'])],
      ['Probe mit 200 cm: 200 · 1,05 = 210. Das sind 10 cm mehr, also 5 %. Der Faktor ist 1,05.', big('200 · 1,05 = 210')]
    ],
    anders: [
      ['Nimm 100 €. Dann siehst du den Faktor direkt.', big('100 €')],
      ['5 % mehr sind 105 €. Aus 100 werden 105: Das ist mal 1,05.', tab(['vorher', 'nachher'], ['100 €', '105 €'])],
      ['15 % weniger sind 85 €. Aus 100 werden 85: Das ist mal 0,85.', tab(['vorher', 'nachher'], ['100 €', '85 €'])],
      ['50 % mehr sind 150 €, also mal 1,5. Du siehst: 5 % und 50 % haben verschiedene Faktoren.', tab(['mehr', 'Faktor'], ['5 %', '1,05'], ['50 %', '1,5'])]
    ],
    gen: [
      (s, r) => {
        const auf = r() < .5, p = s === 1 ? 10 * z(r, 1, 9) : s === 2 ? z(r, 1, 35) : z(r, 2, 99) / 10, x = rund(1 + (auf ? p : -p) / 100), t = 100 + (auf ? p : -p), wer = aus(r, auf ? ['Ein Bestand wächst', 'Ein Preis steigt', 'Ein Verein wächst'] : ['Ein Bestand schrumpft', 'Ein Preis sinkt', 'Ein Wert fällt']);
        return zahl(`${wer} jedes Jahr um ${de(p)} %. Mit welchem Faktor rechnest du?`, x, '', `Vorher sind es 100 %. Wie viel Prozent sind es danach?`, `${auf ? `Die 100 % von vorher bleiben. Dazu ${de(p)} %` : `Vorher sind es 100 %. Davon ${de(p)} % abziehen`}: 100 % ${auf ? '+' : '−'} ${de(p)} % = ${de(rund(t))} %. Prozent heißt Hundertstel, also durch 100: ${de(x, 4)}.`, { k: 'model', total: auf ? '? %' : '100 %', parts: auf ? ['100 %', `${de(p)} %`] : ['? %', `${de(p)} % weg`] }, {
          fallen: [[p / 100, 'schritt', auf ? 'Das ist der Zuwachs allein. Die 100 % von vorher gehören dazu.' : 'Das ist der Teil, der verschwindet. Gesucht ist, was bleibt.'], [rund(1 + (auf ? -p : p) / 100), 'vorzeichen', auf ? 'Mit diesem Faktor würde es weniger. Hier wird es mehr.' : 'Mit diesem Faktor würde es mehr. Hier wird es weniger.'], [rund(1 + (auf ? p : -p) / 10), 'stelle', `Teile durch 100, nicht durch 10. ${de(p)} % sind ${de(p / 100, 4)}.`], [rund(t), 'einheit', 'Das sind Prozent. Teile noch durch 100.'], [1 + p, 'einheit', `${de(p)} % sind nicht ${de(p)}. Teile zuerst durch 100.`]].filter(([v]) => v > 0),
          schritte: [['Wie viel Prozent sind es danach?', rund(t)], ['Und geteilt durch 100?', x]]
        });
      },
      (s, r) => {
        const auf = r() < .5, p = s === 1 ? 10 * z(r, 1, 9) : s === 2 ? z(r, 1, 35) : z(r, 2, 99) / 10, q = rund(1 + (auf ? p : -p) / 100);
        return zahl(`Ein Bestand wird jedes Jahr mit ${de(q, 4)} malgenommen. Um wie viel Prozent nimmt er ${auf ? 'zu' : 'ab'}?`, p, '%', `Schreibe ${de(q, 4)} als Prozent. Vergleiche mit 100 %.`, `Mal 100 macht aus dem Faktor Prozent: ${de(q, 4)} = ${de(rund(q * 100))} %. Vorher waren es 100 %. Der Unterschied ist die Änderung: ${de(p)} % ${auf ? 'mehr' : 'weniger'}.`, big(`· ${de(q, 4)}`), {
          fallen: [[rund(q * 100), 'schritt', auf ? 'So viel ist es danach. Gefragt ist, was dazukam.' : 'So viel bleibt übrig. Gefragt ist, was verschwindet.'], [rund(p / 100), 'einheit', 'Das ist die Dezimalzahl. Für Prozent noch mal 100.'], [rund(p * 10), 'stelle', 'Da ist das Komma verrutscht. Vergleiche mit 100 %.'], [rund(p / 10), 'stelle', 'Da ist das Komma verrutscht. Vergleiche mit 100 %.']],
          schritte: [[`Wie viel Prozent sind ${de(q, 4)}?`, rund(q * 100)], ['Wie groß ist der Abstand zu 100 %?', p]]
        });
      }
    ]
  });

  const LIN = 'So kommt jedes Mal gleich viel dazu. Die Prozente gelten aber immer vom neuen Wert.', LINW = 'So geht jedes Mal gleich viel weg. Die Prozente gelten aber immer vom neuen Wert.';
  Fertig('exponential.wert', {
    merk: 'Startwert mal Faktor hoch Anzahl der Schritte.',
    clip: [
      ['Jeden Tag doppelt so viele Aufrufe. Wie viele nach 10 Tagen?', big('50 → ?')],
      ['Am Start sind es 50. Nach Tag 1 sind es 100, nach Tag 2 schon 200.', tab(['Tag', 0, 1, 2], ['Aufrufe', 50, 100, 200])],
      ['Jeder Tag heißt: einmal mal 2. Nach 3 Tagen sind es 50 · 2 · 2 · 2.', big(['50 · 2 · 2 · 2', '= 400'])],
      ['Und nach 10 Tagen? Wie rechnest du?', reihe('50', '100', '200', '…', '?'), { frage: ['50 · 2 · 10', '50 · 2 hoch 10'], ok: 1 }],
      ['Zehnmal mal 2! Kurz: 2 hoch 10. Das ist 1024.', big(['2 · 2 · … · 2', '= 2^{10} = [1024]'])],
      ['50 mal 1024 sind 51 200 Aufrufe. Mal 2 mal 10 wären 1000.', big(['50 · 2^{10}', '= 51 200'])],
      ['Immer so: Startwert mal Faktor hoch Anzahl der Schritte.', tab(['50', 'Startwert'], ['2', 'Faktor'], ['10', 'Schritte'])]
    ],
    zeig: [
      ['800 € liegen auf einem Konto. Jedes Jahr gibt es 5 % Zinsen. Wie viel ist es nach 3 Jahren?', big('800 €')],
      ['Erst der Faktor: 100 % + 5 % = 105 %. Jedes Jahr wird mit 1,05 malgenommen.', big('· 1,05')],
      ['Das passiert dreimal: 800 · 1,05 · 1,05 · 1,05. Kurz: 800 · 1,05³.', big('800 · 1,05^{3}')],
      ['Der Taschenrechner sagt: 1,05³ = 1,157625.', big('1,05^{3} = 1,157625')],
      ['800 · 1,157625 = 926,10. Nach 3 Jahren sind es 926,10 €.', big('926,10 €')]
    ],
    anders: [
      ['Geh Jahr für Jahr. 5 % von 800 € sind 40 €. Nach dem ersten Jahr hast du 840 €.', tab(['Jahr', 'Geld'], ['0', '800 €'], ['1', '840 €'])],
      ['Im zweiten Jahr gibt es 5 % von 840 €. Das sind 42 €, also 882 €.', tab(['Jahr', 'Geld'], ['0', '800 €'], ['1', '840 €'], ['2', '882 €'])],
      ['Im dritten Jahr sind es 44,10 €. Du hast 926,10 €.', tab(['Jahr', 'Geld'], ['1', '840 €'], ['2', '882 €'], ['3', '926,10 €'])],
      ['Jedes Jahr kommt mehr dazu als im Jahr davor. Dreimal plus 40 € wäre zu wenig.', reihe('+ 40', '+ 42', '+ 44,10')]
    ],
    gen: [
      (s, r) => {
        if (s === 1) { const q = z(r, 2, 3), a = 10 * z(r, 1, 6), n = z(r, 2, q === 2 ? 5 : 3), x = a * q ** n; return zahl(`${a} Bakterien ${q === 2 ? 'verdoppeln' : 'verdreifachen'} sich jede Stunde. Wie viele sind es nach ${n} Stunden?`, x, '', `Rechne ${n}-mal hintereinander mal ${q}.`, `Jede Stunde wird neu mit ${q} malgenommen. Nach ${n} Stunden also ${n}-mal: ${a} · ${q}^{${n}} = ${a} · ${q ** n} = ${tsd(x)}.`, reihe(`${a}`, ...(n > 2 ? [`${a * q}`] : []), '…', '?'), { fallen: [[a * q * n, 'operation', `${q} hoch ${n} heißt ${n}-mal malnehmen, nicht mal ${n}.`], [a * q ** (n - 1), 'ablesen', 'Da fehlt eine Stunde. Zähle die Schritte.'], [a * q ** (n + 1), 'ablesen', 'Das ist eine Stunde zu viel. Zähle die Schritte.'], [q ** n, 'schritt', 'Das ist der ganze Faktor. Nimm noch den Anfang mal.']], schritte: [[`Wie viel ist ${q}^{${n}}?`, q ** n], [`Und das mal ${a}?`, x]] }); }
        if (s === 2) { const p = aus(r, [10, 20, 50]), auf = r() < .6, a = 100 * z(r, 1, 9), n = z(r, 2, 3), q = rund(1 + (auf ? p : -p) / 100), x = rund(a * q ** n); return zahl(`Ein Algenteppich ist ${a} m² groß. Jedes Jahr ${auf ? 'wächst' : 'schrumpft'} er um ${p} %. Wie groß ist er nach ${n} Jahren?`, x, 'm²', `Mit welchem Faktor rechnest du pro Jahr?`, `100 % ${auf ? '+' : '−'} ${p} % gibt den Faktor ${de(q)}. Er gilt jedes Jahr für den neuen Wert, also ${n}-mal malnehmen: ${a} · ${de(q)}^{${n}} = ${de(x, 3)} m².`, reihe(`${a}`, ...(n > 2 ? [de(a * q)] : []), '…', '?'), { fallen: [[rund(a * (1 + (auf ? p : -p) * n / 100)), 'regel', auf ? LIN : LINW], [rund(a * (p / 100) ** n), 'begriff', auf ? `Mit ${de(p / 100)} behältst du die ${p} %. Die Fläche von vorher ist aber auch noch da.` : `Mit ${de(p / 100)} behältst du den Teil, der verschwindet.`], [rund(a * q), 'ablesen', 'Das ist der Wert nach einem Jahr.']].filter(([v]) => v >= 0), schritte: [['Wie heißt der Faktor pro Jahr?', q], ['Wie groß ist er nach 1 Jahr?', rund(a * q)], [`Und nach ${n} Jahren?`, x]] }); }
        const [wer, a, p, zeit] = aus(r, [['Eine Stadt hat {a} Einwohner und wächst jedes Jahr um {p} %.', 1000 * z(r, 20, 90), z(r, 10, 35) / 10, 'Jahren'], ['Ein Kanal hat {a} Follower. Jede Woche werden es {p} % mehr.', 10 * z(r, 20, 90), z(r, 5, 18), 'Wochen'], ['Ein Auto kostet {a} €. Jedes Jahr verliert es {p} % an Wert.', 1000 * z(r, 15, 40), -z(r, 12, 20), 'Jahren'], ['Im Körper sind {a} mg Wirkstoff. Jede Stunde baut er {p} % ab.', 10 * z(r, 20, 60), -z(r, 8, 25), 'Stunden']]), n = z(r, 4, 9), q = rund(1 + p / 100), x = a * q ** n;
        return rzahl(`${wer.replace('{a}', tsd(a)).replace('{p}', de(Math.abs(p)))} ${p > 0 ? 'Wie viele sind es' : zeit === 'Stunden' ? 'Wie viel bleibt' : 'Was ist es'} nach ${n} ${zeit}${p > 0 || zeit === 'Stunden' ? '' : ' wert'}?`, x, 0, '', 'Startwert mal Faktor hoch Schritte. Wie heißt der Faktor?', `100 % ${p > 0 ? '+' : '−'} ${de(Math.abs(p))} % gibt den Faktor ${de(q, 4)}. Die Prozente gelten immer vom neuen Wert, also ${n}-mal malnehmen: ${tsd(a)} · ${de(q, 4)}^{${n}} ≈ ${tsd(rund(x, 0))} ${wer.match(/\{a\} ([A-Za-z€]+)/)[1]}.`, reihe(tsd(a), p > 0 ? 'wächst' : 'schrumpft', '…', '?'), { fallen: [[a * (1 + p * n / 100), 'regel', p > 0 ? LIN : LINW], [a * rund(1 - p / 100) ** n, 'vorzeichen', p > 0 ? 'Mit diesem Faktor würde es weniger.' : 'Mit diesem Faktor würde es mehr.'], [a * q * n, 'operation', `Hoch ${n} heißt ${n}-mal malnehmen, nicht mal ${n}.`], [a * q ** (n - 1), 'ablesen', 'Da fehlt ein Schritt. Zähle noch einmal.']], schritte: [['Wie heißt der Faktor pro Schritt?', q], `Tippe ein: ${tsd(a)} · ${de(q, 4)} hoch ${n}. Was kommt gerundet heraus?`] });
      },
      (s, r) => {
        if (s === 1) { const a = 100 * z(r, 1, 10), x = rund(a * 1.21); return zahl(`${a} € liegen auf einem Konto. Jedes Jahr gibt es 10 % Zinsen dazu. Wie viel ist es nach 2 Jahren?`, x, '€', 'Rechne zuerst das erste Jahr aus.', `Nach 1 Jahr sind es ${rund(a * 1.1)} €. Im zweiten Jahr gibt es 10 % vom neuen Betrag: ${rund(a * .11)} €. Auch die Zinsen bekommen Zinsen. Zusammen ${x} €.`, tab(['Jahr', 'Geld'], ['0', `${a} €`], ['1', '…'], ['2', '?']), { fallen: [[rund(a * 1.2), 'regel', 'Im zweiten Jahr gibt es auch Zinsen auf die Zinsen.'], [rund(a * 1.1), 'ablesen', 'Das ist der Stand nach einem Jahr.'], [rund(a * .21), 'schritt', 'Das sind die Zinsen. Das Geld vom Anfang ist auch noch da.'], [a + 20, 'einheit', '10 % sind nicht 10 €. Rechne den Anteil aus.']], schritte: [['Wie viel ist es nach 1 Jahr?', rund(a * 1.1)], ['Wie viel sind 10 % davon?', rund(a * .11)], ['Wie viel ist es nach 2 Jahren?', x]] }); }
        if (s === 2) { const a = 100 * z(r, 5, 30), p = z(r, 4, 9) / 2, n = z(r, 3, 6), q = rund(1 + p / 100), x = a * q ** n; return rzahl(`${tsd(a)} € werden mit ${de(p)} % Zinsen im Jahr angelegt. Wie viel ist es nach ${n} Jahren?`, x, 2, '€', 'Startwert mal Faktor hoch Jahre.', `${de(p)} % Zinsen heißt Faktor ${de(q, 4)}. Die Zinsen bleiben liegen und bekommen selbst Zinsen. Darum ${n}-mal malnehmen: ${tsd(a)} · ${de(q, 4)}^{${n}} ≈ ${tsd(Math.floor(rund(x, 2)))},${rund(x, 2).toFixed(2).slice(-2)} €.`, tab(['Jahr', 'Geld'], ['0', `${tsd(a)} €`], ['…', '…'], [`${n}`, '?']), { tol: .011, fallen: [[a * (1 + p * n / 100), 'regel', 'Die Zinsen bleiben auf dem Konto und bekommen selbst Zinsen.'], [x - a, 'schritt', 'Das sind die Zinsen. Das Geld vom Anfang ist auch noch da.'], [a * q ** (n - 1), 'ablesen', 'Da fehlt ein Jahr.']], schritte: [['Wie heißt der Faktor pro Jahr?', q], `Tippe ein: ${tsd(a)} · ${de(q, 4)} hoch ${n}. Runde auf Cent.`] }); }
        const q = z(r, 2, 3), n = z(r, 2, 4), x = 10 * z(r, 2, 9), a = x * q ** n; return zahl(`Bakterien ${q === 2 ? 'verdoppeln' : 'verdreifachen'} sich jede Stunde. Jetzt sind es ${tsd(a)}. Wie viele waren es vor ${n} Stunden?`, x, '', `Rückwärts: Jede Stunde zurück heißt durch ${q}.`, `Vorwärts heißt jede Stunde mal ${q}. Rückwärts also jede Stunde durch ${q}, und das ${n}-mal: ${tsd(a)} : ${q}^{${n}} = ${tsd(a)} : ${q ** n} = ${x}.`, reihe('?', '…', ...(n > 2 ? [tsd(a / q)] : []), tsd(a)), { fallen: [[a * q ** n, 'operation', 'Das wäre in der Zukunft. Früher waren es weniger.'], [rund(a / (q * n), 1), 'operation', `${n} Stunden zurück heißt ${n}-mal teilen, nicht durch ${q * n}.`], [a / q, 'ablesen', 'So viele waren es vor einer Stunde.']], schritte: [['Wie viele waren es vor 1 Stunde?', a / q], [`Wie viele waren es vor ${n} Stunden?`, x]] });
      }
    ]
  });

  Fertig('exponential.gleichung', {
    merk: 'a steht bei x = 0. Wächst x um 1, teile den neuen Wert durch den alten: Das ist b.',
    clip: [
      ['Seerosen im Teich: 3, 6, 12. Wie viele sind es an Tag x?', tab(['x', 0, 1, 2], ['y', 3, 6, 12])],
      ['Startwert mal Faktor hoch Schritte schreibt man kurz so.', big(['y = [a] · [b]^{x}', '[a]: Startwert', '[b]: Faktor'])],
      ['Der Startwert a steht bei x gleich 0. In der Tabelle ist das die 3.', big('y = [3] · b^{x}')],
      ['Und der Faktor b? Von 3 auf 6, von 6 auf 12.', reihe('3', '6', '12'), { frage: ['b = 3', 'b = 2'], ok: 1 }],
      ['b ist 2. Denn 6 durch 3 ist 2, und 12 durch 6 auch. Die 3 war der Abstand.', big(['6 : 3 = [2]', '12 : 6 = [2]'])],
      ['Die Gleichung heißt also: y gleich 3 mal 2 hoch x.', big('y = 3 · 2^{x}')],
      ['Probe für Tag 2: 3 mal 2 mal 2 ist 12. Das passt zur Tabelle.', ebene([0, 3, 0, 26, 1, 5], [expo(3, 2)], [[0, 3], [1, 6], [2, 12]])]
    ],
    zeig: [
      ['Eine Kurve y = a · b^{x} geht durch (0 | 5) und (2 | 45). Wie heißt ihre Gleichung?', ebene([0, 3, 0, 60, 1, 10], [expo(5, 3)], [[0, 5], [2, 45]])],
      ['Bei x = 0 steht der Startwert. Also ist a = 5.', big('y = 5 · b^{x}')],
      ['Von x = 0 bis x = 2 sind es zwei Schritte. Zweimal wird mit b malgenommen: 5 · b · b = 45.', big('5 · b² = 45')],
      ['Teile durch 5: b² = 9. Welche positive Zahl mal sich selbst ergibt 9? Die 3.', big(['b² = 9', 'b = [3]'])],
      ['Die Gleichung heißt y = 5 · 3^{x}. Probe bei x = 2: 5 · 3 · 3 = 45.', big('y = 5 · 3^{x}')]
    ],
    anders: [
      ['Denk an eine Maschine. Du legst 5 hinein.', reihe('5')],
      ['Jeder Knopfdruck nimmt mal 3. Nach zwei Drücken sind es 45.', reihe('5', '· 3', '15', '· 3', '45')],
      ['In y = a · b^{x} legst du a hinein, b macht der Knopf, x zählt die Drücke. Hier: y = 5 · 3^{x}.', tab(['', ''], ['a', 'Start'], ['b', 'Knopf'], ['x', 'wie oft'])]
    ],
    gen: [
      (s, r) => {
        if (s === 1) { const a = z(r, 2, 9), b = z(r, 2, 4), A = r() < .4; return zahl(`Die Tabelle gehört zu y = a · b^{x}. Wie groß ist ${A ? 'der Startwert a' : 'der Faktor b'}?`, A ? a : b, '', A ? 'Welcher Wert steht bei x = 0?' : 'Teile einen Wert durch den davor.', A ? `Bei x = 0 wurde noch nicht mit b malgenommen. Dort steht der Startwert: a = ${a}.` : `Wächst x um 1, wird einmal mit b malgenommen. Teile darum einen Wert durch den davor: ${a * b} : ${a} = ${b}.`, tab(['x', 0, 1, 2], ['y', a, a * b, a * b * b]), { fallen: [A ? [b, 'begriff', 'Das ist der Faktor b. a ist der Startwert.'] : [a, 'begriff', 'Das ist der Startwert a. b ist der Faktor.'], [a * b - a, 'operation', 'Das ist der Abstand. Bei y = a · b^{x} zählt der Faktor.'], [a * b, 'ablesen', 'Das ist der Wert bei x = 1.']], schritte: A ? [['Welcher Wert steht bei x = 0?', a]] : [['Welcher Wert steht bei x = 0?', a], ['Und bei x = 1?', a * b], ['Teile den zweiten durch den ersten.', b]] }); }
        if (s === 2) { const [a, b] = aus(r, [[4, 1.5], [8, 1.5], [16, 1.5], [8, .5], [16, .5], [40, .5], [20, 1.2], [50, 1.2], [100, 1.1], [100, .9], [50, .8], [4, 2.5], [8, 2.5], [200, .6]]), A = r() < .5, y = [1, 2, 3].map(i => rund(a * b ** i)); return zahl(`Die Tabelle gehört zu y = a · b^{x}. Wie groß ist ${A ? 'der Startwert a' : 'der Faktor b'}?`, A ? a : b, '', A ? 'Du brauchst den Wert bei x = 0. Geh von x = 1 einen Schritt zurück.' : 'Teile einen Wert durch den davor.', A ? `a steht bei x = 0. Das fehlt in der Tabelle. Erst der Faktor: ${de(y[1])} : ${de(y[0])} = ${de(b)}. Ein Schritt zurück heißt teilen: ${de(y[0])} : ${de(b)} = ${a}.` : `Wächst x um 1, wird einmal mit b malgenommen. Teile darum einen Wert durch den davor: ${de(y[1])} : ${de(y[0])} = ${de(b)}.`, tab(['x', 1, 2, 3], ['y', ...y.map(v => de(v, 3))]), { fallen: [...(A ? [[y[0], 'ablesen', 'Das ist der Wert bei x = 1. a gehört zu x = 0.'], [rund(y[0] * b), 'operation', 'Das ist ein Schritt vorwärts. Du musst zurück.'], [rund(2 * y[0] - y[1]), 'regel', 'Du hast mit dem Abstand gerechnet. Hier wird geteilt.']] : [[rund(y[1] - y[0]), 'operation', 'Das ist der Abstand. Gesucht ist der Faktor.'], [rund(1 / b, 2), 'operation', 'Umgekehrt: Teile den späteren Wert durch den früheren.'], [y[0], 'ablesen', 'Das ist der Wert bei x = 1. b ist der Faktor.']])].filter(([v]) => v >= 0), schritte: A ? [['Wie groß ist der Faktor b?', b], [`Wie viel ist ${de(y[0])} : ${de(b)}?`, a]] : [['Welcher Wert steht bei x = 2?', y[1]], ['Teile ihn durch den Wert bei x = 1.', b]] }); }
        const a = z(r, 2, 8), b = z(r, 2, 5), start = r() < .5, x1 = start ? 0 : 1, x2 = x1 + (b < 4 && r() < .4 ? 3 : 2), y1 = a * b ** x1, y2 = a * b ** x2, k = x2 - x1, A = !start && r() < .5;
        return zahl(`y = a · b^{x} geht durch (${x1} | ${y1}) und (${x2} | ${y2}), b ist positiv. Wie groß ist ${A ? 'a' : 'b'}?`, A ? a : b, '', `Von x = ${x1} bis x = ${x2} wird ${k}-mal mit b malgenommen.`, `Zwischen den Punkten liegen ${k} Schritte, also ${k}-mal mal b: ${y2} : ${y1} = ${b ** k} = b^{${k}}. Das passt zu b = ${b}, denn ${Array(k).fill(b).join(' · ')} = ${b ** k}.${A ? ` Ein Schritt zurück: a = ${y1} : ${b} = ${a}.` : ''}`, tab(['x', x1, x2], ['y', y1, y2]), { fallen: [[b ** k, 'schritt', `Das ist b hoch ${k}. Welche Zahl ergibt das?`], [A ? b : rund(b ** k / k, 1), A ? 'begriff' : 'operation', A ? 'Das ist b. Gesucht ist der Wert bei x = 0.' : 'Rückwärts von hoch ist die Wurzel, nicht das Teilen.'], ...(x1 ? [[y1, 'ablesen', 'Das ist der Wert bei x = 1.']] : []), [rund((y2 - y1) / k, 1), 'regel', 'So findest du die Steigung einer Geraden. Hier zählt der Faktor.']], schritte: [[`Wie viel ist ${y2} : ${y1}?`, b ** k], [`Welche positive Zahl hoch ${k} ergibt das?`, b], ...(A ? [[`Einen Schritt zurück: Wie viel ist ${y1} : ${b}?`, a]] : [])] });
      },
      (s, r) => {
        const auf = s === 1 || r() < .5, a = [100, 50, 1000][s - 1] * z(r, 2, 9), p = s === 1 ? 10 * z(r, 1, 5) : z(r, 2, 9), q = rund(1 + (auf ? p : -p) / 100), wer = aus(r, auf ? ['Fische im See', 'Bäume im Wald', 'Follower'] : ['Fische im See', 'Bienen im Stock', 'Vögel im Park']);
        return wahl(r, `${tsd(a)} ${wer}, jedes Jahr ${p} % ${auf ? 'mehr' : 'weniger'}. Welche Gleichung passt?`, `y = ${tsd(a)} · ${de(q)}^{x}`, mische(r, [[`y = ${tsd(a)} · ${de(p / 100)}^{x}`, 'schritt', `Mit ${de(p / 100)} bleiben jedes Jahr ${p} % übrig. Denk an die 100 % von vorher.`], s === 3 ? [`y = ${tsd(a)} · ${de(rund(1 + (auf ? -p : p) / 100))}^{x}`, 'vorzeichen', `Hier wird es ${auf ? 'weniger' : 'mehr'}. Im Text ist es umgekehrt.`] : [`y = ${tsd(a)} ${auf ? '+' : '−'} ${de(a * p / 100)} · x`, 'begriff', 'Hier ändert sich jedes Jahr gleich viel. Prozente gelten vom neuen Wert.'], [`y = ${de(q)} · ${tsd(a)}^{x}`, 'begriff', 'Startwert und Faktor sind vertauscht. Die Hochzahl gehört zum Faktor.']]), `Aus 100 % werden ${100 + (auf ? p : -p)} %. Wie heißt der Faktor?`, `Der Startwert ist ${tsd(a)}. Aus 100 % werden jedes Jahr ${100 + (auf ? p : -p)} %, das ist der Faktor ${de(q)}. Er wird x-mal malgenommen. Darum steht die Hochzahl x am Faktor: y = ${tsd(a)} · ${de(q)}^{x}.`, reihe(tsd(a), tsd(de(a * q)), '…'));
      }
    ]
  });

  Fertig('exponential.graph', {
    merk: 'a steht an der y-Achse. b: Wert bei x = 1 geteilt durch a. Steigt die Kurve, ist b größer als 1.',
    clip: [
      ['Lies Startwert und Faktor direkt an der Kurve ab!', ebene([-3, 5, 0, 8], [expo(2, 1.5)])],
      ['Die Gleichung: y gleich a mal b hoch x. a ist der Startwert, b der Faktor.', big(['y = [a] · [b]^{x}', '[a]: Startwert', '[b]: Faktor'])],
      ['Der Startwert steht bei x gleich 0, also an der y-Achse: a ist 2.', ebene([-3, 5, 0, 8], [expo(2, 1.5)], [[0, 2, 'a = 2']])],
      ['Ein Schritt nach rechts, zu x gleich 1: Dort steht die 3.', ebene([-3, 5, 0, 8], [expo(2, 1.5)], [[0, 2], [1, 3, '3']])],
      ['Von 2 auf 3 in einem Schritt. Wie groß ist b?', reihe('2', '· ?', '3'), { frage: ['1', '1,5'], ok: 1 }],
      ['1,5! Denn 3 durch 2 ist 1,5. Die 1 wäre der Abstand.', big(['3 : 2 = [1,5]', 'y = 2 · 1,5^{x}'])],
      ['Diese neue Kurve fällt: von 4 auf 2. Dann ist b kleiner als 1, hier 0,5.', ebene([-3, 5, 0, 8], [expo(4, .5, 'pink')], [[0, 4, '4'], [1, 2, '2']])]
    ],
    zeig: [
      ['Welche Gleichung y = a · b^{x} gehört zu dieser Kurve?', ebene([-2, 6, 0, 8], [expo(6, .5)])],
      ['Sie trifft die y-Achse bei 6. Das ist der Startwert: a = 6.', ebene([-2, 6, 0, 8], [expo(6, .5)], [[0, 6, 'a = 6']])],
      ['Geh zu x = 1. Dort ist die Kurve bei 3.', ebene([-2, 6, 0, 8], [expo(6, .5)], [[0, 6], [1, 3, '3']])],
      ['Teile den Wert bei x = 1 durch den Startwert: 3 : 6 = 0,5. Das ist b. Es passt: Die Kurve fällt.', big('3 : 6 = [0,5]')],
      ['Die Gleichung heißt y = 6 · 0,5^{x}.', big('y = 6 · 0,5^{x}')]
    ],
    anders: [
      ['Lies die Kurve wie eine Geschichte. Bei x = 0 beginnt sie, nach rechts geht die Zeit weiter.', ebene([0, 6, 0, 8], [expo(6, .5)], [[0, 6]])],
      ['Am Anfang sind 6 da. Nach jedem Schritt ist es die Hälfte: 6, 3, 1,5. Also y = 6 · 0,5^{x}.', reihe('6', '3', '1,5', '0,75')],
      ['Die Hälfte von etwas ist nie 0. Darum kommt die Kurve der x-Achse nah, berührt sie aber nie.', ebene([0, 8, 0, 6], [expo(6, .5)])],
      ['Eine steigende Kurve erzählt vom Wachsen. Hier: Start 1, jedes Mal das Doppelte, also y = 1 · 2^{x}.', ebene([0, 6, 0, 8], [expo(1, 2, 'green')], [[0, 1], [1, 2], [2, 4]])]
    ],
    gen: [
      (s, r) => {
        const [a, b] = s === 1 ? aus(r, [[1, 2], [2, 2], [3, 2], [4, 2], [3, .5], [4, .5], [5, .5], [6, .5]]) : s === 2 ? aus(r, [[1, 3], [2, 3], [2, 1.5], [3, 1.5], [4, 1.5], [5, 1.5], [3, .5], [6, .5], [2, .75], [4, .75], [6, .75]]) : aus(r, [[2, 3], [3, 2], [1, 2], [2, 1.5], [3, 1.5], [4, .5], [5, .5], [4, .75], [6, .5], [1, 3]]), gegen = { 2: .5, .5: 2, 1.5: .5, 3: .5, .75: 1.5 }[b], a2 = a > 1 ? a - 1 : a + 2;
        const f = [[gls(a, gegen), 'ablesen', b > 1 ? 'Bei dieser Gleichung würde die Kurve fallen.' : 'Bei dieser Gleichung würde die Kurve steigen.'], [gls(a2, b), 'ablesen', `Diese Kurve trifft die y-Achse bei ${a2}. Schau auf den Punkt bei x = 0.`]];
        if (s === 3) f.unshift(b === Math.round(b) && a > 1 && a !== b ? [gls(b, a), 'begriff', 'Startwert und Faktor sind vertauscht. a steht bei x = 0.'] : [gls(a, { 2: 3, 3: 2, 1.5: 2, .5: .75, .75: .5 }[b]), 'ablesen', 'Der Startwert stimmt. Prüfe den Wert bei x = 1.']);
        return wahl(r, 'Welche Gleichung gehört zu dieser Kurve?', gls(a, b), f, 'Wo trifft sie die y-Achse? Steigt oder fällt sie?', `Die Kurve trifft die y-Achse bei ${a}: Das ist a. Bei x = 1 steht ${de(a * b)}. Der Faktor b ist ${de(a * b)} : ${a} = ${de(b)}. Das passt: Die Kurve ${b > 1 ? 'steigt, also ist b größer' : 'fällt, also ist b kleiner'} als 1. Also ${gls(a, b)}.`, ebene([-3, 5, 0, 8], [expo(a, b)], [[0, a], [1, a * b]]));
      },
      (s, r) => {
        const [a, b] = aus(r, s === 1 ? [[1, 2], [2, 2], [3, 2], [4, .5], [6, .5], [2, 3], [5, .5], [7, .5]] : [[1, 2], [2, 2], [3, 2], [4, .5], [6, .5], [2, 3], [2, 1.5], [4, 1.5], [4, .75], [1, 3], [2, 2.5], [5, .4], [5, .8]]), pic = p => ebene([-3, 5, 0, 8], [expo(a, b)], p);
        if (s === 1) return zahl('Die Kurve gehört zu y = a · b^{x}. Wie groß ist der Startwert a?', a, '', 'Schau auf die y-Achse, also auf x = 0.', `Der Startwert gehört zu x = 0. Dort wurde noch nicht mit b malgenommen. Bei x = 0 liegt die y-Achse, und die Kurve trifft sie bei ${a}.`, pic([[0, a], [1, a * b]]), { fallen: [[a * b, 'ablesen', 'Das ist der Wert bei x = 1. Geh einen Schritt nach links.'], [b, 'begriff', 'Das ist der Faktor b. Der Startwert steht bei x = 0.'], [0, 'ablesen', 'Du hast x abgelesen. Gesucht ist die Höhe.']] });
        if (s === 2) return zahl('Die Kurve gehört zu y = a · b^{x}. Wie groß ist der Faktor b?', b, '', 'Lies die Werte bei x = 0 und x = 1 ab.', `Von x = 0 zu x = 1 wird einmal mit b malgenommen: Aus ${a} wird ${de(a * b)}. Teile den neuen Wert durch den alten: ${de(a * b)} : ${a} = ${de(b)}.`, pic([[0, a], [1, a * b]]), { fallen: [[a * b, 'schritt', 'Das ist der Wert bei x = 1. Teile ihn durch den Startwert.'], [a, 'begriff', 'Das ist der Startwert a. Gesucht ist der Faktor.'], [Math.abs(a * b - a), 'operation', 'Das ist der Abstand. Gesucht ist der Faktor.'], [rund(1 / b, 2), 'operation', 'Umgekehrt: Teile den Wert bei x = 1 durch den bei x = 0.']], schritte: [['Welcher Wert steht bei x = 0?', a], ['Welcher Wert steht bei x = 1?', a * b], ['Teile den zweiten durch den ersten.', b]] });
        const n = z(r, 3, 4), x = a * b ** n; return zahl(`Die Kurve gehört zu y = a · b^{x}. Lies a und b ab. Wie groß ist y bei x = ${n}?${Math.abs(x * 1000 - Math.round(x * 1000)) > 1e-6 ? ' Runde auf drei Nachkommastellen.' : ''}`, rund(x, 3), '', 'Startwert und Faktor findest du bei x = 0 und x = 1.', `An der y-Achse steht a = ${a}. Bei x = 1 steht ${de(a * b)}, also b = ${de(a * b)} : ${a} = ${de(b)}. Bis x = ${n} wird ${n}-mal mit b malgenommen: ${de(a)} · ${de(b)}^{${n}} ${gl(x, 3)}.`, ebene([-1, 2, 0, 8, 1, 1], [expo(a, b)], [[0, a], [1, a * b]]), { ...(Math.abs(x * 1000 - Math.round(x * 1000)) > 1e-6 ? { tol: .0011 } : {}), fallen: [[rund(a * b * n, 3), 'operation', `Hoch ${n} heißt ${n}-mal malnehmen, nicht mal ${n}.`], [rund(a + (a * b - a) * n, 3), 'regel', 'So wächst eine Gerade. Hier wird jedes Mal malgenommen.'], [rund(a * b ** (n - 1), 3), 'ablesen', 'Da fehlt ein Schritt. Zähle ab x = 0.']].filter(([v]) => v >= 0), schritte: [['Wie groß ist a?', a], ['Wie groß ist b?', b], [`Wie viel ist ${de(a)} · ${de(b)}^{${n}}?`, rund(x, 3)]] });
      }
    ]
  });

  Fertig('exponential.halbwert', {
    merk: 'Teile die Zeit durch die Halbwertszeit. So oft halbierst du. Beim Verdoppeln genauso.',
    clip: [
      ['Koffein aus der Cola: Wie lange bleibt es im Körper?', big('40 mg Koffein')],
      ['Dein Körper baut es ab. Alle 5 Stunden ist noch die Hälfte da.', big('5 h → die Hälfte')],
      ['Das ist die Halbwertszeit. Aus 40 mg werden in 5 Stunden 20 mg.', reihe('40', '20')],
      ['Und nach 10 Stunden?', reihe('40', '20', '?'), { frage: ['nichts mehr', '10 mg'], ok: 1 }],
      ['10 mg! Halbiert wird immer der Rest: Von 20 bleibt 10.', reihe('40', '20', '10')],
      ['Nach 15 Stunden sind es 5 mg. Immer weniger, aber nie 0.', ebene([0, 25, 0, 45, 5, 5], [{ f: 'exp', p: { a: 40, b: .5 ** .2 } }], [[0, 40], [5, 20], [10, 10], [15, 5]])],
      ['Rechne so: 15 durch 5 ist 3. Also dreimal halbieren.', big(['15 : 5 = [3]-mal', '40 → 20 → 10 → 5'])],
      ['Beim Verdoppeln genauso: Zähl, wie oft die Zeit hineinpasst.', big(['[3]-mal verdoppeln', '5 → 10 → 20 → 40'])]
    ],
    zeig: [
      ['Ein Stoff hat 8 Tage Halbwertszeit: Alle 8 Tage ist noch die Hälfte da. Am Anfang sind es 80 g.', big('80 g')],
      ['Wie viel ist nach 24 Tagen da? Teile die Zeit durch die Halbwertszeit: 24 : 8 = 3.', big('24 : 8 = [3]')],
      ['Es wird also dreimal halbiert: 80, 40, 20, 10.', reihe('80', '40', '20', '10')],
      ['Kurz geschrieben: 80 · 0,5³ = 10. Nach 24 Tagen sind noch 10 g da.', big('80 · 0,5^{3} = 10')]
    ],
    anders: [
      ['Nimm ein Blatt Papier und reiß es in der Mitte durch. Eine Hälfte legst du weg.', { k: 'bars', rows: [[1, 2]] }],
      ['Vom Rest reißt du wieder die Hälfte ab. Jetzt hast du ein Viertel.', { k: 'bars', rows: [[1, 2], [1, 4]] }],
      ['Noch einmal: ein Achtel. Es wird immer weniger, aber nie nichts.', { k: 'bars', rows: [[1, 2], [1, 4], [1, 8]] }],
      ['Die Halbwertszeit sagt, wie lange du bis zum nächsten Reißen wartest.', reihe('1', '{1/2}', '{1/4}', '{1/8}')]
    ],
    gen: [
      (s, r) => {
        const [wer, T, u] = aus(r, [['Koffein halbiert sich etwa alle', 5, 'Stunden'], ['Ein Medikament halbiert sich alle', 4, 'Stunden'], ['Radioaktives Jod halbiert sich etwa alle', 8, 'Tage'], ['Ein Wirkstoff halbiert sich alle', 6, 'Stunden']]), n = z(r, 2, 2 + s), k = 5 * z(r, 1, 6), a = k * 2 ** n, dat = u === 'Tage' ? 'Tagen' : u;
        if (s === 1) return zahl(`${wer} ${T} ${u}. Am Anfang sind es ${a} mg. Wie viel ist nach ${n * T} ${dat} noch da?`, k, 'mg', `Wie oft passen ${T} ${u} in ${n * T} ${u}?`, `In ${n * T} ${dat} steckt die Halbwertszeit ${n}-mal: ${n * T} : ${T} = ${n}. Jedes Mal bleibt die Hälfte vom Rest: ${[...Array(n + 1)].map((_, i) => a / 2 ** i).join(' → ')} mg.`, reihe(`${a}`, '…', '?'), { fallen: [[a / 2, 'ablesen', `Das ist der Rest nach ${T} ${dat}. Es geht noch weiter.`], [rund(a / (2 * n), 1), 'operation', `${n}-mal halbieren heißt nicht durch ${2 * n}. Halbiere Schritt für Schritt.`], [0, 'regel', 'Ganz weg ist es nie. Bei jeder Halbierung bleibt die Hälfte vom Rest übrig.'], [a - k, 'begriff', 'So viel ist schon abgebaut. Gefragt ist der Rest.']], schritte: [['Wie oft wird halbiert?', n], ['Wie viel ist nach der ersten Halbierung da?', a / 2], ['Und am Ende?', k]] });
        if (s === 2) return zahl(`${wer} ${T} ${u}. Wie lange dauert es, bis von ${a} mg noch ${k} mg übrig sind?`, n * T, u, 'Halbiere so lange, bis du ankommst. Zähle mit.', `Halbiere, bis du bei ${k} bist: ${[...Array(n + 1)].map((_, i) => a / 2 ** i).join(' → ')}. Das sind ${n} Halbierungen. Jede dauert ${T} ${u}: ${n} · ${T} = ${n * T} ${u}.`, reihe(`${a}`, '…', `${k}`), { fallen: [[n, 'schritt', `So oft wird halbiert. Jede Halbierung dauert ${T} ${u}.`], [(n + 1) * T, 'ablesen', 'Du hast die Zahlen gezählt. Es zählen die Halbierungen dazwischen.'], [2 ** n * T, 'operation', `Auf ein ${{ 4: 'Viertel', 8: 'Achtel', 16: 'Sechzehntel' }[2 ** n]} heißt nicht ${2 ** n}-mal die Zeit. Zähle die Halbierungen.`]], schritte: [['Wie oft musst du halbieren?', n], [`Wie lange dauert das, wenn jede Halbierung ${T} ${u} braucht?`, n * T]] });
        const t = n * T - z(r, 1, T - 1), A = 10 * z(r, 8, 40), x = A * .5 ** (t / T); return rzahl(`${wer} ${T} ${u}. ${A} mg: Rest nach ${t} ${dat}?`, x, 1, 'mg', `Wie oft wird halbiert? Rechne ${t} : ${T}. Das darf krumm sein.`, `Zeit durch Halbwertszeit sagt, wie oft halbiert wird: ${t} : ${T} ${gl(t / T, 2)}. Diese Zahl kommt in die Hochzahl, auch wenn sie krumm ist: ${A} · 0,5^{${t} : ${T}} ≈ ${de(x, 1)} mg.`, reihe(`${A}`, '…', '?'), { fallen: [[A * .5 ** t, 'schritt', `Es wird nicht in jeder Einheit halbiert. Teile ${t} zuerst durch ${T}.`], [A * .5 ** Math.floor(t / T), 'schritt', 'Du hast ganze Halbierungen gezählt. Ein Stück Zeit fehlt noch.'], [A * .5 ** Math.ceil(t / T), 'schritt', 'So lange dauert es nicht ganz. Die Hochzahl ist krumm.'], [A * .5 * t / T, 'operation', 'Die Zahl der Halbierungen gehört in die Hochzahl.']], schritte: [[`Wie viel ist ${t} : ${T}?${Number.isInteger(t * 1000 / T) ? '' : ' Runde auf drei Nachkommastellen.'}`, rund(t / T, 3)], `Tippe ein: ${A} · 0,5 hoch (${t} : ${T}). Was kommt gerundet heraus?`] });
      },
      (s, r) => {
        const T = z(r, 2, 6), n = z(r, 2, 2 + s), a = 10 * z(r, 1, 9), x = a * 2 ** n;
        if (s === 1) return zahl(`${a} Hefezellen verdoppeln sich alle ${T} Stunden. Wie viele sind es nach ${n * T} Stunden?`, x, '', `Wie oft passen ${T} Stunden in ${n * T} Stunden?`, `Die Zeit zum Verdoppeln passt ${n}-mal in ${n * T} Stunden: ${n * T} : ${T} = ${n}. Also ${n}-mal mal 2: ${a} · 2^{${n}} = ${a} · ${2 ** n} = ${x}.`, reihe(`${a}`, ...(n > 2 ? [`${2 * a}`] : []), '…', '?'), { fallen: [[a * 2 ** (n * T), 'schritt', `Verdoppelt wird alle ${T} Stunden, nicht jede Stunde.`], [a * 2 * n, 'operation', `${n}-mal verdoppeln heißt nicht mal ${2 * n}. Verdopple Schritt für Schritt.`], [2 * a, 'ablesen', `Das ist der Stand nach ${T} Stunden.`]], schritte: [['Wie oft wird verdoppelt?', n], [`Wie viel ist 2^{${n}}?`, 2 ** n], [`Und das mal ${a}?`, x]] });
        if (s === 2) return zahl(`${a} Hefezellen verdoppeln sich alle ${T} Stunden. Nach wie vielen Stunden sind es ${tsd(x)}?`, n * T, 'Stunden', 'Verdopple so lange, bis du ankommst. Zähle mit.', `Aus ${a} werden ${tsd(x)}: Das ist das ${2 ** n}-Fache. ${2 ** n} = 2^{${n}}, also wurde ${n}-mal verdoppelt. Jedes Mal dauert ${T} Stunden: ${n} · ${T} = ${n * T} Stunden.`, reihe(`${a}`, '…', tsd(x)), { fallen: [[n, 'schritt', `So oft wird verdoppelt. Jedes Mal dauert ${T} Stunden.`], [2 ** n * T, 'operation', 'Zähle die Verdopplungen, nicht das Vielfache.'], [x / a, 'schritt', 'Das ist das Vielfache. Wie oft musst du dafür verdoppeln?']], schritte: [[`Wie viel ist ${tsd(x)} : ${a}?`, 2 ** n], ['Wie oft musst du dafür verdoppeln?', n], ['Wie viele Stunden sind das?', n * T]] });
        return zahl(`In ${n * T} Stunden werden aus ${a} Zellen ${tsd(x)}. Wie lang ist die Verdopplungszeit?`, T, 'Stunden', 'Auf das Wievielfache wachsen sie? Wie oft wurde dafür verdoppelt?', `Aus ${a} werden ${tsd(x)}: Das ist das ${2 ** n}-Fache. ${2 ** n} = 2^{${n}}, also wurde ${n}-mal verdoppelt. Die ${n * T} Stunden verteilen sich darauf: ${n * T} : ${n} = ${T} Stunden.`, reihe(`${a}`, '…', tsd(x)), { fallen: [[n, 'schritt', 'So oft wurde verdoppelt. Teile die ganze Zeit durch diese Zahl.'], [rund(n * T / 2 ** n, 2), 'operation', `Das ${2 ** n}-Fache sind nicht ${2 ** n} Verdopplungen.`], [n * T / 2, 'regel', 'Die halbe Zeit passt nur bei zwei Verdopplungen.']], schritte: [[`Wie viel ist ${tsd(x)} : ${a}?`, 2 ** n], ['Wie oft wurde verdoppelt?', n], [`Wie viel ist ${n * T} : ${n}?`, T]] });
      }
    ]
  });

  const TEE = { a: 80, q: .5, G: 20, top: 90, xl: 'Schritt', u: '°C' }, KAKAO = { a: 70, q: .8, G: 20, top: 80, xl: 'Schritt', u: '°C' };
  Fertig('exponential.grenze', {
    merk: 'Rechne mit dem Abstand zur Grenze: Er schrumpft mit dem Faktor. Dann die Grenze wieder dazu.',
    clip: [
      ['Dein Tee kühlt ab. Aber nie kälter als das Zimmer!', dial('iter', 0, TEE)],
      ['Tee 80 Grad, Zimmer 20 Grad. Der Abstand ist 60 Grad.', big('80 − 20 = [60]')],
      ['Messungen zeigen: Alle 10 Minuten halbiert sich dieser Abstand.', reihe('60', '30', '15')],
      ['Wie warm ist der Tee also nach 10 Minuten?', big(['Abstand: 30', 'Tee: ?']), { frage: ['40 Grad', '50 Grad'], ok: 1 }],
      ['50 Grad! 20 plus 30. Halbiert wird der Abstand, nicht die 80.', dial('iter', 0, TEE, 1)],
      ['Nach 20 Minuten: 20 plus 15, also 35 Grad.', dial('iter', 1, TEE, 2)],
      ['Der Abstand geht gegen 0. Die 20 ist die Grenze.', dial('iter', 2, TEE, 8)],
      ['Als Formel: Grenze plus Abstand mal 0,5 hoch Schritte.', big(['y = 20 + 60 · 0,5^{x}', 'Grenze + Abstand'])]
    ],
    zeig: [
      ['Kakao ist 70 °C heiß, das Zimmer hat 20 °C. Der Abstand schrumpft alle 10 Minuten um 20 %.', dial('iter', 0, KAKAO)],
      ['Wie warm ist er nach 20 Minuten? Erst der Abstand zur Grenze: 70 − 20 = 50.', big('70 − 20 = [50]')],
      ['20 % weniger heißt: 80 % bleiben. Der Abstand wird alle 10 Minuten mit 0,8 malgenommen.', big('· 0,8')],
      ['20 Minuten sind zwei Schritte: 50 · 0,8 · 0,8 = 32.', reihe('50', '40', '32')],
      ['Die Grenze kommt wieder dazu: 20 + 32 = 52. Der Kakao hat 52 °C.', dial('iter', 2, KAKAO)]
    ],
    anders: [
      ['Du stehst 8 m vor einer Wand. Jeder Schritt halbiert den Abstand: 8, 4, 2, 1.', reihe('8', '4', '2', '1')],
      ['Du kommst der Wand immer näher. Durch die Wand gehst du nie.', { k: 'nl', min: 0, max: 8, step: 1, marks: { 0: 'Wand', 1: '3.', 2: '2.', 4: '1.' } }],
      ['Die Wand ist die Grenze. Bei heißem Tee ist die Zimmertemperatur die Wand.', dial('iter', 6, TEE)]
    ],
    gen: [
      (s, r) => {
        if (s < 3) {
          const G = aus(r, [18, 20, 22]), q = s === 1 ? .5 : aus(r, [.7, .8, .6]), D = s === 1 ? 4 * z(r, 10, 18) : 10 * z(r, 4, 7), n = s === 1 ? z(r, 1, 2) : 2, x = rund(G + D * q ** n), pz = rund(100 * (1 - q));
          return zahl(`Kakao ist ${G + D} °C heiß, das Zimmer hat ${G} °C. Der Abstand ${q === .5 ? 'halbiert sich alle 10 Minuten' : `schrumpft alle 10 Minuten um ${pz} %`}. Wie warm ist er nach ${10 * n} Minuten?`, x, '°C', 'Wie groß ist der Abstand zur Zimmertemperatur am Anfang?', `Nur der Abstand zum Zimmer schrumpft: ${G + D} − ${G} = ${D}.${q === .5 ? '' : ` Um ${pz} % weniger heißt mal ${de(q)}.`} Nach ${10 * n} Minuten: ${D}${` · ${de(q)}`.repeat(n)} = ${de(rund(D * q ** n))}. Dazu die ${G} vom Zimmer: ${de(x)} °C.`, tab(['', '°C'], ['Kakao', `${G + D}`], ['Zimmer', `${G}`]), {
            fallen: [[rund((G + D) * q ** n), 'regel', `So würde er auf 0 °C abkühlen. Rechne mit dem Abstand zu ${G} °C.`], [rund(D * q ** n), 'schritt', 'Das ist der Abstand zum Zimmer. Die Zimmertemperatur kommt noch dazu.'], ...(q !== .5 ? [[rund(G + D * (1 - q) ** n), 'begriff', `Um ${pz} % weniger heißt: ${100 - pz} % bleiben.`]] : []), ...(n > 1 ? [[rund(G + D * q), 'ablesen', 'Das ist die Temperatur nach 10 Minuten.']] : [])],
            schritte: [['Wie groß ist der Abstand am Anfang?', D], [`Wie groß ist der Abstand nach ${10 * n} Minuten?`, rund(D * q ** n)], ['Wie warm ist der Kakao dann?', x]]
          });
        }
        const G = 50 * z(r, 10, 19), D = 100 * z(r, 2, 4), q = aus(r, [.9, .8, .7, .6]), n = z(r, 3, 6), a = G - D, x = G - D * q ** n, pz = rund(100 * (1 - q));
        return rzahl(`Im Teich leben höchstens ${tsd(G)} Fische, jetzt ${a}. Der Abstand zu ${tsd(G)} sinkt jährlich um ${pz} %. Fische nach ${n} Jahren?`, x, 0, '', `Wie viele Fische fehlen am Anfang bis ${tsd(G)}?`, `Bis zur Grenze fehlen ${tsd(G)} − ${a} = ${D} Fische. ${pz} % weniger heißt: Der Abstand wird jedes Jahr mit ${de(q)} malgenommen. Nach ${n} Jahren fehlen noch ${D} · ${de(q)}^{${n}}. Also ${tsd(G)} − ${D} · ${de(q)}^{${n}} ${Math.abs(rund(x, 0) - x) < 1e-9 ? '=' : '≈'} ${tsd(rund(x, 0))} Fische.`, { k: 'dial', v: 'iter', o: { a, q, G, top: G * 1.15, xl: 'Jahr', max: 2 }, at: 0 }, { tr: '', fallen: [[D * q ** n, 'schritt', 'So viele fehlen dann noch bis zur Grenze. Gefragt ist die Zahl der Fische.'], [a * (1 + pz / 100) ** n, 'regel', 'Nicht die Fische wachsen um diesen Anteil. Der Abstand zur Grenze schrumpft.'], [G - D * (1 - q) ** n, 'begriff', `Um ${pz} % weniger heißt: ${100 - pz} % vom Abstand bleiben.`], [a * q ** n, 'regel', 'So würden es weniger Fische. Der Abstand zur Grenze schrumpft.']], schritte: [['Wie viele Fische fehlen am Anfang bis zur Grenze?', D], ['Welcher Faktor gehört zum Abstand?', q], `Tippe ein: ${G} − ${D} · ${de(q)} hoch ${n}. Was kommt gerundet heraus?`] });
      },
      (s, r) => {
        const auf = s > 1 && r() < .5, G = 5 * z(r, 2, 12), D = auf ? 5 * z(r, 1, G / 5 - 1) : 5 * z(r, 2, 12), q = aus(r, [.5, .8, .9, .7]), st = auf ? G - D : G + D, f = `${G} ${auf ? '−' : '+'} ${D} · ${de(q)}^{t}`, start = s === 2 ? r() < .6 : s === 3 && r() < .4;
        if (s === 3 && !start) { const n = 2, x = rund(auf ? G - D * q ** n : G + D * q ** n); return zahl(`Ein Bestand folgt y = ${f}. Wie groß ist y bei t = 2?`, x, '', `Rechne zuerst ${de(q)} mal ${de(q)}. Dann mal ${D}.`, `Reihenfolge: erst hoch, dann mal, dann ${auf ? 'minus' : 'plus'}. ${de(q)}^{2} = ${de(q * q)}. Dann ${D} · ${de(q * q)} = ${de(rund(D * q * q))}. Zuletzt ${G} ${auf ? '−' : '+'} ${de(rund(D * q * q))} = ${de(x)}.`, big(`y = ${f}`), { fallen: [[rund((auf ? G - D : G + D) * q * q), 'vorrang', `Erst hoch, dann mal ${D}, dann ${auf ? 'minus' : 'plus'}. Die ${G} bleibt allein.`], [rund(auf ? G - D * q * 2 : G + D * q * 2), 'operation', 'Hoch 2 heißt mal sich selbst, nicht mal 2.'], [rund(D * q * q), 'schritt', `Das ist der Abstand zur Grenze. Die ${G} fehlt noch.`]].filter(([v]) => v >= 0), schritte: [[`Wie viel ist ${de(q)}^{2}?`, rund(q * q)], [`Und das mal ${D}?`, rund(D * q * q)], [`Rechne ${G} ${auf ? 'minus' : 'plus'} das.`, x]] }); }
        return zahl(start ? `Ein Bestand folgt y = ${f}. Wie groß ist er am Anfang, bei t = 0?` : `Ein Bestand folgt y = ${f}. Welcher Zahl nähert er sich nach sehr langer Zeit?`, start ? st : G, '', start ? 'Jede Zahl hoch 0 ist 1.' : `Was wird aus ${de(q)}^{t}, wenn t riesig wird?`, start ? `Bei t = 0 wurde noch nicht mit ${de(q)} malgenommen: ${de(q)}^{0} = 1. Der Abstand ist noch ganz da: ${G} ${auf ? '−' : '+'} ${D} · 1 = ${st}.` : `${de(q)} ist kleiner als 1. Jedes Malnehmen macht ${de(q)}^{t} kleiner, es kommt der 0 immer näher. Der Abstand ${D} · ${de(q)}^{t} schrumpft also weg. Übrig bleibt die Grenze ${G}.`, big(`y = ${f}`), { fallen: start ? [[G, 'begriff', 'Das ist die Grenze am Ende. Setze t = 0 ein.'], [D, 'begriff', 'Das ist der Abstand zur Grenze am Anfang.'], [rund(auf ? G - D * q : G + D * q), 'ablesen', 'Das ist der Wert bei t = 1.']] : [[st, 'begriff', 'Das ist der Wert am Anfang. Gefragt ist das Ende.'], [0, 'regel', 'Der hintere Teil geht gegen 0. Aber der vordere Teil bleibt stehen.'], [D, 'begriff', 'Das ist der Abstand am Anfang. Er schrumpft weg.']], schritte: start ? [[`Wie viel ist ${de(q)}^{0}?`, 1], [`Wie viel ist ${G} ${auf ? 'minus' : 'plus'} ${D}?`, st]] : [[`Welcher Zahl nähert sich ${de(q)}^{t} für riesige t?`, 0], ['Welche Zahl bleibt dann übrig?', G]] });
      }
    ]
  });

  // ---------- Potenzen und Logarithmen ----------
  const UN = n => [...`${n}`].map(c => '₀₁₂₃₄₅₆₇₈₉'[c]).join(''), pot = (b, n) => `${b}^{${mi(n)}}`, lang = (b, n) => Array(n).fill(b).join(' · ');
  Fertig('potenzen.mal', {
    merk: 'Gleiche Basis: Mal heißt Hochzahlen plus, geteilt heißt Hochzahlen minus.',
    clip: [
      ['2 hoch 3 mal 2 hoch 4: Wie rechnest du das schnell?', big('2^{3} · 2^{4}')],
      ['Die 2 unten heißt Basis. Die Hochzahl zählt, wie oft sie als Faktor dasteht.', big('2^{3} = 2 · 2 · 2')],
      ['Schreib beide lang: erst drei Zweien, dann vier Zweien.', big(['2 · 2 · 2', '· 2 · 2 · 2 · 2'])],
      ['Wie viele Zweien sind das zusammen?', big(['2 · 2 · 2', '· 2 · 2 · 2 · 2', '= 2^{?}']), { frage: ['12 Zweien', '7 Zweien'], ok: 1 }],
      ['7! Drei plus vier. Die Hochzahlen werden addiert, nicht malgenommen.', big('2^{3} · 2^{4} = 2^{[7]}')],
      ['Beim Teilen kürzt du: Von fünf Zweien fallen zwei weg. Drei bleiben.', big(['{2 · 2 · 2 · 2 · 2/2 · 2}', '2^{5} : 2^{2} = 2^{[3]}'])],
      ['Gleiche Basis: Mal heißt Hochzahlen plus, geteilt heißt minus.', tab(['gleiche Basis', 'Hochzahlen'], ['mal', 'plus'], ['geteilt', 'minus'])]
    ],
    zeig: [
      ['Schreibe 5³ · 5² als eine Potenz von 5.', big('5^{3} · 5^{2}')],
      ['Lang geschrieben: Erst drei Fünfen, dann zwei Fünfen.', big(['5 · 5 · 5', '· 5 · 5'])],
      ['Das sind 3 + 2 = 5 Fünfen. Also 5³ · 5² = 5⁵.', big('5^{3} · 5^{2} = 5^{[5]}')],
      ['Jetzt rückwärts: 5⁵ : 5². Von fünf Fünfen kürzt du zwei weg. Es bleiben 5 − 2 = 3 Fünfen.', big(['{5 · 5 · 5 · 5 · 5/5 · 5}', '= 5^{[3]}'])],
      ['Ergebnis: 5³ · 5² = 5⁵ und 5⁵ : 5² = 5³. Mal heißt Hochzahlen plus, geteilt heißt minus.', big(['5^{3} · 5^{2} = 5^{5}', '5^{5} : 5^{2} = 5^{3}'])]
    ],
    anders: [
      ['Denk an Zehner: 100 hat 2 Nullen, 1000 hat 3 Nullen.', tab(['Zahl', 'Potenz'], ['100', '10^{2}'], ['1000', '10^{3}'])],
      ['100 · 1000 = 100 000. Das hat 5 Nullen. Die Nullen werden zusammengezählt.', big('2 + 3 = 5')],
      ['Rückwärts: 100 000 : 100 = 1000. Zwei Nullen fallen weg.', big('10^{5} : 10^{2} = 10^{3}')]
    ],
    gen: [
      (s, r) => {
        const b = s === 3 ? aus(r, ['x', 'a', 'y']) : aus(r, [2, 3, 5, 7, 10]), m = z(r, 2, 4 + s), n = z(r, 2, 4 + s), k = s === 1 ? 0 : s === 2 ? z(r, 0, 1) : z(r, 2, 3), l = z(r, 1, 4);
        const [t, e, f, w] = [[`${pot(b, m)} · ${pot(b, n)}`, m + n, [[m * n, 'regel', 'Beim Malnehmen werden die Hochzahlen addiert, nicht malgenommen.'], [Math.abs(m - n), 'regel', 'Abgezogen wird beim Teilen. Hier steht ein Mal.']], `Lang geschrieben stehen erst ${m} Faktoren ${b} da, dann noch ${n}. Zusammen sind es ${m} + ${n} = ${m + n} Faktoren`], [`${pot(b, m + n)} : ${pot(b, n)}`, m, [[rund((m + n) / n, 2), 'regel', 'Beim Teilen werden die Hochzahlen abgezogen, nicht geteilt.'], [m + 2 * n, 'regel', 'Addiert wird beim Malnehmen. Hier steht ein Geteilt.']], `Als Bruch stehen oben ${m + n} Faktoren ${b}, unten ${n}. Du kürzt ${n} weg. Es bleiben ${m + n} − ${n} = ${m}`],
          [`${pot(b, m)} · ${b} · ${pot(b, n)}`, m + n + 1, [[m + n, 'ablesen', `Das ${b} in der Mitte zählt auch. Es ist ${b} hoch 1.`], [m * n, 'regel', 'Beim Malnehmen werden die Hochzahlen addiert, nicht malgenommen.']], `${b} allein ist ein Faktor, also ${b} hoch 1. Zähle alle Faktoren zusammen: ${m} + 1 + ${n} = ${m + n + 1}`], [`${pot(b, m + l)} · ${pot(b, n)} : ${pot(b, l)}`, m + n, [[m + n + 2 * l, 'vorzeichen', 'Beim Teilen wird die Hochzahl abgezogen.'], [m + l + n, 'schritt', 'Das Teilen am Ende fehlt noch.'], [(m + l) * n - l, 'regel', 'Beim Malnehmen werden die Hochzahlen addiert, nicht malgenommen.']], `Beim Mal kommen Faktoren dazu, beim Geteilt kürzen sich welche weg: ${m + l} + ${n} − ${l} = ${m + n}`]][k];
        return zahl(`Schreibe ${t} als eine Potenz von ${b}. Welche Hochzahl gehört hin?`, e, '', k === 1 ? 'Wie viele Faktoren bleiben nach dem Kürzen übrig?' : 'Schreibe es lang. Wie viele gleiche Faktoren sind es?', `${w}. Also ${pot(b, e)}.`, big([t, `= ${b}^{?}`]), { fallen: f, ...(k > 1 ? { schritte: k === 2 ? [[`${b} allein ist ${b} hoch wie viel?`, 1], ['Zähle alle drei Hochzahlen zusammen.', e]] : [['Erst das Malnehmen: Welche Hochzahl entsteht?', m + l + n], ['Dann das Teilen: Welche Hochzahl bleibt?', e]] } : { schritte: k ? [['Wie viele Faktoren stehen vorn?', m + n], ['Wie viele fallen weg?', n], ['Wie viele bleiben?', e]] : [['Wie viele Faktoren hat die erste Potenz?', m], ['Und die zweite?', n], ['Wie viele sind es zusammen?', e]] }) });
      },
      (s, r) => {
        if (s === 1) { const b = aus(r, [2, 3, 10]), m = z(r, 1, 2), n = z(r, 1, b === 2 ? 3 : 2), x = b ** (m + n); return zahl(`Rechne aus: ${pot(b, m)} · ${pot(b, n)}`, x, '', 'Fasse zuerst zu einer Potenz zusammen.', `Gleiche Basis: Beim Malnehmen zählst du die Faktoren zusammen, ${m} + ${n} = ${m + n}. ${pot(b, m + n)} = ${lang(b, m + n)} = ${tsd(x)}.`, big(`${pot(b, m)} · ${pot(b, n)}`), { fallen: [[b * (m + n), 'vorrang', `${b} hoch ${m + n} heißt ${lang(b, m + n)}, nicht ${b} · ${m + n}.`], [(2 * b) ** (m + n), 'regel', 'Die Basis bleibt gleich. Addiert werden die Hochzahlen.'], [b ** m + b ** n, 'operation', 'Hier wird malgenommen, nicht addiert.'], [m + n, 'schritt', 'Das ist die Hochzahl. Rechne die Potenz noch aus.']], schritte: [['Welche Hochzahl entsteht?', m + n], [`Wie viel ist ${pot(b, m + n)}?`, x]] }); }
        if (s === 2) { const b = aus(r, [2, 3, 5]), e = z(r, 1, b === 2 ? 5 : b === 3 ? 4 : 3), n = z(r, 5, 12), x = b ** e; return zahl(`Rechne geschickt: ${pot(b, n + e)} : ${pot(b, n)}`, x, '', 'Ziehe zuerst die Hochzahlen ab. Dann wird die Zahl klein.', `Gleiche Basis: Beim Teilen kürzen sich ${n} Faktoren weg. Es bleiben ${n + e} − ${n} = ${e}. ${pot(b, e)} = ${x}.`, big(`${pot(b, n + e)} : ${pot(b, n)}`), { fallen: [[e, 'schritt', 'Das ist die Hochzahl. Rechne die Potenz noch aus.'], [b * e, 'vorrang', `${b} hoch ${e} heißt nicht ${b} mal ${e}.`], [1, 'regel', 'Die Basis kürzt sich nicht ganz weg. Es bleiben einige Faktoren.']], schritte: [[`Wie viel ist ${n + e} − ${n}?`, e], [`Wie viel ist ${pot(b, e)}?`, x]] }); }
        const [a, b] = aus(r, [[2, 5], [4, 25], [2, 3], [2, 4], [3, 4], [2, 6], [3, 5], [5, 20], [4, 3], [2, 50]]), n = z(r, 3, 9); return zahl(`Fasse zusammen: ${pot(a, n)} · ${pot(b, n)} ist eine Potenz mit der Hochzahl ${n}. Wie heißt die Basis?`, a * b, '', `Bilde ${n} Paare aus je einer ${a} und einer ${b}.`, `Beide Potenzen haben ${n} Faktoren. Beim Malnehmen ist die Reihenfolge egal. Bilde also ${n} Paare ${a} · ${b} = ${a * b}. Das ist ${pot(a * b, n)}.`, big([`${pot(a, n)} · ${pot(b, n)}`, `= ?^{${n}}`]), { fallen: [[a + b, 'operation', 'Jedes Paar wird malgenommen, nicht addiert.'], [2 * n, 'regel', 'Das wäre die Hochzahl bei gleicher Basis. Hier sind die Basen verschieden.']], schritte: [[`Wie viel ergibt ein Paar aus ${a} und ${b}?`, a * b]] });
      }
    ]
  });

  Fertig('potenzen.hoch', {
    merk: 'Potenz hoch Zahl: Hochzahlen malnehmen. In der Klammer wird jeder Faktor hoch genommen.',
    clip: [
      ['Hoch und noch mal hoch. Was passiert da?', big('(2^{3})^{2}')],
      ['Hoch 2 heißt: das Ganze mal sich selbst.', big(['(2^{3})^{2}', '= 2^{3} · 2^{3}'])],
      ['Wie viele Zweien sind das?', big(['2^{3} · 2^{3}', '= 2^{?}']), { frage: ['5 Zweien', '6 Zweien'], ok: 1 }],
      ['6! Zweimal drei Zweien. Bei 5 hättest du 3 und 2 addiert.', big(['2 · 2 · 2', '· 2 · 2 · 2', '= 2^{[6]}'])],
      ['Darum: Hochzahlen malnehmen. Addiert wird bei Potenz mal Potenz.', tab(['', 'Hochzahl'], ['(2^{3})^{2}', '3 · 2 = 6'], ['2^{3} · 2^{2}', '3 + 2 = 5'])],
      ['Neue Aufgabe: 5x in Klammern, hoch 2. Schreib es lang.', big(['(5x)^{2}', '= 5x · 5x'])],
      ['5 mal 5 ist 25, x mal x ist x hoch 2. Jeder Faktor wird hoch genommen.', big('(5x)^{2} = [25]x^{2}')]
    ],
    zeig: [
      ['Schreibe (5²)³ als eine Potenz.', big('(5^{2})^{3}')],
      ['Hoch 3 heißt: 5² mal 5² mal 5².', big('5^{2} · 5^{2} · 5^{2}')],
      ['Das sind 3-mal 2 Fünfen, also 6.', big('2 · 3 = 6')],
      ['Ergebnis: 5 hoch 6.', big('(5^{2})^{3} = 5^{6}')]
    ],
    anders: [
      ['Du suchst (x³)⁴. Denk an Eierkartons: Jedes Ei ist ein Faktor x. x³ ist eine Reihe mit 3 Eiern.', { k: 'rects', list: [{ w: 3, h: 1, lw: '3', lh: '1' }] }],
      ['Das Ganze hoch 4: Du hast 4 solche Reihen. Das sind 4 · 3 = 12 Eier.', { k: 'rects', list: [{ w: 3, h: 4, lw: '3', lh: '4' }] }],
      ['12 Eier sind 12 Faktoren x. Also (x³)⁴ = x¹².', big('(x^{3})^{4} = x^{12}')]
    ],
    gen: [
      (s, r) => {
        const b = s === 1 ? aus(r, [2, 3, 5, 10]) : aus(r, ['x', 'a', 2, 7]), m = z(r, 2, 3 + s), n = z(r, 2, 2 + s), l = z(r, 2, 6), q = s === 3, e = m * n + (q ? l : 0), t = `(${pot(b, m)})^{${n}}${q ? ` · ${pot(b, l)}` : ''}`;
        return zahl(`Schreibe ${t} als eine Potenz von ${b}. Welche Hochzahl gehört hin?`, e, '', `Hoch ${n} heißt: ${n}-mal dasselbe. Wie viele Faktoren sind es?`, `Hoch ${n} heißt: ${pot(b, m)} steht ${n}-mal als Faktor da. Das sind ${n}-mal je ${m} Faktoren ${b}: ${m} · ${n} = ${m * n}${q ? `. Mal ${pot(b, l)} bringt ${l} Faktoren dazu: ${m * n} + ${l} = ${e}` : ''}. Also ${pot(b, e)}.`, big([t, `= ${b}^{?}`]), { fallen: [[m + n + (q ? l : 0), 'regel', 'Addiert wird bei Potenz mal Potenz. Bei Potenz hoch Zahl nimmst du mal.'], [m ** n + (q ? l : 0), 'regel', `Rechne ${m} · ${n}, nicht ${m} hoch ${n}.`], ...(q ? [[m * n * l, 'regel', 'Beim Mal am Ende werden die Hochzahlen addiert.'], [m * n, 'schritt', `Die Klammer stimmt. Das Mal ${b} hoch ${l} fehlt noch.`]] : [])], schritte: [[`Wie viele Faktoren sind ${n}-mal je ${m} Stück?`, m * n], ...(q ? [[`Und ${l} weitere dazu?`, e]] : [])] });
      },
      (s, r) => {
        if (s === 1) { const [b, m, n] = aus(r, [[2, 2, 2], [2, 3, 2], [2, 2, 3], [3, 2, 2], [10, 2, 2], [10, 2, 3], [10, 3, 2], [2, 1, 4], [2, 4, 2], [5, 1, 3]]), x = b ** (m * n); return zahl(`Rechne aus: (${pot(b, m)})^{${n}}`, x, '', 'Rechne zuerst die Klammer aus oder nimm die Hochzahlen mal.', `Hoch ${n} heißt: ${pot(b, m)} steht ${n}-mal als Faktor da. Das sind ${m} · ${n} = ${m * n} Faktoren ${b}. ${pot(b, m * n)} = ${tsd(x)}.`, big(`(${pot(b, m)})^{${n}}`), { fallen: [[b ** (m + n), 'regel', 'Hier wurden die Hochzahlen addiert. Bei Potenz hoch Zahl nimmst du mal.'], [b ** m * n, 'vorrang', `Hoch ${n} heißt nicht mal ${n}.`], [b * m * n, 'vorrang', 'Hoch ist etwas anderes als mal.'], [m * n, 'schritt', 'Das ist die Hochzahl. Rechne die Potenz noch aus.']], schritte: [['Wie viel ist die Klammer?', b ** m], [`Und das hoch ${n}?`, x]] }); }
        const c = z(r, 2, s === 2 ? 5 : 4), m = z(r, 2, 5), n = s === 2 ? 2 : z(r, 2, 3), x = c ** n, inn = `${c}x${s === 2 && r() < .5 ? '' : `^{${m}}`}`; return zahl(`Löse die Klammer auf: (${inn})^{${n}}. Welche Zahl steht dann vor dem x?`, x, '', `Hoch ${n} gilt für alles in der Klammer, auch für die ${c}.`, `Hoch ${n} heißt: Die ganze Klammer steht ${n}-mal als Faktor da. Die ${c} steht also auch ${n}-mal da: ${lang(c, n)} = ${x}.`, big(`(${inn})^{${n}}`), { fallen: [[c, 'regel', `Die Hochzahl gilt auch für die ${c}.`], [c * n, 'vorrang', `${c} hoch ${n} heißt nicht ${c} mal ${n}.`]], schritte: [[`Wie viel ist ${pot(c, n)}?`, x]] });
      }
    ]
  });

  Fertig('potenzen.negativ', {
    merk: 'Minus in der Hochzahl heißt: 1 geteilt durch die Potenz ohne Minus. Hoch 0 ergibt 1.',
    clip: [
      ['2 hoch minus 3. Ist das eine negative Zahl?', big('2^{−3}')],
      ['Schau die Reihe an: 8, 4, 2. Hochzahl um 1 kleiner heißt: geteilt durch 2.', reihe('2^{3} = 8', '2^{2} = 4', '2^{1} = 2')],
      ['Noch einmal geteilt durch 2: Was ist 2 hoch 0?', reihe('2^{1} = 2', '2^{0} = ?'), { frage: ['0', '1'], ok: 1 }],
      ['1! Denn 2 durch 2 ist 1. Hoch 0 ergibt 1, nicht 0.', reihe('2^{1} = 2', '2^{0} = 1')],
      ['Teile weiter durch 2: ein halb, ein Viertel, ein Achtel.', tab(['2^{−1}', '2^{−2}', '2^{−3}'], ['{1/2}', '{1/4}', '{1/8}'])],
      ['2 hoch minus 3 ist ein Achtel. Klein, aber positiv!', big('2^{−3} = {1/8}')],
      ['Unten steht 2 hoch 3. Minus in der Hochzahl heißt also: 1 durch die Potenz.', big('2^{−3} = {1/2³}')]
    ],
    zeig: [
      ['Wie viel ist 5 hoch minus 2?', big('5^{−2}')],
      ['Das Minus sagt: 1 geteilt durch die Potenz ohne Minus. Hier also 1 durch 5².', big('5^{−2} = {1/5²}')],
      ['5² ist 25. Also ein Fünfundzwanzigstel.', big('5^{−2} = {1/25}')],
      ['Als Dezimalzahl sind das 0,04. Die Zahl ist klein, aber positiv.', big('{1/25} = 0,04')]
    ],
    anders: [
      ['Nimm Zehner. Bei jedem Schritt wandert das Komma nach links.', reihe('10^{2} = 100', '10^{1} = 10', '10^{0} = 1')],
      ['Es geht weiter: 0,1, dann 0,01, dann 0,001.', reihe('10^{−1} = 0,1', '10^{−2} = 0,01', '10^{−3} = 0,001')],
      ['10 hoch minus 3 ist ein Tausendstel. So groß ist 1 mm von einem Meter.', big('10^{−3} = {1/1000}')]
    ],
    gen: [
      (s, r) => {
        const NEG = 'Das Minus in der Hochzahl macht die Zahl nicht negativ. Es macht sie klein.';
        if (s === 1) { const b = aus(r, [2, 3, 4, 5, 10, 7]), n = aus(r, [0, 1, 2, 2]), x = 1 / b ** n; return zahl(`Wie viel ist ${pot(b, -n)}? Schreibe ${n ? 'einen Bruch' : 'die Zahl'}.`, x, '', n ? `Schreibe 1 durch ${b} hoch ${n}.` : `Geh rückwärts: ${b} hoch 1 ist ${b}. Teile noch einmal durch ${b}.`, n ? `Das Minus in der Hochzahl heißt: 1 geteilt durch die Potenz ohne Minus. ${pot(b, n)} = ${b ** n}, also ${pot(b, -n)} = {1/${b ** n}}. Die Zahl ist klein, aber positiv.` : `Hochzahl um 1 kleiner heißt: einmal durch ${b} teilen. ${b} hoch 1 ist ${b}. Noch einmal geteilt: ${b} : ${b} = 1. Darum ist ${b} hoch 0 die 1, nicht die 0.`, big(pot(b, -n)), { frac: true, show: n ? brT(1, b ** n) : '1', sign: true, fallen: n ? [[-(b ** n), 'vorzeichen', NEG], [-b * n, 'vorzeichen', NEG], [b ** n, 'schritt', 'So groß ist es ohne das Minus. Bilde noch 1 durch diese Zahl.'], [1 / (b * n), 'vorrang', `${b} hoch ${n} heißt nicht ${b} mal ${n}.`]] : [[0, 'regel', 'Hoch 0 ergibt nicht 0. Geh in der Reihe einen Schritt zurück.'], [b, 'regel', `Das wäre ${b} hoch 1.`]], schritte: n ? [[`Wie viel ist ${pot(b, n)}?`, b ** n], ['Und 1 geteilt durch diese Zahl? Schreibe einen Bruch.', x]] : [[`Wie viel ist ${pot(b, 1)}?`, b], [`Und geteilt durch ${b}?`, 1]] }); }
        if (s === 2) { const [b, n] = aus(r, [[2, 3], [2, 4], [2, 5], [3, 3], [5, 3], [10, 3], [4, 3], [6, 2], [9, 2], [10, 4]]), x = 1 / b ** n; return zahl(`Schreibe ${pot(b, -n)} als Bruch.`, x, '', `Das Minus heißt: 1 durch ${b} hoch ${n}.`, `Das Minus in der Hochzahl heißt: 1 geteilt durch die Potenz ohne Minus. ${b} hoch ${n} ist ${tsd(b ** n)}. Also {1/${tsd(b ** n)}}. Die Zahl ist klein, aber positiv.`, big(pot(b, -n)), { frac: true, show: `1/${b ** n}`, sign: true, fallen: [[-(b ** n), 'vorzeichen', NEG], [-1 / b ** n, 'vorzeichen', NEG], [1 / (b * n), 'vorrang', `${b} hoch ${n} heißt nicht ${b} mal ${n}.`], [b ** n, 'schritt', 'So groß ist es ohne das Minus. Bilde noch 1 durch diese Zahl.']], schritte: [[`Wie viel ist ${pot(b, n)}?`, b ** n], ['Und 1 geteilt durch diese Zahl? Schreibe einen Bruch.', x]] }); }
        const [a, b] = aus(r, [[2, 3], [3, 4], [1, 2], [1, 3], [2, 5], [3, 2], [4, 5], [1, 4], [5, 2]]), n = z(r, 1, 3), x = (b / a) ** n; return zahl(`Wie viel ist ({${a}/${b}}) hoch −${n}? Schreibe einen Bruch oder eine ganze Zahl.`, x, '', 'Minus in der Hochzahl dreht den Bruch um.', `Das Minus heißt: 1 geteilt durch die Potenz. 1 durch einen Bruch dreht ihn um: Aus {${a}/${b}} wird ${a === 1 ? b : `{${b}/${a}}`}${n > 1 ? `. Dann hoch ${n}: ${br(b ** n, a ** n)}` : ''}.`, big(`({${a}/${b}})^{−${n}}`), { frac: true, show: brT(b ** n, a ** n), sign: true, fallen: [[(a / b) ** n, 'schritt', 'Das Minus fehlt noch. Drehe den Bruch um.'], [-((a / b) ** n), 'vorzeichen', 'Das Minus in der Hochzahl macht die Zahl nicht negativ. Es dreht den Bruch um.'], ...(n > 1 ? [[b * n / a, 'vorrang', `Hoch ${n} heißt nicht mal ${n}.`], [b ** n / a, 'schritt', 'Die Hochzahl gilt für oben und unten.'], [b / a, 'schritt', `Umgedreht ist der Bruch schon. Hoch ${n} fehlt noch.`]] : [])], schritte: [['Drehe den Bruch um. Was steht dann oben?', b], ['Und was steht unten?', a], [n > 1 ? `Nimm den neuen Bruch hoch ${n}.` : 'Wie heißt also der Bruch?', x]] });
      },
      (s, r) => {
        const b = aus(r, s === 1 ? [2, 3, 5, 10] : [2, 3, 4, 5, 10]), n = z(r, s === 1 ? 1 : 2, b === 2 ? 3 + s : b === 10 ? 2 + s : 3);
        if (s < 3) { const q = b ** n, alsD = b === 10 && r() < .6; return zahl(`Schreibe ${alsD ? de(1 / q, 6) : `{1/${tsd(q)}}`} als Potenz von ${b}. Welche Hochzahl gehört hin?`, -n, '', `${b} hoch was ergibt ${tsd(q)}? Und woran erkennst du 1 durch in der Hochzahl?`, `${alsD ? `${de(1 / q, 6)} = {1/${tsd(q)}}. ` : ''}${tsd(q)} = ${b} hoch ${n}. 1 durch heißt Minus in der Hochzahl: ${pot(b, -n)}.`, big(`${alsD ? de(1 / q, 6) : `{1/${tsd(q)}}`} = ${b}^{?}`), { sign: true, fallen: [[n, 'vorzeichen', `Das gehört zu ${tsd(q)}. Hier steht 1 durch diese Zahl.`], [-q, 'begriff', 'Gesucht ist die Hochzahl, nicht die Zahl unten.'], [-n - 1, 'ablesen', 'Zähle noch einmal, wie oft du malnehmen musst.'], [1 / n, 'regel', 'Ein Bruch in der Hochzahl steht für eine Wurzel. Hier brauchst du ein Minus.']], schritte: [[`${b} hoch wie viel ergibt ${tsd(q)}?`, n], ['Und als 1 durch diese Zahl? Achte auf das Vorzeichen.', -n]] }); }
        const m = z(r, 1, 5), k = z(r, 2, 8), art = r() < .5, e = art ? m - k : -m + k, t = art ? `${pot(b, m)} : ${pot(b, k)}` : `${pot(b, -m)} · ${pot(b, k)}`; return zahl(`Schreibe ${t} als eine Potenz von ${b}. Welche Hochzahl gehört hin?`, e, '', art ? 'Beim Teilen werden die Hochzahlen abgezogen.' : 'Beim Malnehmen werden die Hochzahlen addiert. Achte auf das Minus.', art ? `Gleiche Basis: Beim Teilen ziehst du die Hochzahlen ab, ${m} − ${k} = ${mi(e)}.${e < 0 ? ' Unten stehen mehr Faktoren als oben, darum das Minus.' : e === 0 ? ' Alle Faktoren kürzen sich weg. Es bleibt 1, und das ist hoch 0.' : ''} Also ${pot(b, e)}.` : `Gleiche Basis: Beim Malnehmen addierst du die Hochzahlen. Das Minus bleibt an der ${m}: −${m} + ${k} = ${mi(e)}. Also ${pot(b, e)}.`, big([t, `= ${b}^{?}`]), { sign: true, fallen: [[-e, 'vorzeichen', 'Die Zahl stimmt. Prüfe das Vorzeichen.'], [m + k, 'vorzeichen', art ? 'Beim Teilen wird abgezogen.' : 'Das Minus in der ersten Hochzahl zählt mit.'], [art ? rund(m / k, 2) : -m * k, 'regel', art ? 'Hochzahlen werden abgezogen, nicht geteilt.' : 'Beim Malnehmen werden die Hochzahlen addiert.']], schritte: [['Welche Hochzahl steht vorn?', art ? m : -m], [art ? `Und minus ${k}?` : `Und plus ${k}?`, e]] });
      }
    ]
  });

  Fertig('potenzen.wurzel', {
    merk: 'Bruch als Hochzahl: Unten steht, welche Wurzel du ziehst. Oben steht, wie hoch du dann nimmst.',
    clip: [
      ['9 hoch ein halb: Was soll ein Bruch als Hochzahl bedeuten?', big('9^{1/2}')],
      ['Nimm es mal sich selbst. Du addierst die Hochzahlen: Zwei Halbe sind 1.', big(['9^{1/2} · 9^{1/2}', '= 9^{1} = 9'])],
      ['Gesucht ist eine Zahl, die mal sich selbst 9 ergibt.', big('? · ? = 9'), { frage: ['4,5', '3'], ok: 1 }],
      ['3! Denn 3 mal 3 ist 9. Das ist die Wurzel. 4,5 ist die Hälfte.', big('9^{1/2} = √9 = 3')],
      ['Hoch ein Drittel ist die dritte Wurzel: 2 mal 2 mal 2 ist 8.', big(['8^{1/3} = [2]', '2 · 2 · 2 = 8'])],
      ['Zwei Drittel sind 2 mal ein Drittel: erst die dritte Wurzel, dann hoch 2.', big(['8^{2/3} = (8^{1/3})^{2}', '= 2² = [4]'])],
      ['Unten steht die Wurzel, oben die Potenz.', tab(['8^{2/3}', ''], ['unten 3', '3. Wurzel'], ['oben 2', 'hoch 2'])]
    ],
    zeig: [
      ['Wie viel ist 27 hoch {2/3}?', big('27^{2/3}')],
      ['Unten steht 3: Zieh die dritte Wurzel. Welche Zahl dreimal malgenommen ist 27?', big('? · ? · ? = 27')],
      ['3 · 3 · 3 = 27. Also kommt 3 heraus.', big('27^{1/3} = 3')],
      ['Oben steht 2: Jetzt noch hoch 2.', big('3^{2} = 9')],
      ['27 hoch {2/3} ist 9.', big('27^{2/3} = 9')]
    ],
    anders: [
      ['Ein Würfel hat 8 cm³. Wie lang ist seine Kante?', { k: 'solid', s: 'quader', a: 2, b: 2, c: 2, grid: true }],
      ['2 · 2 · 2 = 8. Die Kante ist 2 cm lang. Das ist die dritte Wurzel, also 8 hoch {1/3}.', big('8^{1/3} = 2')],
      ['Eine Seite vom Würfel hat 2 · 2 = 4 cm². Das ist 8 hoch {2/3}.', { k: 'rects', list: [{ w: 2, h: 2, lw: '2 cm', lh: '2 cm' }] }]
    ],
    gen: [
      (s, r) => {
        const W = { 2: 'die Wurzel', 3: 'die dritte Wurzel', 4: 'die vierte Wurzel', 5: 'die fünfte Wurzel' };
        const [b, n] = s === 1 ? (r() < .6 ? [z(r, 2, 12), 2] : [z(r, 2, 5), 3]) : aus(r, [[2, 3], [3, 3], [5, 3], [2, 4], [3, 4], [10, 3], [2, 5], [4, 2], [5, 2], [3, 2], [10, 2], [4, 3], [6, 2]]), q = b ** n;
        if (s === 1) return zahl(`Wie viel ist ${tsd(q)} hoch {1/${n}}?`, b, '', `Hoch {1/${n}} ist ${W[n]}.`, `Hoch {1/${n}} fragt: Welche Zahl ergibt ${n === 2 ? 'mal sich selbst' : 'dreimal als Faktor'} ${tsd(q)}? Das ist ${b}, denn ${lang(b, n)} = ${tsd(q)}.`, big(`${q}^{1/${n}}`), { fallen: [[rund(q / n, 1), 'regel', `Hoch {1/${n}} heißt nicht geteilt durch ${n}.`], [q ** 2, 'operation', 'Das ist hoch 2. Der Bruch in der Hochzahl führt zurück.'], ...(n === 3 && Number.isInteger(Math.sqrt(q)) ? [[Math.sqrt(q), 'begriff', 'Das ist die normale Wurzel. Hier brauchst du die dritte.']] : [])], schritte: [[n === 2 ? `Welche Zahl mal sich selbst ergibt ${q}?` : `Welche Zahl passt überall: ? · ? · ? = ${q}`, b]] });
        let m = z(r, 2, 3); if (m === n || (n === 4 && m === 2) || b ** m > 1000) m = n === 2 ? 3 : n === 4 ? 3 : 2;
        const neg = s === 3, x = b ** m, t = `${neg ? '−' : ''}${m}/${n}`;
        return zahl(`Wie viel ist ${tsd(q)} hoch ${neg ? 'minus ' : ''}{${m}/${n}}?${neg ? ' Schreibe einen Bruch.' : ''}`, neg ? 1 / x : x, '', `Unten steht ${n}: Zieh zuerst ${W[n]}.${neg ? ' Und was macht das Minus?' : ''}`, `Unten steht ${n}: ${W[n]} aus ${tsd(q)} ist ${b}, denn ${b} hoch ${n} ist ${tsd(q)}. Oben steht ${m}: ${b} hoch ${m} = ${tsd(x)}.${neg ? ` Das Minus heißt 1 durch: {1/${tsd(x)}}.` : ''}`, big(`${q}^{${t}}`), {
          ...(neg ? { frac: true, show: `1/${x}`, sign: true } : {}), fallen: neg ? [[x, 'schritt', 'Das Minus in der Hochzahl fehlt noch. Bilde 1 durch diese Zahl.'], [-x, 'vorzeichen', 'Das Minus macht die Zahl nicht negativ. Es heißt 1 durch.'], [1 / b, 'schritt', `Die Wurzel stimmt. Hoch ${m} fehlt noch.`]] : [[b, 'schritt', `Das ist die Wurzel. Hoch ${m} fehlt noch.`], [rund(q * m / n, 1), 'regel', `Hoch heißt nicht mal {${m}/${n}}.`], [b * m, 'vorrang', `Hoch ${m} heißt nicht mal ${m}.`]],
          schritte: [[`Welche Zahl hoch ${n} ergibt ${tsd(q)}?`, b], [`Und diese Zahl hoch ${m}?`, x], ...(neg ? [['Und 1 geteilt durch diese Zahl? Schreibe einen Bruch.', 1 / x]] : [])]
        });
      },
      (s, r) => {
        const b = aus(r, [2, 3, 5, 6, 7, 10]), n = s === 1 ? z(r, 2, 6) : z(r, 2, 5), WN = { 2: 'Quadratwurzel', 3: 'dritte Wurzel', 4: 'vierte Wurzel', 5: 'fünfte Wurzel', 6: 'sechste Wurzel' }[n];
        if (s === 1) return zahl(`Schreibe die ${WN} aus ${b} als Potenz von ${b}. Welche Hochzahl gehört hin? Schreibe einen Bruch.`, 1 / n, '', n === 2 ? `Nimm sie mal sich selbst, dann kommt ${b} heraus. Die zwei gleichen Hochzahlen ergeben zusammen 1.` : 'Bei der Quadratwurzel ist es ein halb.', `Die ${WN} aus ${b} ergibt ${n}-mal als Faktor wieder ${b}, also ${b} hoch 1. Beim Malnehmen addierst du die Hochzahlen: ${n} gleiche Hochzahlen ergeben zusammen 1. Jede ist {1/${n}}.`, big(`${b}^{?}`), { frac: true, sign: true, show: `1/${n}`, fallen: [[n, 'begriff', `Hoch ${n} ist das Gegenteil. Die Wurzel macht es rückgängig.`], [-n, 'begriff', 'Minus heißt 1 durch. Für die Wurzel brauchst du einen Bruch.'], [n / 2, 'regel', 'Die Zahl der Wurzel steht im Bruch unten.']] });
        let m = z(r, 2, 7); while (m % n === 0) m++; const neg = s === 3 && r() < .6, x = (neg ? -m : m) / n;
        return zahl(`Schreibe ${neg ? '1 durch ' : ''}die ${WN} aus ${pot(b, m)} als Potenz von ${b}. Hochzahl als Bruch?`, x, '', `Die Wurzel kommt nach unten, die Hochzahl nach oben.${neg ? ' Und 1 durch?' : ''}`, `Die ${WN} ist hoch {1/${n}}. Potenz hoch Zahl heißt Hochzahlen malnehmen: ${m} · {1/${n}} = ${br(m, n)}.${neg ? ' 1 durch setzt ein Minus davor.' : ''} Also ${b} hoch ${neg ? 'minus ' : ''}${br(m, n)}.`, big(`${b}^{?}`), { frac: true, show: `${neg ? '−' : ''}${brT(m, n)}`, sign: true, fallen: [[(neg ? -n : n) / m, 'begriff', 'Oben und unten sind vertauscht. Die Wurzel gehört nach unten.'], [-x, 'vorzeichen', neg ? '1 durch braucht ein Minus in der Hochzahl.' : 'Hier steht kein 1 durch. Das Minus gehört nicht hin.'], [m * n, 'regel', 'Die Wurzel teilt die Hochzahl, sie nimmt sie nicht mal.'], [m - n, 'regel', 'Die Wurzel teilt die Hochzahl, sie zieht nichts ab.']], schritte: [['Was steht oben, also welche Potenz?', m], ['Was steht unten, also welche Wurzel?', n], [neg ? 'Schreibe den Bruch, mit Minus wegen 1 durch.' : 'Schreibe den Bruch.', x]] });
      }
    ]
  });

  Fertig('potenzen.zehner', {
    merk: 'Die Hochzahl der 10 zählt die Stellen: Plus schiebt das Komma nach rechts, Minus nach links.',
    clip: [
      ['150 Millionen Kilometer bis zur Sonne. Geht das kürzer?', big('150 000 000 km')],
      ['10 hoch 8 ist eine 1 mit 8 Nullen: 100 Millionen.', big(['10^{8}', '= 100 000 000'])],
      ['150 Millionen sind 1,5 mal 100 Millionen. Also 1,5 mal 10 hoch 8.', big('1,5 · 10^{8} km')],
      ['Mal 10 schiebt das Komma eine Stelle nach rechts. Hoch 8: 8 Stellen.', big(['1,5 · 10^{8}', '= 150 000 000', '[8] Stellen →'])],
      ['Und bei 10 hoch minus 3? Wohin wandert das Komma?', big('4 · 10^{−3}'), { frage: ['nach links', 'nach rechts'], ok: 0 }],
      ['Nach links! 10 hoch minus 3 ist ein Tausendstel. Aus 4 wird 0,004.', big('4 · 10^{−3} = 0,004')],
      ['Plus: Komma nach rechts, große Zahl. Minus: nach links, kleine Zahl.', tab(['Hochzahl', 'Komma'], ['+', 'nach rechts'], ['−', 'nach links'])]
    ],
    zeig: [
      ['Schreibe 47 000 mit einer Zehnerpotenz. Vorn soll eine Zahl von 1 bis unter 10 stehen.', big('47 000')],
      ['Setze das Komma hinter die erste Ziffer: 4,7.', big('4,7')],
      ['Von 4,7 bis 47 000 wandert es 4 Stellen nach rechts.', big('4,7 → 47 000')],
      ['Also ist 47 000 = 4,7 · 10⁴.', big('47 000 = 4,7 · 10^{4}')],
      ['Genauso bei kleinen Zahlen: Von 4,7 bis 0,0047 wandert es 3 Stellen nach links. Also 4,7 · 10 hoch minus 3.', big('0,0047 = 4,7 · 10^{−3}')]
    ],
    anders: [
      ['Denk an Längen. Kilo heißt 10 hoch 3, Milli heißt 10 hoch minus 3.', tab(['Name', 'Meter'], ['1 km', '10^{3}'], ['1 mm', '10^{−3}'])],
      ['5 km sind 5 · 10 hoch 3 Meter, also 5000 m.', big('5 · 10^{3} = 5000')],
      ['5 mm sind 5 · 10 hoch minus 3 Meter, also 0,005 m.', big('5 · 10^{−3} = 0,005')]
    ],
    gen: [
      (s, r) => {
        const KO = 'Zähle die Stellen, nicht die Nullen.';
        if (s === 1) { const m = r() < .5 ? z(r, 2, 9) : z(r, 11, 99) / 10, n = z(r, 2, 5), x = rund(m * 10 ** n); return zahl(`Schreibe ${de(m)} · 10^{${n}} als gewöhnliche Zahl.`, x, '', `Das Komma wandert ${n} Stellen nach rechts.`, `10^{${n}} ist eine 1 mit ${n} Nullen: ${tsd(10 ** n)}. Mal ${tsd(10 ** n)} schiebt das Komma ${n} Stellen nach rechts: ${de(m)} · ${tsd(10 ** n)} = ${tsd(x)}.`, big(`${de(m)} · 10^{${n}}`), { sign: true, fallen: [[x * 10, 'stelle', `Das ist eine Stelle zu viel. ${KO}`], [x / 10, 'stelle', 'Da fehlt eine Stelle. Zähle noch einmal.'], [rund(m * 10 * n), 'vorrang', `10 hoch ${n} heißt nicht 10 mal ${n}.`]], schritte: [[`Wie viel ist 10^{${n}}?`, 10 ** n], [`Und das mal ${de(m)}?`, x]] }); }
        if (s === 2) { const kl2 = r() < .6, m = z(r, 2, 9), n = kl2 ? -z(r, 1, 3) : z(r, 4, 7), x = rund(m * 10 ** n); return zahl(`Schreibe ${m} · 10^{${mi(n)}} als gewöhnliche Zahl.`, x, '', kl2 ? 'Minus in der Hochzahl: Das Komma wandert nach links.' : `Das Komma wandert ${n} Stellen nach rechts.`, `10^{${mi(n)}} heißt: ${Math.abs(n) === 1 ? 'einmal' : `${Math.abs(n)}-mal`} ${kl2 ? 'durch 10 teilen' : 'mal 10'}. ${Math.abs(n) === 1 ? 'Dabei' : 'Jedes Mal'} wandert das Komma eine Stelle nach ${kl2 ? 'links' : 'rechts'}: ${m} · 10^{${mi(n)}} = ${kl2 ? de(x, 6) : tsd(x)}.`, big(`${m} · 10^{${mi(n)}}`), { sign: true, fallen: [[rund(x * 10), 'stelle', 'Das ist eine Stelle zu groß. Zähle die Stellen.'], [rund(x / 10), 'stelle', 'Das ist eine Stelle zu klein. Zähle die Stellen.'], ...(kl2 ? [[-m * 10 ** -n, 'vorzeichen', 'Das Minus macht die Zahl nicht negativ. Es macht sie klein.'], [m * 10 ** -n, 'vorzeichen', 'Minus heißt nach links, nicht nach rechts.']] : [])], schritte: [['Um wie viele Stellen wandert das Komma?', Math.abs(n)], [`Es wandert nach ${kl2 ? 'links' : 'rechts'}. Wie heißt die Zahl?`, x]] }); }
        const m = z(r, 11, 99) / 10, a = z(r, 2, 4), c = z(r, 2, 9), e = z(r, 3, 8), f = r() < .5 ? -z(r, 2, 5) : z(r, 2, 6), p = a * c, v = p >= 10 ? 1 : 0, x = e + f + v;
        return zahl(`Rechne (${a} · 10^{${e}}) · (${c} · 10^{${mi(f)}}). Ergebnis: ${de(v ? p / 10 : p)} · 10 hoch was?`, x, '', `Nimm vorn ${a} · ${c}. Was passiert mit den Hochzahlen?`, `Vorn: ${a} · ${c} = ${p}. Die Zehnerpotenzen haben die gleiche Basis, also Hochzahlen addieren: ${e} + ${kl(f)} = ${mi(e + f)}.${v ? ` ${p} ist ${de(p / 10)} · 10. Diese 10 bringt noch 1 dazu: ${mi(x)}.` : ''}`, big([`${a} · 10^{${e}}`, `· ${c} · 10^{${mi(f)}}`]), { sign: true, fallen: [[e * f, 'regel', 'Beim Malnehmen werden die Hochzahlen addiert.'], [e - f, 'vorzeichen', 'Addiere die Hochzahlen. Achte auf das Vorzeichen.'], ...(v ? [[e + f, 'schritt', `Aus ${p} wurde ${de(p / 10)}. Dafür muss die Hochzahl um 1 größer werden.`]] : [[e + f + 1, 'stelle', `${p} ist kleiner als 10. Da verschiebt sich nichts mehr.`]])], schritte: [[`Wie viel ist ${e} + ${kl(f)}?`, e + f], ...(v ? [[`Wie viel ist ${a} · ${c}?`, p], [`${p} = ${de(p / 10)} · 10. Wie heißt die Hochzahl nun?`, x]] : [])] });
      },
      (s, r) => {
        const kl2 = s > 1 && r() < .6, m = s === 1 ? z(r, 2, 9) : z(r, 11, 99) / 10, M = s > 1 && m % 1 === 0 ? rund(m + .1) : m, n = kl2 ? -z(r, 1, 3 + s) : z(r, 2, 4 + s), v = M * 10 ** n, t = kl2 ? v.toFixed(-n + (s === 1 ? 0 : 1)).replace('.', ',') : tsd(rund(v)), stz = Math.abs(n), VER = kl2 ? 'Um eine Stelle verzählt. Zähle bis hinter die erste Ziffer, die keine 0 ist.' : 'Um eine Stelle verzählt. Beginne direkt hinter der ersten Ziffer.';
        return zahl(`${t} = ${de(M)} · 10 hoch was?`, n, '', `Das Komma wandert von ${de(M)} bis ${t}. Zähle die Stellen.`, `Von ${de(M)} bis ${t} wandert das Komma ${stz} ${stz === 1 ? 'Stelle' : 'Stellen'} nach ${kl2 ? 'links' : 'rechts'}. ${kl2 ? 'Nach links heißt durch 10 teilen, darum das Minus' : 'Nach rechts heißt mal 10, darum kein Minus'}: ${t} = ${de(M)} · 10^{${mi(n)}}.`, big([t, `= ${de(M)} · 10^{?}`]), { sign: true, fallen: [[-n, 'vorzeichen', kl2 ? 'Die Zahl ist kleiner als 1. Welches Vorzeichen braucht die Hochzahl?' : 'Die Zahl ist groß. Ein Minus würde sie klein machen.'], [n - 1, 'stelle', VER], [n + 1, 'stelle', VER]], schritte: [['Um wie viele Stellen wandert das Komma?', stz], [`Es wandert nach ${kl2 ? 'links' : 'rechts'}. Wie heißt die Hochzahl?`, n]] });
      }
    ]
  });

  Fertig('potenzen.log', {
    merk: 'Logarithmus zur Basis 2 von 8 fragt: 2 hoch was ergibt 8? Die Antwort ist die Hochzahl.',
    clip: [
      ['2 hoch wie viel ergibt 8? Diese Frage hat einen Namen.', big('2^{?} = 8')],
      ['Zähl mit: 2, 4, 8. Dreimal die 2, also hoch 3.', reihe('2^{1} = 2', '2^{2} = 4', '2^{3} = 8')],
      ['Die gesuchte Hochzahl heißt Logarithmus. Man schreibt sie so.', big(['log₂(8) = [3]', 'denn 2^{3} = 8'])],
      ['Die kleine 2 unten ist die Basis. In der Klammer steht, was herauskommen soll.', big(['log₂(8)', '2 hoch [?] = 8'])],
      ['Jetzt du: 10 hoch was ergibt 1000?', big('log₁₀(1000)'), { frage: ['100', '3'], ok: 1 }],
      ['3! Denn 10 mal 10 mal 10 ist 1000. Die 100 gehört zu 10 mal 100.', big('10^{3} = 1000')],
      ['Merke: Der Logarithmus ist eine Hochzahl.', big(['log₁₀(1000) = [3]', 'hoch [was]?'])]
    ],
    zeig: [
      ['Wie groß ist log₃(81)?', big('log₃(81)')],
      ['Die kleine Zahl unten ist die Basis. Frage also: 3 hoch was ergibt 81?', big('3^{?} = 81')],
      ['Wir probieren: 3, 9, 27, 81.', reihe('3', '9', '27', '81')],
      ['Das war der vierte Schritt. Also log₃(81) = 4.', big('log₃(81) = 4')]
    ],
    anders: [
      ['Du faltest Papier. Nach jedem Falten sind es doppelt so viele Lagen.', reihe('1', '2', '4', '8')],
      ['Hoch fragt: Wie viele Lagen sind es nach 5-mal Falten? 32.', big('2^{5} = 32')],
      ['Der Logarithmus fragt umgekehrt: Wie oft musst du für 32 Lagen falten? 5-mal.', big('log₂(32) = 5')]
    ],
    gen: [
      (s, r) => {
        const LG = (b, t) => `log${UN(b)}(${t})`, VZ = b => `Das ist geteilt durch ${b}. Frage: ${b} hoch was?`;
        if (s < 3) { const b = aus(r, s === 1 ? [2, 2, 3, 10, 5] : [2, 3, 4, 5, 6, 7, 10]), n = s === 1 ? z(r, 1, b === 2 ? 5 : 3) : z(r, 2, b === 2 ? 8 : b === 3 ? 5 : b === 10 ? 6 : 3), q = b ** n; return zahl(`Wie groß ist ${LG(b, tsd(q))}?`, n, '', `Frage: ${b} hoch was ergibt ${tsd(q)}?`, `Der Logarithmus ist die gesuchte Hochzahl. ${n > 1 ? `Zähl die Faktoren: ${lang(b, n)} = ${tsd(q)}. Es sind ${n}, also` : `Ein einziger Faktor ${b} reicht schon:`} ${pot(b, n)} = ${tsd(q)}. Der Logarithmus ist ${n}.`, big(`${b}^{?} = ${tsd(q)}`), { sign: true, fallen: [[q / b, 'operation', VZ(b)], [n + 1, 'ablesen', `Zähle noch einmal. ${b} hoch 1 ist schon ${b}.`], [n - 1, 'ablesen', `Zähle noch einmal. ${b} hoch 1 ist ${b}.`], [q, 'begriff', 'Gesucht ist die Hochzahl, nicht das Ergebnis.']], schritte: [[`Wie viel ist ${pot(b, 1)}?`, b], [`Wie oft steht die ${b} da, bis ${tsd(q)} herauskommt?`, n]] }); }
        const [b, t, x, w, f] = aus(r, [...[[2, 8, 3], [2, 4, 2], [3, 9, 2], [5, 25, 2], [2, 16, 4], [4, 16, 2], [3, 27, 3], [2, 2, 1]].map(([b, q, n]) => [b, `{1/${q}}`, -n, `${b} hoch ${n} ist ${q}. Für 1 durch ${q} braucht die Hochzahl ein Minus: ${pot(b, -n)} = {1/${q}}. Der Logarithmus ist −${n}`, [[n, 'vorzeichen', `Das gehört zu ${q}. Hier steht 1 durch ${q}.`], [1 / n, 'regel', 'Ein Bruch in der Hochzahl ist eine Wurzel. Hier brauchst du ein Minus.']]]), ...[2, 5, 7, 10].map(b => [b, '1', 0, `Gesucht ist die Hochzahl, die aus ${b} die 1 macht. Jede Zahl außer 0 ergibt hoch 0 die 1: ${pot(b, 0)} = 1. Der Logarithmus ist 0`, [[1, 'regel', `${b} hoch 1 ist ${b}, nicht 1.`], [b, 'begriff', 'Das ist die Basis. Gesucht ist die Hochzahl.']]]), ...[[4, 2], [9, 3], [25, 5], [16, 4]].map(([q, b]) => [q, `${b}`, .5, `${b} ist die Wurzel aus ${q}. Die Wurzel ist dasselbe wie hoch {1/2}: ${q} hoch {1/2} = ${b}. Der Logarithmus ist {1/2}`, [[2, 'begriff', `${b} hoch 2 ist ${q}. Hier ist es umgekehrt.`], [-2, 'vorzeichen', 'Minus würde 1 durch heißen. Denk an die Wurzel.']]])]);
        return zahl(`Wie groß ist ${LG(b, t)}?`, x, '', `Frage: ${b} hoch was ergibt ${t}? Denk auch an Minus, 0 und Brüche.`, `${w}.`, big(LG(b, t)), { sign: true, frac: true, show: x === .5 ? '1/2' : mi(x), fallen: f, schritte: [[`Welche Hochzahl macht aus ${b} die Zahl ${t}?`, x]] });
      },
      (s, r) => {
        const b = aus(r, s === 1 ? [2, 3, 5, 10] : [2, 3, 4, 5, 10]), n = z(r, 2, b === 2 ? 4 + s : b === 10 ? 4 : 3), q = b ** n;
        if (s < 3 || r() < .5) return zahl(`log${UN(b)}(x) = ${n}. Wie groß ist x?`, q, '= x', `${b} hoch ${n} ergibt x.`, `Der Logarithmus ist die Hochzahl. Hier ist sie ${n}, und die Basis ist ${b}. Also ist x = ${pot(b, n)} = ${lang(b, n)} = ${tsd(q)}.`, big(`log${UN(b)}(x) = ${n}`), { sign: true, fallen: [[b * n, 'vorrang', `${b} hoch ${n} heißt nicht ${b} mal ${n}.`], [n ** b, 'begriff', `Die kleine Zahl unten ist die Basis. Also ${b} hoch ${n}.`], [rund(n / b, 2), 'operation', 'Hier wird nicht geteilt. x ist eine Potenz.']], schritte: [['Welche Zahl ist die Basis?', b], ['Welche Zahl ist die Hochzahl?', n], [`Wie viel ist ${pot(b, n)}?`, q]] });
        return zahl(`x ist eine positive Zahl, und der Logarithmus von ${tsd(q)} zur Basis x ist ${n}. Wie groß ist x?`, b, '= x', `x hoch ${n} ergibt ${tsd(q)}.`, `Der Logarithmus ${n} ist die Hochzahl, x ist die Basis: x hoch ${n} ergibt ${tsd(q)}. Das passt zu x = ${b}, denn ${lang(b, n)} = ${tsd(q)}.`, big(`x^{${n}} = ${tsd(q)}`), { sign: true, fallen: [[rund(q / n, 1), 'operation', 'Rückwärts von hoch ist die Wurzel, nicht das Teilen.'], [q * n, 'operation', `x hoch ${n} ergibt ${tsd(q)}. x muss also kleiner sein.`], [n, 'begriff', 'Das ist die Hochzahl. Gesucht ist die Basis.']], schritte: [[`Welche positive Zahl hoch ${n} ergibt ${tsd(q)}?`, b]] });
      }
    ]
  });

  Fertig('potenzen.gleichung', {
    merk: 'x in der Hochzahl: Potenz allein stellen. Dann gleiche Basis suchen oder den Logarithmus nehmen.',
    clip: [
      ['Das x steht in der Hochzahl. Wie findest du es?', big('2^{x} = 32')],
      ['32 ist 2 hoch 5. Also ist x gleich 5.', big(['2^{x} = 2^{[5]}', 'x = 5'])],
      ['Und bei 20? 2 hoch 4 ist 16, 2 hoch 5 ist 32. Gibt es ein x?', reihe('2^{4} = 16', '20', '2^{5} = 32'), { frage: ['kein x passt', 'x zwischen 4 und 5'], ok: 1 }],
      ['Ja, zwischen 4 und 5! Die Kurve hat keine Lücke.', ebene([0, 6, 0, 40, 1, 10], [expo(1, 2), { f: 'lin', p: { m: 0, b: 20 }, c: 'pink' }], [[Math.log2(20), 20]])],
      ['Die Taste lg ist der Logarithmus zur Basis 10: 2 ist rund 10 hoch 0,3.', big(['lg(2) ≈ 0,3', '2 ≈ 10^{[0,3]}'])],
      ['Und 20 ist rund 10 hoch 1,3.', big(['lg(20) ≈ 1,3', '20 ≈ 10^{[1,3]}'])],
      ['Setze ein. Hoch x heißt: Hochzahl mal x. Also 0,3 mal x ist 1,3.', big(['(10^{0,3})^{x} = 10^{1,3}', '[0,3 · x = 1,3]'])],
      ['Teile: x ist rund 4,3. Genauer: lg von 20 geteilt durch lg von 2.', big(['x = {lg(20)/lg(2)}', '≈ [4,32]'])]
    ],
    zeig: [
      ['Löse 5 · 2^{x} = 60.', big('5 · 2^{x} = 60')],
      ['Zuerst die 5 weg: beide Seiten durch 5. Jetzt steht die Potenz allein.', big('2^{x} = 12')],
      ['12 liegt zwischen 8 und 16. Also liegt x zwischen 3 und 4.', reihe('2^{3} = 8', '12', '2^{4} = 16')],
      ['Der Taschenrechner hilft: lg(12) geteilt durch lg(2). Das sind 1,079 : 0,301.', big('x = {lg(12)/lg(2)}')],
      ['x ist ungefähr 3,58. Probe: 5 · 2^{3,58} ≈ 59,8. Das passt.', big('x ≈ 3,58')]
    ],
    anders: [
      ['Löse 2^{x} = 12 mit einem Bild: Zeichne die Kurve y = 2^{x} und eine waagerechte Linie bei 12.', ebene([0, 5, 0, 20, 1, 4], [expo(1, 2), { f: 'lin', p: { m: 0, b: 12 }, c: 'pink' }])],
      ['Wo sie sich treffen, liest du x ab: etwas mehr als 3,5.', ebene([0, 5, 0, 20, 1, 4], [expo(1, 2), { f: 'lin', p: { m: 0, b: 12 }, c: 'pink' }], [[Math.log2(12), 12]])],
      ['Probe mit Einsetzen: 2 hoch 3,5 ist ungefähr 11,3. 2 hoch 3,6 ist ungefähr 12,1. Also liegt x dazwischen.', tab(['x', '2^{x}'], ['3,5', '11,3'], ['3,6', '12,1'])]
    ],
    gen: [
      (s, r) => {
        if (s === 3) { const a = z(r, 2, 9), b = aus(r, [2, 3, 1.5, 1.2, 5]), c = a * z(r, 6, 40), x = Math.log(c / a) / Math.log(b); return rzahl(`Löse ${a} · ${de(b)}^{x} = ${c}.`, x, 2, '= x', `Teile zuerst durch ${a}. Dann hilft der Logarithmus.`, `Stell die Potenz allein: beide Seiten durch ${a}, dann ${de(b)}^{x} = ${c / a}. Gesucht ist die Hochzahl, und die liefert der Logarithmus: x = lg(${c / a}) : lg(${de(b)}) ${gl(x, 2)}.`, big(`${a} · ${de(b)}^{x} = ${c}`), { fallen: [[Math.log(c) / Math.log(a * b), 'vorrang', `Die ${a} steht nicht unter der Hochzahl. Teile zuerst durch ${a}.`], [Math.log(c) / Math.log(b), 'schritt', `Die ${a} vorne fehlt noch. Teile zuerst durch ${a}.`], [c / a / b, 'operation', 'Hier wird nicht geteilt. x ist die Hochzahl.'], [Math.log10(c / a / b), 'regel', 'Teile die beiden Logarithmen. Nicht erst die Zahlen.']], schritte: [[`Wie viel ist ${c} : ${a}?`, c / a], `Tippe ein: lg(${c / a}) : lg(${de(b)}). Runde auf zwei Nachkommastellen.`] }); }
        const b = aus(r, [2, 3, 5, 10]), n = z(r, 2, b === 2 ? 6 : b === 3 ? 4 : 3), q = b ** n, a = s === 1 ? 1 : z(r, 2, 9), v = s === 2 && r() < .5 ? z(r, 1, 3) : 0, x = n - v, t = `${a > 1 ? `${a} · ` : ''}${b}^{x${v ? ` + ${v}` : ''}} = ${tsd(a * q)}`;
        return zahl(`Löse ${t}.`, x, '= x', a > 1 ? `Teile zuerst beide Seiten durch ${a}.` : `Schreibe ${tsd(q)} als Potenz von ${b}.`, `${a > 1 ? `Stell die Potenz allein: ${tsd(a * q)} : ${a} = ${tsd(q)}. ` : ''}Auch ${tsd(q)} ist eine Potenz von ${b}, nämlich ${pot(b, n)}. Gleiche Basis auf beiden Seiten heißt gleiche Hochzahl: ${v ? `x + ${v} = ${n} und x = ${mi(x)}` : `x = ${n}`}.`, big(t), { sign: true, fallen: [[q / b, 'operation', 'Hier wird nicht geteilt. x ist die Hochzahl.'], ...(v ? [[n, 'schritt', `Das ist x + ${v}. Ziehe noch ${v} ab.`], [n + v, 'vorzeichen', `x + ${v} = ${n}. Rechne rückwärts.`]] : [[n + 1, 'ablesen', `Zähle noch einmal. ${b} hoch 1 ist schon ${b}.`]]), ...(a > 1 ? [[q, 'schritt', 'Das ist die ganze Potenz. Gesucht ist x in der Hochzahl.']] : [[n - 1, 'ablesen', `Zähle noch einmal. ${b} hoch 1 ist ${b}.`]])], schritte: [...(a > 1 ? [[`Wie viel ist ${tsd(a * q)} : ${a}?`, q]] : []), [`${b} hoch was ergibt ${tsd(q)}?`, n], ...(v ? [[`x + ${v} = ${n}. Wie groß ist x?`, x]] : [])] });
      },
      (s, r) => {
        if (s === 1) { const a = 10 * z(r, 1, 9), n = z(r, 2, 6), x = a * 2 ** n; return zahl(`${a} Bakterien verdoppeln sich jede Stunde. Nach wie vielen Stunden sind es ${tsd(x)}?`, n, 'Stunden', 'Auf das Wievielfache wachsen sie?', `Aus ${a} werden ${tsd(x)}: Das ist das ${2 ** n}-Fache. Jede Stunde bringt einmal mal 2. ${2 ** n} = 2^{${n}}, also wurde ${n}-mal verdoppelt. Das dauert ${n} Stunden.`, big(`${a} · 2^{x} = ${tsd(x)}`), { fallen: [[2 ** n, 'schritt', 'Das ist erst das Vielfache. 2 hoch was ergibt das?'], [2 ** (n - 1), 'operation', 'Hier wird nicht geteilt. Zähle, wie oft verdoppelt wird.'], [n + 1, 'ablesen', 'Zähle die Schritte, nicht die Zahlen.']], schritte: [[`Wie viel ist ${tsd(x)} : ${a}?`, 2 ** n], [`2 hoch was ergibt ${2 ** n}?`, n]] }); }
        const auf = s === 2 || r() < .5, p = s === 2 ? z(r, 3, 12) : auf ? z(r, 3, 15) : z(r, 4, 25), q = rund(1 + (auf ? p : -p) / 100), k = auf ? (s === 2 ? 2 : aus(r, [2, 3, 5])) : aus(r, [.5, .1, .25]), a = 100 * z(r, 2, 9), c = rund(a * k), x = Math.log(k) / Math.log(q);
        return rzahl(auf ? `${a} € wachsen jedes Jahr um ${p} %. Nach wie vielen Jahren sind es ${tsd(c)} €?` : `${a} mg Wirkstoff, stündlich ${p} % weniger. Nach wie vielen Stunden sind es ${tsd(c)} mg?`, x, 1, auf ? 'Jahre' : 'Stunden', `Stelle eine Gleichung auf: ${a} · Faktor hoch x = ${tsd(c)}.`, `${p} % ${auf ? 'mehr' : 'weniger'} heißt Faktor ${de(q)}: ${a} · ${de(q)}^{x} = ${tsd(c)}. Durch ${a}: ${de(q)}^{x} = ${de(k)}. Gesucht ist die Hochzahl, also der Logarithmus: x = lg(${de(k)}) : lg(${de(q)}) ≈ ${de(x, 1)} ${auf ? 'Jahre' : 'Stunden'}.`, big(`${a} · ?^{x} = ${tsd(c)}`), { fallen: [[Math.abs(k - 1) * 100 / p, 'regel', 'So käme jedes Mal gleich viel dazu oder weg. Die Prozente gelten aber vom neuen Wert.'], [Math.log(k) / Math.log(p / 100), 'schritt', `Mit ${de(p / 100)} behältst du die ${p} %. Denk an die 100 % von vorher.`], [k / q, 'operation', 'x ist die Hochzahl. Dafür brauchst du den Logarithmus.']], schritte: [['Wie heißt der Faktor pro Schritt?', q], [`Wie viel ist ${tsd(c)} : ${a}?`, k], `Tippe ein: lg(${de(k)}) : lg(${de(q)}). Was kommt gerundet heraus?`] });
      }
    ]
  });

  // ---------- Sinuskurven und Periodisches ----------
  const wel = (a, b, c = 0, d = 0, farbe) => ({ f: 'sin', p: S(a, b, c, d), ...(farbe ? { c: farbe } : {}) }), welle = (win, fs, pts) => ebene(win, fs, pts, { pi: true }), gerade = y => ({ f: 'lin', p: { m: 0, b: y }, c: 'pink' });
  const pm = (x, vor = ' ') => `${x < 0 ? '−' : '+'}${vor}${de(Math.abs(x))}`, W1 = [0, 6.6, -2, 2], grad = pts => ebene([0, 380, -2, 2, 90, 1], [wel(1, PI / 180)], pts);
  const HOCH = 'Der Sinus ist die Höhe. Du hast rechts und links gemessen, das ist der Kosinus.', SEIT = 'Der Kosinus misst rechts und links. Du hast die Höhe genommen, das ist der Sinus.';
  Fertig('sinus.werte', {
    merk: 'Geh auf dem Kreis: Der Sinus ist die Höhe, der Kosinus ist rechts oder links.',
    clip: [
      ['sin 180°? So ein Dreieck gibt es nicht. Ein Kreis hilft!', big('sin 180° = ?')],
      ['Ein Punkt läuft auf einem Kreis mit Radius 1.', dial('kreis', 0, {}, 30)],
      ['Bei 30° siehst du ein Dreieck. Hypotenuse 1, also ist die Höhe sin 30°.', dial('trig', 30)],
      ['Die Höhe des Punktes ist der Sinus. Bei 90° ist sie 1.', dial('kreis', 30, {}, 90)],
      ['Und bei 180 Grad? Wie hoch ist der Punkt da?', { k: 'dial', v: 'bogen', o: {}, at: 180 }, { frage: ['−1', '0'], ok: 1 }],
      ['0! Er liegt auf der Mittellinie: sin 180° ist 0.', dial('kreis', 90, {}, 180)],
      ['Danach geht es nach unten. Der Sinus wird negativ.', dial('kreis', 180, {}, 270)],
      ['Der Kosinus sagt, wie weit rechts oder links.', dial('kreis', 0, { cos: true }, 180)]
    ],
    zeig: [
      ['Wie groß ist sin 210°?', { k: 'dial', v: 'bogen', o: {}, at: 210 }],
      ['Der Punkt ist 30° über 180° hinaus. Er liegt links unten.', big('210° = 180° + 30°')],
      ['Die Höhe ist so groß wie bei 30°, aber nach unten: sin 30° = 0,5.', dial('kreis', 30)],
      ['Unter der Mittellinie zählt sie negativ. Also sin 210° = −0,5.', dial('kreis', 210)]
    ],
    anders: [
      ['Lies den Wert an der Welle ab. Unten steht der Winkel in Grad, die Höhe ist der Sinus.', grad()],
      ['Von 0° bis 180° liegt die Welle oben. Da ist der Sinus positiv. Bei 30° ist sie 0,5 hoch.', grad([[30, .5]])],
      ['Von 180° bis 360° liegt sie unten. 210° ist 30° hinter 180°. Dort ist sie genauso weit unten: −0,5.', grad([[30, .5], [210, -.5]])]
    ],
    gen: [
      (s, r) => {
        if (s === 3) { const w = 5 * z(r, 3, 16), f = r() < .5, v = rund((f ? SIN : COS)(w), 3), art = z(r, 0, 2), w2 = [180 - w, 180 + w, 360 - w][art], a = rund((f ? SIN : COS)(w2), 3), n = f ? 'sin' : 'cos'; return zahl(`${n} ${w}° ist ungefähr ${de(v, 3)}. Wie groß ist dann ungefähr ${n} ${w2}°?`, a, '', `Zeichne beide Punkte auf den Kreis. ${f ? 'Liegen sie gleich hoch?' : 'Liegen sie auf derselben Seite?'}`, `${w2}° = ${art === 2 ? `360° − ${w}°` : `180° ${art ? '+' : '−'} ${w}°`}. Der Punkt liegt ${f ? (a > 0 ? `gleich hoch wie bei ${w}°, nur links. Der Sinus ist die Höhe. Er bleibt` : `so weit unter der Mittellinie wie der bei ${w}° darüber. Unten zählt die Höhe negativ:`) : (a > 0 ? `gleich weit rechts wie bei ${w}°, nur unten. Der Kosinus misst rechts und links. Er bleibt` : `so weit links von der Mitte wie der bei ${w}° rechts. Links zählt der Kosinus negativ:`)} ${a < 0 ? '−' : ''}${de(Math.abs(a), 3)}.`, w2 % 15 ? big(`${n} ${w2}° = ?`) : dial('bogen', w2), { tol: .0021, sign: true, fallen: [[-a, 'vorzeichen', f ? 'Oben ist der Sinus positiv, unten negativ. Wo liegt der Punkt?' : 'Rechts ist der Kosinus positiv, links negativ. Wo liegt der Punkt?'], [rund((f ? COS : SIN)(w2), 3), 'begriff', f ? HOCH : SEIT], ...(art < 2 ? [[rund(1 - v, 3), 'regel', 'Hier wird nichts von 1 abgezogen. Vergleiche die Lage der Punkte.']] : [])].filter(([x]) => Math.abs(x - a) > .01) }); }
        const f = r() < .5, w = s === 1 ? 90 * z(r, 0, 4) : aus(r, f ? [150, 210, 330] : [120, 240, 300]), v = rund((f ? SIN : COS)(w), 3) + 0, o = rund((f ? COS : SIN)(w), 3) + 0, n = f ? 'sin' : 'cos', wo = s === 1 ? ['ganz rechts', 'ganz oben', 'ganz links', 'ganz unten', 'ganz rechts'][w / 90] : `${w < 180 ? 'oben' : 'unten'} ${w < 90 || w > 270 ? 'rechts' : 'links'}`;
        return zahl(`Wie groß ist ${n} ${w}°?${s === 1 ? '' : ` Denk an ${f ? 'sin 30°' : 'cos 60°'} = 0,5.`}`, v, '', `Wo liegt der Punkt bei ${w}°? ${f ? 'Wie hoch?' : 'Wie weit rechts oder links?'}`, s === 1 ? `Der Punkt liegt ${wo}${v === 0 ? (f ? ', genau auf der Mittellinie. Der Sinus ist die Höhe. Sie ist hier 0' : `, genau ${w === 90 ? 'über' : 'unter'} der Mitte. Er ist weder rechts noch links. Der Kosinus ist 0`) : f ? (v > 0 ? '. Der Kreis hat den Radius 1. Der Sinus ist die Höhe, also 1' : ', 1 unter der Mittellinie. Unten zählt die Höhe negativ: −1') : (v > 0 ? '. Der Kreis hat den Radius 1. Der Kosinus misst nach rechts, also 1' : ', 1 von der Mitte entfernt. Links zählt der Kosinus negativ: −1')}.` : `Der Punkt liegt ${wo}. Er ist 0,5 von der ${f ? 'Mittellinie weg' : 'Mitte zur Seite gerückt'}${w === (f ? 30 : 60) ? '' : `, so weit wie bei ${f ? 30 : 60}°`}. ${f ? (v > 0 ? 'Oben zählt die Höhe positiv' : 'Unten zählt die Höhe negativ') : (v > 0 ? 'Rechts zählt der Kosinus positiv' : 'Links zählt der Kosinus negativ')}: ${mi(v)}.`, dial('bogen', w), { sign: true, fallen: [[-v, 'vorzeichen', f ? 'Oben ist der Sinus positiv, unten negativ.' : 'Rechts ist der Kosinus positiv, links negativ.'], [s === 1 ? o : rund(o, 2), 'begriff', f ? HOCH : SEIT], ...(s === 1 ? [[v === 0 ? -o : 0, 'ablesen', 'Fahr auf dem Kreis bis zu diesem Winkel. Wo steht der Punkt?']] : []), [w, 'begriff', 'Das ist der Winkel. Gesucht ist eine Zahl von −1 bis 1.']].filter(([x]) => x !== v) });
      },
      (s, r) => {
        const w = s === 1 ? 10 * z(r, 1, 8) : 5 * z(r, 2, 17), f = s === 1 || (s === 3 && r() < .5), unten = s === 3 && f, u = unten ? 180 + w : w, x = unten ? 360 - w : f ? 180 - w : 360 - w, n = f ? 'Sinus' : 'Kosinus';
        return zahl(`Welcher andere Winkel zwischen 0° und 360° hat denselben ${n} wie ${u}°?`, x, '°', f ? 'Welcher andere Punkt auf dem Kreis liegt gleich hoch?' : 'Welcher andere Punkt liegt genauso weit rechts oder links?', unten ? `${u}° ist 180° + ${w}°. Der Punkt liegt links unten. Gleich tief liegt der Punkt rechts unten. Er ist ${w}° vor der vollen Runde: 360° − ${w}° = ${x}°.` : f ? `Gleicher Sinus heißt gleiche Höhe. Der zweite Punkt liegt gespiegelt auf der linken Seite. Er ist ${w}° vor 180°: 180° − ${w}° = ${x}°.` : `Gleicher Kosinus heißt gleich weit rechts. Der zweite Punkt liegt genau darunter, gespiegelt an der Mittellinie. Er ist ${w}° vor der vollen Runde: 360° − ${w}° = ${x}°.`, big(`${f ? 'sin' : 'cos'} ${u}° = ${f ? 'sin' : 'cos'} ?`), { fallen: [[unten || !f ? 180 - w : 360 - w, 'regel', f ? 'Dieser Punkt liegt nicht auf derselben Höhe.' : 'Dieser Punkt liegt auf der anderen Seite, links statt rechts.'], [unten ? w : 180 + w, 'vorzeichen', 'Dort hat der Wert das andere Vorzeichen.'], [90 - w, 'begriff', f ? 'Dieser Winkel gehört zum Tausch von Sinus und Kosinus.' : 'Dieser Winkel gehört zum Tausch von Kosinus und Sinus.']].filter(([v]) => v !== u) });
      }
    ]
  });

  const piT = (p, q) => q === 1 ? (p === 1 ? 'π' : `${p}π`) : `{${p === 1 ? '' : p}π/${q}}`, ggt = (a, b) => b ? ggt(b, a % b) : a;
  Fertig('sinus.grad', {
    merk: '180° sind π. Alles andere ist ein Bruchteil davon.',
    clip: [
      ['An der Sinuskurve steht π statt 180°. Was heißt das?', welle(W1, [wel(1, 1)], [[PI, 0]])],
      ['Das ist das Bogenmaß: der Weg auf dem Kreis mit Radius 1.', dial('bogen', 0, { rad: true }, 180)],
      ['Der ganze Rand ist 2π mal 1 lang, der halbe also π. 180 Grad sind π.', big(['halber Rand = π', '180° = [π]'])],
      ['Jeder Winkel ist ein Teil von 180°. 60° sind ein Drittel davon.', big('{60°/180°} = {1/3}')],
      ['Wie groß sind dann 60° im Bogenmaß?', big(['180° = π', '60° = [?]']), { frage: ['{π/3}', '3π'], ok: 0 }],
      ['π Drittel! Teile den Winkel durch 180, dann mal π.', big(['60° = {60/180} · π', '= {π/3}'])],
      ['Zurück geht es genauso: Ersetze π durch 180°. π Halbe sind 90°.', big(['{π/2} = {180°/2}', '= 90°'])]
    ],
    zeig: [
      ['Wie groß sind 150° im Bogenmaß?', dial('bogen', 150)],
      ['Du weißt: 180° sind π. Frage also: Welcher Teil von 180° sind 150°?', big('180° = π')],
      ['Teile 150 durch 180 und kürze mit 30. Das sind {5/6}.', big('{150/180} = {5/6}')],
      ['150° sind also {5/6} von π. Mit dem Taschenrechner: 5 · π : 6 ≈ 2,62.', big(['150° = {5π/6}', '≈ 2,62'])]
    ],
    anders: [
      ['Denk an eine Pizza. Die halbe Pizza ist π.', { k: 'torte', n: 2, f: 1 }],
      ['Teile die halbe Pizza in 6 Stücke. Jedes hat 30° und ist ein Sechstel von π.', { k: 'torte', n: 12, f: 1 }],
      ['60° sind zwei Stücke, also zwei Sechstel. Das ist ein Drittel von π.', { k: 'torte', n: 12, f: 2 }]
    ],
    gen: [
      (s, r) => {
        const w = aus(r, s === 1 ? [30, 45, 60, 90, 180, 360, 20, 36] : s === 2 ? [120, 135, 150, 210, 240, 270, 300, 225, 72] : [15, 75, 105, 12, 40, 100, 165, 330, 540, 720, 405]), g = ggt(w, 180), p = w / g, q = 180 / g;
        return zahl(`${w}° = ? · π. ${q === 1 ? 'Welche Zahl steht vor dem π?' : 'Welcher Bruch steht vor dem π?'}`, w / 180, '· π', w > 180 ? '180° sind π. Dein Winkel ist größer. Teile ihn durch 180.' : '180° sind π. Welcher Teil davon ist dein Winkel?', q === 1 ? `Zu 180° gehört π. ${p === 1 ? 'Das ist genau dein Winkel' : `${w}° sind ${p}-mal so viel`}: ${w} : 180 = ${p}. Vor dem π steht ${p}.` : `Zu 180° gehört π. ${w < 180 ? 'Dein Winkel ist ein Bruchteil davon' : 'Dein Winkel ist größer. Teile trotzdem durch 180'}: {${w}/180}. Kürze mit ${g}: {${p}/${q}}. Also ${w}° = ${piT(p, q)}.`, w <= 360 && w % 15 === 0 ? dial('bogen', w) : big(`${w}° = ? · π`), { frac: true, show: q === 1 ? `${p}` : `${p}/${q}`, fallen: [[w / 360, 'regel', 'Der ganze Kreis ist 2π, nicht π. Teile durch 180.'], [180 / w, 'operation', 'Umgekehrt: Teile deinen Winkel durch 180.'], [w / 100, 'begriff', 'Hier geht es nicht um Prozent. Vergleiche mit 180°.']] });
      },
      (s, r) => {
        if (s < 3) { const [p, q] = aus(r, s === 1 ? [[1, 1], [2, 1], [1, 2], [1, 3], [1, 4], [1, 6], [1, 5], [1, 9]] : [[2, 3], [3, 4], [5, 6], [3, 2], [4, 3], [7, 6], [5, 4], [5, 3], [2, 5], [7, 4]]), x = 180 * p / q; return zahl(`Wie viel Grad sind ${piT(p, q)}?`, x, '°', 'Ersetze π durch 180°.', q === 1 ? (p === 1 ? 'π ist der Weg um den halben Kreis mit Radius 1. Der halbe Kreis hat 180°.' : `π steht für 180°. ${p}π ist ${p}-mal so viel: ${p} · 180° = ${x}°.${p === 2 ? ' Das ist der ganze Kreis.' : ''}`) : `π steht für 180°. Unten steht ${q}, also teilst du durch ${q}: 180° : ${q} = ${180 / q}°.${p > 1 ? ` Oben steht ${p}, also nimmst du mal ${p}: ${180 / q}° · ${p} = ${x}°.` : ''}`, big(`${piT(p, q)} = ?°`), { fallen: [[2 * x, 'regel', 'Der ganze Kreis ist 2π. Zu π gehört der halbe Kreis.'], ...(p > 1 && q > 1 ? [[180 / q, 'schritt', `Das ist {1/${q}} von 180°. Du brauchst ${p} davon.`]] : []), [rund(180 * q / p, 1), 'operation', q === 1 ? 'Vor dem π steht eine ganze Zahl. Nimm 180° damit mal.' : 'Oben und unten sind vertauscht.'], [rund(PI * p / q, 2), 'begriff', 'Das ist das Bogenmaß als Dezimalzahl. Gesucht sind Grad.']], ...(q > 1 && p > 1 ? { schritte: [[`Wie viel Grad sind {π/${q}}?`, 180 / q], [`Und ${p}-mal so viel?`, x]] } : {}) }); }
        if (r() < .5) { const w = z(r, 11, 170), x = w * PI / 180; return rzahl(`Wie groß ist ${w}° im Bogenmaß?`, x, 2, '', 'Teile durch 180. Dann nimm mal π.', `180° sind π. ${w}° sind der Anteil ${w} : 180 davon. Nimm diesen Anteil mal π: ${w} : 180 · π ≈ ${de(x, 2)}.`, big(`${w}° = ?`), { fallen: [[w / PI * 180, 'operation', 'Das ist die andere Richtung. Aus Grad wird eine kleine Zahl.'], [w * PI / 360, 'regel', 'Der ganze Kreis ist 2π. Teile durch 180.'], [w / 180, 'schritt', 'Das ist der Anteil. Nimm ihn noch mal π.']], schritte: ['Tippe ein: ' + w + ' : 180 · π. Runde auf zwei Nachkommastellen.'] }); }
        const x = z(r, 3, 60) / 10, w = x * 180 / PI; return rzahl(`Ein Winkel hat das Bogenmaß ${de(x)}. Wie viel Grad sind das?`, w, 0, '°', 'π gehört zu 180°. Teile durch π, dann mal 180.', `Zum Bogenmaß π gehören 180°. Vergleiche ${de(x)} mit π: ${de(x)} : π. So viel von 180° ist dein Winkel: ${de(x)} : π · 180 ≈ ${rund(w, 0)}°.`, big(`${de(x)} = ?°`), { fallen: [[x * 180, 'schritt', 'Das Teilen durch π fehlt noch.'], [w * 2, 'regel', 'π gehört zu 180°, nicht zu 360°.'], [x * PI / 180, 'operation', 'Das ist die andere Richtung. Ein Winkel in Grad ist die größere Zahl.']], schritte: ['Tippe ein: ' + de(x) + ' : π · 180. Runde auf Ganze.'] });
      }
    ]
  });

  Fertig('sinus.amplitude', {
    merk: 'Die Mittellinie liegt zwischen oben und unten. Von ihr bis ganz oben ist die Amplitude.',
    clip: [
      ['Eine Schaukel: Wie weit schwingt sie aus?', welle([0, 12.6, 0, 6], [wel(2, 1, 0, 3)])],
      ['Der höchste Wert ist 5. Der tiefste ist 1.', welle([0, 12.6, 0, 6], [wel(2, 1, 0, 3)], [[PI / 2, 5], [3 * PI / 2, 1]])],
      ['Genau dazwischen liegt die Mittellinie: 5 plus 1, durch 2, also bei 3.', welle([0, 12.6, 0, 6], [wel(2, 1, 0, 3), gerade(3)])],
      ['Die Amplitude ist der Weg von der Mittellinie bis ganz oben. Wie groß?', big(['oben 5', 'Mittellinie 3', 'unten 1']), { frage: ['4', '2'], ok: 1 }],
      ['2! Von 3 bis 5. Nicht von ganz unten.', big('5 − 3 = [2]')],
      ['Der Sinus pendelt von −1 bis 1. Mal 2: von −2 bis 2. Plus 3: von 1 bis 5.', tab(['sin(x)', '−1 bis 1'], ['2 · sin(x)', '−2 bis 2'], ['2 · sin(x) + 3', '1 bis 5'])],
      ['Darum steht die Amplitude vorn und die Mittellinie hinten.', big('y = 2 · sin(x) + 3')]
    ],
    zeig: [
      ['Eine Welle geht hoch bis 8 und runter bis 2. Wie groß sind Mittellinie und Amplitude?', welle([0, 6.6, 0, 10, 1, 2], [wel(3, 1, 0, 5)])],
      ['Die Mittellinie liegt genau dazwischen: 8 + 2 = 10, geteilt durch 2 sind 5.', big('(8 + 2) : 2 = 5')],
      ['Amplitude: Von der Mittellinie 5 bis oben 8 sind es 3.', welle([0, 6.6, 0, 10, 1, 2], [wel(3, 1, 0, 5), gerade(5)], [[PI / 2, 8]])],
      ['Die Amplitude steht vorn, die Mittellinie hinten: y = 3 · sin(x) + 5.', big('y = 3 · sin(x) + 5')]
    ],
    anders: [
      ['Eine Welle geht von 2 bis 8. Miss zuerst ihre ganze Höhe: 8 − 2 = 6.', { k: 'model', total: '6', parts: ['3', '3'] }],
      ['Die Hälfte davon ist die Amplitude: 3.', big('6 : 2 = 3')],
      ['Geh vom tiefsten Punkt um 3 hoch. Da ist die Mittellinie: 2 + 3 = 5.', welle([0, 6.6, 0, 10, 1, 2], [wel(3, 1, 0, 5), gerade(5)], [[3 * PI / 2, 2]])]
    ],
    gen: [
      (s, r) => {
        const a = s === 3 ? z(r, 3, 15) / 2 : z(r, 1, 3), d = s === 1 ? z(r, a, 5) + (a > 1 ? 0 : 1) : s === 2 ? z(r, -2, 2) : z(r, -8, 20) / 2, A = r() < .5, o = d + a, u = d - a, x = A ? a : d;
        const pic = s === 3 ? tab(['', 'Wert'], ['höchster', mi(o)], ['tiefster', mi(u)]) : welle([0, 6.6, s === 1 ? 0 : -6, s === 1 ? 9 : 6, 1, 1], [wel(a, 1, 0, d)], [[PI / 2, o], [3 * PI / 2, u]]);
        return zahl(s === 3 ? `Eine Welle hat den höchsten Wert ${mi(o)} und den tiefsten Wert ${mi(u)}. ${A ? 'Wie groß ist die Amplitude?' : 'Wo liegt die Mittellinie?'}` : A ? 'Wie groß ist die Amplitude dieser Welle?' : 'Auf welcher Höhe liegt die Mittellinie dieser Welle?', x, '', A ? 'Wie weit ist es von der Mitte bis ganz oben?' : 'Suche die Mitte zwischen höchstem und tiefstem Wert.', A ? `Vom tiefsten Wert ${mi(u)} bis zum höchsten ${mi(o)} sind es ${de(2 * a)}. Die Mittellinie liegt genau dazwischen. Von ihr bis ganz oben ist es die Hälfte: ${de(a)}.` : `Die Mittellinie liegt genau zwischen oben und unten. Zähle beide Werte zusammen und teile durch 2: (${mi(o)} + ${kl(u)}) : 2 = ${mi(d)}.`, pic, {
          sign: true, fallen: A ? [[2 * a, 'begriff', 'Das ist der Abstand von ganz unten bis ganz oben. Die Amplitude ist die Hälfte.'], [o, 'ablesen', 'Das ist der höchste Wert. Miss von der Mittellinie aus.'], [d, 'begriff', 'Das ist die Mittellinie. Gesucht ist die Amplitude.']] : [[a, 'begriff', 'Das ist die Amplitude. Gesucht ist die Höhe der Mitte.'], [o + u, 'schritt', 'Die Summe stimmt. Teile sie noch durch 2.'], [-d, 'vorzeichen', 'Prüfe das Vorzeichen. Liegt die Mitte über oder unter 0?'], [0, 'ablesen', 'Diese Welle schwingt nicht um die x-Achse.']],
          schritte: A ? [['Wie weit ist es von ganz unten bis ganz oben?', 2 * a], ['Und die Hälfte davon?', a]] : [['Zähle höchsten und tiefsten Wert zusammen.', o + u], ['Teile durch 2.', d]]
        });
      },
      (s, r) => {
        const a = s === 3 ? z(r, 3, 12) / 2 : z(r, 2, 6), d = s === 1 ? z(r, 1, 9) : z(r, 1, 9) * (r() < .5 ? -1 : 1), gr = r() < .5, x = gr ? d + a : d - a, t = `y = ${de(a)} · sin(${s === 3 ? `${z(r, 2, 4)}x` : 'x'}) ${pm(d)}`;
        return zahl(`Welchen ${gr ? 'größten' : 'kleinsten'} Wert erreicht ${t}?`, x, '', `Der Sinus wird höchstens 1 und mindestens −1.`, `Hinten steht die Mittellinie ${mi(d)}, vorn die Amplitude ${de(a)}. Ganz ${gr ? 'oben ist der Sinus 1' : 'unten ist der Sinus −1'}. Die Welle liegt dann ${de(a)} ${gr ? 'über' : 'unter'} der Mittellinie: ${de(a)} · ${gr ? '1' : '(−1)'} ${pm(d)} = ${mi(x)}.`, big(t), { sign: true, fallen: [[gr ? d - a : d + a, 'vorzeichen', gr ? 'Das ist der kleinste Wert. Nimm den Sinus gleich 1.' : 'Das ist der größte Wert. Nimm den Sinus gleich −1.'], [gr ? a : -a, 'schritt', `Die ${mi(d)} am Ende fehlt noch.`], [d, 'begriff', 'Das ist die Mittellinie. Die Welle schwingt darüber und darunter.'], [gr ? 90 * a + d : -90 * a + d, 'begriff', 'Setze nicht den Winkel ein. Der Sinus wird höchstens 1.']], schritte: [[`Wie groß ist der Sinus ${gr ? 'höchstens' : 'mindestens'}?`, gr ? 1 : -1], [`Und das mal ${de(a)}?`, gr ? a : -a], [`Und dann ${d < 0 ? 'minus' : 'plus'} ${Math.abs(d)}?`, x]] });
      }
    ]
  });

  Fertig('sinus.periode', {
    merk: 'Die Periode ist 2π geteilt durch die Zahl vor dem x.',
    clip: [
      ['sin(2x) statt sin(x): Was macht die 2 mit der Welle?', big(['y = sin(x)', 'y = sin([2]x)'])],
      ['Bei sin(x) ist eine Welle 2π lang. Diese Länge heißt Periode.', welle(W1, [wel(1, 1)], [[0, 0], [2 * PI, 0]])],
      ['Die Welle ist fertig, wenn in der Klammer 2π steht.', tab(['in der Klammer', 'Welle'], ['0', 'Start'], ['2π', 'fertig'])],
      ['Bei sin(2x) steht 2x in der Klammer. Bei welchem x ist 2x gleich 2π?', big('2x = 2π'), { frage: ['bei x = π', 'bei x = 4π'], ok: 0 }],
      ['Bei π! Die Welle ist schon nach π fertig. Sie ist halb so lang.', welle(W1, [wel(1, 2, 0, 0, 'pink')], [[0, 0], [PI, 0]])],
      ['In die alte Länge 2π passen jetzt 2 Wellen.', welle(W1, [wel(1, 1), wel(1, 2, 0, 0, 'pink')], [[PI, 0], [2 * PI, 0]])],
      ['Periode: 2π geteilt durch die Zahl vor dem x.', big('2π : 2 = [π]')]
    ],
    zeig: [
      ['Welche Periode hat y = sin(4x)?', welle(W1, [wel(1, 4)])],
      ['Eine normale Welle ist 2π lang.', welle(W1, [wel(1, 1)], [[0, 0], [2 * PI, 0]])],
      ['Vor dem x steht 4. Es passen 4 Wellen in diese Länge.', big('2π : 4')],
      ['2π : 4 ist ein halbes π. So lang ist eine Welle.', welle(W1, [wel(1, 4)], [[0, 0], [PI / 2, 0]])]
    ],
    anders: [
      ['Du läufst eine Runde. Mit normalem Tempo brauchst du 12 Minuten.', reihe('1 Runde', '12 min')],
      ['Mit 4-fachem Tempo brauchst du 3 Minuten. Du teilst durch das Tempo.', reihe('4-faches Tempo', '3 min')],
      ['Die Zahl vor dem x ist das Tempo. Die Periode ist die Zeit für eine Runde.', big('2π : Tempo')]
    ],
    gen: [
      (s, r) => {
        if (s === 3) { const n = z(r, 2, 15), oben = r() < .35 && n % 2 ? 2 : 1, P = 2 * n / oben, t = `{${oben === 1 ? '' : oben}π/${n}}`; return zahl(`Welche Periode hat y = sin(${t} · t)? Die Antwort hat kein π mehr.`, P, '', `Rechne 2π geteilt durch ${t}. Das π kürzt sich weg.`, `Eine Welle ist fertig, wenn in der Klammer 2π steht. Das ist bei t = ${P}, denn ${t} · ${P} = 2π. Gerechnet: 2π : ${t} = 2 · ${n}${oben > 1 ? ` : ${oben}` : ''} = ${P}.`, big(`y = sin(${t} · t)`), { fallen: [[n / oben, 'regel', 'Eine Welle ist 2π lang, nicht π.'], [rund(2 * oben / n, 2), 'operation', 'Durch einen Bruch teilst du, indem du mit dem Kehrwert malnimmst.'], [n, 'regel', 'Das ist die halbe Welle. Es kommt noch die Hälfte nach unten.']] }); }
        const [bt, b, pq] = aus(r, s === 1 ? [['x', 1, [2, 1]], ['2x', 2, [1, 1]], ['4x', 4, [1, 2]], ['8x', 8, [1, 4]], ['6x', 6, [1, 3]], ['10x', 10, [1, 5]]] : [['3x', 3, [2, 3]], ['5x', 5, [2, 5]], ['0,5x', .5, [4, 1]], ['7x', 7, [2, 7]], ['0,25x', .25, [8, 1]], ['12x', 12, [1, 6]], ['0,2x', .2, [10, 1]]]);
        return zahl(`Welche Periode hat y = sin(${bt})? Schreibe die Zahl, die vor dem π steht.`, 2 / b, '· π', `Teile 2π durch ${de(b)}.`, `${b === 1 ? 'Vor dem x steht keine Zahl, also Tempo 1. Das ist die normale Welle. Sie ist' : b > 1 ? `Vor dem x steht ${b}. Das ist das Tempo. Mit ${b}-fachem Tempo passen ${b} Wellen in 2π. Eine ist` : `Vor dem x steht ${de(b)}. Das Tempo ist kleiner als 1. Die Welle wird länger:`} 2π : ${de(b)} = ${piT(...pq)}${b < 1 ? '' : ' lang'}. Vor dem π steht ${pq[1] === 1 ? pq[0] : `{${pq[0]}/${pq[1]}}`}.`, b >= 1 && b <= 8 ? welle([0, 6.6, -2, 2], [wel(1, b)]) : big(`y = sin(${bt})`), { frac: true, show: pq[1] === 1 ? `${pq[0]}` : `${pq[0]}/${pq[1]}`, fallen: [[2 * b, 'operation', 'Schneller schwingen heißt kürzere Wellen. Teile, statt malzunehmen.'], [1 / b, 'regel', 'Eine normale Welle ist 2π lang, nicht π.'], [b, 'begriff', 'Das ist die Zahl vor dem x. Gesucht ist die Länge einer Welle.']] });
      },
      (s, r) => {
        if (s === 1) { const b = z(r, 1, 6); return zahl('Wie viele ganze Wellen passen hier zwischen 0 und 2π?', b, '', 'Eine Welle geht einmal hoch, einmal runter und zurück zur Mitte.', `Zu einer Welle gehören ein Berg und ein Tal. ${b === 1 ? 'Bis 2π siehst du 1 Berg und 1 Tal, also 1 Welle. Das ist die normale Welle y = sin(x)' : `Bis 2π siehst du ${b} Berge und ${b} Täler, also ${b} Wellen. Diese Zahl steht vor dem x: y = sin(${b}x)`}.`, welle([0, 6.4, -2, 2], [wel(1, b)]), { fallen: [[2 * b, 'ablesen', 'Du hast Berge und Täler einzeln gezählt. Zu einer Welle gehört beides.'], [2 * b + 1, 'ablesen', 'Das sind die Schnitte mit der x-Achse. Zähle ganze Wellen.'], [b - 1, 'ablesen', 'Da fehlt eine Welle. Zähle noch einmal von 0 bis 2π.']] }); }
        if (s === 2) { const [p, q, b] = aus(r, [[1, 1, 2], [1, 2, 4], [2, 3, 3], [1, 3, 6], [2, 5, 5], [4, 1, .5], [1, 4, 8], [1, 5, 10], [8, 1, .25]]); return zahl(`y = sin(b · x) hat die Periode ${piT(p, q)}. Wie groß ist b?`, b, '', 'Wie oft passt diese Länge in 2π?', `b ist das Tempo. Es zählt die Wellen, die in 2π passen. Eine Welle ist ${piT(p, q)} lang: 2π : ${piT(p, q)} = ${de(b)}.${b < 1 ? ` In 2π passt nur ${b === .5 ? 'eine halbe Welle' : 'ein Viertel einer Welle'}.` : ''}`, big(`Periode ${piT(p, q)}`), { fallen: [[rund(p / q, 2), 'begriff', 'Das ist die Zahl vor dem π in der Periode. b ist 2π geteilt durch die Periode.'], [b / 2, 'regel', 'Eine normale Welle ist 2π lang, nicht π.'], [rund(2 * p / q, 2), 'operation', 'Hier wird geteilt, nicht malgenommen.']] }); }
        const [T, wer] = aus(r, [[12, 'Ebbe und Flut wiederholen sich etwa alle 12 Stunden'], [24, 'Die Temperatur schwankt alle 24 Stunden gleich'], [4, 'Ein Atemzug dauert 4 Sekunden'], [8, 'Ein sehr langes Pendel braucht 8 Sekunden hin und zurück'], [10, 'Ein Riesenrad braucht 10 Minuten pro Runde'], [6, 'Eine Boje schwingt in 6 Sekunden auf und ab'], [5, 'Eine Feder schwingt in 5 Sekunden hin und her']]), [p, q] = T % 2 ? [2, T] : [1, T / 2];
        return zahl(`${wer}. Im Modell steht sin(b · t). Welcher Bruch steht in b vor dem π?`, 2 / T, '· π', `b ist 2π geteilt durch die Periode ${T}.`, `Die Welle ist fertig, wenn in der Klammer 2π steht. Das soll bei t = ${T} sein: b · ${T} = 2π. Also b = 2π : ${T} = ${piT(p, q)}. Vor dem π steht {${p}/${q}}.`, big(`Periode ${T}`), { frac: true, show: `${p}/${q}`, fallen: [[T / 2, 'operation', 'Umgekehrt: Teile 2π durch die Periode.'], [1 / T, 'regel', 'Eine normale Welle ist 2π lang, nicht π.'], [2 * T, 'operation', 'Hier wird geteilt, nicht malgenommen.'], [T, 'begriff', 'Das ist die Periode selbst. b ist das Tempo.']] });
      }
    ]
  });

  Fertig('sinus.verschieben', {
    merk: 'Minus in der Klammer schiebt nach rechts, plus nach links. Die Zahl dahinter hebt oder senkt.',
    clip: [
      ['Minus 2 schiebt nach rechts? Ja, wirklich!', big('y = sin(x − 2)')],
      ['Normal startet die Welle bei 0.', ebene([-1, 7, -2, 2], [wel(1, 1)], [[0, 0]])],
      ['Bei sin(x − 2) startet sie dort, wo die Klammer 0 ist.', big('x − 2 = 0')],
      ['Bei welchem x ist das?', reihe('x − 2 = 0', 'x = ?'), { frage: ['bei −2', 'bei 2'], ok: 1 }],
      ['Bei 2! Also liegt die Welle weiter rechts.', ebene([-1, 7, -2, 2], [wel(1, 1, 2, 0, 'pink')], [[2, 0]])],
      ['Plus 1 hinter der Klammer hebt alles um 1 an.', ebene([-1, 7, -1, 3], [wel(1, 1, 2, 1, 'pink')], [[2, 1]])],
      ['Merke: Frag, wann die Klammer 0 ist.', big('Klammer = [0]')]
    ],
    zeig: [
      ['Wie liegt y = sin(x + 3) + 1 im Vergleich zu y = sin(x)?', big('y = sin(x + 3) + 1')],
      ['Wann ist die Klammer 0? Bei x = −3.', big('x + 3 = 0')],
      ['Der Startpunkt rutscht von 0 nach −3. Also 3 nach links.', ebene([-4, 4, -2, 3], [wel(1, 1, -3, 0)], [[-3, 0]])],
      ['Die + 1 am Ende hebt alles um 1 nach oben.', ebene([-4, 4, -2, 3], [wel(1, 1, -3, 1)], [[-3, 1]])]
    ],
    anders: [
      ['Dein Freund startet 2 Sekunden später als du auf der Schaukel.', tab(['', 'Start'], ['du', '0 s'], ['Freund', '2 s'])],
      ['Nach x Sekunden schaukelt er erst x − 2 Sekunden. Seine Kurve heißt sin(x − 2).', big('sin(x − 2)')],
      ['Später starten heißt: Die Kurve liegt weiter rechts.', ebene([0, 8, -2, 2], [wel(1, 1, 0, 0), wel(1, 1, 2, 0, 'pink')], [[0, 0], [2, 0]])]
    ],
    gen: [
      (s, r) => {
        const c = z(r, 1, 6) * (r() < .5 ? -1 : 1), b = s === 3 ? z(r, 2, 4) : 1, d = s === 2 ? z(r, 1, 5) * (r() < .5 ? -1 : 1) : 0, a = s === 2 ? z(r, 2, 4) : 1, hoch = s === 2 && r() < .4, aus1 = s === 3 && r() < .6;
        const t = `y = ${a > 1 ? `${a} · ` : ''}sin(${b > 1 ? (aus1 ? `${b}x ${pm(-c * b)}` : `${b} · (x ${pm(-c)})`) : `x ${pm(-c)}`})${d ? ` ${pm(d)}` : ''}`, x = hoch ? d : c;
        return zahl(`Um wie viel ist ${t} verschoben? ${hoch ? 'Nach oben zählt plus, nach unten minus.' : 'Nach rechts zählt plus, nach links minus.'}`, x, '', hoch ? 'Welche Zahl steht hinter der Klammer?' : 'Bei welchem x wird die Klammer 0?', hoch ? `Hinter der Klammer steht ${pm(d)}. Diese Zahl kommt zu jeder Höhe dazu. Die ganze Welle rückt um ${Math.abs(d)} nach ${d > 0 ? 'oben' : 'unten'}. Die Antwort ist ${mi(d)}.` : `Die normale Welle startet bei 0. Diese startet dort, wo die Klammer 0 ist. ${aus1 ? `${b}x = ${mi(c * b)}, also x = ${mi(c)}` : `Das ist bei x = ${mi(c)}`}. Der Start rutscht um ${Math.abs(c)} nach ${c > 0 ? 'rechts' : 'links'}.`, big(t), { sign: true, fallen: [[-x, 'vorzeichen', hoch ? 'Plus hinter der Klammer hebt an, minus senkt ab.' : 'In der Klammer ist es umgekehrt: Minus schiebt nach rechts.'], ...(d ? [[hoch ? c : d, 'begriff', hoch ? 'Das ist die Verschiebung zur Seite. Gefragt ist hoch oder runter.' : 'Das ist die Verschiebung nach oben oder unten. Schau in die Klammer.']] : []), ...(aus1 ? [[c * b, 'schritt', `Setze die Klammer gleich 0. Du musst noch durch ${b} teilen.`]] : []), ...(b > 1 ? [[b, 'begriff', 'Das ist das Tempo der Welle, nicht die Verschiebung.']] : []), ...(a > 1 ? [[a, 'begriff', 'Das ist die Amplitude, nicht die Verschiebung.']] : [])], ...(aus1 ? { schritte: [[`${b}x = ${mi(c * b)}. Wie groß ist x?`, c]] } : {}) });
      },
      (s, r) => {
        const re = r() < .5, c = re ? PI / 2 : -PI / 2, a = s === 1 ? 1 : z(r, 1, 3), d = s === 1 ? 0 : z(r, 1, 2) * (r() < .5 ? -1 : 1), G = (a, v, d) => `y = ${a > 1 ? `${a} · ` : ''}sin(x ${v} {π/2})${d ? ` ${pm(d)}` : ''}`, nurH = s === 1 && r() < .4, h = z(r, 1, 2) * (r() < .5 ? -1 : 1);
        if (nurH) return wahl(r, 'Welche Gleichung gehört zu dieser Kurve?', `y = sin(x) ${pm(h)}`, [[`y = sin(x) ${pm(-h)}`, 'vorzeichen', `Diese Kurve läge ${h > 0 ? 'unter' : 'über'} der x-Achse.`], [`y = sin(x ${pm(h)})`, 'begriff', 'In der Klammer verschiebst du nach rechts oder links.']], 'Um welche Höhe schwingt die Welle?', `Die Welle schwingt um ${mi(h)}, nicht um 0. Sie ist um ${Math.abs(h)} nach ${h > 0 ? 'oben' : 'unten'} gerückt. Das macht die Zahl hinter der Klammer: ${pm(h)}. In der Klammer würde sie zur Seite rutschen.`, welle([-3.3, 6.6, -4, 4], [wel(1, 1, 0, h)], [[0, h]]));
        const f = [[G(a, re ? '+' : '−', d), 'vorzeichen', `Diese Kurve ist nach ${re ? 'links' : 'rechts'} verschoben. In der Klammer ist es umgekehrt.`], s === 1 ? [`y = sin(x) ${re ? '−' : '+'} 1`, 'begriff', 'Eine Zahl hinter der Klammer schiebt nach oben oder unten.'] : r() < .5 ? [G(a, re ? '−' : '+', -d), 'vorzeichen', `Diese Kurve schwingt um ${mi(-d)}. Schau auf die Mitte.`] : [G(a === 3 ? 1 : a + 1, re ? '−' : '+', d), 'ablesen', 'Die Amplitude passt nicht. Miss von der Mitte bis ganz oben.']];
        return wahl(r, 'Welche Gleichung gehört zu dieser Kurve?', G(a, re ? '−' : '+', d), s === 3 ? mische(r, f) : f, 'Der markierte Punkt war vorher bei x = 0. Wohin ist er gerutscht?', `Der markierte Punkt ist der Start der Welle. Er liegt bei ${re ? '' : '−'}{π/2} statt bei 0, also ${re ? 'rechts' : 'links'}. Dort muss die Klammer 0 sein: x ${re ? '−' : '+'} {π/2}.${d ? ` Die Mitte liegt bei ${mi(d)}, darum hinten ${pm(d)}.` : ''}${a > 1 ? ` Vorn steht die Amplitude ${a}.` : ''}`, welle([-3.3, 6.6, -5, 5], [wel(a, 1, c, d)], [[c, d]]));
      }
    ]
  });

  Fertig('sinus.modell', {
    merk: 'Suche drei Dinge: Mitte, Amplitude und Periode, also wie lange eine Runde dauert.',
    clip: [
      ['Wie hoch bist du im Riesenrad nach 3 Minuten?', dial('kreis', 0)],
      ['Ganz oben: 45 Meter. Ganz unten: 5 Meter.', tab(['oben', '45 m'], ['unten', '5 m'])],
      ['Die Mitte: 45 plus 5, durch 2, also 25. Bis ganz oben sind es 20: die Amplitude.', ebene([0, 12, 0, 50, 3, 10], [wel(20, PI / 6, 0, 25), gerade(25)])],
      ['Eine Runde dauert 12 Minuten. Du startest in der Mitte, es geht hoch.', big('12 min = 1 Runde')],
      ['Wo bist du nach 3 Minuten?', big('{3/12} Runde'), { frage: ['ganz oben', 'wieder in der Mitte'], ok: 0 }],
      ['Ganz oben, 45 Meter! Denn 3 von 12 Minuten sind eine Viertelrunde.', ebene([0, 12, 0, 50, 3, 10], [wel(20, PI / 6, 0, 25)], [[3, 45]])],
      ['Mitte 25, Amplitude 20, Periode 12 Minuten: Das legt die ganze Kurve fest.', ebene([0, 12, 0, 50, 3, 10], [wel(20, PI / 6, 0, 25), gerade(25)], [[0, 25], [3, 45], [6, 25], [9, 5], [12, 25]])]
    ],
    zeig: [
      ['Das Wasser steht h(t) = 2 · sin({π/6} · t) + 3 Meter hoch, t in Stunden. Wie hoch ist es bei t = 1?', ebene([0, 12, 0, 6, 3, 1], [wel(2, PI / 6, 0, 3)])],
      ['Setze 1 ein. In der Klammer steht {π/6}. Das sind 30°.', big('{π/6} = 30°')],
      ['sin 30° ist 0,5.', big('sin 30° = 0,5')],
      ['2 · 0,5 + 3 = 4. Das Wasser steht 4 m hoch.', ebene([0, 12, 0, 6, 3, 1], [wel(2, PI / 6, 0, 3)], [[1, 4]])]
    ],
    anders: [
      ['Lies die Gleichung wie einen Steckbrief. Hinten steht die Mitte: 3 m.', big('2 · sin({π/6} · t) + [3]')],
      ['Vorn steht die Amplitude: 2 m. Also schwankt das Wasser von 1 m bis 5 m.', tab(['Flut', '3 + 2 = 5'], ['Ebbe', '3 − 2 = 1'])],
      ['2π : {π/6} = 12. Alle 12 Stunden wiederholt es sich. Nach 3 Stunden ist Flut.', ebene([0, 12, 0, 6, 3, 1], [wel(2, PI / 6, 0, 3)], [[3, 5], [9, 1]])]
    ],
    gen: [
      (s, r) => {
        if (s === 1) { const R = 5 * z(r, 2, 8), u = z(r, 1, 6), o = u + 2 * R, art = z(r, 0, 2); return zahl(art === 2 ? `Die Höhe einer Gondel schwingt um die Mitte ${u + R} m mit der Amplitude ${R} m. Wie hoch ist sie ganz oben?` : `Eine Gondel fährt zwischen ${u} m und ${o} m Höhe. ${art ? 'Wie groß ist die Amplitude?' : 'Auf welcher Höhe liegt die Mitte?'}`, [u + R, R, o][art], 'm', art === 1 ? 'Wie weit ist es von der Mitte bis ganz oben?' : art ? 'Die Amplitude geht von der Mitte bis ganz oben.' : 'Suche die Mitte zwischen ganz oben und ganz unten.', art === 1 ? `Von ganz unten bis ganz oben sind es ${o} − ${u} = ${2 * R} m. Die Mitte liegt genau dazwischen. Von ihr bis ganz oben ist es die Hälfte: ${2 * R} : 2 = ${R} m.` : art ? `Die Amplitude ist der Weg von der Mitte bis ganz oben. Geh von der Mitte ${u + R} m um ${R} m hoch: ${u + R} + ${R} = ${o} m.` : `Die Mitte liegt genau zwischen oben und unten. Zähle beide Höhen zusammen und teile durch 2: (${o} + ${u}) : 2 = ${u + R} m.`, art === 2 ? tab(['', 'Höhe'], ['oben', '?'], ['Mitte', `${u + R} m`]) : tab(['', 'Höhe'], ['oben', `${o} m`], ['unten', `${u} m`]), { fallen: art === 2 ? [[u + R, 'schritt', 'Das ist die Mitte. Die Amplitude kommt noch dazu.'], [u, 'vorzeichen', 'Das ist ganz unten. Nach oben kommt die Amplitude dazu.'], [u + 2 * R + R, 'schritt', 'Zähle die Amplitude einmal dazu, nicht zweimal.']] : [[2 * R, 'begriff', 'Das ist die ganze Höhe von unten bis oben. Du brauchst die Hälfte.'], [art ? u + R : R, 'begriff', art ? 'Das ist die Mitte. Gesucht ist die Amplitude.' : 'Das ist die Amplitude. Die Mitte misst du vom Boden aus.'], [o + u, art ? 'operation' : 'schritt', art ? 'Für die Amplitude ziehst du ab: oben minus unten, dann durch 2.' : 'Teile die Summe noch durch 2.']], ...(art === 2 ? {} : { schritte: [['Wie weit ist es von ganz unten bis ganz oben?', 2 * R], ['Und die Hälfte davon?', R], ...(art ? [] : [[`Geh von ${u} m um so viel hoch. Wo bist du?`, u + R]])] }) }); }
        const a = s === 2 ? 2 * z(r, 1, 3) : z(r, 2, 20), d = a + z(r, 1, s === 2 ? 4 : 9), [n, T] = s === 2 ? aus(r, [[6, 12], [3, 6], [12, 24]]) : (T => [T / 2, T])(2 * z(r, 4, 15)), t = s === 2 ? aus(r, [1, 3, 5, 7, 9, 11, 6]) * T / 12 : z(r, 1, T - 1), g = 360 / T * t, sw = s === 2 ? rund(SIN(g), 6) : SIN(g), x = a * sw + d, f = `${a} · sin({π/${n}} · t) + ${d}`;
        if (s === 2) return zahl(`Wasserstand in Metern: h(t) = ${f}. Wie hoch steht es bei t = ${de(t)}?`, x, 'm', `In der Klammer steht ein Winkel im Bogenmaß. {π/${n}} · ${de(t)} sind ${de(g)}°.`, `Setze t = ${de(t)} ein. In der Klammer steht dann {π/${n}} · ${de(t)}. π sind 180°, also sind das ${g}°. sin ${g}° = ${mi(sw)}. Dann ${a} · ${kl(sw)} + ${d} = ${de(x)}. Das Wasser steht ${de(x)} m hoch.`, ebene([0, T, 0, a + d + 2, T / 4, Math.ceil((a + d) / 6)], [wel(a, PI / n, 0, d)]), { fallen: [[-a * sw + d, 'vorzeichen', `Prüfe das Vorzeichen vom Sinus bei ${g}°.`], [(a + d) * sw, 'vorrang', `Erst ${a} mal Sinus, dann plus ${d}.`], [a * sw, 'schritt', `Die ${d} am Ende fehlt noch.`], [a + d, 'ablesen', 'Das ist der höchste Stand. Setze erst t ein.']].filter(([v]) => v >= 0 && Math.abs(v - x) > 1e-9), sign: true, schritte: [[`Wie viel Grad sind {π/${n}} · ${de(t)}?`, g], [`Wie groß ist sin ${g}°?`, sw], [`Rechne ${a} mal das, dann plus ${d}.`, x]] });
        return rzahl(`Höhe in Metern: h(t) = ${f}. Wie hoch ist es bei t = ${t}?`, x, 1, 'm', 'Stelle den Taschenrechner auf RAD. Dann setze t ein.', `Setze t = ${t} ein. In der Klammer steht ein Bogenmaß, darum rechnet der Taschenrechner in RAD: ${a} · sin({π/${n}} · ${t}) + ${d} ${gl(x, 1)}. Die Höhe ist ${Math.abs(rund(x, 1) - x) < 1e-9 ? '' : 'etwa '}${de(x, 1)} m.`, ebene([0, T, 0, a + d + 2, Math.max(1, Math.round(T / 6)), Math.ceil((a + d) / 6)], [wel(a, PI / n, 0, d)]), { fallen: [[a * SIN(PI / n * t) + d, 'einheit', 'Dein Taschenrechner steht auf DEG. Stelle ihn für das Bogenmaß auf RAD um.'], [a * sw, 'schritt', `Die ${d} am Ende fehlt noch.`], [(a + d) * sw, 'vorrang', `Erst ${a} mal Sinus, dann plus ${d}.`]], schritte: [`Tippe ein: ${a} · sin(π : ${n} · ${t}) + ${d}, im Modus RAD. Runde auf eine Nachkommastelle.`] });
      },
      (s, r) => {
        const [wer, u] = aus(r, [['Eine Gondel am Riesenrad', 'Minuten'], ['Eine Boje', 'Sekunden'], ['Ein Gewicht an einer Feder', 'Sekunden']]), T = 4 * z(r, u === 'Minuten' ? 2 : 1, u === 'Minuten' ? 9 : 4), was = wer.includes('Gondel') ? `braucht ${T} min pro Runde` : `hat die Periode ${T} s`;
        const [start, frage, x, w, falsch] = s === 1 ? aus(r, [['Sie startet ganz unten', 'ist sie zum ersten Mal ganz oben', T / 2, `Eine Periode geht von ganz unten nach ganz oben und wieder zurück. Bis ganz oben ist es die Hälfte: ${T} : 2`, T / 4], ['Sie startet ganz oben', 'ist sie zum ersten Mal ganz unten', T / 2, `Eine Periode geht von ganz oben nach ganz unten und wieder zurück. Bis ganz unten ist es die Hälfte: ${T} : 2`, T / 4]]) : s === 2 ? aus(r, [['Sie startet in der Mitte und steigt', 'ist sie zum ersten Mal ganz oben', T / 4, `Eine Periode hat vier gleich lange Teile: hoch, zur Mitte, runter, zur Mitte. Bis ganz oben ist es der erste Teil: ${T} : 4`, T / 2], ['Sie startet in der Mitte und steigt', 'ist sie zum ersten Mal ganz unten', 3 * T / 4, `Eine Periode hat vier gleich lange Teile: hoch, zur Mitte, runter, zur Mitte. Bis ganz unten sind es drei. Ein Teil dauert ${T} : 4 = ${T / 4}. Also 3 · ${T / 4}`, T / 4], ['Sie startet in der Mitte und steigt', 'ist sie zum ersten Mal wieder dort', T / 2, `Eine Periode hat vier gleich lange Teile: hoch, zur Mitte, runter, zur Mitte. Nach zwei Teilen ist wieder die Mitte erreicht. Das ist die halbe Periode: ${T} : 2`, T]]) : aus(r, [['Sie startet in der Mitte und steigt', 'ist sie zum zweiten Mal ganz oben', 5 * T / 4, `Das erste Mal ganz oben kommt nach einem Viertel der Periode: ${T} : 4 = ${T / 4}. Das zweite Mal kommt eine ganze Periode später: ${T / 4} + ${T}`, T / 4], ['Sie startet in der Mitte und steigt', 'ist sie zum zweiten Mal ganz unten', 7 * T / 4, `Das erste Mal ganz unten kommt nach drei Vierteln der Periode: ${T} : 4 · 3 = ${3 * T / 4}. Das zweite Mal kommt eine ganze Periode später: ${3 * T / 4} + ${T}`, 3 * T / 4], ['Sie startet ganz unten', 'ist sie zum dritten Mal ganz oben', 5 * T / 2, `Das erste Mal ganz oben kommt nach der halben Periode: ${T} : 2 = ${T / 2}. Jedes weitere Mal braucht eine ganze Periode. Zwei kommen dazu: ${T / 2} + 2 · ${T}`, T / 2]]);
        const m = wer.includes('Gewicht'); return zahl(`${wer} ${was}. ${m ? start.replace('Sie', 'Es') : start}. Wann ${m ? frage.replace('sie', 'es') : frage}?`, x, x === 1 ? u.slice(0, -1) : u, 'Teile eine Runde in vier Viertel: Mitte, oben, Mitte, unten.', `${w} = ${x} ${x === 1 ? u.slice(0, -1) : u}.`, reihe('Mitte', 'oben', 'Mitte', 'unten'), { fallen: [[falsch, s === 3 ? 'schritt' : 'ablesen', s === 3 ? 'Das ist das erste Mal. Danach dauert es jeweils eine ganze Periode.' : 'Geh die Viertel noch einmal durch. Wo bist du dann?'], [T, 'begriff', 'Nach einer ganzen Periode bist du wieder am Start.'], [T / 8, 'schritt', 'Eine Periode hat vier Viertel, nicht acht.']].filter(([v]) => v !== x), schritte: [['Wie lange dauert ein Viertel der Periode?', T / 4], ['Zähle die Viertel. Wie lange dauert es zusammen?', x]] });
      }
    ]
  });

  // ---------- Grenzprozesse und Zahlen ----------
  const HALB = { a: 0, G: 1, q: .5, top: 1.15, xl: 'Schritt' }, w2 = (n, d) => Math.floor(Math.sqrt(n) * 10 ** d + 1e-9) / 10 ** d, dopp = x => de(rund(x, 6), 6);
  Fertig('grenzen.folge', {
    merk: 'Wird der Abstand zu einer Zahl so klein, wie du willst? Dann ist sie der Grenzwert.',
    clip: [
      ['Lauf immer die halbe Strecke. Kommst du je an?', dial('iter', 0, HALB)],
      ['Erst die Hälfte. Dann die Hälfte vom Rest.', dial('iter', 0, HALB, 2)],
      ['Und wieder die Hälfte vom Rest.', dial('iter', 2, HALB, 4)],
      ['Welcher Zahl kommst du immer näher?', reihe('0,5', '0,75', '0,875', '…'), { frage: ['der 1', 'gar keiner'], ok: 0 }],
      ['Der 1! Der Rest bis zur 1 halbiert sich jedes Mal.', tab(['Ort', '0,5', '0,75', '0,875'], ['Rest', '0,5', '0,25', '0,125'])],
      ['Du kommst nie ganz an. Aber der Abstand wird so klein, wie du willst.', dial('iter', 4, HALB, 7)],
      ['Darum heißt die 1 der Grenzwert dieser Zahlenfolge.', big('Grenzwert [1]')],
      ['Neue Folge: 1 durch n, mit immer größerem n. Sie läuft gegen 0.', reihe('{1/10}', '{1/100}', '{1/1000}', '→ 0')]
    ],
    zeig: [
      ['Wohin läuft 3 + {1/n}, wenn n immer größer wird?', big('3 + {1/n}')],
      ['Setze große Zahlen ein: n = 10 gibt 3,1. n = 100 gibt 3,01.', tab(['n', 'Wert'], ['10', '3,1'], ['100', '3,01'], ['1000', '3,001'])],
      ['Der Teil {1/n} wird immer kleiner. Er geht gegen 0.', reihe('0,1', '0,01', '0,001')],
      ['Übrig bleibt 3. Das ist der Grenzwert.', big('3 + {1/n} → 3')]
    ],
    anders: [
      ['Du teilst einen Kuchen mit immer mehr Freunden. Zu zweit bekommst du die Hälfte.', { k: 'torte', n: 2, f: 1 }],
      ['Zu zwölft ist dein Stück schon klein.', { k: 'torte', n: 12, f: 1 }],
      ['Bei einer Million sind es Krümel. Dein Stück {1/n} geht gegen 0.', big('{1/n} → 0')],
      ['Hast du schon 3 ganze Kuchen, bleiben am Ende diese 3.', big('3 + {1/n} → 3')]
    ],
    gen: [
      (s, r) => {
        if (s === 1) { const G = z(r, 1, 12), art = z(r, 0, 2), f = [n => G + 10 ** -n, n => G - 10 ** -n, n => G + .5 ** n][art], v = [1, 2, 3].map(f); return zahl(`Die Folge läuft immer so weiter: ${v.map(x => de(x, 4)).join('; ')}; … Welcher Zahl kommt sie beliebig nahe?`, G, '', 'Schau auf den letzten Wert. Welche ganze Zahl liegt am nächsten? Wie ändert sich der Abstand?', `Der Abstand zu ${G} wird immer kleiner: ${v.map(x => de(Math.abs(x - G), 4)).join('; ')}; … Er wird so klein, wie du willst. Darum ist ${G} der Grenzwert.`, reihe(...v.map(x => de(x, 4)), '…'), { fallen: [[rund(v[2], 4), 'ablesen', 'Das ist der letzte Wert, der dasteht. Die Folge geht noch weiter.'], [rund(f(4), 5), 'ablesen', 'Das ist der nächste Wert. Gesucht ist das Ziel.'], [art === 1 ? G - 1 : G + 1, 'ablesen', 'Schau, ob die Werte steigen oder fallen.'], [0, 'begriff', `Der Abstand geht gegen 0. Die Folge selbst geht woandershin.`]] }); }
        if (s === 2) { const G = z(r, 1, 15), k = z(r, 1, 9), minus = r() < .4; return zahl(`Wohin läuft ${G} ${minus ? '−' : '+'} {${k}/n}, wenn n immer größer wird?`, G, '', `Setze n = 1000 ein. Wie groß ist {${k}/n} dann noch?`, `Du teilst ${k} durch immer größere Zahlen. Der Bruch {${k}/n} wird dabei immer kleiner. Bei n = 1000 ist er nur noch ${de(k / 1000, 3)}. Er geht gegen 0. Übrig bleibt ${G}.`, big(`${G} ${minus ? '−' : '+'} {${k}/n}`), { sign: true, fallen: [[minus ? G - k : G + k, 'ablesen', 'Das ist der Wert bei n = 1. Setze große Zahlen ein.'], [0, 'schritt', 'Der Bruch geht gegen 0. Die Zahl davor bleibt aber stehen.'], [k, 'begriff', 'Diese Zahl wird durch immer größere Zahlen geteilt.']] }); }
        const c = z(r, 1, 5), g = aus(r, [1, 2, 3, 4, .5, 1.5, 2.5]), a = c * g, C = a % 1 ? 2 * c : c, A = a % 1 ? 2 * a : a, b = z(r, 1, 9), d = z(r, 0, 5), k = x => x === 1 ? 'n' : `${x}n`, N = `${k(C)}${d ? ` + ${d}` : ''}`; return zahl(`Wohin läuft {${k(A)} + ${b}/${N}}, wenn n immer größer wird?`, g, '', 'Setze n = 1000 ein. Welche Teile zählen dann noch?', `Für riesige n ${d ? 'fallen die Zahlen' : 'fällt die Zahl'} ohne n kaum ins Gewicht. Es zählen ${k(A)} oben und ${k(C)} unten. Das n kürzt sich weg: ${A} : ${C} = ${de(g)}.`, big(`{${k(A)} + ${b}/${N}}`), { sign: true, fallen: [[rund((A + b) / (C + d), 2), 'ablesen', 'Das ist der Wert bei n = 1. Setze große Zahlen ein.'], [0, 'regel', 'Oben und unten wachsen beide. Vergleiche, wie schnell.'], ...(d ? [[rund(b / d, 2), 'regel', 'Die Zahlen ohne n spielen für große n kaum eine Rolle.']] : []), [A, 'schritt', 'Unten wächst auch etwas mit. Teile die beiden Zahlen vor dem n.']] });
      },
      (s, r) => {
        const e = s === 1 ? z(r, 1, 3) : z(r, 2, 4), k = s === 1 ? 1 : z(r, 2, 9), g = 10 ** e;
        if (s < 3) return zahl(`Ab welcher natürlichen Zahl n ist {${k}/n} kleiner als ${de(1 / g, 5)}?`, k * g + 1, '', `Für welches n ist es genau ${de(1 / g, 5)}?`, `Bei n = ${tsd(k * g)} ist der Bruch genau ${de(1 / g, 5)}${k > 1 ? `, denn {${k}/${tsd(k * g)}} = {1/${tsd(g)}}` : ''}. Je größer n, desto kleiner der Bruch. Kleiner wird er also ab dem nächsten n: ${tsd(k * g + 1)}.`, big(`{${k}/n} < ${de(1 / g, 5)}`), { fallen: [[k * g, 'ablesen', `Da ist es genau ${de(1 / g, 5)}. Gefragt ist kleiner.`], ...(k > 1 ? [[g + 1, 'schritt', `Das passt zu {1/n}. Oben steht aber ${k}.`]] : []), [g * 10 + 1, 'stelle', `Zähle die Stellen. ${de(1 / g, 5)} ist {1/${tsd(g)}}.`], [k * g - 1, 'operation', 'Da ist der Bruch noch etwas zu groß. Ein größeres n macht ihn kleiner.']], schritte: [[`Für welches n ist {${k}/n} genau ${de(1 / g, 5)}?`, k * g], ['Und das nächste n?', k * g + 1]] });
        const q = aus(r, [.5, .1, .2]), t = aus(r, [.1, .01, .001, .05, .002]), n = Math.floor(Math.log(t) / Math.log(q) + 1e-9) + 1; return zahl(`Ab welcher natürlichen Zahl n ist ${de(q)} hoch n kleiner als ${de(t, 4)}?`, n, '', `Nimm immer wieder mal ${de(q)}. Zähle, wie oft.`, `Jeder Faktor ${de(q)} macht die Zahl kleiner. Bei n = ${n - 1} sind es noch ${de(q ** (n - 1), 10)}. Das ist nicht kleiner als ${de(t, 4)}. Bei n = ${n} sind es ${de(q ** n, 10)}. Das ist zum ersten Mal kleiner.`, big(`${de(q)}^{n} < ${de(t, 4)}`), { fallen: [[n - 1, 'ablesen', `Da sind es noch ${de(q ** (n - 1), 10)}. Geh einen Schritt weiter.`], [rund(q / t) , 'operation', 'Hier wird nicht geteilt. Nimm immer wieder denselben Faktor.'], [n + 1, 'ablesen', 'Es klappt schon einen Schritt früher.']] });
      }
    ]
  });

  Fertig('grenzen.neun', {
    merk: 'Ein Neuntel ist 0,111… Also sind neun Neuntel 0,999… Und das ist genau 1, ohne Lücke.',
    clip: [
      ['0,999… ist genau 1. Kein Trick!', dial('neun', 1)],
      ['Schau genau hin: Jede Neun macht die Lücke zehnmal kleiner.', dial('neun', 1, {}, 5)],
      ['Unendlich viele Neunen: Wie groß ist die Lücke dann?', big('1 − 0,999… = ?'), { frage: ['winzig klein', 'genau 0'], ok: 1 }],
      ['Genau 0! Denn die Lücke ist kleiner als jede positive Zahl.', big('1 − 0,999… = [0]')],
      ['Noch ein Beweis: 1 durch 9 ist 0,111… Rechne es schriftlich nach.', big(['1 : 9 = 0,111…', '{1/9} = 0,111…'])],
      ['Siebenmal so viel: 7 Neuntel sind 0,777…', big('{7/9} = 0,777…')],
      ['Neunmal so viel: 9 Neuntel sind 0,999… Aber 9 Neuntel sind 1!', big(['{9/9} = 0,999…', '{9/9} = 1'])],
      ['Beides ist gleich. Zwei Namen, eine Zahl.', big('0,999… = [1]')]
    ],
    zeig: [
      ['Welcher Bruch ist 0,777…? Nenne die Zahl x.', big('x = 0,777…')],
      ['Nimm alles mal 10: Dann ist 10x = 7,777…', big('10x = 7,777…')],
      ['Zieh x ab. Die Siebenen hinter dem Komma heben sich auf.', big(['10x − x = 7', '9x = 7'])],
      ['Also ist x = {7/9}.', big('0,777… = {7/9}')]
    ],
    anders: [
      ['Zwischen zwei verschiedenen Zahlen liegt immer noch eine Zahl, zum Beispiel ihre Mitte.', { k: 'nl', min: 0, max: 1, step: .1, marks: { .2: '0,2', .5: 'Mitte', .8: '0,8' } }],
      ['Suche eine Zahl zwischen 0,999… und 1. Sie müsste größer sein als 0,9 und 0,99 und 0,999 und immer so weiter.', reihe('0,9', '0,99', '0,999', '…')],
      ['Jede Zahl unter 1 wird aber irgendwann überholt. 0,9995 zum Beispiel schon von 0,9999.', big('0,9995 < 0,9999')],
      ['Es passt keine Zahl dazwischen. Also sind es nicht zwei Zahlen, sondern dieselbe: 0,999… = 1.', big('0,999… = 1')]
    ],
    gen: [
      (s, r) => {
        if (s === 1) { const d = z(r, 1, 9); return zahl(`Welcher Bruch ist 0,${`${d}`.repeat(3)}… mit unendlich vielen ${['Einsen', 'Zweien', 'Dreien', 'Vieren', 'Fünfen', 'Sechsen', 'Siebenen', 'Achten', 'Neunen'][d - 1]}?${d === 9 ? ' Eine ganze Zahl geht auch.' : ''}`, d / 9, '', 'Denk an {1/9} = 0,111…', d === 1 ? 'Teile 1 schriftlich durch 9. Es bleibt jedes Mal der Rest 1. So kommt 0,111… heraus. Also ist 0,111… = {1/9}.' : `Ein Neuntel ist 0,111… Deine Zahl 0,${`${d}`.repeat(3)}… ist ${d}-mal so viel. Also ${d} · {1/9} = {${d}/9}${d % 3 ? '' : ` = ${br(d, 9)}`}.`, big(`0,${`${d}`.repeat(3)}…`), { frac: true, show: brT(d, 9), fallen: [[d / 10, 'stelle', `{${d}/10} ist 0,${d}. Danach kommen aber noch unendlich viele Ziffern.`], [rund(d * 111 / 1000, 3), 'ablesen', 'Das hört nach drei Stellen auf. Die Zahl geht unendlich weiter.'], [d * 11 / 100, 'ablesen', 'Das hört nach zwei Stellen auf. Die Zahl geht unendlich weiter.']] }); }
        if (s === 2) { let n = z(r, 1, 98); if (n % 11 === 0) n++; const t = `${n}`.padStart(2, '0'); return zahl(`Welcher Bruch ist 0,${t.repeat(3)}… (immer wieder ${t})?`, n / 99, '', 'Nenne die Zahl x. Was ist 100x − x?', `100x schiebt das Komma um zwei Stellen: ${n},${t.repeat(2)}… Zieh x ab. Die Ziffern hinter dem Komma heben sich auf: 99x = ${n}. Also x = {${n}/99}${brT(n, 99) !== `${n}/99` ? ` = ${br(n, 99)}` : ''}.`, big(`x = 0,${t.repeat(2)}…`), { frac: true, show: brT(n, 99), fallen: [[n / 100, 'stelle', `{${n}/100} hört nach zwei Stellen auf. Die Zahl geht aber weiter.`], [n / 9, 'regel', 'Zwei Ziffern wiederholen sich. Dann steht unten 99.'], [n / 90, 'regel', 'Nimm mal 100, denn zwei Ziffern wiederholen sich. 100x − x sind 99x.']], schritte: [[`Wie viel ist 100x − x bei x = 0,${t.repeat(2)}…?`, n], ['Wie viele x sind das?', 99], ['Schreibe den Bruch.', n / 99]] }); }
        const a = z(r, 1, 8); let b = z(r, 1, 8); if (b === a) b = b % 8 + 1; const x = (9 * a + b) / 90; return zahl(`Welcher Bruch ist 0,${a}${`${b}`.repeat(3)}…? Die ${a} steht einmal da, die ${b} wiederholt sich.`, x, '', 'Rechne 100x − 10x. Was bleibt übrig?', `100x = ${10 * a + b},${`${b}`.repeat(3)}… und 10x = ${a},${`${b}`.repeat(3)}… Hinter dem Komma steht bei beiden dasselbe. Beim Abziehen hebt es sich auf: 90x = ${10 * a + b} − ${a} = ${9 * a + b}. Also x = ${br(9 * a + b, 90)}.`, big(`x = 0,${a}${`${b}`.repeat(3)}…`), { frac: true, show: brT(9 * a + b, 90), fallen: [[(10 * a + b) / 99, 'regel', `Unter 99 würden sich beide Ziffern wiederholen. Hier wiederholt sich die ${b} allein.`], [(10 * a + b) / 90, 'schritt', `Du musst 10x abziehen. Dabei geht auch die ${a} weg.`], [(10 * a + b) / 100, 'stelle', 'Das hört nach zwei Stellen auf. Die Zahl geht unendlich weiter.']], schritte: [[`Wie viel ist 100x ohne die Ziffern hinter dem Komma?`, 10 * a + b], ['Und 10x ohne die Ziffern hinter dem Komma?', a], ['Zieh ab. Wie viel sind 90x?', 9 * a + b], ['Teile durch 90. Schreibe einen Bruch.', x]] });
      },
      (s, r) => {
        if (s === 1) { const G = z(r, 0, 8), n = z(r, 1, 3), x = 10 ** -n, t = `${G},${'9'.repeat(n)}`; return zahl(`Wie weit ist ${t} von ${G + 1} entfernt? Hinter dem Komma ${n === 1 ? 'steht 1 Neun' : `stehen ${n} Neunen`}.`, x, '', `Rechne ${G + 1} − ${t}.`, `Zähle an der letzten Stelle noch 1 dazu. Dann ${n === 1 ? 'springt die Neun' : 'springen alle Neunen'} um, und du bist bei ${G + 1}. Diese 1 steht an der ${['ersten', 'zweiten', 'dritten'][n - 1]} Stelle hinter dem Komma: ${de(x, 4)}.`, big(`${G + 1} − ${t}`), { fallen: [[x * 10, 'stelle', 'Das ist zehnmal zu groß. Zähle die Stellen.'], [x / 10, 'stelle', 'Das ist zehnmal zu klein. Zähle die Stellen.'], [0, 'begriff', 'Bei endlich vielen Neunen bleibt immer eine kleine Lücke.']] }); }
        if (s === 2) { const n = z(r, 1, 6), unter = r() < .5, x = unter ? n + 1 : n, t = de(10 ** -n, 8); return zahl(unter ? `Du schreibst 0,9 oder 0,99 oder 0,999. Wie viele Neunen sind mindestens nötig, damit der Abstand zur 1 kleiner als ${t} ist?` : `Hinter dem Komma von 0,9…9 stehen endlich viele Neunen. Der Abstand zur 1 ist genau ${t}. Wie viele Neunen sind es?`, x, '', 'Bei 1 Neun ist der Abstand 0,1. Bei 2 Neunen 0,01.', `Jede Neun macht die Lücke zur 1 zehnmal kleiner: 0,1; 0,01; 0,001; … Mit ${n} ${n === 1 ? 'Neun' : 'Neunen'} ist sie genau ${t}.${unter ? ` Kleiner wird sie erst mit einer Neun mehr, also mit ${n + 1}.` : ' Die Lücke hat so viele Stellen hinter dem Komma, wie Neunen dastehen.'}`, big(`Abstand ${unter ? '<' : '='} ${t}`), { fallen: [[unter ? n : n + 1, 'ablesen', unter ? `Da ist der Abstand genau ${t}. Gefragt ist kleiner.` : 'Zähle die Stellen hinter dem Komma noch einmal.'], [unter ? n + 2 : n - 1, 'ablesen', unter ? 'Es reicht schon eine Neun weniger.' : 'Zähle die Stellen hinter dem Komma, auch die mit der 1.']] }); }
        const n = z(r, 1, 3), v = z(r, 1, 10 ** (n - 1) * 9), x = rund(v / 10 ** (n - 1) + 0, n - 1), basis = rund(x - 10 ** -(n - 1), n - 1), t = `${basis.toFixed(n - 1).replace('.', ',')}${n === 1 ? ',' : ''}999…`; return zahl(`${t} hat unendlich viele Neunen. Welche Zahl mit endlich vielen Stellen ist das?`, x, '', 'Wie groß ist die Lücke zur nächsten Zahl ohne Neunen?', `Unendlich viele Neunen lassen keine Lücke. Keine Zahl passt mehr zwischen ${t} und ${de(x)}. Also sind beide dieselbe Zahl: ${t} = ${de(x)}.`, big(`${t} = ?`), { fallen: [[basis, 'ablesen', 'Die Neunen kannst du nicht weglassen. Sie füllen die Lücke ganz auf.'], [rund(x + 10 ** -(n - 1), n - 1), 'stelle', 'Das ist eine Einheit zu weit. Welche Zahl kommt direkt nach den Neunen?'], [rund(x - 10 ** -(n + 1), n + 1), 'begriff', 'Das hört auf. Bei unendlich vielen Neunen bleibt keine Lücke.']] });
      }
    ]
  });

  const SN = (r, bis) => { let n; do n = z(r, 2, bis); while (Number.isInteger(Math.sqrt(n))); return n; };
  Fertig('grenzen.schachtel', {
    merk: 'Quadriere und schau: zu klein oder zu groß? So wird die Falle enger.',
    clip: [
      ['Fang die Wurzel aus 2, ohne Wurzeltaste!', big('√2 = ?')],
      ['1 mal 1 ist 1. Zu klein. 2 mal 2 ist 4. Zu groß.', tab(['Zahl', 'Quadrat'], ['1', '1'], ['2', '4'])],
      ['Sie steckt also zwischen 1 und 2.', { k: 'nl', min: 0, max: 3, step: 1, marks: { 1: 'zu klein', 2: 'zu groß' } }],
      ['Test: 1,5 mal 1,5 ist 2,25. Zu klein oder zu groß?', big('1,5² = 2,25'), { frage: ['zu klein', 'zu groß'], ok: 1 }],
      ['Zu groß! Also teste kleiner: 1,4² ist 1,96.', tab(['Zahl', 'Quadrat', ''], ['1,4', '1,96', 'zu klein'], ['1,5', '2,25', 'zu groß'])],
      ['Die Falle ist jetzt eng: 1,4 bis 1,5.', { k: 'nl', min: 1, max: 2, step: .1, marks: { 1.4: '1,4', 1.5: '1,5' } }],
      ['Jede Runde bringt eine neue Stelle.', big(['1,41 < √2', '√2 < 1,42'])]
    ],
    zeig: [
      ['Zwischen welchen Zahlen mit einer Nachkommastelle liegt √7?', big('√7')],
      ['2² = 4 und 3² = 9. Also liegt √7 zwischen 2 und 3.', { k: 'nl', min: 0, max: 4, step: 1, marks: { 2: '2² = 4', 3: '3² = 9' } }],
      ['Teste in der Mitte: 2,5² = 6,25. Zu klein.', big('2,5² = 6,25')],
      ['2,6² = 6,76 ist zu klein. 2,7² = 7,29 ist zu groß.', tab(['Zahl', 'Quadrat'], ['2,6', '6,76'], ['2,7', '7,29'])],
      ['Also liegt √7 zwischen 2,6 und 2,7.', big('2,6 < √7 < 2,7')]
    ],
    anders: [
      ['Denk an ein Quadrat mit 7 cm² Fläche. Wie lang ist die Seite?', { k: 'rects', plain: true, list: [{ w: 3, h: 3, lw: '?', lh: '?' }] }],
      ['Seite 2 cm gibt 4 cm². Zu wenig. Seite 3 cm gibt 9 cm². Zu viel.', { k: 'rects', list: [{ w: 2, h: 2, lw: '2', lh: '2' }, { w: 3, h: 3, lw: '3', lh: '3' }] }],
      ['Du ziehst das Quadrat etwas größer oder kleiner, bis die Fläche fast 7 ist: etwa 2,65 cm.', big('2,65² = 7,0225')]
    ],
    gen: [
      (s, r) => {
        const n = SN(r, s === 1 ? 120 : s === 2 ? 40 : 20), d = s - 1, st = 10 ** -d, x = w2(n, d), o = rund(x + st, d), f = v => dopp(v * v), vor = w2(n, d - 1);
        return zahl(s === 1 ? `√${n} liegt zwischen zwei benachbarten ganzen Zahlen. Nenne die kleinere.` : s === 2 ? `√${n} liegt zwischen ${vor} und ${vor + 1}. In Zehntelschritten: Suche die größte Zahl, deren Quadrat noch unter ${n} liegt.` : `√${n} liegt zwischen ${de(vor)} und ${de(vor + .1)}. In Hundertstelschritten: Größte Zahl, deren Quadrat unter ${n} liegt? Taschenrechner erlaubt.`, x, '', s === 1 ? `Welche Quadratzahl liegt knapp unter ${n}?` : 'Teste eine Zahl in der Mitte. Ist ihr Quadrat zu groß oder zu klein?', `${de(x)}² = ${f(x)} ist noch zu klein. ${de(o)}² = ${f(o)} ist schon zu groß. Die Falle für √${n} ist also ${de(x)} bis ${de(o)}. Gesucht ist die untere Zahl: ${de(x)}.`, big(`? < √${n}`), { fallen: [[o, 'ablesen', `${de(o)}² = ${f(o)} ist schon größer als ${n}.`], [rund(x - st, d), 'schritt', 'Ihr Quadrat ist klein genug. Aber es geht noch eine Zahl größer.'], ...(s === 1 ? [[Math.floor(n / 2), 'begriff', 'Wurzel heißt nicht die Hälfte. Welche Zahl mal sich selbst?']] : [])], ...(s === 1 ? {} : { schritte: [[`Wie viel ist ${de(rund(vor + 5 * st, d))}²?`, rund(rund(vor + 5 * st, d) ** 2, 6)], [`Welche Zahl hat das größte Quadrat unter ${n}?`, x]].filter(([, v]) => Math.abs(v * 1000 - Math.round(v * 1000)) < 1e-6) }) });
      },
      (s, r) => {
        const n = SN(r, s === 1 ? 60 : 30), d = s === 1 ? 0 : s === 2 ? 1 : 2, u = w2(n, d), x = rund(u + 10 ** -d * (r() < .5 ? 0 : 1), d), g = x * x > n;
        return wahl(r, `Du suchst √${n} und testest ${de(x)}. Es ist ${de(x)}² = ${dopp(x * x)}. Was weißt du jetzt?`, g ? `${de(x)} ist zu groß` : `${de(x)} ist zu klein`, [[g ? `${de(x)} ist zu klein` : `${de(x)} ist zu groß`, 'ablesen', `Vergleiche das Quadrat ${dopp(x * x)} mit ${n}.`], [`${de(x)} ist genau √${n}`, 'begriff', `Dann müsste das Quadrat genau ${n} sein.`]], `Ist ${dopp(x * x)} mehr oder weniger als ${n}?`, `Das Quadrat ${dopp(x * x)} ist ${g ? 'mehr' : 'weniger'} als ${n}. Also ist ${de(x)} zu ${g ? 'groß' : 'klein'}. Die Wurzel muss ${g ? 'kleiner' : 'größer'} sein. Genau getroffen wäre sie nur beim Quadrat ${n}.`, big(`${de(x)}² = ${dopp(x * x)}`));
      }
    ]
  });

  Fertig('grenzen.heron', {
    merk: 'Heron: Teile die Zahl durch deinen Wert. Die Mitte aus beiden ist der nächste, bessere Wert.',
    clip: [
      ['Wurzel aus 12 ohne Taste: Wie ging das vor 2000 Jahren?', big('√12 = ?')],
      ['Ein Quadrat mit Fläche 12 hat die Seite Wurzel 12.', { k: 'rects', plain: true, list: [{ w: 3, h: 3, lw: '√12', lh: '√12', mid: '12' }] }],
      ['Start: ein Rechteck mit Fläche 12. Seite 3, die andere 12 durch 3, also 4.', { k: 'rects', list: [{ w: 4, h: 3, lw: '4', lh: '3' }] }],
      ['3 ist zu kurz, 4 zu lang. Welche Seite nimmst du jetzt?', big('3 < √12 < 4'), { frage: ['die Mitte: 3,5', 'die Summe: 7'], ok: 0 }],
      ['Die Mitte, 3,5! Die andere Seite: 12 durch 3,5, rund 3,43. Fast ein Quadrat!', big(['(3 + 4) : 2 = [3,5]', '12 : 3,5 ≈ 3,43'])],
      ['Wiederhole das. Es klappt sogar mit den Seiten 12 und 1.', dial('heron', 0, { A: 12 }, 4)],
      ['Am Ende steht da rund 3,464. Das ist fast genau √12.', big('√12 ≈ 3,464')]
    ],
    zeig: [
      ['Suche √20 mit dem Startwert 4.', big('√20')],
      ['Denk an ein Rechteck mit Fläche 20. Eine Seite ist 4, die andere 20 : 4 = 5.', { k: 'rects', list: [{ w: 5, h: 4, lw: '5', lh: '4' }] }],
      ['Nimm die Mitte: (4 + 5) : 2 = 4,5.', big('(4 + 5) : 2 = 4,5')],
      ['Noch ein Schritt: 20 : 4,5 ≈ 4,444. Die Mitte ist etwa 4,472.', big('(4,5 + 4,444) : 2')],
      ['Probe: 4,472² ≈ 19,999. Das ist fast 20. Also ist √20 ≈ 4,472.', big('√20 ≈ 4,472')]
    ],
    anders: [
      ['Rate √20. Sagen wir 4. Ist das zu klein oder zu groß?', { k: 'nl', min: 3, max: 6, step: 1, marks: { 4: 'geraten' } }],
      ['20 : 4 = 5. Ist 4 zu klein, dann ist 5 zu groß. Die Wurzel steckt dazwischen.', { k: 'nl', min: 3, max: 6, step: 1, marks: { 4: 'zu klein', 5: 'zu groß' } }],
      ['In der Mitte triffst du sie fast: 4,5. Dann rate mit 4,5 weiter.', { k: 'nl', min: 3, max: 6, step: 1, marks: { 4.5: '4,5' } }]
    ],
    gen: [
      (s, r) => {
        if (s === 1) { const [A, x] = aus(r, [[12, 3], [6, 2], [20, 4], [30, 5], [8, 2], [10, 2], [15, 3], [18, 3], [40, 5], [12, 2], [24, 4], [5, 1], [7, 1], [42, 6], [21, 3], [28, 4], [35, 5]]), y = A / x, n = (x + y) / 2; return zahl(`Heron-Verfahren für √${A}: Startwert ${x}. Wie heißt der nächste Wert?`, n, '', `Rechne zuerst ${A} : ${x}. Dann nimm die Mitte.`, `Denk an ein Rechteck mit Fläche ${A}. Eine Seite ist ${x}, die andere ${A} : ${x} = ${y}. Die Wurzel liegt dazwischen. Nimm die Mitte: (${x} + ${y}) : 2 = ${de(n)}.`, big([`√${A}`, `Start: ${x}`]), { fallen: [[y, 'schritt', `Das ist die andere Seite. Nimm noch die Mitte mit ${x}.`], [x + y, 'schritt', 'Die Summe stimmt. Teile sie noch durch 2.'], [rund((x + A) / 2, 1), 'schritt', `Teile zuerst ${A} durch ${x}.`]], schritte: [[`Wie viel ist ${A} : ${x}?`, y], [`Wie viel ist ${x} + ${y}?`, x + y], ['Und die Hälfte davon?', n]] }); }
        const A = SN(r, 90), x = Math.max(1, Math.floor(Math.sqrt(A)) + (r() < .4 ? 1 : 0)), n1 = (x + A / x) / 2, n2 = (n1 + A / n1) / 2;
        if (s === 2) return rzahl(`Heron-Verfahren für √${A}: Startwert ${x}. Wie heißt der nächste Wert?`, n1, 2, '', `Rechne zuerst ${A} : ${x}. Dann nimm die Mitte.`, `Rechteck mit Fläche ${A}: Eine Seite ist ${x}, die andere ${A} : ${x} ${gl(A / x, 2)}. Die Wurzel liegt dazwischen. Nimm die Mitte: (${x} + ${A} : ${x}) : 2 ${gl(n1, 2)}.`, big([`√${A}`, `Start: ${x}`]), { fallen: [[A / x, 'schritt', `Das ist die andere Seite. Nimm noch die Mitte mit ${x}.`], [x + A / x, 'schritt', 'Die Summe stimmt. Teile sie noch durch 2.'], [(x + A) / 2 / x, 'vorrang', `Teile zuerst ${A} durch ${x}. Dann erst zähle ${x} dazu.`]], schritte: [`Tippe ein: (${x} + ${A} : ${x}) : 2. Runde auf zwei Nachkommastellen.`] });
        return rzahl(`Heron-Verfahren für √${A}, Startwert ${x}. Welcher Wert steht nach zwei Schritten?`, n2, 3, '', 'Rechne den ersten Wert aus. Dann noch einmal genauso.', `Erster Schritt: (${x} + ${A} : ${x}) : 2 ${gl(n1, 4)}. Mit diesem besseren Wert rechnest du genauso weiter: (${de(n1, 4)} + ${A} : ${de(n1, 4)}) : 2 ${gl(n2, 3)}. Jeder Schritt trifft die Wurzel genauer.`, big([`√${A}`, `Start: ${x}`]), { tol: .0035, fallen: [[n1, 'schritt', 'Das ist der Wert nach einem Schritt. Mach noch einen.'], [A / n1, 'schritt', 'Das ist die andere Seite. Nimm noch die Mitte.'], [n1 + A / n1, 'schritt', 'Teile die Summe noch durch 2.']], schritte: [[`Erster Schritt: (${x} + ${A} : ${x}) : 2. Runde auf drei Nachkommastellen.`, rund(n1, 3)], 'Rechne mit diesem Wert genauso. Runde auf drei Nachkommastellen.'] });
      },
      (s, r) => {
        if (s === 1) { const x = z(r, 2, 9), y = x + z(r, 1, 4), A = x * y; return zahl(`Ein Rechteck hat die Fläche ${A}. Eine Seite ist ${x} lang. Wie lang ist die andere Seite?`, y, '', `${x} mal was ergibt ${A}?`, `Fläche ist Seite mal Seite. Rückwärts teilst du die Fläche durch die Seite, die du kennst: ${A} : ${x} = ${y}. So findet Heron die zweite Seite.`, { k: 'rects', plain: true, list: [{ w: y, h: x, lw: '?', lh: `${x}` }] }, { fallen: [[A - x, 'operation', 'Fläche heißt malnehmen. Rückwärts wird geteilt.'], [rund(A / 2 - x, 1), 'begriff', 'So rechnest du mit dem Umfang. Hier geht es um die Fläche.'], [rund(A / 4, 1), 'begriff', 'Durch 4 teilst du beim Umfang eines Quadrats.']] }); }
        const A = SN(r, 60), x = s === 2 ? Math.round(Math.sqrt(A)) : rund(Math.sqrt(A), 1), a = rund(Math.abs(x * x - A), 2);
        return zahl(`Du hast √${A} mit ${de(x)} angenähert. Mach die Probe: Um wie viel liegt ${de(x)}² neben ${A}?`, a, '', `Quadriere ${de(x)} und vergleiche mit ${A}.`, `Die Probe für eine Wurzel ist das Quadrat: ${de(x)}² = ${dopp(x * x)}. Das soll nah an ${A} liegen. Der Abstand ist ${x * x > A ? `${dopp(x * x)} − ${A}` : `${A} − ${dopp(x * x)}`} = ${de(a)}. Je kleiner, desto besser der Wert.`, big(`${de(x)}² = ?`), { fallen: [[rund(x * x, 2), 'schritt', `Das ist das Quadrat. Vergleiche es noch mit ${A}.`], [rund(Math.abs(2 * x - A), 2), 'vorrang', 'Hoch 2 heißt mal sich selbst, nicht mal 2.'], [rund(Math.abs(x - A), 2), 'schritt', `Du musst ${de(x)} zuerst quadrieren.`]], schritte: [[`Wie viel ist ${de(x)}²?`, rund(x * x, 2)], [`Wie weit ist das von ${A} weg?`, a]] });
      }
    ]
  });

  Fertig('grenzen.arten', {
    merk: 'Kannst du die Zahl als Bruch aus ganzen Zahlen schreiben? Dann ist sie rational.',
    clip: [
      ['Diese Zahl passt in keinen Bruch der Welt!', big('√2 = 1,41421356…')],
      ['Jeder Bruch hört als Kommazahl auf oder wiederholt sich.', big(['{1/4} = 0,25', '{1/3} = 0,333…'])],
      ['Zahlen, die du als Bruch schreiben kannst, heißen rational. Auch die 7.', tab(['Zahl', 'als Bruch'], ['0,25', '{1/4}'], ['7', '{7/1}'])],
      ['Und √9? Was meinst du?', big('√9'), { frage: ['irrational', 'rational'], ok: 1 }],
      ['Rational! √9 ist 3. Erst ausrechnen, dann entscheiden.', big('√9 = [3]')],
      ['√2 und π hören nie auf und wiederholen sich nie. Das ist bewiesen.', big(['√2 = 1,41421…', 'π = 3,14159…'])],
      ['Kein Bruch möglich? Dann ist sie irrational.', tab(['Bruch?', ''], ['ja', 'rational'], ['nein', 'irrational'])]
    ],
    zeig: [
      ['Ist √50 : √2 rational oder irrational?', big('√50 : √2')],
      ['Beide Wurzeln sind irrational. Trotzdem: erst ausrechnen.', tab(['√50', '7,0710…'], ['√2', '1,4142…'])],
      ['Unter einer Wurzel: √(50 : 2) = √25.', big('√(50 : 2) = √25')],
      ['√25 = 5. Das ist {5/1}, also rational.', big('5 = {5/1}')]
    ],
    anders: [
      ['Denk an Schachteln. Ganz innen liegen die natürlichen Zahlen wie 3.', { k: 'rects', plain: true, list: [{ w: 2, h: 1, lw: '', lh: '', mid: '3' }] }],
      ['Um sie herum liegt die Schachtel der ganzen Zahlen, mit −3. Um beide die der Brüche, mit 0,25.', { k: 'figur', nogrid: true, poly: [[[[0, 0], [9, 0], [9, 6], [0, 6]]], [[[0.7, 0.6], [6.5, 0.6], [6.5, 4.6], [0.7, 4.6]], 'blau'], [[[1.4, 1.2], [4, 1.2], [4, 3.2], [1.4, 3.2]]]], lab: [[2.7, 2.1, '3'], [5.2, 3.8, '−3'], [7.7, 5.2, '0,25']] }],
      ['√2 passt in keine davon. Sie liegt außerhalb, bei den irrationalen Zahlen.', big('√2')]
    ],
    gen: [
      (s, r) => {
        const RAT = [['0,75', '0,75 sind 75 Hundertstel: {75/100} = {3/4}. Das ist ein Bruch aus ganzen Zahlen'], ['0,333…', '0,333… wiederholt sich immer gleich. Es ist genau {1/3}, ein Bruch aus ganzen Zahlen'], ['√16', 'Rechne erst aus: √16 = 4. Das ist {4/1}, ein Bruch aus ganzen Zahlen'], ['√49', 'Rechne erst aus: √49 = 7. Das ist {7/1}, ein Bruch aus ganzen Zahlen'], ['−2,5', '−2,5 = −{5/2}. Ein Bruch aus ganzen Zahlen darf auch negativ sein'], ['0,121212…', '0,121212… wiederholt immer die 12. Solche Zahlen sind Brüche, hier {12/99} = {4/33}'], ['{22/7}', '{22/7} ist schon ein Bruch aus ganzen Zahlen. Mehr braucht es nicht']], IRR = [['√2', '√2 = 1,41421… Die Stellen hören nie auf und wiederholen sich nie. Kein Bruch passt'], ['√5', '√5 = 2,23606… Die Stellen hören nie auf und wiederholen sich nie. Kein Bruch passt'], ['π', 'π = 3,14159… Die Stellen hören nie auf und wiederholen sich nie. Kein Bruch passt'], ['√10', '√10 = 3,16227… Die Stellen hören nie auf und wiederholen sich nie. Kein Bruch passt'], ['√7', '√7 = 2,64575… Die Stellen hören nie auf und wiederholen sich nie. Kein Bruch passt']];
        const RS = [['√8 · √2', 'Unter einer Wurzel: √8 · √2 = √16 = 4. Das ist {4/1}, ein Bruch aus ganzen Zahlen'], ['√3 · √12', 'Unter einer Wurzel: √3 · √12 = √36 = 6. Das ist {6/1}, ein Bruch aus ganzen Zahlen'], ['√50 : √2', 'Unter einer Wurzel: √50 : √2 = √25 = 5. Das ist {5/1}, ein Bruch aus ganzen Zahlen'], ['√5 · √5', 'Eine Wurzel mal sich selbst ergibt die Zahl darunter: √5 · √5 = 5. Das ist {5/1}'], ['√{4/9}', 'Zieh oben und unten die Wurzel: √{4/9} = {2/3}. Das ist ein Bruch aus ganzen Zahlen'], ['√0,25', '0,5 · 0,5 = 0,25, also √0,25 = 0,5. Das ist {1/2}, ein Bruch aus ganzen Zahlen'], ['3,14', '3,14 hört nach zwei Stellen auf. Es ist {314/100}. Nur das echte π ist irrational']], IS = [['√2 + 1', '√2 = 1,41421… hört nie auf und wiederholt sich nie. Plus 1 ändert nur die Stelle vor dem Komma. Auch 2,41421… wiederholt sich nie'], ['2 · √3', '2 · √3 = 3,46410… Die Stellen hören nie auf und wiederholen sich nie. Kein Bruch passt'], ['π : 2', 'π : 2 = 1,57079… Die Stellen hören nie auf und wiederholen sich nie. Kein Bruch passt'], ['√8', '8 ist keine Quadratzahl. √8 = 2,82842… hört nie auf und wiederholt sich nie. Kein Bruch passt'], ['√2 · √3', 'Unter einer Wurzel: √2 · √3 = √6. 6 ist keine Quadratzahl. √6 = 2,44948… wiederholt sich nie'], ['0,1010010001…', 'Es kommt immer eine 0 mehr dazu. Die Stellen hören nie auf, und kein Block wiederholt sich. Kein Bruch passt']];
        if (s < 3) { const ir = r() < .5, [t, w] = aus(r, s === 1 ? (ir ? IRR : RAT) : (ir ? IS : RS)); return wahl(r, `Ist ${t} rational oder irrational?${t.startsWith('0,101') ? ' Es kommt immer eine 0 mehr dazu.' : ''}`, ir ? 'irrational' : 'rational', [[ir ? 'rational' : 'irrational', 'begriff', ir ? 'Dafür bräuchtest du einen Bruch aus ganzen Zahlen. Findest du einen?' : 'Rechne erst aus. Lässt sich die Zahl als Bruch schreiben?']], s === 1 ? 'Kannst du die Zahl als Bruch aus ganzen Zahlen schreiben?' : 'Rechne erst aus oder vereinfache. Dann entscheide.', `${w}. Also ${ir ? 'irrational' : 'rational'}.`, big(t)); }
        const X = [['Irrational plus irrational ist immer irrational.', 0, 'Ein Gegenbeispiel reicht: √2 + (−√2) = 0. Beide Zahlen sind irrational, aber 0 ist rational.'], ['Rational plus rational ist immer rational.', 1, 'Zwei Brüche bringst du auf einen gemeinsamen Nenner. Die Summe ist wieder ein Bruch aus ganzen Zahlen. Darum gibt es kein Gegenbeispiel.'], ['Irrational mal irrational ist immer irrational.', 0, 'Ein Gegenbeispiel reicht: √2 · √2 = 2. Beide Faktoren sind irrational, aber 2 ist rational.'], ['Jede ganze Zahl ist rational.', 1, 'Jede ganze Zahl kannst du durch 1 teilen, ohne sie zu ändern. Zum Beispiel ist −3 = {−3/1}. Das ist ein Bruch aus ganzen Zahlen.'], ['Jede Wurzel ist irrational.', 0, 'Ein Gegenbeispiel reicht: √9 = 3. Diese Wurzel geht auf, und 3 ist rational.'], ['Rational plus irrational ist immer irrational.', 1, 'Wäre die Summe ein Bruch, könntest du den ersten Bruch wieder abziehen. Dann wäre auch die irrationale Zahl ein Bruch. Das geht nicht. Also stimmt es immer.'], ['Jede Zahl mit unendlich vielen Stellen ist irrational.', 0, 'Ein Gegenbeispiel reicht: 0,333… hat unendlich viele Stellen. Es ist aber {1/3}, also rational. Die Stellen wiederholen sich.'], ['Zwischen zwei verschiedenen Brüchen liegt immer noch ein Bruch.', 1, 'Nimm die Mitte der beiden: zusammenzählen und durch 2 teilen. Das ergibt wieder einen Bruch, und er liegt dazwischen.']], [t, ok, w] = aus(r, X);
        return wahl(r, `Stimmt das? ${t}`, ok ? 'Stimmt immer' : 'Stimmt nicht immer', [[ok ? 'Stimmt nicht immer' : 'Stimmt immer', 'regel', ok ? 'Suche ein Gegenbeispiel. Findest du wirklich eins?' : 'Ein einziges Gegenbeispiel genügt. Probiere √2, 0,333… oder √9.']], 'Probiere Beispiele: √2, √9, 0,333…', w, big('√2 √9 {1/3}'));
      },
      (s, r) => {
        if (s === 1) { const [t, k, w, f] = aus(r, [['7', 0, 'Mit 7 kannst du zählen. Das ist schon die kleinste Gruppe'], ['−4', 1, '−4 hat kein Komma, ist aber negativ. Zum Zählen taugt sie nicht. Ganz ist sie aber'], ['0,5', 2, '0,5 liegt zwischen 0 und 1. Die Zahl ist also nicht ganz. Als Bruch geht sie: {1/2}'], ['√25', 0, 'Rechne erst aus: √25 = 5. Mit 5 kannst du zählen'], ['−√9', 1, 'Rechne erst aus: −√9 = −3. Kein Komma, aber negativ. Zum Zählen taugt sie nicht'], ['{12/4}', 0, 'Rechne erst aus: {12/4} = 3. Der Bruch geht auf. Mit 3 kannst du zählen'], ['−{8/2}', 1, 'Rechne erst aus: −{8/2} = −4. Der Bruch geht auf, die Zahl ist aber negativ'], ['{3/5}', 2, '3 : 5 = 0,6. Der Bruch geht nicht auf, die Zahl ist nicht ganz. Sie bleibt ein Bruch']]), N = ['natürliche Zahl', 'ganze Zahl', 'rationale Zahl'], F = ['Zum Zählen sind 0, 1, 2, 3 da. Passt diese Zahl dazu?', 'Es geht um die kleinste Gruppe. Prüfe: Ist sie negativ? Hat sie ein Komma?', 'Das stimmt zwar, aber es gibt eine kleinere Gruppe.']; return wahl(r, `Was ist ${t}? Wähle die kleinste Gruppe, die passt.`, N[k], [0, 1, 2].filter(i => i !== k).map(i => [N[i], 'begriff', F[i]]), 'Rechne aus. Zum Zählen? Ohne Komma? Als Bruch?', `${w}. Also: ${N[k]}.`, big(t)); }
        if (s === 2) { const zahlen = mische(r, [...mische(r, ['√4', '√36', '0,25', '{2/3}', '−7', '0,666…', '√100']).slice(0, 5), ...mische(r, ['√2', '√3', 'π', '√11', '√20']).slice(0, 4)]).slice(0, 5), irr = zahlen.filter(t => ['√2', '√3', 'π', '√11', '√20'].includes(t)), w = zahlen.filter(t => t.startsWith('√')).length; return zahl('Wie viele dieser fünf Zahlen sind irrational?', irr.length, '', 'Rechne die Wurzeln aus. Welche gehen auf?', (gut => `${gut.length ? `${gut.map(t => `${t} = ${Math.sqrt(+t.slice(1))}`).join(', ')}. ${gut.length === 1 ? 'Diese Wurzel geht' : 'Diese Wurzeln gehen'} auf. ` : ''}${irr.length ? `Irrational ${irr.length === 1 ? 'ist nur' : `sind ${irr.length} Zahlen:`} ${irr.join(', ')}${irr.length === 1 ? ': Die Stellen hören nie auf und wiederholen' : '. Ihre Stellen hören nie auf und wiederholen'} sich nie. Alle anderen kannst du als Bruch schreiben.` : 'Alle fünf kannst du als Bruch schreiben. Keine ist irrational.'}`)(zahlen.filter(t => t.startsWith('√') && !irr.includes(t))), reihe(...zahlen), { fallen: [...(w > irr.filter(t => t !== 'π').length ? [[w, 'begriff', 'Nicht jede Wurzel ist irrational. Manche gehen auf.']] : []), [5 - irr.length, 'begriff', 'So viele sind rational. Gefragt sind die anderen.'], [zahlen.filter(t => t.includes('…')).length + irr.length, 'begriff', 'Auch 0,666… ist ein Bruch, nämlich {2/3}.']] }); }
        const g = r() < .5, [a, b] = g ? aus(r, [[2, 8], [2, 18], [3, 12], [2, 32], [3, 27], [5, 20], [2, 50], [6, 24], [3, 48], [2, 72]]) : aus(r, [[50, 2], [18, 2], [48, 3], [75, 3], [45, 5], [80, 5], [98, 2], [72, 2], [32, 2], [54, 6]]), P = g ? a * b : a / b, x = Math.sqrt(P); return zahl(`√${a} ${g ? '·' : ':'} √${b} ist rational. Welche Zahl ist es?`, x, '', 'Schreibe beides unter eine Wurzel.', `Jede Wurzel allein geht nicht auf. Zusammen unter einer Wurzel klappt es: √(${a} ${g ? '·' : ':'} ${b}) = √${P} = ${x}, denn ${x} · ${x} = ${P}. ${x} ist {${x}/1}, also rational.`, big(`√${a} ${g ? '·' : ':'} √${b}`), { fallen: [[P, 'schritt', 'Das steht unter der Wurzel. Ziehe sie noch.'], [rund(P / 2, 1), 'begriff', 'Wurzel heißt nicht die Hälfte.'], [g ? a + b : a - b, 'operation', g ? 'Hier wird malgenommen, nicht addiert.' : 'Hier wird geteilt, nicht abgezogen.']], schritte: [[`Wie viel ist ${a} ${g ? '·' : ':'} ${b}?`, P], ['Und die Wurzel daraus?', x]] });
      }
    ]
  });
})();
