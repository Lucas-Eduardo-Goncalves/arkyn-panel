import type { SharedTrafficSourceGatewayDTO } from "~/domain/gateways/sharedTrafficSource";

class ListCollaboratorsUseCase {
  constructor(private sharedTrafficSourceGateway: SharedTrafficSourceGatewayDTO) {}

  async execute(trafficSourceId: string, token: string) {
    return await this.sharedTrafficSourceGateway.listCollaborators(
      trafficSourceId,
      token
    );
  }
}

export { ListCollaboratorsUseCase };
