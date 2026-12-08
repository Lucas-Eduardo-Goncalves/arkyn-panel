import { DrawerContainer } from "@arkyn/components/drawerContainer";
import { DrawerHeader } from "@arkyn/components/drawerHeader";
import { useDrawer } from "@arkyn/components/useDrawer";
import { Container, Content } from "./styles";

type MenuContainerProps = {
  children?: React.ReactNode;
};

function MenuContainer({ children }: MenuContainerProps) {
  const { drawerIsOpen, closeDrawer } = useDrawer("navigation-drawer");

  return (
    <Container>
      <Content>{children}</Content>

      <DrawerContainer isVisible={drawerIsOpen} makeInvisible={closeDrawer}>
        <DrawerHeader>Navegação:</DrawerHeader>
        <Content>{children}</Content>
      </DrawerContainer>
    </Container>
  );
}

export { MenuContainer };
