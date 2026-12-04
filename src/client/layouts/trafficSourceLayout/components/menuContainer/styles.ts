import { styled } from "@linaria/react";
import { screenBreakpoints } from "~/client/themes/screenBreakpoints";

// The wrapper stretches to the page height and draws the background and
// border; the menu inside sticks to the top while the content scrolls.
const Container = styled.div`
  flex-shrink: 0;
  background: var(--background-foreground);
  border-right: 1px solid var(--border);

  > section {
    display: flex;
    position: sticky;
    top: 0;
    height: auto;
    max-height: 100vh;
    overflow-y: auto;
    border-right: none;
  }

  > .arkynDrawerContainer {
    display: none;
  }

  ${screenBreakpoints.md} {
    background: none;
    border-right: none;

    > .arkynDrawerContainer {
      display: unset;

      section {
        border-right: none;
      }
    }

    > section {
      display: none;
    }
  }
`;

const Content = styled.section`
  display: flex;
  flex-direction: column;
  min-width: 300px;
  height: 100%;

  gap: 8px;
  padding: 16px 0;

  background: var(--background-foreground);
  border-right: 1px solid var(--border);
`;

export { Container, Content };
