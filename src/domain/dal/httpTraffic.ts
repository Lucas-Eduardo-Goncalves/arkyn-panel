import type { HttpTrafficSearchParams } from "~/app/search/httpTrafficSearchParams";
import type { SearchResult } from "~/app/shared/searchResult";
import type { HttpTrafficRecord } from "../view/httpTrafficRecord";

type HttpTrafficDalDTO = {
  listHttpTraffics: (
    searchParams: HttpTrafficSearchParams,
    token: string
  ) => Promise<SearchResult<HttpTrafficRecord>>;
};

export type { HttpTrafficDalDTO };
