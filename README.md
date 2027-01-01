# Tüftelheft

Mathe zum Anfassen nach dem Kerncurriculum Niedersachsen, von Klasse 1 bis 10 (Grundschule Klasse 1 bis 4, Gymnasium Klasse 5 bis 10): 57 Kurse, 171 Lektionen, 684 Aufgaben. Dazu 392 einzelne Fertigkeiten (162 davon für die Grundschule), jede mit Kurzclip, zwei Erklärwegen und Übungen in drei Stufen, die immer neue Zahlen bekommen. Für Mac, iPhone und iPad.

## Starten

- **Mac:** `Tüftelheft.app` öffnen. Nach Änderungen neu bauen mit `./app/bauen.sh`.
- **iPhone und iPad:** `app/Tueftelheft.xcodeproj` in Xcode öffnen, unter „Signing & Capabilities“ das eigene Team wählen, Gerät auswählen, auf Start drücken.
- **Browser:** `index.html` öffnen oder `python3 tests/server.py` starten.
- **Web-App (ohne Xcode, für jedes Gerät):** `node werkzeug/webapp.js` baut den Ordner `webapp/`. Zum Ausprobieren `python3 tests/server.py webapp 8765` starten. Für echte Geräte den Ordner auf einen Webspace mit https legen. Auf dem iPhone in Safari „Teilen → Zum Home-Bildschirm“ wählen, dann startet die Seite im Vollbild wie eine App. Die App selbst läuft danach ohne Internet, dazu jeder Clip, der schon einmal lief; unter „Profil → Für Eltern → Dieses Gerät“ lassen sich alle Clips laden. In dieser Fassung liegt der Lernstand nur im jeweiligen Browser, und KI-Hilfe gibt es nicht.
- **Web-App mit Familienkonto:** läuft auf einem eigenen Server mit Anmeldung, Abgleich zwischen Geräten und KI-Hilfe, siehe „Server“.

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
- **Claude über den Server (Web-App mit Familienkonto):** aus, bis Eltern es unter `/konto` einschalten. Der Schlüssel für OpenRouter liegt nur auf dem Server. Übertragen wird dasselbe wie oben, nie der Name.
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
| `server/`, `Dockerfile`, `railway.json` | Server der Web-App mit Familienkonto |
| `js/konto.js`, `js/abgleich.js` | Abgleich auf dem Gerät und Zusammenführen zweier Lernstände |

Der Lernstand bleibt auf dem Gerät, auf dem Mac in `~/Library/Application Support/Tueftelheft/lernstand.json`. Nur die Web-App mit Familienkonto speichert ihn zusätzlich auf dem Server.

## Server

Ein Elternteil meldet jedes Gerät einmal über Clerk an (`/anmelden`). Danach erkennt der Server das Gerät an einem eigenen Cookie, und die Kinder müssen sich nie anmelden. Die App lernt auch ohne Internet weiter und gleicht später ab, nie mitten in einer Aufgabe. Haben zwei Geräte gleichzeitig gelernt, zählt beides. Unter `/konto` sehen Eltern die Geräte, schalten die KI-Hilfe, laden die Daten herunter oder löschen alles; das verlangt jedes Mal eine frische Anmeldung.

- **Betrieb:** Railway, Projekt `tueftelheft` mit den Diensten `web` und `Postgres`. Railway baut aus dem `Dockerfile`.
- **Achtung beim Ausliefern:** Baut Railway ohne das `Dockerfile` (im Protokoll steht dann „Railpack“), steht die App ohne Anmeldung offen im Netz. Darum ist bei `web` die Variable `RAILWAY_DOCKERFILE_PATH=Dockerfile` gesetzt. Wegen der Größe von `ton/` scheitert `railway up` mit allen Clips.
- **Einstellungen:** `DATABASE_URL`, `CLERK_SECRET_KEY`, `CLERK_PUBLISHABLE_KEY`, für die KI `OPENROUTER_API_KEY`. Wahlweise `KI_MODELL`, `KI_LIMIT_FAMILIE` (60 am Tag), `KI_LIMIT_GESAMT` (300 am Tag), `URSPRUNG` (die Adresse, falls es eine eigene Domain gibt).
- **Auf dem eigenen Rechner:** in `server/` einmal `npm install`, dann `node werkzeug/webapp.js --konto` und `node --env-file=server/.env server/start.js --lokal`. Die Datenbank liegt dabei im Speicher und ist nach dem Beenden leer.
- **Sicherungen:** Die Tabelle `staende` hält je Familie einen Stand pro Tag, 14 Tage lang. Zurückspielen geht nur von Hand.
- **Vor der Öffnung für andere Familien:** eigene Domain und Clerk-Produktivinstanz, Impressum, Datenschutzerklärung. Bis dahin kommen neue Konten nur über eine Einladung herein.

## Clip-Stimme ändern

Die Stimme ist „Arthur (MPCM)“ von ElevenLabs, erzeugt über Higgsfield. `werkzeug/sprechtext.js` schreibt die Clip-Texte so um, wie sie gesprochen werden. Neue Aufnahmen kommen als `roh/<fertigkeit>.mp3` in einen Arbeitsordner, `werkzeug/schnitt.py` hört sie mit Whisper gegen, schneidet sie in Sätze und schreibt `ton/` und `js/ton.js`. Fehlt eine Aufnahme, spricht die Stimme des Geräts. Wer einen Clip-Text ändert, muss ihn neu aufnehmen. Für einzelne geänderte Sätze reicht `werkzeug/nachsprechen.py`: Es setzt neue Satzaufnahmen in die vorhandene Tondatei ein. Sind viele Clips betroffen, plant `werkzeug/teilaufnahme.py plan` je Clip eine Aufnahme nur mit den neuen Sätzen, und `teilaufnahme.py schnitt` schneidet sie für `nachsprechen.py` zu. `werkzeug/gegenhoeren.py` hört die fertigen Tondateien mit Whisper gegen und meldet, wo etwas anderes gesprochen wird als im Text steht oder eine Satzgrenze nicht in einer Pause liegt. `werkzeug/abschnitte.py` schneidet danach jeden Satzabschnitt einzeln aus und hört ihn gegen: Es findet Grenzen, die eine Pause zu früh oder zu spät liegen (die Wortzeiten von Whisper können driften, `schnitt.py` merkt das nicht immer); solche Grenzen setzt man in `js/ton.js` von Hand auf die richtige Pause. `werkzeug/clips.js` druckt alle Clips als Text, `werkzeug/bogen.html` zeigt ihre Bilder als Bogen, `werkzeug/aufgaben.js` zieht Beispielaufgaben zum Gegenlesen.

## Testen

`node --test tests/*.test.js` prüft alle Aufgaben, Übungen und die Lernlogik, `node --test server/test/*.test.js` den Server. `tests/galerie.html` zeigt jede Aufgabe, dort prüfen `await pruefeAlles()` und `await pruefeFertig()` in der Konsole die Darstellung. `pruefeAlles()` braucht dafür ein Fenster in Telefonbreite (unter 600 px), sonst greifen die Telefon-Regeln der Tabellen nicht und es meldet Scheinbefunde. `tests/galerie.html#clip/linear` zeigt alle Clip-Szenen eines Kurses, `#zeig/linear` beide Erklärwege. `tests/grund.html` zeigt jede Bildart der Grundschule. `node tests/bildprobe.js [kurs …]` zeichnet ohne Browser jedes Bild und jede Übungsaufgabe einmal und meldet Abstürze.

`tests/dauerlauf.js` spielt alle Fertigkeiten in der Browserkonsole von `index.html` durch, mit vielen falschen Antworten und Hilfe: `await import('./tests/dauerlauf.js'); await dauerlauf()`. Zieh- und Tippaufgaben im Gitter bleiben dabei offen, die prüft man von Hand.
