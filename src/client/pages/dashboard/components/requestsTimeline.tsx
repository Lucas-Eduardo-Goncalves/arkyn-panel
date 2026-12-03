import { ColumnChart } from "~/client/components/charts/columnChart";
import { chartColors } from "~/client/components/charts/chartUtils";
import type { DashboardData } from "~/client/types/dashboardLoader";
import { Panel } from "../styles";
import { compactNumber } from "../utilities/format";

type RequestsTimelineProps = { timeline: DashboardData["timeline"] };

function RequestsTimeline({ timeline }: RequestsTimelineProps) {
  const { peak } = timeline;

  return (
    <Panel>
      <header>
        <div>
          <h2>Requests over time</h2>
          <p>
            Grouped every {timeline.period.bucketMinutes >= 60
              ? `${timeline.period.bucketMinutes / 60}h`
              : `${timeline.period.bucketMinutes} min`}{" "}
            by response outcome
          </p>
        </div>
        {peak && (
          <p>
            Peak: <strong>{compactNumber(peak.totalRequests)}</strong> at {peak.label}
          </p>
        )}
      </header>

      <ColumnChart
        ariaLabel="Requests over time by response outcome"
        height={240}
        series={[
          { key: "success", label: "Success (1xx–3xx)", color: chartColors.good },
          { key: "client", label: "Client errors (4xx)", color: chartColors.warning },
          { key: "server", label: "Server errors (5xx)", color: chartColors.critical },
        ]}
        data={timeline.buckets.map((bucket) => ({
          label: bucket.label,
          tooltipLabel: bucket.fullLabel,
          values: {
            success: bucket.successRequests,
            client: bucket.clientErrors,
            server: bucket.serverErrors,
          },
        }))}
      />
    </Panel>
  );
}

export { RequestsTimeline };
