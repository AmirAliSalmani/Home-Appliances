"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import "./ProductGallery.css";

export type Slide = { id: string; label: string; node: ReactNode };

/**
 * The product's pictures and drawings in one swipeable strip (CSS scroll-snap, so touch, trackpad and keyboard scrolling work
 * natively), with a thumbnail for each slide, arrow buttons and the left and right arrow keys. The first slide is rendered by the
 * server and is the page's main image; the others are drawings (sizes, installation) or further photographs.
 */
export function ProductGallery({ label, slides }: { label: string; slides: Slide[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);

  const go = useCallback((i: number) => {
    const el = track.current?.children[i] as HTMLElement | undefined;
    el?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "nearest", inline: "start" });
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        const best = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (best) setIndex([...el.children].indexOf(best.target));
      },
      { root: el, threshold: [0.6] },
    );
    [...el.children].forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  function onKeyDown(e: KeyboardEvent<HTMLElement>) {
    // Right arrow goes to the previous slide in right-to-left layouts, as on a printed page.
    const rtl = getComputedStyle(e.currentTarget).direction === "rtl";
    const forward = (e.key === "ArrowLeft" && rtl) || (e.key === "ArrowRight" && !rtl);
    const back = (e.key === "ArrowRight" && rtl) || (e.key === "ArrowLeft" && !rtl);
    if (forward && index < slides.length - 1) {
      e.preventDefault();
      go(index + 1);
    } else if (back && index > 0) {
      e.preventDefault();
      go(index - 1);
    }
  }

  return (
    <section className="ds-gallery" aria-roledescription="carousel" aria-label={label} onKeyDown={onKeyDown}>
      <ul className="ds-gallery__track" ref={track} tabIndex={0} aria-label="تصاویر و نقشه‌ها">
        {slides.map((s, i) => (
          <li key={s.id} className="ds-gallery__slide" aria-roledescription="slide" aria-label={`${s.label}، ${i + 1} از ${slides.length}`}>
            {s.node}
          </li>
        ))}
      </ul>
      {slides.length > 1 && (
        <ul className="ds-gallery__thumbs" aria-label="انتخاب تصویر">
          {slides.map((s, i) => (
            <li key={s.id}>
              <button type="button" className="ds-gallery__thumb" aria-current={i === index ? "true" : undefined} onClick={() => go(i)}>
                {s.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
