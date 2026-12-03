import { AlertOctagon, AlertTriangle, Cpu, Database, Network } from "lucide-react";

import type { DashboardData } from "~/client/types/dashboardLoader";
import { Panel } from "../styles";
import { compactNumber, formatLatency } from "../utilities/format";
import { StatCard } from "./statCard";

type StoredLogsProps = { stats: DashboardData["stats"] };

// Running counters kept by the store: what is in the database right now,
// independent of the selected period.
function StoredLogs({ stats }: StoredLogsProps) {
  const { httpTraffics, coreLogs } = stats;

  return (
    <Panel>
      <header>
        <div>
          <h2>Stored logs</h2>
          <p>
            Everything currently kept for this traffic source, regardless of the
            selected period
            {stats.updatedAt ? ` · updated ${stats.updatedAt}` : ""}
          </p>
        </div>
      </header>

      <div className="kpis">
        <StatCard
          label="Total logs"
          icon={Database}
          value={compactNumber(stats.totalLogs)}
          detail={`Last log: ${httpTraffics.lastAt ?? coreLogs.lastAt ?? "never"}`}
        />
        <StatCard
          label="Http traffics"
          icon={Network}
          value={compactNumber(httpTraffics.total)}
          detail={`${compactNumber(httpTraffics.info)} info · avg. ${formatLatency(httpTraffics.avgLatency)}`}
        />
        <StatCard
          label="Core logs"
          icon={Cpu}
          value={compactNumber(coreLogs.total)}
          detail={`${compactNumber(coreLogs.info)} info`}
        />
        <StatCard
          label="Warnings"
          icon={AlertTriangle}
          value={compactNumber(httpTraffics.warning + coreLogs.warning)}
          detail={`${compactNumber(httpTraffics.warning)} http · ${compactNumber(coreLogs.warning)} core`}
        />
        <StatCard
          label="Fatal"
          icon={AlertOctagon}
          value={compactNumber(httpTraffics.fatal + coreLogs.fatal)}
          detail={`${compactNumber(httpTraffics.fatal)} http · ${compactNumber(coreLogs.fatal)} core`}
        />
      </div>
    </Panel>
  );
}

export { StoredLogs };
