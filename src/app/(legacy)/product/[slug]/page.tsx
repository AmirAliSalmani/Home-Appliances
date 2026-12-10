import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AvailabilityBadge } from "@/components/legacy/ui/Availability";
import { Breadcrumbs } from "@/components/legacy/ui/Breadcrumbs";
import { DimensionDiagram } from "@/components/scenes/DimensionDiagram";
import { JsonLd } from "@/components/ui/JsonLd";
import { Price } from "@/components/legacy/ui/Price";
import { ProductCard } from "@/components/legacy/blocks/ProductCard";
import { ProductVisual } from "@/components/scenes/ProductVisual";
import { AddToListButton } from "@/components/features/shop/AddToListButton";
import { CompareToggle } from "@/components/features/shop/CompareToggle";
import { FitChecker } from "@/components/features/fit/FitChecker";
import { getCategory, getProduct, listAllProducts, relatedProducts } from "@/lib/catalog";
import { formatNumber } from "@/lib/persian";
import { breadcrumbJsonLd, productJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

const installationLabel = {
  none: "بدون نیاز به نصب تخصصی",
  recommended: "نصب توسط متخصص توصیه می‌شود",
  required: "نصب تخصصی لازم است",
} as const;

export function generateStaticParams() {
  return listAllProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProduct((await params).slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.summary,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: { title: product.name, description: product.summary, type: "website" },
  };
}

export default async function ProductPage({ params }: Props) {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  const category = getCategory(product.categorySlug);
  const related = relatedProducts(product);
  const crumbs = [
    { name: "خانه", path: "/" },
    ...(category ? [{ name: category.name, path: `/category/${category.slug}` }] : []),
    { name: product.name, path: `/product/${product.slug}` },
  ];
  const d = product.dimensions;

  const facts: { label: string; value: string }[] = [
    ...(d ? [{ label: "ابعاد (عرض × عمق × ارتفاع)", value: `${formatNumber(d.widthCm)} × ${formatNumber(d.depthCm)} × ${formatNumber(d.heightCm)} سانتی‌متر` }] : []),
    ...(product.weightKg ? [{ label: "وزن", value: `${formatNumber(product.weightKg)} کیلوگرم` }] : []),
    ...(product.warrantyMonths ? [{ label: "گارانتی", value: `${formatNumber(product.warrantyMonths)} ماه` }] : []),
    { label: "نصب", value: installationLabel[product.installation] },
  ];

  return (
    <div className="wrap page">
      <Breadcrumbs items={crumbs} />
      <div className="pdp">
        <div className="pdp__media">
          <ProductVisual product={product} priority sizes="(min-width: 900px) 40vw, 100vw" />
          {d && <DimensionDiagram dimensions={d} label={product.name} />}
        </div>

        <div className="pdp__info">
          <p className="pdp__brand">{product.brand}</p>
          <h1>{product.name}</h1>
          <p className="pdp__sku">کد کالا: <span dir="ltr">{product.sku}</span></p>
          <p className="lead">{product.summary}</p>

          <div className="buybox">
            <div className="buybox__row">
              <Price amount={product.priceToman} large />
              <AvailabilityBadge value={product.availability} />
            </div>
            <div className="buybox__cta">
              <AddToListButton sku={product.sku} slug={product.slug} name={product.name} />
              <Link href={`/contact?sku=${encodeURIComponent(product.sku)}&name=${encodeURIComponent(product.name)}`} className="btn btn--ghost">
                درخواست مشاوره
              </Link>
              <a href={`tel:${site.contact.phoneHref}`} className="btn btn--ghost">
                تماس تلفنی
              </a>
            </div>
            <div className="buybox__extra">
              <CompareToggle sku={product.sku} name={product.name} />
            </div>
            <p className="buybox__note">
              ارسال به سراسر کشور توسط فروشگاه. <Link href="/policies/shipping">ارسال و تحویل</Link> ·{" "}
              <Link href="/policies/returns">انصراف و بازگشت</Link> · <Link href="/policies/warranty">گارانتی</Link>
            </p>
          </div>

          <dl className="facts">
            {facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>

          {product.features.length > 0 && (
            <ul className="chips" aria-label="ویژگی‌ها">
              {product.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {d && <FitChecker dimensions={d} categorySlug={product.categorySlug} />}

      <section className="pdp__details" aria-labelledby="specs">
        <h2 id="specs">مشخصات فنی</h2>
        <table className="specs">
          <tbody>
            {product.specs.map((s) => (
              <tr key={s.label}>
                <th scope="row">{s.label}</th>
                <td>{s.value}</td>
              </tr>
            ))}
            <tr>
              <th scope="row">برند</th>
              <td>{product.brand}</td>
            </tr>
          </tbody>
        </table>
        {product.description.length > 0 && (
          <div className="prose">
            <h2>توضیحات</h2>
            {product.description.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        )}
      </section>

      {related.length > 0 && (
        <section className="section section--tight" aria-labelledby="rel">
          <h2 id="rel">محصولات مرتبط</h2>
          <div className="grid">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}

      <div className="buybar">
        <div className="buybar__price">
          <Price amount={product.priceToman} />
          <AvailabilityBadge value={product.availability} />
        </div>
        <AddToListButton sku={product.sku} slug={product.slug} name={product.name} compact showLink={false} />
        <a href={`tel:${site.contact.phoneHref}`} className="btn btn--ghost btn--sm" aria-label="تماس تلفنی با فروشگاه">
          تماس
        </a>
      </div>

      <JsonLd data={[productJsonLd(product, category?.name ?? ""), breadcrumbJsonLd(crumbs)]} />
    </div>
  );
}
