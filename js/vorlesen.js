// Vorlesen mit den Stimmen des Geräts. text() macht aus Mathe-Schreibweise gesprochenes Deutsch und ist in Node testbar.
(() => {
  const TEIL = { 2: 'halbe', 3: 'Drittel', 4: 'Viertel', 5: 'Fünftel', 6: 'Sechstel', 7: 'Siebtel', 8: 'Achtel', 9: 'Neuntel', 10: 'Zehntel', 12: 'Zwölftel', 20: 'Zwanzigstel', 100: 'Hundertstel', 1000: 'Tausendstel' };
  // Jeder Nenner von 2 bis 999 bekommt seinen Namen: bis 19 mit -tel, ab 20 mit -stel (Elftel, Vierundzwanzigstel).
  const EINS = ['', 'ein', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'], ZIG = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'], TEL = { 1: 'eintel', 2: 'zweitel', 3: 'drittel', 7: 'siebtel', 8: 'achtel' };
  const teil = b => { if (TEIL[b]) return TEIL[b]; const n = +b; if (!/^\d+$/.test(b) || n < 2 || n > 999) return ''; const h = Math.floor(n / 100), r = n % 100, w = (h ? (h === 1 ? '' : EINS[h]) + 'hundert' : '') + (!r ? 'stel' : r < 20 ? TEL[r] || EINS[r] + 'tel' : (r % 10 ? EINS[r % 10] + 'und' : '') + ZIG[Math.floor(r / 10)] + 'stel'); return w[0].toUpperCase() + w.slice(1); };
  // Zähler: eine Zahl, das ? einer Lücke ({?/12} → wie viele Zwölftel) oder π ({π/6} → Pi Sechstel)
  const bruch = (a, b) => { const t = teil(b), pi = /^(\d*)π$/.exec(a); return !t ? `${a} durch ${b}` : /^\d+$/.test(a) ? (a === '1' ? (b === '2' ? 'ein halb' : `ein ${t}`) : `${a} ${t}`) : a === '?' ? `wie viele ${t}` : pi ? `${pi[1]} Pi ${t}`.trim() : `${a} durch ${b}`; };
  const EINH = { cm: 'Zentimeter', dm: 'Dezimeter', mm: 'Millimeter', km: 'Kilometer', m: 'Meter', kg: 'Kilogramm', g: 'Gramm', ml: 'Milliliter', l: 'Liter', ha: 'Hektar', a: 'Ar' };
  const text = t => String(t).replace(/<\/?[a-zA-Z][^>]*>/g, ' ').replace(/\u00a0/g, ' ').replace(/(\S): /g, '$1\u0001 ')
    .replace(/(\d{1,2}):(\d\d) Uhr/g, (_, h, m) => m === '00' ? `${+h} Uhr` : `${+h} Uhr ${+m}`).replace(/(\d) ct(?!\p{L})/gu, '$1 Cent').replace(/(?<![\p{L}\d])ct(?![\p{L}\d])/gu, 'c t').replace(/(?<![\d,])1 (h|min|s|t)(?!\p{L})/gu, (_, e) => `1 ${{ h: 'Stunde', min: 'Minute', s: 'Sekunde', t: 'Tonne' }[e]}`).replace(/(\d) t(?!\p{L})/gu, '$1 Tonnen')
    .replace(/((?:Maßstab|Verhältnis)(?: von)? \d[\d ]*) : (?=\d)/g, '$1 zu ').replace(/([\dx)%}]) : (?=[\d(x{])/g, '$1 geteilt durch ')
    // Eine Lücke für eine Zahl heißt „wie viel“ (8 · ? = 16, 2 + ▢ = 6). Steht das Zeichen direkt hinter einer Zahl, ist es keine Zahlenlücke (389 + 298 = 487 ?, 2 ▢ hoch).
    .replace(/(^|(?<![\d…])\s|\()\?(?=[\s),;]|$)/g, '$1wie viel')
    .replace(/\} (cm|dm|mm|km|m|kg|g|ml|l)(?![\p{L}²³\/])/gu, (_, e) => `} ${EINH[e]}`)
    .replace(/((?:[Ww]ie viele|Einheit|in) )(cm|dm|mm|km|m|kg|g|ml|l|ha|a)(?=[,.;?!)\u0001]|$| \p{L})/gu, (_, v, e) => v + EINH[e])
    .replace(/(\d) (ha|a)(?![\p{L}\d²=)])/gu, (_, z, e) => `${z} ${EINH[e]}`)
    .replace(/(\d) ?(?=\{(?:\d+|\?)\/\d+\})/g, '$1 und ')
    .replace(/\{([^/}]+)\/([^}]+)\}/g, (_, a, b) => ` ${bruch(a.trim(), b.trim())} `)
    .replace(/(?<!\p{L})([Bb]ei|[Vv]on|[Mm]it) +ein (halb|\p{Lu}\p{L}*tel)(?!\p{L})/gu, (_, p, t) => `${p} einem ${t === 'halb' ? 'halben' : t}`)
    .replace(/\^\{([^}]+)\}/g, ' hoch $1 ')
    .replace(/km\/h/g, 'Kilometer pro Stunde')
    .replace(/(^|[^\p{L}])(cm|dm|mm|km|m)([²³])/gu, (_, v, e, h) => `${v} ${h === '²' ? 'Quadrat' : 'Kubik'}${{ cm: 'zentimeter', dm: 'dezimeter', mm: 'millimeter', km: 'kilometer', m: 'meter' }[e]}`)
    .replace(/(\d) (cm|dm|mm|km|m|kg|g|ml|l)(?![\p{L}²³])/gu, (_, z, e) => `${z} ${{ cm: 'Zentimeter', dm: 'Dezimeter', mm: 'Millimeter', km: 'Kilometer', m: 'Meter', kg: 'Kilogramm', g: 'Gramm', ml: 'Milliliter', l: 'Liter' }[e]}`)
    .replace(/(\d) (s|h|min|mg)(?!\p{L})/gu, (_, z, e) => `${z} ${{ s: 'Sekunden', h: 'Stunden', min: 'Minuten', mg: 'Milligramm' }[e]}`)
    .replace(/\(\+\)/g, ', plus,').replace(/\(−\)/g, ', minus,')
    .replace(/ ?°C/g, ' Grad Celsius').replace(/°/g, ' Grad').replace(/ ?≤ ?/g, ' kleiner oder gleich ').replace(/ ?≥ ?/g, ' größer oder gleich ')
    .replace(/(\p{Lu})\((?=−?[\d,]+ \| )/gu, '$1 (').replace(/\((−?[\d,]+) \| (−?[\d,]+)\)/g, '$1, $2')
    .replace(/\u00ad/g, '').replace(/(?<!\d |▢)▢(?!▢)/g, ' wie viel ').replace(/▢/g, ' Kästchen ').replace(/ ?± ?/g, ' plus minus ').replace(/ ?→ ?/g, ', Pfeil, ').replace(/ \| /g, ', ')
    .replace(/log([₀-₉]+)\(/g, (_, b) => `der Logarithmus zur Basis ${[...b].map(z => '₀₁₂₃₄₅₆₇₈₉'.indexOf(z)).join('')} von (`)
    .replace(/[₀-₉]+/g, b => ` ${[...b].map(z => '₀₁₂₃₄₅₆₇₈₉'.indexOf(z)).join('')}`)
    .replace(/\(· und :\)/g, '(mal und geteilt)').replace(/\(\+ und −\)/g, '(plus und minus)').replace(/z\. B\./g, 'zum Beispiel')
    .replace(/[⁴-⁹]/g, z => ` hoch ${'⁴⁵⁶⁷⁸⁹'.indexOf(z) + 4}`).replace(/²/g, ' hoch 2').replace(/³/g, ' hoch 3')
    .replace(/√\(((?:[^()]|\([^()]*\))*)\)/g, ' Wurzel aus $1 ').replace(/√\(?/g, ' Wurzel aus ').replace(/π(?=[:.,;!?)])/g, ' Pi').replace(/π/g, ' Pi ').replace(/α/g, 'Alpha').replace(/β/g, 'Beta').replace(/γ/g, 'Gamma')
    .replace(/(\d) (?=\d{3}(?!\d))/g, '$1')
    .replace(/ ?· ?/g, ' mal ').replace(/([\dx)%]) : (?=[\d(x])/g, '$1 geteilt durch ').replace(/ : /g, ' geteilt durch ').replace(/ − /g, ' minus ').replace(/−/g, ' minus ')
    .replace(/ ?≈ ?/g, ' ungefähr ').replace(/ ?= ?/g, ' gleich ').replace(/ \+ /g, ' plus ').replace(/ ?× ?/g, ' mal ').replace(/ < /g, ' kleiner als ').replace(/ > /g, ' größer als ')
    .replace(/\u0001/g, ':').replace(/[„“]/g, '').replace(/\s+([.,?!:])/g, '$1').replace(/\s+/g, ' ').trim();

  const S = globalThis.speechSynthesis;
  // Nur Stimmen, die auf dem Gerät liegen: Es wird kein Text ins Netz geschickt.
  const stimme = () => { const v = S.getVoices().filter(v => /^de/i.test(v.lang) && v.localService); return v.find(x => /premium|enhanced|erweitert/i.test(x.name + x.voiceURI)) || v.find(x => /^(Anna|Petra|Markus|Viktor)/.test(x.name)) || v.find(x => x.lang === 'de-DE') || v[0]; };
  let dran = 0;
  const still = () => { dran++; if (S) S.cancel(); };
  function sprich(t, ende, tempo = .95) {
    if (!S) return false; still(); const ich = dran, v = stimme(); if (!v && S.getVoices().length) return false;
    const u = new SpeechSynthesisUtterance(text(t)); u.lang = 'de-DE'; if (v) u.voice = v; u.rate = tempo; u.onend = u.onerror = () => { if (ich === dran) ende?.(); }; S.speak(u); return true;
  }
  if (S) S.getVoices(); // stößt das Laden der Stimmenliste an
  globalThis.Vorlesen = { text, sprich, still, da: !!S };
})();
