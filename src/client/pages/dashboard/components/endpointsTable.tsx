import { Badge } from "@arkyn/components/badge";
import { IconButton } from "@arkyn/components/iconButton";
import { TableBody } from "@arkyn/components/tableBody";
import { TableContainer } from "@arkyn/components/tableContainer";
import { TableHeader } from "@arkyn/components/tableHeader";
import { ArrowRight } from "lucide-react";
import { useNavigate, useParams } from "react-router";

import type { PathnameMetricsOrder } from "~/domain/gateways/trafficMetrics";
import type { DashboardData } from "~/client/types/dashboardLoader";
import { Panel } from "../styles";
import {
  compactNumber,
  errorRateScheme,
  formatLatency,
  formatOrigin,
  formatPercentage,
} from "../utilities/format";
import { QuerySwitcher } from "./periodSelector";

const ORDER_OPTIONS: { value: PathnameMetricsOrder; label: string }[] = [
  { value: "requests", label: "Busiest" },
  { value: "errors", label: "Most errors" },
  { value: "errorRate", label: "Highest error rate" },
  { value: "latency", label: "Slowest (p95)" },
];

type EndpointsTableProps = {
  pathnames: DashboardData["pathnames"];
  order: PathnameMetricsOrder;
};

function EndpointsTable({ pathnames, order }: EndpointsTableProps) {
  const navigate = useNavigate();
  const params = useParams();

  function goToPathnames(domainId: string) {
    navigate(`/traffic-sources/${params.trafficSourceId}/domains/${domainId}/pathnames`);
  }

  return (
    <Panel>
      <header>
        <div>
          <h2>Endpoints</h2>
          <p>Top {pathnames.pathnames.length || 20} pathnames in the period</p>
        </div>
        <QuerySwitcher
          name="endpoints"
          value={order}
          ariaLabel="Endpoints ordering"
          options={ORDER_OPTIONS}
        />
      </header>

      <TableContainer>
        <TableHeader>
          <th>Endpoint</th>
          <th>Requests</th>
          <th>Error rate</th>
          <th>4xx / 5xx</th>
          <th>Avg.</th>
          <th>p95</th>
          <th>Last seen</th>
          <th>Actions</th>
        </TableHeader>

        <TableBody emptyMessage="No endpoints received traffic in this period">
          {pathnames.pathnames.map((pathname) => (
            <tr key={pathname.pathnameId}>
              <td>
                <p className="code">{pathname.pathname}</p>
                <small className="muted">
                  {formatOrigin(pathname.protocol, pathname.domain)}
                </small>
              </td>
              <td>{compactNumber(pathname.totalRequests)}</td>
              <td>
                <Badge size="md" scheme={errorRateScheme(pathname.errorRate)}>
                  {formatPercentage(pathname.errorRate)}
                </Badge>
              </td>
              <td>
                {compactNumber(pathname.clientErrors)} / {compactNumber(pathname.serverErrors)}
              </td>
              <td>{formatLatency(pathname.avgLatency)}</td>
              <td>{formatLatency(pathname.p95Latency)}</td>
              <td>{pathname.lastSeenAt ?? "--"}</td>
              <td>
                <IconButton
                  aria-label="Open domain pathnames"
                  icon={ArrowRight}
                  variant="invisible"
                  onClick={() => goToPathnames(pathname.domainId)}
                />
              </td>
            </tr>
          ))}
        </TableBody>
      </TableContainer>
    </Panel>
  );
}

export { EndpointsTable };
