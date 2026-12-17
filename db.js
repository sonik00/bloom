// Единый слой доступа к SQLite при локальной разработке и PostgreSQL в Supabase.
const path = require("node:path");
const { AsyncLocalStorage } = require("node:async_hooks");
const { DatabaseSync } = require("node:sqlite");
const transactionContext = new AsyncLocalStorage();

const pg = process.env.DATABASE_URL ? require("pg") : null;
if (pg) pg.types.setTypeParser(20, value => Number(value));

const pgPool = process.env.DATABASE_URL
  ? new pg.Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: process.env.NODE_ENV === "production" ? { rejectUnauthorized: false } : undefined,
      max: Number(process.env.PG_POOL_SIZE || 5),
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 10_000,
    })
  : null;

const sqlite = pgPool ? null : new DatabaseSync(process.env.BLOOM_DB_PATH || path.join(__dirname, "bloom.db"));
if (sqlite) sqlite.exec("PRAGMA foreign_keys = ON");

function preparePg(sql) {
  let source = sql.trim();
  const ignoreConflicts = /^INSERT\s+OR\s+IGNORE\s+INTO\s/i.test(source);
  source = source.replace(/^INSERT\s+OR\s+IGNORE\s+INTO\s/i, "INSERT INTO ");
  source = source.replace(/\b([a-z_][a-z0-9_]*)\s*=\s*\?\s+COLLATE\s+NOCASE\b/gi, "LOWER($1) = LOWER(?)");
  source = source.replace(/\b([a-z_][a-z0-9_.]*)\s+COLLATE\s+NOCASE\b/gi, "LOWER($1)");
  source = source.replace(/\b([a-z_][a-z0-9_]*)\s+IS\s+\?/gi, "$1 IS NOT DISTINCT FROM ?");

  let index = 0;
  let inSingle = false;
  let inDouble = false;
  let converted = "";
  for (let i = 0; i < source.length; i += 1) {
    const char = source[i];
    if (char === "'" && !inDouble) {
      converted += char;
      if (inSingle && source[i + 1] === "'") converted += source[++i];
      else inSingle = !inSingle;
      continue;
    }
    if (char === '"' && !inSingle) { inDouble = !inDouble; converted += char; continue; }
    if (char === "?" && !inSingle && !inDouble) converted += `$${++index}`;
    else converted += char;
  }
  if (ignoreConflicts && !/\bON\s+CONFLICT\b/i.test(converted)) converted += " ON CONFLICT DO NOTHING";
  return converted;
}

const primaryKeys = {
  users: "user_id", films: "film_id", posts: "post_id", comments: "comment_id",
  collections: "collection_id", rooms: "room_id", room_invitations: "invitation_id",
  tracks: "track_id", monthly_mysteries: "mystery_id", mystery_clues: "clue_id",
  conversations: "conversation_id", direct_messages: "message_id", clubs: "club_id",
  events: "event_id", theories: "theory_id", gifts: "gift_id",
  user_notifications: "notification_id", room_messages: "room_message_id", auth_sessions: "session_id",
};

const db = {
  prepare(sql) {
    if (!pgPool) return sqlite.prepare(sql);
    const pgSql = preparePg(sql);
    return {
      async get(...values) { const result = await (transactionContext.getStore() || pgPool).query(pgSql, values); return result.rows[0]; },
      async all(...values) { const result = await (transactionContext.getStore() || pgPool).query(pgSql, values); return result.rows; },
      async run(...values) {
        const isInsert = /^INSERT\s+INTO\s+([a-z_][a-z0-9_]*)/i.exec(pgSql);
        let query = pgSql;
        if (isInsert && primaryKeys[isInsert[1].toLowerCase()] && !/\bRETURNING\b/i.test(query)) query += ` RETURNING ${primaryKeys[isInsert[1].toLowerCase()]}`;
        const result = await (transactionContext.getStore() || pgPool).query(query, values);
        const table = isInsert?.[1]?.toLowerCase();
        return { lastInsertRowid: table && primaryKeys[table] ? result.rows[0]?.[primaryKeys[table]] : undefined, changes: result.rowCount || 0 };
      },
    };
  },
  exec(sql) { return pgPool ? (transactionContext.getStore() || pgPool).query(sql) : sqlite.exec(sql); },
  async transaction(callback) {
    if (!pgPool) {
      sqlite.exec("BEGIN");
      try { const result = await callback(); sqlite.exec("COMMIT"); return result; }
      catch (error) { sqlite.exec("ROLLBACK"); throw error; }
    }
    const client = await pgPool.connect();
    try { await client.query("BEGIN"); const result = await transactionContext.run(client, callback); await client.query("COMMIT"); return result; }
    catch (error) { await client.query("ROLLBACK"); throw error; }
    finally { client.release(); }
  },
  close() { return pgPool ? pgPool.end() : sqlite.close(); },
  query(text, values) { return pgPool.query(text, values); },
  get isPostgres() { return Boolean(pgPool); },
};

module.exports = { db };
