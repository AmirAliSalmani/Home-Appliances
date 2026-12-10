import Link from "next/link";
import type { Product } from "@/lib/catalog";
import { formatNumber } from "@/lib/persian";
import { AvailabilityBadge } from "@/components/legacy/ui/Availability";
import { Price } from "@/components/legacy/ui/Price";
import { ProductVisual } from "@/components/scenes/ProductVisual";
import { AddToListButton } from "@/components/features/shop/AddToListButton";
import { CompareToggle } from "@/components/features/shop/CompareToggle";

export function ProductCard({ product }: { product: Product }) {
  const d = product.dimensions;
  return (
    <article className="card">
      <Link href={`/product/${product.slug}`} className="card__link">
        <ProductVisual product={product} />
        <div className="card__body">
          <p className="card__brand">{product.brand}</p>
          <h3 className="card__title">{product.name}</h3>
          {d && (
            <p className="card__dims" dir="rtl">
              {formatNumber(d.widthCm)} × {formatNumber(d.depthCm)} × {formatNumber(d.heightCm)} سانتی‌متر
            </p>
          )}
          <div className="card__foot">
            <Price amount={product.priceToman} />
            <AvailabilityBadge value={product.availability} />
          </div>
        </div>
      </Link>
      <div className="card__actions">
        <AddToListButton sku={product.sku} slug={product.slug} name={product.name} variant="ghost" compact />
        <CompareToggle sku={product.sku} name={product.name} />
      </div>
    </article>
  );
}
