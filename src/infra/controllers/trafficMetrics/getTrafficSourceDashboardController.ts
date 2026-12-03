import { SearchParamsMapper } from "~/app/shared/searchParamsMapper";
import type { GetTrafficSourceDashboardUseCase } from "~/app/useCases/trafficMetrics/getTrafficSourceDashboardUseCase";
import { SchemaValidatorAdapter } from "~/infra/adapters/schemaValidatorAdapter";
import { getTrafficSourceDashboardSchema } from "~/infra/schemas/internal/trafficMetrics";
import { AuthMiddleware } from "~/main/middlewares/authMiddleware";
import type { RouteDTO } from "~/main/types/route";

class GetTrafficSourceDashboardController {
  constructor(
    private getTrafficSourceDashboardUseCase: GetTrafficSourceDashboardUseCase
  ) {}

  async handle(route: RouteDTO) {
    const user = await AuthMiddleware.authenticate(route);

    const searchParams = SearchParamsMapper.toObject({
      query: route.query,
      params: route.params,
    });

    const schemaValidator = new SchemaValidatorAdapter(
      getTrafficSourceDashboardSchema
    );

    const validatedParams = schemaValidator.validate(searchParams);

    return await this.getTrafficSourceDashboardUseCase.execute(
      validatedParams,
      user.token
    );
  }
}

export { GetTrafficSourceDashboardController };
