import { C } from "./palette";

/** Stainless chimney hood with brushed finish, a fan behind its grille, touch buttons and two lights. */
export function Hood() {
  return (
    <g>
      {/* Ceiling collar and chimney */}
      <rect x="404" y="30" width="92" height="14" rx="2" fill="url(#k-steel)" />
      <rect x="412" y="40" width="76" height="152" fill="url(#k-steel)" />
      <rect x="412" y="40" width="76" height="152" fill="url(#k-brush)" />
      <path className="ds-kitchen__edge" d="M412 40V192M488 40V192M450 44V190" />
      <rect x="412" y="40" width="76" height="30" fill="url(#k-shade)" opacity="0.5" />

      {/* Canopy */}
      <path d="M338 190H562L598 250H302Z" fill="url(#k-steel)" />
      <path d="M338 190H562L598 250H302Z" fill="url(#k-brush)" />
      <path d="M338 190H562L598 250H302Z" fill="url(#k-sheen)" />
      <path className="ds-kitchen__edge" d="M338 190L302 250M562 190L598 250M338 190H562" />
      <path className="ds-kitchen__slots" d="M326 244H574M332 238H568" />
      <rect className="ds-kitchen__hoodbar" x="302" y="250" width="296" height="6" fill="#2a3135" />
      <rect x="302" y="250" width="296" height="1.4" fill="#fff" opacity="0.35" />

      {/* Grille, fan, controls, lights */}
      <circle className="ds-kitchen__grille" cx="450" cy="222" r="17" />
      <g className="ds-kitchen__fan">
        {[0, 90].map((r) => (
          <ellipse key={r} cx="450" cy="222" rx="13" ry="3.4" transform={`rotate(${r} 450 222)`} />
        ))}
      </g>
      <g>
        {[392, 408, 492, 508].map((x) => (
          <circle key={x} cx={x} cy="226" r="3.2" fill="#10161a" stroke="#fff" strokeOpacity="0.3" strokeWidth="0.8" />
        ))}
        <rect x="528" y="204" width="26" height="8" rx="1.5" fill={C.brass} opacity="0.9" />
      </g>
      <circle className="ds-kitchen__hoodlight" cx="356" cy="254" r="3.2" />
      <circle className="ds-kitchen__hoodlight" cx="544" cy="254" r="3.2" />
      <polygon className="ds-kitchen__cone" points="330,256 570,256 612,376 288,376" fill="url(#k-cone)" />
    </g>
  );
}
