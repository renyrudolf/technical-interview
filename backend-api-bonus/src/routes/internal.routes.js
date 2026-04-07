const express = require("express");
const internalController = require("../controllers/internal.controller");
const { authenticateInternal } = require("../middleware/auth.middleware");
const { validateBody } = require("../middleware/validate.middleware");
const {
  executionStatusUpdateSchema
} = require("../validation/execution.validation");

const router = express.Router();

router.get("/health", internalController.health);
router.post(
  "/executions/:id/status",
  authenticateInternal,
  validateBody(executionStatusUpdateSchema),
  internalController.updateExecutionStatus
);

module.exports = router;
