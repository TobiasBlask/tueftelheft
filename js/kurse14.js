// Kurse der Grundschule (Klasse 1 bis 4) nach dem Kerncurriculum Niedersachsen. Die Fertigkeiten dazu stehen in js/fertig/f1a.js bis f4c.js.

// Kurse Klasse 1: Zahlen bis 20, Formen
(() => {
  const { C, N, T, kurs } = Bau;
  const feld = (rot, blau = 0) => ({ k: 'feld', rot, blau });
  const model = (total, ...parts) => ({ k: 'model', total: `${total}`, parts: parts.map(String) });
  const fo = (...list) => ({ k: 'formen', list, pro: list.length }), F = (f, c, cap) => ({ f, c, ...(cap ? { cap } : {}) });
  const ort = (w, h, dinge, zellen = []) => ({ k: 'raster', w, h, dinge, zellen });
  const KREUZ = ort(3, 3, [[1, 0, 'ball'], [1, 1, 'stern', 'orange'], [1, 2, 'fisch', 'blau'], [0, 1, 'haus', 'pink'], [2, 1, 'apfel', 'rot']]);
  const K = F('kreis', 'rot'), D = F('dreieck', 'gelb'), V = F('quadrat', 'blau'), ROT = F('kreis', 'rot'), BLAU = F('kreis', 'blau'), LUECKE = { f: 'frage' };

  kurs('zahlen20', 'yellow', 'Zahlen bis 20', 'Zählen, zerlegen, vergleichen',
    ['Zählen und vergleichen',
      T('lege', 'Lege 6 Plättchen ins Feld.', 'Tippe ein Kästchen nach dem anderen an. Zähle laut mit.', 'Vor der Lücke liegen 5, dahinter liegt 1. Zusammen sind es 6 Plättchen.', { n: 10, answer: 6 }),
      N('Wie viele Plättchen liegen im Feld?', 8, '', 'Bis zur Lücke ist alles voll. Das sind 5. Wie viele liegen dahinter?', 'Vor der Lücke liegen 5, dahinter 3. 5 und 3 sind 8. So musst du nicht einzeln zählen.', feld(8)),
      C('Mia hat 5 Sterne. Ben hat 7 Sterne. Wer hat mehr?', ['Mia', 'Ben', 'beide gleich viele'], 1, 'Der obere Kasten gehört Mia. Der untere gehört Ben. Wo bleiben Sterne übrig?', 'Bei Ben bleiben 2 Sterne übrig. Ben hat mehr. 7 ist größer als 5.', { k: 'punkte', gruppen: [5, 7], was: 'stern', c: 'gelb' }),
      N('Emil wohnt in Haus 8. Welche Nummer hat das Haus danach?', 9, '', 'Die Zahl danach heißt Nachfolger. Sie ist 1 größer.', 'Nach der 8 kommt die 9. Der Nachfolger ist immer 1 größer.', { k: 'raster', w: 3, h: 2, label: 'Drei Häuser. Sie haben die Nummern 7, 8 und ein Fragezeichen.', dinge: [[0, 0, 'haus', 'gelb'], [1, 0, 'haus', 'rot'], [2, 0, 'haus', 'gelb'], [0, 1, '7'], [1, 1, '8'], [2, 1, '?']] })],
    ['Zahlen zerlegen',
      T('lege', 'Hier liegen 4 Plättchen. Lege dazu, bis es 7 sind.', '4 rote liegen schon. Lege blaue dazu. Zähle von 4 weiter: 5, 6, 7.', 'Du hast 3 blaue dazugelegt. 7 ist 4 und 3.', { n: 10, start: 4, answer: 7, pic: model(7, 4, '?') }),
      N('6 ist 2 und ▢. Welche Zahl fehlt?', 4, '', 'Zähle von 2 weiter bis 6. Wie viele Schritte sind das?', '2 und 4 sind zusammen 6. Also fehlt die 4.', model(6, 2, '?')),
      T('paare', 'Welche zwei Zahlen sind zusammen 10? Verbinde.', 'Solche Zahlen heißen Partner zur 10. Sie füllen zusammen genau ein Zehnerfeld.', '1 und 9, 2 und 8, 3 und 7, 4 und 6: Jedes Paar ist zusammen 10.', { pairs: [['1', '9'], ['2', '8'], ['3', '7'], ['4', '6']] }),
      N('In den Karton passen 10 Eier. 6 sind drin. Wie viele passen noch hinein?', 4, '', 'Bis zur Lücke ist alles voll. Schau auf die leeren Plätze dahinter.', '6 und 4 sind zusammen 10. Es passen noch 4 Eier hinein.', feld(6))],
    ['Bis 20',
      T('lege', 'Lege 13 Plättchen.', 'Mach zuerst die obere Reihe voll. Das ist 1 Zehner.', '13 ist 1 Zehner und 3 Einer. Oben liegen 10, unten 3.', { n: 20, answer: 13 }),
      N('1 Zehner und 6 Einer. Welche Zahl ist das?', 16, '', 'Die lange Stange ist 1 Zehner, also 10. Die kleinen Würfel sind Einer.', '10 und 6 sind 16. Du schreibst erst die 1 für den Zehner, dann die 6.', { k: 'dienes', z: 1, e: 6 }),
      T('line', 'Schiebe den Punkt auf die 14.', 'Such zuerst die 10. Die 14 liegt rechts davon.', 'Von der 10 aus sind es 4 Striche nach rechts: 11, 12, 13, 14.', { min: 0, max: 20, steps: 20, answer: 14 }),
      N('Sara hat 7 Murmeln. Noah hat doppelt so viele. Wie viele hat Noah?', 14, '', 'Doppelt so viele heißt: 7 und noch einmal 7.', '7 und 7: 5 und 5 sind 10, 2 und 2 sind 4. Zusammen sind es 14.', { k: 'punkte', feld: [2, 7], zeilenstrich: 1, spaltenstrich: 5, c: 'orange', c2: 'orange' })]);

  kurs('formen1', 'blue', 'Formen und Muster', 'Schauen, benennen, fortsetzen',
    ['Wo ist was?',
      C('Was ist über dem Stern?', ['der Ball', 'der Fisch', 'das Haus'], 0, 'Such zuerst den Stern. Über heißt: weiter oben.', 'Der Ball ist über dem Stern. Der Fisch ist darunter.', KREUZ),
      C('Was ist rechts vom Stern?', ['das Haus', 'der Apfel', 'der Ball'], 1, 'Rechts ist die Seite von deiner rechten Hand.', 'Der Apfel ist rechts vom Stern. Das Haus ist auf der anderen Seite, also links.', KREUZ),
      T('male', 'Male das Kästchen links neben dem Baum an.', 'Links ist die Seite von deiner linken Hand.', 'Links neben heißt: 1 Kästchen weiter zur linken Hand.', { w: 3, h: 3, dinge: [[1, 1, 'baum']], answer: [[0, 1]] }),
      N('Wie viele Äpfel sind rechts vom Haus?', 3, '', 'Such zuerst das Haus. Zähle dann nur auf der rechten Seite.', 'Rechts vom Haus zählst du 3 Äpfel. Links sind es 2.', ort(6, 1, [[0, 0, 'apfel', 'rot'], [1, 0, 'apfel', 'rot'], [2, 0, 'haus', 'pink'], [3, 0, 'apfel', 'rot'], [4, 0, 'apfel', 'rot'], [5, 0, 'apfel', 'rot']]))],
    ['Formen und Körper',
      N('Wie viele Ecken hat das Dreieck?', 3, 'Ecken', 'Leg den Finger auf eine Ecke. Zähle von dort einmal ganz herum.', 'Einmal herum gezählt sind es 3 Ecken. Daher hat das Dreieck seinen Namen.', fo(F('dreieck', 'gelb'))),
      C('Welche Form ist ein Viereck?', ['A', 'B', 'C'], 1, 'Ein Viereck hat 4 Ecken. Zähle bei jeder Form nach.', 'Form B hat 4 Ecken. Sie ist ein Viereck, auch wenn sie schief aussieht. A ist ein Kreis, C ein Dreieck.', fo(F('kreis', 'rot', 'A'), F('trapez', 'lila', 'B'), F('dreieck', 'gelb', 'C'))),
      T('male', 'Eine Seite ist schon blau. Male das Quadrat fertig.', 'Beim Quadrat sind alle Seiten gleich lang. Die blaue Seite ist 3 Kästchen lang.', 'Beim Quadrat sind alle Seiten gleich lang. Es ist 3 breit, also auch 3 hoch.', { w: 4, h: 4, zellen: [[0, 3, 'blau'], [1, 3, 'blau'], [2, 3, 'blau']], answer: [[0, 1], [1, 1], [2, 1], [0, 2], [1, 2], [2, 2]] }),
      C('Welcher Körper sieht aus wie eine Dose?', ['A', 'B', 'C'], 1, 'Hat eine Dose Ecken? Ist sie überall rund?', 'Körper B ist rund. Oben und unten ist er flach, wie eine Dose. So ein Körper heißt Zylinder.', { k: 'solid', list: [{ s: 'kugel', c: 'pink', cap: 'A' }, { s: 'zylinder', c: 'green', cap: 'B' }, { s: 'quader', a: 3, b: 1.5, c: 2, cap: 'C' }] })],
    ['Muster',
      C('Welche Farbe kommt als Nächstes?', ['Rot', 'Blau'], 0, 'Sag das Muster laut. Welches Stück kommt immer wieder?', 'Immer wieder kommt: Rot, Blau. Nach Blau kommt also Rot.', fo(ROT, BLAU, ROT, BLAU, ROT, BLAU, LUECKE)),
      C('Welche Form fehlt im Muster?', ['Kreis', 'Dreieck'], 0, 'Schau auf den Anfang. Welches Stück kommt immer wieder?', 'Immer wieder kommt: Kreis, Kreis, Dreieck. In die Lücke gehört ein Kreis.', fo(K, K, D, K, LUECKE, D, K, K)),
      T('male', 'Blau, blau, weiß. Male das Muster bis zum Ende weiter.', 'Sag das Muster laut: blau, blau, weiß. Was kommt nach Weiß?', 'Nach Weiß fängt das Stück neu an: blau, blau. Die letzten zwei Kästchen werden blau.', { w: 8, h: 1, zellen: [[0, 0, 'blau'], [1, 0, 'blau'], [3, 0, 'blau'], [4, 0, 'blau']], answer: [[6, 0], [7, 0]] }),
      // Unter jedem Teil steht seine Nummer. So sucht das Kind nur den Fehler und zählt nicht noch die Stelle ab.
      N('Ein Teil passt nicht ins Muster. Welche Nummer hat es?', 5, '', 'Sag das Muster vom Anfang laut. Wo stolperst du?', 'Immer wieder kommt: Kreis, Viereck. Bei Nummer 5 müsste ein Kreis stehen.', fo(...[K, V, K, V, V, V, K, V].map((x, i) => ({ ...x, cap: `${i + 1}` }))))]);
})();

// Kurse Klasse 1, Teil 2: Plus und Minus bis 20, Geld, Uhr, Strichlisten, Zufall
(() => {
  const { C, N, T, kurs } = Bau;
  const f10 = (rot, blau = 0, weg = 0) => ({ k: 'feld', n: 10, rot, blau, ...(weg ? { weg } : {}) }), f20 = (rot, blau = 0, weg = 0) => ({ k: 'feld', n: 20, rot, blau, ...(weg ? { weg } : {}) });
  const geld = (...list) => ({ k: 'geld', list }), uhr = h => ({ k: 'uhr', h, m: 0 }), kreise = (n, c) => Array(n).fill({ f: 'kreis', c });

  kurs('plus20', 'green', 'Plus und Minus bis 20', 'Dazulegen, wegnehmen, geschickt rechnen',
    ['Plus und Minus bis 10',
      T('lege', '4 + 3: Lege 3 Plättchen dazu.', 'Plus heißt: Es kommt etwas dazu. Tippe unter dem Feld auf plus.', '4 rote und 3 blaue sind zusammen 7. Also 4 + 3 = 7.', { n: 10, start: 4, answer: 7 }),
      N('Wie viel ist 5 + 4?', 9, '', 'Die 5 roten hast du schon. Zähle bei den blauen weiter.', '5 rote und 4 blaue Plättchen sind zusammen 9. Also 5 + 4 = 9.', f10(5, 4)),
      T('lege', '8 − 3: Nimm 3 Plättchen weg.', 'Minus heißt: Es geht etwas weg. Tippe unter dem Feld auf minus.', 'Von 8 gehen 3 weg. Es bleiben 5. Also 8 − 3 = 5.', { n: 10, start: 8, answer: 5 }),
      C('Im Korb liegen 9 Äpfel. Lena nimmt 2 heraus. Wie viele liegen noch im Korb?', ['7', '11', '8'], 0, 'Kommt etwas dazu oder geht etwas weg?', 'Es gehen 2 weg. Das ist minus: 9 − 2 = 7.', { k: 'punkte', n: 9, was: 'apfel', c: 'rot', weg: 2 })],
    ['Aufgaben-Familien',
      C('Lena sieht 2 + 5. Noah schaut von der anderen Seite. Welche Aufgabe sieht er?', ['5 − 2', '5 + 2', '2 + 2'], 1, 'Es sind dieselben Plättchen. Nur die Reihenfolge ist getauscht.', 'Noah sieht erst die 5 blauen, dann die 2 roten. Das ist die Tauschaufgabe 5 + 2. Es bleiben 7.', { k: 'formen', list: [...kreise(2, 'rot'), ...kreise(5, 'blau')] }),
      C('6 + 3 = 9. Welche Aufgabe macht das wieder rückgängig?', ['3 + 6 = 9', '6 − 3 = 3', '9 − 3 = 6'], 2, 'Umkehren heißt: Was dazukam, geht wieder weg.', 'Die 3 blauen gehen wieder weg. Du bist zurück bei 6. Die Umkehraufgabe heißt 9 − 3 = 6.', f10(6, 3, 3)),
      T('lege', 'Es liegen 6 Plättchen. Lege dazu, bis es 10 sind.', 'Zähle beim Legen mit. Nach 6 kommt 7.', 'Von 6 bis 10 fehlen 4. Also 6 + 4 = 10.', { n: 10, start: 6, answer: 10 }),
      N('Ida will 10 Sterne sammeln. 7 hat sie schon. Wie viele fehlen noch?', 3, '', 'Zähle von 7 weiter bis 10.', 'Von 7 bis 10 fehlen 3. Denn 7 + 3 = 10.', f10(7))],
    ['Über die 10',
      T('lege', '13 + 4: Lege 4 Plättchen dazu.', 'Schau auf die untere Reihe. Dort rechnest du 3 + 4.', '3 + 4 = 7. Mit dem Zehner oben sind es 17. Also 13 + 4 = 17.', { n: 20, start: 13, answer: 17 }),
      N('Wie viel ist 8 + 5?', 13, '', 'Fülle erst die obere Reihe bis zur 10. Was bleibt dann von der 5 übrig?', '8 + 2 = 10. Von der 5 bleiben noch 3. 10 + 3 = 13. Also 8 + 5 = 13.', f20(8, 5)),
      T('lege', '13 − 5: Nimm 5 Plättchen weg.', 'Räume erst die untere Reihe leer. Der Rest geht oben weg.', '13 − 3 = 10. Dann gehen oben noch 2 weg. Es bleiben 8. Also 13 − 5 = 8.', { n: 20, start: 13, answer: 8 }),
      N('Ben hat 7 Karten. Er bekommt 6 dazu. Wie viele Karten hat er jetzt?', 13, '', 'Es kommt etwas dazu. Rechne in zwei Schritten: erst bis zur 10.', 'Dazu heißt plus: 7 + 6. Erst 7 + 3 = 10, dann 10 + 3 = 13. Ben hat 13 Karten.', { k: 'model', total: '?', parts: ['7', '6'] })]);

  kurs('alltag1', 'pink', 'Geld, Uhr und Zufall', 'Bezahlen, Uhr lesen, vermuten',
    ['Euro und Cent',
      C('Was ist mehr wert?', ['5 Cent', '1 Euro'], 1, 'Schau erst auf das Zeichen. Steht da ct oder €?', 'Euro ist mehr wert als Cent. Darum ist 1 Euro mehr wert als 5 Cent.', geld(5, 100)),
      N('Wie viel Cent sind das?', 8, 'ct', 'Fang mit dem größten Wert an. Zähle dann weiter.', '5 + 2 + 1 = 8. Es sind 8 Cent.', geld(5, 2, 1)),
      T('zahle', 'Bezahle genau 7 Cent.', 'Fang mit dem größten Stück an, das passt.', '5 + 2 = 7. So legst du 7 Cent mit wenigen Stücken.', { betrag: 7, muenzen: [5, 2, 1] }),
      T('zahle', 'Ein Buch kostet 12 Euro. Bezahle genau.', 'Nimm zuerst den Schein mit der 10.', '10 + 2 = 12. So legst du 12 Euro mit wenigen Stücken.', { betrag: 1200, muenzen: [1000, 500, 200, 100] })],
    ['Die Uhr',
      C('Wie spät ist es?', ['4 Uhr', '12 Uhr', '5 Uhr'], 0,'Suche den kleinen Zeiger. Auf welche Zahl zeigt er?', 'Der große Zeiger steht auf der 12. Der kleine zeigt auf die 4. Es ist 4 Uhr.', uhr(4)),
      T('uhr', 'Stelle die Uhr auf 3 Uhr.', 'Tippe bei Stunde auf plus. Der kleine Zeiger wandert zur nächsten Zahl.', 'Bei 3 Uhr zeigt der kleine Zeiger auf die 3. Der große steht auf der 12.', { h: 3, m: 0, schritt: 60, start: [12, 0] }),
      C('Welche Uhr zeigt 8 Uhr?', ['A', 'B', 'C'], 2, 'Bei einer vollen Stunde steht der große Zeiger auf der 12. Der kleine zeigt die Stunde.', 'Schau auf Uhr C. Der große Zeiger steht auf der 12. Der kleine zeigt auf die 8. Bei Uhr A zeigt der große auf die 8.', { k: 'uhr', list: [{ h: 12, m: 40, cap: 'A' }, { h: 9, m: 0, cap: 'B' }, { h: 8, m: 0, cap: 'C' }] }),
      T('uhr', 'Um 7 Uhr steht Noah auf. Eine Stunde später geht er los. Wann ist das? Stelle die Uhr.', 'Eine Stunde später zeigt der kleine Zeiger auf die nächste Zahl.', 'Nach der 7 kommt die 8. Eine Stunde nach 7 Uhr ist es 8 Uhr.', { h: 8, m: 0, schritt: 60, start: [7, 0] })],
    ['Zählen und vermuten',
      N('Wie viele Striche stehen bei Hund?', 7, '', 'Ein Bündel mit Querstrich sind 5. Zähle von dort weiter.', 'Bei Hund stehen 1 Bündel und 2 einzelne Striche. Ein Bündel sind 5. Das sind zusammen 7.', { k: 'strich', rows: [['Hund', 7], ['Katze', 4]] }),
      C('Wo stehen die meisten Striche?', ['Hund', 'Katze', 'Fisch'], 2, 'Vergleiche zuerst die Bündel. Dann die einzelnen Striche.', 'Bei Fisch stehen 9 Striche. Das sind mehr als in den anderen Reihen.', { k: 'strich', rows: [['Hund', 6], ['Katze', 3], ['Fisch', 9]] }),
      C('Mia zieht eine Kugel, ohne hinzuschauen. Zieht sie eine rote Kugel?', ['Das ist sicher', 'Das ist möglich', 'Das ist unmöglich'], 1, 'Schau in den Beutel. Welche Farben sind drin?', 'Im Beutel sind rote und blaue Kugeln. Eine rote kann kommen, muss aber nicht. Das ist möglich.', { k: 'balls', red: 3, blue: 2 }),
      T('wheel', 'Blau soll sicher sein. Male das Glücksrad passend an.', 'Tippe ein Feld an. Dann wechselt es die Farbe.', 'Alle 4 Felder sind blau. Dann landest du immer auf Blau. Das ist sicher.', { n: 4, colors: ['gelb', 'blau'], goal: { blau: 4 } })]);
})();

// Kurse Klasse 2: Zahlen bis 100, Daten und Zufall
(() => {
  const { C, N, T, kurs } = Bau;
  const big = t => ({ k: 'big', t }), tab = (...rows) => ({ k: 'tabelle', rows });
  const stumm = (z, e) => ({ k: 'dienes', z, e, lab: false }), reihe = (...rows) => ({ k: 'reihe', rows: rows.map(String) });
  const liste = (...rows) => ({ k: 'strich', rows }), kugeln = (red, blue) => ({ k: 'balls', red, blue });
  const TIERE = liste(['Hund', 7], ['Katze', 4], ['Fisch', 10]);
  const PLAN = tab(['', 'Mo', 'Di', 'Mi'], ['1.', 'Mathe', 'Deutsch', 'Sport'], ['2.', 'Deutsch', 'Kunst', 'Mathe'], ['3.', 'Musik', 'Sport', 'Deutsch']);

  kurs('zahlen100', 'yellow', 'Zahlen bis 100', 'Bündeln, ordnen, Muster finden',
    ['Zehner und Einer',
      N('Wie viele Würfel sind das?', 30, '', 'Jede Stange hat 10 Würfel. Zähle in Zehnern.', '3 Stangen sind 3 Zehner. Zähle mit: 10, 20, 30.', stumm(3, 0)),
      N('Welche Zahl ist hier gelegt?', 46, '', 'Zähle zuerst die Stangen. Das sind die Zehner.', '4 Stangen sind 40. Dazu 6 einzelne Würfel: 46.', stumm(4, 6)),
      T('hundred', 'Färbe 25 Kästchen.', 'Eine volle Spalte hat 10 Kästchen. Du brauchst 2 volle Spalten und 5 einzelne.', '2 Zehner und 5 Einer sind 25.', { target: 25 }),
      C('Welche Zahl ist dreiundfünfzig?', ['35', '53'], 1, 'Du hörst zuerst die Einer. Welche Ziffer gehört trotzdem nach vorn?', 'Du hörst zuerst 3 Einer, dann fünfzig. Das sind 5 Zehner. Die Zehner stehen vorn: 53.', big('dreiundfünfzig'))],
    ['Hundertertafel und Zahlenstrahl',
      N('Welche Zahl gehört auf das gelbe Feld?', 38, '', 'Nach rechts ist es 1 mehr. Nach unten ist es 10 mehr.', 'Links steht 37. Ein Feld nach rechts ist 1 mehr: 38. Darüber steht 28, und 28 + 10 = 38.', { k: 'tafel', von: 21, bis: 50, leer: true, mark2: [37, 28], frage: [38] }),
      T('line', 'Schiebe den Punkt auf 70.', 'Jeder Strich ist ein Zehner: 10, 20, 30 …', 'Von 0 aus sind es 7 Zehner-Schritte bis 70.', { min: 0, max: 100, steps: 10, answer: 7 }),
      T('folge', 'Ordne die Zahlen. Tippe zuerst die kleinste an.', 'Schau zuerst auf die Zehner.', 'Richtig ist: 29, 58, 85, 92. Wer weniger Zehner hat, ist kleiner.', { items: ['29', '58', '85', '92'] }),
      N('Welche Zahl ist der Nachfolger von 59?', 60, '', 'Der Nachfolger ist 1 mehr. Nach der 9 beginnt ein neuer Zehner.', 'Nach 59 kommt 60. Dort beginnt ein neuer Zehner.', reihe(58, 59, '?'))],
    ['Muster in Zahlen',
      N('Wie geht die Folge weiter?', 50, '', 'Wie weit ist es von einer Zahl zur nächsten?', 'Es geht immer 10 weiter: 40 + 10 = 50.', reihe(20, 30, 40, '?')),
      T('pick', 'Tippe alle geraden Zahlen an.', 'Gerade Zahlen kannst du in Paare aufteilen. Fang bei der 2 an.', 'Gerade sind 2, 4, 6, 8, 10 und 12. Es geht immer 2 weiter.', { n: 12, answer: [2, 4, 6, 8, 10, 12] }),
      C('Ist 47 gerade oder ungerade?', ['gerade', 'ungerade'], 1, 'Schau nur auf die letzte Ziffer.', '47 endet auf 7. Die 7 ist ungerade. Also ist 47 ungerade.', big('4[7]')),
      N('Auf einer Straßenseite stehen die Häuser 31, 33 und 35. Welche Nummer hat das nächste Haus?', 37, '', 'Wie weit ist es von Hausnummer zu Hausnummer?', 'Es geht immer 2 weiter: 35 + 2 = 37. Auf dieser Seite sind alle Nummern ungerade.', reihe(31, 33, 35, '?'))]);

  kurs('daten2', 'pink', 'Daten und Zufall', 'Listen lesen, Zufall verstehen, alles finden',
    ['Listen und Tabellen',
      N('Wie viele Striche sind das?', 12, '', 'Ein Bündel mit Querstrich sind 5 Striche. Zähle in Fünfern.', '2 Bündel sind 10. Dazu 2 einzelne Striche: 12.', liste(['Hund', 12])),
      T('tabelle', 'Zähle die Striche. Trage die Zahlen in die Tabelle ein.', 'Ein Bündel mit Querstrich sind 5 Striche.', 'Hund: 5 und 2 sind 7. Katze: 4 einzelne Striche. Fisch: 2 Bündel sind 10.', { pic: TIERE, rows: [['Tier', 'Kinder'], ['Hund', '?7'], ['Katze', '?4'], ['Fisch', '?10']] }),
      C('Was hat die Klasse am Dienstag in der zweiten Stunde?', ['Deutsch', 'Kunst', 'Mathe'], 1, 'Suche oben den Dienstag. Suche links die Zeile der zweiten Stunde.', 'Die Spalte vom Dienstag und die Zeile der zweiten Stunde treffen sich bei Kunst.', PLAN),
      N('Jedes Kind hat einen Strich gemacht. Wie viele Kinder haben abgestimmt?', 21, '', 'Zähle die Striche in jeder Zeile. Rechne dann alles zusammen.', '7 + 4 + 10 = 21. So viele Kinder haben abgestimmt.', TIERE)],
    ['Zufall',
      C('Im Beutel sind nur blaue Kugeln. Du ziehst eine. Sie ist blau. Ist das sicher, möglich oder unmöglich?', ['sicher', 'möglich', 'unmöglich'], 0, 'Welche Farben gibt es im Beutel?', 'Im Beutel sind nur blaue Kugeln. Jede gezogene Kugel ist blau. Das ist sicher.', kugeln(0, 6)),
      T('paare', 'Du würfelst einmal. Was passt zusammen?', 'Ein Würfel hat die Zahlen 1 bis 6.', 'Eine 7 gibt es nicht. Eine 3 kann kommen. Weniger als 7 ist jede Zahl auf dem Würfel.', { pairs: [['eine 7', 'unmöglich'], ['eine 3', 'möglich'], ['weniger als 7', 'sicher']] }),
      C('Du ziehst oft und legst die Kugel immer zurück. Welche Farbe kommt wohl öfter?', ['Rot', 'Blau', 'beide etwa gleich oft'], 0, 'Zähle die roten und die blauen Kugeln.', 'Es gibt 7 rote und 2 blaue Kugeln. Von Rot sind mehr da. Darum kommt Rot wohl öfter.', kugeln(7, 2)),
      T('wheel', 'Färbe das Glücksrad so, dass Blau sicher ist.', 'Sicher heißt: Es kann nichts anderes kommen.', 'Sind alle 6 Felder blau, bleibt das Rad immer auf Blau stehen.', { n: 6, colors: ['gelb', 'blau'], goal: { blau: 6 } })],
    ['Knobeln',
      N('Lena hat 2 Mützen und 3 Schals. Wie viele Möglichkeiten für Mütze und Schal gibt es?', 6, '', 'Nimm zuerst nur eine Mütze. Wie viele Schals passen dazu?', 'Zu jeder Mütze passen 3 Schals. Bei 2 Mützen: 3 + 3 = 6.', { k: 'formen', list: [{ f: 'halbkreis', c: 'rot' }, { f: 'halbkreis', c: 'blau' }, { f: 'rechteck', c: 'gelb', g: .8 }, { f: 'rechteck', c: 'green', g: .8 }, { f: 'rechteck', c: 'pink', g: .8 }] }),
      C('In der Liste fehlt eine Möglichkeit. Welche?', ['Mütze rot, Schal grün', 'Mütze gelb, Schal pink', 'Mütze blau, Schal grün'], 2, 'Jede Mütze braucht jeden Schal einmal. Zähle für jede Mütze die Zeilen.', 'Die blaue Mütze steht nur 2-mal in der Liste. Es fehlt: Mütze blau, Schal grün.', tab(['Mütze', 'Schal'], ['rot', 'gelb'], ['rot', 'grün'], ['rot', 'pink'], ['blau', 'gelb'], ['blau', 'pink'])),
      T('tabelle', '1 Ball kostet 2 Euro. Fülle die Lücken in der Tabelle.', 'Von Spalte zu Spalte kommen immer 2 Euro dazu.', 'Unten geht es immer 2 weiter: 2, 4, 6, 8.', { rows: [['Bälle', '1', '2', '3', '4'], ['Euro', '2', '?4', '?6', '?8']] }),
      N('1 Heft kostet 3 Euro. Was kosten 5 Hefte?', 15, '€', 'Für jedes Heft mehr kommen 3 Euro dazu.', '5 Hefte kosten 5-mal 3 Euro: 3 + 3 + 3 + 3 + 3 = 15 Euro.', tab(['Hefte', '1', '2', '3', '4', '5'], ['Euro', '3', '…', '…', '…', '▢']))]);
})();

// Kurse Klasse 2: Plus und Minus bis 100
(() => {
  const { C, N, T, kurs } = Bau;
  const st = (z, e) => ({ k: 'dienes', z, e }), big = t => ({ k: 'big', t }), teile = (ganz, ...t) => ({ k: 'model', total: `${ganz}`, parts: t.map(String) });

  kurs('plus100', 'green', 'Plus und Minus bis 100', 'Zehner springen, zerlegen, geschickt rechnen',
    ['Mit Zehnern rechnen',
      T('line', 'Du stehst bei 30. Spring 4 Zehner weiter. Schiebe den Punkt dorthin.', 'Von Strich zu Strich ist es ein Zehner. Zähle 4 Sprünge nach rechts.', '3 Zehner und 4 Zehner sind 7 Zehner. Also 30 + 40 = 70.', { min: 0, max: 100, steps: 10, start: 3, answer: 7 }),
      C('Wie viel ist 43 + 5?', ['48', '93', '84'], 0, 'Die 5 sind Einer. Zu welcher Ziffer von 43 kommen sie?', '3 Einer + 5 Einer = 8 Einer. Die 4 Zehner bleiben. Das sind 48.', st(4, 3)),
      T('lege', '47 hat 7 Einer. Lege Plättchen dazu, bis der Zehner voll ist.', 'Ein Zehner hat 10 Plätze. Wie viele sind noch frei?', '7 + 3 = 10. Darum ist 47 + 3 = 50.', { n: 10, start: 7, answer: 10, fallen: [[3, 'ablesen', 'Jetzt liegen nur 3. Die 7 bleiben liegen, und 3 kommen dazu.']] }),
      N('Ida hat 64 Perlen. Für die Kette braucht sie 70. Wie viele fehlen noch?', 6, 'Perlen', 'Schau auf die Einer von 64. Welche Zahl macht die 4 zur 10 voll?', '4 + 6 = 10. Also 64 + 6 = 70. Es fehlen 6 Perlen.', teile(70, 64, '?'))],
    ['Über den Zehner',
      T('line', 'Du stehst bei 47. Rechne 47 + 8: erst 3 bis zur 50, dann noch 5. Schiebe den Punkt.', 'Von der 8 brauchst du 3 bis zur 50. Wie viele bleiben übrig?', '47 + 3 = 50 und 50 + 5 = 55. Also 47 + 8 = 55.', { min: 45, max: 55, steps: 10, start: 2, answer: 10 }),
      C('52 − 7: Welcher Weg geht erst bis zum Zehner?', ['52 − 2 − 5', '52 − 5 − 2', '52 − 7 − 2'], 0, 'Wie viele Einer hat die 52? So viele gehen zuerst weg.', '52 − 2 = 50. Von der 7 müssen noch 5 weg: 50 − 5 = 45.', { k: 'sprung', von: 52, spruenge: [-2, -5], bogen: ['− ?', '− ?'], frage: true }),
      T('tabelle', 'Rechne 47 + 25 in zwei Schritten. Erst die Zehner, dann die Einer.', '25 sind 20 und 5. Erst kommen die 20 dazu.', '47 + 20 = 67 und 67 + 5 = 72. Also 47 + 25 = 72.', { rows: [['Rechnung', 'Ergebnis'], ['47 + 20', '?67'], ['67 + 5', '?72']] }),
      N('Im Zug sitzen 72 Kinder. 25 steigen aus. Wie viele bleiben im Zug?', 47, 'Kinder', 'Es geht etwas weg. Erst die 2 Zehner, dann die 5 Einer.', '72 − 20 = 52 und 52 − 5 = 47. Im Zug bleiben 47 Kinder.', { k: 'sprung', von: 72, spruenge: [-20, -5], punkte: ['72', '?', '?'], frage: true })],
    ['Geschickt rechnen',
      T('paare', 'Welche Aufgaben haben dasselbe Ergebnis? Verbinde sie.', 'Schau auf die Zahlen: Was wurde getauscht? Wo liegt ein Zehner direkt daneben?', '49 ist 1 weniger als 50. 19 ist 1 weniger als 20. Und bei plus darfst du tauschen.', { pairs: [['26 + 49', '26 + 50 − 1'], ['5 + 38', '38 + 5'], ['56 − 19', '56 − 20 + 1']] }),
      N('Rechne geschickt: 37 + 29', 66, '', 'Die 29 liegt direkt neben der 30.', '37 + 30 = 67. Das war 1 zu viel. 67 − 1 = 66.', big(['37 + 29', '37 + 30 − ▢'])),
      C('Mit welcher Aufgabe prüfst du 63 − 28 = 35?', ['35 + 28', '63 + 28', '35 − 28'], 0, 'Die Probe startet beim Ergebnis und rechnet zurück.', '35 + 28 = 63. Du landest wieder bei der Startzahl. Also stimmt die Rechnung.', big('63 − 28 = 35')),
      N('Lena hat 45 Sticker. Sie bekommt 27 dazu. Wie viele hat sie jetzt?', 72, 'Sticker', 'Kommt etwas dazu oder geht etwas weg?', 'Es kommt etwas dazu. Das ist plus: 45 + 20 = 65 und 65 + 7 = 72.', teile('?', 45, 27))]);
})();

// Kurse Klasse 2: Malnehmen und Teilen, Geld, Längen, Uhr und Kalender
(() => {
  const { C, N, T, kurs } = Bau;
  const gr = (a, b, was, c) => ({ k: 'punkte', gruppen: Array(a).fill(b), ...(was && { was }), ...(c && { c }) });
  const fd = (zl, sp, x) => ({ k: 'punkte', feld: [zl, sp], ...x });
  const geld = (...list) => ({ k: 'geld', list }), uhr = (h, m) => ({ k: 'uhr', h, m });
  const woche = { k: 'tabelle', rows: [['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So']] };

  kurs('mal2', 'blue', 'Mal und geteilt', 'Bündeln, malnehmen, teilen',
    ['Malnehmen verstehen',
      N('4 Tüten. In jeder Tüte sind 2 Äpfel. Wie viele Äpfel sind es zusammen?', 8, '', 'Zähle in Zweierschritten: 2, 4 und so weiter.', '2 + 2 + 2 + 2 = 8. Die 2 kommt 4-mal vor. Kurz geschrieben: 4 · 2 = 8.', gr(4, 2, 'apfel', 'rot')),
      T('paare', 'Welche Plusaufgabe und welche Malaufgabe gehören zusammen?', 'Zähle, wie oft dieselbe Zahl in der Plusaufgabe steht.', 'Die erste Zahl der Malaufgabe sagt, wie oft die zweite Zahl vorkommt.', { pairs: [['2 + 2 + 2', '3 · 2'], ['5 + 5', '2 · 5'], ['4 + 4 + 4 + 4', '4 · 4'], ['10 + 10 + 10', '3 · 10']] }),
      C('Das Feld zeigt 3 · 5. Welche Aufgabe zeigt es, wenn du es drehst?', ['5 · 3', '3 + 5', '5 · 5'], 0, 'Beim Drehen werden aus 3 Reihen mit je 5 Punkten 5 Reihen.', 'Gedreht sind es 5 Reihen mit je 3 Punkten: 5 · 3. Das ist die Tauschaufgabe, das Ergebnis bleibt 15.', fd(3, 5)),
      N('Eine Eierpackung hat 2 Reihen. In jeder Reihe liegen 5 Eier. Wie viele Eier sind es?', 10, '', 'Die 5 kommt 2-mal vor.', '2 Reihen mit je 5 Eiern: 2 · 5 = 5 + 5 = 10.', fd(2, 5, { c: 'gelb' }))],
    ['Kernaufgaben',
      N('6 Fahrräder stehen im Hof. Jedes hat 2 Räder. Wie viele Räder sind es zusammen?', 12, '', 'Zähle in Zweierschritten.', '6-mal die 2: 2, 4, 6, 8, 10, 12. Also ist 6 · 2 = 12.', gr(6, 2)),
      T('pick', 'Tippe alle Zahlen der Reihe mit 5 an.', 'Zähle in Fünferschritten. Schau auf die letzte Ziffer.', 'Die Reihe mit 5 heißt 5, 10, 15, 20, 25, 30. Alle Zahlen enden auf 5 oder 0.', { n: 30, answer: [5, 10, 15, 20, 25, 30] }),
      N('Wie viel ist 6 · 10?', 60, '', 'Das sind 6 Zehner.', '6 Zehner sind 60. Also ist 6 · 10 = 60.', { k: 'dienes', z: 6, lab: false }),
      N('Ein Regal hat 6 Fächer. In jedem Fach stehen 6 Bücher. Du weißt: 5 · 6 = 30. Wie viele Bücher sind es?', 36, '', 'Es ist ein Fach mehr als bei 5 · 6. Es kommen 6 Bücher dazu.', '6 · 6 hat eine Reihe mit 6 mehr als 5 · 6. Also 30 + 6 = 36 Bücher.', fd(6, 6, { zeilenstrich: 5 }))],
    ['Teilen',
      N('10 Sterne. Immer 2 kommen auf eine Karte. Wie viele Karten werden voll?', 5, '', 'Nimm immer 2 Sterne weg. Wie oft geht das?', 'Du kannst 5-mal 2 Sterne wegnehmen. Also ist 10 : 2 = 5.', { k: 'punkte', n: 10, was: 'stern', c: 'gelb' }),
      N('12 Kekse werden gerecht an 4 Kinder verteilt. Wie viele Kekse bekommt jedes Kind?', 3, '', 'Gib reihum jedem Kind einen Keks, bis alle verteilt sind.', 'Jedes Kind bekommt 3 Kekse. Probe: 4 · 3 = 12. Also ist 12 : 4 = 3.', { k: 'model', total: '12', parts: ['?', '?', '?', '?'] }),
      T('paare', 'Welche Malaufgabe und welche Geteiltaufgabe gehören zusammen?', 'In beiden Aufgaben stehen dieselben drei Zahlen.', 'Mal und geteilt sind Umkehraufgaben: 3 · 5 = 15, also 15 : 5 = 3.', { pairs: [['3 · 5 = 15', '15 : 5 = 3'], ['4 · 2 = 8', '8 : 2 = 4'], ['6 · 10 = 60', '60 : 10 = 6'], ['7 · 5 = 35', '35 : 5 = 7']] }),
      C('20 Kinder turnen. Immer 5 bilden eine Gruppe. Welche Rechnung passt?', ['20 : 5', '20 · 5', '20 − 5'], 0, 'Werden es mehr Kinder? Oder werden die Kinder aufgeteilt?', 'Die 20 Kinder werden in Fünfer-Gruppen aufgeteilt. Das heißt geteilt: 20 : 5 = 4 Gruppen.', { k: 'punkte', n: 20 })]);

  kurs('groessen2', 'yellow', 'Geld, Längen, Zeit', 'Bezahlen, messen, Uhr lesen',
    ['Geld',
      N('Wie viel Cent sind das?', 80, 'ct', 'Fang mit der größten Münze an und zähle weiter.', '50 + 20 + 10 = 80. Es sind 80 Cent.', geld(50, 20, 10)),
      T('zahle', 'Ein Apfel kostet 65 Cent. Lege das Geld passend hin.', 'Fang mit der größten Münze an, die noch passt.', 'Zum Beispiel so: 50 + 10 + 5 = 65.', { betrag: 65, muenzen: [50, 20, 10, 5] }),
      C('Wie viel Geld ist das?', ['73 Cent', '70 Euro 3 Cent', '3 Euro 70 Cent'], 2, 'Zähle erst die Euro. Zähle dann die Cent.', 'Euro: 2 + 1 = 3. Cent: 50 + 20 = 70. Zusammen sind es 3 Euro 70 Cent.', geld(200, 100, 50, 20)),
      N('Ein Eis kostet 60 Cent. Mia gibt einen Euro. Wie viel Cent bekommt sie zurück?', 40, 'ct', '1 Euro sind 100 Cent. Zähle von 60 hoch bis 100.', 'Von 60 bis 100 fehlen 40. Probe: 60 + 40 = 100. Mia bekommt 40 Cent zurück.', geld(100))],
    ['Längen',
      N('Wie lang ist der Stift?', 8, 'cm', 'Der Anfang liegt an der 0. Lies die Zahl am Ende ab.', 'Der Anfang liegt an der 0, das Ende an der 8. Der Stift ist 8 Zentimeter lang.', { k: 'lineal', von: 0, bis: 8, max: 10 }),
      C('Ben liest 7 Zentimeter ab. Stimmt das?', ['Ja, es sind 7 cm', 'Nein, es sind 6 cm', 'Nein, es sind 8 cm'], 1, 'Schau zuerst, wo der Anfang liegt.', 'Der Anfang liegt an der 1, das Ende an der 7. Dazwischen liegen 7 − 1 = 6 Zentimeter.', { k: 'lineal', von: 1, bis: 7, max: 10, c: 'blau' }),
      T('paare', 'Wie groß ist das ungefähr? Verbinde.', '1 Zentimeter ist so breit wie ein Finger. 1 Meter ist so lang wie ein großer Schritt.', 'Kleines misst du in Zentimetern, Großes in Metern.', { pairs: [['Breite vom Finger', '1 cm'], ['Bleistift', '15 cm'], ['großer Schritt', '1 m'], ['Zimmertür', '2 m']] }),
      N('Ein Brett ist einen Meter lang. Papa sägt 30 Zentimeter ab. Wie viele Zentimeter bleiben?', 70, 'cm', '1 Meter sind 100 Zentimeter.', '1 Meter sind 100 Zentimeter. 100 − 30 = 70. Es bleiben 70 Zentimeter.', { k: 'nl', min: 0, max: 100, step: 10, marks: { 30: 'Schnitt', 100: '1 m' } })],
    ['Uhr und Kalender',
      C('Wie spät ist es?', ['halb 4', 'halb 3', '6 Uhr'], 0, 'Der große Zeiger steht auf der 6. Der kleine ist auf dem Weg zur 4.', 'Der große Zeiger auf der 6 heißt halb. Du nennst die Stunde, die kommt: halb 4.', uhr(3, 30)),
      T('uhr', 'Stelle die Uhr auf Viertel nach 8.', 'Bei Viertel nach steht der große Zeiger auf der 3.', 'Viertel nach 8: Der große Zeiger steht auf der 3. Der kleine steht kurz hinter der 8.', { h: 8, m: 15, schritt: 15, start: [7, 0] }),
      N('Der große Zeiger steht auf der 4. Wie viele Minuten sind seit der vollen Stunde um?', 20, 'min', 'Von Zahl zu Zahl sind es 5 Minuten. Zähle in Fünferschritten.', '4 Schritte mit je 5 Minuten: 5, 10, 15, 20. Das sind 20 Minuten.', uhr(9, 20)),
      C('Am Mittwoch sagt Oma: In einer Woche komme ich. An welchem Tag kommt Oma?', ['Dienstag', 'Mittwoch', 'Donnerstag'], 1, 'Eine Woche hat 7 Tage.', 'Nach 7 Tagen ist wieder derselbe Wochentag. Oma kommt am Mittwoch.', woche)]);
})();

// Kurse Klasse 3 und 4: Zahlen bis 1000, Zahlen bis zur Million
(() => {
  const { C, N, T, kurs } = Bau;
  const tsd = n => String(n).replace(/\B(?=(\d{3})+$)/g, ' '), tab = (...rows) => ({ k: 'tabelle', rows }), big = t => ({ k: 'big', t });
  /** Zahlenstrahl, an dem jeder Strich seine Zahl trägt. Ab 8 Schritten mit dreistelligen Zahlen als `strahl` (dort passt sich die Schrift an). */
  const nl = (min, max, step, marks = {}) => { const n = Math.round((max - min) / step); return n > 7 && max >= 100 ? { k: 'strahl', von: min, bis: max, teile: n, zeige: Array.from({ length: n + 1 }, (_, i) => [i, `${min + i * step}`]), marken: Object.entries(marks).map(([v, t]) => [(v - min) / step, t]) } : { k: 'nl', min, max, step, marks }; };
  const dien = (h, z, e, t) => ({ k: 'dienes', ...(t ? { t } : {}), h, z, e });
  const reihe = (...rows) => ({ k: 'reihe', rows: rows.map(String) });
  const model = (total, ...parts) => ({ k: 'model', total: `${total}`, parts: parts.map(String) });
  /** Zahlenstrahl von a bis b mit n Schritten. zeige: Schritte, an denen die Zahl steht. marken: [[Schritt, Text]] */
  const strahl = (a, b, n, zeige, marken = []) => ({ k: 'strahl', von: a, bis: b, teile: n, zeige: zeige.map(i => [i, tsd(a + i * (b - a) / n)]), marken });
  const SHY = '\u00AD';

  kurs('zahlen1000', 'yellow', 'Zahlen bis 1000', 'Bündeln, ordnen, runden',
    ['Hunderter, Zehner, Einer',
      N('Welche Zahl zeigt das Material?', 243, '', 'Zähle Platten, Stangen und Würfel einzeln. Eine Platte sind 100, eine Stange 10.', '2 Platten sind 2 Hunderter, 4 Stangen sind 4 Zehner, dazu 3 Einer. Das ist die Zahl 243.', { ...dien(2, 4, 3), lab: false }),
      C('Hier liegen 3 Platten, keine Stange und 5 Würfel. Welche Zahl ist das?', ['35', '305', '350'], 1, 'Es gibt keinen Zehner. Was steht dann auf dem Zehnerplatz?', '3 Hunderter, kein Zehner, 5 Einer. Der leere Zehnerplatz bekommt eine Null: 305.', dien(3, 0, 5)),
      T('line', 'Schiebe den Punkt auf 640.', 'Der Strahl geht von 600 bis 700. Jeder Strich ist einen Zehner weiter.', '640 sind 6 Hunderter und 4 Zehner. Die Zahl liegt 4 Zehnerschritte nach der 600.', { min: 600, max: 700, steps: 10, answer: 4 }),
      N('In der Werkstatt stehen 4 Kisten mit je 100 Schrauben und 7 Tüten mit je 10. Dazu liegen 2 einzeln. Wie viele sind es?', 472, 'Schrauben', 'Kisten sind Hunderter, Tüten sind Zehner, einzelne Schrauben sind Einer.', '4 Hunderter, 7 Zehner und 2 Einer: 400 + 70 + 2 = 472 Schrauben.', tab(['', 'Kisten', 'Tüten', 'einzeln'], ['Anzahl', '4', '7', '2'], ['in jeder', '100', '10', '1']))],
    ['Ordnen und runden',
      C('Ben hat 412 Punkte, Sara hat 389 Punkte. Wer hat mehr?', ['Ben', 'Sara', 'beide gleich viele'], 0, 'Vergleiche zuerst die Hunderter.', 'Ben hat 4 Hunderter, Sara nur 3. Die Hunderter entscheiden zuerst: 412 > 389.', tab(['', 'H', 'Z', 'E'], ['Ben', '4', '1', '2'], ['Sara', '3', '8', '9'])),
      T('folge', 'Ordne die Zahlen. Tippe zuerst die kleinste an.', 'Vergleiche zuerst die Hunderter. Sind sie gleich, schau auf die Zehner.', '467 und 476 haben 4 Hunderter. 6 Zehner sind weniger als 7 Zehner. Dann kommen 647 und 674.', { items: ['467', '476', '647', '674'] }),
      C('Welche Zehnerzahl liegt näher an 287?', ['280', '290', '300'], 1, 'Zähle die Schritte bis zu beiden Zehnerzahlen.', 'Bis 280 sind es 7 Schritte, bis 290 nur 3. Also liegt 290 näher. Gerundet auf Zehner sind es 290.', nl(280, 290, 1, { 287: '287' })),
      N('Im Zirkus sitzen 364 Leute. Wie viele sind das ungefähr? Runde auf Hunderter.', 400, 'Leute', 'Liegt 364 näher an 300 oder an 400? Schau auf die Zehnerziffer.', 'Die Zehnerziffer ist 6. Ab 5 wird aufgerundet. 364 liegt näher an 400 als an 300.', nl(300, 400, 10, { 364: '364' }))],
    ['Folgen und Ergänzen',
      N('Wie geht die Folge weiter?', 400, '', 'Wie groß ist der Abstand von 250 bis 300?', 'Der Abstand ist immer 50. Also 350 + 50 = 400.', reihe(250, 300, 350, '?')),
      T('line', 'Ein Frosch sitzt bei 275. Jeder Sprung ist 25 lang. Schiebe den Punkt dorthin, wo er nach 3 Sprüngen landet.', 'Von Strich zu Strich sind es 25. Zähle 3 Sprünge nach rechts.', '275 + 25 = 300, dann 325, dann 350. Nach 3 Sprüngen sitzt der Frosch bei 350.', { min: 250, max: 400, steps: 6, start: 1, answer: 4 }),
      C('Das Puzzle hat 1000 Teile. 700 Teile liegen schon. Wie viele fehlen noch?', ['300', '400', '30'], 0, 'Denk an die kleine Aufgabe: 7 + ▢ = 10.', '7 + 3 = 10. Mit Hundertern heißt das: 700 + 300 = 1000. Es fehlen 300 Teile.', model(1000, 700, '?')),
      N('Im Kino gibt es 1000 Plätze. 640 Plätze sind besetzt. Wie viele sind noch frei?', 360, 'Plätze', 'Geh zuerst bis 700. Wie viel fehlt dann noch bis 1000?', 'Von 640 bis 700 sind es 60. Von 700 bis 1000 sind es 300. Zusammen sind 360 Plätze frei.', model(1000, 640, '?'))]);

  kurs('mio', 'blue', 'Zahlen bis zur Million', 'Lesen, ordnen, runden',
    ['Große Zahlen',
      C('10 Hunderterplatten werden zu einem großen Würfel gestapelt. Wie viele kleine Würfel stecken darin?', ['100', '1 000', '10 000'], 1, 'In einer Platte stecken 100 kleine Würfel. Wie viele sind es in 10 Platten?', '10 · 100 = 1 000. Der große Würfel ist ein Tausender.', dien(0, 0, 0, 1)),
      T('tabelle', 'Trage die Zahl 40 305 in die Stellentafel ein.', 'Die Zahl hat fünf Ziffern. Jede Ziffer bekommt ihren Platz, auch die Nullen.', '4 Zehntausender, kein Tausender, 3 Hunderter, kein Zehner, 5 Einer. Die Nullen halten die leeren Plätze frei.', { rows: [['', 'ZT', 'T', 'H', 'Z', 'E'], ['40 305', '?4', '?0', '?3', '?0', '?5']] }),
      T('paare', 'Verbinde jede Zahl mit ihrem Zahlwort.', 'Lies zuerst die Tausender links von der Lücke. Rechts stehen immer drei Ziffern.', '7 004 hat rechts nur eine 4, 7 040 eine 40 und 7 400 eine 400. Bei 70 004 stehen links 70 Tausender.', { pairs: [['7 004', `siebentausend${SHY}vier`], ['7 040', `siebentausend${SHY}vierzig`], ['7 400', `siebentausend${SHY}vierhundert`], ['70 004', `siebzigtausend${SHY}vier`]] }),
      N('Der Stadionsprecher sagt, wie viele Fans da sind. Schreibe die Zahl mit Ziffern.', 42350, 'Fans', 'Was hörst du vor dem Wort „tausend“, was danach?', 'Vor „tausend“ steht zweiundvierzig, danach dreihundertfünfzig. Die Zahl heißt 42 350.', { k: 'zitat', t: `Heute sind zweiundvierzigtausend${SHY}dreihundertfünfzig Fans im Stadion!` })],
    ['Ordnen und runden',
      C('Welche Zahl gehört zum Fragezeichen?', ['3 000', '30 000', '300 000'], 2, 'Von 0 bis 500 000 sind es 5 Schritte. Wie groß ist ein Schritt?', 'Jeder Strich ist 100 000 weiter. Das Fragezeichen steht 3 Schritte nach der 0: 300 000.', strahl(0, 1000000, 10, [0, 5, 10], [[3, '?']])),
      T('folge', 'Ordne die Zahlen. Tippe zuerst die kleinste an.', 'Zähle erst die Stellen. Bei gleich vielen Stellen vergleiche von links.', '9 870 hat nur vier Stellen, 560 780 hat sechs. Dazwischen: 56 780 < 56 870, weil 7 Hunderter weniger sind als 8.', { items: ['9 870', '56 780', '56 870', '560 780'] }),
      C('Zwischen welchen Nachbartausendern liegt 47 350?', ['47 300 und 47 400', '47 000 und 48 000', '40 000 und 50 000'], 1, 'Nachbartausender sind die nächsten Zahlen davor und danach, die auf drei Nullen enden.', '47 350 hat 47 Tausender. Es liegt zwischen 47 000 und 48 000. Beide Zahlen enden auf drei Nullen.', big('47 [350]')),
      N('Beim Konzert waren 48 723 Leute. Wie viele sind das ungefähr? Runde auf Tausender.', 49000, 'Leute', 'Welche Ziffer steht rechts neben der Tausenderstelle? Sie entscheidet.', 'Rechts neben der Tausenderstelle steht die 7. Ab 5 wird aufgerundet: 49 000.', strahl(48000, 49000, 10, [0, 5, 10], [[7.23, '48 723']]))],
    ['Zahlenfolgen',
      C('Sara wohnt in Haus 7. Auf ihrer Straßenseite sind alle Hausnummern ungerade. Welche Nummer hat das nächste Haus?', ['8', '9', '10'], 1, 'Die Nummer dazwischen gehört zur anderen Straßenseite.', 'Auf einer Straßenseite geht es in Zweierschritten weiter: 7 + 2 = 9. Die 8 steht gegenüber.', tab(['links', 'rechts'], ['5', '6'], ['7', '8'], ['…', '…'])),
      N('Wie geht die Folge weiter?', 95000, '', 'Rechne den Abstand zwischen zwei Nachbarn aus. Ist er überall gleich?', 'Der Abstand ist immer 25 000. Also 70 000 + 25 000 = 95 000.', reihe('20 000', '45 000', '70 000', '?')),
      T('tabelle', 'Bilde eine Folge: Startzahl 5 000, Regel immer plus 2 500. Trage die nächsten drei Zahlen ein.', 'Rechne jedes Mal 2 500 zur Zahl davor dazu.', '5 000 + 2 500 = 7 500. Dann 7 500 + 2 500 = 10 000 und 10 000 + 2 500 = 12 500.', { rows: [['Platz', 'Zahl'], ['erste', '5 000'], ['zweite', '?7500'], ['dritte', '?10000'], ['vierte', '?12500']] }),
      N('Ein Video hat am ersten Tag 1 000 Aufrufe. Jeden Tag sind es doppelt so viele wie am Tag davor. Wie viele sind es am vierten Tag?', 8000, 'Aufrufe', 'Schreib die Folge auf: Jede Zahl ist das Doppelte der Zahl davor.', 'Die Folge heißt 1 000, 2 000, 4 000, 8 000. Am vierten Tag sind es 8 000 Aufrufe.', reihe('1 000', '2 000', '4 000', '?'))]);
})();

// Kurse Klasse 3: Rechnen bis 1000, Daten und Zufall
(() => {
  const { C, N, T, kurs } = Bau;
  const tab = (...rows) => ({ k: 'tabelle', rows }), big = t => ({ k: 'big', t });
  const dienes = (h, z, e) => ({ k: 'dienes', h, z, e });
  const modell = (total, ...parts) => ({ k: 'model', total: `${total}`, parts: parts.map(String) });
  const FARBEN = ['blau', 'gelb', 'pink', 'green'];
  /** Balkendiagramm mit liegenden Balken im Kästchengitter. je: so viel zählt ein Kästchen */
  const balken = (namen, werte, je = 1) => {
    const n = namen.length, lang = Math.max(...werte) / je, k = Math.min(34, 380 / (lang + 1)), poly = [], lab = [];
    namen.forEach((name, i) => { const y = 2 * (n - 1 - i), v = werte[i] / je; poly.push([[[0, y], [v, y], [v, y + 1], [0, y + 1]], FARBEN[i % 4]]); lab.push([-(name.length * 5.2 + 13) / k, y + .5, name]); });
    for (let i = 0; i <= Math.floor(lang) + 1; i++) lab.push([i, -.68, `${i * je}`]);
    return { k: 'figur', poly, lab, label: `Balkendiagramm: ${namen.map((x, i) => `${x} ${werte[i]}`).join(', ')}` };
  };
  const FAHRPLAN = tab(['Haltestelle', 'Bus 1', 'Bus 2'], ['Schule', '7:10', '7:40'], ['Markt', '7:18', '7:48'], ['Schwimmbad', '7:25', '7:55']);

  kurs('rechnen1000', 'green', 'Rechnen bis 1000', 'Überschlagen, addieren, subtrahieren',
    ['Im Kopf und überschlagen',
      N('Hier liegen 300. Es kommen 4 Hunderterplatten dazu. Wie viele sind es dann?', 700, '', 'Zähle die Platten zusammen: 3 Platten und 4 Platten.', '3 Hunderter + 4 Hunderter = 7 Hunderter. Das sind 700. Die kleine Aufgabe 3 + 4 = 7 hilft dir.', dienes(3, 0, 0)),
      N('Rechne in zwei Sprüngen: 345 + 230.', 575, '', 'Spring erst 200 weiter. Dann noch 30.', 'Erst die Hunderter: 345 + 200 = 545. Dann die Zehner: 545 + 30 = 575.', { k: 'sprung', von: 345, spruenge: [200, 30], frage: true, punkte: ['345', '?', '?'] }),
      T('line', 'Ein Rad kostet 389 €. Schiebe den Punkt auf den Hunderter, der am nächsten liegt.', 'Der Strahl geht von 300 bis 400. Liegt 389 näher am Anfang oder am Ende?', 'Von 389 bis 400 sind es nur 11 Schritte. Bis 300 wären es 89. Gerundet auf Hunderter sind es 400.', { min: 300, max: 400, steps: 10, answer: 10 }),
      C('Ida hat 800 €. Das Rad kostet 389 €, der Anhänger 298 €. Reicht das Geld? Überschlage.', ['Ja, es reicht.', 'Nein, es reicht nicht.'], 0, 'Runde beide Preise auf Hunderter. Rechne dann im Kopf.', '389 € sind ungefähr 400 €, 298 € ungefähr 300 €. Zusammen ungefähr 700 €. Das ist weniger als 800 €.', tab(['', 'Preis'], ['Rad', '389 €'], ['Anhänger', '298 €']))],
    ['Schriftlich addieren',
      N('Lena legt 243 und 325 zusammen. Welche Zahl liegt jetzt da?', 568, '', 'Zähle Platten, Stangen und Würfel einzeln.', '5 Platten sind 5 Hunderter, 6 Stangen sind 6 Zehner, dazu 8 Einer. Das ist 568.', { k: 'dienes', h: 5, z: 6, e: 8, lab: false }),
      T('tabelle', 'Rechne 243 + 325 in der Stellentafel. Addiere jede Spalte für sich.', 'Fang rechts bei den Einern an: 3 + 5.', 'Einer: 3 + 5 = 8. Zehner: 4 + 2 = 6. Hunderter: 2 + 3 = 5. Die Summe ist 568.', { rows: [['', 'H', 'Z', 'E'], ['', '2', '4', '3'], ['+', '3', '2', '5'], ['=', '?5', '?6', '?8']] }),
      N('Hier liegen 4 Zehner und 12 Einer. Tausche 10 Einer gegen 1 Zehner. Welche Zahl ist es?', 52, '', 'Nach dem Tauschen gibt es einen Zehner mehr und 10 Einer weniger.', 'Aus 10 Einern wird 1 Zehner. Dann sind es 5 Zehner und 2 Einer: 52.', dienes(0, 4, 12)),
      N('Emil hat 347 Karten, Sara hat 285. Wie viele Karten haben sie zusammen? Rechne schriftlich.', 632, 'Karten', 'Sind es in einer Stelle 10 oder mehr, wandert eine 1 zur nächsten Stelle.', 'Einer: 7 + 5 = 12, schreibe 2, Übertrag 1. Zehner: 4 + 8 + 1 = 13, schreibe 3, Übertrag 1. Hunderter: 3 + 2 + 1 = 6. Summe: 632.', { k: 'kaestchen', rows: ['  347', '+ 285', '     ', '     '], strich: [2], klein: [2] })],
    ['Schriftlich subtrahieren',
      N('Hier liegen 568. Nimm 3 Platten, 2 Stangen und 5 Würfel weg. Welche Zahl bleibt?', 243, '', 'Rechne jede Sorte für sich: Platten, Stangen, Würfel.', 'Es bleiben 5 − 3 = 2 Platten, 6 − 2 = 4 Stangen und 8 − 5 = 3 Würfel. Das ist 243.', dienes(5, 6, 8)),
      T('tabelle', '352 − 137: Bei den Einern geht 2 − 7 nicht. Tausche 1 Zehner in 10 Einer. Was steht dann da?', 'Ein Zehner wird zu 10 Einern. Es ist dann ein Zehner weniger.', 'Aus 5 Zehnern werden 4. Aus 2 Einern werden 12. Jetzt geht es: 12 − 7 = 5.', { rows: [['', 'H', 'Z', 'E'], ['vorher', '3', '5', '2'], ['nachher', '3', '?4', '?12']] }),
      N('Rechne schriftlich: 523 − 187.', 336, '', 'Reicht es oben nicht, hol 10 von der Stelle links. Dort ist dann 1 weniger.', 'Einer: 13 − 7 = 6. Zehner: Es ist noch 1 da, also 11 − 8 = 3. Hunderter: Es sind noch 4 da, 4 − 1 = 3. Differenz: 336.', { k: 'kaestchen', rows: ['     ', '  523', '− 187', '     '], strich: [2], klein: [0] }),
      N('Im Kino sind 503 Plätze. 178 sind besetzt. Wie viele Plätze sind noch frei?', 325, 'Plätze', 'Gesucht ist der Rest. Die Zehner sind leer: Tausche zuerst einen Hunderter.', '503 − 178 = 325. Probe: 325 + 178 = 503. Es sind noch 325 Plätze frei.', modell(503, 178, '?'))]);

  kurs('daten3', 'pink', 'Daten und Zufall', 'Ablesen, vergleichen, knobeln',
    ['Diagramme und Tabellen',
      N('Die Klasse 3a hat ihre Lieblingstiere gezählt. Wie viele Kinder mögen die Katze am liebsten?', 7, 'Kinder', 'Geh am Ende vom Balken gerade nach unten zur Achse.', 'Der Balken für Katze endet bei 7. Also haben 7 Kinder die Katze gewählt.', balken(['Hund', 'Katze', 'Pferd'], [9, 7, 4])),
      T('stacks', 'Lieblingsobst: Apfel 6, Banane 4, Kirsche 7. Baue das Diagramm.', 'Eine Säule ist ein stehender Balken. Mach jede so hoch wie die Zahl hinter dem Namen.', 'Die Säule für Apfel ist 6 hoch, die für Banane 4 und die für Kirsche 7. So passt das Diagramm zur Liste.', { labels: ['Apfel', 'Banane', 'Kirsche'], start: [0, 0, 0], goal: { exact: [6, 4, 7] }, solution: [6, 4, 7] }),
      N('Hier zählt ein Kästchen 2 Kinder. Wie viele Kinder spielen Fußball?', 12, 'Kinder', 'Schau zuerst auf die Achse. Welche Zahl steht am Ende vom Balken?', 'Der Balken ist 6 Kästchen lang. Jedes Kästchen zählt 2 Kinder: 6 · 2 = 12.', balken(['Fußball', 'Turnen', 'Tanzen'], [12, 8, 6], 2)),
      C('Mia steht am Markt und will zum Schwimmbad. Wann fährt Bus 2 am Markt ab?', ['7:18 Uhr', '7:48 Uhr', '7:55 Uhr'], 1, 'Such die Zeile Markt. Geh dann in die Spalte von Bus 2.', 'In der Zeile Markt steht bei Bus 2: 7:48 Uhr. Um 7:55 Uhr ist der Bus schon am Schwimmbad.', FAHRPLAN)],
    ['Zufall',
      C('Im Beutel sind 6 rote und 2 blaue Kugeln. Du ziehst eine, ohne hinzusehen. Welche Farbe ist wahrscheinlicher?', ['Rot', 'Blau', 'Beide gleich wahrscheinlich'], 0, 'Wovon gibt es mehr im Beutel?', 'Es gibt 6 rote und nur 2 blaue Kugeln. Wovon mehr da ist, das kommt wahrscheinlicher. Also Rot.', { k: 'balls', red: 6, blue: 2 }),
      T('wheel', 'Das Rad hat 8 Felder. Färbe es so, dass Blau und Gelb gleich wahrscheinlich sind.', 'Gleich wahrscheinlich heißt: gleich viele Felder für jede Farbe.', 'Die Hälfte von 8 ist 4. Mit 4 blauen und 4 gelben Feldern sind beide Farben gleich wahrscheinlich.', { n: 8, colors: ['gelb', 'blau'], goal: { blau: 4 } }),
      C('Das Glücksrad wird gedreht. Welche Farbe ist am wenigsten wahrscheinlich?', ['Gelb', 'Blau', 'Pink'], 2, 'Zähle die Felder jeder Farbe. Welche Farbe hat die wenigsten?', 'Von 8 Feldern sind 4 gelb, 3 blau und nur 1 pink. Pink hat die wenigsten Felder.', { k: 'wheel', cells: ['gelb', 'blau', 'gelb', 'pink', 'gelb', 'blau', 'gelb', 'blau'] }),
      C('Ein Spiel: Emil gewinnt bei Gelb, Sara gewinnt bei Blau. Ist das Spiel gerecht?', ['Ja, beide gewinnen gleich wahrscheinlich.', 'Nein, Emil gewinnt wahrscheinlicher.', 'Nein, Sara gewinnt wahrscheinlicher.'], 1, 'Gerecht ist es nur, wenn beide Farben gleich viele Felder haben.', '5 Felder sind gelb, nur 3 sind blau. Emil hat mehr Felder, also gewinnt er wahrscheinlicher. Das Spiel ist nicht gerecht.', { k: 'wheel', cells: ['gelb', 'blau', 'gelb', 'gelb', 'blau', 'gelb', 'blau', 'gelb'] })],
    ['Knobeln und Muster',
      N('Eis gibt es im Becher oder in der Waffel. Dazu eine Sorte: Schoko, Vanille oder Erdbeere. Wie viele Möglichkeiten gibt es?', 6, '', 'Jedes leere Feld in der Tabelle ist eine Möglichkeit.', 'Es sind 2 Zeilen mit je 3 Feldern: 2 · 3 = 6 Möglichkeiten.', tab(['', 'Schoko', 'Vanille', 'Erdbeere'], ['Becher', '', '', ''], ['Waffel', '', '', ''])),
      T('tabelle', 'Lena hat 4 Pullis. Wie viele Möglichkeiten hat sie mit 1, 2 und 3 Hosen? Fülle die Tabelle.', 'Mit jeder neuen Hose kommen wieder 4 Möglichkeiten dazu.', 'Jede Hose passt zu allen 4 Pullis. Es sind 4, dann 8, dann 12 Möglichkeiten. Kurz: 3 · 4 = 12.', { rows: [['Hosen', '1', '2', '3'], ['Möglichkeiten', '4', '?8', '?12']] }),
      N('Ein Päckchen mit Muster. Wie heißt das Ergebnis der letzten Aufgabe?', 40, '', 'Vergleiche die Aufgaben von oben nach unten. Was ändert sich?', 'Die erste Zahl wird immer um 1 größer, die zweite bleibt gleich. Darum wird auch das Ergebnis um 1 größer: 40.', big(['23 + 14 = 37', '24 + 14 = 38', '25 + 14 = 39', '26 + 14 = ?'])),
      C('Ali hat 23 Murmeln, Ida hat 14. Ali gibt Ida eine Murmel ab. Was passiert mit der Zahl aller Murmeln?', ['Sie bleibt gleich.', 'Sie wird um 1 größer.', 'Sie wird um 1 kleiner.'], 0, 'Kommt eine Murmel neu dazu? Geht eine verloren?', 'Ali hat 1 weniger, Ida 1 mehr: 22 + 15 = 37, genau wie 23 + 14 = 37. Was bei einem weggeht, kommt beim anderen dazu.', big(['23 + 14 = 37', '22 + 15 = ?']))]);
})();

// Kurse Klasse 3 und 4: Das ganze Einmaleins (mal3), Diagramme und Zufall (daten4)
(() => {
  const { C, N, T, kurs } = Bau, big = t => ({ k: 'big', t }), tab = (...rows) => ({ k: 'tabelle', rows });
  const pf = (zl, sp, x) => ({ k: 'punkte', feld: [zl, sp], ...x });
  const gr = (g, x) => ({ k: 'punkte', gruppen: g, ...x });
  const ast = (n, kids) => ({ n, p: '', ...(kids ? { kids } : {}) });
  /** Baum zum Zählen. nur: nur dieser Ast zeigt seine Zweige */
  const baum = (A, B, nur) => ({ k: 'baum', tree: A.map((a, i) => ast(a, nur !== undefined && i !== nur ? null : B.map(b => ast(b)))) });
  const AUSFLUG = { k: 'chart', labels: ['Zoo', 'Wald', 'Museum', 'Bad'], vals: [9, 5, 3, 7], max: 10 };

  kurs('mal3', 'blue', 'Das ganze Einmaleins', 'Ableiten, teilen, zerlegen',
    ['Alle Reihen',
      N('4 Reihen mit je 6 Punkten. Du kennst 2 · 6 = 12. Wie viel ist 4 · 6?', 24, '', 'Über dem Strich liegen 2 Reihen. Darunter liegen noch einmal 2 Reihen.', '4 Reihen sind doppelt so viele wie 2 Reihen. Also verdoppelst du: 12 + 12 = 24. So wird aus jeder Aufgabe mal 2 eine Aufgabe mal 4.', pf(4, 6, { zeilenstrich: 2 })),
      T('paare', 'Welcher Rechenweg hilft bei welcher Aufgabe? Verbinde.', 'Mal 4 ist das Doppelte von mal 2. Mal 9 ist eine Reihe weniger als mal 10.', 'Mal 4: mal 2 verdoppeln. Mal 6: mal 5 und eine Reihe dazu. Mal 9: mal 10 und eine Reihe weg. Mal 8: mal 4 verdoppeln. So kommst du von Aufgaben, die du kennst, zu jeder neuen.', { pairs: [['4 · 7', '2 · 7 verdoppeln'], ['6 · 7', '5 · 7 und 7 dazu'], ['9 · 7', '10 · 7 und 7 weg'], ['8 · 7', '4 · 7 verdoppeln']] }),
      C('Das Feld hat 6 Reihen mit je 6 Plättchen. Es ist ein Quadrat. Welche Quadratzahl gehört dazu?', ['36', '12', '30'], 0, 'Rechne 6 · 6. Die Kernaufgabe 5 · 6 = 30 hilft dir.', '5 · 6 = 30, dazu kommt noch eine Reihe mit 6. Das sind 36. Eine Zahl mal sich selbst ergibt eine Quadratzahl. 12 wäre 6 + 6, also plus statt mal.', pf(6, 6, { zeilenstrich: 5 })),
      N('Im Kino sind 9 Reihen mit je 8 Sitzen. Wie viele Sitze sind das?', 72, 'Sitze', 'Die Reihe unter dem Strich ist nur gedacht: 10 · 8 = 80. Was muss wieder weg?', '10 · 8 = 80. Das ist eine Reihe mit 8 Sitzen zu viel: 80 − 8 = 72. Mal 9 rechnest du also über mal 10.', pf(10, 8, { zeilenstrich: 9 }))],
    ['Teilen',
      N('24 Äpfel werden verteilt. In jede Tüte kommen 6. Wie viele Tüten werden voll?', 4, 'Tüten', 'Wie oft passt die 6 in die 24? Denk an die Reihe mit 6.', '4 · 6 = 24. Also passt die 6 genau 4-mal in die 24. Als Geteiltaufgabe: 24 : 6 = 4.', gr([6, 6, 6, 6], { was: 'apfel', c: 'rot' })),
      T('paare', 'Welche Malaufgabe hilft bei welcher Geteiltaufgabe? Verbinde.', 'Die größte Zahl der Geteiltaufgabe ist das Ergebnis der Malaufgabe.', 'Dividieren ist die Umkehrung vom Multiplizieren. 8 · 7 = 56, also ist 56 : 7 = 8. Zu jeder Geteiltaufgabe gehört eine Malaufgabe mit denselben drei Zahlen.', { pairs: [['56 : 7', '8 · 7 = 56'], ['54 : 6', '9 · 6 = 54'], ['63 : 9', '7 · 9 = 63'], ['48 : 8', '6 · 8 = 48']] }),
      C('17 Äpfel. In jede Tüte kommen genau 5. Was ist 17 : 5?', ['3 Rest 2', '2 Rest 7', '3'], 0, 'Wie viele Tüten werden voll? Wie viele Äpfel bleiben übrig?', '3 · 5 = 15, bis 17 fehlen 2. Also 3 Rest 2. Rest 7 geht nicht: Aus 7 Äpfeln wird noch eine Tüte voll. Nur 3 vergisst die 2 übrigen Äpfel.', gr([5, 5, 5], { was: 'apfel', c: 'rot', rest: 2 })),
      N('38 Kinder bilden Gruppen mit je 7 Kindern. Wie viele Kinder bleiben übrig?', 3, 'Kinder', 'Welche Zahl aus der Reihe mit 7 liegt knapp unter 38?', '5 · 7 = 35. Das sind 5 volle Gruppen. Von 35 bis 38 fehlen 3. Also bleiben 3 Kinder übrig: 38 : 7 = 5 Rest 3.', { k: 'model', total: '38', parts: ['7', '7', '7', '7', '7', '?'] })],
    ['Mit Zehnern und großen Zahlen',
      N('In einer Schachtel sind 40 Schrauben. Wie viele Schrauben sind in 3 Schachteln?', 120, 'Schrauben', '40 sind 4 Zehner. Rechne zuerst 3 · 4.', '3 · 4 Zehner sind 12 Zehner. 12 Zehner sind 120. Also ist 3 · 40 = 120. Die Einmaleinsaufgabe 3 · 4 = 12 steckt darin.', { k: 'dienes', z: 12 }),
      T('malfeld', 'Rechne 7 · 34 im Malfeld. Lege in jedes Feld das passende Teilergebnis.', 'Die 34 ist in 30 und 4 zerlegt. Jedes Feld ist die linke Zahl mal die obere Zahl.', '7 · 30 = 210 und 7 · 4 = 28. Beide Felder zusammen sind das ganze Feld: 210 + 28 = 238. Also ist 7 · 34 = 238.', { top: ['30', '4'], left: ['7'], cells: ['210', '28'], extra: ['21', '280'] }),
      N('Rechne 96 : 4. Zerlege die 96 dafür in 80 und 16.', 24, '', 'Teile beide Teile durch 4: erst 80 : 4, dann 16 : 4.', '80 : 4 = 20 und 16 : 4 = 4. Zusammen: 20 + 4 = 24. Probe: 24 · 4 = 96. Die 80 passt gut, weil 8 Zehner durch 4 genau aufgehen.', { k: 'model', total: '96', parts: ['80', '16'] }),
      N('50 Kinder zelten. In jedes Zelt passen 6 Kinder. Wie viele Zelte brauchen sie mindestens?', 9, 'Zelte', 'Rechne 50 : 6. Was passiert mit den Kindern, die übrig bleiben?', '50 : 6 = 8 Rest 2. 8 Zelte sind voll. Die 2 übrigen Kinder brauchen auch ein Zelt. Also sind es 9 Zelte. Hier rundest du auf.', big('50 : 6 = ▢ Rest ▢'))]);

  kurs('daten4', 'pink', 'Diagramme und Zufall', 'Prüfen, vergleichen, kombinieren',
    ['Diagramme und Tabellen',
      N('Die 4a hat über ihr Ausflugsziel abgestimmt. Wie viele Stimmen hat der Zoo mehr als das Museum?', 6, 'Stimmen', 'Lies beide Säulen ab. Wie groß ist der Unterschied?', 'Der Zoo hat 9 Stimmen, das Museum hat 3. Der Unterschied ist 9 − 3 = 6.', AUSFLUG),
      T('stacks', 'Lieblingstiere der 4b: Hund 6, Katze 4, Hase 2, Fisch 5. Baue das Säulendiagramm.', 'Jede Säule wird so hoch wie die Zahl der Stimmen.', 'Die Höhe einer Säule zeigt die Anzahl. Jetzt siehst du auf einen Blick: Der Hund hat die meisten Stimmen, der Hase die wenigsten.', { labels: ['Hund', 'Katze', 'Hase', 'Fisch'], start: [0, 0, 0, 0], goal: { exact: [6, 4, 2, 5] }, solution: [6, 4, 2, 5] }),
      C('Ali sagt: Mehr als die Hälfte der Stimmen ist für den Zoo. Prüfe das am Diagramm.', ['Das stimmt nicht.', 'Das stimmt.', 'Das zeigt das Diagramm nicht.'], 0, 'Zähle alle Stimmen zusammen. Wie viel ist die Hälfte davon?', '9 + 5 + 3 + 7 = 24 Stimmen. Die Hälfte ist 12. Der Zoo hat nur 9. Er hat die meisten Stimmen, aber nicht mehr als die Hälfte.', AUSFLUG),
      T('tabelle', 'Sportfest: Zähle für jedes Kind die Punkte aus Lauf, Sprung und Wurf zusammen.', 'Bleib in einer Zeile. Zähle die drei Zahlen dieser Zeile zusammen.', 'Mia: 6 + 8 + 5 = 19. Ben: 9 + 4 + 8 = 21. Ida: 8 + 7 + 7 = 22. Ida hat die meisten Punkte, obwohl Ben den besten Lauf hat.', { rows: [['', 'Lauf', 'Sprung', 'Wurf', 'zusammen'], ['Mia', '6', '8', '5', '?19'], ['Ben', '9', '4', '8', '?21'], ['Ida', '8', '7', '7', '?22']] })],
    ['Zufall',
      N('Im Beutel sind 3 rote und 5 blaue Kugeln. Du ziehst eine, ohne hinzusehen. Die Chance auf Rot ist 3 von ▢.', 8, '', 'Wie viele Kugeln sind insgesamt im Beutel?', 'Im Beutel sind 3 + 5 = 8 Kugeln. 3 davon sind rot. Die Chance auf Rot ist also 3 von 8.', { k: 'balls', red: 3, blue: 5 }),
      T('wheel', 'Färbe das Glücksrad so, dass die Chance auf Blau 3 von 8 ist.', 'Das Rad hat 8 gleich große Felder. Wie viele davon müssen blau sein?', '3 von 8 heißt: 3 der 8 Felder sind blau. Wo die blauen Felder liegen, ist egal. Es zählt nur, wie viele es sind.', { n: 8, colors: ['gelb', 'blau'], goal: { blau: 3 } }),
      C('Beutel A: 3 von 8 Kugeln sind rot. Beutel B: 3 von 5. Bei welchem Beutel ist die Chance auf Rot größer?', ['Beutel B', 'Beutel A', 'gleich groß'], 0, 'Beide haben gleich viele rote. Wo sind weniger blaue drin?', 'Beide Beutel haben 3 rote Kugeln. In B liegen nur 2 blaue dazwischen, in A sind es 5. Also ist die Chance auf Rot bei Beutel B größer.', tab(['Beutel', 'rot', 'blau', 'alle'], ['A', 3, 5, 8], ['B', 3, 2, 5])),
      N('Du wirfst einen roten und einen blauen Würfel. Wie viele Wege gibt es für die Summe 7?', 6, 'Wege', 'Geh die roten Zahlen von 1 bis 6 durch. Welche blaue Zahl passt jeweils?', '1 + 6, 2 + 5, 3 + 4, 4 + 3, 5 + 2 und 6 + 1. Das sind 6 Wege. Zu jeder roten Zahl passt genau eine blaue. Darum ist die 7 die häufigste Summe.', { k: 'wuerfel', list: [1, 6], c: ['rot', 'blau'] })],
    ['Kombinieren',
      N('Ida wählt Waffel oder Becher. Dazu nimmt sie eine Sorte: Vanille, Schoko oder Erdbeere. Wie viele verschiedene Eis gibt es?', 6, '', 'Jedes Ende des Baums ist ein Eis. Zähle die Enden.', 'An der Waffel hängen 3 Sorten und am Becher auch. Das sind 2 · 3 = 6 verschiedene Eis.', baum(['Waffel', 'Becher'], ['Vanille', 'Schoko', 'Erdbeere'])),
      N('Noah hat 3 T-Shirts und 4 Hosen. Der Baum zeigt nur die Hosen zum roten T-Shirt. Wie viele Outfits gibt es insgesamt?', 12, 'Outfits', 'An jedem T-Shirt hängen gleich viele Hosen. Wie viele Äste gibt es?', 'Zum roten T-Shirt passen 4 Hosen. Zu Blau und Grün auch. Das sind 3 · 4 = 12 Outfits. Du musst nicht jeden Zweig zeichnen.', baum(['rot', 'blau', 'grün'], ['kurz', 'lang', 'weit', 'eng'], 0)),
      T('folge', 'Aus den Ziffernkarten 1, 2 und 3 entstehen sechs Zahlen. Ordne sie. Tippe zuerst die kleinste an.', 'Halte die vordere Karte fest: erst alle Zahlen mit 1 vorne, dann mit 2, dann mit 3.', 'Mit der 1 vorne: 123 und 132. Mit der 2 vorne: 213 und 231. Mit der 3 vorne: 312 und 321. So geordnet siehst du, dass keine Zahl fehlt.', { items: ['123', '132', '213', '231', '312', '321'] }),
      N('Ida, Kim, Leo und Mia stellen sich in eine Reihe. Ida steht immer vorne. Wie viele Reihenfolgen gibt es?', 6, '', 'Ida steht fest. Es bleiben 3 Kinder für 3 Plätze.', 'Hinter Ida kann Kim, Leo oder Mia stehen. Die beiden anderen können jedes Mal noch tauschen. Das sind 3 · 2 = 6 Reihenfolgen.', { k: 'reihe', rows: ['Ida', '?', '?', '?'] })]);
})();

// Kurse Klasse 2 und 3: Formen und Spiegel, Körper, Linien und Flächen
(() => {
  const { C, N, T, kurs } = Bau;
  const R = (w, h, zellen, x) => ({ k: 'raster', w, h, zellen, ...x });
  const voll = (w, h, c, dx = 0, dy = 0) => Array.from({ length: w * h }, (_, i) => [dx + i % w, dy + Math.floor(i / w), c]);
  const koerper = (...l) => ({ k: 'solid', list: l.map(([s, cap, c]) => s === 'quader' ? { s, a: 2, b: 2, c: 2, cap } : { s, c, cap }) });
  const marke = (x, y, d = .24) => [[[x - d, y], [x, y + d], [x + d, y], [x, y - d]], 'pink'];
  const kreuz = (x, y, d = .2) => [[[[x - d, y - d], [x + d, y + d]]], [[[x - d, y + d], [x + d, y - d]]]];
  /** Mehrere Kästchenfiguren nebeneinander, jede mit einem Buchstaben darunter */
  const netze = (...l) => { let x0 = 0; const poly = [], lab = []; l.forEach((n, i) => { const w = Math.max(...n.map(c => c[0])) + 1, h = Math.max(...n.map(c => c[1])); n.forEach(([x, y]) => poly.push([[[x0 + x, 1 + h - y], [x0 + x + 1, 1 + h - y], [x0 + x + 1, 2 + h - y], [x0 + x, 2 + h - y]], 'gelb'])); lab.push([x0 + w / 2, .4, 'ABC'[i]]); x0 += w + 1; }); return { k: 'figur', nogrid: true, label: 'Drei Vorlagen aus Quadraten', poly, lab }; };

  kurs('formen2', 'green', 'Formen und Spiegel', 'Ecken zählen, spiegeln, bauen',
    ['Formen und Körper',
      N('Wie viele Ecken hat diese Form?', 5, 'Ecken', 'Fahre außen herum. Zähle jede Ecke einmal.', 'Unten sind 2 Ecken, an den Seiten 2, oben ist 1. Das sind 5 Ecken. Die Form ist ein Fünfeck.', { k: 'figur', nogrid: true, label: 'Form mit 5 Ecken', poly: [[[[1, 1], [6, 1], [6, 4], [3.5, 6], [1, 4]], 'green']] }),
      T('paare', 'Was gehört zusammen? Verbinde.', 'Zähle bei jeder Form die Ecken. Die Zahl steckt im Namen.', 'Das Dreieck hat 3 Ecken, das Viereck 4, das Sechseck 6. Der Kreis ist rund. Er hat keine Ecke.', { pairs: [['Dreieck', '3 Ecken'], ['Viereck', '4 Ecken'], ['Sechseck', '6 Ecken'], ['Kreis', 'keine Ecke']] }),
      C('Welcher Körper kann rollen und auch fest stehen?', ['Kugel', 'Zylinder', 'Würfel'], 1, 'Schau auf die Seiten. Welche sind rund? Welche sind flach?', 'Der Zylinder rollt, wenn er liegt. Auf seinen flachen Kreisen steht er fest. Die Kugel steht nie fest. Der Würfel rollt nicht.', koerper(['kugel', 'Kugel', 'pink'], ['zylinder', 'Zylinder', 'green'], ['quader', 'Würfel'])),
      C('Ali holt eine Dose Mais aus dem Regal. Welcher Körper ist die Dose?', ['Kugel', 'Zylinder', 'Würfel'], 1, 'Die Dose hat oben und unten einen flachen Kreis.', 'Die Dose hat zwei flache Kreise. Rundherum ist sie rund. Das ist ein Zylinder. Darum steht sie im Regal fest.', koerper(['kugel', 'Kugel', 'pink'], ['zylinder', 'Zylinder', 'green'], ['quader', 'Würfel']))],
    ['Spiegeln',
      C('Die rote Linie ist ein Spiegel. Wo ist das Spiegelbild vom blauen Kästchen?', ['A', 'B', 'C'], 1, 'Zähle vom blauen Kästchen bis zur roten Linie. Rechts ist es gleich weit.', 'Das blaue Kästchen ist vom Spiegel aus das dritte. Sein Spiegelbild B ist auf der anderen Seite auch das dritte.', R(6, 2, [[0, 0, 'blau']], { achse: ['v', 3], dinge: [[3, 0, 'A'], [5, 0, 'B'], [5, 1, 'C']] })),
      T('male', 'Male das Spiegelbild auf der rechten Seite an.', 'Fang an der roten Linie an. Das Spiegelbild liegt gleich weit weg.', 'Jedes Kästchen hat sein Bild gleich weit vom Spiegel. Nur auf der anderen Seite.', { w: 6, h: 3, zellen: [[2, 0, 'blau'], [2, 1, 'blau'], [1, 1, 'blau'], [0, 2, 'blau']], achse: ['v', 3], answer: [[3, 0], [3, 1], [4, 1], [5, 2]] }),
      C('Falte in Gedanken an der roten Linie. Passen beide Hälften genau aufeinander?', ['Ja', 'Nein'], 1, 'Schau auf die Dachspitze. Liegt sie auf der roten Linie?', 'Die Dachspitze liegt neben der Linie. Eine Dachseite ist länger. Die Hälften passen nicht. Das Haus ist nicht symmetrisch.', { k: 'figur', label: 'Schiefes Haus mit Faltlinie', poly: [[[[1, 0], [7, 0], [7, 3], [6, 5], [1, 3]], 'gelb']], dash: [[[4, -.5], [4, 5.5]]] }),
      N('Emil will ein Muster mit Spiegelachse malen. Wie viele Kästchen fehlen rechts noch?', 2, 'Kästchen', 'Jedes Kästchen links braucht rechts ein Gegenstück.', 'Links sind 5 Kästchen bunt, rechts erst 3. Es fehlen noch 2. Dann passt beim Falten alles aufeinander.', R(6, 3, [[2, 0, 'lila'], [2, 1, 'lila'], [1, 1, 'lila'], [0, 1, 'lila'], [2, 2, 'lila'], [3, 0, 'lila'], [3, 1, 'lila'], [4, 1, 'lila']], { achse: ['v', 3] }))],
    ['Bauen und legen',
      N('Wie viele Würfel hat das Gebäude?', 4, 'Würfel', 'Zähle Turm für Turm, von unten nach oben.', 'Turm für Turm: 1 + 2 + 1 = 4 Würfel.', { k: 'bau', plan: [[1, 2, 1]], c: 'gelb' }),
      N('Wie viele Würfel hat dieses Gebäude? Denk an die versteckten.', 5, 'Würfel', 'Kein Würfel schwebt. Unter dem oberen Würfel liegt noch einer.', 'Du siehst 4 Würfel. Einer liegt versteckt unter dem oberen. Turm für Turm: 2 + 1 + 1 + 1 = 5.', { k: 'bau', plan: [[2, 1], [1, 1]], c: 'blau' }),
      T('male', 'Lege eine Form aus 6 Plättchen. Tippe 6 Kästchen an.', 'Zähle beim Antippen mit. Die Form darfst du dir aussuchen.', 'Jede Form aus 6 Kästchen ist richtig. Es gibt viele verschiedene.', { w: 5, h: 4, c: 'gelb', anzahl: 6 }),
      C('Mia legt die rote Schlange. Ben legt den blauen Block. Wer braucht mehr Plättchen?', ['Mia', 'Ben', 'beide gleich viele'], 2, 'Die Schlange ist länger. Zähle trotzdem beide Formen.', 'Die Schlange hat 6 Plättchen. Der Block hat 2 Reihen mit je 3, also auch 6. Die Form ist anders, die Anzahl ist gleich.', R(7, 4, [...voll(6, 1, 'rot'), ...voll(3, 2, 'blau', 0, 2)]))]);

  kurs('geo3', 'blue', 'Körper, Linien, Flächen', 'Falten, prüfen, auslegen',
    ['Körper und Netze',
      N('Noah baut einen Würfel aus Knetkugeln und Stäbchen. An jede Ecke kommt eine Kugel. Wie viele Kugeln braucht er?', 8, 'Kugeln', 'Zähle erst die Ecken unten, dann die Ecken oben.', 'Unten sind 4 Ecken, oben auch 4. Ein Würfel hat 4 + 4 = 8 Ecken. Noah braucht 8 Kugeln.', (() => { const P = { A: [1, 1], B: [5, 1], C: [6.6, 2.4], D: [2.6, 2.4], E: [1, 5], F: [5, 5], G: [6.6, 6.4], H: [2.6, 6.4] }; return { k: 'figur', nogrid: true, label: 'Kantenmodell eines Würfels', poly: [...['AB', 'BC', 'CD', 'DA', 'EF', 'FG', 'GH', 'HE', 'AE', 'BF', 'CG', 'DH'].map(k => [[P[k[0]], P[k[1]]]]), ...Object.values(P).map(p => marke(...p))] }; })()),
      T('paare', 'Ein Würfel hat ... Verbinde.', 'Ecken sind spitz. Kanten sind die Linien. Flächen sind die glatten Seiten.', 'Ein Würfel hat 8 Ecken, 12 Kanten und 6 Flächen. Beim Quader sind es genauso viele.', { pairs: [['Ecken', '8'], ['Kanten', '12'], ['Flächen', '6']] }),
      T('netz', 'Ein Quadrat fehlt. Ergänze es zu einem Würfelnetz.', 'Die Viererreihe wird der Ring. Oben hängt schon der Deckel. Wo fehlt der Boden?', 'Jetzt sind es 6 Quadrate: 4 Wände, ein Deckel oben und ein Boden unten. Beim Falten landet keins auf einem anderen.', { w: 4, h: 3, given: [[0, 1], [1, 1], [2, 1], [3, 1], [1, 0]], solution: [[1, 2]] }),
      C('Sara will eine Würfelschachtel basteln. Welche Vorlage lässt sich zu einem Würfel falten?', ['A', 'B', 'C'], 1, 'Die Viererreihe wird der Ring. Deckel und Boden müssen auf verschiedenen Seiten hängen.', 'Bei B wird die Viererreihe zum Ring, und oben und unten klappt je ein Quadrat zu. Bei A und C landen Quadrate aufeinander.', netze([[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]], [[0, 1], [1, 1], [2, 1], [3, 1], [1, 0], [1, 2]], [[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [2, 0]]))],
    ['Linien und Symmetrie',
      C('Welche Linie ist eine Strecke?', ['a', 'b', 'c'], 0, 'Eine Strecke ist gerade und hat Anfang und Ende.', 'Linie a ist gerade und hat zwei Endpunkte: eine Strecke. Linie b ist krumm. Linie c hat kein Ende, sie ist eine Gerade.', { k: 'figur', nogrid: true, label: 'Drei Linien a, b und c', poly: [[[[1, 5], [6, 5]]], ...kreuz(1, 5), ...kreuz(6, 5), [[[0, 1], [8, 1]]], [(p => [...p, ...p.slice(1, -1).reverse()])(Array.from({ length: 17 }, (_, i) => [Math.round((1 + i * 5 / 16) * 100) / 100, Math.round((3 + .55 * Math.sin(i * Math.PI / 4)) * 100) / 100]))]], lab: [[8.8, 5, 'a'], [8.8, 3, 'b'], [8.8, 1, 'c']] }),
      C('Du hast einen Faltwinkel gefaltet. In welche Ecke vom Dreieck passt er genau?', ['A', 'B', 'C'], 0, 'Der Faltwinkel passt, wenn beide Seiten genau an den Kästchenlinien liegen.', 'Bei A laufen die Seiten genau an den Kästchenlinien entlang. Das ist ein rechter Winkel. B und C sind enger.', { k: 'figur', label: 'Dreieck im Gitter', poly: [[[[1, 1], [6, 1], [1, 4]], 'gelb']], lab: [[.5, .5, 'A'], [6.6, .5, 'B'], [.5, 4.5, 'C']] }),
      T('paare', 'Wie viele Symmetrieachsen hat die Figur? Verbinde.', 'Probiere Faltlinien: von oben nach unten, quer und schräg. Zähle nur, was genau passt.', 'Das Quadrat passt auch schräg gefaltet: 4 Achsen. Das Rechteck hat nur die 2 Mittellinien. Das Dreieck passt von jeder Ecke aus: 3. Beim Parallelogramm passt keine Faltlinie.', { pairs: [['Quadrat', '4 Achsen'], ['Rechteck', '2 Achsen'], ['Dreieck, alle Seiten gleich', '3 Achsen'], ['Parallelogramm', 'keine Achse']] }),
      C('Ein Fußballtor: Wie stehen die beiden Pfosten zueinander?', ['parallel', 'senkrecht', 'keins von beiden'], 0, 'Treffen sich die Pfosten? Miss ihren Abstand unten und oben.', 'Die Pfosten haben unten und oben den gleichen Abstand und treffen sich nie. Sie sind parallel. Senkrecht steht jeder Pfosten zur Latte.', { k: 'figur', nogrid: true, label: 'Fußballtor', poly: [[[[0, 0], [9, 0]]], [[[1, 0], [1, 4]]], [[[8, 0], [8, 4]]], [[[1, 4], [8, 4]]]] })],
    ['Umfang und Fläche',
      N('Emil baut einen Zaun um das Kaninchengehege. Wie viele Meter Zaun braucht er?', 14, 'm', 'Geh in Gedanken einmal außen herum. Es sind 4 Seiten.', 'Einmal außen herum: 4 + 3 + 4 + 3 = 14. Emil braucht 14 m Zaun. Dieser Weg heißt Umfang.', { k: 'rects', plain: true, fence: true, list: [{ w: 8, h: 6, lw: '4 m', lh: '3 m' }] }),
      N('Der Boden vom Gehege wird mit Platten ausgelegt. Wie viele Platten passen hinein?', 12, 'Platten', 'Zähle eine Reihe. Wie viele gleiche Reihen gibt es?', 'Es sind 3 Reihen mit je 4 Platten: 3 · 4 = 12. Die Fläche ist 12 Platten groß.', R(4, 3, voll(4, 3, 'green'))),
      T('rect', 'Ziehe ein Rechteck, das genau 12 Kästchen groß ist.', 'Probiere Reihen mit 6, 4 oder 3 Kästchen. Zähle mit.', 'Es gibt mehrere Rechtecke mit 12 Kästchen: 3 Reihen mit je 4 oder 2 Reihen mit je 6. Die Fläche ist gleich, die Form nicht.', { goal: { area: 12 }, solution: [4, 3] }),
      N('Lena klebt ein Band außen um ihr Bild. Das Bild ist 5 cm lang und 3 cm breit. Wie lang ist das Band?', 16, 'cm', 'Das Band läuft einmal außen herum. Das ist der Umfang.', 'Einmal außen herum: 5 + 3 + 5 + 3 = 16. Das Band ist 16 cm lang.', { k: 'rects', plain: true, list: [{ w: 7.5, h: 4.5, lw: '5 cm', lh: '3 cm' }] })]);
})();

// Kurs Klasse 4: Schriftlich rechnen bis zur Million
(() => {
  const { C, N, T, kurs } = Bau;
  const heft = (rows, strich) => { const w = Math.max(...rows.map(r => r.length)); return { k: 'kaestchen', rows: rows.map(r => r.padEnd(w)), ...(strich ? { strich } : {}) }; };
  const tafel = (...rows) => ({ k: 'tabelle', rows });

  kurs('schriftlich4', 'green', 'Schriftlich rechnen', 'Überschlagen, untereinander rechnen, prüfen',
    ['Plus, Minus und Überschlag',
      N('Im Stadion sitzen 30 000 Fans. 40 000 kommen noch dazu. Wie viele Fans sind es dann?', 70000, '', 'Die kleine Aufgabe ist 3 + 4. Es sind Zehntausender.', '3 + 4 = 7. Also sind es 7 Zehntausender: 30 000 + 40 000 = 70 000.', tafel(['', 'ZT', 'T', 'H', 'Z', 'E'], ['', '3', '0', '0', '0', '0'], ['+', '4', '0', '0', '0', '0'])),
      T('tabelle', 'Addiere Spalte für Spalte von rechts. Trag die Ziffern der Summe ein.', 'Beginne bei den Einern: 5 + 0 + 8. Schreib die letzte Ziffer und nimm den Übertrag mit.', 'Einer 13, Zehner 17, Hunderter 22, Tausender 5. Bei den Hundertern ist der Übertrag 2. Die Summe ist 5 273.', { rows: [['', 'T', 'H', 'Z', 'E'], ['', '2', '4', '7', '5'], ['+', '1', '8', '6', '0'], ['+', '', '9', '3', '8'], ['Summe', '?5', '?2', '?7', '?3']] }),
      N('Rechne schriftlich: 4 003 − 1 256', 2747, '', 'Bei den Zehnern und Hundertern steht 0. Hol vom Tausender: Aus den Nullen werden Neunen.', 'Nach dem Entbündeln steht oben 3, 9, 9 und 13. Also 13 − 6 = 7, 9 − 5 = 4, 9 − 2 = 7 und 3 − 1 = 2. Das Ergebnis ist 2 747.', heft(['  4003', '− 1256', ''], [1])),
      C('Die Klassenfahrt kostet 4 862 € für den Bus und 3 197 € für das Haus. In der Kasse sind 9 000 €. Reicht das Geld?', ['Ja, das Geld reicht.', 'Nein, es fehlt etwas.'], 0, 'Überschlage: Runde beide Preise auf Tausender und zähle zusammen.', 'Überschlag: 5 000 + 3 000 = 8 000. Das ist deutlich weniger als 9 000. Genau sind es 8 059 €.', tafel(['Was', 'Preis'], ['Bus', '4 862 €'], ['Haus', '3 197 €'], ['Kasse', '9 000 €']))],
    ['Schriftlich malnehmen',
      T('tabelle', '6 Kisten, in jeder 243 Äpfel. Zerlege die 243 und rechne jede Zeile aus.', 'Rechne erst die Hunderter: 2 · 6 = 12, also 200 · 6 = 1 200.', '200 · 6 = 1 200, 40 · 6 = 240 und 3 · 6 = 18. Zusammen: 1 200 + 240 + 18 = 1 458 Äpfel.', { rows: [['Aufgabe', 'Ergebnis'], ['200 · 6', '?1200'], ['40 · 6', '?240'], ['3 · 6', '?18'], ['243 · 6', '?1458']], pic: { k: 'model', total: '243 · 6', parts: ['200 · 6', '40 · 6', '3 · 6'] } }),
      N('Rechne schriftlich: 376 · 4', 1504, '', 'Beginne bei den Einern: 6 · 4 = 24. Schreib 4 und merk dir 2.', 'Einer: 6 · 4 = 24, schreib 4, merk 2. Zehner: 7 · 4 + 2 = 30, schreib 0, merk 3. Hunderter: 3 · 4 + 3 = 15. Das Ergebnis ist 1 504.', heft(['376 · 4', ''], [0])),
      C('Emil rechnet 58 · 47 und bekommt 638. Was ist schiefgegangen?', ['Die zweite Zeile gehört eine Stelle nach rechts.', 'Er hat 58 · 4 falsch gerechnet.', 'Er hat die zwei Zeilen falsch addiert.'], 0, 'Überschlage: 60 · 50 = 3 000. Schau dann, unter welcher Ziffer jede Zeile endet.', '406 ist 58 · 7. Das sind Einer, die Zeile endet unter der 7. Die erste Zeile ist 58 · 40 = 2 320. Richtig ist 2 320 + 406 = 2 726.', heft(['58 · 47', '   232 ', '   406 ', '   638 '], [0, 2])),
      N('Familie Kaya legt 52 Wochen lang jede Woche 15 € in die Urlaubskasse. Wie viel Euro sind es nach einem Jahr?', 780, '€', 'Rechne 52 · 15 schriftlich: erst mal 1 Zehner, dann mal 5.', '52 · 10 = 520 und 52 · 5 = 260. Zusammen: 520 + 260 = 780. In der Kasse sind 780 €.', heft(['52 · 15', ''], [0]))],
    ['Schriftlich teilen',
      T('tabelle', '4 Kinder teilen 852 Sticker gerecht. Wie viele Hunderter, Zehner und Einer bekommt jedes Kind?', 'Von den 5 Zehnern bleibt einer übrig. Tausche ihn in 10 Einer.', '8 Hunderter : 4 = 2. 5 Zehner : 4 = 1, ein Zehner bleibt. Mit ihm sind es 12 Einer: 12 : 4 = 3. Jedes Kind bekommt 213 Sticker.', { rows: [['', 'H', 'Z', 'E'], ['852', '8', '5', '2'], ['jedes Kind', '?2', '?1', '?3']], pic: { k: 'dienes', h: 8, z: 5, e: 2 } }),
      N('Rechne schriftlich: 683 : 5. Welcher Rest bleibt am Ende?', 3, '', 'Teile von links: erst 6 : 5, dann 18 : 5, dann 33 : 5.', '6 : 5 = 1, bleibt 1. 18 : 5 = 3, bleibt 3. 33 : 5 = 6, bleibt 3. Also 683 : 5 = 136 Rest 3.', heft([' 683:5='])),
      C('Welche Aufgabe rechnest du am besten im Kopf?', ['6 738 + 2 594', '999 + 458', '4 786 · 7'], 1, 'Such eine Zahl, die fast glatt ist.', '999 ist fast 1 000. Rechne 1 000 + 458 = 1 458 und nimm 1 wieder weg: 1 457. Die anderen Aufgaben sind krumm, die rechnest du schriftlich.', tafel(['Zahlen', 'Weg'], ['glatt, fast glatt', 'im Kopf'], ['krumm', 'schriftlich'])),
      C('Ida verteilt 612 Perlen gerecht auf 6 Gläser. Sie rechnet 612 : 6 = 12. Ihre Probe ergibt 12 · 6 = 72. Was fehlt im Ergebnis?', ['eine 0 in der Mitte: 102', 'eine 0 am Ende: 120', 'nichts, 12 stimmt'], 0, 'Nach der ersten 6 holst du die 1 herunter. Wie oft passt die 6 in die 1?', '6 : 6 = 1. Dann 1 : 6 = 0, also kommt eine 0 ins Ergebnis. Dann 12 : 6 = 2. Richtig ist 102. Probe: 102 · 6 = 612.', heft([' 612:6=12']))]);
})();

// Kurse Klasse 3 und 4: Größen (Geld, Längen, Gewichte, Liter, Zeit), Sachaufgaben, Zuordnungen
(() => {
  const { C, N, T, kurs } = Bau;
  const big = t => ({ k: 'big', t }), tab = (...rows) => ({ k: 'tabelle', rows }), geld = (...list) => ({ k: 'geld', list }), sprung = (punkte, bogen, breit) => ({ k: 'sprung', von: 0, spruenge: breit, punkte, bogen }), model = (total, ...parts) => ({ k: 'model', total, parts });
  const uhr = (h, m, digital) => ({ k: 'uhr', h, m, ...(digital ? { digital: true } : {}) }), waage = (links, rechts, neig = 0) => ({ k: 'waage', links, rechts, neig }), becher = (ml, max, schritt, fein) => ({ k: 'becher', ml, max, schritt, fein });

  kurs('groessen3', 'yellow', 'Geld, Längen und Zeit', 'Bezahlen, messen, Uhr lesen',
    ['Geld mit Komma',
      T('zahle', 'Lege genau 3,05 €.', 'Das Komma trennt Euro und Cent. Hinter dem Komma steht 05.', '3,05 € sind 3 € und 5 ct. Du legst 2 € + 1 € + 5 ct.', { betrag: 305, muenzen: [200, 100, 50, 10, 5], fallen: [[350, 'stelle', 'Das sind 3,50 €. Hinter dem Komma steht aber 05, also nur 5 ct.']] }),
      C('Wie viel Geld liegt hier?', ['4,80 €', '4,08 €', '48 €'], 1, 'Zähle erst die Euro, dann die Cent. Die Cent haben hinter dem Komma zwei Plätze.', 'Es sind 4 € und 8 ct. Die 8 ct brauchen eine Null davor: 4,08 €.', geld(200, 200, 5, 2, 1)),
      N('Eine Brezel kostet 1,80 €, ein Kakao 2,40 €. Wie viel kostet beides zusammen?', 4.2, '€', 'Rechne erst die Euro, dann die Cent. Aus 100 ct wird 1 €.', '1 € + 2 € = 3 €. 80 ct + 40 ct = 120 ct, das sind 1 € und 20 ct. Zusammen 4,20 €.', tab(['Brezel', '1,80 €'], ['Kakao', '2,40 €'])),
      N('Ali kauft einen Ball für 7,60 € und zahlt mit 10 €. Wie viel Geld bekommt er zurück?', 2.4, '€', 'Zähle weiter: erst bis 8 €, dann bis 10 €.', 'Von 7,60 € bis 8 € fehlen 40 ct. Von 8 € bis 10 € fehlen 2 €. Ali bekommt 2,40 € zurück.', sprung(['7,60 €', '8 €', '10 €'], ['+ ? ct', '+ ? €'], [1, 2]))],
    ['Längen und Gewichte',
      T('line', 'Ein Käfer ist 1 cm und 4 mm lang. Schiebe den Punkt ans Ende des Käfers.', 'Die Zahlen zeigen Zentimeter. Jeder kleine Schritt ist 1 mm.', '1 cm sind 10 mm. Dazu 4 mm: Der Käfer endet beim 14. kleinen Strich. Er ist 14 mm lang.', { min: 0, max: 2, steps: 20, answer: 14 }),
      N('Auf der Waage liegen 650 g Mehl. Wie viele Gramm fehlen noch bis 1 kg?', 350, 'g', 'Wie viele Gramm hat 1 kg? Ergänze bis dorthin.', '1 kg sind 1 000 g. Von 650 g bis 700 g fehlen 50 g, bis 1 000 g noch 300 g. Zusammen 350 g.', waage('650 g + ?', '1 kg')),
      T('paare', 'Was passt zusammen? Verbinde.', 'Stell dir die Dinge vor. Was ist schwer, was ist lang, was ist winzig?', 'Eine Tafel Schokolade wiegt 100 g, 1 Liter Milch etwa 1 kg. Eine Tür ist 2 m hoch, eine Ameise 5 mm lang.', { pairs: [['Tafel Schokolade', '100 g'], ['1 Liter Milch', '1 kg'], ['Tür', '2 m hoch'], ['Ameise', '5 mm lang']] }),
      N('Eine Runde um den Sportplatz ist 250 m lang. Wie viele Runden läufst du für 1 km?', 4, 'Runden', 'Wie viele Meter hat 1 km? Zähle in 250er-Schritten bis dorthin.', '1 km sind 1 000 m. 250 m + 250 m + 250 m + 250 m = 1 000 m. Das sind 4 Runden.', model('1 km', '250 m', '250 m', '…'))],
    ['Zeit',
      T('uhr', 'Stelle die Uhr auf 7:38 Uhr.', 'Geh mit dem großen Zeiger erst in 5er-Schritten bis zur 7. Dann folgen einzelne Minuten.', 'Bis zur 7 sind es 7 · 5 = 35 Minuten. 3 kleine Striche weiter sind es 38. Der kleine Zeiger ist schon ein Stück hinter der 7.', { h: 7, m: 38, schritt: 1 }),
      C('Welche Uhrzeit zeigt die Uhr?', ['4:37 Uhr', '5:37 Uhr', '7:22 Uhr'], 0, 'Der kleine Zeiger steht zwischen zwei Zahlen. Es gilt die Stunde, die schon vorbei ist.', 'Der kleine Zeiger steht zwischen 4 und 5. Der große steht 2 Striche hinter der 7: 35 + 2 = 37 Minuten. Es ist 4:37 Uhr.', uhr(4, 37)),
      N('Das Training beginnt um 16:45 Uhr und endet um 18:15 Uhr. Wie viele Minuten dauert es?', 90, 'min', 'Geh in Sprüngen: erst bis 17:00 Uhr, dann weiter bis 18:15 Uhr.', 'Bis 17:00 Uhr sind es 15 Minuten. Von 17:00 Uhr bis 18:15 Uhr sind es 75 Minuten. 15 + 75 = 90 Minuten.', sprung(['16:45', '17:00', '18:15'], ['+ ? min', '+ ? min'], [1, 3])),
      N('Sara läuft die Runde in 1 Minute und 15 Sekunden. Wie viele Sekunden sind das?', 75, 's', 'Eine Minute hat 60 Sekunden. Dazu kommen die 15 Sekunden.', 'Eine Minute sind 60 Sekunden. 60 + 15 = 75. Sara braucht 75 Sekunden.', uhr(1, 15, true))]);

  kurs('groessen4', 'pink', 'Größen mit Komma', 'Umrechnen, vergleichen, Sachaufgaben knacken',
    ['Liter und Tonnen',
      T('paare', 'Was passt zusammen? Verbinde.', 'Ein Glas ist klein, eine Badewanne groß. In Tonnen misst man nur sehr Schweres.', 'Ein Glas fasst etwa 200 ml, ein Eimer 10 l, eine Badewanne 150 l. Ein kleines Auto wiegt etwa eine Tonne.', { pairs: [['Trinkglas', '200 ml'], ['Eimer', '10 l'], ['Badewanne', '150 l'], ['kleines Auto', '1 t']] }),
      N('Wie viele Milliliter sind im Messbecher?', 750, 'ml', 'Schau, bis zu welchem Strich das Wasser reicht. Was steht dort?', 'Das Wasser reicht bis zum Strich mit 750 ml. Bis 1 l fehlen noch 250 ml.', becher(750, 1000, 250, 250)),
      N('In der Kanne ist 1 l Saft. Wie viele Gläser zu je 200 ml kannst du damit füllen?', 5, 'Gläser', 'Rechne erst um: Wie viele Milliliter sind 1 l? Zähle dann in 200er-Schritten.', '1 l sind 1 000 ml. 5 · 200 ml = 1 000 ml. Du kannst 5 Gläser füllen.', model('1 l', '200 ml', '200 ml', '…')),
      C('Die Brücke trägt 5 t. Ein Lastwagen wiegt 5 400 kg. Darf er hinüber?', ['Ja, das passt', 'Nein, er ist zu schwer'], 1, 'Vergleichen kannst du erst, wenn beide Gewichte in Kilogramm dastehen.', '5 t sind 5 000 kg. 5 400 kg sind mehr als 5 000 kg. Der Lastwagen ist zu schwer.', tab(['Brücke trägt', '5 t'], ['Lastwagen', '5 400 kg']))],
    ['Kommaschreibweise und Zeit',
      T('line', 'Das Maßband zeigt Meter. Schiebe den Punkt auf 1,40 m.', 'Hinter dem Komma stehen die Zentimeter: 40 cm. Von Strich zu Strich sind es 10 cm.', '1,40 m sind 1 m und 40 cm. Das sind 4 Schritte zu je 10 cm hinter der 1.', { min: 1, max: 2, steps: 10, answer: 4 }),
      C('Ida springt 2,3 m weit, Noah 2,27 m. Wer springt weiter?', ['Ida', 'Noah', 'Beide gleich weit'], 0, 'Schreibe beide Weiten mit zwei Plätzen hinter dem Komma.', '2,3 m sind 2,30 m, also 230 cm. 2,27 m sind 227 cm. Ida springt 3 cm weiter.', tab(['Ida', '2,3 m'], ['Noah', '2,27 m'])),
      N('Das Paket wiegt 2,05 kg. Wie viele Gramm sind das?', 2050, 'g', 'Hinter das Komma gehören drei Plätze. Fülle hinten mit einer Null auf.', '2,05 kg heißt 2,050 kg. Das sind 2 kg und 50 g, also 2 050 g.', waage('Paket', '2,05 kg')),
      N('Ein Film dauert 1 Stunde 50 Minuten, die Werbung davor 25 Minuten. Wie viele Minuten sind das zusammen?', 135, 'min', 'Rechne die Stunde erst in Minuten um. Eine Stunde hat 60 Minuten, nicht 100.', '1 Stunde 50 Minuten sind 60 + 50 = 110 Minuten. 110 + 25 = 135 Minuten.', tab(['Film', '1 h 50 min'], ['Werbung', '25 min']))],
    ['Sachaufgaben',
      T('tabelle', '4 Kugeln Eis kosten 8 €. Ergänze die Tabelle.', 'Verdopple oder rechne erst aus, was 1 Kugel kostet.', '1 Kugel kostet 2 €, denn 8 : 4 = 2. Also kosten 8 Kugeln 16 € und 3 Kugeln 6 €.', { rows: [['Kugeln Eis', '4', '8', '1', '3'], ['Preis in €', '8', '?16', '?2', '?6']] }),
      N('Von einem 1,50 m langen Band schneidet Ida 65 cm ab. Wie viele Zentimeter bleiben übrig?', 85, 'cm', 'Rechne erst um: Wie viele Zentimeter sind 1,50 m?', '1,50 m sind 150 cm. 150 cm − 65 cm = 85 cm.', model('1,50 m', '65 cm', '?')),
      C('28 Kinder fahren 2 Tage weg. Jedes zahlt 6 € für den Bus. Du suchst den Buspreis für alle. Welche Angabe brauchst du nicht?', ['2 Tage', '28 Kinder', '6 € je Kind'], 0, 'Überlege, was du rechnen würdest. Welche Zahl kommt in der Rechnung gar nicht vor?', 'Du rechnest 28 · 6 € = 168 €. Die 2 Tage kommen in der Rechnung nicht vor.', tab(['Kinder', '28'], ['Tage', '2'], ['Bus je Kind', '6 €'])),
      N('Emil kauft 4 Hefte zu je 1,50 € und einen Block für 3,20 €. Er zahlt mit 10 €. Wie viel bekommt er zurück?', 0.8, '€', 'Gefragt ist das Rückgeld. Rechne erst aus, was alles zusammen kostet.', '4 · 1,50 € = 6 €. Dazu 3,20 €: 9,20 €. 10 € − 9,20 € = 0,80 €.', model('10 €', '4 Hefte', 'Block', '?'),
        { schritte: [['Wie viel Euro kosten die 4 Hefte zusammen?', 6], ['Wie viel Euro kostet alles zusammen?', 9.2], ['Wie viel Euro bleiben von 10 €?', 0.8]] })]);
})();

// Kurse Klasse 4: Flächen und Umfang, Körper, Pläne, Spiegeln, Muster
(() => {
  const { C, N, T, kurs } = Bau;
  const block = (x0, y0, b, h, c = 'blau') => { const o = []; for (let y = 0; y < h; y++) for (let x = 0; x < b; x++) o.push([x0 + x, y0 + y, c]); return o; };
  /** Rechteck aus h Reihen mit je b Kästchen, aus dem Kästchen fehlen: fehlt = [[x, y], …] von links oben gezählt */
  const luecke = (b, h, fehlt) => ({ k: 'raster', w: b + 2, h: h + 2, zellen: block(1, 1, b, h).filter(e => !fehlt.some(q => q[0] + 1 === e[0] && q[1] + 1 === e[1])), label: 'Rechteck, aus dem Kästchen fehlen' });
  const qd = (x, y, s, c) => [[[x, y], [x + s, y], [x + s, y + s], [x, y + s]], c];
  const eck = (x, y, dx, dy) => [[[x, y], [x + dx * .5, y], [x + dx * .5, y + dy * .5], [x, y + dy * .5]], 'pink'];
  const quader = (a, b, h) => ({ k: 'bau', vorn: false, plan: Array.from({ length: b }, () => Array(a).fill(h)) });
  /** Bauplan (Zeilen von hinten nach vorn) und daneben drei Ansichten A, B, C */
  const mitBildern = (plan, bilder) => { const R = plan.length, poly = [], lab = []; plan.forEach((row, i) => row.forEach((n, j) => { poly.push(qd(j, R - 1 - i, 1, 'gelb')); lab.push([j + .5, R - .5 - i, `${n}`]); })); lab.push([plan[0].length / 2, -.75, 'vorn']); let x0 = plan[0].length + 1.5; bilder.forEach((b, i) => { b.forEach((h, j) => { for (let q = 0; q < h; q++) poly.push(qd(x0 + j, q, 1, 'blau')); }); lab.push([x0 + b.length / 2, -.75, 'ABC'[i]]); x0 += b.length + 1; }); return { k: 'figur', nogrid: true, label: 'Bauplan und drei Ansichten des Gebäudes', poly, lab }; };
  /** Netz eines Quaders: a lang, b breit, c hoch */
  const quadernetz = (a, b, c, farbe, namen) => { const F = { links: [0, b, b, c], vorn: [b, b, a, c], rechts: [a + b, b, b, c], hinten: [a + 2 * b, b, a, c], boden: [b, 0, a, b], deckel: [b, b + c, a, b] }, poly = [], lab = []; for (const n in F) { const [x, y, w, h] = F[n]; poly.push([[[x, y], [x + w, y], [x + w, y + h], [x, y + h]], farbe[n] || 'gelb']); if (namen[n]) lab.push([x + w / 2, y + h / 2, namen[n]]); } return { k: 'figur', nogrid: true, label: 'Netz eines Quaders', poly, lab }; };
  const TEIL = [{ f: 'dreieck', c: 'blau' }, { f: 'kreis', c: 'gelb' }, { f: 'kreis', c: 'gelb' }];

  kurs('geo4', 'blue', 'Flächen, Körper, Pläne', 'Auslegen, bauen, spiegeln',
    ['Rechtecke: Fläche und Umfang',
      N('Aus dem Rechteck fehlt oben ein Stück. Wie groß ist der Flächeninhalt der blauen Figur?', 16, 'Kästchen', 'Ergänze die Figur in Gedanken zum Rechteck: 3 Reihen mit je 6 Kästchen. Wie viele fehlen?', 'Das ganze Rechteck hätte 3 · 6 = 18 Kästchen. Es fehlen 2. 18 − 2 = 16: Der Flächeninhalt ist 16 Kästchen.', luecke(6, 3, [[3, 0], [3, 1]]), { fallen: [[18, 'schritt', 'Das ist das ganze Rechteck. Die 2 fehlenden Kästchen musst du noch abziehen.'], [20, 'operation', 'Die fehlenden Kästchen gehören nicht dazu. Zieh sie ab, statt sie dazuzuzählen.']] }),
      C('Ein Quadrat hat vier rechte Winkel und vier gleich lange Seiten. Ist es auch ein Rechteck?', ['Nein, ein Rechteck ist immer länglich', 'Ja, es ist ein besonderes Rechteck', 'Nein, es hat zu viele gleiche Seiten'], 1, 'Was braucht ein Viereck, um ein Rechteck zu sein? Schau auf die Ecken.', 'Ein Rechteck braucht vier rechte Winkel. Die hat das Quadrat. Darum ist jedes Quadrat ein Rechteck, und zwar ein besonderes.', { k: 'figur', label: 'Quadrat im Kästchengitter mit vier rechten Winkeln', poly: [[[[1, 1], [4, 1], [4, 4], [1, 4]], 'gelb'], eck(1, 1, 1, 1), eck(4, 1, -1, 1), eck(4, 4, -1, -1), eck(1, 4, 1, -1)] }),
      T('rect', 'Zieh ein Rechteck mit 12 Kästchen und dem Umfang 14.', 'Es gibt mehrere Rechtecke mit 12 Kästchen. Zähle bei jedem den Rand einmal außen herum.', '4 lang und 3 breit: Das sind 3 · 4 = 12 Kästchen. Der Umfang ist 4 + 3 + 4 + 3 = 14.', { goal: { area: 12, perim: 14 }, solution: [4, 3] }),
      N('Emils Beet ist 6 m lang und 2 m breit. Er baut einen Zaun außen herum. Wie viele Meter Zaun braucht er?', 16, 'm', 'Der Zaun läuft am Rand entlang. Brauchst du dafür den Umfang oder den Flächeninhalt?', 'Der Zaun läuft einmal außen herum. Das ist der Umfang: 6 + 2 + 6 + 2 = 16 m.', { k: 'rects', fence: true, list: [{ w: 6, h: 2, lw: '6 m', lh: '2 m' }] }, { fallen: [[12, 'begriff', 'Das ist der Flächeninhalt: So viele Kästchen passen hinein. Der Zaun läuft aber außen herum.'], [8, 'schritt', 'Das ist erst der halbe Weg. Es fehlen noch die zwei anderen Seiten.']] })],
    ['Körper',
      N('Wie viele Würfel stecken in diesem Quader? Zähle in Schichten.', 12, 'Würfel', 'Die untere Schicht hat 2 Reihen mit je 3 Würfeln. Wie viele Schichten liegen übereinander?', 'Eine Schicht hat 2 · 3 = 6 Würfel. Es sind 2 Schichten: 2 · 6 = 12 Würfel. Das ist der Rauminhalt des Quaders.', quader(3, 2, 2), { fallen: [[10, 'ablesen', 'Du hast nur die Würfel gezählt, die du siehst. Hinten unten sind noch welche versteckt.'], [6, 'schritt', 'Das ist nur eine Schicht. Es liegen 2 Schichten übereinander.']] }),
      C('Welches Bild zeigt das Gebäude von vorn?', ['Bild A', 'Bild B', 'Bild C'], 1, 'Von vorn zählt in jeder Spalte die größte Zahl. Vorn ist im Bauplan unten.', 'Die größten Zahlen der Spalten sind 2, 3 und 2. So hoch sind die Türme von vorn, von links nach rechts. Das zeigt Bild B.', mitBildern([[1, 3, 2], [2, 1, 2]], [[2, 1, 2], [2, 3, 2], [1, 3, 2]]), { fallen: [['Bild A', 'ablesen', 'Das ist nur die vordere Reihe. Dahinter ragt in der Mitte ein höherer Turm hervor.'], ['Bild C', 'ablesen', 'Das ist nur die hintere Reihe. Vorn links steht ein höherer Turm davor.']] }),
      T('netz', 'Ein Quadrat fehlt noch. Ergänze das Netz so, dass daraus ein Würfel wird.', 'Der Streifen aus vier Quadraten wird ein Ring. Oben hat er schon einen Deckel. Was fehlt noch?', 'Der Streifen wird der Ring. Darüber liegt der Deckel, darunter fehlt der Boden. Mit ihm sind es 6 Quadrate.', { w: 5, h: 4, given: [[0, 1], [1, 1], [2, 1], [3, 1], [1, 0]], solution: [[1, 2]] }),
      C('Sara faltet aus diesem Netz eine Schachtel. Das rosa Rechteck wird der Boden. Welches Rechteck wird der Deckel?', ['Rechteck A', 'Rechteck B', 'Rechteck C'], 2, 'Boden und Deckel sind gleich groß. Im Netz berühren sie sich nicht.', 'C ist genauso groß wie der Boden und berührt ihn nicht. Dazwischen liegt eine Wand. Darum wird C der Deckel.', quadernetz(4, 1, 2, { boden: 'pink' }, { vorn: 'A', hinten: 'B', deckel: 'C' }), { fallen: [['Rechteck A', 'regel', 'A hängt direkt am Boden. Nachbarn treffen sich an einer Kante, sie liegen nie gegenüber.'], ['Rechteck B', 'begriff', 'B ist höher als der Boden. Boden und Deckel sind aber gleich groß.']] })],
    ['Pläne, Spiegel, Muster',
      C('In welchem Planquadrat liegt der Schatz?', ['B5', 'E2', 'E3'], 1, 'Fahre vom Schatz gerade nach oben zum Buchstaben und gerade nach links zur Zahl.', 'Der Schatz liegt in Spalte E und Zeile 2. Erst der Buchstabe, dann die Zahl: E2.', { k: 'raster', w: 5, h: 5, namen: true, dinge: [[4, 1, 'schatz'], [0, 3, 'haus', 'pink'], [2, 2, 'baum', 'green']] }, { fallen: [['B5', 'ablesen', 'Du hast Spalte und Zeile vertauscht. Die Spalte ist E, die Zeile ist 2.'], ['E3', 'ablesen', 'Zähle die Zeilen von oben nach unten. Der Schatz liegt in Zeile 2.']] }),
      T('male', 'Spiegle die blaue Figur an der roten Achse. Male das Spiegelbild an.', 'Geh Kästchen für Kästchen vor: gleiche Zeile, gleich weit von der Achse entfernt.', 'Jedes Kästchen landet in derselben Zeile, genauso weit von der Achse entfernt wie vorher. Links und rechts sind vertauscht.', { w: 6, h: 4, zellen: [[2, 0, 'blau'], [2, 1, 'blau'], [1, 1, 'blau'], [1, 2, 'blau']], achse: ['v', 3], answer: [[3, 0], [3, 1], [4, 1], [4, 2]], c: 'gelb' }),
      C('Wie geht das Bandornament weiter? Was gehört an die Stelle mit dem Fragezeichen?', ['Dreieck', 'Kreis', 'Quadrat'], 1, 'Suche den Baustein, der sich immer wiederholt. Wo beginnt er von vorn?', 'Der Baustein ist Dreieck, Kreis, Kreis. Er wiederholt sich immer wieder. Nach dem Dreieck kommt darum ein Kreis.', { k: 'formen', list: [...TEIL, ...TEIL, TEIL[0], { f: 'frage' }] }, { fallen: [['Dreieck', 'regel', 'Sprich den Baustein mit: Dreieck, Kreis, Kreis. Am Fragezeichen bist du beim 2. Teil.'], ['Quadrat', 'ablesen', 'Ein Quadrat kommt im Band gar nicht vor. Suche den Baustein, der sich wiederholt.']] }),
      C('Mia legt einen Boden mit vielen gleichen Fliesen aus. Bei welcher Form bleiben immer Lücken?', ['Quadrat', 'Sechseck', 'Kreis'], 2, 'Stell dir viele gleiche Fliesen dicht nebeneinander vor. Wo bleibt immer etwas frei?', 'Kreise sind rund. Zwischen ihnen bleiben immer kleine Flecken frei. Quadrate und Sechsecke passen lückenlos zusammen.', { k: 'formen', list: [{ f: 'quadrat', c: 'blau', cap: 'Quadrat' }, { f: 'sechseck', c: 'gelb', cap: 'Sechseck' }, { f: 'kreis', c: 'pink', cap: 'Kreis' }] }, { fallen: [['Quadrat', 'regel', 'Quadrate passen Seite an Seite wie die Kästchen im Heft. Es bleibt keine Lücke.'], ['Sechseck', 'regel', 'Sechsecke passen lückenlos zusammen, so wie die Waben der Bienen.']] })]);
})();
