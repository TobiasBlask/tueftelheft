// Lernmodell je Fertigkeit: Was kann das Kind, was fehlt darunter, was kommt als Nächstes? Ohne Oberfläche, in Node testbar.
(() => {
  const SICHER = .8, WACKELT = .42, FRAGEN = 12, BLOCK = 4, L = Lernen;
  const nach = {}; for (const id of FERTIGE) for (const v of FERTIG[id].vor) (nach[v] ||= []).push(id);
  const da = id => !!FERTIG[id]?.gen;
  const klasse = s => s.klasse || 2 + 2 * Math.min(4, s.level);

  // ---------- Schätzung ----------
  // Startwert nur aus der Klassenstufe. Jede Antwort zählt danach mehr als diese Annahme.
  const start = (s, id) => { const d = klasse(s) - FERTIG[id].klasse; return d >= 2 ? .65 : d === 1 ? .5 : d === 0 ? .3 : .12; };
  const p = (s, id) => s.f[id]?.p ?? start(s, id);
  const eintrag = (s, id) => s.f[id] ||= { p: start(s, id), n: 0, s: 1, r: 0, box: 0, due: null };
  const klemme = x => +Math.max(.02, Math.min(.97, x)).toFixed(4);
  const geraten = t => t.type === 'choice' ? 1 / Math.max(2, t.options.length) : [.2, .15, .1][(t.stufe || 1) - 1];
  // Alle Fertigkeiten darunter oder darüber, mit Abstand
  function rundum(id, kanten) { const weit = new Map(), q = [[id, 0]]; while (q.length) { const [x, d] = q.shift(); for (const y of kanten(x)) if (!weit.has(y)) { weit.set(y, d + 1); q.push([y, d + 1]); } } return weit; }
  const unter = id => rundum(id, x => FERTIG[x].vor), ueber = id => rundum(id, x => nach[x] || []);

  /** Eine Antwort verbuchen. art: 'gleich' (allein geschafft), 'spaeter' (mit Hilfe), 'gezeigt' (Lösung gesehen) */
  function beleg(s, id, art, t, lernt = true) {
    const e = eintrag(s, id), g = geraten(t), q = e.p; e.n++;
    if (art === 'gleich') { e.p = q * .9 / (q * .9 + (1 - q) * g); if (lernt) e.p += (1 - e.p) * .1; e.r++; if (e.r >= 2 && e.s < 3) { e.s++; e.r = 0; } }
    else if (art === 'spaeter') { e.p = q + (.55 - q) * .3; e.r = 0; }
    else { e.p = q * .1 / (q * .1 + (1 - q) * (1 - g)); if (lernt) e.p += (1 - e.p) * .08; e.r = 0; e.s = Math.max(1, e.s - 1); }
    e.p = klemme(e.p);
    // Wer etwas kann, kann meist auch die Grundlagen. Wer etwas nicht kann, dem fehlt wohl auch, was darauf aufbaut.
    // Eigene Antworten zu einer Fertigkeit gehen immer vor.
    if (art === 'gleich') for (const [v, d] of unter(id)) { const x = eintrag(s, v); if (!x.n) x.p = klemme(x.p + (1 - x.p) * .5 * .7 ** (d - 1)); }
    if (art === 'gezeigt') {
      for (const [v, d] of ueber(id)) { const x = eintrag(s, v); if (!x.n) x.p = klemme(x.p * (1 - .45 * .7 ** (d - 1))); }
      for (const [v, d] of unter(id)) if (d === 1) { const x = eintrag(s, v); if (!x.n) x.p = klemme(x.p * .85); }
    }
  }
  const status = (s, id) => { const e = s.f[id], q = p(s, id); return q >= SICHER ? 'sicher' : e?.n && q < WACKELT ? 'wackelt' : e?.n ? 'dran' : 'neu'; };

  // ---------- Denkfehler ----------
  const nah = (a, b) => Math.abs(a - b) < 1e-6 * Math.max(1, Math.abs(b));
  /** Passt die falsche Antwort zu einem bekannten Denkfehler? → [Art, Satz] oder null */
  function denkfehler(t, v) {
    if (v === undefined || v === null) return null;
    const f = (t.fallen || []).find(([a]) => typeof v === 'number' ? nah(a, v) : a === v); if (f) return [f[1], f[2]];
    if (t.type !== 'number' || typeof v !== 'number') return null;
    const a = t.answer;
    if (t.schritte?.slice(0, -1).some(([, x]) => nah(x, v))) return ['schritt', 'Das ist ein guter Zwischenschritt. Ein Stück fehlt noch.'];
    if (a && nah(-a, v)) return ['vorzeichen', 'Die Zahl passt. Schau noch einmal auf das Vorzeichen.'];
    if (a) for (const k of [10, 100, 1000]) if (nah(a * k, v) || nah(a / k, v)) return ['stelle', 'Die Ziffern passen. Schau noch einmal auf die Stellen und das Komma.'];
    if (a && Math.abs(v - a) <= Math.max(1, Math.abs(a) * .03) && Math.abs(a) > 5) return ['rechnen', 'Du bist ganz nah dran. Rechne noch einmal nach.'];
    return null;
  }
  const merkeFehler = (s, art) => { for (const k in s.fehler) s.fehler[k] = +(s.fehler[k] * .97).toFixed(3); s.fehler[art] = +((s.fehler[art] || 0) + 1).toFixed(3); };
  const haeufig = s => Object.entries(s.fehler).filter(([k, n]) => FEHLER[k] && n >= 2).sort((a, b) => b[1] - a[1]).map(e => e[0]);

  // ---------- Aufgaben ----------
  function aufgabe(id, stufe, rnd = Math.random, nicht = []) {
    const g = FERTIG[id].gen; let t;
    for (let k = 0; k < 12; k++) { const i = Math.floor(rnd() * g.length); t = { ...g[i](stufe, rnd), stufe, gen: i }; if (!nicht.includes(kennung(t))) break; }
    return t;
  }
  /** Gleiche Frage, gleiches Bild und gleiche Auswahl gelten als dieselbe Aufgabe. Die Reihenfolge der Auswahl zählt nicht. */
  const kennung = t => t.q + JSON.stringify([t.pic || '', Array.isArray(t.options) ? t.options.map(o => JSON.stringify(o)).sort() : '']);

  // ---------- Einstieg finden: jede Frage soll möglichst viel verraten ----------
  function frage(s, d, rnd = Math.random) {
    const K = klasse(s), gefragt = new Set(d.map(x => x[0])), proKurs = {}; for (const [id] of d) { const k = FERTIG[id].kurs; proKurs[k] = (proKurs[k] || 0) + 1; }
    const im = id => FERTIG[id].klasse <= K && FERTIG[id].klasse >= Math.max(1, K - 2), alle = FERTIGE.filter(id => da(id) && im(id) && !gefragt.has(id)); if (!alle.length) return null;
    // Die erste Frage und die nach zwei Fehlversuchen soll gut gelingen.
    const frust = !d.length || (d.length > 1 && !d.at(-1)[1] && !d.at(-2)[1]), leicht = alle.filter(id => p(s, id) >= .55), pool = frust && leicht.length ? leicht : alle;
    const wert = id => { const q = p(s, id), n = [...unter(id).keys(), ...ueber(id).keys()].filter(im).length; return q * (1 - q) * (1 + .12 * Math.min(10, n)) * .4 ** (proKurs[FERTIG[id].kurs] || 0) * (.95 + .1 * rnd()); };
    const id = pool.reduce((a, b) => wert(b) > wert(a) ? b : a); return { id, stufe: p(s, id) > .6 ? 2 : 1 };
  }
  const nachFrage = (s, d, id, ok, t) => { beleg(s, id, ok ? 'gleich' : 'gezeigt', t, false); d.push([id, ok]); return d; };

  // ---------- Der Weg ----------
  /** Tiefste Grundlage, die für diese Fertigkeit fehlt */
  function grundlage(s, id, weg = new Set()) {
    for (const v of [...FERTIG[id].vor].sort((a, b) => p(s, a) - p(s, b))) { if (weg.has(v) || !da(v) || p(s, v) >= WACKELT) continue; weg.add(v); return grundlage(s, v, weg) || v; }
    return null;
  }
  const kurse = K => Object.keys(KATALOG).filter(k => KLASSE_VON[k] === K);
  const inLektion = (k, li) => KATALOG[k].map(([x]) => `${k}.${x}`).filter(id => FERTIG[id].li === li);
  /** Die nächsten Schritte: [{ art: 'lektion', id, li } | { art: 'train', fid, fuer? }] */
  function weg(s, n = 6) {
    const out = [], drin = new Set(), dazu = x => { const k = x.fid || `${x.id}/${x.li}`; if (!drin.has(k)) { drin.add(k); out.push(x); } };
    for (let K = klasse(s); K <= 10 && out.length < n; K++) for (const k of kurse(K)) {
      const lek = COURSES.find(c => c.id === k).lessons;
      for (let li = 0; li < lek.length; li++) {
        const offen = inLektion(k, li).filter(id => da(id) && p(s, id) < SICHER); if (!offen.length) continue;
        const g = grundlage(s, offen[0]); if (g && !offen.includes(g)) dazu({ art: 'train', fid: g, fuer: offen[0] });
        if (!s.stars[`${k}/${li}`]) dazu({ art: 'lektion', id: k, li });
        for (const fid of offen) { const h = grundlage(s, fid); if (h) dazu({ art: 'train', fid: h, fuer: fid }); dazu({ art: 'train', fid }); }
        if (out.length >= n) return out.slice(0, n);
      }
    }
    return out.slice(0, n);
  }
  const faellig = (s, heute) => Object.keys(s.f).filter(id => da(id) && s.f[id].due !== null && s.f[id].due <= heute).sort((a, b) => s.f[a].due - s.f[b].due || s.f[a].p - s.f[b].p);
  function empfehlung(s, heute) {
    const q = s.pause;
    if (q?.fid && da(q.fid)) return { art: 'train', fid: q.fid, i: q.i, grund: '' };
    if (q && COURSES.find(c => c.id === q.id)?.lessons[q.li]) return { art: 'lektion', id: q.id, li: q.li, i: q.i, grund: '' };
    if (faellig(s, heute).length >= 3 && !s.tage[heute]?.kopf) return { art: 'kopf', grund: '' };
    const w = weg(s), [a, b] = s.zuletzt.slice(-2);
    // Zweimal dasselbe ohne Durchbruch? Dann erst etwas anderes, das bringt Abwechslung.
    const e = w.find(x => !(x.fid && x.fid === a && x.fid === b)) || w[0]; if (!e) return { art: 'kopf', grund: 'Du hast alles geschafft, was hier drin ist!' };
    return { ...e, grund: e.fuer ? `Das brauchst du gleich für „${FERTIG[e.fuer].titel}“.` : '' };
  }
  function planen(s, id, gut, heute) {
    const e = eintrag(s, id), T = L.PAUSE;
    if (!gut) { e.box = 0; e.due = heute + 1; } else if (e.due === null) { e.box = 0; e.due = heute + T[0]; } else if (e.due <= heute) { e.box = Math.min(e.box + 1, T.length - 1); e.due = heute + T[e.box]; }
  }
  /** Gemischte Kopfübung aus Fälligem, Wackligem und Gekonntem */
  function mischung(s, heute, n, rnd = Math.random) {
    const geuebt = Object.keys(s.f).filter(id => da(id) && s.f[id].n > 0), l = [...new Set([...faellig(s, heute), ...geuebt.filter(id => p(s, id) < SICHER).sort((a, b) => p(s, a) - p(s, b)), ...geuebt.sort(() => rnd() - .5)])];
    const K = klasse(s), davor = id => da(id) && FERTIG[id].klasse >= K - 2 && FERTIG[id].klasse < K; // sonst auffüllen: aus den Klassen davor, notfalls aus der eigenen
    if (l.length < n) for (const id of FERTIGE.filter(FERTIGE.some(davor) ? davor : id => da(id) && FERTIG[id].klasse === K).sort(() => rnd() - .5)) if (!l.includes(id) && l.length < n) l.push(id);
    const out = l.slice(0, n);
    // Mit etwas Leichtem beginnen
    return out.sort((a, b) => (p(s, b) >= SICHER) - (p(s, a) >= SICHER));
  }

  // ---------- Was erklärt diesem Kind am besten? Gemessen, nicht nach Lerntyp vermutet ----------
  const quote = w => (w.ok + 2) / (w.n + 3);
  function einstieg(s) { const { clip, zeig } = s.wege, n = clip.n + zeig.n; if (n % 4 === 3) return clip.n <= zeig.n ? 'clip' : 'zeig'; return zeig.n >= 3 && quote(zeig) > quote(clip) + .1 ? 'zeig' : 'clip'; }
  const erklaert = (s, w, ok) => { const x = s.wege[w]; x.n++; if (ok) x.ok++; };

  // ---------- Überblick ----------
  function ueberblick(s) {
    const K = klasse(s), im = FERTIGE.filter(id => da(id) && FERTIG[id].klasse <= K), hier = im.filter(id => FERTIG[id].klasse === K), zaehl = l => l.filter(id => status(s, id) === 'sicher').length;
    const belegt = im.filter(id => s.f[id]?.n);
    return { klasse: K, sicher: zaehl(hier), von: hier.length, staerken: belegt.filter(id => status(s, id) === 'sicher').sort((a, b) => FERTIG[b].klasse - FERTIG[a].klasse || p(s, b) - p(s, a)), luecken: belegt.filter(id => status(s, id) === 'wackelt').sort((a, b) => FERTIG[a].klasse - FERTIG[b].klasse || p(s, a) - p(s, b)), fehler: haeufig(s) };
  }

  globalThis.Modell = { SICHER, WACKELT, FRAGEN, BLOCK, klasse, p, eintrag, beleg, status, denkfehler, merkeFehler, haeufig, aufgabe, kennung, frage, nachFrage, grundlage, weg, faellig, empfehlung, planen, mischung, einstieg, erklaert, ueberblick, inLektion, kurse, da };
})();
