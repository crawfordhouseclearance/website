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
            House Clearance
          </a>
          <a
            href="/probate-house-clearance"
            className="underline-offset-4 hover:text-white hover:underline"
          >
            Probate &amp; Executry Clearance
          </a>
          <a
            href="/executry-house-clearance-guide"
            className="underline-offset-4 hover:text-white hover:underline"
          >
            Executry Clearance Guide
          </a>
          <a
            href="/house-clearance-falkirk"
            className="underline-offset-4 hover:text-white hover:underline"
          >
            House Clearance in Falkirk
          </a>
          <a
            href="/house-clearance-stirling"
            className="underline-offset-4 hover:text-white hover:underline"
          >
            House Clearance in Stirling
          </a>
          <a
            href="/house-clearance-cumbernauld"
            className="underline-offset-4 hover:text-white hover:underline"
          >
            House Clearance in Cumbernauld
          </a>
          <a
            href="/house-clearance-coatbridge"
            className="underline-offset-4 hover:text-white hover:underline"
          >
            House Clearance in Coatbridge
          </a>
          <a
            href="/house-clearance-kirkintilloch"
            className="underline-offset-4 hover:text-white hover:underline"
          >
            House Clearance in Kirkintilloch
          </a>
          <a
            href="/commercial-clearance"
            className="underline-offset-4 hover:text-white hover:underline"
          >
            Commercial Clearance
          </a>
          <a
            href="/landlord-end-of-tenancy-clearance"
            className="underline-offset-4 hover:text-white hover:underline"
          >
            Landlord &amp; End-of-Tenancy
          </a>
          <a
            href="/professionals"
            className="underline-offset-4 hover:text-white hover:underline"
          >
            For Professionals
          </a>
        </nav>


        {/* Footer Grid */}

        <div className="grid md:grid-cols-3 gap-10 text-sm text-text-muted">

          <div>

            <p className="mb-2">
              Phone: 07459 420152
            </p>

            <p>
              WhatsApp for photo estimates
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
              SEPA Registered Waste Carrier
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
            Privacy Policy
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
