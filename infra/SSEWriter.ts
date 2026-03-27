import { devLog } from "@/lib/devLog";

export type SSEEvent = { event: string; data: unknown };

const DEFAULT_HEARTBEAT_MS = 15_000;

/**
 * Adaptador de infraestrutura: encapsula o protocolo Server-Sent Events (SSE)
 * e o ciclo de vida do stream HTTP. A regra de negócio entra só no callback `onStart`.
 */
export function createSSEStream(
  onStart: (emit: (e: SSEEvent) => void) => () => void,
  heartbeatMs: number = DEFAULT_HEARTBEAT_MS
): { stream: ReadableStream<Uint8Array>; headers: Record<string, string> } {
  const encoder = new TextEncoder();

  let heartbeatTimer: ReturnType<typeof setInterval> | undefined;
  let userCleanup: (() => void) | undefined;
  let closed = false;

  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      const emit = (e: SSEEvent) => {
        if (closed) return;
        try {
          controller.enqueue(
            encoder.encode(
              `event: ${e.event}\ndata: ${JSON.stringify(e.data)}\n\n`
            )
          );
        } catch (err) {
          devLog("error", "sse.enqueue_failed", {
            kind: "event",
            event: e.event,
            error: err instanceof Error ? err.message : String(err),
          });
        }
      };

      heartbeatTimer = setInterval(() => {
        if (closed) return;
        try {
          controller.enqueue(encoder.encode(`: heartbeat\n\n`));
        } catch (err) {
          devLog("warn", "sse.enqueue_failed", {
            kind: "heartbeat",
            error: err instanceof Error ? err.message : String(err),
          });
        }
      }, heartbeatMs);

      userCleanup = onStart(emit);
    },
    cancel() {
      closed = true;
      if (heartbeatTimer !== undefined) clearInterval(heartbeatTimer);
      userCleanup?.();
    },
  });

  return {
    stream,
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
      "X-Accel-Buffering": "no",
    },
  };
}
