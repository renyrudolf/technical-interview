const { v4: uuidv4 } = require("uuid");
const executionStore = require("../store/execution.store");
const ApiError = require("../utils/apiError");
const nodeRedService = require("./nodeRed.service");
const mapper = require("./execution.mapper");
const auditService = require("./audit.service");
const { EXECUTION_STATUS, FINAL_STATUSES, ROLES } = require("../config/constants");
const { nowIso } = require("../utils/time");

function createHistoryEvent({ status, step, progress, error = null, result = null }) {
  return {
    at: nowIso(),
    status,
    step,
    progress,
    error,
    result
  };
}

async function createExecution({ user, input }) {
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
    createdAt: nowIso(),
    updatedAt: nowIso(),
    history: [
      createHistoryEvent({
        status: EXECUTION_STATUS.PENDING,
        step: "created",
        progress: 0
      })
    ]
  };

  await executionStore.insert(execution);
  await auditService.log({
    source: "backend",
    action: "execution-created",
    executionId: execution.id,
    userId: user.id,
    username: user.username,
    detail: `Created ${execution.type} execution`
  });

  setImmediate(async () => {
    try {
      await updateExecutionStatus(execution.id, {
        status: EXECUTION_STATUS.PENDING,
        step: "queued-for-node-red",
        progress: 5,
        result: null,
        error: null
      });

      const immediateNodeRedResponse = await nodeRedService.dispatchExecution(
        await executionStore.findById(execution.id)
      );

      if (
        immediateNodeRedResponse &&
        immediateNodeRedResponse.status &&
        immediateNodeRedResponse.step
      ) {
        await updateExecutionStatus(
          execution.id,
          mapper.normalizeNodeRedStatus(immediateNodeRedResponse)
        );
      }
    } catch (error) {
      await updateExecutionStatus(execution.id, {
        status: EXECUTION_STATUS.FAILED,
        step: "node-red-dispatch-failed",
        progress: 100,
        result: null,
        error:
          error.response?.data?.error ||
          error.response?.data?.message ||
          error.message ||
          "Failed to dispatch execution to Node-RED"
      });

      await auditService.log({
        source: "backend",
        action: "execution-dispatch-failed",
        level: "error",
        executionId: execution.id,
        userId: execution.userId,
        username: execution.username,
        detail: error.message
      });
    }
  });

  return execution;
}

async function getExecutionById(id) {
  const execution = await executionStore.findById(id);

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

async function listExecutionsForUser(user) {
  return user.role === ROLES.ADMIN
    ? executionStore.findAll()
    : executionStore.findByUserId(user.id);
}

async function updateExecutionStatus(id, update) {
  const existing = await executionStore.findById(id);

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

  if (FINAL_STATUSES.has(existing.status) && update.force !== true) {
    return existing;
  }

  const nextHistory = createHistoryEvent({
    status: nextStatus,
    step: nextStep,
    progress: nextProgress,
    error: nextError,
    result: nextResult
  });

  const updated = await executionStore.update(id, {
    ...existing,
    status: nextStatus,
    step: nextStep,
    progress: nextProgress,
    result: nextResult,
    error: nextError,
    updatedAt: nowIso(),
    history: [...existing.history, nextHistory]
  });

  await auditService.log({
    source: "backend",
    action: "execution-status-updated",
    executionId: id,
    userId: existing.userId,
    username: existing.username,
    detail: `${nextStatus} at ${nextStep}`,
    metadata: {
      progress: nextProgress
    }
  });

  return updated;
}

async function cancelExecution(id, user) {
  const execution = await getExecutionById(id);

  if (user.role !== ROLES.ADMIN) {
    throw new ApiError(403, "Only admins can cancel executions");
  }

  if (FINAL_STATUSES.has(execution.status)) {
    throw new ApiError(400, "Execution is already in a final state");
  }

  const updated = await updateExecutionStatus(id, {
    status: EXECUTION_STATUS.CANCELLED,
    step: "cancelled-by-admin",
    progress: execution.progress,
    result: execution.result,
    error: "Execution cancelled by admin",
    force: true
  });

  await auditService.log({
    source: "backend",
    action: "execution-cancelled",
    executionId: id,
    userId: user.id,
    username: user.username,
    detail: "Execution cancelled from backend API"
  });

  return updated;
}

async function retryExecution(id, user) {
  const execution = await getExecutionById(id);

  if (user.role !== ROLES.ADMIN) {
    throw new ApiError(403, "Only admins can retry executions");
  }

  if (
    execution.status !== EXECUTION_STATUS.FAILED &&
    execution.status !== EXECUTION_STATUS.CANCELLED
  ) {
    throw new ApiError(400, "Only failed or cancelled executions can be retried");
  }

  const resetExecution = await executionStore.update(id, {
    ...execution,
    status: EXECUTION_STATUS.PENDING,
    step: "retry-requested",
    progress: 0,
    result: null,
    error: null,
    updatedAt: nowIso(),
    history: [
      ...execution.history,
      createHistoryEvent({
        status: EXECUTION_STATUS.PENDING,
        step: "retry-requested",
        progress: 0,
        error: null,
        result: null
      })
    ]
  });

  await auditService.log({
    source: "backend",
    action: "execution-retry-requested",
    executionId: id,
    userId: user.id,
    username: user.username,
    detail: "Retry requested by admin"
  });

  setImmediate(async () => {
    try {
      await updateExecutionStatus(id, {
        status: EXECUTION_STATUS.PENDING,
        step: "queued-for-node-red",
        progress: 5,
        result: null,
        error: null,
        force: true
      });

      const immediateNodeRedResponse = await nodeRedService.dispatchExecution(
        await executionStore.findById(id)
      );

      if (
        immediateNodeRedResponse &&
        immediateNodeRedResponse.status &&
        immediateNodeRedResponse.step
      ) {
        await updateExecutionStatus(id, {
          ...mapper.normalizeNodeRedStatus(immediateNodeRedResponse),
          force: true
        });
      }
    } catch (error) {
      await updateExecutionStatus(id, {
        status: EXECUTION_STATUS.FAILED,
        step: "node-red-dispatch-failed",
        progress: 100,
        result: null,
        error:
          error.response?.data?.error ||
          error.response?.data?.message ||
          error.message ||
          "Failed to dispatch execution to Node-RED",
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
