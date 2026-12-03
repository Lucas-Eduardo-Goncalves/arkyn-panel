import { Activity, Gauge, LayoutGrid, Route, Users } from "lucide-react";
import { Link, Outlet, useLocation, useParams, useSearchParams } from "react-router";

import { LineTitle } from "~/client/components/lineTitle";
import { PeriodSelector } from "~/client/pages/dashboard/components/periodSelector";
import { periodLabels } from "~/client/pages/dashboard/utilities/format";
import type { MetricsPeriodKey } from "~/domain/gateways/trafficMetrics";
import { Container, Tabs } from "./styles";

const TABS = [
  { path: "", label: "Overview", icon: LayoutGrid },
  { path: "/metrics/performance", label: "Performance", icon: Gauge },
  { path: "/metrics/responses", label: "Responses", icon: Activity },
  { path: "/metrics/endpoints", label: "Endpoints", icon: Route },
  { path: "/metrics/audience", label: "Audience", icon: Users },
];

function isPeriod(value: string | null): value is MetricsPeriodKey {
  return value !== null && value in periodLabels;
}

// Shared header of the dashboard tabs. The period lives in the URL, so it is
// kept when switching tabs and each tab loader only fetches what it renders.
function DashboardLayout() {
  const { trafficSourceId } = useParams();
  const { pathname } = useLocation();
  const [searchParams] = useSearchParams();

  const rawPeriod = searchParams.get("period");
  const period: MetricsPeriodKey = isPeriod(rawPeriod) ? rawPeriod : "24h";
  const baseUrl = `/traffic-sources/${trafficSourceId}`;
  const query = isPeriod(rawPeriod) ? `?period=${rawPeriod}` : "";

  return (
    <>
      <Container>
        <LineTitle title="Dashboard">
          <span className="range">{periodLabels[period]}</span>
          <PeriodSelector value={period} />
        </LineTitle>

        <Tabs aria-label="Dashboard sections">
          {TABS.map(({ path, label, icon: Icon }) => {
            const to = baseUrl + path;
            const isActive = pathname.replace(/\/$/, "") === to;

            return (
              <Link
                key={path}
                to={to + query}
                className={isActive ? "active" : ""}
                aria-current={isActive ? "page" : undefined}
                prefetch="intent"
                preventScrollReset
              >
                <Icon /> {label}
              </Link>
            );
          })}
        </Tabs>
      </Container>

      <Outlet />
    </>
  );
}

export { DashboardLayout };
