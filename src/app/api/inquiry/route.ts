import { NextResponse } from "next/server";
import { validateInquiry, type InquiryInput } from "@/lib/inquiry";
import { saveInquiry } from "@/lib/server/inquiry-store";
import { allow } from "@/lib/server/rate-limit";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (!allow(ip)) {
    return NextResponse.json({ ok: false, error: "تعداد درخواست‌ها زیاد است. کمی بعد دوباره تلاش کنید." }, { status: 429 });
  }

  let body: InquiryInput;
  try {
    body = (await request.json()) as InquiryInput;
  } catch {
    return NextResponse.json({ ok: false, error: "درخواست نامعتبر است." }, { status: 400 });
  }

  const result = validateInquiry(body);
  if (!result.ok) return NextResponse.json({ ok: false, errors: result.errors }, { status: 422 });

  // Bots get a normal-looking success and nothing is stored.
  if (!result.spam) await saveInquiry(result.value);
  return NextResponse.json({ ok: true });
}
