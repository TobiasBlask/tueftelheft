// Anmeldung eines Geräts (/anmelden) und Familienkonto für Eltern (/konto). Beides läuft über Clerk, die App selbst kommt danach ohne aus.
// Nach getaner Arbeit meldet sich diese Seite bei Clerk wieder ab. So kommt ein Kind nicht ohne die Eltern ans Konto.
(() => {
  const $ = id => document.getElementById(id), esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), KONTO = location.pathname.replace(/\/$/, '') === '/konto', STAND = 'tueftelheft-v2', BASIS = 'tueftelheft-basis';
  const melde = t => { $('meldung').textContent = t || ''; }, lies = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
  const geraet = () => /iPad/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) ? 'iPad' : /iPhone/.test(navigator.userAgent) ? 'iPhone' : /Android/.test(navigator.userAgent) ? 'Android-Gerät' : /Mac/.test(navigator.userAgent) ? 'Mac' : /Windows/.test(navigator.userAgent) ? 'Windows-PC' : /CrOS/.test(navigator.userAgent) ? 'Chromebook' : 'Gerät';
  const name = () => `${geraet()}${matchMedia('(display-mode: standalone)').matches || navigator.standalone ? ' (App)' : ' (Browser)'}`;
  async function ruf(art, ort, koerper) {
    const r = await fetch(`/api/${ort}`, { method: art, cache: 'no-store', headers: { Authorization: `Bearer ${await Clerk.session.getToken()}`, ...(koerper && { 'Content-Type': 'application/json' }) }, ...(koerper && { body: JSON.stringify(koerper) }) });
    const j = await r.json().catch(() => null); if (!r.ok) throw Object.assign(new Error(j?.grund || 'Das hat gerade nicht geklappt.'), { code: r.status }); return j;
  }
  const raus = ziel => Clerk.signOut({ redirectUrl: new URL(ziel, location.origin).href });
  /** Alles von diesem Gerät entfernen: Lernstand, App-Dateien, Clips */
  async function leere() { try { localStorage.clear(); } catch { /* gesperrt */ } for (const k of await globalThis.caches?.keys().catch(() => []) || []) await caches.delete(k); for (const r of await navigator.serviceWorker?.getRegistrations().catch(() => []) || []) await r.unregister(); }

  async function meldeGeraetAn() {
    $('titel').textContent = 'Einen Moment …'; $('lead').textContent = 'Ich hole euren Lernstand.'; const { konto, version, stand } = await ruf('POST', 'anmeldung', { name: name() });
    const basis = lies(BASIS), da = lies(STAND), fremd = basis?.konto && basis.konto !== konto, hier = !fremd && da?.v === 3 && Array.isArray(da.profile) ? da : null; // Stand einer anderen Familie bleibt außen vor
    const neu = hier ? Abgleich.mische(basis?.konto === konto ? basis.stand : null, hier, stand) : stand;
    if (neu) localStorage.setItem(STAND, JSON.stringify(neu)); else localStorage.removeItem(STAND);
    localStorage.setItem(BASIS, JSON.stringify({ konto, version, stand })); await raus('/');
  }

  const wann = z => new Date(z).toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' });
  async function zeigeKonto() {
    const k = await ruf('GET', 'konto'), mail = Clerk.user?.primaryEmailAddress?.emailAddress || ''; $('titel').textContent = 'Familienkonto'; $('lead').textContent = mail;
    $('inhalt').innerHTML = `<section class="block"><h2>Kinder</h2><p>${k.kinder.length ? esc(k.kinder.join(', ')) : 'Noch kein Lernstand gespeichert.'}</p>${k.geaendert ? `<p class="note links">Zuletzt abgeglichen am ${wann(k.geaendert)}.</p>` : ''}</section>
      <section class="block"><h2>KI-Hilfe</h2><p>Claude von Anthropic erklärt Aufgaben auf einem neuen Weg und beantwortet Fragen dazu, vermittelt über OpenRouter. Dafür gehen Aufgabe, Antwort, Klasse, Lieblingsthema, getippte Fragen und Hausaufgabenfotos ins Internet, der Name nie. Die Anbieter können diese Daten eine Zeit lang speichern.</p><p>${k.kiDa ? `Höchstens ${k.limit} Anfragen am Tag für die ganze Familie.` : 'Auf diesem Server ist noch keine KI eingerichtet.'}</p>${k.kiDa ? `<div class="acts links"><button class="btn ghost" data-a="ki" aria-pressed="${k.ki}">${k.ki ? 'KI-Hilfe ausschalten' : 'KI-Hilfe einschalten'}</button></div>` : ''}</section>
      <section class="block"><h2>Angemeldete Geräte</h2>${k.geraete.map(g => `<div class="geraet"><div><b>${esc(g.name)}${g.hier ? ', dieses hier' : ''}</b><small>Zuletzt benutzt am ${wann(g.zuletzt)}</small></div><button class="btn ghost" data-a="geraet" data-id="${esc(g.id)}" ${g.hier ? 'data-hier' : ''} aria-label="${esc(g.name)} abmelden">Abmelden</button></div>`).join('') || '<p>Kein Gerät angemeldet.</p>'}</section>
      <section class="block"><details><summary>Daten herunterladen oder Konto löschen</summary><p>Beim Löschen verschwinden Lernstand, Sicherungen, Geräte und die Anmeldung. Das lässt sich nicht rückgängig machen.</p><div class="acts links"><button class="btn ghost" data-a="daten">Daten herunterladen</button><button class="btn ghost rot" data-a="weg">Konto löschen</button></div></details></section>
      <div class="acts"><button class="btn" data-a="fertig">Fertig</button></div>`;
    $('inhalt').onclick = async e => {
      const b = e.target.closest('[data-a]'); if (!b) return; const a = b.dataset.a; melde(''); b.disabled = true;
      try {
        if (a === 'fertig') return await raus('/');
        if (a === 'ki') { await ruf('PUT', 'konto/ki', { an: !k.ki }); return await zeigeKonto(); }
        if (a === 'geraet') { const hier = 'hier' in b.dataset; if (confirm(hier ? 'Dieses Gerät abmelden? Der Lernstand wird von diesem Gerät entfernt und bleibt im Familienkonto. Was noch nicht abgeglichen ist, geht verloren.' : 'Dieses Gerät abmelden?')) { await ruf('DELETE', `konto/geraet?id=${b.dataset.id}`); if (hier) { await leere(); return await raus('/anmelden'); } return await zeigeKonto(); } }
        if (a === 'daten') { const u = URL.createObjectURL(new Blob([JSON.stringify(await ruf('GET', 'konto/daten'), null, 2)], { type: 'application/json' })), l = document.createElement('a'); l.href = u; l.download = 'tueftelheft-daten.json'; l.click(); setTimeout(() => URL.revokeObjectURL(u), 1e4); }
        if (a === 'weg' && confirm('Familienkonto mit allen Lernständen endgültig löschen?')) { await ruf('DELETE', 'konto'); await leere(); await Clerk.signOut({ redirectUrl: `${location.origin}/anmelden` }).catch(() => { location.href = '/anmelden'; }); return; }
      } catch (x) { if (x.code === 401 || x.code === 403) return raus('/konto'); melde(x.message); }
      b.disabled = false;
    };
  }

  let dran = false;
  async function weiter() {
    if (dran) return; dran = true; $('clerk').replaceChildren(); melde('');
    try { await (KONTO ? zeigeKonto() : meldeGeraetAn()); }
    catch (x) { if (x.code === 401 || x.code === 403) return raus(location.pathname); $('titel').textContent = 'Das hat nicht geklappt'; $('lead').textContent = ''; melde(x.message); const b = document.createElement('button'); b.className = 'btn'; b.textContent = 'Noch einmal versuchen'; b.onclick = () => location.reload(); $('inhalt').replaceChildren(b); }
  }
  addEventListener('load', async () => {
    $('titel').textContent = KONTO ? 'Familienkonto' : 'Hallo, liebe Eltern!'; $('lead').textContent = KONTO ? 'Bitte melde dich an. Das schützt das Konto vor neugierigen Kinderhänden.' : 'Meldet dieses Gerät einmal an. Danach braucht euer Kind kein Passwort, und der Lernstand ist auf allen Geräten gleich.';
    if (!globalThis.Clerk) return melde('Die Anmeldung lädt nicht. Prüfe das Internet und lade die Seite neu.');
    try {
      await Clerk.load({ ui: { ClerkUI: globalThis.__internal_ClerkUICtor }, localization: globalThis.CLERK_DEUTSCH, telemetry: false }); const hier = location.origin + location.pathname, farben = { variables: { colorPrimary: '#1b2559' } };
      if (Clerk.user) return weiter(); Clerk.addListener(({ user }) => { if (user) weiter(); });
      // Wer über eine Einladung kommt, legt hier sein Konto an
      if (new URLSearchParams(location.search).get('__clerk_status') === 'sign_up') Clerk.mountSignUp($('clerk'), { routing: 'hash', forceRedirectUrl: hier, signInUrl: hier, appearance: farben }); else Clerk.mountSignIn($('clerk'), { routing: 'hash', forceRedirectUrl: hier, signUpForceRedirectUrl: hier, appearance: farben });
    } catch { melde('Die Anmeldung antwortet gerade nicht. Bitte lade die Seite in einer Minute neu.'); }
  });
})();
