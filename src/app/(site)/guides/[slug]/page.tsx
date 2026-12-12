import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageBand } from "@/components/blocks/PageBand";
import { ShopProductCard } from "@/components/features/shop/ShopProductCard";
import { ButtonLink } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { getCategory, queryProducts } from "@/lib/catalog";
import { getGuide, guides } from "@/lib/guides";
import { absoluteUrl, breadcrumbJsonLd, defaultOgImages } from "@/lib/seo";
import { site } from "@/lib/site";
import "@/components/blocks/content/content.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = getGuide((await params).slug);
  if (!g) return {};
  return { title: g.title, description: g.summary, alternates: { canonical: `/guides/${g.slug}` }, openGraph: { title: g.title, description: g.summary, type: "article", images: defaultOgImages } };
}

export default async function GuidePage({ params }: Props) {
  const g = getGuide((await params).slug);
  if (!g) notFound();
  const category = getCategory(g.categorySlug);
  const products = queryProducts({ categorySlug: g.categorySlug, availability: "in-stock" }).slice(0, 3);
  const crumbs = [
    { name: "خانه", path: "/" },
    { name: "راهنمای انتخاب", path: "/guides" },
    { name: g.title, path: `/guides/${g.slug}` },
  ];
  return (
    <>
      <PageBand crumbs={crumbs} title={g.title} intro={[g.summary]} />
      <div className="ds-wrap ds-pagebody">
        <article className="ds-prose">
          {g.sections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              {s.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </section>
          ))}
        </article>

        <div className="ds-guide__next">
          {g.tool && (
            <p>
              <ButtonLink href={g.tool.href} prefetch={false}>
                {g.tool.label}
              </ButtonLink>
            </p>
          )}
          {products.length > 0 && (
            <section aria-labelledby="guide-products">
              <h2 id="guide-products" className="ds-content__h2">
                {category ? `${category.name} موجود` : "محصولات موجود"}
              </h2>
              <ul className="ds-guide__cards">
                {products.map((p) => (
                  <li key={p.slug}>
                    <ShopProductCard product={p} />
                  </li>
                ))}
              </ul>
              {category && (
                <p>
                  <ButtonLink href={`/category/${category.slug}`} variant="secondary">
                    همه‌ی {category.name}
                  </ButtonLink>
                </p>
              )}
            </section>
          )}
        </div>
      </div>
      <JsonLd
        data={[
          breadcrumbJsonLd(crumbs),
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: g.title,
            description: g.summary,
            inLanguage: "fa-IR",
            mainEntityOfPage: absoluteUrl(`/guides/${g.slug}`),
            publisher: { "@type": "Organization", name: site.name },
          },
        ]}
      />
    </>
  );
}
