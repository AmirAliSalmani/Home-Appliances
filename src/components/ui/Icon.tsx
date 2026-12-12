import { iconPaths, type IconName } from "./icon-paths.generated";
import "./Icon.css";

type IconProps = {
  name: IconName;
  /** The "on" state: the live part of the icon lights up in turquoise. */
  on?: boolean;
  size?: number;
  /** Accessible name. Leave out when the icon sits next to a visible label (it is then hidden from screen readers). */
  label?: string;
  className?: string;
};

/**
 * Appliance icon on a 24 px grid, 2 px stroke. The base shape uses `currentColor`;
 * the live shape is drawn in the "on" colour for the surface (see Icon.css).
 */
export function Icon({ name, on = false, size = 24, label, className = "" }: IconProps) {
  const icon = iconPaths[name];
  return (
    <svg
      className={`ds-icon ${className}`.trim()}
      data-on={on}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <path className="ds-icon__base" stroke="currentColor" d={icon.base} />
      <path className="ds-icon__live" d={icon.live} />
    </svg>
  );
}
