"use client";

import { ButtonLink, Button } from "@/components/ui/Button";
import { formatNumber } from "@/lib/persian";
import { useShop } from "@/components/features/shop/ShopProvider";
import "./shop.css";

/** Bar fixed to the bottom of the screen once a product is ticked for comparison. */
export function CompareBar() {
  const { compare, clearCompare, ready } = useShop();
  if (!ready || compare.length === 0) return null;
  const enough = compare.length >= 2;
  return (
    <div className="ds ds-dark ds-cmpbar" role="region" aria-label="مقایسه محصولات">
      <div className="ds-wrap ds-cmpbar__inner">
        <p className="ds-cmpbar__text">
          {formatNumber(compare.length)} محصول برای مقایسه
          {enough ? "" : "؛ یک محصول دیگر هم انتخاب کنید"}
        </p>
        <div className="ds-cmpbar__actions">
          {enough ? (
            <ButtonLink href={`/compare?items=${compare.map(encodeURIComponent).join(",")}`} size="s" prefetch={false}>
              مقایسه
            </ButtonLink>
          ) : null}
          <Button variant="text" size="s" onClick={clearCompare}>
            پاک کردن
          </Button>
        </div>
      </div>
    </div>
  );
}

