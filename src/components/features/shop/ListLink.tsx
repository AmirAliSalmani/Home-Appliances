"use client";

import Link from "next/link";
import { formatNumber } from "@/lib/persian";
import "./ListLink.css";
import { useShop } from "@/components/features/shop/ShopProvider";

/** Header link to the request list with a live counter. */
export function ListLink({ ds = false }: { ds?: boolean } = {}) {
  const { count, ready } = useShop();
  return (
    <Link href="/list" prefetch={false} className={ds ? "ds-listlink" : "listlink"} aria-label={ready && count > 0 ? `فهرست درخواست، ${formatNumber(count)} مورد` : "فهرست درخواست"}>
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01" />
      </svg>
      <span className={ds ? "ds-listlink__text" : "listlink__text"}>فهرست</span>
      {ready && count > 0 && (
        <span key={count} className={ds ? "ds-listlink__badge" : "listlink__badge"} aria-hidden="true">
          {formatNumber(count)}
        </span>
      )}
    </Link>
  );
}
