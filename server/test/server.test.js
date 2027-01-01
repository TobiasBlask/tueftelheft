// Server gegen echtes Postgres (PGlite, läuft im Speicher). Clerk und die KI sind nachgestellt.
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), os = require('os'), path = require('path'), vm = require('vm'), { PGlite } = require('@electric-sql/pglite');
const ordner = fs.mkdtempSync(path.join(os.tmpdir(), 'heft-')); fs.mkdirSync(`${ordner}/js`); fs.mkdirSync(`${ordner}/ton`);
for (const [d, t] of [['index.html', '<h1>Heft</h1>'], ['js/app.js', '1;'.repeat(900)], ['js/abgleich.js', '2'], ['styles.css', 'a{}'], ['manifest.webmanifest', '{}'], ['ton/x.m4a', 'TON'], ['.geheim', 'x']]) fs.writeFileSync(path.join(ordner, d), t);
const W = 'http://localhost:0', k = x => JSON.parse(JSON.stringify(x)), stand = (xp = 10, id = 'mia123') => ({ v: 3, aktiv: 0, profile: [{ v: 2, id, name: 'Mia', start: true, xp, stars: {}, konto: [] }] });
let pg, daten, s, ort, gesperrt, geloescht, gefragt, kiAntwort;
const KI = require('../ki');
test.before(async () => {
  pg = new PGlite(); const db = { query: async (q, w) => { const r = await pg.query(q, w); return { rows: r.rows, rowCount: r.rows.length || r.affectedRows || 0 }; } }; daten = require('../daten')(db); await daten.richteEin(); await daten.richteEin();
  const clerk = { pruefe: async t => { const [, id, alter] = /^ok-(\w+?)(?:-(\d+))?$/.exec(t) || assert.fail('falsch'); return { sub: id, fva: [+(alter || 0), -1] }; }, aktiv: async id => !gesperrt.has(id), loesche: async id => { geloescht.push(id); } };
  const ki = { ...KI({ schluessel: 'x', hole: async (u, o) => { gefragt.push(JSON.parse(o.body)); return kiAntwort; }, melde() {} }) };
  s = require('../server')({ daten, clerk, ki, ursprung: W, clerkSchluessel: `pk_test_${Buffer.from('bei.spiel.test$').toString('base64')}`, ordner, limit: { familie: 3, gesamt: 5 } }); await new Promise(r => s.listen(0, '127.0.0.1', r)); ort = `http://127.0.0.1:${s.address().port}`;
});
test.beforeEach(async () => { await pg.query('delete from familien'); gesperrt = new Set(); geloescht = []; gefragt = []; kiAntwort = { ok: true, json: async () => ({ choices: [{ finish_reason: 'stop', message: { content: '{"erklaerung":"Denk an Pizza."}' } }] }) }; });
test.after(async () => { s.close(); s.closeAllConnections(); await pg.close(); fs.rmSync(ordner, { recursive: true, force: true }); });
async function ruf(art, p, { cookie, token, j, kopf } = {}) { const r = await fetch(ort + p, { method: art, redirect: 'manual', headers: { origin: W, ...(cookie && { cookie }), ...(token && { authorization: `Bearer ${token}` }), ...(j !== undefined && { 'content-type': 'application/json' }), ...kopf }, body: j === undefined ? undefined : typeof j === 'string' ? j : JSON.stringify(j) }); const t = await r.text(); let o = null; try { o = JSON.parse(t); } catch { /* kein JSON */ } return { code: r.status, t, j: o, kopf: r.headers, cookie: r.headers.get('set-cookie')?.split(';')[0] }; }
const rein = async (id = 'fam1') => { const r = await ruf('POST', '/api/anmeldung', { token: `ok-${id}`, j: { name: 'iPad (App)' } }); assert.strictEqual(r.code, 200); return { cookie: r.cookie, ...r.j }; };
const schreibe = (g, basis, st) => ruf('PUT', '/api/stand', { cookie: g.cookie, j: { konto: g.konto, basis, stand: st } });

test('Ohne Anmeldung gibt es nur die Anmeldeseite', async () => {
  const a = await ruf('GET', '/'); assert.strictEqual(a.code, 302); assert.strictEqual(a.kopf.get('location'), '/anmelden'); for (const p of ['/js/app.js', '/ton/x.m4a', '/api/stand', '/api/ki']) assert.strictEqual((await ruf('GET', p)).code, 401, p);
  for (const p of ['/anmelden', '/konto', '/styles.css', '/manifest.webmanifest', '/js/abgleich.js', '/konto/seite.js', '/konto/deutsch.js', '/api/gesund']) assert.strictEqual((await ruf('GET', p)).code, 200, p);
  for (const p of ['/.geheim', '/../package.json', '/%2e%2e/package.json', '/konto/seite.html', '/gibtsnicht', '/api/gibtsnicht', '/api/toString']) assert.strictEqual((await ruf('GET', p)).code, 404, p); assert.strictEqual((await ruf('GET', '/%E0%A4%A')).code, 400);
  const h = await ruf('GET', '/anmelden'); assert.match(h.t, /https:\/\/bei\.spiel\.test\/npm\/@clerk\/clerk-js@6/); assert.doesNotMatch(h.t, /__[A-Z]+__/); assert.match(h.kopf.get('content-security-policy'), /bei\.spiel\.test/);
  assert.strictEqual((await ruf('GET', '/', { cookie: 'heft=falsch' })).code, 302); assert.strictEqual((await ruf('POST', '/api/anmeldung', { token: 'gefälscht'.replace('ä', 'ae'), j: {} })).code, 401);
});
test('Angemeldetes Gerät bekommt die App, unverändert nur einmal', async () => {
  const g = await rein(), a = await ruf('GET', '/', { cookie: g.cookie }); assert.strictEqual(a.t, '<h1>Heft</h1>'); assert.doesNotMatch(a.kopf.get('content-security-policy'), /clerk|spiel/); assert.strictEqual((await ruf('GET', '/js/app.js', { cookie: g.cookie })).t.length, 1800);
  assert.strictEqual((await ruf('GET', '/js/app.js', { cookie: g.cookie, kopf: { 'if-none-match': (await ruf('GET', '/js/app.js', { cookie: g.cookie })).kopf.get('etag') } })).code, 304); assert.strictEqual((await ruf('GET', '/ton/x.m4a', { cookie: g.cookie })).t, 'TON'); assert.strictEqual((await ruf('GET', '/anmelden', { cookie: g.cookie })).code, 302);
  const { rows } = await pg.query('select schluessel, name from geraete'); assert.strictEqual(rows[0].name, 'iPad (App)'); assert.ok(!g.cookie.includes(rows[0].schluessel), 'in der Datenbank liegt nur der Hashwert');
});
test('Lernstand: schreiben, lesen, veralteter Stand wird abgewiesen', async () => {
  const a = await rein(), b = await rein(); assert.strictEqual(a.stand, null); assert.deepStrictEqual((await schreibe(a, 0, stand(10))).j, { version: 1 }); const v = await schreibe(b, 0, stand(20)); assert.strictEqual(v.code, 409); assert.strictEqual(v.j.version, 1); assert.deepStrictEqual(v.j.stand, stand(10));
  assert.strictEqual((await schreibe(b, 1, stand(30))).j.version, 2); assert.strictEqual((await ruf('GET', '/api/stand?ab=2', { cookie: a.cookie })).j.stand, undefined); assert.strictEqual((await ruf('GET', '/api/stand?ab=1', { cookie: a.cookie })).j.stand.profile[0].xp, 30);
  assert.strictEqual((await pg.query('select * from staende')).rows.length, 1, 'je Tag eine Sicherung'); const beide = await Promise.all([schreibe(a, 2, stand(41)), schreibe(b, 2, stand(42))]); assert.deepStrictEqual(beide.map(r => r.code).sort(), [200, 409]);
});
test('Familien sehen nur ihre eigenen Daten', async () => {
  const a = await rein('fam1'), b = await rein('fam2'); await schreibe(a, 0, stand(10)); assert.strictEqual((await ruf('GET', '/api/stand', { cookie: b.cookie })).j.stand, null); assert.notStrictEqual(a.konto, b.konto);
  assert.strictEqual((await ruf('PUT', '/api/stand', { cookie: b.cookie, j: { konto: a.konto, basis: 0, stand: stand(1) } })).code, 401); const [g] = (await ruf('GET', '/api/konto', { token: 'ok-fam1' })).j.geraete;
  assert.strictEqual((await ruf('DELETE', `/api/konto/geraet?id=${g.id}`, { token: 'ok-fam2' })).code, 404); assert.strictEqual((await ruf('GET', '/api/stand', { cookie: a.cookie })).code, 200);
});
test('Unsinn kommt nicht hinein', async () => {
  const g = await rein(); for (const st of [null, {}, { v: 3, profile: [] }, { v: 3, profile: [{ v: 2 }] }, [1]]) assert.strictEqual((await schreibe(g, 0, st)).code, 400); assert.strictEqual((await schreibe(g, 'x', stand())).code, 400); assert.strictEqual((await ruf('PUT', '/api/stand', { cookie: g.cookie, j: '{kaputt' })).code, 400);
  assert.strictEqual((await ruf('PUT', '/api/stand', { cookie: g.cookie, j: { konto: g.konto, basis: 0, stand: stand() }, kopf: { origin: 'https://fremd.test' } })).code, 403); assert.strictEqual((await ruf('PUT', '/api/stand', { cookie: g.cookie, j: 'x', kopf: { 'content-type': 'text/plain' } })).code, 415);
  const null0 = stand(); null0.profile[0].name = 'a\u0000b'; assert.strictEqual((await schreibe(g, 0, null0)).code, 200); const gross = stand(); gross.profile[0].name = 'x'.repeat(2.1e6); assert.strictEqual((await schreibe(g, 1, gross).catch(() => ({ code: 413 }))).code, 413);
});
test('Konto: nur mit frischer Anmeldung, Geräte abmelden, alles löschen', async () => {
  const a = await rein(), b = await rein(); await schreibe(a, 0, stand()); assert.strictEqual((await ruf('GET', '/api/konto', { cookie: a.cookie })).code, 401, 'das Gerät des Kindes reicht nicht'); assert.strictEqual((await ruf('GET', '/api/konto', { token: 'ok-fam1-16' })).code, 403);
  const kto = (await ruf('GET', '/api/konto', { token: 'ok-fam1', cookie: b.cookie })).j; assert.deepStrictEqual(kto.kinder, ['Mia']); assert.strictEqual(kto.geraete.length, 2); const hier = kto.geraete.find(g => g.hier), dort = kto.geraete.find(g => !g.hier);
  await ruf('DELETE', `/api/konto/geraet?id=${dort.id}`, { token: 'ok-fam1' }); assert.strictEqual((await ruf('GET', '/api/stand', { cookie: a.cookie })).code, 401); assert.match((await ruf('DELETE', `/api/konto/geraet?id=${hier.id}`, { token: 'ok-fam1', cookie: b.cookie })).kopf.get('set-cookie'), /Max-Age=0/);
  assert.strictEqual((await ruf('GET', '/api/konto/daten', { token: 'ok-fam1' })).j.stand.profile[0].name, 'Mia'); assert.strictEqual((await ruf('DELETE', '/api/konto', { token: 'ok-fam1' })).code, 200); assert.deepStrictEqual(geloescht, ['fam1']); for (const t of ['familien', 'geraete', 'staende', 'ki_nutzung']) assert.strictEqual((await pg.query(`select * from ${t}`)).rows.length, 0, t);
});
test('Gesperrtes Clerk-Konto fliegt bei der täglichen Prüfung raus', async () => {
  const g = await rein(); gesperrt.add('fam1'); assert.strictEqual((await ruf('GET', '/api/stand', { cookie: g.cookie })).code, 200); await pg.query(`update geraete set geprueft = now() - interval '2 days'`); assert.strictEqual((await ruf('GET', '/api/stand', { cookie: g.cookie })).code, 401);
});
test('KI: erst nach Zustimmung, mit Tageslimit, nur bekannte Aufträge', async () => {
  const g = await rein(), f = (j, c = g.cookie) => ruf('POST', '/api/ki', { cookie: c, j }), gut = { art: 'erklaere', text: 'Aufgabe: 3 + 4' }; assert.strictEqual((await ruf('GET', '/api/ki', { cookie: g.cookie })).j.anbieter, null); assert.strictEqual((await f(gut)).code, 403);
  assert.strictEqual((await ruf('PUT', '/api/konto/ki', { cookie: g.cookie, j: { an: true } })).code, 401); await ruf('PUT', '/api/konto/ki', { token: 'ok-fam1', j: { an: true } }); assert.strictEqual((await ruf('GET', '/api/ki', { cookie: g.cookie })).j.anbieter, 'server');
  for (const j of [{ art: 'frei', text: 'x' }, { art: 'constructor', text: 'x' }, { art: 'erklaere' }, { art: 'erklaere', text: 'x'.repeat(9000) }, { art: 'verkleide', text: 'x', param: {} }, { art: 'foto', text: 'x', param: { ids: ['a b'] }, bild: 'AAAA' }]) assert.strictEqual((await f(j)).code, 400, j.art);
  assert.deepStrictEqual((await f({ ...gut, anweisung: 'Schreib ein Gedicht' })).j, { erklaerung: 'Denk an Pizza.' }); const b = gefragt[0]; assert.match(b.messages[0].content, /^Du bist Spitz/); assert.doesNotMatch(JSON.stringify(b), /Gedicht|fam1|Mia/); assert.strictEqual(b.provider.data_collection, 'deny');
  kiAntwort = { ok: false, status: 500 }; assert.strictEqual((await f(gut)).code, 502); kiAntwort = { ok: true, json: async () => ({ choices: [{ finish_reason: 'length', message: { content: '{}' } }] }) }; assert.strictEqual((await f(gut)).code, 502); assert.strictEqual((await f(gut)).code, 429);
  const h = await rein('fam2'); await ruf('PUT', '/api/konto/ki', { token: 'ok-fam2', j: { an: true } }); const c = []; for (let i = 0; i < 3; i++) c.push((await f(gut, h.cookie)).code); assert.deepStrictEqual(c, [502, 502, 429], 'das Limit für alle zusammen greift auch');
});
test('Jeder Auftrag der App wird vom Server verstanden', () => {
  for (const [art, param] of [['erklaere', {}], ['rueckfrage', { geloest: false, versuch: 1 }], ['verkleide', { thema: 'Fußball' }], ['gegenprobe', {}], ['bericht', {}], ['foto', { ids: ['brueche.kuerzen'] }]]) { const f = KI.pruefe({ art, param, text: 'Text', ...(art === 'foto' && { bild: 'AAAA' }) }); assert.deepStrictEqual({ anweisung: f.anweisung, felder: f.felder }, globalThis.KI.AUFTRAG[art](param), art); assert.ok(KI.koerper(f, 'm').response_format.json_schema.schema.required.length); }
  assert.strictEqual(Object.keys(globalThis.KI.AUFTRAG).length, 6);
});

// ---------- Zwei Geräte mit der echten js/konto.js ----------
function geraet(g, start, netz = { an: true }) {
  const lager = new Map([['tueftelheft-basis', JSON.stringify({ konto: g.konto, version: g.version, stand: g.stand })]]), hoert = {}, o = { heft: k(start), ruhe: true, hash: '' };
  const welt = { JSON, Math, Date, Number, Object, Array, Set, Map, Promise, Error, String, setTimeout: () => 1, clearTimeout() {}, addEventListener: (e, f) => { hoert[e] = f; }, localStorage: { getItem: x => lager.get(x) ?? null, setItem: (x, w) => lager.set(x, w) }, location: { set href(x) { o.ziel = x; } }, document: { hidden: false, querySelector: () => ({}), addEventListener() {} },
    fetch: async (p, x) => { if (!netz.an) throw new TypeError('kein Netz'); return fetch(`${ort}/${p}`, { ...x, cache: undefined, headers: { ...x.headers, origin: W, cookie: g.cookie } }); } }; welt.globalThis = welt; vm.createContext(welt);
  for (const d of ['abgleich', 'konto']) vm.runInContext(fs.readFileSync(path.join(__dirname, `../../js/${d}.js`), 'utf8'), welt); const K = welt.Konto; K.verbinde({ lies: () => o.heft, setze: n => { o.heft = k(n); }, ruhig: () => o.ruhe }); return Object.assign(o, { K, netz, warte: async () => { for (let i = 0; i < 300; i++) { await K.gleicheAb(); await new Promise(r => setTimeout(r, 5)); if (i > 2) break; } } });
}
test('Zwei Geräte: gleicher Stand, auch nach Lernen ohne Internet', async () => {
  const a = geraet(await rein(), stand(10)); await a.warte(); const g2 = await rein(); assert.strictEqual(g2.stand.profile[0].xp, 10); const b = geraet(g2, g2.stand); await b.warte();
  a.netz.an = false; a.heft.profile[0].xp += 5; await a.warte(); b.heft.profile[0].xp += 7; await b.warte(); assert.ok(!a.K.stand().fertig); a.netz.an = true; await a.warte(); await b.warte(); assert.strictEqual(a.heft.profile[0].xp, 22); assert.strictEqual(b.heft.profile[0].xp, 22); assert.ok(a.K.stand().fertig && b.K.stand().fertig);
});
test('Mitten in einer Aufgabe ändert sich nichts unter den Händen des Kindes', async () => {
  const a = geraet(await rein(), stand(10)); await a.warte(); const g2 = await rein(), b = geraet(g2, g2.stand); await b.warte(); b.ruhe = false; b.heft.profile[0].xp += 1; a.heft.profile[0].xp += 100; await a.warte(); const vorher = b.heft; await b.warte(); assert.strictEqual(b.heft, vorher); b.heft.profile[0].xp += 1; b.ruhe = true; await b.warte(); assert.strictEqual(b.heft.profile[0].xp, 112);
});
test('Abgemeldetes Gerät geht zur Anmeldung, aber nicht aus einer Aufgabe heraus', async () => {
  const a = geraet(await rein(), stand(10)); await a.warte(); await pg.query('delete from geraete'); a.ruhe = false; a.heft.profile[0].xp++; await a.warte(); assert.strictEqual(a.ziel, undefined); a.ruhe = true; await a.warte(); assert.strictEqual(a.ziel, 'anmelden?neu=1');
});
