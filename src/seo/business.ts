/**
 * One source for Crawford House Clearance's structured-data identity.
 *
 * The full LocalBusiness entity is emitted on `/` and `/about`; every other
 * page refers to it by `@id`, so search engines and AI assistants see one
 * business rather than several loosely matching ones. Keep the address to
 * town level: Gary's street address must never be published.
 */
export const SITE_ORIGIN = "https://www.crawfordhouseclearance.co.uk"
export const SITE_URL = `${SITE_ORIGIN}/`
export const BUSINESS_ID = `${SITE_ORIGIN}/#business`
export const OWNER_ID = `${SITE_ORIGIN}/#gary-crawford`

export const SEPA_REGISTRATION = "WCR/R/3023449"
export const SEPA_REGISTER_URL = "https://www2.sepa.scot/wastecarriers"
export const GOOGLE_PROFILE_URL = "https://g.page/r/CXvdBIDOcPqiEAE/"

/** Profiles checked on 16 December 2026; each resolves to this business. */
export const verifiedProfiles = [
  GOOGLE_PROFILE_URL,
  "https://www.facebook.com/CrawfordHouseClearance/",
  "https://www.instagram.com/crawford_house_clearance/",
  "https://nextdoor.co.uk/pages/crawford-house-clearance-banknockbonnybridge-scotland/",
  "https://www.linkedin.com/company/crawford-house-clearance/",
] as const

/** Towns and areas Gary has approved for the site and Google Business Profile. */
export const serviceAreas = [
  "Falkirk",
  "Camelon",
  "Larbert",
  "Stenhousemuir",
  "Grangemouth",
  "Polmont",
  "Denny",
  "Bonnybridge",
  "Bo'ness",
  "Linlithgow",
  "Stirling",
  "Bannockburn",
  "Alloa",
  "Cumbernauld",
  "Kilsyth",
  "Condorrat",
  "Croy",
  "Mollinsburn",
  "Kirkintilloch",
  "Lenzie",
  "Bishopbriggs",
  "Bearsden",
  "Milngavie",
  "Coatbridge",
  "Airdrie",
  "Chryston",
  "Stepps",
  "Moodiesburn",
  "Muirhead",
] as const

export const businessReference = { "@id": BUSINESS_ID } as const

/**
 * For other pages: the same `@id` plus the core facts, so each page still
 * makes sense on its own to parsers that don't follow references across pages.
 */
export const businessSummary = {
  "@type": "LocalBusiness",
  "@id": BUSINESS_ID,
  name: "Crawford House Clearance",
  url: SITE_URL,
  telephone: "+447459420152",
} as const

export const ownerEntity = {
  "@type": "Person",
  "@id": OWNER_ID,
  name: "Gary Crawford",
  jobTitle: "Owner",
  worksFor: businessReference,
} as const

export const businessEntity = {
  "@type": "LocalBusiness",
  "@id": BUSINESS_ID,
  name: "Crawford House Clearance",
  description:
    "Independent, owner-run house clearance business run by Gary Crawford from Banknock, near Falkirk. Probate and executry clearance, full and partial house clearance, and end-of-tenancy clearance across Falkirk, Stirling, Cumbernauld and the north and east outskirts of Glasgow.",
  disambiguatingDescription:
    "Independent, owner-run business trading as Crawford House Clearance since 2025, based in Banknock, near Falkirk.",
  url: SITE_URL,
  telephone: "+447459420152",
  email: "gary@crawfordhouseclearance.co.uk",
  logo: `${SITE_ORIGIN}/images/web/logo.png`,
  image: `${SITE_ORIGIN}/images/web/home-hero-house-clearance.webp`,
  founder: { "@id": OWNER_ID },
  foundingDate: "2025",
  priceRange: "From £150",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Banknock",
    addressRegion: "Falkirk",
    addressCountry: "GB",
  },
  areaServed: serviceAreas,
  identifier: {
    "@type": "PropertyValue",
    propertyID: "SEPA waste carrier registration",
    value: SEPA_REGISTRATION,
    url: SEPA_REGISTER_URL,
  },
  knowsAbout: [
    "Probate house clearance",
    "Executry house clearance in Scotland",
    "Full and partial house clearance",
    "Loft, garage and shed clearance",
    "End-of-tenancy clearance",
  ],
  sameAs: verifiedProfiles,
} as const

/** Graph for pages that describe the business itself (`/` and `/about`). */
export function businessGraph(extra: readonly object[] = []) {
  return {
    "@context": "https://schema.org",
    "@graph": [businessEntity, ownerEntity, ...extra],
  }
}

export type Faq = { readonly question: string; readonly answer: string }

/** FAQPage data built from the same array the page renders, so they cannot drift. */
export function faqPageJsonLd(faqs: readonly Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  }
}
