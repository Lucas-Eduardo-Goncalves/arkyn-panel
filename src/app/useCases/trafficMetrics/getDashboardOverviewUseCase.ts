import type { TrafficMetricsGatewayDTO } from "~/domain/gateways/trafficMetrics";
import { type DashboardInput, toMetricsQuery } from "./dashboardInput";

// "Overview" tab: health, KPIs, the requests timeline and stored logs.
class GetDashboardOverviewUseCase {
  constructor(private trafficMetricsGateway: TrafficMetricsGatewayDTO) {}

  async execute(input: DashboardInput, token: string) {
    const query = toMetricsQuery(input);

    const [overview, timeline, stats] = await Promise.all([
      this.trafficMetricsGateway.getOverview(query, token),
      this.trafficMetricsGateway.getTimeline(query, token),
      this.trafficMetricsGateway.getStats(input.trafficSourceId, token),
    ]);

    return { period: input.period, overview, timeline, stats };
  }
}

export { GetDashboardOverviewUseCase };
