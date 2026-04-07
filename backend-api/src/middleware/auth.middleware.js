const { verifyAccessToken } = require("../utils/jwt");
const usersStore = require("../store/user.store");
const ApiError = require("../utils/apiError");

function authenticate(req, _res, next) {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    return next(new ApiError(401, "Missing or invalid authorization header"));
  }

  const token = header.slice("Bearer ".length);

  try {
    const decoded = verifyAccessToken(token);
    const user = usersStore.findById(decoded.userId);

    if (!user) {
      return next(new ApiError(401, "User no longer exists"));
    }

    req.user = {
      id: user.id,
      username: user.username,
      role: user.role
    };

    return next();
  } catch (_error) {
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
