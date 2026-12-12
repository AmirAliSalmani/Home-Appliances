"use client";

import { useState } from "react";
import { formatNumber } from "@/lib/persian";
import { MAX_COMPARE, useShop } from "@/components/features/shop/ShopProvider";
import "./shop.css";

/** "Compare" tick on a product card. Up to three products; the fourth is refused with a message. */
export function CompareToggle({ sku, name }: { sku: string; name: string }) {
  const { inCompare, toggleCompare, ready } = useShop();
  const [full, setFull] = useState(false);
  const on = ready && inCompare(sku);
  return (
    <div className="ds-cmp">
      <label className="ds-cmp__label" data-on={on || undefined}>
        <input type="checkbox" className="ds-cmp__input" checked={on} onChange={() => setFull(toggleCompare(sku) === "full")} />
        <span className="ds-cmp__box" aria-hidden="true" />
        <span>مقایسه</span>
        <span className="ds-visually-hidden"> {name}</span>
      </label>
      {full && (
        <span className="ds-cmp__full" role="status">
          حداکثر {formatNumber(MAX_COMPARE)} محصول را می‌توان مقایسه کرد.
        </span>
      )}
    </div>
  );
}
