import type { Route } from "+/route.home";
import { DashboardOverviewPage } from "~/client/pages/dashboard/overviewPage";
import { RouteAdapter } from "~/infra/adapters/routeAdapter";
import { getDashboardOverview } from "../factories/trafficMetrics/getTrafficSourceDashboardFactory";

export async function loader(args: Route.LoaderArgs) {
  const adaptedRoute = await RouteAdapter.adaptRoute(args);
  const dashboard = await getDashboardOverview.handle(adaptedRoute);
  return { dashboard };
}

export default function HomeRoute() {
  return <DashboardOverviewPage />;
}
