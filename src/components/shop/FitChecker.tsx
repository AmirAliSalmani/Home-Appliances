"use client";

import { useId, useState } from "react";
import { checkFit, FIT_CATEGORIES, parseCm, type Axis, type Verdict } from "@/lib/fit";
import type { Dimensions } from "@/lib/catalog";
import { formatNumber } from "@/lib/persian";

const VERDICT_TEXT: Record<Verdict, string> = {
  unknown: "ابعاد فضای خود را وارد کنید تا بررسی شود.",
  fits: "جا می‌شود",
  tight: "جا می‌شود، اما فضای خالی کم است؛ پیش از خرید با فروشگاه هماهنگ کنید",
  "too-big": "بزرگ‌تر از فضای شما است",
};

const AXIS_NAME: Record<Axis, string> = { width: "عرض", depth: "عمق", height: "ارتفاع" };

/**
 * Lets the customer type the size of their cabinet or niche and see, drawn to scale, whether the product fits.
 * Front view only (width x height); depth is compared in text. The drawing animates between sizes.
 */
export function FitChecker({ dimensions, categorySlug }: { dimensions: Dimensions; categorySlug: string }) {
  const cfg = FIT_CATEGORIES[categorySlug];
  const id = useId();
  const [raw, setRaw] = useState<Partial<Record<Axis, string>>>({});
  if (!cfg) return null;

  const opening: Partial<Record<Axis, number | undefined>> = {
    width: parseCm(raw.width ?? ""),
    depth: parseCm(raw.depth ?? ""),
    height: parseCm(raw.height ?? ""),
  };
  const result = checkFit(dimensions, opening);

  // Drawing: product (solid) and opening (dashed), centred, to one shared scale.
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
    <section className="fit" aria-labelledby={`${id}-t`}>
      <h2 id={`${id}-t`}>{cfg.title}</h2>
      <p className="hint">ابعاد داخلی فضای نصب را به سانتی‌متر وارد کنید. فقط مواردی که پر کنید بررسی می‌شود.</p>
      <div className="fit__grid">
        <div className="fit__inputs">
          {(Object.entries(cfg.axes) as [Axis, string][]).map(([axis, label]) => (
            <div className="field" key={axis}>
              <label htmlFor={`${id}-${axis}`}>
                {label} (سانتی‌متر)
              </label>
              <input
                id={`${id}-${axis}`}
                inputMode="decimal"
                dir="ltr"
                placeholder={formatNumber(Math.round({ width: dimensions.widthCm, depth: dimensions.depthCm, height: dimensions.heightCm }[axis] + 5))}
                value={raw[axis] ?? ""}
                onChange={(e) => setRaw((r) => ({ ...r, [axis]: e.target.value }))}
                aria-invalid={Boolean(raw[axis]) && opening[axis] === undefined}
              />
            </div>
          ))}
        </div>

        <figure className="fit__figure">
          <svg viewBox="0 0 340 190" role="img" aria-label="مقایسه‌ی اندازه‌ی محصول با فضای شما، به مقیاس">
            <rect className={`fit__open fit__open--${result.verdict}`} x="0" y="0" width="1" height="1" style={box(ow, oh)} vectorEffect="non-scaling-stroke" />
            <rect className="fit__product" x="0" y="0" width="1" height="1" style={box(pw, ph)} vectorEffect="non-scaling-stroke" />
          </svg>
          <figcaption>
            <span className="fit__key fit__key--product" /> محصول
            <span className="fit__key fit__key--open" /> فضای شما
          </figcaption>
        </figure>
      </div>

      <div className={`fit__verdict fit__verdict--${result.verdict}`} role="status" aria-live="polite">
        <strong>{VERDICT_TEXT[result.verdict]}</strong>
        {result.axes.length > 0 && (
          <ul>
            {result.axes.map((a) => (
              <li key={a.axis}>
                {AXIS_NAME[a.axis]}: {a.clearance >= 0 ? `${formatNumber(a.clearance)} سانتی‌متر فضای خالی` : `${formatNumber(Math.abs(a.clearance))} سانتی‌متر بزرگ‌تر از فضای شما`}
              </li>
            ))}
          </ul>
        )}
      </div>
      <p className="hint">این بررسی فقط یک راهنمای اولیه است. فاصله‌ی لازم برای نصب، لوله‌کشی و برش را با فروشگاه هماهنگ کنید.</p>
    </section>
  );
}
