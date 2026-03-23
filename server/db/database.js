import Database from 'better-sqlite3';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const defaultDbPath = path.join(__dirname, 'walletos.db');
const dbPath = process.env.SQLITE_DB_PATH?.trim() || defaultDbPath;

fs.mkdirSync(path.dirname(dbPath), { recursive: true });

const db = new Database(dbPath);

db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

function migrate() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS wallets (
      id                INTEGER PRIMARY KEY AUTOINCREMENT,
      name              TEXT NOT NULL,
      balance           REAL NOT NULL DEFAULT 0,
      currency          TEXT NOT NULL DEFAULT 'USD',
      balance_change_1h REAL NOT NULL DEFAULT 0,
      created_at        DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at        DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS bank_accounts (
      id                 INTEGER PRIMARY KEY AUTOINCREMENT,
      bank_name          TEXT NOT NULL,
      account_number     TEXT NOT NULL,
      holder_name        TEXT NOT NULL,
      balance            REAL NOT NULL DEFAULT 0,
      balance_change_1h  REAL NOT NULL DEFAULT 0,
      created_at         DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS transactions (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      wallet_id  INTEGER REFERENCES wallets(id),
      type       TEXT CHECK(type IN ('deposit','withdrawal')) NOT NULL,
      amount     REAL NOT NULL,
      currency   TEXT NOT NULL DEFAULT 'USD',
      note       TEXT,
      status     TEXT CHECK(status IN ('success','pending','failed'))
                 NOT NULL DEFAULT 'success',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS chart_snapshots (
      id             INTEGER PRIMARY KEY AUTOINCREMENT,
      snapshot_date  TEXT NOT NULL UNIQUE,
      total_balance  REAL NOT NULL
    );

    CREATE TABLE IF NOT EXISTS dashboard_stats (
      id                      INTEGER PRIMARY KEY CHECK (id = 1),
      month_change_percent    REAL NOT NULL DEFAULT 0,
      referral_usd            REAL NOT NULL DEFAULT 0,
      referral_change_percent REAL NOT NULL DEFAULT 0,
      bonus_usd               REAL NOT NULL DEFAULT 0,
      bonus_change_percent    REAL NOT NULL DEFAULT 0
    );

    CREATE INDEX IF NOT EXISTS idx_transactions_wallet ON transactions(wallet_id);
    CREATE INDEX IF NOT EXISTS idx_transactions_created ON transactions(created_at);
  `);
}

migrate();

export { dbPath };
export default db;
