import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/legacy/ui/Breadcrumbs";
import { ProductVisual } from "@/components/scenes/ProductVisual";
import { getProductBySku, type Product } from "@/lib/catalog";
import { buildCompareRows } from "@/lib/compare";
import type { RawParams } from "@/lib/listing";

export const metadata: Metadata = { title: "مقایسه محصولات", robots: { index: false, follow: false } };

export default async function ComparePage({ searchParams }: { searchParams: Promise<RawParams> }) {
  const raw = await searchParams;
  const param = Array.isArray(raw.items) ? raw.items[0] : raw.items;
  const skus = [...new Set((param ?? "").split(",").map((s) => s.trim()).filter(Boolean))].slice(0, 3);
  const products = skus.map(getProductBySku).filter((p): p is Product => Boolean(p));
  const crumbs = [{ name: "خانه", path: "/" }, { name: "مقایسه", path: "/compare" }];

  if (products.length < 2) {
    return (
      <div className="wrap page">
        <Breadcrumbs items={crumbs} />
        <h1>مقایسه محصولات</h1>
        <div className="empty">
          <p>برای مقایسه، دست‌کم دو محصول را با گزینه‌ی «مقایسه» در فهرست محصولات انتخاب کنید.</p>
          <Link href="/products" className="btn btn--primary">مشاهده محصولات</Link>
        </div>
      </div>
    );
  }

  const rows = buildCompareRows(products);
  const mixed = new Set(products.map((p) => p.categorySlug)).size > 1;

  return (
    <div className="wrap page">
      <Breadcrumbs items={crumbs} />
      <h1>مقایسه محصولات</h1>
      {mixed && <p className="notice">این محصولات از دسته‌های متفاوتی هستند؛ برای مقایسه‌ی دقیق‌تر محصولات هم‌دسته را انتخاب کنید.</p>}
      <p className="hint">ردیف‌هایی که مقدارشان متفاوت است با رنگ مشخص شده‌اند.</p>
      <div className="tablewrap" tabIndex={0} role="region" aria-label="جدول مقایسه">
        <table className="compare">
          <thead>
            <tr>
              <td />
              {products.map((p) => (
                <th key={p.sku} scope="col">
                  <Link href={`/product/${p.slug}`} className="compare__head">
                    <ProductVisual product={p} />
                    <span>{p.name}</span>
                  </Link>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label} className={r.differs ? "differs" : undefined}>
                <th scope="row">{r.label}</th>
                {r.values.map((v, i) => (
                  <td key={i}>{v}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
