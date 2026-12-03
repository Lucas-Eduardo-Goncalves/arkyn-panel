import type { ZodType, z } from "zod";

import type {
  MetricsPeriodKey,
  MetricsQuery,
  PathnameMetricsOrder,
  TrafficMetricsGatewayDTO,
} from "~/domain/gateways/trafficMetrics";
import { HttpAdapter } from "../adapters/httpAdapter";
import { SchemaValidatorAdapter } from "../adapters/schemaValidatorAdapter";
import { storeMicroservice } from "../http/store";
import {
  externalDomainMetricsSchema,
  externalLatencyDistributionSchema,
  externalMethodMetricsSchema,
  externalPathnameMetricsSchema,
  externalStatusCodeMetricsSchema,
  externalTrafficHeatmapSchema,
  externalTrafficOverviewSchema,
  externalTrafficSourcesSummarySchema,
  externalTrafficSourceStatsSchema,
  externalTrafficTimelineSchema,
  externalTrafficUserMetricsSchema,
} from "../schemas/external/trafficMetrics";

class TrafficMetricsGateway implements TrafficMetricsGatewayDTO {
  private async fetchMetrics<T extends ZodType<any>>(
    path: string,
    query: Record<string, string | number>,
    schema: T,
    token: string
  ): Promise<z.infer<T>> {
    const searchParams = new URLSearchParams(
      Object.entries(query).map(([key, value]) => [key, String(value)])
    );

    const url = `/metrics${path}?${searchParams.toString()}`;

    const apiResponse = await storeMicroservice.get(url, { token });
    if (!apiResponse.success) throw HttpAdapter.badRequest(apiResponse.message);

    const schemaValidator = new SchemaValidatorAdapter(schema);
    return schemaValidator.validate(apiResponse.response);
  }

  getOverview({ trafficSourceId, period }: MetricsQuery, token: string) {
    return this.fetchMetrics(
      `/${trafficSourceId}/overview`,
      { period },
      externalTrafficOverviewSchema,
      token
    );
  }

  getTimeline({ trafficSourceId, period }: MetricsQuery, token: string) {
    return this.fetchMetrics(
      `/${trafficSourceId}/timeline`,
      { period },
      externalTrafficTimelineSchema,
      token
    );
  }

  getStatusCodes({ trafficSourceId, period }: MetricsQuery, token: string) {
    return this.fetchMetrics(
      `/${trafficSourceId}/status-codes`,
      { period },
      externalStatusCodeMetricsSchema,
      token
    );
  }

  getMethods({ trafficSourceId, period }: MetricsQuery, token: string) {
    return this.fetchMetrics(
      `/${trafficSourceId}/methods`,
      { period },
      externalMethodMetricsSchema,
      token
    );
  }

  getPathnames(
    query: MetricsQuery & { orderBy: PathnameMetricsOrder; limit: number },
    token: string
  ) {
    const { trafficSourceId, ...rest } = query;
    return this.fetchMetrics(
      `/${trafficSourceId}/pathnames`,
      rest,
      externalPathnameMetricsSchema,
      token
    );
  }

  getDomains({ trafficSourceId, period }: MetricsQuery, token: string) {
    return this.fetchMetrics(
      `/${trafficSourceId}/domains`,
      { period },
      externalDomainMetricsSchema,
      token
    );
  }

  getLatencyDistribution(
    { trafficSourceId, period }: MetricsQuery,
    token: string
  ) {
    return this.fetchMetrics(
      `/${trafficSourceId}/latency-distribution`,
      { period },
      externalLatencyDistributionSchema,
      token
    );
  }

  getHeatmap({ trafficSourceId, period }: MetricsQuery, token: string) {
    return this.fetchMetrics(
      `/${trafficSourceId}/heatmap`,
      { period },
      externalTrafficHeatmapSchema,
      token
    );
  }

  getTrafficUsers(query: MetricsQuery & { limit: number }, token: string) {
    const { trafficSourceId, ...rest } = query;
    return this.fetchMetrics(
      `/${trafficSourceId}/traffic-users`,
      rest,
      externalTrafficUserMetricsSchema,
      token
    );
  }

  getStats(trafficSourceId: string, token: string) {
    return this.fetchMetrics(
      `/${trafficSourceId}/stats`,
      {},
      externalTrafficSourceStatsSchema,
      token
    );
  }

  listTrafficSourcesSummary(period: MetricsPeriodKey, token: string) {
    return this.fetchMetrics(
      `/traffic-sources/summary`,
      { period },
      externalTrafficSourcesSummarySchema,
      token
    );
  }
}

export { TrafficMetricsGateway };
