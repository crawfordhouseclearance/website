import { capturePostHog } from "../analytics/posthog"
import { PhoneIcon } from "./ContactIcons"

export default function Hero() {
  return (
    <section
      className="relative overflow-hidden min-h-[76vh] md:min-h-0 md:h-[60vh] flex items-start md:items-center justify-center md:justify-start texture-overlay px-6 sm:px-8 md:pl-16 lg:pl-24 md:pr-10 pt-8 pb-10 md:py-0"
    >

      {/* Background Image */}
      <img
        src="/images/web/home-hero-house-clearance.webp"
        className="absolute inset-0 w-full h-full object-cover max-sm:object-[68%_50%] sm:object-[50%_50%] brightness-[0.93] saturate-[0.9]"
        alt="Clearance van outside a stone house in Central Scotland"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-black/45 md:bg-transparent md:bg-gradient-to-r md:from-black/65 md:via-black/35 md:to-transparent" />

      {/* Hero Content */}
      <div
        className="relative w-full max-w-md mx-auto md:mx-0 md:ml-12 lg:ml-20 md:max-w-xl text-center md:text-left antialiased"
      >

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white max-md:leading-[1.1] md:leading-tight drop-shadow-sm">
          Probate & house clearance
        </h1>

        <p className="mt-3 md:mt-5 text-text-main text-base md:text-lg max-md:leading-[1.4] md:leading-relaxed drop-shadow-sm">
          We help families, executors and solicitors clear homes after a
          bereavement. We also offer full and partial house clearance across
          Falkirk, Stirling, Cumbernauld and the outskirts of Glasgow.
        </p>

        <div className="mt-4 md:mt-7 flex flex-wrap justify-center gap-3 md:justify-start">
          <a
            href="#contact"
            onClick={() => capturePostHog("quote_cta_clicked", { source: "hero" })}
            className="inline-block bg-cta text-brand-deep px-5 py-2 md:px-6 md:py-3 rounded-lg font-medium text-sm md:text-base shadow-xl shadow-black/50 ring-2 ring-white/35 hover:bg-cta-hover hover:shadow-2xl hover:shadow-black/60 hover:ring-white/50 transition-[background-color,box-shadow,ring-color,ring-opacity] duration-200"
          >
            Get a Quote
          </a>
          <a
            href="tel:07459420152"
            onClick={() => capturePostHog("phone_clicked", { source: "hero" })}
            className="inline-flex items-center gap-2 rounded-lg border border-white/40 bg-black/30 px-5 py-2 md:px-6 md:py-3 text-sm md:text-base font-medium text-white backdrop-blur-sm transition-colors hover:border-white/70 hover:bg-black/40"
          >
            <PhoneIcon className="h-4 w-4" />
            Call 07459 420152
          </a>
        </div>

        <ul className="mt-2.5 md:mt-8 flex flex-wrap justify-center md:justify-start gap-x-2.5 md:gap-x-5 gap-y-0.5 md:gap-y-2 text-xs md:text-sm text-white/90 max-md:leading-[1.4] list-none px-0">
          <li>✓ Fully insured</li>
          <li>✓ SEPA-registered waste carrier</li>
          <li>✓ Waste transfer notes</li>
          <li>✓ Free quotes from photos</li>
        </ul>

      </div>

    </section>
  )
}
