import { C } from "./palette";

/** Wall, glazed tile, floor and the warm strips of light under the upper cabinets. Nothing here moves. */
export function Room() {
  return (
    <g>
      <rect width="900" height="640" fill="url(#k-wall)" />
      <rect width="900" height="640" fill="url(#k-wall-light)" />
      <rect width="900" height="34" fill="url(#k-shade)" opacity="0.7" />

      {/* Backsplash */}
      <rect x="0" y="252" width="900" height="124" fill="url(#k-tiles)" />
      <rect x="0" y="252" width="900" height="124" className="ds-kitchen__tile-gloss" fill="url(#k-reflect)" opacity="0.35" />
      <polygon points="110,252 250,252 170,376 30,376" fill="#fff" opacity="0.04" />
      <polygon points="610,252 700,252 620,376 530,376" fill="#fff" opacity="0.035" />
      <rect x="0" y="250" width="900" height="3" fill="url(#k-brass-h)" opacity="0.85" />
      {/* Light under the upper cabinets */}
      {[24, 614].map((x) => (
        <g key={x}>
          <ellipse cx={x + 131} cy="252" rx="170" ry="70" fill="url(#k-led-glow)" />
          <rect x={x + 6} y="251" width="250" height="3" rx="1.5" fill={C.warm} opacity="0.95" />
        </g>
      ))}
      <rect x="24" y="252" width="262" height="46" fill="url(#k-shade)" opacity="0.5" />
      <rect x="614" y="252" width="262" height="46" fill="url(#k-shade)" opacity="0.5" />

      {/* Floor and its reflection of the base cabinets */}
      <rect className="ds-kitchen__floor" y="620" width="900" height="20" fill="url(#k-floor)" />
      {[0, 90, 180, 270, 360, 450, 540, 630, 720, 810].map((x) => (
        <path key={x} d={`M${x} 620L${x - 12} 640`} stroke="#000" strokeWidth="1.4" opacity="0.5" />
      ))}
      <rect x="24" y="620" width="852" height="20" fill="url(#k-shade-up)" opacity="0.5" />
    </g>
  );
}
