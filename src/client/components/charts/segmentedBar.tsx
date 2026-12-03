import { styled } from "@linaria/react";

import { compactNumber } from "./chartUtils";
import { Swatch } from "./styles";

type Segment = { key: string; label: string; value: number; color: string };

type SegmentedBarProps = {
  segments: Segment[];
  ariaLabel: string;
};

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;

  .track {
    display: flex;
    gap: 2px;
    height: 12px;
    width: 100%;
    border-radius: 4px;
    overflow: hidden;
    background-color: var(--card-foreground-secondary);
  }

  .track > div {
    height: 100%;
    min-width: 2px;
  }

  ul {
    display: flex;
    flex-direction: column;
    gap: 6px;
    list-style: none;
    margin: 0;
    padding: 0;
  }

  li {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;
    color: var(--text-body);

    .value {
      margin-left: auto;
      color: var(--text-heading);
      font-weight: 500;
      font-variant-numeric: tabular-nums;
    }

    .percentage {
      width: 56px;
      text-align: right;
      color: var(--text-muted);
      font-variant-numeric: tabular-nums;
    }
  }
`;

// One whole split into parts, with a legend that carries every value.
function SegmentedBar({ segments, ariaLabel }: SegmentedBarProps) {
  const total = segments.reduce((sum, segment) => sum + segment.value, 0);
  const percentage = (value: number) => (total ? (value / total) * 100 : 0);

  return (
    <Container>
      <div className="track" role="img" aria-label={ariaLabel}>
        {segments
          .filter((segment) => segment.value > 0)
          .map((segment) => (
            <div
              key={segment.key}
              title={`${segment.label}: ${compactNumber(segment.value)}`}
              style={{
                width: `${percentage(segment.value)}%`,
                backgroundColor: segment.color,
              }}
            />
          ))}
      </div>

      <ul>
        {segments.map((segment) => (
          <li key={segment.key}>
            <Swatch style={{ backgroundColor: segment.color }} />
            <span>{segment.label}</span>
            <span className="value">{compactNumber(segment.value)}</span>
            <span className="percentage">
              {percentage(segment.value).toFixed(1)}%
            </span>
          </li>
        ))}
      </ul>
    </Container>
  );
}

export { SegmentedBar };
