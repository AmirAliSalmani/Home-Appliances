import Link from "next/link";
import { CategoryIcon } from "@/components/ui/CategoryIcon";
import { KitchenElevation } from "@/components/scenes/KitchenElevation";
import { ProductCard } from "@/components/legacy/blocks/ProductCard";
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
            <p className="eyebrow">فروشگاه تخصصی آشپزخانه، با {formatNumber(site.yearsInBusiness)} سال سابقه</p>
            <h1>
              هر آنچه برای ساخت یک آشپزخانه‌ی <em>ماندگار</em> لازم است
            </h1>
            <p className="lead">
              سینک، هود، فر، اجاق، شیرآلات، یراق‌آلات و ورق MDF. ابعاد دقیق هر کالا را ببینید، با کابینت‌تان مقایسه کنید و
              پیش از خرید با ما مشورت کنید.
            </p>
            <div className="hero__cta">
              <Link href="/products" className="btn btn--primary btn--lg">
                مشاهده محصولات
              </Link>
              <a href={`tel:${site.contact.phoneHref}`} className="btn btn--ghost btn--lg">
                تماس با فروشگاه
              </a>
            </div>
            <dl className="stats" aria-label="درباره‌ی فروشگاه">
              <div>
                <dt>سال سابقه</dt>
                <dd>{formatNumber(site.yearsInBusiness)}+</dd>
              </div>
              <div>
                <dt>گروه کالا</dt>
                <dd>{formatNumber(categories.length)}</dd>
              </div>
              <div>
                <dt>ارسال توسط خود فروشگاه</dt>
                <dd>سراسر کشور</dd>
              </div>
            </dl>
          </div>
          <div className="hero__art">
            <KitchenElevation />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="cats">
        <div className="wrap">
          <header className="section__head">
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

      <section className="section" aria-labelledby="how">
        <div className="wrap">
          <header className="section__head">
            <h2 id="how">چطور سفارش می‌دهید؟</h2>
          </header>
          <ol className="steps">
            <li>
              <span className="steps__no" aria-hidden="true">۱</span>
              <h3>محصولات را انتخاب کنید</h3>
              <p>کالاها را به فهرست درخواست اضافه کنید یا مستقیم با ما تماس بگیرید. اندازه‌ی کابینت را با ابزار «جا می‌شود؟» بسنجید.</p>
            </li>
            <li>
              <span className="steps__no" aria-hidden="true">۲</span>
              <h3>قیمت و موجودی را تأیید می‌کنیم</h3>
              <p>کارشناس فروشگاه با شما تماس می‌گیرد، مشاوره می‌دهد و قیمت نهایی و موجودی را اعلام می‌کند.</p>
            </li>
            <li>
              <span className="steps__no" aria-hidden="true">۳</span>
              <h3>ارسال به سراسر کشور</h3>
              <p>پس از هماهنگی، سفارش توسط خود فروشگاه به دست شما می‌رسد.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="feat">
        <div className="wrap">
          <header className="section__head">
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

      <section className="band band--paper" aria-labelledby="about">
        <div className="wrap about">
          <div>
            <header className="section__head">
              <h2 id="about">درباره‌ی فروشگاه</h2>
            </header>
            {/* TODO(client): replace with the shop's own story and real photos. */}
            <p className="lead">
              بیش از {formatNumber(site.yearsInBusiness)} سال است که سینک، هود، فر، اجاق، شیرآلات، یراق‌آلات و ورق MDF می‌فروشیم.
              اینجا همان تجربه را ساده‌تر در اختیار شما می‌گذاریم: ابعاد دقیق، مشاوره‌ی کارشناس و ارسال به سراسر کشور.
            </p>
            <Link href="/contact" className="btn btn--ghost">
              نشانی و تماس
            </Link>
          </div>
          <ul className="photos" aria-label="تصاویر نمونه از فروشگاه">
            <li className="photo photo--a"><span>عکس فروشگاه (نمونه)</span></li>
            <li className="photo photo--b"><span>عکس انبار (نمونه)</span></li>
            <li className="photo photo--c"><span>عکس ارسال (نمونه)</span></li>
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="faq">
        <div className="wrap faq">
          <header className="section__head">
            <h2 id="faq">پرسش‌های متداول</h2>
          </header>
          {/* TODO(client): confirm each answer matches how the shop works. */}
          <details>
            <summary>آیا قیمت‌ها نهایی هستند؟</summary>
            <p>قیمت‌ها راهنما هستند. قیمت نهایی و موجودی هنگام هماهنگی با کارشناس فروشگاه تأیید می‌شود.</p>
          </details>
          <details>
            <summary>پرداخت چطور انجام می‌شود؟</summary>
            <p>فعلاً سفارش پس از هماهنگی با فروشگاه ثبت می‌شود. پرداخت آنلاین در مرحله‌ی بعد به سایت اضافه می‌شود.</p>
          </details>
          <details>
            <summary>ارسال به شهر من انجام می‌شود؟</summary>
            <p>ارسال به سراسر کشور انجام می‌شود. هزینه و زمان ارسال بر اساس مقصد، وزن و حجم کالا اعلام می‌شود.</p>
          </details>
          <details>
            <summary>اگر اندازه‌ی کابینت‌ام را دقیق نمی‌دانم؟</summary>
            <p>در صفحه‌ی سینک و فر، ابزار «جا می‌شود؟» اندازه‌ها را مقایسه می‌کند. همچنین می‌توانید با کارشناس فروشگاه تماس بگیرید.</p>
          </details>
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
