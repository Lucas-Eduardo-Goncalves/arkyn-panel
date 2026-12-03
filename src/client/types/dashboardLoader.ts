import type {
  ExternalDomainMetrics,
  ExternalLatencyDistribution,
  ExternalMethodMetrics,
  ExternalPathnameMetrics,
  ExternalStatusCodeMetrics,
  ExternalTrafficHeatmap,
  ExternalTrafficOverview,
  ExternalTrafficSourceStats,
  ExternalTrafficTimeline,
  ExternalTrafficUserMetrics,
} from "~/infra/schemas/external/trafficMetrics";
import type { loader as audienceLoader } from "~/main/routes/route.metricsAudience";
import type { loader as endpointsLoader } from "~/main/routes/route.metricsEndpoints";
import type { loader as overviewLoader } from "~/main/routes/route.home";
import type { loader as performanceLoader } from "~/main/routes/route.metricsPerformance";
import type { loader as responsesLoader } from "~/main/routes/route.metricsResponses";

// Every metric block the dashboard tabs can render.
type DashboardData = {
  overview: ExternalTrafficOverview;
  timeline: ExternalTrafficTimeline;
  statusCodes: ExternalStatusCodeMetrics;
  methods: ExternalMethodMetrics;
  pathnames: ExternalPathnameMetrics;
  domains: ExternalDomainMetrics;
  latencyDistribution: ExternalLatencyDistribution;
  heatmap: ExternalTrafficHeatmap;
  trafficUsers: ExternalTrafficUserMetrics;
  stats: ExternalTrafficSourceStats;
};

type DashboardOverviewLoader = Awaited<ReturnType<typeof overviewLoader>>;
type DashboardPerformanceLoader = Awaited<ReturnType<typeof performanceLoader>>;
type DashboardResponsesLoader = Awaited<ReturnType<typeof responsesLoader>>;
type DashboardEndpointsLoader = Awaited<ReturnType<typeof endpointsLoader>>;
type DashboardAudienceLoader = Awaited<ReturnType<typeof audienceLoader>>;

export type {
  DashboardAudienceLoader,
  DashboardData,
  DashboardEndpointsLoader,
  DashboardOverviewLoader,
  DashboardPerformanceLoader,
  DashboardResponsesLoader,
};
