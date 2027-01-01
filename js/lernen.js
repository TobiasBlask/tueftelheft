// Lernlogik ohne Oberfläche: Können, Wiederholung, Empfehlung, Punkte, Abzeichen, Profile. In Node testbar.
// Leitlinie: Es gibt nichts zu verlieren. Tagesziel und Serie gibt es nur in der Klausur-Mission (mission.js), und auch dort nie Minuspunkte.
(() => {
  // Kurse der Grundschule üben mit den Aufgaben ihrer Fertigkeiten
  for (const k in globalThis.KATALOG || {}) if (!GEN[k] && KLASSE_VON[k] <= 4) { const g = KATALOG[k].flatMap(([x]) => FERTIG[`${k}.${x}`].gen || []); if (g.length) GEN[k] = g; }
  const PAUSE = [1, 3, 7, 14, 30]; // Tage bis zur nächsten Wiederholung (Leitner-Fächer)
  const PUNKTE = { gleich: 10, spaeter: 5, gezeigt: 2 };
  const TITEL = ['Kritzelstift', 'Buntstift', 'Zeichenstift', 'Füller', 'Zirkel', 'Geodreieck', 'Rechenschieber', 'Formelsammlung', 'Sternkarte', 'Großes Tüftelheft'];

  const kennung = () => Array.from({ length: 3 }, () => Math.random().toString(36).slice(2, 8)).join('').slice(0, 16); // daran erkennt der Abgleich ein Kind auf allen Geräten wieder
  const neu = () => ({ v: 2, ab1: true, id: kennung(), start: false, name: '', level: 0, runde: 3, vorlesen: false, ton: true, flott: false, effekte: true, stars: {}, kurse: {}, xp: 0, tage: {}, abz: {}, geuebt: 0, pausen: 0, pause: null, bilder: [], wunsch: { text: '', alle: 5, ab: 0 },
    klasse: 0, mag: [], thema: '', f: {}, fehler: {}, wege: leer(), zuletzt: [], diagnose: [], geprueft: false, ki: true, mission: null, konto: [] });
  const leer = () => ({ clip: { n: 0, ok: 0 }, zeig: { n: 0, ok: 0 }, anders: { n: 0, ok: 0 } });
  const zahl = (x, a, b, sonst) => Number.isFinite(x) ? Math.max(a, Math.min(b, x)) : sonst;
  // Fertigkeiten, Fehler und Diagnose auf gültige Werte bringen. Unbekanntes fällt weg.
  function fertigkeiten(s) {
    const da = id => globalThis.FERTIG?.[id], f = {};
    for (const id in s.f) { const e = s.f[id]; if (da(id) && e && typeof e === 'object') f[id] = { p: zahl(e.p, .02, .97, .3), n: zahl(e.n, 0, 1e6, 0), s: Math.round(zahl(e.s, 1, 3, 1)), r: zahl(e.r, 0, 9, 0), box: Math.round(zahl(e.box, 0, PAUSE.length - 1, 0)), due: Number.isInteger(e.due) ? e.due : null }; }
    s.f = f; const fe = {}; for (const k in s.fehler) if (globalThis.FEHLER?.[k]) fe[k] = zahl(s.fehler[k], 0, 1e4, 0); s.fehler = fe;
    const w = leer(); for (const k in w) if (s.wege[k]) { w[k].n = zahl(s.wege[k].n, 0, 1e6, 0); w[k].ok = zahl(s.wege[k].ok, 0, w[k].n, 0); } s.wege = w;
    const liste = x => Array.isArray(x) ? x : [];
    s.klasse = s.klasse >= 1 && s.klasse <= 10 ? Math.round(s.klasse) : 0; s.mag = liste(s.mag).filter(k => globalThis.Werk?.WELTEN[k]); s.thema = s.thema.slice(0, 40); s.zuletzt = liste(s.zuletzt).filter(da).slice(-4); s.diagnose = liste(s.diagnose).filter(x => Array.isArray(x) && da(x[0])).map(x => [x[0], !!x[1]]);
    return s;
  }
  // Lernstand laden: fehlende Felder ergänzen und den alten Stand (nur Sterne) übernehmen
  function laden(roh, alt) {
    const s = neu();
    if (roh && typeof roh === 'object' && roh.v === 2) { for (const k in s) if (typeof roh[k] === typeof s[k] && roh[k] !== null) s[k] = roh[k];
      if (!roh.ab1) s.level = Math.min(5, Math.max(0, Math.round(s.level)) + 2); // Stand von vor der Grundschule: Stufe 0 war Klasse 5/6
      if (!/^[a-z0-9]{6,16}$/.test(s.id)) s.id = kennung();
      s.bilder = Array.isArray(s.bilder) ? s.bilder.filter(n => Number.isInteger(n) && n >= 0) : []; s.wunsch = { text: String(s.wunsch.text || '').slice(0, 40), alle: [3, 5, 10].includes(s.wunsch.alle) ? s.wunsch.alle : 5, ab: Number.isInteger(s.wunsch.ab) ? s.wunsch.ab : 0 }; s.mission = globalThis.Mission?.laden(roh.mission) || null; s.konto = globalThis.Mission?.ladenKonto(roh.konto) || []; return fertigkeiten(s); }
    if (alt && alt.stars) { s.level = 2; s.stars = { ...alt.stars }; for (const id in s.stars) { const c = id.split('/')[0], k = kurs(s, c); k.m = Math.max(k.m, s.stars[id] / 4); k.n += 4; } }
    return s;
  }
  // Mehrere Kinder auf einem Gerät: { v: 3, aktiv, profile: [Lernstand, …] }
  function ladenAlle(roh, alt) {
    if (roh && roh.v === 3 && Array.isArray(roh.profile) && roh.profile.length) { const profile = roh.profile.map(p => laden(p)); return { ...(Number.isInteger(roh.pin) && { pin: roh.pin }), v: 3, aktiv: Number.isInteger(roh.aktiv) && profile[roh.aktiv] ? roh.aktiv : 0, profile }; }
    return { v: 3, aktiv: 0, profile: [laden(roh, alt)] };
  }
  // Kalendertag als fortlaufende Nummer (lokale Zeit, unabhängig von der Sommerzeit)
  const tag = (d = new Date()) => Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
  const kurs = (s, id) => s.kurse[id] || (s.kurse[id] = { m: 0, n: 0, stufe: 1, r: 0, f: 0, box: 0, due: null });

  // Eine Antwort verbuchen. art: 'gleich' | 'spaeter' | 'gezeigt'
  function antwort(s, id, art, heute) {
    const k = kurs(s, id), z = { gleich: 1, spaeter: .55, gezeigt: 0 }[art];
    k.m += (z - k.m) * (k.n < 3 ? .4 : .22); k.n++;
    if (art === 'gleich') { k.r++; k.f = 0; if (k.r >= 3 && k.stufe < 3) { k.stufe++; k.r = 0; } }
    else { k.r = 0; k.f++; if (k.f >= 2 && k.stufe > 1) { k.stufe--; k.f = 0; } }
    return punkte(s, PUNKTE[art], heute, art === 'gleich');
  }
  // Wiederholung planen: gut gelaufen → längere Pause, sonst morgen wieder
  function planen(s, id, gut, heute) {
    const k = kurs(s, id);
    if (!gut) { k.box = 0; k.due = heute + 1; }
    else if (k.due === null) { k.box = 0; k.due = heute + PAUSE[0]; }
    else if (k.due <= heute) { k.box = Math.min(k.box + 1, PAUSE.length - 1); k.due = heute + PAUSE[k.box]; }
  }
  const faellig = (s, heute) => Object.keys(s.kurse).filter(id => LEHRPLAN[id] && s.kurse[id].due !== null && s.kurse[id].due <= heute).sort((a, b) => s.kurse[a].due - s.kurse[b].due || s.kurse[a].m - s.kurse[b].m);

  // ---------- Punkte und Stufen ----------
  const abXp = l => 50 * (l - 1) * l;
  function rang(xp) { let l = 1; while (xp >= abXp(l + 1)) l++; return { l, titel: TITEL[Math.min(l, TITEL.length) - 1], von: abXp(l), bis: abXp(l + 1), anteil: (xp - abXp(l)) / (abXp(l + 1) - abXp(l)) }; }
  function punkte(s, xp, heute, gleich) {
    const vor = rang(s.xp).l, t = s.tage[heute] || (s.tage[heute] = { xp: 0, n: 0, ok: 0, r: 0 });
    s.xp += xp; t.xp += xp;
    if (gleich !== undefined) { t.n++; if (gleich) t.ok++; }
    return { xp, aufstieg: rang(s.xp).l > vor ? rang(s.xp) : null };
  }
  const lerntage = s => Object.keys(s.tage).length;

  // ---------- Empfehlung ----------
  const kurseVon = l => Object.keys(LEHRPLAN).filter(id => LEHRPLAN[id].l === l && COURSES.some(c => c.id === id));
  const lektionen = id => COURSES.find(c => c.id === id).lessons;
  const offen = (s, id) => { const i = lektionen(id).findIndex((_, i) => !s.stars[`${id}/${i}`]); return i < 0 ? null : i; };
  const titel = id => COURSES.find(c => c.id === id).title;
  // Schwächste Grundlage, die für diesen Kurs gebraucht wird und nachweislich wackelt (auch über mehrere Ecken)
  function luecke(s, id, gesehen = new Set()) {
    let best = null;
    for (const v of LEHRPLAN[id].vor) {
      if (gesehen.has(v)) continue; gesehen.add(v);
      const k = s.kurse[v];
      if (k && k.n >= 1 && k.m < .45 && (!best || k.m < s.kurse[best].m)) best = v;
      const t = luecke(s, v, gesehen); if (t && (!best || s.kurse[t].m < s.kurse[best].m)) best = t;
    }
    return best;
  }
  function naechste(s) {
    for (const id of kurseVon(s.level)) { const k = s.kurse[id], li = offen(s, id); if (li !== null && !(k && k.sicher && li === 0)) return { id, li }; }
    for (const id of kurseVon(s.level)) { const li = offen(s, id); if (li !== null) return { id, li }; }
    return null;
  }
  function empfehlung(s, heute) {
    if (s.pause && COURSES.find(c => c.id === s.pause.id)?.lessons[s.pause.li]) return { art: 'lektion', id: s.pause.id, li: s.pause.li, i: s.pause.i, grund: '' };
    const f = faellig(s, heute), n = naechste(s), t = s.tage[heute];
    if (f.length >= 3 && !(t && t.kopf)) return { art: 'kopf', grund: '' };
    if (n) {
      const g = luecke(s, n.id);
      if (g) { const li = offen(s, g); return li === null ? { art: 'ueben', id: g, grund: `Das hilft dir gleich bei „${titel(n.id)}“.` } : { art: 'lektion', id: g, li, grund: `Das hilft dir gleich bei „${titel(n.id)}“.` }; }
      return { art: 'lektion', ...n, grund: '' };
    }
    return { art: 'kopf', grund: 'Alle Lektionen dieser Klasse sind geschafft!' };
  }

  // ---------- Kopfübung zusammenstellen: Fälliges, Wackliges, Aktuelles, gemischt ----------
  function mischung(s, heute, n = 6, rnd = Math.random) {
    const kann = id => GEN[id] && GEN[id].length, dabei = Object.keys(s.kurse).filter(id => LEHRPLAN[id] && kann(id) && s.kurse[id].n > 0);
    const wacklig = dabei.filter(id => s.kurse[id].m < .7).sort((a, b) => s.kurse[a].m - s.kurse[b].m), rest = dabei.filter(id => s.kurse[id].m >= .7).sort(() => rnd() - .5);
    const list = [...new Set([...faellig(s, heute).filter(kann), ...wacklig, ...rest])];
    if (list.length < 3) { const vorher = s.level > 0 && s.level < EXTRAS ? kurseVon(s.level - 1) : kurseVon(s.level < EXTRAS ? 0 : GRUNDSCHULE).slice(0, 5); for (const id of vorher.filter(kann).sort(() => rnd() - .5)) if (!list.includes(id) && list.length < 5) list.push(id); }
    const out = []; for (let i = 0; out.length < n; i++) out.push(list[i % list.length]);
    // gleiche Themen nicht direkt hintereinander
    return out;
  }
  const aufgabe = (id, stufe, rnd = Math.random, nicht) => { const g = GEN[id]; let i = Math.floor(rnd() * g.length); if (g.length > 1 && i === nicht) i = (i + 1) % g.length; return { ...g[i](stufe, rnd), gen: i }; };

  // ---------- Einstufung: Fragen aus den Grundlagen und der gewählten Klasse ----------
  function testplan(l) {
    const a = { 0: ['zahlen20', 'plus20', 'zahlen100', 'plus100', 'mal2'], 1: ['zahlen1000', 'rechnen1000', 'mal3', 'mio', 'schriftlich4'], 2: ['rechnen', 'brueche', 'winkel', 'flaeche', 'teiler'], 3: ['bruchrechnen', 'dezimal', 'negativ', 'proportional', 'terme'], 4: ['terme', 'gleichungen', 'linear', 'baum', 'pythagoras'] };
    return a[l] || a[2];
  }
  function einstufen(s, ergebnis) { // ergebnis: [[id, richtig]]
    for (const [id, ok] of ergebnis) { const k = kurs(s, id); k.n = Math.max(k.n, 1); k.m = ok ? Math.max(k.m, .75) : Math.min(k.m || .25, .3); k.stufe = ok ? 2 : 1; if (ok) k.sicher = true; else delete k.sicher; }
  }

  // ---------- Fortschritt ----------
  const koennen = (s, id) => { const L = lektionen(id).length, d = lektionen(id).filter((_, i) => s.stars[`${id}/${i}`]).length, k = s.kurse[id]; return { fertig: d, von: L, m: k ? k.m : 0, n: k ? k.n : 0 }; };
  function bereich(s, b, l) { // Mittel aus erledigten Lektionen und Sicherheit
    const ids = kurseVon(l).filter(id => LEHRPLAN[id].k.includes(b)); if (!ids.length) return 0;
    return ids.reduce((x, id) => { const k = koennen(s, id); return x + .6 * k.fertig / k.von + .4 * k.m * Math.min(1, k.n / 4); }, 0) / ids.length;
  }
  const ABZ = [
    ['erste', 'Erster Strich', 'Schließe eine Lektion ab.', s => Object.keys(s.stars).length >= 1],
    ['drei', 'Volle Punktzahl', 'Hole in einer Lektion 3 Sterne.', s => Object.values(s.stars).some(n => n === 3)],
    ['kurs', 'Kapitel zu', 'Schließe einen ganzen Kurs ab.', s => COURSES.some(c => c.lessons.every((_, i) => s.stars[`${c.id}/${i}`]))],
    ['zehn', 'Zehnerpack', 'Schließe 10 Lektionen ab.', s => Object.keys(s.stars).length >= 10],
    ['kopf', 'Kopfsache', 'Mache 5 Kopfübungen.', s => s.geuebt >= 5],
    ['tage3', 'Dreimal da', 'Lerne an 3 verschiedenen Tagen.', s => lerntage(s) >= 3],
    ['tage10', 'Zehnmal da', 'Lerne an 10 verschiedenen Tagen.', s => lerntage(s) >= 10],
    ['tage30', 'Alter Hase', 'Lerne an 30 verschiedenen Tagen.', s => lerntage(s) >= 30],
    ['pause', 'Gute Pause', 'Mache nach einer Runde eine Pause.', s => s.pausen >= 1],
    ['luecke', 'Lücke zu', 'Bringe ein wackliges Thema auf sicheren Stand.', s => Object.values(s.kurse).some(k => k.war && k.m >= .7)],
    ['breit', 'Rundblick', 'Lerne in fünf Kompetenzbereichen.', s => Object.keys(BEREICHE).filter(b => Object.keys(s.stars).some(id => LEHRPLAN[id.split('/')[0]]?.k.includes(b))).length >= 5],
    ['hundert', 'Hundert richtig', 'Löse 100 Aufgaben beim ersten Versuch.', s => Object.values(s.tage).reduce((a, t) => a + t.ok, 0) >= 100]
  ];
  function abzeichen(s, heute) {
    for (const k of Object.values(s.kurse)) if (k.n >= 2 && k.m < .45) k.war = true;
    const neuDa = ABZ.filter(([id, , , f]) => !s.abz[id] && f(s)); neuDa.forEach(([id]) => { s.abz[id] = heute; }); return neuDa;
  }

  globalThis.Lernen = { neu, laden, ladenAlle, tag, kurs, antwort, planen, faellig, rang, punkte, lerntage, kurseVon, naechste, empfehlung, luecke, mischung, aufgabe, testplan, einstufen, koennen, bereich, ABZ, abzeichen, PAUSE };
})();
