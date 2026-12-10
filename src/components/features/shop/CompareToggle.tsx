"use client";

import { useState } from "react";
import { MAX_COMPARE, useShop } from "@/components/features/shop/ShopProvider";

export function CompareToggle({ sku, name }: { sku: string; name: string }) {
  const { inCompare, toggleCompare, ready } = useShop();
  const [full, setFull] = useState(false);
  const on = ready && inCompare(sku);
  return (
    <div className="cmp">
      <button
        type="button"
        className={`cmp__btn${on ? " is-on" : ""}`}
        aria-pressed={on}
        onClick={() => setFull(toggleCompare(sku) === "full")}
      >
        <span className="cmp__box" aria-hidden="true" />
        مقایسه
        <span className="sr-only"> {name}</span>
      </button>
      {full && (
        <span className="cmp__full" role="status">
          حداکثر {MAX_COMPARE} محصول را می‌توان مقایسه کرد.
        </span>
      )}
    </div>
  );
}
