import { DashboardRoot } from "./Root";
import { Header } from "./Header";
import { StatusBadge } from "./StatusBadge";
import { MetricsTable } from "./MetricsTable";

export const Dashboard = Object.assign(DashboardRoot, {
  Header,
  StatusBadge,
  MetricsTable,
});

export type { DashboardRootProps } from "./Root";
export { useDashboard } from "./context";
export type { DashboardContextValue } from "./context";
