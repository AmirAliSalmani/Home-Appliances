import Link from "next/link";
import { listCategories } from "@/lib/catalog";
import { site } from "@/lib/site";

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
        <Link href="/" className="brand" aria-label={`${site.name}، صفحه اصلی`}>
          <span className="brand__mark" aria-hidden="true" />
          <span className="brand__name">{site.name}</span>
        </Link>

        <nav className="nav" aria-label="منوی اصلی">
          <Link href="/products">همه محصولات</Link>
          {categories.slice(0, 4).map((c) => (
            <Link key={c.slug} href={`/category/${c.slug}`}>
              {c.name}
            </Link>
          ))}
          <Link href="/contact">تماس و نشانی</Link>
        </nav>

        <form action="/search" role="search" className="search">
          <label htmlFor="q" className="sr-only">
            جستجوی محصول
          </label>
          <input id="q" name="q" type="search" placeholder="جستجو: سینک، هود، لولا…" autoComplete="off" />
          <button type="submit">جستجو</button>
        </form>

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
