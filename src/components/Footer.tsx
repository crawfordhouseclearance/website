import { useState } from "react"
import CookieConsentBanner from "./CookieConsentBanner"
import MobileCallBar from "./MobileCallBar"

function Footer() {
  const [settingsOpen, setSettingsOpen] = useState(false)

  return (
    <footer className="bg-[var(--color-chrome)] section-divider mt-24 pt-16 pb-36 lg:pb-16">

      <div className="max-w-6xl mx-auto px-6 text-center">

        {/* Logo */}

        <img
          src="/images/logo-white.svg"
          alt="Crawford House Clearance logo"
          className="h-10 mx-auto mb-6 opacity-80"
        />

        <h3 className="text-text-main font-semibold mb-4">
          Crawford House Clearance
        </h3>

        <p className="text-text-muted mb-8">
          Probate, executry and house clearances across Falkirk, Stirling,
          Cumbernauld and the outskirts of Glasgow.
        </p>

        <nav
          aria-label="Footer services"
          className="mb-10 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-text-muted"
        >
          <a
            href="/house-clearance"
            className="underline-offset-4 hover:text-white hover:underline"
          >
            House clearance
          </a>
          <a
            href="/probate-house-clearance"
            className="underline-offset-4 hover:text-white hover:underline"
          >
            Probate &amp; executry clearance
          </a>
          <a
            href="/house-clearance-prices"
            className="underline-offset-4 hover:text-white hover:underline"
          >
            House clearance prices
          </a>
          <a
            href="/executry-house-clearance-guide"
            className="underline-offset-4 hover:text-white hover:underline"
          >
            Executry clearance guide
          </a>
          <a
            href="/house-clearance-falkirk"
            className="underline-offset-4 hover:text-white hover:underline"
          >
            House clearance in Falkirk
          </a>
          <a
            href="/house-clearance-stirling"
            className="underline-offset-4 hover:text-white hover:underline"
          >
            House clearance in Stirling
          </a>
          <a
            href="/house-clearance-cumbernauld"
            className="underline-offset-4 hover:text-white hover:underline"
          >
            House clearance in Cumbernauld
          </a>
          <a
            href="/house-clearance-coatbridge"
            className="underline-offset-4 hover:text-white hover:underline"
          >
            House clearance in Coatbridge
          </a>
          <a
            href="/house-clearance-kirkintilloch"
            className="underline-offset-4 hover:text-white hover:underline"
          >
            House clearance in Kirkintilloch
          </a>
          <a
            href="/commercial-clearance"
            className="underline-offset-4 hover:text-white hover:underline"
          >
            Commercial clearance
          </a>
          <a
            href="/landlord-end-of-tenancy-clearance"
            className="underline-offset-4 hover:text-white hover:underline"
          >
            Landlord &amp; end of tenancy
          </a>
          <a
            href="/professionals"
            className="underline-offset-4 hover:text-white hover:underline"
          >
            For professionals
          </a>
          <a
            href="/about"
            className="underline-offset-4 hover:text-white hover:underline"
          >
            About us
          </a>
        </nav>


        {/* Footer Grid */}

        <div className="grid md:grid-cols-3 gap-10 text-sm text-text-muted">

          <div>

            <p className="mb-2">
              Phone: 07459 420152
            </p>

            <p>
              Send photos on WhatsApp for an estimate
            </p>

          </div>

          <div>

            <p className="mb-2">
              Email: gary@crawfordhouseclearance.co.uk
            </p>

            <p>
              Central Scotland
            </p>

          </div>

          <div>

            <p className="mb-2">
              SEPA-registered waste carrier
            </p>

            <p>
              WCR/R/3023449
            </p>

          </div>

        </div>


        {/* Copyright */}

        <div className="mt-12 pt-6 border-t border-border-soft text-xs text-stone-400">
          © {new Date().getFullYear()} Crawford House Clearance
          <span className="mx-2" aria-hidden="true">
            ·
          </span>
          <a
            href="/privacy"
            className="text-stone-400 hover:text-stone-200 underline-offset-2 hover:underline"
          >
            Privacy policy
          </a>
          <span className="mx-2" aria-hidden="true">
            ·
          </span>
          <button
            type="button"
            onClick={() => setSettingsOpen(true)}
            className="text-stone-400 underline-offset-2 hover:text-stone-200 hover:underline"
          >
            Cookie settings
          </button>
        </div>

      </div>

      <CookieConsentBanner
        open={settingsOpen}
        onChoice={() => setSettingsOpen(false)}
        showWhenUndecided={false}
      />

      <MobileCallBar />

    </footer>
  )
}

export default Footer
