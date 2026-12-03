import { loader } from "~/main/routes/route.home";

type DashboardLoader = Awaited<ReturnType<typeof loader>>;
type DashboardData = DashboardLoader["dashboard"];

export type { DashboardData, DashboardLoader };
