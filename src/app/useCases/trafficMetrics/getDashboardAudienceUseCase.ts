import type { TrafficMetricsGatewayDTO } from "~/domain/gateways/trafficMetrics";
import { type DashboardInput, toMetricsQuery } from "./dashboardInput";

const TOP_TRAFFIC_USERS = 10;

// "Audience" tab: who calls the API and when.
class GetDashboardAudienceUseCase {
  constructor(private trafficMetricsGateway: TrafficMetricsGatewayDTO) {}

  async execute(input: DashboardInput, token: string) {
    const query = toMetricsQuery(input);

    const [trafficUsers, heatmap] = await Promise.all([
      this.trafficMetricsGateway.getTrafficUsers(
        { ...query, limit: TOP_TRAFFIC_USERS },
        token
      ),
      // A weekly pattern needs at least a week of data, whatever the period.
      this.trafficMetricsGateway.getHeatmap({ ...query, period: "7d" }, token),
    ]);

    return { period: input.period, trafficUsers, heatmap };
  }
}

export { GetDashboardAudienceUseCase };
