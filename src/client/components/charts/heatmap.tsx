import { styled } from "@linaria/react";
import { useState } from "react";

import { chartColors, compactNumber, sequentialBlue } from "./chartUtils";

type HeatmapCell = { weekday: number; hour: number; totalRequests: number };

type HeatmapProps = {
  cells: HeatmapCell[];
  max: number;
};

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;

  .caption {
    min-height: 20px;
    font-size: 13px;
    color: var(--text-body);
    font-variant-numeric: tabular-nums;
  }

  .grid {
    display: grid;
    grid-template-columns: 36px repeat(24, minmax(0, 1fr));
    gap: 2px;
  }

  .rowLabel,
  .hourLabel {
    font-size: 11px;
    color: var(--text-muted);
    display: flex;
    align-items: center;
  }

  .hourLabel {
    justify-content: center;
  }

  .cell {
    aspect-ratio: 1.6;
    border-radius: 3px;
    cursor: default;
  }

  .cell.active {
    outline: 2px solid var(--text-heading);
    outline-offset: -1px;
  }

  .scale {
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: 11px;
    color: var(--text-muted);

    span.step {
      width: 16px;
      height: 10px;
      border-radius: 2px;
    }
  }
`;

function colorFor(value: number, max: number) {
  if (!value || !max) return chartColors.empty;
  const index = Math.min(
    sequentialBlue.length - 1,
    Math.floor((value / max) * sequentialBlue.length)
  );
  return sequentialBlue[index];
}

// Weekday x hour grid, one sequential hue; hover names the cell.
function Heatmap({ cells, max }: HeatmapProps) {
  const [active, setActive] = useState<HeatmapCell | null>(null);

  const byKey = new Map(cells.map((cell) => [`${cell.weekday}-${cell.hour}`, cell]));

  return (
    <Container>
      <div className="caption" aria-live="polite">
        {active
          ? `${WEEKDAYS[active.weekday]} ${String(active.hour).padStart(2, "0")}:00 – ${String(active.hour).padStart(2, "0")}:59 · ${compactNumber(active.totalRequests)} requests`
          : "Hover a cell to see the number of requests"}
      </div>

      <div className="grid" role="img" aria-label="Requests by weekday and hour">
        <span />
        {Array.from({ length: 24 }, (_, hour) => (
          <span className="hourLabel" key={hour}>
            {hour % 3 === 0 ? String(hour).padStart(2, "0") : ""}
          </span>
        ))}

        {WEEKDAYS.map((weekdayLabel, weekday) => (
          <div key={weekdayLabel} style={{ display: "contents" }}>
            <span className="rowLabel">{weekdayLabel}</span>
            {Array.from({ length: 24 }, (_, hour) => {
              const cell = byKey.get(`${weekday}-${hour}`) ?? {
                weekday,
                hour,
                totalRequests: 0,
              };
              const isActive =
                active?.weekday === weekday && active?.hour === hour;

              return (
                <div
                  key={hour}
                  className={`cell${isActive ? " active" : ""}`}
                  style={{ backgroundColor: colorFor(cell.totalRequests, max) }}
                  onMouseEnter={() => setActive(cell)}
                  onMouseLeave={() => setActive(null)}
                />
              );
            })}
          </div>
        ))}
      </div>

      <div className="scale">
        <span>Less</span>
        <span className="step" style={{ backgroundColor: chartColors.empty }} />
        {sequentialBlue.map((color) => (
          <span className="step" key={color} style={{ backgroundColor: color }} />
        ))}
        <span>More</span>
      </div>
    </Container>
  );
}

export { Heatmap };
