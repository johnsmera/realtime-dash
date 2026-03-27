"use client";

import type { ReactNode } from "react";
import { useEventStream } from "@/app/hooks/useEventStream";
import { DashboardContext } from "./context";

export type DashboardRootProps = {
  url: string;
  children: ReactNode;
};

export function DashboardRoot({ url, children }: DashboardRootProps) {
  const { data, connectionStatus, lastEventTime, recentlyUpdatedIds } =
    useEventStream(url);

  const value = {
    data,
    connectionStatus,
    lastEventTime,
    recentlyUpdatedIds,
  };

  return (
    <DashboardContext.Provider value={value}>
      <main className="relative min-h-screen overflow-hidden bg-slate-950 px-4 py-10 text-slate-100 sm:px-8">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(56,189,248,0.16),transparent_40%),radial-gradient(circle_at_82%_16%,rgba(168,85,247,0.14),transparent_36%),radial-gradient(circle_at_50%_90%,rgba(34,197,94,0.10),transparent_40%)]"
        />
        <section className="mx-auto w-full max-w-7xl space-y-6">{children}</section>
      </main>
    </DashboardContext.Provider>
  );
}
