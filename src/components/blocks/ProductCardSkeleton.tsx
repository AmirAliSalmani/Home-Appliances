import { Skeleton } from "@/components/ui/Skeleton";
import "./ProductCard.css";

/** Same frame as ProductCard, so the grid does not move when real cards arrive. */
export function ProductCardSkeleton() {
  return (
    <div className="ds-product" aria-hidden="true">
      <div className="ds-product__visual">
        <Skeleton height="100%" />
      </div>
      <div className="ds-product__body">
        <Skeleton width="30%" height="0.875rem" />
        <Skeleton width="85%" height="1.25rem" />
        <Skeleton width="60%" height="0.875rem" />
        <div className="ds-product__foot">
          <Skeleton width="40%" height="1.5rem" />
          <Skeleton width="20%" height="1rem" />
        </div>
      </div>
    </div>
  );
}
