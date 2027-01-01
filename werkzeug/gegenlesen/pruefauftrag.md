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
- Eigene Stichproben: Du kannst mit einem kleinen node-Skript Generatoren selbst oft aufrufen und z. B. die längsten Erklärungen oder Sonderfälle suchen. Vorlage zum Laden der Inhalte: die ersten Zeilen von werkzeug/erklaerungen.js.

## Was du tun darfst
- Klare Fehler (Punkt 1, 2, Überlänge, falsches Deutsch) behebst du selbst, direkt im `why`-Text, mit dem Edit-Werkzeug. Danach erneut prüfen.
- Schwache, aber nicht falsche Erklärungen (Punkt 3 und 4): Wenn du eine deutlich bessere, sicher richtige Fassung hast, setz sie ein. Sonst melden.
- Sonst nichts ändern: keine Frage, kein Tipp, keine Zahl, kein Bild, keine anderen Dateien, keine neuen Zufallsaufrufe. Kein git, kein Build. Im selben Ordner arbeiten andere Sitzungen an anderen Dateien.
- Fehler außerhalb von `why` (falsche Antwort, schiefe Frage, falscher Merksatz): nicht ändern, melden.

## Fertig bist du, wenn
- du JEDES geänderte Muster aus `gleich.js ZIEL texte` gegen den Generator-Code gelesen hast (nicht nur Stichproben),
- `gleich.js ZIEL` meldet „außer den Erklärungen ist alles gleich“,
- `node werkzeug/erklaerungen.js ZIEL auffaellig` kein ‹LANG›, ‹KAPUTT›, ‹VORLESEN› zeigt,
- die unten genannten Tests grün sind.

## Bericht (kurz, als Text zurück)
1. Wie viele Muster geprüft, wie viele geändert.
2. Jeder behobene Fehler: Fertigkeit, Generator/Stufe, was falsch war, neue Fassung. Echte Fachfehler zuerst.
3. Offene Punkte, die du nicht selbst entscheiden wolltest.
4. Fehler außerhalb von `why`.
5. Dein Urteil in zwei Sätzen: Sind die Erklärungen dieses Teils jetzt gut genug für ein Kind, das das Thema zum ersten Mal sieht? Wo am wenigsten?
6. Letzte Zeilen der Prüfläufe.
