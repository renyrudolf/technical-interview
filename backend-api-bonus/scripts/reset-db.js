const path = require("path");
const fs = require("fs");

const dbPath = process.env.DATABASE_PATH
  ? path.resolve(process.cwd(), process.env.DATABASE_PATH)
  : path.resolve(process.cwd(), "data", "workflow-platform.db");

if (fs.existsSync(dbPath)) {
  fs.unlinkSync(dbPath);
  console.log(`Deleted database: ${dbPath}`);
} else {
  console.log(`Database does not exist: ${dbPath}`);
}
