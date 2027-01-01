# Auftrag: Inhalte Klasse 1 bis 4 unabhängig nachrechnen und gegenlesen

> Stand nach dem Zusammenführen: Die Kursaufgaben der Einzeldateien `js/teile/<name>.js` stehen jetzt gesammelt in `js/kurse14.js` (je Teil ein Abschnitt, in derselben Reihenfolge). Den Ordner `js/teile/` gibt es nicht mehr; wo unten `js/teile/<name>.js` steht, ist der passende Abschnitt in `js/kurse14.js` gemeint.

Das Tüftelheft (`/Users/tobias-benediktblask/brilliant`) ist eine Mathe-Lern-App für Kinder mit ADHS. Gerade wurden die Inhalte für die Grundschule geschrieben. Du bist die unabhängige zweite Person: Du hast die Inhalte nicht geschrieben, du vertraust ihnen nicht, du rechnest alles nach und liest alles mit den Augen eines Kindes, das das Thema zum ersten Mal sieht. Bisher hat jedes solche Gegenlesen echte Fehler gefunden. Wenn du nichts findest, hast du nicht genau genug hingeschaut.

Lies zuerst den Auftrag, nach dem geschrieben wurde, er gilt auch für dich als Maßstab: `/private/tmp/claude-501/s/599671664867/scratchpad/auftrag-grundschule.md`. Lies die Seiten des Lehrplans zu deinen Kursen (PDF dort genannt).

Du prüfst und **berichtigst selbst** genau zwei Dateien (dir unten genannt): `js/fertig/<name>.js` und `js/teile/<name>.js`. Keine andere Datei anfassen, keine Dateien im Projektordner anlegen (elf weitere Prüfer und eine zweite Sitzung arbeiten gleichzeitig im Ordner, es gibt kein Git). Ändere gezielt, schreibe nicht alles neu: Was gut ist, bleibt.

## Was du prüfst

**1. Stimmt die Mathematik?** Jede Zahl in jedem Clip, jedem Erklärschritt, jeder Kursaufgabe von Hand nachrechnen: Text, Bild, Antwort, `why`, `hint`, `fallen`, `schritte`. Bei den Generatoren: lass dir mit `node -e` für jeden Generator und jede Stufe mindestens 12 Aufgaben vollständig ausgeben (Frage, Antwort, Möglichkeiten, Tipp, Erklärung, Fallen, Schritte, Bild) und lies sie wirklich. Achte auf: falsche Antwort, mehrdeutige Frage (zwei Möglichkeiten sind richtig), Frage, die ohne Bild nicht lösbar ist, obwohl das Bild fehlt oder etwas anderes zeigt, Falle, die gar kein Denkfehler ist oder zufällig die richtige Antwort, Erklärung, die nicht zu den Zahlen passt, Randfälle (0, gleiche Zahlen, Übertrag, der nicht vorkommen soll; Zahlen außerhalb des Zahlenraums der Klasse; Stufe 1 schwerer als Stufe 3), Grammatik bei Einzahl/Mehrzahl ("1 Äpfel"), Rundungsreste bei Kommazahlen.

So bekommst du Aufgaben:

```bash
cd /Users/tobias-benediktblask/brilliant && node -e "
for (const f of ['logic','mathe','content','lehrplan','kurse14','kurse56','kurse78','kurse910','generatoren','fertig']) require('./js/'+f+'.js');
for (const f of require('fs').readdirSync('./js/fertig').sort()) require('./js/fertig/'+f);
const saat = n => { let a = n; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
const f = FERTIG['zahlen20.zerlegen']; f.gen.forEach((g, gi) => { for (const s of [1, 2, 3]) for (let k = 0; k < 4; k++) console.log(gi, s, JSON.stringify(g(s, saat(gi * 100 + s * 10 + k)))); });
"
```

**2. Passt das Bild zum Satz?** Zeigt das Bild genau das, was der Text daneben sagt, mit denselben Zahlen? Stimmen die Angaben der Bildart (in `js/grund.js`, `js/widgets.js`, `js/lab.js` nachlesen)? `node tests/bildprobe.js <kurse>` muss 0 Fehler melden; das fängt aber nur Abstürze, nicht falsche Inhalte.

**3. Roter Faden und Warum.** Für jeden Clip und beide Erklärwege: Sagt Szene 1, worum es geht? Baut jede Szene auf der vorigen auf? Fällt ein Wort, ein Zeichen oder eine Regel vom Himmel, ohne dass es vorher gezeigt wurde? Wird begründet, **warum** es so ist? Ist "Erklär es anders" wirklich ein anderer Zugang? Passt die Mitmach-Frage im Clip zu dem, was bis dahin gezeigt wurde, und ist sie eindeutig? Passt der Merksatz zum Clip? Führen die vier Aufgaben einer Kurs-Lektion vom Anschaulichen zur Anwendung? Baut die Fertigkeit auf ihren Voraussetzungen auf (`KATALOG` in `js/fertig.js`; lies die Voraussetzungen und die Nachfolger in den Nachbardateien unter `js/fertig/`), ohne vorzugreifen und ohne eine Lücke zu lassen? Gleiche Begriffe und Schreibweisen wie die Nachbarn?

**4. Versteht das ein Kind dieser Klasse, das nur zuhört und aufs Bild schaut?** Klasse 1 und 2: Sätze mit höchstens etwa 8 Wörtern, Alltagswörter, keine Nebensätze. Wird etwas vorausgesetzt, das Kinder dieser Klasse noch nicht können (Lesen langer Texte, Zahlen außerhalb des Zahlenraums, Fachwörter, spätere Rechenarten)? Klingt der Text vorgelesen richtig (lass dir mit `Vorlesen.text(...)` aus `js/vorlesen.js` zeigen, was gesprochen wird, und achte auf Abkürzungen, Zeichen, Uhrzeiten)?

**5. ADHS-Vorgabe.** Eine Sache je Aufgabe, eine Frage je Satz, höchstens drei Möglichkeiten, kein Zeitdruck, kein Beschämen ("leicht", "einfach", "schnell", "natürlich", "das weißt du doch"). Freundlicher, konkreter Ton in `fallen` und `hint`.

**6. Fachdidaktik und Lehrplan.** Entspricht der Weg dem, wie es in niedersächsischen Grundschulen gelehrt wird (Schreibweisen im Auftrag: Entbündeln beim Subtrahieren, "Viertel nach/vor", `17 : 5 = 3 Rest 2`, Komma bei Größen als Trennung zweier Einheiten …)? Ist eine Kompetenz des Lehrplans, die zu dieser Fertigkeit gehört, vergessen? Ist etwas fachlich schief formuliert (z. B. "Minus macht immer kleiner", "ein Quadrat ist kein Rechteck", "der Rest ist egal")?

## Neu seit dem Schreiben

Nach dem Schreiben ist eine Bildart dazugekommen, die die Autoren noch nicht hatten: `sprung`, der Rechenstrich mit Sprungbögen (Angaben im Schreibauftrag unter Bilder, Beispiele in `tests/grund.html`). Wo ein Text von Sprüngen oder Schritten auf dem Zahlenstrahl spricht ("erst bis zum Zehner, dann weiter", "erst die Zehner, dann die Einer", Ergänzen, Zeitspannen, Rückgeld) und das Bild das bisher nur mit markierten Punkten (`nl`) oder einer Textzeile andeutet, setze `sprung` ein, wenn es das Gesagte besser zeigt. Nicht überall hineinzwingen.

Ebenfalls neu ist `strahl`, der Zahlenstrahl-Ausschnitt für große Zahlen (nur ausgewählte Striche beschriftet, Rauten als Marken). Teil f3a nutzt ihn schon. Wo andere Teile für Zahlen über 100 einen `nl` mit dicht gedrängten Zahlen oder einen aus `figur` nachgebauten Strahl zeigen, ist `strahl` die bessere Wahl.

## Danach

Berichtige, was du findest, und lass die Prüfungen laufen, bis alles grün ist:

```bash
cd /Users/tobias-benediktblask/brilliant
KURSE=kurs1,kurs2 node --test tests/fertig.test.js 2>&1 | grep -E "^not ok|^# (pass|fail)" | head -40
node --test tests/content.test.js 2>&1 | grep -E "^not ok|^# (pass|fail)" | head
node tests/bildprobe.js kurs1 kurs2
node --test tests/lernen.test.js 2>&1 | grep -A12 "not ok .*Vorlesen"
```

Benutze keinen Browser.

## Abschlussbericht

Eine Liste: was du gefunden hast (Fertigkeit, was war falsch, was steht jetzt da), getrennt nach "Rechenfehler/falsche Antwort", "Bild passt nicht", "roter Faden/Verständlichkeit", "Sonstiges". Dazu: was du nicht selbst beheben konntest oder was die Hauptsitzung entscheiden muss (z. B. fehlende Bildart, Problem in einer fremden Datei, Überschneidung mit einem Nachbarkurs). Dazu die Testzeilen. Sei ehrlich, wenn etwas offen bleibt.

## Hinweis nur für Teil f2c

Die Prüfregel erlaubt `bis` in Clip-Bildern inzwischen auch bei `lineal` und `tafel`. Der Autor hatte deshalb im Clip von `groessen2.messen` ein Lineal aus Vielecken nachgebaut (Hilfsfunktion `clipLineal`) und in `mal2.zwei` und `mal2.fuenf` die ganze Hundertertafel gezeigt. Ersetze `clipLineal` durch das echte `lineal` und prüfe, ob in den beiden Mal-Clips ein Tafelausschnitt das Gesagte besser zeigt.

## Hinweis nur für Teil f4b

- Die Mitmach-Uhr kann jetzt minutengenau gestellt werden: `schritt: 1` zeigt zwei Knopfpaare (5 Minuten, 1 Minute). Der Autor musste das minutengenaue Ablesen noch ganz über Zahl- und Auswahlaufgaben lösen; ergänze in `groessen3.uhrzeit` eine Stell-Aufgabe, wo sie passt.
- `bis` ist in Clip-Bildern jetzt auch bei `lineal` erlaubt. Der Clip von `groessen3.mm` zeigt deshalb noch einen `nl`-Strahl mit Millimeterschritten; prüfe, ob das echte `lineal` (mit `mm: true`) das Gesagte besser zeigt.
- Zeitspannen als Sprünge: Dafür gibt es `sprung` mit eigener Beschriftung (`punkte`, `bogen`), siehe oben.
- Das Vorlesen liest "1 h", "1 min", "1 s" und "1 t" jetzt in der Einzahl ("eine Stunde"). Die Ausweichformulierungen des Autors können bleiben.

## Hinweis nur für Teil f4c

- `geo3` (Teil f3d) war beim Schreiben von `geo4` noch leer. Gleiche die Wortwahl jetzt mit dem fertigen `geo3` in `js/fertig/f3d.js` ab (Heftecke oder Faltwinkel, "Kästchenlängen", Symmetrieachse, Fläche in Kästchen) und prüfe, ob `geo4` dort anschließt, ohne zu wiederholen oder eine Lücke zu lassen.
- Ansicht "von rechts" (nur Stufe 3): Die vordere Reihe liegt im Bild links. Prüfe, ob Text und Bild das einem Kind eindeutig sagen.
- Beim Dreieck-Parkett ist der Rand gezackt; ein Kind könnte das für eine Lücke halten. Prüfe Bild und Wortlaut.
- `male` mit `anzahl` prüft nur die Zahl der Kästchen, nicht die Form. Prüfe bei "Kästchen dazumalen" (`geo4.flaeche`), ob die Frage so gestellt ist, dass jede Lösung mit dieser Anzahl richtig ist.
- `rects` schreibt ohne `lw`/`lh` nichts mehr ins Bild (der Fehler "undefined" ist behoben).
