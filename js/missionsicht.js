// Oberfläche der Klausur-Mission: Ansicht für das Kind, Prüfung, Einrichtung und Auszahlung für Eltern.
globalThis.MissionSicht = A => {
  const { app, $, go, esc, rahmen, bild, ton, spuere, save, heute, C, dialog, alle } = A, X = Mission, M = Modell, H = Vorlesen, { spitz, art, konfetti } = Kunst, F = id => FERTIG[id], euro = X.euro;
  const st = () => A.state(), m = () => st().mission, laeuft = () => X.laeuft(m(), heute()), voll = t => { document.body.className = 'vollbild'; document.title = `${t} – Tüftelheft`; };
  const inTagen = n => n <= 0 ? 'heute' : n === 1 ? 'morgen' : `in ${n} Tagen`;
  const datum = d => new Date(d * 864e5).toLocaleDateString('de-DE', { day: 'numeric', month: 'long', timeZone: 'UTC' }), iso = d => new Date(d * 864e5).toISOString().slice(0, 10);

  // ---------- Bausteine ----------
  const punkte = (n, von) => Array.from({ length: von }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('');
  /** Der Tag in Etappen von rund zehn Minuten: Drei kurze Strecken sind leichter als eine lange. */
  function etappen(s) { const n = Math.max(1, Math.round(m().min / 10)), je = m().min / n, t = s.heute.s / 60; return `<span class="etappen" role="img" aria-label="${Math.min(s.min, m().min)} von ${m().min} Minuten">${Array.from({ length: n }, (_, i) => `<i><b style="width:${Math.round(100 * Math.max(0, Math.min(1, t / je - i)))}%"></b></i>`).join('')}</span>`; }
  const flamme = n => `<span class="flamme${n ? ' an' : ''}" role="img" aria-label="Serie: ${n} ${n === 1 ? 'Tag' : 'Tage'}"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M17 2c1 6 9 9 9 17a10 10 0 0 1-20 0c0-4 2-6 4-9 1 2 2 3 3 3 2-3 1-7 4-11z"/></svg><b>${n}</b></span>`;
  const balken = (a, f) => `<span class="mbalken"><b style="width:${Math.round(100 * Math.min(1, a))}%;background:${f}"></b></span>`;
  const heuteText = s => s.heute.da ? 'Heute geschafft!' : s.min < m().min ? `Heute noch ${m().min - s.min} Minuten` : `Heute noch ${s.fehltOk} ${s.fehltOk === 1 ? 'Aufgabe' : 'Aufgaben'}`;

  /** Schmaler Streifen auf der Startseite */
  function streifen() {
    const s = st(), geld = X.saldo(s.konto); if (!laeuft()) return geld > 0 ? `<a class="mstreif" href="#/mission"><span class="taler">€</span><b>${euro(geld)}</b><small>liegen für dich bereit</small></a>` : '';
    const z = X.stand(m(), heute()); return `<a class="mstreif" href="#/mission" aria-label="Zur Klausur-Mission">${flamme(m().serie)}<span class="mmitte">${etappen(z)}<small>${heuteText(z)}</small></span><span class="mgeld"><span class="taler">€</span><b>${euro(geld)}</b></span></a>`;
  }
  /** Karte für den nächsten Schritt oder null */
  function naechstes() {
    if (!laeuft()) return null; if (m().probe) return { art: 'pruefung' }; const e = X.empfehlung(st(), heute()); if (!e) return null;
    return { ...e, grund: e.art === 'pruefung' ? '' : e.fuer ? `Das brauchst du für „${F(e.fuer).titel}“.` : `Für deine Arbeit ${inTagen(m().termin - heute())}` };
  }

  // ---------- Lernzeit: Es zählt nur, wenn wirklich etwas passiert ----------
  let aktiv = Date.now(), takt = Date.now(), seit = 0, frisch = null; const RUHE = 12e4, ORTE = ['training', 'lektion', 'kopf', 'ueben', 'clip', 'pruefung'];
  for (const e of ['pointerdown', 'keydown', 'input']) addEventListener(e, () => { aktiv = Date.now(); }, { capture: true, passive: true });
  function melde(t) { // Tagesziel erreicht: kurz und sofort zeigen, ohne die Aufgabe zu unterbrechen
    if (!t) return; frisch = t; save(); const d = document.createElement('div'); d.className = 'mtoast'; d.setAttribute('role', 'status'); d.innerHTML = `<span class="taler">${t.ct ? '€' : '✓'}</span><b>Tag geschafft!${t.ct ? ` +${euro(t.ct)}` : ''}</b>`; document.body.append(d); setTimeout(() => d.remove(), 4500); ton(523, 659, 784, 1047); spuere('fest');
  }
  setInterval(() => {
    const jetzt = Date.now(), dt = Math.min(10, (jetzt - takt) / 1000); takt = jetzt;
    if (!laeuft() || document.hidden || jetzt - aktiv > RUHE || !ORTE.includes(location.hash.split('/')[1])) return;
    const t = X.zeit(st(), heute(), dt); if (t) return melde(t); seit += dt; if (seit > 15) { seit = 0; save(); }
  }, 5000);
  /** Aus der Aufgabenrunde: verbuchen und sofort anzeigen */
  let runde = 0;
  function antwort(id, a) { if (!laeuft()) return ''; const r = X.antwort(st(), id, a, heute()); melde(r.tag); runde += r.plus; return r.plus ? `<b class="mplus" aria-label="${r.plus} Punkte">+${r.plus}</b>` : ''; }
  /** Nach der Runde: { html, tag } */
  function nachRunde() {
    if (!laeuft()) return null; const s = X.stand(m(), heute()), t = frisch, plus = runde; frisch = null; runde = 0;
    if (t) return { tag: true, html: `<div class="mkarte da"><b>Tag geschafft!</b><div class="mreihe">${flamme(t.serie)}${t.ct ? `<span class="mgeld dick"><span class="taler">€</span><b>+${euro(t.ct)}</b></span>` : ''}</div>${t.doppelt ? `<small>${t.serie} Tage in deiner Serie${t.ct ? ': heute gibt es doppelt' : ''}${t.joker ? '. Du bekommst einen Joker' : ''}.</small>` : ''}</div>` };
    if (s.darf) return { tag: true, html: '<div class="mkarte da"><b>Die Prüfung ist offen!</b><small>Du hast alle Punkte. Sie wartet auf der Startseite.</small></div>' };
    return { html: `<div class="mkarte">${etappen(s)}<small>${heuteText(s)}${plus ? `, +${plus} Punkte` : ''}</small></div>` };
  }

  // ---------- Missionsseite für das Kind ----------
  function seite() {
    const s = st(), k = m(), geld = X.saldo(s.konto), konto = `<section class="block mkonto"><div><h2>Dein Geld</h2><p class="msumme"><span class="taler">€</span>${euro(geld)}</p></div><p>${geld > 0 ? 'Das hast du verdient. Es bleibt deins, auch wenn mal ein Tag ausfällt. Ausgezahlt wird es von deinen Eltern.' : 'Hier sammelt sich, was du verdienst.'}</p></section>`;
    if (!laeuft()) return rahmen('start', 'Mission', `<a class="zurueck" href="#/">← Zurück</a><h1>${k ? 'Mission vorbei' : 'Klausur-Mission'}</h1><section class="block"><p>${k ? `Die Arbeit war am ${datum(k.termin)}. ${k.geschafft ? 'Du hattest die Prüfung vorher bestanden.' : 'Für die nächste Arbeit gibt es eine neue Mission.'}` : 'Steht eine Mathearbeit an? Deine Eltern können hier eine Mission für dich einrichten.'}</p><div class="acts links"><a class="btn ghost" href="#/eltern">Für Eltern</a></div></section>${konto}`);
    X.nachtragen(k, heute()); const z = X.stand(k, heute()), e = naechstes(), los = e.art === 'pruefung' ? ['#/pruefung', k.probe ? 'Prüfung fortsetzen' : 'Zur Prüfung'] : [`#/training/${e.fid}`, 'Weiter üben'];
    rahmen('start', 'Mission', `<a class="zurueck" href="#/">← Zurück</a><h1>Mathearbeit ${inTagen(z.rest)}</h1>
      <section class="block mheute"><h2>Heute</h2><div class="mreihe">${etappen(z)}${flamme(k.serie)}</div><p><b>${heuteText(z)}${z.heute.da ? '' : '.'}</b> ${k.tagesgeld && !z.heute.da ? `Dafür gibt es ${euro(k.tagesgeld * ((k.serie + 1) % X.ALLE ? 1 : 2))}.` : ''}</p><p class="note links">${k.joker ? `${k.joker} Joker: Fällt ein Tag aus, rettet er deine Serie.` : 'Fällt ein Tag aus, wird deine Serie halbiert. Sie fällt nie auf null.'}${k.frei ? ' Am Wochenende ist frei.' : ''} Jeder ${X.ALLE}. Tag zählt doppelt.</p><a class="btn" href="${los[0]}">${los[1]}</a></section>
      <section class="block"><h2>${k.geschafft ? 'Prüfung bestanden!' : z.darf ? 'Die Prüfung ist offen' : 'Dein Weg zur Prüfung'}</h2><div class="mziel"><div>${balken(z.punkte / z.ziel, '#2fae74')}<small>${z.punkte >= z.ziel ? 'Alle Punkte da' : `${z.punkte} von ${z.ziel} Punkten`}</small><span class="punktreihe" role="img" aria-label="${Math.min(z.tage, z.noetig)} von ${z.noetig} Lerntagen">${punkte(z.tage, z.noetig)}</span><small>${z.tage >= z.noetig ? 'Alle Lerntage da' : `${z.tage} von ${z.noetig} Lerntagen`}</small></div><div class="mpreis${k.geschafft ? ' da' : ''}"><span class="taler">€</span><b>${k.praemie ? euro(k.praemie) : 'Geschafft!'}</b><small>${k.geschafft ? 'verdient' : 'für die Prüfung'}</small></div></div>${z.offen.length ? `<p>Diese Themen übst du noch einmal, dann ist die Prüfung wieder offen: <b>${z.offen.map(id => F(id).titel).join(', ')}</b></p>` : ''}
        <details><summary>Alle Themen</summary><div class="mthemen">${k.ids.map(id => `<a href="#/training/${id}"><span>${F(id).titel}</span>${balken((k.punkte[id] || 0) / X.JE, (k.punkte[id] || 0) >= X.JE ? '#2fae74' : '#ffc933')}</a>`).join('')}</div></details></section>${konto}`);
  }

  // ---------- Prüfung: ohne Tipps, Auflösung am Ende, jederzeit unterbrechbar ----------
  function pruefung() {
    if (!laeuft()) return go('#/mission'); const s = st(), k = m(), z = X.stand(k, heute()); if (!k.probe && !z.darf) return go('#/mission');
    if (!k.probe) {
      voll('Prüfung'); const n = Math.max(8, Math.min(12, k.ids.length));
      app.innerHTML = `<main class="end">${spitz('happy')}<h1 tabindex="-1">Bereit für die Prüfung?</h1><p>${n} Aufgaben ohne Tipps. ${X.brauchtRichtig(n)} richtige reichen. Du hast so viel Zeit, wie du willst.</p>${k.praemie ? `<p class="msumme"><span class="taler">€</span>${euro(k.praemie)}</p>` : ''}<div class="acts"><button class="btn gr" id="ja">Los geht’s</button><a class="btn ghost" href="#/">Später</a></div></main>`;
      $('#ja').onclick = () => { X.starte(k); save(); pruefung(); }; $('h1').focus({ preventScroll: true }); if (s.vorlesen) H.sprich(`Bereit für die Prüfung? ${n} Aufgaben ohne Tipps.`); return;
    }
    const p = k.probe, i = p.erg.length, id = p.plan[i]; if (!id) return auswerten();
    const t = M.aufgabe(id, 2, X.wuerfel(p.seed + i * 977)); voll('Prüfung'); let zu = false;
    const b = bild({ t, i, n: p.plan.length, zu: '#/mission', thema: 'Prüfung', links: 'Weiß ich nicht', rechts: 'Weiter' });
    const next = ok => { if (zu) return; zu = true; H.still(); p.erg.push([id, ok]); M.beleg(s, id, ok ? 'gleich' : 'gezeigt', t, false); ton(523); save(); pruefung(); };
    b.hint.onclick = () => next(false); b.goB.onclick = async () => { const r = await b.w.check(); if (zu || !b.el.isConnected) return; if (r.empty) return b.sage('ok', r.empty); next(!!r.ok); };
  }
  function auswerten() {
    const s = st(), r = X.werte(s, heute()); save(); voll('Prüfung'); const fehlt = [...new Set(r.erg.filter(x => !x[1]).map(x => x[0]))];
    app.innerHTML = r.ok ? `<main class="end">${spitz('happy')}<h1 tabindex="-1">Bestanden!</h1><p>${r.gut} von ${r.von} richtig. Du bist bereit für die Arbeit.</p>${r.ct ? `<div class="mkarte da"><span class="mgeld dick"><span class="taler">€</span><b>+${euro(r.ct)}</b></span><small>Zeig das deinen Eltern.</small></div>` : ''}<div class="acts"><a class="btn" href="#/mission">Weiter</a></div></main>`
      : `<main class="end">${spitz('ok')}<h1 tabindex="-1">Fast geschafft</h1><p>${r.gut} von ${r.von} richtig, ${X.brauchtRichtig(r.von)} brauchst du. Alle deine Punkte und dein Geld bleiben.</p><p>${fehlt.length === 1 ? 'Dieses Thema übst' : 'Diese Themen übst'} du noch einmal, dann kommt deine nächste Chance:</p><div class="chips schmal">${fehlt.slice(0, 3).map(id => `<span class="chip2 yellow">${art(F(id).kurs)}<span>${F(id).titel}</span></span>`).join('')}</div><div class="acts"><a class="btn" href="#/training/${fehlt[0]}">Üben</a><a class="btn ghost" href="#/pause">Pause</a></div></main>`;
    $('h1').focus({ preventScroll: true }); scrollTo(0, 0); if (r.ok) { ton(523, 659, 784, 1047, 1319); spuere('fest'); if (s.effekte) konfetti(); } else ton(523, 659);
    if (s.vorlesen) H.sprich(r.ok ? 'Bestanden! Du bist bereit für die Arbeit.' : 'Fast geschafft. Alle deine Punkte bleiben.');
  }

  // ---------- Eltern-PIN: Geld und Regeln ändern nur die Eltern ----------
  let frei = false; const hash = p => [...`tueftel${p}`].reduce((h, c) => (h * 33 ^ c.charCodeAt(0)) >>> 0, 5381), feld = l => `<input class="num mpin" type="text" inputmode="numeric" maxlength="4" autocomplete="off" aria-label="${l}">`;
  const sperre = () => { frei = false; };
  /** → true, wenn die Eltern-PIN stimmt oder gerade neu gesetzt wurde */
  async function pin() {
    if (frei) return true; const a = alle(); let hinweis = '';
    while (a.pin === undefined) { const [v, p] = await dialog(`<h2>Eltern-PIN festlegen</h2><p>Vier Ziffern, die dein Kind nicht kennt. Damit schützt du Geld und Regeln.</p>${feld('Neue PIN')}${hinweis}`, [['Festlegen', 'ok'], ['Abbrechen', '', 'ghost']]); if (v !== 'ok') return false; if (/^\d{4}$/.test(p)) { a.pin = hash(p); save(); return frei = true; } hinweis = '<p class="note links">Bitte genau vier Ziffern eingeben.</p>'; }
    for (;;) {
      const [v, p] = await dialog(`<h2>Eltern-PIN</h2>${feld('PIN')}${hinweis}`, [['OK', 'ok'], ['Abbrechen', '', 'ghost'], ['PIN vergessen', 'neu', 'ghost']]);
      if (v === 'ok') { if (hash(p) === a.pin) return frei = true; hinweis = '<p class="note links">Das war nicht die richtige PIN.</p>'; continue; }
      if (v !== 'neu') return false;
      const [w] = await dialog('<h2>PIN zurücksetzen?</h2><p>Das geht ohne die alte PIN. Damit es nicht heimlich passiert, steht es danach mit Datum im Geldverlauf jedes Kindes.</p>', [['Zurücksetzen', 'ok'], ['Abbrechen', '', 'ghost']]); if (w !== 'ok') return false;
      for (const p of a.profile) p.konto.push({ tag: heute(), ct: 0, was: 'pin' }); delete a.pin; save(); return pin();
    }
  }

  // ---------- Elternseite ----------
  const WAS = { tag: 'Tagesziel geschafft', pruefung: 'Prüfung bestanden', aus: 'Ausgezahlt', pin: 'Eltern-PIN zurückgesetzt' };
  function elternBlock() {
    const s = st(), k = m(), geld = X.saldo(s.konto), an = laeuft(), z = an && X.stand(k, heute());
    return `<section class="block" id="mis"><h2>Klausur-Mission</h2>${an ? `<p><b>Mathearbeit am ${datum(k.termin)}.</b> ${k.min} Minuten am Tag, ${euro(k.tagesgeld)} je Lerntag, ${euro(k.praemie)} für die Prüfung.</p><ul class="flist"><li><b>${z.tage} von ${z.noetig} Lerntagen, ${z.punkte} von ${z.ziel} Punkten</b><small>Beides braucht es für die Prüfung in der App.</small></li><li><b>Heute: ${z.min} Minuten, ${z.heute.ok} gelöste Aufgaben</b><small>Es zählt nur Zeit, in der wirklich gearbeitet wird.</small></li>${k.proben.map(p => `<li><b>Prüfung am ${datum(p.tag)}: ${p.erg.filter(x => x[1]).length} von ${p.erg.length} richtig</b><small>${p.ok ? 'Bestanden' : `Gefehlt hat: ${[...new Set(p.erg.filter(x => !x[1]).map(x => F(x[0]).titel))].join(', ')}`}</small></li>`).join('')}</ul>` : `<p>Du legst fest, wann die Mathearbeit ist, welche Themen drankommen und was es zu verdienen gibt. Dein Kind lernt täglich, schaltet damit eine Prüfung in der App frei und verdient dabei Geld, das du auszahlst.</p>`}
      <div class="acts links"><button class="btn ${an ? 'ghost' : ''}" data-m="ein">${an ? 'Ändern' : 'Mission einrichten'}</button>${an ? '<button class="btn ghost rot" data-m="ende">Beenden</button>' : ''}</div>
      ${s.konto.length ? `<h3>Offen: ${euro(geld)}</h3>${geld > 0 ? `<p>Die App überweist nichts. Gib deinem Kind das Geld und hake es hier ab.</p><button class="btn" data-m="aus">${euro(geld)} ausgezahlt</button>` : ''}<details><summary>Verlauf</summary><table class="plan">${[...s.konto].reverse().slice(0, 60).map(b => `<tr><td>${datum(b.tag)}</td><td>${WAS[b.was]}</td><td>${b.ct ? `${b.ct > 0 ? '+' : '−'}${euro(Math.abs(b.ct))}` : ''}</td></tr>`).join('')}</table></details>` : ''}</section>`;
  }
  function elternAn(neu) {
    $('#mis').onclick = async e => {
      const a = e.target.closest('[data-m]')?.dataset.m, s = st(); if (!a || !await pin()) return;
      if (a === 'ein') return go('#/einrichten');
      if (a === 'aus') { const ct = X.saldo(s.konto), [v] = await dialog(`<h2>${euro(ct)} ausgezahlt?</h2><p>Danach steht das Konto deines Kindes wieder bei 0 €.</p>`, [['Ja, ausgezahlt', 'ok'], ['Noch nicht', '', 'ghost']]); if (v !== 'ok') return; X.auszahlen(s, heute()); }
      if (a === 'ende') { const [v] = await dialog('<h2>Mission beenden?</h2><p>Punkte und Serie gehen verloren. Verdientes Geld bleibt auf dem Konto.</p>', [['Beenden', 'ok', 'rot'], ['Weiterlaufen lassen', '', 'ghost']]); if (v !== 'ok') return; s.mission = null; }
      save(); neu();
    };
  }

  // ---------- Einrichten ----------
  async function einrichten() {
    if (!await pin()) return go('#/eltern'); const s = st(), alt = laeuft() ? m() : null, h = heute(), K = M.klasse(s);
    const w = alt ? { ...alt, kurse: [...alt.kurse], ids: [...alt.ids] } : { kurse: [], ids: [], von: h, termin: h + 14, min: 30, tagesgeld: 50, praemie: 1000, frei: false }; let kl = K;
    rahmen('profil', 'Mission einrichten', `<a class="zurueck" href="#/eltern">← Zurück</a><h1>Klausur-Mission</h1><section class="block"><div class="form">
      <label>Wann ist die Mathearbeit?<input id="ter" class="text" type="date" min="${iso(h + 1)}" max="${iso(h + 120)}" value="${iso(w.termin)}"></label>
      <div><b>Was kommt dran?</b><p>Wähle die Themen der Arbeit. Einzelne Teile kannst du danach abwählen.</p><div class="wahl" id="kl">${(K <= 4 ? [1, 2, 3, 4] : [4, 5, 6, 7, 8, 9, 10]).map(k => `<button data-w="${k}">Klasse ${k}</button>`).join('')}</div><div class="wahl mkurse" id="ku"></div><div id="te"></div></div>
      <div><b>Wie lange am Tag?</b><div class="wahl" id="min">${[10, 20, 30, 40].map(n => `<button data-w="${n}">${n} Minuten</button>`).join('')}</div><p class="note links">Die Zeit ist in Etappen von zehn Minuten geteilt. Sie müssen nicht am Stück sein.</p></div>
      <div><b>Am Wochenende frei?</b><div class="wahl" id="frei"><button data-w="false">Jeden Tag lernen</button><button data-w="true">Wochenende frei</button></div></div>
      <div class="mzwei"><label>Euro für jeden geschafften Tag<input id="tg" class="text" type="number" min="0" max="10" step="0.5" value="${w.tagesgeld / 100}"></label><label>Euro für die bestandene Prüfung<input id="pr" class="text" type="number" min="0" max="200" step="1" value="${w.praemie / 100}"></label></div>
      <div class="mkarte links" id="sum" aria-live="polite"></div><div class="acts links"><button class="btn" id="ok">${alt ? 'Speichern' : 'Mission starten'}</button><a class="btn ghost" href="#/eltern">Abbrechen</a></div></div></section>`);
    const druck = (id, v) => $(id).querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(v) === b.dataset.w));
    const zeig = () => {
      druck('#kl', kl); druck('#min', w.min); druck('#frei', w.frei);
      $('#ku').innerHTML = M.kurse(kl).map(k => `<button data-k="${k}" aria-pressed="${w.kurse.includes(k)}">${C(k).title}</button>`).join('');
      $('#te').innerHTML = w.kurse.map(k => `<h3>${C(k).title}</h3><div class="wahl mklein">${KATALOG[k].map(([x, t]) => { const id = `${k}.${x}`; return `<button data-f="${id}" aria-pressed="${w.ids.includes(id)}">${t}</button>`; }).join('')}</div>`).join('');
      const da = w.ids.length && w.termin > h, n = X.lerntage(w.von, w.termin, w.frei); $('#ok').disabled = !da || !n;
      $('#sum').innerHTML = !w.ids.length ? '<b>Wähle mindestens ein Thema.</b>' : w.termin <= h ? '<b>Die Arbeit muss in der Zukunft liegen.</b>' : !n ? '<b>Bis dahin ist nur Wochenende. Lass es für diese Arbeit nicht frei.</b>' : `<b>Das kostet dich höchstens ${euro(X.hoechstens(w))}.</b><small>${n === 1 ? 'Insgesamt ist es 1 Lerntag' : `Insgesamt sind es ${n} Lerntage`}, ${X.noetig(n)} davon braucht dein Kind für die Prüfung. Jeder ${X.ALLE}. Tag der Serie zählt doppelt.</small>${X.passt(w) ? '' : '<small class="mwarn">Das ist viel für die Zeit. Nimm weniger Themen oder mehr Minuten, sonst wird die Prüfung kaum erreichbar.</small>'}`;
    };
    $('#ter').oninput = e => { const d = Date.parse(`${e.target.value}T00:00:00Z`); w.termin = Number.isFinite(d) ? Math.round(d / 864e5) : 0; zeig(); };
    $('#tg').oninput = e => { w.tagesgeld = Math.round(Math.max(0, Math.min(10, +e.target.value || 0)) * 100); zeig(); }; $('#pr').oninput = e => { w.praemie = Math.round(Math.max(0, Math.min(200, +e.target.value || 0)) * 100); zeig(); };
    for (const [id, f] of [['#kl', v => { kl = +v; }], ['#min', v => { w.min = +v; }], ['#frei', v => { w.frei = v === 'true'; }]]) $(id).onclick = e => { const b = e.target.closest('button'); if (b) { f(b.dataset.w); zeig(); } };
    $('#ku').onclick = e => { const k = e.target.closest('button')?.dataset.k; if (!k) return; const ids = KATALOG[k].map(([x]) => `${k}.${x}`); if (w.kurse.includes(k)) { w.kurse = w.kurse.filter(x => x !== k); w.ids = w.ids.filter(x => !ids.includes(x)); } else { w.kurse.push(k); w.ids.push(...ids.filter(M.da)); } zeig(); };
    $('#te').onclick = e => { const id = e.target.closest('button')?.dataset.f; if (!id) return; w.ids = w.ids.includes(id) ? w.ids.filter(x => x !== id) : [...w.ids, id]; w.kurse = w.kurse.filter(k => w.ids.some(x => x.startsWith(`${k}.`))); zeig(); };
    $('#ok').onclick = () => { if (alt) X.aendere(alt, w); else s.mission = X.neu(w); if (s.pause?.fid) s.pause = null; save(); go('#/eltern'); };
    zeig();
  }
  return { streifen, naechstes, antwort, nachRunde, seite, pruefung, einrichten, elternBlock, elternAn, pin, sperre, laeuft };
};
