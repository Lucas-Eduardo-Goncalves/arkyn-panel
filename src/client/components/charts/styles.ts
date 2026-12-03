import { styled } from "@linaria/react";

const ChartFrame = styled.div`
  position: relative;
  width: 100%;

  svg {
    display: block;
    overflow: visible;
  }

  svg text {
    font-size: 11px;
    fill: var(--text-muted);
    font-variant-numeric: tabular-nums;
  }
`;

const ChartTooltip = styled.div`
  position: absolute;
  top: 0;
  z-index: 2;
  pointer-events: none;
  min-width: 160px;
  padding: 8px 10px;

  border-radius: 6px;
  background-color: var(--tooltip-background);
  color: var(--tooltip-text);
  font-size: 12px;
  line-height: 18px;
  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.18);

  strong {
    display: block;
    font-weight: 600;
    margin-bottom: 4px;
  }

  .row {
    display: flex;
    align-items: center;
    gap: 6px;

    span:last-child {
      margin-left: auto;
      padding-left: 12px;
      font-variant-numeric: tabular-nums;
    }
  }
`;

const LegendList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 4px 16px;
  list-style: none;
  margin: 0 0 12px;
  padding: 0;

  li {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 12px;
    color: var(--text-body);
  }
`;

const Swatch = styled.span`
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 3px;
  flex-shrink: 0;
`;

export { ChartFrame, ChartTooltip, LegendList, Swatch };
