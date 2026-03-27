"use client";

import type { ReactNode } from "react";
import { useDashboard } from "./context";

export type DashboardHeaderProps = {
  children?: ReactNode;
};

export function Header({ children }: DashboardHeaderProps) {
  const { lastEventTime } = useDashboard();

  return (
    <header className="relative rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.02),0_16px_50px_rgba(2,6,23,0.65)] backdrop-blur-xl sm:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300/80">
            Live Dashboard
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Marketing Metrics em tempo real
          </h1>
          <p className="text-sm text-slate-300 sm:text-base">
            Monitoramento de campanhas com atualizacao automatica via SSE.
          </p>
        </div>

        {children}
      </div>

      <p className="mt-4 text-sm text-slate-400">
        Ultimo evento:{" "}
        <span className="font-medium text-slate-200">
          {lastEventTime ? lastEventTime.toLocaleString("pt-BR") : "-"}
        </span>
      </p>
    </header>
  );
}
