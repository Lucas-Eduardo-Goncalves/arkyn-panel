import { resolveLogPeriod } from "~/app/services/logPeriod";
import { SearchParamsMapper } from "~/app/shared/searchParamsMapper";
import type { ListHttpTrafficsUseCase } from "~/app/useCases/httpTraffic/listHttpTrafficsUseCase";
import { SchemaValidatorAdapter } from "~/infra/adapters/schemaValidatorAdapter";
import { listHttpTrafficsSchema } from "~/infra/schemas/internal/httpTraffic";
import { AuthMiddleware } from "~/main/middlewares/authMiddleware";
import type { RouteDTO } from "~/main/types/route";

class ListHttpTrafficsController {
  constructor(private listHttpTrafficUseCase: ListHttpTrafficsUseCase) {}

  async handle(route: RouteDTO) {
    const user = await AuthMiddleware.authenticate(route);

    const searchParams = SearchParamsMapper.toObject({
      query: route.query,
      params: route.params,
    });

    const schemaValidator = new SchemaValidatorAdapter(listHttpTrafficsSchema);
    const { startDate, endDate, ...validatedParams } =
      schemaValidator.validate(searchParams);

    // Every search is bounded by a period: the selected one, or the last
    // days by default, from the first to the last millisecond of each day.
    const period = resolveLogPeriod({ startDate, endDate }, user.utc);

    const mappedFilter = SearchParamsMapper.toFilter({
      ...validatedParams,
      startDate: period.startInstant,
      endDate: period.endInstant,
    });

    const httpTraffics = await this.listHttpTrafficUseCase.execute(
      mappedFilter,
      user.token
    );

    return {
      ...httpTraffics,
      period: { startDate: period.startDate, endDate: period.endDate },
    };
  }
}

export { ListHttpTrafficsController };
