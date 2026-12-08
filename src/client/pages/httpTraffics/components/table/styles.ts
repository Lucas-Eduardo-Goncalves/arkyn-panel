import { styled } from "@linaria/react";

const Container = styled.div`
  display: flex;
  flex-direction: column;

  gap: 24px;

  p.code {
    font-family: "Fira Code", monospace;
    width: min-content;
    white-space: nowrap;
    background-color: var(--border);
    padding: 4px 6px;
    border-radius: 4px;
  }

  td.endpoint {
    max-width: 420px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-family: "Fira Code", monospace;
    font-size: 13px;

    span {
      color: var(--text-muted);
    }
  }
`;

export { Container };
