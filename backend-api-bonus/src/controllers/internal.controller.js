const executionService = require("../services/execution.service");
const mapper = require("../services/execution.mapper");

async function updateExecutionStatus(req, res, next) {
  try {
    const normalizedUpdate = mapper.normalizeNodeRedStatus(req.validatedBody);
    const execution = await executionService.updateExecutionStatus(
      req.params.id,
      normalizedUpdate
    );

    return res.status(200).json({
      message: "Execution status updated successfully",
      data: mapper.toExecutionResponse(execution)
    });
  } catch (error) {
    return next(error);
  }
}

function health(_req, res) {
  return res.status(200).json({
    message: "Backend is healthy"
  });
}

module.exports = {
  updateExecutionStatus,
  health
};
