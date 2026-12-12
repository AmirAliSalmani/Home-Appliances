import { ProductCard } from "@/components/blocks/ProductCard";
import { ProductVisual } from "@/components/scenes/ProductVisual";
import { AddToListButton } from "@/components/features/shop/AddToListButton";
import { CompareToggle } from "@/components/features/shop/CompareToggle";
import type { Product } from "@/lib/catalog";
import { formatNumber } from "@/lib/persian";

/** A product card wired to the shop: picture, key facts, and the save and compare buttons. */
export function ShopProductCard({ product: p }: { product: Product }) {
  const d = p.dimensions;
  return (
    <ProductCard
      product={{
        href: `/product/${p.slug}`,
        name: p.name,
        brand: p.brand,
        facts: d && p.categorySlug !== "mdf" ? `${formatNumber(d.widthCm)} × ${formatNumber(d.depthCm)} × ${formatNumber(d.heightCm)} سانتی‌متر` : undefined,
        price: p.priceToman,
        stock: p.availability,
      }}
      visual={<ProductVisual product={p} />}
      actions={
        <>
          <AddToListButton sku={p.sku} slug={p.slug} name={p.name} variant="ghost" compact showLink={false} />
          <CompareToggle sku={p.sku} name={p.name} />
        </>
      }
    />
  );
}
