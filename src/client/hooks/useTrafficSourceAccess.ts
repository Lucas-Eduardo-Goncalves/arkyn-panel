import { useMatches } from "react-router";

import type { TrafficSourceLayoutLoader } from "~/client/types/trafficSourceLayoutLoader";
import { useLayout } from "./useLayout";

// Only the owner of a traffic source can change it. Everyone else who can
// open it (accepted collaborators) gets a read-only view. The store enforces
// the same rule, this hook only keeps the UI from offering actions that
// would be refused.
function useTrafficSourceAccess() {
  const { user } = useLayout();
  const matches = useMatches();

  const match = matches.find(
    (m) => m.id === "main/routes/layout.trafficSourceLayout"
  );
  if (!match) {
    throw new Error(
      "useTrafficSourceAccess must be used within TrafficSourceLayout"
    );
  }

  const { trafficSource } = match.loaderData as TrafficSourceLayoutLoader;
  const isOwner = user.id === trafficSource.userId;

  return { isOwner, isReadOnly: !isOwner };
}

export { useTrafficSourceAccess };
