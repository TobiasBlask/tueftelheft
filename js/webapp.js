// Web-App: Symbol auf dem Home-Bildschirm, Betrieb ohne Internet, Updates.
// Nur aktiv in der Fassung, die werkzeug/webapp.js baut. In der App für Mac und iPhone und beim Testen tut diese Datei nichts.
(() => {
  const marke = globalThis.document?.querySelector('meta[name="tueftelheft-web"]'), sw = globalThis.navigator?.serviceWorker, da = !!marke && !!sw, CLIPS = 'tueftelheft-ton';
  const alsApp = () => navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
  const ios = () => /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const ids = () => Object.keys(globalThis.TON?.clips || {});
  let reg = null, einladung = null;
  // Eine neue Fassung kommt nur herein, wenn das Kind gerade nicht in einer Aufgabe steckt: beim Start oder im Hintergrund.
  const RUHIG = ['', 'start', 'kurse', 'alle', 'kurs', 'fortschritt', 'profil', 'pause'], ruhig = () => RUHIG.includes(location.hash.split('/')[1] || '');
  const wechsle = () => { if (reg?.waiting && ruhig()) reg.waiting.postMessage('jetzt'); };
  if (da) {
    const start = performance.now(); let hatte = !!sw.controller;
    sw.addEventListener('controllerchange', () => { if (hatte && (document.hidden || performance.now() - start < 5000)) location.reload(); hatte = true; });
    sw.register('sw.js').then(r => { reg = r; wechsle(); }).catch(() => { /* ohne Helfer läuft die Seite wie jede andere, nur nicht ohne Internet */ });
    document.addEventListener('visibilitychange', () => { if (document.hidden) wechsle(); else reg?.update().catch(() => {}); });
    addEventListener('beforeinstallprompt', e => { e.preventDefault(); einladung = e; });
    if (alsApp()) navigator.storage?.persist?.().catch(() => {});
  }
  /** Wie viele Clip-Aufnahmen liegen auf dem Gerät? */
  async function geladen() { try { return (await (await caches.open(CLIPS)).keys()).length; } catch { return 0; } }
  /** Holt alle Clip-Aufnahmen auf das Gerät. melde(fertig, von) nach jedem Clip. → Zahl der Clips, die jetzt auf dem Gerät liegen */
  async function ladeAlles(melde) {
    if (!da || !sw.controller) return geladen(); navigator.storage?.persist?.().catch(() => {});
    const schon = new Set((await (await caches.open(CLIPS)).keys()).map(r => decodeURIComponent(new URL(r.url).pathname.split('/ton/').pop().replace(/\.m4a$/, '')))), offen = ids().filter(id => !schon.has(id)), von = ids().length; let n = von - offen.length; melde?.(n, von);
    const einer = async () => { for (let id; (id = offen.shift());) { try { const r = await fetch(`ton/${id}.m4a`); if (!r.ok) throw 0; await r.arrayBuffer(); n++; } catch { /* kein Netz: Dieser Clip fehlt dann noch */ } melde?.(n, von); } };
    await Promise.all([einer(), einer(), einer()]); return geladen();
  }
  /** Chrome und Edge bieten die Installation selbst an. → true, wenn sie angenommen wurde */
  async function installiere() { if (!einladung) return false; const e = einladung; einladung = null; e.prompt(); return (await e.userChoice).outcome === 'accepted'; }
  globalThis.Webapp = { da, stand: marke?.content, mb: +marke?.dataset.mb || 0, alsApp, ios, anzahl: () => ids().length, geladen, ladeAlles, installiere, kannInstallieren: () => !!einladung };
})();
