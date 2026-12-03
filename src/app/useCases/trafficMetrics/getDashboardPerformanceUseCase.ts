import type { TrafficMetricsGatewayDTO } from "~/domain/gateways/trafficMetrics";
import { type DashboardInput, toMetricsQuery } from "./dashboardInput";

// "Performance" tab: latency percentiles, latency over time, distribution and Apdex.
class GetDashboardPerformanceUseCase {
  constructor(private trafficMetricsGateway: TrafficMetricsGatewayDTO) {}

  async execute(input: DashboardInput, token: string) {
    const query = toMetricsQuery(input);

    const [overview, timeline, latencyDistribution] = await Promise.all([
      this.trafficMetricsGateway.getOverview(query, token),
      this.trafficMetricsGateway.getTimeline(query, token),
      this.trafficMetricsGateway.getLatencyDistribution(query, token),
    ]);

    return { period: input.period, overview, timeline, latencyDistribution };
  }
}

export { GetDashboardPerformanceUseCase };
