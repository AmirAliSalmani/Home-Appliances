import type { ReactNode } from "react";
import "./Accordion.css";

export type AccordionItem = { id: string; title: string; content: ReactNode };

/**
 * Built on native <details>: keyboard, screen readers and "find in page" work with no JavaScript.
 * With `exclusive`, opening one closes the others (the `name` attribute groups them).
 */
export function Accordion({ items, exclusive = false, name }: { items: AccordionItem[]; exclusive?: boolean; name?: string }) {
  return (
    <div className="ds-accordion">
      {items.map((it) => (
        <details key={it.id} className="ds-accordion__item" name={exclusive ? (name ?? "ds-accordion") : undefined}>
          <summary className="ds-accordion__summary">
            <span>{it.title}</span>
            <svg className="ds-accordion__chevron" viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" focusable="false">
              <path d="m5 8 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </summary>
          <div className="ds-accordion__content">{it.content}</div>
        </details>
      ))}
    </div>
  );
}
