import { useLoaderData } from "react-router";

import type { DashboardOverviewLoader } from "~/client/types/dashboardLoader";
import { HealthBanner } from "./components/healthBanner";
import { KpiCards } from "./components/kpiCards";
import { RequestsTimeline } from "./components/requestsTimeline";
import { StoredLogs } from "./components/storedLogs";
import { Container } from "./styles";

function DashboardOverviewPage() {
  const { dashboard } = useLoaderData<DashboardOverviewLoader>();

  return (
    <Container>
      <HealthBanner overview={dashboard.overview} />
      <KpiCards overview={dashboard.overview} />
      <RequestsTimeline timeline={dashboard.timeline} />
      <StoredLogs stats={dashboard.stats} />
    </Container>
  );
}

export { DashboardOverviewPage };
