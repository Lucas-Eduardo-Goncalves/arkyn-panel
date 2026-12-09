import { styled } from "@linaria/react";

const DrawerContent = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 900px;
  max-width: 900px;

  padding: 32px;
  gap: 32px;
`;

const DrawerActions = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-bottom: -16px;
`;

export { DrawerActions, DrawerContent };
