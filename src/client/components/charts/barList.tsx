import { styled } from "@linaria/react";
import type { ReactNode } from "react";

import { chartColors } from "./chartUtils";

type BarListItem = {
  key: string;
  label: ReactNode;
  value: number;
  valueLabel: string;
  detail?: string;
};

type BarListProps = {
  items: BarListItem[];
  color?: string;
  emptyMessage?: string;
};

const Container = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 14px;
  list-style: none;
  margin: 0;
  padding: 0;

  li {
    display: grid;
    grid-template-columns: minmax(64px, auto) 1fr auto;
    align-items: center;
    gap: 12px;
  }

  .track {
    height: 8px;
    border-radius: 4px;
    background-color: var(--card-foreground-secondary);
  }

  .bar {
    height: 100%;
    min-width: 2px;
    border-radius: 0 4px 4px 0;
  }

  .values {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    min-width: 72px;

    strong {
      font-size: 13px;
      font-weight: 600;
      color: var(--text-heading);
      font-variant-numeric: tabular-nums;
    }

    small {
      font-size: 11px;
      color: var(--text-muted);
    }
  }

  .empty {
    display: block;
    font-size: 13px;
    color: var(--text-muted);
  }
`;

// Horizontal bars sharing one scale, value at the tip.
function BarList(props: BarListProps) {
  const { items, color = chartColors.series1 } = props;
  const max = Math.max(0, ...items.map((item) => item.value));

  if (!items.length) {
    return (
      <Container>
        <li className="empty">{props.emptyMessage ?? "No data in this period"}</li>
      </Container>
    );
  }

  return (
    <Container>
      {items.map((item) => (
        <li key={item.key}>
          <div>{item.label}</div>
          <div className="track">
            <div
              className="bar"
              style={{
                width: `${max ? (item.value / max) * 100 : 0}%`,
                backgroundColor: color,
              }}
            />
          </div>
          <div className="values">
            <strong>{item.valueLabel}</strong>
            {item.detail && <small>{item.detail}</small>}
          </div>
        </li>
      ))}
    </Container>
  );
}

export { BarList };
