const express = require("express");
const executionController = require("../controllers/execution.controller");
const { authenticate } = require("../middleware/auth.middleware");
const { validateBody } = require("../middleware/validate.middleware");
const { createExecutionSchema } = require("../validation/execution.validation");
const { requireRole } = require("../middleware/role.middleware");
const { ROLES } = require("../config/constants");

const router = express.Router();

router.use(authenticate);

router.post("/", validateBody(createExecutionSchema), executionController.createExecution);
router.get("/", executionController.listExecutions);
router.get("/:id", executionController.getExecutionById);

// Optional admin control routes
router.post("/:id/cancel", requireRole(ROLES.ADMIN), executionController.cancelExecution);
router.post("/:id/retry", requireRole(ROLES.ADMIN), executionController.retryExecution);

module.exports = router;
