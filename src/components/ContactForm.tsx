import { useRef, useState, type FormEvent } from "react"
import { organicLeadParameters } from "../analytics/attribution"
import { capturePostHog } from "../analytics/posthog"
import { trackAcceptedEnquiry, type EnquirySurface } from "../analytics/google"
import { hasAcceptedAdsConsent } from "../consent/preferences"

/** Same-origin `/api/contact` on Vercel; override with VITE_CONTACT_API_URL for unusual setups */
const CONTACT_API =
  (import.meta.env.VITE_CONTACT_API_URL ?? "") + "/api/contact"

const CLEARANCE_TYPES = [
  "Probate / executry",
  "Full house clearance",
  "Partial clearance (rooms, loft, garage)",
  "Landlord / end of tenancy",
  "Something else",
] as const

const TIMINGS = [
  "As soon as possible",
  "Within a month",
  "In 1 to 3 months",
  "Not sure yet",
] as const

const labelClass = "block text-sm text-text-main mb-2"
const inputClass =
  "w-full bg-input-surface border border-[color:var(--color-input-border)] rounded-lg px-4 py-3 text-white placeholder:text-stone-500 shadow-inner disabled:opacity-60"

type ContactFormProps = {
  surface?: EnquirySurface
  /**
   * Called after a successful submission. When provided, the inline success
   * confirmation is skipped so the caller can drive the next step (e.g.
   * navigation to a thank-you page).
   */
  onSuccess?: () => void
}

export default function ContactForm({ onSuccess, surface = "website" }: ContactFormProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  )
  const [errorMessage, setErrorMessage] = useState("")
  const submitInFlight = useRef(false)
  const formStarted = useRef(false)
  const submitCompleted = useRef(false)

  function handleInteraction() {
    if (formStarted.current) return
    formStarted.current = true
    capturePostHog("quote_form_started", { enquiry_surface: surface })
  }

  // Why a submission did not go through. No form values are ever sent.
  function trackFailure(reason: "validation" | "rejected" | "network", status?: number) {
    capturePostHog("quote_form_submit_failed", {
      enquiry_surface: surface,
      reason,
      ...(status ? { status_code: status } : {}),
    })
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (submitInFlight.current || submitCompleted.current) return

    const form = e.currentTarget
    const fd = new FormData(form)
    const payload = {
      name: String(fd.get("name") ?? "").trim(),
      phone: String(fd.get("phone") ?? "").trim(),
      email: String(fd.get("email") ?? "").trim(),
      propertyLocation: String(fd.get("propertyLocation") ?? "").trim(),
      clearanceType: String(fd.get("clearanceType") ?? "").trim(),
      timing: String(fd.get("timing") ?? "").trim(),
      details: String(fd.get("details") ?? "").trim(),
    }

    if (
      !payload.name ||
      !payload.email ||
      !payload.propertyLocation ||
      !payload.details
    ) {
      setErrorMessage("Please enter your name, email, property town or postcode and details of the clearance.")
      setStatus("error")
      trackFailure("validation")
      return
    }

    const consentedAtSubmit = hasAcceptedAdsConsent()
    submitInFlight.current = true
    setStatus("loading")
    setErrorMessage("")

    try {
      const r = await fetch(CONTACT_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      const data = (await r.json().catch(() => ({}))) as { error?: string; ok?: boolean } | null

      if (!r.ok || data?.ok !== true) {
        setErrorMessage(
          typeof data?.error === "string" ? data.error : "We couldn't send your enquiry. Please try again or call us.",
        )
        setStatus("error")
        trackFailure("rejected", r.status)
        return
      }

      submitCompleted.current = true
      if (consentedAtSubmit && hasAcceptedAdsConsent()) {
        try {
          trackAcceptedEnquiry(surface)
          capturePostHog("quote_form_submitted", { enquiry_surface: surface, ...organicLeadParameters() })
        } catch { /* Optional measurement must never turn an accepted enquiry into a retry. */ }
      }

      if (onSuccess) {
        onSuccess()
        return
      }
      setStatus("success")
    } catch {
      setErrorMessage(
        "We couldn't send your enquiry. Please try again or call us.",
      )
      setStatus("error")
      trackFailure("network")
    } finally {
      submitInFlight.current = false
    }
  }

  if (status === "success") {
    return (
      <div
        className="max-w-2xl mx-auto rounded-lg border border-border-soft bg-input-surface/40 px-6 py-8 text-center"
        role="status"
        aria-live="polite"
      >
        <p className="text-lg font-semibold text-white mb-2">
          Message sent
        </p>
        <p className="text-text-muted leading-relaxed">
          Thank you for your enquiry. We&rsquo;ve sent you a confirmation email
          and will get back to you as soon as possible.
        </p>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      onFocusCapture={handleInteraction}
      className="ph-no-capture space-y-6 max-w-2xl mx-auto"
      aria-busy={status === "loading"}
    >

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="contact-name">
            Name
          </label>

          <input
            id="contact-name"
            type="text"
            name="name"
            required
            autoComplete="name"
            disabled={status === "loading"}
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass} htmlFor="contact-phone">
            Phone number <span className="text-text-muted">(optional)</span>
          </label>

          <input
            id="contact-phone"
            type="tel"
            name="phone"
            autoComplete="tel"
            inputMode="tel"
            pattern="[0-9+\(\)\s\-]{7,20}"
            title="Enter a phone number using digits, spaces, brackets, hyphens or a plus sign"
            disabled={status === "loading"}
            className={inputClass}
          />
        </div>
      </div>


      <div>
        <label className={labelClass} htmlFor="contact-email">
          Email
        </label>

        <input
          id="contact-email"
          type="email"
          name="email"
          required
          autoComplete="email"
          disabled={status === "loading"}
          className={inputClass}
        />
      </div>


      <div>
        <label className={labelClass} htmlFor="contact-location">
          Town or postcode of the property
        </label>

        <input
          id="contact-location"
          type="text"
          name="propertyLocation"
          required
          autoComplete="postal-code"
          placeholder="For example, Falkirk or FK1"
          disabled={status === "loading"}
          className={inputClass}
        />
      </div>


      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="contact-type">
            Type of clearance <span className="text-text-muted">(optional)</span>
          </label>

          <select
            id="contact-type"
            name="clearanceType"
            defaultValue=""
            disabled={status === "loading"}
            className={`${inputClass} [color-scheme:dark]`}
          >
            <option value="">Choose one</option>
            {CLEARANCE_TYPES.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass} htmlFor="contact-timing">
            When would you like the clearance? <span className="text-text-muted">(optional)</span>
          </label>

          <select
            id="contact-timing"
            name="timing"
            defaultValue=""
            disabled={status === "loading"}
            className={`${inputClass} [color-scheme:dark]`}
          >
            <option value="">Choose one</option>
            {TIMINGS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>


      <div>
        <label className={labelClass} htmlFor="contact-details">
          What needs clearing?
        </label>

        <textarea
          id="contact-details"
          name="details"
          rows={5}
          required
          placeholder="For example, a 3-bedroom house. Please clear everything except the kitchen appliances. The solicitor has the keys."
          disabled={status === "loading"}
          className={inputClass}
        ></textarea>
      </div>

      {status === "error" && errorMessage ? (
        <p className="text-sm text-red-400" role="alert">
          {errorMessage}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full bg-cta text-brand-deep py-4 rounded-lg font-semibold hover:bg-cta-hover transition disabled:opacity-60 disabled:pointer-events-none"
      >
        {status === "loading" ? "Sendingâ€¦" : "Get a Quote"}
      </button>

    </form>
  )
}
