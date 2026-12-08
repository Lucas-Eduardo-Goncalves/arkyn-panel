import { Badge } from "@arkyn/components/badge";
import { AlertOctagon, Gauge, Network, Percent, Smile, Timer } from "lucide-react";

import type { DashboardData } from "~/client/types/dashboardLoader";
import {
  apdexRating,
  compactNumber,
  formatLatency,
  formatPercentage,
} from "../utilities/format";
import { DeltaBadge } from "./deltaBadge";
import { StatCard } from "./statCard";

type KpiCardsProps = { overview: DashboardData["overview"] };

function KpiCards({ overview }: KpiCardsProps) {
  const { requests, errors, levels, latency, apdex, coverage } = overview;
  const rating = apdexRating(apdex.score);

  return (
    <div className="kpis">
      <StatCard
        label="Requests"
        icon={Network}
        value={compactNumber(requests.total)}
        badge={<DeltaBadge change={requests.change} goodWhen="neutral" />}
        detail={`${requests.perMinute.toLocaleString("en-US")} / min`}
      />

      <StatCard
        label="Error rate"
        icon={Percent}
        value={formatPercentage(errors.errorRate)}
        badge={
          <DeltaBadge change={errors.errorRateChange} unit="pp" goodWhen="down" />
        }
        detail={`4xx ${compactNumber(errors.client)} · 5xx ${compactNumber(errors.server)}`}
      />

      <StatCard
        label="Fatal errors"
        icon={AlertOctagon}
        value={compactNumber(levels.fatal)}
        badge={<DeltaBadge change={levels.fatalChange} goodWhen="down" />}
        detail={`${compactNumber(levels.warning)} warnings`}
      />

      <StatCard
        label="Avg. latency"
        icon={Timer}
        value={formatLatency(latency.avg)}
        badge={<DeltaBadge change={latency.avgChange} goodWhen="down" />}
        detail={`p95 ${formatLatency(latency.p95)}`}
      />

      <StatCard
        label="Apdex"
        icon={Smile}
        value={apdex.score === null ? "--" : apdex.score.toFixed(2)}
        badge={
          <Badge size="md" scheme={rating.scheme}>
            {rating.label}
          </Badge>
        }
        detail={`T = ${apdex.thresholdMs} ms`}
      />

      <StatCard
        label="Traffic users"
        icon={Gauge}
        value={compactNumber(coverage.uniqueTrafficUsers)}
        detail={`${coverage.activePathnames} endpoints · ${coverage.activeDomains} domains active`}
      />
    </div>
  );
}

export { KpiCards };
