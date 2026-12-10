"use client";

import Link from "next/link";
import { formatNumber } from "@/lib/persian";
import { useShop } from "@/components/features/shop/ShopProvider";

/** Floating bar that appears on listing pages once at least one product is selected. */
export function CompareBar() {
  const { compare, clearCompare, ready } = useShop();
  if (!ready || compare.length === 0) return null;
  const enough = compare.length >= 2;
  return (
    <div className="cmpbar" role="region" aria-label="مقایسه محصولات">
      <p>{formatNumber(compare.length)} محصول برای مقایسه انتخاب شده{enough ? "" : "؛ یک محصول دیگر هم انتخاب کنید"}</p>
      <div className="cmpbar__actions">
        {enough ? (
          <Link href={`/compare?items=${compare.map(encodeURIComponent).join(",")}`} className="btn btn--primary">
            مقایسه
          </Link>
        ) : null}
        <button type="button" className="btn btn--ghost" onClick={clearCompare}>
          پاک کردن
        </button>
      </div>
    </div>
  );
}
