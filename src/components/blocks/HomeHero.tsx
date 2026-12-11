import { preload } from "react-dom";
import { kitchenItems } from "@/components/features/hero/kitchen-items";
import { ShopKitchen } from "@/components/features/hero/ShopKitchen";
import { LivingKitchenScene } from "@/components/scenes/LivingKitchenScene";
import { CategoryRail } from "@/components/blocks/home/CategoryRail";
import { ButtonLink } from "@/components/ui/Button";
import "./HomeHero.css";

/**
 * The home page's first screen: a drawn kitchen in which every appliance is a product category. Tapping one lights it
 * and shows what a buyer wants first (models, price range, sizes, two products). The category picker sits underneath,
 * so choosing never needs a scroll. Copy is placeholder (TODO(client): confirm wording and years of trade).
 */
export function HomeHero() {
  // The headline is the largest text on the page: load its font early so it does not swap and nudge the layout.
  preload("/fonts/Estedad-subset.woff2", { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  preload("/fonts/Vazirmatn-subset.woff2", { as: "font", type: "font/woff2", crossOrigin: "anonymous" });

  const items = kitchenItems();
  const labels = Object.fromEntries(items.map((i) => [i.slug, `${i.name}: نمایش مدل‌ها و قیمت`]));

  return (
    <section className="ds ds-dark ds-hero" aria-labelledby="hero-title">
      <div className="ds-wrap ds-hero__grid">
        <ShopKitchen
          scene={<LivingKitchenScene labels={labels} />}
          items={items}
          heading={
            <h1 id="hero-title" className="ds-hero__title">
              آشپزخانه‌ای که هر روز کار می‌کند
            </h1>
          }
          intro={
            <div className="ds-hero__intro">
              <p className="ds-hero__lead">
                سینک، هود، اجاق، فر و یراق‌آلات از فروشگاهی که بیست سال است همین کار را می‌کند. اندازه بگیرید، مدل را انتخاب کنید و قیمت را از خودمان بپرسید.
              </p>
              <div className="ds-hero__actions">
                <ButtonLink href="/products" size="l">
                  مشاهده محصولات
                </ButtonLink>
                <ButtonLink href="/contact" size="l" variant="secondary" icon="phone">
                  تماس با فروشگاه
                </ButtonLink>
              </div>
              <p className="ds-hero__hint">روی هر وسیله بزنید تا مدل‌ها، قیمت و اندازه‌ها را ببینید.</p>
            </div>
          }
        />
      </div>
      <div className="ds-wrap ds-hero__rail">
        <CategoryRail />
      </div>
    </section>
  );
}
