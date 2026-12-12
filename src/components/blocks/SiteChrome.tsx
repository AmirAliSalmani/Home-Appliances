import { SearchBox } from "@/components/features/search/SearchBox";
import { ListLink } from "@/components/features/shop/ListLink";
import { Brand } from "@/components/ui/Brand";
import { listCategories } from "@/lib/catalog";
import { site } from "@/lib/site";
import Link from "next/link";
import { SiteHeader, type NavItem } from "./SiteHeader";
import "./SiteChrome.css";

/** The header with the shop's real navigation: categories in one menu, plus the pages people look for. */
export function SiteHeaderConnected() {
  const items: NavItem[] = [
    {
      label: "محصولات",
      href: "/products",
      children: listCategories().map((c) => ({ label: c.name, href: `/category/${c.slug}`, description: c.summary })),
    },
    { label: "ابزارها", href: "/tools" },
    { label: "ارسال و تحویل", href: "/policies/shipping" },
    { label: "تماس و نشانی", href: "/contact" },
  ];
  return (
    <>
      {site.demoMode && (
        <aside className="ds-demobar" aria-label="اطلاعیه">
          <p>نسخه نمایشی: اطلاعات محصولات و قیمت‌ها نمونه است.</p>
        </aside>
      )}
      <SiteHeader
        brand={
          <Link href="/" className="ds-site-brand" aria-label={`${site.name}، صفحه اصلی`}>
            <Brand name={site.name} />
          </Link>
        }
        items={items}
        search={<SearchBox ds />}
        actions={<ListLink ds />}
        overHeroOnPaths={["/"]}
      />
    </>
  );
}
