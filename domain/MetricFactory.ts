import {
  type Channel,
  type MarketingMetric,
  computeDerivedFields,
} from "@/domain/MarketingMetric";
import { randomFloatBetween, randomIntBetween } from "@/domain/random";

const CAMPAIGNS = [
  "Promo Outono",
  "Black Friday Aquecimento",
  "Retargeting Carrinho",
  "Lancamento Colecao",
  "Captacao Leads B2B",
] as const;

const CHANNELS: Channel[] = [
  "Meta Ads",
  "Google Ads",
  "TikTok Ads",
  "LinkedIn Ads",
];

function sampleRawMetrics(): {
  impressions: number;
  clicks: number;
  conversions: number;
  spend: number;
  revenue: number;
} {
  const impressions = randomIntBetween(15_000, 220_000);
  const ctrRaw = randomFloatBetween(0.008, 0.055);
  const clicks = Math.max(1, Math.floor(impressions * ctrRaw));
  const conversionRateRaw = randomFloatBetween(0.012, 0.11);
  const conversions = Math.max(1, Math.floor(clicks * conversionRateRaw));
  const cpcRaw = randomFloatBetween(0.4, 5.8);
  const spend = clicks * cpcRaw;
  const avgTicket = randomFloatBetween(35, 220);
  const revenue = conversions * avgTicket;

  return {
    impressions,
    clicks,
    conversions,
    spend: Number(spend.toFixed(2)),
    revenue: Number(revenue.toFixed(2)),
  };
}

export function createMetric(): MarketingMetric {
  const raw = sampleRawMetrics();
  const derived = computeDerivedFields(raw);

  return {
    id: crypto.randomUUID(),
    campaign: CAMPAIGNS[randomIntBetween(0, CAMPAIGNS.length - 1)],
    channel: CHANNELS[randomIntBetween(0, CHANNELS.length - 1)],
    ...raw,
    ...derived,
  };
}

export function refreshMetric(
  base: Pick<MarketingMetric, "id" | "campaign" | "channel">
): MarketingMetric {
  const raw = sampleRawMetrics();
  const derived = computeDerivedFields(raw);

  return {
    id: base.id,
    campaign: base.campaign,
    channel: base.channel,
    ...raw,
    ...derived,
  };
}
