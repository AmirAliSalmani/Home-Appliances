"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import "./Carousel.css";

/**
 * A row that scrolls sideways with CSS scroll-snap. It works with no JavaScript (swipe, trackpad, keyboard scroll);
 * the script only adds the arrow buttons and their disabled state. There is no autoplay: people read at their own pace.
 */
export function Carousel({ label, children }: { label: string; children: ReactNode[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const pos = Math.abs(el.scrollLeft); // negative in RTL in modern browsers
    setEdge({ start: pos < 2, end: pos > max - 2 });
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [measure]);

  const step = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const rtl = getComputedStyle(el).direction === "rtl";
    const delta = el.clientWidth * 0.85 * dir * (rtl ? -1 : 1);
    el.scrollBy({ left: delta, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  const onKey = (e: KeyboardEvent) => {
    const rtl = getComputedStyle(e.currentTarget).direction === "rtl";
    if (e.key === "ArrowLeft") step(rtl ? 1 : -1);
    else if (e.key === "ArrowRight") step(rtl ? -1 : 1);
    else return;
    e.preventDefault();
  };

  return (
    <section className="ds-carousel" aria-roledescription="carousel" aria-label={label}>
      <div className="ds-carousel__controls">
        <button type="button" className="ds-carousel__btn" onClick={() => step(-1)} disabled={edge.start} aria-label="قبلی">
          <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" focusable="false" className="ds-carousel__arrow ds-carousel__arrow--prev">
            <path d="m8 4 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button type="button" className="ds-carousel__btn" onClick={() => step(1)} disabled={edge.end} aria-label="بعدی">
          <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" focusable="false" className="ds-carousel__arrow">
            <path d="m8 4 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
      <ul className="ds-carousel__track" ref={track} onScroll={measure} onKeyDown={onKey} tabIndex={0} aria-label={label}>
        {children.map((child, i) => (
          <li key={i} className="ds-carousel__slide">
            {child}
          </li>
        ))}
      </ul>
    </section>
  );
}
