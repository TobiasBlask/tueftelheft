// Zeigt Clips als lesbaren Text: node werkzeug/clips.js quadgl parabel.scheitel …
const fs = require('fs'), J = __dirname + '/../js/';
for (const f of ['logic', 'mathe', 'content', 'lehrplan', 'kurse56', 'kurse78', 'kurse910', 'generatoren', 'fertig']) require(J + f);
for (const f of fs.readdirSync(J + 'fertig').sort()) require(J + 'fertig/' + f);
const w = process.argv.slice(2);
for (const id of FERTIGE) if (!w.length || w.some(x => id === x || id.startsWith(x + '.'))) {
  const { clip, merk, gen, ...rest } = FERTIG[id];
  console.log(`\n## ${id}`); (clip || []).forEach((s, i) => console.log(`${i}`, JSON.stringify(s))); console.log('MERK', merk, '\nREST', JSON.stringify(rest).slice(0, 1800));
}
