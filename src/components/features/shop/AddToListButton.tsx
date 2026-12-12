"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { Button } from "@/components/ui/Button";
import { useShop } from "@/components/features/shop/ShopProvider";
import "./shop.css";

/** Adds a product to the request list. After adding, it says so and (on the full-size version) offers the way to send the list. */
export function AddToListButton({ sku, slug, name, variant = "primary", compact = false, showLink = true }: { sku: string; slug: string; name: string; variant?: "primary" | "ghost"; compact?: boolean; showLink?: boolean }) {
  const { add, has, ready } = useShop();
  const uid = useId();
  const inList = ready && has(sku);
  const [pulse, setPulse] = useState(false);

  return (
    <span className="ds-addlist">
      <Button
        variant={variant === "ghost" ? "secondary" : "primary"}
        size={compact ? "s" : "m"}
        icon={inList ? undefined : "list"}
        className={pulse ? "ds-addlist__pulse" : undefined}
        aria-describedby={`${uid}-status`}
        onClick={() => {
          add({ sku, slug, name });
          setPulse(true);
          window.setTimeout(() => setPulse(false), 600);
        }}
      >
        {inList ? (
          <>
            <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
              <path d="m4 10.5 4 4 8-9" />
            </svg>
            {compact ? " در فهرست" : " اضافه شد، یکی دیگر؟"}
          </>
        ) : compact ? (
          "افزودن"
        ) : (
          "افزودن به فهرست درخواست"
        )}
      </Button>
      <span id={`${uid}-status`} className="ds-visually-hidden" role="status">
        {inList ? "به فهرست درخواست اضافه شد." : ""}
      </span>
      {inList && showLink && !compact && (
        <Link href="/list" className="ds-addlist__link" prefetch={false}>
          مشاهده فهرست و ارسال درخواست
        </Link>
      )}
    </span>
  );
}
