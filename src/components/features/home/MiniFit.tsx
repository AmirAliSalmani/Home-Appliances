"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { TextInput } from "@/components/ui/TextInput";
import { Select } from "@/components/ui/Select";
import { checkFit, parseCm } from "@/lib/fit";
import { formatNumber } from "@/lib/persian";
import "./MiniFit.css";

export type FitOption = { slug: string; name: string; widthCm: number; depthCm: number; heightCm: number };

/** The size check in miniature: pick a product, type the width of your cabinet, read the answer. The full tool is on each product page. */
export function MiniFit({ options }: { options: FitOption[] }) {
  const id = useId();
  const [slug, setSlug] = useState(options[0]?.slug ?? "");
  const [raw, setRaw] = useState("");
  const product = options.find((o) => o.slug === slug);
  const width = parseCm(raw);
  const result = product && width ? checkFit({ widthCm: product.widthCm, depthCm: product.depthCm, heightCm: product.heightCm }, { width }) : undefined;
  const axis = result?.axes[0];

  let message = "عرض کابینت را وارد کنید تا بررسی شود.";
  let tone: "idle" | "fits" | "tight" | "no" = "idle";
  if (axis) {
    const gap = formatNumber(Math.abs(axis.clearance));
    if (axis.verdict === "too-big") {
      tone = "no";
      message = `جا نمی‌شود. ${gap} سانتی‌متر کمبود دارد.`;
    } else if (axis.verdict === "tight") {
      tone = "tight";
      message = `جا می‌شود، اما فقط ${gap} سانتی‌متر فاصله می‌ماند. پیش از خرید با ما هماهنگ کنید.`;
    } else {
      tone = "fits";
      message = `جا می‌شود. ${gap} سانتی‌متر فاصله می‌ماند.`;
    }
  }

  return (
    <div className="ds-minifit">
      <div className="ds-minifit__fields">
        <Select label="کالا" value={slug} onChange={(e) => setSlug(e.target.value)}>
          {options.map((o) => (
            <option key={o.slug} value={o.slug}>
              {o.name}
            </option>
          ))}
        </Select>
        <TextInput label="عرض داخلی کابینت" unit="سانتی‌متر" ltr inputMode="decimal" value={raw} onChange={(e) => setRaw(e.target.value)} autoComplete="off" />
      </div>
      <p id={`${id}-result`} className="ds-minifit__result" data-tone={tone} role="status" aria-live="polite">
        <span className="ds-minifit__mark" aria-hidden="true" />
        {message}
      </p>
      {product && (
        <Link href={`/product/${product.slug}`} className="ds-minifit__more">
          بررسی کامل با عمق و ارتفاع
        </Link>
      )}
    </div>
  );
}
