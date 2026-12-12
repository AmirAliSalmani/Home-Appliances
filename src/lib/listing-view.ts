import { listCategories, queryProducts, type Product } from "@/lib/catalog";
import { buildFacetGroups, facetDefs, filterByFacets, sanitizeSelection, type FacetGroup, type Selection } from "@/lib/catalog/facets";
import { multiParams, PAGE_SIZE, parseListingParams, type ListingState, type RawParams } from "@/lib/listing";

export interface ListingView {
  state: ListingState;
  groups: FacetGroup[];
  /** Products after filtering and sorting, before paging. */
  total: number;
  pages: number;
  items: Product[];
  /** One entry per switched-on option, for the chips above the list. */
  active: { key: string; value: string; label: string }[];
  /** For an empty result: what the shopper would get by dropping one filter. */
  relaxations: { key: string; value: string; label: string; count: number }[];
}

/** Everything a listing page needs, worked out from the URL. Pure, so it is easy to test. */
export function resolveListing(categorySlug: string | undefined, params: RawParams, text?: string): ListingView {
  const categories = listCategories();
  const defs = facetDefs(categorySlug, categories);
  const { sort, page: wantedPage } = parseListingParams(params);
  const scope = queryProducts({ categorySlug, sort, text });
  const selection: Selection = sanitizeSelection(multiParams(params), scope, defs);

  const filtered = filterByFacets(scope, defs, selection);
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const page = Math.min(wantedPage, pages);
  const groups = buildFacetGroups(scope, defs, selection);

  const active = groups.flatMap((g) => g.options.filter((o) => o.selected).map((o) => ({ key: g.key, value: o.value, label: `${g.label}: ${o.label}` })));
  const relaxations =
    filtered.length === 0
      ? active
          .map((a) => {
            const rest = { ...selection, [a.key]: (selection[a.key] ?? []).filter((v) => v !== a.value) };
            return { ...a, count: filterByFacets(scope, defs, rest).length };
          })
          .filter((r) => r.count > 0)
          .sort((x, y) => y.count - x.count)
      : [];

  return {
    state: { q: text, selection, sort, page },
    groups,
    total: filtered.length,
    pages,
    items: filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    active,
    relaxations,
  };
}
