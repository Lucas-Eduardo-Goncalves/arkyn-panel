import { Button } from "@arkyn/components/button";
import { DatePicker } from "@arkyn/components/datePicker";
import { DrawerContainer } from "@arkyn/components/drawerContainer";
import { DrawerHeader } from "@arkyn/components/drawerHeader";
import { Input } from "@arkyn/components/input";
import { Select } from "@arkyn/components/select";
import { useDrawer } from "@arkyn/components/useDrawer";
import { useScopedParams } from "@arkyn/components/useScopedParams";
import { type FormEvent, useRef, useState } from "react";
import { useLoaderData, useLocation, useNavigate } from "react-router";

import type { HttpTrafficLoader } from "~/client/types/httpTrafficLoader";
import { httpStatusOptions } from "../../utilities/httpStatusOptions";
import { DrawerContent } from "./styles";

// Dates travel as calendar days (YYYY-MM-DD); the server turns them into the
// first and last millisecond of each day in the user's timezone.
function parseDay(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function formatDay(date: Date) {
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function Filters() {
  const location = useLocation();

  // Remount the form on every search so its fields mirror the applied filters.
  return <FiltersDrawer key={location.search} />;
}

function FiltersDrawer() {
  const { drawerIsOpen, closeDrawer } = useDrawer(
    "http-traffic-filters-drawer"
  );

  const { httpTraffics, filterOptions } = useLoaderData<HttpTrafficLoader>();
  const { period } = httpTraffics;

  const navigate = useNavigate();
  const location = useLocation();
  const scopedParams = useScopedParams(location.search);
  const formRef = useRef<HTMLFormElement>(null);

  const [range, setRange] = useState<[Date, Date]>([
    parseDay(period.startDate),
    parseDay(period.endDate),
  ]);

  function applyFilters(overrides: Record<string, string | null> = {}) {
    if (!formRef.current) return;

    const formData = new FormData(formRef.current);
    const searchParams = new URLSearchParams();

    formData.forEach((value, key) => {
      if (typeof value !== "string" || value.trim() === "") return;
      if (key === "period") return; // DatePicker's own field, sent as start/end
      searchParams.set(key, value.trim());
    });

    searchParams.set("startDate", formatDay(range[0]));
    searchParams.set("endDate", formatDay(range[1]));

    for (const [key, value] of Object.entries(overrides)) {
      if (value) searchParams.set(key, value);
      else searchParams.delete(key);
    }

    navigate(`${location.pathname}?${searchParams.toString()}`);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    applyFilters();
    closeDrawer();
  }

  // Pathnames belong to a domain: apply right away so the pathname select is
  // loaded with the paths of the chosen domain.
  function handleDomainChange(domainId: string) {
    applyFilters({ domainId, pathnameId: null });
  }

  function handleClearFilters() {
    navigate(location.pathname);
    closeDrawer();
  }

  const selectedDomainId = scopedParams.getParam("domainId") || "";
  const hasMorePathnames =
    filterOptions.totalPathnames > filterOptions.pathnames.length;

  return (
    <DrawerContainer
      isVisible={drawerIsOpen}
      makeInvisible={closeDrawer}
      orientation="right"
    >
      <DrawerHeader>Filter http traffics:</DrawerHeader>
      <DrawerContent method="get" ref={formRef} onSubmit={handleSubmit}>
        <DatePicker
          type="range"
          name="period"
          label="Period:"
          showAsterisk
          value={range}
          onChange={setRange}
        />

        <Input
          label="Log identifier:"
          name="id"
          defaultValue={scopedParams.getParam("id") || ""}
        />

        <Select
          label="Status:"
          name="status"
          isSearchable
          defaultValue={scopedParams.getParam("status") || ""}
          options={httpStatusOptions}
        />

        <Select
          label="Method:"
          name="method"
          defaultValue={scopedParams.getParam("method") || ""}
          options={[
            { label: "get", value: "get" },
            { label: "post", value: "post" },
            { label: "put", value: "put" },
            { label: "patch", value: "patch" },
            { label: "delete", value: "delete" },
          ]}
        />

        <Select
          label="Level:"
          name="level"
          defaultValue={scopedParams.getParam("level") || ""}
          options={[
            { label: "Info", value: "info" },
            { label: "Warning", value: "warning" },
            { label: "Fatal", value: "fatal" },
          ]}
        />

        <Select
          label="Protocol:"
          name="protocol"
          defaultValue={scopedParams.getParam("protocol") || ""}
          options={[
            { label: "https", value: "https" },
            { label: "http", value: "http" },
          ]}
        />

        <Select
          label="Domain:"
          name="domainId"
          isSearchable
          defaultValue={selectedDomainId}
          onChange={handleDomainChange}
          options={filterOptions.domains.map((domain) => ({
            label: domain.value,
            value: domain.id,
          }))}
        />

        <Select
          label="Pathname:"
          name="pathnameId"
          isSearchable
          disabled={!selectedDomainId}
          placeholder={selectedDomainId ? undefined : "Select a domain first"}
          defaultValue={scopedParams.getParam("pathnameId") || ""}
          options={filterOptions.pathnames.map((pathname) => ({
            label: pathname.value,
            value: pathname.id,
          }))}
        />
        {hasMorePathnames && (
          <small className="hint">
            Showing the first {filterOptions.pathnames.length} of{" "}
            {filterOptions.totalPathnames} paths of this domain.
          </small>
        )}

        <Input
          label="Request body contains:"
          name="requestBodyPreview"
          defaultValue={scopedParams.getParam("requestBodyPreview") || ""}
        />

        <Input
          label="Response body contains:"
          name="responseBodyPreview"
          defaultValue={scopedParams.getParam("responseBodyPreview") || ""}
        />

        <Select
          label="Items per page:"
          name="pageLimit"
          defaultValue={scopedParams.getParam("pageLimit") || "10"}
          options={[
            { label: "10", value: "10" },
            { label: "20", value: "20" },
            { label: "50", value: "50" },
            { label: "100", value: "100" },
          ]}
        />

        <Select
          label="Sort:"
          name="sort"
          defaultValue={scopedParams.getParam("sort") || "createdAt"}
          options={[
            { label: "Created at", value: "createdAt" },
            { label: "Elapsed time", value: "elapsedTime" },
            { label: "Status", value: "status" },
            { label: "Method", value: "method" },
            { label: "Level", value: "level" },
          ]}
        />

        <Select
          label="Sort direction:"
          name="sortDirection"
          defaultValue={scopedParams.getParam("sortDirection") || "desc"}
          options={[
            { label: "Descending", value: "desc" },
            { label: "Ascending", value: "asc" },
          ]}
        />

        <div className="buttonsGroup">
          <Button type="submit">Apply</Button>
          {location.search && (
            <Button
              variant="ghost"
              scheme="danger"
              type="button"
              onClick={handleClearFilters}
            >
              Clear filters
            </Button>
          )}
        </div>
      </DrawerContent>
    </DrawerContainer>
  );
}

export { Filters };
