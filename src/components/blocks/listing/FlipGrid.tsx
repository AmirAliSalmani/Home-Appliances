"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { useMotionAllowed } from "@/lib/use-motion-allowed";

/**
 * A grid whose cards glide to their new place when the list changes (the "FLIP" technique: measure where each card
 * was, let the browser lay out the new list, then play the difference back as a transform). Cards are matched by
 * `data-flip`. New cards fade in; cards that leave simply disappear. Only transform and opacity are animated.
 */
export function FlipGrid({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLUListElement>(null);
  const before = useRef<Map<string, DOMRect>>(new Map());
  const allowed = useMotionAllowed();

  useLayoutEffect(() => {
    const grid = ref.current;
    if (!grid) return;
    const items = [...grid.children] as HTMLElement[];
    const previous = before.current;
    const next = new Map<string, DOMRect>();
    for (const el of items) {
      const id = el.dataset.flip;
      if (!id) continue;
      const rect = el.getBoundingClientRect();
      next.set(id, rect);
      if (!allowed || previous.size === 0) continue;
      const was = previous.get(id);
      if (was) {
        const dx = was.left - rect.left;
        const dy = was.top - rect.top;
        if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
          el.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "none" }], { duration: 320, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
        }
      } else {
        el.animate([{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], { duration: 320, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
      }
    }
    before.current = next;
  });

  return (
    <ul ref={ref} className={className}>
      {children}
    </ul>
  );
}
