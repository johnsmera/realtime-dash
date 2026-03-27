const isDev = process.env.NODE_ENV === "development";

export type DevLogLevel = "debug" | "info" | "warn" | "error";

/**
 * Logs structured JSON lines in development only (server and client bundles).
 */
export function devLog(
  level: DevLogLevel,
  event: string,
  details?: Record<string, unknown>
): void {
  if (!isDev) return;
  const payload = {
    ts: new Date().toISOString(),
    event,
    ...details,
  };
  const line = `[atelie] ${JSON.stringify(payload)}`;
  switch (level) {
    case "error":
      console.error(line);
      break;
    case "warn":
      console.warn(line);
      break;
    default:
      console.log(line);
  }
}
