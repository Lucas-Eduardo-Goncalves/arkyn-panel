import type { SharedTrafficSourceGatewayDTO } from "~/domain/gateways/sharedTrafficSource";

type InputProps = { trafficSourceId: string; userEmail: string };

class InviteCollaboratorUseCase {
  constructor(private sharedTrafficSourceGateway: SharedTrafficSourceGatewayDTO) {}

  async execute(input: InputProps, token: string) {
    await this.sharedTrafficSourceGateway.inviteCollaborator(input, token);

    return {
      closeModal: true,
      message: `Invite sent to ${input.userEmail}`,
      type: "success",
    };
  }
}

export { InviteCollaboratorUseCase };
