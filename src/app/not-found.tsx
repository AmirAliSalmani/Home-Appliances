import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap page page--narrow">
      <h1>صفحه پیدا نشد</h1>
      <p className="lead">آدرس را بررسی کنید یا از فهرست محصولات ادامه دهید.</p>
      <p>
        <Link href="/products" className="btn btn--primary">
          مشاهده محصولات
        </Link>
      </p>
    </div>
  );
}
