import { C } from "./palette";

export const BURNER_X = [372, 427, 482, 537] as const;
export const LIT_BURNER = 1;

/** Eight flames around the lit burner, back row first so the front ones overlap them. */
const FLAMES = Array.from({ length: 8 }, (_, i) => {
  const a = (i / 8) * Math.PI * 2;
  return { x: +(BURNER_X[LIT_BURNER] + 17 * Math.cos(a)).toFixed(1), y: +(390 + 4.5 * Math.sin(a)).toFixed(1), i };
}).sort((a, b) => a.y - b.y);

/** Built-in oven: stainless fascia with display, glass door with a loaf baking inside, handle with brackets. */
export function Oven() {
  return (
    <g>
      <rect x="326" y="432" width="248" height="168" rx="3" fill="#0b0f11" />
      <rect x="332" y="436" width="236" height="160" rx="4" fill="url(#k-steel-dark)" />
      <rect className="ds-kitchen__lamp-room" x="352" y="476" width="196" height="96" rx="4" />
      <path className="ds-kitchen__rack" d="M356 512H544M356 542H544" />
      {/* A tray with bread, visible through the glass when the lamp is on */}
      <g>
        <rect x="372" y="538" width="156" height="4" rx="2" fill="#6c7378" />
        <path d="M388 538c4-18 22-22 40-22s40 4 44 22Z" fill={C.bread} />
        <path d="M400 530c10-8 22-8 30-8M436 526c10-6 22-6 30 0" fill="none" stroke={C.breadDark} strokeWidth="2" strokeLinecap="round" />
        <path d="M488 538c2-10 12-14 24-14s14 6 14 14Z" fill={C.breadDark} />
      </g>
      <rect className="ds-kitchen__lamp" x="352" y="476" width="196" height="96" rx="4" fill="url(#k-lamp)" />
      <g className="ds-kitchen__door">
        <rect x="332" y="436" width="236" height="160" rx="4" fill="url(#k-steel)" />
        <rect x="332" y="436" width="236" height="160" rx="4" fill="url(#k-brush)" />
        <rect x="332" y="436" width="236" height="26" rx="4" fill="#161d20" />
        <rect x="332" y="460" width="236" height="1.6" fill="#fff" opacity="0.5" />
        {/* Control panel */}
        <rect className="ds-kitchen__display" x="486" y="443" width="20" height="8" rx="1.5" />
        <rect className="ds-kitchen__display" x="512" y="443" width="12" height="8" rx="1.5" />
        {[348, 366].map((x) => (
          <g key={x}>
            <circle cx={x} cy="449" r="6" fill="url(#k-steel)" stroke="#000" strokeOpacity="0.5" />
            <path d={`M${x} 444V449`} stroke="#10161a" strokeWidth="1.6" strokeLinecap="round" />
          </g>
        ))}
        {/* Window: frame, dark glass, double reflection */}
        <rect x="348" y="470" width="204" height="108" rx="5" fill="#0a0e10" />
        <rect className="ds-kitchen__glass" x="352" y="476" width="196" height="96" rx="4" fill="url(#k-glass)" />
        <rect className="ds-kitchen__lamp-glow" x="352" y="476" width="196" height="96" rx="4" fill="url(#k-lamp)" />
        <path className="ds-kitchen__glint" d="M366 566L420 480H446L392 566Z" />
        <polygon className="ds-kitchen__reflect" points="352,476 470,476 392,572 352,572" fill="url(#k-reflect)" />
        <path d="M352 482h196" stroke="#fff" strokeOpacity="0.1" strokeWidth="1" />
        {/* Handle */}
        <rect x="360" y="448" width="5" height="16" rx="1.5" fill="url(#k-brass-h)" />
        <rect x="535" y="448" width="5" height="16" rx="1.5" fill="url(#k-brass-h)" />
        <rect className="ds-kitchen__ovenhandle" x="356" y="452" width="188" height="9" rx="4.5" fill="url(#k-brass-h)" />
        <rect x="360" y="453.6" width="180" height="1.6" rx="0.8" fill="#fff" opacity="0.55" />
      </g>
    </g>
  );
}

/** Four-burner gas hob in black glass with brass burner caps and cast-iron grates; one flame ring, a pot on the left. */
export function Cooktop() {
  return (
    <g>
      <rect className="ds-kitchen__cooktop" x="340" y="378" width="220" height="24" rx="4" fill="#0c1012" stroke="#2b3236" strokeWidth="1.5" />
      <rect x="341" y="379" width="218" height="2" rx="1" fill="#fff" opacity="0.14" />
      {BURNER_X.map((x) => (
        <g key={x} className="ds-kitchen__burner">
          <ellipse cx={x} cy="390" rx="18" ry="5" fill="#15191b" stroke="#3a4248" strokeWidth="1.2" />
          <ellipse cx={x} cy="390" rx="10" ry="2.8" fill="url(#k-brass)" />
          <ellipse cx={x} cy="389.4" rx="4" ry="1.2" fill="#0c1012" />
        </g>
      ))}
      <rect className="ds-kitchen__reflect" x="340" y="378" width="220" height="24" rx="4" fill="url(#k-reflect)" />
      {BURNER_X.map((x) => (
        <path key={`g${x}`} className="ds-kitchen__grate" d={`M${x - 24} 388H${x + 24}M${x - 20} 383V392M${x + 20} 383V392M${x} 384V392`} />
      ))}

      {/* A stockpot on the left burner, steel with a glass-free lid */}
      <g>
        <ellipse cx="372" cy="388" rx="27" ry="4" fill="url(#k-contact)" />
        <rect x="350" y="352" width="44" height="34" rx="3" fill="url(#k-steel)" />
        <rect x="350" y="352" width="44" height="34" rx="3" fill="url(#k-brush)" />
        <rect x="347" y="349" width="50" height="6" rx="3" fill="url(#k-steel)" />
        <rect x="364" y="341" width="16" height="9" rx="4" fill="#1a1f22" />
        <rect x="341" y="360" width="9" height="4" rx="2" fill="#1a1f22" />
        <rect x="394" y="360" width="9" height="4" rx="2" fill="#1a1f22" />
        <rect x="350" y="352" width="10" height="34" rx="3" fill="#fff" opacity="0.18" />
      </g>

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

      {/* Knobs on the worktop's front edge */}
      {BURNER_X.map((x, i) => (
        <g key={x} className="ds-kitchen__knob" data-lit={i === LIT_BURNER ? "true" : undefined} style={{ transformOrigin: `${x}px 419px` }}>
          <circle cx={x} cy="420.5" r="8.5" fill="#000" opacity="0.3" />
          <circle className="ds-kitchen__knob-cap" cx={x} cy="419" r="7.5" />
          <circle cx={x} cy="419" r="4.6" fill="url(#k-steel)" opacity="0.8" />
          <path d={`M${x} 413.5V418`} />
        </g>
      ))}
    </g>
  );
}

/** Stainless sink set into the worktop, with a gooseneck tap, lever and aerator. Water and ripples are animated parts. */
export function Sink() {
  return (
    <g>
      <rect x="192" y="378" width="124" height="28" rx="8" fill="#000" opacity="0.25" />
      <rect className="ds-kitchen__basin" x="196" y="380" width="116" height="24" rx="7" />
      <rect className="ds-kitchen__basin-in" x="203" y="385" width="102" height="15" rx="5" fill="url(#k-basin)" />
      <rect x="203" y="385" width="102" height="3" rx="1.5" fill="#000" opacity="0.3" />
      <ellipse className="ds-kitchen__drain" cx="278" cy="395" rx="6" ry="1.8" />
      <rect x="196" y="380" width="116" height="1.8" rx="0.9" fill="#fff" opacity="0.55" />

      <path className="ds-kitchen__water" d="M252 344V392" pathLength="1" />
      <g className="ds-kitchen__ripples">
        <ellipse cx="252" cy="392" rx="9" ry="2.6" />
        <ellipse cx="252" cy="392" rx="9" ry="2.6" />
      </g>
      <path className="ds-kitchen__tap" d="M292 380V338Q292 322 272 322Q252 322 252 338V346" />
      <path className="ds-kitchen__tap-shine" d="M286 372V340" />
      <rect className="ds-kitchen__aerator" x="248" y="344" width="8" height="6" rx="1.5" />
      <path className="ds-kitchen__lever" d="M296 356L310 346" />
      <ellipse cx="292" cy="381" rx="10" ry="3" fill="#000" opacity="0.25" />
      <circle className="ds-kitchen__tap-base" cx="292" cy="380" r="7" />
    </g>
  );
}

/** Oven, hob and sink together, in drawing order. */
export function Appliances() {
  return (
    <g>
      <Oven />
      <Sink />
      <Cooktop />
    </g>
  );
}
