import { styled } from "@linaria/react";

import { ColumnChart } from "~/client/components/charts/columnChart";
import { chartColors } from "~/client/components/charts/chartUtils";
import { LineChart } from "~/client/components/charts/lineChart";
import type { DashboardData } from "~/client/types/dashboardLoader";
import { Panel } from "../styles";
import { formatLatency, formatPercentage } from "../utilities/format";

const Percentiles = styled.dl`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
  margin: 0;

  div {
    padding: 8px 10px;
    border-radius: 6px;
    background-color: var(--card-foreground-primary);
    border: 1px solid var(--border);
  }

  dt {
    font-size: 11px;
    color: var(--text-muted);
    text-transform: uppercase;
  }

  dd {
    margin: 0;
    font-size: 14px;
    font-weight: 600;
    color: var(--text-heading);
    font-variant-numeric: tabular-nums;
  }
`;

type LatencySectionProps = {
  timeline: DashboardData["timeline"];
  overview: DashboardData["overview"];
  latencyDistribution: DashboardData["latencyDistribution"];
};

function LatencySection(props: LatencySectionProps) {
  const { timeline, overview, latencyDistribution } = props;
  const { latency } = overview;

  return (
    <div className="row">
      <Panel>
        <header>
          <div>
            <h2>Latency over time</h2>
            <p>Average and 95th percentile response time per interval</p>
          </div>
        </header>

        <LineChart
          ariaLabel="Average and p95 latency over time"
          formatValue={formatLatency}
          series={[
            { key: "avg", label: "Average", color: chartColors.series1 },
            { key: "p95", label: "p95", color: chartColors.series2 },
          ]}
          data={timeline.buckets.map((bucket) => ({
            label: bucket.label,
            tooltipLabel: bucket.fullLabel,
            values: { avg: bucket.avgLatency, p95: bucket.p95Latency },
          }))}
        />
      </Panel>

      <Panel>
        <header>
          <div>
            <h2>Latency distribution</h2>
            <p>Share of requests by response time</p>
          </div>
        </header>

        <Percentiles>
          <div>
            <dt>p50</dt>
            <dd>{formatLatency(latency.p50)}</dd>
          </div>
          <div>
            <dt>p95</dt>
            <dd>{formatLatency(latency.p95)}</dd>
          </div>
          <div>
            <dt>p99</dt>
            <dd>{formatLatency(latency.p99)}</dd>
          </div>
          <div>
            <dt>max</dt>
            <dd>{formatLatency(latency.max)}</dd>
          </div>
        </Percentiles>

        <ColumnChart
          ariaLabel="Requests by latency range"
          height={180}
          formatValue={(value) => `${Math.round(value)}%`}
          series={[{ key: "share", label: "Requests", color: chartColors.series1 }]}
          data={latencyDistribution.buckets.map((bucket) => ({
            label: bucket.label.replace(/\s/g, ""),
            tooltipLabel: `${bucket.label} · ${bucket.total.toLocaleString("en-US")} requests · ${formatPercentage(bucket.cumulativePercentage)} cumulative`,
            values: { share: bucket.percentage },
          }))}
        />
      </Panel>
    </div>
  );
}

export { LatencySection };
