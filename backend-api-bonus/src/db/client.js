const fs = require("fs");
const path = require("path");
const sqlite3 = require("sqlite3").verbose();
const bcrypt = require("bcryptjs");
const { randomUUID } = require("crypto");
const env = require("../config/env");
const { ROLES } = require("../config/constants");
const { nowIso } = require("../utils/time");

let db;

function ensureDatabaseDirectory() {
  fs.mkdirSync(path.dirname(env.databasePath), { recursive: true });
}

function openDatabase() {
  if (db) return db;

  ensureDatabaseDirectory();

  db = new sqlite3.Database(env.databasePath);
  db.serialize(() => {
    db.run("PRAGMA foreign_keys = ON");
    db.run("PRAGMA journal_mode = WAL");
  });

  return db;
}

function run(sql, params = []) {
  openDatabase();
  return new Promise((resolve, reject) => {
    db.run(sql, params, function onRun(err) {
      if (err) return reject(err);
      return resolve({ lastID: this.lastID, changes: this.changes });
    });
  });
}

function get(sql, params = []) {
  openDatabase();
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) return reject(err);
      return resolve(row || null);
    });
  });
}

function all(sql, params = []) {
  openDatabase();
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) return reject(err);
      return resolve(rows || []);
    });
  });
}

function exec(sql) {
  openDatabase();
  return new Promise((resolve, reject) => {
    db.exec(sql, (err) => {
      if (err) return reject(err);
      return resolve();
    });
  });
}

async function migrate() {
  await exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      username TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS sessions (
      id TEXT PRIMARY KEY,
      token_id TEXT NOT NULL UNIQUE,
      user_id TEXT NOT NULL,
      expires_at TEXT NOT NULL,
      revoked_at TEXT,
      created_at TEXT NOT NULL,
      last_seen_at TEXT NOT NULL,
      user_agent TEXT,
      ip TEXT,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS executions (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      username TEXT NOT NULL,
      user_role TEXT NOT NULL,
      type TEXT NOT NULL,
      payload_json TEXT NOT NULL,
      status TEXT NOT NULL,
      step TEXT NOT NULL,
      progress INTEGER NOT NULL,
      result_json TEXT,
      error TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS execution_events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      execution_id TEXT NOT NULL,
      at TEXT NOT NULL,
      status TEXT NOT NULL,
      step TEXT NOT NULL,
      progress INTEGER NOT NULL,
      error TEXT,
      result_json TEXT,
      FOREIGN KEY (execution_id) REFERENCES executions(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS audit_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      at TEXT NOT NULL,
      source TEXT NOT NULL,
      action TEXT NOT NULL,
      level TEXT NOT NULL DEFAULT 'info',
      execution_id TEXT,
      user_id TEXT,
      username TEXT,
      detail TEXT,
      metadata_json TEXT
    );

    CREATE INDEX IF NOT EXISTS idx_executions_user_id ON executions(user_id);
    CREATE INDEX IF NOT EXISTS idx_execution_events_execution_id ON execution_events(execution_id);
    CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON sessions(user_id);
    CREATE INDEX IF NOT EXISTS idx_audit_logs_execution_id ON audit_logs(execution_id);
  `);
}

async function seedDemoUsers() {
  const countRow = await get("SELECT COUNT(*) AS count FROM users");
  if (countRow && countRow.count > 0) return;

  const createdAt = nowIso();
  const users = [
    {
      id: "admin-1",
      username: "admin",
      passwordHash: bcrypt.hashSync("admin123", 10),
      role: ROLES.ADMIN,
      createdAt
    },
    {
      id: "user-1",
      username: "user",
      passwordHash: bcrypt.hashSync("user123", 10),
      role: ROLES.USER,
      createdAt
    }
  ];

  for (const user of users) {
    await run(
      `INSERT INTO users (id, username, password_hash, role, created_at)
       VALUES (?, ?, ?, ?, ?)`,
      [user.id, user.username, user.passwordHash, user.role, user.createdAt]
    );
  }
}

async function initDatabase() {
  openDatabase();
  await migrate();
  await seedDemoUsers();
}

async function closeDatabase() {
  if (!db) return;
  await new Promise((resolve, reject) => {
    db.close((err) => (err ? reject(err) : resolve()));
  });
  db = null;
}

async function resetDatabase() {
  if (fs.existsSync(env.databasePath)) {
    await closeDatabase();
    fs.unlinkSync(env.databasePath);
  }
  await initDatabase();
}

module.exports = {
  initDatabase,
  closeDatabase,
  resetDatabase,
  run,
  get,
  all,
  exec,
  openDatabase
};
