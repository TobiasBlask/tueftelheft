// Datenhaltung in Postgres. db braucht nur query(text, werte) → { rows, rowCount }.
// Eine Familie ist ein Clerk-Konto. Gespeichert werden ihr Lernstand, ihre angemeldeten Geräte und die Zahl der KI-Anfragen je Tag.
const crypto = require('crypto');
const SCHEMA = [
  `create table if not exists familien (id text primary key, version integer not null default 0, stand jsonb, ki boolean not null default false, erstellt timestamptz not null default now(), geaendert timestamptz)`,
  `create table if not exists geraete (id uuid primary key, familie text not null references familien(id) on delete cascade, schluessel text not null unique, name text not null, erstellt timestamptz not null default now(), zuletzt timestamptz not null default now(), geprueft timestamptz not null default now())`,
  `create index if not exists geraete_familie on geraete (familie)`,
  `create table if not exists staende (familie text not null references familien(id) on delete cascade, tag date not null, stand jsonb not null, primary key (familie, tag))`,
  `create table if not exists ki_nutzung (familie text not null references familien(id) on delete cascade, tag date not null, zahl integer not null, primary key (familie, tag))`
];
const HEUTE = `(now() at time zone 'Europe/Berlin')::date`, TAGE = 14; // so lange bleibt je Tag der letzte Stand als Sicherung
const streu = s => crypto.createHash('sha256').update(s).digest('hex');

module.exports = db => ({
  async richteEin() { for (const s of SCHEMA) await db.query(s); },
  gesund: () => db.query('select 1'),

  // ---------- Geräte ----------
  /** Merkt sich ein Gerät. Der Schlüssel selbst steht nur im Cookie, hier liegt nur sein Hashwert. */
  async neuesGeraet(familie, name) {
    const id = crypto.randomUUID(), schluessel = crypto.randomBytes(32).toString('base64url');
    await db.query('insert into familien (id) values ($1) on conflict do nothing', [familie]);
    await db.query('insert into geraete (id, familie, schluessel, name) values ($1, $2, $3, $4)', [id, familie, streu(schluessel), name]); return { id, schluessel };
  },
  async geraet(schluessel) {
    const { rows: [g] } = await db.query(`select id, familie, zuletzt < now() - interval '1 day' as alt, geprueft < now() - interval '1 day' as pruefen from geraete where schluessel = $1`, [streu(schluessel)]);
    if (g?.alt) await db.query('update geraete set zuletzt = now() where id = $1', [g.id]); return g || null;
  },
  geprueft: id => db.query('update geraete set geprueft = now() where id = $1', [id]),
  geraete: async familie => (await db.query('select id, name, erstellt, zuletzt from geraete where familie = $1 order by zuletzt desc', [familie])).rows,
  geraetWeg: async (familie, id) => (await db.query('delete from geraete where familie = $1 and id = $2', [familie, id])).rowCount > 0,

  // ---------- Lernstand ----------
  async stand(familie) { const { rows: [f] } = await db.query('select version, stand, ki, geaendert from familien where id = $1', [familie]); return f || { version: 0, stand: null, ki: false, geaendert: null }; },
  /** Schreibt nur, wenn das Gerät den neuesten Stand kannte. → neue Version oder null */
  async schreibe(familie, basis, stand) {
    const j = JSON.stringify(stand), { rows: [f] } = await db.query('update familien set stand = $2, version = version + 1, geaendert = now() where id = $1 and version = $3 returning version', [familie, j, basis]); if (!f) return null;
    await db.query(`insert into staende (familie, tag, stand) values ($1, ${HEUTE}, $2) on conflict (familie, tag) do update set stand = excluded.stand`, [familie, j]);
    await db.query(`delete from staende where familie = $1 and tag < ${HEUTE} - ${TAGE}`, [familie]); return f.version;
  },

  // ---------- KI ----------
  kiAn: (familie, an) => db.query('update familien set ki = $2 where id = $1', [familie, an]),
  /** Zählt eine Anfrage. → false, wenn die Familie oder alle zusammen ihr Tageslimit erreicht haben */
  async zaehleKi(familie, jeFamilie, gesamt) {
    const { rows: [s] } = await db.query(`select coalesce(sum(zahl), 0)::int as n from ki_nutzung where tag = ${HEUTE}`); if (s.n >= gesamt) return false;
    return (await db.query(`insert into ki_nutzung (familie, tag, zahl) values ($1, ${HEUTE}, 1) on conflict (familie, tag) do update set zahl = ki_nutzung.zahl + 1 where ki_nutzung.zahl < $2 returning zahl`, [familie, jeFamilie])).rowCount > 0;
  },

  loesche: familie => db.query('delete from familien where id = $1', [familie])
});
