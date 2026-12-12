"use client";

import { useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { formatNumber } from "@/lib/persian";

// Loaded the first time the filters are opened, so the sheet costs nothing until it is wanted.
const FilterSheetDialog = dynamic(() => import("./FilterSheetDialog"));

type Props = {
  /** How many filters are on, shown on the button. */
  active: number;
  /** How many products the current filters give, shown on the close button. */
  count: number;
  children: ReactNode;
};

/** On phones the filters open in a sheet that rises from the bottom; on wide screens the rail is used instead. */
export function FilterSheet({ active, count, children }: Props) {
  const [open, setOpen] = useState(false);
  const [wanted, setWanted] = useState(false);
  return (
    <>
      <button type="button" className="ds-listing__filter-button" onClick={() => {
          setWanted(true);
          setOpen(true);
        }}
        onPointerEnter={() => setWanted(true)}
        onFocus={() => setWanted(true)} aria-haspopup="dialog">
        <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" focusable="false">
          <path d="M3 5.5h8M15 5.5h2M3 14.5h2M9 14.5h8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="13" cy="5.5" r="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="7" cy="14.5" r="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
        </svg>
        <span>فیلترها</span>
        {active > 0 && <span className="ds-listing__filter-count">{formatNumber(active)}</span>}
      </button>
      {wanted && (
        <FilterSheetDialog open={open} onClose={() => setOpen(false)} count={count}>
          {children}
        </FilterSheetDialog>
      )}
    </>
  );
}
