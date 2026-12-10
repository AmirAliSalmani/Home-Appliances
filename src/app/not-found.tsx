import Link from "next/link";
import { Footer } from "@/components/legacy/blocks/Footer";
import { Header } from "@/components/legacy/blocks/Header";

export default function NotFound() {
  return (
    <>
    <Header />
    <main id="content">
    <div className="wrap page page--narrow">
      <h1>صفحه پیدا نشد</h1>
      <p className="lead">آدرس را بررسی کنید یا از فهرست محصولات ادامه دهید.</p>
      <p>
        <Link href="/products" className="btn btn--primary">
          مشاهده محصولات
        </Link>
      </p>
    </div>
    </main>
    <Footer />
    </>
  );
}
