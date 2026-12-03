import { z } from "zod";

const listCollaboratorsSchema = z.object({
  trafficSourceId: z.uuid("Traffic source ID is required"),
});

const inviteCollaboratorSchema = z.object({
  trafficSourceId: z.uuid("Traffic source ID is required"),
  userEmail: z.email("Invalid email format"),
});

const shareIdSchema = z.object({
  id: z.uuid("Invite ID is required"),
});

export { inviteCollaboratorSchema, listCollaboratorsSchema, shareIdSchema };
