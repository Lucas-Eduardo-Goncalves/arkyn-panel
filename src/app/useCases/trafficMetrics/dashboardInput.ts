import type {
  MetricsPeriodKey,
  MetricsQuery,
  PathnameMetricsOrder,
} from "~/domain/gateways/trafficMetrics";

type DashboardInput = {
  trafficSourceId: string;
  period: MetricsPeriodKey;
  endpoints: PathnameMetricsOrder;
};

function toMetricsQuery(input: DashboardInput): MetricsQuery {
  return { trafficSourceId: input.trafficSourceId, period: input.period };
}

export { toMetricsQuery, type DashboardInput };
