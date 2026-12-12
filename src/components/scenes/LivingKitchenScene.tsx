import { Appliances } from "./kitchen/Appliances";
import { Cabinets } from "./kitchen/Cabinets";
import { Counter } from "./kitchen/Counter";
import { Defs } from "./kitchen/Defs";
import { Hood } from "./kitchen/Hood";
import { Room } from "./kitchen/Room";
import { Shelf } from "./kitchen/Shelf";
import "./LivingKitchen.css";

/**
 * The hero illustration: a Persian home's kitchen in elevation view, drawn in layers (see ./kitchen) so each part can be
 * changed alone. Pure markup with no state, so it is part of the server HTML and looks finished before any script runs.
 * The island in features/hero sets `data-*` attributes on the wrapper; every moving part here is styled from those.
 * Each appliance is a button for one product category; the island decides what a press shows.
 */

const box = (x: number, y: number, w: number, h: number) => `M${x} ${y}h${w}v${h}h${-w}Z`;
const handleBoxes = [730, 758].map((x) => box(x - 12, 188, 29, 50)).concat([146, 188, 708, 748].map((x) => box(x - 12, 448, 28, 48)));

/** The seven categories as they appear in the drawing: outline paths in the 900x640 space. */
const ITEMS = [
  { slug: "mdf", shapes: [box(24, 56, 262, 196), box(614, 56, 262, 196), box(24, 430, 146, 172), box(170, 430, 162, 172), box(568, 430, 162, 172), box(730, 430, 146, 172)] },
  { slug: "hoods", shapes: ["M412 40H488V190H562L598 256H302L338 190H412Z"] },
  { slug: "sinks", shapes: [box(190, 376, 130, 34)] },
  { slug: "faucets", shapes: [box(236, 314, 84, 64)] },
  { slug: "cooktops", shapes: [box(336, 374, 228, 56)] },
  { slug: "ovens", shapes: [box(332, 436, 236, 160)] },
  { slug: "hardware", shapes: handleBoxes },
] as const;

const HINTS = [[450, 222], [254, 396], [276, 326], [450, 392], [450, 520], [152, 470], [120, 130]] as const;

export function LivingKitchenScene({ labels }: { labels: Record<string, string> }) {
  return (
    <svg className="ds-kitchen__svg" viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="group" aria-label="آشپزخانه؛ روی هر وسیله بزنید تا مدل‌ها و قیمت‌ها را ببینید">
      <Defs />
      <Room />
      <Shelf />
      <Cabinets />
      <Hood />
      <Counter />
      <Appliances />
      <rect className="ds-kitchen__vignette" width="900" height="640" fill="url(#k-vignette)" pointerEvents="none" />

      {/* One button per category. Each holds its outline (shown on hover, focus and selection) and its touch areas. */}
      <g className="ds-kitchen__items">
        {ITEMS.map((item) => (
          <g key={item.slug} className="ds-kitchen__item" data-hit={item.slug} role="button" tabIndex={0} aria-label={labels[item.slug]}>
            {item.shapes.map((d, i) => (
              <path key={i} className="ds-kitchen__outline" d={d} />
            ))}
            {item.shapes.map((d, i) => (
              <path key={`h${i}`} className="ds-kitchen__hit" d={d} />
            ))}
          </g>
        ))}
      </g>

      {/* Breathing dots show where to touch, until the first selection. */}
      <g className="ds-kitchen__hints">
        {HINTS.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="11" style={{ transformOrigin: `${x}px ${y}px` }} />
        ))}
      </g>
    </svg>
  );
}
