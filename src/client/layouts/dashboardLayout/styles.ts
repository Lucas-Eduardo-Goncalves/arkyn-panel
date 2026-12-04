import { styled } from "@linaria/react";
import { screenBreakpoints } from "~/client/themes/screenBreakpoints";

// Tabs take all the free width on the left; the period picker only what it
// needs on the right. On small screens the picker moves above the tabs.
const Container = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;
  padding: 32px 32px 0;

  ${screenBreakpoints.md} {
    flex-direction: column-reverse;
    align-items: stretch;
    gap: 12px;
    padding: 16px 16px 0;
  }
`;

const Period = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
  flex-shrink: 0;

  .range {
    font-size: 13px;
    color: var(--text-muted);
    white-space: nowrap;
  }
`;

const Tabs = styled.nav`
  display: flex;
  flex: 1;
  min-width: 0;
  gap: 4px;
  overflow-x: auto;
  border-bottom: 1px solid var(--border);

  a {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 10px 14px;
    margin-bottom: -1px;
    border-bottom: 2px solid transparent;

    font-size: 14px;
    font-weight: 500;
    line-height: 20px;
    white-space: nowrap;
    color: var(--text-muted);
    text-decoration: none;

    svg {
      width: 16px;
      height: 16px;
    }

    &:hover {
      color: var(--text-heading);
    }

    &.active {
      color: var(--text-heading);
      border-bottom-color: rgba(var(--spotlight-primary), 1);

      svg {
        color: rgba(var(--spotlight-primary), 1);
      }
    }
  }
`;

export { Container, Period, Tabs };
