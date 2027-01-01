// Spielt jede Fertigkeit wie ein Kind durch, das viel falsch macht und Hilfe nimmt: Clip oder Erklärung, 3 Aufgaben, Schlussbild.
// Aufruf in der Browserkonsole von index.html: await import('./tests/dauerlauf.js'); await dauerlauf(). Dauert rund 4 Minuten, ändert den Lernstand.
// Zieh- und Tippaufgaben im Gitter kann das Skript nicht bedienen, sie landen in der Liste „offen“.
globalThis.dauerlauf = async (ids = FERTIGE.filter(i => FERTIG[i].gen), frist = 12000) => {
  const Q = s => document.querySelector(s), w = ms => new Promise(r => setTimeout(r, ms)), offen = [], fehler = []; let ok = 0;
  const merke = e => fehler.push(e.message || String(e.reason)); addEventListener('error', merke); addEventListener('unhandledrejection', merke);
  for (const id of ids) {
    const vorher = fehler.length; location.hash = '#/'; await w(5); document.querySelectorAll('dialog').forEach(d => d.remove()); location.hash = `#/training/${id}`; await w(10);
    let fertig = false, wo = ''; const t0 = Date.now();
    for (let n = 0; Date.now() - t0 < frist; n++, await w(4)) {
      if (Q('main.end')) { fertig = true; break; }
      const dl = Q('dialog[open]'); if (dl) { (dl.querySelector('[data-w]') || [...dl.querySelectorAll('button:not(.ohr)')].pop())?.click(); continue; }
      if (Q('.cl-ende')) { Q('.cl-ende button').click(); continue; }
      if (Q('.cl-buehne')) { const f = Q('.cl-frage button'); if (f) { if (!Q('.cl-frage .gut')) f.click(); } else Q('.z3')?.click(); continue; }
      const gi = Q('.gemeinsam input'); if (gi) { gi.value = '1'; Q('.gemeinsam li:last-child .btn').click(); continue; }
      const g = Q('#go'), h = Q('#hint'); if (!g) continue; wo = `${Q('.q')?.textContent} / ${g.textContent}`;
      if (!h.hidden && !h.disabled && /Lösung zeigen|Zusammen/.test(h.textContent)) { h.click(); continue; }
      if (g.textContent !== 'Weiter') {
        document.querySelectorAll('.widget input:not([type=range])').forEach(i => { if (!i.value) { i.value = '7'; i.dispatchEvent(new Event('input', { bubbles: true })); } });
        const o = [...document.querySelectorAll('.widget button')].filter(b => !b.disabled); if (o.length && n % 3 !== 2) o[Math.floor(Math.random() * o.length)].click();
      }
      if (!g.disabled) g.click();
    }
    if (fertig && fehler.length === vorher) ok++; else offen.push([id, wo, ...fehler.slice(vorher, vorher + 2)]);
  }
  removeEventListener('error', merke); removeEventListener('unhandledrejection', merke); return { ok, offen };
};
