"use client";

import { Button } from "@/components/ui/Button";
import "@/components/blocks/content/content.css";

/** Shown when something breaks while a page renders. Nothing is lost: the list and comparison live in the browser. */
export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main id="content" className="ds ds-wrap">
      <div className="ds-notfound">
        <h1>مشکلی پیش آمد</h1>
        <p>صفحه بارگذاری نشد. فهرست درخواست و مقایسه‌ی شما از بین نرفته است. دوباره تلاش کنید.</p>
        <Button onClick={reset}>تلاش دوباره</Button>
      </div>
    </main>
  );
}
