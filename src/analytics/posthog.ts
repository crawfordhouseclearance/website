import { referrerOrigin } from "./attribution"
import { hasAcceptedAdsConsent } from "../consent/preferences"

type PostHogClient = (typeof import("posthog-js"))["default"]

const POSTHOG_TOKEN = "phc_m0oQNs7i5oTnuIlggVDeU9dXSdB5wvlEeumjHXuXuQI"
const POSTHOG_HOST = "https://eu.i.posthog.com"
const POSTHOG_HOSTNAMES = new Set([
  "www.crawfordhouseclearance.co.uk",
  "crawfordhouseclearance.co.uk",
])

let client: PostHogClient | undefined
let clientPromise: Promise<PostHogClient> | undefined
let initialised = false

async function getPostHog() {
  if (client) return client
  clientPromise ??= import("posthog-js").then((module) => module.default)
  client = await clientPromise
  return client
}

export async function ensurePostHogMeasurement() {
  if (!hasAcceptedAdsConsent() || !POSTHOG_HOSTNAMES.has(window.location.hostname)) return

  const posthog = await getPostHog()
  if (!hasAcceptedAdsConsent()) return

  if (!initialised) {
    posthog.init(POSTHOG_TOKEN, {
      api_host: POSTHOG_HOST,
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
        return event
      },
      session_recording: {
        maskAllInputs: true,
      },
    })
    initialised = true
  }

  if (posthog.has_opted_out_capturing()) {
    posthog.opt_in_capturing({ captureEventName: null })
    posthog.startSessionRecording()
  }
}

export function denyPostHogMeasurement() {
  if (typeof window === "undefined" || !initialised || !client) return

  client.stopSessionRecording()
  client.opt_out_capturing()
}

export function capturePostHog(
  event: string,
  properties?: Record<string, string | number | boolean>,
) {
  if (!hasAcceptedAdsConsent() || !initialised || !client) return
  client.capture(event, properties)
}
