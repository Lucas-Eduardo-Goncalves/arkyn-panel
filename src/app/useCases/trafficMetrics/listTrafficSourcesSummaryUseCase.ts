import type {
  MetricsPeriodKey,
  TrafficMetricsGatewayDTO,
} from "~/domain/gateways/trafficMetrics";

type InputProps = { period: MetricsPeriodKey };

class ListTrafficSourcesSummaryUseCase {
  constructor(private trafficMetricsGateway: TrafficMetricsGatewayDTO) {}

  async execute(input: InputProps, token: string) {
    const summary = await this.trafficMetricsGateway.listTrafficSourcesSummary(
      input.period,
      token
    );

    // Indexed by traffic source id so cards can look their counters up.
    const byTrafficSourceId = Object.fromEntries(
      summary.trafficSources.map((item) => [item.trafficSourceId, item])
    );

    return { period: summary.period, byTrafficSourceId };
  }
}

export { ListTrafficSourcesSummaryUseCase };
