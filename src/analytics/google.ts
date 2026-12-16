import { hasAcceptedAdsConsent } from "../consent/preferences"
import { getPageMetaForPath } from "../seo/pageMeta"
import { organicLeadParameters, prepareAnalyticsLocation, referrerOrigin } from "./attribution"

export const GA4_ID = "G-ESDPSCP5QB"
const ADS_ID = "AW-18178004943"
const ADS_LEAD = ADS_ID + "/6xNrCOKLyu4cEM-v-dtD"
const disabled = "ga-disable-G-ESDPSCP5QB"

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    [disabled]?: boolean
  }
}

let started = false
let blocked = false

// Do not initialise SDKs on arbitrary/404 URLs or operational eBay callback pages.
function isMeasurementPage() {
  const path = location.pathname.replace(/\/$/, "") || "/"
  return path !== "/404" && !path.startsWith("/ebay/auth/") && !!getPageMetaForPath(path)
}

export function startGoogleMeasurement() {
  if (blocked || !hasAcceptedAdsConsent() || !isMeasurementPage()) return false
  if (started) return true
  started = true

  prepareAnalyticsLocation()
  window.dataLayer = window.dataLayer ?? []
  window.gtag = function gtag() {
    // gtag.js requires native arguments objects in its queue.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer?.push(arguments)
  }
  window.gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "denied",
  })
  window.gtag("consent", "update", {
    ad_storage: "granted",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "granted",
  })
  window.gtag("js", new Date())
  window.gtag("set", "page_referrer", referrerOrigin(document.referrer))
  window.gtag("set", "allow_ad_personalization_signals", false)
  window.gtag("config", ADS_ID)
  // This stream already measures history changes. No manual page_view as well.
  window.gtag("config", GA4_ID, { send_page_view: true, allow_google_signals: false })

  const script = document.createElement("script")
  script.async = true
  script.dataset.chcGoogleAds = ADS_ID
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + ADS_ID
  document.head.appendChild(script)
  return true
}

export function stopGoogleMeasurement() {
  blocked = true
  window[disabled] = true
  // No Consent Mode update here: that can itself send a denied-state ping.
  // The caller immediately replaces the document; JS cannot unsend requests.
  if (started) window.gtag = () => undefined
}

export type EnquirySurface = "website" | "ad_contact"

export function trackAcceptedEnquiry(surface: EnquirySurface) {
  if (!startGoogleMeasurement()) return
  window.gtag?.("event", "generate_lead", {
    send_to: GA4_ID,
    enquiry_surface: surface,
    ...organicLeadParameters(),
  })
  if (surface === "ad_contact") {
    window.gtag?.("event", "conversion", {
      send_to: ADS_LEAD,
      value: 1,
      currency: "GBP",
    })
  }
}

type Intent = "phone_click" | "whatsapp_click" | "email_click" | "quote_cta_click"

export function trackContactIntent(e: MouseEvent) {
  if (!hasAcceptedAdsConsent() || !(e.target instanceof Element)) return
  const link = e.target.closest<HTMLAnchorElement>("a[href]")
  if (!link) return
  const url = new URL(link.href, location.href)
  let event: Intent | undefined
  if (url.protocol === "tel:") event = "phone_click"
  else if (url.protocol === "mailto:") event = "email_click"
  else if (url.protocol === "https:" && ["wa.me", "api.whatsapp.com"].includes(url.hostname)) event = "whatsapp_click"
  // `#contact` is the home page form; `#quote` is the form on service, town and guide pages.
  else if (url.origin === location.origin && (url.hash === "#contact" || url.hash === "#quote" || url.pathname === "/ad-contact")) event = "quote_cta_click"
  if (!event || !startGoogleMeasurement()) return
  const placement = link.closest("header") ? "header"
    : link.closest("footer") ? "footer"
      : link.closest("#contact") ? "contact"
        : link.closest("main") ? "main" : "other"
  window.gtag?.("event", event, { send_to: GA4_ID, placement })
}
