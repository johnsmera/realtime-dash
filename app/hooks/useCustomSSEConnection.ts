"use client";

import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";
import { devLog } from "@/lib/devLog";

export type ConnectionStatus = "connecting" | "connected" | "disconnected";

export interface CustomSSEEvent<T = unknown> {
  eventType: string;
  data: T;
}

export interface UseCustomSSEConnectionOptions<T> {
  url: string;
  eventTypes: readonly string[];
  onEvent: (event: CustomSSEEvent<T>) => void;
  /** Called when `event.data` is not valid JSON (dev logs also). */
  onParseError?: (error: unknown, rawData: string) => void;
}

export function useCustomSSEConnection<T = unknown>({
  url,
  eventTypes,
  onEvent,
  onParseError,
}: UseCustomSSEConnectionOptions<T>) {
  const onEventRef = useRef(onEvent);
  const onParseErrorRef = useRef(onParseError);

  useEffect(() => {
    onEventRef.current = onEvent;
    onParseErrorRef.current = onParseError;
  });

  const statusRef = useRef<ConnectionStatus>("connecting");

  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      let cancelled = false;
      statusRef.current = "connecting";
      onStoreChange();

      const eventSource = new EventSource(url);

      eventSource.onopen = () => {
        statusRef.current = "connected";
        onStoreChange();
      };

      eventSource.onerror = () => {
        if (eventSource.readyState === EventSource.CLOSED) {
          statusRef.current = "disconnected";
        } else {
          statusRef.current = "connecting";
        }
        onStoreChange();
      };

      for (const eventType of eventTypes) {
        eventSource.addEventListener(eventType, (event: MessageEvent<string>) => {
          if (cancelled) return;
          try {
            const parsedData = JSON.parse(event.data) as T;
            onEventRef.current({
              eventType,
              data: parsedData,
            });
          } catch (error) {
            devLog("error", "sse.client.parse_failed", {
              eventType,
              error: error instanceof Error ? error.message : String(error),
            });
            onParseErrorRef.current?.(error, event.data);
          }
        });
      }

      return () => {
        cancelled = true;
        eventSource.close();
      };
    },
    [url, eventTypes]
  );

  const connectionStatus = useSyncExternalStore(
    subscribe,
    () => statusRef.current,
    () => "connecting" as ConnectionStatus
  );

  return { connectionStatus };
}
