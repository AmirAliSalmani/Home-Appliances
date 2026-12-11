"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type ReactNode } from "react";
import type { KitchenItem } from "./kitchen-items";
import "./ShopKitchen.css";

/** Which part of the drawing lights up for a category. Categories without a live part (cabinets, handles) just glow. */
const LIVE: Record<string, "hood" | "flame" | "tap" | "oven"> = { hoods: "hood", cooktops: "flame", sinks: "tap", faucets: "tap", ovens: "oven" };

/** How long the appliance stays lit before the shopper is taken to its products: long enough to see it come alive. */
const LIGHT_MS = 700;

/**
 * The interactive layer of the home hero. The drawing (server HTML) arrives as `scene`; every item in it is a real button
 * for one category. Choosing one lights that appliance and, a moment later, opens the category's page, so the gesture
 * that delights is also the shortest path to buying. With reduced motion the page opens at once.
 */
export function ShopKitchen({ scene, items, heading, intro }: { scene: ReactNode; items: KitchenItem[]; heading: ReactNode; intro: ReactNode }) {
  const router = useRouter();
  const [active, setActive] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const item = items.find((i) => i.slug === active) ?? null;
  const live = active ? LIVE[active] : undefined;

  useEffect(() => () => window.clearTimeout(timer.current), []);

  // Coming back with the browser's back button must not show the old selection.
  useEffect(() => {
    const reset = (e: PageTransitionEvent) => e.persisted && setActive(null);
    window.addEventListener("pageshow", reset);
    return () => window.removeEventListener("pageshow", reset);
  }, []);

  const choose = (slug: string) => {
    const target = items.find((i) => i.slug === slug);
    if (!target) return;
    window.clearTimeout(timer.current);
    setActive(slug);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    timer.current = window.setTimeout(() => router.push(target.href), reduced ? 0 : LIGHT_MS);
  };

  const onClick = (e: MouseEvent) => {
    const hit = (e.target as Element).closest<SVGElement>("[data-hit]");
    if (hit) choose(hit.dataset.hit!);
  };

  const onKeyDown = (e: KeyboardEvent) => {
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
        {item ? <p className="ds-kitchen__going">در حال رفتن به {item.name}…</p> : intro}
      </div>
    </div>
  );
}
