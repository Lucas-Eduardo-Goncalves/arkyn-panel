import { Button } from "@arkyn/components/button";
import { FormProvider } from "@arkyn/components/formProvider";
import { Input } from "@arkyn/components/input";
import { ModalContainer } from "@arkyn/components/modalContainer";
import { ModalFooter } from "@arkyn/components/modalFooter";
import { ModalHeader } from "@arkyn/components/modalHeader";
import { useModal } from "@arkyn/components/useModal";
import { Form, useActionData, useNavigation } from "react-router";

import { ModalContent } from "./styles";

function InviteCollaborator() {
  const { modalIsOpen, closeModal } = useModal("invite-collaborator");

  const actionData = useActionData();
  const navigation = useNavigation();

  return (
    <FormProvider
      form={<Form method="post" />}
      fieldErrors={actionData?.fieldErrors}
    >
      <ModalContainer isVisible={modalIsOpen} makeInvisible={closeModal}>
        <ModalHeader>Invite collaborator</ModalHeader>

        <ModalContent>
          <Input
            name="userEmail"
            type="email"
            label="E-mail:"
            placeholder="person@company.com"
            showAsterisk
          />

          <p className="hint">
            The person needs an Arkyn account with this e-mail. They will see
            the invite on their traffic sources page and get read-only access
            once they accept it.
          </p>
        </ModalContent>

        <ModalFooter>
          <Button type="button" variant="outline" onClick={closeModal}>
            Cancel
          </Button>
          <Button
            name="_action"
            value="inviteCollaborator"
            isLoading={navigation.state !== "idle"}
          >
            Send invite
          </Button>
        </ModalFooter>
      </ModalContainer>
    </FormProvider>
  );
}

export { InviteCollaborator };
