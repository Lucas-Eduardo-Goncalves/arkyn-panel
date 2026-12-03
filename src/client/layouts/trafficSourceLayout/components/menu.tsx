import { Activity, Globe, LayoutDashboard, Users, Webhook } from "lucide-react";
import { MenuContainer } from "./menuContainer";
import { MenuLink } from "./menuLink";

function Menu() {
  return (
    <MenuContainer>
      <MenuLink to="" activePrefix="/metrics/" icon={LayoutDashboard}>
        Dashboard
      </MenuLink>
      <MenuLink to="/domains" icon={Globe}>
        Domains
      </MenuLink>
      <MenuLink to="/http-traffics" icon={Activity}>
        Http traffics
      </MenuLink>
      <MenuLink to="/webhooks" icon={Webhook}>
        Webhooks
      </MenuLink>
      <MenuLink to="/collaborators" icon={Users}>
        Collaborators
      </MenuLink>
    </MenuContainer>
  );
}

export { Menu };
