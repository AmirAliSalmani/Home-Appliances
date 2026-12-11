import { C } from "./palette";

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

const stop = (offset: number, color: string, opacity = 1) => <stop offset={offset} stopColor={color} stopOpacity={opacity} />;
const tokenStop = (offset: number, token: string, opacity = 1) => <stop offset={offset} style={{ stopColor: `var(${token})`, stopOpacity: opacity }} />;

/** Every gradient, pattern and clip the kitchen uses, in one place. Ids are prefixed k- because SVG ids are document-wide. */
export function Defs() {
  return (
    <defs>
      <Steel id="k-steel" from="--ds-color-steel-500" to="--ds-color-steel-200" />
      <Steel id="k-steel-dark" from="--ds-color-graphite-700" to="--ds-color-graphite-600" />

      <linearGradient id="k-wall" x1="0" y1="0" x2="0" y2="1">
        {stop(0, "#222c31")}
        {stop(0.5, "#182024")}
        {stop(1, "#10161a")}
      </linearGradient>
      <radialGradient id="k-wall-light" cx="0.5" cy="0.34" r="0.55">
        {stop(0, C.warm, 0.1)}
        {stop(1, C.warm, 0)}
      </radialGradient>

      {/* Glazed wall tile: a running bond of slightly uneven tiles, each with a bright top edge and soft grout. */}
      <linearGradient id="k-tile" x1="0" y1="0" x2="1" y2="1">
        {stop(0, C.tileLight)}
        {stop(1, C.tile)}
      </linearGradient>
      <pattern id="k-tiles" width="80" height="40" patternUnits="userSpaceOnUse">
        <rect width="80" height="40" fill={C.grout} />
        {([
          [1, 1, 0.0],
          [41, 1, 0.1],
          [-19, 21, 0.06],
          [21, 21, 0.0],
          [61, 21, 0.12],
        ] as const).map(([x, y, lift]) => (
          <g key={`${x}-${y}`}>
            <rect x={x} y={y} width="38" height="18" rx="1.5" fill="url(#k-tile)" />
            <rect x={x} y={y} width="38" height="18" rx="1.5" fill="#fff" opacity={lift} />
            <rect x={x + 1.5} y={y + 1} width="35" height="1.6" fill="#fff" opacity="0.2" />
            <rect x={x} y={y + 15.5} width="38" height="2.5" fill="#000" opacity="0.16" />
          </g>
        ))}
      </pattern>

      {/* A band of lapis tiles with a brass eight-pointed star, as on old Persian walls. */}
      <pattern id="k-khatam" width="24" height="24" patternUnits="userSpaceOnUse">
        <rect width="24" height="24" fill="#1c3566" />
        <rect width="24" height="24" fill="url(#k-sheen)" />
        <g fill="none" stroke={C.brass} strokeWidth="1">
          <rect x="5" y="5" width="14" height="14" />
          <rect x="5" y="5" width="14" height="14" transform="rotate(45 12 12)" />
        </g>
        <circle cx="12" cy="12" r="2" fill={C.brassLight} />
        <path d="M0 0h24v24H0z" fill="none" stroke="#0e1d3d" strokeWidth="1.4" />
      </pattern>

      {/* Wood grain: long wavering lines over a flat wood colour. */}
      <pattern id="k-grain" width="46" height="180" patternUnits="userSpaceOnUse">
        {[6, 15, 24, 33, 41].map((x, i) => (
          <path
            key={x}
            d={`M${x} 0C${x + 1.5} 40 ${x - 1.5} 80 ${x + 1} 120S${x - 1} 160 ${x} 180`}
            fill="none"
            stroke={C.grain}
            strokeWidth={i % 2 ? 0.8 : 1.4}
            opacity={0.14 + (i % 3) * 0.05}
          />
        ))}
        <ellipse cx="30" cy="70" rx="3" ry="9" fill="none" stroke={C.grain} strokeWidth="0.8" opacity="0.25" />
      </pattern>

      {/* Brushed steel: fine horizontal scratches. */}
      <pattern id="k-brush" width="6" height="3" patternUnits="userSpaceOnUse">
        <rect width="6" height="1" fill="#fff" opacity="0.07" />
        <rect y="2" width="6" height="0.6" fill="#000" opacity="0.07" />
      </pattern>

      <linearGradient id="k-top" x1="0" y1="0" x2="0" y2="1">
        {stop(0, "#ece9e2")}
        {stop(0.6, C.stone)}
        {stop(1, C.stoneShade)}
      </linearGradient>
      <linearGradient id="k-stone-edge" x1="0" y1="0" x2="0" y2="1">
        {stop(0, C.stone)}
        {stop(0.12, "#f3f1ec")}
        {stop(0.2, C.stoneShade)}
        {stop(1, "#8f8b83")}
      </linearGradient>

      <linearGradient id="k-oak" x1="0" y1="0" x2="0" y2="1">
        {stop(0, C.oakLight)}
        {stop(1, C.oak)}
      </linearGradient>
      <linearGradient id="k-white" x1="0" y1="0" x2="0" y2="1">
        {stop(0, "#f2f0ea")}
        {stop(1, C.white)}
      </linearGradient>
      <linearGradient id="k-walnut" x1="0" y1="0" x2="0" y2="1">
        {stop(0, C.walnutLight)}
        {stop(1, C.walnut)}
      </linearGradient>
      <linearGradient id="k-ao" x1="0" y1="0" x2="0" y2="1">
        {stop(0, "#000", 0)}
        {stop(1, "#000", 0.3)}
      </linearGradient>
      <linearGradient id="k-shade" x1="0" y1="0" x2="0" y2="1">
        {stop(0, "#000", 0.5)}
        {stop(1, "#000", 0)}
      </linearGradient>
      <linearGradient id="k-shade-up" x1="0" y1="1" x2="0" y2="0">
        {stop(0, "#000", 0.45)}
        {stop(1, "#000", 0)}
      </linearGradient>
      <linearGradient id="k-sheen" x1="0" y1="0" x2="0" y2="1">
        {stop(0, "#fff", 0.16)}
        {stop(0.5, "#fff", 0)}
      </linearGradient>

      <linearGradient id="k-led" x1="0" y1="0" x2="0" y2="1">
        {stop(0, C.warm, 0.5)}
        {stop(1, C.warm, 0)}
      </linearGradient>

      <radialGradient id="k-led-glow" cx="0.5" cy="0.5" r="0.5">
        {stop(0, C.warm, 0.32)}
        {stop(1, C.warm, 0)}
      </radialGradient>

      <linearGradient id="k-brass" x1="0" y1="0" x2="1" y2="0">
        {stop(0, C.brassDark)}
        {stop(0.35, C.brassLight)}
        {stop(0.7, C.brass)}
        {stop(1, C.brassDark)}
      </linearGradient>
      <linearGradient id="k-brass-h" x1="0" y1="0" x2="0" y2="1">
        {stop(0, C.brassLight)}
        {stop(0.5, C.brass)}
        {stop(1, C.brassDark)}
      </linearGradient>

      <linearGradient id="k-cone" x1="0" y1="0" x2="0" y2="1">
        {tokenStop(0, "--ds-color-steel-50", 0.5)}
        {tokenStop(1, "--ds-color-steel-50", 0)}
      </linearGradient>
      <radialGradient id="k-glow" cx="0.5" cy="0.5" r="0.5">
        {tokenStop(0, "--ds-color-firouzeh-300", 0.55)}
        {tokenStop(1, "--ds-color-firouzeh-300", 0)}
      </radialGradient>
      <radialGradient id="k-pool" cx="0.5" cy="0.5" r="0.5">
        {tokenStop(0, "--ds-color-steel-50", 0.7)}
        {tokenStop(1, "--ds-color-steel-50", 0)}
      </radialGradient>
      <radialGradient id="k-lamp" cx="0.5" cy="0.55" r="0.65">
        {tokenStop(0, "--ds-color-ember-300", 0.95)}
        {tokenStop(1, "--ds-color-ember-500", 0.25)}
      </radialGradient>
      <radialGradient id="k-contact" cx="0.5" cy="0.5" r="0.5">
        {stop(0, "#000", 0.5)}
        {stop(1, "#000", 0)}
      </radialGradient>
      <radialGradient id="k-vignette" cx="0.5" cy="0.45" r="0.75">
        {stop(0.55, "#000", 0)}
        {stop(1, "#000", 0.6)}
      </radialGradient>

      <linearGradient id="k-reflect" x1="0" y1="0" x2="1" y2="1">
        {stop(0, "#fff", 0.24)}
        {stop(0.45, "#fff", 0.05)}
        {stop(0.46, "#fff", 0)}
      </linearGradient>
      <linearGradient id="k-glass" x1="0" y1="0" x2="1" y2="1">
        {stop(0, "#1c2428")}
        {stop(1, "#0a0f11")}
      </linearGradient>
      <linearGradient id="k-basin" x1="0" y1="0" x2="0" y2="1">
        {tokenStop(0, "--ds-color-graphite-600")}
        {tokenStop(1, "--ds-color-steel-500")}
      </linearGradient>
      <linearGradient id="k-floor" x1="0" y1="0" x2="0" y2="1">
        {stop(0, "#2b2118")}
        {stop(1, "#17110c")}
      </linearGradient>
      <linearGradient id="k-glassware" x1="0" y1="0" x2="1" y2="0">
        {stop(0, "#fff", 0.35)}
        {stop(0.4, "#fff", 0.08)}
        {stop(1, "#fff", 0.22)}
      </linearGradient>
      <radialGradient id="k-fruit" cx="0.35" cy="0.3" r="0.8">
        {stop(0, "#fff", 0.45)}
        {stop(0.35, "#fff", 0)}
      </radialGradient>
    </defs>
  );
}
