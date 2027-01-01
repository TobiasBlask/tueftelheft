// Klasse 5/6
(() => {
  const { C, N, T, kurs, dazu } = Bau;
  const dial = (v, o, at) => ({ k: 'dial', v, o, at }), model = (total, ...parts) => ({ k: 'model', total, parts });
  const box = (x, y, s = 2) => [[x, y], [x + s, y], [x + s, y + s], [x, y + s]];

  kurs('rechnen', 'yellow', 'Natürliche Zahlen', 'Ordnen, runden, geschickt rechnen',
    ['Große Zahlen und Runden',
      T('line', 'Schiebe den Punkt auf 350.', 'Zwischen zwei Strichen liegen immer 50.', 'Von 0 aus sind es 7 Schritte zu je 50.', { min: 0, max: 500, steps: 10, answer: 7 }),
      C('Runde 3748 auf Hunderter.', ['3700', '3750', '3800'], 0, 'Schau, an welchem Hunderter die Zahl näher liegt.', 'Die Zehnerziffer ist 4, also wird abgerundet. 3748 liegt näher an 3700.', { k: 'nl', min: 3700, max: 3800, step: 50, marks: { 3748: '3748' } }),
      T('folge', 'Ordne die Zahlen. Tippe zuerst die kleinste an.', 'Vergleiche zuerst die Tausender, dann die Hunderter, dann die Zehner.', 'Die Stelle ganz links entscheidet zuerst. Erst bei Gleichstand zählt die nächste.', { items: ['7089', '7809', '7890', '8079'] }),
      N('Überschlage 19 · 52: Runde beide Zahlen auf Zehner und rechne dann.', 1000, '', '19 wird zu 20 und 52 zu 50.', '20 · 50 = 1000. Das genaue Ergebnis 988 liegt ganz in der Nähe.', { k: 'big', t: ['19 · 52', '≈ ? · ?'] })],
    ['Geschickt rechnen',
      T('dial', 'Zerlege 7 · 14 so, dass ein Teil genau 7 · 10 ist.', 'Schiebe den Schnitt, bis über einem Teil die 10 steht.', '7 · 14 = 7 · 10 + 7 · 4 = 70 + 28 = 98. Das ist das Verteilungsgesetz.', { v: 'split', o: { a: 7, b: 14 }, any: [10, 4] }),
      N('Rechne 6 · 13. Zerlege dafür die 13 in 10 und 3.', 78, '', 'Rechne 6 · 10 und 6 · 3.', '6 · 10 + 6 · 3 = 60 + 18 = 78.', dial('split', { a: 6, b: 13, max: 12 }, 7)),
      C('Wie viel ist 5 + 3 · 4?', ['32', '17', '12'], 1, 'Punktrechnung kommt vor Strichrechnung.', 'Zuerst 3 · 4 = 12, dann 5 + 12 = 17.', model('?', '5', '4', '4', '4')),
      N('Rechne geschickt: 25 · 17 · 4', 1700, '', 'Beim Malnehmen darfst du die Reihenfolge tauschen. Welche zwei Zahlen passen gut zusammen?', '25 · 4 = 100, und 100 · 17 = 1700.', { k: 'big', t: '25 · 17 · 4' })],
    ['Rückwärts denken',
      N('Ich denke mir eine Zahl, nehme sie mal 6 und zähle 8 dazu. Heraus kommt 50. Welche Zahl war es?', 7, '', 'Gehe rückwärts: Mache zuerst das Letzte rückgängig.', '50 − 8 = 42 und 42 : 6 = 7.', { k: 'reihe', rows: ['?', '↓  · 6', '↓  + 8', '50'] }),
      N('130 Kinder fahren ins Museum. In einen Bus passen 48. Wie viele Busse braucht man?', 3, 'Busse', 'Zwei Busse reichen für 96 Kinder.', '130 : 48 geht nicht auf. In zwei Busse passen 96 Kinder, 34 bleiben übrig. Also braucht man einen dritten.', model('130 Kinder', '48', '48', '?')),
      C('Mit welcher Rechnung prüfst du 156 : 12 = 13?', ['156 − 12', '13 · 12', '156 · 12'], 1, 'Welche Rechenart macht das Teilen rückgängig?', '13 · 12 = 156. Malnehmen ist die Umkehrung vom Teilen.', { k: 'big', t: '156 : 12 = 13' }),
      N('Wie geht die Folge weiter?', 25, '', 'Schau dir die Abstände an, oder denke an Quadrate.', 'Das sind die Quadratzahlen: 1 · 1, 2 · 2, 3 · 3, 4 · 4, und dann 5 · 5 = 25.', { k: 'reihe', rows: ['1', '4', '9', '16', '?'] })]);

  kurs('koerper', 'blue', 'Körper und Rauminhalt', 'Drehen, falten, stapeln',
    ['Körper erkennen',
      C('Welcher Körper hat eine Spitze und einen Kreis als Grundfläche?', ['A', 'B', 'C'], 1, 'Drehe die Körper und schau sie von unten an.', 'B ist ein Kegel. A ist ein Zylinder, C eine Pyramide.', { k: 'solid', list: [{ s: 'zylinder', cap: 'A' }, { s: 'kegel', cap: 'B', c: 'gelb' }, { s: 'pyramide', cap: 'C', c: 'pink' }] }),
      N('Wie viele Ecken hat ein Quader?', 8, 'Ecken', 'Zähle oben und unten getrennt.', '4 Ecken oben und 4 unten.', { k: 'solid', s: 'quader', a: 3, b: 2, c: 2 }),
      N('Wie viele Kanten hat diese Pyramide?', 8, 'Kanten', 'Zähle zuerst die Kanten am Boden, dann die zur Spitze.', '4 Kanten liegen am Boden, 4 führen zur Spitze.', { k: 'solid', s: 'pyramide', c: 'gelb' }),
      T('paare', 'Aus welchen Flächen besteht welcher Körper?', 'Stell dir vor, du schneidest den Körper auf und klappst ihn auseinander.', 'An den Flächen erkennst du einen Körper sicher.', { pairs: [['Würfel', '6 Quadrate'], ['Dreiecksprisma', '2 Dreiecke, 3 Rechtecke'], ['Zylinder', '2 Kreise, 1 Rechteck'], ['Pyramide', '1 Viereck, 4 Dreiecke']] })],
    ['Netze falten',
      T('netz', 'Ergänze ein Quadrat, sodass man daraus einen Würfel falten kann.', 'Vier Quadrate in einer Reihe werden der Ring. Boden und Deckel fehlen.', 'Der Ring braucht links und rechts je ein Quadrat.', { w: 4, h: 4, given: [[1, 0], [1, 1], [1, 2], [1, 3], [0, 1]], solution: [[2, 1]] }),
      T('netz', 'Dem Würfelnetz fehlen zwei Quadrate. Ergänze sie.', 'Eines muss über der Reihe liegen, eines darunter.', 'Wo genau sie an der Reihe hängen, ist egal.', { w: 5, h: 3, given: [[0, 1], [1, 1], [2, 1], [3, 1]], solution: [[0, 0], [0, 2]] }),
      T('netz', 'Es geht auch ganz ohne Viererreihe. Ergänze zwei Quadrate.', 'Setze die Treppe fort.', 'Die Treppe aus Zweierreihen ist eines von 11 verschiedenen Würfelnetzen.', { w: 5, h: 4, given: [[0, 0], [1, 0], [1, 1], [2, 1]], solution: [[2, 2], [3, 2]] }),
      C('Welche Fläche liegt am fertigen Würfel gegenüber von A?', ['B', 'C', 'D'], 1, 'In einer Reihe ist das übernächste Quadrat gegenüber.', 'Von A aus wird zweimal um 90° gefaltet. Damit liegt C genau gegenüber.', { k: 'figur', nogrid: true, poly: [[box(0, 2)], [box(2, 2)], [box(4, 2)], [box(6, 2)], [box(2, 4), 'blau'], [box(2, 0), 'blau']], lab: [[1, 3, 'A'], [3, 3, 'B'], [5, 3, 'C'], [7, 3, 'D'], [3, 5, 'E'], [3, 1, 'F']] })],
    ['Würfel stapeln',
      T('box', 'Baue einen Quader aus genau 24 kleinen Würfeln.', 'Suche drei Zahlen, die malgenommen 24 ergeben.', 'Volumen = Länge · Breite · Höhe. Zum Beispiel 4 · 3 · 2 = 24.', { start: [2, 1, 1], goal: { vol: 24 }, solution: [4, 2, 3] }),
      N('Ein Quader ist 5 cm lang, 3 cm breit und 2 cm hoch. Wie groß ist sein Volumen?', 30, 'cm³', 'Wie viele Zentimeterwürfel passen in die unterste Schicht?', 'In einer Schicht liegen 5 · 3 = 15 Würfel. Zwei Schichten sind 30.', { k: 'solid', s: 'quader', a: 5, b: 2, c: 3, grid: true, c2: 0 }),
      T('box', 'Baue einen Würfel aus 27 kleinen Würfeln.', 'Welche Zahl ergibt dreimal mit sich selbst malgenommen 27?', '3 · 3 · 3 = 27.', { start: [1, 1, 1], goal: { vol: 27, cube: true }, solution: [3, 3, 3] }),
      T('box', 'Verpacke 12 Würfel mit möglichst wenig Papier: Baue Volumen 12 mit Oberfläche 32.', 'Je ähnlicher die Kanten, desto kleiner die Oberfläche.', '3 · 2 · 2 = 12, und die Oberfläche ist 2 · (6 + 6 + 4) = 32.', { start: [6, 2, 1], goal: { vol: 12, surf: 32 }, solution: [3, 2, 2] })]);

  kurs('bruchrechnen', 'green', 'Rechnen mit Brüchen', 'Addieren, malnehmen, teilen',
    ['Addieren und Subtrahieren',
      T('fraction', 'Färbe {1/2} + {1/4} der Tafel.', 'Ein Halb sind zwei Viertel.', '{2/4} + {1/4} = {3/4}. Zuerst brauchst du gleich große Stücke.', { parts: 4, target: 3 }),
      N('Wie viel ist {1/3} + {1/6}?', 0.5, '', 'Verwandle das Drittel in Sechstel.', '{2/6} + {1/6} = {3/6} = {1/2}.', { k: 'bars', rows: [[1, 3], [1, 6]] }, { frac: true, show: '1/2' }),
      C('Tim rechnet {1/2} + {1/3} = {2/5}. Woran siehst du sofort, dass das falsch ist?', ['{2/5} ist kleiner als {1/2}', 'Der Nenner 5 ist ungerade', 'Brüche kann man nicht addieren'], 0, 'Vergleiche die Streifen.', 'Beim Addieren muss mehr herauskommen als {1/2}. Richtig ist {3/6} + {2/6} = {5/6}.', { k: 'bars', rows: [[1, 2], [1, 3], [2, 5]] }),
      N('Wie viel ist {3/4} − {1/3}? Schreibe einen Bruch.', 5 / 12, '', 'Welche Zahl ist durch 4 und durch 3 teilbar? Nimm Zwölftel.', '{9/12} − {4/12} = {5/12}.', { k: 'bars', rows: [[3, 4], [1, 3]] }, { frac: true, show: '5/12' })],
    ['Anteile von Anteilen',
      T('bruchmal', 'Färbe {2/3} der Reihen und {3/4} der Spalten. Wo sich beides trifft, siehst du {2/3} · {3/4}.', 'Von 3 Reihen nimmst du 2, von 4 Spalten nimmst du 3.', '6 von 12 Feldern sind doppelt gefärbt: {6/12} = {1/2}.', { a: [2, 3], b: [3, 4] }),
      N('Wie viel ist {1/2} · {3/5}?', 0.3, '', 'Zähler mal Zähler, Nenner mal Nenner.', '{1/2} · {3/5} = {3/10}. Die Hälfte von 3 Fünfteln.', { k: 'bars', rows: [[1, 2], [3, 5]] }, { frac: true, show: '3/10' }),
      N('Wie viel sind {3/4} von 20 €?', 15, '€', 'Teile 20 € zuerst in vier gleiche Teile.', '20 € : 4 = 5 €, und 3 · 5 € = 15 €.', model('20 €', '?', '?', '?', '?')),
      C('Du nimmst eine positive Zahl mal {1/2}. Was passiert mit ihr?', ['Sie wird größer, denn es ist ja mal', 'Sie wird kleiner', 'Sie bleibt gleich'], 1, 'Probiere es mit der Zahl 8.', 'Mal {1/2} heißt: die Hälfte davon. Malnehmen macht nicht immer größer.', { k: 'bars', rows: [[8, 8], [4, 8]] })],
    ['Teilen und Verhältnisse',
      N('Wie oft passt {1/4} in 3 ganze Tafeln?', 12, '-mal', 'Wie viele Viertel hat eine Tafel?', '3 : {1/4} = 3 · 4 = 12. Durch einen Bruch teilen heißt: mit dem Kehrwert malnehmen.', { k: 'bars', rows: [[4, 4], [4, 4], [4, 4]] }),
      N('Eine halbe Pizza wird an 3 Kinder verteilt. Welchen Teil der ganzen Pizza bekommt jedes?', 1 / 6, '', 'Wie viele solcher Stücke hätte die ganze Pizza?', '{1/2} : 3 = {1/6}.', { k: 'pizza', n: 6, eaten: 3 }, { frac: true, show: '1/6' }),
      C('Sirup und Wasser werden im Verhältnis 1 : 3 gemischt. Welcher Anteil des Getränks ist Sirup?', ['{1/3}', '{1/4}', '{3/4}'], 1, 'Wie viele Teile sind es insgesamt?', '1 Teil Sirup und 3 Teile Wasser sind 4 Teile. Sirup macht {1/4} aus.', model('Getränk', 'Sirup', 'Wasser', 'Wasser', 'Wasser')),
      N('Eine Karte hat den Maßstab 1 : 100 000. Wie viele Kilometer sind 4 cm auf der Karte?', 4, 'km', '1 cm auf der Karte sind 100 000 cm in Wirklichkeit. Wie viele Meter sind das?', '100 000 cm = 1000 m = 1 km. Aus 4 cm werden 4 km.', model('? km', '1 cm', '1 cm', '1 cm', '1 cm'))]);

  kurs('umfrage', 'pink', 'Daten erheben', 'Fragen, zählen, prüfen',
    ['Gute Fragen stellen',
      T('folge', 'So planst du eine Umfrage. Bringe die Schritte in die richtige Reihenfolge.', 'Die Vermutung muss feststehen, bevor du die Daten kennst.', 'Wer erst nach dem Zählen vermutet, findet immer etwas Passendes.', { items: ['Frage und Vermutung aufschreiben', 'Festlegen, wen du befragst', 'Befragen und Strichliste führen', 'Daten auswerten', 'Vermutung prüfen'] }),
      C('Du willst wissen, wie viele Kinder deiner Schule regelmäßig Sport treiben. Wen befragst du?', ['Alle im Fußballverein', 'Zufällig ausgewählte Kinder aus allen Klassen', 'Deine drei besten Freunde'], 1, 'Wer würde das Ergebnis verzerren?', 'Eine zufällige Auswahl aus allen Klassen passt am besten. Im Verein treiben alle Sport, das wäre verzerrt.', { k: 'stichprobe' }),
      C('Was ist das Problem an dieser Frage?', ['Sie ist zu kurz', 'Sie drängt zu einer bestimmten Antwort', 'Man kann sie nicht beantworten'], 1, 'Würdest du dich trauen, Nein zu sagen?', 'Neutral wäre: „Wie findest du Hausaufgaben?“ mit mehreren Antworten zur Auswahl.', { k: 'zitat', t: 'Findest du nicht auch, dass Hausaufgaben überflüssig sind?' }),
      N('Wie viele Kinder wurden befragt?', 29, 'Kinder', 'Ein Bündel mit Querstrich sind 5.', '13 + 9 + 7 = 29.', { k: 'strich', rows: [['Hund', 13], ['Katze', 9], ['Kein Tier', 7]] })],
    ['Experimente auswerten',
      T('stacks', 'Ein Papierflieger fliegt 3 m weit: 2-mal, 4 m: 5-mal, 5 m: 6-mal, 6 m: 3-mal. Baue das Diagramm.', 'Die Höhe der Säule ist die Anzahl der Flüge.', 'Jetzt siehst du auf einen Blick, welche Weite am häufigsten vorkommt: 5 m.', { labels: ['3 m', '4 m', '5 m', '6 m'], start: [0, 0, 0, 0], goal: { exact: [2, 5, 6, 3] }, solution: [2, 5, 6, 3] }),
      C('Vermutung: „Mehr als die Hälfte der Flüge schafft mindestens 5 m.“ Stimmt das?', ['Ja, 9 von 16', 'Nein, nur 6 von 16', 'Das kann man nicht ablesen'], 0, 'Mindestens 5 m heißt: 5 m oder 6 m.', '6 + 3 = 9 Flüge von insgesamt 16. Das ist mehr als die Hälfte.', { k: 'chart', labels: ['3 m', '4 m', '5 m', '6 m'], vals: [2, 5, 6, 3] }),
      C('Du willst herausfinden, welcher von zwei Papierfliegern besser fliegt. Was machst du?', ['Jeden einmal werfen', 'Jeden mehrmals werfen und die Mittelwerte vergleichen', 'Nur den weitesten Wurf aufschreiben'], 1, 'Ein einzelner Wurf kann Glück sein.', 'Mehrere Würfe gleichen Glück und Pech aus.', { k: 'chart', labels: ['Wurf 1', 'Wurf 2', 'Wurf 3', 'Wurf 4'], vals: [3, 8, 4, 5] }),
      C('Was musst du bei allen Würfen gleich lassen?', ['Das Ergebnis', 'Die Person, die wirft, und den Startpunkt', 'Nichts'], 1, 'Was außer dem Flieger könnte die Weite verändern?', 'Nur so liegt der Unterschied am Flieger und nicht an etwas anderem.', { k: 'zitat', t: 'Flieger A wirft Mia drinnen, Flieger B wirft Tom draußen bei Wind.' })]);

  dazu('winkel', 'Gleiche Winkel finden',
    C('Drehe die schräge Gerade. Was gilt für zwei Winkel, die sich an der Kreuzung gegenüberliegen?', ['Sie sind immer gleich groß', 'Sie ergeben zusammen 90°', 'Sie sind nur manchmal gleich'], 0, 'Gleiche Farbe heißt gleiche Größe.', 'Sie heißen Scheitelwinkel und sind immer gleich groß.', dial('parallel')),
    N('g und h sind parallel. Der gelbe Winkel an g hat 65°. Wie groß ist der gelbe Winkel an h?', 65, '°', 'Schiebe die untere Kreuzung in Gedanken nach oben.', 'Stufenwinkel an parallelen Geraden sind gleich groß.', dial('parallel', { quiet: true, min: 65, max: 65 }, 65)),
    N('Und wie groß ist ein pinker Winkel, wenn der gelbe 65° hat?', 115, '°', 'Gelb und Pink liegen nebeneinander auf einer Geraden.', '180° − 65° = 115°. Das sind Nebenwinkel.', dial('parallel', { quiet: true, min: 65, max: 65 }, 65)),
    N('Ein Viereck hat zwei rechte Winkel und einen Winkel von 72°. Wie groß ist der vierte?', 108, '°', 'Die gestrichelte Linie zerlegt das Viereck in zwei Dreiecke. Wie viel Grad sind das zusammen?', 'Zwei Dreiecke haben 2 · 180° = 360°. 360° − 90° − 90° − 72° = 108°.', { k: 'figur', nogrid: true, poly: [[[[0, 0], [6, 0], [6, 3], [0, 5]]]], dash: [[[0, 0], [6, 3]]], lab: [[0.7, 4, '72°'], [5.4, 2, '?']] }));

  dazu('symmetrie', 'Kreise, Abstände, Verschieben',
    T('ort', 'Finde drei Stellen, die genau 2 cm von A entfernt sind.', 'Bewege P im Bogen um A herum.', 'Alle Punkte mit gleichem Abstand zu A bilden einen Kreis. Darum heißt der Kreis Ortslinie.', { k: 'kreis', r: 80, pts: [[200, 140]], solution: [[280, 140], [200, 60], [120, 140]] }),
    T('ort', 'Finde drei Stellen, die von A und B gleich weit weg sind.', 'Starte genau in der Mitte zwischen A und B.', 'Sie liegen auf der Mittelsenkrechten. Sie ist die Symmetrieachse von A und B.', { k: 'mitte', pts: [[110, 180], [290, 120]], solution: [[200, 150], [220, 210], [175, 75]] }),
    T('ort', 'Finde drei Stellen, die von beiden Schenkeln gleich weit weg sind.', 'Bleib in der Mitte des Winkels.', 'Sie liegen auf der Winkelhalbierenden. Sie ist die Symmetrieachse des Winkels.', { k: 'winkel', pts: [[50, 230], [370, 230], [230, 50]], solution: [[142.4, 191.7], [216.3, 161.1], [290.2, 130.5]] }),
    T('punkte', 'Verschiebe das Dreieck 3 Kästchen nach rechts und 2 nach oben. Setze die drei neuen Ecken.', 'Verschiebe jede Ecke einzeln.', 'Beim Verschieben wandern alle Punkte gleich weit in dieselbe Richtung.', { win: [0, 8, 0, 7], poly: [[1, 1], [3, 1], [1, 3]], goal: [[4, 3], [6, 3], [4, 5]] }));

  dazu('dezimal', 'Runden und Einheiten',
    C('Runde 3,46 auf eine Stelle nach dem Komma.', ['3,4', '3,5', '3,0'], 1, 'Entscheidend ist die Ziffer hinter der Stelle, auf die du rundest.', 'Die zweite Nachkommastelle ist 6, also wird aufgerundet.', { k: 'nl', min: 3, max: 4, step: 0.1, marks: { 3.46: '3,46' } }),
    N('Wie viel ist 0,3 · 0,5?', 0.15, '', 'Rechne 3 · 5. Wie viele Nachkommastellen haben beide Zahlen zusammen?', '3 Zehntel mal 5 Zehntel sind 15 Hundertstel: 0,15.', { k: 'hundreds', list: [['0,3 · 0,5', [3, 5]]] }),
    T('paare', 'Was ist gleich viel?', 'Bei Flächen ist die Umrechnungszahl 100, bei Rauminhalten 1000.', 'Ein Quadratmeter hat 10 Reihen mit je 10 Quadratdezimetern, also 100.', { pairs: [['1 m²', '100 dm²'], ['1 Liter', '1 dm³'], ['1 t', '1000 kg'], ['1 h', '3600 s']] }),
    N('Wie viele Minuten sind 1,5 Stunden?', 90, 'min', 'Die 5 hinter dem Komma sind fünf Zehntel, nicht fünf Minuten.', '1 h = 60 min und 0,5 h = 30 min. Zusammen 90 min.', model('1,5 h', '60 min', '?')));

  dazu('daten', 'Anteile vergleichen',
    N('9 von 25 Kindern haben ein Haustier. Wie viel Prozent sind das?', 36, '%', 'Erweitere {9/25} auf Hundertstel.', '{9/25} = {36/100} = 36 %. Das nennt man relative Häufigkeit.', { k: 'hundreds', list: [['9 von 25', 36]] }),
    C('In welcher Klasse ist der Anteil mit Haustier größer?', ['6a', '6b', 'Gleich groß'], 0, 'Rechne für beide Klassen die relative Häufigkeit aus.', '6a: {10/20} = 50 %. 6b: {12/30} = 40 %. Mehr Kinder heißt nicht größerer Anteil.', { k: 'tabelle', rows: [['', '6a', '6b'], ['mit Haustier', 10, 12], ['Kinder', 20, 30]] }),
    C('Welche Sportart hat genau ein Viertel der Stimmen?', ['Fußball', 'Tanzen', 'Schwimmen'], 1, 'Ein Viertel ist ein Stück mit rechtem Winkel an der Spitze.', 'Ein Viertel von 360° sind 90°.', { k: 'torte', list: [['Fußball', 50, 'blau'], ['Tanzen', 25, 'gelb'], ['Schw.', 15, 'pink'], ['Rest', 10, 'green']] }),
    C('Ein Diagramm fasst Schulwege in breiten Gruppen zusammen: 0–10 km und 10–20 km. Was geht dabei verloren?', ['Nichts', 'Einzelheiten innerhalb der Gruppen', 'Die Anzahl der Kinder'], 1, 'Kannst du noch erkennen, wie viele Kinder unter 1 km haben?', 'Breite Klassen machen das Bild übersichtlich, verstecken aber Unterschiede.', { k: 'chart', labels: ['0–10 km', '10–20 km'], vals: [9, 3] }));
})();
