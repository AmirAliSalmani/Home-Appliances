import Link from "next/link";
import { formatNumber } from "@/lib/persian";
import "./Pagination.css";

type Props = {
  page: number;
  pageCount: number;
  /** Builds the URL of a page, so the component works with any route and keeps filters in the query. */
  href: (page: number) => string;
};

/** Pages to show: first, last, and a window around the current page, with gaps marked as null. */
export function pageWindow(page: number, count: number): (number | null)[] {
  const keep = new Set([1, count, page - 1, page, page + 1].filter((p) => p >= 1 && p <= count));
  const sorted = [...keep].sort((a, b) => a - b);
  const out: (number | null)[] = [];
  let previous = 0;
  sorted.forEach((p) => {
    if (previous && p - previous > 1) out.push(null);
    previous = p;
    out.push(p);
  });
  return out;
}

/** Real links, so it works without JavaScript and every page can be crawled. */
export function Pagination({ page, pageCount, href }: Props) {
  if (pageCount <= 1) return null;
  return (
    <nav aria-label="صفحه‌بندی" className="ds-pagination">
      {page > 1 ? (
        <Link href={href(page - 1)} rel="prev" className="ds-pagination__step">
          قبلی
        </Link>
      ) : (
        <span className="ds-pagination__step" aria-disabled="true">
          قبلی
        </span>
      )}
      <ol className="ds-pagination__list">
        {pageWindow(page, pageCount).map((p, i) =>
          p === null ? (
            <li key={`gap-${i}`} className="ds-pagination__gap" aria-hidden="true">
              …
            </li>
          ) : (
            <li key={p}>
              <Link
                href={href(p)}
                className="ds-pagination__page"
                aria-current={p === page ? "page" : undefined}
                aria-label={`صفحه ${formatNumber(p)}`}
              >
                {formatNumber(p)}
              </Link>
            </li>
          ),
        )}
      </ol>
      {page < pageCount ? (
        <Link href={href(page + 1)} rel="next" className="ds-pagination__step">
          بعدی
        </Link>
      ) : (
        <span className="ds-pagination__step" aria-disabled="true">
          بعدی
        </span>
      )}
    </nav>
  );
}
