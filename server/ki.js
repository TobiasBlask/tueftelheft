// Vermittelt Anfragen an die KI über OpenRouter. Den Schlüssel kennt nur der Server.
// Welche Anweisung die KI bekommt, legt der Server fest (AUFTRAG aus js/ki.js). Ein Gerät schickt nur die Art des Auftrags, so ist das hier kein offener Chat.
require('../js/ki.js');
const { AUFTRAG } = globalThis.KI, ADRESSE = 'https://openrouter.ai/api/v1/chat/completions';
const text = (x, n) => typeof x === 'string' && x.length > 0 && x.length <= n;

/** Anfrage eines Geräts prüfen. → { anweisung, felder, text, bild } oder null */
function pruefe(a) {
  if (!a || !Object.hasOwn(AUFTRAG, a.art) || !text(a.text, a.art === 'foto' ? 4e4 : 8000)) return null; const p = a.param || {}, sauber = {};
  if (a.art === 'rueckfrage') Object.assign(sauber, { geloest: p.geloest === true, versuch: p.versuch === 1 ? 1 : 0 });
  if (a.art === 'verkleide') { if (!text(p.thema, 40)) return null; sauber.thema = p.thema.replace(/[„“"\n\r]/g, ''); }
  if (a.art === 'foto') { if (!Array.isArray(p.ids) || !p.ids.length || p.ids.length > 600 || !p.ids.every(x => text(x, 60) && /^[\w.-]+$/.test(x)) || !text(a.bild, 4e6) || !/^[A-Za-z0-9+/]+=*$/.test(a.bild)) return null; sauber.ids = p.ids; }
  return { ...AUFTRAG[a.art](sauber), text: a.text, bild: a.art === 'foto' ? a.bild : null };
}

function koerper(f, modell) {
  const eins = x => ({ type: 'string', ...(x.optionen && { enum: x.optionen }) });
  const eig = Object.fromEntries(f.felder.map(x => [x.name, x.liste ? { type: 'array', description: x.beschreibung, items: eins(x) } : { ...eins(x), description: x.beschreibung }]));
  return {
    model: modell, max_tokens: 8000, reasoning: { effort: 'low' },
    messages: [{ role: 'system', content: f.anweisung }, { role: 'user', content: f.bild ? [{ type: 'image_url', image_url: { url: `data:image/jpeg;base64,${f.bild}` } }, { type: 'text', text: f.text }] : f.text }],
    response_format: { type: 'json_schema', json_schema: { name: 'antwort', strict: true, schema: { type: 'object', properties: eig, required: f.felder.map(x => x.name), additionalProperties: false } } },
    provider: { require_parameters: true, data_collection: 'deny' } // nur Anbieter, die Eingaben nicht für sich sammeln
  };
}

module.exports = ({ schluessel, modell = 'anthropic/claude-opus-5.6', hole = fetch, melde = console.error }) => ({
  da: !!schluessel, pruefe,
  /** → Antwort als Objekt oder null. Nur eine vollständig beendete Antwort zählt. */
  async frage(f) {
    try {
      const r = await hole(ADRESSE, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${schluessel}` }, body: JSON.stringify(koerper(f, modell)), signal: AbortSignal.timeout(8e4) });
      if (!r.ok) { melde('KI: OpenRouter antwortet mit', r.status); return null; } // ohne Inhalt der Anfrage, der gehört nicht ins Protokoll
      const j = await r.json(), w = j.choices?.[0]; if (w?.finish_reason !== 'stop') { melde('KI: nicht beendet,', j.error?.code || w?.finish_reason); return null; }
      const o = JSON.parse(w.message.content); return o && typeof o === 'object' && f.felder.every(x => x.name in o) ? o : null;
    } catch (e) { melde('KI:', e.name); return null; }
  }
});
module.exports.koerper = koerper; module.exports.pruefe = pruefe;
