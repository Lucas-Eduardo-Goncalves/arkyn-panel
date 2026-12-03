import { ListTrafficSourcesSummaryUseCase } from "~/app/useCases/trafficMetrics/listTrafficSourcesSummaryUseCase";
import { ListTrafficSourcesSummaryController } from "~/infra/controllers/trafficMetrics/listTrafficSourcesSummaryController";
import { TrafficMetricsGateway } from "~/infra/gateways/trafficMetrics";

const trafficMetricsGateway = new TrafficMetricsGateway();

const listTrafficSourcesSummaryUseCase = new ListTrafficSourcesSummaryUseCase(
  trafficMetricsGateway
);

const listTrafficSourcesSummaryController =
  new ListTrafficSourcesSummaryController(listTrafficSourcesSummaryUseCase);

const listTrafficSourcesSummary = {
  handle: listTrafficSourcesSummaryController.handle.bind(
    listTrafficSourcesSummaryController
  ),
};

export { listTrafficSourcesSummary };
