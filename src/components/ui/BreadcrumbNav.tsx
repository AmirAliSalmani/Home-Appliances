import Link from "next/link";
import "./BreadcrumbNav.css";

export type CrumbItem = { name: string; path: string };

/** Where you are, as a list of links. The last item is the current page and is not a link. */
export function BreadcrumbNav({ items }: { items: CrumbItem[] }) {
  return (
    <nav aria-label="مسیر صفحه" className="ds-crumbs">
      <ol className="ds-crumbs__list">
        {items.map((c, i) => {
          const last = i === items.length - 1;
          return (
            <li key={c.path} className="ds-crumbs__item">
              {last ? (
                <span aria-current="page">{c.name}</span>
              ) : (
                <Link href={c.path} className="ds-crumbs__link">
                  {c.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
