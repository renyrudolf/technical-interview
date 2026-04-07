const { run, all } = require("../db/client");

async function insert(log) {
  await run(
    `INSERT INTO audit_logs
      (at, source, action, level, execution_id, user_id, username, detail, metadata_json)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      log.at,
      log.source,
      log.action,
      log.level || "info",
      log.executionId || null,
      log.userId || null,
      log.username || null,
      log.detail || null,
      log.metadata ? JSON.stringify(log.metadata) : null
    ]
  );

  return log;
}

async function findRecent(limit = 50) {
  return all(
    "SELECT * FROM audit_logs ORDER BY id DESC LIMIT ?",
    [limit]
  );
}

module.exports = {
  insert,
  findRecent
};
