// Aufgenommene Clip-Stimme: je Clip eine Tondatei, TON.clips[id] nennt Anfang und Ende jedes Satzes (Szenen, dann Merksatz).
// Fehlt die Aufnahme, spricht wie bisher die Stimme des Geräts.
(() => {
  let ac, quelle = null, dran = 0; const daten = new Map();
  const still = () => { dran++; if (quelle) { quelle.onended = null; try { quelle.stop(); } catch { /* lief schon nicht mehr */ } quelle = null; } };
  // Browser geben Ton erst nach einem Tippen frei. Darum weckt jedes Tippen den Ton, bevor der erste Clip ihn braucht.
  const AC = globalThis.AudioContext || globalThis.webkitAudioContext;
  const wecke = () => { try { if (!AC) return; if (navigator.audioSession) navigator.audioSession.type = 'playback'; ac ||= new AC(); if (ac.state !== 'running') ac.resume().catch(() => {}); } catch { /* dann spricht die Stimme des Geräts */ } };
  for (const e of ['pointerup', 'touchend', 'click', 'keydown']) globalThis.addEventListener?.(e, wecke, { capture: true, passive: true });
  function lade(id) {
    if (!globalThis.TON?.clips[id] || !(globalThis.AudioContext || globalThis.webkitAudioContext)) return null;
    if (!daten.has(id)) {
      if (daten.size > 3) daten.delete(daten.keys().next().value); // Entpackter Ton ist groß: nur die letzten Clips behalten
      daten.set(id, (async () => {
        try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; ac ||= new (globalThis.AudioContext || globalThis.webkitAudioContext)(); const r = await fetch(`ton/${id}.m4a`); if (!r.ok) throw 0; return await ac.decodeAudioData(await r.arrayBuffer()); }
        catch { daten.delete(id); return null; }
      })());
    }
    return daten.get(id);
  }
  /** Satz nr sprechen. los(Sekunden) beim Start, ende() danach, sonst(), wenn es keine Aufnahme gibt oder kein Ton herauskommt */
  async function sprich(id, nr, { los, ende, sonst }) {
    still(); const ich = dran, z = globalThis.TON?.clips[id]?.[nr], b = z && await lade(id); if (ich !== dran) return; if (!b) return sonst?.();
    if (ac.state !== 'running') await Promise.race([ac.resume().catch(() => {}), new Promise(r => setTimeout(r, 400))]); if (ich !== dran) return; if (ac.state !== 'running') return sonst?.();
    quelle = ac.createBufferSource(); quelle.buffer = b; quelle.connect(ac.destination); quelle.onended = () => { if (ich === dran) { quelle = null; ende?.(); } };
    quelle.start(0, z[0], z[1] - z[0]); los?.(z[1] - z[0]);
  }
  globalThis.Aufnahme = { lade, sprich, still };
})();
