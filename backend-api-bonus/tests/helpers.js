const request = require("supertest");
const { resetDatabase, closeDatabase } = require("../src/db/client");

async function setupFreshApp() {
  jest.resetModules();
  await resetDatabase();
  const app = require("../src/app");
  return app;
}

async function loginAs(app, username, password) {
  const response = await request(app)
    .post("/auth/login")
    .send({ username, password });

  return response.body.data.token;
}

async function waitForAsyncJobs(ms = 20) {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

module.exports = {
  setupFreshApp,
  loginAs,
  waitForAsyncJobs,
  closeDatabase
};
