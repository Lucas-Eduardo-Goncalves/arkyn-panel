import { styled } from "@linaria/react";

const Container = styled.section`
  display: flex;
  flex-direction: column;
  gap: 12px;

  padding: 16px;

  border: 1px solid var(--border);
  border-radius: 8px;
  background-color: var(--background-foreground);

  header {
    display: flex;
    align-items: center;
    gap: 8px;

    svg {
      height: 18px;
      width: 18px;
      color: rgb(var(--spotlight-primary));
    }

    h2 {
      font-weight: 600;
      font-size: 16px;
      color: var(--text-heading);
    }

    .count {
      font-size: 12px;
      line-height: 18px;
      font-weight: 600;
      padding: 0 8px;
      border-radius: 999px;
      color: var(--text-body);
      background-color: var(--border);
    }
  }

  ul {
    display: flex;
    flex-direction: column;
    list-style: none;
  }

  li {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;

    padding: 12px 0;
    border-top: 1px solid var(--border);
  }

  .information {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;

    strong {
      font-weight: 600;
      font-size: 14px;
      color: var(--text-heading);
    }

    small {
      font-size: 12px;
      color: var(--text-muted);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  }

  .actions {
    display: flex;
    gap: 8px;
    flex-shrink: 0;
  }
`;

export { Container };
