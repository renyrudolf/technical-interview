const executionService = require("../services/execution.service");
const mapper = require("../services/execution.mapper");

async function createExecution(req, res, next) {
  try {
    const execution = await executionService.createExecution({
      user: req.user,
      input: req.validatedBody
    });

    return res.status(201).json({
      message: "Execution created successfully",
      data: {
        executionId: execution.id,
        status: execution.status,
        step: execution.step
      }
    });
  } catch (error) {
    return next(error);
  }
}

async function getExecutionById(req, res, next) {
  try {
    const execution = await executionService.getExecutionById(req.params.id);
    executionService.assertExecutionAccess(execution, req.user);

    return res.status(200).json({
      message: "Execution retrieved successfully",
      data: mapper.toExecutionResponse(execution)
    });
  } catch (error) {
    return next(error);
  }
}

async function listExecutions(req, res, next) {
  try {
    const executions = (await executionService.listExecutionsForUser(req.user)).map(
      mapper.toExecutionListItem
    );

    return res.status(200).json({
      message: "Executions retrieved successfully",
      data: executions
    });
  } catch (error) {
    return next(error);
  }
}

async function cancelExecution(req, res, next) {
  try {
    const execution = await executionService.cancelExecution(req.params.id, req.user);

    return res.status(200).json({
      message: "Execution cancelled successfully",
      data: mapper.toExecutionResponse(execution)
    });
  } catch (error) {
    return next(error);
  }
}

async function retryExecution(req, res, next) {
  try {
    const execution = await executionService.retryExecution(req.params.id, req.user);

    return res.status(200).json({
      message: "Execution retry scheduled successfully",
      data: mapper.toExecutionResponse(execution)
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  createExecution,
  getExecutionById,
  listExecutions,
  cancelExecution,
  retryExecution
};
