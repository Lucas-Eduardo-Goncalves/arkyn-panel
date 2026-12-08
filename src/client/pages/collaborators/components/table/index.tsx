import { Badge } from "@arkyn/components/badge";
import { IconButton } from "@arkyn/components/iconButton";
import { TableBody } from "@arkyn/components/tableBody";
import { TableContainer } from "@arkyn/components/tableContainer";
import { TableHeader } from "@arkyn/components/tableHeader";
import { useModal } from "@arkyn/components/useModal";
import { Eye, LogOut, UserMinus } from "lucide-react";
import { useLoaderData } from "react-router";

import type { CollaboratorLoader } from "~/client/types/collaboratorLoader";
import { Container } from "./styles";

const statusBadge = {
  pending: <Badge scheme="warning">Pending</Badge>,
  accepted: <Badge scheme="success">Accepted</Badge>,
  rejected: <Badge scheme="danger">Declined</Badge>,
};

function Table() {
  const { collaborators, canManage } = useLoaderData<CollaboratorLoader>();
  const modal = useModal();

  return (
    <Container>
      <TableContainer>
        <TableHeader>
          <th>Person</th>
          <th>Access</th>
          <th>Status</th>
          <th>Invited at</th>
          <th>Actions</th>
        </TableHeader>

        <TableBody emptyMessage="This traffic source hasn't been shared yet">
          {collaborators.map((collaborator) => {
            // Shares created before names were stored only have the user id.
            const label =
              collaborator.name ?? collaborator.email ?? "Unknown user";
            const detail = collaborator.name
              ? collaborator.email
              : collaborator.email
                ? null
                : `ID ${collaborator.userId}`;
            const canRemove = canManage || collaborator.isMe;

            return (
              <tr key={collaborator.id}>
                <td>
                  <div className="person">
                    <strong>
                      {label}
                      {collaborator.isMe ? " (you)" : ""}
                    </strong>
                    {detail && <small>{detail}</small>}
                  </div>
                </td>
                <td>
                  <Badge scheme="info" variant="ghost" leftIcon={Eye}>
                    Read-only
                  </Badge>
                </td>
                <td>{statusBadge[collaborator.status]}</td>
                <td>{collaborator.invitedAt}</td>
                <td>
                  {canRemove && (
                    <IconButton
                      aria-label={
                        collaborator.isMe
                          ? "Leave traffic source"
                          : "Remove collaborator"
                      }
                      icon={collaborator.isMe ? LogOut : UserMinus}
                      variant="invisible"
                      scheme="danger"
                      onClick={() =>
                        modal.openModal("remove-collaborator", {
                          id: collaborator.id,
                          label,
                          isMe: collaborator.isMe,
                          status: collaborator.status,
                        })
                      }
                    />
                  )}
                </td>
              </tr>
            );
          })}
        </TableBody>
      </TableContainer>
    </Container>
  );
}

export { Table };
