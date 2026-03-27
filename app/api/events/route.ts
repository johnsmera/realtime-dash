import { streamMetricUpdates } from "@/application/use-cases";
import { createSSEStream } from "@/infra/SSEWriter";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export function GET() {
  const { stream, headers } = createSSEStream((emit) =>
    streamMetricUpdates(emit)
  );

  return new Response(stream, { headers });
}
