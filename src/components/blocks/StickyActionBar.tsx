import type { ReactNode } from "react";
import "./StickyActionBar.css";

/**
 * The main action of a long page (call, ask about this product), pinned to the bottom edge on phones.
 * It leaves room for the home indicator and hides on larger screens where the action is already in view.
 */
export function StickyActionBar({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="ds-actionbar" role="region" aria-label={label}>
      <div className="ds-wrap ds-actionbar__row">{children}</div>
    </div>
  );
}
