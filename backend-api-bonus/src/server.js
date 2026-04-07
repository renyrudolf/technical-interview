const app = require("./app");
const env = require("./config/env");
const { initDatabase } = require("./db/client");

async function bootstrap() {
  await initDatabase();

  app.listen(env.port, () => {
    console.log(`Backend API listening on http://localhost:${env.port}`);
    console.log("Demo users:");
    console.log("admin / admin123");
    console.log("user / user123");
  });
}

bootstrap().catch((error) => {
  console.error("Failed to start backend", error);
  process.exit(1);
});
