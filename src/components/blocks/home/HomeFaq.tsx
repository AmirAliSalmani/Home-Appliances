import { Accordion } from "@/components/ui/Accordion";

/** TODO(client): confirm each answer matches how the shop really works (the policy pages are drafts too). */
const ITEMS = [
  { id: "price", title: "آیا قیمت‌ها نهایی هستند؟", content: "قیمت‌ها راهنما هستند. قیمت نهایی و موجودی هنگام هماهنگی با کارشناس فروشگاه تأیید می‌شود." },
  { id: "pay", title: "پرداخت چطور انجام می‌شود؟", content: "فعلاً سفارش پس از هماهنگی با فروشگاه ثبت می‌شود. پرداخت آنلاین در مرحله‌ی بعد به سایت اضافه می‌شود." },
  { id: "ship", title: "ارسال به شهر من انجام می‌شود؟", content: "ارسال به سراسر کشور انجام می‌شود. هزینه و زمان ارسال بر اساس مقصد، وزن و حجم کالا اعلام می‌شود." },
  { id: "measure", title: "اگر اندازه‌ی کابینتم را دقیق نمی‌دانم؟", content: "در صفحه‌ی سینک و فر، ابزار «جا می‌شود؟» اندازه‌ها را مقایسه می‌کند. می‌توانید با کارشناس فروشگاه هم تماس بگیرید." },
  { id: "install", title: "نصب کالا هم انجام می‌دهید؟", content: "برخی کالاها مثل فر و هود نصب حرفه‌ای لازم دارند. در صفحه‌ی هر کالا نوشته شده که نصب لازم است یا توصیه می‌شود." },
  { id: "return", title: "اگر کالا را نپسندیدم؟", content: "طبق قانون تجارت الکترونیکی تا هفت روز کاری پس از تحویل حق انصراف دارید. شرایط کامل در صفحه‌ی «انصراف و بازگشت کالا» آمده است." },
];

export function HomeFaq() {
  return (
    <section className="ds-section" aria-labelledby="home-faq">
      <div className="ds-wrap" style={{ maxInlineSize: "48rem" }}>
        <h2 id="home-faq" className="ds-section__title">
          پرسش‌های متداول
        </h2>
        <Accordion items={ITEMS} />
      </div>
    </section>
  );
}
