// Chart palette. Status roles (good / warning / critical) are reserved for
// state; series colors carry identity only. Validated with the dataviz
// palette checker against the white card surface.
const chartColors = {
  good: "#0aac23",
  warning: "#fbb315",
  critical: "#dc3c3d",
  series1: "#257de0",
  series2: "#f47230",
  grid: "#e7e7e7",
  axis: "#c2c2c2",
  empty: "#f1f5f9",
};

// Sequential blue ramp (light -> dark) for magnitude (heatmap).
const sequentialBlue = [
  "#cce3fd",
  "#9dc8f7",
  "#6aabf1",
  "#338ced",
  "#2370cd",
  "#1757ac",
  "#0e3d7e",
];

// Rounds the axis up so that `tickCount` equal steps land on clean numbers
// (0 / 5 / 10 / 15 / 20, never 0 / 7.5 / 15 / 22.5 / 30).
function niceScale(value: number, tickCount = 4) {
  const rawStep = value > 0 ? value / tickCount : 1 / tickCount;
  const magnitude = 10 ** Math.floor(Math.log10(rawStep));
  const step =
    [1, 2, 2.5, 5, 10].map((s) => s * magnitude).find((s) => s >= rawStep) ??
    10 * magnitude;
  const max = step * tickCount;

  return {
    max,
    ticks: Array.from({ length: tickCount + 1 }, (_, index) => index * step),
  };
}

function compactNumber(value: number) {
  if (Math.abs(value) < 10_000) return value.toLocaleString("en-US");
  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
}

function formatLatency(ms: number) {
  if (ms >= 1000) return `${(ms / 1000).toFixed(ms >= 10_000 ? 1 : 2)} s`;
  return `${Math.round(ms)} ms`;
}

// Rect with rounded top corners only: the data end is rounded, the
// baseline stays square.
function roundedTopRect(x: number, y: number, w: number, h: number, r = 4) {
  const radius = Math.max(0, Math.min(r, w / 2, h));
  return [
    `M${x},${y + h}`,
    `V${y + radius}`,
    `Q${x},${y} ${x + radius},${y}`,
    `H${x + w - radius}`,
    `Q${x + w},${y} ${x + w},${y + radius}`,
    `V${y + h}`,
    "Z",
  ].join(" ");
}

export {
  chartColors,
  compactNumber,
  formatLatency,
  niceScale,
  roundedTopRect,
  sequentialBlue,
};
