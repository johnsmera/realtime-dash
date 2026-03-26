"use client";

import { usePolling } from "@/app/hooks/usePolling";

export const DashWrapper = () => {
  const { data: syncData, lastFetch, status } = usePolling("/api/data", 10000);

  const renderStatus = () => {
    const components = {
      fetching: <span>Fetching...</span>,
      updated: <span>Updated</span>,
    };

    return components[status];
  };

  return (
    <main style={{ padding: "24px", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ marginBottom: "16px" }}>Marketing Live Metrics</h1>
      {renderStatus()}
      
      <p style={{ marginBottom: "16px" }}>
        Last fetch: {lastFetch.toLocaleString("pt-BR")}
      </p>

      <div
        style={{
          overflowX: "auto",
          border: "1px solid #e5e7eb",
          borderRadius: "8px",
          padding: "12px",
        }}
      >
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th align="left">Campanha</th>
              <th align="left">Canal</th>
              <th align="right">Imp.</th>
              <th align="right">Cliques</th>
              <th align="right">Conv.</th>
              <th align="right">CTR</th>
              <th align="right">CPC</th>
              <th align="right">CPA</th>
              <th align="right">ROAS</th>
            </tr>
          </thead>
          <tbody>
            {syncData.map((row) => (
              <tr key={row.id}>
                <td>{row.campaign}</td>
                <td>{row.channel}</td>
                <td align="right">{row.impressions.toLocaleString("pt-BR")}</td>
                <td align="right">{row.clicks.toLocaleString("pt-BR")}</td>
                <td align="right">{row.conversions.toLocaleString("pt-BR")}</td>
                <td align="right">{row.ctr.toFixed(2)}%</td>
                <td align="right">R$ {row.cpc.toFixed(2)}</td>
                <td align="right">R$ {row.cpa.toFixed(2)}</td>
                <td align="right">{row.roas.toFixed(2)}x</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
};
