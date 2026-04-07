const { z } = require("zod");

const transformSchema = z.object({
  type: z.literal("transform"),
  payload: z.object({
    text: z.string().min(1, "payload.text is required")
  })
});

const validateSchema = z.object({
  type: z.literal("validate"),
  payload: z.object({
    name: z.string().min(1).optional(),
    email: z.string().email().optional(),
    metadata: z.record(z.any()).optional()
  }).refine(
    (value) => value.name || value.email || value.metadata,
    "payload must include at least one of: name, email, metadata"
  )
});

const externalCallSchema = z.object({
  type: z.literal("external-call"),
  payload: z.object({
    resourceId: z.string().min(1, "payload.resourceId is required"),
    delayMs: z.number().int().min(500).max(10000).optional()
  })
});

const createExecutionSchema = z.discriminatedUnion("type", [
  transformSchema,
  validateSchema,
  externalCallSchema
]);

const internalStatusSchema = z.object({
  status: z.enum([
    "pending",
    "processing",
    "waiting",
    "completed",
    "failed",
    "cancelled"
  ]),
  step: z.string().min(1, "step is required"),
  progress: z.number().min(0).max(100).optional(),
  result: z.any().nullable().optional(),
  error: z.string().nullable().optional()
});

module.exports = {
  createExecutionSchema,
  internalStatusSchema
};
