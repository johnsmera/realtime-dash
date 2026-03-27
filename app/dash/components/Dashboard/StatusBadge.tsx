"use client";

import { useDashboard } from "./context";

const statusLabel: Record<
  "connecting" | "connected" | "disconnected",
  { text: string; dotClass: string; badgeClass: string }
> = {
  connecting: {
    text: "Conectando...",
    dotClass: "bg-amber-500",
    badgeClass: "bg-amber-400/15 text-amber-200 ring-amber-400/35",
  },
  connected: {
    text: "Ao vivo (SSE)",
    dotClass: "bg-emerald-500",
    badgeClass: "bg-emerald-400/15 text-emerald-200 ring-emerald-400/35",
  },
  disconnected: {
    text: "Desconectado",
    dotClass: "bg-rose-500",
    badgeClass: "bg-rose-400/15 text-rose-200 ring-rose-400/35",
  },
};

export function StatusBadge() {
  const { connectionStatus } = useDashboard();
  const conn = statusLabel[connectionStatus];

  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium ring-1 ${conn.badgeClass}`}
    >
      <span
        aria-hidden
        className={`h-2.5 w-2.5 rounded-full shadow-[0_0_0_5px] shadow-current/25 ${conn.dotClass}`}
      />
      {conn.text}
    </div>
  );
}
