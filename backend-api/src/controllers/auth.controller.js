const authService = require("../services/auth.service");

function login(req, res, next) {
  try {
    const result = authService.login(req.validatedBody);

    return res.status(200).json({
      message: "Login successful",
      data: result
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  login
};
