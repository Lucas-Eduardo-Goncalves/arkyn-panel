import { z } from "zod";
import type { ListDomainsUseCase } from "~/app/useCases/domain/listDomainsUseCase";
import type { ListPathnamesUseCase } from "~/app/useCases/pathname/listPathnamesUseCase";
import { AuthMiddleware } from "~/main/middlewares/authMiddleware";
import type { RouteDTO } from "~/main/types/route";

// Largest page the store accepts.
const OPTIONS_LIMIT = 100;

const uuidSchema = z.uuidv7();

// Options for the domain and pathname selects of the logs filters. Pathnames
// belong to a domain, so they are only listed once a domain is filtered.
class ListHttpTrafficFilterOptionsController {
  constructor(
    private listDomainsUseCase: ListDomainsUseCase,
    private listPathnamesUseCase: ListPathnamesUseCase
  ) {}

  async handle(route: RouteDTO) {
    const user = await AuthMiddleware.authenticate(route);

    const trafficSourceId = route.params.trafficSourceId;
    const domainId = uuidSchema.safeParse(route.query.domainId).data;

    const [domains, pathnames] = await Promise.all([
      this.listDomainsUseCase.execute(
        {
          pageLimit: OPTIONS_LIMIT,
          sort: "value",
          sortDirection: "asc",
          filter: { trafficSourceId },
        },
        user.token
      ),
      domainId
        ? this.listPathnamesUseCase.execute(
            {
              pageLimit: OPTIONS_LIMIT,
              sort: "value",
              sortDirection: "asc",
              filter: { trafficSourceId, domainId },
            },
            user.token
          )
        : null,
    ]);

    return {
      domains: domains.data,
      pathnames: pathnames?.data ?? [],
      totalPathnames: pathnames?.meta.totalItems ?? 0,
    };
  }
}

export { ListHttpTrafficFilterOptionsController };
