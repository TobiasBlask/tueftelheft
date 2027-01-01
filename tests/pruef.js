// Im Browser auf der Galerie-Seite ausführen: prüft alle Aufgaben und Übungen auf abgeschnittene
// Beschriftungen, zu breite Inhalte und Bausteine, die ihre eigene Lösung nicht annehmen.
async function pruefeAlles(breiten = [340, 640]) {
  const out = {}, merke = (id, t) => (out[id] ??= new Set()).add(t), d = document.createElement('div'); document.body.append(d);
  const sicht = id => {
    d.querySelectorAll('svg').forEach(s => { if (!s.viewBox.baseVal?.width || getComputedStyle(s).overflow === 'visible') return; const r = s.getBoundingClientRect(); s.querySelectorAll('text').forEach(t => { const b = t.getBoundingClientRect(), o = Math.max(r.left - b.left, b.right - r.right, r.top - b.top - 4, b.bottom - r.bottom - 5); if (o > 2) merke(id, `${t.textContent} ragt ${o.toFixed(0)} px heraus`); }); });
    if (d.scrollWidth > d.clientWidth + 1) merke(id, `zu breit: ${d.scrollWidth}`);
    d.querySelectorAll('.tabw').forEach(t => { if (t.scrollWidth > t.clientWidth + 1) merke(id, `Tabelle ${t.scrollWidth}/${t.clientWidth}`); });
  };
  for (const b of breiten) {
    d.style.width = b + 'px';
    for (const c of COURSES) for (const [li, l] of c.lessons.entries()) for (const [ti, t] of l.tasks.entries()) {
      const id = `${c.id}/${li + 1}/${ti + 1}`; d.innerHTML = '';
      try { const w = Widgets.make({ ...t, pic: t.pic || PICS[id] }, d); sicht(`${b} ${id}`); if (t.type === 'robot') continue; const vor = await w.check(); if (vor.ok) merke(id, 'ist ohne Antwort schon gelöst'); await w.reveal(); if (!(await w.check()).ok) merke(id, 'nimmt eigene Lösung nicht an'); sicht(`${b} ${id}`); } catch (e) { merke(id, e.message); }
    }
    for (const k in GEN) for (const [i, f] of GEN[k].entries()) for (let n = 0; n < 12; n++) {
      const id = `Übung ${k} ${i}`; d.innerHTML = '';
      try { const w = Widgets.make(f(1 + n % 3, Math.random), d); sicht(`${b} ${id}`); await w.reveal(); if (!(await w.check()).ok) merke(id, 'nimmt eigene Lösung nicht an'); } catch (e) { merke(id, e.message); }
    }
  }
  d.remove(); return Object.fromEntries(Object.entries(out).map(([k, v]) => [k, [...v].slice(0, 3)]));
}
// Fertigkeiten: Clips im Rahmen eines kleinen iPhones (375 × 667), Erklärschritte und Aufgaben mit 335 px Breite
async function pruefeFertig(kurse, proben = 9) {
  const out = {}, merke = (id, t) => (out[id] ??= new Set()).add(t), d = document.createElement('div'), k = document.createElement('div'); document.body.append(d, k); d.style.width = '335px';
  k.className = 'clip'; k.style.cssText = 'position:absolute;inset:auto;left:0;top:0;width:375px;height:667px;border:0;border-radius:0'; const st = document.createElement('style'); st.textContent = '.clip *{animation:none!important}'; document.head.append(st);
  const sicht = (id, el, breite) => {
    el.querySelectorAll('svg').forEach(s => { if (!s.viewBox.baseVal?.width || getComputedStyle(s).overflow === 'visible') return; const r = s.getBoundingClientRect(); if (r.width < 20) merke(id, `Bild nur ${r.width.toFixed(0)} px breit`); s.querySelectorAll('text').forEach(t => { const b = t.getBoundingClientRect(), o = Math.max(r.left - b.left, b.right - r.right, r.top - b.top - 4, b.bottom - r.bottom - 5); if (o > 2) merke(id, `„${t.textContent}“ ragt ${o.toFixed(0)} px heraus`); if (b.height && b.height < 9) merke(id, `„${t.textContent}“ ist winzig (${b.height.toFixed(0)} px)`); }); });
    if (el.scrollWidth > breite + 1) merke(id, `zu breit: ${el.scrollWidth} statt ${breite}`);
    el.querySelectorAll('.tabw').forEach(t => { if (t.scrollWidth > t.clientWidth + 1) merke(id, `Tabelle ${t.scrollWidth}/${t.clientWidth}`); });
    const nan = [...el.querySelectorAll('svg *')].find(x => [...x.attributes].some(y => /NaN|undefined|Infinity/.test(y.value))); if (nan) merke(id, `Zeichnung mit NaN: ${nan.outerHTML.slice(0, 90)}`);
    if (/\[[^\]]*\]/.test(el.textContent)) merke(id, `Klammern sichtbar: ${el.textContent.match(/.{0,12}\[[^\]]*\]/)[0]}`);
    if (/undefined|NaN|\[object/.test(el.textContent)) merke(id, `Text: ${el.textContent.slice(0, 80)}`);
  };
  for (const id of FERTIGE) {
    const f = FERTIG[id]; if (!f.gen || (kurse && !kurse.includes(f.kurs))) continue;
    f.clip.forEach(([t, p, x], i) => { const n = `${id} Clip ${i + 1}`; try {
      k.innerHTML = `<div class="cl-top"><div class="cl-seg"><i></i></div><div class="cl-leiste"><span class="cl-kn">×</span><span>${f.titel}</span><span class="cl-kn"></span></div></div><div class="cl-buehne"><div class="cl-bild"><div></div></div><p class="cl-text${i ? '' : ' erst'}">${Clip.worte(t)}</p>${x?.frage ? `<div class="cl-frage">${x.frage.map(q => `<button>${Widgets.fmt(q)}</button>`).join('')}</div>` : ''}</div>`;
      Widgets.picture(p, k.querySelector('.cl-bild div')); if (p.k === 'dial' && p.bis !== undefined) { const r = k.querySelector('input[type=range]'); if (p.bis < +r.min || p.bis > +r.max || p.at < +r.min || p.at > +r.max) merke(n, `Regler ${p.at}–${p.bis} außerhalb ${r.min}–${r.max}`); r.value = p.bis; r.dispatchEvent(new Event('input')); }
      const b = k.querySelector('.cl-buehne'), h = [...b.children].reduce((a, c) => a + c.getBoundingClientRect().height, 0) + 16 * (b.children.length - 1) + 46; if (h > b.clientHeight + 1) merke(n, `zu hoch: ${h.toFixed(0)} statt ${b.clientHeight}`); sicht(n, k.querySelector('.cl-bild'), 335);
    } catch (e) { merke(n, e.message); } });
    for (const w of ['zeig', 'anders']) f[w].forEach(([, p], i) => { if (!p) return; const n = `${id} ${w} ${i + 1}`; d.innerHTML = '<div class="sch-bild"><div></div></div>'; d.style.width = '300px'; try { Widgets.picture(p, d.firstChild.firstChild); sicht(n, d, 300); } catch (e) { merke(n, e.message); } });
    d.style.width = '335px';
    for (const [gi, g] of f.gen.entries()) for (let s = 0; s < proben; s++) { const n = `${id} Aufgabe ${gi}`; d.innerHTML = ''; try { const t = g(1 + s % 3), w = Widgets.make(t, d); sicht(n, d, 335); const v = await w.check(); if (v.ok) merke(n, 'ist ohne Antwort schon gelöst'); await w.reveal(); if (!(await w.check()).ok) merke(n, `nimmt eigene Lösung nicht an: ${t.q}`); sicht(n, d, 335); } catch (e) { merke(n, e.message); } }
  }
  d.remove(); k.remove(); st.remove(); return Object.fromEntries(Object.entries(out).map(([a, v]) => [a, [...v].slice(0, 3)]));
}

/** Passt jede Clip-Szene in den echten Rahmen? hoehe = Platz unter der Kopfzeile, beim kleinsten iPhone (375 × 667) rund 575 */
async function pruefeClips(kurse, hoehe = 575, breite = 375) {
  const aus = {}, d = document.createElement('div'); d.className = 'cl-buehne'; d.style.cssText = `position:fixed;left:0;top:0;flex:none;width:${breite}px;height:${hoehe}px;overflow:visible`; document.body.append(d);
  const still = document.createElement('style'); still.textContent = '.cl-buehne *{animation:none!important}'; document.head.append(still);
  for (const id of FERTIGE.filter(id => FERTIG[id].clip && (!kurse || kurse.includes(FERTIG[id].kurs)))) FERTIG[id].clip.forEach(([t, p, x], i) => {
    d.innerHTML = `<div class="cl-bild"><div></div></div><p class="cl-text${i ? '' : ' erst'}">${Clip.worte(t)}</p>${x?.frage ? `<div class="cl-frage">${x.frage.map(q => `<button>${Widgets.fmt(q)}</button>`).join('')}</div>` : ''}`;
    if (p) Widgets.picture(p, d.querySelector('.cl-bild div'));
    const r = [...d.children].map(e => e.getBoundingClientRect()), oben = Math.round(-Math.min(...r.map(e => e.top))), unten = Math.round(Math.max(...r.map(e => e.bottom)) - hoehe), seit = Math.round(Math.max(...[...d.querySelectorAll('.cl-text>span,.cl-frage button,.cl-bild div>*')].map(e => e.getBoundingClientRect().right)) - breite);
    if (oben > 0 || unten > 0 || seit > 0) aus[`${id} Szene ${i + 1}`] = { oben, unten, seit };
  });
  d.remove(); still.remove(); return aus;
}
