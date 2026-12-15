import { Link } from "react-router-dom"
import { useAdsConsent } from "../consent/adsConsent"

type CookieConsentBannerProps = {
  open: boolean
  onChoice: () => void
  showWhenUndecided: boolean
}

export default function CookieConsentBanner({ open, onChoice, showWhenUndecided }: CookieConsentBannerProps) {
  const { consent, accept, reject } = useAdsConsent()

  if (!open && (!showWhenUndecided || consent !== "undecided")) return null

  const currentState = consent === "accepted" ? "You've accepted optional cookies." :
    consent === "rejected" ? "You've rejected optional cookies." : null

  function handleAccept() {
    accept()
    onChoice()
  }

  function handleReject() {
    reject()
    onChoice()
  }

  return (
    <aside
      aria-label="Cookie settings"
      className="fixed inset-x-0 bottom-0 z-50 p-3 sm:p-6"
    >
      <div className="mx-auto max-w-2xl rounded-lg border border-border-soft bg-[var(--color-chrome)] p-3.5 shadow-2xl sm:p-6">
        <h2 className="text-base font-semibold text-white sm:text-lg">Optional cookies</h2>
        <p className="mt-1.5 text-sm leading-snug text-text-muted sm:mt-2 sm:leading-relaxed">
          With your permission, we use Google Analytics and PostHog to see how people use the site. PostHog can replay visits with form entries hidden. We use Google Ads measurement to see whether ads lead to enquiries.{" "}
          <Link to="/privacy" className="text-text-main underline underline-offset-2 hover:text-white">
            Privacy policy
          </Link>
        </p>
        {currentState ? <p className="mt-3 text-sm text-text-main" role="status">{currentState}</p> : null}
        <div className="mt-3 grid grid-cols-2 gap-2 sm:mt-4 sm:gap-3">
          <button
            type="button"
            onClick={handleAccept}
            aria-label="Accept optional cookies"
            className="rounded-lg border border-cta bg-cta px-2 py-2.5 text-sm font-semibold leading-snug text-brand-deep transition hover:bg-cta-hover"
          >
            <span className="sm:hidden">Accept</span>
            <span className="hidden sm:inline">Accept optional cookies</span>
          </button>
          <button
            type="button"
            onClick={handleReject}
            aria-label="Reject optional cookies"
            className="rounded-lg border border-cta px-2 py-2.5 text-sm font-semibold leading-snug text-text-main transition hover:bg-input-surface"
          >
            <span className="sm:hidden">Reject</span>
            <span className="hidden sm:inline">Reject optional cookies</span>
          </button>
        </div>
      </div>
    </aside>
  )
}
