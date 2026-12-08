import { Button } from "@arkyn/components/button";
import { FormProvider } from "@arkyn/components/formProvider";
import { ModalContainer } from "@arkyn/components/modalContainer";
import { ModalFooter } from "@arkyn/components/modalFooter";
import { ModalHeader } from "@arkyn/components/modalHeader";
import { useModal } from "@arkyn/components/useModal";
import { UserMinus } from "lucide-react";
import { Form, useNavigation } from "react-router";

import { ModalContent } from "./styles";

type RemoveModalData = {
  id: string;
  label: string;
  isMe: boolean;
  status: "pending" | "accepted" | "rejected";
};

function RemoveCollaborator() {
  const { modalIsOpen, modalData, closeModal } = useModal(
    "remove-collaborator"
  );
  const navigation = useNavigation();

  const data = modalData as RemoveModalData | undefined;

  const title = data?.isMe
    ? "Leave traffic source"
    : data?.status === "pending"
      ? "Cancel invite"
      : "Remove collaborator";

  const message = data?.isMe
    ? "You will lose access to this traffic source. The owner will need to invite you again to give it back."
    : data?.status === "pending"
      ? `Cancel the invite sent to ${data?.label}?`
      : `${data?.label} will lose access to this traffic source.`;

  return (
    <FormProvider form={<Form method="post" />}>
      <ModalContainer isVisible={modalIsOpen} makeInvisible={closeModal}>
        <ModalHeader>{title}</ModalHeader>

        <ModalContent>
          <input type="hidden" name="id" value={data?.id} />
          <UserMinus />
          <p>{message}</p>
        </ModalContent>

        <ModalFooter>
          <Button type="button" variant="outline" onClick={closeModal}>
            Cancel
          </Button>
          <Button
            name="_action"
            value={data?.isMe ? "leaveTrafficSource" : "removeCollaborator"}
            scheme="danger"
            isLoading={navigation.state !== "idle"}
          >
            {data?.isMe ? "Leave" : "Confirm"}
          </Button>
        </ModalFooter>
      </ModalContainer>
    </FormProvider>
  );
}

export { RemoveCollaborator };
