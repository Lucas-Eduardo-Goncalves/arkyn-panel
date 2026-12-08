import { TableBody } from "@arkyn/components/tableBody";
import { TableContainer } from "@arkyn/components/tableContainer";
import { TableHeader } from "@arkyn/components/tableHeader";
import { useLoaderData } from "react-router";

import type { PathnameLoader } from "~/client/types/pathnameLoader";
import { Container } from "./styles";

function Table() {
  const { pathnames } = useLoaderData<PathnameLoader>();

  return (
    <Container>
      <TableContainer>
        <TableHeader>
          <th>Value</th>
          <th>Created at</th>
        </TableHeader>

        <TableBody emptyMessage="Empty table">
          {pathnames.data.map((pathname) => (
            <tr key={pathname.id}>
              <td>
                <p className="code">{pathname.value}</p>
              </td>
              <td>{pathname.createdAt}</td>
            </tr>
          ))}
        </TableBody>
      </TableContainer>
    </Container>
  );
}

export { Table };
