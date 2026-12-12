import { C } from "./palette";

/** A brass bar handle with a soft shadow, vertical. */
function Handle({ x, y, h }: { x: number; y: number; h: number }) {
  return (
    <g className="ds-kitchen__handle">
      <rect x={x - 1} y={y + 1.5} width="7" height={h} rx="3.5" fill="#000" opacity="0.28" />
      <rect x={x} y={y} width="5" height={h} rx="2.5" fill="url(#k-brass)" />
      <rect x={x + 1} y={y + 3} width="1" height={h - 6} rx="0.5" fill="#fff" opacity="0.55" />
    </g>
  );
}

/** A framed (shaker) door: bevelled frame, recessed panel, lit top edge. `fill` is the surface gradient id. */
function Door({ x, y, w, h, fill, grain }: { x: number; y: number; w: number; h: number; fill: string; grain: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="2" fill={`url(#${fill})`} />
      {grain && <rect x={x} y={y} width={w} height={h} rx="2" fill="url(#k-grain)" />}
      <rect x={x} y={y} width={w} height={h} rx="2" fill="url(#k-sheen)" />
      <rect x={x + 10} y={y + 10} width={w - 20} height={h - 20} rx="1.5" fill="#000" opacity="0.1" />
      <rect x={x + 10} y={y + 10} width={w - 20} height={h - 20} rx="1.5" fill="none" stroke="#000" strokeOpacity="0.38" strokeWidth="1.6" />
      <path d={`M${x + 11} ${y + h - 11}V${y + 11}H${x + w - 11}`} fill="none" stroke="#fff" strokeOpacity="0.28" strokeWidth="1.2" />
      <rect x={x} y={y} width={w} height={h} rx="2" fill="none" stroke="#000" strokeOpacity="0.5" strokeWidth="1.2" />
    </g>
  );
}

/** The upper right cabinet in matt white, and the base run in oak with its plinth. The oven sits in the base run's middle. */
export function Cabinets() {
  return (
    <g>
      {/* Upper right: two white doors, crown on top */}
      <rect x="614" y="50" width="262" height="6" fill="url(#k-white)" />
      <Door x={614} y={56} w={131} h={196} fill="k-white" grain={false} />
      <Door x={745} y={56} w={131} h={196} fill="k-white" grain={false} />
      <rect x="614" y="56" width="262" height="196" rx="2" fill="url(#k-ao)" opacity="0.5" />
      <Handle x={730} y={190} h={46} />
      <Handle x={758} y={190} h={46} />

      {/* Base run */}
      <rect x="24" y="430" width="852" height="172" fill={C.oakDark} />
      <Door x={24} y={430} w={146} h={172} fill="k-oak" grain />
      <Door x={170} y={430} w={162} h={172} fill="k-oak" grain />
      <Door x={568} y={430} w={162} h={172} fill="k-oak" grain />
      <Door x={730} y={430} w={146} h={172} fill="k-oak" grain />
      <rect x="24" y="430" width="852" height="172" fill="url(#k-ao)" />
      <rect x="24" y="430" width="852" height="14" fill="url(#k-shade)" opacity="0.8" />
      <Handle x={146} y={452} h={40} />
      <Handle x={188} y={452} h={40} />
      <Handle x={708} y={452} h={40} />
      <Handle x={748} y={452} h={40} />
      <rect className="ds-kitchen__plinth" x="24" y="602" width="852" height="18" fill="#17110c" />
      <rect x="24" y="602" width="852" height="3" fill="#000" opacity="0.5" />
    </g>
  );
}
