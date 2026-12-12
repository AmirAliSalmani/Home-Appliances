import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductListingView } from "@/components/blocks/listing/ProductListingView";
import { getCategory, listCategories } from "@/lib/catalog";
import { listingHref, multiParams, type RawParams } from "@/lib/listing";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<RawParams> };

export function generateStaticParams() {
  return listCategories().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const category = getCategory((await params).slug);
  if (!category) return {};
  const raw = await searchParams;
  const page = Number.parseInt(String(multiParams(raw).page?.[0] ?? "1"), 10);
  const base = `/category/${category.slug}`;
  // Filtered and sorted variants are not separate pages for search engines: they point back to the category,
  // which is also what a shared link should land on. Plain page numbers are real pages and keep their own address.
  const filtered = Object.keys(raw).some((k) => k !== "page");
  return {
    title: category.name,
    description: category.summary,
    alternates: { canonical: filtered || !(page > 1) ? base : listingHref(base, { selection: {}, page }) },
    robots: filtered ? { index: false, follow: true } : undefined,
  };
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const category = getCategory((await params).slug);
  if (!category) notFound();
  return (
    <ProductListingView
      category={category}
      basePath={`/category/${category.slug}`}
      title={category.name}
      intro={category.intro}
      crumbs={[
        { name: "خانه", path: "/" },
        { name: "محصولات", path: "/products" },
        { name: category.name, path: `/category/${category.slug}` },
      ]}
      params={await searchParams}
    />
  );
}
