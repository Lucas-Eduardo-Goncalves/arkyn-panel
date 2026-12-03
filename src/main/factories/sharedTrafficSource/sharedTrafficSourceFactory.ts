import { AnswerInviteUseCase } from "~/app/useCases/sharedTrafficSource/answerInviteUseCase";
import { InviteCollaboratorUseCase } from "~/app/useCases/sharedTrafficSource/inviteCollaboratorUseCase";
import { ListCollaboratorsUseCase } from "~/app/useCases/sharedTrafficSource/listCollaboratorsUseCase";
import { ListReceivedInvitesUseCase } from "~/app/useCases/sharedTrafficSource/listReceivedInvitesUseCase";
import { RemoveShareUseCase } from "~/app/useCases/sharedTrafficSource/removeShareUseCase";
import {
  AnswerInviteController,
  InviteCollaboratorController,
  ListCollaboratorsController,
  ListReceivedInvitesController,
  RemoveShareController,
} from "~/infra/controllers/sharedTrafficSource/sharedTrafficSourceControllers";
import { SharedTrafficSourceGateway } from "~/infra/gateways/sharedTrafficSource";
import type { RouteDTO } from "~/main/types/route";

const gateway = new SharedTrafficSourceGateway();

function toHandler<T>(controller: { handle: (route: RouteDTO) => Promise<T> }) {
  return { handle: (route: RouteDTO) => controller.handle(route) };
}

const listCollaborators = toHandler(
  new ListCollaboratorsController(new ListCollaboratorsUseCase(gateway))
);

const inviteCollaborator = toHandler(
  new InviteCollaboratorController(new InviteCollaboratorUseCase(gateway))
);

const removeShare = toHandler(
  new RemoveShareController(new RemoveShareUseCase(gateway))
);

const listReceivedInvites = toHandler(
  new ListReceivedInvitesController(new ListReceivedInvitesUseCase(gateway))
);

const answerInviteUseCase = new AnswerInviteUseCase(gateway);

const acceptInvite = toHandler(
  new AnswerInviteController(answerInviteUseCase, "accept")
);

const rejectInvite = toHandler(
  new AnswerInviteController(answerInviteUseCase, "reject")
);

export {
  acceptInvite,
  inviteCollaborator,
  listCollaborators,
  listReceivedInvites,
  rejectInvite,
  removeShare,
};
