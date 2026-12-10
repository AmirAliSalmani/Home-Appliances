"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { useShop } from "@/components/features/shop/ShopProvider";

export function AddToListButton({ sku, slug, name, variant = "primary", compact = false, showLink = true }: { sku: string; slug: string; name: string; variant?: "primary" | "ghost"; compact?: boolean; showLink?: boolean }) {
  const { add, has, ready } = useShop();
  const uid = useId();
  const [pulse, setPulse] = useState(false);
  const inList = ready && has(sku);

  return (
    <span className="addlist">
      <button
        type="button"
        className={`btn btn--${variant}${compact ? " btn--sm" : ""}${inList ? " is-added" : ""}${pulse ? " is-pulse" : ""}`}
        onClick={() => {
          add({ sku, slug, name });
          setPulse(true);
          window.setTimeout(() => setPulse(false), 600);
        }}
        aria-describedby={`${uid}-status`}
      >
        {inList ? (
          <>
            <svg className="check" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 10.5l4 4 8-9" pathLength={1} />
            </svg>
            {compact ? "در فهرست" : "اضافه شد، یکی دیگر؟"}
          </>
        ) : (
          compact ? "+ فهرست" : "افزودن به فهرست درخواست"
        )}
      </button>
      <span id={`${uid}-status`} className="sr-only" role="status">
        {inList ? "به فهرست درخواست اضافه شد." : ""}
      </span>
      {inList && showLink && !compact && (
        <Link href="/list" className="addlist__link">
          مشاهده فهرست و ارسال درخواست
        </Link>
      )}
    </span>
  );
}
