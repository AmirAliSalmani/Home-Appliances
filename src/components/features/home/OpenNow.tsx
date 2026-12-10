"use client";

import { useSyncExternalStore } from "react";
import { isOpenNow, type OpeningRule } from "@/lib/hours";
import "./OpenNow.css";

const subscribe = (onChange: () => void) => {
  const t = window.setInterval(onChange, 60_000);
  return () => window.clearInterval(t);
};

/**
 * "Open now" / "Closed now", computed from the opening rule in the shop's time zone.
 * Nothing is rendered on the server or during hydration, so the page never shows a wrong answer and never mismatches.
 */
export function OpenNow({ rule }: { rule: OpeningRule }) {
  const open = useSyncExternalStore(
    subscribe,
    () => (isOpenNow(new Date(), rule) ? "open" : "closed"),
    () => "unknown",
  );
  if (open === "unknown") return <span className="ds-opennow" aria-hidden="true" />;
  return (
    <span className="ds-opennow" data-open={open === "open"} role="status">
      <span className="ds-opennow__dot" aria-hidden="true" />
      {open === "open" ? "اکنون باز است" : "اکنون بسته است"}
    </span>
  );
}
