const request = require("supertest");
const { setupFreshApp, closeDatabase } = require("./helpers");

describe("auth routes", () => {
  let app;

  beforeEach(async () => {
    app = await setupFreshApp();
  });

  afterAll(async () => {
    await closeDatabase();
  });

  test("POST /auth/login authenticates demo admin", async () => {
    const response = await request(app)
      .post("/auth/login")
      .send({ username: "admin", password: "admin123" });

    expect(response.statusCode).toBe(200);
    expect(response.body.data.user.username).toBe("admin");
    expect(response.body.data.user.role).toBe("Admin");
    expect(response.body.data.token).toBeTruthy();
    expect(response.body.data.expiresAt).toBeTruthy();
  });

  test("POST /auth/login rejects invalid credentials", async () => {
    const response = await request(app)
      .post("/auth/login")
      .send({ username: "admin", password: "wrong" });

    expect(response.statusCode).toBe(401);
    expect(response.body.message).toBe("Invalid username or password");
  });
});
