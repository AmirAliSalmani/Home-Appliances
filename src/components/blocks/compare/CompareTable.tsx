import Link from "next/link";
import { AddToListButton } from "@/components/features/shop/AddToListButton";
import { ProductVisual } from "@/components/scenes/ProductVisual";
import { ChipLink } from "@/components/ui/Chip";
import { Notice } from "@/components/ui/Notice";
import { PriceTag } from "@/components/ui/PriceTag";
import { StockStatus } from "@/components/ui/StockStatus";
import type { Product } from "@/lib/catalog";
import { buildCompareRows } from "@/lib/compare";
import { formatNumber } from "@/lib/persian";
import "./CompareTable.css";

type Props = { products: Product[]; onlyDifferences: boolean };

const href = (skus: string[], diff: boolean) => `/compare?items=${skus.map(encodeURIComponent).join(",")}${diff ? "&diff=1" : ""}`;

/** Side-by-side table. Rows that differ are marked; "only differences" hides the rest. Removing a product is a link. */
export function CompareTable({ products, onlyDifferences }: Props) {
  const all = buildCompareRows(products);
  const rows = onlyDifferences ? all.filter((r) => r.differs) : all;
  const skus = products.map((p) => p.sku);
  const mixed = new Set(products.map((p) => p.categorySlug)).size > 1;
  const same = all.filter((r) => !r.differs).length;

  return (
    <section className="ds-compare" aria-label="مقایسه">
      {mixed && (
        <Notice tone="warning">این محصولات از دسته‌های متفاوتی هستند. برای مقایسه‌ی دقیق‌تر، محصولات هم‌دسته را انتخاب کنید.</Notice>
      )}
      <div className="ds-compare__bar">
        <p className="ds-compare__summary" role="status">
          {formatNumber(all.length - same)} مورد تفاوت دارد، {formatNumber(same)} مورد یکسان است.
        </p>
        <ChipLink href={href(skus, !onlyDifferences)} prefetch={false} selected={onlyDifferences}>
          فقط تفاوت‌ها
        </ChipLink>
      </div>

      <div className="ds-compare__scroll" tabIndex={0} role="region" aria-label="جدول مقایسه">
        <table className="ds-compare__table" style={{ "--ds-compare-cols": products.length } as React.CSSProperties}>
          <thead>
            <tr>
              <td className="ds-compare__corner" />
              {products.map((p) => (
                <th key={p.sku} scope="col" className="ds-compare__product">
                  <div className="ds-compare__visual">
                    <ProductVisual product={p} />
                  </div>
                  <p className="ds-compare__brand">{p.brand}</p>
                  <Link href={`/product/${p.slug}`} className="ds-compare__name" prefetch={false}>
                    {p.name}
                  </Link>
                  <div className="ds-compare__facts">
                    <PriceTag amount={p.priceToman} />
                    <StockStatus state={p.availability} />
                  </div>
                  <div className="ds-compare__actions">
                    <AddToListButton sku={p.sku} slug={p.slug} name={p.name} variant="ghost" compact showLink={false} />
                    {products.length > 2 && (
                      <Link
                        href={href(skus.filter((s) => s !== p.sku), onlyDifferences)}
                        prefetch={false}
                        className="ds-compare__remove"
                        aria-label={`حذف ${p.name} از مقایسه`}
                      >
                        حذف
                      </Link>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label} data-differs={r.differs || undefined}>
                <th scope="row">
                  {r.differs && <span className="ds-compare__flag" aria-hidden="true" />}
                  {r.label}
                  {r.differs && <span className="ds-visually-hidden"> (متفاوت)</span>}
                </th>
                {r.values.map((v, i) => (
                  <td key={i}>{v}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
