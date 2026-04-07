function parseJson(value, fallback = null) {
  if (value === null || value === undefined || value === "") {
    return fallback;
  }

  try {
    return JSON.parse(value);
  } catch (_error) {
    return fallback;
  }
}

function hydrateExecutionRow(row, history = []) {
  if (!row) return null;

  return {
    id: row.id,
    userId: row.user_id,
    username: row.username,
    userRole: row.user_role,
    type: row.type,
    payload: parseJson(row.payload_json, {}),
    status: row.status,
    step: row.step,
    progress: row.progress,
    result: parseJson(row.result_json, null),
    error: row.error,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    history
  };
}

function hydrateHistoryRows(rows) {
  return rows.map((row) => ({
    at: row.at,
    status: row.status,
    step: row.step,
    progress: row.progress,
    error: row.error,
    result: parseJson(row.result_json, null)
  }));
}

function hydrateUserRow(row) {
  if (!row) return null;

  return {
    id: row.id,
    username: row.username,
    passwordHash: row.password_hash,
    role: row.role,
    createdAt: row.created_at
  };
}

function hydrateSessionRow(row) {
  if (!row) return null;

  return {
    id: row.id,
    tokenId: row.token_id,
    userId: row.user_id,
    expiresAt: row.expires_at,
    revokedAt: row.revoked_at,
    createdAt: row.created_at,
    lastSeenAt: row.last_seen_at,
    userAgent: row.user_agent,
    ip: row.ip
  };
}

module.exports = {
  parseJson,
  hydrateExecutionRow,
  hydrateHistoryRows,
  hydrateUserRow,
  hydrateSessionRow
};
