import type { HttpTrafficSearchParams } from "~/app/search/httpTrafficSearchParams";
import { SearchResult } from "~/app/shared/searchResult";
import type { HttpTrafficDalDTO } from "~/domain/dal/httpTraffic";
import type { HttpTrafficRecord } from "~/domain/view/httpTrafficRecord";
import { HttpAdapter } from "../adapters/httpAdapter";
import { SchemaValidatorAdapter } from "../adapters/schemaValidatorAdapter";
import { storeMicroservice } from "../http/store";
import { HttpTrafficRecordMapper } from "../mappers/httpTrafficRecord";
import { externalHttpTrafficRecordsSchema } from "../schemas/external/httpTrafficRecord";

class HttpTrafficDal implements HttpTrafficDalDTO {
  // The records listing is the one that accepts every filter (period,
  // domain, pathname, protocol, body content...) and already brings the
  // domain and pathname of each log.
  async listHttpTraffics(
    searchParams: HttpTrafficSearchParams,
    token: string
  ): Promise<SearchResult<HttpTrafficRecord>> {
    let url = "/http-traffic-records";
    url += `/${searchParams.filter?.trafficSourceId}`;
    url += searchParams.toExternal(["trafficSourceId"]);

    const apiResponse = await storeMicroservice.get(url, { token });
    if (!apiResponse.success) throw HttpAdapter.badRequest(apiResponse.message);

    const schemaValidator = new SchemaValidatorAdapter(
      externalHttpTrafficRecordsSchema
    );

    const data = schemaValidator.validate(apiResponse.response);

    return new SearchResult({
      data: data.data.map(HttpTrafficRecordMapper.toEntity),
      meta: {
        page: data.meta.page,
        pageLimit: data.meta.pageLimit,
        totalItems: data.meta.totalItems,
      },
    });
  }
}

export { HttpTrafficDal };
