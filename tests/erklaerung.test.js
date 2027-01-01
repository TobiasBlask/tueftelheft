// Erklärungen (why) ab Klasse 5: Keine besteht nur aus einer Rechnung, keine ist zu lang, jede Rechnung darin geht auf, jede lässt sich vorlesen.
const test = require('node:test'), assert = require('node:assert');
const { marken } = require('../werkzeug/erklaerungen.js'); // lädt alle Inhalte
const saat = n => { let a = n; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };

test('Fertigkeiten ab Klasse 5: Erklärungen nennen die Idee, sind kurz und rechnen richtig', () => {
  for (const id of FERTIGE) { const f = FERTIG[id]; if (!f.gen || f.klasse < 5) continue;
    f.gen.forEach((g, gi) => { for (let k = 0; k < 120; k++) { const s = 1 + k % 3, t = g(s, saat(1000 * gi + k)); assert.deepStrictEqual(marken(t), [], `${id} gen[${gi}] Stufe ${s}: ${t.q} → ${t.why}`); } }); }
});
test('Kurs-Lektionen ab Klasse 5 und Extras: dasselbe für die festen Aufgaben', () => {
  const grund = new Set(Object.keys(KATALOG).filter(k => FERTIG[`${k}.${KATALOG[k][0][0]}`].klasse <= 4));
  for (const c of COURSES) if (!grund.has(c.id)) c.lessons.forEach((l, li) => l.tasks.forEach((t, i) => assert.deepStrictEqual(marken(t), [], `${c.id} Lektion ${li + 1} Aufgabe ${i + 1}: ${t.why}`)));
});
test('Vorlesen: Geteilt-Zeichen hinter Wort, Einheit und Grad', () => {
  for (const [a, b] of [['12 Zehntel : 4 = 3 Zehntel', '12 Zehntel geteilt durch 4 gleich 3 Zehntel'], ['90° : 2 = 45°', '90 Grad geteilt durch 2 gleich 45 Grad'], ['Zuerst die Fläche: 3 · 4 = 12', 'Zuerst die Fläche: 3 mal 4 gleich 12'], ['Maßstab 1 : 100', 'Maßstab 1 zu 100'], ['√(1 + 3) = 2', 'Wurzel aus 1 plus 3 gleich 2'], ['Dann mal π: π · 9 ≈ 28,3', 'Dann mal Pi: Pi mal 9 ungefähr 28,3'], ['Das sind 2 {2/3} Pizzen.', 'Das sind 2 und 2 Drittel Pizzen.'], ['Nimm nur die Teile mit x^{2}: 7x^{2} − 5x^{2}', 'Nimm nur die Teile mit x hoch 2: 7x hoch 2 minus 5x hoch 2'], ['Die Hälfte ist {1/2}: 3 Stücke', 'Die Hälfte ist ein halb: 3 Stücke'], ['Um 7:30 Uhr', 'Um 7 Uhr 30'], ['Abstand √((−2)² − 5)', 'Abstand Wurzel aus ( minus 2) hoch 2 minus 5']]) assert.strictEqual(Vorlesen.text(a), b);
});

test('Vorlesen: Nenner mit Namen, Lücken, Einheiten ohne Zahl, Dativ', () => {
  for (const [a, b] of [['{3/24} + {5/11}', '3 Vierundzwanzigstel plus 5 Elftel'], ['{1/15}, {7/30}, {3/125}', 'ein Fünfzehntel, 7 Dreißigstel, 3 Hundertfünfundzwanzigstel'], ['{6/11} = {?/77}', '6 Elftel gleich wie viele Siebenundsiebzigstel'], ['{35/6} = 5{?/6}', '35 Sechstel gleich 5 und wie viele Sechstel'],
    ['2π : {π/12} = 24', '2 Pi geteilt durch Pi Zwölftel gleich 24'], ['{3π/2}', '3 Pi halbe'], ['8 · ? = 16', '8 mal wie viel gleich 16'], ['Welche Zahl fehlt? 18 = 3 · 3 · ?', 'Welche Zahl fehlt? 18 gleich 3 mal 3 mal wie viel'], ['2 + ▢ = 6. Welche Zahl fehlt?', '2 plus wie viel gleich 6. Welche Zahl fehlt?'], ['3 ist 1 und ▢.', '3 ist 1 und wie viel.'], ['? · ? = 49', 'wie viel mal wie viel gleich 49'],
    // direkt hinter einer Zahl ist es keine Zahlenlücke
    ['389 + 298 = 487 ?', '389 plus 298 gleich 487?'], ['Die Tür ist 2 ▢ hoch.', 'Die Tür ist 2 Kästchen hoch.'],
    ['Ein Band ist {1/2} m lang.', 'Ein Band ist ein halb Meter lang.'], ['Wie viele ha sind 200 a?', 'Wie viele Hektar sind 200 Ar?'], ['Die Einheit mm ist kleiner.', 'Die Einheit Millimeter ist kleiner.'], ['Erst in l, dann in ml.', 'Erst in Liter, dann in Milliliter.'], ['Sprung in cm: 127', 'Sprung in Zentimeter: 127'], ['Tempo in km/h', 'Tempo in Kilometer pro Stunde'],
    ['Bei {1/5} sind sie größer als bei {1/8}.', 'Bei einem Fünftel sind sie größer als bei einem Achtel.'], ['{1/2} von {1/2}', 'ein halb von einem halben'],
    // Buchstaben, die keine Einheit sind, bleiben Buchstaben
    ['Setze in a + b ein.', 'Setze in a plus b ein.'], ['Abstand zur Geraden g?', 'Abstand zur Geraden g?'], ['a = 9 cm und 2a + 3', 'a gleich 9 Zentimeter und 2a plus 3']]) assert.strictEqual(Vorlesen.text(a), b);
});
