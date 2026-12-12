import type { ReactNode } from "react";
import { PageBand } from "@/components/blocks/PageBand";
import { ButtonLink } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import type { IconName } from "@/components/ui/icon-paths.generated";
import { breadcrumbJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";
import "./tools.css";

/** The frame every tool shares: the page band, the tool, an explanation of the method, and one place to ask the shop. */
export function ToolPage({ path, title, intro, icon, children, method }: { path: string; title: string; intro: string[]; icon: IconName; children: ReactNode; method: ReactNode }) {
  const crumbs = [
    { name: "خانه", path: "/" },
    { name: "ابزارها", path: "/tools" },
    { name: title, path },
  ];
  return (
    <>
      <PageBand crumbs={crumbs} title={title} intro={intro} icon={icon} />
      <div className="ds-wrap ds-pagebody ds-toolpage">
        {children}
        <section className="ds-toolpage__method" aria-labelledby="tool-method">
          <h2 id="tool-method" className="ds-tool__h2">
            این عدد از کجا می‌آید؟
          </h2>
          {method}
        </section>
        <div className="ds-toolpage__ask">
          <p>مطمئن نیستید؟ اندازه‌ها را با ما در میان بگذارید.</p>
          <ButtonLink href={`tel:${site.contact.phoneHref}`} prefetch={false} icon="phone" variant="secondary">
            تماس با فروشگاه
          </ButtonLink>
        </div>
      </div>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
    </>
  );
}
