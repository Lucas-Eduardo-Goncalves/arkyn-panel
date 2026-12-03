import { useLoaderData } from "react-router";

import type { DashboardPerformanceLoader } from "~/client/types/dashboardLoader";
import { LatencySection } from "./components/latencySection";
import { ApdexPanel } from "./components/responsePanels";
import { Container } from "./styles";

function DashboardPerformancePage() {
  const { dashboard } = useLoaderData<DashboardPerformanceLoader>();

  return (
    <Container>
      <LatencySection
        timeline={dashboard.timeline}
        overview={dashboard.overview}
        latencyDistribution={dashboard.latencyDistribution}
      />
      <ApdexPanel overview={dashboard.overview} />
    </Container>
  );
}

export { DashboardPerformancePage };
