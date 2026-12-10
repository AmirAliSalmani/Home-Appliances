import { normalizePersian } from "@/lib/persian";

export interface InquiryInput {
  name: string;
  phone: string;
  message: string;
  sku?: string;
  /** Honeypot: real users never fill this. */
  website?: string;
}

export interface ValidInquiry {
  name: string;
  phone: string;
  message: string;
  sku?: string;
}

export type InquiryResult =
  | { ok: true; value: ValidInquiry; spam: boolean }
  | { ok: false; errors: Partial<Record<"name" | "phone" | "message", string>> };

/** Iranian mobile (09xxxxxxxxx, +989..., 9...) or landline with area code (0xxxxxxxxxx). */
const MOBILE = /^(?:\+?98|0)?9\d{9}$/;
const LANDLINE = /^0[1-8]\d{9}$/;

export function normalizePhone(raw: string): string {
  return normalizePersian(raw).replace(/[\s\-()]/g, "");
}

export function validateInquiry(input: InquiryInput): InquiryResult {
  const errors: Partial<Record<"name" | "phone" | "message", string>> = {};
  const name = input.name?.trim() ?? "";
  const message = input.message?.trim() ?? "";
  const phone = normalizePhone(input.phone ?? "");

  if (name.length < 2 || name.length > 80) errors.name = "نام را وارد کنید.";
  if (!MOBILE.test(phone) && !LANDLINE.test(phone)) errors.phone = "شماره تماس معتبر وارد کنید.";
  if (message.length < 5 || message.length > 1500) errors.message = "پیام را بنویسید (حداقل ۵ نویسه).";

  if (Object.keys(errors).length) return { ok: false, errors };

  return {
    ok: true,
    spam: Boolean(input.website && input.website.trim()),
    value: { name, phone, message, sku: input.sku?.slice(0, 40) || undefined },
  };
}
