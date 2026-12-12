import type { Metadata } from "next";
import { ProductListingView } from "@/components/blocks/listing/ProductListingView";
import type { RawParams } from "@/lib/listing";

// Search result pages are thin and endless: keep them out of the index.
export const metadata: Metadata = {
  title: "جستجو",
  robots: { index: false, follow: true },
};

export default async function SearchPage({ searchParams }: { searchParams: Promise<RawParams> }) {
  const raw = await searchParams;
  const text = (Array.isArray(raw.q) ? raw.q[0] : raw.q)?.slice(0, 80).trim() ?? "";
  return (
    <ProductListingView
      basePath="/search"
      title={text ? `نتایج جستجو برای «${text}»` : "جستجو"}
      intro={text ? [] : ["نام محصول، برند یا کد کالا را در کادر جستجو بنویسید. تا آن موقع، همه‌ی محصولات این‌جاست."]}
      crumbs={[
        { name: "خانه", path: "/" },
        { name: "جستجو", path: "/search" },
      ]}
      params={raw}
      query={text || undefined}
    />
  );
}
