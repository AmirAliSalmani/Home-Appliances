"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Dialog } from "@/components/ui/Dialog";
import "./SiteHeader.css";

export type NavLeaf = { label: string; href: string; description?: string };
export type NavItem = { label: string; href: string; children?: NavLeaf[] };

type Props = {
  brand: ReactNode;
  items: NavItem[];
  /** The search field. Sits in the bar on desktop and on its own row under the bar on phones. */
  search?: ReactNode;
  /** Small icon-sized actions such as the saved list. Always in the bar. */
  actions?: ReactNode;
  /** Paths whose first section is a dark hero: there the header sits transparent on top until the page scrolls, then becomes solid. */
  overHeroOnPaths?: string[];
  /** Text of the mobile menu button. */
  menuLabel?: string;
  /** Accessible name of the main navigation. Give it a distinct name if two navigations ever share a page. */
  navLabel?: string;
};

/**
 * The site header. Compacts once the page scrolls (an IntersectionObserver on a sentinel, so there is no scroll handler),
 * opens category menus as buttons (never hover-only), and uses a drawer on small screens.
 */
export function SiteHeader({ brand, items, search, actions, overHeroOnPaths = [], menuLabel = "منو", navLabel = "منوی اصلی" }: Props) {
  const sentinel = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLElement>(null);
  const [compact, setCompact] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);
  const [drawer, setDrawer] = useState(false);
  const base = useId();
  const pathname = usePathname();
  const overHero = overHeroOnPaths.includes(pathname);

  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setCompact(!entry?.isIntersecting), { rootMargin: "48px 0px 0px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Escape and clicks outside close an open menu.
  useEffect(() => {
    if (!openId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenId(null);
    };
    const onPointer = (e: PointerEvent) => {
      if (bar.current && !bar.current.contains(e.target as Node)) setOpenId(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [openId]);

  return (
    <>
      <div ref={sentinel} className="ds-header__sentinel" aria-hidden="true" />
      <header
        ref={bar}
        className="ds-header"
        data-compact={compact ? "true" : undefined}
        data-over-hero={overHero && !compact ? "true" : undefined}
      >
        <div className="ds-wrap ds-header__row">
          <div className="ds-header__brand">{brand}</div>

          <nav className="ds-header__nav" aria-label={navLabel}>
            <ul className="ds-header__list">
              {items.map((item) => {
                const id = `${base}-${item.href}`;
                const open = openId === id;
                return (
                  <li key={item.href} className="ds-header__li">
                    {item.children?.length ? (
                      <>
                        <button
                          type="button"
                          className="ds-header__link"
                          aria-expanded={open}
                          aria-controls={`${id}-panel`}
                          onClick={() => setOpenId(open ? null : id)}
                        >
                          {item.label}
                          <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" focusable="false" className="ds-header__chev">
                            <path d="m5 8 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </button>
                        <div id={`${id}-panel`} className="ds-header__mega" hidden={!open}>
                          <ul className="ds-header__mega-list">
                            {item.children.map((c) => (
                              <li key={c.href}>
                                <Link href={c.href} className="ds-header__mega-link" onClick={() => setOpenId(null)}>
                                  <span className="ds-header__mega-name">{c.label}</span>
                                  {c.description && <span className="ds-header__mega-desc">{c.description}</span>}
                                </Link>
                              </li>
                            ))}
                          </ul>
                          <Link href={item.href} className="ds-header__mega-all" onClick={() => setOpenId(null)}>
                            همه‌ی {item.label}
                          </Link>
                        </div>
                      </>
                    ) : (
                      <Link href={item.href} className="ds-header__link">
                        {item.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          {search && <div className="ds-header__search">{search}</div>}

          <div className="ds-header__actions">{actions}</div>

          <button type="button" className="ds-header__menu-button" onClick={() => setDrawer(true)} aria-haspopup="dialog">
            <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" focusable="false">
              <path d="M3 6h14M3 10h14M3 14h14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            {menuLabel}
          </button>
        </div>
      </header>

      <Dialog open={drawer} onClose={() => setDrawer(false)} title="منوی سایت" variant="drawer">
        <nav aria-label="منوی موبایل">
          <ul className="ds-mobile-nav">
            {items.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="ds-mobile-nav__link" onClick={() => setDrawer(false)}>
                  {item.label}
                </Link>
                {item.children && (
                  <ul className="ds-mobile-nav__sub">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} className="ds-mobile-nav__link" onClick={() => setDrawer(false)}>
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </Dialog>
    </>
  );
}
