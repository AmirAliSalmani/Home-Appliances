import type { Metadata } from "next";
import { PageBand } from "@/components/blocks/PageBand";
import { ListView } from "@/components/features/shop/ListView";

export const metadata: Metadata = {
  title: "فهرست درخواست",
  description: "محصولات انتخاب‌شده را یک‌جا برای قیمت و موجودی درخواست کنید.",
  robots: { index: false, follow: false },
};

export default function ListPage() {
  return (
    <>
      <PageBand
        crumbs={[
          { name: "خانه", path: "/" },
          { name: "فهرست درخواست", path: "/list" },
        ]}
        title="فهرست درخواست"
        intro={["هر چه می‌خواهید در یک فهرست جمع کنید و یک بار درخواست بدهید. بدون پرداخت و بدون ثبت‌نام."]}
      />
      <div className="ds-wrap ds-pagebody">
        <ListView />
      </div>
    </>
  );
}
