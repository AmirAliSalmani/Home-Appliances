import "./LivingKitchen.css";

/**
 * The hero illustration: a kitchen in elevation view with a hood, a sink and tap, a cooktop and an oven.
 * Pure markup with no state, so it is part of the server HTML and looks finished before any script runs.
 * The island in features/hero sets `data-*` attributes on the wrapper; every moving part here is styled from those.
 * Each appliance is a button for one product category; the island in features/hero decides what a press shows.
 */

const BURNER_X = [372, 427, 482, 537] as const;
const LIT_BURNER = 1;

/** Eight flames around the lit burner, back row first so the front ones overlap them. */
const FLAMES = Array.from({ length: 8 }, (_, i) => {
  const a = (i / 8) * Math.PI * 2;
  return { x: +(BURNER_X[LIT_BURNER] + 17 * Math.cos(a)).toFixed(1), y: +(390 + 4.5 * Math.sin(a)).toFixed(1), i };
}).sort((a, b) => a.y - b.y);

const box = (x: number, y: number, w: number, h: number) => `M${x} ${y}h${w}v${h}h${-w}Z`;
const handleBoxes = [142, 162, 732, 752].map((x) => box(x - 12, 190, 29, 46)).concat([150, 190, 710, 750].map((x) => box(x - 14, 446, 28, 52)));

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

const HINTS = [[450, 222], [254, 396], [276, 326], [450, 392], [450, 520], [152, 214], [90, 150]] as const;

function Steel({ id, from, to }: { id: string; from: string; to: string }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" style={{ stopColor: `var(${from})` }} />
      <stop offset="0.18" style={{ stopColor: `var(${to})` }} />
      <stop offset="0.34" style={{ stopColor: `var(${from})` }} />
      <stop offset="0.62" style={{ stopColor: `var(${to})` }} />
      <stop offset="1" style={{ stopColor: `var(${from})` }} />
    </linearGradient>
  );
}

export function LivingKitchenScene({ labels }: { labels: Record<string, string> }) {
  return (
    <svg className="ds-kitchen__svg" viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="group" aria-label="آشپزخانه؛ روی هر وسیله بزنید تا مدل‌ها و قیمت‌ها را ببینید">
      <defs>
        <Steel id="k-steel" from="--ds-color-steel-500" to="--ds-color-steel-200" />
        <Steel id="k-steel-dark" from="--ds-color-graphite-700" to="--ds-color-graphite-600" />
        <linearGradient id="k-top" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--ds-color-steel-200)" }} />
          <stop offset="1" style={{ stopColor: "var(--ds-color-steel-300)" }} />
        </linearGradient>
        <linearGradient id="k-cone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--ds-color-steel-50)", stopOpacity: 0.5 }} />
          <stop offset="1" style={{ stopColor: "var(--ds-color-steel-50)", stopOpacity: 0 }} />
        </linearGradient>
        <linearGradient id="k-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--ds-color-graphite-800)" }} />
          <stop offset="1" style={{ stopColor: "var(--ds-color-graphite-900)" }} />
        </linearGradient>
        <linearGradient id="k-shade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--ds-color-graphite-950)", stopOpacity: 0.55 }} />
          <stop offset="1" style={{ stopColor: "var(--ds-color-graphite-950)", stopOpacity: 0 }} />
        </linearGradient>
        <linearGradient id="k-sheen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--ds-color-white)", stopOpacity: 0.14 }} />
          <stop offset="0.5" style={{ stopColor: "var(--ds-color-white)", stopOpacity: 0 }} />
        </linearGradient>
        <radialGradient id="k-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" style={{ stopColor: "var(--ds-color-firouzeh-300)", stopOpacity: 0.55 }} />
          <stop offset="1" style={{ stopColor: "var(--ds-color-firouzeh-300)", stopOpacity: 0 }} />
        </radialGradient>
        <radialGradient id="k-pool" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" style={{ stopColor: "var(--ds-color-steel-50)", stopOpacity: 0.7 }} />
          <stop offset="1" style={{ stopColor: "var(--ds-color-steel-50)", stopOpacity: 0 }} />
        </radialGradient>
        <pattern id="k-tiles" width="30" height="30" patternUnits="userSpaceOnUse">
          <path d="M0 0H30M0 15H30M15 0V15M0 15V30" className="ds-kitchen__tile-line" />
        </pattern>
        <linearGradient id="k-handle" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" style={{ stopColor: "var(--ds-color-steel-500)" }} />
          <stop offset="0.4" style={{ stopColor: "var(--ds-color-steel-50)" }} />
          <stop offset="1" style={{ stopColor: "var(--ds-color-steel-500)" }} />
        </linearGradient>
        <linearGradient id="k-handle-h" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--ds-color-steel-50)" }} />
          <stop offset="0.5" style={{ stopColor: "var(--ds-color-steel-300)" }} />
          <stop offset="1" style={{ stopColor: "var(--ds-color-steel-600)" }} />
        </linearGradient>
        <linearGradient id="k-ao" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--ds-color-graphite-950)", stopOpacity: 0 }} />
          <stop offset="1" style={{ stopColor: "var(--ds-color-graphite-950)", stopOpacity: 0.28 }} />
        </linearGradient>
        <linearGradient id="k-reflect" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style={{ stopColor: "var(--ds-color-white)", stopOpacity: 0.22 }} />
          <stop offset="0.45" style={{ stopColor: "var(--ds-color-white)", stopOpacity: 0.05 }} />
          <stop offset="0.46" style={{ stopColor: "var(--ds-color-white)", stopOpacity: 0 }} />
        </linearGradient>
        <linearGradient id="k-basin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--ds-color-graphite-600)" }} />
          <stop offset="1" style={{ stopColor: "var(--ds-color-steel-500)" }} />
        </linearGradient>
        <radialGradient id="k-vignette" cx="0.5" cy="0.45" r="0.75">
          <stop offset="0.55" style={{ stopColor: "var(--ds-color-graphite-950)", stopOpacity: 0 }} />
          <stop offset="1" style={{ stopColor: "var(--ds-color-graphite-950)", stopOpacity: 0.55 }} />
        </radialGradient>
        <radialGradient id="k-contact" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" style={{ stopColor: "var(--ds-color-graphite-950)", stopOpacity: 0.45 }} />
          <stop offset="1" style={{ stopColor: "var(--ds-color-graphite-950)", stopOpacity: 0 }} />
        </radialGradient>
        <radialGradient id="k-lamp" cx="0.5" cy="0.55" r="0.65">
          <stop offset="0" style={{ stopColor: "var(--ds-color-ember-300)", stopOpacity: 0.95 }} />
          <stop offset="1" style={{ stopColor: "var(--ds-color-ember-500)", stopOpacity: 0.25 }} />
        </radialGradient>
      </defs>

      {/* Room */}
      <rect className="ds-kitchen__wall" width="900" height="640" fill="url(#k-wall)" />
      <rect x="0" y="252" width="900" height="124" fill="url(#k-tiles)" />
      <polygon className="ds-kitchen__gloss" points="120,252 300,252 210,376 30,376" />
      <polygon className="ds-kitchen__gloss" points="560,252 640,252 550,376 470,376" />
      <rect className="ds-kitchen__floor" y="620" width="900" height="20" />

      {/* Upper cabinets */}
      {[24, 614].map((x) => (
        <g key={x} className="ds-kitchen__cabinet">
          <rect x={x} y="56" width="262" height="196" rx="3" />
          <rect className="ds-kitchen__sheen" x={x} y="56" width="262" height="196" rx="3" fill="url(#k-sheen)" />
          <rect className="ds-kitchen__ao" x={x} y="56" width="262" height="196" rx="3" fill="url(#k-ao)" />
          <rect className="ds-kitchen__panel" x={x + 12} y="68" width="107" height="172" rx="2" />
          <rect className="ds-kitchen__panel" x={x + 143} y="68" width="107" height="172" rx="2" />
          <path d={`M${x + 131} 56V252`} />
          <rect className="ds-kitchen__handle" fill="url(#k-handle)" x={x === 24 ? x + 118 : x + 138} y="196" width="5" height="34" rx="2.5" />
          <rect className="ds-kitchen__handle" fill="url(#k-handle)" x={x === 24 ? x + 138 : x + 118} y="196" width="5" height="34" rx="2.5" />
        </g>
      ))}

      <rect x="24" y="252" width="262" height="46" fill="url(#k-shade)" />
      <rect x="614" y="252" width="262" height="46" fill="url(#k-shade)" />

      {/* Hood */}
      <rect x="412" y="40" width="76" height="152" fill="url(#k-steel)" />
      <path d="M338 190H562L598 250H302Z" fill="url(#k-steel)" />
      <path className="ds-kitchen__edge" d="M412 40V192M488 40V192M338 190L302 250M562 190L598 250" />
      <path className="ds-kitchen__slots" d="M326 244H574M332 238H568" />
      <rect className="ds-kitchen__hoodbar" x="302" y="250" width="296" height="6" />
      <circle className="ds-kitchen__hoodlight" cx="356" cy="254" r="3.2" />
      <circle className="ds-kitchen__hoodlight" cx="544" cy="254" r="3.2" />
      <circle className="ds-kitchen__grille" cx="450" cy="222" r="17" />
      <g className="ds-kitchen__fan">
        {[0, 90].map((r) => (
          <ellipse key={r} cx="450" cy="222" rx="13" ry="3.4" transform={`rotate(${r} 450 222)`} />
        ))}
      </g>
      <polygon className="ds-kitchen__cone" points="330,256 570,256 612,376 288,376" fill="url(#k-cone)" />

      {/* Counter */}
      <rect x="0" y="376" width="900" height="32" fill="url(#k-top)" />
      <rect className="ds-kitchen__stone-edge" x="0" y="376" width="900" height="2.5" />
      <ellipse className="ds-kitchen__pool" cx="450" cy="392" rx="190" ry="14" fill="url(#k-pool)" />

      {/* Things on the counter */}
      <ellipse cx="640" cy="378" rx="30" ry="5" fill="url(#k-contact)" />
      <ellipse cx="718" cy="379" rx="38" ry="5" fill="url(#k-contact)" />
      <ellipse cx="806" cy="379" rx="34" ry="5" fill="url(#k-contact)" />
      <g className="ds-kitchen__props">
        <rect className="ds-kitchen__crock" x="622" y="342" width="36" height="36" rx="7" />
        <path d="M632 344L628 318M640 344V314M648 344L653 320" />
        <rect className="ds-kitchen__board" x="690" y="326" width="52" height="52" rx="6" transform="rotate(8 716 352)" />
        <path className="ds-kitchen__kettle" d="M784 378V352Q784 330 806 330Q828 330 828 352V378ZM828 352L848 340" />
        <path className="ds-kitchen__kettle-handle" d="M790 330Q806 308 822 330" />
      </g>
      <rect className="ds-kitchen__counter-edge" x="0" y="408" width="900" height="22" />
      <rect x="0" y="430" width="900" height="26" fill="url(#k-shade)" />

      {/* Base cabinets, then the oven in the middle */}
      <g className="ds-kitchen__cabinet">
        <rect x="24" y="430" width="852" height="172" rx="3" />
        <rect className="ds-kitchen__sheen" x="24" y="430" width="852" height="172" rx="3" fill="url(#k-sheen)" />
        <rect className="ds-kitchen__ao" x="24" y="430" width="852" height="172" rx="3" fill="url(#k-ao)" />
        {[40, 186, 586, 746].map((x) => (
          <rect key={x} className="ds-kitchen__panel" x={x} y="444" width={x === 40 || x === 746 ? 114 : 128} height="144" rx="2" />
        ))}
        <path d="M170 430V602M730 430V602" />
        {[150, 190, 710, 750].map((x) => (
          <rect key={x} className="ds-kitchen__handle" fill="url(#k-handle)" x={x - 2.5} y="452" width="5" height="40" rx="2.5" />
        ))}
      </g>
      <rect className="ds-kitchen__plinth" x="24" y="602" width="852" height="18" />

      <rect x="332" y="436" width="236" height="160" rx="4" fill="url(#k-steel-dark)" />
      <rect className="ds-kitchen__lamp-room" x="352" y="476" width="196" height="96" rx="4" />
      <path className="ds-kitchen__rack" d="M356 512H544M356 542H544" />
      <rect className="ds-kitchen__lamp" x="352" y="476" width="196" height="96" rx="4" fill="url(#k-lamp)" />
      <g className="ds-kitchen__door">
        <rect x="332" y="436" width="236" height="160" rx="4" fill="url(#k-steel)" />
        <rect className="ds-kitchen__glass" x="352" y="476" width="196" height="96" rx="4" />
        <rect className="ds-kitchen__lamp-glow" x="352" y="476" width="196" height="96" rx="4" fill="url(#k-lamp)" />
        <path className="ds-kitchen__glint" d="M366 566L420 480H446L392 566Z" />
        <polygon className="ds-kitchen__reflect" points="352,476 470,476 392,572 352,572" fill="url(#k-reflect)" />
        <rect className="ds-kitchen__display" x="486" y="443" width="20" height="7" rx="1.5" />
        <rect className="ds-kitchen__display" x="512" y="443" width="12" height="7" rx="1.5" />
        <rect className="ds-kitchen__bracket" fill="url(#k-handle-h)" x="360" y="448" width="5" height="12" rx="1" />
        <rect className="ds-kitchen__bracket" fill="url(#k-handle-h)" x="535" y="448" width="5" height="12" rx="1" />
        <rect className="ds-kitchen__ovenhandle" fill="url(#k-handle-h)" x="356" y="450" width="188" height="8" rx="4" />
      </g>

      {/* Sink and tap */}
      <rect className="ds-kitchen__basin" x="196" y="380" width="116" height="24" rx="7" />
      <rect className="ds-kitchen__basin-in" x="203" y="385" width="102" height="15" rx="5" fill="url(#k-basin)" />
      <ellipse className="ds-kitchen__drain" cx="278" cy="395" rx="6" ry="1.8" />
      <path className="ds-kitchen__water" d="M252 344V392" pathLength="1" />
      <g className="ds-kitchen__ripples">
        <ellipse cx="252" cy="392" rx="9" ry="2.6" />
        <ellipse cx="252" cy="392" rx="9" ry="2.6" />
      </g>
      <path className="ds-kitchen__tap" d="M292 380V338Q292 322 272 322Q252 322 252 338V346" />
      <path className="ds-kitchen__tap-shine" d="M286 372V340" />
      <rect className="ds-kitchen__aerator" x="248" y="344" width="8" height="6" rx="1.5" />
      <path className="ds-kitchen__lever" d="M296 356L310 346" />
      <circle className="ds-kitchen__tap-base" cx="292" cy="380" r="7" />

      {/* Cooktop */}
      <rect className="ds-kitchen__cooktop" x="340" y="378" width="220" height="24" rx="4" />
      {BURNER_X.map((x) => (
        <g key={x} className="ds-kitchen__burner">
          <ellipse cx={x} cy="390" rx="18" ry="5" />
          <ellipse cx={x} cy="390" rx="9" ry="2.6" />
        </g>
      ))}
      <rect className="ds-kitchen__reflect" x="340" y="378" width="220" height="24" rx="4" fill="url(#k-reflect)" />
      {BURNER_X.map((x) => (
        <path key={`g${x}`} className="ds-kitchen__grate" d={`M${x - 24} 388H${x + 24}M${x - 20} 384V392M${x + 20} 384V392`} />
      ))}
      <ellipse className="ds-kitchen__flame-glow" cx="427" cy="384" rx="60" ry="46" fill="url(#k-glow)" />
      <g className="ds-kitchen__flames">
        {FLAMES.map((f) => (
          <g key={f.i} className="ds-kitchen__flame" style={{ transformOrigin: `${f.x}px ${f.y}px`, ["--i" as string]: f.i }}>
            <g className="ds-kitchen__flicker" style={{ transformOrigin: `${f.x}px ${f.y}px` }}>
              <path className="ds-kitchen__flame-core" d={`M${f.x - 3.6} ${f.y}Q${f.x - 3.6} ${f.y - 11} ${f.x} ${f.y - 24}Q${f.x + 3.6} ${f.y - 11} ${f.x + 3.6} ${f.y}Z`} />
              <path className="ds-kitchen__flame-tip" d={`M${f.x - 1.4} ${f.y - 11}Q${f.x} ${f.y - 18} ${f.x} ${f.y - 20}Q${f.x} ${f.y - 18} ${f.x + 1.4} ${f.y - 11}Z`} />
            </g>
          </g>
        ))}
      </g>

      {/* Knobs on the counter's front edge */}
      {BURNER_X.map((x, i) => (
        <g key={x} className="ds-kitchen__knob" data-lit={i === LIT_BURNER ? "true" : undefined} style={{ transformOrigin: `${x}px 419px` }}>
          <circle cx={x} cy="419" r="7.5" />
          <path d={`M${x} 413.5V418`} />
        </g>
      ))}

      <rect className="ds-kitchen__vignette" width="900" height="640" fill="url(#k-vignette)" />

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
