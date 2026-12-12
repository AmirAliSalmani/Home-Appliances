import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import type { VitalReport } from "@/lib/vitals";

/** Real-user performance reports, one JSON object per line. No personal data: no IP, no user agent. */
export async function saveVital(report: VitalReport): Promise<void> {
  const file = process.env.VITALS_FILE ?? "var/vitals.jsonl";
  const abs = path.resolve(/*turbopackIgnore: true*/ process.cwd(), file);
  await mkdir(path.dirname(abs), { recursive: true });
  await appendFile(abs, JSON.stringify({ ...report, at: new Date().toISOString() }) + "\n", "utf8");
}
