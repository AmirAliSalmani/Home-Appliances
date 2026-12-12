import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import "./Chip.css";

type ChipProps = {
  /** Selected or active. Shown with the "on" colour, a check shape and `aria-pressed` / `aria-current`. */
  selected?: boolean;
  /** How many results this option has (shown after the label, in Persian digits). */
  count?: number;
  children: ReactNode;
};

const fa = new Intl.NumberFormat("fa-IR");

function Inner({ selected, count, children }: ChipProps) {
  return (
    <>
      {selected && <span className="ds-chip__mark" aria-hidden="true" />}
      <span>{children}</span>
      {count !== undefined && <span className="ds-chip__count ds-num">{fa.format(count)}</span>}
    </>
  );
}

/** A toggle button for a filter option or a variant (size, finish). */
export function Chip({ selected = false, count, children, className = "", ...rest }: ChipProps & Omit<ComponentPropsWithoutRef<"button">, "children">) {
  return (
    <button {...rest} type="button" className={`ds-chip ${className}`.trim()} aria-pressed={selected} data-selected={selected}>
      <Inner selected={selected} count={count}>{children}</Inner>
    </button>
  );
}

/** The same chip as a link, for filters that are plain URLs (they work without JavaScript). */
export function ChipLink({ selected = false, count, children, className = "", ...rest }: ChipProps & Omit<ComponentPropsWithoutRef<typeof Link>, "children">) {
  return (
    <Link {...rest} className={`ds-chip ${className}`.trim()} aria-current={selected ? "true" : undefined} data-selected={selected}>
      <Inner selected={selected} count={count}>{children}</Inner>
    </Link>
  );
}

/** An applied filter with a remove button ("حذف فیلتر"). */
export function RemovableChip({ children, onRemove }: { children: ReactNode; onRemove?: () => void }) {
  return (
    <span className="ds-chip ds-chip--removable" data-selected="true">
      <span>{children}</span>
      <button type="button" className="ds-chip__remove" onClick={onRemove} aria-label="حذف فیلتر">
        <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true" focusable="false">
          <path d="M2 2l8 8M10 2l-8 8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </button>
    </span>
  );
}

/** An applied filter that is a link: following it removes the filter. Works without JavaScript. */
export function RemovableChipLink({ children, className = "", ...rest }: Omit<ComponentPropsWithoutRef<typeof Link>, "children"> & { children: ReactNode }) {
  return (
    <Link {...rest} className={`ds-chip ds-chip--removable ds-chip--link ${className}`.trim()} data-selected="true">
      <span>{children}</span>
      <span className="ds-chip__x" aria-hidden="true">
        <svg viewBox="0 0 12 12" width="12" height="12" focusable="false">
          <path d="M2 2l8 8M10 2l-8 8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </span>
      <span className="ds-visually-hidden">، حذف فیلتر</span>
    </Link>
  );
}
