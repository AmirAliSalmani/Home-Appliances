import "./StockStatus.css";

export type StockState = "in-stock" | "on-order" | "out-of-stock";

const labels: Record<StockState, string> = {
  "in-stock": "موجود",
  "on-order": "سفارشی",
  "out-of-stock": "ناموجود",
};

/**
 * Availability with a shape as well as a colour: a lit dot (in stock, the "on" colour),
 * a half dot (on order) and an empty ring with a bar (out of stock).
 * `detail` adds text such as "۳ تا ۷ روز".
 */
export function StockStatus({ state, detail }: { state: StockState; detail?: string }) {
  return (
    <span className="ds-stock" data-state={state}>
      <span className="ds-stock__dot" aria-hidden="true" />
      <span>{labels[state]}</span>
      {detail && <span className="ds-stock__detail">({detail})</span>}
    </span>
  );
}

export const stockLabels = labels;
