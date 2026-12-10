import { NextResponse } from "next/server";
import { suggest } from "@/lib/suggest";

export function GET(request: Request) {
  const q = new URL(request.url).searchParams.get("q")?.slice(0, 60) ?? "";
  return NextResponse.json(suggest(q), { headers: { "Cache-Control": "public, max-age=60" } });
}
