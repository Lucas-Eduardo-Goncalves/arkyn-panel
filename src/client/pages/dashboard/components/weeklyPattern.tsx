import { Heatmap } from "~/client/components/charts/heatmap";
import type { DashboardData } from "~/client/types/dashboardLoader";
import { Panel } from "../styles";
import { compactNumber } from "../utilities/format";

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

type WeeklyPatternProps = { heatmap: DashboardData["heatmap"] };

function WeeklyPattern({ heatmap }: WeeklyPatternProps) {
  const { busiest } = heatmap;

  return (
    <Panel>
      <header>
        <div>
          <h2>Weekly traffic pattern</h2>
          <p>Requests by weekday and hour over the last 7 days (your time zone)</p>
        </div>
        {busiest && (
          <p>
            Busiest slot: <strong>{WEEKDAYS[busiest.weekday]} {String(busiest.hour).padStart(2, "0")}:00</strong>{" "}
            ({compactNumber(busiest.totalRequests)} requests)
          </p>
        )}
      </header>

      <Heatmap cells={heatmap.cells} max={heatmap.max} />
    </Panel>
  );
}

export { WeeklyPattern };
