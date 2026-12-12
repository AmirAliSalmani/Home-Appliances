import type { ReactNode } from "react";
import { Icon } from "./Icon";
import type { IconName } from "./icon-paths.generated";
import "./EmptyState.css";

type Props = {
  /** One line that says what is missing. */
  title: string;
  /** One line that says what to do next. */
  children?: ReactNode;
  icon?: IconName;
  /** The next step: usually a Button or ButtonLink. */
  action?: ReactNode;
  /** Heading level, so the page's outline stays in order: h2 when it follows the page title directly. */
  level?: 2 | 3;
};

/** An empty screen is an invitation to act, so it always names the next step. */
export function EmptyState({ title, children, icon = "search", action, level = 3 }: Props) {
  const Heading = level === 2 ? "h2" : "h3";
  return (
    <div className="ds-empty">
      <Icon name={icon} size={48} className="ds-empty__icon" />
      <Heading className="ds-empty__title">{title}</Heading>
      {children && <p className="ds-empty__text">{children}</p>}
      {action && <div className="ds-empty__action">{action}</div>}
    </div>
  );
}

/** A failure that says what happened and how to fix it. Never apologises, never vague. */
export function ErrorState({ title, children, action }: Omit<Props, "icon">) {
  return (
    <div className="ds-empty ds-empty--error" role="alert">
      <svg className="ds-empty__icon" viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" focusable="false">
        <circle cx="24" cy="24" r="21" fill="none" stroke="currentColor" strokeWidth="2.4" />
        <path d="M24 13v14M24 33.5v.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <h3 className="ds-empty__title">{title}</h3>
      {children && <p className="ds-empty__text">{children}</p>}
      {action && <div className="ds-empty__action">{action}</div>}
    </div>
  );
}
