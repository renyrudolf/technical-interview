const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const env = require("./config/env");

const authRoutes = require("./routes/auth.routes");
const executionRoutes = require("./routes/execution.routes");
const internalRoutes = require("./routes/internal.routes");

const notFoundMiddleware = require("./middleware/notFound.middleware");
const errorMiddleware = require("./middleware/error.middleware");

const app = express();

app.use(
  cors({
    origin: env.frontendUrl,
    credentials: true
  })
);

app.use(helmet());
app.use(morgan(env.nodeEnv === "test" ? "tiny" : "dev"));
app.use(express.json());

app.get("/health", (_req, res) => {
  res.status(200).json({
    message: "API is healthy"
  });
});

app.use("/auth", authRoutes);
app.use("/executions", executionRoutes);
app.use("/internal", internalRoutes);

app.use(notFoundMiddleware);
app.use(errorMiddleware);

module.exports = app;
