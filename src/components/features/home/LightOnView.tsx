"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * On devices that cannot hover, switches each category tile "on" once as it scrolls into view, so touch
 * visitors see the same living detail that mouse visitors get from hovering. Nothing runs under reduced motion.
 */
export function LightOnView({ children, className }: { children: ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (!window.matchMedia("(hover: none)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          io.unobserve(e.target);
          const tile = e.target as HTMLElement;
          tile.dataset.dsState = "hover";
          window.setTimeout(() => delete tile.dataset.dsState, 1800);
        }
      },
      { threshold: 0.7 },
    );
    el.querySelectorAll(".ds-tile").forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
