import { IconButton } from "@arkyn/components/iconButton";
import { useDrawer } from "@arkyn/components/useDrawer";
import { Filter } from "lucide-react";
import { useLoaderData } from "react-router";

import { LineTitle } from "~/client/components/lineTitle";
import { Filters } from "./components/filters";
import { Footer } from "./components/footer";
import { HttpTrafficRecord } from "./components/httpTrafficRecord";
import { Table } from "./components/table";

import type { HttpTrafficLoader } from "~/client/types/httpTrafficLoader";
import { Container } from "./styles";

function formatDay(day: string) {
  const [year, month, date] = day.split("-");
  return `${date}/${month}/${year}`;
}

function HttpTrafficsPage() {
  const { openDrawer } = useDrawer("http-traffic-filters-drawer");
  const { httpTraffics } = useLoaderData<HttpTrafficLoader>();
  const { startDate, endDate } = httpTraffics.period;

  return (
    <Container>
      <LineTitle title="Http traffics">
        <span className="period">
          {formatDay(startDate)} – {formatDay(endDate)}
        </span>
        <IconButton
          icon={Filter}
          aria-label="Open filters"
          onClick={() => openDrawer()}
          variant="outline"
          size="sm"
        />
      </LineTitle>
      <Table />
      <Footer />
      <HttpTrafficRecord />
      <Filters />
    </Container>
  );
}

export { HttpTrafficsPage };
