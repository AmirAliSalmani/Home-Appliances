import "./Skeleton.css";

/**
 * A placeholder with the exact size of the content it stands for, so nothing shifts when the content arrives.
 * Decorative: the region that loads should carry aria-busy.
 */
export function Skeleton({ width, height, radius }: { width?: string; height: string; radius?: "field" | "round" }) {
  return (
    <span
      className={`ds-skeleton${radius ? ` ds-skeleton--${radius}` : ""}`}
      style={{ inlineSize: width ?? "100%", blockSize: height }}
      aria-hidden="true"
    />
  );
}
