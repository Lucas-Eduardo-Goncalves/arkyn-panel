import { useState } from "react";

import { useElementWidth } from "~/client/hooks/useElementWidth";
import { chartColors, compactNumber, niceScale, roundedTopRect } from "./chartUtils";
import { Legend } from "./legend";
import { ChartFrame, ChartTooltip, Swatch } from "./styles";

type ColumnSeries = { key: string; label: string; color: string };

type ColumnDatum = {
  label: string;
  tooltipLabel?: string;
  values: Record<string, number>;
};

type ColumnChartProps = {
  data: ColumnDatum[];
  series: ColumnSeries[];
  height?: number;
  formatValue?: (value: number) => string;
  ariaLabel: string;
};

const MARGIN = { top: 8, right: 8, bottom: 24, left: 44 };
const SEGMENT_GAP = 2;

// Stacked (or single-series) column chart with a per-column hover tooltip.
function ColumnChart(props: ColumnChartProps) {
  const { data, series, height = 220, ariaLabel } = props;
  const formatValue = props.formatValue ?? compactNumber;

  const { ref, width } = useElementWidth<HTMLDivElement>();
  const [hovered, setHovered] = useState<number | null>(null);

  const plotWidth = Math.max(0, width - MARGIN.left - MARGIN.right);
  const plotHeight = height - MARGIN.top - MARGIN.bottom;

  const totals = data.map((datum) =>
    series.reduce((sum, s) => sum + (datum.values[s.key] ?? 0), 0)
  );
  const { max: yMax, ticks } = niceScale(Math.max(0, ...totals));

  const band = data.length ? plotWidth / data.length : 0;
  const barWidth = Math.max(2, Math.min(24, band * 0.7));
  const labelEvery = Math.max(1, Math.ceil(data.length / Math.max(1, Math.floor(plotWidth / 52))));

  const y = (value: number) => MARGIN.top + plotHeight - (value / yMax) * plotHeight;

  const hoveredDatum = hovered !== null ? data[hovered] : null;
  const tooltipLeft =
    hovered !== null
      ? Math.min(
          Math.max(0, MARGIN.left + band * hovered + band / 2 - 90),
          Math.max(0, width - 180)
        )
      : 0;

  return (
    <ChartFrame ref={ref}>
      {series.length > 1 && (
        <Legend items={series.map((s) => ({ label: s.label, color: s.color }))} />
      )}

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

        {data.map((datum, index) => {
          const x = MARGIN.left + band * index + (band - barWidth) / 2;
          let stackTop = y(0);

          const segments = series
            .map((s) => ({ ...s, value: datum.values[s.key] ?? 0 }))
            .filter((s) => s.value > 0);

          return (
            <g key={`${datum.label}-${index}`}>
              {hovered === index && (
                <rect
                  x={MARGIN.left + band * index}
                  y={MARGIN.top}
                  width={band}
                  height={plotHeight}
                  fill="var(--card-foreground-secondary)"
                />
              )}

              {segments.map((segment, segmentIndex) => {
                const segmentHeight = (segment.value / yMax) * plotHeight;
                const isTop = segmentIndex === segments.length - 1;
                const gap = segmentIndex > 0 ? SEGMENT_GAP : 0;
                const top = stackTop - segmentHeight;
                const drawnHeight = Math.max(0, segmentHeight - gap);
                stackTop = top;

                return isTop ? (
                  <path
                    key={segment.key}
                    d={roundedTopRect(x, top, barWidth, drawnHeight)}
                    fill={segment.color}
                  />
                ) : (
                  <rect
                    key={segment.key}
                    x={x}
                    y={top}
                    width={barWidth}
                    height={drawnHeight}
                    fill={segment.color}
                  />
                );
              })}

              {index % labelEvery === 0 && (
                <text
                  x={MARGIN.left + band * index + band / 2}
                  y={height - 6}
                  textAnchor="middle"
                >
                  {datum.label}
                </text>
              )}

              <rect
                x={MARGIN.left + band * index}
                y={MARGIN.top}
                width={band}
                height={plotHeight}
                fill="transparent"
                onMouseEnter={() => setHovered(index)}
                onMouseLeave={() => setHovered(null)}
              />
            </g>
          );
        })}
      </svg>

      {hoveredDatum && hovered !== null && (
        <ChartTooltip style={{ left: tooltipLeft, top: series.length > 1 ? 28 : 0 }}>
          <strong>{hoveredDatum.tooltipLabel ?? hoveredDatum.label}</strong>
          {series.map((s) => (
            <div className="row" key={s.key}>
              <Swatch style={{ backgroundColor: s.color }} />
              <span>{s.label}</span>
              <span>{formatValue(hoveredDatum.values[s.key] ?? 0)}</span>
            </div>
          ))}
          {series.length > 1 && (
            <div className="row">
              <span>Total</span>
              <span>{formatValue(totals[hovered])}</span>
            </div>
          )}
        </ChartTooltip>
      )}
    </ChartFrame>
  );
}

export { ColumnChart, type ColumnDatum, type ColumnSeries };
