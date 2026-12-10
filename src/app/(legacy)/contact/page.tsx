import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/legacy/ui/Breadcrumbs";
import { InquiryForm } from "@/components/legacy/blocks/InquiryForm";
import { site } from "@/lib/site";
import type { RawParams } from "@/lib/listing";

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
  const defaultMessage = sku && name ? `سلام، درباره «${name}» (کد ${sku}) می‌خواهم قیمت و موجودی را بدانم.` : "";

  return (
    <div className="wrap page">
      <Breadcrumbs items={[{ name: "خانه", path: "/" }, { name: "تماس با ما", path: "/contact" }]} />
      <h1>تماس با ما</h1>
      <div className="contact">
        <section aria-labelledby="where">
          <h2 id="where">فروشگاه</h2>
          <dl className="facts facts--stack">
            <div>
              <dt>نشانی</dt>
              <dd>{site.contact.address}</dd>
            </div>
            <div>
              <dt>تلفن</dt>
              <dd>
                <a href={`tel:${site.contact.phoneHref}`} dir="ltr">
                  {site.contact.phoneDisplay}
                </a>
              </dd>
            </div>
            <div>
              <dt>ساعت کار</dt>
              <dd>{site.contact.hours}</dd>
            </div>
          </dl>
          {/* TODO(client): add Neshan, Balad and Google Maps links once the exact location is confirmed. */}
        </section>
        <section aria-labelledby="ask">
          <h2 id="ask">درخواست قیمت و مشاوره</h2>
          <p>شماره تماس و درخواست خود را بنویسید تا با شما تماس بگیریم.</p>
          <InquiryForm sku={sku} defaultMessage={defaultMessage} />
        </section>
      </div>
    </div>
  );
}
