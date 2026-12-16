import {
  createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode,
} from "react"
import { clearOrganicAttribution, prepareAnalyticsLocation } from "../analytics/attribution"
import { trackContactIntent } from "../analytics/contactIntent"
import { isMeasurementPage, startGoogleMeasurement, stopGoogleMeasurement } from "../analytics/google"
import { denyPostHogMeasurement, ensurePostHogMeasurement } from "../analytics/posthog"
import { clearGoogleCookies, getStoredConsent, hasAcceptedAdsConsent, storeConsent, type AdsConsentState } from "./preferences"

type AdsConsentContextValue = {
  consent: AdsConsentState
  accept: () => void
  reject: () => void
}

const AdsConsentContext = createContext<AdsConsentContextValue | null>(null)
const withdrawalSignal = "chc-measurement-withdrawn"
let retiring = false

function retireMeasuredDocument() {
  if (retiring) return
  retiring = true
  clearOrganicAttribution()
  stopGoogleMeasurement()
  try {
    clearGoogleCookies()
    denyPostHogMeasurement()
  } finally {
    // A fresh rejected document never loads these SDKs or their automatic listeners.
    window.location.reload()
  }
}

export function AdsConsentProvider({ children }: { children: ReactNode }) {
  const [consent, setConsent] = useState<AdsConsentState>("undecided")

  useEffect(() => {
    const storedConsent = getStoredConsent()
    if (storedConsent === "undecided") return
    const timeout = window.setTimeout(() => setConsent(getStoredConsent()), 0)
    return () => window.clearTimeout(timeout)
  }, [])

  useEffect(() => {
    if (consent !== "accepted" || !hasAcceptedAdsConsent() || !isMeasurementPage()) return
    // Clean the landing URL first; each SDK then starts on its own, so neither depends on the other loading.
    prepareAnalyticsLocation()
    startGoogleMeasurement()
    void ensurePostHogMeasurement().catch(() => { /* Optional SDK failure must not affect the site. */ })
    const checkWithdrawal = () => {
      if (!hasAcceptedAdsConsent()) retireMeasuredDocument()
    }
    const checkStorage = (event: StorageEvent) => {
      if (event.key === withdrawalSignal) checkWithdrawal()
    }
    document.addEventListener("click", trackContactIntent)
    window.addEventListener("storage", checkStorage)
    window.addEventListener("pageshow", checkWithdrawal)
    window.addEventListener("focus", checkWithdrawal)
    return () => {
      document.removeEventListener("click", trackContactIntent)
      window.removeEventListener("storage", checkStorage)
      window.removeEventListener("pageshow", checkWithdrawal)
      window.removeEventListener("focus", checkWithdrawal)
    }
  }, [consent])

  const accept = useCallback(() => {
    storeConsent("accepted")
    setConsent("accepted")
  }, [])

  const reject = useCallback(() => {
    const wasAccepted = hasAcceptedAdsConsent()
    storeConsent("rejected")
    setConsent("rejected")
    if (wasAccepted) {
      try { window.localStorage.setItem(withdrawalSignal, String(Date.now())) } catch { /* Other tabs also recheck on focus. */ }
      retireMeasuredDocument()
    } else {
      clearOrganicAttribution()
      clearGoogleCookies()
    }
  }, [])

  const value = useMemo(() => ({ consent, accept, reject }), [consent, accept, reject])
  return <AdsConsentContext.Provider value={value}>{children}</AdsConsentContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAdsConsent() {
  const context = useContext(AdsConsentContext)
  if (!context) throw new Error("useAdsConsent must be used within AdsConsentProvider")
  return context
}
