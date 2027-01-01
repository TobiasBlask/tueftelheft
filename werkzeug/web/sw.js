// Tüftelheft als Web-App: Dieser Helfer hält die App und schon gehörte Clips auf dem Gerät, damit sie ohne Internet laufen.
// Vorlage. werkzeug/webapp.js setzt Stand und Listen ein und legt das Ergebnis in den Ordner webapp/.
const STAND = '__STAND__', DATEIEN = ['__DATEIEN__'], TON = { __TON__: 0 };
const SCHALE = `tueftelheft-${STAND}`, CLIPS = 'tueftelheft-ton', WURZEL = new URL('./', self.location).href;
const pfad = u => u.startsWith(WURZEL) ? u.slice(WURZEL.length).split(/[?#]/)[0] : null;
const tonId = u => { const m = /^ton\/(.+)\.m4a$/.exec(pfad(u) || ''); return m && Object.hasOwn(TON, m[1]) ? m[1] : null; };
// Der Stand der Aufnahme steckt im Schlüssel: Wird ein Clip neu gesprochen, passt die alte Kopie nicht mehr und wird ersetzt.
const tonOrt = id => `${WURZEL}ton/${id}.m4a?v=${TON[id]}`;

self.addEventListener('install', e => e.waitUntil(caches.open(SCHALE).then(c => c.addAll(DATEIEN.map(d => new Request(WURZEL + d, { cache: 'reload' }))))));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('tueftelheft-') && k !== SCHALE && k !== CLIPS) await caches.delete(k);
  const c = await caches.open(CLIPS), gut = new Set(Object.keys(TON).map(tonOrt)); for (const r of await c.keys()) if (!gut.has(r.url)) await c.delete(r);
  await self.clients.claim();
})()));
// Eine neue Fassung wartet, bis die Seite sie in einem ruhigen Moment hereinbittet (js/webapp.js).
self.addEventListener('message', e => { if (e.data === 'jetzt') self.skipWaiting(); });

async function clip(id, e) {
  const c = await caches.open(CLIPS), ort = tonOrt(id), da = await c.match(ort); if (da) return da;
  const a = await fetch(`${WURZEL}ton/${id}.m4a`, { cache: 'no-cache' });
  if (a.status === 200) e.waitUntil(c.put(ort, a.clone()).catch(() => { /* Speicher voll: Der Clip läuft trotzdem, nur nicht ohne Internet */ }));
  return a;
}
self.addEventListener('fetch', e => {
  const r = e.request, p = pfad(r.url); if (r.method !== 'GET' || p === null) return;
  const id = tonId(r.url); if (id) return e.respondWith(clip(id, e));
  const ort = r.mode === 'navigate' && (p === '' || p === 'index.html') ? 'index.html' : p; if (!DATEIEN.includes(ort)) return;
  e.respondWith(caches.open(SCHALE).then(c => c.match(WURZEL + ort)).then(a => a || fetch(r)));
});
