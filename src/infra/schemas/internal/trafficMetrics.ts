import { z } from "zod";

const metricsPeriodSchema = z
  .enum(["1h", "24h", "7d", "30d"])
  .optional()
  .default("24h");

const getTrafficSourceDashboardSchema = z.object({
  trafficSourceId: z.uuid("Traffic source ID is required"),
  period: metricsPeriodSchema,
  endpoints: z
    .enum(["requests", "errors", "errorRate", "latency"])
    .optional()
    .default("requests"),
});

const listTrafficSourcesSummarySchema = z.object({
  period: metricsPeriodSchema,
});

export { getTrafficSourceDashboardSchema, listTrafficSourcesSummarySchema };
