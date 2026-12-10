import { CategoryTile } from "@/components/blocks/CategoryTile";
import { LightOnView } from "@/components/features/home/LightOnView";
import type { IconName } from "@/components/ui/icon-paths.generated";
import { listCategories, queryProducts } from "@/lib/catalog";
import { formatNumber } from "@/lib/persian";
import "./CategoryShowcase.css";

const ICON: Record<string, IconName> = {
  sinks: "sink",
  hoods: "hood",
  ovens: "oven",
  cooktops: "cooktop",
  faucets: "faucet",
  hardware: "hardware",
  mdf: "mdf",
};

/**
 * Seven categories in an uneven grid: the first is large, the rest follow. Each tile switches its appliance's
 * live part on when touched. On touch screens, where nothing hovers, each tile does it once as it scrolls into view.
 */
export function CategoryShowcase() {
  const categories = listCategories();
  return (
    <section className="ds-section" aria-labelledby="home-cats">
      <div className="ds-wrap">
        <h2 id="home-cats" className="ds-section__title">
          هر چه آشپزخانه لازم دارد
        </h2>
        <LightOnView className="ds-cats">
          {categories.map((c, i) => (
            <div key={c.slug} className={`ds-cats__cell${i === 0 ? " ds-cats__cell--lead" : ""}`}>
              <CategoryTile
                href={`/category/${c.slug}`}
                name={c.name}
                summary={c.summary}
                icon={ICON[c.slug] ?? "sink"}
                count={`${formatNumber(queryProducts({ categorySlug: c.slug }).length)} محصول`}
                featured={i === 0}
              />
            </div>
          ))}
        </LightOnView>
      </div>
    </section>
  );
}
