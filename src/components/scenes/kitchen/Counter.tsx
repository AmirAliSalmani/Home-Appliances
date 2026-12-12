import { C } from "./palette";

/** The stone worktop. Nothing stands on it but what the shop sells (sink, tap, hob), which the appliance layers draw. */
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
    </g>
  );
}
