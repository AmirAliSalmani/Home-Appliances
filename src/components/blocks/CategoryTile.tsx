import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import type { IconName } from "@/components/ui/icon-paths.generated";
import "./CategoryTile.css";

/**
 * A category entry. On hover and keyboard focus the appliance's live part switches on (the flame, the light, the water),
 * the site's one recurring gesture: things come alive when you reach for them.
 */
export function CategoryTile({ href, name, summary, icon, count, forceOn, featured = false }: { href: string; name: string; summary: string; icon: IconName; count?: string; forceOn?: boolean; featured?: boolean }) {
  return (
    <Link href={href} className={featured ? "ds-tile ds-tile--lead" : "ds-tile"} data-ds-state={forceOn ? "hover" : undefined}>
      <Icon name={icon} size={featured ? 80 : 48} className="ds-tile__icon" />
      <span className="ds-tile__name">{name}</span>
      <span className="ds-tile__summary">{summary}</span>
      {count && <span className="ds-tile__count">{count}</span>}
    </Link>
  );
}
