import { useEffect, useRef, useState, type MouseEvent } from "react"
import { useLocation } from "react-router-dom"
import { capturePostHog } from "../analytics/posthog"
import { PhoneIcon, WhatsAppIcon } from "./ContactIcons"

const navigationItems = [
  { label: "Probate & executry", href: "/probate-house-clearance" },
  { label: "House clearance", href: "/house-clearance" },
  { label: "Our work", href: "/#jobs" },
  { label: "For solicitors", href: "/professionals" },
  { label: "Contact", href: "/#contact" },
] as const

/**
 * "Contact" scrolls to the enquiry form on the current page when there is one
 * (`#quote` on service pages, `#contact` on the homepage) instead of sending
 * the visitor back to the homepage.
 */
function scrollToPageForm(event: MouseEvent<HTMLAnchorElement>) {
  const target =
    document.getElementById("quote") ?? document.getElementById("contact")

  if (!target) return

  event.preventDefault()
  target.scrollIntoView({ behavior: "smooth" })
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const { pathname } = useLocation()

  useEffect(() => {
    if (!menuOpen) return

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return

      setMenuOpen(false)
      menuButtonRef.current?.focus()
    }

    const closeOnOutsidePointer = (event: PointerEvent) => {
      if (headerRef.current?.contains(event.target as Node)) return

      setMenuOpen(false)
    }

    document.addEventListener("keydown", closeOnEscape)
    document.addEventListener("pointerdown", closeOnOutsidePointer)

    return () => {
      document.removeEventListener("keydown", closeOnEscape)
      document.removeEventListener("pointerdown", closeOnOutsidePointer)
    }
  }, [menuOpen])

  return (
    <header ref={headerRef} className="site-surface sticky top-0 z-50">

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex items-center justify-between">

        {/* Logo + Title */}

        <a
          href="/"
          className="flex min-w-0 items-center gap-2 sm:gap-4"
          onClick={(e) => {
            if (window.location.pathname === "/") {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: "smooth" })
            }
          }}
        >

          <img
            src="/images/logo-white.svg"
            alt="Crawford House Clearance logo"
            className="h-10 w-auto shrink-0 relative top-[1px] opacity-90 hover:opacity-100 transition sm:h-12"
          />

          <div className="whitespace-nowrap text-[10px] font-semibold tracking-[0.12em] text-text-main sm:text-sm sm:tracking-widest md:text-base lg:text-sm lg:tracking-wider">
            CRAWFORD HOUSE CLEARANCE
          </div>

        </a>


        <div className="ml-3 flex shrink-0 items-center gap-2 sm:gap-3 lg:ml-8 lg:gap-5">

          {/* Navigation */}

          <nav className="hidden gap-6 text-sm text-text-main lg:flex" aria-label="Primary navigation">

            {navigationItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                aria-current={item.href === pathname ? "page" : undefined}
                onClick={item.label === "Contact" ? scrollToPageForm : undefined}
                className="transition-colors hover:text-white aria-[current=page]:text-white aria-[current=page]:underline aria-[current=page]:underline-offset-8"
              >
                {item.label}
              </a>
            ))}

          </nav>

          <a
            href="tel:07459420152"
            onClick={() => capturePostHog("phone_clicked", { source: "header" })}
            className="hidden shrink-0 items-center gap-2 rounded-md bg-cta px-4 py-2 text-sm font-semibold text-brand-deep transition hover:bg-cta-hover xl:inline-flex"
          >
            <PhoneIcon className="h-4 w-4" />
            07459 420152
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            className="inline-flex shrink-0 items-center justify-center rounded-md border border-border-soft p-2 text-text-muted transition-colors hover:border-stone-500 hover:text-white lg:hidden"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              {menuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              )}
            </svg>
          </button>

          <a
            href="https://wa.me/447459420152"
            onClick={() => capturePostHog("whatsapp_clicked", { source: "header" })}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center rounded-md border border-border-soft p-2 text-text-muted hover:text-white hover:border-stone-500 transition-colors"
            aria-label="Message us on WhatsApp (opens in a new tab)"
          >
            <WhatsAppIcon className="h-5 w-5" />
          </a>

        </div>

        {menuOpen && (
          <nav
            id="mobile-navigation"
            className="site-surface absolute right-4 top-full mt-2 w-60 rounded-lg border border-border-soft p-2 text-base text-text-main shadow-2xl sm:right-6 lg:hidden"
            aria-label="Primary navigation"
          >
            {navigationItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                aria-current={item.href === pathname ? "page" : undefined}
                className="block rounded-md px-4 py-3 transition-colors hover:bg-white/5 hover:text-white focus:bg-white/5 focus:text-white aria-[current=page]:bg-white/5 aria-[current=page]:text-white"
                onClick={(event) => {
                  if (item.label === "Contact") scrollToPageForm(event)
                  setMenuOpen(false)
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}

      </div>

    </header>
  )
}
