import { useState, type MouseEvent } from "react";

import { useElementWidth } from "~/client/hooks/useElementWidth";
import { chartColors, compactNumber, niceScale } from "./chartUtils";
import { Legend } from "./legend";
import { ChartFrame, ChartTooltip, Swatch } from "./styles";

type LineSeries = { key: string; label: string; color: string };

type LineDatum = {
  label: string;
  tooltipLabel?: string;
  values: Record<string, number>;
};

type LineChartProps = {
  data: LineDatum[];
  series: LineSeries[];
  height?: number;
  formatValue?: (value: number) => string;
  ariaLabel: string;
};

const MARGIN = { top: 12, right: 64, bottom: 24, left: 52 };

// Multi-series line chart with crosshair + tooltip and direct end labels.
function LineChart(props: LineChartProps) {
  const { data, series, height = 220, ariaLabel } = props;
  const formatValue = props.formatValue ?? compactNumber;

  const { ref, width } = useElementWidth<HTMLDivElement>();
  const [hovered, setHovered] = useState<number | null>(null);

  const plotWidth = Math.max(0, width - MARGIN.left - MARGIN.right);
  const plotHeight = height - MARGIN.top - MARGIN.bottom;

  const maxValue = Math.max(
    0,
    ...data.flatMap((datum) => series.map((s) => datum.values[s.key] ?? 0))
  );
  const { max: yMax, ticks } = niceScale(maxValue);

  const step = data.length > 1 ? plotWidth / (data.length - 1) : 0;
  const x = (index: number) => MARGIN.left + step * index;
  const y = (value: number) => MARGIN.top + plotHeight - (value / yMax) * plotHeight;
  const labelEvery = Math.max(1, Math.ceil(data.length / Math.max(1, Math.floor(plotWidth / 52))));

  function handleMouseMove(event: MouseEvent<SVGRectElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const relativeX = event.clientX - bounds.left;
    const index = step ? Math.round(relativeX / step) : 0;
    setHovered(Math.min(data.length - 1, Math.max(0, index)));
  }

  // End labels only when they don't collide; otherwise legend + tooltip carry identity.
  const last = data.length - 1;
  const endPositions = series.map((s) => y(data[last]?.values[s.key] ?? 0));
  const endLabelsFit = endPositions.every((position, index) =>
    endPositions.every((other, otherIndex) => otherIndex === index || Math.abs(position - other) >= 14)
  );

  const hoveredDatum = hovered !== null ? data[hovered] : null;
  const tooltipLeft =
    hovered !== null
      ? Math.min(Math.max(0, x(hovered) + 12), Math.max(0, width - 180))
      : 0;

  return (
    <ChartFrame ref={ref}>
      <Legend
        items={series.map((s) => ({ label: s.label, color: s.color, shape: "line" }))}
      />

      <svg width={width} height={height} role="img" aria-label={ariaLabel}>
        {ticks.map((tick) => (
          <g key={tick}>
            <line
              x1={MARGIN.left}
              x2={MARGIN.left + plotWidth}
              y1={y(tick)}
              y2={y(tick)}
              stroke={tick === 0 ? chartColors.axis : chartColors.grid}
              strokeWidth={1}
            />
            <text x={MARGIN.left - 8} y={y(tick) + 4} textAnchor="end">
              {formatValue(tick)}
            </text>
          </g>
        ))}

        {data.map((datum, index) =>
          index % labelEvery === 0 ? (
            <text key={`${datum.label}-${index}`} x={x(index)} y={height - 6} textAnchor="middle">
              {datum.label}
            </text>
          ) : null
        )}

        {series.map((s) => (
          <polyline
            key={s.key}
            fill="none"
            stroke={s.color}
            strokeWidth={2}
            strokeLinejoin="round"
            strokeLinecap="round"
            points={data.map((datum, index) => `${x(index)},${y(datum.values[s.key] ?? 0)}`).join(" ")}
          />
        ))}

        {endLabelsFit &&
          data.length > 0 &&
          series.map((s, index) => (
            <text key={s.key} x={x(last) + 8} y={endPositions[index] + 4} style={{ fill: "var(--text-body)" }}>
              {formatValue(data[last].values[s.key] ?? 0)}
            </text>
          ))}

        {hovered !== null && (
          <g pointerEvents="none">
            <line
              x1={x(hovered)}
              x2={x(hovered)}
              y1={MARGIN.top}
              y2={MARGIN.top + plotHeight}
              stroke={chartColors.axis}
              strokeWidth={1}
            />
            {series.map((s) => (
              <circle
                key={s.key}
                cx={x(hovered)}
                cy={y(data[hovered].values[s.key] ?? 0)}
                r={4}
                fill={s.color}
                stroke="var(--background-foreground)"
                strokeWidth={2}
              />
            ))}
          </g>
        )}

        <rect
          x={MARGIN.left - step / 2}
          y={MARGIN.top}
          width={plotWidth + step}
          height={plotHeight}
          fill="transparent"
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setHovered(null)}
        />
      </svg>

      {hoveredDatum && (
        <ChartTooltip style={{ left: tooltipLeft, top: 28 }}>
          <strong>{hoveredDatum.tooltipLabel ?? hoveredDatum.label}</strong>
          {series.map((s) => (
            <div className="row" key={s.key}>
              <Swatch style={{ backgroundColor: s.color }} />
              <span>{s.label}</span>
              <span>{formatValue(hoveredDatum.values[s.key] ?? 0)}</span>
            </div>
          ))}
        </ChartTooltip>
      )}
    </ChartFrame>
  );
}

export { LineChart, type LineDatum, type LineSeries };
