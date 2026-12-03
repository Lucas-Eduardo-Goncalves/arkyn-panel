import { styled } from "@linaria/react";

const Container = styled.div`
  display: flex;
  flex-direction: column;

  .person {
    display: flex;
    flex-direction: column;
    gap: 2px;

    strong {
      font-weight: 500;
      font-size: 14px;
      color: var(--text-heading);
    }

    small {
      font-size: 12px;
      color: var(--text-muted);
    }
  }

  .badges {
    display: flex;
    gap: 6px;
  }
`;

export { Container };
