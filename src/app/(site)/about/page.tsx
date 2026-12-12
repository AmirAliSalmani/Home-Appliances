import type { Metadata } from "next";
import Link from "next/link";
import { PageBand } from "@/components/blocks/PageBand";
import { ButtonLink } from "@/components/ui/Button";
import { listCategories } from "@/lib/catalog";
import { formatNumber } from "@/lib/persian";
import { site } from "@/lib/site";
import "@/components/blocks/content/content.css";

export const metadata: Metadata = {
  title: "درباره‌ی فروشگاه",
  description: `بیش از ${formatNumber(site.yearsInBusiness)} سال فروش سینک، هود، فر، اجاق، شیرآلات، یراق‌آلات و ورق MDF با مشاوره و ارسال به سراسر کشور.`,
  alternates: { canonical: "/about" },
};

/** TODO(client): replace this text with the owner's own story, names and photographs. Only facts the owner confirmed are stated here. */
export default function AboutPage() {
  return (
    <>
      <PageBand
        crumbs={[
          { name: "خانه", path: "/" },
          { name: "درباره‌ی ما", path: "/about" },
        ]}
        title="درباره‌ی فروشگاه"
        intro={[`بیش از ${formatNumber(site.yearsInBusiness)} سال است که آشپزخانه‌ها را با ما می‌سازند.`]}
      />
      <div className="ds-wrap ds-pagebody ds-article">
        <div className="ds-prose">
          <p>
            ما یک فروشگاه حضوری هستیم که بیش از {formatNumber(site.yearsInBusiness)} سال سینک، هود، فر، اجاق، شیرآلات، یراق‌آلات کابینت و ورق MDF می‌فروشد. این سایت همان پیشخوان است، با اندازه‌ی دقیق هر کالا و امکان درخواست قیمت از هر جای کشور.
          </p>
          <h2>چطور کار می‌کنیم</h2>
          <p>
            پیش از فروش اندازه می‌گیریم. کالایی که در کابینت شما جا نشود، هر قدر خوب باشد، خرید خوبی نیست. به همین دلیل ابزارهای <Link href="/tools">اندازه‌گیری و برآورد</Link> ساخته‌ایم تا پیش از تماس هم بتوانید جا شدن و مقدار لازم را بسنجید.
          </p>
          <p>
            قیمت و موجودی را پیش از ارسال با شما هماهنگ می‌کنیم، کالای سنگین را بسته‌بندی و به سراسر کشور ارسال می‌کنیم و درباره‌ی نصب راهنمایی می‌دهیم.
          </p>
          <h2>چه می‌فروشیم</h2>
          <ul>
            {listCategories().map((c) => (
              <li key={c.slug}>
                <Link href={`/category/${c.slug}`}>{c.name}</Link>
              </li>
            ))}
          </ul>
          <p>
            <ButtonLink href="/contact" variant="secondary">
              نشانی و تماس
            </ButtonLink>
          </p>
        </div>
        <aside className="ds-article__aside" aria-label="خلاصه">
          <h2>در یک نگاه</h2>
          <ul>
            <li>{formatNumber(site.yearsInBusiness)} سال سابقه</li>
            <li>ارسال به سراسر کشور</li>
            <li>مشاوره‌ی تلفنی و حضوری</li>
          </ul>
        </aside>
      </div>
    </>
  );
}
