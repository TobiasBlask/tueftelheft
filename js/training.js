// Training je Fertigkeit, Einstieg, Clips und Elternbereich. Bekommt die Bausteine der Oberfläche von app.js.
globalThis.Training = A => {
  const { app, $, go, esc, rahmen, runde, bild, ende, ton, spuere, save, heute, C } = A, M = Modell, H = Vorlesen, K = Kritzel, { spitz, art, icon, konfetti } = Kunst, { fmt } = Widgets;
  const st = () => A.state(), F = id => FERTIG[id], voll = t => { document.body.className = 'vollbild'; document.title = `${t} – Tüftelheft`; };
  const thema = () => { const s = st(); return s.thema || ({ fussball: 'Fußball', tiere: 'Tiere', weltraum: 'Weltraum', gaming: 'Videospiele', backen: 'Backen', musik: 'Musik' })[s.mag[0]] || ''; };
  const klang = k => ({ schnitt: () => ton(660), gut: () => ton(523, 784), nein: () => ton(294) })[k]?.();

  // ---------- Erklärung in Schritten: ein Gedanke, ein Bild, ein Knopf ----------
  function schritte(liste, titel, knopf = 'Verstanden') {
    return new Promise(res => {
      const d = document.createElement('dialog'); d.className = 'schritte'; document.body.append(d); let i = 0;
      const zu = () => { H.still(); d.remove(); res(); };
      const show = () => {
        const [t, p] = liste[i]; d.innerHTML = `<div class="sch-top"><small>${titel}</small><div class="punktreihe" role="img" aria-label="Schritt ${i + 1} von ${liste.length}">${liste.map((_, k) => `<i class="${k <= i ? 'on' : ''}"></i>`).join('')}</div>${H.da ? `<button class="ohr" aria-label="Vorlesen">${icon('ton')}</button>` : ''}</div><div class="sch-bild"><div></div></div><p class="sch-text" tabindex="-1">${fmt(t)}</p><div class="acts">${i ? '<button class="btn ghost" data-z>Zurück</button>' : ''}<button class="btn" data-w>${i + 1 < liste.length ? 'Weiter' : knopf}</button></div>`;
        const b = d.querySelector('.sch-bild'); if (p) Widgets.picture(p, b.firstChild); else b.remove(); const lies = () => H.sprich(t);
        d.querySelector('[data-w]').onclick = () => ++i < liste.length ? show() : zu(); const z = d.querySelector('[data-z]'); if (z) z.onclick = () => { i--; show(); }; const o = d.querySelector('.ohr'); if (o) o.onclick = lies;
        d.querySelector('.sch-text').focus({ preventScroll: true }); if (st().vorlesen) lies();
      };
      d.addEventListener('cancel', e => { e.preventDefault(); zu(); }); d.showModal(); show();
    });
  }

  // ---------- Clip ----------
  let ebenGesehen = null; // Clip aus der Liste lief gerade: Dann beginnt die Übung sofort mit der Aufgabe
  function clip(fid, danach, weiter = 'Jetzt du') {
    const f = F(fid); if (!f?.clip) return go('#/'); voll(f.titel); scrollTo(0, 0);
    Clip.spiele({ el: app, id: fid, flott: st().flott, titel: f.titel, merk: f.merk, szenen: f.clip, stimme: st().ton, weiter, klang, stimmeAn: an => { st().ton = an; save(); }, zu: () => go(danach ? '#/' : `#/kurs/${f.kurs}`), fertig: danach || (() => { ebenGesehen = fid; go(`#/training/${fid}`); }) });
  }

  // ---------- Hilfe nach einem Fehlversuch ----------
  /** Anderer Zugang: KI, wenn vorhanden und geprüft, sonst der zweite Erklärweg der Fertigkeit */
  async function anders(fid, t, v) {
    const f = F(fid), s = st(); let e = null;
    if (s.ki && (await KI.status()).anbieter) {
      const d = document.createElement('dialog'); d.className = 'schritte denkt'; d.innerHTML = `${spitz('think')}<p>Ich überlege mir etwas für dich …</p>`; document.body.append(d); let weg = false; d.addEventListener('cancel', () => { weg = true; }); d.showModal();
      e = await Promise.race([KI.erklaere({ t, antwort: typeof v === 'number' ? Mathe.de(v, 6) : v, titel: f.titel, merk: f.merk, klasse: M.klasse(s), thema: thema() }).catch(() => null), new Promise(r => setTimeout(r, 15e3, null))]); d.remove(); if (weg) return;
    }
    if (e) { const saetze = e.split(/(?<=[.?!])\s+(?=[A-ZÄÖÜ])/), teile = []; saetze.forEach((x, i) => { i % 2 && saetze.length > 3 ? teile[teile.length - 1] += ` ${x}` : teile.push(x); }); await schritte(teile.map(x => [x, null]), 'Spitz erklärt es dir anders. Diese Erklärung hat eine KI geschrieben.', 'Ich versuche es'); }
    else await schritte(f.anders, `${f.titel}: anders erklärt`, 'Ich versuche es');
  }
  /** Gemeinsam lösen: eine kleine Frage nach der anderen. → true, wenn alles allein kam */
  // Krumme Werte in Bruchaufgaben als Bruch annehmen und zeigen: 0,3333 → 1/3
  const alsBruch = x => { for (let n = 1; n <= 2000; n++) { const z = Math.round(Math.abs(x) * n); if (Math.abs(z / n - Math.abs(x)) < 1e-9) return `${x < 0 ? '−' : ''}${n === 1 ? z : `${z}/${n}`}`; } return Mathe.de(x, 6); };
  function gemeinsam(t, ziel, sage) {
    const bruch = a => t.frac && !Number.isInteger(a);
    return new Promise(res => {
      let i = 0, alles = true; ziel.innerHTML = '<ol class="gemeinsam"></ol>'; const ol = ziel.firstChild;
      const next = () => {
        if (i >= t.schritte.length) return res(alles); const [q, a] = t.schritte[i], li = document.createElement('li'); li.innerHTML = `<span>${fmt(q)}</span><span class="numrow">${a < 0 || t.sign ? '<button class="tool" aria-label="Vorzeichen wechseln">±</button>' : ''}<input class="num" ${bruch(a) ? 'placeholder="z. B. 3/4"' : 'inputmode="decimal"'} autocomplete="off" aria-label="${esc(q)}"><button class="btn">OK</button></span>`; ol.append(li);
        const inp = li.querySelector('input'), pm = li.querySelector('.tool'); let v = 0; inp.focus({ preventScroll: true }); li.scrollIntoView({ block: 'center', behavior: 'smooth' }); if (st().vorlesen) H.sprich(q);
        if (pm) pm.onclick = () => { inp.value = /^\s*[-−]/.test(inp.value) ? inp.value.replace(/^\s*[-−]\s*/, '') : `−${inp.value.trim()}`; inp.focus(); };
        const ok = () => { const x = Mathe.parseValue(inp.value); if (x === null) return sage('Schreibe eine Zahl in das Feld.'); const gut = Math.abs(x - a) <= Math.max(1e-6, i === t.schritte.length - 1 && t.tol || Math.abs(a) * 1e-4); if (!gut && !v++) { ton(294); return sage('Fast. Versuch diesen Schritt noch einmal.'); } if (!gut) alles = false; else ton(523, 659); const zeig = i === t.schritte.length - 1 && t.show || (bruch(a) ? alsBruch(a) : Mathe.de(a, 6)); li.querySelector('.numrow').outerHTML = `<b class="${gut ? 'gut' : 'gezeigt'}">${fmt(zeig.includes('/') ? `{${zeig}}` : zeig)}</b>`; sage(gut ? 'Genau.' : `Hier kommt ${zeig} heraus.`); i++; next(); };
        li.querySelector('.btn').onclick = ok; inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); ok(); } };
      };
      next();
    });
  }

  // ---------- Training: kurz erklären, dann drei Aufgaben, die sich anpassen ----------
  function training(fid) {
    const f = F(fid), s = st(), eben = ebenGesehen === fid; ebenGesehen = null; if (!f?.gen) return go('#/'); const halt = s.pause?.fid === fid ? s.pause : null, e = s.f[fid], N = 3;
    let womit = null, ki = null; const los = () => aufgaben(fid, N, halt, () => womit, () => ki);
    if (s.ki && thema()) { const t = M.aufgabe(fid, e?.s || 1); KI.verkleide(t, thema()).then(x => { ki = x; }); } // im Hintergrund, während der Clip läuft
    if (halt || (e?.n && M.p(s, fid) >= .7)) return los();
    if (eben) { womit = 'clip'; return los(); }
    womit = M.einstieg(s);
    if (womit === 'clip') return clip(fid, los);
    voll(f.titel); app.innerHTML = ''; schritte(f.zeig, f.titel, 'Jetzt ich').then(los);
  }
  function aufgaben(fid, N, halt, womit, ki) {
    const f = F(fid), s = st(), vorXp = s.xp, da = [], gesehen = [];
    runde({
      titel: f.titel, thema: f.titel, zu: '#/', n: N, ab: halt?.i, bild: halt?.bild, erg: halt ? halt.erg.map(a => ({ id: f.kurs, art: a })) : [],
      hol: i => { if (!da[i]) { const k = i && ki(); da[i] = k && !da.some(t => t.ki) ? k : M.aufgabe(fid, s.f[fid]?.s || 1, Math.random, gesehen); gesehen.push(M.kennung(da[i])); } return { t: da[i], id: f.kurs, fid }; },
      nach: (i, erg, nr) => { if (i === (halt?.i || 0) && womit()) M.erklaert(s, womit(), erg[i].art === 'gleich'); s.pause = i + 1 < N ? { fid, i: i + 1, bild: nr, erg: erg.map(x => x.art) } : null; },
      fertig: (erg, nr) => {
        const vorher = s.f[fid].due, sitzt = M.status(s, fid) === 'sicher'; M.planen(s, fid, erg.filter(x => x.art === 'gleich').length >= 2, heute()); s.zuletzt = [...s.zuletzt, fid].slice(-4); Lernen.punkte(s, 10, heute());
        ende({ nr, text: sitzt ? `„${f.titel}“ ${vorher === null ? 'kannst du jetzt' : 'sitzt'}.` : 'Das Bild ist jetzt in deinem Heft.', vorXp, weiter: ['Weiter', '#/'] });
      }
    });
  }
  function kopfuebung() {
    const s = st(), h = heute(), plan = M.mischung(s, h, s.runde), vorXp = s.xp, da = []; if (!plan.length) return go('#/');
    runde({
      titel: 'Kopfübung', zu: '#/', n: plan.length, thema: i => F(plan[i]).titel, hol: i => ({ t: da[i] ||= M.aufgabe(plan[i], s.f[plan[i]]?.s || 1), id: F(plan[i]).kurs, fid: plan[i] }),
      fertig: (erg, nr) => { plan.forEach((id, i) => M.planen(s, id, erg[i].art === 'gleich', h)); s.geuebt++; Lernen.punkte(s, 10, h); s.tage[h].kopf = 1; ende({ nr, text: 'Das Bild ist jetzt in deinem Heft.', vorXp, weiter: ['Weiter', '#/'] }); }
    });
  }

  // ---------- Einstieg: 3 × 4 Fragen, jede passt sich an ----------
  function einstieg() {
    const s = st(); if (s.geprueft) { s.geprueft = false; s.diagnose = []; }
    const nr = K.ziehe(s.bilder); let hier = 0; voll('Einstieg');
    const show = () => {
      const d = s.diagnose, f = d.length < M.FRAGEN && M.frage(s, d); if (!f) return fertig(); if (hier === M.BLOCK) return pause();
      const t = M.aufgabe(f.id, f.stufe), b = bild({ t, i: hier, n: M.BLOCK, zu: '#/', thema: F(f.id).titel, links: 'Weiß ich nicht', rechts: 'Weiter' }); let zu = false;
      const next = (ok, v) => { if (zu) return; zu = true; H.still(); const x = !ok && v !== undefined && M.denkfehler(t, v); if (x) M.merkeFehler(s, x[0]); M.nachFrage(s, d, f.id, ok, t); hier++; save(); ton(523); show(); };
      b.hint.onclick = () => next(false); b.goB.onclick = async () => { const r = await b.w.check(); if (r.empty) return b.sage('ok', r.empty); next(!!r.ok, r.v); };
    };
    const pause = () => {
      s.bilder.push(nr); save(); const rest = (M.FRAGEN - s.diagnose.length) / M.BLOCK;
      app.innerHTML = `<main class="end"><span class="fertigbild">${K.bild(nr, 4, [3])}</span><h1 tabindex="-1">${K.name(nr)}!</h1><p>${rest > 1 ? 'Noch zwei kurze Runden.' : 'Noch eine kurze Runde.'} Dann kenne ich deinen Weg.</p><div class="acts"><button class="btn" id="w">Weiter</button><a class="btn ghost" href="#/">Später</a></div></main>`;
      $('#w').onclick = einstieg; $('h1').focus({ preventScroll: true }); scrollTo(0, 0); ton(523, 659, 784); if (s.effekte) konfetti();
    };
    const fertig = () => {
      s.geprueft = true; s.bilder.push(nr); const gut = s.diagnose.filter(x => x[1]).map(x => x[0]), w = M.weg(s, 6).filter(x => x.fid).slice(0, 2); s.diagnose = []; save();
      app.innerHTML = `<main class="end">${spitz('happy')}<h1 tabindex="-1">Dein Weg steht.</h1>${gut.length ? `<p>Das kannst du schon:</p><div class="chips schmal">${gut.slice(0, 4).map(id => `<span class="chip2 green">${art(F(id).kurs)}<span>${F(id).titel}</span></span>`).join('')}</div>` : ''}${w.length ? `<p>Damit geht es los:</p><div class="chips schmal">${w.map(x => `<span class="chip2 yellow">${art(F(x.fid).kurs)}<span>${F(x.fid).titel}</span></span>`).join('')}</div>` : ''}<div class="acts"><a class="btn" href="#/">Los</a></div></main>`;
      $('h1').focus({ preventScroll: true }); scrollTo(0, 0); ton(523, 659, 784, 1047); if (s.effekte) konfetti();
    };
    show();
  }

  // ---------- Kursseite: zu jeder Fertigkeit ein Clip ----------
  const STAND = { sicher: 'sitzt', dran: 'angefangen', wackelt: 'noch einmal üben', neu: '' };
  const clipliste = k => KATALOG[k] ? `<section class="cliplist"><h2>Erklärclips</h2>${KATALOG[k].map(([x]) => { const id = `${k}.${x}`, q = M.status(st(), id); return F(id).clip ? `<a href="#/clip/${id}"><span class="play" aria-hidden="true"></span><b>${F(id).titel}</b><small class="st-${q}">${STAND[q]}</small></a>` : ''; }).join('')}</section>` : '';

  // ---------- Für Eltern ----------
  const HILFE = { rechnen: 'Beim Kopfrechnen Zwischenergebnisse aufschreiben lassen. Das entlastet das Arbeitsgedächtnis.', stelle: 'Zahlen untereinander in Kästchen schreiben, Komma unter Komma.', vorzeichen: 'Vorzeichen farbig markieren, bevor gerechnet wird.', operation: 'Erst in eigenen Worten erzählen lassen, was passiert. Die Zahlen kommen danach.', vorrang: 'Den Teil, der zuerst dran ist, unterstreichen lassen.', begriff: 'Beide Begriffe nebeneinander zeichnen lassen.', schritt: 'Vor dem Weiterblättern noch einmal die Frage laut lesen.', regel: 'Mit ganz kleinen Zahlen ausprobieren, ob die Regel stimmt.', formel: 'Erst die Figur skizzieren und beschriften, dann rechnen.', einheit: 'Die Einheit gleich mit hinschreiben, nicht erst am Schluss.', ablesen: 'Mit dem Finger auf die Stelle im Bild zeigen lassen.' };
  const liste = (ids, leer) => ids.length ? `<ul class="flist">${ids.slice(0, 6).map(id => `<li><b>${F(id).titel}</b><small>${C(F(id).kurs).title}, Klasse ${F(id).klasse}</small></li>`).join('')}</ul>` : `<p class="note links">${leer}</p>`;
  async function eltern() {
    const s = st(), u = M.ueberblick(s), w = s.wege, best = ['clip', 'zeig'].filter(k => w[k].n >= 4).sort((a, b) => w[b].ok / w[b].n - w[a].ok / w[a].n)[0];
    rahmen('profil', 'Für Eltern', `<a class="zurueck" href="#/profil">← Zurück</a><h1>Für Eltern</h1>
      ${A.mission().elternBlock()}<section class="block"><h2>${esc(s.name || 'Dieses Profil')}, Klasse ${u.klasse}</h2><p><b>${u.sicher} von ${u.von}</b> Fertigkeiten dieser Klasse schätzt die App als sicher ein.</p>${s.geprueft ? '' : `<p>Der Einstieg mit 12 Fragen ist noch nicht fertig. Danach ist die Einschätzung viel genauer.</p><a class="btn ghost" href="#/einstufung">Einstieg starten</a>`}
        <div class="zwei"><div><h3>Das sitzt</h3>${liste(u.staerken, 'Noch keine Antworten.')}</div><div><h3>Hier hakt es</h3>${liste(u.luecken, 'Bisher keine Lücke gefunden.')}</div></div>
        ${u.luecken.length ? '<p class="note links">Die App übt Grundlagen von selbst, bevor ein neues Thema sie braucht.</p>' : ''}</section>
      ${u.fehler.length ? `<section class="block"><h2>Typische Stolperstellen</h2><ul class="flist">${u.fehler.slice(0, 3).map(k => `<li><b>Dein Kind ${FEHLER[k]}.</b><small>${HILFE[k]}</small></li>`).join('')}</ul></section>` : ''}
      ${best ? `<section class="block"><h2>Was gerade am besten hilft</h2><p>${best === 'clip' ? 'Nach einem kurzen Clip' : 'Nach einer Erklärung zum Durchtippen'} klappt die erste Aufgabe in ${w[best].ok} von ${w[best].n} Fällen allein. Die App nimmt diesen Weg deshalb öfter.</p></section>` : ''}
      <section class="block" id="kib"><h2>KI-Hilfe</h2><p id="kis">Ich sehe nach …</p><div class="acts links" id="kia"></div><div id="kit" aria-live="polite"></div></section>
      ${globalThis.Konto?.da ? `<section class="block"><h2>Familienkonto</h2><p>${Konto.stand().fertig ? 'Alles ist abgeglichen. Auf jedem angemeldeten Gerät geht es mit demselben Stand weiter.' : 'Ein Teil des Lernstands liegt bisher nur auf diesem Gerät. Sobald es Internet hat, gleicht es sich von selbst ab.'}</p><div class="acts links"><a class="btn ghost" href="konto">Konto verwalten</a></div></section>` : ''}
      ${globalThis.Webapp?.da ? '<section class="block" id="wab"><h2>Dieses Gerät</h2><p id="was">Ich sehe nach …</p><div class="acts links" id="waa"></div><p class="note links" id="wam" aria-live="polite"></p></section>' : ''}
      <section class="block"><details><summary>Alle Fertigkeiten</summary><p class="legende"><i class="f-sicher"></i>sitzt <i class="f-dran"></i>angefangen <i class="f-wackelt"></i>wackelt <i class="f-neu"></i>noch offen</p>${(u.klasse <= 4 ? [1, 2, 3, 4] : [3, 4, 5, 6, 7, 8, 9, 10]).map(k => `<h3>Klasse ${k}</h3><table class="plan">${M.kurse(k).map(c => `<tr><td><a href="#/kurs/${c}">${C(c).title}</a><small>Lehrplan S. ${LEHRPLAN[c].s}</small></td><td class="punkte">${KATALOG[c].map(([x, t]) => `<i class="f-${M.status(s, `${c}.${x}`)}" title="${t}"></i>`).join('')}</td></tr>`).join('')}</table>`).join('')}<p class="note links">Der Lehrplan gibt nur Doppeljahrgänge vor. In welcher Klasse ein Thema dran ist, legt jede Schule selbst fest.</p></details></section>
      ${A.lehrplanstand()}`);
    const kiZeigen = async frisch => {
      const x = await KI.status(frisch), box = $('#kia'); if (!box) return; const da = !!x.anbieter, app = !!globalThis.webkit?.messageHandlers?.ki;
      $('#kis').innerHTML = da ? `${x.anbieter === 'apple' ? 'Es hilft die KI von Apple. Sie läuft auf diesem Gerät, nichts verlässt es.' : x.anbieter === 'server' ? 'Es hilft Claude von Anthropic, vermittelt über OpenRouter. Aufgabe, Antwort, Hausaufgabenfotos und die Fragen, die dein Kind zu einer Aufgabe tippt, gehen dafür über euer Familienkonto ins Internet, der Name nicht.' : 'Es hilft Claude von Anthropic. Aufgabe, Antwort und die Fragen, die dein Kind zu einer Aufgabe tippt, gehen dafür ins Internet, der Name nicht.'} Die App rechnet jede Erklärung nach und verwirft, was nicht stimmt.` : esc(x.grund || 'Gerade ist keine KI verfügbar. Alle Erklärungen, Clips und der Lernweg funktionieren auch ohne.');
      box.innerHTML = `${app ? '<button class="btn ghost" data-k="ein">KI einstellen</button>' : ''}${da ? `<button class="btn ghost" data-k="an" aria-pressed="${s.ki}">${s.ki ? 'Für dieses Kind ausschalten' : 'Für dieses Kind einschalten'}</button><button class="btn ghost" data-k="bericht">Lernstand erklären lassen</button>` : ''}${x.foto ? '<label class="btn ghost">Hausaufgabe fotografieren<input type="file" accept="image/*" hidden></label>' : ''}`;
      const f = box.querySelector('input'); if (f) f.onchange = () => f.files[0] && foto(f.files[0], $('#kit'));
    };
    $('#kia').onclick = async e => {
      const k = e.target.closest('[data-k]')?.dataset.k; if (k === 'ein') { await KI.einstellen(); kiZeigen(true); } if (k === 'an') { s.ki = !s.ki; save(); kiZeigen(); }
      if (k === 'bericht') { const t = $('#kit'); t.innerHTML = '<p>Einen Moment …</p>'; const n = ids => ids.slice(0, 8).map(id => `${F(id).titel} (Klasse ${F(id).klasse})`).join('; ') || '-'; const r = await KI.bericht(`Klasse: ${u.klasse}\nSicher: ${u.sicher} von ${u.von} Fertigkeiten dieser Klasse\nSitzt: ${n(u.staerken)}\nLücken: ${n(u.luecken)}\nHäufige Denkfehler: ${u.fehler.map(k => FEHLER[k]).join('; ') || '-'}\nNächste Schritte der App: ${n(M.weg(s, 6).map(x => x.fid).filter(Boolean))}`); if (t.isConnected) t.innerHTML = r ? `<p>${esc(r.lage)}</p><p><b>Für zu Hause:</b> ${esc(r.tipp)}</p><p class="note links">Von einer KI geschrieben. Sie kennt nur die Daten auf dieser Seite, nicht den Namen.</p>` : '<p>Das hat gerade nicht geklappt. Die Übersicht oben stimmt trotzdem.</p>'; }
    };
    // Nur in der Web-App: auf den Home-Bildschirm legen, Clips für unterwegs laden
    const W = globalThis.Webapp, geraet = async () => {
      if (!W?.da || !$('#wab')) return; const von = W.anzahl(), n = await W.geladen(); if (!$('#wab')) return;
      const auf = W.alsApp() || W.kannInstallieren() ? '' : W.ios() ? `<b>Als App auf den Home-Bildschirm:</b> Tippe auf „Teilen“ und dann auf „Zum Home-Bildschirm“. Mach das am besten zuerst, denn ${globalThis.Konto?.da ? 'die App auf dem Home-Bildschirm braucht eine eigene Anmeldung' : 'der Lernstand aus dem Browser zieht nicht mit um'}.<br><br>` : '<b>Als App:</b> Im Menü des Browsers steht „Installieren“ oder „Zum Startbildschirm hinzufügen“.<br><br>';
      $('#was').innerHTML = `${auf}Ohne Internet läuft die App selbst immer, dazu jeder Clip, der schon einmal lief. <b>${n} von ${von}</b> Clips liegen auf diesem Gerät.`;
      $('#waa').innerHTML = `${!W.alsApp() && W.kannInstallieren() ? '<button class="btn ghost" data-w="app">Als App installieren</button>' : ''}${n < von ? `<button class="btn ghost" data-w="alle">Alle Clips laden (${W.mb} MB)</button>` : ''}`;
    };
    if ($('#waa')) $('#waa').onclick = async e => {
      const b = e.target.closest('[data-w]'), m = $('#wam'); if (!b) return; if (b.dataset.w === 'app') { await W.installiere(); return geraet(); }
      b.disabled = true; const n = await W.ladeAlles((x, von) => { if (m.isConnected) m.textContent = `${x} von ${von} geladen …`; }); if (!m.isConnected) return;
      m.textContent = n >= W.anzahl() ? 'Fertig. Alle Clips laufen jetzt auch ohne Internet.' : 'Nicht alle Clips sind angekommen. Prüfe das Internet und den freien Speicher und versuch es dann noch einmal.'; geraet();
    };
    A.mission().elternAn(eltern); kiZeigen(); geraet();
  }
  async function foto(datei, ziel) {
    ziel.innerHTML = '<p>Ich sehe mir das Foto an …</p>';
    try {
      const b = await createImageBitmap(datei), k = Math.min(1, 1500 / Math.max(b.width, b.height)), c = document.createElement('canvas'); c.width = Math.round(b.width * k); c.height = Math.round(b.height * k); c.getContext('2d').drawImage(b, 0, 0, c.width, c.height);
      const r = await KI.foto(c.toDataURL('image/jpeg', .85).split(',')[1], M.klasse(st())); if (!ziel.isConnected) return;
      ziel.innerHTML = r?.ids.length ? `<p>Dafür braucht man:</p><div class="chips schmal">${r.ids.map(id => `<a class="chip2 yellow" href="#/training/${id}">${art(F(id).kurs)}<span>${F(id).titel}</span></a>`).join('')}</div>` : `<p>${r && !r.lesbar ? 'Auf dem Foto erkenne ich keine Matheaufgabe. Am besten von oben und bei gutem Licht fotografieren.' : 'Das hat gerade nicht geklappt. Bitte versuche es später noch einmal.'}</p>`;
    } catch { ziel.innerHTML = '<p>Dieses Bild lässt sich nicht öffnen.</p>'; }
  }
  return { training, clip: id => clip(id), kopfuebung, einstieg, clipliste, eltern, anders, gemeinsam, thema, schritte };
};
