import type { Route } from "+/route.metricsPerformance";
import { DashboardPerformancePage } from "~/client/pages/dashboard/performancePage";
import { RouteAdapter } from "~/infra/adapters/routeAdapter";
import { getDashboardPerformance } from "../factories/trafficMetrics/getTrafficSourceDashboardFactory";

export async function loader(args: Route.LoaderArgs) {
  const adaptedRoute = await RouteAdapter.adaptRoute(args);
  const dashboard = await getDashboardPerformance.handle(adaptedRoute);
  return { dashboard };
}

export default function MetricsPerformanceRoute() {
  return <DashboardPerformancePage />;
}
