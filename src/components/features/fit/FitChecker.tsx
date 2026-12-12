"use client";

import { useEffect, useId, useState } from "react";
import { TextInput } from "@/components/ui/TextInput";
import { checkFit, FIT_CATEGORIES, parseCm, type Axis, type Verdict } from "@/lib/fit";
import type { Dimensions } from "@/lib/catalog";
import { formatNumber } from "@/lib/persian";
import "./FitChecker.css";

const HEADLINE: Record<Verdict, string> = {
  unknown: "ابعاد فضای خود را وارد کنید تا بررسی شود.",
  fits: "جا می‌شود",
  tight: "جا می‌شود، اما خیلی تنگ است",
  "too-big": "بزرگ‌تر از فضای شما است",
};

const AXIS_NAME: Record<Axis, string> = { width: "عرض", depth: "عمق", height: "ارتفاع" };

/** Millimetres are what a carpenter measures with, so gaps are shown in them. */
const mm = (cm: number) => formatNumber(Math.round(Math.abs(cm) * 10));

/**
 * "Will it fit?" Type the size of the cabinet or niche and the product's outline, drawn to the same scale, settles into it.
 * Turquoise means it fits; steel means it fits with almost no room (the gap is shown in millimetres); a plain grey outline
 * and a clear sentence mean it is too big. The verdict is always written too, so colour is never the only signal.
 */
export function FitChecker({ dimensions, categorySlug, initial, onValues }: { dimensions: Dimensions; categorySlug: string; initial?: Partial<Record<Axis, string>>; onValues?: (raw: Partial<Record<Axis, string>>) => void }) {
  const cfg = FIT_CATEGORIES[categorySlug];
  const id = useId();
  const [raw, setRaw] = useState<Partial<Record<Axis, string>>>(initial ?? {});
  useEffect(() => onValues?.(raw), [raw, onValues]);
  if (!cfg) return null;

  const opening: Partial<Record<Axis, number | undefined>> = {
    width: parseCm(raw.width ?? ""),
    depth: parseCm(raw.depth ?? ""),
    height: parseCm(raw.height ?? ""),
  };
  const result = checkFit(dimensions, opening);

  // Product (solid) and opening (dashed), centred, to one shared scale.
  const pw = dimensions.widthCm;
  const ph = dimensions.heightCm;
  const ow = opening.width ?? pw;
  const oh = opening.height ?? ph;
  const scale = Math.min(280 / Math.max(pw, ow), 150 / Math.max(ph, oh));
  const box = (w: number, h: number) => {
    const W = w * scale;
    const H = h * scale;
    return { transform: `translate(${(340 - W) / 2}px, ${(190 - H) / 2}px) scale(${W}, ${H})` };
  };

  return (
    <section className="ds-fit" aria-labelledby={`${id}-t`} data-verdict={result.verdict}>
      <h2 id={`${id}-t`} className="ds-fit__title">
        {cfg.title}
      </h2>
      <p className="ds-fit__hint">اندازه‌ی داخلی فضای نصب را به سانتی‌متر وارد کنید. فقط مواردی که پر کنید بررسی می‌شود.</p>
      <div className="ds-fit__grid">
        <div className="ds-fit__inputs">
          {(Object.entries(cfg.axes) as [Axis, string][]).map(([axis, label]) => (
            <TextInput
              key={axis}
              label={label}
              unit="سانتی‌متر"
              ltr
              inputMode="decimal"
              placeholder={formatNumber(Math.round({ width: dimensions.widthCm, depth: dimensions.depthCm, height: dimensions.heightCm }[axis] + 5))}
              value={raw[axis] ?? ""}
              onChange={(e) => setRaw((r) => ({ ...r, [axis]: e.target.value }))}
              error={raw[axis] && opening[axis] === undefined ? "عدد را به سانتی‌متر بنویسید، مثلاً ۶۵ یا ۶۵٫۵" : undefined}
            />
          ))}
        </div>

        <figure className="ds-fit__figure">
          <svg viewBox="0 0 340 190" role="img" aria-label="مقایسه‌ی اندازه‌ی محصول با فضای شما، به یک مقیاس">
            <rect className="ds-fit__open" x="0" y="0" width="1" height="1" style={box(ow, oh)} vectorEffect="non-scaling-stroke" />
            <rect className="ds-fit__product" x="0" y="0" width="1" height="1" style={box(pw, ph)} vectorEffect="non-scaling-stroke" />
          </svg>
          <figcaption>
            <span className="ds-fit__key ds-fit__key--product" /> محصول
            <span className="ds-fit__key ds-fit__key--open" /> فضای شما
          </figcaption>
        </figure>
      </div>

      <div className="ds-fit__verdict" role="status" aria-live="polite">
        <svg viewBox="0 0 20 20" width="22" height="22" aria-hidden="true" focusable="false" className="ds-fit__mark">
          {result.verdict === "fits" && <path d="m4 10.5 4 4 8-9" />}
          {result.verdict === "tight" && <path d="M4 10h12M4 6v8M16 6v8" />}
          {result.verdict === "too-big" && <path d="M5 5l10 10M15 5 5 15" />}
          {result.verdict === "unknown" && <path d="M10 6v5M10 14v.2" />}
        </svg>
        <div>
          <strong>{HEADLINE[result.verdict]}</strong>
          {result.axes.length > 0 && (
            <ul>
              {result.axes.map((a) => (
                <li key={a.axis}>
                  {AXIS_NAME[a.axis]}: {a.clearance >= 0 ? `${mm(a.clearance)} میلی‌متر فضای خالی` : `${mm(a.clearance)} میلی‌متر بزرگ‌تر از فضای شما`}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <p className="ds-fit__hint">این بررسی فقط یک راهنمای اولیه است. فاصله‌ی لازم برای نصب، لوله‌کشی و برش را با فروشگاه هماهنگ کنید.</p>
    </section>
  );
}
