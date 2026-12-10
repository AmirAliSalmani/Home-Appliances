import { MAX_ITEMS, MAX_QTY } from "@/lib/list";
import { normalizePersian } from "@/lib/persian";

export interface InquiryItemInput {
  sku?: unknown;
  name?: unknown;
  qty?: unknown;
}

export interface InquiryInput {
  name: string;
  phone: string;
  message?: string;
  sku?: string;
  /** The customer's request list, when sent from the list page. */
  items?: InquiryItemInput[];
  /** Honeypot: real users never fill this. */
  website?: string;
}

export interface InquiryItem {
  sku: string;
  name: string;
  qty: number;
}

export interface ValidInquiry {
  name: string;
  phone: string;
  message: string;
  sku?: string;
  items?: InquiryItem[];
}

type Field = "name" | "phone" | "message" | "items";
export type InquiryResult =
  | { ok: true; value: ValidInquiry; spam: boolean }
  | { ok: false; errors: Partial<Record<Field, string>> };

/** Iranian mobile (09xxxxxxxxx, +989..., 9...) or landline with area code (0xxxxxxxxxx). */
const MOBILE = /^(?:\+?98|0)?9\d{9}$/;
const LANDLINE = /^0[1-8]\d{9}$/;

export function normalizePhone(raw: string): string {
  return normalizePersian(raw).replace(/[\s\-()]/g, "");
}

function cleanItems(raw: InquiryItemInput[] | undefined): InquiryItem[] | "invalid" {
  if (raw === undefined) return [];
  if (!Array.isArray(raw) || raw.length > MAX_ITEMS) return "invalid";
  const out: InquiryItem[] = [];
  for (const r of raw) {
    if (!r || typeof r.sku !== "string" || typeof r.name !== "string") return "invalid";
    const qty = Number(r.qty);
    if (!Number.isInteger(qty) || qty < 1 || qty > MAX_QTY) return "invalid";
    out.push({ sku: r.sku.trim().slice(0, 40), name: r.name.trim().slice(0, 160), qty });
  }
  return out;
}

export function validateInquiry(input: InquiryInput): InquiryResult {
  const errors: Partial<Record<Field, string>> = {};
  const name = typeof input.name === "string" ? input.name.trim() : "";
  const message = typeof input.message === "string" ? input.message.trim() : "";
  const phone = normalizePhone(typeof input.phone === "string" ? input.phone : "");
  const items = cleanItems(input.items);

  if (name.length < 2 || name.length > 80) errors.name = "نام را وارد کنید.";
  if (!MOBILE.test(phone) && !LANDLINE.test(phone)) errors.phone = "شماره تماس معتبر وارد کنید.";
  if (items === "invalid") errors.items = "فهرست محصولات نامعتبر است.";
  const hasItems = Array.isArray(items) && items.length > 0;
  // A message is required for a plain question; a list of products is a request in itself.
  if (message.length > 1500 || (!hasItems && message.length < 5)) errors.message = "پیام را بنویسید (حداقل ۵ نویسه).";

  if (Object.keys(errors).length || items === "invalid") return { ok: false, errors };

  return {
    ok: true,
    spam: typeof input.website === "string" && input.website.trim() !== "",
    value: {
      name,
      phone,
      message,
      sku: typeof input.sku === "string" && input.sku ? input.sku.slice(0, 40) : undefined,
      items: items.length ? items : undefined,
    },
  };
}
