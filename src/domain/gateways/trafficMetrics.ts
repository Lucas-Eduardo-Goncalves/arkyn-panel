import type {
  ExternalDomainMetrics,
  ExternalLatencyDistribution,
  ExternalMethodMetrics,
  ExternalPathnameMetrics,
  ExternalStatusCodeMetrics,
  ExternalTrafficHeatmap,
  ExternalTrafficOverview,
  ExternalTrafficSourcesSummary,
  ExternalTrafficSourceStats,
  ExternalTrafficTimeline,
  ExternalTrafficUserMetrics,
} from "~/infra/schemas/external/trafficMetrics";

type MetricsPeriodKey = "1h" | "24h" | "7d" | "30d";
type PathnameMetricsOrder = "requests" | "errors" | "errorRate" | "latency";

type MetricsQuery = {
  trafficSourceId: string;
  period: MetricsPeriodKey;
};

type TrafficMetricsGatewayDTO = {
  getOverview: (
    query: MetricsQuery,
    token: string
  ) => Promise<ExternalTrafficOverview>;
  getTimeline: (
    query: MetricsQuery,
    token: string
  ) => Promise<ExternalTrafficTimeline>;
  getStatusCodes: (
    query: MetricsQuery,
    token: string
  ) => Promise<ExternalStatusCodeMetrics>;
  getMethods: (
    query: MetricsQuery,
    token: string
  ) => Promise<ExternalMethodMetrics>;
  getPathnames: (
    query: MetricsQuery & { orderBy: PathnameMetricsOrder; limit: number },
    token: string
  ) => Promise<ExternalPathnameMetrics>;
  getDomains: (
    query: MetricsQuery,
    token: string
  ) => Promise<ExternalDomainMetrics>;
  getLatencyDistribution: (
    query: MetricsQuery,
    token: string
  ) => Promise<ExternalLatencyDistribution>;
  getHeatmap: (
    query: MetricsQuery,
    token: string
  ) => Promise<ExternalTrafficHeatmap>;
  getTrafficUsers: (
    query: MetricsQuery & { limit: number },
    token: string
  ) => Promise<ExternalTrafficUserMetrics>;
  getStats: (
    trafficSourceId: string,
    token: string
  ) => Promise<ExternalTrafficSourceStats>;
  listTrafficSourcesSummary: (
    period: MetricsPeriodKey,
    token: string
  ) => Promise<ExternalTrafficSourcesSummary>;
};

export type {
  MetricsPeriodKey,
  MetricsQuery,
  PathnameMetricsOrder,
  TrafficMetricsGatewayDTO,
};
