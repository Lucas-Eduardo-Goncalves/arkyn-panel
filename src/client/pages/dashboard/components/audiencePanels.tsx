import { Badge } from "@arkyn/components/badge";
import { TableBody } from "@arkyn/components/tableBody";
import { TableContainer } from "@arkyn/components/tableContainer";
import { TableHeader } from "@arkyn/components/tableHeader";

import { BarList } from "~/client/components/charts/barList";
import { chartColors } from "~/client/components/charts/chartUtils";
import { SegmentedBar } from "~/client/components/charts/segmentedBar";
import type { DashboardData } from "~/client/types/dashboardLoader";
import { Panel } from "../styles";
import {
  compactNumber,
  errorRateScheme,
  formatLatency,
  formatPercentage,
} from "../utilities/format";

const protocolBadge = {
  http: (
    <Badge size="md" scheme="warning">
      HTTP
    </Badge>
  ),
  https: (
    <Badge size="md" scheme="success">
      HTTPS
    </Badge>
  ),
};

type DomainsPanelProps = { domains: DashboardData["domains"] };

function DomainsPanel({ domains }: DomainsPanelProps) {
  return (
    <Panel>
      <header>
        <div>
          <h2>Domains</h2>
          <p>Traffic share and health per domain</p>
        </div>
      </header>

      <TableContainer>
        <TableHeader>
          <th>Domain</th>
          <th>Protocol</th>
          <th>Requests</th>
          <th>Error rate</th>
          <th>Endpoints</th>
          <th>p95</th>
        </TableHeader>
        <TableBody emptyMessage="No domains received traffic in this period">
          {domains.domains.map((domain) => (
            <tr key={domain.domainId}>
              <td>
                <p className="code">{domain.domain}</p>
                <small className="muted">
                  Last seen {domain.lastSeenAt ?? "--"}
                </small>
              </td>
              <td>{protocolBadge[domain.protocol]}</td>
              <td>
                {compactNumber(domain.totalRequests)}{" "}
                <small className="muted">
                  ({formatPercentage(domain.share)})
                </small>
              </td>
              <td>
                <Badge size="md" scheme={errorRateScheme(domain.errorRate)}>
                  {formatPercentage(domain.errorRate)}
                </Badge>
              </td>
              <td>{domain.activePathnames}</td>
              <td>{formatLatency(domain.p95Latency)}</td>
            </tr>
          ))}
        </TableBody>
      </TableContainer>
    </Panel>
  );
}

type TrafficUsersPanelProps = { trafficUsers: DashboardData["trafficUsers"] };

function TrafficUsersPanel({ trafficUsers }: TrafficUsersPanelProps) {
  return (
    <Panel>
      <header>
        <div>
          <h2>Traffic users</h2>
          <p>
            {compactNumber(trafficUsers.uniqueTrafficUsers)} identified users ·{" "}
            {formatPercentage(trafficUsers.authenticatedPercentage)} of requests
            authenticated
          </p>
        </div>
      </header>

      <SegmentedBar
        ariaLabel="Authenticated vs anonymous requests"
        segments={[
          {
            key: "authenticated",
            label: "Authenticated",
            value: trafficUsers.authenticatedRequests,
            color: chartColors.series1,
          },
          {
            key: "anonymous",
            label: "Anonymous",
            value: trafficUsers.anonymousRequests,
            color: "#94a3b8",
          },
        ]}
      />

      <BarList
        emptyMessage="No identified users in this period"
        items={trafficUsers.users.map((user) => ({
          key: user.trafficUserId,
          label: (
            <span className="code" title={user.trafficUserId}>
              {user.trafficUserId.length > 13
                ? `${user.trafficUserId.slice(0, 8)}…${user.trafficUserId.slice(-4)}`
                : user.trafficUserId}
            </span>
          ),
          value: user.totalRequests,
          valueLabel: compactNumber(user.totalRequests),
          detail: `${formatPercentage(user.errorRate)} errors · ${formatLatency(user.avgLatency)}`,
        }))}
      />
    </Panel>
  );
}

export { DomainsPanel, TrafficUsersPanel };
