import type { Route } from "+/route.metricsResponses";
import { DashboardResponsesPage } from "~/client/pages/dashboard/responsesPage";
import { RouteAdapter } from "~/infra/adapters/routeAdapter";
import { getDashboardResponses } from "../factories/trafficMetrics/getTrafficSourceDashboardFactory";

export async function loader(args: Route.LoaderArgs) {
  const adaptedRoute = await RouteAdapter.adaptRoute(args);
  const dashboard = await getDashboardResponses.handle(adaptedRoute);
  return { dashboard };
}

export default function MetricsResponsesRoute() {
  return <DashboardResponsesPage />;
}
