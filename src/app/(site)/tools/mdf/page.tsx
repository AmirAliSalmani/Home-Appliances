import type { Metadata } from "next";
import { MdfTool } from "@/components/features/tools/MdfTool";
import { toToolProduct } from "@/components/features/tools/tool-data";
import { ToolPage } from "@/components/features/tools/ToolPage";
import { listAllProducts } from "@/lib/catalog";
import { parseRows } from "@/lib/tools/mdf";
import { multiParams, type RawParams } from "@/lib/listing";

export const metadata: Metadata = {
  title: "برآورد تعداد ورق MDF و چیدمان برش",
  description: "اندازه‌ی قطعه‌های کابینت را بنویسید و تعداد ورق MDF، نقشه‌ی برش و درصد ضایعات را ببینید.",
  alternates: { canonical: "/tools/mdf" },
};

export default async function MdfPage({ searchParams }: { searchParams: Promise<RawParams> }) {
  const q = multiParams(await searchParams);
  const sheets = listAllProducts().filter((p) => p.categorySlug === "mdf" && p.dimensions).map(toToolProduct);
  return (
    <ToolPage
      path="/tools/mdf"
      title="برآورد ورق MDF"
      icon="mdf"
      intro={["قطعه‌های کابینت را فهرست کنید. تعداد ورق و نقشه‌ی چیدمان هر ورق را می‌بینید و می‌توانید همان تعداد را در فهرست درخواست بگذارید."]}
      method={
        <>
          <p>قطعه‌ها از بلندترین شروع می‌شوند و ردیف‌به‌ردیف روی ورق می‌نشینند. هر قطعه در اولین جای خالی ورق می‌رود و اگر جا نبود، ورق تازه باز می‌شود. بین هر دو قطعه ۳ میلی‌متر برای ضخامت تیغه‌ی اره در نظر گرفته می‌شود.</p>
          <p>درصد ضایعات برابر است با مساحت بریده‌شده‌ی بی‌مصرف نسبت به کل ورق‌ها. این چیدمان سریع و مطمئن است، اما نرم‌افزار برش‌خانه ممکن است کمی بهتر بچیند. پس عدد را حداقل مطمئن بگیرید و برای ورق‌های طرح‌دار گزینه‌ی ثابت‌ماندن جهت را روشن کنید.</p>
          <p>اندازه‌ها را بدون نوار لبه بنویسید.</p>
        </>
      }
    >
      <MdfTool sheets={sheets} initial={{ m: q.m?.[0], grain: q.g?.[0] === "1", rows: parseRows(q.r?.[0]) }} />
    </ToolPage>
  );
}
