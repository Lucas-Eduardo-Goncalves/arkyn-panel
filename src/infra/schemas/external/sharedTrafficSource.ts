import { z } from "zod";

const shareStatusSchema = z.enum(["pending", "accepted", "rejected"]);

const externalCollaboratorsSchema = z.object({
  trafficSourceId: z.string(),
  ownerId: z.string(),
  canManage: z.boolean(),
  collaborators: z
    .object({
      id: z.string(),
      userId: z.string(),
      email: z.string().nullable(),
      name: z.string().nullable(),
      permission: z.enum(["readOnly"]),
      status: shareStatusSchema,
      isMe: z.boolean(),
      invitedAt: z.string(),
      updatedAt: z.string(),
    })
    .array(),
});

// Invites received by the logged user (GET /shared-traffic-sources).
const externalReceivedSharesSchema = z
  .object({
    id: z.string(),
    userId: z.string(),
    status: shareStatusSchema,
    permission: z.enum(["readOnly"]),
    createdAt: z.string(),
    trafficSource: z.object({
      id: z.string(),
      name: z.string(),
      trafficDomain: z.string(),
    }),
  })
  .array();

type ExternalCollaborators = z.infer<typeof externalCollaboratorsSchema>;
type ExternalReceivedShares = z.infer<typeof externalReceivedSharesSchema>;

export {
  externalCollaboratorsSchema,
  externalReceivedSharesSchema,
  type ExternalCollaborators,
  type ExternalReceivedShares,
};
