const test = require('node:test'), assert = require('node:assert'), fs = require('node:fs'), path = require('node:path');
for (const f of ['logic', 'mathe', 'content', 'lehrplan', 'kurse14', 'kurse56', 'kurse78', 'kurse910', 'fertig']) require(`../js/${f}.js`);
const dir = path.join(__dirname, '../js/fertig'); for (const f of fs.readdirSync(dir).sort()) if (f.endsWith('.js')) require(path.join(dir, f)); require('../js/ki.js');
// Eine KI zum Nachstellen: liefert der Reihe nach vorbereitete Antworten
let post = [], antworten = []; globalThis.webkit = { messageHandlers: { ki: { postMessage: async j => { const o = JSON.parse(j); if (o.was === 'status') return JSON.stringify({ anbieter: 'apple', foto: false }); post.push(o); const a = antworten.shift(); if (a instanceof Error) throw a; return a === undefined ? null : JSON.stringify(a); } } } };
const mit = (...a) => { post = []; antworten = a; }, T = Bau.N('6 Kisten, überall sind 24 Äpfel drin. Wie viele Äpfel sind es zusammen?', 144, '', 'Tipp', '6 · 24 = 144.', { k: 'model', total: '?', parts: ['24'] }, { fallen: [[30, 'operation', 'x']] });
test('Rechnen und Zahlen lesen', () => { for (const [a, b] of [['6 · 24', 144], ['(12 + 3) * 4', 60], ['1 200 : 4', 300], ['1.200 − 200', 1000], ['3,5 + 1,5', 5], ['{3/4} · 8', 6], ['−3 + 5', 2]]) assert.strictEqual(KI.rechne(a), b, a); for (const a of ['x + 1', '3 +', 'alert(1)', '', '5 / 0', '(3']) assert.strictEqual(KI.rechne(a), null, a); assert.deepStrictEqual(KI.zahlen('12 000 € und 3,5 kg'), [12000, 3.5]); });
test('Falsche Rechnungen im Text fallen auf', () => { for (const t of ['Denk an 2 · 3 = 6.', 'Zwei Tüten mit je 3 Äpfeln. Das sind 2 · 3 = 6 Äpfel.', 'Ohne Rechnung.', 'Erst 10 − 4 = 6, dann 6 : 2 = 3.']) assert.ok(KI.rechnungenStimmen(t), t); for (const t of ['2 · 3 = 5', 'Also 10 − 4 = 7.', 'x = 5', '3 = 4 = 3', '7 : 3 ≈ 2,5']) assert.ok(!KI.rechnungenStimmen(t), t); });
test('Erklärung: Gutes kommt durch, Falsches und Verratenes nicht', async () => {
  mit({ erklaerung: 'Nimm 2 Tüten mit je 3 Bonbons. Das sind 2 · 3 = 6 Bonbons. Mit Kisten geht es genauso.' }); assert.ok(await KI.erklaere({ t: T, antwort: 30, titel: 'x', klasse: 5 }));
  for (const e of ['Rechne 2 · 3 = 5. So geht es dann weiter.', 'Zusammen sind es 144 Äpfel, fertig.', '', 'a'.repeat(400), 'Schau auf www.beispiel.de nach, dort steht es.']) { mit({ erklaerung: e }); assert.strictEqual(await KI.erklaere({ t: T, antwort: 30, titel: 'x', klasse: 5 }), null, e); }
  mit(new Error('kaputt')); assert.strictEqual(await KI.erklaere({ t: T, antwort: 30, titel: 'x', klasse: 5 }), null);
});
test('Sachaufgabe: nur mit gleichen Zahlen und bestandener Gegenprobe', async () => {
  const gut = '6 Aquarien, in jedem schwimmen 24 Fische. Wie viele Fische sind es zusammen?';
  mit({ aufgabe: gut }, { rechnung: '6 * 24' }); assert.strictEqual((await KI.verkleide(T, 'Fische')).q, gut); assert.ok(!post[1].text.includes('144'));
  mit({ aufgabe: gut }, { rechnung: '6 + 24' }); assert.strictEqual(await KI.verkleide(T, 'Fische'), null);
  mit({ aufgabe: '7 Aquarien, in jedem schwimmen 24 Fische. Wie viele sind es?' }, { rechnung: '6 * 24' }); assert.strictEqual(await KI.verkleide(T, 'Fische'), null);
  mit({ aufgabe: '6 Aquarien mit 24 Fischen, 3 sind rot. Wie viele sind es?' }, { rechnung: '6 * 24' }); assert.strictEqual(await KI.verkleide(T, 'Fische'), null);
  mit(); assert.strictEqual(await KI.verkleide(T, ''), null); assert.strictEqual(await KI.verkleide({ ...T, q: 'Runde 347 auf Zehner.' }, 'Fische'), null);
});
test('Foto: nur bekannte Fertigkeiten, höchstens drei', async () => { mit({ lesbar: 'ja', fertigkeiten: ['rechnen.sach', 'quatsch', 'rechnen.sach', 'rechnen.runden'] }); assert.deepStrictEqual(await KI.foto('x', 5), { lesbar: true, ids: ['rechnen.sach', 'rechnen.runden'] }); });
test('Kein Name geht an die KI', async () => { mit({ erklaerung: 'Nimm 2 Tüten mit je 3 Bonbons und zähle.' }); await KI.erklaere({ t: T, antwort: 30, titel: 'x', klasse: 5, name: 'GEHEIM' }); assert.ok(!JSON.stringify(post).includes('GEHEIM')); });
test('Rückfrage und Erklärung gehen bei jeder Aufgabenart, auch ohne Zahl als Lösung', async () => {
  const arten = new Map(); for (const c of COURSES) for (const l of c.lessons) for (const t of l.tasks) if (!arten.has(t.type + typeof t.answer + Array.isArray(t.answer))) arten.set(t.type + typeof t.answer + Array.isArray(t.answer), t);
  assert.ok(arten.size > 25);
  for (const t of arten.values()) {
    mit({ passt: 'ja', antwort: 'Schau noch einmal genau auf das Bild und zähle in Ruhe nach.' }); assert.deepStrictEqual(await KI.rueckfrage({ t, frage: 'Wie geht das?', titel: 'x', klasse: 5 }), { text: 'Schau noch einmal genau auf das Bild und zähle in Ruhe nach.' }, t.type);
    assert.ok(!/undefined|NaN|\[object/.test(post[0].text), `${t.type}: ${post[0].text.match(/Richtige Lösung[^\n]*/)}`);
    mit({ erklaerung: 'Schau noch einmal genau auf das Bild und zähle in Ruhe nach.' }); assert.ok(await KI.erklaere({ t, antwort: 'x', titel: 'x', klasse: 5 }), t.type);
  }
});
