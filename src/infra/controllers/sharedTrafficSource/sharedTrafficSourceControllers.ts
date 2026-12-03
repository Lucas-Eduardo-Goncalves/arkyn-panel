import type { AnswerInviteUseCase } from "~/app/useCases/sharedTrafficSource/answerInviteUseCase";
import type { InviteCollaboratorUseCase } from "~/app/useCases/sharedTrafficSource/inviteCollaboratorUseCase";
import type { ListCollaboratorsUseCase } from "~/app/useCases/sharedTrafficSource/listCollaboratorsUseCase";
import type { ListReceivedInvitesUseCase } from "~/app/useCases/sharedTrafficSource/listReceivedInvitesUseCase";
import type { RemoveShareUseCase } from "~/app/useCases/sharedTrafficSource/removeShareUseCase";
import { DecodeRequestBodyAdapter } from "~/infra/adapters/decodeRequestBodyAdapter";
import { SchemaValidatorAdapter } from "~/infra/adapters/schemaValidatorAdapter";
import {
  inviteCollaboratorSchema,
  listCollaboratorsSchema,
  shareIdSchema,
} from "~/infra/schemas/internal/sharedTrafficSource";
import { AuthMiddleware } from "~/main/middlewares/authMiddleware";
import type { RouteDTO } from "~/main/types/route";

class ListCollaboratorsController {
  constructor(private listCollaboratorsUseCase: ListCollaboratorsUseCase) {}

  async handle(route: RouteDTO) {
    const user = await AuthMiddleware.authenticate(route);

    const schemaValidator = new SchemaValidatorAdapter(listCollaboratorsSchema);
    const { trafficSourceId } = schemaValidator.validate(route.params);

    return await this.listCollaboratorsUseCase.execute(
      trafficSourceId,
      user.token
    );
  }
}

class InviteCollaboratorController {
  constructor(private inviteCollaboratorUseCase: InviteCollaboratorUseCase) {}

  async handle(route: RouteDTO) {
    const user = await AuthMiddleware.authenticate(route);
    const body = await DecodeRequestBodyAdapter.decode(route.request);

    const schemaValidator = new SchemaValidatorAdapter(inviteCollaboratorSchema);
    const validated = schemaValidator.validate({ ...body, ...route.params });

    return await this.inviteCollaboratorUseCase.execute(
      { trafficSourceId: validated.trafficSourceId, userEmail: validated.userEmail },
      user.token
    );
  }
}

class RemoveShareController {
  constructor(private removeShareUseCase: RemoveShareUseCase) {}

  async handle(route: RouteDTO) {
    const user = await AuthMiddleware.authenticate(route);
    const body = await DecodeRequestBodyAdapter.decode(route.request);

    const schemaValidator = new SchemaValidatorAdapter(shareIdSchema);
    const { id } = schemaValidator.validate(body);

    return await this.removeShareUseCase.execute(id, user.token);
  }
}

class ListReceivedInvitesController {
  constructor(private listReceivedInvitesUseCase: ListReceivedInvitesUseCase) {}

  async handle(route: RouteDTO) {
    const user = await AuthMiddleware.authenticate(route);
    return await this.listReceivedInvitesUseCase.execute(user.token);
  }
}

class AnswerInviteController {
  constructor(
    private answerInviteUseCase: AnswerInviteUseCase,
    private answer: "accept" | "reject"
  ) {}

  async handle(route: RouteDTO) {
    const user = await AuthMiddleware.authenticate(route);
    const body = await DecodeRequestBodyAdapter.decode(route.request);

    const schemaValidator = new SchemaValidatorAdapter(shareIdSchema);
    const { id } = schemaValidator.validate(body);

    return await this.answerInviteUseCase.execute(id, this.answer, user.token);
  }
}

export {
  AnswerInviteController,
  InviteCollaboratorController,
  ListCollaboratorsController,
  ListReceivedInvitesController,
  RemoveShareController,
};
