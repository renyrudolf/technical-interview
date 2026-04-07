const { get } = require("../db/client");
const { hydrateUserRow } = require("../db/hydrate");

async function findById(id) {
  const row = await get("SELECT * FROM users WHERE id = ?", [id]);
  return hydrateUserRow(row);
}

async function findByUsername(username) {
  const row = await get("SELECT * FROM users WHERE username = ?", [username]);
  return hydrateUserRow(row);
}

module.exports = {
  findById,
  findByUsername
};
