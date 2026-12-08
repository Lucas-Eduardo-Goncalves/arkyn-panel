import { Badge } from "@arkyn/components/badge";
import { Button } from "@arkyn/components/button";
import { Tooltip } from "@arkyn/components/tooltip";
import { ArrowLeft, Clock, Eye, Server } from "lucide-react";
import { useLoaderData, useNavigate } from "react-router";

import { useTrafficSourceAccess } from "~/client/hooks/useTrafficSourceAccess";
import type { TrafficSourceLayoutLoader } from "~/client/types/trafficSourceLayoutLoader";
import { Container } from "./styles";

function Header() {
  const loaderData = useLoaderData<TrafficSourceLayoutLoader>();
  const navigate = useNavigate();
  const { isReadOnly } = useTrafficSourceAccess();

  function handleBack() {
    navigate("/traffic-sources");
  }

  return (
    <Container>
      <div className="informationArea">
        <div className="titleRow">
          <h1>
            {loaderData.trafficSource.name
              .replaceAll("**", " |")
              .replace(" |", "")}
          </h1>

          {isReadOnly && (
            <Tooltip
              orientation="bottom"
              text="This traffic source was shared with you. You can see its logs and metrics, but only the owner can change it."
            >
              <Badge scheme="info" leftIcon={Eye}>
                Read-only
              </Badge>
            </Tooltip>
          )}
        </div>

        <div className="informationGroup">
          <div className="informationRow">
            <Clock />
            <p>{loaderData.trafficSource.createdAt}</p>
          </div>

          <div className="informationRow">
            <Server />
            <p>{loaderData.trafficSource.trafficDomain}</p>
          </div>
        </div>
      </div>

      <Button variant="outline" leftIcon={ArrowLeft} onClick={handleBack}>
        Back to traffic sources
      </Button>
    </Container>
  );
}

export { Header };
