import type { ReactNode } from "react";
import "./Notice.css";

type Tone = "info" | "success" | "warning" | "error";

const GLYPH: Record<Tone, ReactNode> = {
  info: <path d="M8 7.2v4.3M8 4.6v.2" />,
  success: <path d="m4.8 8.3 2.2 2.2 4.2-4.6" />,
  warning: <path d="M8 4.4v4.2M8 11.2v.2" />,
  error: <path d="m5.6 5.6 4.8 4.8m0-4.8-4.8 4.8" />,
};

/**
 * An inline message that stays on the page. The icon shape differs per tone, so tone never relies on colour alone.
 * Errors use role="alert"; the others use role="status" so they are announced politely.
 */
export function Notice({ tone = "info", title, children }: { tone?: Tone; title?: string; children: ReactNode }) {
  return (
    <div className={`ds-notice ds-notice--${tone}`} role={tone === "error" ? "alert" : "status"}>
      <svg className="ds-notice__icon" viewBox="0 0 16 16" width="20" height="20" aria-hidden="true" focusable="false">
        <circle cx="8" cy="8" r="7" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          {GLYPH[tone]}
        </g>
      </svg>
      <div className="ds-notice__body">
        {title && <p className="ds-notice__title">{title}</p>}
        <div className="ds-notice__text">{children}</div>
      </div>
    </div>
  );
}
