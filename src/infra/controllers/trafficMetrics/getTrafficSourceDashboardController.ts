import { SearchParamsMapper } from "~/app/shared/searchParamsMapper";
import type { DashboardInput } from "~/app/useCases/trafficMetrics/dashboardInput";
import { SchemaValidatorAdapter } from "~/infra/adapters/schemaValidatorAdapter";
import { getTrafficSourceDashboardSchema } from "~/infra/schemas/internal/trafficMetrics";
import { AuthMiddleware } from "~/main/middlewares/authMiddleware";
import type { RouteDTO } from "~/main/types/route";

type DashboardUseCase<Output> = {
  execute: (input: DashboardInput, token: string) => Promise<Output>;
};

// Shared by every dashboard tab: each tab has its own use case that only
// fetches the metrics it renders.
class GetTrafficSourceDashboardController<Output> {
  constructor(private dashboardUseCase: DashboardUseCase<Output>) {}

  async handle(route: RouteDTO): Promise<Output> {
    const user = await AuthMiddleware.authenticate(route);

    const searchParams = SearchParamsMapper.toObject({
      query: route.query,
      params: route.params,
    });

    const schemaValidator = new SchemaValidatorAdapter(
      getTrafficSourceDashboardSchema
    );

    const validatedParams = schemaValidator.validate(searchParams);

    return await this.dashboardUseCase.execute(validatedParams, user.token);
  }
}

export { GetTrafficSourceDashboardController };
