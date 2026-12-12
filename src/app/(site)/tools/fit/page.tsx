import type { Metadata } from "next";
import { FitTool } from "@/components/features/tools/FitTool";
import { toToolProduct } from "@/components/features/tools/tool-data";
import { ToolPage } from "@/components/features/tools/ToolPage";
import { listAllProducts, listCategories } from "@/lib/catalog";
import { FIT_CATEGORIES } from "@/lib/fit";
import { multiParams, type RawParams } from "@/lib/listing";

export const metadata: Metadata = {
  title: "آیا سینک یا فر در کابینت من جا می‌شود؟",
  description: "اندازه‌ی کابینت را بنویسید و ببینید سینک یا فر انتخابی جا می‌شود یا نه، با فاصله‌ی باقی‌مانده به میلی‌متر.",
  alternates: { canonical: "/tools/fit" },
};

export default async function FitPage({ searchParams }: { searchParams: Promise<RawParams> }) {
  const q = multiParams(await searchParams);
  const first = (k: string) => q[k]?.[0];
  const categories = listCategories().filter((c) => FIT_CATEGORIES[c.slug]);
  const category = categories.find((c) => c.slug === first("c"))?.slug ?? categories[0]!.slug;
  const products = listAllProducts().filter((p) => FIT_CATEGORIES[p.categorySlug] && p.dimensions).map(toToolProduct);
  return (
    <ToolPage
      path="/tools/fit"
      title="آیا جا می‌شود؟"
      icon="sink"
      intro={["اندازه‌ی داخلی کابینت یا محل نصب را بنویسید. شکل محصول به همان مقیاس داخل فضای شما می‌نشیند."]}
      method={
        <>
          <p>ابعاد بیرونی محصول را با اندازه‌ای که وارد کرده‌اید مقایسه می‌کنیم، فقط برای ابعادی که پر کرده‌اید. اگر فضای شما از محصول بزرگ‌تر باشد و کمتر از یک سانتی‌متر اضافه بماند، پاسخ «تنگ» است، چون برای نصب، لبه‌ها و لوله‌کشی به کمی جا نیاز است.</p>
          <p>فاصله‌ها به میلی‌متر نوشته می‌شوند، چون نجار با همین واحد کار می‌کند. نتیجه یک راهنمای اولیه است: برش‌ها و فاصله‌ی لازم برای نصب را با فروشگاه هماهنگ کنید.</p>
        </>
      }
    >
      <FitTool
        products={products}
        categories={categories.map((c) => ({ slug: c.slug, name: c.name }))}
        initial={{ category, slug: first("p"), raw: { width: first("w"), depth: first("d"), height: first("h") } }}
      />
    </ToolPage>
  );
}
