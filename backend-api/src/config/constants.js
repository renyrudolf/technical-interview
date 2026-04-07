const ROLES = {
  ADMIN: "Admin",
  USER: "User"
};

const EXECUTION_STATUS = {
  PENDING: "pending",
  PROCESSING: "processing",
  WAITING: "waiting",
  COMPLETED: "completed",
  FAILED: "failed",
  CANCELLED: "cancelled"
};

const FINAL_STATUSES = new Set([
  EXECUTION_STATUS.COMPLETED,
  EXECUTION_STATUS.FAILED,
  EXECUTION_STATUS.CANCELLED
]);

const EXECUTION_TYPES = {
  TRANSFORM: "transform",
  VALIDATE: "validate",
  EXTERNAL_CALL: "external-call"
};

module.exports = {
  ROLES,
  EXECUTION_STATUS,
  FINAL_STATUSES,
  EXECUTION_TYPES
};
