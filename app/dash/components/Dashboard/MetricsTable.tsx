"use client";

import { useDashboard } from "./context";

export function MetricsTable() {
  const { data, recentlyUpdatedIds } = useDashboard();

  return (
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
  );
}
