# Auftrag: Erklärungen ausarbeiten (Tüftelheft)

## Worum es geht
Das Tüftelheft ist eine Mathe-Lern-App auf Deutsch (Gymnasium Klasse 5–10, Kerncurriculum Niedersachsen) für Kinder mit ADHS.
Nach jeder Aufgabe zeigt die App eine kurze Erklärung (`why`), bei richtiger Antwort hinter „Stimmt!“, bei falscher hinter „So geht es:“.
Ein Gerät kann sie auch vorlesen.

Der Vater hat eine Parallelogramm-Aufgabe gelöst und bekam als Erklärung nur „7 cm · 4 cm = 28 cm².“
Seine Reaktion: Ist das nicht die Formel fürs Rechteck? Warum gilt die hier?
Die Erklärung hat nur gezeigt, WAS gerechnet wird, nicht WARUM. Das zieht sich durch sehr viele Aufgaben.

Jetzt steht dort: „Schneide links das Dreieck ab und setz es rechts an. Dann ist es ein Rechteck, 7 cm breit und 4 cm hoch. Darum rechnest du wie beim Rechteck: 7 cm · 4 cm = 28 cm².“
So soll jede Erklärung sein: Ein Kind, das die Aufgabe falsch hatte, liest sie und versteht, warum man so rechnet.

## Deine Aufgabe
Arbeite in deiner Datei (steht unten) alle `why`-Texte durch. Schreibe jeden neu, der nur eine Rechnung zeigt oder die Idee nicht nennt.
Gute Erklärungen lässt du stehen. Du änderst NUR `why`-Texte.

## Maßstab für eine gute Erklärung
1. Zuerst die Idee in Worten: Was tust du, und warum darf oder muss man das so machen? Dann die Rechnung. Bei Sachaufgaben am Ende das Ergebnis in Worten mit Einheit.
2. Die Erklärung beantwortet die naheliegende Frage eines Kindes („Warum mal und nicht plus?“, „Warum durch 2?“, „Warum dreht sich das Zeichen um?“), bevor es sie stellen muss.
3. Roter Faden: Nimm Bild und Wörter, die die Fertigkeit schon benutzt (Merksatz `merk`, Erklärwege `zeig` und `anders`, Clip `clip` stehen direkt darüber in der Datei). Keine neuen Fachwörter, kein zweites Bild für dieselbe Sache.
4. Mehrere Schritte (oft Stufe 2 und 3): Sag bei jedem Schritt, wozu er da ist. „Zuerst die Fläche: … Dann der Preis: …“
5. Auswahlaufgaben: Sag, warum die richtige Antwort stimmt. Wenn Platz ist, auch, woran die verlockende falsche scheitert.
6. ADHS: sehr kurze Hauptsätze, einfache Wörter, du-Form. Kein Lob, keine Ausrufezeichen, keine Emojis, keine Füllsätze („Das ist wichtig“, „Ganz einfach“, „natürlich“, „einfach“). Zwei bis vier Sätze.
7. Länge: höchstens 200 Zeichen, und zwar für JEDE Zufallsvariante (große Zahlen, lange Einheiten, lange Namen). Ziel: um 120 bis 170 Zeichen. Wenn es nicht passt: Kürze die Worte, nicht die Idee. Lass notfalls einen Zwischenschritt der Rechnung weg, der im Kopf geht.
8. Wiederhole nicht wörtlich den Tipp (`hint`). Die Erklärung darf denselben Gedanken zu Ende führen.
9. Die Worte müssen für JEDE Variante stimmen, die der Generator erzeugen kann. Lies den Code des Generators: Welche Zweige, welche Sonderfälle (gleiche Zahlen, Ergebnis 0 oder negativ, Einzahl/Mehrzahl, kein Kürzen möglich, „größer“ wenn beide gleich sind)? Wenn ein Satz nur in einem Zweig stimmt, hänge ihn nur dort an.
10. Schreibweise wie in der Datei: `·` für mal, ` : ` für geteilt (mit Leerzeichen), `−` für minus, Komma als Dezimalzeichen über die vorhandenen Helfer (`de(...)`, `mi`, `kl`, `tsd`, `eu`, `br` …), Brüche als `{a/b}`. Benutze die Helfer, die der Generator schon benutzt.
11. Mathematisch sauber. Lieber einen schlichten wahren Satz als eine griffige, aber schiefe Begründung. Keine Behauptung, die nur meistens stimmt.

### Beispiele (vorher → nachher)
- „3 + 6 + 9 = 18.“ → „Quersumme heißt: alle Ziffern zusammenzählen. 3 + 6 + 9 = 18.“
- „90° − 25° = 65°.“ → „Ein rechter Winkel hat 90°. Gesucht ist, was von 25° bis dahin fehlt: 90° − 25° = 65°.“
- „35 : 5 = 7. Das sind 7 €.“ → „{1/5} heißt: in 5 gleiche Teile teilen und einen nehmen. 35 : 5 = 7. Das sind 7 €.“
- „4 : 0,5 = 40 : 5 = 8.“ → „Gefragt ist, wie oft 0,5 in 4 passt. Mal 10 bei beiden Zahlen ändert das nicht, aber der Teiler ist dann ganz: 40 : 5 = 8. Es sind 8 Flaschen.“
- „6 · 4 = 24 und 2 · 3 = 6. 24 − 6 = 18.“ → „Rechne den ganzen Platz aus: 6 · 4 = 24. Die Sandgrube gehört nicht dazu: 2 · 3 = 6. Zieh sie ab: 24 − 6 = 18.“
Das sind Muster für den Ton, keine Vorlagen zum Abschreiben. Schau immer erst in den Merksatz und die Erklärwege der Fertigkeit.

## Was du NICHT tust
- Nichts außer `why` ändern: keine Frage, kein Tipp, keine Zahl, keine Antwort, kein Bild, keine Falle, kein Merksatz, kein Clip, keine Reihenfolge.
- Keine neuen Zufallsaufrufe (`r()`, `z(r, …)`, `aus(r, …)`, `mische`) und keine veränderte Reihenfolge der vorhandenen: Sonst ändern sich die Aufgaben. Reine Hilfswerte aus schon vorhandenen Variablen sind erlaubt.
- Keine anderen Dateien anfassen. Im selben Ordner arbeiten gleichzeitig andere Sitzungen an anderen Dateien. Kein git, kein Build, keine App starten.
- Kein Umformatieren, keine Zeilenumbrüche in vorhandenen langen Zeilen. Ersetze gezielt den `why`-Text mit dem Edit-Werkzeug.
- Fällt dir ein echter Fehler außerhalb von `why` auf (falsche Antwort, schiefe Frage, falscher Merksatz), ändere ihn NICHT, sondern melde ihn im Bericht.

## Werkzeuge (Arbeitsordner: /Users/tobias-benediktblask/brilliant)
- `node werkzeug/erklaerungen.js ZIEL` zeigt je Fertigkeit, Generator und Stufe die erzeugten Erklärmuster mit Frage (F), Tipp (T) und Erklärung (E). Marken: ‹DÜNN› (weniger als drei erklärende Wörter, also kaum mehr als die Rechnung), ‹LANG n› (über 200 Zeichen), ‹RECHNUNG? …› (eine Gleichung geht nicht auf; kann Fehlalarm sein, schau hin), ‹KAPUTT›, ‹VORLESEN› (Zeichen, die die Vorlesestimme nicht kennt).
  `node werkzeug/erklaerungen.js ZIEL auffaellig` zeigt nur Markiertes, `… zahl` nur die Zählung. ZIEL kann auch ein Kurs (`vielecke`) oder eine Fertigkeit (`vielecke.dreieck`) sein.
  ‹DÜNN› ist ein Hinweis, kein Ziel: Eine Erklärung ohne Marke kann trotzdem das Warum schuldig bleiben (dann bessern), und eine mit Marke kann in Ordnung sein, wenn wirklich nichts zu begründen ist (dann lassen und im Bericht nennen). Füllwörter einstreuen, nur damit die Marke verschwindet, ist falsch.
- `node /Users/tobias-benediktblask/brilliant/werkzeug/gegenlesen/gleich.js ZIEL` vergleicht mit dem gesicherten Stand: Es darf sich außer den Erklärungen nichts geändert haben. Mit `texte` dahinter siehst du alt und neu nebeneinander.
- Tests für deine Kurse: siehe unten bei „Dein Teil“.
Prüfe zwischendurch, nicht erst am Ende. Eine kaputte Datei (Syntaxfehler) legt die ganze App lahm: `node --check DATEI` nach jedem größeren Block.

## Fertig bist du, wenn
- `node werkzeug/erklaerungen.js ZIEL auffaellig` kein ‹LANG›, ‹KAPUTT›, ‹VORLESEN› mehr zeigt, jedes ‹RECHNUNG?› von dir angesehen und ein Fehlalarm ist, und jedes verbliebene ‹DÜNN› eine bewusste Entscheidung ist,
- du die ganze Liste (`node werkzeug/erklaerungen.js ZIEL`) am Ende noch einmal gelesen hast, als Kind, das die Aufgabe gerade falsch hatte: Verstehe ich jetzt, warum?
- `gleich.js ZIEL` meldet „außer den Erklärungen ist alles gleich“,
- die Tests für deinen Teil grün sind.

## Bericht (kurz, als Text zurück an mich)
1. Zahlen vorher/nachher aus `… zahl`.
2. Verbliebene ‹DÜNN›: Fertigkeit und ein Satz warum.
3. Fehler außerhalb von `why`, die dir aufgefallen sind (Fertigkeit, Generator, was).
4. Stellen, bei denen du unsicher bist, ob die Begründung mathematisch ganz sauber ist.
5. Die letzten Zeilen der drei Prüfläufe.
