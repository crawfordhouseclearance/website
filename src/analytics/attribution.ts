import { applyTestTrafficSwitch } from "./testTraffic"

// Accept only CHC's campaign vocabulary, not free-text or person-specific UTMs.
const media = {
  facebook: "organic_social",
  instagram: "organic_social",
  nextdoor: "organic_social",
  linkedin: "organic_social",
  google: "organic",
  chc_outreach: "email",
} as const
const placements = {
  facebook: /^(?:page_post\d{2}|page_bio|group_[a-z_]{2,40}_post\d{2})$/,
  instagram: /^(?:bio|story\d{2}|post\d{2})$/,
  nextdoor: /^(?:business_profile|business_post\d{2})$/,
  linkedin: /^page_bio$/,
  google: /^(?:gbp_website|gbp_post\d{2})$/,
  chc_outreach: /^(?:solicitor|funeral_director|estate_agent|letting_agent|charity|housing_association)_(?:initial|follow_up)$/,
} as const
const campaignName = /^(?:organic_visibility|(?:clearance_advice|professional_referrals)_20\d{2}q[1-4])$/
const storageKey = "chc_organic_attribution"

type Source = keyof typeof media
type Attribution = { source: Source; medium: string; campaign: string; content?: string }

function readCampaign(params: URLSearchParams): Attribution | undefined {
  const source = params.get("utm_source")
  const medium = params.get("utm_medium")
  const campaign = params.get("utm_campaign")
  const content = params.get("utm_content")
  if (!source || !Object.hasOwn(media, source) || !campaign || !campaignName.test(campaign)) return
  const typedSource = source as Source
  if (medium !== media[typedSource]) return
  return {
    source: typedSource,
    medium,
    campaign,
    ...(content && placements[typedSource].test(content) ? { content } : {}),
  }
}

let attribution: Attribution | undefined
let prepared = false
// In-page anchors that may stay in the URL. Any other fragment is removed.
const keptHash = /^#(?:contact|quote|services|jobs|about|top|faq|main-content)$/

/** Runs once per document, only after consent, before Google or PostHog sees the landing URL. */
export function prepareAnalyticsLocation() {
  if (prepared) return
  prepared = true
  const url = new URL(window.location.href)
  applyTestTrafficSwitch(url.searchParams)
  const campaign = readCampaign(url.searchParams)
  const clean = new URLSearchParams()
  if (campaign) {
    clean.set("utm_source", campaign.source)
    clean.set("utm_medium", campaign.medium)
    clean.set("utm_campaign", campaign.campaign)
    if (campaign.content) clean.set("utm_content", campaign.content)
  }
  const campaignQuery = clean.toString()
  // Preserve Google's opaque auto-tagging identifiers for the existing Ads action,
  // never pass an arbitrary parameter or relay these IDs as custom lead data.
  for (const key of ["gclid", "gbraid", "wbraid"]) {
    const value = url.searchParams.get(key)
    if (value && /^[A-Za-z0-9_-]{10,180}$/.test(value)) clean.set(key, value)
  }
  const query = clean.toString()
  if (url.search.slice(1) !== query || (url.hash && !keptHash.test(url.hash))) {
    window.history.replaceState(window.history.state, "", url.pathname + (query ? "?" + query : "") + (keptHash.test(url.hash) ? url.hash : ""))
  }
  if (campaign) attribution = campaign
  try {
    if (campaign) window.sessionStorage.setItem(storageKey, campaignQuery)
    else if (!attribution) attribution = readCampaign(new URLSearchParams(window.sessionStorage.getItem(storageKey) ?? ""))
  } catch { /* Private browsing can disable storage; current-document attribution still works. */ }
}

export function organicLeadParameters() {
  return attribution ? {
    chc_utm_source: attribution.source,
    chc_utm_medium: attribution.medium,
    chc_utm_campaign: attribution.campaign,
    ...(attribution.content ? { chc_utm_content: attribution.content } : {}),
  } : {}
}

export function clearOrganicAttribution() {
  attribution = undefined
  try { window.sessionStorage.removeItem(storageKey) } catch { /* Storage is optional. */ }
}

export function referrerOrigin(value: string) {
  try {
    const url = new URL(value)
    return url.protocol === "https:" || url.protocol === "http:" ? url.origin + "/" : ""
  } catch { return "" }
}
