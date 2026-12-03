import { z } from "zod";

// Non-strict on purpose: the store may add fields to metrics without
// breaking the panel.

const externalPeriodSchema = z.object({
  key: z.enum(["1h", "24h", "7d", "30d"]),
  bucketMinutes: z.number(),
  startDate: z.string(),
  endDate: z.string(),
});

const methodEnum = z.enum(["get", "post", "put", "delete", "patch"]);
const protocolEnum = z.enum(["http", "https"]);

const externalTrafficOverviewSchema = z.object({
  period: externalPeriodSchema,
  requests: z.object({
    total: z.number(),
    previousTotal: z.number(),
    change: z.number().nullable(),
    perMinute: z.number(),
    success: z.number(),
  }),
  errors: z.object({
    client: z.number(),
    server: z.number(),
    total: z.number(),
    errorRate: z.number(),
    serverErrorRate: z.number(),
    previousErrorRate: z.number(),
    errorRateChange: z.number().nullable(),
  }),
  levels: z.object({
    info: z.number(),
    warning: z.number(),
    fatal: z.number(),
    previousFatal: z.number(),
    fatalChange: z.number().nullable(),
  }),
  latency: z.object({
    avg: z.number(),
    p50: z.number(),
    p95: z.number(),
    p99: z.number(),
    max: z.number(),
    previousAvg: z.number(),
    avgChange: z.number().nullable(),
  }),
  apdex: z.object({
    score: z.number().nullable(),
    thresholdMs: z.number(),
    satisfied: z.number(),
    tolerating: z.number(),
    frustrated: z.number(),
  }),
  coverage: z.object({
    uniqueTrafficUsers: z.number(),
    activePathnames: z.number(),
    activeDomains: z.number(),
  }),
  lastTrafficAt: z.string().nullable(),
  health: z.object({
    status: z.enum(["idle", "healthy", "degraded", "critical"]),
    reasons: z.string().array(),
  }),
});

const externalTrafficTimelineSchema = z.object({
  period: externalPeriodSchema,
  buckets: z
    .object({
      bucket: z.number(),
      label: z.string(),
      fullLabel: z.string(),
      totalRequests: z.number(),
      successRequests: z.number(),
      clientErrors: z.number(),
      serverErrors: z.number(),
      info: z.number(),
      warning: z.number(),
      fatal: z.number(),
      avgLatency: z.number(),
      p95Latency: z.number(),
    })
    .array(),
  peak: z.object({ label: z.string(), totalRequests: z.number() }).nullable(),
});

const externalStatusCodeMetricsSchema = z.object({
  period: externalPeriodSchema,
  total: z.number(),
  classes: z
    .object({ class: z.string(), total: z.number(), percentage: z.number() })
    .array(),
  codes: z
    .object({
      status: z.number(),
      total: z.number(),
      percentage: z.number(),
      avgLatency: z.number(),
    })
    .array(),
});

const externalMethodMetricsSchema = z.object({
  period: externalPeriodSchema,
  total: z.number(),
  methods: z
    .object({
      method: methodEnum,
      total: z.number(),
      percentage: z.number(),
      clientErrors: z.number(),
      serverErrors: z.number(),
      errorRate: z.number(),
      avgLatency: z.number(),
      p95Latency: z.number(),
    })
    .array(),
});

const externalPathnameMetricsSchema = z.object({
  period: externalPeriodSchema,
  orderBy: z.enum(["requests", "errors", "errorRate", "latency"]),
  pathnames: z
    .object({
      pathnameId: z.string(),
      pathname: z.string(),
      domainId: z.string(),
      domain: z.string(),
      protocol: protocolEnum,
      totalRequests: z.number(),
      clientErrors: z.number(),
      serverErrors: z.number(),
      fatal: z.number(),
      errorRate: z.number(),
      avgLatency: z.number(),
      p95Latency: z.number(),
      maxLatency: z.number(),
      lastSeenAt: z.string().nullable(),
    })
    .array(),
});

const externalDomainMetricsSchema = z.object({
  period: externalPeriodSchema,
  total: z.number(),
  domains: z
    .object({
      domainId: z.string(),
      domain: z.string(),
      protocol: protocolEnum,
      totalRequests: z.number(),
      share: z.number(),
      clientErrors: z.number(),
      serverErrors: z.number(),
      errorRate: z.number(),
      activePathnames: z.number(),
      avgLatency: z.number(),
      p95Latency: z.number(),
      lastSeenAt: z.string().nullable(),
    })
    .array(),
});

const externalLatencyDistributionSchema = z.object({
  period: externalPeriodSchema,
  total: z.number(),
  buckets: z
    .object({
      label: z.string(),
      minMs: z.number(),
      maxMs: z.number().nullable(),
      total: z.number(),
      percentage: z.number(),
      cumulativePercentage: z.number(),
    })
    .array(),
});

const heatmapCellSchema = z.object({
  weekday: z.number(),
  hour: z.number(),
  totalRequests: z.number(),
});

const externalTrafficHeatmapSchema = z.object({
  period: externalPeriodSchema,
  total: z.number(),
  max: z.number(),
  busiest: heatmapCellSchema.nullable(),
  cells: heatmapCellSchema.array(),
});

const externalTrafficUserMetricsSchema = z.object({
  period: externalPeriodSchema,
  uniqueTrafficUsers: z.number(),
  authenticatedRequests: z.number(),
  anonymousRequests: z.number(),
  authenticatedPercentage: z.number(),
  users: z
    .object({
      trafficUserId: z.string(),
      totalRequests: z.number(),
      share: z.number(),
      clientErrors: z.number(),
      serverErrors: z.number(),
      errorRate: z.number(),
      avgLatency: z.number(),
      lastSeenAt: z.string().nullable(),
    })
    .array(),
});

const externalTrafficSourcesSummarySchema = z.object({
  period: externalPeriodSchema,
  trafficSources: z
    .object({
      trafficSourceId: z.string(),
      totalRequests: z.number(),
      clientErrors: z.number(),
      serverErrors: z.number(),
      fatal: z.number(),
      errorRate: z.number(),
      avgLatency: z.number(),
      lastTrafficAt: z.string().nullable(),
      // Logs currently stored (running counters); absent on older stores.
      stored: z
        .object({
          httpTraffics: z.number(),
          warning: z.number(),
          fatal: z.number(),
          coreLogs: z.number(),
        })
        .optional(),
    })
    .array(),
});

const externalLogLevelsSchema = {
  total: z.number(),
  info: z.number(),
  warning: z.number(),
  fatal: z.number(),
  lastAt: z.string().nullable(),
};

const externalTrafficSourceStatsSchema = z.object({
  trafficSourceId: z.string(),
  totalLogs: z.number(),
  httpTraffics: z.object({ ...externalLogLevelsSchema, avgLatency: z.number() }),
  coreLogs: z.object(externalLogLevelsSchema),
  updatedAt: z.string().nullable(),
});

type ExternalTrafficOverview = z.infer<typeof externalTrafficOverviewSchema>;
type ExternalTrafficTimeline = z.infer<typeof externalTrafficTimelineSchema>;
type ExternalStatusCodeMetrics = z.infer<typeof externalStatusCodeMetricsSchema>;
type ExternalMethodMetrics = z.infer<typeof externalMethodMetricsSchema>;
type ExternalPathnameMetrics = z.infer<typeof externalPathnameMetricsSchema>;
type ExternalDomainMetrics = z.infer<typeof externalDomainMetricsSchema>;
type ExternalLatencyDistribution = z.infer<
  typeof externalLatencyDistributionSchema
>;
type ExternalTrafficHeatmap = z.infer<typeof externalTrafficHeatmapSchema>;
type ExternalTrafficUserMetrics = z.infer<
  typeof externalTrafficUserMetricsSchema
>;
type ExternalTrafficSourcesSummary = z.infer<
  typeof externalTrafficSourcesSummarySchema
>;
type ExternalTrafficSourceStats = z.infer<
  typeof externalTrafficSourceStatsSchema
>;

export {
  externalDomainMetricsSchema,
  externalLatencyDistributionSchema,
  externalMethodMetricsSchema,
  externalPathnameMetricsSchema,
  externalStatusCodeMetricsSchema,
  externalTrafficHeatmapSchema,
  externalTrafficOverviewSchema,
  externalTrafficSourcesSummarySchema,
  externalTrafficSourceStatsSchema,
  externalTrafficTimelineSchema,
  externalTrafficUserMetricsSchema,
  type ExternalDomainMetrics,
  type ExternalTrafficSourceStats,
  type ExternalLatencyDistribution,
  type ExternalMethodMetrics,
  type ExternalPathnameMetrics,
  type ExternalStatusCodeMetrics,
  type ExternalTrafficHeatmap,
  type ExternalTrafficOverview,
  type ExternalTrafficSourcesSummary,
  type ExternalTrafficTimeline,
  type ExternalTrafficUserMetrics,
};
