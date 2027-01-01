// Erklärclips im Hochkantformat: ein Gedanke je Szene, Stimme, Untertitel, eine Mitmach-Frage. Alles entsteht live aus den Bildern der App.
// Bewusst anders als bei Kurzvideo-Apps: Nach dem Clip kommt die passende Aufgabe, kein nächster Clip.
(() => {
  const { fmt, picture } = Widgets, H = Vorlesen, EIN = ['pop', 'links', 'zoom', 'hoch', 'rechts'], BG = ['#fff0c2', '#d5e7ff', '#ffdce8', '#d2f3e2'];
  const ruhig = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
  // Wörter einzeln einblenden. Brüche, Wurzeln und Hochzahlen bleiben dabei ganz.
  const worte = t => t.replace(/\(([^()|]+) \| ([^()|]+)\)/g, '($1\u00a0|\u00a0$2)').replace(/√\((?:[^()]|\([^()]*\))*\)/g, w => w.replace(/ /g, '\u2004')).replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u202f').replace(/(\d) (?=(?:%|€|°C|ct|km\/h|[cdmk]?m[²³]?|k?g|m?l|min|s|h)(?![\p{L}\d]))/gu, '$1\u00a0').split(/ (?![^{]*\})/).map((w, i) => `<span style="--i:${i}">${fmt(w.replace(/\u2004/g, ' '))}</span>`).join(' ');
  const SYM = { ton: '<path d="M4 12v8h6l8 7V5l-8 7z"/><path d="M22 11q4 5 0 10" fill="none"/>', stumm: '<path d="M4 12v8h6l8 7V5l-8 7z"/><path d="M22 12l7 8M29 12l-7 8" fill="none"/>' };
  const sym = k => `<svg viewBox="0 0 32 32" fill="currentColor" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SYM[k]}</svg>`;

  /** Dauer einer Szene ohne Stimme: in Ruhe lesen, dann noch das Bild ansehen */
  const dauer = t => Math.max(3600, 2200 + 85 * t.length);
  /** Stille nach dem letzten Wort. In dieser Zeit wird verstanden: Bild ansehen und mit dem Satz verbinden. */
  const nachklang = t => Math.min(2600, 1300 + 14 * t.length);

  /** o: { el, id, flott, titel, merk, szenen, stimme, weiter: Text, klang(gut), zu(), fertig(), stimmeAn(an) } → { ende } */
  function spiele(o) {
    let nr = 0, lauf = 0, uhr = 0, bild = 0, halt = false, aus = false, kann = H.da || !!globalThis.TON?.clips[o.id], stimme = o.stimme && kann; const S = o.szenen, T = o.flott ? .55 : 1; Aufnahme.lade(o.id);
    // Zuerst die Aufnahme, sonst die Stimme des Geräts
    const sage = (n, text, los, ende) => Aufnahme.sprich(o.id, n, { los, ende, sonst: () => { if (H.sprich(text, ende, .95)) los?.(text.length * .085); else ende?.(true); } });
    o.el.innerHTML = `<div class="clip" role="region" aria-label="Erklärclip: ${o.titel}"><div class="cl-top"><div class="cl-seg" aria-hidden="true">${S.map(() => '<i><b></b></i>').join('')}</div><div class="cl-leiste"><button class="cl-kn" data-a="zu" aria-label="Clip schließen">×</button><span>${o.titel}</span>${kann ? '<button class="cl-kn" data-a="ton"></button>' : ''}</div></div>
      <div class="cl-buehne"></div><button class="cl-zone z1" data-a="zurueck" aria-label="Eine Szene zurück"></button><button class="cl-zone z2" data-a="halt" aria-label="Anhalten"></button><button class="cl-zone z3" data-a="vor" aria-label="Nächste Szene"></button><div class="cl-pause" hidden>II</div></div>`;
    const $ = q => o.el.querySelector(q), buehne = $('.cl-buehne'), segs = [...o.el.querySelectorAll('.cl-seg b')], rahmen = $('.clip');
    const stopp = () => { lauf++; clearTimeout(uhr); cancelAnimationFrame(bild); H.still(); Aufnahme.still(); };
    const tonKnopf = () => { const b = $('[data-a=ton]'); if (b) { b.innerHTML = sym(stimme ? 'ton' : 'stumm'); b.setAttribute('aria-label', stimme ? 'Stimme ausschalten' : 'Stimme einschalten'); } }; tonKnopf();
    function fahre(el, p) { // Regler von at nach bis
      const inp = el.querySelector('input[type=range]'); if (!inp || p.bis === undefined) return; const setz = v => { inp.value = v; inp.dispatchEvent(new Event('input')); }; if (ruhig()) return setz(p.bis);
      const von = p.at, t0 = performance.now() + 900, D = 2600, ich = lauf; const tick = t => { if (ich !== lauf) return; const k = Math.max(0, Math.min(1, (t - t0) / D)), v = von + (p.bis - von) * (k * k * (3 - 2 * k)); setz(v); if (k < 1) bild = requestAnimationFrame(tick); }; bild = requestAnimationFrame(tick);
    }
    function zeige(i) {
      stopp(); if (!rahmen.isConnected) return; nr = i; halt = false; $('.cl-pause').hidden = true; const ich = lauf, [text, p, x] = S[i], ein = EIN[i % EIN.length];
      rahmen.style.setProperty('--bg', BG[i % BG.length]); segs.forEach((b, k) => { b.style.transition = 'none'; b.style.width = k < i ? '100%' : '0'; });
      buehne.innerHTML = `<div class="cl-bild ${ein}"><div></div></div><p class="cl-text${i ? '' : ' erst'}" aria-live="polite">${worte(text)}</p>${x?.frage ? `<div class="cl-frage">${x.frage.map((f, k) => `<button data-k="${k}">${fmt(f)}</button>`).join('')}</div>` : ''}`;
      const b = $('.cl-bild'); picture(p, b.firstChild); b.querySelectorAll('button,input').forEach(e => { e.tabIndex = -1; }); fahre(b, p); if (i) o.klang?.('schnitt');
      const weiter = () => { if (ich === lauf && !halt) i + 1 < S.length ? zeige(i + 1) : schluss(); };
      if (x?.frage) { // Hier wartet der Clip, so lange es dauert.
        rahmen.classList.add('fragt'); if (stimme) sage(i, text); let zu = false;
        $('.cl-frage').onclick = e => { const k = e.target.closest('button'); if (!k || zu) return; const gut = +k.dataset.k === x.ok; k.classList.add(gut ? 'gut' : 'nein'); if (!gut) { o.klang?.('nein'); $(`.cl-frage [data-k="${x.ok}"]`).classList.add('gut'); } else o.klang?.('gut'); zu = true; H.still(); Aufnahme.still(); uhr = setTimeout(weiter, gut ? 1300 : 2600); };
        return;
      }
      rahmen.classList.remove('fragt'); const t0 = performance.now(), balken = ms => { if (ich === lauf) { segs[i].style.transition = `width ${ms}ms linear`; segs[i].style.width = '100%'; } };
      const ohne = () => { const d = dauer(text) * T; requestAnimationFrame(() => balken(d)); uhr = setTimeout(weiter, d); }; if (!stimme) return ohne();
      const rest = nachklang(text) * T; let fertig = false;
      const ende = stumm => { if (ich !== lauf || fertig) return; fertig = true; clearTimeout(uhr); stumm ? ohne() : uhr = setTimeout(weiter, Math.max(rest, 3200 * T - (performance.now() - t0))); };
      sage(i, text, sek => { if (ich !== lauf) return; balken(Math.max(3200 * T, sek * 1000 + rest)); uhr = setTimeout(ende, sek * 1800 + 2500); }, ende); // Die Uhr hilft, falls eine Stimme ihr Ende nicht meldet
    }
    function schluss() {
      stopp(); if (!rahmen.isConnected) return; aus = true; segs.forEach(b => { b.style.transition = 'none'; b.style.width = '100%'; }); rahmen.classList.remove('fragt'); rahmen.classList.add('aus'); rahmen.style.setProperty('--bg', '#fff0c2');
      buehne.innerHTML = `<div class="cl-merk">${Kunst.spitz('happy')}<small>Merk dir</small><p>${fmt(o.merk)}</p></div><div class="cl-ende"><button class="btn gr" data-a="fertig">${o.weiter}</button><button class="leise" data-a="nochmal">Noch einmal ansehen</button></div>`;
      if (stimme && S[S.length - 1][0].trim() !== o.merk.trim()) sage(S.length, o.merk); // Endet der Clip schon mit dem Merksatz, wird er nicht zweimal gesprochen $('[data-a=fertig]').focus({ preventScroll: true });
    }
    const TUN = {
      zu: () => { stopp(); o.zu(); }, fertig: () => { stopp(); o.fertig(); }, nochmal: () => { aus = false; rahmen.classList.remove('aus'); zeige(0); },
      vor: () => !aus && (nr + 1 < S.length ? zeige(nr + 1) : schluss()), zurueck: () => !aus && zeige(Math.max(0, nr - 1)),
      halt: () => { if (aus || rahmen.classList.contains('fragt')) return; if (halt) return zeige(nr); halt = true; const w = getComputedStyle(segs[nr]).width; stopp(); segs[nr].style.transition = 'none'; segs[nr].style.width = w; $('.cl-pause').hidden = false; },
      ton: () => { stimme = !stimme; tonKnopf(); o.stimmeAn?.(stimme); if (!aus) zeige(nr); else { H.still(); Aufnahme.still(); } }
    };
    rahmen.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) TUN[b.dataset.a](); });
    const taste = e => { if (!rahmen.isConnected) return removeEventListener('keydown', taste); if (e.target.closest?.('button') && (e.key === ' ' || e.key === 'Enter')) return; const a = { ArrowRight: 'vor', ArrowLeft: 'zurueck', ' ': 'halt', Escape: 'zu' }[e.key]; if (a) { e.preventDefault(); TUN[a](); } };
    addEventListener('keydown', taste); zeige(0);
    return { ende: stopp };
  }
  globalThis.Clip = { spiele, dauer, nachklang, worte };
})();
