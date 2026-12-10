/**
 * Brand mark and lockup. Pure SVG + CSS (see "Logo" in globals.css), so it is crisp at any size,
 * costs no extra request, and animates without JavaScript.
 *
 * The mark is a two-door cabinet seen from the front, with a dimension line drawn under it:
 * the store sells things people measure before they buy, so "drawn to scale" is the idea.
 */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 52" className={`logo__mark ${className}`} aria-hidden="true" focusable="false">
      <rect className="logo__body" x="3" y="3" width="42" height="38" rx="8" />
      <rect className="logo__door logo__door--l" x="8" y="8" width="15" height="28" rx="3.5" />
      <rect className="logo__door logo__door--r" x="25" y="8" width="15" height="28" rx="3.5" />
      <line className="logo__handle" x1="19.5" y1="17" x2="19.5" y2="27" />
      <line className="logo__handle" x1="28.5" y1="17" x2="28.5" y2="27" />
      <path className="logo__dim" d="M3 47.5h42M3 44v7M45 44v7" pathLength={1} />
    </svg>
  );
}

export function Logo({ name, tone = "dark", sub }: { name: string; tone?: "dark" | "light"; sub?: string }) {
  return (
    <span className={`logo logo--${tone}`}>
      <LogoMark />
      <span className="logo__text">
        <span className="logo__word">{name}</span>
        {sub && <span className="logo__sub">{sub}</span>}
      </span>
    </span>
  );
}
