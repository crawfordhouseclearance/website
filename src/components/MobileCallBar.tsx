import { capturePostHog } from "../analytics/posthog"
import { PhoneIcon, WhatsAppIcon } from "./ContactIcons"

/** Fixed call and WhatsApp actions on small screens, so contact is always one tap away. */
export default function MobileCallBar() {
  return (
    <div className="site-surface fixed inset-x-0 bottom-0 z-40 border-t border-border-soft px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden">
      <div className="mx-auto grid max-w-md grid-cols-[1.35fr_1fr] gap-2">
        <a
          href="tel:07459420152"
          onClick={() => capturePostHog("phone_clicked", { source: "mobile_bar" })}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-cta px-3 text-sm font-semibold text-brand-deep transition hover:bg-cta-hover"
        >
          <PhoneIcon className="h-4 w-4 shrink-0" />
          Call 07459 420152
        </a>

        <a
          href="https://wa.me/447459420152"
          onClick={() => capturePostHog("whatsapp_clicked", { source: "mobile_bar" })}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Send photos on WhatsApp (opens in a new tab)"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-border-soft px-3 text-sm font-semibold text-text-main transition hover:border-stone-500 hover:text-white"
        >
          <WhatsAppIcon className="h-5 w-5 shrink-0" />
          WhatsApp
        </a>
      </div>
    </div>
  )
}
