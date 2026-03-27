"use client";

import { createContext, useContext } from "react";
import type { MarketingMetric } from "@/domain/MarketingMetric";
import type { ConnectionStatus } from "@/app/hooks/useCustomSSEConnection";

export type DashboardContextValue = {
  data: MarketingMetric[];
  connectionStatus: ConnectionStatus;
  lastEventTime: Date | null;
  recentlyUpdatedIds: Set<string>;
};

export const DashboardContext = createContext<DashboardContextValue | null>(
  null
);

export function useDashboard(): DashboardContextValue {
  const ctx = useContext(DashboardContext);
  if (!ctx) {
    throw new Error("useDashboard must be used within Dashboard");
  }
  return ctx;
}
