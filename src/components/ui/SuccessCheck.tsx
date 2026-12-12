import "./SuccessCheck.css";

/** A check mark that draws itself once. With reduced motion it simply appears. */
export function SuccessCheck({ size = 56 }: { size?: number }) {
  return (
    <svg className="ds-success" viewBox="0 0 56 56" width={size} height={size} aria-hidden="true" focusable="false">
      <circle className="ds-success__ring" cx="28" cy="28" r="25" pathLength="1" />
      <path className="ds-success__tick" d="m17 29 8 8 14-16" pathLength="1" />
    </svg>
  );
}
