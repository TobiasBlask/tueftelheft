// Macht aus Clip-Texten einen Sprechertext für die Aufnahme: alle Zahlen als Wörter, damit keine Stimme sie falsch oder englisch liest.
// node werkzeug/sprechtext.js            → Übersicht und Auffälligkeiten
// node werkzeug/sprechtext.js <id> …     → Sprechertext dieser Clips
const wurzel = require('path').join(__dirname, '..');
for (const f of ['logic', 'mathe', 'content', 'lehrplan', 'kurse14', 'kurse56', 'kurse78', 'kurse910', 'generatoren', 'fertig', ...require('fs').readdirSync(`${wurzel}/js/fertig`).filter(f => f.endsWith('.js')).sort().map(f => `fertig/${f.slice(0, -3)}`), 'vorlesen']) require(`${wurzel}/js/${f}.js`);

const E = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
const Z = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'], ein = n => n === 1 ? 'ein' : E[n];
const klein = n => n < 20 ? E[n] : n < 100 ? (n % 10 ? `${ein(n % 10)}und` : '') + Z[Math.floor(n / 10)] : `${ein(Math.floor(n / 100))}hundert${n % 100 ? klein(n % 100) : ''}`;
function wort(n) {
  if (n < 1000) return klein(n);
  if (n < 1e6) { const t = Math.floor(n / 1000); return `${t === 1 ? 'ein' : klein(t).replace(/eins$/, 'ein')}tausend${n % 1000 ? klein(n % 1000) : ''}`; }
  for (const [g, s, p] of [[1e12, 'Billion', 'Billionen'], [1e9, 'Milliarde', 'Milliarden'], [1e6, 'Million', 'Millionen']]) if (n >= g) { const k = Math.floor(n / g); return `${k === 1 ? `eine ${s}` : `${wort(k)} ${p}`}${n % g ? ` ${wort(n % g)}` : ''}`; }
}
const zahl = s => { const [g, k] = s.split(','); return (g.length > 15 || (g.length > 1 && g[0] === '0') ? [...g].map(c => E[c]).join(' ') : wort(+g)) + (k ? ` Komma ${[...k].map(c => E[c]).join(' ')}\u200b` : ''); };
// „1 Liter“ heißt „ein Liter“, nicht „eins Liter“: vor einem Hauptwort wird aus eins ein.
// Nach einem Komma bleibt es „eins“ („sieben Komma eins Zentimeter“); dafür setzt zahl() eine unsichtbare Marke.
const sprecher = t => sprecher0(t).replace(/\b([Ee])ins (?=(?!Komma\b)[A-ZÄÖÜ][a-zäöüß])/g, '$1in ').replace(/\b([Ee])in (?=(Stunde|Minute|Sekunde|Tonne)\b)/g, '$1ine ').replace(/\u200b/g, '');
// Vor dem Vorlesen: Uhrzeiten („18:45“ wird „18 Uhr 45“) und der allgemeine Punkt P(x | y)
// Zwischen zwei Zahlen heißt „<“ „ist kleiner als“ und „>“ „ist größer als“ („38 < 52“).
const vorab = t => t.replace(/\b([01]?\d|2[0-4]):([0-5]\d)\b(?: Uhr\b)?/g, (_, h, m) => `${+h} Uhr${+m ? ' ' + +m : ''}`).replace(/\b([A-Z])\(x \| y\)/g, '$1 x y').replace(/(\d) < (?=\d)/g, '$1 ist kleiner als ').replace(/(\d) > (?=\d)/g, '$1 ist größer als ');
// „B3“ wird „B drei“ (Planquadrat); ein „cm“ ohne Zahl davor wird buchstabiert („Kurz schreibst du cm“).
const sprecher0 = t => Vorlesen.text(vorab(t)).replace(/\bggT\b/g, 'G G T').replace(/\bkgV\b/g, 'K G V').replace(/\blg\b/g, 'L G').replace(/\b[SW]{3}\b|\bSsW\b/g, w => [...w.toUpperCase()].join(' ')).replace(/\bsin\b/g, 'Sinus').replace(/\bcos\b/g, 'Kosinus').replace(/\btan\b/g, 'Tangens').replace(/\b([xy])(?=\d)/g, '$1 ').replace(/\b([A-Z])(?=\d)/g, '$1 ').replace(/(\d)([a-z])\b/g, '$1 $2').replace(/\bpx\b/g, 'p x').replace(/(?<![\p{L}\d])cm(?![\p{L}\d²³])/gu, 'c m').replace(/\b(AB|AC|BC|PQ|MA|MB|MC)\b/g, w => [...w].join(' ')).replace(/(\p{L}+)-mal\b/gu, '$1mal').replace(/…/g, '...').replace(/€/g, 'Euro').replace(/%/g, 'Prozent').replace(/\d+(?:,\d+)?/g, zahl).replace(/\beins (Meter|Zentimeter|Millimeter|Kilometer|Liter|Kilogramm|Gramm|Euro|Prozent|Grad|Quadratzentimeter|Quadratmeter)/g, 'ein $1');
// Klammern und Bindestriche so, wie man sie sagt
const glatt = t => t.replace(/(\p{L}+)-mal\b/gu, '$1mal').replace(/ ?\(!\)/g, '').replace(/\bSinus\(([^)]*)\)/g, 'Sinus von $1').replace(/\( ?minus ([^)]*)\)/g, 'minus $1').replace(/\(([^)]*)\)/g, 'Klammer auf, $1, Klammer zu,');
const gross = t => glatt(t).replace(/(^|(?<!\.\.)[.?!] )(\p{Ll})/gu, (_, v, b) => v + b.toUpperCase());
const clips = () => FERTIGE.filter(i => FERTIG[i].clip).map(id => ({ id, saetze: [...FERTIG[id].clip.map(s => s[0]), FERTIG[id].merk].map(sprecher).map(gross) }));
module.exports = { sprecher, clips, wort };

if (require.main === module) {
  const ids = process.argv.slice(2), alle = clips();
  if (ids.length) for (const c of alle.filter(c => ids.includes(c.id))) console.log(`${c.id}\n${c.saetze.join('\n')}\n`);
  else {
    const S = alle.flatMap(c => c.saetze.map(s => [c.id, s])); console.log(alle.length, 'Clips,', S.length, 'Sätze,', S.reduce((n, [, s]) => n + s.length, 0), 'Zeichen');
    S.filter(([, s]) => /[^\p{L}\s.,?!:;()\-'’–]/u.test(s)).forEach(x => console.log(x.join(': ')));
  }
}
