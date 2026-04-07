const { ROLES } = require("../config/constants");

const users = [
  {
    id: "u_admin",
    username: "admin",
    password: "admin123",
    role: ROLES.ADMIN
  },
  {
    id: "u_user",
    username: "user",
    password: "user123",
    role: ROLES.USER
  }
];

function findByUsername(username) {
  return users.find((user) => user.username === username) || null;
}

function findById(id) {
  return users.find((user) => user.id === id) || null;
}

module.exports = {
  findByUsername,
  findById
};
