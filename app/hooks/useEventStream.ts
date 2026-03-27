"use client";

import { useState, useCallback } from "react";
import type { MarketingMetric } from "@/domain/MarketingMetric";
import { useFlashingIds } from "./useFlashingIds";
import { useCustomSSEConnection } from "./useCustomSSEConnection";
import type { CustomSSEEvent } from "./useCustomSSEConnection";
import {
  replaceMetricsSnapshot,
  mergeMetricUpdates,
  extractMetricIds,
} from "./utils/metricDataUpdater";
import { FLASH_DURATION_MS } from "./constants";

export type { ConnectionStatus } from "./useCustomSSEConnection";

interface MetricEventData {
  data: MarketingMetric[];
}

const SSE_EVENT_TYPES = ["snapshot", "update"] as const;

export function useEventStream(url: string) {
  const [data, setData] = useState<MarketingMetric[]>([]);
  const [lastEventTime, setLastEventTime] = useState<Date | null>(null);
  
  const { flashingIds, flash, clear: clearFlashing } = useFlashingIds(FLASH_DURATION_MS);

  const handleSSEEvent = useCallback(
    (event: CustomSSEEvent<MetricEventData>) => {
      const metrics = event.data.data;

      if (event.eventType === "snapshot") {
        handleSnapshotEvent(metrics, setData, setLastEventTime, clearFlashing);
      } else if (event.eventType === "update") {
        handleUpdateEvent(metrics, setData, setLastEventTime, flash);
      }
    },
    [flash, clearFlashing]
  );

  const { connectionStatus } = useCustomSSEConnection({
    url,
    eventTypes: SSE_EVENT_TYPES,
    onEvent: handleSSEEvent,
  });

  return {
    data,
    connectionStatus,
    lastEventTime,
    recentlyUpdatedIds: flashingIds,
  };
}

function handleSnapshotEvent(
  metrics: MarketingMetric[],
  setData: React.Dispatch<React.SetStateAction<MarketingMetric[]>>,
  setLastEventTime: React.Dispatch<React.SetStateAction<Date | null>>,
  clearFlashing: () => void
) {
  setData((currentData) => replaceMetricsSnapshot(currentData, metrics));
  setLastEventTime(new Date());
  clearFlashing();
}

function handleUpdateEvent(
  metrics: MarketingMetric[],
  setData: React.Dispatch<React.SetStateAction<MarketingMetric[]>>,
  setLastEventTime: React.Dispatch<React.SetStateAction<Date | null>>,
  flash: (ids: string[]) => void
) {
  const updatedIds = extractMetricIds(metrics);
  
  setData((currentData) => mergeMetricUpdates(currentData, metrics));
  setLastEventTime(new Date());
  flash(updatedIds);
}
