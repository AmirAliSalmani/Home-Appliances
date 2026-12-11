import { C } from "./palette";

const Shadow = ({ cx, rx }: { cx: number; rx: number }) => <ellipse cx={cx} cy="388" rx={rx} ry="5" fill="url(#k-contact)" />;

function Pomegranate({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={C.pomegranate} />
      <circle cx={x} cy={y} r={r} fill={C.pomegranateDark} opacity="0.35" />
      <circle cx={x} cy={y} r={r} fill="url(#k-fruit)" />
      <path d={`M${x - 3} ${y - r + 1}l3 -4l3 4Z`} fill={C.pomegranateDark} />
    </g>
  );
}

/** The stone worktop and what stands on it: herbs, a dish rack, a bowl of pomegranates, utensils, a board and tea. */
export function Counter() {
  return (
    <g>
      {/* Worktop surface (seen slightly from above) and its front edge */}
      <rect x="0" y="376" width="900" height="32" fill="url(#k-top)" />
      <g fill="none" stroke={C.vein} strokeLinecap="round" opacity="0.32">
        <path d="M20 400C80 388 140 398 210 384S330 396 400 386" strokeWidth="1.1" />
        <path d="M430 402C500 392 560 400 640 388S780 398 880 384" strokeWidth="0.9" />
        <path d="M120 394C160 390 190 400 240 394" strokeWidth="0.7" />
        <path d="M660 404C700 396 760 404 820 396" strokeWidth="0.7" />
      </g>
      <rect x="0" y="376" width="900" height="2.5" fill="#fff" opacity="0.6" />
      <rect x="0" y="408" width="900" height="22" fill="url(#k-stone-edge)" />
      <rect className="ds-kitchen__stone-edge" x="0" y="408" width="900" height="1.6" fill="#fff" opacity="0.8" />
      <rect x="0" y="430" width="900" height="26" fill="url(#k-shade)" />
      <ellipse className="ds-kitchen__pool" cx="450" cy="392" rx="190" ry="14" fill="url(#k-pool)" />

      {/* Left: basil in a clay pot, dish rack with plates and a cup */}
      <g>
        <Shadow cx={64} rx={26} />
        <rect x="50" y="356" width="28" height="30" rx="2" fill={C.terracotta} />
        <rect x="47" y="352" width="34" height="8" rx="2" fill="#c9714a" />
        <path d="M64 352C54 336 48 324 56 312M64 352C62 334 64 320 72 306M64 352C74 340 84 334 88 324" fill="none" stroke={C.leafDark} strokeWidth="2.4" strokeLinecap="round" />
        {[[56, 312, -40], [72, 306, 20], [88, 324, 60], [52, 330, -70], [78, 332, 50], [64, 322, -10]].map(([x, y, r]) => (
          <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="7" ry="4" fill={C.leaf} transform={`rotate(${r} ${x} ${y})`} />
        ))}
        <Shadow cx={134} rx={44} />
        <rect x="94" y="382" width="80" height="4" rx="2" fill="#9aa2a6" />
        <path d="M98 382V362M170 382V362M98 366H170" fill="none" stroke="#b6bdc1" strokeWidth="1.6" />
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <rect x={104 + i * 8} y="340" width="3.4" height="42" rx="1.7" fill={C.plate} />
            <rect x={104 + i * 8} y="352" width="1.2" height="26" fill={C.plateBlue} opacity="0.7" />
          </g>
        ))}
        <rect x="150" y="362" width="14" height="20" rx="3" fill={C.plate} />
        <rect x="150" y="362" width="14" height="4" rx="2" fill={C.plateBlue} opacity="0.75" />
      </g>

      {/* Right: pomegranates, utensils, a board with salad, tea */}
      <g className="ds-kitchen__props">
        <Shadow cx={632} rx={34} />
        <path d="M600 364h60l-8 22h-44Z" fill={C.plate} />
        <path d="M601 368h58" stroke={C.plateBlue} strokeWidth="1.6" />
        <Pomegranate x={616} y={356} r={11} />
        <Pomegranate x={638} y={354} r={12} />
        <Pomegranate x={627} y={343} r={11} />
        <circle cx="650" cy="358" r="9" fill={C.orange} />
        <circle cx="650" cy="358" r="9" fill="url(#k-fruit)" />
        <path d="M600 364h60l-1.4 4h-57.2Z" fill="#000" opacity="0.12" />

        <Shadow cx={690} rx={20} />
        <rect className="ds-kitchen__crock" x="674" y="352" width="32" height="34" rx="6" fill={C.stoneShade} />
        <rect x="674" y="352" width="32" height="34" rx="6" fill="url(#k-sheen)" />
        <path d="M682 354L676 322M690 354V318M698 354L704 324" fill="none" stroke={C.oak} strokeWidth="3.4" strokeLinecap="round" />
        <ellipse cx="676" cy="321" rx="4" ry="6" fill={C.oakLight} transform="rotate(-10 676 321)" />
        <circle cx="704" cy="324" r="5" fill="none" stroke="#c4cacd" strokeWidth="2" />

        <Shadow cx={758} rx={36} />
        <g transform="rotate(-4 758 366)">
          <rect x="722" y="372" width="72" height="12" rx="3" fill={C.oakLight} />
          <rect x="722" y="372" width="72" height="12" rx="3" fill="url(#k-grain)" opacity="0.8" />
          <rect x="722" y="383" width="72" height="3" rx="1.5" fill="#000" opacity="0.28" />
          {[0, 1, 2, 3].map((i) => (
            <ellipse key={i} cx={736 + i * 8} cy={372} rx="5.5" ry="2.6" fill={C.tomato} />
          ))}
          {[0, 1, 2].map((i) => (
            <ellipse key={i} cx={770 + i * 7} cy={372} rx="4.6" ry="2.4" fill={C.cucumber} />
          ))}
          <path d="M786 380L816 376" stroke="#c9cfd2" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M786 380L800 379" stroke="#2c2f31" strokeWidth="3.4" strokeLinecap="round" />
        </g>

        {/* Tea tray: teapot and two glasses */}
        <Shadow cx={846} rx={34} />
        <ellipse cx="846" cy="384" rx="34" ry="4.5" fill={C.brassDark} />
        <ellipse cx="846" cy="382" rx="34" ry="4.5" fill="url(#k-brass)" />
        <ellipse cx="838" cy="368" rx="17" ry="12" fill={C.plate} />
        <path d="M821 366C812 362 810 352 802 350" fill="none" stroke={C.plate} strokeWidth="4.6" strokeLinecap="round" />
        <path d="M855 361C866 358 868 372 855 376" fill="none" stroke={C.plate} strokeWidth="3.6" strokeLinecap="round" />
        <rect x="830" y="351" width="16" height="5" rx="2.5" fill={C.plate} />
        <circle cx="838" cy="348" r="2.8" fill={C.plateBlue} />
        <path d="M822 366Q838 373 854 366" fill="none" stroke={C.plateBlue} strokeWidth="1.8" />
        <ellipse cx="832" cy="363" rx="7" ry="3" fill="#fff" opacity="0.45" />
        {[862, 878].map((x) => (
          <g key={x}>
            <path d={`M${x - 7} 358h14l-2.4 22h-9.2Z`} fill="url(#k-glassware)" stroke="#fff" strokeOpacity="0.5" strokeWidth="0.8" />
            <path d={`M${x - 5.6} 366h11.2l-1 14h-9.2Z`} fill={C.glassTea} opacity="0.75" />
            <path d={`M${x - 5.6} 366h11.2`} stroke={C.teaDark} strokeWidth="0.8" opacity="0.5" />
          </g>
        ))}
      </g>
    </g>
  );
}
