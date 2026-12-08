import { Button } from "@arkyn/components/button";
import { Check, Mail, X } from "lucide-react";
import { Form, useLoaderData, useNavigation } from "react-router";

import type { TrafficSourceLoader } from "~/client/types/trafficSourceLoader";
import { Container } from "./styles";

function PendingInvites() {
  const { pendingInvites } = useLoaderData<TrafficSourceLoader>();
  const navigation = useNavigation();

  if (pendingInvites.length === 0) return null;

  const busyShareId =
    navigation.state !== "idle" ? navigation.formData?.get("id") : null;

  return (
    <Container aria-label="Pending invites">
      <header>
        <Mail aria-hidden />
        <h2>Pending invites</h2>
        <span className="count">{pendingInvites.length}</span>
      </header>

      <ul>
        {pendingInvites.map((invite) => (
          <li key={invite.id}>
            <div className="information">
              <strong>
                {invite.trafficSource.name.replace(/\*\*(.*?)\*\*/, "").trim()}
              </strong>
              <small>
                {invite.trafficSource.trafficDomain} · invited at{" "}
                {invite.createdAt} · read-only access
              </small>
            </div>

            <Form method="post" className="actions">
              <input type="hidden" name="id" value={invite.id} />
              <Button
                size="sm"
                variant="outline"
                scheme="danger"
                leftIcon={X}
                name="_action"
                value="rejectInvite"
                disabled={busyShareId === invite.id}
              >
                Decline
              </Button>
              <Button
                size="sm"
                leftIcon={Check}
                name="_action"
                value="acceptInvite"
                isLoading={busyShareId === invite.id}
              >
                Accept
              </Button>
            </Form>
          </li>
        ))}
      </ul>
    </Container>
  );
}

export { PendingInvites };
