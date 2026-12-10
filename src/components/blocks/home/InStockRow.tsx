import Link from "next/link";
import { AddToListButton } from "@/components/features/shop/AddToListButton";
import { CompareToggle } from "@/components/features/shop/CompareToggle";
import { ProductCard } from "@/components/blocks/ProductCard";
import { Carousel } from "@/components/blocks/Carousel";
import { ProductVisual } from "@/components/scenes/ProductVisual";
import { queryProducts } from "@/lib/catalog";
import { formatNumber } from "@/lib/persian";
import "./InStockRow.css";

/** Products that can be bought today, in a row that scrolls sideways. */
export function InStockRow() {
  const products = queryProducts({ availability: "in-stock" }).slice(0, 8);
  return (
    <section className="ds-section" aria-labelledby="home-stock">
      <div className="ds-wrap">
        <div className="ds-stockhead">
          <h2 id="home-stock" className="ds-section__title">
            موجود در انبار
          </h2>
          <Link href="/products" className="ds-stockhead__all">
            همه‌ی محصولات
          </Link>
        </div>
        <Carousel label="محصولات موجود">
          {products.map((p) => {
            const d = p.dimensions;
            return (
              <ProductCard
                key={p.slug}
                product={{
                  href: `/product/${p.slug}`,
                  name: p.name,
                  brand: p.brand,
                  facts: d ? `${formatNumber(d.widthCm)} × ${formatNumber(d.depthCm)} × ${formatNumber(d.heightCm)} سانتی‌متر` : undefined,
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
          })}
        </Carousel>
      </div>
    </section>
  );
}
