import type { ListTrafficSourcesSummaryUseCase } from "~/app/useCases/trafficMetrics/listTrafficSourcesSummaryUseCase";
import { SchemaValidatorAdapter } from "~/infra/adapters/schemaValidatorAdapter";
import { listTrafficSourcesSummarySchema } from "~/infra/schemas/internal/trafficMetrics";
import { AuthMiddleware } from "~/main/middlewares/authMiddleware";
import type { RouteDTO } from "~/main/types/route";

class ListTrafficSourcesSummaryController {
  constructor(
    private listTrafficSourcesSummaryUseCase: ListTrafficSourcesSummaryUseCase
  ) {}

  async handle(route: RouteDTO) {
    const user = await AuthMiddleware.authenticate(route);

    const schemaValidator = new SchemaValidatorAdapter(
      listTrafficSourcesSummarySchema
    );

    // The listing has its own query params (pagination), only "period" matters here.
    const validatedParams = schemaValidator.validate({
      period: route.query.metricsPeriod,
    });

    return await this.listTrafficSourcesSummaryUseCase.execute(
      validatedParams,
      user.token
    );
  }
}

export { ListTrafficSourcesSummaryController };
