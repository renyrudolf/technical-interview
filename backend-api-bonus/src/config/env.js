const path = require("path");
const dotenv = require("dotenv");

dotenv.config();

function required(name, fallback = undefined) {
  const value = process.env[name] ?? fallback;
  if (value === undefined || value === null || value === "") {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

module.exports = {
  port: Number(process.env.PORT || 4000),
  nodeEnv: process.env.NODE_ENV || "development",
  frontendUrl: process.env.FRONTEND_URL || "http://localhost:5173",
  jwtSecret: required("JWT_SECRET", "super-secret-change-me"),
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "8h",
  sessionTtlHours: Number(process.env.SESSION_TTL_HOURS || 8),
  nodeRedBaseUrl: process.env.NODERED_BASE_URL || "http://localhost:1880",
  nodeRedProcessPath: process.env.NODERED_PROCESS_PATH || "/process",
  backendPublicUrl: process.env.BACKEND_PUBLIC_URL || "http://localhost:4000",
  internalApiKey: required("INTERNAL_API_KEY", "change-me"),
  databasePath: path.resolve(process.cwd(), process.env.DATABASE_PATH || "./data/workflow-platform.db")
};
