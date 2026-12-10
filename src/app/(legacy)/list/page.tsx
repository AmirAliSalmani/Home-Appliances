import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/legacy/ui/Breadcrumbs";
import { ListView } from "@/components/features/shop/ListView";

export const metadata: Metadata = {
  title: "فهرست درخواست",
  description: "محصولات انتخاب‌شده را یک‌جا برای قیمت و موجودی درخواست کنید.",
  robots: { index: false, follow: false },
};

export default function ListPage() {
  return (
    <div className="wrap page">
      <Breadcrumbs items={[{ name: "خانه", path: "/" }, { name: "فهرست درخواست", path: "/list" }]} />
      <h1>فهرست درخواست</h1>
      <ListView />
    </div>
  );
}
