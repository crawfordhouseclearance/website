import { capturePostHog } from "../analytics/posthog"
import { PhoneIcon } from "../components/ContactIcons"

const credentials = [
  {
    label: "SEPA-registered waste carrier",
    detail: "Registration WCR/R/3023449",
    href: "https://www2.sepa.scot/wastecarriers",
  },
  { label: "Fully insured", detail: "£2 million public liability cover" },
  {
    label: "Waste transfer notes",
    detail: "Paperwork for everything taken to licensed sites",
  },
] as const

export default function MeetGary() {
  return (
    <section id="about" className="py-20 md:py-24">
      <div className="max-w-6xl mx-auto px-6 grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:items-center md:gap-14">
        <img
          src="/images/web/about_gary_portrait.webp"
          alt="Gary Crawford, owner of Crawford House Clearance, in a company jacket"
          width={600}
          height={750}
          loading="lazy"
          className="mx-auto w-full max-w-sm rounded-xl border border-border-soft object-cover md:max-w-none"
        />

        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
            Who you&rsquo;ll deal with
          </p>
          <h2 className="text-3xl font-semibold text-white">
            Speak to Gary directly
          </h2>
          <p className="mt-5 leading-relaxed text-text-main/85">
            I&rsquo;m Gary Crawford. I set up Crawford House Clearance to help
            families, executors and solicitors clear homes with care. I&rsquo;m
            a SEPA-registered waste carrier.
          </p>
          <p className="mt-4 leading-relaxed text-text-main/85">
            When you call or message, you speak to me. I&rsquo;ll visit or look
            at your photos, give you a written quote and keep you updated until
            I hand the keys back.
          </p>
          <p className="mt-4 leading-relaxed text-text-main/85">
            I take good furniture and household items to local charities. I
            reuse, repurpose or recycle what I can and only use landfill as a
            last resort.
          </p>

          <ul className="mt-7 grid gap-3 sm:grid-cols-3">
            {credentials.map((item) => (
              <li key={item.label} className="card-surface p-4">
                <p className="text-sm font-semibold text-white">{item.label}</p>
                {"href" in item ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block text-sm text-text-main/80 underline underline-offset-4 hover:text-white"
                  >
                    {item.detail}
                  </a>
                ) : (
                  <p className="mt-1 text-sm text-text-main/80">{item.detail}</p>
                )}
              </li>
            ))}
          </ul>

          <a
            href="tel:07459420152"
            onClick={() => capturePostHog("phone_clicked", { source: "about" })}
            className="mt-7 inline-flex items-center gap-2 rounded-md bg-cta px-5 py-3 font-semibold text-brand-deep transition hover:bg-cta-hover"
          >
            <PhoneIcon className="h-4 w-4" />
            Call Gary on 07459 420152
          </a>
          <p className="mt-5">
            <a
              href="/about"
              className="text-stone-200 underline underline-offset-4 hover:text-white"
            >
              More about Crawford House Clearance
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
