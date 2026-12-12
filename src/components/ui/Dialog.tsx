"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import "./Dialog.css";

type Props = {
  open: boolean;
  onClose: () => void;
  /** Shown as the heading and used as the accessible name. */
  title: string;
  children: ReactNode;
  /** `dialog` is centred; `drawer` slides in from the inline-end edge (the left in RTL). `sheet` rises from the bottom edge, for phones. */
  variant?: "dialog" | "drawer" | "sheet";
  /** Action row, usually a primary and a secondary Button. */
  footer?: ReactNode;
};

/**
 * Built on the native <dialog>: the browser traps focus, makes the page behind inert, closes on Escape
 * and returns focus to the control that opened it. We add the backdrop click and the motion.
 */
export function Dialog({ open, onClose, title, children, variant = "dialog", footer }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={`ds-dialog ds-dialog--${variant}`}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(e) => {
        // A click on the backdrop lands on the <dialog> itself, not on its content.
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="ds-dialog__panel">
        <header className="ds-dialog__head">
          <h2 id={titleId} className="ds-dialog__title">
            {title}
          </h2>
          <button type="button" className="ds-dialog__close" onClick={onClose} aria-label="بستن">
            <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" focusable="false">
              <path d="m5 5 10 10m0-10L5 15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </header>
        <div className="ds-dialog__body">{children}</div>
        {footer && <footer className="ds-dialog__foot">{footer}</footer>}
      </div>
    </dialog>
  );
}
