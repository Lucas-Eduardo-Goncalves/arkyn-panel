import { useLoaderData } from "react-router";

import type { DashboardResponsesLoader } from "~/client/types/dashboardLoader";
import {
  LogLevelsPanel,
  MethodsPanel,
  StatusCodesPanel,
} from "./components/responsePanels";
import { Container } from "./styles";

function DashboardResponsesPage() {
  const { dashboard } = useLoaderData<DashboardResponsesLoader>();

  return (
    <Container>
      <div className="row">
        <StatusCodesPanel statusCodes={dashboard.statusCodes} />
        <div className="stack">
          <MethodsPanel methods={dashboard.methods} />
          <LogLevelsPanel overview={dashboard.overview} />
        </div>
      </div>
    </Container>
  );
}

export { DashboardResponsesPage };
