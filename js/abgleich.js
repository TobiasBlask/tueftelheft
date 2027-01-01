// Zwei Lernstände zusammenführen, wenn auf mehreren Geräten gelernt wurde. Ohne Oberfläche, in Node testbar.
// Verglichen wird mit dem letzten gemeinsamen Stand (basis): Was nur ein Gerät geändert hat, gilt. Haben beide gelernt, zählt beides.
// Leitlinie wie überall: Es geht nichts verloren, und verdientes Geld wird weder gestrichen noch doppelt gebucht.
(() => {
  const obj = x => !!x && typeof x === 'object' && !Array.isArray(x);
  function gleich(a, b) {
    if (a === b) return true; if (Array.isArray(a) && Array.isArray(b)) return a.length === b.length && a.every((x, i) => gleich(x, b[i]));
    if (!obj(a) || !obj(b)) return false; const k = Object.keys(a).filter(x => a[x] !== undefined), l = Object.keys(b).filter(x => b[x] !== undefined); return k.length === l.length && k.every(x => gleich(a[x], b[x]));
  }
  // Jede Regel bekommt (basis, hier, dort) und wird nur gefragt, wenn beide Seiten etwas geändert haben
  const drei = regel => (b, h, d) => gleich(h, d) || gleich(b, d) ? h : gleich(b, h) ? d : regel(b, h, d);
  const hier = drei((b, h) => h), zahl = x => Number.isFinite(x) ? x : 0;
  const summe = drei((b, h, d) => zahl(h) + zahl(d) - zahl(b)), groesser = drei((b, h, d) => Math.max(zahl(h), zahl(d))), oder = drei((b, h, d) => h || d);
  const mehr = k => drei((b, h, d) => !h ? d : !d ? h : zahl(d[k]) > zahl(h[k]) ? d : h); // ganzer Eintrag vom Gerät, das mehr gesehen hat
  /** Jedes Feld eines Objekts nach derselben Regel */
  const je = regel => drei((b, h, d) => { if (!obj(h)) return d; if (!obj(d)) return h; const o = {}; for (const k of new Set([...Object.keys(d), ...Object.keys(h)])) { const w = regel(obj(b) ? b[k] : undefined, h[k], d[k]); if (w !== undefined) o[k] = w; } return o; });
  /** Felder mit eigenen Regeln, alles andere: dieses Gerät gewinnt */
  const felder = regeln => drei((b, h, d) => { if (!obj(h)) return d; if (!obj(d)) return h; const o = {}; for (const k of new Set([...Object.keys(d), ...Object.keys(h)])) { const w = (regeln[k] || hier)(obj(b) ? b[k] : undefined, h[k], d[k]); if (w !== undefined) o[k] = w; } return o; });
  const vorne = (b, l) => Array.isArray(b) && b.length <= l.length && b.every((x, i) => gleich(x, l[i]));
  /** Listen, die nur hinten wachsen */
  const anhaengen = drei((b, h, d) => { if (!Array.isArray(h)) return d; if (!Array.isArray(d)) return h; const a = Array.isArray(b) ? b : []; return vorne(a, h) && vorne(a, d) ? [...d, ...h.slice(a.length)] : h.length >= d.length ? h : d; });
  // Kassenbuch: Tagesziel und Prüfung gibt es je Tag nur einmal, auch wenn zwei Geräte sie gebucht haben. Dasselbe gilt für dieselbe Auszahlung.
  const kasse = drei((b, h, d) => {
    const a = Array.isArray(b) ? b : [], alle = anhaengen(a, h, d), aus = alle.slice(0, a.length);
    for (const x of alle.slice(a.length)) { const i = aus.findIndex((y, n) => n >= a.length && y.tag === x.tag && y.was === x.was && (x.was !== 'aus' || y.ct === x.ct)); if (i < 0) aus.push(x); else if (x.ct > aus[i].ct) aus[i] = x; } return aus;
  });
  const tag = felder({ xp: summe, n: summe, ok: summe, r: summe, kopf: oder, s: summe, p: je(summe), da: oder });
  const probe = drei((b, h, d) => !h ? d : !d ? h : h.seed === d.seed && (d.erg?.length || 0) > (h.erg?.length || 0) ? d : h);
  const dieselbe = felder({ punkte: je(summe), tage: je(tag), serie: groesser, joker: groesser, letzter: groesser, nach: je(summe), probe, proben: anhaengen, geschafft: oder });
  const mission = drei((b, h, d) => !h ? d : !d ? h : h.von === d.von && gleich([...(h.kurse || [])].sort(), [...(d.kurse || [])].sort()) ? dieselbe(b && b.von === h.von ? b : null, h, d) : d.von > h.von ? d : h);
  const profil = felder({ xp: summe, geuebt: summe, pausen: summe, start: oder, geprueft: oder, stars: je(groesser), abz: je(oder), kurse: je(mehr('n')), f: je(mehr('n')), fehler: je(summe), wege: je(felder({ n: summe, ok: summe })), tage: je(tag), bilder: anhaengen, mission, konto: kasse });

  const kennung = () => Array.from({ length: 3 }, () => Math.random().toString(36).slice(2, 8)).join('').slice(0, 16);
  const mitIds = s => ({ ...s, profile: s.profile.map(p => p.id ? p : { ...p, id: kennung() }) });
  /** Ein Profil, in dem noch niemand etwas gemacht hat */
  const leer = p => !p.start && !p.name && !p.xp && !Object.keys(p.stars || {}).length;
  /**
   * basis: letzter gemeinsamer Stand oder null. da: Stand dieses Geräts. dort: Stand vom Server.
   * Wer gerade lernt (aktiv), bleibt Sache des Geräts.
   */
  function mische(basis, da, dort) {
    if (!dort) return mitIds(da); da = mitIds(da); dort = mitIds(dort); const B = new Map((basis?.profile || []).map(p => [p.id, p])), H = new Map(da.profile.map(p => [p.id, p])), D = new Map(dort.profile.map(p => [p.id, p])), aus = [];
    for (const id of new Set([...D.keys(), ...H.keys()])) {
      const b = B.get(id), h = H.get(id), d = D.get(id);
      if (h && d) aus.push(b ? profil(b, h, d) : gleich(h, d) || zahl(h.xp) >= zahl(d.xp) ? h : d); // ohne gemeinsamen Stand würde Addieren doppelt zählen
      else { const x = h || d, voll = [...(h ? D : H).values()].some(p => !leer(p)); if (b ? !gleich(b, x) : !(leer(x) && voll)) aus.push(x); } // auf einer Seite gelöscht und auf der anderen unberührt: weg. Ein leeres Profil vom ersten Start auch.
    }
    if (!aus.length) aus.push(...(da.profile.length ? da.profile.slice(0, 1) : dort.profile.slice(0, 1)));
    const wer = da.profile[da.aktiv]?.id, pin = hier(basis?.pin, da.pin, basis ? dort.pin : dort.pin ?? da.pin), aktiv = Math.max(0, aus.findIndex(p => p.id === wer)), o = { ...dort, ...da, v: 3, aktiv, profile: aus }; delete o.pin; if (Number.isInteger(pin)) o.pin = pin; return o;
  }
  /** Ohne das, was nur dieses Gerät angeht */
  const ohneGeraet = s => ({ ...s, aktiv: 0 });
  globalThis.Abgleich = { mische, gleich: (a, b) => gleich(ohneGeraet(a), ohneGeraet(b)), ohneGeraet, mitIds, kennung, leer };
})();
