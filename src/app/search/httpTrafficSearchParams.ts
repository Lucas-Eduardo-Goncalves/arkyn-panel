import { SearchParams } from "../shared/searchParams";

type Filter = {
  id?: string;
  method?: "get" | "post" | "put" | "delete" | "patch";
  level?: "info" | "warning" | "fatal";
  status?: number;
  protocol?: "https" | "http";
  domainId?: string;
  pathnameId?: string;
  requestBodyPreview?: string;
  responseBodyPreview?: string;
  /** ISO instant, inclusive. */
  startDate: string;
  /** ISO instant, inclusive. */
  endDate: string;
  trafficSourceId: string;
};

class HttpTrafficSearchParams extends SearchParams<Filter> {}

export { HttpTrafficSearchParams };
