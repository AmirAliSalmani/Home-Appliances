"use client";

import Link from "next/link";
import { useState, type KeyboardEvent, type MouseEvent, type ReactNode } from "react";
import { ButtonLink } from "@/components/ui/Button";
import type { KitchenItem } from "./kitchen-items";
import "./ShopKitchen.css";

/** Which appliance of the drawing lights up for the selected category: the hero's one gesture, now tied to shopping. */
const LIVE: Record<string, "hood" | "flame" | "tap" | "oven"> = { hoods: "hood", cooktops: "flame", sinks: "tap", faucets: "tap", ovens: "oven" };

/**
 * The interactive layer of the home hero. The drawing (server HTML) arrives as `scene`; every appliance in it is a real
 * button for one category. Choosing one lights that appliance and replaces the intro text with what a buyer wants to know:
 * how many models, the price range, the sizes, two products to open, and where to go next.
 */
export function ShopKitchen({ scene, items, heading, intro }: { scene: ReactNode; items: KitchenItem[]; heading: ReactNode; intro: ReactNode }) {
  const [active, setActive] = useState<string | null>(null);
  const item = items.find((i) => i.slug === active) ?? null;
  const live = active ? LIVE[active] : undefined;

  const choose = (slug: string) => setActive((current) => (current === slug ? null : slug));

  const onClick = (e: MouseEvent) => {
    const hit = (e.target as Element).closest<SVGElement>("[data-hit]");
    if (hit) choose(hit.dataset.hit!);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape") return setActive(null);
    if (e.key !== "Enter" && e.key !== " ") return;
    const hit = (e.target as Element).closest<SVGElement>("[data-hit]");
    if (!hit) return;
    e.preventDefault();
    choose(hit.dataset.hit!);
  };

  const on = (key: string) => (live === key ? "on" : "off");

  return (
    <div
      className="ds-kitchen"
      data-active={active ?? undefined}
      data-hood={on("hood")}
      data-flame={on("flame")}
      data-tap={on("tap")}
      data-oven={on("oven")}
      data-touched={active ? "true" : undefined}
    >
      <div className="ds-hero__heading">{heading}</div>

      <div className="ds-kitchen__stage" onClick={onClick} onKeyDown={onKeyDown}>
        {scene}
      </div>

      <div className="ds-hero__region" aria-live="polite">
        {item ? (
          <section className="ds-shop" aria-labelledby="shop-name">
            <div className="ds-shop__head">
              <h2 id="shop-name" className="ds-shop__name">
                {item.name}
              </h2>
              <button type="button" className="ds-shop__close" onClick={() => setActive(null)} aria-label="بستن">
                ×
              </button>
            </div>
            <dl className="ds-shop__facts">
              <div>
                <dt>مدل‌ها</dt>
                <dd>{item.stock}</dd>
              </div>
              {item.price && (
                <div>
                  <dt>قیمت</dt>
                  <dd>{item.price}</dd>
                </div>
              )}
              {item.widths && (
                <div>
                  <dt>عرض</dt>
                  <dd>{item.widths}</dd>
                </div>
              )}
            </dl>
            {item.products.length > 0 && (
              <ul className="ds-shop__products">
                {item.products.map((p) => (
                  <li key={p.slug}>
                    <Link href={p.href} className="ds-shop__product">
                      <span>{p.name}</span>
                      <span className="ds-shop__price">{p.price}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            <div className="ds-shop__actions">
              <ButtonLink href={item.href} size="m">
                مشاهده همه مدل‌ها
              </ButtonLink>
              {item.fitHref && (
                <ButtonLink href={item.fitHref} size="m" variant="secondary">
                  بررسی جا شدن
                </ButtonLink>
              )}
            </div>
          </section>
        ) : (
          intro
        )}
      </div>
    </div>
  );
}
