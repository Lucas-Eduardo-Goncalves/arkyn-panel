import type { SharedTrafficSourceGatewayDTO } from "~/domain/gateways/sharedTrafficSource";

// Owner removing a collaborator / cancelling an invite, or a collaborator
// leaving the traffic source.
class RemoveShareUseCase {
  constructor(private sharedTrafficSourceGateway: SharedTrafficSourceGatewayDTO) {}

  async execute(shareId: string, token: string) {
    await this.sharedTrafficSourceGateway.removeShare(shareId, token);

    return {
      closeModal: true,
      message: "Access removed successfully",
      type: "success",
    };
  }
}

export { RemoveShareUseCase };
