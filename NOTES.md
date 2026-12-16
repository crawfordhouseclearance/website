# Project notes

Historical implementation log. For current coding-agent operating rules, see
[AGENTS.md](AGENTS.md) — that file is authoritative, not this one.

## Service section image gallery (standardized layout)

- **Task:** Standardize service section image gallery layout
- **Commit:** `36efa2c`
- **Files:**
  - `src/components/ServiceSectionGallery.tsx`
  - `src/sections/Probate.tsx`
  - `src/sections/Domestic.tsx`
  - `src/sections/Commercial.tsx`
- **Backup branch:** `backup/20260411-000331-website-services-gallery` — a
  per-task timestamped backup branch, created under an older, more manual
  workflow. This is no longer the practice; see AGENTS.md.

## PostHog analytics (30 September 2026)

- PostHog EU project `Crawford House Clearance Website` is the behavioural analytics workspace.
- PostHog only starts after the existing optional-cookie consent is accepted; rejection stops/opts out PostHog capture.
- Production-only browser capture is restricted to the Crawford House Clearance domain. IP addresses are anonymised in PostHog project settings.
- Session replay and heatmaps are enabled; replay masks all form inputs and no visitor name/email identification is performed.
- Explicit lead events: `quote_cta_clicked`, `quote_form_started`, `quote_form_submitted`, `phone_clicked`, and `whatsapp_clicked`.
- PostHog is loaded lazily so visitors who do not consent do not download the analytics SDK.

## Probate-first restructure (15 December 2026)

- **Positioning (Gary):** probate and executry clearance first, then full and partial house clearance, then landlord work. Commercial is offered but not promoted. No construction-site, hazardous or fly-tipped waste. Use "probate" with "executry" alongside; the court step in Scotland is confirmation.
- **Copy rules (Gary, 15 December 2026):** don't call probate "our main service" on the site; lead with the service, not a ranking. Mention resale once, generically (the price guide's Resell card and the probate pricing FAQ), never naming furniture or any item type as lowering the price, and don't say items are "set aside for donation or resale". Bereavement wording stays gentle ("after a bereavement", "a family home"), never "people who have died". No legal, executry or tax guidance.
- **Service area:** Falkirk, Stirling, Cumbernauld and the north and east outskirts of Glasgow (Bearsden round to Airdrie), not central Glasgow. Bo'ness and Linlithgow are covered from the Falkirk page (Gary, 15 December 2026). Town pages: Falkirk, Stirling, Cumbernauld, Coatbridge, Kirkintilloch.
- **Approved published facts:** typical prices in `src/sections/PriceGuide.tsx` (Gary approved; every job still quoted individually; resale value comes off the price), £2m public liability (Simply Business, renews 25 March 2027), SEPA WCR/R/3023449. Reuse partners are not named on the site without their agreement. Don't publish other claims (reviews, response times, years trading) without Gary.
- **New town page checklist:** page in `src/pages`, route in `src/App.tsx`, prerender list in `src/entry-server.tsx`, `src/seo/pageMeta.ts`, `vercel.json` rewrite, `public/_redirects`, `public/sitemap.xml` (with `<lastmod>`), footer link. `npm run test:seo` checks most of this after a build.
- **Contrast:** `.card-surface` and `.bg-card` lighten `--color-text-muted` from the existing palette, because muted text on the card colour measured 4.2:1.
- **Enquiry form** sends phone, clearance type and timing; `api/contact.ts` validates them.
- **Tooling:** `npx eslint` fails on this machine; run `node node_modules/eslint/bin/eslint.js .`. The journey test strips ANSI colour codes when waiting for the preview URL. Source files mix CRLF and LF; keep each file's existing endings.

## Analytics and enquiries (December 2026)

- Use the existing Google tag destinations: GA4 property 533529079 and stream G-ESDPSCP5QB; AW-18178004943 is the existing Google Ads tag. GA4 Enhanced Measurement owns page views (including SPA history). Do not add manual page views while its history option is enabled.
- One consented `generate_lead` follows the shared enquiry form's HTTP success plus explicit `ok: true`. The dedicated ad form also sends its existing direct Ads conversion, from the same success, not from visiting the thank-you page. Phone, WhatsApp, email and quote CTA clicks are separate GA4 intent events, not leads. Do not mark automatic `form_submit` as a lead.
- Optional consent uses a no-SDK rejected document. Withdrawal persists rejection, stops local measurement, clears the analytics session and measurement cookies, and reloads; other open tabs recheck on notification, focus and page restoration. Already transmitted requests cannot be recalled. Ads user-data and personalisation consent stay denied; no enhanced-conversion contact fields are sent by the app.
- Organic UTMs follow the CHC Vault convention: facebook/instagram/nextdoor with organic_social, google with organic, chc_outreach with email. Only recognised campaigns and placement patterns are kept after consent, per tab; update `src/analytics/attribution.ts` if adding an agreed campaign pattern. Do not put names or customer identifiers in UTMs, or tag the site's internal links. Google auto-tagging IDs are not sent as custom attribution fields.
- Run `npm run lint`, `npm run build` and `npm run test:journey`. Tests mock the form and all third-party collection. GA4 key events/custom dimensions and any Google Ads settings require separate approval; see the Vault record before changing them.

## Organic search phase 2 (16 December 2026)

- **Prices:** the approved typical prices live once, in `src/data/prices.ts`, and feed the home page guide, `/house-clearance-prices`, the service pages and every town page (`src/components/TownPrices.tsx`). Change them only with Gary.
- **Business identity:** `src/seo/business.ts` holds the one LocalBusiness entity (`#business`), emitted in full on `/` and `/about`; every other page refers to it by `@id`. Address stays at town level (Banknock), never a street or postcode. `sameAs` lists only profiles checked to resolve to CHC. Add LinkedIn or Trustpilot there only once they exist.
- **FAQ schema:** pages build `FAQPage` JSON-LD from the same `faqs` array they render (`faqPageJsonLd`), so schema and visible text cannot drift.
- **Council bulky-uplift links** are in `src/data/councils.ts`. Recheck them if one breaks.
- **Tests:** after `npm run build`, run `npm run test:seo` as well as `npm run test:journey`.
- **No new town pages** without sustained Search Console impressions for the town and a real job there; strengthen existing pages instead.
