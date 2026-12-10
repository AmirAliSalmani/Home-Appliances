import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/legacy/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { ProductListing } from "@/components/legacy/blocks/ProductListing";
import { getCategory, listCategories } from "@/lib/catalog";
import { parseListingParams, type RawParams } from "@/lib/listing";
import { breadcrumbJsonLd } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<RawParams> };

export function generateStaticParams() {
  return listCategories().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = getCategory((await params).slug);
  if (!category) return {};
  return {
    title: category.name,
    description: category.summary,
    // Filtered and sorted variants point back to the clean category URL.
    alternates: { canonical: `/category/${category.slug}` },
  };
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const category = getCategory((await params).slug);
  if (!category) notFound();
  const query = { ...parseListingParams(await searchParams), categorySlug: category.slug };
  const crumbs = [
    { name: "خانه", path: "/" },
    { name: category.name, path: `/category/${category.slug}` },
  ];

  return (
    <div className="wrap page">
      <Breadcrumbs items={crumbs} />
      <h1>{category.name}</h1>
      <div className="prose prose--intro">
        {category.intro.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      <ProductListing basePath={`/category/${category.slug}`} query={query} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
    </div>
  );
}
