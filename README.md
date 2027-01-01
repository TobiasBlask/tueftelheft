# Tüftelheft

Mathe zum Anfassen nach dem Kerncurriculum Niedersachsen, von Klasse 1 bis 10 (Grundschule Klasse 1 bis 4, Gymnasium Klasse 5 bis 10): 57 Kurse, 171 Lektionen, 684 Aufgaben. Dazu 392 einzelne Fertigkeiten (162 davon für die Grundschule), jede mit Kurzclip, zwei Erklärwegen und Übungen in drei Stufen, die immer neue Zahlen bekommen. Für Mac, iPhone und iPad.

## Starten

- **Mac:** `Tüftelheft.app` öffnen. Nach Änderungen neu bauen mit `./app/bauen.sh`.
- **iPhone und iPad:** `app/Tueftelheft.xcodeproj` in Xcode öffnen, unter „Signing & Capabilities“ das eigene Team wählen, Gerät auswählen, auf Start drücken.
- **Browser:** `index.html` öffnen oder `python3 tests/server.py` starten.
- **Web-App (ohne Xcode, für jedes Gerät):** `node werkzeug/webapp.js` baut den Ordner `webapp/`. Zum Ausprobieren `python3 tests/server.py webapp 8765` starten. Für echte Geräte den Ordner auf einen Webspace mit https legen. Auf dem iPhone in Safari „Teilen → Zum Home-Bildschirm“ wählen, dann startet die Seite im Vollbild wie eine App. Die App selbst läuft danach ohne Internet, dazu jeder Clip, der schon einmal lief; unter „Profil → Für Eltern → Dieses Gerät“ lassen sich alle Clips laden. Der Lernstand liegt nur im jeweiligen Browser. KI-Hilfe gibt es im Browser nicht.

## Oberste Regel: Es muss für Kinder mit ADHS funktionieren

- Pro Bildschirm eine Sache und ein großer Knopf, höchstens drei Dinge zur Auswahl.
- Jede gelöste Aufgabe wird sofort belohnt: Ein Stück des Überraschungsbildes erscheint.
- Runden mit drei oder vier Aufgaben. Aufhören geht jederzeit, weiter geht es an derselben Stelle.
- Kein Zeitdruck bei Aufgaben, nichts geht verloren. Tagesziel und Serie gibt es nur in der Klausur-Mission, und dort verzeihen sie Aussetzer.
- Tipp nach dem ersten Fehlversuch, Lösung ab dem zweiten. Vorlesen auf Knopfdruck oder immer.
- Kurze Fragen (höchstens 130 Zeichen, wird getestet).
- Klasse 1 und 2: Die App liest von sich aus vor, weil viele Kinder dort noch nicht sicher lesen (abschaltbar im Profil).

## So lernt die App das Kind kennen

- **Einstieg:** höchstens zwölf Fragen in Blöcken zu vier. Jede Antwort verändert die Einschätzung, auch für verwandte Fertigkeiten.
- **Lernweg:** Wackelt eine Grundlage, kommt sie vor dem neuen Thema dran.
- **Denkfehler:** Falsche Antworten verraten oft, was schiefging. Die App sagt es dem Kind sofort und sammelt es für die Elternseite.
- **Erklären:** Kurzclip oder Schritt für Schritt. Die App merkt sich, womit das Kind danach besser zurechtkommt.
- **Clips:** Hochformat, ein Gedanke je Szene, Untertitel, aufgenommene Stimme, nach jedem Satz Zeit zum Ansehen, eine Mitmachfrage. Im Profil gibt es auch ein flotteres Tempo. Danach folgt sofort die Aufgabe, kein endloses Weiterscrollen.

## Klausur-Mission: Geld verdienen

Eltern richten sie unter Profil → Für Eltern ein, geschützt mit einer eigenen PIN: Termin der Arbeit, Themen, Minuten am Tag, Geld je Lerntag und für die Prüfung. Die App nennt vorher den Höchstbetrag. Sie überweist nichts, sie führt nur Buch.

- **Tag geschafft:** eingestellte Zeit plus gelöste Aufgaben (eine je drei Minuten). Die Zeit zählt nur, solange das Kind etwas tut. Angesehene Lösungen zählen nicht.
- **Serie:** Jeder fünfte Tag zählt doppelt und bringt einen Joker. Ein verpasster Tag kostet einen Joker, ohne Joker halbiert sich die Serie. Verdientes Geld bleibt immer.
- **Punkte:** höchstens 50 je Fertigkeit, davon 30 am Tag. Leichtes endlos zu wiederholen bringt also nichts.
- **Prüfung:** öffnet sich mit 80 % der Punkte und rund 60 % der Lerntage (höchstens 12). 8 bis 12 Aufgaben ohne Tipps, drei Viertel müssen stimmen. Wer es verfehlt, übt die fehlenden Themen und bekommt sofort eine neue Chance.
- **PIN vergessen:** lässt sich zurücksetzen, das steht dann sichtbar im Geldverlauf.

## KI

Die App rechnet selbst, die KI erklärt nur. Es gibt keinen offenen Chat. Ohne KI funktioniert alles andere genauso.

- **Apple Intelligence (Standard):** auf dem Gerät, kostenlos, ohne Internet. Braucht iOS 26 oder macOS 26 und ein passendes Gerät.
- **Claude (aus, bis Eltern es einschalten):** Profil → Für Eltern → KI-Hilfe. Braucht einen eigenen API-Schlüssel, er liegt nur im Schlüsselbund. Übertragen werden Aufgabe, Antwort, getippte Rückfragen des Kindes, Klasse, Lieblingsthema und Hausaufgabenfotos, nie der Name. Höchstens 60 Anfragen am Tag. Anthropic bewahrt die Daten bei diesem Modell 30 Tage auf.
- **Rückfragen:** Nach jedem Tipp und jeder Erklärung steht „Frage dazu?“. Ohne KI führt das zu „Erklär es mir anders“, „Zeig mir ein Beispiel“ und zum Clip der passenden Fertigkeit, auch in Kurs-Lektionen. Mit KI kann das Kind eine eigene Frage zu genau dieser Aufgabe tippen, höchstens drei je Aufgabe. Die App rechnet jede Antwort nach, zeigt vor dem Lösen kein Ergebnis und weist Fragen ab, die nicht zur Aufgabe gehören. Einen freien Chat gibt es nicht.

## Aufbau

| Ort | Inhalt |
| --- | --- |
| `js/content.js`, `js/kurse*.js` | Kurse und Aufgaben (`js/kurse14.js`: Klasse 1 bis 4) |
| `js/lehrplan.js` | Zuordnung zum Kerncurriculum, Voraussetzungen |
| `js/fertig.js`, `js/fertig/*.js` | Fertigkeiten: Clips, Erklärungen, Aufgaben, Denkfehler (`f1a.js` bis `f4c.js`: Klasse 1 bis 4) |
| `js/modell.js` | Einschätzung, Diagnose, Lernweg |
| `js/clip.js`, `js/training.js` | Clip-Player, Training, Einstieg, Elternseite |
| `js/mission.js`, `js/missionsicht.js` | Klausur-Mission: Regeln und Oberfläche |
| `js/aufnahme.js`, `js/ton.js`, `ton/` | Aufgenommene Clip-Stimme |
| `werkzeug/` | Sprechertexte erzeugen, Aufnahmen prüfen und schneiden |
| `werkzeug/grundschule/` | Schreib- und Prüfauftrag, nach denen die Inhalte für Klasse 1 bis 4 entstanden sind |
| `js/ki.js`, `app/Tueftelheft/KI.swift`, `Eltern.swift` | KI-Hilfe und ihre Einstellungen |
| `js/generatoren.js` | Übungsaufgaben in drei Stufen |
| `js/lernen.js` | Können, Wiederholung, Empfehlung, Profile |
| `js/widgets.js`, `js/lab.js`, `js/pics.js` | Bausteine zum Anfassen und Bilder |
| `js/grund.js` | Bilder und Bausteine der Grundschule: Zehnerfeld, Hände, Zehnermaterial, Uhr, Geld, Rechenstrich, Kästchenrechnung, Würfelgebäude |
| `js/kritzel.js`, `js/kunst.js`, `js/vorlesen.js` | Überraschungsbilder, Zeichnungen, Sprachausgabe |
| `js/app.js`, `styles.css` | Oberfläche |
| `app/` | Hülle für Mac und iOS |

Der Lernstand bleibt auf dem Gerät, auf dem Mac in `~/Library/Application Support/Tueftelheft/lernstand.json`.

## Clip-Stimme ändern

Die Stimme ist „Arthur (MPCM)“ von ElevenLabs, erzeugt über Higgsfield. `werkzeug/sprechtext.js` schreibt die Clip-Texte so um, wie sie gesprochen werden. Neue Aufnahmen kommen als `roh/<fertigkeit>.mp3` in einen Arbeitsordner, `werkzeug/schnitt.py` hört sie mit Whisper gegen, schneidet sie in Sätze und schreibt `ton/` und `js/ton.js`. Fehlt eine Aufnahme, spricht die Stimme des Geräts. Wer einen Clip-Text ändert, muss ihn neu aufnehmen. Für einzelne geänderte Sätze reicht `werkzeug/nachsprechen.py`: Es setzt neue Satzaufnahmen in die vorhandene Tondatei ein. Sind viele Clips betroffen, plant `werkzeug/teilaufnahme.py plan` je Clip eine Aufnahme nur mit den neuen Sätzen, und `teilaufnahme.py schnitt` schneidet sie für `nachsprechen.py` zu. `werkzeug/gegenhoeren.py` hört die fertigen Tondateien mit Whisper gegen und meldet, wo etwas anderes gesprochen wird als im Text steht oder eine Satzgrenze nicht in einer Pause liegt. `werkzeug/abschnitte.py` schneidet danach jeden Satzabschnitt einzeln aus und hört ihn gegen: Es findet Grenzen, die eine Pause zu früh oder zu spät liegen (die Wortzeiten von Whisper können driften, `schnitt.py` merkt das nicht immer); solche Grenzen setzt man in `js/ton.js` von Hand auf die richtige Pause. `werkzeug/clips.js` druckt alle Clips als Text, `werkzeug/bogen.html` zeigt ihre Bilder als Bogen, `werkzeug/aufgaben.js` zieht Beispielaufgaben zum Gegenlesen.

## Testen

`node --test tests/*.test.js` prüft alle Aufgaben, Übungen und die Lernlogik. `tests/galerie.html` zeigt jede Aufgabe, dort prüfen `await pruefeAlles()` und `await pruefeFertig()` in der Konsole die Darstellung. `pruefeAlles()` braucht dafür ein Fenster in Telefonbreite (unter 600 px), sonst greifen die Telefon-Regeln der Tabellen nicht und es meldet Scheinbefunde. `tests/galerie.html#clip/linear` zeigt alle Clip-Szenen eines Kurses, `#zeig/linear` beide Erklärwege. `tests/grund.html` zeigt jede Bildart der Grundschule. `node tests/bildprobe.js [kurs …]` zeichnet ohne Browser jedes Bild und jede Übungsaufgabe einmal und meldet Abstürze.

`tests/dauerlauf.js` spielt alle Fertigkeiten in der Browserkonsole von `index.html` durch, mit vielen falschen Antworten und Hilfe: `await import('./tests/dauerlauf.js'); await dauerlauf()`. Zieh- und Tippaufgaben im Gitter bleiben dabei offen, die prüft man von Hand.
