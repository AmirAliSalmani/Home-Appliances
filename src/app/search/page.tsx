import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/legacy/ui/Breadcrumbs";
import { ProductListing } from "@/components/legacy/blocks/ProductListing";
import { parseListingParams, type RawParams } from "@/lib/listing";

// Search result pages are thin and infinite: keep them out of the index.
export const metadata: Metadata = {
  title: "جستجو",
  robots: { index: false, follow: true },
};

export default async function SearchPage({ searchParams }: { searchParams: Promise<RawParams> }) {
  const raw = await searchParams;
  const text = (Array.isArray(raw.q) ? raw.q[0] : raw.q)?.slice(0, 80).trim() ?? "";
  const query = { ...parseListingParams(raw), text: text || undefined };
  return (
    <div className="wrap page">
      <Breadcrumbs items={[{ name: "خانه", path: "/" }, { name: "جستجو", path: "/search" }]} />
      <h1>{text ? `نتایج جستجو برای «${text}»` : "جستجو"}</h1>
      {text ? (
        <ProductListing basePath="/search" query={query} keep={{ q: text }} />
      ) : (
        <p className="empty">عبارت مورد نظر را در کادر جستجو بنویسید.</p>
      )}
    </div>
  );
}
