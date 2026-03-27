import type { MarketingMetric } from "@/domain/MarketingMetric";

export function replaceMetricsSnapshot(
  _currentData: MarketingMetric[],
  newSnapshot: MarketingMetric[]
): MarketingMetric[] {
  return newSnapshot;
}

export function mergeMetricUpdates(
  currentData: MarketingMetric[],
  updates: MarketingMetric[]
): MarketingMetric[] {
  const byId = createMetricMap(currentData);
  applyUpdatesToMap(byId, updates);
  return replaceMetricsInOrder(currentData, byId);
}

function createMetricMap(
  metrics: MarketingMetric[]
): Map<string, MarketingMetric> {
  return new Map(metrics.map((metric) => [metric.id, metric] as const));
}

function applyUpdatesToMap(
  metricMap: Map<string, MarketingMetric>,
  updates: MarketingMetric[]
) {
  for (const update of updates) {
    metricMap.set(update.id, update);
  }
}

function replaceMetricsInOrder(
  originalOrder: MarketingMetric[],
  updatedMap: Map<string, MarketingMetric>
): MarketingMetric[] {
  return originalOrder.map((metric) => updatedMap.get(metric.id) ?? metric);
}

export function extractMetricIds(metrics: MarketingMetric[]): string[] {
  return metrics.map((metric) => metric.id);
}
