"use client";

import { useRouter } from "next/navigation";
import { useTransition, type ReactNode } from "react";

/**
 * Wraps a listing so a click on any filter, sort or page link updates the list in place instead of reloading.
 * The links are real links (they work without JavaScript and can be shared); here we only take over the click,
 * keep the scroll position, and mark the list as busy while the new result arrives.
 */
export function ListingFrame({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [pending, start] = useTransition();

  return (
    <div
      className="ds-listing"
      data-pending={pending || undefined}
      onClick={(e) => {
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        const link = (e.target as Element).closest<HTMLAnchorElement>("a[data-listing]");
        if (!link) return;
        e.preventDefault();
        start(() => router.push(link.getAttribute("href") ?? "", { scroll: false }));
      }}
    >
      {children}
    </div>
  );
}
