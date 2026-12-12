import Link from "next/link";
import { SiteFooter } from "@/components/blocks/SiteFooter";
import { SiteHeaderConnected } from "@/components/blocks/SiteChrome";
import { ButtonLink } from "@/components/ui/Button";
import { listCategories } from "@/lib/catalog";
import "@/components/blocks/content/content.css";

/** A dead end that offers ways out: search is in the header, and the busiest places are one tap away. */
export default function NotFound() {
  return (
    <div className="ds">
      <SiteHeaderConnected />
      <main id="content" className="ds-wrap">
        <div className="ds-notfound">
          <h1>صفحه پیدا نشد</h1>
          <p>نشانی را بررسی کنید، یا از کادر جستجوی بالای صفحه نام محصول را بنویسید. از اینجا هم می‌توانید ادامه دهید:</p>
          <ul className="ds-notfound__links">
            {listCategories().map((c) => (
              <li key={c.slug}>
                <Link href={`/category/${c.slug}`} className="ds-chip">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
          <ButtonLink href="/products">مشاهده همه‌ی محصولات</ButtonLink>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
