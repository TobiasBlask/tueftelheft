#!/usr/bin/env node
// Baut die Web-App: node werkzeug/webapp.js [Zielordner] [--konto]   (ohne Angabe: webapp/)
// --konto: Fassung für den eigenen Server (Ordner server/) mit Familienkonto, Abgleich und KI-Hilfe.
// Der Zielordner ist danach vollständig und kann so, wie er ist, auf jeden Webspace mit https.
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const W = path.join(__dirname, '..'), V = path.join(__dirname, 'web'), KONTO = process.argv.includes('--konto'), Z = path.resolve(process.argv.slice(2).find(a => !a.startsWith('--')) || path.join(W, 'webapp')), MARKE = '.tueftelheft-webapp';
const kurz = (d, n) => crypto.createHash('sha256').update(d).digest('hex').slice(0, n), lies = (...p) => fs.readFileSync(path.join(...p));

// Nur einen Ordner leeren, den dieses Skript selbst angelegt hat
if (fs.existsSync(Z) && fs.readdirSync(Z).length && !fs.existsSync(path.join(Z, MARKE))) { console.error(`${Z} ist nicht leer und stammt nicht von diesem Skript. Ich fasse ihn nicht an.`); process.exit(1); }
fs.rmSync(Z, { recursive: true, force: true }); fs.mkdirSync(path.join(Z, 'ton'), { recursive: true }); fs.writeFileSync(path.join(Z, MARKE), 'Erzeugt von werkzeug/webapp.js. Nicht von Hand ändern.\n');
const kopiere = (von, nach) => { const z = path.join(Z, nach); fs.mkdirSync(path.dirname(z), { recursive: true }); fs.copyFileSync(von, z, fs.constants.COPYFILE_FICLONE); };

const html = lies(W, 'index.html').toString(), skripte = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
const BEILAGEN = ['manifest.webmanifest', 'symbol-180.png', 'symbol-192.png', 'symbol-512.png'], schale = ['index.html', 'styles.css', ...skripte, ...BEILAGEN];
const ton = Object.fromEntries(fs.readdirSync(path.join(W, 'ton')).filter(f => f.endsWith('.m4a')).sort().map(f => [f.slice(0, -4), kurz(lies(W, 'ton', f), 10)]));
const mb = Math.round(Object.keys(ton).reduce((s, id) => s + fs.statSync(path.join(W, 'ton', `${id}.m4a`)).size, 0) / 1e6);
const vorlage = lies(V, 'sw.js').toString();
const stand = kurz([html, lies(W, 'styles.css'), ...skripte.map(s => lies(W, s)), ...BEILAGEN.map(b => lies(V, b)), vorlage, KONTO, JSON.stringify(ton)].join('\n'), 12);

const kopf = `<meta name="tueftelheft-web" content="${stand}" data-mb="${mb}">
${KONTO ? '<meta name="tueftelheft-konto" content="1">\n' : ''}<meta name="robots" content="noindex">
<meta name="theme-color" content="#f8faff">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Tüftelheft">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<link rel="manifest" href="manifest.webmanifest">
<link rel="apple-touch-icon" href="symbol-180.png">
`, stelle = '<link rel="stylesheet"';
if (html.split(stelle).length !== 2 || !skripte.includes('js/webapp.js')) throw new Error('index.html hat nicht die erwartete Form.');
fs.writeFileSync(path.join(Z, 'index.html'), html.replace(stelle, kopf + stelle));
for (const d of ['styles.css', ...skripte]) kopiere(path.join(W, d), d);
for (const d of [...BEILAGEN, 'robots.txt']) kopiere(path.join(V, d), d);
for (const id of Object.keys(ton)) kopiere(path.join(W, 'ton', `${id}.m4a`), `ton/${id}.m4a`);
const sw = vorlage.replace("'__STAND__'", JSON.stringify(stand)).replace("['__DATEIEN__']", JSON.stringify(schale)).replace('{ __TON__: 0 }', JSON.stringify(ton)).replace(/^\/\/ Vorlage\..*\n/m, '');
if (/__[A-Z]+__/.test(sw)) throw new Error('In sw.js ist ein Platzhalter übrig.');
fs.writeFileSync(path.join(Z, 'sw.js'), sw);
console.log(`Web-App gebaut: ${Z}\nStand ${stand}, ${schale.length} Dateien für den Start, ${Object.keys(ton).length} Clips (${mb} MB).`);
