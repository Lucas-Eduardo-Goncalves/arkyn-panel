import type { TrafficMetricsGatewayDTO } from "~/domain/gateways/trafficMetrics";
import { type DashboardInput, toMetricsQuery } from "./dashboardInput";

const TOP_ENDPOINTS = 20;

// "Endpoints" tab: ranked pathnames and per-domain breakdown.
class GetDashboardEndpointsUseCase {
  constructor(private trafficMetricsGateway: TrafficMetricsGatewayDTO) {}

  async execute(input: DashboardInput, token: string) {
    const query = toMetricsQuery(input);

    const [pathnames, domains] = await Promise.all([
      this.trafficMetricsGateway.getPathnames(
        { ...query, orderBy: input.endpoints, limit: TOP_ENDPOINTS },
        token
      ),
      this.trafficMetricsGateway.getDomains(query, token),
    ]);

    return {
      period: input.period,
      endpointsOrder: input.endpoints,
      pathnames,
      domains,
    };
  }
}

export { GetDashboardEndpointsUseCase };
