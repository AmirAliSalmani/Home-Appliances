import "./KnobMark.css";

type KnobMarkProps = { on?: boolean; size?: number; className?: string; label?: string };

/** Angle helper: 0 degrees is straight up, clockwise positive. */
function point(angle: number, radius: number): [number, number] {
  const a = (angle * Math.PI) / 180;
  return [24 + radius * Math.sin(a), 24 - radius * Math.cos(a)];
}

const [startX, startY] = point(-135, 17);
const [endX, endY] = point(45, 17);
const ARC = `M${startX.toFixed(2)} ${startY.toFixed(2)}A17 17 0 0 1 ${endX.toFixed(2)} ${endY.toFixed(2)}`;
const TICKS = Array.from({ length: 10 }, (_, i) => point(-135 + i * 30, 17));

/**
 * The brand mark: a cooker knob. Off sits at the lower left, on at the upper right.
 * The turn is a CSS transition on `transform` and the arc draws with its stroke offset,
 * so nothing here needs JavaScript. Colours come from the design tokens.
 */
export function KnobMark({ on = true, size = 48, className = "", label }: KnobMarkProps) {
  return (
    <svg
      className={`ds-knob ${className}`.trim()}
      data-on={on}
      viewBox="0 0 48 48"
      width={size}
      height={size}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <circle className="ds-knob__disc" cx="24" cy="24" r="22" />
      {size >= 28 &&
        TICKS.map(([x, y], i) => <circle key={i} className="ds-knob__tick" cx={x} cy={y} r="1" />)}
      <path className="ds-knob__arc" d={ARC} pathLength={1} fill="none" strokeLinecap="round" />
      <line className="ds-knob__notch" x1="24" y1="24" x2="24" y2="10" strokeLinecap="round" />
    </svg>
  );
}
