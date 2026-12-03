import type {
  ExternalCollaborators,
  ExternalReceivedShares,
} from "~/infra/schemas/external/sharedTrafficSource";

type SharedTrafficSourceGatewayDTO = {
  listCollaborators: (
    trafficSourceId: string,
    token: string
  ) => Promise<ExternalCollaborators>;
  inviteCollaborator: (
    input: { trafficSourceId: string; userEmail: string },
    token: string
  ) => Promise<void>;
  removeShare: (shareId: string, token: string) => Promise<void>;
  listReceivedShares: (token: string) => Promise<ExternalReceivedShares>;
  acceptInvite: (shareId: string, token: string) => Promise<void>;
  rejectInvite: (shareId: string, token: string) => Promise<void>;
};

export type { SharedTrafficSourceGatewayDTO };
