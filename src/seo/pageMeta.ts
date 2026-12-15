const SITE_ORIGIN = "https://www.crawfordhouseclearance.co.uk"

export type PageMeta = {
  title: string
  description: string
  path: string
  /** Defaults to a self-referencing canonical URL. */
  canonical?: boolean
  /** Defaults to "index, follow" (matches index.html). */
  robots?: string
}

/** Mirrors index.html defaults for `/` so client navigation restores head correctly. */
const home: PageMeta = {
  title: "Probate & House Clearance | Falkirk, Stirling & Cumbernauld",
  description:
    "Probate, executry, full and partial house clearance in Falkirk, Stirling, Cumbernauld and the outskirts of Glasgow. SEPA-registered and fully insured.",
  path: "/",
}

const privacy: PageMeta = {
  title: "Privacy Policy | Crawford House Clearance",
  description:
    "How Crawford House Clearance collects, uses and stores personal information when you contact us or use this website. Falkirk, Stirling and Central Scotland.",
  path: "/privacy",
}

const probateHouseClearance: PageMeta = {
  title: "Probate & Executry House Clearance | Falkirk & Stirling",
  description:
    "Probate and executry house clearance for families, executors and solicitors in Falkirk, Stirling, Cumbernauld and outer Glasgow. Typical prices and free quotes.",
  path: "/probate-house-clearance",
}

const houseClearance: PageMeta = {
  title: "House Clearance Falkirk, Stirling & Cumbernauld | Crawford",
  description:
    "Full and partial house clearance in Falkirk, Stirling, Cumbernauld and the outskirts of Glasgow. Whole homes, rooms, lofts and garages. Written quotes.",
  path: "/house-clearance",
}

const falkirkHouseClearance: PageMeta = {
  title: "House Clearance Falkirk | Crawford House Clearance",
  description:
    "House clearance in Falkirk, Larbert, Denny, Grangemouth, Bo'ness and Linlithgow. Probate and executry, whole homes, rooms and lofts. Free quotes from photos.",
  path: "/house-clearance-falkirk",
}

const stirlingHouseClearance: PageMeta = {
  title: "House & Probate Clearance Stirling | Crawford",
  description:
    "House clearance in Stirling, Bannockburn and Alloa. Probate and executry, whole homes, single rooms, lofts and garages. Free quotes from photos.",
  path: "/house-clearance-stirling",
}

const cumbernauldHouseClearance: PageMeta = {
  title: "House Clearance Cumbernauld & Kilsyth | Crawford",
  description:
    "House clearance in Cumbernauld, Kilsyth, Condorrat and Croy. Probate and executry, whole homes, rooms, lofts and garages. Free quotes.",
  path: "/house-clearance-cumbernauld",
}

const coatbridgeHouseClearance: PageMeta = {
  title: "House Clearance Coatbridge, Airdrie & Chryston | Crawford",
  description:
    "Probate, executry and house clearance in Coatbridge, Airdrie, Chryston, Stepps and Moodiesburn. Lofts, garages and rented homes too. Free quotes from photos.",
  path: "/house-clearance-coatbridge",
}

const about: PageMeta = {
  title: "About Crawford House Clearance | Gary Crawford",
  description:
    "Crawford House Clearance is run by Gary Crawford from Banknock. Probate, executry and house clearance across Falkirk, Stirling and Cumbernauld.",
  path: "/about",
}

const executryHouseClearanceGuide: PageMeta = {
  title: "Clearing a House During Executry in Scotland | Crawford",
  description:
    "Getting a family home ready for clearance during executry in Scotland? Use this checklist to agree what to keep, find important papers and plan key dates.",
  path: "/executry-house-clearance-guide",
}

const kirkintillochHouseClearance: PageMeta = {
  title: "House Clearance Kirkintilloch & Bishopbriggs | Crawford",
  description:
    "Probate, executry and house clearance in Kirkintilloch, Lenzie, Bishopbriggs, Bearsden and Milngavie. Family homes, downsizing and lofts. Free quotes.",
  path: "/house-clearance-kirkintilloch",
}

const commercialClearance: PageMeta = {
  title: "Commercial Clearance Falkirk & Stirling | Crawford",
  description:
    "Commercial clearance for offices, shops and units in Falkirk, Stirling and Cumbernauld. We remove furniture, stock and fittings as a SEPA-registered carrier.",
  path: "/commercial-clearance",
}

const landlordEndOfTenancyClearance: PageMeta = {
  title: "End-of-Tenancy Clearance Falkirk & Stirling | Crawford",
  description:
    "End-of-tenancy clearance for landlords and letting agents in Falkirk, Stirling, Cumbernauld and outer Glasgow. Furniture and belongings removed. Written quotes.",
  path: "/landlord-end-of-tenancy-clearance",
}

const professionals: PageMeta = {
  title: "Clearance for Solicitors & Agents | Falkirk & Stirling",
  description:
    "Probate, executry and end-of-tenancy clearance for solicitors, executors, estate agents and letting agents in Falkirk, Stirling, Cumbernauld and outer Glasgow.",
  path: "/professionals",
}

const adContact: PageMeta = {
  title: "Get a Quote | Crawford House Clearance",
  description:
    "Request a free quote for probate, executry or house clearance across Falkirk, Stirling, Cumbernauld and the outskirts of Glasgow.",
  path: "/ad-contact",
  robots: "noindex, follow",
}

const adContactThanks: PageMeta = {
  title: "Contact Received | Crawford House Clearance",
  description:
    "Thank you for your enquiry. Crawford House Clearance will be in touch shortly.",
  path: "/ad-contact/thanks",
  robots: "noindex, follow",
}

const ebayAuthAccepted: PageMeta = {
  title: "eBay Authorisation Complete | Crawford House Clearance",
  description:
    "eBay authorisation completed successfully. Return to the application to continue.",
  path: "/ebay/auth/accepted",
  robots: "noindex, follow",
}

const ebayAuthDeclined: PageMeta = {
  title: "eBay Authorisation Declined | Crawford House Clearance",
  description:
    "eBay authorisation was declined. Close this page and try again if needed.",
  path: "/ebay/auth/declined",
  robots: "noindex, follow",
}

const notFound: PageMeta = {
  title: "Page Not Found | Crawford House Clearance",
  description:
    "We couldn't find that page. Visit the Crawford House Clearance homepage for services and contact details.",
  path: "/404",
  canonical: false,
  robots: "noindex, follow",
}

export type PublicPageMetaKey =
  | "home"
  | "house-clearance"
  | "probate-house-clearance"
  | "house-clearance-falkirk"
  | "house-clearance-stirling"
  | "house-clearance-cumbernauld"
  | "house-clearance-coatbridge"
  | "executry-house-clearance-guide"
  | "about"
  | "house-clearance-kirkintilloch"
  | "commercial-clearance"
  | "landlord-end-of-tenancy-clearance"
  | "professionals"
  | "privacy"
  | "ad-contact"
  | "ad-contact-thanks"
  | "ebay-auth-accepted"
  | "ebay-auth-declined"
  | "not-found"

const byKey: Record<PublicPageMetaKey, PageMeta> = {
  home,
  "house-clearance": houseClearance,
  "probate-house-clearance": probateHouseClearance,
  "house-clearance-falkirk": falkirkHouseClearance,
  "house-clearance-stirling": stirlingHouseClearance,
  "house-clearance-cumbernauld": cumbernauldHouseClearance,
  "house-clearance-coatbridge": coatbridgeHouseClearance,
  "executry-house-clearance-guide": executryHouseClearanceGuide,
  about,
  "house-clearance-kirkintilloch": kirkintillochHouseClearance,
  "commercial-clearance": commercialClearance,
  "landlord-end-of-tenancy-clearance": landlordEndOfTenancyClearance,
  professionals,
  privacy,
  "ad-contact": adContact,
  "ad-contact-thanks": adContactThanks,
  "ebay-auth-accepted": ebayAuthAccepted,
  "ebay-auth-declined": ebayAuthDeclined,
  "not-found": notFound,
}

export type ResolvedPageMeta = PageMeta & { url: string; canonicalUrl?: string }

function resolvePageMeta(page: PageMeta): ResolvedPageMeta {
  const url = `${SITE_ORIGIN}${page.path}`
  return {
    ...page,
    url,
    canonicalUrl: page.canonical === false ? undefined : url,
  }
}

export function getPageMeta(key: PublicPageMetaKey): ResolvedPageMeta {
  return resolvePageMeta(byKey[key])
}

export function getPageMetaForPath(path: string): ResolvedPageMeta | undefined {
  const pathname = path === "/" ? path : path.replace(/\/$/, "")
  const page = Object.values(byKey).find((candidate) => candidate.path === pathname)
  return page ? resolvePageMeta(page) : undefined
}

/**
 * Updates document head for SPA routes. Initial HTML for `/` matches index.html;
 * call with `home` on the home route so returning from `/privacy` restores tags.
 */
export function applyPageMeta(key: PublicPageMetaKey) {
  const p = getPageMeta(key)
  const url = p.url

  document.title = p.title

  document
    .querySelector('meta[name="description"]')
    ?.setAttribute("content", p.description)

  const existingCanonical = document.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]',
  )

  if (p.canonicalUrl) {
    const canonical = existingCanonical ?? document.createElement("link")
    canonical.setAttribute("rel", "canonical")
    canonical.setAttribute("href", p.canonicalUrl)

    if (!existingCanonical) {
      document.head.append(canonical)
    }
  } else {
    existingCanonical?.remove()
  }

  document
    .querySelector('meta[name="robots"]')
    ?.setAttribute("content", p.robots ?? "index, follow")

  document
    .querySelector('meta[property="og:url"]')
    ?.setAttribute("content", url)
  document
    .querySelector('meta[property="og:title"]')
    ?.setAttribute("content", p.title)
  document
    .querySelector('meta[property="og:description"]')
    ?.setAttribute("content", p.description)

  document
    .querySelector('meta[name="twitter:title"]')
    ?.setAttribute("content", p.title)
  document
    .querySelector('meta[name="twitter:description"]')
    ?.setAttribute("content", p.description)
}
