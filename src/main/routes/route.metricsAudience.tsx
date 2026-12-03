import type { Route } from "+/route.metricsAudience";
import { DashboardAudiencePage } from "~/client/pages/dashboard/audiencePage";
import { RouteAdapter } from "~/infra/adapters/routeAdapter";
import { getDashboardAudience } from "../factories/trafficMetrics/getTrafficSourceDashboardFactory";

export async function loader(args: Route.LoaderArgs) {
  const adaptedRoute = await RouteAdapter.adaptRoute(args);
  const dashboard = await getDashboardAudience.handle(adaptedRoute);
  return { dashboard };
}

export default function MetricsAudienceRoute() {
  return <DashboardAudiencePage />;
}
