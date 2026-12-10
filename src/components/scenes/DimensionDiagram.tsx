import type { Dimensions } from "@/lib/catalog";
import { formatNumber } from "@/lib/persian";

/**
 * Front elevation drawn to scale (width x height) with dimension lines, plus depth noted in text.
 * Helps customers check a heavy or bulky item against their cabinet opening before they call.
 */
export function DimensionDiagram({ dimensions, label }: { dimensions: Dimensions; label: string }) {
  const { widthCm, heightCm, depthCm } = dimensions;
  const maxW = 220;
  const maxH = 150;
  const scale = Math.min(maxW / widthCm, maxH / heightCm);
  const w = Math.max(widthCm * scale, 8);
  const h = Math.max(heightCm * scale, 8);
  const vbW = 320;
  const vbH = 230;
  const x = (vbW - w) / 2;
  const y = 20 + (maxH - h) / 2;

  return (
    <figure className="diagram">
      <svg viewBox={`0 0 ${vbW} ${vbH}`} role="img" aria-label={`ابعاد ${label}: عرض ${formatNumber(widthCm)}، ارتفاع ${formatNumber(heightCm)}، عمق ${formatNumber(depthCm)} سانتی‌متر`}>
        <rect x={x} y={y} width={w} height={h} className="diagram__body" />
        {/* width line */}
        <line x1={x} y1={y + h + 16} x2={x + w} y2={y + h + 16} className="diagram__dim" />
        <line x1={x} y1={y + h + 10} x2={x} y2={y + h + 22} className="diagram__dim" />
        <line x1={x + w} y1={y + h + 10} x2={x + w} y2={y + h + 22} className="diagram__dim" />
        <text x={x + w / 2} y={y + h + 38} textAnchor="middle" className="diagram__text">
          {formatNumber(widthCm)} سانتی‌متر
        </text>
        {/* height line */}
        <line x1={x - 16} y1={y} x2={x - 16} y2={y + h} className="diagram__dim" />
        <line x1={x - 22} y1={y} x2={x - 10} y2={y} className="diagram__dim" />
        <line x1={x - 22} y1={y + h} x2={x - 10} y2={y + h} className="diagram__dim" />
        <text x={x - 32} y={y + h / 2} textAnchor="middle" transform={`rotate(-90 ${x - 32} ${y + h / 2})`} className="diagram__text">
          {formatNumber(heightCm)} سانتی‌متر
        </text>
      </svg>
      <figcaption>عمق: {formatNumber(depthCm)} سانتی‌متر (نمای روبه‌رو، به مقیاس)</figcaption>
    </figure>
  );
}
