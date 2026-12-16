import { hasAcceptedAdsConsent } from "../consent/preferences"
import { trackGoogleIntent, type Intent, type Placement } from "./google"
import { capturePostHog } from "./posthog"

// PostHog keeps the event names its dashboards already use.
const postHogEvent: Record<Intent, string> = {
  phone_click: "phone_clicked",
  whatsapp_click: "whatsapp_clicked",
  email_click: "email_clicked",
  quote_cta_click: "quote_cta_clicked",
}

function intentFor(link: HTMLAnchorElement): Intent | undefined {
  const url = new URL(link.href, location.href)
  if (url.protocol === "tel:") return "phone_click"
  if (url.protocol === "mailto:") return "email_click"
  if (url.protocol === "https:" && ["wa.me", "api.whatsapp.com"].includes(url.hostname)) return "whatsapp_click"
  // `#contact` is the home page form; `#quote` is the form on service, town and guide pages.
  if (url.origin === location.origin && (url.hash === "#contact" || url.hash === "#quote" || url.pathname === "/ad-contact")) return "quote_cta_click"
}

function placementOf(link: Element): Placement {
  return link.closest("header") ? "header"
    : link.closest("footer") ? "footer"
      : link.closest("#contact") ? "contact"
        : link.closest("main") ? "main" : "other"
}

// The page section the link sits in, from CHC's own markup (`data-cta-area` or a section id).
function areaOf(link: Element) {
  const area = link.closest("[data-cta-area]")?.getAttribute("data-cta-area")
    ?? link.closest("section[id], nav[id]")?.id
  return area && /^[a-z0-9_-]{1,40}$/.test(area) ? area : undefined
}

/**
 * One delegated listener for every phone, email, WhatsApp and quote link on the site.
 * These are expressions of interest, never leads. Link destinations are not recorded.
 */
export function trackContactIntent(e: MouseEvent) {
  if (!hasAcceptedAdsConsent() || !(e.target instanceof Element)) return
  const link = e.target.closest<HTMLAnchorElement>("a[href]")
  if (!link) return
  const intent = intentFor(link)
  if (!intent) return
  const placement = placementOf(link)
  trackGoogleIntent(intent, placement)
  const area = areaOf(link)
  capturePostHog(postHogEvent[intent], area ? { placement, area } : { placement })
}
