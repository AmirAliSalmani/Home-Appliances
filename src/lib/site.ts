/**
 * Single source of truth for store identity.
 * Every value marked TODO(client) is a placeholder until the client confirms the real one.
 */
export const site = {
  /**
   * TODO(client): real store name. "اندازه" ("measure") is a WORKING brand name chosen to show the identity;
   * change it here and the logo wordmark, titles, footer and structured data all follow.
   */
  name: "اندازه",
  /** Small line under the wordmark in the full logo lockup. */
  logoSub: "آشپزخانه و یراق‌آلات",
  /** TODO(client): real tagline */
  tagline: "سینک، هود، فر و یراق‌آلات آشپزخانه",
  /** The store has been trading for 20 years (confirmed by the owner). */
  yearsInBusiness: 20,
  url: (process.env.SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  demoMode: process.env.DEMO_MODE !== "false",
  contact: {
    /** TODO(client): set to true once the phone number, address and hours below are the real ones. Until then they stay out of structured data, so search engines never see a made-up address. */
    confirmed: false,
    /** TODO(client): real phone numbers, in international format for tel: links */
    phoneDisplay: "۰۲۱-۱۲۳۴۵۶۷۸",
    phoneHref: "+982112345678",
    /** TODO(client): real WhatsApp / Telegram / Bale handles if used */
    whatsappHref: "",
    /** TODO(client): real address */
    address: "نشانی فروشگاه (به‌زودی)",
    city: "",
    hours: "همه روزه به‌جز جمعه، ۹ تا ۱۹",
    /** TODO(client): map links once the exact location is confirmed. A link is shown only when it is filled in. */
    maps: { neshan: "", balad: "", google: "" },
    /** TODO(client): the same hours as data (drives the "open now" indicator). Friday = 5. */
    openingRule: { closedDays: [5], opensAt: 9, closesAt: 19, timeZone: "Asia/Tehran" },
  },
} as const;
