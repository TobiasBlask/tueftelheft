// Startet den Server mit den Einstellungen aus der Umgebung.
// Zum Ausprobieren ohne Datenbank: node --env-file=server/.env server/start.js --lokal (nach dem Beenden ist alles weg)
const path = require('path'), { Pool } = require('pg'), { createClerkClient, verifyToken } = require('@clerk/backend');
const E = process.env, LOKAL = process.argv.includes('--lokal'), fehlt = [...(LOKAL ? [] : ['DATABASE_URL']), 'CLERK_SECRET_KEY', 'CLERK_PUBLISHABLE_KEY'].filter(k => !E[k]); if (fehlt.length) { console.error(`Es fehlt: ${fehlt.join(', ')}`); process.exit(1); }
const port = +E.PORT || 8091, ursprung = E.URSPRUNG || (E.RAILWAY_PUBLIC_DOMAIN ? `https://${E.RAILWAY_PUBLIC_DOMAIN}` : `http://localhost:${port}`);
const lokal = () => { const p = new (require('@electric-sql/pglite').PGlite)(); return { query: async (q, w) => { const r = await p.query(q, w); return { rows: r.rows, rowCount: r.rows.length || r.affectedRows || 0 }; }, on() {}, end: () => p.close() }; };
const pool = LOKAL ? lokal() : new Pool({ connectionString: E.DATABASE_URL, max: 10 }), daten = require('./daten')(pool), users = createClerkClient({ secretKey: E.CLERK_SECRET_KEY, publishableKey: E.CLERK_PUBLISHABLE_KEY }).users;
pool.on('error', e => console.error('Datenbank:', e.code || e.name));
const clerk = {
  pruefe: token => verifyToken(token, { secretKey: E.CLERK_SECRET_KEY, authorizedParties: [ursprung] }),
  /** false nur, wenn Clerk das Konto sicher nicht mehr kennt oder gesperrt hat. Ein Ausfall von Clerk sperrt niemanden aus. */
  async aktiv(id) { try { return !(await users.getUser(id)).banned; } catch (e) { return e.status !== 404; } },
  loesche: id => users.deleteUser(id)
};
(async () => {
  for (let i = 1; ; i++) try { await daten.richteEin(); break; } catch (e) { if (i === 10) throw e; await new Promise(r => setTimeout(r, 1000 * i)); } // die Datenbank darf später wach werden
  const s = require('./server')({ daten, clerk, ki: require('./ki')({ schluessel: E.OPENROUTER_API_KEY, modell: E.KI_MODELL || undefined }), ursprung, clerkSchluessel: E.CLERK_PUBLISHABLE_KEY, ordner: E.WEBAPP || path.join(__dirname, '../webapp'), limit: { familie: +E.KI_LIMIT_FAMILIE || 60, gesamt: +E.KI_LIMIT_GESAMT || 300 } });
  s.listen(port, () => console.log(`Tüftelheft läuft auf ${ursprung}`));
  for (const z of ['SIGTERM', 'SIGINT']) process.on(z, () => { s.close(() => pool.end().then(() => process.exit(0))); setTimeout(() => process.exit(0), 8000).unref(); });
})().catch(e => { console.error('Start fehlgeschlagen:', e.message); process.exit(1); });
