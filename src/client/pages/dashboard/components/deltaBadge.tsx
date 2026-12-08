import { Badge } from "@arkyn/components/badge";
import { Minus, TrendingDown, TrendingUp } from "lucide-react";

type DeltaBadgeProps = {
  change: number | null;
  unit?: "%" | "pp";
  // Which direction is good news for this metric.
  goodWhen: "up" | "down" | "neutral";
};

function DeltaBadge({ change, unit = "%", goodWhen }: DeltaBadgeProps) {
  if (change === null) {
    return (
      <Badge size="md" scheme="info" leftIcon={Minus}>
        no baseline
      </Badge>
    );
  }

  const direction = change > 0 ? "up" : change < 0 ? "down" : "flat";

  let scheme: "success" | "danger" | "info" = "info";
  if (direction !== "flat" && goodWhen !== "neutral") {
    scheme = direction === goodWhen ? "success" : "danger";
  }

  const icon =
    direction === "up" ? TrendingUp : direction === "down" ? TrendingDown : Minus;

  const sign = change > 0 ? "+" : "";

  return (
    <Badge size="md" scheme={scheme} leftIcon={icon}>
      {`${sign}${change.toFixed(1)}${unit === "pp" ? " pp" : "%"}`}
    </Badge>
  );
}

export { DeltaBadge };
