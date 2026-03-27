"use client";

import { useEventStream } from "@/app/hooks/useEventStream";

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

export const DashWrapper = () => {
  const { data, connectionStatus, lastEventTime, recentlyUpdatedIds } =
    useEventStream("/api/events");

  const conn = statusLabel[connectionStatus];

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 px-4 py-10 text-slate-100 sm:px-8">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(56,189,248,0.16),transparent_40%),radial-gradient(circle_at_82%_16%,rgba(168,85,247,0.14),transparent_36%),radial-gradient(circle_at_50%_90%,rgba(34,197,94,0.10),transparent_40%)]"
      />
      <section className="mx-auto w-full max-w-7xl space-y-6">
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

            <div
              className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium ring-1 ${conn.badgeClass}`}
            >
              <span
                aria-hidden
                className={`h-2.5 w-2.5 rounded-full shadow-[0_0_0_5px] shadow-current/25 ${conn.dotClass}`}
              />
              {conn.text}
            </div>
          </div>

          <p className="mt-4 text-sm text-slate-400">
            Ultimo evento:{" "}
            <span className="font-medium text-slate-200">
              {lastEventTime ? lastEventTime.toLocaleString("pt-BR") : "-"}
            </span>
          </p>
        </header>

        <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900/70 shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur">
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.03] text-xs uppercase tracking-[0.15em] text-slate-400">
                  <th className="px-4 py-3 text-left font-semibold">Campanha</th>
                  <th className="px-4 py-3 text-left font-semibold">Canal</th>
                  <th className="px-4 py-3 text-right font-semibold">Imp.</th>
                  <th className="px-4 py-3 text-right font-semibold">Cliques</th>
                  <th className="px-4 py-3 text-right font-semibold">Conv.</th>
                  <th className="px-4 py-3 text-right font-semibold">CTR</th>
                  <th className="px-4 py-3 text-right font-semibold">CPC</th>
                  <th className="px-4 py-3 text-right font-semibold">CPA</th>
                  <th className="px-4 py-3 text-right font-semibold">ROAS</th>
                </tr>
              </thead>
              <tbody>
                {data.length === 0 ? (
                  <tr>
                    <td
                      colSpan={9}
                      className="px-6 py-14 text-center text-sm text-slate-400"
                    >
                      Aguardando dados...
                    </td>
                  </tr>
                ) : (
                  data.map((row) => (
                    <tr
                      key={row.id}
                      className={
                        recentlyUpdatedIds.has(row.id)
                          ? "bg-emerald-400/[0.12] transition-colors duration-500"
                          : "border-b border-white/5 transition-colors duration-500 hover:bg-white/[0.03]"
                      }
                    >
                      <td className="px-4 py-3 font-medium text-slate-100">
                        {row.campaign}
                      </td>
                      <td className="px-4 py-3 text-slate-300">{row.channel}</td>
                      <td className="px-4 py-3 text-right tabular-nums text-slate-300">
                        {row.impressions.toLocaleString("pt-BR")}
                      </td>
                      <td className="px-4 py-3 text-right tabular-nums text-slate-300">
                        {row.clicks.toLocaleString("pt-BR")}
                      </td>
                      <td className="px-4 py-3 text-right tabular-nums text-slate-300">
                        {row.conversions.toLocaleString("pt-BR")}
                      </td>
                      <td className="px-4 py-3 text-right tabular-nums font-medium text-cyan-200">
                        {row.ctr.toFixed(2)}%
                      </td>
                      <td className="px-4 py-3 text-right tabular-nums text-slate-300">
                        R$ {row.cpc.toFixed(2)}
                      </td>
                      <td className="px-4 py-3 text-right tabular-nums text-slate-300">
                        R$ {row.cpa.toFixed(2)}
                      </td>
                      <td className="px-4 py-3 text-right tabular-nums font-semibold text-violet-200">
                        {row.roas.toFixed(2)}x
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
};
