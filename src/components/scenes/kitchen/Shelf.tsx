import { C } from "./palette";

const Plate = ({ x, y, w = 72 }: { x: number; y: number; w?: number }) => (
  <g>
    <rect x={x} y={y} width={w} height="5" rx="2.5" fill={C.plate} />
    <rect x={x + 3} y={y + 1.2} width={w - 6} height="1.2" rx="0.6" fill={C.plateBlue} opacity="0.8" />
    <rect x={x} y={y + 3.6} width={w} height="1.4" rx="0.7" fill="#000" opacity="0.14" />
  </g>
);

const TeaGlass = ({ x, y }: { x: number; y: number }) => (
  <g>
    <path d={`M${x} ${y}h15l-2.6 26h-9.8Z`} fill="url(#k-glassware)" stroke="#fff" strokeOpacity="0.45" strokeWidth="0.8" />
    <path d={`M${x + 1.4} ${y + 10}h12.2l-1.1 16h-10Z`} fill={C.glassTea} opacity="0.28" />
    <rect x={x - 1.5} y={y + 26} width="18" height="2.4" rx="1.2" fill="#fff" opacity="0.4" />
  </g>
);

const Jar = ({ x, y, color, h = 30 }: { x: number; y: number; color: string; h?: number }) => (
  <g>
    <rect x={x} y={y} width="22" height={h} rx="3" fill="url(#k-glassware)" stroke="#fff" strokeOpacity="0.4" strokeWidth="0.8" />
    <rect x={x + 2} y={y + h * 0.35} width="18" height={h * 0.62} rx="2" fill={color} opacity="0.85" />
    <rect x={x - 1} y={y - 5} width="24" height="6" rx="2" fill="url(#k-brass)" />
  </g>
);

/** Open shelves in place of the left upper cabinet: a lived-in corner with plates, tea glasses, jars and a teapot. */
export function Shelf() {
  return (
    <g>
      {/* Carcass, back wall and boards */}
      <rect x="24" y="50" width="262" height="6" fill="url(#k-oak)" />
      <rect x="24" y="56" width="262" height="196" fill="url(#k-oak)" />
      <rect x="24" y="56" width="262" height="196" fill="url(#k-grain)" />
      <rect x="32" y="62" width="246" height="184" fill="url(#k-walnut)" />
      <rect x="32" y="62" width="246" height="14" fill="url(#k-shade)" opacity="0.9" />
      <rect x="32" y="62" width="9" height="184" fill="#000" opacity="0.28" />
      <rect x="24" y="148" width="262" height="7" fill="url(#k-oak)" />
      <rect x="24" y="148" width="262" height="7" fill="url(#k-grain)" />
      <rect x="24" y="155" width="262" height="6" fill="url(#k-shade)" opacity="0.55" />
      <rect x="24" y="244" width="262" height="8" fill="url(#k-oak)" />
      <rect x="24" y="56" width="262" height="196" rx="2" fill="none" stroke="#000" strokeOpacity="0.35" strokeWidth="1.5" />

      {/* Top shelf */}
      <g>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <Plate key={i} x={44} y={142 - 5 * (i + 1)} w={74 - i * 1.5} />
        ))}
        {[0, 1, 2, 3].map((i) => (
          <TeaGlass key={i} x={140 + i * 19} y={120} />
        ))}
        <Jar x={226} y={112} color={C.cream} h={36} />
        <g>
          <rect x="255" y="126" width="22" height="22" rx="2" fill={C.terracotta} />
          <rect x="253" y="122" width="26" height="7" rx="2" fill="#c9714a" />
          <path d="M266 122C258 108 254 100 258 92M266 122C268 106 272 98 280 96M266 122C262 112 262 104 266 98" fill="none" stroke={C.leaf} strokeWidth="2.2" strokeLinecap="round" />
          <ellipse cx="258" cy="92" rx="5" ry="3" fill={C.leaf} transform="rotate(-50 258 92)" />
          <ellipse cx="280" cy="96" rx="5" ry="3" fill={C.leafDark} transform="rotate(30 280 96)" />
          <ellipse cx="266" cy="98" rx="4.5" ry="2.6" fill={C.leaf} transform="rotate(-80 266 98)" />
        </g>
      </g>

      {/* Bottom shelf: bowls, spice jars, a teapot */}
      <g>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <path d={`M${44 + i * 2} ${238 - i * 8}h${50 - i * 4}l-6 8h-${38 - i * 4}Z`} fill={C.plate} />
            <rect x={44 + i * 2} y={238 - i * 8} width={50 - i * 4} height="2.4" rx="1.2" fill={C.plateBlue} opacity="0.8" />
          </g>
        ))}
        <Jar x={110} y={218} color={C.jarRed} />
        <Jar x={136} y={218} color={C.jarGold} />
        <Jar x={162} y={218} color={C.jarGreen} />
        <Jar x={188} y={218} color={C.jarBrown} />
        {/* Teapot (qoori) with blue floral band */}
        <g>
          <ellipse cx="248" cy="232" rx="25" ry="15" fill={C.plate} />
          <path d="M223 230C214 226 212 214 202 212" fill="none" stroke={C.plate} strokeWidth="5" strokeLinecap="round" />
          <path d="M272 224C284 220 286 236 272 240" fill="none" stroke={C.plate} strokeWidth="4" strokeLinecap="round" />
          <rect x="238" y="212" width="20" height="6" rx="3" fill={C.plate} />
          <circle cx="248" cy="209" r="3.2" fill={C.plateBlue} />
          <path d="M226 230Q248 238 270 230" fill="none" stroke={C.plateBlue} strokeWidth="2" />
          <path d="M236 224q4-5 8 0t8 0" fill="none" stroke={C.plateBlue} strokeWidth="1.4" />
          <ellipse cx="240" cy="226" rx="9" ry="3.5" fill="#fff" opacity="0.4" />
        </g>
      </g>
    </g>
  );
}
