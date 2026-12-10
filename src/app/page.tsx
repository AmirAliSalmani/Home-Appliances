import Link from "next/link";
import { CategoryIcon } from "@/components/CategoryIcon";
import { KitchenElevation } from "@/components/KitchenElevation";
import { ProductCard } from "@/components/ProductCard";
import { listCategories, queryProducts } from "@/lib/catalog";
import { formatNumber } from "@/lib/persian";
import { site } from "@/lib/site";

export default function HomePage() {
  const categories = listCategories();
  const featured = queryProducts({ availability: "in-stock" }).slice(0, 4);

  return (
    <>
      <section className="hero">
        <div className="wrap hero__grid">
          <div className="hero__text">
            <p className="eyebrow">بیش از {formatNumber(site.yearsInBusiness)} سال تجربه</p>
            <h1>هر آنچه برای ساخت یک آشپزخانه‌ی ماندگار لازم است</h1>
            <p className="lead">
              سینک، هود، فر، اجاق، شیرآلات، یراق‌آلات و ورق MDF. ابعاد دقیق هر کالا را ببینید، با کابینت‌تان مقایسه کنید و
              پیش از خرید با ما مشورت کنید.
            </p>
            <div className="hero__cta">
              <Link href="/products" className="btn btn--primary">
                مشاهده محصولات
              </Link>
              <a href={`tel:${site.contact.phoneHref}`} className="btn btn--ghost">
                تماس با فروشگاه
              </a>
            </div>
          </div>
          <div className="hero__art">
            <KitchenElevation />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="cats">
        <div className="wrap">
          <header className="section__head">
            <span className="section__no">۰۱</span>
            <h2 id="cats">دسته‌بندی محصولات</h2>
          </header>
          <ul className="cats">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/category/${c.slug}`} className="cat">
                  <CategoryIcon slug={c.slug} size={44} />
                  <span className="cat__name">{c.name}</span>
                  <span className="cat__sum">{c.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band" aria-labelledby="why">
        <div className="wrap">
          <header className="section__head section__head--light">
            <span className="section__no">۰۲</span>
            <h2 id="why">خرید با اطمینان از یک فروشگاه قدیمی</h2>
          </header>
          <ul className="points">
            <li>
              <h3>ابعاد و وزن دقیق</h3>
              <p>برای کالاهای حجیم و سنگین، ابعاد و وزن را در صفحه‌ی محصول می‌بینید تا پیش از خرید با فضای خود مقایسه کنید.</p>
            </li>
            <li>
              <h3>مشاوره پیش از خرید</h3>
              <p>انتخاب سینک، هود یا یراق‌آلات مناسب به نقشه‌ی کابینت بستگی دارد. با ما تماس بگیرید یا درخواست مشاوره ثبت کنید.</p>
            </li>
            <li>
              <h3>ارسال به سراسر کشور</h3>
              <p>ارسال سفارش‌ها به سراسر کشور توسط خود فروشگاه انجام می‌شود. جزئیات در صفحه‌ی ارسال و تحویل آمده است.</p>
            </li>
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="feat">
        <div className="wrap">
          <header className="section__head">
            <span className="section__no">۰۳</span>
            <h2 id="feat">محصولات موجود</h2>
            <Link href="/products" className="section__more">
              مشاهده همه
            </Link>
          </header>
          <div className="grid">
            {featured.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight" aria-labelledby="visit">
        <div className="wrap visit">
          <div>
            <h2 id="visit">به فروشگاه بیایید</h2>
            <p>{site.contact.address}</p>
            <p>ساعت کار: {site.contact.hours}</p>
          </div>
          <div className="visit__cta">
            <a href={`tel:${site.contact.phoneHref}`} className="btn btn--primary" dir="ltr">
              {site.contact.phoneDisplay}
            </a>
            <Link href="/contact" className="btn btn--ghost">
              نشانی و درخواست مشاوره
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
