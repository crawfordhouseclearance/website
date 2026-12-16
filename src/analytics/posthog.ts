import { referrerOrigin } from "./attribution"
import { isTestTraffic } from "./testTraffic"
import { hasAcceptedAdsConsent } from "../consent/preferences"

type PostHogClient = (typeof import("posthog-js"))["default"]
type Properties = Record<string, string | number | boolean>

const POSTHOG_TOKEN = "phc_m0oQNs7i5oTnuIlggVDeU9dXSdB5wvlEeumjHXuXuQI"
// First-party path: vercel.json rewrites /chp/* to PostHog's EU ingestion and asset hosts.
// It keeps measurement working where a blocklist names PostHog's own domains.
const POSTHOG_API_PATH = "/chp"
const POSTHOG_HOSTNAMES = new Set([
  "www.crawfordhouseclearance.co.uk",
  "crawfordhouseclearance.co.uk",
])

let loading: Promise<PostHogClient> | undefined
let client: PostHogClient | undefined

function withoutQuery(value: string) {
  try {
    const url = new URL(value, window.location.href)
    return url.origin + url.pathname
  } catch { return "" }
}

const canMeasure = () => hasAcceptedAdsConsent() && POSTHOG_HOSTNAMES.has(window.location.hostname)

export async function ensurePostHogMeasurement() {
  if (!canMeasure()) return
  loading ??= import("posthog-js").then((module) => module.default)
  const posthog = await loading
  if (!canMeasure()) return

  if (!client) {
    posthog.init(POSTHOG_TOKEN, {
      api_host: POSTHOG_API_PATH,
      ui_host: "https://eu.posthog.com",
      defaults: "2026-05-30",
      person_profiles: "identified_only",
      opt_out_persistence_by_default: true,
      capture_pageview: "history_change",
      capture_pageleave: true,
      before_send: (event) => {
        if (!event || !hasAcceptedAdsConsent()) return null
        const groups = [event.properties, event.properties?.$set, event.properties?.$set_once]
        for (const properties of groups) {
          if (!properties || typeof properties !== "object") continue
          for (const key of ["$referrer", "$initial_referrer"]) {
            const value = properties[key]
            if (typeof value === "string") properties[key] = referrerOrigin(value)
          }
        }
        if (isTestTraffic() && event.properties) event.properties.chc_test_traffic = true
        return event
      },
      session_recording: {
        maskAllInputs: true,
        // Replay's network timing would otherwise keep the browser's original landing URL,
        // query string included, after the visible URL has been cleaned. Keep origin and path only.
        maskCapturedNetworkRequestFn: (request) => {
          request.name = withoutQuery(request.name)
          return request
        },
      },
    })
    client = posthog
  }

  // A visitor who withdrew in an earlier visit is still opted out in PostHog's storage.
  // Opting in again captures the initial pageview and restarts replay if it is enabled.
  if (posthog.has_opted_out_capturing()) posthog.opt_in_capturing({ captureEventName: null })
}

export function denyPostHogMeasurement() {
  if (!client) return
  client.stopSessionRecording()
  client.opt_out_capturing()
}

/** Best effort: waits for the SDK if it is still loading, never throws. */
export function capturePostHog(event: string, properties?: Properties) {
  if (!loading || !hasAcceptedAdsConsent()) return
  void loading.then((posthog) => {
    if (client && hasAcceptedAdsConsent()) posthog.capture(event, properties)
  }).catch(() => { /* Optional measurement must never affect the page. */ })
}
