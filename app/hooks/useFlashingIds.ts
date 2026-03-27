"use client";

import { useState, useCallback, useRef } from "react";
import { FLASH_DURATION_MS } from "./constants";

export function useFlashingIds(flashDurationMs: number = FLASH_DURATION_MS) {
  const [flashingIds, setFlashingIds] = useState<Set<string>>(() => new Set());
  const timersRef = useRef<Map<string, ReturnType<typeof setTimeout>>>(
    new Map()
  );

  const flash = useCallback(
    (ids: string[]) => {
      clearExistingTimers(ids, timersRef.current);
      addIdsToFlashSet(ids, setFlashingIds);
      scheduleRemovalFromFlashSet(ids, flashDurationMs, setFlashingIds, timersRef.current);
    },
    [flashDurationMs]
  );

  const clear = useCallback(() => {
    clearAllTimers(timersRef.current);
    setFlashingIds(new Set());
  }, []);

  return { flashingIds, flash, clear };
}

function clearExistingTimers(
  ids: string[],
  timers: Map<string, ReturnType<typeof setTimeout>>
) {
  for (const id of ids) {
    const existingTimer = timers.get(id);
    if (existingTimer) {
      clearTimeout(existingTimer);
    }
  }
}

function addIdsToFlashSet(
  ids: string[],
  setFlashingIds: React.Dispatch<React.SetStateAction<Set<string>>>
) {
  setFlashingIds((prev) => {
    const next = new Set(prev);
    for (const id of ids) {
      next.add(id);
    }
    return next;
  });
}

function scheduleRemovalFromFlashSet(
  ids: string[],
  delayMs: number,
  setFlashingIds: React.Dispatch<React.SetStateAction<Set<string>>>,
  timers: Map<string, ReturnType<typeof setTimeout>>
) {
  for (const id of ids) {
    const timer = setTimeout(() => {
      setFlashingIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
      timers.delete(id);
    }, delayMs);
    
    timers.set(id, timer);
  }
}

function clearAllTimers(timers: Map<string, ReturnType<typeof setTimeout>>) {
  for (const timer of timers.values()) {
    clearTimeout(timer);
  }
  timers.clear();
}
