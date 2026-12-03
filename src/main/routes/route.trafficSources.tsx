import type { Route } from "+/route.trafficSources";
import { TrafficSourcesPage } from "~/client/pages/trafficSources";
import { DecodeActionAdapter } from "~/infra/adapters/decodeAction";
import { ErrorHandlerAdapter } from "~/infra/adapters/errorHandlerAdapter";
import { HttpAdapter } from "~/infra/adapters/httpAdapter";
import { RouteAdapter } from "~/infra/adapters/routeAdapter";
import {
  acceptInvite,
  listReceivedInvites,
  rejectInvite,
} from "../factories/sharedTrafficSource/sharedTrafficSourceFactory";
import { listTrafficSourcesSummary } from "../factories/trafficMetrics/listTrafficSourcesSummaryFactory";
import { createTrafficSource } from "../factories/trafficSource/createTrafficSourceFactory";
import { deleteTrafficSource } from "../factories/trafficSource/deleteTrafficSourceFactory";
import { listTrafficSources } from "../factories/trafficSource/listTrafficSourcesFactory";
import { updateTrafficSource } from "../factories/trafficSource/updateTrafficSourceFactory";

export async function loader(args: Route.LoaderArgs) {
  const adaptedRoute = await RouteAdapter.adaptRoute(args);

  // Metrics are a nice-to-have on the listing: if they fail, cards fall
  // back to "--" instead of breaking the page.
  // Same for pending invites: an error there must not hide the listing.
  const [trafficSources, metricsSummary, pendingInvites] = await Promise.all([
    listTrafficSources.handle(adaptedRoute),
    listTrafficSourcesSummary.handle(adaptedRoute).catch((error) => {
      if (error instanceof Response) throw error;
      return null;
    }),
    listReceivedInvites.handle(adaptedRoute).catch((error) => {
      if (error instanceof Response) throw error;
      return [];
    }),
  ]);

  return { trafficSources, metricsSummary, pendingInvites };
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
      case "acceptInvite":
        return await acceptInvite.handle(adaptedRoute);
      case "rejectInvite":
        return await rejectInvite.handle(adaptedRoute);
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
