import type { Route } from "+/route.trafficSources";
import { TrafficSourcesPage } from "~/client/pages/trafficSources";
import { DecodeActionAdapter } from "~/infra/adapters/decodeAction";
import { ErrorHandlerAdapter } from "~/infra/adapters/errorHandlerAdapter";
import { HttpAdapter } from "~/infra/adapters/httpAdapter";
import { RouteAdapter } from "~/infra/adapters/routeAdapter";
import { listTrafficSourcesSummary } from "../factories/trafficMetrics/listTrafficSourcesSummaryFactory";
import { createTrafficSource } from "../factories/trafficSource/createTrafficSourceFactory";
import { deleteTrafficSource } from "../factories/trafficSource/deleteTrafficSourceFactory";
import { listTrafficSources } from "../factories/trafficSource/listTrafficSourcesFactory";
import { updateTrafficSource } from "../factories/trafficSource/updateTrafficSourceFactory";

export async function loader(args: Route.LoaderArgs) {
  const adaptedRoute = await RouteAdapter.adaptRoute(args);

  // Metrics are a nice-to-have on the listing: if they fail, cards fall
  // back to "--" instead of breaking the page.
  const [trafficSources, metricsSummary] = await Promise.all([
    listTrafficSources.handle(adaptedRoute),
    listTrafficSourcesSummary.handle(adaptedRoute).catch((error) => {
      if (error instanceof Response) throw error;
      return null;
    }),
  ]);

  return { trafficSources, metricsSummary };
}

export async function action(args: Route.ActionArgs) {
  const adaptedRoute = await RouteAdapter.adaptRoute(args);
  const _action = await DecodeActionAdapter.decode(adaptedRoute.request);

  try {
    switch (_action) {
      case "createTrafficSource":
        return await createTrafficSource.handle(adaptedRoute);
      case "updateTrafficSource":
        return await updateTrafficSource.handle(adaptedRoute);
      case "deleteTrafficSource":
        return await deleteTrafficSource.handle(adaptedRoute);
      default:
        throw HttpAdapter.notImplemented("Action not implemented");
    }
  } catch (error) {
    return ErrorHandlerAdapter.handle(error);
  }
}

export default function TrafficSourcesRoute() {
  return <TrafficSourcesPage />;
}
