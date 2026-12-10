import "./OrderSteps.css";

const STEPS = [
  { title: "محصولات را انتخاب کنید", text: "کالاها را به فهرست درخواست اضافه کنید یا مستقیم با ما تماس بگیرید. اندازه‌ی کابینت را با ابزار «جا می‌شود؟» بسنجید." },
  { title: "قیمت و موجودی را تأیید می‌کنیم", text: "کارشناس فروشگاه با شما تماس می‌گیرد، مشاوره می‌دهد و قیمت نهایی و موجودی را اعلام می‌کند." },
  { title: "ارسال به سراسر کشور", text: "پس از هماهنگی، سفارش توسط خود فروشگاه به دست شما می‌رسد." },
] as const;

/** The real order sequence: the one place on the site where numbers belong, because the order really is a sequence. */
export function OrderSteps() {
  return (
    <section className="ds-section ds-steps" aria-labelledby="home-steps">
      <div className="ds-wrap">
        <h2 id="home-steps" className="ds-section__title">
          سفارش چطور انجام می‌شود
        </h2>
        <ol className="ds-steps__list">
          {STEPS.map((s, i) => (
            <li key={s.title} className="ds-steps__item">
              <span className="ds-steps__no" aria-hidden="true">
                {new Intl.NumberFormat("fa-IR").format(i + 1)}
              </span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
