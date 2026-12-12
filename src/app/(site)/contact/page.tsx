import type { Metadata } from "next";
import { PageBand } from "@/components/blocks/PageBand";
import { OpenNow } from "@/components/features/home/OpenNow";
import { ContactForm } from "@/components/features/contact/ContactForm";
import { ButtonLink } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import type { RawParams } from "@/lib/listing";
import { site } from "@/lib/site";
import "@/components/blocks/content/content.css";

export const metadata: Metadata = {
  title: "تماس با ما و نشانی فروشگاه",
  description: "نشانی، تلفن و ساعت کار فروشگاه. برای قیمت، موجودی و مشاوره درخواست ثبت کنید.",
  alternates: { canonical: "/contact" },
};

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function ContactPage({ searchParams }: { searchParams: Promise<RawParams> }) {
  const raw = await searchParams;
  const sku = one(raw.sku)?.slice(0, 40);
  const name = one(raw.name)?.slice(0, 120);
  const notify = one(raw.notify) === "1";
  const defaultMessage =
    sku && name
      ? notify
        ? `سلام، «${name}» (کد ${sku}) ناموجود است. وقتی موجود شد به من خبر بدهید.`
        : `سلام، درباره «${name}» (کد ${sku}) می‌خواهم قیمت و موجودی را بدانم.`
      : "";
  const maps = Object.entries({ نشان: site.contact.maps.neshan, بلد: site.contact.maps.balad, "گوگل مپ": site.contact.maps.google }).filter(([, href]) => href);

  return (
    <>
      <PageBand
        crumbs={[
          { name: "خانه", path: "/" },
          { name: "تماس با ما", path: "/contact" },
        ]}
        title="تماس با ما"
        intro={["زنگ بزنید، به فروشگاه بیایید یا درخواست بگذارید. پاسخ قیمت و موجودی را همان روز می‌دهیم."]}
        icon="phone"
      />
      <div className="ds-wrap ds-pagebody ds-contact">
        <section className="ds-contact__visit" aria-labelledby="contact-where">
          <h2 id="contact-where" className="ds-content__h2">
            فروشگاه
          </h2>
          <ButtonLink href={`tel:${site.contact.phoneHref}`} prefetch={false} size="l" icon="phone">
            <span dir="ltr">{site.contact.phoneDisplay}</span>
          </ButtonLink>
          <dl className="ds-contact__facts">
            <div>
              <dt>نشانی</dt>
              <dd>{site.contact.address}</dd>
            </div>
            <div>
              <dt>ساعت کار</dt>
              <dd>
                {site.contact.hours}
                <br />
                <OpenNow rule={site.contact.openingRule} />
              </dd>
            </div>
          </dl>
          {maps.length > 0 && (
            <ul className="ds-contact__maps" aria-label="مسیریابی">
              {maps.map(([label, href]) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="ds-contact__ask" aria-labelledby="contact-ask">
          <h2 id="contact-ask" className="ds-content__h2">
            درخواست قیمت و مشاوره
          </h2>
          <p>شماره تماس و درخواستتان را بنویسید تا با شما تماس بگیریم. نیازی به ثبت‌نام نیست.</p>
          <ContactForm sku={sku} defaultMessage={defaultMessage} />
        </section>
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "HomeGoodsStore",
          name: site.name,
          telephone: site.contact.phoneHref,
          url: site.url,
        }}
      />
    </>
  );
}
