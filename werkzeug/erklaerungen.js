// Sichtet die Erklärungen (why) der Aufgaben: Welche bestehen nur aus einer Rechnung, welche sind zu lang, wo stimmt eine Rechnung nicht?
// node werkzeug/erklaerungen.js f8            alle Erklärmuster der Datei js/fertig/f8.js, Auffälliges markiert
// node werkzeug/erklaerungen.js f8 auffaellig nur das Markierte
// node werkzeug/erklaerungen.js vielecke      nur ein Kurs (mehrere mit Komma), auch kurs.fertigkeit
// node werkzeug/erklaerungen.js lektionen     die festen Aufgaben der Kurs-Lektionen ab Klasse 5 und der Extras
// node werkzeug/erklaerungen.js alles zahl    nur die Zählung
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '../js/');
for (const f of ['logic', 'mathe', 'content', 'lehrplan', 'kurse14', 'kurse56', 'kurse78', 'kurse910', 'generatoren', 'fertig', 'vorlesen']) require(R + f + '.js');
for (const f of fs.readdirSync(R + 'fertig').sort()) if (f.endsWith('.js')) require(R + 'fertig/' + f);
const [ziel = 'alles', art = 'liste'] = process.argv.slice(2);
const saat = n => { let a = n; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };

// Wörter, die etwas erklären. Einheiten und Füllwörter zählen nicht.
const FUELL = /^(cm|mm|dm|km|kg|min|und|ist|sind|das|die|der|den|dem|des|ein|eine|also|dann|mal|plus|minus|durch|gleich|macht|ergibt|von|für|mit|bei|auf|aus|noch|nun|hier|jetzt|zusammen|insgesamt|davon|dazu|sie|es|du|rechne|rechnest)$/i;
const worte = w => (String(w).replace(/\{[^}]*\}/g, ' ').match(/[A-Za-zÄÖÜäöüß]{3,}/g) || []).filter(x => !FUELL.test(x));
const MIN = 3; // weniger erklärende Wörter: Die Erklärung ist kaum mehr als die Rechnung

// Rechnungen nachrechnen: nur Gleichungen, die ganz aus Zahlen bestehen. Einheiten, Grad und Prozent fallen vorher weg.
const ZAHL = /\d{1,3}(?:[ \u00a0\u202f]\d{3})+(?:,\d+)?|\d+(?:,\d+)?/g, alsZahl = z => +z.replace(/[ \u00a0\u202f]/g, '').replace(',', '.');
function rechne(a) {
  const s = String(a).replace(/\{([^/}]+)\/([^}]+)\}/g, '(($1)/($2))').replace(/[−–]/g, '-').replace(/[·×*]/g, '*').replace(/[:÷]/g, '/').replace(ZAHL, z => ` ${alsZahl(z)} `), tok = s.match(/\d+(?:\.\d+)?(?:e[-+]?\d+)?|[-+*/()]/g) || [];
  if (s.replace(/\d+(?:\.\d+)?(?:e[-+]?\d+)?|[-+*/()\s]/g, '') || !tok.length) return null; let i = 0;
  const atom = () => { const t = tok[i++]; if (t === '-') { const v = atom(); return v === null ? null : -v; } if (t === '(') { const v = summe(); return tok[i++] === ')' ? v : null; } return t !== undefined && /\d/.test(t) ? +t : null; };
  const punkt = () => { let v = atom(); while (v !== null && (tok[i] === '*' || tok[i] === '/')) { const o = tok[i++], w = atom(); v = w === null || (o === '/' && !w) ? null : o === '*' ? v * w : v / w; } return v; };
  const summe = () => { let v = punkt(); while (v !== null && (tok[i] === '+' || tok[i] === '-')) { const o = tok[i++], w = punkt(); v = w === null ? null : o === '+' ? v + w : v - w; } return v; };
  const v = summe(); return i === tok.length ? v : null;
}
const nah = (a, b) => Math.abs(a - b) <= 1e-6 * Math.max(1, Math.abs(a), Math.abs(b));
/** Liste der Gleichungen, die nicht aufgehen. Was Buchstaben, Prozent, Hochzahlen oder Wurzeln enthält, bleibt ungeprüft, ebenso Umrechnungen (Faktor 10, 100, … oder 60). */
function falsch(t) {
  // Ein Doppelpunkt ohne Leerzeichen davor ist Satzzeichen, kein Geteilt. "Rest" nach einer Division bleibt ungeprüft.
  const s = String(t).replace(/(\d)\s*(?:€|ct|km|cm|dm|mm|m|kg|mg|g|t|ml|l|min|h|s|ha|a)[²³]?(?![a-zäöüß²³])/g, '$1').replace(/°/g, '').replace(/(\S):(?=\s)/g, '$1;').replace(/[^.;]*=[^.;=]*\bRest\b/g, ' '), E = String.raw`[\d,\u00a0 {}()/·:+−–-]`, aus = [];
  for (const m of s.matchAll(new RegExp(`${E}+(?:=${E}+)+`, 'g'))) {
    const vor = s.slice(0, m.index).trimEnd().slice(-1), nach = s[m.index + m[0].length] || '', nachT = s.slice(m.index + m[0].length).trimStart()[0] || '';
    const seiten = m[0].split('=').map(x => x.replace(/[\s,:]+$/, '').replace(/^[\s,:)]+/, ''));
    if (/[²³√^%π₀-₉]/.test(vor) || /^[+·:]/.test(seiten[0]) || /^[−–-]\s/.test(seiten[0]) || (/[a-zäöüßA-ZÄÖÜ]/.test(vor) && !/[·:+−–-]/.test(seiten[0].replace(/^[−–-]/, '')))) seiten.shift(); // links steht nur der Rest einer Rechnung mit Buchstaben
    if (/[a-zäöüßA-ZÄÖÜ²³√^(π]/.test(nach) || /[±%²³^√…π]/.test(nachT)) seiten.pop();
    const w = seiten.map(rechne); if (w.length < 2 || w.some(x => x === null)) continue;
    const um = (a, b) => { if (!a || !b) return false; const q = Math.log10(Math.abs(a / b)); return (Math.abs(q - Math.round(q)) < 1e-9 && Math.round(q) !== 0) || [60, 3600, 24, 1 / 60, 1 / 3600, 1 / 24].some(f => nah(a / b, f)); };
    if (w.some(x => !nah(x, w[0]) && !um(x, w[0]))) aus.push(m[0].trim());
  }
  return aus;
}
const muster = t => String(t).replace(/\{[^}]*\}/g, '#').replace(/\d+(?:[ \u00a0\u202f]\d{3})*(?:,\d+)?/g, '#');
function marken(t) {
  const m = []; if (worte(t.why).length < MIN) m.push('DÜNN'); if (t.why.length > 200) m.push(`LANG ${t.why.length}`);
  if (/NaN|undefined|Infinity|null|\d\.\d{1,2}(?!\d)/.test(t.why)) m.push('KAPUTT'); const f = falsch(t.why); if (f.length) m.push(`RECHNUNG? ${f.join(' | ')}`);
  const gesprochen = Vorlesen.text(t.why), zahl = (x, re) => (x.match(re) || []).length;
  if (/[{}√²³·≈≤≥°]|undefined|\d: \d+ gleich/.test(gesprochen) || zahl(gesprochen, /geteilt durch/g) > zahl(t.why, / : |geteilt durch/g)) m.push('VORLESEN'); return m;
}
const kurseVon = d => [...new Set([...fs.readFileSync(R + `fertig/${d}.js`, 'utf8').matchAll(/^\s*Fertig\('([a-z0-9]+)\./gm)].map(m => m[1]))];
const zaehl = { fertigkeiten: 0, mitDuenn: 0, muster: 0, duenn: 0, lang: 0, rechnung: 0 };

function fertigkeiten(ids) {
  for (const id of ids) { const f = FERTIG[id]; if (!f?.gen) continue; zaehl.fertigkeiten++; const zeilen = []; let duenn = false;
    f.gen.forEach((g, gi) => { const da = new Map(); for (let k = 0; k < 150; k++) { const s = 1 + k % 3, t = g(s, saat(1000 * gi + k)), key = `${s}|${muster(t.why)}`, m = marken(t); const alt = da.get(key); if (!alt || (m.length && !alt.m.length)) da.set(key, { s, t, m }); }
      for (const { s, t, m } of da.values()) { zaehl.muster++; if (m.includes('DÜNN')) { zaehl.duenn++; duenn = true; } if (m.some(x => x.startsWith('LANG'))) zaehl.lang++; if (m.some(x => x.startsWith('RECHNUNG'))) zaehl.rechnung++;
        if (art === 'liste' || (art === 'auffaellig' && m.length)) zeilen.push(`  gen[${gi}] Stufe ${s}${m.length ? '  ‹' + m.join(', ') + '›' : ''}\n     F: ${t.q}${t.type === 'choice' ? '  [' + t.options.join(' | ') + '] → ' + t.options[t.answer] : t.type === 'number' ? '  → ' + Mathe.de(t.answer, 6) + (t.unit ? ' ' + t.unit : '') : ''}\n     T: ${t.hint}\n     E: ${t.why}`); } });
    if (duenn) zaehl.mitDuenn++; if (zeilen.length) console.log(`\n${id} – ${f.titel} (Klasse ${f.klasse})\n  Merksatz: ${f.merk}\n${zeilen.join('\n')}`); }
}
function lektionen() {
  const grund = new Set(Object.keys(KATALOG).filter(k => FERTIG[`${k}.${KATALOG[k][0][0]}`].klasse <= 4));
  for (const c of COURSES) { if (grund.has(c.id)) continue; c.lessons.forEach((l, li) => l.tasks.forEach((t, i) => { const m = marken(t); zaehl.muster++; if (m.includes('DÜNN')) zaehl.duenn++; if (m.some(x => x.startsWith('LANG'))) zaehl.lang++; if (m.some(x => x.startsWith('RECHNUNG'))) zaehl.rechnung++;
    if (art === 'liste' || (art === 'auffaellig' && m.length)) console.log(`\n${c.id} / Lektion ${li + 1} „${l.title}“ / Aufgabe ${i + 1} (${t.type})${m.length ? '  ‹' + m.join(', ') + '›' : ''}\n     F: ${t.q}\n     T: ${t.hint}\n     E: ${t.why}`); })); }
}
if (require.main === module) {
if (ziel === 'lektionen') lektionen();
else if (ziel === 'alles') { fertigkeiten(FERTIGE.filter(id => FERTIG[id].klasse >= 5)); lektionen(); }
else if (fs.existsSync(R + `fertig/${ziel}.js`)) { const k = kurseVon(ziel); fertigkeiten(FERTIGE.filter(id => k.includes(FERTIG[id].kurs))); }
else { const k = ziel.split(','); fertigkeiten(FERTIGE.filter(id => k.includes(FERTIG[id].kurs) || k.includes(id))); }
console.log(`\n${ziel}: ${zaehl.fertigkeiten} Fertigkeiten, davon ${zaehl.mitDuenn} mit dünner Erklärung. ${zaehl.muster} Erklärmuster: ${zaehl.duenn} dünn, ${zaehl.lang} zu lang, ${zaehl.rechnung} mit auffälliger Rechnung.`);
}
module.exports = { worte, falsch, marken, MIN };
