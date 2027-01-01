// Der Server der Web-App. Wer sich auf einem Gerät einmal über Clerk anmeldet, bekommt ein Geräte-Cookie. Damit lädt das Gerät die App,
// gleicht den Lernstand ab und fragt die KI, ohne dass sich ein Kind je anmelden muss. Alles rund ums Konto verlangt eine frische Anmeldung bei Clerk.
const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto'), zlib = require('zlib');
const TYP = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8', webmanifest: 'application/manifest+json', png: 'image/png', m4a: 'audio/mp4', txt: 'text/plain; charset=utf-8', json: 'application/json; charset=utf-8' };
const OFFEN = /^(manifest\.webmanifest|symbol-\d+\.png|robots\.txt|styles\.css|js\/abgleich\.js)$/; // braucht schon die Anmeldeseite oder das Betriebssystem
const FRISCH = 15; // Minuten, so alt darf die Anmeldung für Änderungen am Konto sein
class Halt extends Error { constructor(code, grund) { super(grund); this.code = code; } }

module.exports = ({ daten, clerk, ki, ursprung, clerkSchluessel, ordner, limit }) => {
  const sicher = ursprung.startsWith('https:'), COOKIE = sicher ? '__Host-heft' : 'heft', clerkHost = Buffer.from(clerkSchluessel.split('_')[2], 'base64').toString().replace(/\$$/, '');
  const kennung = familie => crypto.createHash('sha256').update(`heft:${familie}`).digest('hex').slice(0, 16);

  // ---------- Dateien ----------
  const dateien = new Map(), nimm = (ort, d, typ) => dateien.set(ort, { d, typ: TYP[typ], etag: `"${crypto.createHash('sha256').update(d).digest('hex').slice(0, 20)}"`, br: zlib.brotliCompressSync(d, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 6 } }) });
  for (const e of fs.readdirSync(ordner, { recursive: true, withFileTypes: true })) {
    if (!e.isFile() || e.name.startsWith('.')) continue; const voll = path.join(e.parentPath, e.name), ort = path.relative(ordner, voll).split(path.sep).join('/'), typ = e.name.split('.').pop(); if (!TYP[typ]) continue;
    if (['m4a', 'png'].includes(typ)) { const s = fs.statSync(voll); dateien.set(ort, { voll, n: s.size, typ: TYP[typ], etag: `"${s.size.toString(36)}-${crypto.createHash('sha256').update(fs.readFileSync(voll)).digest('hex').slice(0, 16)}"` }); } else nimm(ort, fs.readFileSync(voll), typ);
  }
  const SEITEN = path.join(__dirname, 'seiten');
  nimm('konto/seite.html', Buffer.from(fs.readFileSync(path.join(SEITEN, 'konto.html'), 'utf8').replaceAll('__HOST__', clerkHost).replaceAll('__SCHLUESSEL__', clerkSchluessel)), 'html');
  nimm('konto/seite.js', fs.readFileSync(path.join(SEITEN, 'konto.js')), 'js');
  nimm('konto/deutsch.js', Buffer.from(`globalThis.CLERK_DEUTSCH = ${JSON.stringify(require('@clerk/localizations').deDE)};`), 'js');

  const CSP = "default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self' blob: data:; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'";
  const SCHUTZ = 'https://challenges.cloudflare.com https://*.protect.clerk.com'; // Roboter- und Missbrauchsschutz von Clerk, in connect-src mit jedem Port
  const CSP_KONTO = `default-src 'self'; script-src 'self' https://${clerkHost} ${SCHUTZ}; connect-src 'self' https://${clerkHost} https://*.protect.clerk.com:*; img-src 'self' data: https://img.clerk.com; style-src 'self' 'unsafe-inline'; worker-src 'self' blob:; frame-src ${SCHUTZ}; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'`;
  function kopf(res, csp = CSP) {
    res.setHeader('Content-Security-Policy', csp); res.setHeader('X-Content-Type-Options', 'nosniff'); res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin'); res.setHeader('X-Robots-Tag', 'noindex');
    res.setHeader('Permissions-Policy', 'camera=(self), microphone=(), geolocation=()'); if (sicher) res.setHeader('Strict-Transport-Security', 'max-age=31536000');
  }
  function datei(req, res, ort) {
    const f = dateien.get(ort); res.setHeader('ETag', f.etag); res.setHeader('Cache-Control', 'private, no-cache'); res.setHeader('Content-Type', f.typ); res.setHeader('Vary', 'Accept-Encoding, Cookie');
    if (req.headers['if-none-match'] === f.etag) { res.statusCode = 304; return res.end(); }
    if (f.voll) { res.setHeader('Content-Length', f.n); if (req.method === 'HEAD') return res.end(); return fs.createReadStream(f.voll).on('error', () => res.destroy()).pipe(res); }
    const br = /\bbr\b/.test(req.headers['accept-encoding'] || ''), d = br ? f.br : f.d; if (br) res.setHeader('Content-Encoding', 'br'); res.setHeader('Content-Length', d.length); res.end(req.method === 'HEAD' ? undefined : d);
  }

  // ---------- Wer fragt? ----------
  const keks = (wert, sek) => `${COOKIE}=${wert}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${sek}${sicher ? '; Secure' : ''}`, JAHR = 400 * 86400;
  const schluessel = req => (req.headers.cookie || '').split(/;\s*/).find(c => c.startsWith(`${COOKIE}=`))?.slice(COOKIE.length + 1);
  async function geraet(req) {
    const s = schluessel(req); if (!s || s.length > 100) return null; const g = await daten.geraet(s); if (!g) return null;
    if (g.pruefen) { if (!await clerk.aktiv(g.familie)) { await daten.geraetWeg(g.familie, g.id); return null; } await daten.geprueft(g.id); } // gelöschte oder gesperrte Konten fliegen spätestens nach einem Tag raus
    return { ...g, schluessel: s };
  }
  const mitGeraet = async req => await geraet(req) || (() => { throw new Halt(401, 'Dieses Gerät ist nicht angemeldet.'); })();
  async function mitKonto(req) {
    const t = /^Bearer (\S+)$/.exec(req.headers.authorization || '')?.[1]; let c = null; if (t) try { c = await clerk.pruefe(t); } catch { /* abgelaufen oder gefälscht */ }
    if (!c?.sub || c.sts === 'pending') throw new Halt(401, 'Bitte melde dich an.'); if (Array.isArray(c.fva) && !(c.fva[0] >= 0 && c.fva[0] <= FRISCH)) throw new Halt(403, 'Bitte melde dich noch einmal an.'); return c.sub;
  }
  async function lies(req, max) {
    if (!/^application\/json\b/.test(req.headers['content-type'] || '')) throw new Halt(415, 'JSON erwartet.'); let n = 0; const t = [];
    for await (const c of req) { if ((n += c.length) > max) throw new Halt(413, 'Zu groß.'); t.push(c); }
    try { const o = JSON.parse(Buffer.concat(t).toString('utf8').replaceAll('\\u0000', '')); if (o && typeof o === 'object') return o; } catch { /* unten */ } throw new Halt(400, 'Kein gültiges JSON.');
  }
  const gueltig = s => s && s.v === 3 && Array.isArray(s.profile) && s.profile.length > 0 && s.profile.length <= 30 && s.profile.every(p => p && p.v === 2 && typeof p.id === 'string' && p.id);

  // ---------- Schnittstellen ----------
  const API = {
    'GET gesund': async () => { await daten.gesund(); return { ok: true }; },
    'POST anmeldung': async (req, res) => {
      const familie = await mitKonto(req), { name } = await lies(req, 1000), alt = await geraet(req); if (alt) await daten.geraetWeg(alt.familie, alt.id);
      const g = await daten.neuesGeraet(familie, String(name || 'Gerät').replace(/[^\p{L}\p{N} ().-]/gu, '').slice(0, 40) || 'Gerät'), { version, stand } = await daten.stand(familie);
      res.setHeader('Set-Cookie', keks(g.schluessel, JAHR)); return { konto: kennung(familie), version, stand };
    },
    'GET stand': async (req, res, url) => {
      const g = await mitGeraet(req), { version, stand } = await daten.stand(g.familie); res.setHeader('Set-Cookie', keks(g.schluessel, JAHR)); // wer die App nutzt, bleibt angemeldet
      return url.searchParams.get('ab') === String(version) ? { konto: kennung(g.familie), version } : { konto: kennung(g.familie), version, stand };
    },
    'PUT stand': async (req, res) => {
      const g = await mitGeraet(req), b = await lies(req, 2e6); if (!Number.isInteger(b.basis) || !gueltig(b.stand)) throw new Halt(400, 'Das ist kein Lernstand.');
      // Gehört der Stand zu einer anderen Familie (das Cookie wurde in einem zweiten Fenster getauscht), darf er hier nicht landen.
      if (b.konto !== kennung(g.familie)) throw new Halt(401, 'Dieses Gerät gehört jetzt zu einem anderen Konto.');
      const v = await daten.schreibe(g.familie, b.basis, b.stand); if (v !== null) return { version: v }; const { version, stand } = await daten.stand(g.familie); res.statusCode = 409; return { version, stand };
    },
    'GET ki': async req => {
      const g = await mitGeraet(req), an = (await daten.stand(g.familie)).ki; if (!ki.da) return { anbieter: null, foto: false, grund: 'Die KI-Hilfe ist auf diesem Server noch nicht eingerichtet.' };
      return an ? { anbieter: 'server', foto: true, grund: '' } : { anbieter: null, foto: false, grund: 'Die KI-Hilfe ist aus. Eltern können sie im Familienkonto einschalten.' };
    },
    'POST ki': async req => {
      const g = await mitGeraet(req), f = ki.pruefe(await lies(req, 5e6)); if (!f) throw new Halt(400, 'Diese Anfrage kenne ich nicht.');
      if (!ki.da || !(await daten.stand(g.familie)).ki) throw new Halt(403, 'Die KI-Hilfe ist aus.'); if (!await daten.zaehleKi(g.familie, limit.familie, limit.gesamt)) throw new Halt(429, 'Für heute ist das Limit der KI erreicht.');
      const a = await ki.frage(f); if (!a) throw new Halt(502, 'Die KI antwortet gerade nicht.'); return a;
    },
    'GET konto': async req => {
      const familie = await mitKonto(req), hier = await geraet(req), s = await daten.stand(familie);
      return { ki: s.ki, kiDa: ki.da, limit: limit.familie, geaendert: s.geaendert, kinder: (s.stand?.profile || []).map(p => p.name || 'Ohne Namen'), geraete: (await daten.geraete(familie)).map(g => ({ ...g, hier: g.id === hier?.id })) };
    },
    'PUT konto/ki': async req => { const familie = await mitKonto(req), { an } = await lies(req, 1000); await daten.kiAn(familie, an === true); return { ki: an === true }; },
    'DELETE konto/geraet': async (req, res, url) => {
      const familie = await mitKonto(req), id = url.searchParams.get('id') || '', hier = await geraet(req); if (!/^[0-9a-f-]{36}$/.test(id) || !await daten.geraetWeg(familie, id)) throw new Halt(404, 'Dieses Gerät gibt es nicht mehr.');
      if (hier?.id === id) res.setHeader('Set-Cookie', keks('', 0)); return { weg: true };
    },
    'GET konto/daten': async (req, res) => { const familie = await mitKonto(req), s = await daten.stand(familie); res.setHeader('Content-Disposition', 'attachment; filename="tueftelheft-daten.json"'); return { stand: s.stand, geaendert: s.geaendert, ki: s.ki, geraete: await daten.geraete(familie) }; },
    'DELETE konto': async (req, res) => { const familie = await mitKonto(req); await daten.loesche(familie); await clerk.loesche(familie); res.setHeader('Set-Cookie', keks('', 0)); return { weg: true }; }
  };

  async function antworte(req, res) {
    const url = new URL(req.url, ursprung), ort = decodeURIComponent(url.pathname).replace(/^\/+/, ''), liest = req.method === 'GET' || req.method === 'HEAD';
    if (ort.startsWith('api/')) {
      kopf(res); res.setHeader('Cache-Control', 'no-store'); const f = API[`${req.method} ${ort.slice(4)}`]; if (!f) throw new Halt(404, 'Das gibt es hier nicht.');
      if (!liest && req.headers.origin !== ursprung) throw new Halt(403, 'Falsche Herkunft.'); // fremde Seiten dürfen nichts auslösen
      const a = await f(req, res, url); res.setHeader('Content-Type', TYP.json); return res.end(JSON.stringify(a));
    }
    if (!liest) throw new Halt(405, 'Nur lesen.');
    const weiter = z => { kopf(res); res.writeHead(302, { Location: z, 'Cache-Control': 'no-store' }); res.end(); };
    if (ort === 'konto' || ort === 'anmelden') { if (ort === 'anmelden' && !url.searchParams.has('neu') && !url.search.includes('__clerk') && await geraet(req)) return weiter('/'); kopf(res, CSP_KONTO); return datei(req, res, 'konto/seite.html'); }
    if (ort === 'konto/seite.js' || ort === 'konto/deutsch.js' || (OFFEN.test(ort) && dateien.has(ort))) { kopf(res); return datei(req, res, ort); }
    const start = ort === '' || ort === 'index.html'; if (!start && (!dateien.has(ort) || ort.startsWith('konto/'))) throw new Halt(404, 'Das gibt es hier nicht.');
    if (!await geraet(req)) { if (ort === '' || (start && req.headers['sec-fetch-mode'] === 'navigate')) return weiter('/anmelden'); throw new Halt(401, 'Dieses Gerät ist nicht angemeldet.'); }
    kopf(res); datei(req, res, start ? 'index.html' : ort);
  }

  const s = http.createServer((req, res) => antworte(req, res).catch(e => {
    if (!(e instanceof Halt) && !(e instanceof URIError)) console.error('Fehler:', req.method, req.url.split('?')[0], e.code || '', e.message); if (res.headersSent) return res.destroy();
    res.statusCode = e instanceof URIError ? 400 : e.code >= 400 && e instanceof Halt ? e.code : 500; if (res.statusCode === 413) res.setHeader('Connection', 'close');
    res.setHeader('Content-Type', TYP.json); res.setHeader('Cache-Control', 'no-store'); res.removeHeader('Content-Length'); res.end(JSON.stringify({ grund: e instanceof Halt ? e.message : 'Das hat gerade nicht geklappt.' }));
  }));
  s.requestTimeout = 6e4; return s;
};
