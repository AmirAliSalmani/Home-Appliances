/**
 * Draft policy copy. TODO(client + legal): every policy must be reviewed against the store's
 * real practice and by someone qualified in Iranian consumer / e-commerce law before launch.
 */
export interface Policy {
  slug: string;
  title: string;
  summary: string;
  body: string[];
}

export const policies: Policy[] = [
  {
    slug: "shipping",
    title: "ارسال و تحویل",
    summary: "نحوه ارسال کالاهای سنگین و حجیم به سراسر کشور.",
    body: [
      "سفارش‌ها به سراسر کشور توسط خود فروشگاه ارسال می‌شود.",
      "هزینه و زمان ارسال بر اساس مقصد، وزن و حجم کالا تعیین می‌شود و پیش از ارسال به شما اعلام می‌شود.",
      "کالاهای حجیم و سنگین مانند سینک، هود، فر و ورق MDF را هنگام تحویل بازبینی کنید و هر مورد آسیب‌دیدگی را همان لحظه به نماینده‌ی ارسال اطلاع دهید.",
    ],
  },
  {
    slug: "returns",
    title: "انصراف و بازگشت کالا",
    summary: "حق انصراف از خرید و شرایط بازگشت کالا.",
    body: [
      "طبق قانون تجارت الکترونیکی، در خریدهای اینترنتی خریدار تا هفت روز کاری پس از تحویل کالا حق انصراف دارد. هزینه‌ی بازگرداندن کالا در حالت معمول بر عهده‌ی خریدار است، مگر آنکه کالا معیوب یا مغایر با سفارش باشد.",
      "کالا باید در بسته‌بندی اصلی و بدون استفاده بازگردانده شود.",
      "برای انصراف یا گزارش مغایرت و آسیب‌دیدگی، با فروشگاه تماس بگیرید.",
    ],
  },
  {
    slug: "warranty",
    title: "گارانتی",
    summary: "گارانتی کالاها و استعلام اصالت آن.",
    body: [
      "مدت و نوع گارانتی هر کالا در صفحه‌ی محصول درج می‌شود.",
      "برای لوازم برقی، اصالت گارانتی را می‌توانید از «سامانه جامع گارانتی» (irangs.ir) با شناسه‌ی گارانتی کالا استعلام کنید.",
    ],
  },
];

export function getPolicy(slug: string): Policy | undefined {
  return policies.find((p) => p.slug === slug);
}
