import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddAllButton } from "@/components/blocks/product/TogetherBlock";
import { DeliveryBlock } from "@/components/blocks/product/DeliveryBlock";
import { DimensionExplorer } from "@/components/blocks/product/DimensionExplorer";
import { CopyButton } from "@/components/blocks/product/CopyButton";
import { ProductGallery, type Slide } from "@/components/blocks/product/ProductGallery";
import { ShareRow } from "@/components/blocks/product/ShareRow";
import { SpecTable } from "@/components/blocks/product/SpecTable";
import { StickyActionBar } from "@/components/blocks/StickyActionBar";
import { FitChecker } from "@/components/features/fit/FitChecker";
import { AddToListButton } from "@/components/features/shop/AddToListButton";
import { CompareToggle } from "@/components/features/shop/CompareToggle";
import { ShopProductCard } from "@/components/features/shop/ShopProductCard";
import { ProductVisual } from "@/components/scenes/ProductVisual";
import { BreadcrumbNav } from "@/components/ui/BreadcrumbNav";
import { ButtonLink } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { Notice } from "@/components/ui/Notice";
import { PriceTag } from "@/components/ui/PriceTag";
import { StockStatus } from "@/components/ui/StockStatus";
import { guideForCategory } from "@/lib/guides";
import { alternativesTo, getCategory, getProduct, listAllProducts, pairedProducts, relatedProducts } from "@/lib/catalog";
import { preloadSiteFonts } from "@/lib/fonts";
import { formatNumber } from "@/lib/persian";
import { breadcrumbJsonLd, defaultOgImages, productJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";
import "@/components/blocks/product/ProductPage.css";

type Props = { params: Promise<{ slug: string }> };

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
    openGraph: { title: product.name, description: product.summary, type: "website", images: product.images[0] ? [{ url: product.images[0], alt: product.name }] : defaultOgImages },
  };
}

export default async function ProductPage({ params }: Props) {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  preloadSiteFonts();

  const category = getCategory(product.categorySlug);
  const d = product.dimensions;
  const together = pairedProducts(product);
  const guide = guideForCategory(product.categorySlug);
  const gone = product.availability === "out-of-stock";
  const alternatives = gone ? alternativesTo(product) : [];
  const related = relatedProducts(product).filter((r) => !together.some((t) => t.slug === r.slug) && !alternatives.some((a) => a.slug === r.slug));
  const crumbs = [
    { name: "خانه", path: "/" },
    { name: "محصولات", path: "/products" },
    ...(category ? [{ name: category.name, path: `/category/${category.slug}` }] : []),
    { name: product.name, path: `/product/${product.slug}` },
  ];
  const ask = `/contact?sku=${encodeURIComponent(product.sku)}&name=${encodeURIComponent(product.name)}`;
  const slides: Slide[] = [
    { id: "photo", label: "تصویر", node: <ProductVisual product={product} priority sizes="(min-width: 64rem) 50vw, 100vw" /> },
    ...(d && product.categorySlug !== "mdf" ? [{ id: "size", label: "ابعاد", node: <DimensionExplorer dimensions={d} label={product.name} /> }] : []),
  ];

  return (
    <div className="ds ds-pdp">
      <div className="ds-wrap ds-pdp__crumbs">
        <BreadcrumbNav items={crumbs} />
      </div>

      <div className="ds-wrap ds-pdp__top">
        <ProductGallery label={`تصویر و ابعاد ${product.name}`} slides={slides} />

        <div className="ds-pdp__buy">
          <p className="ds-pdp__brand">{product.brand}</p>
          <h1 className="ds-pdp__name">{product.name}</h1>
          <p className="ds-pdp__sku">
            کد کالا <bdi dir="ltr">{product.sku}</bdi>
            <CopyButton text={product.sku} label={`کپی کد کالا، ${product.sku}`} className="ds-copy">
              کپی
            </CopyButton>
          </p>
          <p className="ds-pdp__summary">{product.summary}</p>

          <div className="ds-pdp__box">
            <div className="ds-pdp__price-row">
              <PriceTag amount={product.priceToman} size="l" />
              <StockStatus state={product.availability} />
            </div>
            {gone ? (
              <Notice tone="warning" title="این مدل فعلاً موجود نیست">
                می‌توانید خبر موجود شدنش را بگیرید، یا از مدل‌های جایگزین پایین صفحه نگاه کنید.
              </Notice>
            ) : null}
            <div className="ds-pdp__cta">
              {gone ? (
                <ButtonLink href={`${ask}&notify=1`} prefetch={false} variant="primary" icon="phone">
                  موجود شد خبرم کنید
                </ButtonLink>
              ) : (
                <AddToListButton sku={product.sku} slug={product.slug} name={product.name} />
              )}
              <ButtonLink href={ask} prefetch={false} variant="secondary">
                درخواست قیمت و مشاوره
              </ButtonLink>
              <ButtonLink href={`tel:${site.contact.phoneHref}`} prefetch={false} variant="text" icon="phone">
                تماس {site.contact.phoneDisplay}
              </ButtonLink>
            </div>
            <CompareToggle sku={product.sku} name={product.name} />
          </div>

          {product.features.length > 0 && (
            <ul className="ds-pdp__features" aria-label="ویژگی‌ها">
              {product.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          )}
          <ShareRow url={`${site.url}/product/${product.slug}`} title={product.name} />
        </div>
      </div>

      <div className="ds-wrap ds-pdp__body">
        {alternatives.length > 0 && (
          <section aria-labelledby="pdp-alt" className="ds-pdp__section">
            <h2 id="pdp-alt" className="ds-pdp__h2">
              مدل‌های جایگزین موجود
            </h2>
            <ul className="ds-pdp__cards">
              {alternatives.map((p) => (
                <li key={p.slug}>
                  <ShopProductCard product={p} />
                </li>
              ))}
            </ul>
          </section>
        )}

        {d && <FitChecker dimensions={d} categorySlug={product.categorySlug} />}

        {together.length > 0 && (
          <section aria-labelledby="pdp-together" className="ds-pdp__section">
            <div className="ds-pdp__head-row">
              <h2 id="pdp-together" className="ds-pdp__h2">
                معمولاً با هم خریداری می‌شوند
              </h2>
              <AddAllButton items={[product, ...together].filter((p) => p.availability !== "out-of-stock").map((p) => ({ sku: p.sku, slug: p.slug, name: p.name }))} />
            </div>
            <ul className="ds-pdp__cards">
              {together.map((p) => (
                <li key={p.slug}>
                  <ShopProductCard product={p} />
                </li>
              ))}
            </ul>
          </section>
        )}

        <SpecTable product={product} />
        <DeliveryBlock product={product} />

        {product.description.length > 0 && (
          <section aria-labelledby="pdp-about" className="ds-pdp__section ds-pdp__about">
            <h2 id="pdp-about" className="ds-pdp__h2">
              درباره‌ی این محصول
            </h2>
            {product.description.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </section>
        )}

        {guide && (
          <p className="ds-pdp__guide">
            برای انتخاب مطمئن‌تر: <Link href={`/guides/${guide.slug}`}>{guide.title}</Link>
          </p>
        )}

        {related.length > 0 && (
          <section aria-labelledby="pdp-rel" className="ds-pdp__section">
            <h2 id="pdp-rel" className="ds-pdp__h2">
              محصولات مرتبط
            </h2>
            <ul className="ds-pdp__cards">
              {related.map((p) => (
                <li key={p.slug}>
                  <ShopProductCard product={p} />
                </li>
              ))}
            </ul>
            <p>
              <Link href={`/category/${product.categorySlug}`}>همه‌ی {category?.name ?? "محصولات"}{category ? ` (${formatNumber(listAllProducts().filter((p) => p.categorySlug === category.slug).length)} مدل)` : ""}</Link>
            </p>
          </section>
        )}
      </div>

      <StickyActionBar label="خرید و تماس">
        <div className="ds-pdp__bar">
          <PriceTag amount={product.priceToman} />
          <StockStatus state={product.availability} />
        </div>
        {gone ? (
          <ButtonLink href={`${ask}&notify=1`} prefetch={false} size="s">
            خبرم کنید
          </ButtonLink>
        ) : (
          <AddToListButton sku={product.sku} slug={product.slug} name={product.name} compact showLink={false} />
        )}
        <ButtonLink href={`tel:${site.contact.phoneHref}`} prefetch={false} size="s" variant="secondary" icon="phone" aria-label="تماس تلفنی با فروشگاه">
          تماس
        </ButtonLink>
      </StickyActionBar>

      <JsonLd data={[productJsonLd(product, category?.name ?? ""), breadcrumbJsonLd(crumbs)]} />
    </div>
  );
}
