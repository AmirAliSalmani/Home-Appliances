import Link from "next/link";
import { ShopProductCard } from "@/components/features/shop/ShopProductCard";
import { Carousel } from "@/components/blocks/Carousel";
import { queryProducts } from "@/lib/catalog";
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
          {products.map((p) => (
            <ShopProductCard key={p.slug} product={p} />
          ))}
        </Carousel>
      </div>
    </section>
  );
}
