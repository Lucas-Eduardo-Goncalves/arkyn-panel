import { Button } from "@arkyn/components/button";
import { useAutomation } from "@arkyn/components/useAutomation";
import { useModal } from "@arkyn/components/useModal";
import { Plus } from "lucide-react";
import { useActionData } from "react-router";

import { LineTitle } from "~/client/components/lineTitle";
import { useTrafficSourceAccess } from "~/client/hooks/useTrafficSourceAccess";
import { CreateWebhook } from "./components/createWebhook";
import { DeleteWebhook } from "./components/deleteWebhook";
import { EditWebhook } from "./components/editWebhook";
import { Table } from "./components/table";
import { Container } from "./styles";

function WebhooksPage() {
  const actionData = useActionData();
  useAutomation(actionData);

  const { openModal } = useModal("create-webhook");
  const { isOwner } = useTrafficSourceAccess();

  return (
    <>
      <Container>
        <LineTitle title="Webhooks">
          {isOwner && (
            <Button size="sm" leftIcon={Plus} onClick={openModal}>
              Add webhook
            </Button>
          )}
        </LineTitle>

        <Table />
      </Container>

      {isOwner && (
        <>
          <CreateWebhook />
          <DeleteWebhook />
          <EditWebhook />
        </>
      )}
    </>
  );
}

export { WebhooksPage };
