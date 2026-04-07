const ApiError = require("../utils/apiError");

module.exports = function errorMiddleware(err, _req, res, _next) {
  const statusCode = err instanceof ApiError ? err.statusCode : 500;

  const payload = {
    message: err.message || "Internal server error"
  };

  if (err instanceof ApiError && err.details) {
    payload.details = err.details;
  }

  if (!(err instanceof ApiError)) {
    payload.details = { name: err.name };
  }

  return res.status(statusCode).json(payload);
};
