import { createMetric } from "@/domain/MetricFactory";
import type { MarketingMetric } from "@/domain/MarketingMetric";

export function generateSnapshot(count = 16): MarketingMetric[] {
  return Array.from({ length: count }, () => createMetric());
}
