export type MarketingMetric = {
  id: string;
  campaign: string;
  channel: "Meta Ads" | "Google Ads" | "TikTok Ads" | "LinkedIn Ads";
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

const campaigns = [
  "Promo Outono",
  "Black Friday Aquecimento",
  "Retargeting Carrinho",
  "Lancamento Colecao",
  "Captacao Leads B2B",
];

const channels: MarketingMetric["channel"][] = [
  "Meta Ads",
  "Google Ads",
  "TikTok Ads",
  "LinkedIn Ads",
];

const randomInt = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const randomFloat = (min: number, max: number) =>
  Math.random() * (max - min) + min;

function generateMetric(): MarketingMetric {
  const impressions = randomInt(15_000, 220_000);
  const ctrRaw = randomFloat(0.008, 0.055);
  const clicks = Math.max(1, Math.floor(impressions * ctrRaw));
  const conversionRateRaw = randomFloat(0.012, 0.11);
  const conversions = Math.max(1, Math.floor(clicks * conversionRateRaw));
  const cpcRaw = randomFloat(0.4, 5.8);
  const spend = clicks * cpcRaw;
  const avgTicket = randomFloat(35, 220);
  const revenue = conversions * avgTicket;

  return {
    id: crypto.randomUUID(),
    campaign: campaigns[randomInt(0, campaigns.length - 1)],
    channel: channels[randomInt(0, channels.length - 1)],
    impressions,
    clicks,
    conversions,
    spend: Number(spend.toFixed(2)),
    revenue: Number(revenue.toFixed(2)),
    ctr: Number(((clicks / impressions) * 100).toFixed(2)),
    cpc: Number((spend / clicks).toFixed(2)),
    cpa: Number((spend / conversions).toFixed(2)),
    roas: Number((revenue / spend).toFixed(2)),
  };
}

export function GET() {
  const data: MarketingMetric[] = Array.from({ length: 16 }, generateMetric);
  return Response.json({ data });
}
