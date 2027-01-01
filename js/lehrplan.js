// Zuordnung aller Kurse zum Kerncurriculum Mathematik, Niedersachsen: Grundschule 1–4 (2017) und Gymnasium 5–10 (2015).
// l: Stufe (Index in LEVELS), lb: Lernbereich oder Kernkompetenz, s: Seite im jeweiligen Kerncurriculum,
// k: inhaltsbezogene Kompetenzbereiche, vor: Kurse, auf denen dieser aufbaut
globalThis.LEVELS = ['1–2', '3–4', '5–6', '7–8', '9–10', 'Extras'];
globalThis.EXTRAS = 5; // Stufen davor sind Klassenstufen
globalThis.GRUNDSCHULE = 2; // Stufen davor gehören zur Grundschule
globalThis.BEREICHE = { zahlen: 'Zahlen und Operationen', messen: 'Größen und Messen', raum: 'Raum und Form', funktion: 'Funktionaler Zusammenhang', daten: 'Daten und Zufall', muster: 'Muster und Strukturen' };
globalThis.LEHRPLAN = {
  // Klasse 1
  zahlen20: { l: 0, lb: 'Zahldarstellungen und Zahlbeziehungen verstehen', s: 27, k: ['zahlen', 'muster'], vor: [] },
  plus20: { l: 0, lb: 'Vorstellungen für Operationen, Grundaufgaben auswendig kennen', s: 28, k: ['zahlen'], vor: ['zahlen20'] },
  formen1: { l: 0, lb: 'Sich im Raum orientieren, geometrische Figuren erkennen', s: 32, k: ['raum', 'muster'], vor: [] },
  alltag1: { l: 0, lb: 'Größen sachgerecht verwenden, Daten erfassen', s: 35, k: ['messen', 'daten'], vor: ['zahlen20'] },
  // Klasse 2
  zahlen100: { l: 0, lb: 'Zahldarstellungen und Zahlbeziehungen verstehen', s: 27, k: ['zahlen', 'muster'], vor: ['zahlen20'] },
  plus100: { l: 0, lb: 'Sicher, verständig und geschickt rechnen', s: 30, k: ['zahlen'], vor: ['zahlen100', 'plus20'] },
  mal2: { l: 0, lb: 'Vorstellungen für Operationen, Kernaufgaben des kleinen Einmaleins', s: 28, k: ['zahlen', 'muster'], vor: ['plus20', 'zahlen100'] },
  groessen2: { l: 0, lb: 'Größen und Einheiten sachgerecht verwenden', s: 35, k: ['messen'], vor: ['alltag1', 'zahlen100'] },
  formen2: { l: 0, lb: 'Figuren, Körper und Symmetrien untersuchen', s: 33, k: ['raum', 'muster'], vor: ['formen1'] },
  daten2: { l: 0, lb: 'Daten erfassen, Wahrscheinlichkeiten vergleichen', s: 37, k: ['daten', 'muster'], vor: ['alltag1'] },
  // Klasse 3
  zahlen1000: { l: 1, lb: 'Zahldarstellungen und Zahlbeziehungen verstehen', s: 27, k: ['zahlen', 'muster'], vor: ['zahlen100'] },
  rechnen1000: { l: 1, lb: 'Schriftlich, überschlagend und flexibel rechnen', s: 30, k: ['zahlen'], vor: ['zahlen1000', 'plus100'] },
  mal3: { l: 1, lb: 'Kleines Einmaleins und Umkehraufgaben automatisiert', s: 29, k: ['zahlen', 'muster'], vor: ['mal2'] },
  groessen3: { l: 1, lb: 'Größen und Einheiten sachgerecht verwenden', s: 35, k: ['messen'], vor: ['groessen2', 'zahlen1000'] },
  geo3: { l: 1, lb: 'Geometrische Figuren erkennen, benennen und darstellen', s: 33, k: ['raum', 'messen'], vor: ['formen2'] },
  daten3: { l: 1, lb: 'Daten darstellen, Informationen entnehmen', s: 37, k: ['daten', 'muster'], vor: ['daten2'] },
  // Klasse 4
  mio: { l: 1, lb: 'Zahldarstellungen und Zahlbeziehungen verstehen', s: 27, k: ['zahlen', 'muster'], vor: ['zahlen1000'] },
  schriftlich4: { l: 1, lb: 'Schriftlich und flexibel rechnen', s: 30, k: ['zahlen'], vor: ['rechnen1000', 'mal3', 'mio'] },
  groessen4: { l: 1, lb: 'Einheiten umwandeln, mit Größen rechnen', s: 36, k: ['messen', 'muster'], vor: ['groessen3'] },
  geo4: { l: 1, lb: 'Umfang, Flächen- und Rauminhalte vergleichen und messen', s: 34, k: ['raum', 'messen'], vor: ['geo3'] },
  daten4: { l: 1, lb: 'Diagramme, Wahrscheinlichkeiten und Baumdiagramme', s: 38, k: ['daten'], vor: ['daten3'] },
  // Klasse 5 bis 10
  rechnen: { l: 2, lb: 'Umgang mit natürlichen Zahlen', s: 37, k: ['zahlen'], vor: ['mio', 'schriftlich4'] },
  teiler: { l: 2, lb: 'Umgang mit natürlichen Zahlen', s: 37, k: ['zahlen'], vor: ['rechnen'] },
  koerper: { l: 2, lb: 'Körper und Figuren', s: 38, k: ['raum', 'messen'], vor: ['rechnen'] },
  flaeche: { l: 2, lb: 'Körper und Figuren', s: 38, k: ['messen', 'raum'], vor: ['rechnen', 'geo4'] },
  winkel: { l: 2, lb: 'Körper und Figuren', s: 38, k: ['messen', 'raum'], vor: [] },
  brueche: { l: 2, lb: 'Umgang mit Brüchen', s: 39, k: ['zahlen'], vor: [] },
  bruchrechnen: { l: 2, lb: 'Umgang mit Brüchen', s: 39, k: ['zahlen'], vor: ['brueche', 'teiler'] },
  umfrage: { l: 2, lb: 'Planung und Durchführung statistischer Erhebungen', s: 40, k: ['daten'], vor: ['daten4'] },
  dezimal: { l: 2, lb: 'Umgang mit Dezimalzahlen', s: 41, k: ['zahlen', 'messen'], vor: ['brueche', 'groessen4'] },
  symmetrie: { l: 2, lb: 'Symmetrien', s: 42, k: ['raum'], vor: [] },
  daten: { l: 2, lb: 'Maßzahlen statistischer Erhebungen', s: 43, k: ['daten'], vor: ['umfrage'] },
  negativ: { l: 3, lb: 'Umgang mit negativen Zahlen', s: 44, k: ['zahlen'], vor: ['rechnen'] },
  zufall: { l: 3, lb: 'Wahrscheinlichkeit', s: 45, k: ['daten'], vor: ['brueche', 'daten'] },
  proportional: { l: 3, lb: 'Proportionale und antiproportionale Zusammenhänge', s: 46, k: ['funktion', 'zahlen'], vor: ['dezimal'] },
  prozent: { l: 3, lb: 'Proportionale und antiproportionale Zusammenhänge', s: 46, k: ['zahlen', 'funktion'], vor: ['proportional', 'dezimal'] },
  vielecke: { l: 3, lb: 'Längen, Flächen- und Rauminhalte und deren Terme', s: 47, k: ['messen', 'raum'], vor: ['flaeche', 'koerper'] },
  terme: { l: 3, lb: 'Elementare Termumformungen', s: 48, k: ['zahlen'], vor: ['negativ', 'rechnen'] },
  gleichungen: { l: 3, lb: 'Elementare Termumformungen', s: 48, k: ['zahlen'], vor: ['terme'] },
  dreiecke: { l: 3, lb: 'Entdeckungen an Dreiecken', s: 49, k: ['raum'], vor: ['winkel', 'symmetrie'] },
  baum: { l: 3, lb: 'Ein- und mehrstufige Zufallsversuche', s: 50, k: ['daten'], vor: ['zufall', 'bruchrechnen'] },
  linear: { l: 3, lb: 'Lineare Zusammenhänge', s: 51, k: ['funktion'], vor: ['proportional', 'negativ'] },
  lgs: { l: 3, lb: 'Lineare Zusammenhänge', s: 51, k: ['funktion', 'zahlen'], vor: ['linear', 'gleichungen'] },
  vierfeld: { l: 4, lb: 'Baumdiagramme und Vierfeldertafeln', s: 52, k: ['daten'], vor: ['baum', 'prozent'] },
  pythagoras: { l: 4, lb: 'Entdeckungen an rechtwinkligen Dreiecken und Ähnlichkeit', s: 53, k: ['raum', 'messen', 'zahlen'], vor: ['dreiecke', 'gleichungen'] },
  aehnlich: { l: 4, lb: 'Entdeckungen an rechtwinkligen Dreiecken und Ähnlichkeit', s: 53, k: ['raum', 'messen'], vor: ['dreiecke', 'proportional'] },
  trigo: { l: 4, lb: 'Entdeckungen an rechtwinkligen Dreiecken und Ähnlichkeit', s: 53, k: ['messen', 'raum'], vor: ['pythagoras', 'aehnlich'] },
  parabel: { l: 4, lb: 'Quadratische Zusammenhänge', s: 54, k: ['funktion', 'raum'], vor: ['linear', 'terme'] },
  quadgl: { l: 4, lb: 'Quadratische Zusammenhänge', s: 54, k: ['zahlen', 'funktion'], vor: ['parabel', 'gleichungen'] },
  kreis: { l: 4, lb: 'Kreis- und Körperberechnungen', s: 55, k: ['messen'], vor: ['vielecke'] },
  koerper2: { l: 4, lb: 'Kreis- und Körperberechnungen', s: 55, k: ['messen', 'raum'], vor: ['kreis', 'vielecke'] },
  exponential: { l: 4, lb: 'Exponentielle Zusammenhänge', s: 56, k: ['funktion'], vor: ['prozent', 'linear'] },
  potenzen: { l: 4, lb: 'Exponentielle Zusammenhänge', s: 56, k: ['zahlen'], vor: ['exponential'] },
  sinus: { l: 4, lb: 'Periodische Zusammenhänge', s: 57, k: ['funktion'], vor: ['trigo'] },
  grenzen: { l: 4, lb: 'Näherungsverfahren als Grenzprozesse', s: 58, k: ['zahlen'], vor: ['pythagoras', 'kreis'] },
  roboter: { l: 5, lb: 'Zusatz: Programmieren', k: [], vor: [] },
  logik: { l: 5, lb: 'Zusatz: Logik', k: [], vor: [] }
};

// Kurzschreibweisen für die Kursdateien
globalThis.Bau = {
  C: (q, options, answer, hint, why, pic, x) => ({ type: 'choice', q, options, answer, hint, why, pic, ...x }),
  N: (q, answer, unit, hint, why, pic, x) => ({ type: 'number', q, answer, unit, hint, why, pic, ...x, ...(answer < 0 ? { sign: true } : {}) }),
  T: (type, q, hint, why, x) => ({ type, q, hint, why, ...x }),
  kurs: (id, color, title, about, ...lessons) => COURSES.push({ id, color, title, about, lessons: lessons.map(([title, ...tasks]) => ({ title, tasks })) }),
  dazu: (id, title, ...tasks) => COURSES.find(c => c.id === id).lessons.push({ title, tasks })
};
