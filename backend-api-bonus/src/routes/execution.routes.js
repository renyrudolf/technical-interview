const express = require("express");
const executionController = require("../controllers/execution.controller");
const { authenticate } = require("../middleware/auth.middleware");
const { validateBody } = require("../middleware/validate.middleware");
const { executionCreateSchema } = require("../validation/execution.validation");

const router = express.Router();

router.use(authenticate);

router.post("/", validateBody(executionCreateSchema), executionController.createExecution);
router.get("/", executionController.listExecutions);
router.get("/:id", executionController.getExecutionById);
router.post("/:id/cancel", executionController.cancelExecution);
router.post("/:id/retry", executionController.retryExecution);

module.exports = router;
