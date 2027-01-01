# Stand 01.01.2027, 20:10: Die Funde unten sind abgearbeitet
Der User hat das Beheben freigegeben. Geändert wurden 72 Aufgabengruppen (von 2.082), sonst nichts; Vergleich Feld für Feld gegen den Stand davor.

## Behoben
- Klasse 10: sinus.modell („1 Sekunde“), sinus.werte (Frage verrät die Antwort nicht mehr), sinus.grad (Tipp für Winkel über 180°), grenzen.schachtel („In Zehntelschritten …“), sinus.periode (Bild endet kurz hinter 2π), grenzen.folge (Tipp).
- Klasse 9: parabel.form (Tipp), quadgl.formel (kein p = 0 mehr), vierfeld.umdrehen (Tipp wiederholt die Erklärung nicht mehr), Einheit am Ende von 21 Geometrie-Erklärungen.
- Klasse 7/8: baum.pfad, baum.mindestens, baum.summe sagen in der Frage „egal was … macht“.
- Klasse 7: prozent.schaetzen (67 % statt 66 %), prozent.rabatt (Zwischenschritt 25 % bei 25 % Rabatt), proportional.tabelle („1 Stunde“).
- Klasse 6: bruchrechnen.umkehr rechnet mit dem kleinsten Nenner; dezimal.mal (Satz über die Ziffern).
- Klasse 5/6: brueche.gemischt kürzt die gemischte Zahl, brueche.vergleich (Tipp passt zur Erklärung), umfrage.strich („Bündel“ nur, wenn es eins gibt).
- Lektionen: koerper L2 A3 (Gitter 5 × 3, keine Viererreihe mehr möglich), teiler L3 A1, winkel L4 A2, dezimal L1 A3 (Fragen genauer), vielecke L3 A2 und vier nur benennende Erklärungen (roboter L2 A1, linear L3 A1, terme L1 A1, zufall L4 A1) ausgeschrieben.
- Vorlesen: Nenner bis 999 mit Namen, Lücken („wie viele Zwölftel“; „?“ und „▢“ als Zahlenlücke heißen „wie viel“, mit der Session für Klasse 1–4 abgestimmt), Pi-Brüche, Einheiten nach Bruch und ohne Zahl, „bei einem Viertel“. Test in tests/erklaerung.test.js.

## Bewusst nicht geändert
- Einheit „-mal“ am Antwortfeld (11 Stellen, einheitlich; liest sich als „70-mal“).
- lgs.schnitt Stufe 1 mit waagerechter Gerade (fachlich richtig, Erklärung passt).
- Toter Code: prozent.monat (m === 1), daten.fehlwert (halb).
- pythagoras.abstand ohne Einheit (Koordinaten haben keine).
- Vorlesen „0,5^{20 : 8}“ („0,5 hoch 20 geteilt durch 8“) bleibt beim Hören mehrdeutig; der Satz davor erklärt es.
- rechnen.plusminus: fünfstelliges Minus über eine Null hat in 200 Zeichen nur Platz für „Aus 0 wird 10 − 1“.
- Vier aufgenommene Clips (baum.pfad, baum.summe, baum.mindestens, baum.prognose) sprechen „neun durch fünfundzwanzig“; neu aufgenommen hieße es „neun Fünfundzwanzigstel“. Nicht neu aufgenommen (keine Credits freigegeben).
- Aufgenommener Clip plus20.ergaenzen (Klasse 1) spricht „fünf plus Kästchen gleich acht“; die Gerätestimme sagt jetzt „wie viel“. Gehört der Session für Klasse 1–4.
- Einheiten- und Zeichenlücken direkt hinter einer Zahl („Die Tür ist 2 ▢ hoch“, „2 ▢ 6“) heißen weiter „Kästchen“. Texte der Session für Klasse 1–4.
- Beschriftungen der Sinuskurven („π“, „3π/2“) liegen auf der x-Achse und werden dort von der Kurve gekreuzt. Lesbar, aber nicht schön; war schon vorher so.
- Clips: Antwortknöpfe der Mitmach-Frage werden nicht vorgelesen. Entscheidung des Users.

---
# Ursprüngliche Liste (zur Nachvollziehbarkeit)
## Funde der Autoren außerhalb der Erklärtexte
Nicht geändert, weil der Auftrag nur die Erklärungen (`why`) umfasste. Alle noch unbestätigt.

- sinus.modell gen[1]: Einheit immer Mehrzahl, auch bei Antwort 1 („1 Sekunden“).
- sinus.werte gen[0] Stufe 2: Bei w = 30 (Sinus) bzw. w = 60 (Kosinus) verrät die Frage die Antwort („Wie groß ist cos 60°? Denk an cos 60° = 0,5.“).
- sinus.grad gen[0]: Tipp „Welcher Teil davon ist dein Winkel?“ passt nicht zu Winkeln über 180°.
- grenzen.schachtel gen[0] Stufe 2: gefragt ist die „größte Zahl mit einer Nachkommastelle“, die Antwort kann eine glatte Zahl sein (√26 → 5).
- baum.prognose gen[0] Stufe 1: Einheit `'-mal'`, angezeigt womöglich als „70 -mal“.
- prozent.schaetzen gen[1]: Antwortoption für zwei Drittel heißt „66 %“, gerundet wären es 67 %.
- prozent.rabatt gen[0] Stufe 3, p = 25: Die Zwischenschritte fragen nach 10 %, das ist im Kopf schwer; die Erklärung geht über 25 %.
- prozent.monat gen[1]: Zweig für m === 1 ist unerreichbar.
- bruchrechnen.umkehr gen[0] Stufe 2/3: Zwischenschritte nehmen einen unnötig großen Hauptnenner (Vierundzwanzigstel statt Sechstel).
- Vorlesen: `kl(−3)` wird zu „( minus 3)“ mit Leerzeichen; „2^{½}“ bleibt „2 hoch ½“.

# Von den Autoren selbst als unsicher markiert (für die Gegenleser)
Stehen in den Aufträgen an die Gegenleser; die wichtigsten: Würfelnetze (Lageangaben nicht am Bild geprüft: koerper Lektion 2, koerper.netz, symmetrie.spiegeln, symmetrie.achsen), koerper2 Lektion 2 Aufgabe 1 (Pyramide ein Drittel des Quaders), quadgl.formel (Mitte −p : 2 nur behauptet), trigo.seite (Faustregel oben/unten im Bruch), bruchrechnen.geteilt (Kehrwert), dreiecke.linien (Schwerpunkt), baum.prognose gen[1].

# Vom Opus-Gegenleser der Lektionen gemeldet, außerhalb der Erklärtexte (01.01.2027, von mir plausibel geprüft, nicht geändert)
- koerper Lektion 2 Aufgabe 3 (Netz „ganz ohne Viererreihe“): Die Prüfung nimmt auch (1,2)+(1,3) an, und das ergibt eine senkrechte Viererreihe. Frage oder Prüfung anpassen.
- teiler Lektion 3 Aufgabe 1: „Rechteck mit mehreren Reihen“ ist streng genommen auch bei 11 möglich (11 Reihen mit je 1 Punkt). Besser: „mit mehreren Reihen und mehreren Punkten pro Reihe“.

# Von den Fable-Gegenlesern gemeldet, außerhalb der Erklärtexte (01.01.2027, nicht geändert)
- Vorlesen: Einheiten nach Brüchen oder allein bleiben Abkürzungen („{3/4} m“ → „3 Viertel m“, „in l“, „in ml“, „a“, „ha“, „Die Einheit mm ist kleiner“).
- Vorlesen: Nenner ohne eigenen Namen (11, 14, 15, 24, 25, 30, 40 …) werden „3 durch 24“ gesprochen, im selben Satz wie „4 Sechstel“.
- Vorlesen: „1 : 500“ wird nur direkt nach „Maßstab“/„Verhältnis“ zu „1 zu 500“; in Fragen und Fallen-Sätzen nicht geprüft. „bei {1/4} aller Versuche“ → „bei ein Viertel“ (richtig: „einem“). „8 · ? = 16“ → „8 mal? gleich 16“.
- brueche.gemischt gen[2]: gemischte Zahl wird nicht gekürzt („{6/4} = 1{2/4}“).
- brueche.vergleich gen[2] Stufe 2/3: Tipp vergleicht mit {1/2}, Erklärung macht die Stücke gleich groß (zwei Wege).
- umfrage.strich gen[1]: „Zähle jede Reihe in Fünfern“ auch bei Reihen mit weniger als 5 Strichen.
- daten.fehlwert gen[0]: Zweig `halb` unerreichbar (toter Code).
- dezimal.mal gen[1]: „Alle Antworten haben dieselben Ziffern“ ungenau, wenn eine Option eine führende „0,“ bekommt.
- baum.pfad gen[1] (Bus/Bahn), baum.mindestens gen[1] (Wecker), baum.summe gen[1] (Ampeln): Frage setzt Unabhängigkeit voraus, sagt es aber nicht.
- parabel.form gen[0] Stufe 3, Tipp: „Teile die Höhe durch das Quadrat der Schritte“ meint den Abstand zum Scheitel.
Behoben am 01.01.2027 in js/vorlesen.js: „ : “ hinter Wort/Einheit/Grad, „π:“, „√((…)…)“, gemischte Zahl mit Leerzeichen („2 {2/3}“ → „2 und 2 Drittel“).
- winkel Lektion 4 Aufgabe 2: Frage spricht von „dem gelben Winkel an g“, im Bild sind es zwei (gleich große).
- dezimal Lektion 1 Aufgabe 3: Frage „Welche Zahl ist größer?“ nennt die Zahlen nicht; beim Vorlesen der Frage allein fehlen sie.
- baum.prognose gen[0] Stufe 1: Einheit „-mal“ am Antwortfeld wirkt schief.
- proportional.tabelle gen[1] Stufe 2: bei Lösung 1 steht „1 Stunden“.
- quadgl.formel gen[2]: bei m = −n entsteht „x² − 25 = 0“ mit p = 0 (in der pq-Fertigkeit ein Umweg).
- Reine Geometrieaufgaben in Klasse 9 enden ohne Einheit („√225 = 15.“): pythagoras.hypo/kathete/abstand/anwenden, aehnlich.seite/flaeche, kreis.umfang/flaeche/radius gen[0].
- Clips (Vorschlag der Sitzung „Klasse 1–4“): Die zwei Antwortknöpfe der Mitmach-Frage werden nicht vorgelesen; für Nichtleser in Klasse 1 ein Problem. Entscheidung des Users.

## Nachtrag aus dem Fable-Gegenlesen (Klasse 10, 9, 7/8, Lektionen)
- grenzen.schachtel gen[0] Stufe 3: bei √13 ist die Antwort 3,6, obwohl „zwei Nachkommastellen“ verlangt sind; sie ist zugleich die in der Frage genannte untere Grenze.
- sinus.periode gen[1] Stufe 1: Bildfenster reicht bis 6,6 statt bis 2π; bei b = 5 und 6 ist rechts ein weiterer Gipfel zu sehen.
- grenzen.folge gen[0] Stufe 1: Tipp „Abstand zur nächsten ganzen Zahl“ ist beim ersten Wert G + 0,5 nicht eindeutig.
- Vorlesen: „2π : {π/12}“ wird „2 Pi geteilt durch Pi durch 12“; „0,5^{20 : 8}“ wird „0,5 hoch 20 geteilt durch 8“ (mehrdeutig beim Hören). Ein Bruch am Satzanfang wird klein gesprochen.
- vierfeld.umdrehen gen[1]: erster Satz der Erklärung wiederholt den Tipp wörtlich.
- lgs.schnitt gen[1] Stufe 1: Frage kann „y = 5 und y = x + 1“ lauten (Sonderfall auf Stufe 1; Erklärung fängt ihn ab).
- vielecke Lektion 3 Aufgabe 2: „12 cm³, so viel wie die Grundfläche“ vergleicht cm³ mit cm².
- Nur benennende, unveränderte Erklärungen: roboter L2 A1, linear L3 A1, terme L1 A1, zufall L4 A1.
- rechnen.plusminus: fünfstelliges Minus über eine Null hat in 200 Zeichen nur Platz für „Aus 0 wird 10 − 1“.
