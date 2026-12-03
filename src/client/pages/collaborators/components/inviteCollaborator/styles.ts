import { styled } from "@linaria/react";

const ModalContent = styled.div`
  display: flex;
  flex-direction: column;

  padding: 20px;
  gap: 24px;
  width: 490px;

  p.hint {
    font-size: 13px;
    line-height: 18px;
    color: var(--text-muted);
  }
`;

export { ModalContent };
