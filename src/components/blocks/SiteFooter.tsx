import Link from "next/link";
import { Brand } from "@/components/ui/Brand";
import { listCategories } from "@/lib/catalog";
import { formatNumber } from "@/lib/persian";
import { policies } from "@/lib/policies";
import { site } from "@/lib/site";
import "./SiteFooter.css";

/** Three groups, in the order a visitor needs them: how to reach the shop, what it sells, what it promises. */
export function SiteFooter() {
  return (
    <footer className="ds ds-dark ds-footer">
      <div className="ds-wrap ds-footer__grid">
        <section className="ds-footer__contact" aria-labelledby="f-contact">
          <h2 id="f-contact" className="ds-footer__title">
            تماس با فروشگاه
          </h2>
          <a href={`tel:${site.contact.phoneHref}`} className="ds-footer__phone" dir="ltr">
            {site.contact.phoneDisplay}
          </a>
          <p>{site.contact.hours}</p>
          <p>{site.contact.address}</p>
          <Link href="/contact" className="ds-footer__more">
            نشانی و درخواست مشاوره
          </Link>
        </section>

        <nav aria-label="دسته‌بندی‌ها">
          <h2 className="ds-footer__title">محصولات</h2>
          <ul className="ds-footer__list">
            {listCategories().map((c) => (
              <li key={c.slug}>
                <Link href={`/category/${c.slug}`}>{c.name}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="راهنمای خرید">
          <h2 className="ds-footer__title">راهنمای خرید</h2>
          <ul className="ds-footer__list">
            {policies.map((p) => (
              <li key={p.slug}>
                <Link href={`/policies/${p.slug}`}>{p.title}</Link>
              </li>
            ))}
            <li>
              <Link href="/guides">راهنمای انتخاب کالا</Link>
            </li>
            <li>
              <Link href="/about">درباره‌ی ما</Link>
            </li>
            <li>
              <Link href="/tools">ابزارهای خرید</Link>
            </li>
            <li>
              <Link href="/compare">مقایسه</Link>
            </li>
            <li>
              <Link href="/list">فهرست درخواست</Link>
            </li>
          </ul>
        </nav>
      </div>

      <div className="ds-wrap ds-footer__base">
        <Brand name={site.name} height={28} />
        <p>
          {site.tagline}. بیش از {formatNumber(site.yearsInBusiness)} سال تجربه.
        </p>
      </div>
    </footer>
  );
}
