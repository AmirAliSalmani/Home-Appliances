import type { ReactNode } from "react";
import "./Badge.css";

/** A small neutral label such as "جدید" or "نمونه". Not interactive. */
export function Badge({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "inverse" }) {
  return <span className={`ds-badge ds-badge--${tone}`}>{children}</span>;
}
