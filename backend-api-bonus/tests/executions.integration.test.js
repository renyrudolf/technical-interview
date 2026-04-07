jest.mock("../src/services/nodeRed.service", () => ({
  dispatchExecution: jest.fn(async () => null)
}));

const request = require("supertest");
const { setupFreshApp, loginAs, waitForAsyncJobs, closeDatabase } = require("./helpers");

describe("execution routes", () => {
  let app;
  let adminToken;
  let userToken;

  beforeEach(async () => {
    app = await setupFreshApp();
    adminToken = await loginAs(app, "admin", "admin123");
    userToken = await loginAs(app, "user", "user123");
  });

  afterAll(async () => {
    await closeDatabase();
  });

  test("POST /executions requires authentication", async () => {
    const response = await request(app)
      .post("/executions")
      .send({ type: "transform", payload: { text: "hello" } });

    expect(response.statusCode).toBe(401);
  });

  test("user sees only their own executions while admin sees all", async () => {
    const userCreate = await request(app)
      .post("/executions")
      .set("Authorization", `Bearer ${userToken}`)
      .send({ type: "transform", payload: { text: "owned by user" } });

    const adminCreate = await request(app)
      .post("/executions")
      .set("Authorization", `Bearer ${adminToken}`)
      .send({ type: "validate", payload: { email: "a@example.com" } });

    expect(userCreate.statusCode).toBe(201);
    expect(adminCreate.statusCode).toBe(201);

    await waitForAsyncJobs();

    const userList = await request(app)
      .get("/executions")
      .set("Authorization", `Bearer ${userToken}`);

    const adminList = await request(app)
      .get("/executions")
      .set("Authorization", `Bearer ${adminToken}`);

    expect(userList.statusCode).toBe(200);
    expect(adminList.statusCode).toBe(200);

    expect(userList.body.data).toHaveLength(1);
    expect(adminList.body.data.length).toBeGreaterThanOrEqual(2);

    expect(userList.body.data[0].userRole).toBe("User");
  });

  test("user cannot access another user's execution", async () => {
    const adminCreate = await request(app)
      .post("/executions")
      .set("Authorization", `Bearer ${adminToken}`)
      .send({ type: "transform", payload: { text: "admin only" } });

    const executionId = adminCreate.body.data.executionId;
    await waitForAsyncJobs();

    const response = await request(app)
      .get(`/executions/${executionId}`)
      .set("Authorization", `Bearer ${userToken}`);

    expect(response.statusCode).toBe(403);
    expect(response.body.message).toBe("You do not have access to this execution");
  });
});
