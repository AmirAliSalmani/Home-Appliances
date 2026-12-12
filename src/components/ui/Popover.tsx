"use client";

import { useId, type ReactNode } from "react";
import "./Popover.css";

/**
 * A panel that opens from a button, built on the native popover API: light dismiss (click outside, Escape),
 * top-layer stacking and focus return come from the browser. The button points at it with aria-expanded kept in sync by the browser.
 */
export function Popover({ label, children, icon }: { label: string; children: ReactNode; icon?: ReactNode }) {
  const id = useId();
  return (
    <span className="ds-popover">
      <button type="button" className="ds-popover__trigger" popoverTarget={id} aria-haspopup="dialog">
        {icon}
        {label}
      </button>
      <div id={id} popover="auto" className="ds-popover__panel" role="dialog" aria-label={label}>
        {children}
      </div>
    </span>
  );
}
