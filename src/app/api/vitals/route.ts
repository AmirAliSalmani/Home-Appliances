import { parseVitalReport } from "@/lib/vitals";
import { saveVital } from "@/lib/server/vitals-store";
import { allow } from "@/lib/server/rate-limit";

export const runtime = "nodejs";

/** Receives Core Web Vitals from real visitors (see components/features/vitals/WebVitals.tsx). */
export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  // Over the limit: drop the report quietly (204). An error status would show up in the visitor's console
  // and in Lighthouse's best-practices score, and losing a few measurements does no harm.
  if (!allow(`vitals:${ip}`, 300)) return new Response(null, { status: 204 });

  let body: unknown;
  try {
    // sendBeacon posts text/plain, so read the text and parse it ourselves.
    body = JSON.parse(await request.text());
  } catch {
    return new Response(null, { status: 400 });
  }
  const report = parseVitalReport(body);
  if (!report) return new Response(null, { status: 422 });
  await saveVital(report);
  return new Response(null, { status: 204 });
}
