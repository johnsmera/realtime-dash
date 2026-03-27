import { Dashboard } from "./components/Dashboard";

export default async function Dash() {
  return (
    <Dashboard url="/api/events">
      <Dashboard.Header>
        <Dashboard.StatusBadge />
      </Dashboard.Header>
      <Dashboard.MetricsTable />
    </Dashboard>
  );
}
