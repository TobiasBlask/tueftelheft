// Alle Kurse. Brüche im Text als {3/4} schreiben. Jede Aufgabe hat hint (Tipp) und why (Erklärung).
globalThis.COURSES = [
  { id: 'brueche', level: 0, color: 'pink', title: 'Brüche zum Anfassen', about: 'Teilen, färben, vergleichen', lessons: [
    { title: 'Teile vom Ganzen', tasks: [
      { type: 'fraction', q: 'Eine Tafel Schokolade hat 4 gleich große Stücke. Färbe {1/4} der Tafel.', parts: 4, target: 1, hint: 'Die 4 unter dem Strich sagt, in wie viele Stücke geteilt wurde. Die 1 oben sagt, wie viele du nimmst.', why: 'Ein Viertel heißt: eines von vier gleich großen Stücken.' },
      { type: 'fraction', q: 'Färbe jetzt die Hälfte der Tafel.', parts: 4, target: 2, hint: 'Gefärbt und nicht gefärbt müssen gleich viele Stücke sein.', why: '2 von 4 Stücken sind genau die Hälfte: {2/4} = {1/2}.' },
      { type: 'choice', q: 'Eine Pizza ist in 8 gleiche Stücke geschnitten. Du isst 3 davon. Welchen Teil der Pizza hast du gegessen?', options: ['{8/3}', '{3/8}', '{5/8}'], answer: 1, hint: 'Unten steht, wie viele Stücke es insgesamt gibt.', why: '3 von 8 Stücken sind {3/8}. Übrig bleiben {5/8}.' },
      { type: 'fraction', q: 'Diese Tafel hat 6 Stücke. Färbe {2/3} davon.', parts: 6, target: 4, hint: 'Teile die 6 Stücke in 3 gleich große Gruppen. Wie viele Stücke hat jede Gruppe?', why: 'Ein Drittel von 6 Stücken sind 2 Stücke. Zwei Drittel sind also 4 Stücke.' }
    ] },
    { title: 'Gleich viel, anders geteilt', tasks: [
      { type: 'fraction', q: 'Färbe unten genauso viel wie oben.', ref: [1, 2], parts: 8, target: 4, hint: 'Vergleiche, wo die Farbe oben aufhört.', why: '{1/2} und {4/8} sind gleich viel. Nur die Stücke sind kleiner.' },
      { type: 'fraction', q: 'Oben sind {3/4} gefärbt. Färbe unten gleich viel.', ref: [3, 4], parts: 8, target: 6, hint: 'Aus jedem Viertel werden unten zwei Achtel.', why: 'Jedes Viertel wird zu 2 Achteln, also werden 3 Viertel zu 6 Achteln.' },
      { type: 'choice', q: 'Welcher Bruch ist genauso groß wie {1/3}?', options: ['{2/3}', '{3/6}', '{2/6}'], answer: 2, hint: 'Schneide jedes Drittel in zwei Hälften. Wie viele Stücke gibt es dann?', why: 'Halbierst du alle Drittel, entstehen Sechstel. Aus 1 Drittel werden 2 Sechstel.' },
      { type: 'number', q: 'Welche Zahl fehlt? {2/5} = {?/10}', answer: 4, hint: 'Aus 5 Teilen werden 10. Es sind also doppelt so viele Teile.', why: 'Oben und unten wird verdoppelt: {2/5} = {4/10}. Das nennt man Erweitern.' }
    ] },
    { title: 'Brüche auf dem Zahlenstrahl', tasks: [
      { type: 'line', q: 'Schiebe den Punkt auf {3/4}.', min: 0, max: 1, steps: 4, answer: 3, hint: 'Der Strahl ist zwischen 0 und 1 in vier gleiche Schritte geteilt.', why: 'Von 0 aus gehst du drei Viertel-Schritte.' },
      { type: 'line', q: 'Schiebe den Punkt auf {1/2}.', min: 0, max: 1, steps: 8, answer: 4, hint: 'Suche die Mitte zwischen 0 und 1.', why: 'Die Mitte liegt nach 4 von 8 Schritten: {4/8} = {1/2}.' },
      { type: 'line', q: 'Jetzt geht der Strahl bis 2. Schiebe den Punkt auf 1{1/4}.', min: 0, max: 2, steps: 8, answer: 5, hint: 'Suche zuerst die 1. Dann gehst du noch ein Viertel weiter.', why: 'Die 1 liegt nach 4 Viertel-Schritten. Ein Schritt weiter ist 1{1/4}, also {5/4}.' },
      { type: 'choice', q: 'Was ist größer: {1/3} oder {1/4}?', options: ['{1/4}, denn 4 ist größer als 3', '{1/3}, denn die Stücke sind größer', 'Beide sind gleich groß'], answer: 1, hint: 'Stell dir vor, ihr teilt einen Kuchen zu dritt oder zu viert.', why: 'Je mehr Kinder sich einen Kuchen teilen, desto kleiner wird jedes Stück.' }
    ] }
  ] },
  { id: 'roboter', level: 0, color: 'blue', title: 'Roboter-Werkstatt', about: 'Befehle planen, Fehler finden', lessons: [
    { title: 'Erste Schritte', tasks: [
      { type: 'robot', q: 'Bring den Roboter zur Fahne.', w: 4, h: 3, start: { x: 0, y: 1, dir: 1 }, goal: [3, 1], walls: [], max: 5, solution: 'FFF', hint: 'Der Roboter schaut schon in die richtige Richtung. Zähle die Felder.', why: 'Ein Programm ist eine Liste von Befehlen. Der Roboter führt sie der Reihe nach aus.' },
      { type: 'robot', q: 'Bring den Roboter zur Fahne. Sie steht jetzt um die Ecke.', w: 4, h: 3, start: { x: 0, y: 2, dir: 1 }, goal: [2, 0], walls: [], max: 6, solution: 'FFLFF', hint: 'Beim Drehen bleibt der Roboter auf seinem Feld stehen. Danach muss er weitergehen.', why: 'Drehen und Gehen sind zwei verschiedene Befehle.' },
      { type: 'robot', q: 'Vorsicht, eine Mauer! Finde einen Weg darum herum.', w: 4, h: 3, start: { x: 0, y: 0, dir: 1 }, goal: [2, 2], walls: [[1, 0]], max: 7, solution: 'RFFLFF', hint: 'Links und rechts gelten aus Sicht des Roboters.', why: 'Der Roboter denkt nicht mit. Du musst jede Drehung selbst einplanen.' },
      { type: 'choice', q: 'Ein Roboter schaut nach oben. Er dreht sich zweimal nach rechts. Wohin schaut er jetzt?', options: ['Nach unten', 'Nach rechts', 'Nach links'], answer: 0, hint: 'Steh auf und probiere es selbst aus.', why: 'Zwei Vierteldrehungen sind eine halbe Drehung. Er schaut in die Gegenrichtung.' }
    ] },
    { title: 'Um die Ecke gedacht', tasks: [
      { type: 'robot', q: 'Finde den Weg zur Fahne.', w: 5, h: 4, start: { x: 0, y: 3, dir: 0 }, goal: [4, 0], walls: [[0, 0], [2, 2]], max: 10, solution: 'FFRFFFFLF', hint: 'Die zweite Reihe von oben ist frei.', why: 'Lange Wege werden leichter, wenn du sie in Abschnitte zerlegst.' },
      { type: 'choice', q: 'Der Roboter schaut nach oben. Sein Programm: vor, vor, rechts drehen, vor. Wo landet er?', options: ['3 Felder höher', '1 Feld höher und 2 Felder weiter rechts', '2 Felder höher und 1 Feld weiter rechts'], answer: 2, hint: 'Gehe das Programm Befehl für Befehl mit dem Finger durch.', why: 'Zuerst geht er zweimal nach oben. Nach der Drehung geht er einmal nach rechts.' },
      { type: 'robot', q: 'Die Mauer steht direkt im Weg. Geh um sie herum.', w: 5, h: 4, start: { x: 2, y: 0, dir: 2 }, goal: [2, 3], walls: [[2, 2]], max: 9, solution: 'FLFRFFRF', hint: 'Der Roboter schaut nach unten. Sein Links ist auf dem Bild rechts.', why: 'Schaut der Roboter dich an, sind links und rechts vertauscht, wie bei einem Menschen gegenüber.' },
      { type: 'number', q: 'Ein Programm lautet: „Wiederhole 3-mal: vor, vor“. Wie viele Felder geht der Roboter?', answer: 6, unit: 'Felder', hint: 'Schreibe die Befehle ohne Wiederholung auf.', why: '3-mal 2 Schritte sind 6 Schritte.' }
    ] },
    { title: 'Wiederholen statt abtippen', tasks: [
      { type: 'robot', q: 'Du hast nur Platz für einen Befehl. Dafür darf der Roboter dein Programm wiederholen.', w: 6, h: 2, start: { x: 0, y: 0, dir: 1 }, goal: [5, 0], walls: [], max: 1, repeat: true, solution: 'F', solRepeat: 5, hint: 'Wie viele Schritte sind es bis zur Fahne?', why: 'Wiederholungen heißen beim Programmieren Schleifen. Sie sparen viel Schreibarbeit.' },
      { type: 'robot', q: 'Lauf die Treppe hinauf. Du hast Platz für 4 Befehle.', w: 5, h: 5, start: { x: 0, y: 4, dir: 1 }, goal: [4, 0], walls: [[0, 3], [1, 2], [2, 1], [3, 0]], max: 4, repeat: true, solution: 'FLFR', solRepeat: 4, hint: 'Plane nur eine Stufe. Am Ende muss der Roboter wieder nach rechts schauen.', why: 'Du hast ein Muster gefunden: Jede Stufe funktioniert gleich.' },
      { type: 'choice', q: 'Was passiert bei „Wiederhole 4-mal: vor, rechts drehen“?', options: ['Der Roboter läuft geradeaus', 'Der Roboter dreht sich nur auf der Stelle', 'Der Roboter läuft ein Quadrat und kommt am Start an'], answer: 2, hint: 'Zeichne den Weg auf ein Blatt Papier.', why: 'Vier gleich lange Seiten und vier Vierteldrehungen ergeben ein Quadrat.' },
      { type: 'robot', q: 'Lauf außen herum bis in die Ecke gegenüber.', w: 4, h: 4, start: { x: 0, y: 0, dir: 1 }, goal: [3, 3], walls: [[1, 1], [2, 1], [1, 2], [2, 2]], max: 4, repeat: true, solution: 'FFFR', solRepeat: 2, hint: 'Eine Seite entlang und dann drehen. Wie oft brauchst du das?', why: 'Beide Seiten sind gleich lang, also reicht ein Programm für eine Seite.' }
    ] }
  ] },
  { id: 'flaeche', level: 1, color: 'green', title: 'Fläche und Umfang', about: 'Rechtecke ziehen und vergleichen', lessons: [
    { title: 'Kästchen zählen', tasks: [
      { type: 'rect', q: 'Ziehe ein Rechteck, das genau 12 Kästchen groß ist.', goal: { area: 12 }, solution: [4, 3], hint: 'Welche zwei Zahlen ergeben malgenommen 12?', why: 'Fläche = Länge · Breite. Es gibt mehrere Lösungen, zum Beispiel 4 · 3 und 6 · 2.' },
      { type: 'number', q: 'Ein Zimmer ist 7 m lang und 4 m breit. Wie groß ist die Bodenfläche?', answer: 28, unit: 'm²', hint: 'Stell dir 4 Reihen mit je 7 Quadraten vor.', why: '7 m · 4 m = 28 m².' },
      { type: 'rect', q: 'Ziehe ein Quadrat mit 16 Kästchen.', goal: { area: 16, square: true }, solution: [4, 4], hint: 'Welche Zahl ergibt mit sich selbst malgenommen 16?', why: '4 · 4 = 16. Man sagt auch: 16 ist die Quadratzahl von 4.' },
      { type: 'choice', q: 'Du verdoppelst die Länge eines Rechtecks. Die Breite bleibt gleich. Was passiert mit der Fläche?', options: ['Sie verdoppelt sich', 'Sie vervierfacht sich', 'Sie wächst um 2'], answer: 0, hint: 'Lege in Gedanken zwei gleiche Rechtecke nebeneinander.', why: 'Das neue Rechteck besteht aus zwei Kopien des alten.' }
    ] },
    { title: 'Einmal außen herum', tasks: [
      { type: 'rect', q: 'Ziehe ein Rechteck mit dem Umfang 14.', goal: { perim: 14 }, solution: [4, 3], hint: 'Länge und Breite zusammen sind der halbe Umfang.', why: 'Umfang = 2 · (Länge + Breite). Länge und Breite ergeben hier zusammen 7.' },
      { type: 'number', q: 'Ein Garten ist 8 m lang und 5 m breit. Wie viele Meter Zaun braucht man rundherum?', answer: 26, unit: 'm', hint: 'Jede Seite kommt zweimal vor.', why: '2 · (8 m + 5 m) = 26 m.' },
      { type: 'rect', q: 'Du hast 12 m Zaun. Ziehe das Rechteck mit der größten Fläche, das du damit einzäunen kannst.', goal: { perim: 12, maxArea: 9 }, solution: [3, 3], hint: 'Länge und Breite ergeben zusammen 6. Probiere alle Möglichkeiten durch.', why: '5 · 1 = 5, 4 · 2 = 8, 3 · 3 = 9. Das Quadrat gewinnt.' },
      { type: 'choice', q: 'Zwei Rechtecke haben denselben Umfang. Haben sie dann auch dieselbe Fläche?', options: ['Ja, immer', 'Nein, nicht unbedingt', 'Nein, niemals'], answer: 1, hint: 'Denk an die Zaun-Aufgabe von eben.', why: '5 × 1 und 3 × 3 haben beide den Umfang 12, aber die Flächen 5 und 9.' }
    ] },
    { title: 'Knobeln mit Rechtecken', tasks: [
      { type: 'rect', q: 'Finde ein Rechteck mit Fläche 12 und Umfang 16.', goal: { area: 12, perim: 16 }, solution: [6, 2], hint: 'Gesucht sind zwei Zahlen mit Produkt 12 und Summe 8.', why: '6 · 2 = 12 und 2 · (6 + 2) = 16.' },
      { type: 'rect', q: 'Gleiche Fläche, kürzerer Rand: Finde Fläche 12 und Umfang 14.', goal: { area: 12, perim: 14 }, solution: [4, 3], hint: 'Je ähnlicher Länge und Breite sind, desto kürzer ist der Rand.', why: '4 · 3 = 12 und 2 · (4 + 3) = 14.' },
      { type: 'number', q: 'Ein Rechteck hat die Fläche 40 cm². Eine Seite ist 8 cm lang. Wie groß ist der Umfang?', answer: 26, unit: 'cm', hint: 'Berechne zuerst die andere Seite.', why: '40 : 8 = 5. Der Umfang ist 2 · (8 cm + 5 cm) = 26 cm.' },
      { type: 'rect', q: 'Kurios: Hier sind Fläche und Umfang beide 18. Findest du das Rechteck?', goal: { area: 18, perim: 18 }, solution: [6, 3], hint: 'Produkt 18 und Summe 9.', why: '6 · 3 = 18 und 2 · (6 + 3) = 18. Das klappt mit ganzen Zahlen sonst nur bei 4 × 4.' }
    ] }
  ] },
  { id: 'dezimal', level: 1, color: 'blue', title: 'Dezimalzahlen', about: 'Komma, Bruch und Prozent', lessons: [
    { title: 'Zwischen den ganzen Zahlen', tasks: [
      { type: 'line', q: 'Schiebe den Punkt auf 0,7.', min: 0, max: 1, steps: 10, answer: 7, hint: 'Der Strahl ist in zehn gleiche Schritte geteilt. Jeder Schritt ist ein Zehntel.', why: '0,7 sind sieben Zehntel, also {7/10}.' },
      { type: 'hundred', q: 'Das ganze Feld ist 1. Färbe 0,25 davon.', target: 25, hint: 'Ein Kästchen ist ein Hundertstel, also 0,01.', why: '0,25 sind 25 Hundertstel, also {25/100} = {1/4}.' },
      { type: 'choice', q: 'Welche Zahl ist größer?', options: ['0,35, denn 35 ist größer als 5', '0,5, denn 5 Zehntel sind mehr als 3 Zehntel', 'Beide sind gleich groß'], answer: 1, hint: 'Vergleiche die gefärbten Flächen.', why: '0,5 ist dasselbe wie 0,50. Vergleiche immer zuerst die Zehntel.' },
      { type: 'line', q: 'Der Strahl geht jetzt von 2 bis 3. Schiebe den Punkt auf 2,4.', min: 2, max: 3, steps: 10, answer: 4, hint: 'Von 2 aus sind es vier Zehntel.', why: '2,4 liegt vier Zehntel rechts von der 2.' }
    ] },
    { title: 'Bruch, Komma, Prozent', tasks: [
      { type: 'hundred', q: 'Färbe {3/4} des Feldes.', target: 75, hint: 'Wie viele der 100 Kästchen sind ein Viertel?', why: 'Ein Viertel sind 25 Kästchen, drei Viertel also 75: {3/4} = 0,75 = 75 %.' },
      { type: 'number', q: 'Schreibe {1/5} als Dezimalzahl.', answer: 0.2, hint: 'Erweitere {1/5} auf Zehntel.', why: '{1/5} = {2/10} = 0,2.' },
      { type: 'hundred', q: 'Färbe 40 % des Feldes.', target: 40, hint: 'Prozent heißt „von hundert“.', why: '40 % = {40/100} = 0,4.' },
      { type: 'number', q: 'Wie viel Prozent sind {9/20}?', answer: 45, unit: '%', hint: 'Erweitere auf Hundertstel. Womit musst du 20 malnehmen?', why: '{9/20} = {45/100} = 45 %.' }
    ] },
    { title: 'Rechnen mit Komma', tasks: [
      { type: 'line', q: 'Der Punkt steht auf 0,8. Zeige das Ergebnis von 0,8 + 0,5.', min: 0, max: 2, steps: 20, start: 8, answer: 13, hint: 'Fünf Zehntel nach rechts. Nach zwei Schritten bist du bei 1.', why: '0,8 + 0,2 = 1, dann noch 0,3 dazu: 1,3.' },
      { type: 'number', q: 'Wie viel ist 1,2 − 0,4?', answer: 0.8, hint: 'Gehe zuerst zurück bis zur 1.', why: '1,2 − 0,2 = 1, dann noch 0,2 weg: 0,8.' },
      { type: 'number', q: 'Ein Heft kostet 1,20 €. Was kosten drei Hefte?', answer: 3.6, unit: '€', hint: 'Rechne Euro und Cent getrennt.', why: '3 · 1 € = 3 € und 3 · 20 ct = 60 ct, zusammen 3,60 €.' },
      { type: 'number', q: 'Ein Beutel Kartoffeln wiegt 2,5 kg. Wie viel Gramm sind das?', answer: 2500, unit: 'g', hint: '1 kg sind 1000 g.', why: '2 kg = 2000 g und 0,5 kg = 500 g, zusammen 2500 g.' }
    ] }
  ] },
  { id: 'symmetrie', level: 1, color: 'yellow', title: 'Symmetrien', about: 'Spiegeln, drehen, Muster bauen', lessons: [
    { title: 'Spiegeln', tasks: [
      { type: 'mirror', q: 'Spiegle das Muster an der roten Linie.', w: 6, h: 5, sym: 'v', cells: [[2, 0], [1, 1], [2, 1], [0, 2], [2, 3], [1, 4]], hint: 'Jedes Kästchen ist auf der anderen Seite gleich weit von der Linie entfernt.', why: 'Beim Spiegeln bleibt der Abstand zur Achse gleich. Das fertige Bild ist achsensymmetrisch.' },
      { type: 'mirror', q: 'Jetzt liegt die Spiegelachse waagerecht.', w: 6, h: 6, sym: 'h', cells: [[0, 2], [1, 2], [1, 1], [3, 0], [4, 2], [5, 1]], hint: 'Stell dir vor, du faltest das Blatt an der Linie.', why: 'Was knapp über der Linie liegt, landet knapp darunter.' },
      { type: 'number', q: 'Wie viele Symmetrieachsen hat ein Quadrat? Drehe die Linie und zähle.', answer: 4, hint: 'Vergiss die Linien durch die Ecken nicht.', why: 'Zwei Achsen gehen durch die Seitenmitten, zwei durch die Ecken.' },
      { type: 'number', q: 'Wie viele Spiegelachsen hat ein Dreieck mit drei gleich langen Seiten?', answer: 3, hint: 'Durch jede Ecke geht eine Achse.', why: 'Jede Achse verbindet eine Ecke mit der Mitte der Seite gegenüber.' }
    ] },
    { title: 'Drehen', tasks: [
      { type: 'mirror', q: 'Drehe das Muster um 180° um den roten Punkt.', w: 6, h: 5, sym: 'p', cells: [[0, 0], [1, 0], [2, 0], [2, 1], [1, 3]], hint: 'Gehe von jedem Kästchen durch den Punkt und auf der anderen Seite gleich weit. Aus links oben wird rechts unten.', why: 'Das fertige Bild ist punktsymmetrisch: Auf dem Kopf sieht es genauso aus.' },
      { type: 'choice', q: 'Welcher Buchstabe sieht nach einer halben Drehung wieder gleich aus?', options: ['A', 'S', 'T'], answer: 1, hint: 'Drehe die Buchstaben mit dem Knopf.', why: 'Das S ist punktsymmetrisch. A und T sind achsensymmetrisch.' },
      { type: 'number', q: 'Um wie viel Grad musst du das regelmäßige Sechseck mindestens drehen, bis es wieder genau aufeinanderliegt?', answer: 60, unit: '°', hint: 'Eine ganze Drehung hat 360°. Auf wie viele Ecken verteilt sie sich?', why: '360° : 6 = 60°.' },
      { type: 'choice', q: 'Was gilt für dieses Parallelogramm?', options: ['Es ist achsensymmetrisch', 'Es ist punktsymmetrisch', 'Es hat keine Symmetrie'], answer: 1, hint: 'Probiere beide Knöpfe aus.', why: 'Nach einer halben Drehung liegt es genau auf sich selbst. Beim Spiegeln kippt es zur anderen Seite.' }
    ] },
    { title: 'Muster und Vierecke', tasks: [
      { type: 'mirror', q: 'Dieses Muster hat zwei Spiegelachsen. Ergänze alle drei leeren Viertel.', w: 6, h: 6, sym: 'vh', cells: [[0, 0], [1, 1], [2, 1], [2, 2]], hint: 'Spiegle zuerst nach rechts. Dann spiegelst du die ganze obere Hälfte nach unten.', why: 'Zwei Spiegelungen an Achsen, die senkrecht aufeinander stehen, ergeben zusammen eine halbe Drehung. Das Bild ist also auch punktsymmetrisch.' },
      { type: 'number', q: 'Wie viele Symmetrieachsen hat ein Rechteck, das kein Quadrat ist?', answer: 2, hint: 'Prüfe auch die Diagonalen. Passt beim Falten wirklich alles aufeinander?', why: 'Nur die Linien durch die Seitenmitten passen. An der Diagonale gefaltet stehen Ecken über.' },
      { type: 'choice', q: 'Welches Viereck hat immer vier gleich lange Seiten, aber nicht immer rechte Winkel?', options: ['Rechteck', 'Raute', 'Trapez'], answer: 1, hint: 'Denk an ein schief gedrücktes Quadrat.', why: 'Das ist die Raute. Sind auch noch alle Winkel recht, ist sie ein Quadrat.' },
      { type: 'choice', q: 'Wie viele Symmetrieachsen hat ein Kreis?', options: ['Keine', 'Genau vier', 'Unendlich viele'], answer: 2, hint: 'Findest du eine Linie durch die Mitte, die nicht passt?', why: 'Jede Linie durch den Mittelpunkt ist eine Symmetrieachse.' }
    ] }
  ] },
  { id: 'winkel', level: 1, color: 'pink', title: 'Winkel', about: 'Aufdrehen, schätzen, berechnen', lessons: [
    { title: 'Winkel aufdrehen', tasks: [
      { type: 'angle', q: 'Drehe den Strahl, bis ein rechter Winkel entsteht.', lo: 85, hi: 95, solution: 90, hint: 'Denk an die Ecke von einem Blatt Papier.', why: 'Ein rechter Winkel hat 90°, wie die Ecke eines Blattes.' },
      { type: 'angle', q: 'Drehe einen Winkel, der halb so groß ist wie ein rechter Winkel.', lo: 40, hi: 50, solution: 45, hint: 'Falte in Gedanken die Ecke eines Blattes genau in der Mitte.', why: '90° : 2 = 45°.' },
      { type: 'choice', q: 'Wie nennt man diesen Winkel?', options: ['Spitz', 'Recht', 'Stumpf'], answer: 2, hint: 'Vergleiche ihn mit der Ecke eines Blattes. Ist er größer oder kleiner?', why: 'Winkel zwischen 90° und 180° heißen stumpf. Kleiner als 90° heißt spitz.' },
      { type: 'angle', q: 'Drehe irgendeinen spitzen Winkel.', lo: 5, hi: 85, solution: 40, hint: 'Spitze Winkel sind kleiner als ein rechter Winkel.', why: 'Alle Winkel zwischen 0° und 90° sind spitz.' }
    ] },
    { title: 'Schätzen und ablesen', tasks: [
      { type: 'angle', q: 'Schätze: Drehe einen Winkel von 60°.', lo: 50, hi: 70, solution: 60, hint: '60° sind zwei Drittel von einem rechten Winkel.', why: 'Mit bis zu 10° Abweichung ist das gut geschätzt. Der rechte Winkel hilft als Vergleich.' },
      { type: 'angle', q: 'Schätze: Drehe einen Winkel von 135°.', lo: 125, hi: 145, solution: 135, hint: 'Ein rechter Winkel und noch ein halber dazu.', why: '90° + 45° = 135°.' },
      { type: 'number', q: 'Es ist 3 Uhr. Wie groß ist der Winkel zwischen den Zeigern?', answer: 90, unit: '°', hint: 'Einmal ganz herum sind 360°. Welcher Teil davon ist das?', why: 'Ein Viertel von 360° sind 90°.' },
      { type: 'number', q: 'Und um 5 Uhr? Gesucht ist der kleinere Winkel.', answer: 150, unit: '°', hint: 'Wie viel Grad liegen zwischen zwei Stunden? Teile 360° durch 12.', why: 'Von einer Stunde zur nächsten sind es 30°. 5 · 30° = 150°.' }
    ] },
    { title: 'Winkel berechnen', tasks: [
      { type: 'number', q: 'Beide Winkel liegen auf einer geraden Linie. Wie groß ist der Winkel mit dem Fragezeichen?', answer: 130, unit: '°', hint: 'Eine gerade Linie ist ein Winkel von 180°.', why: '180° − 50° = 130°. Solche Winkel heißen Nebenwinkel.' },
      { type: 'number', q: 'Im Dreieck ergeben alle drei Winkel zusammen 180°. Wie groß ist der dritte?', answer: 50, unit: '°', hint: 'Rechne die beiden bekannten Winkel zusammen.', why: '180° − 60° − 70° = 50°.' },
      { type: 'angle', q: 'Ein Dreieck hat die Winkel 90° und 35°. Stelle den dritten Winkel genau ein.', read: true, lo: 55, hi: 55, solution: 55, hint: 'Alle drei zusammen ergeben 180°.', why: '180° − 90° − 35° = 55°.' },
      { type: 'choice', q: 'Kann ein Dreieck zwei stumpfe Winkel haben? Verschiebe die Spitze und probiere es.', options: ['Ja, wenn es groß genug ist', 'Nein, das ist unmöglich', 'Ja, aber nur ganz schmale Dreiecke'], answer: 1, hint: 'Wie viel ergeben zwei stumpfe Winkel mindestens?', why: 'Zwei stumpfe Winkel sind zusammen schon mehr als 180°. Für den dritten bliebe nichts übrig.' }
    ] }
  ] },
  { id: 'teiler', level: 1, color: 'yellow', title: 'Teiler und Primzahlen', about: 'Muster in den Zahlen finden', lessons: [
    { title: 'Was passt genau?', tasks: [
      { type: 'rect', q: 'Lege 18 Kästchen zu einem Rechteck.', goal: { area: 18 }, solution: [6, 3], hint: 'Durch welche Zahlen lässt sich 18 ohne Rest teilen?', why: 'Die Seitenlängen sind Teiler von 18, zum Beispiel 6 und 3 oder 9 und 2.' },
      { type: 'pick', q: 'Tippe alle Teiler von 12 an.', n: 12, answer: [1, 2, 3, 4, 6, 12], hint: 'Teiler kommen in Paaren: 1 · 12, 2 · …', why: 'Die Paare sind 1 · 12, 2 · 6 und 3 · 4.' },
      { type: 'pick', q: 'Welche Zahlen teilen 12 und auch 18? Tippe alle an.', n: 18, answer: [1, 2, 3, 6], hint: 'Nimm die Teiler von 12 und prüfe jeden bei der 18.', why: '1, 2, 3 und 6 sind gemeinsame Teiler. Der größte davon ist 6.' },
      { type: 'number', q: 'Zwei Bretter: 16 cm und 24 cm. Du sägst beide in gleich lange Stücke, ohne Rest. Wie lang kann ein Stück höchstens sein?', answer: 8, unit: 'cm', hint: 'Verändere die Stücklänge und achte auf den Rest.', why: '8 ist der größte gemeinsame Teiler (ggT): 16 = 2 · 8 und 24 = 3 · 8.' }
    ] },
    { title: 'Vielfache treffen sich', tasks: [
      { type: 'pick', q: 'Tippe alle Vielfachen von 4 an.', n: 24, answer: [4, 8, 12, 16, 20, 24], hint: 'Das ist die Viererreihe.', why: 'Vielfache von 4 sind die Zahlen der Viererreihe: 4, 8, 12, 16, 20, 24.' },
      { type: 'pick', q: 'Welche Zahlen sind Vielfache von 4 und auch von 6?', n: 24, answer: [12, 24], hint: 'Gehe die Sechserreihe durch und teile jede Zahl durch 4.', why: '12 und 24 stehen in beiden Reihen. Das kleinste gemeinsame Vielfache (kgV) ist 12.' },
      { type: 'number', q: 'Lampe A blinkt alle 6 s, Lampe B alle 8 s. Gerade blinken beide. Nach wie vielen Sekunden blinken sie wieder zusammen?', answer: 24, unit: 's', hint: 'Lass die Zeit laufen und beobachte beide Reihen.', why: '24 ist das kleinste gemeinsame Vielfache von 6 und 8.' },
      { type: 'choice', q: 'Welche Zahl ist durch 3 teilbar? Trick: Rechne die Ziffern zusammen.', options: ['124', '135', '142'], answer: 1, hint: 'Eine Zahl ist durch 3 teilbar, wenn ihre Quersumme durch 3 teilbar ist.', why: '1 + 3 + 5 = 9, und 9 ist durch 3 teilbar. Bei 124 und 142 ist die Quersumme 7.' }
    ] },
    { title: 'Primzahlen', tasks: [
      { type: 'choice', q: 'Welche Zahl lässt sich nicht zu einem Rechteck mit mehreren Reihen legen?', options: ['9', '11', '15'], answer: 1, hint: 'Verändere die Punkte pro Reihe. Grün heißt: Es geht ohne Lücke auf.', why: '11 hat nur die Teiler 1 und 11. Solche Zahlen heißen Primzahlen.' },
      { type: 'pick', q: 'Tippe alle Primzahlen an.', n: 20, answer: [2, 3, 5, 7, 11, 13, 17, 19], hint: 'Streiche in Gedanken die Zweier-, Dreier- und Fünferreihe, aber nicht 2, 3 und 5 selbst. Die 1 zählt nicht.', why: 'Primzahlen haben genau zwei Teiler: 1 und sich selbst. Die 1 hat nur einen.' },
      { type: 'number', q: 'Es gibt nur eine einzige gerade Primzahl. Welche?', answer: 2, hint: 'Jede gerade Zahl ist durch 2 teilbar. Für welche ist das kein Problem?', why: 'Alle größeren geraden Zahlen haben die 2 als zusätzlichen Teiler.' },
      { type: 'choice', q: 'Zerlege 36 ganz in Primzahlen. Was kommt heraus?', options: ['4 · 9', '2 · 18', '2 · 2 · 3 · 3'], answer: 2, hint: 'Sind 4 und 9 schon Primzahlen, oder geht es noch weiter?', why: '36 = 4 · 9, dann 4 = 2 · 2 und 9 = 3 · 3. Weiter geht es nicht.' }
    ] }
  ] },
  { id: 'daten', level: 1, color: 'green', title: 'Daten und Mittelwert', about: 'Diagramme lesen, gerecht verteilen', lessons: [
    { title: 'Diagramme lesen', tasks: [
      { type: 'number', q: 'So kommt eine Klasse zur Schule. Wie viele Kinder mehr nehmen das Rad als das Auto?', answer: 5, unit: 'Kinder', hint: 'Lies beide Säulen ab und vergleiche sie.', why: '9 − 4 = 5.' },
      { type: 'stacks', q: 'So viele Bücher wurden ausgeliehen: Montag 3, Dienstag 5, Mittwoch 2, Donnerstag 6. Baue das Diagramm.', labels: ['Mo', 'Di', 'Mi', 'Do'], start: [0, 0, 0, 0], goal: { exact: [3, 5, 2, 6] }, solution: [3, 5, 2, 6], hint: 'Ein Klotz steht für ein Buch.', why: 'Die Höhe der Säule zeigt die Anzahl. So siehst du sofort, welcher Tag vorne liegt.' },
      { type: 'number', q: 'Wie viele Kinder sind insgesamt in der Klasse?', answer: 26, unit: 'Kinder', hint: 'Jedes Kind steckt in genau einer Säule.', why: '6 + 9 + 7 + 4 = 26.' },
      { type: 'choice', q: 'Säule B sieht dreimal so hoch aus wie Säule A. Ist B wirklich dreimal so viel?', options: ['Ja, das sieht man doch', 'Nein, A und B sind fast gleich', 'Nein, A ist sogar mehr'], answer: 1, hint: 'Bei welcher Zahl beginnt die Achse?', why: 'Die Achse beginnt erst bei 90. In Wahrheit sind es 92 und 96. Schau bei Diagrammen immer auf die Achse.' }
    ] },
    { title: 'Gerecht verteilen', tasks: [
      { type: 'stacks', q: 'Verteile die Klötze so, dass alle Stapel gleich hoch sind.', labels: ['Ida', 'Tom', 'Elif'], start: [2, 7, 3], goal: { level: true }, solution: [4, 4, 4], hint: 'Nimm oben vom höchsten Stapel etwas weg und lege es auf einen niedrigen.', why: 'Alle haben 4. Diese gerechte Verteilung nennt man Mittelwert oder Durchschnitt.' },
      { type: 'stacks', q: 'Jetzt sind es vier Stapel. Gleiche sie aus.', labels: ['A', 'B', 'C', 'D'], start: [1, 6, 4, 5], goal: { level: true }, solution: [4, 4, 4, 4], hint: 'Es sind 16 Klötze für 4 Stapel.', why: '(1 + 6 + 4 + 5) : 4 = 16 : 4 = 4.' },
      { type: 'number', q: 'Berechne den Mittelwert von 3, 8 und 7.', answer: 6, hint: 'Alles zusammenrechnen und dann durch die Anzahl der Zahlen teilen.', why: '3 + 8 + 7 = 18, und 18 : 3 = 6.' },
      { type: 'stacks', q: 'Baue vier Säulen mit dem Mittelwert 5. Sie dürfen nicht alle gleich hoch sein.', labels: ['A', 'B', 'C', 'D'], start: [2, 2, 2, 2], goal: { mean: 5, mixed: true }, solution: [3, 7, 4, 6], hint: 'Wie viele Klötze brauchst du insgesamt, damit jede Säule im Schnitt 5 hat?', why: 'Du brauchst zusammen 4 · 5 = 20 Klötze. Wie sie verteilt sind, ist egal.' }
    ] },
    { title: 'Häufigster Wert und Spannweite', tasks: [
      { type: 'number', q: 'Die Spannweite ist der Abstand zwischen dem größten und dem kleinsten Wert. Wie groß ist sie hier?', answer: 7, hint: 'Sortiere die Säulen und schau auf die erste und die letzte.', why: '9 − 2 = 7. Eine große Spannweite heißt: Die Werte liegen weit auseinander.' },
      { type: 'choice', q: 'Taschengeld von fünf Kindern: 10, 10, 12, 13 und 100 €. Welcher Wert ist typisch?', options: ['Der häufigste Wert (10 €)', 'Der Mittelwert (29 €)', 'Der größte Wert (100 €)'], answer: 0, hint: 'Wie viele Kinder bekommen ungefähr 29 €?', why: 'Der eine große Wert zieht den Mittelwert nach oben. Der häufigste Wert heißt Modalwert und bleibt davon unberührt.' },
      { type: 'stacks', q: 'Knobelei: Baue vier Säulen mit dem Mittelwert 4 und der Spannweite 6.', labels: ['A', 'B', 'C', 'D'], start: [4, 4, 4, 4], goal: { mean: 4, range: 6 }, solution: [1, 7, 4, 4], hint: 'Mach eine Säule höher und eine andere um genauso viele Klötze niedriger.', why: 'Zum Beispiel 1, 7, 4, 4: zusammen 16 Klötze, und 7 − 1 = 6.' },
      { type: 'number', q: 'Du hast 3, 5 und 6 Punkte. Der Mittelwert soll 5 werden. Wie viele Punkte brauchst du im vierten Test?', answer: 6, unit: 'Punkte', hint: 'Wie viele Punkte brauchst du in vier Tests zusammen?', why: 'Nötig sind 4 · 5 = 20 Punkte. Du hast 14, also fehlen 6.' }
    ] }
  ] },
  { id: 'gleichungen', level: 2, color: 'blue', title: 'Gleichungen im Gleichgewicht', about: 'x finden mit der Waage', lessons: [
    { title: 'Die Waage', tasks: [
      { type: 'balance', q: 'In jeder x-Kiste steckt dieselbe Zahl. Nimm auf beiden Seiten gleich viel weg, bis x allein steht.', s: [1, 3, 0, 7], hint: 'Neben dem x liegen noch 3 Gewichte.', why: 'x + 3 = 7. Auf beiden Seiten 3 weg, dann bleibt x = 4.' },
      { type: 'balance', q: 'Zwei Kisten wiegen zusammen 8. Wie schwer ist eine?', s: [2, 0, 0, 8], hint: 'Teile beide Seiten.', why: '2x = 8. Beide Seiten durch 2 geteilt ergibt x = 4.' },
      { type: 'balance', q: 'Bring x allein auf eine Seite. Du brauchst zwei verschiedene Schritte.', s: [2, 1, 0, 7], hint: 'Räume zuerst das einzelne Gewicht weg.', why: '2x + 1 = 7, dann 2x = 6, dann x = 3.' },
      { type: 'choice', q: 'Welcher Schritt hält eine Gleichung im Gleichgewicht?', options: ['Links 2 abziehen, rechts 2 addieren', 'Nur links durch 2 teilen', 'Auf beiden Seiten 5 abziehen'], answer: 2, hint: 'Was passiert mit der Waage bei jedem Schritt?', why: 'Die Waage bleibt gerade, wenn auf beiden Seiten dasselbe passiert.' }
    ] },
    { title: 'x auf beiden Seiten', tasks: [
      { type: 'balance', q: 'Bring x allein auf eine Seite. Auch Kisten darfst du auf beiden Seiten wegnehmen.', s: [3, 1, 1, 7], hint: 'Nimm zuerst auf beiden Seiten eine x-Kiste weg.', why: '3x + 1 = x + 7, dann 2x + 1 = 7, dann 2x = 6, also x = 3.' },
      { type: 'balance', q: 'Bring x allein auf eine Seite. Diesmal bleibt es rechts stehen.', s: [2, 4, 3, 1], hint: 'Links sind weniger Kisten. Nimm so viele weg, bis links keine mehr steht.', why: '2x + 4 = 3x + 1, dann 4 = x + 1, also x = 3.' },
      { type: 'number', q: 'Löse ohne Waage: 5x + 2 = 3x + 10. Wie groß ist x?', answer: 4, unit: '= x', hint: 'Ziehe zuerst 3x auf beiden Seiten ab.', why: '2x + 2 = 10, dann 2x = 8, also x = 4. Probe: 22 = 22.' },
      { type: 'balance', q: 'Finde x mit möglichst wenigen Schritten.', s: [4, 2, 1, 11], hint: 'Am Ende bleiben drei Kisten übrig.', why: '4x + 2 = x + 11, dann 3x = 9, also x = 3.' }
    ] },
    { title: 'Vom Text zur Gleichung', tasks: [
      { type: 'choice', q: '„Das Dreifache einer Zahl, vermehrt um 4, ergibt 19.“ Welche Gleichung passt?', options: ['3x + 4 = 19', '3 · (x + 4) = 19', 'x + 3 + 4 = 19'], answer: 0, hint: 'Übersetze Stück für Stück. Das Dreifache von x ist 3x.', why: 'Zuerst wird verdreifacht, erst danach kommt 4 dazu.' },
      { type: 'number', q: 'Welche Zahl ist es? Löse 3x + 4 = 19.', answer: 5, unit: '= x', hint: 'Zuerst 4 abziehen, dann teilen.', why: '3x = 15, also x = 5.' },
      { type: 'number', q: 'Mia ist 4 Jahre älter als Ben. Zusammen sind sie 28 Jahre alt. Wie alt ist Ben?', answer: 12, unit: 'Jahre', hint: 'Nenne Bens Alter x. Dann ist Mia x + 4 Jahre alt.', why: 'x + (x + 4) = 28, also 2x = 24 und x = 12. Mia ist 16.' },
      { type: 'balance', q: '2 Hefte und ein Stift für 3 € kosten zusammen 11 €. Was kostet ein Heft?', s: [2, 3, 0, 11], hint: 'x ist der Preis für ein Heft. Nimm zuerst den Stift weg.', why: '2x + 3 = 11, dann 2x = 8. Ein Heft kostet 4 €.' }
    ] }
  ] },
  { id: 'logik', level: 2, color: 'pink', title: 'Logik und Schaltungen', about: 'UND, ODER, NICHT und Rätsel', lessons: [
    { title: 'UND, ODER, NICHT', tasks: [
      { type: 'gates', q: 'Bring die Lampe zum Leuchten.', expr: ['and', 'A', 'B'], goal: true, hint: 'UND lässt Strom nur durch, wenn beide Eingänge an sind.', why: 'Ein UND-Gatter braucht A und B gleichzeitig.' },
      { type: 'gates', q: 'Hier dreht NICHT ein Signal um. Bring die Lampe zum Leuchten.', expr: ['and', 'A', ['not', 'B']], goal: true, hint: 'Hinter NICHT kommt nur dann Strom an, wenn davor keiner ist.', why: 'A muss an sein und B aus. NICHT macht aus dem ausgeschalteten B ein Signal.' },
      { type: 'choice', q: 'Bei einem ODER-Gatter sind beide Eingänge an. Was macht die Lampe?', options: ['Sie bleibt aus, weil nur einer an sein darf', 'Sie leuchtet', 'Sie flackert'], answer: 1, hint: 'ODER bedeutet in der Technik: mindestens einer.', why: 'Für ODER genügt ein Eingang. Zwei sind auch erlaubt.' },
      { type: 'gates', q: 'Schalte die Lampe aus.', expr: ['or', 'A', 'B'], goal: false, init: { A: true, B: true }, hint: 'Solange ein Eingang an ist, leuchtet die Lampe.', why: 'ODER ist nur dann aus, wenn alle Eingänge aus sind.' }
    ] },
    { title: 'Erst denken, dann schalten', tasks: [
      { type: 'gates', q: 'Jetzt siehst du die Lampe erst nach dem Prüfen. Bring sie zum Leuchten.', blind: true, expr: ['and', ['or', 'A', 'B'], ['not', 'A']], goal: true, hint: 'Gehe von der Lampe aus rückwärts. Was muss am NICHT ankommen?', why: 'Wegen NICHT muss A aus sein. Dann braucht ODER das Signal von B.' },
      { type: 'gates', q: 'Bring die Lampe zum Leuchten.', blind: true, expr: ['and', 'A', ['not', ['and', 'A', 'B']]], goal: true, hint: 'A muss an sein. Was darf am unteren UND nicht passieren?', why: 'A ist an. Damit das untere UND aus bleibt, muss B aus sein.' },
      { type: 'gates', q: 'Schalter A soll an sein und die Lampe trotzdem aus.', blind: true, expr: ['or', ['and', 'A', 'B'], 'C'], goal: false, need: { A: true }, init: { C: true }, hint: 'Beide Wege zum ODER müssen stromlos sein.', why: 'C muss aus sein, und wegen A muss auch B aus sein.' },
      { type: 'number', q: 'Eine Schaltung hat 3 Schalter. Wie viele verschiedene Stellungen gibt es insgesamt?', answer: 8, hint: 'Ein Schalter hat 2 Stellungen. Mit jedem weiteren verdoppelt sich die Zahl.', why: '2 · 2 · 2 = 8.' }
    ] },
    { title: 'Wer sagt die Wahrheit?', tasks: [
      { type: 'choice', q: 'Ada und Ben sagen jeweils entweder immer die Wahrheit oder lügen immer. Ben sagt: „Wir lügen beide.“ Was stimmt?', options: ['Beide lügen', 'Ada sagt die Wahrheit, Ben lügt', 'Ada lügt, Ben sagt die Wahrheit'], answer: 1, hint: 'Kann jemand, der immer die Wahrheit sagt, so etwas sagen?', why: 'Ben kann nicht ehrlich sein, sonst würde er ja lügen. Also ist sein Satz falsch: Nicht beide lügen, Ada ist ehrlich.' },
      { type: 'choice', q: '„Wenn es regnet, ist die Straße nass.“ Das gilt immer. Heute ist die Straße trocken. Was folgt daraus?', options: ['Es regnet nicht', 'Es hat gestern geregnet', 'Man kann nichts sagen'], answer: 0, hint: 'Nimm an, es würde regnen. Was wäre dann mit der Straße?', why: 'Bei Regen wäre die Straße nass. Sie ist trocken, also regnet es nicht.' },
      { type: 'choice', q: '„Alle in der Klasse haben die Hausaufgaben gemacht.“ Der Satz ist falsch. Was weißt du sicher?', options: ['Niemand hat sie gemacht', 'Genau eine Person hat sie nicht gemacht', 'Mindestens eine Person hat sie nicht gemacht'], answer: 2, hint: 'Wie viele Ausnahmen reichen, damit „alle“ falsch ist?', why: 'Eine einzige Ausnahme genügt. Es können aber auch mehr sein.' },
      { type: 'gates', q: 'Beide Schalter sind an, die Lampe ist aus. Finde eine Stellung, bei der sie leuchtet.', blind: true, expr: ['or', ['and', 'A', ['not', 'B']], ['and', ['not', 'A'], 'B']], goal: true, init: { A: true, B: true }, hint: 'Betrachte nur den oberen Weg: Was braucht er von A und von B?', why: 'Die Lampe leuchtet, wenn genau ein Schalter an ist. So funktioniert auch das Licht im Treppenhaus mit zwei Schaltern.' }
    ] }
  ] },
  { id: 'negativ', level: 2, color: 'blue', title: 'Unter null', about: 'Negative Zahlen verstehen', lessons: [
    { title: 'Kälter als null', tasks: [
      { type: 'line', q: 'Schiebe den Punkt auf −3.', min: -5, max: 5, steps: 10, start: 5, answer: 2, hint: 'Negative Zahlen liegen links von der 0.', why: '−3 liegt drei Schritte links von der 0.' },
      { type: 'choice', q: 'In Oslo sind es −7 °C, in Berlin −2 °C. Wo ist es kälter?', options: ['Berlin', 'Oslo', 'Gleich kalt'], answer: 1, hint: 'Welche Zahl liegt weiter links?', why: '−7 liegt weiter links als −2, ist also kleiner: −7 < −2.' },
      { type: 'line', q: 'Morgens sind es −4 °C. Bis mittags wird es 6 Grad wärmer. Schiebe den Punkt auf die Mittagstemperatur.', min: -5, max: 5, steps: 10, start: 1, answer: 7, hint: 'Wärmer heißt nach rechts. Nach 4 Schritten bist du bei 0.', why: '−4 + 6 = 2. Vier Schritte bis zur 0 und noch zwei weiter.' },
      { type: 'number', sign: true, q: 'Nachts sind es −3 °C, am Tag 5 °C. Wie viele Grad liegen dazwischen?', answer: 8, unit: 'Grad', hint: 'Zähle die Schritte bis zur 0 und dann weiter.', why: 'Drei Schritte bis zur 0, dann noch fünf: 3 + 5 = 8.' }
    ] },
    { title: 'Vor und zurück rechnen', tasks: [
      { type: 'line', q: 'Der Punkt steht auf 2. Zeige das Ergebnis von 2 − 5.', min: -5, max: 5, steps: 10, start: 7, answer: 2, hint: 'Minus 5 heißt: fünf Schritte nach links.', why: 'Zwei Schritte bis zur 0, noch drei weiter: 2 − 5 = −3.' },
      { type: 'line', q: 'Der Punkt steht auf −4. Zeige das Ergebnis von −4 + 3.', min: -5, max: 5, steps: 10, start: 1, answer: 4, hint: 'Plus 3 heißt: drei Schritte nach rechts.', why: 'Von −4 drei Schritte nach rechts landest du bei −1.' },
      { type: 'number', sign: true, q: 'Wie viel ist −2 − 4?', answer: -6, hint: 'Starte bei −2. In welche Richtung geht es?', why: 'Von −2 gehst du vier Schritte weiter nach links: −6.' },
      { type: 'number', sign: true, q: 'Wie viel ist 3 − 10?', answer: -7, hint: 'Gehe zuerst bis zur 0. Wie viele Schritte bleiben übrig?', why: 'Drei Schritte bis zur 0, dann noch sieben: 3 − 10 = −7.' }
    ] },
    { title: 'Minus im Alltag', tasks: [
      { type: 'number', sign: true, q: 'Auf einem Konto sind 20 €. Es werden 35 € abgebucht. Wie ist der neue Kontostand?', answer: -15, unit: '€', hint: 'Nach 20 € ist das Konto auf 0. Wie viel fehlt noch?', why: '20 − 35 = −15. Das Konto ist mit 15 € im Minus.' },
      { type: 'line', q: 'Ein Aufzug startet im 3. Stock und fährt 5 Stockwerke nach unten. Wo hält er?', min: -5, max: 5, steps: 10, start: 8, answer: 3, hint: 'Das Erdgeschoss ist die 0. Darunter kommen die Kellergeschosse.', why: '3 − 5 = −2. Der Aufzug hält im zweiten Untergeschoss.' },
      { type: 'choice', q: 'Welche Reihe ist von klein nach groß geordnet?', options: ['−1, −6, 0, 4', '−6, −1, 0, 4', '0, −1, 4, −6'], answer: 1, hint: 'Lies auf dem Zahlenstrahl von links nach rechts.', why: '−6 liegt am weitesten links und ist damit die kleinste Zahl.' },
      { type: 'choice', q: 'Welche Zahl ist genauso weit von 0 entfernt wie −5?', options: ['5', '0', '−4'], answer: 0, hint: 'Spiegle die −5 an der 0.', why: '5 und −5 sind beide fünf Schritte von 0 entfernt. Sie heißen Gegenzahlen.' }
    ] }
  ] },
  { id: 'zufall', level: 2, color: 'yellow', title: 'Zufall und Chancen', about: 'Glücksräder, Würfel, faire Spiele', lessons: [
    { title: 'Wie wahrscheinlich?', tasks: [
      { type: 'wheel', q: 'Färbe das Glücksrad so, dass Blau mit der Wahrscheinlichkeit {1/2} kommt.', n: 8, colors: ['gelb', 'blau'], goal: { blau: 4 }, hint: 'Blau und Gelb brauchen gleich viele Felder.', why: '4 von 8 gleich großen Feldern sind die Hälfte. Wo die Felder liegen, ist egal.' },
      { type: 'wheel', q: 'Jetzt soll Blau die Wahrscheinlichkeit {1/4} haben.', n: 8, colors: ['gelb', 'blau'], goal: { blau: 2 }, hint: 'Wie viel ist ein Viertel von 8?', why: '2 von 8 Feldern: {2/8} = {1/4}.' },
      { type: 'choice', q: 'Wie wahrscheinlich ist es, mit einem normalen Würfel eine Sechs zu würfeln?', options: ['{1/2}', '{6/6}', '{1/6}'], answer: 2, hint: 'Wie viele Seiten hat der Würfel und wie viele davon zeigen eine Sechs?', why: 'Eine von sechs gleich wahrscheinlichen Seiten passt.' },
      { type: 'wheel', q: 'Drei Farben, alle gleich wahrscheinlich. Färbe das Rad.', n: 6, colors: ['gelb', 'blau', 'pink'], goal: { gelb: 2, blau: 2, pink: 2 }, hint: 'Verteile 6 Felder gerecht auf 3 Farben.', why: 'Jede Farbe bekommt 2 von 6 Feldern, also {1/3}.' }
    ] },
    { title: 'Faire Spiele', tasks: [
      { type: 'choice', q: 'Ein Rad hat 3 blaue und 5 gelbe gleich große Felder. Du gewinnst bei Blau, dein Freund bei Gelb. Ist das fair?', options: ['Ja, jeder hat eine Farbe', 'Nein, dein Freund ist im Vorteil', 'Nein, du bist im Vorteil'], answer: 1, hint: 'Vergleiche die Zahl der Felder.', why: 'Deine Chance ist {3/8}, die deines Freundes {5/8}.' },
      { type: 'wheel', q: 'Blau soll doppelt so wahrscheinlich sein wie Gelb.', n: 9, colors: ['gelb', 'blau'], goal: { blau: 6, gelb: 3 }, hint: 'Auf jedes gelbe Feld kommen zwei blaue.', why: '6 blaue und 3 gelbe Felder: {6/9} ist doppelt so viel wie {3/9}.' },
      { type: 'choice', q: 'Eine faire Münze zeigt fünfmal hintereinander Kopf. Wie wahrscheinlich ist Kopf beim nächsten Wurf?', options: ['{1/2}', 'Kleiner als {1/2}, jetzt ist Zahl dran', 'Größer als {1/2}, Kopf hat gerade Glück'], answer: 0, hint: 'Kann sich die Münze an frühere Würfe erinnern?', why: 'Die Münze hat kein Gedächtnis. Jeder Wurf beginnt von vorn.' },
      { type: 'number', q: 'In einem Beutel sind 3 rote und 7 blaue Kugeln. Wie viel Prozent beträgt die Chance auf Rot?', answer: 30, unit: '%', hint: 'Wie viele Kugeln sind es insgesamt? Prozent heißt „von hundert“.', why: '{3/10} = {30/100} = 30 %.' }
    ] },
    { title: 'Zwei Würfel, eine Summe', tasks: [
      { type: 'choice', sim: true, q: 'Wirf zwei Würfel ganz oft und beobachte. Welche Summe kommt auf lange Sicht am häufigsten?', options: ['2', '7', '12', 'Alle gleich oft'], answer: 1, hint: 'Wirf mindestens tausendmal, dann wird das Muster deutlich.', why: 'Für die 7 gibt es die meisten Möglichkeiten: 1+6, 2+5, 3+4 und umgekehrt.' },
      { type: 'number', q: 'Ein Würfel ist rot, einer blau. Wie viele verschiedene Ergebnisse gibt es?', answer: 36, hint: 'Zu jeder roten Zahl passen 6 blaue Zahlen.', why: '6 · 6 = 36 Ergebnisse, alle gleich wahrscheinlich.' },
      { type: 'number', q: 'Du wirfst einen roten und einen blauen Würfel. Wie viele der 36 Ergebnisse haben die Summe 7?', answer: 6, hint: 'Schreibe für jede rote Zahl die passende blaue auf. Rot 1 + Blau 6 und Rot 6 + Blau 1 zählen beide.', why: 'Zu jeder roten Zahl gibt es genau eine passende blaue, also 6 Ergebnisse.' },
      { type: 'wheel', q: 'Färbe das Rad so, dass Blau genauso wahrscheinlich ist wie die Summe 7.', n: 12, colors: ['gelb', 'blau'], goal: { blau: 2 }, hint: 'Die Summe 7 kommt in 6 von 36 Fällen. Kürze den Bruch.', why: '{6/36} = {1/6} = {2/12}. Also müssen 2 von 12 Feldern blau sein.' }
    ] }
  ] }
];
