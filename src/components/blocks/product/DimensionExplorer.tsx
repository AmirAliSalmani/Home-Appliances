"use client";

import { useState } from "react";
import type { Dimensions } from "@/lib/catalog";
import { formatNumber } from "@/lib/persian";
import "./DimensionExplorer.css";

type View = "front" | "side" | "top";
type Axis = "width" | "depth" | "height";

const VIEWS: { id: View; label: string; across: Axis; up: Axis }[] = [
  { id: "front", label: "روبه‌رو", across: "width", up: "height" },
  { id: "side", label: "کنار", across: "depth", up: "height" },
  { id: "top", label: "بالا", across: "width", up: "depth" },
];

const NAME: Record<Axis, string> = { width: "عرض", depth: "عمق", height: "ارتفاع" };

/**
 * The product drawn to scale from three sides, with its measures. Touching or pointing at a measure (in the list or on the drawing)
 * lights its dimension line, so a shopper can see which number is which before comparing with their cabinet.
 */
export function DimensionExplorer({ dimensions, label }: { dimensions: Dimensions; label: string }) {
  const [view, setView] = useState<View>("front");
  const [lit, setLit] = useState<Axis | null>(null);
  const size: Record<Axis, number> = { width: dimensions.widthCm, depth: dimensions.depthCm, height: dimensions.heightCm };
  const v = VIEWS.find((x) => x.id === view)!;
  const active = lit && (lit === v.across || lit === v.up) ? lit : null;

  const maxW = 220;
  const maxH = 140;
  const scale = Math.min(maxW / size[v.across], maxH / size[v.up]);
  const w = Math.max(size[v.across] * scale, 6);
  const h = Math.max(size[v.up] * scale, 6);
  const vbW = 320;
  const vbH = 230;
  const x = (vbW - w) / 2;
  const y = 18 + (maxH - h) / 2;
  const text = (axis: Axis) => `${formatNumber(size[axis])} سانتی‌متر`;

  return (
    <figure className="ds-dims">
      <div className="ds-dims__views" role="group" aria-label="نمای محصول">
        {VIEWS.map((o) => (
          <button key={o.id} type="button" className="ds-dims__view" aria-pressed={view === o.id} onClick={() => setView(o.id)}>
            {o.label}
          </button>
        ))}
      </div>

      <svg viewBox={`0 0 ${vbW} ${vbH}`} role="img" aria-label={`ابعاد ${label}: عرض ${formatNumber(size.width)}، ارتفاع ${formatNumber(size.height)}، عمق ${formatNumber(size.depth)} سانتی‌متر`}>
        <rect x={x} y={y} width={w} height={h} className="ds-dims__body" />
        <g className="ds-dims__line" data-lit={active === v.across || undefined} onPointerEnter={() => setLit(v.across)} onPointerLeave={() => setLit(null)}>
          <line x1={x} y1={y + h + 16} x2={x + w} y2={y + h + 16} />
          <line x1={x} y1={y + h + 10} x2={x} y2={y + h + 22} />
          <line x1={x + w} y1={y + h + 10} x2={x + w} y2={y + h + 22} />
          <text x={x + w / 2} y={y + h + 40} textAnchor="middle">
            {text(v.across)}
          </text>
        </g>
        <g className="ds-dims__line" data-lit={active === v.up || undefined} onPointerEnter={() => setLit(v.up)} onPointerLeave={() => setLit(null)}>
          <line x1={x - 16} y1={y} x2={x - 16} y2={y + h} />
          <line x1={x - 22} y1={y} x2={x - 10} y2={y} />
          <line x1={x - 22} y1={y + h} x2={x - 10} y2={y + h} />
          <text x={x - 30} y={y + h / 2} textAnchor="middle" transform={`rotate(-90 ${x - 30} ${y + h / 2})`}>
            {text(v.up)}
          </text>
        </g>
      </svg>

      <dl className="ds-dims__list">
        {(["width", "height", "depth"] as Axis[]).map((axis) => (
          <div key={axis} className="ds-dims__item" data-lit={active === axis || undefined}>
            <dt>
              <button
                type="button"
                className="ds-dims__measure"
                onPointerEnter={() => setLit(axis)}
                onPointerLeave={() => setLit(null)}
                onFocus={() => setLit(axis)}
                onBlur={() => setLit(null)}
                onClick={() => setView(axis === "depth" && view === "front" ? "side" : view)}
              >
                {NAME[axis]}
              </button>
            </dt>
            <dd>{text(axis)}</dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}
