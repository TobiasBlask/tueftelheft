# Auftrag: Inhalte für das Tüftelheft, Klasse 1 bis 4

> Stand nach dem Zusammenführen: Die Kursaufgaben der Einzeldateien `js/teile/<name>.js` stehen jetzt gesammelt in `js/kurse14.js` (je Teil ein Abschnitt, in derselben Reihenfolge). Den Ordner `js/teile/` gibt es nicht mehr; wo unten `js/teile/<name>.js` steht, ist der passende Abschnitt in `js/kurse14.js` gemeint.

Das Tüftelheft (`/Users/tobias-benediktblask/brilliant`) ist eine Mathe-Lern-App für Kinder, bisher Klasse 5 bis 10. Sie wird auf die Grundschule erweitert (Kerncurriculum Niedersachsen, Grundschule Mathematik 2017: `/Users/tobias-benediktblask/Documents/0003_gs_mathe_56.pdf`, erwartete Kompetenzen auf den PDF-Seiten 27 bis 38, jeweils "Ende Schuljahrgang 2" und "Ende Schuljahrgang 4"; lies die Seiten zu deinen Kursen mit dem Read-Werkzeug, `pages`).

Das Gerüst steht schon: Kurse und Fertigkeiten sind festgelegt, Bilder und Aufgabentypen sind gebaut. Du schreibst **die Inhalte** für die dir zugeteilten Kurse. Die Kinder, die das benutzen, haben ADHS; die Jüngsten können kaum lesen (ihnen wird alles vorgelesen).

## Was du ablieferst: genau zwei Dateien

1. `js/fertig/<name>.js` (die Datei gibt es schon als leere Hülle, überschreibe sie): je Fertigkeit ein `Fertig('kurs.kürzel', { merk, clip, zeig, anders, gen })`.
2. `js/teile/<name>.js` (neu): je Kurs ein `Bau.kurs(id, farbe, titel, untertitel, [Lektionstitel, a1, a2, a3, a4], [..], [..])` mit genau 3 Lektionen zu je genau 4 Aufgaben. Farbe: `'yellow' | 'blue' | 'green' | 'pink'`.

Fass **keine andere Datei** an (im selben Ordner arbeiten gleichzeitig elf weitere Agenten und eine zweite Sitzung; es gibt kein Git). Keine Notiz-, Plan- oder Testdateien im Projektordner anlegen. Wenn dir ein Bild fehlt oder du einen Fehler in `js/grund.js` findest: nicht selbst ändern, sondern mit dem Vorhandenen lösen und im Abschlussbericht melden.

Die Fertigkeiten deiner Kurse (Kürzel, Titel, Lektion 0 bis 2, Voraussetzungen) stehen in `js/fertig.js` im `KATALOG` (Zeilen 6 bis 29). Titel und Zuschnitt sind fest. Lies auch die Nachbar-Fertigkeiten davor und danach, damit dein Inhalt anschließt (nicht vorgreifen, nicht wiederholen).

## Vorbilder zum Nachlesen (erst lesen, dann schreiben)

- `js/fertig/f5a.js` Zeilen 1 bis 120: so sieht eine fertige Fertigkeit aus (`rechnen.runden`, `rechnen.sach` …), inklusive Hilfsfunktionen für Bilder am Dateianfang.
- `js/kurse56.js` Zeilen 1 bis 40: so sieht ein Kurs aus.
- `js/fertig.js` ab Zeile 74: `FEHLER` (erlaubte Fehlerarten), `Fertig`, `Werk` (Werkzeug für Generatoren).
- `js/lehrplan.js` Zeile 74: `Bau.C`, `Bau.N`, `Bau.T`.
- `js/grund.js`: die neuen Bilder und Aufgabentypen für die Grundschule (Kommentar über jeder Funktion erklärt die Angaben). `tests/grund.html` zeigt für jede Art ein Beispiel mit gültigen Angaben.
- `js/widgets.js` (ab Zeile 339 die Bilder `P`, davor die Aufgabentypen `W`) und `js/lab.js` für die älteren Arten.
- `tests/fertig.test.js`, `tests/content.test.js`, `tests/typen.js`: die Regeln, die geprüft werden.

Dateigerüst:

```js
// Fertigkeiten Klasse 1: Zahlen bis 20, Formen
(() => {
  const { z, aus, mische, zahl, wahl, big, tab, welt } = Werk, { T } = Bau;
  // kleine Hilfsfunktionen für wiederkehrende Bilder …
  Fertig('zahlen20.zaehlen', { merk: '…', clip: [...], zeig: [...], anders: [...], gen: [(s, r) => …, (s, r) => …] });
})();
```

```js
// Kurse Klasse 1: Zahlen bis 20, Formen
(() => {
  const { C, N, T, kurs } = Bau;
  kurs('zahlen20', 'yellow', 'Zahlen bis 20', 'Zählen, zerlegen, vergleichen',
    ['Zählen und vergleichen', a1, a2, a3, a4], ['Zahlen zerlegen', …], ['Bis 20', …]);
})();
```

## Aufbau einer Fertigkeit

- `merk`: ein Merksatz, höchstens 100 Zeichen. Er ist das, was vom Clip hängen bleiben soll.
- `clip`: 5 bis 8 Szenen `[Text, Bild, { frage: [a, b], ok: 0|1 }?]`. Jede Szene braucht ein Bild. Szene 1 höchstens 60 Zeichen, jede weitere höchstens 85, alle zusammen höchstens 420 Zeichen (Klasse 1 und 2: lieber unter 300). **Genau eine** Mitmach-Frage, nicht in der ersten und nicht in der letzten Szene, zwei Antworten mit je höchstens 21 Zeichen. Der Text wird vorgelesen, das Bild steht dabei groß auf dem Schirm.
- `zeig`: "Zeig es mir": 3 bis 5 Schritte `[Text, Bild?]`, Text höchstens 110 Zeichen, mindestens 2 Bilder. Rechnet **ein** Beispiel vollständig vor.
- `anders`: "Erklär es anders": 2 bis 4 Schritte, mindestens 2 Bilder. Ein **wirklich anderer Zugang** (anderes Material, andere Vorstellung), nicht dieselbe Erklärung mit anderen Zahlen.
- `gen`: mindestens 2 Generatoren `(s, r) => Aufgabe`, `s` = Stufe 1 bis 3 (leicht bis schwer, aber immer im Zahlenraum der Klasse), `r` = Zufallsfunktion (nur `r` benutzen, nie `Math.random`). Über alle Generatoren zusammen je Stufe mindestens 4 verschiedene Aufgaben (besser viel mehr). Mindestens die Hälfte aller Aufgaben kennt einen typischen Denkfehler (`fallen`).

Aufgaben baust du mit:
- `zahl(q, antwort, einheit, hint, why, pic, { fallen, schritte })`: Zahl eintippen. `einheit` z. B. `''`, `'cm'`, `'€'`.
- `wahl(r, q, richtig, [[falsch, Fehlerart, Satz], …], hint, why, pic)`: Auswahl, höchstens 2 falsche (also höchstens 3 Möglichkeiten, ADHS-Vorgabe). Antworten höchstens 69 Zeichen.
- `T(type, q, hint, why, { … })` für Mitmach-Aufgaben (siehe unten).
- `fallen: [[falscher Wert, Fehlerart, Satz ≤ 120 Zeichen]]`: Der Satz sagt dem Kind freundlich, **was** es vermutlich gemacht hat und was stattdessen gilt. Fehlerarten: `rechnen, stelle, vorzeichen, operation, vorrang, begriff, schritt, regel, formel, einheit, ablesen`. Fallen gibt es bei `number`, `choice`, `lege` (Wert = Zahl der Plättchen) und `zahle` (Wert = gelegter Betrag in Euro, z. B. 0.85).
- `schritte: [[Frage ≤ 90 Zeichen, Zahl], …]` (1 bis 4, nur bei Zahlenaufgaben, der letzte Wert ist die Antwort): Zwischenfragen, wenn das Kind hängt. Bei mehrschrittigen Aufgaben angeben.
- Längen: `q` ≤ 130, `hint` ≤ 120, `why` ≤ 200 Zeichen. `hint` gibt einen Denkanstoß, ohne die Lösung zu verraten. `why` erklärt die Lösung mit den Zahlen der Aufgabe.
- Sachaufgaben können `welt(r)` nutzen (liefert passend zum Interesse des Kindes `dinge, stueck, kiste, kisten, in, ort, sammeln`), müssen aber nicht; in Klasse 1 und 2 sind feste, ganz kurze Geschichten oft besser.

Kursaufgaben (`js/teile`): feste Aufgaben mit `C(q, options, answer, hint, why, pic)`, `N(q, answer, unit, hint, why, pic)`, `T(type, q, hint, why, {…})`. Jede `choice`- und `number`-Aufgabe im Kurs braucht ein `pic`. Eine Lektion führt in 4 Aufgaben vom Anfassen zum Rechnen: Aufgabe 1 holt das Kind mit etwas Anschaulichem ab, Aufgabe 4 ist die Anwendung. Mindestens eine Mitmach-Aufgabe je Lektion, wo es passt. Kurstitel kurz und kindgerecht (z. B. "Zahlen bis 20"), Untertitel drei Tätigkeiten.

## Bilder

Jedes Bild ist `{ k: Art, … }`. Neu für die Grundschule (`js/grund.js`, Beispiele in `tests/grund.html`):

- `feld` Zehner-/Zwanzigerfeld: `{ rot, blau, n: 10|20, weg }` (weg = so viele durchgestrichen)
- `punkte`: `{ n }` Dinge in Fünferreihen · `{ gruppen: [3, 3, 3] }` umrandete Gruppen · `{ feld: [Zeilen, Spalten], zeilenstrich, spaltenstrich }` Punktefeld. Dazu `was: 'punkt'|'stern'|'apfel'|'herz'|'ball'|'fisch'`, `c`, `c2`, `teil` (ab hier zweite Farbe), `weg`; bei `gruppen` auch `rest: 2` (Rest in gestricheltem Kasten, Farbe `c2`)
- `wuerfel`: `{ list: [3, 5] }` Würfelbilder; farbige Würfel mit `c: ['rot', 'blau']`
- `hand` zwei Hände: `{ n: 7 }` gestreckte Finger (von links gezählt), `weg: 2` klappt die letzten zwei ein
- `dienes` Zehnersystem-Material: `{ t, h, z, e, lab: true }` (Tausenderwürfel, Hunderterplatten, Zehnerstangen, Einer)
- `tafel` Hundertertafel: `{ mark: [..], mark2: [..], frage: [..], leer: [..] | true, von, bis }`
- `kaestchen` schriftliches Rechnen: `{ rows: ['  347', '+ 285', '  11 ', '  632'], strich: [1], klein: [2], mark: [[Zeile, Spalte]] }` (alle Zeilen gleich lang mit Leerzeichen auffüllen; `strich` = Linie unter diesen Zeilen, `klein` = Übertragszeile; `kleinMitte: true` setzt die kleinen Ziffern mittig über die Spalte, für entbündelte Ziffern; `strich` auch als `[Zeile, vonSpalte, bisSpalte]`)
- `uhr`: `{ h, m, digital }` oder `{ list: [{ h, m, cap, digital }] }`
- `geld`: `{ list: [Cent-Werte] }` aus 1, 2, 5, 10, 20, 50, 100, 200 (Münzen), 500, 1000, 2000, 5000, 10000 (Scheine)
- `lineal`: `{ von, bis, max, mm: true }` · `becher`: `{ ml, max, schritt, fein }` · `waage`: `{ links, rechts, neig: -1|0|1 }` (-1 = links schwerer; Beschriftung kurz, z. B. '1 kg')
- `formen`: `{ list: [{ f, c, cap, g, d }], pro, hell }`, f: kreis, oval, quadrat, rechteck, dreieck, fuenfeck, sechseck, achteck, raute, stern, trapez, parallelogramm, halbkreis, drachen, ldreieck, pfeil, frage. Beschriftung `cap` nur bei höchstens 4 Formen und höchstens 9 Zeichen. Farben überall: rot, blau, gelb, pink, green, lila, orange, weiss, grau
- `raster` Kästchenfeld: `{ w, h, zellen: [[x, y, Farbe]], dinge: [[x, y, 'haus'|'baum'|'schatz'|'stern'|…|Text, Farbe]], achse: ['v'|'h', k], namen: true, weg: [[x, y], …] }` (x von links, y von oben, ab 0)
- `sprung` Rechenstrich mit Sprungbögen (nicht maßstäblich): `{ von: 47, spruenge: [20, 5] }`, Minus springt nach links: `{ von: 52, spruenge: [-2, -5], frage: true }` (`frage`: Nummer des Punktes als „?“, `true` = Ziel); für Zeitspannen eigene Beschriftung: `{ von: 0, spruenge: [15, 60], punkte: ['7:45', '8:00', '9:00'], bogen: ['15 min', '1 h'] }`
- `strahl` Zahlenstrahl-Ausschnitt für große Zahlen, nur ausgewählte Striche beschriftet: `{ von: 200000, bis: 300000, teile: 10, zeige: [0, 5, 10], marken: [[7, '?']] }` (`zeige`: Nummer oder `[Nummer, Text]`; `marken`: Raute mit Text darüber, auch zwischen zwei Strichen: `[[2.5, '?']]`)
- `bau` Würfelgebäude: `{ plan: [[Höhen hintere Reihe], …, [Höhen vordere Reihe]], c }` (beschriftet „vorn“ unten links; `vorn: false` schaltet das ab)

Bewährte ältere Arten (Angaben im Quelltext nachlesen, bevor du sie benutzt): `big` (`big('7 + 8')`, `big(['Zeile 1', 'Zeile 2'])`, `[…]` färbt ein), `tabelle` (`tab([Kopf], [Zeile], …)`), `nl` Zahlenstrahl (`{ k: 'nl', min, max, step, marks: { 34: '34' } }`), `model` (Ganzes und Teile: `{ k: 'model', total: '12', parts: ['7', '?'] }`), `strich` Strichliste (`{ k: 'strich', rows: [['Hund', 7], …] }`), `chart` Säulendiagramm (`{ k: 'chart', vals: [4, 7, 2], labels: ['Hund', 'Katze', 'Fisch'], max: 10 }`), `reihe` Zahlenfolge, `solid` (Körper: quader, pyramide, kegel, zylinder, kugel, dreiecksprisma, prisma6), `figur` (Vielecke im Gitter), `rects`, `balls` (Kugeln im Beutel), `wheel` (Glücksrad), `baum`, `kids`, `zitat` (Sprechblase), `torte`. Für Uhren immer `uhr` nehmen, nicht das ältere `clock` (das ist für Winkel).

Mitmach-Aufgabentypen (`T(type, q, hint, why, {…})`):
- `lege`: `{ n: 10|20, start, answer }` Plättchen legen oder wegnehmen (answer ≠ start)
- `uhr`: `{ h, m, schritt: 1|5|15|30|60, start: [12, 0] }` Uhr stellen (m muss Vielfaches von schritt sein; bei `schritt: 1` gibt es Knöpfe für 5 Minuten und 1 Minute)
- `zahle`: `{ betrag (in Cent), muenzen: [..], anzahl? , solution? }` mit Geld bezahlen; `anzahl` nur angeben, wenn es die kleinstmögliche Stückzahl ist (sonst `solution: [..]` mitgeben)
- `male`: `{ w, h, zellen, answer: [[x, y], …] | anzahl, achse, namen }` Kästchen anmalen (Spiegeln, Fläche, Planquadrat)
- ältere: `hundred`, `line` (Zahlenstrahl), `pick`, `paare`, `folge`, `stacks`, `tabelle`, `rect`, `mirror`, `netz`, `wheel`, `balance`, `baum` … Angaben in `js/widgets.js`/`js/lab.js` und Prüfregeln in `tests/content.test.js` nachlesen.

## Der Maßstab für den Inhalt (das Wichtigste)

1. **Roter Faden und Warum.** Szene 1 des Clips sagt mit einer kleinen Alltagsszene, worum es geht. Jede Szene baut auf der vorigen auf. Nichts fällt vom Himmel: Ein neues Wort, ein neues Zeichen, eine Regel wird erst gezeigt, dann benannt. Das Kind soll am Ende wissen, **warum** es so ist, nicht nur wie es geht. Prüffrage an dich selbst: Versteht das ein Kind, das dieses Thema zum allerersten Mal sieht und nur zuhört und aufs Bild schaut?
2. **Vom Handeln zum Bild zum Zeichen.** Erst Dinge und Material (Plättchen, Zehnerstangen, Geld, Uhr), dann das Bild, dann die Rechnung. Das Bild zeigt genau das, was der Satz daneben sagt, mit denselben Zahlen.
3. **Sprache nach Klasse.**
   - Klasse 1 und 2: Sätze mit höchstens etwa 8 Wörtern. Alltagswörter. "plus, minus, mal, geteilt", nicht "addieren". Zahlen als Ziffern. Keine Nebensätze, keine Klammern. Fachwörter aus dem Lehrplan (Zehner, Einer, Vorgänger, Nachfolger, verdoppeln, Tauschaufgabe …) einmal zeigen und dann benutzen. Fragen so stellen, dass sie auch nur gehört Sinn ergeben.
   - Klasse 3 und 4: kurze klare Sätze, Fachwörter des Lehrplans einführen (addieren, subtrahieren, multiplizieren, dividieren, Summe, Differenz, Überschlag, Umfang, Flächeninhalt …) und dann benutzen.
4. **Zahlenraum einhalten:** Klasse 1 bis 20, Klasse 2 bis 100, Klasse 3 bis 1000, Klasse 4 bis 1 000 000. Kein Stoff aus späteren Klassen (keine negativen Zahlen, keine Brüche außer "die Hälfte"/"ein Viertel" im Alltag, Kommazahlen nur bei Größen ab Klasse 3 wie im Lehrplan).
5. **ADHS-Vorgabe:** eine Sache je Aufgabe, eine Frage je Satz, höchstens drei Antwortmöglichkeiten, kein Zeitdruck ("schnell", "beeil dich" kommt nicht vor), kein Beschämen ("leicht", "einfach", "das weiß doch jeder" kommt nicht vor). Freundlich, konkret, ruhig. Abwechslung bei Namen und Dingen (Mia, Ben, Ali, Lena, Noah, Ida, Emil, Sara …).
6. **Stimmt alles?** Jede Zahl im Text, im Bild, in der Antwort, in `why`, in `fallen` und `schritte` nachrechnen. Die Fallen müssen echte, typische Denkfehler der Altersstufe sein (z. B. Zahlendreher 34/43, beim Übertrag die 1 vergessen, weiterzählen ab der falschen Zahl, Minuten- und Stundenzeiger verwechselt, Umfang statt Fläche), nicht irgendwelche Zahlen.
7. **Generatoren mit Verstand:** Stufe 1 ist der Kern der Fertigkeit im kleinsten Fall, Stufe 3 die anspruchsvolle Variante (größere Zahlen im Zahlenraum, Lücke an anderer Stelle, eingekleidet). Verschiedene Generatoren fragen dieselbe Fertigkeit auf verschiedene Weise ab (rechnen, Bild deuten, Fehler finden, Geschichte). Wo es sinnvoll ist, ein Bild mitgeben; in Klasse 1 und 2 fast immer.

## Schreibweisen (fest, damit alles zusammenpasst und vorgelesen werden kann)

- Rechenzeichen mit Leerzeichen: `7 + 8 = 15`, `13 − 5` (echtes Minus U+2212, kein Bindestrich), `3 · 4`, `12 : 4`, `17 : 5 = 3 Rest 2`, `5 < 7`, `7 > 5` (immer Leerzeichen um < und >).
- Platzhalter: `▢` (wird als "Kästchen" vorgelesen), z. B. `7 + ▢ = 10`.
- Dezimalkomma, nie Punkt: `1,50 €`. Der Test lehnt `1.5` im Text ab. Cent: `35 ct`. Große Zahlen mit Leerzeichen: `12 500` (`Werk.tsd(n)`).
- Einheiten mit Leerzeichen und abgekürzt: `4 cm`, `2 m`, `3 km`, `5 mm`, `2 kg`, `500 g`, `3 t`, `1 l`, `750 ml`, `2 h`, `30 min`, `40 s`. In Klasse 1 und 2 im Fließtext lieber ausschreiben ("4 Zentimeter").
- Uhrzeit: `7:30 Uhr`, gesprochen "halb 8", "Viertel nach 7", "Viertel vor 8" (nicht "viertel 8").
- Stellen im Fließtext ausschreiben: "3 Zehner und 4 Einer" (Abkürzungen Z, E, H, T nur in Bildern und Tabellen).
- Schriftliches Subtrahieren: **Abziehen mit Entbündeln** ("3 − 7 geht nicht. Ich hole einen Zehner: 13 − 7 = 6."), so wie in Klasse 5 (`js/fertig/f5a.js`, `rechnen.plusminus`). Schriftliches Teilen mit `:`. Malnehmen mit `·`.
- Texte in `"` oder `'` ohne HTML. Hervorhebung nur in `big` mit `[…]`.
- Keine Emojis.

## Prüfen, bevor du fertig bist (alles muss grün sein)

```bash
cd /Users/tobias-benediktblask/brilliant
KURSE=kurs1,kurs2 node --test tests/fertig.test.js 2>&1 | grep -E "^not ok|^# (pass|fail)|Error|statt höchstens" | head -40
node --test tests/content.test.js 2>&1 | grep -E "^not ok|^# (pass|fail)" | head
node tests/bildprobe.js kurs1 kurs2        # zeichnet jedes Bild und jede Aufgabe ohne Browser, muss "0 Fehler" melden
node --test tests/lernen.test.js 2>&1 | grep -A12 "not ok .*Vorlesen"   # deine Kurstexte müssen vorlesbar sein
```

(Andere Tests dürfen rot sein, solange andere Agenten noch schreiben: "noch kein Inhalt" bei fremden Kursen, "Kopfübung", "Einstufung" gehen dich nichts an. Fehler in **deinen** Kursen gehen dich an.) Für Einzelheiten eines Fehlers den Filter weglassen. Benutze keinen Browser.

Lies danach alles noch einmal am Stück durch, als wärst du das Kind: Clip für Clip, Erklärweg für Erklärweg. Rechne dabei jede Zahl nach. Lass dir zum Gegenprüfen ruhig mit `node -e` Beispielaufgaben aus deinen Generatoren ausgeben (alle drei Stufen) und lies sie.

## Abschlussbericht (kurz)

Welche Dateien, wie viele Fertigkeiten, Testergebnis (die Zeilen `# pass/# fail` und die Zeile der Bildprobe), was dir gefehlt hat oder unsicher ist (z. B. fehlende Bildart, fachdidaktische Entscheidung, die ich kennen sollte).

Farben im Text: Nenne eine Farbe nur, wenn das Bild sie wirklich so zeigt. `figur` füllt blass (gelb ist auf der gelben Erklärkarte unsichtbar): für farbig Genanntes dort `green`, `pink` oder `blau` nehmen.
