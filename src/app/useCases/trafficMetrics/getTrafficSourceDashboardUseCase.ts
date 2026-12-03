import type {
  MetricsPeriodKey,
  PathnameMetricsOrder,
  TrafficMetricsGatewayDTO,
} from "~/domain/gateways/trafficMetrics";

type InputProps = {
  trafficSourceId: string;
  period: MetricsPeriodKey;
  endpoints: PathnameMetricsOrder;
};

const TOP_ENDPOINTS = 10;
const TOP_TRAFFIC_USERS = 8;

class GetTrafficSourceDashboardUseCase {
  constructor(private trafficMetricsGateway: TrafficMetricsGatewayDTO) {}

  async execute(input: InputProps, token: string) {
    const query = {
      trafficSourceId: input.trafficSourceId,
      period: input.period,
    };

    const gateway = this.trafficMetricsGateway;

    const [
      overview,
      timeline,
      statusCodes,
      methods,
      pathnames,
      domains,
      latencyDistribution,
      heatmap,
      trafficUsers,
    ] = await Promise.all([
      gateway.getOverview(query, token),
      gateway.getTimeline(query, token),
      gateway.getStatusCodes(query, token),
      gateway.getMethods(query, token),
      gateway.getPathnames(
        { ...query, orderBy: input.endpoints, limit: TOP_ENDPOINTS },
        token
      ),
      gateway.getDomains(query, token),
      gateway.getLatencyDistribution(query, token),
      // A weekly pattern needs at least a week of data, whatever the period.
      gateway.getHeatmap({ ...query, period: "7d" }, token),
      gateway.getTrafficUsers({ ...query, limit: TOP_TRAFFIC_USERS }, token),
    ]);

    return {
      period: input.period,
      endpointsOrder: input.endpoints,
      overview,
      timeline,
      statusCodes,
      methods,
      pathnames,
      domains,
      latencyDistribution,
      heatmap,
      trafficUsers,
    };
  }
}

export { GetTrafficSourceDashboardUseCase };
