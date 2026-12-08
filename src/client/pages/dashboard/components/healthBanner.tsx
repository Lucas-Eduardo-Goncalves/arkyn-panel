import { Badge } from "@arkyn/components/badge";
import { styled } from "@linaria/react";
import { AlertTriangle, CheckCircle2, Clock, Moon, XOctagon } from "lucide-react";

import type { DashboardData } from "~/client/types/dashboardLoader";

const HEALTH = {
  healthy: {
    label: "Healthy",
    scheme: "success",
    icon: CheckCircle2,
    message: "Error rate, Apdex and latency are within the expected range.",
  },
  degraded: {
    label: "Degraded",
    scheme: "warning",
    icon: AlertTriangle,
    message: "Some indicators are outside the expected range.",
  },
  critical: {
    label: "Critical",
    scheme: "danger",
    icon: XOctagon,
    message: "This traffic source needs attention.",
  },
  idle: {
    label: "Idle",
    scheme: "info",
    icon: Moon,
    message: "No traffic was received in the selected period.",
  },
} as const;

const Container = styled.section`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px 24px;
  padding: 20px 24px;

  border: 1px solid var(--border);
  border-radius: 8px;
  background-color: var(--background-foreground);

  .status {
    display: flex;
    align-items: center;
    gap: 12px;

    p {
      font-size: 14px;
      color: var(--text-body);
    }
  }

  ul {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .meta {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-left: auto;
    font-size: 13px;
    color: var(--text-muted);

    svg {
      width: 14px;
      height: 14px;
    }
  }
`;

type HealthBannerProps = {
  overview: DashboardData["overview"];
};

function HealthBanner({ overview }: HealthBannerProps) {
  const health = HEALTH[overview.health.status];

  return (
    <Container aria-label="Traffic source health">
      <div className="status">
        <Badge scheme={health.scheme} leftIcon={health.icon}>
          {health.label}
        </Badge>
        <p>{health.message}</p>
      </div>

      {overview.health.reasons.length > 0 && overview.health.status !== "idle" && (
        <ul>
          {overview.health.reasons.map((reason) => (
            <li key={reason}>
              <Badge size="md" variant="outline" scheme={health.scheme}>
                {reason}
              </Badge>
            </li>
          ))}
        </ul>
      )}

      <span className="meta">
        <Clock aria-hidden />
        Last traffic: {overview.lastTrafficAt ?? "never"}
      </span>
    </Container>
  );
}

export { HealthBanner };
