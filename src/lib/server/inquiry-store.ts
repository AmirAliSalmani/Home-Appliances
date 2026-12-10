import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import type { ValidInquiry } from "@/lib/inquiry";

/**
 * Phase-1 storage: one JSON object per line in a file on the server.
 * Simple, free and easy to read or import into a spreadsheet. It is intentionally isolated
 * here so phase 2 can swap it for a database table or an SMS/WhatsApp notification.
 */
export async function saveInquiry(inquiry: ValidInquiry): Promise<void> {
  const file = process.env.INQUIRY_FILE ?? "var/inquiries.jsonl";
  const abs = path.resolve(/*turbopackIgnore: true*/ process.cwd(), file);
  await mkdir(path.dirname(abs), { recursive: true });
  await appendFile(abs, JSON.stringify({ ...inquiry, createdAt: new Date().toISOString() }) + "\n", "utf8");
}
