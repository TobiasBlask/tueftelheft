// Klausur-Mission: bis zur Klassenarbeit üben, sich für die Prüfung qualifizieren, echtes Geld verdienen. Ohne Oberfläche, in Node testbar.
// Die App zahlt nichts aus. Sie führt nur Buch, das Geld geben die Eltern.
// Leitlinie für Kinder mit ADHS: Verdientes bleibt immer, eine Serie fällt nie auf null, jeder Fortschritt ist sofort zu sehen.
(() => {
  const JE = 50, JE_TAG = 30; // Punkte je Fertigkeit: höchstens 50, davon 30 am Tag. So lohnt es sich, an einem anderen Tag wiederzukommen.
  const PUNKTE = { gleich: 10, spaeter: 5, gezeigt: 0 }, ANTEIL = .8, BESTANDEN = .75, ALLE = 5; // jeder fünfte Tag der Serie zählt doppelt
  const ganz = (x, a, b, sonst) => Number.isFinite(x) ? Math.round(Math.max(a, Math.min(b, x))) : sonst;
  const wochenende = d => [0, 6].includes(new Date(d * 864e5).getUTCDay());
  const istFrei = (m, d) => m.frei && wochenende(d);
  /** Lerntage von heute bis zum Tag vor der Arbeit */
  function lerntage(von, termin, frei) { let n = 0; for (let d = von; d < termin; d++) if (!(frei && wochenende(d))) n++; return n; }
  const noetig = n => Math.max(1, Math.min(12, Math.round(n * .6)));
  /** So viel kann es höchstens kosten (in Cent). Zählt freie Tage mit, denn auch dann darf das Kind lernen. */
  function hoechstens({ von, termin, tagesgeld, praemie }) { const n = Math.max(0, termin - von); return praemie + tagesgeld * (n + Math.floor(n / ALLE)); }

  /** o: { kurse, ids, von, termin, min, tagesgeld, praemie, frei } */
  const neu = o => ({ kurse: [...o.kurse], ids: [...o.ids], von: o.von, termin: o.termin, min: o.min, tagesgeld: o.tagesgeld, praemie: o.praemie, frei: !!o.frei, noetig: noetig(lerntage(o.von, o.termin, o.frei)), punkte: {}, tage: {}, serie: 0, joker: 1, letzter: o.von, nach: {}, probe: null, proben: [], geschafft: 0 });

  /** Eltern ändern Termin, Themen oder Geld. Alles Gesammelte bleibt. */
  function aendere(m, o) { Object.assign(m, { kurse: [...o.kurse], ids: [...o.ids], termin: o.termin, min: o.min, tagesgeld: o.tagesgeld, praemie: o.praemie, frei: !!o.frei, noetig: noetig(lerntage(m.von, o.termin, o.frei)) }); if (m.probe && !m.probe.plan.every(id => m.ids.includes(id))) m.probe = null; return m; }
  // Bei sehr kurzer Frist fällt die Tagesgrenze weg, sonst wäre das Ziel nicht zu schaffen
  const jeTag = m => lerntage(m.von, m.termin, m.frei) < 3 ? JE : JE_TAG;

  /** Gespeicherten Stand auf gültige Werte bringen, sonst null */
  function laden(r) {
    if (!r || typeof r !== 'object' || !Array.isArray(r.ids)) return null; const da = id => globalThis.FERTIG?.[id]?.gen, ids = r.ids.filter(da);
    if (!ids.length || !Number.isInteger(r.von) || !Number.isInteger(r.termin) || r.termin <= r.von) return null;
    const m = neu({ kurse: (Array.isArray(r.kurse) ? r.kurse : []).filter(k => globalThis.KATALOG?.[k]), ids, von: r.von, termin: r.termin, min: ganz(r.min, 5, 60, 30), tagesgeld: ganz(r.tagesgeld, 0, 1000, 0), praemie: ganz(r.praemie, 0, 20000, 0), frei: r.frei });
    m.noetig = ganz(r.noetig, 1, 60, m.noetig); for (const id of ids) { if (r.punkte?.[id]) m.punkte[id] = ganz(r.punkte[id], 0, JE, 0); if (r.nach?.[id]) m.nach[id] = ganz(r.nach[id], 0, 99, 0); }
    for (const d in r.tage || {}) { const t = r.tage[d]; if (/^\d+$/.test(d) && t) m.tage[d] = { s: ganz(t.s, 0, 86400, 0), ok: ganz(t.ok, 0, 1e4, 0), p: Object.fromEntries(Object.entries(t.p || {}).filter(([id]) => ids.includes(id)).map(([id, n]) => [id, ganz(n, 0, JE, 0)])), da: !!t.da }; }
    m.serie = ganz(r.serie, 0, 1e4, 0); m.joker = ganz(r.joker, 0, 3, 1); m.letzter = ganz(r.letzter, r.von, 1e6, r.von); m.geschafft = ganz(r.geschafft, 0, 1e6, 0);
    const erg = e => (Array.isArray(e) ? e : []).filter(x => Array.isArray(x) && da(x[0])).map(x => [x[0], !!x[1]]);
    if (r.probe && Array.isArray(r.probe.plan) && r.probe.plan.length && r.probe.plan.every(da)) m.probe = { seed: ganz(r.probe.seed, 0, 2 ** 31, 1), plan: [...r.probe.plan], erg: erg(r.probe.erg).slice(0, r.probe.plan.length) };
    m.proben = (Array.isArray(r.proben) ? r.proben : []).filter(p => p && Number.isInteger(p.tag)).map(p => ({ tag: p.tag, erg: erg(p.erg), ok: !!p.ok }));
    return m;
  }
  const ladenKonto = r => (Array.isArray(r) ? r : []).filter(b => b && Number.isInteger(b.tag) && Number.isInteger(b.ct) && ['tag', 'pruefung', 'aus', 'pin'].includes(b.was)).map(({ tag, ct, was }) => ({ tag, ct, was }));

  // ---------- Tage und Serie ----------
  const laeuft = (m, heute) => !!m && heute < m.termin;
  /** Vergangene Tage nachtragen: Ein verpasster Tag kostet einen Joker. Ohne Joker wird die Serie halbiert, nie gelöscht. */
  function nachtragen(m, heute) {
    const bis = Math.min(heute, m.termin);
    for (let d = m.letzter; d < bis; d++) if (!m.tage[d]?.da && !istFrei(m, d) && m.serie) { if (m.joker) m.joker--; else m.serie = Math.floor(m.serie / 2); }
    if (bis > m.letzter) m.letzter = bis;
  }
  const tag = (m, heute) => m.tage[heute] ||= { s: 0, ok: 0, p: {}, da: false };
  const brauchtOk = m => Math.max(1, Math.round(m.min / 3)); // gelöste Aufgaben, damit reines Offenlassen nicht zählt
  /** Tagesziel erreicht? Dann einmal gutschreiben. Zurückgestellte Uhr: kein zweites Mal kassieren. */
  function pruefeTag(s, heute) {
    const m = s.mission, t = m.tage[heute]; if (!t || t.da || heute < m.letzter || t.s < m.min * 60 || t.ok < brauchtOk(m)) return null;
    t.da = true; m.serie++; const doppelt = m.serie % ALLE === 0, joker = doppelt && m.joker < 3; if (joker) m.joker++;
    const ct = m.tagesgeld * (doppelt ? 2 : 1); if (ct) s.konto.push({ tag: heute, ct, was: 'tag' }); return { ct, doppelt, joker, serie: m.serie };
  }
  /** Aktive Lernzeit in Sekunden gutschreiben */
  function zeit(s, heute, sek) { const m = s.mission; if (!laeuft(m, heute)) return null; nachtragen(m, heute); tag(m, heute).s += Math.max(0, sek); return pruefeTag(s, heute); }
  /** Eine gelöste Aufgabe. → { plus, tag } */
  function antwort(s, id, art, heute) {
    const m = s.mission; if (!laeuft(m, heute)) return { plus: 0, tag: null }; nachtragen(m, heute); const t = tag(m, heute); if (art !== 'gezeigt') t.ok++;
    let plus = 0; if (m.ids.includes(id)) { if (art !== 'gezeigt') m.nach[id] = (m.nach[id] || 0) + 1; plus = Math.max(0, Math.min(PUNKTE[art], JE - (m.punkte[id] || 0), jeTag(m) - (t.p[id] || 0))); if (plus) { m.punkte[id] = (m.punkte[id] || 0) + plus; t.p[id] = (t.p[id] || 0) + plus; } }
    return { plus, tag: pruefeTag(s, heute) };
  }

  // ---------- Qualifikation ----------
  const summe = m => m.ids.reduce((a, id) => a + (m.punkte[id] || 0), 0);
  function stand(m, heute) {
    const t = m.tage[heute] || { s: 0, ok: 0, p: {}, da: false }, punkte = summe(m), ziel = Math.ceil(m.ids.length * JE * ANTEIL / 10) * 10, tage = Object.values(m.tage).filter(x => x.da).length, letzte = m.proben.at(-1);
    const quali = punkte >= ziel && tage >= m.noetig;
    // Nach einer nicht bestandenen Prüfung erst die Themen üben, die gefehlt haben. Dann gibt es sofort die nächste Chance.
    const offen = letzte && !letzte.ok ? letzte.erg.filter(x => !x[1]).map(x => x[0]).filter((id, i, l) => l.indexOf(id) === i && m.ids.includes(id) && !(m.nach[id] >= 2)) : [];
    return { heute: t, min: Math.floor(t.s / 60), anteil: Math.min(1, t.s / 60 / m.min), fehltOk: Math.max(0, brauchtOk(m) - t.ok), punkte, ziel, tage, noetig: m.noetig, quali, offen, darf: laeuft(m, heute) && quali && !m.geschafft && !offen.length, rest: Math.max(0, m.termin - heute) };
  }
  /** Prüfung zusammenstellen: 8 bis 12 Aufgaben aus allen Themen der Arbeit */
  function starte(m, rnd = Math.random) {
    const n = Math.max(8, Math.min(12, m.ids.length)), misch = l => l.map(x => [rnd(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]), plan = [];
    while (plan.length < n) plan.push(...misch(m.ids).slice(0, n - plan.length));
    return m.probe = { seed: Math.floor(rnd() * 1e9), plan, erg: [] };
  }
  /** Zufall mit festem Startwert: Wer die Prüfung unterbricht, bekommt dieselbe Aufgabe wieder. */
  function wuerfel(seed) { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function werte(s, heute) {
    const m = s.mission, erg = m.probe.erg, gut = erg.filter(x => x[1]).length, ok = gut / erg.length >= BESTANDEN, p = { tag: heute, erg, ok }; m.proben.push(p); m.probe = null;
    if (ok && !m.geschafft) { m.geschafft = heute; if (m.praemie) s.konto.push({ tag: heute, ct: m.praemie, was: 'pruefung' }); }
    m.nach = {};
    return { ...p, gut, von: erg.length, ct: ok ? m.praemie : 0 };
  }
  const brauchtRichtig = n => Math.ceil(n * BESTANDEN);

  // ---------- Was kommt als Nächstes? ----------
  function empfehlung(s, heute) {
    const m = s.mission, M = globalThis.Modell; if (!laeuft(m, heute)) return null; const st = stand(m, heute), t = st.heute, [a, b] = s.zuletzt.slice(-2);
    if (st.darf) return { art: 'pruefung' };
    const rang = id => (st.offen.includes(id) ? -1000 : 0) + (m.punkte[id] || 0) + (t.p[id] >= jeTag(m) ? 500 : 0) + M.p(s, id) * 10 + (id === a && id === b ? 300 : 0) + m.ids.indexOf(id) * .01;
    const id = m.ids.reduce((x, y) => rang(y) < rang(x) ? y : x), g = M.grundlage(s, id);
    return g && !m.ids.includes(g) && !(g === a && g === b) ? { art: 'train', fid: g, fuer: id } : { art: 'train', fid: id };
  }

  /** Passt das Pensum in die Zeit? Rund zwei Minuten je Aufgabe mit Erklärung */
  const passt = o => o.ids.length * JE * ANTEIL / PUNKTE.gleich * 1.3 * 2 <= lerntage(o.von, o.termin, o.frei) * o.min;

  // ---------- Geld ----------
  const saldo = k => k.reduce((a, b) => a + b.ct, 0);
  const euro = ct => `${(ct / 100).toLocaleString('de-DE', { minimumFractionDigits: ct % 100 ? 2 : 0, maximumFractionDigits: 2 })}\u00a0€`;
  function auszahlen(s, heute) { const ct = saldo(s.konto); if (ct > 0) s.konto.push({ tag: heute, ct: -ct, was: 'aus' }); return Math.max(0, ct); }

  globalThis.Mission = { JE, JE_TAG, ALLE, neu, aendere, passt, laden, ladenKonto, lerntage, noetig, hoechstens, laeuft, nachtragen, zeit, antwort, stand, starte, wuerfel, werte, brauchtRichtig, brauchtOk, empfehlung, saldo, euro, auszahlen, istFrei };
})();
