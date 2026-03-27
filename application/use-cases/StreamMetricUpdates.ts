import { refreshMetric } from "@/domain/MetricFactory";
import type { MarketingMetric } from "@/domain/MarketingMetric";
import { randomIntBetween } from "@/domain/random";
import { devLog } from "@/lib/devLog";
import { generateSnapshot } from "./GenerateSnapshot";

type Emit = (e: { event: string; data: unknown }) => void;

/** Escolhe índices aleatórios e devolve só as linhas alteradas (delta). */
function simulateUpdates(
  metrics: MarketingMetric[],
  updateCount: number
): MarketingMetric[] {
  if (metrics.length === 0) {
    return [];
  }

  const n = Math.min(Math.max(1, updateCount), metrics.length);
  const indices = new Set<number>();
  while (indices.size < n) {
    indices.add(randomIntBetween(0, metrics.length - 1));
  }

  return [...indices].map((i) => refreshMetric(metrics[i]));
}

function safeEmit(emit: Emit, payload: Parameters<Emit>[0]): void {
  try {
    emit(payload);
  } catch (err) {
    devLog("error", "stream_metric_updates.emit_failed", {
      event: payload.event,
      error: err instanceof Error ? err.message : String(err),
    });
  }
}

/**
 * Caso de uso: orquestra snapshot inicial, estado e atualizações simuladas em intervalos,
 * emitindo eventos via port (ex.: SSE). Retorna cleanup para cancelar timers.
 */
export function streamMetricUpdates(emit: Emit): () => void {
  let cancelled = false;
  let metrics: MarketingMetric[] = generateSnapshot();

  safeEmit(emit, { event: "snapshot", data: { data: metrics } });

  let updateTimeout: ReturnType<typeof setTimeout> | undefined;

  const scheduleUpdate = () => {
    if (cancelled) return;
    const delay = randomIntBetween(3000, 5000);
    updateTimeout = setTimeout(() => {
      if (cancelled) return;
      try {
        const count = randomIntBetween(1, 3);
        const updated = simulateUpdates(metrics, count);
        const byId = new Map(updated.map((m) => [m.id, m]));
        metrics = metrics.map((m) => byId.get(m.id) ?? m);
        safeEmit(emit, { event: "update", data: { data: updated } });
      } catch (err) {
        devLog("error", "stream_metric_updates.tick_failed", {
          error: err instanceof Error ? err.message : String(err),
        });
      } finally {
        if (!cancelled) scheduleUpdate();
      }
    }, delay);
  };

  scheduleUpdate();

  return () => {
    cancelled = true;
    if (updateTimeout !== undefined) clearTimeout(updateTimeout);
  };
}
