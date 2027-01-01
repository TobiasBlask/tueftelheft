// Oberfläche: Start, Kurse, Lektion, Kopfübung, Einstieg, Fortschritt, Profil
// Gestaltet für Kinder mit ADHS: ein klarer nächster Schritt, wenig Text, Vorlesen, kurze Runden,
// jederzeit unterbrechen ohne Verlust, kein Zeitdruck.
(() => {
  const app = document.getElementById('app'), L = Lernen, M = Modell, { spitz, starRow, art, icon, stift, konfetti } = Kunst, { fmt } = Widgets, H = Vorlesen, K = Kritzel;
  const KEY = 'tueftelheft-v2', ALT = 'tueftelheft-v1';
  const lies = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
  const huelle = k => globalThis.webkit?.messageHandlers?.[k]; // Brücke zur nativen App
  let alle = L.ladenAlle(globalThis.__STAND || lies(KEY), lies(ALT)), state = alle.profile[alle.aktiv];
  const save = () => { const j = JSON.stringify(alle); try { localStorage.setItem(KEY, j); } catch { /* privater Modus: Lernstand gilt nur bis zum Schließen */ } huelle('stand')?.postMessage(j); globalThis.Konto?.geaendert(); };
  const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const heute = () => L.tag(), C = id => COURSES.find(c => c.id === id), P = id => LEHRPLAN[id];
  const KLASSE = i => i < EXTRAS ? `Klasse ${LEVELS[i].replace('–', '/')}` : LEVELS[i];
  const FARBEN = ['#ffc933', '#f0588c', '#2f7de1', '#2fae74', '#8b6fe8', '#ff8a3d'];
  const $ = s => app.querySelector(s);
  const go = h => { if (location.hash === h) route(); else location.hash = h; };
  let runden = 0, seit = Date.now(); // Runden und Zeit seit der letzten Pause

  // ---------- Töne und Haptik ----------
  let ac; const ton = (...f) => {
    if (!state.ton) return;
    try { ac ||= new (globalThis.AudioContext || globalThis.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); f.forEach((h, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * .085; o.type = 'triangle'; o.frequency.value = h; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.11, t + .015); g.gain.exponentialRampToValueAtTime(.0001, t + .24); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .26); }); } catch { /* ohne Ton geht es auch */ }
  };
  const spuere = a => huelle('haptik')?.postMessage(a);

  // ---------- Rahmen ----------
  const NAV = [['start', 'Start', '#/'], ['lernen', 'Kurse', '#/kurse'], ['fortschritt', 'Mein Heft', '#/fortschritt'], ['profil', 'Profil', '#/profil']];
  const kopf = p => `<span class="wer" style="--f:${FARBEN[alle.profile.indexOf(p) % FARBEN.length]}">${esc((p.name || '?')[0].toUpperCase())}</span>`;
  function rahmen(tab, titel, inhalt) {
    document.title = titel === 'Tüftelheft' ? titel : `${titel} – Tüftelheft`; document.body.className = 'mitnav';
    app.innerHTML = `<nav class="nav" aria-label="Hauptmenü"><a class="brand" href="#/">${spitz()}<b>Tüftelheft</b></a>${NAV.map(([k, t, h]) => `<a class="reiter" href="${h}" ${k === tab ? 'aria-current="page"' : ''}>${icon(k)}<span>${t}</span></a>`).join('')}</nav><main class="seite">${inhalt}</main>`;
    scrollTo(0, 0);
  }
  function dialog(html, knoepfe) {
    return new Promise(res => {
      const d = document.createElement('dialog'); d.innerHTML = `${html}<div class="acts">${knoepfe.map(([t, v, c]) => `<button class="btn ${c || ''}" data-v="${v}">${t}</button>`).join('')}</div>`;
      document.body.append(d); const zu = v => { const e = d.querySelector('textarea,input'), w = e && e.value; d.remove(); res([v, w]); };
      d.addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (b) zu(b.dataset.v); }); d.addEventListener('cancel', e => { e.preventDefault(); zu(''); }); d.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) { e.preventDefault(); zu(knoepfe[0][1]); } }); d.showModal();
    });
  }

  // ---------- Start: eine Karte, ein Knopf, kein Menü ----------
  function startseite() {
    const e = state.diagnose.length ? { art: 'einstieg', grund: 'Noch ein paar Fragen, dann steht dein Weg.' } : (!state.pause && MS.naechstes()) || M.empfehlung(state, heute()), r = state.tage[heute()]?.r || 0, c = e.id && C(e.id), n = e.art === 'lektion' ? c.lessons[e.li].tasks.length : e.art === 'train' ? 3 : e.art === 'einstieg' ? M.BLOCK : e.art === 'pruefung' ? 0 : state.runde;
    const k = e.art === 'train' ? { cls: C(FERTIG[e.fid].kurs).color, bild: art(FERTIG[e.fid].kurs), t: FERTIG[e.fid].titel, h: `#/training/${e.fid}` } : e.art === 'pruefung' ? { cls: 'pink', bild: spitz('happy'), t: state.mission.probe ? 'Deine Prüfung läuft' : 'Die Prüfung ist offen!', h: '#/pruefung' } : e.art === 'einstieg' ? { cls: 'pink', bild: spitz('think'), t: 'Deinen Weg finden', h: '#/einstufung' } : e.art === 'kopf' ? { cls: 'yellow', bild: spitz('happy'), t: 'Kopfübung', h: '#/kopf/los' } : { cls: c.color, bild: art(e.id), t: c.lessons[e.li].title, h: `#/lektion/${e.id}/${e.li}` };
    document.title = 'Tüftelheft'; document.body.className = 'vollbild';
    app.innerHTML = `<main class="eins"><a class="ich" href="#/profil" aria-label="Profil${state.name ? ` von ${esc(state.name)}` : ''}">${kopf(state)}</a>${MS.streifen()}
      <a class="jetzt ${k.cls}" href="${k.h}"><span class="jb">${k.bild}</span><span class="jt"><b>${k.t}</b><span class="punktreihe" role="img" aria-label="${e.i ? `Aufgabe ${e.i + 1} von ${n}` : `${n} Aufgaben`}">${Array.from({ length: n }, (_, i) => `<i class="${i < (e.i || 0) ? 'on' : ''}"></i>`).join('')}</span>${e.grund ? `<small>${e.grund}</small>` : ''}<span class="btn gr">${e.i ? 'Weitermachen' : 'Los'}</span></span></a>
      <a class="leise" href="#/kurse">Etwas anderes</a>${r && state.bilder.length ? `<a class="schon" href="#/fortschritt" aria-label="Heute ${r} ${r === 1 ? 'Bild' : 'Bilder'} gesammelt. Zum Bilderheft">${state.bilder.slice(-Math.min(r, 5)).map(n => K.bild(n)).join('')}</a>` : ''}</main>`;
    scrollTo(0, 0); if (state.vorlesen) H.sprich(`${k.t}. ${e.i ? 'Weitermachen?' : 'Los?'}`);
  }

  // ---------- Kurse ----------
  const lage = id => { const k = L.koennen(state, id), s = state.kurse[id]; if (s && s.due !== null && s.due <= heute()) return ['faellig', 'auffrischen']; if (k.fertig === k.von) return ['sitzt', k.m >= .7 ? 'sitzt' : 'geschafft']; if (k.n >= 2 && k.m < .45) return ['wackelt', 'noch einmal üben']; if (s?.sicher && !k.fertig) return ['sicher', 'kannst du schon']; return null; };
  const segs = id => `<span class="segs">${C(id).lessons.map((_, i) => `<i class="s${state.stars[`${id}/${i}`] || 0}"></i>`).join('')}</span>`;
  function karte(id, jetzt) {
    const c = C(id), k = L.koennen(state, id), t = lage(id);
    return `<a class="karte ${c.color}${jetzt ? ' jetzt' : ''}" href="#/kurs/${id}">${art(id)}<div class="kt"><h2>${c.title}</h2><div role="img" aria-label="${k.fertig} von ${k.von} Lektionen geschafft">${segs(id)}</div>${t ? `<span class="lage ${t[0]}">${t[1]}</span>` : ''}</div></a>`;
  }
  // Höchstens drei Vorschläge, alles andere erst auf Wunsch
  function kurse() {
    const e = M.empfehlung(state, heute()), jetzt = e.fid ? FERTIG[e.fid].kurs : e.id, reihe = [...new Set([...M.weg(state, 40).map(x => x.fid ? FERTIG[x.fid].kurs : x.id), ...L.kurseVon(EXTRAS)])], zwei = reihe.filter(id => id !== jetzt).slice(0, 2);
    rahmen('lernen', 'Kurse', `<div class="heim"><h1>Such dir eins aus</h1><div class="drei">${zwei.map(id => `<a class="${C(id).color}" href="#/kurs/${id}">${art(id)}<b>${C(id).title}</b></a>`).join('')}<a class="yellow" href="#/kopf/los">${spitz('happy')}<b>Kopfübung</b></a></div><p><a class="leise" href="#/alle">Alle Kurse zeigen</a></p></div>`);
  }
  function alleKurse() {
    const e = M.empfehlung(state, heute()), nx = { id: e.fid ? FERTIG[e.fid].kurs : e.id };
    rahmen('lernen', 'Alle Kurse', `<a class="zurueck" href="#/kurse">← Zurück</a><h1>Alle Kurse</h1><div class="levels" role="group" aria-label="Klasse wählen">${LEVELS.map((_, i) => `<button aria-pressed="${i === state.level}" data-l="${i}">${i < EXTRAS ? `<small>Klasse</small> ${LEVELS[i].replace('–', '/')}` : LEVELS[i]}</button>`).join('')}</div>
      <div class="karten">${L.kurseVon(state.level).map(id => karte(id, nx && nx.id === id)).join('')}</div>`);
    $('.levels').onclick = ev => { const b = ev.target.closest('button'); if (b) { state.level = +b.dataset.l; save(); alleKurse(); $(`[data-l="${state.level}"]`).focus({ preventScroll: true }); } };
  }
  function kursseite(id) {
    const c = C(id), p = P(id), k = L.koennen(state, id), nx = c.lessons.findIndex((_, i) => !state.stars[`${id}/${i}`]), n = c.lessons.length, GAP = 186;
    const x = i => 50 + 24 * Math.sin(i * 1.75 + .6), y = i => 60 + i * GAP;
    let d = ''; for (let i = 1; i < n; i++) d += `M${x(i - 1)} ${y(i - 1)}C${x(i - 1)} ${y(i - 1) + 80} ${x(i)} ${y(i) - 80} ${x(i)} ${y(i)}`;
    rahmen('lernen', c.title, `<a class="zurueck" href="#/kurse">← Zurück</a>
      <div class="kursseite"><section class="kopf ${c.color}">${art(id)}<div><h1>${c.title}</h1><p>${c.about}</p>
        ${k.n ? `<div class="sicher"><small>So sicher bist du gerade</small>${stift(k.m, k.m >= .7 ? '#2fae74' : k.m >= .45 ? '#ffc933' : '#f7a3c0')}</div>` : ''}
        ${GEN[id] && !KATALOG[id] ? `<a class="btn ghost" href="#/ueben/${id}">Üben</a>` : ''}
        <details><summary>Für Eltern</summary>${p.s ? `<dl><dt>Lernbereich</dt><dd>${p.lb}</dd><dt>Kerncurriculum Mathematik ${p.l < GRUNDSCHULE ? 'Grundschule' : 'Gymnasium'}</dt><dd>Seite ${p.s}</dd><dt>Kompetenzbereich</dt><dd>${p.k.map(b => BEREICHE[b]).join(', ')}</dd></dl>` : `<p>${p.lb}</p>`}
        ${p.vor.length ? `<div class="vor"><small>Baut auf</small>${p.vor.map(v => `<a href="#/kurs/${v}">${C(v).title}</a>`).join('')}</div>` : ''}</details></div></section>
      <ol class="weg" style="height:${y(n - 1) + 110}px"><svg viewBox="0 0 100 ${y(n - 1) + 110}" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" fill="none" stroke="#1b2559" stroke-width="5" stroke-dasharray="1 13" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>${c.lessons.map((l, i) => { const st = state.stars[`${id}/${i}`] || 0; return `<li style="left:${x(i)}%;top:${y(i)}px"><a href="#/lektion/${id}/${i}" class="${st ? 'done' : ''}${i === nx ? ' next' : ''}"><span class="node">${st ? '✓' : i + 1}</span><span class="ltitle">${l.title}</span>${st ? starRow(st) : ''}</a></li>`; }).join('')}</ol></div>${T.clipliste(id)}`);
  }

  // ---------- Eine Aufgabe pro Bildschirm ----------
  // Vorgeschichte klein, die eigentliche Frage groß, Rundungshinweise klein darunter
  function zerlege(q) {
    const s = q.split(/(?<=[.?!])(?<!\b[zB]\.)\s+(?=[A-ZÄÖÜ„(])/), rand = x => /^(Runde|Antworte|Schreibe|Deine|Rechne mit|Gesucht)/.test(x);
    let k = s.findIndex(x => x.endsWith('?')); if (k < 0) { k = s.length - 1; while (k > 0 && rand(s[k])) k--; }
    return [s.slice(0, k).join(' '), s[k], s.slice(k + 1).join(' ')];
  }
  function bild({ t, i, n, zu, thema, links, rechts }) {
    const [vor, frage, nach] = zerlege(t.q);
    app.innerHTML = `<header class="bar-top"><a class="close" href="${zu}" aria-label="Aufhören. Alles ist gespeichert.">×</a><div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${i}" aria-label="Fortschritt">${Array.from({ length: n }, (_, k) => `<i class="${k < i ? 'on' : k === i ? 'now' : ''}"></i>`).join('')}</div>${H.da ? `<button class="ohr" aria-label="Aufgabe vorlesen" aria-pressed="false">${icon('ton')}</button>` : ''}</header>
      <main class="task">${thema ? `<p class="thema">${thema}</p>` : ''}${vor ? `<p class="vorher">${fmt(vor)}</p>` : ''}<h1 class="q" tabindex="-1">${fmt(frage)}</h1>${nach ? `<p class="nachher">${fmt(nach)}</p>` : ''}<div class="widget"></div></main>
      <div class="dock"><div class="inner"><div class="say" aria-live="polite"></div><div class="acts"><button class="btn ghost" id="hint">${links}</button><button class="btn" id="go">${rechts}</button></div></div></div>`;
    const el = $('.widget'), w = Widgets.make(t, el), ohr = $('.ohr'), goB = $('#go');
    const lies = was => { if (!ohr) return; ohr.setAttribute('aria-pressed', 'true'); if (!H.sprich(was, () => ohr.setAttribute('aria-pressed', 'false'))) ohr.setAttribute('aria-pressed', 'false'); };
    let zuletzt = t.q + (t.type === 'choice' && t.options.every(o => typeof o === 'string') ? ' ' + t.options.map(o => o.replace(/[.?!]$/, '') + '.').join(' ') : '');
    if (ohr) ohr.onclick = () => { if (ohr.getAttribute('aria-pressed') === 'true') { H.still(); ohr.setAttribute('aria-pressed', 'false'); } else lies(zuletzt); };
    el.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('.num')) { e.preventDefault(); goB.click(); } });
    $('.q').focus({ preventScroll: true }); scrollTo(0, 0); if (state.vorlesen) lies(zuletzt);
    return { el, w, goB, hint: $('#hint'), dock: $('.dock'), sage: (mood, html, roh) => { $('.say').innerHTML = `${spitz(mood)}<p>${html}</p>`; zuletzt = roh || html; if (state.vorlesen) lies(zuletzt); } };
  }
  // Tasten 1 bis 9 wählen eine Antwort, sofern gerade kein Eingabefeld aktiv ist
  addEventListener('keydown', e => { if (e.metaKey || e.ctrlKey || e.altKey || e.target.matches?.('input,textarea')) return; const o = app.querySelectorAll('.widget:not([inert]) .option'); if (/^[1-9]$/.test(e.key) && o[e.key - 1]) { e.preventDefault(); o[e.key - 1].click(); } });

  // Bildschirmtastatur: „Tipp“ und „Prüfen“ rücken über die Tasten, sonst lägen sie darunter
  const vv = globalThis.visualViewport, tastatur = () => {
    const h = Math.round(document.documentElement.clientHeight - vv.offsetTop - vv.height), auf = h > 90 && Math.abs(vv.scale - 1) < .02 && !!document.activeElement?.matches('input,textarea');
    document.documentElement.classList.toggle('tastatur', auf); document.documentElement.style.setProperty('--tast', auf ? `${h}px` : '0px');
  };
  if (vv) { vv.addEventListener('resize', tastatur); vv.addEventListener('scroll', tastatur); addEventListener('focusout', () => setTimeout(tastatur, 60)); }

  // Passiert 40 Sekunden lang nichts, wird der Tipp-Knopf gelb. Kein Ton, kein Text.
  let ruhe; const wecker = b => { clearTimeout(ruhe); b.classList.remove('winkt'); ruhe = setTimeout(() => b.classList.add('winkt'), 4e4); };
  const LOB = ['Ja, genau!', 'Richtig!', 'Stimmt!', 'Super!', 'Das passt!'];
  // o: { titel, zu, n, ab, erg, hol(i) → {t, id}, nach(i, erg), fertig(erg) }
  function runde(o) {
    const erg = o.erg || [], nr = o.bild ?? K.ziehe(state.bilder); let i = o.ab || 0; document.body.className = 'vollbild'; document.title = `${o.titel} – Tüftelheft`;
    function show() {
      const { t, id, fid, li } = o.hol(i); let falsch, tries = 0, helped = false, solved = false, busy = false;
      const b = bild({ t, i, n: o.n, zu: o.zu, thema: typeof o.thema === 'function' ? o.thema(i) : o.thema === true ? C(id).title : o.thema, links: 'Tipp', rechts: t.type === 'robot' ? 'Los!' : 'Prüfen' }), { el, w, goB, hint } = b; wecker(hint); RF.an({ b, t, fid, id, li, geloest: () => solved }); for (const ev of ['pointerdown', 'input', 'keydown']) $('.task').addEventListener(ev, () => { if (!solved) wecker(hint); });
      const finish = (kopf, a) => {
        solved = true; busy = false; clearTimeout(ruhe); el.inert = true; hint.hidden = true; b.dock.classList.remove('hilft'); b.dock.classList.add(a === 'gezeigt' ? 'shown' : 'good');
        L.antwort(state, id, a, heute()); if (fid) M.beleg(state, fid, a, t); const plus = MS.antwort(fid || id, a); erg.push({ id, art: a }); o.nach?.(i, erg, nr); save();
        b.sage(a === 'gezeigt' ? 'ok' : 'happy', `${plus}<b>${kopf}</b> ${fmt(t.why)}`, `${kopf} ${t.why}`); $('.progress .now').className = 'on';
        const vor = K.teileBei(i, o.n), jetzt = K.teileBei(i + 1, o.n); $('.say .spitz').outerHTML = `<span class="wird">${K.bild(nr, jetzt, [vor])}</span>`; $('.task').classList.add('geloest');
        if (a === 'gezeigt') ton(392); else { ton(523, 659, 784); spuere('gut'); }
        goB.disabled = false; goB.textContent = 'Weiter'; goB.focus({ preventScroll: true });
      };
      hint.onclick = async () => {
        if (busy) return;
        if (tries >= 2 && t.schritte?.length > 1 && !el.querySelector('.gemeinsam')) { // zusammen statt nur ansehen
          busy = true; hint.hidden = goB.hidden = true; [...el.children].forEach(c => { if (c.matches('.numrow')) c.hidden = true; }); const z = document.createElement('div'); el.append(z); b.sage('think', 'Wir machen es zusammen. Schritt für Schritt.');
          const ok = await T.gemeinsam(t, z, x => b.sage('think', fmt(x), x)); if (!el.isConnected) return; await w.reveal(); goB.hidden = false; return finish(ok ? 'Zusammen geschafft!' : 'So geht es:', ok ? 'spaeter' : 'gezeigt');
        }
        if (tries >= 2) { busy = true; goB.disabled = hint.disabled = true; await w.reveal(); if (el.isConnected) finish('So geht es:', 'gezeigt'); return; }
        helped = true; b.sage('think', fmt(t.hint), t.hint);
      };
      goB.onclick = async () => {
        if (busy) return;
        if (solved) { H.still(); i++; return i < o.n ? show() : o.fertig(erg, nr); }
        busy = true; goB.disabled = true; const r = await w.check(); if (!el.isConnected) return; busy = false; goB.disabled = false;
        if (r.empty) return b.sage('ok', r.empty);
        if (r.ok) return finish(LOB[(i + erg.length) % LOB.length], tries || helped ? 'spaeter' : 'gleich');
        tries++; ton(294); spuere('falsch');
        // Nach dem ersten Fehlversuch sagt Spitz, was wohl passiert ist. Kennt die App den Denkfehler nicht, kommt der Tipp.
        falsch = r.v; const df = M.denkfehler(t, r.v); if (df) M.merkeFehler(state, df[0]); helped = true;
        const satz = df ? df[1] : tries === 1 ? t.hint : r.msg, da = fid && FERTIG[fid].anders;
        b.sage('think', `<b>Noch nicht ganz.</b> ${fmt(satz)}${da ? ' <button class="link" id="anders">Erklär es mir anders</button>' : ''}`, `Noch nicht ganz. ${satz}`);
        if (da) $('#anders').onclick = async () => { H.still(); await T.anders(fid, t, falsch); if (el.isConnected) el.querySelector('.num')?.focus(); };
        if (tries >= 2) hint.textContent = t.schritte?.length > 1 ? 'Zusammen lösen' : 'Lösung zeigen';
      };
    }
    show();
  }

  // ---------- Nach der Runde: weiter oder Pause ----------
  function ende({ nr, sterne, text, vorXp, weiter, zurueck }) {
    const t = state.tage[heute()]; t.r = (t.r || 0) + 1; runden++; state.bilder.push(nr);
    const w1 = state.wunsch, seitWunsch = state.bilder.length - w1.ab, erreicht = w1.text && seitWunsch >= w1.alle; if (erreicht) w1.ab = state.bilder.length;
    const neu = L.abzeichen(state, heute()); save(); document.body.className = 'vollbild';
    const r = L.rang(state.xp), auf = r.l > L.rang(vorXp).l, lang = runden >= 3 || Date.now() - seit > 10 * 6e4;
    const w = `<a class="btn ${lang ? 'ghost' : ''}" href="${weiter[1]}">${weiter[0]}</a>`, p = `<a class="btn ${lang ? '' : 'ghost'}" href="#/pause">Pause</a>`;
    const mis = MS.nachRunde();
    const extra = mis?.tag && !erreicht ? mis.html : erreicht ? `<div class="wunsch da"><b>Geschafft: ${esc(w1.text)}!</b><small>Zeig das deinen Eltern.</small></div>` : neu.length ? `<div class="abz an">${siegel(neu[0][0])}<div><b>Neues Abzeichen: ${neu[0][1]}</b><small>${neu[0][2]}</small></div></div>`
      : mis ? mis.html : w1.text ? `<div class="wunsch"><span class="punktreihe" aria-hidden="true">${Array.from({ length: w1.alle }, (_, i) => `<i class="${i < seitWunsch ? 'on' : ''}"></i>`).join('')}</span><small>Noch ${w1.alle - seitWunsch} bis: ${esc(w1.text)}</small></div>` : auf ? `<p class="stufe"><b>Neuer Stift: ${r.titel}</b></p>` : '';
    app.innerHTML = `<main class="end">${`<span class="fertigbild">${K.bild(nr, 4, [3])}</span>`}<h1 tabindex="-1">${K.name(nr)}!</h1>${sterne ? starRow(sterne) : ''}<p>${lang ? 'Eine Pause tut jetzt gut.' : text}</p>${extra}
      <div class="acts">${lang ? p + w : w + p}</div>${zurueck ? `<a class="leise" href="${zurueck}">Zum Kurs</a>` : ''}</main>`;
    $('h1').focus({ preventScroll: true }); scrollTo(0, 0); ton(523, 659, 784, 1047); spuere('fest'); if (state.effekte) konfetti();
    if (state.vorlesen) H.sprich(`${K.name(nr)}! ${text}`);
  }
  const IDEEN = ['Steh auf und streck dich ganz lang.', 'Trink ein Glas Wasser.', 'Hüpf zehnmal auf der Stelle.', 'Schau aus dem Fenster und such fünf grüne Dinge.', 'Lauf einmal durch die Wohnung.', 'Schüttle Arme und Beine aus.'];
  function pause() {
    runden = 0; seit = Date.now(); state.pausen++; L.abzeichen(state, heute()); save(); document.body.className = 'vollbild'; document.title = 'Pause – Tüftelheft';
    const idee = IDEEN[state.pausen % IDEEN.length];
    app.innerHTML = `<main class="end ruhe">${spitz('ok')}<h1 tabindex="-1">Pause!</h1><p class="idee">${idee}</p><p>Alles ist gespeichert. Komm wieder, wann du magst.</p><div class="acts"><a class="btn" href="#/">Ich bin wieder da</a></div></main>`;
    $('h1').focus({ preventScroll: true }); if (state.vorlesen) H.sprich(`Pause! ${idee}`);
  }

  function lektion(cid, li) {
    const c = C(cid), les = c.lessons[li]; if (!les) return go('#/');
    const vorXp = state.xp, halt = state.pause && state.pause.id === cid && state.pause.li === li ? state.pause : null;
    runde({
      titel: les.title, zu: '#/', n: les.tasks.length, ab: halt?.i, bild: halt?.bild, erg: halt ? halt.erg.map(a => ({ id: cid, art: a })) : [],
      hol: i => { const t = les.tasks[i]; return { t: { ...t, pic: t.pic || PICS[`${cid}/${li + 1}/${i + 1}`] }, id: cid, li }; },
      nach: (i, erg, bild) => { state.pause = i + 1 < les.tasks.length ? { id: cid, li, i: i + 1, bild, erg: erg.map(e => e.art) } : null; }, // Aussteigen geht jederzeit
      fertig: (erg, nr) => {
        const first = erg.filter(e => e.art === 'gleich').length, s = Logic.stars(first, les.tasks.length), id = `${cid}/${li}`;
        L.punkte(state, 5 * s, heute()); state.stars[id] = Math.max(state.stars[id] || 0, s); if (P(cid).l < 3) L.planen(state, cid, erg.filter(e => e.art !== 'gezeigt').length >= 3, heute());
        if (state.kurse[cid]) delete state.kurse[cid].sicher;
        const more = li + 1 < c.lessons.length;
        ende({ nr, sterne: s, text: more ? 'Das Bild ist jetzt in deinem Heft.' : `Der ganze Kurs „${c.title}“ ist fertig!`, vorXp, weiter: ['Weiter', more ? `#/lektion/${cid}/${li + 1}` : '#/'], zurueck: `#/kurs/${cid}` });
      }
    });
  }

  // ---------- Kopfübung und Üben ----------
  function ueben(cid) {
    if (cid && !GEN[cid]) return go('#/');
    const h = heute(), plan = cid ? Array(state.runde).fill(cid) : L.mischung(state, h, state.runde), vorXp = state.xp, da = [], letzte = {};
    runde({
      titel: cid ? `Üben: ${C(cid).title}` : 'Kopfübung', thema: true, zu: cid ? `#/kurs/${cid}` : '#/', n: plan.length,
      hol: i => { const id = plan[i]; if (!da[i]) { da[i] = L.aufgabe(id, L.kurs(state, id).stufe, Math.random, letzte[id]); letzte[id] = da[i].gen; } return { t: da[i], id }; },
      fertig: (erg, nr) => {
        for (const id of new Set(plan)) { const e = erg.filter(x => x.id === id); L.planen(state, id, e.filter(x => x.art !== 'gezeigt').length / e.length >= .5 && e[0].art !== 'gezeigt', h); }
        state.geuebt++; L.punkte(state, 10, h); if (!cid) state.tage[h].kopf = 1;
        ende({ nr, text: 'Das Bild ist jetzt in deinem Heft.', vorXp, weiter: ['Weiter', '#/'], zurueck: cid && `#/kurs/${cid}` });
      }
    });
  }

  // ---------- Fortschritt ----------
  const FARBE = { zahlen: '#2f7de1', messen: '#ffc933', raum: '#f0588c', funktion: '#2fae74', daten: '#8b6fe8', muster: '#ff8a3d' };
  const ZEICHEN = ['1', '★', '✓', '10', '✎', '3', '10', '30', '☕', '+', '5', '100'];
  const siegel = id => { const i = L.ABZ.findIndex(a => a[0] === id), f = ['#ffc933', '#f0588c', '#2f7de1', '#2fae74'][i % 4], z = ZEICHEN[i]; return `<svg class="siegel" viewBox="0 0 80 80" aria-hidden="true"><path d="${Array.from({ length: 24 }, (_, k) => { const r = k % 2 ? 31 : 37, a = k * Math.PI / 12; return `${k ? 'L' : 'M'}${(40 + r * Math.cos(a)).toFixed(1)} ${(40 + r * Math.sin(a)).toFixed(1)}`; }).join('')}Z" fill="${f}" stroke="#1b2559" stroke-width="3" stroke-linejoin="round"/><circle cx="40" cy="40" r="22" fill="#fff" stroke="#1b2559" stroke-width="3"/><text x="40" y="48" fill="#1b2559" style="font-size:${z.length > 2 ? 17 : 23}px">${z}</text></svg>`; };
  function fortschritt() {
    const r = L.rang(state.xp), n = Object.values(state.tage).reduce((a, t) => a + t.n, 0), tage = L.lerntage(state), les = Object.keys(state.stars).length;
    const seite = Math.floor(state.bilder.length / K.anzahl), hier = state.bilder.filter(n => Math.floor(n / K.anzahl) === seite), fertig = state.bilder.filter(n => Math.floor(n / K.anzahl) < seite);
    rahmen('fortschritt', 'Mein Heft', `<h1>Mein Heft</h1>
      <section class="block"><h2>${state.bilder.length} ${state.bilder.length === 1 ? 'Bild' : 'Bilder'}</h2><div class="heft">${[...fertig, ...hier].map(n => K.bild(n)).join('')}${Array.from({ length: K.anzahl - hier.length }, () => '<i>?</i>').join('')}</div></section>
      <section class="block"><h2>${r.titel}</h2>${stift(r.anteil, '#ffc933')}<div class="zahlen"><div><b>${n}</b><small>Aufgaben</small></div><div><b>${les}</b><small>Lektionen</small></div><div><b>${tage}</b><small>${tage === 1 ? 'Lerntag' : 'Lerntage'}</small></div></div></section>
      <section class="block"><h2>Abzeichen</h2><div class="abzs">${[...L.ABZ.filter(a => state.abz[a[0]]), ...L.ABZ.filter(a => !state.abz[a[0]]).slice(0, 1)].map(([id, t, w]) => `<div class="abz ${state.abz[id] ? 'an' : ''}">${siegel(id)}<div><b>${state.abz[id] ? t : `Als Nächstes: ${t}`}</b><small>${w}</small></div></div>`).join('')}</div></section>
      <p><a class="leise" href="#/eltern">Für Eltern</a></p>`);
  }

  const lehrplanstand = () => { const l = Math.min(EXTRAS - 1, state.level), gs = l < GRUNDSCHULE; return `<section class="block"><details><summary>Stand im Lehrplan</summary><h3>Kompetenzbereiche in ${KLASSE(l)}</h3>${Object.keys(BEREICHE).filter(b => L.kurseVon(l).some(id => P(id).k.includes(b))).map(b => `<div class="bereich"><b>${BEREICHE[b]}</b>${stift(L.bereich(state, b, l), FARBE[b])}</div>`).join('')}<p class="note links">${gs ? 'Kernkompetenzen aus dem Kerncurriculum Mathematik für die Grundschule in Niedersachsen, Klasse 1 bis 4.' : 'Lernbereiche aus dem Kerncurriculum Mathematik für das Gymnasium in Niedersachsen, Klasse 5 bis 10.'} „Sicher“ schätzt die App aus den letzten Antworten.</p>${(gs ? [0, 1] : [2, 3, 4]).map(i => `<h3>${KLASSE(i)}</h3><table class="plan">${L.kurseVon(i).map(id => { const k = L.koennen(state, id); return `<tr><td>${P(id).lb}<small>S. ${P(id).s}</small></td><td><a href="#/kurs/${id}">${C(id).title}</a></td><td>${segs(id)}</td><td>${k.n ? `${Math.round(k.m * 100)} % sicher` : ''}</td></tr>`; }).join('')}</table>`).join('')}</details></section>`; };

  // ---------- Profil ----------
  const MAG = { fussball: 'Fußball', tiere: 'Tiere', weltraum: 'Weltraum', gaming: 'Gaming', backen: 'Backen', musik: 'Musik' }, stufe = k => Math.floor((k - 1) / 2);
  function profil(auf) {
    const wahl = (n, l) => `<div class="wahl" role="group" data-n="${n}">${l.map(([w, t]) => `<button aria-pressed="${w === state[n]}" data-w="${w}">${t}</button>`).join('')}</div>`;
    rahmen('profil', 'Profil', `<h1>Profil</h1><section class="block"><h2>Wer lernt gerade?</h2><div class="kinder">${alle.profile.map((p, i) => `<button data-p="${i}" aria-pressed="${i === alle.aktiv}">${kopf(p)}${esc(p.name || 'Ohne Namen')}</button>`).join('')}<button data-p="neu"><span class="wer plus">+</span>Neu</button></div></section>
      <section class="block"><details ${auf ? 'open' : ''}><summary>Einstellungen</summary><div class="form"><label>Name<input id="name" class="text" maxlength="24" autocomplete="off" value="${esc(state.name)}"></label>
      <div><b>Klasse</b><div class="wahl" role="group" data-n="klasse">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(k => `<button aria-pressed="${k === state.klasse}" data-w="${k}">${k}</button>`).join('')}</div></div><div><b>Was magst du?</b><p>Daraus werden Aufgaben. Bis zu zwei.</p><div class="wahl" id="mag">${Object.entries(MAG).map(([k, t]) => `<button aria-pressed="${state.mag.includes(k)}" data-m="${k}">${t}</button>`).join('')}</div><input id="thema" class="text" maxlength="40" autocomplete="off" aria-label="Eigenes Thema" placeholder="Eigenes Thema, z. B. Dinos" value="${esc(state.thema)}"></div>${H.da ? `<div><b>Vorlesen</b>${wahl('vorlesen', [[true, 'Immer'], [false, 'Nur auf Knopfdruck']])}</div>` : ''}<div><b>Kopfübung und Üben</b>${wahl('runde', [[3, '3 Aufgaben'], [6, '6 Aufgaben']])}</div><div><b>Erklärclips</b>${wahl('flott', [[false, 'In Ruhe'], [true, 'Flotter']])}</div><div><b>Töne</b>${wahl('ton', [[true, 'An'], [false, 'Aus']])}</div><div><b>Konfetti</b>${wahl('effekte', [[true, 'An'], [false, 'Aus']])}</div><div><b>Echte Belohnung</b><p>Vereinbart zusammen etwas, das es nach ein paar Bildern gibt. Zum Beispiel: Eis essen.</p><input id="wunsch" class="text" maxlength="40" autocomplete="off" aria-label="Belohnung" value="${esc(state.wunsch.text)}"><div class="wahl" id="alle">${[3, 5, 10].map(n => `<button aria-pressed="${n === state.wunsch.alle}" data-a="${n}">nach ${n} Bildern</button>`).join('')}</div></div><div><b>Deinen Weg finden</b><p>12 Fragen in drei kurzen Runden zeigen, was schon sitzt.</p><a class="btn ghost" href="#/einstufung">Starten</a></div></div></details></section>
      <section class="block"><h2>Für Eltern</h2><p>Klausur-Mission mit Geld, Stärken, Lücken und KI-Hilfe.</p><a class="btn ghost" href="#/eltern">Öffnen</a></section>
      <section class="block"><details><summary>Lernstand übertragen oder löschen</summary><p>${globalThis.Konto?.da ? 'Der Lernstand liegt auf diesem Gerät und in eurem Familienkonto.' : 'Der Lernstand bleibt auf diesem Gerät.'} Zum Übertragen kopierst du ihn hier und fügst ihn auf dem anderen Gerät ein. Er enthält alle Profile.</p><div class="acts links"><button class="btn ghost" id="aus">Kopieren</button><button class="btn ghost" id="ein">Einfügen</button><button class="btn ghost rot" id="weg">Dieses Profil löschen</button></div><p class="note links" id="meld" aria-live="polite"></p></details></section>`);
    $('.kinder').onclick = e => { const b = e.target.closest('button'); if (!b) return; H.still(); runden = 0; if (b.dataset.p === 'neu') { alle.profile.push(L.neu()); alle.aktiv = alle.profile.length - 1; } else alle.aktiv = +b.dataset.p; state = alle.profile[alle.aktiv]; save(); go('#/'); };
    $('#name').onchange = e => { state.name = e.target.value.trim(); save(); profil(true); };
    $('#mag').onclick = e => { const b = e.target.closest('button'); if (!b) return; const k = b.dataset.m; state.mag = state.mag.includes(k) ? state.mag.filter(x => x !== k) : [...state.mag, k].slice(-2); Werk.interessen = state.mag; save(); $('#mag').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', state.mag.includes(x.dataset.m))); };
    $('#thema').onchange = e => { state.thema = e.target.value.trim(); save(); };
    $('#wunsch').onchange = e => { state.wunsch.text = e.target.value.trim(); state.wunsch.ab = state.bilder.length; save(); };
    $('#alle').onclick = e => { const b = e.target.closest('button'); if (!b) return; state.wunsch.alle = +b.dataset.a; save(); $('#alle').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); };
    app.querySelectorAll('.wahl[data-n]').forEach(w => { w.onclick = e => { const b = e.target.closest('button'); if (!b) return; const n = w.dataset.n; state[n] = JSON.parse(b.dataset.w); if (n === 'klasse') state.level = stufe(state.klasse); save(); w.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); if (n === 'ton') ton(523, 659); if (n === 'vorlesen' && state.vorlesen) H.sprich('Ich lese dir ab jetzt alles vor.'); if (n === 'effekte' && state.effekte) konfetti(); }; });
    const geschuetzt = () => alle.pin !== undefined; // Sonst ließe sich Geld über einen veränderten Lernstand hinzufügen
    const meld = t => { $('#meld').textContent = t; }, KOPIERT = 'Kopiert. Öffne das Tüftelheft auf dem anderen Gerät und wähle dort „Einfügen“.';
    $('#aus').onclick = async () => { const j = JSON.stringify(alle); if (huelle('kopieren')) { huelle('kopieren').postMessage(j); return meld(KOPIERT); } try { await navigator.clipboard.writeText(j); meld(KOPIERT); } catch { await dialog(`<h2>Lernstand</h2><p>Markiere den Text und kopiere ihn.</p><textarea readonly>${esc(j)}</textarea>`, [['Fertig', 'ok']]); } };
    $('#ein').onclick = async () => { if (geschuetzt() && !await MS.pin()) return; const [v, t] = await dialog('<h2>Lernstand einfügen</h2><p>Alle Profile auf diesem Gerät werden dabei ersetzt.</p><textarea aria-label="Kopierter Lernstand"></textarea>', [['Ersetzen', 'ok'], ['Abbrechen', '', 'ghost']]); if (v !== 'ok') return; let n; try { n = JSON.parse(t); } catch { n = null; } if (!n || n.v !== 3 || !Array.isArray(n.profile) || !n.profile.length) return meld('Das ist kein Lernstand aus dem Tüftelheft. Kopiere ihn auf dem anderen Gerät noch einmal.'); const pin = alle.pin; alle = L.ladenAlle(n); if (pin !== undefined) alle.pin = pin; state = alle.profile[alle.aktiv]; save(); profil(); };
    $('#weg').onclick = async () => { if (geschuetzt() && !await MS.pin()) return; const [v] = await dialog(`<h2>Profil ${state.name ? `„${esc(state.name)}“ ` : ''}löschen?</h2><p>Sterne und Fortschritt gehen verloren. Das lässt sich nicht rückgängig machen.</p>`, [['Löschen', 'ok', 'rot'], ['Behalten', '', 'ghost']]); if (v === 'ok') { alle.profile.splice(alle.aktiv, 1); if (!alle.profile.length) alle.profile.push(L.neu()); alle.aktiv = 0; state = alle.profile[0]; save(); go('#/'); } };
  }

  // ---------- Erster Start ----------
  function start(schritt = 0, nurKlasse = false) {
    document.body.className = 'vollbild'; document.title = 'Tüftelheft';
    const S = [
      () => `<h1 tabindex="-1">Hallo, ich bin Spitz!</h1><p>Hier probierst du Mathe aus: schieben, drehen, falten.</p><label class="feld">Wie heißt du?<input id="name" class="text" maxlength="24" autocomplete="off" value="${esc(state.name)}"></label><div class="acts"><button class="btn" id="w">Weiter</button></div>`,
      () => `<h1 tabindex="-1">In welche Klasse gehst du?</h1><div class="sechs zehn">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((k, i) => `<button data-w="${k}" class="${['yellow', 'blue', 'pink', 'green'][i % 4]}">${k}</button>`).join('')}</div>`,
      () => `<h1 tabindex="-1">Was magst du am liebsten?</h1><p>Daraus baue ich dir Aufgaben.</p><div class="sechs wort">${Object.entries(MAG).map(([k, t], i) => `<button data-w="${k}" class="${['green', 'yellow', 'blue', 'pink', 'yellow', 'green'][i]}">${t}</button>`).join('')}</div>`,
      () => `<h1 tabindex="-1">Soll ich dir vorlesen?</h1><div class="gross"><button data-w="true" class="green">${icon('ton')}<b>Ja, immer</b></button><button data-w="false" class="yellow">${icon('lernen')}<b>Nur manchmal</b><small>Tippe dann auf den Lautsprecher.</small></button></div>`,
      () => `<h1 tabindex="-1">Wie möchtest du starten?</h1><div class="gross"><button data-w="#/einstufung" class="pink">${icon('kopf')}<b>Zeig, was du kannst</b><small>Kurze Fragen. Sie werden leichter oder schwerer, bis dein Weg passt.</small></button><button data-w="#/" class="blue">${icon('start')}<b>Von vorne</b></button></div>`
    ];
    app.innerHTML = `<main class="end start">${spitz(schritt ? 'ok' : 'happy')}${S[schritt]()}<div class="punktreihe" aria-hidden="true">${S.map((_, i) => `<i class="${i === schritt ? 'on' : ''}"></i>`).join('')}</div></main>`;
    if (schritt) $('h1').focus({ preventScroll: true });
    if (schritt > 1 && state.vorlesen) H.sprich([$('h1').textContent, ...[...app.querySelectorAll('.gross b, .sechs.wort button')].map(b => b.textContent)].join('. '));
    if (schritt === 0) { const w = () => { state.name = $('#name').value.trim(); start(1); }; $('#w').onclick = w; $('#name').onkeydown = e => { if (e.key === 'Enter') w(); }; return; }
    $('.gross,.sechs').onclick = e => {
      const b = e.target.closest('button'); if (!b) return; const v = b.dataset.w;
      if (schritt === 1) { state.klasse = +v; state.level = stufe(+v); if (+v <= 2 && H.da && !state.start) state.vorlesen = true; if (nurKlasse) { save(); return go(state.geprueft ? '#/' : '#/start'); } start(2); }
      else if (schritt === 2) { state.mag = [v]; Werk.interessen = state.mag; save(); start(H.da && state.klasse > 2 ? 3 : 4); }
      else if (schritt === 3) { state.vorlesen = v === 'true'; if (state.vorlesen) H.sprich('Alles klar, ich lese dir vor.'); start(4); }
      else { state.start = true; save(); go(v); }
    };
  }

  const RF = Rueckfrage({ esc, save, state: () => state, T: () => T });
  const T = Training({ app, $, go, esc, rahmen, runde, bild, ende, ton, spuere, save, heute, C, lehrplanstand, dialog, alle: () => alle, state: () => state, mission: () => MS }), MS = MissionSicht({ app, $, go, esc, rahmen, bild, ton, spuere, save, heute, C, dialog, alle: () => alle, state: () => state });
  let zuletztDa = Date.now();
  function route() {
    H.still(); Aufnahme.still(); clearTimeout(ruhe); if (Date.now() - zuletztDa > 5 * 6e4) { runden = 0; seit = Date.now(); } zuletztDa = Date.now(); // lange weg war auch eine Pause
    document.querySelectorAll('.konfetti').forEach(k => k.remove());
    const [, a, b, c] = location.hash.split('/'); if (!['eltern', 'einrichten'].includes(a)) MS.sperre(); if (MS.laeuft()) Mission.nachtragen(state.mission, heute());
    Werk.interessen = state.mag; const kennt = state.start || Object.keys(state.stars).length;
    if (!kennt) return start(); if (!state.klasse) return start(1, true); // ältere Lernstände kennen nur die Doppelklasse
    if (a === 'start') return start(4); if (a === 'training') return T.training(b); if (a === 'clip') return T.clip(b);
    if (a === 'lektion' && C(b)) return lektion(b, +c); if (a === 'kurs' && C(b)) return kursseite(b);
    if (a === 'ueben' && C(b)) return ueben(b);
    ({ kurse,  alle: alleKurse, kopf: T.kopfuebung, fortschritt, profil, einstufung: T.einstieg, eltern: T.eltern, mission: MS.seite, pruefung: MS.pruefung, einrichten: MS.einrichten, pause }[a] || startseite)(); // ohne Argument, damit Profil eingeklappt startet
  }
  // Links auf die gerade offene Adresse lösen kein hashchange aus
  document.addEventListener('click', e => { const l = e.target.closest?.('a[href^="#"]'); if (l && l.getAttribute('href') === location.hash) { e.preventDefault(); route(); } });
  addEventListener('hashchange', route); route();
  // Familienkonto der Web-App: Ein Stand von einem anderen Gerät kommt nur herein, wenn gerade keine Aufgabe und kein Formular offen ist
  globalThis.Konto?.verbinde({ lies: () => alle, ruhig: () => ['', 'kurse', 'alle', 'kurs', 'fortschritt'].includes(location.hash.split('/')[1] || '') && !document.querySelector('dialog[open], .end.start'), setze: neu => { alle = L.ladenAlle(neu); state = alle.profile[alle.aktiv]; save(); route(); } });
})();
