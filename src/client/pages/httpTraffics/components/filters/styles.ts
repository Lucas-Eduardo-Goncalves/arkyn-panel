import { styled } from "@linaria/react";
import { Form } from "react-router";

const DrawerContent = styled(Form)`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 32px;
  width: 400px;

  height: 100%;
  overflow-y: auto;

  .hint {
    margin-top: -4px;
    font-size: 12px;
    color: var(--text-muted);
  }

  .buttonsGroup {
    display: flex;
    flex-direction: column;
    margin-top: auto;
    padding-top: 12px;
    gap: 8px;
  }
`;

export { DrawerContent };
