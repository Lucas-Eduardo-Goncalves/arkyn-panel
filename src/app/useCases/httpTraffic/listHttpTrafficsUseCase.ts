import { HttpTrafficSearchParams } from "~/app/search/httpTrafficSearchParams";
import type { HttpTrafficDalDTO } from "~/domain/dal/httpTraffic";

type InputProps = ConstructorParameters<typeof HttpTrafficSearchParams>[0];

class ListHttpTrafficsUseCase {
  constructor(private HttpTrafficDal: HttpTrafficDalDTO) {}

  async execute(input: InputProps, token: string) {
    const searchParams = new HttpTrafficSearchParams(input);

    const httpTraffics = await this.HttpTrafficDal.listHttpTraffics(
      searchParams,
      token
    );

    return httpTraffics.toJson();
  }
}

export { ListHttpTrafficsUseCase };
