"use client";

import { useEffect, useSyncExternalStore } from "react";

const noop = () => () => {};

/**
 * Keeps a tool's inputs in the address bar so a result can be shared or bookmarked. It only rewrites the current history entry,
 * never navigates, so typing never reloads anything. `shareUrl` is empty until the page is in the browser.
 */
export function useUrlState(params: Record<string, string | undefined>) {
  const origin = useSyncExternalStore(
    noop,
    () => window.location.origin,
    () => "",
  );
  const query = Object.entries(params)
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}=${encodeURIComponent(v as string)}`)
    .join("&");
  useEffect(() => {
    window.history.replaceState(null, "", query ? `?${query}` : window.location.pathname);
  }, [query]);
  return { shareUrl: origin ? `${origin}${window.location.pathname}${query ? `?${query}` : ""}` : "" };
}
