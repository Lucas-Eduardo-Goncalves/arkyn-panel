import { ListDomainsUseCase } from "~/app/useCases/domain/listDomainsUseCase";
import { ListPathnamesUseCase } from "~/app/useCases/pathname/listPathnamesUseCase";
import { ListHttpTrafficFilterOptionsController } from "~/infra/controllers/httpTraffic/listHttpTrafficFilterOptionsController";
import { DomainDal } from "~/infra/dal/domain";
import { PathnameDal } from "~/infra/dal/pathname";

const listDomainsUseCase = new ListDomainsUseCase(new DomainDal());
const listPathnamesUseCase = new ListPathnamesUseCase(new PathnameDal());
const listHttpTrafficFilterOptionsController =
  new ListHttpTrafficFilterOptionsController(
    listDomainsUseCase,
    listPathnamesUseCase
  );

const listHttpTrafficFilterOptions = {
  handle: listHttpTrafficFilterOptionsController.handle.bind(
    listHttpTrafficFilterOptionsController
  ),
};

export { listHttpTrafficFilterOptions };
