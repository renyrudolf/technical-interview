const usersStore = require("../store/user.store");
const ApiError = require("../utils/apiError");
const { signAccessToken } = require("../utils/jwt");

function login({ username, password }) {
  const user = usersStore.findByUsername(username);

  if (!user || user.password !== password) {
    throw new ApiError(401, "Invalid username or password");
  }

  const token = signAccessToken({
    userId: user.id,
    role: user.role
  });

  return {
    token,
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
