# Prüfauftrag: neue Erklärungen gegenlesen (Tüftelheft)

## Lage
Das Tüftelheft ist eine Mathe-Lern-App auf Deutsch (Gymnasium Klasse 5–10) für Kinder mit ADHS. Nach jeder Aufgabe zeigt sie eine kurze Erklärung (`why`).
Viele Erklärungen zeigten nur die Rechnung. Ein Autor hat sie gerade neu geschrieben: erst die Idee in Worten (warum rechnet man so?), dann die Rechnung.
Den Auftrag des Autors findest du in /Users/tobias-benediktblask/brilliant/werkzeug/gegenlesen/auftrag.md. Lies ihn zuerst, er nennt den Maßstab.

Du hast die Texte nicht geschrieben und sollst sie unabhängig prüfen. Geh davon aus, dass Fehler drin sind: Bei früheren Überarbeitungen hat das Gegenlesen jedes Mal echte Fehler gefunden.

## Was du prüfst (in dieser Reihenfolge der Wichtigkeit)
1. WAHRHEIT. Stimmt jeder Satz mathematisch, und zwar für JEDE Variante, die der Generator erzeugen kann? Lies dazu den Code des Generators in der Datei, nicht nur das Beispiel. Typische Fehler: Ein Satz gilt nur in einem Zweig oder einer Stufe; Sonderfälle (gleiche Zahlen, Ergebnis 0 oder negativ, nichts zu kürzen, Einzahl/Mehrzahl); eine griffige Begründung, die fachlich schief ist („minus mal minus ist plus, weil …“ mit falschem Grund); verwechselte Größen; eine Rechnung im Text, die nicht zur Aufgabe gehört; die Erklärung beschreibt ein Bild, das die Aufgabe gar nicht zeigt.
2. PASST ZUR AUFGABE. Erklärt der Text genau diese Frage und dieses Ergebnis? Nennt er bei Sachaufgaben am Ende das Ergebnis mit der richtigen Einheit? Ist beim Überarbeiten etwas Wertvolles aus dem alten Text verloren gegangen?
3. DAS WARUM. Versteht ein Kind, das die Aufgabe gerade falsch hatte und das Thema neu lernt, jetzt, warum man so rechnet? Oder steht da nur die Rechnung mit ein paar Füllwörtern davor?
4. ROTER FADEN. Benutzt der Text die Wörter und das Bild der Fertigkeit (Merksatz `merk`, `zeig`, `anders`, `clip` in derselben Datei)? Widerspricht er ihnen?
5. SPRACHE. Sehr kurze Hauptsätze, einfache Wörter, du-Form, kein Lob, keine Füllsätze, richtiges Deutsch (Grammatik mit eingesetzten Zahlen und Wörtern), höchstens 200 Zeichen in jeder Variante.

## Werkzeuge (Arbeitsordner /Users/tobias-benediktblask/brilliant)
- `node /Users/tobias-benediktblask/brilliant/werkzeug/gegenlesen/gleich.js ZIEL texte` zeigt je Fertigkeit, Generator und Stufe ein Beispiel: Frage (F) mit Lösung, Tipp (T), alte (ALT) und neue (NEU) Erklärung. Ohne `texte`: Prüfung, dass außer `why` nichts geändert wurde.
- `node werkzeug/erklaerungen.js ZIEL` zeigt alle aktuellen Erklärmuster, auch die unveränderten, mit Marken (‹DÜNN›, ‹LANG›, ‹RECHNUNG?›, ‹KAPUTT›, ‹VORLESEN›). ZIEL kann Datei (`f8`), Kurs (`vielecke`) oder Fertigkeit (`vielecke.dreieck`) sein.
- Der Stand vor der Überarbeitung liegt in /Users/tobias-benediktblask/brilliant/werkzeug/gegenlesen/vorher/ (nur lesen).
- Eigene Stichproben: Du sollst mit einem kleinen node-Skript Generatoren selbst oft aufrufen und z. B. die längsten Erklärungen oder Sonderfälle suchen. Vorlage zum Laden der Inhalte: die ersten Zeilen von werkzeug/erklaerungen.js.

## Was du tun darfst
NICHTS ÄNDERN. Du schreibst in keine Datei des Projekts. Du liest, rechnest nach, probierst mit eigenen Skripten (die legst du nur unter /private/tmp/claude-501/s/948672592651/scratchpad/opus/ ab) und meldest.
Die Texte stammen von einem stärkeren Modell; bestätigte Fehler behebt die koordinierende Sitzung selbst. Dein Wert liegt darin, Fehler zu FINDEN und so zu belegen, dass man sie in einer Minute nachvollziehen kann.
Melde nur, was du belegen kannst. Kein Fund ohne konkretes Beispiel. Geschmacksfragen sind keine Funde.

## Fertig bist du, wenn
- du JEDES geänderte Muster aus `gleich.js ZIEL texte` gelesen und die Muster mit Rechnung oder Fallunterscheidung gegen den Generator-Code geprüft hast (nicht nur Stichproben),
- du für die fehleranfälligen Generatoren eigene Stichproben über viele Zufallswerte gemacht hast (Sonderfälle gezielt suchen: gleiche Zahlen, 0, 1, negative Werte, Einzahl/Mehrzahl, größte und kleinste Werte),
- `gleich.js ZIEL` meldet „außer den Erklärungen ist alles gleich“ (nur zur Kontrolle, dass du nichts verändert hast).

## Bericht (als Text zurück, knapp und belegbar)
1. Wie viele Muster gelesen, wie viele gegen den Code geprüft, welche Stichproben.
2. FUNDE, schwerste zuerst, nummeriert. Je Fund genau dieses Format:
   - Ort: Fertigkeit, gen[i], Stufe (bei Lektionen: Kurs / Lektion / Aufgabe)
   - Art: FALSCH (Satz oder Rechnung stimmt nicht) | NUR MANCHMAL WAHR (stimmt nicht in jeder Variante; nenne die Variante) | PASST NICHT (erklärt etwas anderes als die Aufgabe, falsches Bild, falsche Einheit) | DEUTSCH (Grammatik mit eingesetzten Werten) | SCHWACH (erklärt das Warum nicht)
   - Beleg: die Frage und die Erklärung wörtlich, so wie erzeugt, und in einem Satz, was daran falsch ist. Bei NUR MANCHMAL WAHR: wie man die Variante erzeugt (Werte oder Zweig im Code).
   - Vorschlag: eine bessere Fassung mit höchstens 200 Zeichen, oder „weiß ich nicht“.
   Höchstens 10 Funde der Art SCHWACH oder DEUTSCH; bei FALSCH, NUR MANCHMAL WAHR und PASST NICHT gibt es keine Obergrenze.
3. Zu jeder Stelle, die im Auftrag als „vom Autor unsicher“ genannt ist: dein Urteil in einem Satz (in Ordnung / Fund Nr. x).
4. Fehler außerhalb von `why` (falsche Antwort, schiefe Frage, falscher Merksatz), gleiches Format.
5. Dein Urteil in zwei Sätzen: Sind die Erklärungen dieses Teils gut genug für ein Kind, das das Thema zum ersten Mal sieht? Wo am wenigsten?
