import { styled } from "@linaria/react";
import { screenBreakpoints } from "~/client/themes/screenBreakpoints";

const Container = styled.main`
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding: 24px 32px 32px;

  .kpis {
    display: grid;
    min-width: 0;
    grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
    gap: 16px;
  }

  .row {
    display: grid;
    grid-template-columns: repeat(var(--columns, 2), minmax(0, 1fr));
    gap: 24px;
  }

  .row.three {
    --columns: 3;
  }

  .stack {
    display: flex;
    flex-direction: column;
    gap: 24px;
    min-width: 0;
  }

  ${screenBreakpoints.lg} {
    .row.three {
      --columns: 2;
    }
  }

  ${screenBreakpoints.md} {
    padding: 16px;

    .row,
    .row.three {
      grid-template-columns: minmax(0, 1fr);
    }
  }
`;

const Panel = styled.section`
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
  padding: 24px;

  border: 1px solid var(--border);
  border-radius: 8px;
  background-color: var(--background-foreground);

  > header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
    flex-wrap: wrap;

    h2 {
      font-weight: 600;
      font-size: 16px;
      line-height: 24px;
      color: var(--text-heading);
    }

    p {
      font-size: 13px;
      line-height: 20px;
      color: var(--text-muted);
    }
  }

  table td {
    font-variant-numeric: tabular-nums;
  }

  .code {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 13px;
    color: var(--text-heading);
    word-break: break-all;
  }

  .muted {
    font-size: 12px;
    color: var(--text-muted);
  }
`;

export { Container, Panel };
