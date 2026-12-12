import type { Metadata } from "next";
import { HoodTool } from "@/components/features/tools/HoodTool";
import { toToolProduct } from "@/components/features/tools/tool-data";
import { ToolPage } from "@/components/features/tools/ToolPage";
import { listAllProducts } from "@/lib/catalog";
import { multiParams, type RawParams } from "@/lib/listing";

export const metadata: Metadata = {
  title: "کدام هود؟ برآورد قدرت مکش آشپزخانه",
  description: "از اندازه‌ی آشپزخانه و نوع پخت‌وپز، قدرت مکش لازم هود را برآورد کنید و مدل‌های مناسب را ببینید.",
  alternates: { canonical: "/tools/hood" },
};

export default async function HoodPage({ searchParams }: { searchParams: Promise<RawParams> }) {
  const q = multiParams(await searchParams);
  const f = (k: string) => q[k]?.[0];
  const hoods = listAllProducts().filter((p) => p.categorySlug === "hoods").map(toToolProduct);
  return (
    <ToolPage
      path="/tools/hood"
      title="کدام هود؟"
      icon="hood"
      intro={["اندازه‌ی آشپزخانه و نوع آشپزی‌تان را بنویسید تا ببینید هود باید چقدر مکش داشته باشد."]}
      method={
        <>
          <p>قاعده‌ی رایج نصاب‌ها این است که هود باید هوای آشپزخانه را ساعتی ۸ تا ۱۲ بار عوض کند: ۸ برای آشپزی سبک، ۱۰ برای معمولی و ۱۲ برای سرخ‌کردن و کباب زیاد. این عدد در حجم آشپزخانه ضرب می‌شود.</p>
          <p>آشپزخانه‌ی باز ۲۵ درصد و هر زانویی در کانال خروجی ۵ درصد به عدد می‌افزاید، چون بخشی از مکش هدر می‌رود. نتیجه به مضرب ۵۰ گرد می‌شود تا با برچسب هودها قابل مقایسه باشد.</p>
          <p>این یک برآورد است، نه محاسبه‌ی مهندسی. عرض هود هم باید دست‌کم به اندازه‌ی اجاق باشد.</p>
        </>
      }
    >
      <HoodTool hoods={hoods} initial={{ l: f("l"), w: f("w"), h: f("h"), cook: f("cook"), open: f("open") === "1", bends: f("bends"), ct: f("ct") }} />
    </ToolPage>
  );
}
