import { Pagination } from "@arkyn/components/pagination";
import { useScopedParams } from "@arkyn/components/useScopedParams";
import { useLoaderData, useLocation, useNavigate } from "react-router";

import type { PathnameLoader } from "~/client/types/pathnameLoader";
import { Container } from "./styles";

function Footer() {
  const {
    pathnames: { meta },
  } = useLoaderData<PathnameLoader>();

  const { page, pageLimit, totalItems } = meta;
  const lastPage = Math.ceil(totalItems / pageLimit);

  const navigate = useNavigate();
  const location = useLocation();
  const scopedParams = useScopedParams(location.search);

  function handlePageChange(page: number) {
    navigate(scopedParams.getScopedSearch({ page }));
  }

  return (
    <Container>
      <p>
        Showing {page} of {lastPage} pages
      </p>

      <Pagination
        currentPage={page}
        registerPerPage={pageLimit}
        totalCountRegisters={totalItems}
        onChange={handlePageChange}
      />
    </Container>
  );
}

export { Footer };
