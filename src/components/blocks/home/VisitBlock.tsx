import { OpenNow } from "@/components/features/home/OpenNow";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/lib/site";
import "./VisitBlock.css";

/** How to reach the shop: address, hours with a live open/closed mark, one-tap call. TODO(client): real address, and map links once coordinates exist. */
export function VisitBlock() {
  return (
    <section className="ds-section ds-visit" aria-labelledby="home-visit">
      <div className="ds-wrap ds-visit__grid">
        <div className="ds-visit__text">
          <h2 id="home-visit" className="ds-section__title">
            به فروشگاه بیایید
          </h2>
          <p>{site.contact.address}</p>
          <p>
            <OpenNow rule={site.contact.openingRule} />
          </p>
          <p>{site.contact.hours}</p>
        </div>
        <div className="ds-visit__actions">
          <ButtonLink href={`tel:${site.contact.phoneHref}`} size="l" icon="phone">
            <span dir="ltr">{site.contact.phoneDisplay}</span>
          </ButtonLink>
          <ButtonLink href="/contact" size="l" variant="secondary">
            نشانی و درخواست مشاوره
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
