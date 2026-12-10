/**
 * Single source of truth for store identity.
 * Every value marked TODO(client) is a placeholder until the client confirms the real one.
 */
export const site = {
  /** TODO(client): real store name */
  name: "فروشگاه نمونه",
  /** TODO(client): real tagline */
  tagline: "سینک، هود، فر و یراق‌آلات آشپزخانه",
  /** The store has been trading for 20 years (confirmed by the owner). */
  yearsInBusiness: 20,
  url: (process.env.SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  demoMode: process.env.DEMO_MODE !== "false",
  contact: {
    /** TODO(client): real phone numbers, in international format for tel: links */
    phoneDisplay: "۰۲۱-۱۲۳۴۵۶۷۸",
    phoneHref: "+982112345678",
    /** TODO(client): real WhatsApp / Telegram / Bale handles if used */
    whatsappHref: "",
    /** TODO(client): real address */
    address: "نشانی فروشگاه (به‌زودی)",
    city: "",
    hours: "همه روزه به‌جز جمعه، ۹ تا ۱۹",
  },
} as const;
