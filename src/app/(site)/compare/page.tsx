import type { Metadata } from "next";
import { CompareTable } from "@/components/blocks/compare/CompareTable";
import { PageBand } from "@/components/blocks/PageBand";
import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { getProductBySku, type Product } from "@/lib/catalog";
import type { RawParams } from "@/lib/listing";

export const metadata: Metadata = { title: "مقایسه محصولات", robots: { index: false, follow: false } };

const crumbs = [
  { name: "خانه", path: "/" },
  { name: "مقایسه", path: "/compare" },
];

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function ComparePage({ searchParams }: { searchParams: Promise<RawParams> }) {
  const raw = await searchParams;
  const skus = [...new Set((first(raw.items) ?? "").split(",").map((s) => s.trim()).filter(Boolean))].slice(0, 3);
  const products = skus.map(getProductBySku).filter((p): p is Product => Boolean(p));
  const onlyDifferences = first(raw.diff) === "1";

  return (
    <>
      <PageBand crumbs={crumbs} title="مقایسه محصولات" intro={products.length >= 2 ? ["ردیف‌هایی که بین این محصولات فرق دارند پررنگ شده‌اند."] : []} />
      <div className="ds-wrap ds-compare-page">
        {products.length < 2 ? (
          <EmptyState
            level={2}
            title="برای مقایسه، دو محصول لازم است"
            icon="compare"
            action={
              <ButtonLink href="/products" prefetch={false}>
                انتخاب محصول
              </ButtonLink>
            }
          >
            در فهرست محصولات، گزینه‌ی «مقایسه» را روی دو یا سه محصول بزنید و سپس «مقایسه» را بزنید.
          </EmptyState>
        ) : (
          <CompareTable products={products} onlyDifferences={onlyDifferences} />
        )}
      </div>
    </>
  );
}
