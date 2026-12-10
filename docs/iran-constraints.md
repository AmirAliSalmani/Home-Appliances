# Building for Iranian users and infrastructure

Source: the research document supplied with the project, spot-checked where noted. Items marked
**verify** came from blogs or agency pages and must be confirmed before they drive a decision.

## Built in from the start

- **No Google Fonts, reCAPTCHA or embedded Google Maps.** Fonts are self-hosted WOFF2 with `font-display: swap`.
  Forms use a honeypot and server-side validation instead of a captcha.
- **No third-party requests on page load.** Verified in a browser run: zero external requests.
- **Persian-aware search.** Arabic and Persian letter forms, Persian and ASCII digits, and half-space
  versus space are all normalised (`src/lib/persian.ts`, unit tested).
- **Toman display with Persian digits;** structured data in Rial.
- **Mobile first,** server-rendered, light pages.

## Planned

- Hosting on a reliable Iranian provider with a local CDN. **verify** provider and price.
- Local map links (Neshan, Balad) once the exact store location is known. **verify** their embed/API terms.
- Analytics: self-hosted Matomo and Search Console. **verify** that each works for the client from Iran.
- Torob product feed for price-comparison traffic.

## Legal and trust (phase 2 unless noted)

- **Right of withdrawal:** seven working days after delivery under the e-commerce law (articles 38 and 42).
  Confirmed in public sources; the draft return policy reflects it. Have a lawyer review the final text.
- **Warranty lookup:** the national warranty system (irangs.ir) exists; the doc says electrical goods must
  be registered there. **verify** the exact obligation for this client.
- **eNamad:** needed before connecting a bank gateway according to the doc. **verify** current rules, fee
  and the "no payment" variant with the client's bank or payment provider.
- **Tax code (کد رهگیری مالیاتی)** for payment: **verify** with the client's accountant.
- **Medical-style advertising rules** in the doc do not apply to this store.

## Shipping

The shop ships by its own vehicles. Heavy and bulky goods (sinks, hoods, ovens, MDF sheets) need weight and
dimensions on every product page, which the data model requires fields for.
