// Vergleicht den jetzigen Inhalt mit dem Stand vor der Überarbeitung der Erklärungen.
// node gleich.js sichern            Stand festhalten (nur einmal, vorher)
// node gleich.js f8                 Hat sich außer der Erklärung (why) etwas geändert? Erwartet: nein.
// node gleich.js f8 texte           alte und neue Erklärung nebeneinander, ein Beispiel je neuem Muster
// Ziele: f5a f5b f6 f7 f8 f9 f10 lektionen alles, oder Kursnamen mit Komma
const fs = require('fs'), path = require('path'), crypto = require('crypto'), P = '/Users/tobias-benediktblask/brilliant/', R = P + 'js/', HIER = __dirname + '/vorher/stand.json';
for (const f of ['logic', 'mathe', 'content', 'lehrplan', 'kurse14', 'kurse56', 'kurse78', 'kurse910', 'generatoren', 'fertig']) require(R + f + '.js');
for (const f of fs.readdirSync(R + 'fertig').sort()) if (f.endsWith('.js')) require(R + 'fertig/' + f);
const saat = n => { let a = n; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
const ohne = t => { const { why, ...rest } = t; return crypto.createHash('sha1').update(JSON.stringify(rest)).digest('hex').slice(0, 10); };
const muster = t => String(t).replace(/\{[^}]*\}/g, '#').replace(/\d+(?:[ \u00a0\u202f]\d{3})*(?:,\d+)?/g, '#');
const N = 240, TEXT = 60;
function stand() {
  const f = {}, l = {};
  for (const id of FERTIGE) { const x = FERTIG[id]; if (!x.gen || x.klasse < 5) continue; f[id] = x.gen.map((g, gi) => { const h = [], w = []; for (let k = 0; k < N; k++) { const t = g(1 + k % 3, saat(7000 * gi + k)); h.push(ohne(t)); if (k < TEXT) w.push([t.q, t.type === 'choice' ? t.options[t.answer] : t.type === 'number' ? Mathe.de(t.answer, 6) + (t.unit ? ' ' + t.unit : '') : '', t.why, t.hint]); } return { h, w }; }); }
  const grund = new Set(Object.keys(KATALOG).filter(k => FERTIG[`${k}.${KATALOG[k][0][0]}`].klasse <= 4));
  for (const c of COURSES) if (!grund.has(c.id)) l[c.id] = c.lessons.map(x => x.tasks.map(t => [ohne(t), t.q, t.why, t.hint]));
  return { f, l };
}
const [ziel = 'alles', art = 'pruefe'] = process.argv.slice(2), neu = stand();
if (ziel === 'sichern') { if (fs.existsSync(HIER)) { console.log('Stand gibt es schon, nichts überschrieben.'); process.exit(1); } fs.writeFileSync(HIER, JSON.stringify(neu)); console.log('gesichert:', Object.keys(neu.f).length, 'Fertigkeiten,', Object.keys(neu.l).length, 'Kurse'); process.exit(0); }
const alt = JSON.parse(fs.readFileSync(HIER, 'utf8')), datei = fs.existsSync(R + `fertig/${ziel}.js`) && [...new Set([...fs.readFileSync(R + `fertig/${ziel}.js`, 'utf8').matchAll(/^\s*Fertig\('([a-z0-9]+)\./gm)].map(m => m[1]))];
const kurse = ziel === 'alles' || ziel === 'lektionen' ? null : datei || ziel.split(','); let kaputt = 0, geaendert = 0, gleich = 0;
if (ziel !== 'lektionen') for (const id in alt.f) { if (kurse && !kurse.includes(FERTIG[id].kurs) && !kurse.includes(id)) continue; const a = alt.f[id], n = neu.f[id], zeilen = [];
  if (!n || n.length !== a.length) { kaputt++; console.log(`✗ ${id}: Zahl der Generatoren hat sich geändert`); continue; }
  a.forEach((g, gi) => { const bad = g.h.findIndex((h, k) => h !== n[gi].h[k]); if (bad >= 0) { kaputt++; console.log(`✗ ${id} gen[${gi}]: Nicht nur die Erklärung ist anders (zuerst bei Probe ${bad}, Stufe ${1 + bad % 3}).\n    vorher: ${JSON.stringify(g.w[bad] || '').slice(0, 300)}\n    jetzt:  ${JSON.stringify(n[gi].w[bad] || '').slice(0, 300)}`); }
    const da = new Set(); g.w.forEach((w, k) => { const x = n[gi].w[k]; if (!x) return; if (x[2] === w[2]) { gleich++; return; } geaendert++; const key = `${1 + k % 3}|${muster(x[2])}`; if (da.has(key)) return; da.add(key); zeilen.push(`  gen[${gi}] Stufe ${1 + k % 3}\n     F: ${x[0]}  → ${x[1]}\n     T: ${x[3]}\n     ALT: ${w[2]}\n     NEU: ${x[2]}`); }); });
  if (art === 'texte' && zeilen.length) console.log(`\n${id} – ${FERTIG[id].titel} (Klasse ${FERTIG[id].klasse})\n  Merksatz: ${FERTIG[id].merk}\n${zeilen.join('\n')}`); }
if (!kurse) for (const c in alt.l) alt.l[c].forEach((les, li) => les.forEach((a, i) => { const n = neu.l[c]?.[li]?.[i]; if (!n || n[0] !== a[0]) { kaputt++; console.log(`✗ Lektion ${c}/${li + 1}/${i + 1}: Nicht nur die Erklärung ist anders.`); return; } if (n[2] === a[2]) { gleich++; return; } geaendert++; if (art === 'texte') console.log(`\n${c} / Lektion ${li + 1} / Aufgabe ${i + 1}\n     F: ${n[1]}\n     T: ${n[3]}\n     ALT: ${a[2]}\n     NEU: ${n[2]}`); }));
console.log(`\n${ziel}: ${kaputt ? kaputt + ' STELLEN, AN DENEN MEHR ALS DIE ERKLÄRUNG GEÄNDERT IST' : 'außer den Erklärungen ist alles gleich'}. Erklärungen in der Probe: ${geaendert} geändert, ${gleich} unverändert.`); process.exit(kaputt ? 1 : 0);
