// Rückfragen: Nach jedem Tipp und jeder Erklärung kann das Kind nachfragen.
// Ohne KI führen feste Knöpfe zu den Erklärwegen der App. Mit KI beantwortet Spitz eine eigene Frage zu genau dieser Aufgabe.
// Die App rechnet jede KI-Antwort nach (KI.rueckfrage) und zeigt nichts, was dabei durchfällt.
globalThis.Rueckfrage = A => {
  const H = Vorlesen, { spitz, icon } = Kunst, { fmt } = Widgets, MAX = 3, st = () => A.state(), esc = A.esc;
  const nurText = h => String(h).replace(/<button[^>]*>.*?<\/button>/g, '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  /** Die Erklärtexte der Fertigkeit als Grundlage für die KI */
  const wissen = f => f ? [f.zeig, f.anders].filter(Boolean).map(l => l.map(x => x[0]).join(' ')).join('\n') : '';
  const kiDa = async () => !!st().ki && !!(await KI.status()).anbieter;

  // Aufgaben aus Kurs-Lektionen gehören zu keiner einzelnen Fertigkeit. Die App sucht die Fertigkeiten derselben Lektion
  // und nimmt die, deren Titel und Merksatz am besten zur Aufgabe passen. Passt keine eindeutig, wählt das Kind.
  const stamm = t => new Set((String(t).toLowerCase().match(/[a-zäöüß]{5,}/g) || []).map(w => w.slice(0, 6)));
  function passend(t, id, li) {
    const alle = FERTIGE.filter(x => FERTIG[x].kurs === id && (FERTIG[x].anders || FERTIG[x].zeig || FERTIG[x].clip)), hier = alle.filter(x => FERTIG[x].li === li), l = hier.length ? hier : alle; if (l.length < 2) return l;
    const w = stamm(`${t.q} ${t.why} ${t.hint}`), p = l.map(x => { let n = 0; for (const s of stamm(`${FERTIG[x].titel} ${FERTIG[x].merk || ''}`)) if (w.has(s)) n++; return [n, x]; }).sort((a, b) => b[0] - a[0]);
    return p[0][0] > p[1][0] ? [p[0][1]] : p.filter(x => x[0] === p[0][0] || p[0][0] === 0).map(x => x[1]).slice(0, 4);
  }

  // Clip in einem eigenen Fenster über der Aufgabe. Danach steht das Kind wieder genau dort, wo es war.
  function clip(fid, f, zu) {
    const d = document.createElement('dialog'); d.className = 'rf-clip'; d.innerHTML = '<div></div>'; document.body.append(d);
    const ende = () => { H.still(); globalThis.Aufnahme?.still(); d.remove(); zu(); };
    d.addEventListener('cancel', e => { e.preventDefault(); ende(); }); d.showModal();
    Clip.spiele({ el: d.firstChild, id: fid, flott: st().flott, titel: f.titel, merk: f.merk, szenen: f.clip, stimme: st().ton, weiter: 'Zurück zur Aufgabe', klang: () => { }, stimmeAn: an => { st().ton = an; A.save(); }, zu: ende, fertig: ende });
  }

  /** o: { t, fids, titel, geloest(), gesagt(), verlauf, zaehler: { n }, zurueck() }. fids: die Fertigkeiten, deren Erklärwege zur Aufgabe passen */
  function oeffne(o) {
    const d = document.createElement('dialog'); d.className = 'schritte rf'; document.body.append(d); let offen = true, lauf = 0, fid = o.fids.length === 1 ? o.fids[0] : null, f = fid && FERTIG[fid];
    const zu = () => { if (!offen) return; offen = false; lauf++; H.still(); d.remove(); o.zurueck?.(); };
    addEventListener('hashchange', () => { if (d.isConnected) { offen = false; lauf++; H.still(); d.remove(); } }, { once: true }); // Seite gewechselt: Das Fenster bleibt nicht über der neuen Seite stehen
    d.addEventListener('cancel', e => { e.preventDefault(); zu(); });
    const wegeVon = f => [f?.anders && ['anders', 'Erklär es mir anders'], f?.zeig && ['zeig', 'Zeig mir ein Beispiel'], f?.clip && globalThis.Clip && ['clip', 'Clip ansehen']].filter(Boolean); let wege = wegeVon(f);
    const kopf = (t, ohr) => `<div class="sch-top"><small>${t}</small>${ohr && H.da ? `<button class="ohr" data-a="ohr" aria-label="Vorlesen">${icon('ton')}</button>` : ''}<button class="rf-x" data-a="zu" aria-label="Schließen">×</button></div>`;
    const fokus = q => d.querySelector(q)?.focus({ preventScroll: true });

    async function start(hinweis) {
      const ki = await kiDa(), frei = MAX - o.zaehler.n; if (!offen) return;
      const eigen = ki && frei > 0 ? `<form class="rf-frage"><label for="rfq">${wege.length ? 'Oder schreib deine eigene Frage:' : 'Schreib deine Frage:'}</label><textarea id="rfq" maxlength="200" rows="2" placeholder="Zum Beispiel: Warum mal und nicht plus?"></textarea><button class="btn">Spitz fragen</button></form><p class="rf-klein">Spitz antwortet mit einer KI. Die App rechnet die Antwort nach.</p>`
        : ki ? `<p class="rf-klein">Zu dieser Aufgabe hast du schon ${MAX} eigene Fragen gestellt. Bei der nächsten Aufgabe geht es wieder.</p>`
          : `<p class="rf-klein">Eigene Fragen kann Spitz beantworten, wenn deine Eltern die KI-Hilfe einschalten${globalThis.webkit?.messageHandlers?.ki || globalThis.Konto?.da ? '' : '. Das geht in der App für Mac, iPhone und iPad'}.</p>`;
      d.innerHTML = `${kopf('Deine Frage zu dieser Aufgabe')}${hinweis ? `<p class="rf-hinweis" role="status">${hinweis}</p>` : ''}<h2 class="rf-titel" tabindex="-1">${!f && o.fids.length > 1 ? 'Worum geht es dir?' : 'Was möchtest du wissen?'}</h2>${wege.length ? `<div class="rf-wege">${wege.map(([k, n]) => `<button class="btn ghost" data-a="${k}">${n}</button>`).join('')}</div>` : !f && o.fids.length > 1 ? `<div class="rf-wege">${o.fids.map(x => `<button class="btn ghost" data-f="${x}">${esc(FERTIG[x].titel)}</button>`).join('')}</div>` : ''}${eigen}<div class="acts"><button class="btn ghost" data-a="zu">Zurück zur Aufgabe</button></div>`;
      const form = d.querySelector('form'); if (form) { form.onsubmit = e => { e.preventDefault(); frage(form.querySelector('textarea').value); }; form.querySelector('textarea').onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); form.requestSubmit(); } }; }
      fokus('.rf-titel');
    }
    async function frage(roh) {
      const q = String(roh).replace(/\s+/g, ' ').trim(); if (q.length < 3) return fokus('textarea'); const meins = ++lauf; o.zaehler.n++;
      d.innerHTML = `${kopf('Deine Frage zu dieser Aufgabe')}<div class="rf-denkt">${spitz('think')}<p role="status">Ich überlege …</p></div><div class="acts"><button class="btn ghost" data-a="start">Abbrechen</button></div>`;
      const r = await Promise.race([KI.rueckfrage({ t: o.t, frage: q, verlauf: o.verlauf, titel: f?.titel || o.titel, merk: f?.merk, klasse: Modell.klasse(st()), geloest: o.geloest(), gesagt: o.gesagt(), wissen: wissen(f) || o.fids.slice(0, 2).map(x => wissen(FERTIG[x])).join('\n') }).catch(() => null), new Promise(x => setTimeout(x, 45e3, null))]); // Ein Fehler darf das Kind nie bei „Ich überlege“ hängen lassen
      if (!offen || meins !== lauf) return;
      if (!r?.text) return start(r?.fremd ? 'Das gehört nicht zu dieser Aufgabe. Frag mich etwas zu dieser Aufgabe.' : `Darauf habe ich gerade keine sichere Antwort.${wege.length ? ' Probier einen der Wege hier.' : ''} Oder frag deine Eltern oder deine Lehrerin.`);
      o.verlauf.push([q, r.text]);
      d.innerHTML = `${kopf('Spitz antwortet. Diese Antwort hat eine KI geschrieben. Sie kann sich irren.', true)}<p class="rf-du">Du fragst: „${esc(q)}“</p><p class="sch-text" tabindex="-1">${fmt(esc(r.text))}</p><div class="acts">${o.zaehler.n < MAX ? '<button class="btn ghost" data-a="start">Noch eine Frage</button>' : ''}<button class="btn" data-a="zu">Alles klar</button></div>`;
      d.dataset.text = r.text; fokus('.sch-text'); if (st().vorlesen) H.sprich(r.text);
    }
    d.onclick = async e => {
      const wahl = e.target.closest('[data-f]')?.dataset.f; if (wahl) { fid = wahl; f = FERTIG[fid]; wege = wegeVon(f); return start(); }
      const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return;
      if (a === 'zu') return zu(); if (a === 'start') { lauf++; H.still(); return start(); } if (a === 'ohr') return H.sprich(d.dataset.text || '');
      // Ein fester Weg: Das Fenster geht zu, die Erklärung läuft, danach ist die Aufgabe wieder da
      offen = false; lauf++; H.still(); d.remove();
      if (a === 'clip') return clip(fid, f, () => o.zurueck?.());
      await A.T().schritte(a === 'zeig' ? f.zeig : f.anders, `${f.titel}: ${a === 'zeig' ? 'ein Beispiel' : 'anders erklärt'}`, o.geloest() ? 'Verstanden' : 'Ich versuche es'); o.zurueck?.();
    };
    d.showModal(); start();
  }

  /** Hängt die Rückfrage an eine Aufgabe. b kommt aus bild(), fid ist die Fertigkeit, sonst id und li für Kurs und Lektion. geloest() sagt, ob die Lösung schon dasteht. */
  function an({ b, t, fid, id, li, geloest }) {
    const fids = fid ? (FERTIG[fid]?.anders || FERTIG[fid]?.zeig || FERTIG[fid]?.clip ? [fid] : []) : passend(t, id, li), sage = b.sage, verlauf = [], zaehler = { n: 0 }; let gesagt = '', knopf = null;
    const etwasDa = async () => fids.length > 0 || await kiDa();
    const auf = () => { H.still(); oeffne({ t, fids, titel: globalThis.COURSES?.find(c => c.id === id)?.title, geloest, gesagt: () => gesagt, verlauf, zaehler, zurueck: () => { if (!b.el.isConnected) return; (geloest() ? b.goB : b.el.querySelector('.num') || b.goB)?.focus({ preventScroll: true }); } }); };
    b.sage = (mood, html, roh) => {
      sage(mood, html, roh || html); gesagt = nurText(roh || html);
      if (geloest()) { // Lösung steht da: ein eigener Knopf neben „Weiter“
        if (knopf) return; knopf = document.createElement('button'); knopf.className = 'btn ghost'; knopf.id = 'frage'; knopf.textContent = 'Frage dazu?'; knopf.hidden = true; knopf.onclick = auf; b.goB.before(knopf);
        etwasDa().then(ja => { knopf.hidden = !ja; });
      } else if (mood === 'think' && !b.hint.hidden) { // Tipp oder Rückmeldung: ein Link in der Sprechblase
        const p = b.dock.querySelector('.say p'); etwasDa().then(ja => { if (!ja || !p?.isConnected || p.querySelector('[data-rf]')) return; p.insertAdjacentHTML('beforeend', ' <button class="link" data-rf>Frage dazu?</button>'); p.querySelector('[data-rf]').onclick = auf; });
      }
    };
    return { auf };
  }
  return { an, oeffne, passend };
};
