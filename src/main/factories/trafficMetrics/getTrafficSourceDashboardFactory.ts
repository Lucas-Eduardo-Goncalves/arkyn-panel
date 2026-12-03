import { GetTrafficSourceDashboardUseCase } from "~/app/useCases/trafficMetrics/getTrafficSourceDashboardUseCase";
import { GetTrafficSourceDashboardController } from "~/infra/controllers/trafficMetrics/getTrafficSourceDashboardController";
import { TrafficMetricsGateway } from "~/infra/gateways/trafficMetrics";

const trafficMetricsGateway = new TrafficMetricsGateway();

const getTrafficSourceDashboardUseCase = new GetTrafficSourceDashboardUseCase(
  trafficMetricsGateway
);

const getTrafficSourceDashboardController =
  new GetTrafficSourceDashboardController(getTrafficSourceDashboardUseCase);

const getTrafficSourceDashboard = {
  handle: getTrafficSourceDashboardController.handle.bind(
    getTrafficSourceDashboardController
  ),
};

export { getTrafficSourceDashboard };
