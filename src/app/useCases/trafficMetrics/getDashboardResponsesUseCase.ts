import type { TrafficMetricsGatewayDTO } from "~/domain/gateways/trafficMetrics";
import { type DashboardInput, toMetricsQuery } from "./dashboardInput";

// "Responses" tab: status codes, HTTP methods and log levels.
class GetDashboardResponsesUseCase {
  constructor(private trafficMetricsGateway: TrafficMetricsGatewayDTO) {}

  async execute(input: DashboardInput, token: string) {
    const query = toMetricsQuery(input);

    const [overview, statusCodes, methods] = await Promise.all([
      this.trafficMetricsGateway.getOverview(query, token),
      this.trafficMetricsGateway.getStatusCodes(query, token),
      this.trafficMetricsGateway.getMethods(query, token),
    ]);

    return { period: input.period, overview, statusCodes, methods };
  }
}

export { GetDashboardResponsesUseCase };
