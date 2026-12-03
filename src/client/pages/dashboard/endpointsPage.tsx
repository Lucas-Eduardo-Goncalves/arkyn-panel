import { useLoaderData } from "react-router";

import type { DashboardEndpointsLoader } from "~/client/types/dashboardLoader";
import { DomainsPanel } from "./components/audiencePanels";
import { EndpointsTable } from "./components/endpointsTable";
import { Container } from "./styles";

function DashboardEndpointsPage() {
  const { dashboard } = useLoaderData<DashboardEndpointsLoader>();

  return (
    <Container>
      <EndpointsTable
        pathnames={dashboard.pathnames}
        order={dashboard.endpointsOrder}
      />
      <DomainsPanel domains={dashboard.domains} />
    </Container>
  );
}

export { DashboardEndpointsPage };
