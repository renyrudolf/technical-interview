function toExecutionResponse(execution) {
  return {
    id: execution.id,
    userId: execution.userId,
    requestedBy: {
      id: execution.userId,
      username: execution.username,
      role: execution.userRole
    },
    type: execution.type,
    payload: execution.payload,
    status: execution.status,
    step: execution.step,
    progress: execution.progress,
    result: execution.result,
    error: execution.error,
    createdAt: execution.createdAt,
    updatedAt: execution.updatedAt,
    history: execution.history
  };
}

function toExecutionListItem(execution) {
  return {
    id: execution.id,
    userId: execution.userId,
    username: execution.username,
    userRole: execution.userRole,
    type: execution.type,
    status: execution.status,
    step: execution.step,
    progress: execution.progress,
    createdAt: execution.createdAt,
    updatedAt: execution.updatedAt,
    error: execution.error
  };
}

function toNodeRedRequest(execution, statusUrl) {
  return {
    executionId: execution.id,
    type: execution.type,
    payload: execution.payload,
    requestedBy: {
      userId: execution.userId,
      username: execution.username,
      role: execution.userRole
    },
    callback: {
      statusUrl
    }
  };
}

function normalizeNodeRedStatus(payload) {
  return {
    status: payload.status,
    step: payload.step,
    progress: typeof payload.progress === "number" ? payload.progress : undefined,
    result: payload.result ?? null,
    error: payload.error ?? null
  };
}

module.exports = {
  toExecutionResponse,
  toExecutionListItem,
  toNodeRedRequest,
  normalizeNodeRedStatus
};
