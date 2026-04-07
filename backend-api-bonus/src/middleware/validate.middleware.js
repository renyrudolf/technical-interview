const ApiError = require("../utils/apiError");

function validateBody(schema) {
  return (req, _res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      return next(
        new ApiError(400, "Validation error", result.error.flatten())
      );
    }

    req.validatedBody = result.data;
    return next();
  };
}

module.exports = {
  validateBody
};
