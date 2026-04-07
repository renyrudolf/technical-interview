const { run, get, all } = require("../db/client");
const { hydrateExecutionRow, hydrateHistoryRows } = require("../db/hydrate");

async function insert(execution) {
  await run(
    `INSERT INTO executions
      (id, user_id, username, user_role, type, payload_json, status, step, progress, result_json, error, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      execution.id,
      execution.userId,
      execution.username,
      execution.userRole,
      execution.type,
      JSON.stringify(execution.payload),
      execution.status,
      execution.step,
      execution.progress,
      execution.result ? JSON.stringify(execution.result) : null,
      execution.error,
      execution.createdAt,
      execution.updatedAt
    ]
  );

  if (Array.isArray(execution.history)) {
    for (const item of execution.history) {
      await insertHistoryEvent(execution.id, item);
    }
  }

  return execution;
}

async function insertHistoryEvent(executionId, event) {
  await run(
    `INSERT INTO execution_events
      (execution_id, at, status, step, progress, error, result_json)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [
      executionId,
      event.at,
      event.status,
      event.step,
      event.progress,
      event.error || null,
      Object.prototype.hasOwnProperty.call(event, "result") && event.result !== null
        ? JSON.stringify(event.result)
        : null
    ]
  );
}

async function findHistoryByExecutionId(executionId) {
  const rows = await all(
    "SELECT * FROM execution_events WHERE execution_id = ? ORDER BY id ASC",
    [executionId]
  );

  return hydrateHistoryRows(rows);
}

async function findById(id) {
  const row = await get("SELECT * FROM executions WHERE id = ?", [id]);
  if (!row) return null;

  const history = await findHistoryByExecutionId(id);
  return hydrateExecutionRow(row, history);
}

async function update(id, execution) {
  await run(
    `UPDATE executions
       SET user_id = ?, username = ?, user_role = ?, type = ?, payload_json = ?,
           status = ?, step = ?, progress = ?, result_json = ?, error = ?,
           created_at = ?, updated_at = ?
     WHERE id = ?`,
    [
      execution.userId,
      execution.username,
      execution.userRole,
      execution.type,
      JSON.stringify(execution.payload),
      execution.status,
      execution.step,
      execution.progress,
      execution.result ? JSON.stringify(execution.result) : null,
      execution.error,
      execution.createdAt,
      execution.updatedAt,
      id
    ]
  );

  const nextHistory = execution.history[execution.history.length - 1];
  if (nextHistory) {
    await insertHistoryEvent(id, nextHistory);
  }

  return findById(id);
}

async function findAll() {
  const rows = await all(
    "SELECT * FROM executions ORDER BY datetime(created_at) DESC, id DESC"
  );

  const executions = [];
  for (const row of rows) {
    executions.push(hydrateExecutionRow(row, []));
  }
  return executions;
}

async function findByUserId(userId) {
  const rows = await all(
    "SELECT * FROM executions WHERE user_id = ? ORDER BY datetime(created_at) DESC, id DESC",
    [userId]
  );

  return rows.map((row) => hydrateExecutionRow(row, []));
}

module.exports = {
  insert,
  findById,
  update,
  findAll,
  findByUserId,
  findHistoryByExecutionId
};
