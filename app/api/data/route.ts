import { generateSnapshot } from "@/application/use-cases";
import type { MarketingMetric } from "@/domain/MarketingMetric";

export type { MarketingMetric };

export function GET() {
  const data = generateSnapshot();
  return Response.json({ data });
}
