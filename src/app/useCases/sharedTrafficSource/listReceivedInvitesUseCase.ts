import type { SharedTrafficSourceGatewayDTO } from "~/domain/gateways/sharedTrafficSource";

// Invites waiting for the logged user's answer.
class ListReceivedInvitesUseCase {
  constructor(private sharedTrafficSourceGateway: SharedTrafficSourceGatewayDTO) {}

  async execute(token: string) {
    const shares = await this.sharedTrafficSourceGateway.listReceivedShares(token);
    return shares.filter((share) => share.status === "pending");
  }
}

export { ListReceivedInvitesUseCase };
