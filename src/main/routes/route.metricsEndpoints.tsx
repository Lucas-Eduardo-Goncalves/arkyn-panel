import type { Route } from "+/route.metricsEndpoints";
import { DashboardEndpointsPage } from "~/client/pages/dashboard/endpointsPage";
import { RouteAdapter } from "~/infra/adapters/routeAdapter";
import { getDashboardEndpoints } from "../factories/trafficMetrics/getTrafficSourceDashboardFactory";

export async function loader(args: Route.LoaderArgs) {
  const adaptedRoute = await RouteAdapter.adaptRoute(args);
  const dashboard = await getDashboardEndpoints.handle(adaptedRoute);
  return { dashboard };
}

export default function MetricsEndpointsRoute() {
  return <DashboardEndpointsPage />;
}
