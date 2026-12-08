import { Badge } from "@arkyn/components/badge";
import { styled } from "@linaria/react";

import { BarList } from "~/client/components/charts/barList";
import { chartColors } from "~/client/components/charts/chartUtils";
import { SegmentedBar } from "~/client/components/charts/segmentedBar";
import { methodBadge } from "~/client/pages/httpTraffics/utilities/methodBadge";
import { statusBadge } from "~/client/pages/httpTraffics/utilities/statusBadge";
import type { DashboardData } from "~/client/types/dashboardLoader";
import { Panel } from "../styles";
import {
  apdexRating,
  compactNumber,
  formatLatency,
  formatPercentage,
} from "../utilities/format";

const CodeList = styled.ul`
  display: flex;
  flex-direction: column;
  list-style: none;
  margin: 0;
  padding: 0;

  li {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr 1fr;
    align-items: center;
    gap: 8px;
    padding: 6px 0;
    border-top: 1px solid var(--border);
    font-size: 13px;
    color: var(--text-body);
    font-variant-numeric: tabular-nums;
  }

  li.head {
    border-top: none;
    font-size: 12px;
    font-weight: 500;
    color: var(--text-muted);
  }

  li.empty {
    display: block;
    color: var(--text-muted);
  }
`;

const STATUS_CLASS_COLORS: Record<string, string> = {
  "1xx": "#94a3b8",
  "2xx": chartColors.good,
  "3xx": chartColors.series1,
  "4xx": chartColors.warning,
  "5xx": chartColors.critical,
};

type StatusCodesPanelProps = { statusCodes: DashboardData["statusCodes"] };

function StatusCodesPanel({ statusCodes }: StatusCodesPanelProps) {
  return (
    <Panel>
      <header>
        <div>
          <h2>Status codes</h2>
          <p>{compactNumber(statusCodes.total)} responses</p>
        </div>
      </header>

      <SegmentedBar
        ariaLabel="Responses by status class"
        segments={statusCodes.classes.map((item) => ({
          key: item.class,
          label: item.class,
          value: item.total,
          color: STATUS_CLASS_COLORS[item.class] ?? "#94a3b8",
        }))}
      />

      <CodeList aria-label="Most frequent status codes">
        <li className="head">
          <span>Status</span>
          <span>Requests</span>
          <span>Share</span>
          <span>Avg. latency</span>
        </li>
        {statusCodes.codes.slice(0, 12).map((code) => (
          <li key={code.status}>
            <span>{statusBadge(code.status)}</span>
            <span>{compactNumber(code.total)}</span>
            <span>{formatPercentage(code.percentage)}</span>
            <span>{formatLatency(code.avgLatency)}</span>
          </li>
        ))}
        {!statusCodes.codes.length && (
          <li className="empty">No responses in this period</li>
        )}
      </CodeList>
    </Panel>
  );
}

type MethodsPanelProps = { methods: DashboardData["methods"] };

function MethodsPanel({ methods }: MethodsPanelProps) {
  return (
    <Panel>
      <header>
        <div>
          <h2>Methods</h2>
          <p>Volume, error rate and latency per HTTP method</p>
        </div>
      </header>

      <BarList
        items={methods.methods.map((method) => ({
          key: method.method,
          label: methodBadge[method.method],
          value: method.total,
          valueLabel: compactNumber(method.total),
          detail: `${formatPercentage(method.errorRate)} errors · p95 ${formatLatency(method.p95Latency)}`,
        }))}
      />
    </Panel>
  );
}

type OverviewPanelProps = { overview: DashboardData["overview"] };

function LogLevelsPanel({ overview }: OverviewPanelProps) {
  return (
    <Panel>
      <header>
        <div>
          <h2>Log levels</h2>
          <p>Level reported by each record in the period</p>
        </div>
      </header>

      <SegmentedBar
        ariaLabel="Records by log level"
        segments={[
          {
            key: "info",
            label: "Info",
            value: overview.levels.info,
            color: chartColors.series1,
          },
          {
            key: "warning",
            label: "Warning",
            value: overview.levels.warning,
            color: chartColors.warning,
          },
          {
            key: "fatal",
            label: "Fatal",
            value: overview.levels.fatal,
            color: chartColors.critical,
          },
        ]}
      />
    </Panel>
  );
}

function ApdexPanel({ overview }: OverviewPanelProps) {
  const { apdex } = overview;
  const rating = apdexRating(apdex.score);

  return (
    <Panel>
      <header>
        <div>
          <h2>User satisfaction (Apdex)</h2>
          <p>
            Requests answered within {apdex.thresholdMs} ms are satisfied,
            within {apdex.thresholdMs * 4} ms tolerated
          </p>
        </div>
        <p>
          Score{" "}
          <strong>
            {apdex.score === null ? "--" : apdex.score.toFixed(2)}
          </strong>{" "}
          <Badge size="md" scheme={rating.scheme}>
            {rating.label}
          </Badge>
        </p>
      </header>

      <SegmentedBar
        ariaLabel="Requests by Apdex zone"
        segments={[
          {
            key: "satisfied",
            label: `Satisfied (≤ ${apdex.thresholdMs} ms)`,
            value: apdex.satisfied,
            color: chartColors.good,
          },
          {
            key: "tolerating",
            label: `Tolerating (≤ ${apdex.thresholdMs * 4} ms)`,
            value: apdex.tolerating,
            color: chartColors.warning,
          },
          {
            key: "frustrated",
            label: "Frustrated",
            value: apdex.frustrated,
            color: chartColors.critical,
          },
        ]}
      />
    </Panel>
  );
}

export { ApdexPanel, LogLevelsPanel, MethodsPanel, StatusCodesPanel };
