import type { Route } from "+/route.httpTraffics";
import { HttpTrafficsPage } from "~/client/pages/httpTraffics";
import { RouteAdapter } from "~/infra/adapters/routeAdapter";
import { listHttpTrafficFilterOptions } from "../factories/httpTraffic/listHttpTrafficFilterOptionsFactory";
import { listHttpTraffics } from "../factories/httpTraffic/listHttpTrafficsFactory";
import { listHttpTrafficRecord } from "../factories/httpTrafficRecord/listHttpTrafficRecordFactory";

export async function loader(args: Route.LoaderArgs) {
  const adaptedRoute = await RouteAdapter.adaptRoute(args);

  const [httpTraffics, filterOptions, httpTrafficRecord] = await Promise.all([
    listHttpTraffics.handle(adaptedRoute),
    listHttpTrafficFilterOptions.handle(adaptedRoute),
    adaptedRoute.query.httpTrafficId
      ? listHttpTrafficRecord.handle(adaptedRoute)
      : null,
  ]);

  return { httpTraffics, filterOptions, httpTrafficRecord };
}

export default function HttpTrafficsRoute() {
  return <HttpTrafficsPage />;
}
