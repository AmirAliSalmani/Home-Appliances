import Link from "next/link";
import { listCategories } from "@/lib/catalog";
import { Logo } from "@/components/legacy/ui/Logo";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__grid">
        <section>
          <Logo name={site.name} sub={site.logoSub} tone="light" />
          <p>{site.tagline}. بیش از {new Intl.NumberFormat("fa-IR").format(site.yearsInBusiness)} سال تجربه.</p>
          <p>
            تلفن:{" "}
            <a href={`tel:${site.contact.phoneHref}`} dir="ltr">
              {site.contact.phoneDisplay}
            </a>
          </p>
          <p>{site.contact.address}</p>
          <p>ساعت کار: {site.contact.hours}</p>
        </section>
        <nav aria-label="دسته‌بندی‌ها">
          <h2 className="footer__title">محصولات</h2>
          <ul>
            {listCategories().map((c) => (
              <li key={c.slug}>
                <Link prefetch={false} href={`/category/${c.slug}`}>{c.name}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="اطلاعات فروشگاه">
          <h2 className="footer__title">راهنما</h2>
          <ul>
            <li><Link prefetch={false} href="/policies/shipping">ارسال و تحویل</Link></li>
            <li><Link prefetch={false} href="/policies/returns">انصراف و بازگشت کالا</Link></li>
            <li><Link prefetch={false} href="/policies/warranty">گارانتی</Link></li>
            <li><Link prefetch={false} href="/contact">تماس با ما</Link></li>
          </ul>
        </nav>
      </div>
      <p className="wrap footer__legal">© {site.name}</p>
    </footer>
  );
}
