import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/legacy/ui/Breadcrumbs";
import { ProductListing } from "@/components/legacy/blocks/ProductListing";
import { parseListingParams, type RawParams } from "@/lib/listing";

export const metadata: Metadata = {
  title: "همه محصولات",
  description: "فهرست کامل سینک، هود، فر، اجاق، شیرآلات، یراق‌آلات و ورق MDF با قیمت و ابعاد.",
  alternates: { canonical: "/products" },
};

export default async function ProductsPage({ searchParams }: { searchParams: Promise<RawParams> }) {
  const query = parseListingParams(await searchParams);
  return (
    <div className="wrap page">
      <Breadcrumbs items={[{ name: "خانه", path: "/" }, { name: "همه محصولات", path: "/products" }]} />
      <h1>همه محصولات</h1>
      <ProductListing basePath="/products" query={query} />
    </div>
  );
}
