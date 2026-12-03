import type { DashboardInput } from "~/app/useCases/trafficMetrics/dashboardInput";
import { GetDashboardAudienceUseCase } from "~/app/useCases/trafficMetrics/getDashboardAudienceUseCase";
import { GetDashboardEndpointsUseCase } from "~/app/useCases/trafficMetrics/getDashboardEndpointsUseCase";
import { GetDashboardOverviewUseCase } from "~/app/useCases/trafficMetrics/getDashboardOverviewUseCase";
import { GetDashboardPerformanceUseCase } from "~/app/useCases/trafficMetrics/getDashboardPerformanceUseCase";
import { GetDashboardResponsesUseCase } from "~/app/useCases/trafficMetrics/getDashboardResponsesUseCase";
import { GetTrafficSourceDashboardController } from "~/infra/controllers/trafficMetrics/getTrafficSourceDashboardController";
import { TrafficMetricsGateway } from "~/infra/gateways/trafficMetrics";
import type { RouteDTO } from "~/main/types/route";

const trafficMetricsGateway = new TrafficMetricsGateway();

function toHandler<Output>(useCase: {
  execute: (input: DashboardInput, token: string) => Promise<Output>;
}) {
  const controller = new GetTrafficSourceDashboardController(useCase);
  return { handle: (route: RouteDTO) => controller.handle(route) };
}

const getDashboardOverview = toHandler(
  new GetDashboardOverviewUseCase(trafficMetricsGateway)
);

const getDashboardPerformance = toHandler(
  new GetDashboardPerformanceUseCase(trafficMetricsGateway)
);

const getDashboardResponses = toHandler(
  new GetDashboardResponsesUseCase(trafficMetricsGateway)
);

const getDashboardEndpoints = toHandler(
  new GetDashboardEndpointsUseCase(trafficMetricsGateway)
);

const getDashboardAudience = toHandler(
  new GetDashboardAudienceUseCase(trafficMetricsGateway)
);

export {
  getDashboardAudience,
  getDashboardEndpoints,
  getDashboardOverview,
  getDashboardPerformance,
  getDashboardResponses,
};
