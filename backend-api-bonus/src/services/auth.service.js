const bcrypt = require("bcryptjs");
const { randomUUID } = require("crypto");
const usersStore = require("../store/user.store");
const sessionStore = require("../store/session.store");
const auditService = require("./audit.service");
const ApiError = require("../utils/apiError");
const { signAccessToken } = require("../utils/jwt");
const env = require("../config/env");
const { addHours, nowIso } = require("../utils/time");

async function login({ username, password, userAgent = null, ip = null }) {
  const user = await usersStore.findByUsername(username);

  if (!user) {
    throw new ApiError(401, "Invalid username or password");
  }

  const matches = await bcrypt.compare(password, user.passwordHash);
  if (!matches) {
    throw new ApiError(401, "Invalid username or password");
  }

  const session = {
    id: randomUUID(),
    tokenId: randomUUID(),
    userId: user.id,
    expiresAt: addHours(env.sessionTtlHours),
    revokedAt: null,
    createdAt: nowIso(),
    lastSeenAt: nowIso(),
    userAgent,
    ip
  };

  await sessionStore.cleanupExpired(nowIso());
  await sessionStore.create(session);

  const token = signAccessToken(
    {
      userId: user.id,
      username: user.username,
      role: user.role,
      sessionId: session.id
    },
    { tokenId: session.tokenId }
  );

  await auditService.log({
    source: "backend",
    action: "login-success",
    userId: user.id,
    username: user.username,
    detail: "User authenticated successfully"
  });

  return {
    token,
    expiresIn: env.jwtExpiresIn,
    expiresAt: session.expiresAt,
    user: {
      id: user.id,
      username: user.username,
      role: user.role
    }
  };
}

module.exports = {
  login
};
