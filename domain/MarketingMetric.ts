export type Channel =
  | "Meta Ads"
  | "Google Ads"
  | "TikTok Ads"
  | "LinkedIn Ads";

export type MarketingMetric = {
  id: string;
  campaign: string;
  channel: Channel;
  impressions: number;
  clicks: number;
  conversions: number;
  spend: number;
  revenue: number;
  ctr: number;
  cpc: number;
  cpa: number;
  roas: number;
};

/** KPIs derivados a partir de métricas brutas (regra de negócio pura). */
export function computeDerivedFields(input: {
  impressions: number;
  clicks: number;
  conversions: number;
  spend: number;
  revenue: number;
}): Pick<MarketingMetric, "ctr" | "cpc" | "cpa" | "roas"> {
  const { impressions, clicks, conversions, spend, revenue } = input;
  return {
    ctr: Number(((clicks / impressions) * 100).toFixed(2)),
    cpc: Number((spend / clicks).toFixed(2)),
    cpa: Number((spend / conversions).toFixed(2)),
    roas: Number((revenue / spend).toFixed(2)),
  };
}
