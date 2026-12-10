import Link from "next/link";
import { listCategories } from "@/lib/catalog";
import { site } from "@/lib/site";
import { Logo } from "@/components/legacy/ui/Logo";
import { SearchBox } from "@/components/features/search/SearchBox";
import { ListLink } from "@/components/features/shop/ListLink";

export function Header() {
  const categories = listCategories();
  return (
    <header className="header">
      {site.demoMode && (
        <p className="demo-bar" role="note">
          نسخه نمایشی: اطلاعات محصولات و قیمت‌ها نمونه است.
        </p>
      )}
      <div className="wrap header__row">
        <Link href="/" prefetch={false} className="brand" aria-label={`${site.name}، صفحه اصلی`}>
          <Logo name={site.name} />
        </Link>

        <nav className="nav" aria-label="منوی اصلی">
          <Link href="/products">همه محصولات</Link>
          {categories.slice(0, 3).map((c) => (
            <Link key={c.slug} href={`/category/${c.slug}`}>
              {c.name}
            </Link>
          ))}
          <Link href="/contact">تماس و نشانی</Link>
        </nav>

        <SearchBox />

        <ListLink />

        <details className="menu">
          <summary>منو</summary>
          <nav aria-label="منوی موبایل">
            <Link href="/products">همه محصولات</Link>
            {categories.map((c) => (
              <Link key={c.slug} href={`/category/${c.slug}`}>
                {c.name}
              </Link>
            ))}
            <Link href="/contact">تماس و نشانی</Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
