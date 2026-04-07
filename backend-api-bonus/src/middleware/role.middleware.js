const ApiError = require("../utils/apiError");

function requireRole(...roles) {
  return (req, _res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return next(new ApiError(403, "You are not allowed to perform this action"));
    }

    return next();
  };
}

module.exports = {
  requireRole
};
