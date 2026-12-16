export type AdsConsentState = "undecided" | "accepted" | "rejected"

const cookieName = "chc_ads_consent"

export function getStoredConsent(): AdsConsentState {
  if (typeof document === "undefined") return "undecided"
  const value = document.cookie.split(";").map(cookie => cookie.trim())
    .find(cookie => cookie.startsWith(cookieName + "="))?.slice(cookieName.length + 1)
  if (value === "v1:accepted") return "accepted"
  if (value === "v1:rejected") return "rejected"
  return "undecided"
}

export function hasAcceptedAdsConsent() {
  return getStoredConsent() === "accepted"
}

export function storeConsent(state: Exclude<AdsConsentState, "undecided">) {
  document.cookie = cookieName + "=v1:" + state + "; Path=/; SameSite=Lax; Secure; Max-Age=15552000"
}

export function clearGoogleCookies() {
  const parent = ["www.crawfordhouseclearance.co.uk", "crawfordhouseclearance.co.uk"].includes(location.hostname)
    ? "; Domain=crawfordhouseclearance.co.uk" : ""
  for (const entry of document.cookie.split(";")) {
    const name = entry.trim().split("=")[0]
    if (!/^_ga(?:_[A-Z0-9]+)?$|^_gcl_[A-Za-z0-9_]+$/.test(name)) continue
    document.cookie = name + "=; Path=/; Max-Age=0; SameSite=Lax; Secure"
    if (parent) document.cookie = name + "=; Path=/; Max-Age=0; SameSite=Lax; Secure" + parent
  }
}
