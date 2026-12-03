import { useLoaderData } from "react-router";

import type { DashboardAudienceLoader } from "~/client/types/dashboardLoader";
import { TrafficUsersPanel } from "./components/audiencePanels";
import { WeeklyPattern } from "./components/weeklyPattern";
import { Container } from "./styles";

function DashboardAudiencePage() {
  const { dashboard } = useLoaderData<DashboardAudienceLoader>();

  return (
    <Container>
      <TrafficUsersPanel trafficUsers={dashboard.trafficUsers} />
      <WeeklyPattern heatmap={dashboard.heatmap} />
    </Container>
  );
}

export { DashboardAudiencePage };
