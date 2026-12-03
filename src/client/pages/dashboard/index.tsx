import { useLoaderData } from "react-router";

import { LineTitle } from "~/client/components/lineTitle";
import type { DashboardLoader } from "~/client/types/dashboardLoader";

import { AudienceSection } from "./components/audienceSection";
import { BreakdownSection } from "./components/breakdownSection";
import { EndpointsTable } from "./components/endpointsTable";
import { HealthBanner } from "./components/healthBanner";
import { KpiCards } from "./components/kpiCards";
import { LatencySection } from "./components/latencySection";
import { PeriodSelector } from "./components/periodSelector";
import { RequestsTimeline } from "./components/requestsTimeline";
import { WeeklyPattern } from "./components/weeklyPattern";
import { Container } from "./styles";
import { periodLabels } from "./utilities/format";

function DashboardPage() {
  const { dashboard } = useLoaderData<DashboardLoader>();
  const { overview } = dashboard;

  return (
    <Container>
      <LineTitle title="Dashboard">
        <small className="muted" style={{ fontSize: 13, color: "var(--text-muted)" }}>
          {periodLabels[dashboard.period]} · {overview.period.startDate} → {overview.period.endDate}
        </small>
        <PeriodSelector value={dashboard.period} />
      </LineTitle>

      <HealthBanner overview={overview} />
      <KpiCards overview={overview} />
      <RequestsTimeline timeline={dashboard.timeline} />
      <LatencySection
        timeline={dashboard.timeline}
        overview={overview}
        latencyDistribution={dashboard.latencyDistribution}
      />
      <BreakdownSection
        statusCodes={dashboard.statusCodes}
        methods={dashboard.methods}
        overview={overview}
      />
      <EndpointsTable pathnames={dashboard.pathnames} order={dashboard.endpointsOrder} />
      <AudienceSection domains={dashboard.domains} trafficUsers={dashboard.trafficUsers} />
      <WeeklyPattern heatmap={dashboard.heatmap} />
    </Container>
  );
}

export { DashboardPage };
