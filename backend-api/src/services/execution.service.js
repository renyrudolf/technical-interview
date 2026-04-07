const { v4: uuidv4 } = require("uuid");
const executionStore = require("../store/execution.store");
const ApiError = require("../utils/apiError");
const nodeRedService = require("./nodeRed.service");
const mapper = require("./execution.mapper");
const { EXECUTION_STATUS, FINAL_STATUSES, ROLES } = require("../config/constants");

function now() {
  return new Date().toISOString();
}

function createHistoryEvent({ status, step, progress, error = null }) {
  return {
    at: now(),
    status,
    step,
    progress,
    error
  };
}

function createExecution({ user, input }) {
  const execution = {
    id: uuidv4(),
    userId: user.id,
    username: user.username,
    userRole: user.role,
    type: input.type,
    payload: input.payload,
    status: EXECUTION_STATUS.PENDING,
    step: "created",
    progress: 0,
    result: null,
    error: null,
    createdAt: now(),
    updatedAt: now(),
    history: [
      createHistoryEvent({
        status: EXECUTION_STATUS.PENDING,
        step: "created",
        progress: 0
      })
    ]
  };

  executionStore.insert(execution);

  setImmediate(async () => {
    try {
      updateExecutionStatus(execution.id, {
        status: EXECUTION_STATUS.PENDING,
        step: "queued-for-node-red",
        progress: 5,
        result: null,
        error: null
      });

      const immediateNodeRedResponse = await nodeRedService.dispatchExecution(
        executionStore.findById(execution.id)
      );

      // If Node-RED returns a final response immediately, keep the backend in sync.
      if (
        immediateNodeRedResponse &&
        immediateNodeRedResponse.status &&
        immediateNodeRedResponse.step
      ) {
        updateExecutionStatus(execution.id, mapper.normalizeNodeRedStatus(immediateNodeRedResponse));
      }
    } catch (error) {
      updateExecutionStatus(execution.id, {
        status: EXECUTION_STATUS.FAILED,
        step: "node-red-dispatch-failed",
        progress: 100,
        result: null,
        error:
          error.response?.data?.message ||
          error.message ||
          "Failed to dispatch execution to Node-RED"
      });
    }
  });

  return execution;
}

function getExecutionById(id) {
  const execution = executionStore.findById(id);

  if (!execution) {
    throw new ApiError(404, "Execution not found");
  }

  return execution;
}

function assertExecutionAccess(execution, user) {
  if (user.role === ROLES.ADMIN) {
    return execution;
  }

  if (execution.userId !== user.id) {
    throw new ApiError(403, "You do not have access to this execution");
  }

  return execution;
}

function listExecutionsForUser(user) {
  const executions =
    user.role === ROLES.ADMIN
      ? executionStore.findAll()
      : executionStore.findByUserId(user.id);

  return executions;
}

function updateExecutionStatus(id, update) {
  const existing = executionStore.findById(id);

  if (!existing) {
    throw new ApiError(404, "Execution not found");
  }

  const nextStatus = update.status ?? existing.status;
  const nextStep = update.step ?? existing.step;
  const nextProgress =
    typeof update.progress === "number" ? update.progress : existing.progress;
  const nextResult =
    Object.prototype.hasOwnProperty.call(update, "result")
      ? update.result
      : existing.result;
  const nextError =
    Object.prototype.hasOwnProperty.call(update, "error")
      ? update.error
      : existing.error;

  // Keep final states stable except when retrying explicitly.
  if (FINAL_STATUSES.has(existing.status) && update.force !== true) {
    return existing;
  }

  const updated = executionStore.update(id, {
    ...existing,
    status: nextStatus,
    step: nextStep,
    progress: nextProgress,
    result: nextResult,
    error: nextError,
    updatedAt: now(),
    history: [
      ...existing.history,
      createHistoryEvent({
        status: nextStatus,
        step: nextStep,
        progress: nextProgress,
        error: nextError
      })
    ]
  });

  return updated;
}

function cancelExecution(id, user) {
  const execution = getExecutionById(id);

  if (user.role !== ROLES.ADMIN) {
    throw new ApiError(403, "Only admins can cancel executions");
  }

  if (FINAL_STATUSES.has(execution.status)) {
    throw new ApiError(400, "Execution is already in a final state");
  }

  return updateExecutionStatus(id, {
    status: EXECUTION_STATUS.CANCELLED,
    step: "cancelled-by-admin",
    progress: execution.progress,
    result: execution.result,
    error: "Execution cancelled by admin",
    force: true
  });
}

function retryExecution(id, user) {
  const execution = getExecutionById(id);

  if (user.role !== ROLES.ADMIN) {
    throw new ApiError(403, "Only admins can retry executions");
  }

  if (
    execution.status !== EXECUTION_STATUS.FAILED &&
    execution.status !== EXECUTION_STATUS.CANCELLED
  ) {
    throw new ApiError(400, "Only failed or cancelled executions can be retried");
  }

  const resetExecution = executionStore.update(id, {
    ...execution,
    status: EXECUTION_STATUS.PENDING,
    step: "retry-requested",
    progress: 0,
    result: null,
    error: null,
    updatedAt: now(),
    history: [
      ...execution.history,
      createHistoryEvent({
        status: EXECUTION_STATUS.PENDING,
        step: "retry-requested",
        progress: 0,
        error: null
      })
    ]
  });

  setImmediate(async () => {
    try {
      const immediateNodeRedResponse = await nodeRedService.dispatchExecution(
        executionStore.findById(id)
      );

      if (
        immediateNodeRedResponse &&
        immediateNodeRedResponse.status &&
        immediateNodeRedResponse.step
      ) {
        updateExecutionStatus(id, mapper.normalizeNodeRedStatus(immediateNodeRedResponse));
      }
    } catch (error) {
      updateExecutionStatus(id, {
        status: EXECUTION_STATUS.FAILED,
        step: "node-red-retry-dispatch-failed",
        progress: 100,
        result: null,
        error:
          error.response?.data?.message ||
          error.message ||
          "Failed to dispatch retry to Node-RED",
        force: true
      });
    }
  });

  return resetExecution;
}

module.exports = {
  createExecution,
  getExecutionById,
  assertExecutionAccess,
  listExecutionsForUser,
  updateExecutionStatus,
  cancelExecution,
  retryExecution
};
