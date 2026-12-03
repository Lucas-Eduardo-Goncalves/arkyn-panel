import type { SharedTrafficSourceGatewayDTO } from "~/domain/gateways/sharedTrafficSource";

class AnswerInviteUseCase {
  constructor(private sharedTrafficSourceGateway: SharedTrafficSourceGatewayDTO) {}

  async execute(shareId: string, answer: "accept" | "reject", token: string) {
    if (answer === "accept") {
      await this.sharedTrafficSourceGateway.acceptInvite(shareId, token);
      return { message: "Invite accepted", type: "success" };
    }

    await this.sharedTrafficSourceGateway.rejectInvite(shareId, token);
    return { message: "Invite declined", type: "success" };
  }
}

export { AnswerInviteUseCase };
