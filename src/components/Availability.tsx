import type { Availability as A } from "@/lib/catalog";

const labels: Record<A, string> = {
  "in-stock": "موجود",
  "on-order": "سفارشی",
  "out-of-stock": "ناموجود",
};

export function AvailabilityBadge({ value }: { value: A }) {
  return <span className={`badge badge--${value}`}>{labels[value]}</span>;
}

export const availabilityLabels = labels;
