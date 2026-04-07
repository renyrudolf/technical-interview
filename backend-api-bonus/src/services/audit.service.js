const auditStore = require("../store/audit.store");
const { nowIso } = require("../utils/time");

async function log({
  source,
  action,
  level = "info",
  executionId = null,
  userId = null,
  username = null,
  detail = null,
  metadata = null
}) {
  return auditStore.insert({
    at: nowIso(),
    source,
    action,
    level,
    executionId,
    userId,
    username,
    detail,
    metadata
  });
}

module.exports = {
  log
};
