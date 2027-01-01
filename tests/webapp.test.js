// Web-App: Das Bauskript liefert einen vollständigen Ordner, und der Offline-Helfer bedient daraus die richtigen Dateien.
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path'), os = require('os'), vm = require('vm'), { execFileSync } = require('child_process');
const Z = fs.mkdtempSync(path.join(os.tmpdir(), 'tueftelheft-web-')); execFileSync('node', [path.join(__dirname, '../werkzeug/webapp.js'), Z]); test.after(() => fs.rmSync(Z, { recursive: true, force: true }));
const lies = d => fs.readFileSync(path.join(Z, d), 'utf8'), html = lies('index.html'), sw = lies('sw.js');

/** Lässt sw.js mit nachgebautem Speicher und Netz laufen */
function helfer(netz) {
  const lager = new Map(), hoert = {}, geholt = [];
  const cache = n => { if (!lager.has(n)) lager.set(n, new Map()); const m = lager.get(n); return { match: async k => m.get(k.url || k), put: async (k, v) => { m.set(k.url || k, v); }, keys: async () => [...m.keys()].map(url => ({ url })), delete: async k => m.delete(k.url || k), addAll: async rs => { for (const r of rs) m.set(r.url, await welt.fetch(r)); } }; };
  const welt = { self: { location: 'https://beispiel.test/heft/sw.js', addEventListener: (e, f) => { hoert[e] = f; }, clients: { claim: async () => {} }, skipWaiting() { welt.uebersprungen = true; } }, URL, Object, Set, JSON, Request: class { constructor(url) { this.url = url; } },
    caches: { open: async n => cache(n), keys: async () => [...lager.keys()], delete: async n => lager.delete(n) }, fetch: async r => { const u = r.url || r; geholt.push(u); if (!netz()) throw new Error('kein Netz'); return { status: 200, ok: true, von: u, clone() { return this; } }; } };
  vm.runInNewContext(sw, welt);
  const warte = async (e, x = {}) => { let p; hoert[e]({ ...x, waitUntil: q => { p = q; } }); await p; };
  const hole = async (url, mode) => { let antwort, spaeter; hoert.fetch({ request: { url, method: 'GET', mode }, respondWith: p => { antwort = p; }, waitUntil: p => { spaeter = p; } }); const a = await antwort; await spaeter; return a; };
  return { lager, geholt, warte, hole, welt };
}

test('Der Ordner ist vollständig', () => {
  const dateien = JSON.parse(sw.match(/DATEIEN = (\[[^\]]*\])/)[1]), ton = JSON.parse(sw.match(/TON = (\{[^}]*\})/)[1]);
  for (const d of dateien) assert.ok(fs.statSync(path.join(Z, d)).size > 0, d);
  for (const s of html.matchAll(/(?:src|href)="(?!data:)([^"]+)"/g)) assert.ok(dateien.includes(s[1]), `${s[1]} fehlt in der Offline-Liste`);
  require('../js/ton.js'); assert.deepStrictEqual(Object.keys(ton), Object.keys(TON.clips).sort());
  for (const id of Object.keys(ton)) assert.ok(fs.existsSync(path.join(Z, `ton/${id}.m4a`)), id);
  for (const i of JSON.parse(lies('manifest.webmanifest')).icons) assert.ok(dateien.includes(i.src), i.src);
  assert.match(html, /<meta name="tueftelheft-web" content="[0-9a-f]{12}" data-mb="\d+">/); assert.match(html, /rel="manifest"/); assert.match(html, /apple-touch-icon/); assert.match(html, /noindex/);
  assert.doesNotMatch(sw, /__[A-Z]+__/); assert.ok(fs.existsSync(path.join(Z, 'robots.txt')));
});

test('Ohne Internet: App startet, gehörte Clips laufen, ungehörte melden den Fehler', async () => {
  let netz = true; const h = helfer(() => netz), W = 'https://beispiel.test/heft/'; await h.warte('install'); await h.warte('activate');
  assert.strictEqual((await h.hole(`${W}ton/brueche.erweitern.m4a`)).status, 200); netz = false; h.geholt.length = 0;
  assert.strictEqual((await h.hole(W, 'navigate')).von, `${W}index.html`); assert.strictEqual((await h.hole(`${W}#/kurse`, 'navigate')).von, `${W}index.html`);
  assert.strictEqual((await h.hole(`${W}js/app.js`)).von, `${W}js/app.js`); assert.strictEqual((await h.hole(`${W}ton/brueche.erweitern.m4a`)).status, 200);
  assert.deepStrictEqual(h.geholt, [], 'nichts davon braucht das Netz');
  await assert.rejects(h.hole(`${W}ton/brueche.kuerzen.m4a`)); assert.strictEqual(await h.hole('https://anderswo.test/x.js'), undefined, 'fremde Adressen bleiben unberührt');
});

test('Neue Fassung: alte App-Dateien und neu gesprochene Clips fliegen raus, der Rest bleibt', async () => {
  const h = helfer(() => true), W = 'https://beispiel.test/heft/';
  h.lager.set('tueftelheft-alt', new Map([['x', 1]])); h.lager.set('fremd', new Map()); h.lager.set('tueftelheft-ton', new Map([[`${W}ton/brueche.erweitern.m4a?v=alt`, 1]]));
  await h.warte('install'); await h.hole(`${W}ton/brueche.kuerzen.m4a`); await h.warte('activate');
  assert.ok(!h.lager.has('tueftelheft-alt')); assert.ok(h.lager.has('fremd')); const ton = [...h.lager.get('tueftelheft-ton').keys()];
  assert.strictEqual(ton.length, 1); assert.match(ton[0], /brueche\.kuerzen\.m4a\?v=[0-9a-f]{10}$/);
  h.warte('message', { data: 'jetzt' }); assert.ok(h.welt.uebersprungen);
});
