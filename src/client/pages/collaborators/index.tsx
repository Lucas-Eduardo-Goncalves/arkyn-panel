import { Button } from "@arkyn/components/button";
import { useAutomation } from "@arkyn/components/useAutomation";
import { useModal } from "@arkyn/components/useModal";
import { UserPlus } from "lucide-react";
import { useActionData, useLoaderData } from "react-router";

import { LineTitle } from "~/client/components/lineTitle";
import type { CollaboratorLoader } from "~/client/types/collaboratorLoader";
import { InviteCollaborator } from "./components/inviteCollaborator";
import { RemoveCollaborator } from "./components/removeCollaborator";
import { Table } from "./components/table";
import { Container } from "./styles";

function CollaboratorsPage() {
  const actionData = useActionData();
  useAutomation(actionData);

  const { canManage } = useLoaderData<CollaboratorLoader>();
  const { openModal } = useModal("invite-collaborator");

  return (
    <>
      <Container>
        <LineTitle title="Collaborators">
          {canManage && (
            <Button size="sm" leftIcon={UserPlus} onClick={openModal}>
              Invite collaborator
            </Button>
          )}
        </LineTitle>

        <p className="description">
          {canManage
            ? "People you share this traffic source with. Collaborators have read-only access: they can see the logs and metrics, but can't change anything."
            : "You have read-only access to this traffic source. Only its owner can invite people or change its settings."}
        </p>

        <Table />
      </Container>

      {canManage && <InviteCollaborator />}
      <RemoveCollaborator />
    </>
  );
}

export { CollaboratorsPage };
