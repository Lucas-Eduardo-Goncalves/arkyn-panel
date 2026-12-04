import { compactNumber, formatLatency } from "~/client/components/charts/chartUtils";

function formatPercentage(value: number) {
  return `${value.toFixed(value >= 10 || value === 0 ? 1 : 2)}%`;
}

function errorRateScheme(errorRate: number) {
  if (errorRate < 1) return "success" as const;
  if (errorRate < 5) return "warning" as const;
  return "danger" as const;
}

function apdexRating(score: number | null) {
  if (score === null) return { label: "No data", scheme: "info" as const };
  if (score >= 0.94) return { label: "Excellent", scheme: "success" as const };
  if (score >= 0.85) return { label: "Good", scheme: "success" as const };
  if (score >= 0.7) return { label: "Fair", scheme: "warning" as const };
  if (score >= 0.5) return { label: "Poor", scheme: "danger" as const };
  return { label: "Unacceptable", scheme: "danger" as const };
}

// Domains sent by @arkyn/server already carry the scheme
// ("https://api.example.com"); older ones are only the host.
function formatOrigin(protocol: string, domain: string) {
  if (/^[a-z][a-z0-9+.-]*:\/\//i.test(domain)) return domain;
  return `${protocol}://${domain}`;
}

const periodLabels = {
  "1h": "Last hour",
  "24h": "Last 24 hours",
  "7d": "Last 7 days",
  "30d": "Last 30 days",
};

export {
  apdexRating,
  compactNumber,
  errorRateScheme,
  formatLatency,
  formatOrigin,
  formatPercentage,
  periodLabels,
};
