import type { FacetGroup } from "@/lib/catalog/facets";
import { listingHref, toggleOption, type ListingState } from "@/lib/listing";
import { formatNumber } from "@/lib/persian";

type Props = {
  groups: FacetGroup[];
  state: ListingState;
  basePath: string;
};

/** The filters as a list of links, one group per property. Each option is a link to the list with it switched on or off. */
export function FilterPanel({ groups, state, basePath }: Props) {
  const anyChosen = groups.some((g) => g.options.some((o) => o.selected));
  return (
    <div className="ds-filters">
      {groups.map((group, index) => {
        const chosen = group.options.some((o) => o.selected);
        return (
          <details key={group.key} className="ds-filters__group" open={chosen || (index < 2 && !anyChosen) || undefined}>
            <summary className="ds-filters__summary">
              <span>{group.label}</span>
              <span className="ds-filters__caret" aria-hidden="true" />
            </summary>
            <ul className="ds-filters__list">
              {group.options.map((o) => (
                <li key={o.value}>
                  <a
                    href={listingHref(basePath, toggleOption(state, group.key, o.value))}
                    data-listing="filter"
                    className="ds-filters__option"
                    aria-current={o.selected ? "true" : undefined}
                    data-empty={o.count === 0 && !o.selected ? "true" : undefined}
                  >
                    <span className="ds-filters__box" aria-hidden="true" />
                    <span className="ds-filters__label">{o.label}</span>
                    <span className="ds-filters__count ds-num">{formatNumber(o.count)}</span>
                  </a>
                </li>
              ))}
            </ul>
          </details>
        );
      })}
    </div>
  );
}
