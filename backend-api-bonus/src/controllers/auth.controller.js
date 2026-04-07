const authService = require("../services/auth.service");

async function login(req, res, next) {
  try {
    const data = await authService.login({
      username: req.validatedBody.username,
      password: req.validatedBody.password,
      userAgent: req.get("user-agent") || null,
      ip: req.ip || null
    });

    return res.status(200).json({
      message: "Login successful",
      data
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  login
};
