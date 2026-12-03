import { styled } from "@linaria/react";
import { Link, useLocation } from "react-router";

import type { MetricsPeriodKey } from "~/domain/gateways/trafficMetrics";

const PERIODS: MetricsPeriodKey[] = ["1h", "24h", "7d", "30d"];

const Container = styled.nav`
  display: inline-flex;
  padding: 3px;
  gap: 2px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background-color: var(--background-foreground);

  a {
    padding: 4px 12px;
    border-radius: 6px;
    font-size: 13px;
    font-weight: 500;
    line-height: 20px;
    color: var(--text-body);
    text-decoration: none;

    &:hover {
      background-color: var(--card-foreground-secondary);
    }

    &.active {
      color: var(--white);
      background-color: rgb(var(--spotlight-primary));
    }
  }
`;

type QuerySwitcherProps<T extends string> = {
  name: string;
  value: T;
  options: { value: T; label: string }[];
  ariaLabel: string;
};

// Segmented control backed by a query param, so the state lives in the URL
// and the loader refetches on change.
function QuerySwitcher<T extends string>(props: QuerySwitcherProps<T>) {
  const location = useLocation();

  function hrefFor(value: T) {
    const searchParams = new URLSearchParams(location.search);
    searchParams.set(props.name, value);
    return `${location.pathname}?${searchParams.toString()}`;
  }

  return (
    <Container aria-label={props.ariaLabel}>
      {props.options.map((option) => (
        <Link
          key={option.value}
          to={hrefFor(option.value)}
          className={option.value === props.value ? "active" : ""}
          aria-current={option.value === props.value ? "true" : undefined}
          preventScrollReset
        >
          {option.label}
        </Link>
      ))}
    </Container>
  );
}

function PeriodSelector({ value }: { value: MetricsPeriodKey }) {
  return (
    <QuerySwitcher
      name="period"
      value={value}
      ariaLabel="Metrics period"
      options={PERIODS.map((period) => ({ value: period, label: period }))}
    />
  );
}

export { PeriodSelector, QuerySwitcher };
