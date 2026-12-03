import type { Route } from "+/route.collaborators";
import { redirect } from "react-router";
import { CollaboratorsPage } from "~/client/pages/collaborators";
import { DecodeActionAdapter } from "~/infra/adapters/decodeAction";
import { ErrorHandlerAdapter } from "~/infra/adapters/errorHandlerAdapter";
import { HttpAdapter } from "~/infra/adapters/httpAdapter";
import { RouteAdapter } from "~/infra/adapters/routeAdapter";
import {
  inviteCollaborator,
  listCollaborators,
  removeShare,
} from "../factories/sharedTrafficSource/sharedTrafficSourceFactory";

export async function loader(args: Route.LoaderArgs) {
  const adaptedRoute = await RouteAdapter.adaptRoute(args);
  return await listCollaborators.handle(adaptedRoute);
}

export async function action(args: Route.ActionArgs) {
  const adaptedRoute = await RouteAdapter.adaptRoute(args);
  const _action = await DecodeActionAdapter.decode(adaptedRoute.request);

  try {
    switch (_action) {
      case "inviteCollaborator":
        return await inviteCollaborator.handle(adaptedRoute);
      case "removeCollaborator":
        return await removeShare.handle(adaptedRoute);
      case "leaveTrafficSource":
        // After leaving, this traffic source is no longer readable.
        await removeShare.handle(adaptedRoute);
        return redirect("/traffic-sources");
      default:
        throw HttpAdapter.notImplemented("Action not implemented");
    }
  } catch (error) {
    return ErrorHandlerAdapter.handle(error);
  }
}

export default function CollaboratorsRoute() {
  return <CollaboratorsPage />;
}
