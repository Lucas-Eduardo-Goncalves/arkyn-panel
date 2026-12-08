import { Button } from "@arkyn/components/button";
import { Divider } from "@arkyn/components/divider";
import { IconButton } from "@arkyn/components/iconButton";
import { Tooltip } from "@arkyn/components/tooltip";
import { useModal } from "@arkyn/components/useModal";
import { AlertCircle, Clock, Database, PenLine, Trash2 } from "lucide-react";
import { Link, useNavigate } from "react-router";

import { DomainStatus } from "../../utilities/domainStatus";
import { Container } from "./styles";
import { useLayout } from "~/client/hooks/useLayout";

type CardMetrics = {
  totalRequests: number;
  fatal: number;
  errorRate: number;
  lastTrafficAt: string | null;
  stored?: { httpTraffics: number; coreLogs: number };
};

type CardProps = {
  id: string;
  name: string;
  fullName: string;
  userOwnerId: string;
  trafficDomain: string;
  createdAt: string;
  metrics: CardMetrics | null;
};

function formatCount(value: number | undefined) {
  if (value === undefined) return "--";
  if (value < 10_000) return value.toLocaleString("en-US");
  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
}

function Card(props: CardProps) {
  const { openModal } = useModal();
  const navigate = useNavigate();
  const { user } = useLayout();

  function handleViewDetails(trafficSourceId: string) {
    navigate(`/traffic-sources/${trafficSourceId}`);
  }

  return (
    <Container>
      <strong>{props.name}</strong>

      <div className="domain">
        <small>Domain:</small>
        <a href={props.trafficDomain} target="_blank">
          {props.trafficDomain}
        </a>
      </div>

      <div
        className="stats"
        title={
          props.metrics
            ? `Last 24 hours · ${props.metrics.errorRate}% of requests returned 4xx/5xx`
            : "Metrics unavailable"
        }
      >
        <div>
          <strong className="success">
            {formatCount(props.metrics?.totalRequests)}
          </strong>
          <p>Http traffics</p>
        </div>

        <Divider orientation="vertical" />

        <div>
          <strong className="danger">{formatCount(props.metrics?.fatal)}</strong>
          <p>Fatal errors</p>
        </div>

        <small className="period">24h</small>
      </div>

      <div className="lastTraffic">
        <Clock aria-hidden />
        <small>
          Last traffic:{" "}
          {props.metrics ? (props.metrics.lastTrafficAt ?? "never") : "--"}
        </small>
      </div>

      {props.metrics?.stored && (
        <div className="lastTraffic">
          <Database aria-hidden />
          <small>
            Stored:{" "}
            {formatCount(
              props.metrics.stored.httpTraffics + props.metrics.stored.coreLogs
            )}{" "}
            logs
          </small>
        </div>
      )}

      <Divider />

      <div className="buttons">
        <DomainStatus domain={props.trafficDomain} />

        {user.id === props.userOwnerId && (
          <>
            <IconButton
              aria-label="Delete traffic source"
              variant="outline"
              scheme="danger"
              icon={Trash2}
              size="sm"
              onClick={() =>
                openModal("delete-traffic-source", { id: props.id })
              }
            />

            <IconButton
              aria-label="Edit traffic source"
              variant="outline"
              scheme="warning"
              icon={PenLine}
              size="sm"
              onClick={() => openModal("edit-traffic-source", props)}
            />
          </>
        )}

        {user.id !== props.userOwnerId && (
          <Tooltip
            orientation="right"
            text="Shared with you (read-only). You can see its logs and metrics, but only the owner can edit or delete it."
          >
            <IconButton
              aria-label="Information about permissions"
              variant="invisible"
              scheme="info"
              icon={AlertCircle}
              size="sm"
            />
          </Tooltip>
        )}

        <Button
          variant="outline"
          size="sm"
          onClick={() => handleViewDetails(props.id)}
        >
          Manage
        </Button>
      </div>
    </Container>
  );
}

export { Card };
