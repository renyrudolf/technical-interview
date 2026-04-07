const { run, get } = require("../db/client");
const { hydrateSessionRow } = require("../db/hydrate");

async function create(session) {
  await run(
    `INSERT INTO sessions
      (id, token_id, user_id, expires_at, revoked_at, created_at, last_seen_at, user_agent, ip)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      session.id,
      session.tokenId,
      session.userId,
      session.expiresAt,
      session.revokedAt || null,
      session.createdAt,
      session.lastSeenAt,
      session.userAgent || null,
      session.ip || null
    ]
  );

  return session;
}

async function findByTokenId(tokenId) {
  const row = await get("SELECT * FROM sessions WHERE token_id = ?", [tokenId]);
  return hydrateSessionRow(row);
}

async function touch(tokenId, lastSeenAt) {
  await run("UPDATE sessions SET last_seen_at = ? WHERE token_id = ?", [lastSeenAt, tokenId]);
}

async function revokeByTokenId(tokenId, revokedAt) {
  await run("UPDATE sessions SET revoked_at = ? WHERE token_id = ?", [revokedAt, tokenId]);
}

async function cleanupExpired(nowIsoValue) {
  await run(
    "DELETE FROM sessions WHERE revoked_at IS NOT NULL OR expires_at <= ?",
    [nowIsoValue]
  );
}

module.exports = {
  create,
  findByTokenId,
  touch,
  revokeByTokenId,
  cleanupExpired
};
