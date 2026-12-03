import type { Route } from "+/route.home";
import { DashboardPage } from "~/client/pages/dashboard";
import { RouteAdapter } from "~/infra/adapters/routeAdapter";
import { getTrafficSourceDashboard } from "../factories/trafficMetrics/getTrafficSourceDashboardFactory";

export async function loader(args: Route.LoaderArgs) {
  const adaptedRoute = await RouteAdapter.adaptRoute(args);
  const dashboard = await getTrafficSourceDashboard.handle(adaptedRoute);
  return { dashboard };
}

export default function HomeRoute() {
  return <DashboardPage />;
}
