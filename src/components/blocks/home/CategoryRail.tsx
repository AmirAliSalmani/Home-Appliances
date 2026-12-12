import { CategoryTile } from "@/components/blocks/CategoryTile";
import { LightOnView } from "@/components/features/home/LightOnView";
import { categoryIconName } from "@/components/ui/category-icon-name";
import { listCategories, queryProducts } from "@/lib/catalog";
import { formatNumber } from "@/lib/persian";
import "./CategoryRail.css";

/**
 * The appliance picker, part of the first screen: every category in one row, reachable without scrolling.
 * On desktop the seven tiles share the width; on phones they scroll sideways with the next tile peeking in.
 * Each tile switches its appliance's live part on when touched; touch screens get it once as a tile scrolls into view.
 */
export function CategoryRail() {
  const categories = listCategories();
  return (
    <nav className="ds-rail" aria-labelledby="home-cats">
      <h2 id="home-cats" className="ds-visually-hidden">
        دسته‌بندی محصولات
      </h2>
      <LightOnView className="ds-rail__list">
        {categories.map((c) => (
          <CategoryTile
            key={c.slug}
            href={`/category/${c.slug}`}
            name={c.name}
            summary={c.summary}
            icon={categoryIconName(c.slug)}
            count={`${formatNumber(queryProducts({ categorySlug: c.slug }).length)} محصول`}
            compact
          />
        ))}
      </LightOnView>
    </nav>
  );
}
