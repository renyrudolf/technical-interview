const executions = new Map();

function insert(execution) {
  executions.set(execution.id, execution);
  return execution;
}

function findById(id) {
  return executions.get(id) || null;
}

function update(id, updater) {
  const current = executions.get(id);
  if (!current) return null;

  const next =
    typeof updater === "function"
      ? updater(current)
      : {
          ...current,
          ...updater
        };

  executions.set(id, next);
  return next;
}

function findAll() {
  return Array.from(executions.values()).sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );
}

function findByUserId(userId) {
  return findAll().filter((execution) => execution.userId === userId);
}

module.exports = {
  insert,
  findById,
  update,
  findAll,
  findByUserId
};
