import { useId, type ReactElement, cloneElement } from "react";
import "./Tooltip.css";

/**
 * A short hint for a control that already has a visible name (never the only place information lives).
 * Opens on hover and on keyboard focus, dismisses with Escape (handled in CSS through :focus-within blur) and is
 * linked with aria-describedby. Touch users get the same text from the control's own label.
 */
export function Tooltip({ text, children }: { text: string; children: ReactElement<{ "aria-describedby"?: string }> }) {
  const id = useId();
  return (
    <span className="ds-tooltip">
      {cloneElement(children, { "aria-describedby": id })}
      <span role="tooltip" id={id} className="ds-tooltip__bubble">
        {text}
      </span>
    </span>
  );
}
