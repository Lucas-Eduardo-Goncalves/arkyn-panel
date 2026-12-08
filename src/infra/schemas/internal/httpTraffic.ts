import { z } from "zod";
import { paginationSchema } from "./pagination";

const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

const optionalText = z
  .string()
  .trim()
  .optional()
  .transform((val) => val || undefined);

const listHttpTrafficsSchema = paginationSchema.extend({
  trafficSourceId: z.uuidv7(),
  id: z.uuidv7("Invalid log identifier").optional(),
  method: z.enum(["get", "post", "put", "delete", "patch"]).optional(),
  level: z.enum(["info", "warning", "fatal"]).optional(),
  protocol: z.enum(["https", "http"]).optional(),
  domainId: z.uuidv7().optional(),
  pathnameId: z.uuidv7().optional(),
  requestBodyPreview: optionalText,
  responseBodyPreview: optionalText,
  // Days (YYYY-MM-DD) in the user's timezone, see resolveLogPeriod.
  startDate: z.string().regex(DATE_REGEX).optional(),
  endDate: z.string().regex(DATE_REGEX).optional(),
  sort: z
    .enum(["createdAt", "elapsedTime", "status", "method", "level"])
    .optional(),
  status: z
    .string()
    .optional()
    .transform((val) => (val ? parseInt(val, 10) : undefined))
    .pipe(z.number().int().min(100).max(599).optional()),
});

export { listHttpTrafficsSchema };
