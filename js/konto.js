// Familienkonto: gleicht den Lernstand mit dem Server ab und reicht KI-Fragen an ihn weiter.
// Nur aktiv in der Web-App, die der Server ausliefert. Überall sonst tut diese Datei nichts.
// Das Gerät bleibt der Chef: Die App läuft immer mit ihrem eigenen Stand weiter, der Abgleich passiert nebenbei und nie mitten in einer Aufgabe.
(() => {
  const da = !!globalThis.document?.querySelector('meta[name="tueftelheft-konto"]'), BASIS = 'tueftelheft-basis', A = globalThis.Abgleich;
  if (!da) { globalThis.Konto = { da: false, geaendert() {}, verbinde() {} }; return; }
  const kopie = x => JSON.parse(JSON.stringify(x));
  let heft = null, basis = null, uhr = 0, laeuft = false, nochmal = false, offen = false, letzter = 0, weg = false;
  try { basis = JSON.parse(localStorage.getItem(BASIS)); } catch { /* dann gleicht das Gerät von vorne ab */ } if (!basis || !basis.konto) basis = null;
  const merke = b => { basis = b; letzter = Date.now(); try { localStorage.setItem(BASIS, JSON.stringify(b)); } catch { /* privater Modus */ } };
  async function ruf(art, ort, koerper) { const r = await fetch(`api/${ort}`, { method: art, cache: 'no-store', ...(koerper && { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(koerper) }) }); return { code: r.status, j: await r.json().catch(() => null) }; }
  // Das Gerät ist abgemeldet: Erst wenn gerade keine Aufgabe läuft, geht es zur Anmeldung
  const abgemeldet = () => { weg = true; if (heft.ruhig()) location.href = 'anmelden?neu=1'; };

  async function einmal() {
    const jetzt = A.ohneGeraet(kopie(heft.lies()));
    if (basis && !A.gleich(jetzt, basis.stand || {}) && (basis.stand || !jetzt.profile.every(A.leer))) { // ein Heft vor der ersten Aufgabe braucht noch niemand
      const r = await ruf('PUT', 'stand', { konto: basis.konto, basis: basis.version, stand: jetzt }); if (r.code === 401) return abgemeldet();
      if (r.code === 200) { merke({ ...basis, version: r.j.version, stand: jetzt }); return; }
      if (r.code !== 409) return; if (!heft.ruhig()) { offen = true; return; } // ein anderes Gerät war schneller: zusammenführen, sobald Ruhe ist
      const neu = A.mische(basis.stand, kopie(heft.lies()), r.j.stand); merke({ ...basis, version: r.j.version, stand: r.j.stand }); heft.setze(neu); nochmal = true; return;
    }
    if (!heft.ruhig()) return; const r = await ruf('GET', `stand?ab=${basis?.version ?? -1}`); if (r.code === 401) return abgemeldet(); if (r.code !== 200) return;
    if (basis && r.j.konto !== basis.konto) return abgemeldet(); // im anderen Fenster hat sich eine andere Familie angemeldet
    if (r.j.stand === undefined) { letzter = Date.now(); return; } if (!heft.ruhig()) { offen = true; return; }
    const ich = kopie(heft.lies()), neu = A.mische(basis?.stand || null, ich, r.j.stand); merke({ konto: r.j.konto, version: r.j.version, stand: r.j.stand }); if (!A.gleich(neu, ich)) heft.setze(neu); if (r.j.stand ? !A.gleich(neu, r.j.stand) : !neu.profile.every(A.leer)) nochmal = true;
  }
  async function gleicheAb() {
    clearTimeout(uhr); uhr = 0; if (!heft) return; if (weg) return abgemeldet(); if (laeuft) { nochmal = true; return; } laeuft = true; offen = false;
    try { for (let i = 0; i < 4; i++) { nochmal = false; await einmal(); if (!nochmal) break; } } catch { /* kein Netz: beim nächsten Anlass wieder */ } laeuft = false;
  }
  addEventListener('online', () => { globalThis.KI?.status(true); gleicheAb(); });
  addEventListener('hashchange', () => { if (weg || offen || Date.now() - letzter > 6e4) setTimeout(gleicheAb, 50); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden || uhr) gleicheAb(); });

  globalThis.Konto = {
    da: true, gleicheAb,
    /** o: { lies() → alle Profile, setze(neu), ruhig() → gerade keine Aufgabe offen } */
    verbinde(o) { heft = o; gleicheAb(); },
    geaendert() { clearTimeout(uhr); uhr = setTimeout(gleicheAb, 2500); },
    /** Liegt alles auf dem Server? */
    stand: () => ({ wann: letzter, fertig: !!basis && !!heft && A.gleich(heft.lies(), basis.stand || {}) }),
    /** Gleiche Brücke wie in der App für Mac und iPhone, siehe js/ki.js */
    ki: { async postMessage(t) { const o = JSON.parse(t); if (o.was === 'status') { const r = await ruf('GET', 'ki'); return r.code === 200 ? JSON.stringify(r.j) : null; } if (o.was !== 'frage') return null; const r = await ruf('POST', 'ki', { art: o.art, param: o.param, text: o.text, bild: o.bild }); return r.code === 200 ? JSON.stringify(r.j) : null; } }
  };
})();
