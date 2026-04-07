const jwt = require("jsonwebtoken");
const { verifyAccessToken } = require("../utils/jwt");
const usersStore = require("../store/user.store");
const sessionStore = require("../store/session.store");
const ApiError = require("../utils/apiError");
const { nowIso } = require("../utils/time");

async function authenticate(req, _res, next) {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    return next(new ApiError(401, "Missing or invalid authorization header"));
  }

  const token = header.slice("Bearer ".length);

  try {
    const decoded = verifyAccessToken(token);
    const tokenId = decoded.jti;

    const session = await sessionStore.findByTokenId(tokenId);
    if (!session) {
      return next(new ApiError(401, "Session not found"));
    }

    if (session.revokedAt) {
      return next(new ApiError(401, "Session has been revoked"));
    }

    if (new Date(session.expiresAt).getTime() <= Date.now()) {
      return next(new ApiError(401, "Session expired"));
    }

    const user = await usersStore.findById(decoded.userId);

    if (!user) {
      return next(new ApiError(401, "User no longer exists"));
    }

    await sessionStore.touch(tokenId, nowIso());

    req.user = {
      id: user.id,
      username: user.username,
      role: user.role,
      sessionId: session.id
    };

    return next();
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      return next(new ApiError(401, "Session expired"));
    }

    return next(new ApiError(401, "Invalid or expired token"));
  }
}

function authenticateInternal(req, _res, next) {
  const internalKey = req.headers["x-internal-api-key"];
  const env = require("../config/env");

  if (!internalKey || internalKey !== env.internalApiKey) {
    return next(new ApiError(401, "Invalid internal API key"));
  }

  return next();
}

module.exports = {
  authenticate,
  authenticateInternal
};
