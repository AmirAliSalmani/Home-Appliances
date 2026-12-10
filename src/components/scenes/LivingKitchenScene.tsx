import "./LivingKitchen.css";

/**
 * The hero illustration: a kitchen in elevation view with a hood, a sink and tap, a cooktop and an oven.
 * Pure markup with no state, so it is part of the server HTML and looks finished before any script runs.
 * The island in features/hero toggles `data-*` attributes on the wrapper; every moving part here is styled from those.
 * Decorative (aria-hidden): the same controls exist as real buttons next to it.
 */

const BURNER_X = [372, 427, 482, 537] as const;
const LIT_BURNER = 1;

/** Eight flames around the lit burner, back row first so the front ones overlap them. */
const FLAMES = Array.from({ length: 8 }, (_, i) => {
  const a = (i / 8) * Math.PI * 2;
  return { x: +(BURNER_X[LIT_BURNER] + 17 * Math.cos(a)).toFixed(1), y: +(390 + 4.5 * Math.sin(a)).toFixed(1), i };
}).sort((a, b) => a.y - b.y);

function Steel({ id, from, to }: { id: string; from: string; to: string }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" style={{ stopColor: `var(${from})` }} />
      <stop offset="0.5" style={{ stopColor: `var(${to})` }} />
      <stop offset="1" style={{ stopColor: `var(${from})` }} />
    </linearGradient>
  );
}

export function LivingKitchenScene() {
  return (
    <svg className="ds-kitchen__svg" viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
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
        <radialGradient id="k-lamp" cx="0.5" cy="0.55" r="0.65">
          <stop offset="0" style={{ stopColor: "var(--ds-color-ember-300)", stopOpacity: 0.95 }} />
          <stop offset="1" style={{ stopColor: "var(--ds-color-ember-500)", stopOpacity: 0.25 }} />
        </radialGradient>
      </defs>

      {/* Room */}
      <rect className="ds-kitchen__wall" width="900" height="640" fill="url(#k-wall)" />
      <rect x="0" y="252" width="900" height="124" fill="url(#k-tiles)" />
      <rect className="ds-kitchen__floor" y="620" width="900" height="20" />

      {/* Upper cabinets */}
      {[24, 614].map((x) => (
        <g key={x} className="ds-kitchen__cabinet">
          <rect x={x} y="56" width="262" height="196" rx="3" />
          <rect className="ds-kitchen__sheen" x={x} y="56" width="262" height="196" rx="3" fill="url(#k-sheen)" />
          <path d={`M${x + 131} 56V252`} />
          <rect className="ds-kitchen__handle" x={x === 24 ? x + 118 : x + 138} y="196" width="5" height="34" rx="2.5" />
          <rect className="ds-kitchen__handle" x={x === 24 ? x + 138 : x + 118} y="196" width="5" height="34" rx="2.5" />
        </g>
      ))}

      <rect x="24" y="252" width="262" height="46" fill="url(#k-shade)" />
      <rect x="614" y="252" width="262" height="46" fill="url(#k-shade)" />

      {/* Hood */}
      <rect x="412" y="40" width="76" height="152" fill="url(#k-steel)" />
      <path d="M338 190H562L598 250H302Z" fill="url(#k-steel)" />
      <rect className="ds-kitchen__hoodbar" x="302" y="250" width="296" height="6" />
      <circle className="ds-kitchen__grille" cx="450" cy="222" r="17" />
      <g className="ds-kitchen__fan">
        {[0, 90].map((r) => (
          <ellipse key={r} cx="450" cy="222" rx="13" ry="3.4" transform={`rotate(${r} 450 222)`} />
        ))}
      </g>
      <polygon className="ds-kitchen__cone" points="330,256 570,256 612,376 288,376" fill="url(#k-cone)" />

      {/* Counter */}
      <rect x="0" y="376" width="900" height="32" fill="url(#k-top)" />
      <ellipse className="ds-kitchen__pool" cx="450" cy="392" rx="190" ry="14" fill="url(#k-pool)" />

      {/* Things on the counter */}
      <g className="ds-kitchen__props">
        <rect className="ds-kitchen__crock" x="622" y="342" width="36" height="36" rx="7" />
        <path d="M632 344L628 318M640 344V314M648 344L653 320" />
        <rect className="ds-kitchen__board" x="690" y="326" width="52" height="52" rx="6" transform="rotate(8 716 352)" />
        <path className="ds-kitchen__kettle" d="M784 378V352Q784 330 806 330Q828 330 828 352V378ZM828 352L848 340" />
        <path className="ds-kitchen__kettle-handle" d="M790 330Q806 308 822 330" />
      </g>
      <rect className="ds-kitchen__counter-edge" x="0" y="408" width="900" height="22" />

      {/* Base cabinets, then the oven in the middle */}
      <g className="ds-kitchen__cabinet">
        <rect x="24" y="430" width="852" height="172" rx="3" />
        <rect className="ds-kitchen__sheen" x="24" y="430" width="852" height="172" rx="3" fill="url(#k-sheen)" />
        <path d="M170 430V602M730 430V602" />
        {[150, 190, 710, 750].map((x) => (
          <rect key={x} className="ds-kitchen__handle" x={x - 2.5} y="452" width="5" height="40" rx="2.5" />
        ))}
      </g>
      <rect className="ds-kitchen__plinth" x="24" y="602" width="852" height="18" />

      <rect x="332" y="436" width="236" height="160" rx="4" fill="url(#k-steel-dark)" />
      <rect className="ds-kitchen__lamp-room" x="352" y="476" width="196" height="96" rx="4" />
      <rect className="ds-kitchen__lamp" x="352" y="476" width="196" height="96" rx="4" fill="url(#k-lamp)" />
      <g className="ds-kitchen__door">
        <rect x="332" y="436" width="236" height="160" rx="4" fill="url(#k-steel)" />
        <rect className="ds-kitchen__glass" x="352" y="476" width="196" height="96" rx="4" />
        <rect className="ds-kitchen__lamp-glow" x="352" y="476" width="196" height="96" rx="4" fill="url(#k-lamp)" />
        <path className="ds-kitchen__glint" d="M366 566L420 480H446L392 566Z" />
        <rect className="ds-kitchen__ovenhandle" x="356" y="450" width="188" height="8" rx="4" />
      </g>

      {/* Sink and tap */}
      <rect className="ds-kitchen__basin" x="196" y="382" width="116" height="20" rx="7" />
      <path className="ds-kitchen__water" d="M252 344V392" pathLength="1" />
      <g className="ds-kitchen__ripples">
        <ellipse cx="252" cy="392" rx="9" ry="2.6" />
        <ellipse cx="252" cy="392" rx="9" ry="2.6" />
      </g>
      <path className="ds-kitchen__tap" d="M292 380V338Q292 322 272 322Q252 322 252 338V346" />
      <path className="ds-kitchen__tap-shine" d="M286 372V340" />
      <circle className="ds-kitchen__tap-base" cx="292" cy="380" r="7" />

      {/* Cooktop */}
      <rect className="ds-kitchen__cooktop" x="340" y="378" width="220" height="24" rx="4" />
      {BURNER_X.map((x) => (
        <g key={x} className="ds-kitchen__burner">
          <ellipse cx={x} cy="390" rx="18" ry="5" />
          <ellipse cx={x} cy="390" rx="9" ry="2.6" />
        </g>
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

      {/* Where to touch: dots that breathe until the first interaction */}
      <g className="ds-kitchen__hints">
        {([[427, 419], [450, 222], [252, 346], [450, 455]] as const).map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="11" style={{ transformOrigin: `${x}px ${y}px` }} />
        ))}
      </g>

      {/* Touch areas (clicks are handled by one listener on the wrapper) */}
      <g className="ds-kitchen__hits">
        <rect data-hit="flame" x="340" y="352" width="220" height="82" />
        <rect data-hit="hood" x="300" y="190" width="300" height="70" />
        <rect data-hit="tap" x="190" y="312" width="130" height="92" />
        <rect data-hit="oven" x="332" y="436" width="236" height="160" />
      </g>
    </svg>
  );
}
