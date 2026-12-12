import type { Metadata } from "next";
import { ProductListingView } from "@/components/blocks/listing/ProductListingView";
import type { RawParams } from "@/lib/listing";

export const metadata: Metadata = {
  title: "همه محصولات",
  description: "فهرست کامل سینک، هود، فر، اجاق، شیرآلات، یراق‌آلات و ورق MDF با قیمت و ابعاد.",
  alternates: { canonical: "/products" },
};

export default async function ProductsPage({ searchParams }: { searchParams: Promise<RawParams> }) {
  return (
    <ProductListingView
      basePath="/products"
      title="همه محصولات"
      intro={["سینک، هود، فر، اجاق، شیرآلات، یراق‌آلات و ورق MDF: همه‌ی آنچه برای ساخت یک آشپزخانه لازم است، در یک فهرست."]}
      crumbs={[
        { name: "خانه", path: "/" },
        { name: "محصولات", path: "/products" },
      ]}
      params={await searchParams}
    />
  );
}
