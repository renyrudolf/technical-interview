const { z } = require("zod");
const { EXECUTION_STATUS } = require("../config/constants");

const executionCreateSchema = z.object({
  type: z.enum(["transform", "validate", "external-call"]),
  payload: z.record(z.any()).default({})
});

const executionStatusUpdateSchema = z.object({
  status: z.enum([
    EXECUTION_STATUS.PENDING,
    EXECUTION_STATUS.PROCESSING,
    EXECUTION_STATUS.WAITING,
    EXECUTION_STATUS.COMPLETED,
    EXECUTION_STATUS.FAILED,
    EXECUTION_STATUS.CANCELLED
  ]),
  step: z.string().min(1),
  progress: z.number().min(0).max(100).optional(),
  result: z.any().nullable().optional(),
  error: z.string().nullable().optional()
});

module.exports = {
  executionCreateSchema,
  executionStatusUpdateSchema
};
