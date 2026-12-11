import { preload } from "react-dom";
import { LivingKitchen } from "@/components/features/hero/LivingKitchen";
import { LivingKitchenScene } from "@/components/scenes/LivingKitchenScene";
import { CategoryRail } from "@/components/blocks/home/CategoryRail";
import { ButtonLink } from "@/components/ui/Button";
import "./HomeHero.css";

/**
 * The home page's first screen: a headline and two actions beside a kitchen that comes alive when touched,
 * with the category picker underneath so choosing an appliance never needs a scroll.
 * Copy is placeholder (TODO(client): confirm wording and years of trade).
 */
export function HomeHero() {
  // The headline is the largest text on the page: load its font early so it does not swap and nudge the layout.
  preload("/fonts/Estedad-subset.woff2", { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  preload("/fonts/Vazirmatn-subset.woff2", { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  return (
    <section className="ds ds-dark ds-hero" aria-labelledby="hero-title">
      <div className="ds-wrap ds-hero__grid">
        <div className="ds-hero__copy">
          <h1 id="hero-title" className="ds-hero__title">
            آشپزخانه‌ای که هر روز کار می‌کند
          </h1>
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
          <p className="ds-hero__hint">روی وسایل آشپزخانه بزنید تا روشن شوند.</p>
        </div>

        <div className="ds-hero__scene">
          <LivingKitchen scene={<LivingKitchenScene />} />
        </div>
      </div>
      <div className="ds-wrap ds-hero__rail">
        <CategoryRail />
      </div>
    </section>
  );
}
