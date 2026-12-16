const probateIncludes = [
  "We work with you or your solicitor",
  "We plan around viewings, handover and sale dates",
  "Good, usable items go to local charities",
] as const

const otherServices = [
  {
    id: "domestic",
    title: "Full & partial house clearance",
    text: "We clear whole homes, single rooms, lofts, garages and sheds. If you're moving or downsizing, tell us what to leave and we'll work from your list.",
    image: "/images/web/service_domestic_1.webp",
    alt: "Living room with furniture and belongings before a house clearance",
    href: "/house-clearance",
    cta: "House clearance details",
  },
  {
    id: "landlord",
    title: "Landlord & end-of-tenancy clearance",
    text: "We work with landlords and letting agents to remove furniture and belongings between tenancies, ready for cleaning, repairs or re-letting.",
    image: "/images/web/service_domestic_04.webp",
    alt: "Empty bedroom ready for the next tenant after a clearance",
    href: "/landlord-end-of-tenancy-clearance",
    cta: "Landlord clearance details",
  },
] as const

export default function Services() {
  return (
    <section className="section-surface section-divider py-20 md:py-24">

      <div className="max-w-6xl mx-auto px-6">

        <div className="text-center">

          <h2 className="text-3xl font-semibold text-white">
            How we can help
          </h2>

          <p className="text-text-main/85 mt-4 mb-12 md:mb-14 max-w-2xl mx-auto leading-relaxed">
            We&rsquo;re fully insured and SEPA-registered. We cover{" "}
            <a href="/house-clearance-falkirk" className="text-white underline underline-offset-4 hover:text-cta">
              Falkirk
            </a>
            ,{" "}
            <a href="/house-clearance-stirling" className="text-white underline underline-offset-4 hover:text-cta">
              Stirling
            </a>
            ,{" "}
            <a href="/house-clearance-cumbernauld" className="text-white underline underline-offset-4 hover:text-cta">
              Cumbernauld
            </a>
            ,{" "}
            <a href="/house-clearance-coatbridge" className="text-white underline underline-offset-4 hover:text-cta">
              Coatbridge
            </a>
            ,{" "}
            <a href="/house-clearance-kirkintilloch" className="text-white underline underline-offset-4 hover:text-cta">
              Kirkintilloch
            </a>{" "}
            and the outskirts of Glasgow.
          </p>

        </div>

        <article
          id="probate"
          className="scroll-mt-28 card-surface overflow-hidden shadow-lg md:grid md:grid-cols-[0.9fr_1.1fr]"
        >

          <div className="relative aspect-[4/3] md:aspect-auto md:min-h-full">
            <img
              src="/images/web/service_probate_01.webp"
              alt="Furnished bedroom in a family home before a probate clearance"
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
            />
          </div>

          <div className="p-7 md:p-10">

            <h3 className="text-2xl font-semibold text-white md:text-3xl">
              Probate &amp; executry house clearance
            </h3>

            <p className="mt-4 text-text-main/85 leading-relaxed">
              When a family home needs clearing after a bereavement, we start by
              asking what you&rsquo;d like to keep. We agree what to take away
              and work to the dates the family or executor gives us.
            </p>

            <ul className="mt-5 space-y-2 text-text-main/85">
              {probateIncludes.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden="true" className="text-cta">✓</span>
                  {item}
                </li>
              ))}
            </ul>

            <a
              href="/probate-house-clearance"
              className="mt-7 inline-flex rounded-lg bg-cta px-5 py-3 text-sm font-semibold text-brand-deep transition hover:bg-cta-hover"
            >
              Probate &amp; executry clearance
            </a>

            <p className="mt-4 text-sm text-text-main/80">
              <a href="/executry-house-clearance-guide" className="text-white underline underline-offset-4 hover:text-cta">
                Checklist for clearing a family home during executry
              </a>
            </p>

          </div>

        </article>

        <div className="mt-6 grid gap-6 md:grid-cols-2">

          {otherServices.map((service) => (
            <article
              key={service.id}
              id={service.id}
              className="scroll-mt-28 card-surface overflow-hidden shadow-lg flex flex-col"
            >

              <img
                src={service.image}
                alt={service.alt}
                className="aspect-[16/9] w-full object-cover"
                loading="lazy"
              />

              <div className="p-7 md:p-8 flex flex-1 flex-col">

                <h3 className="text-2xl font-semibold text-white">
                  {service.title}
                </h3>

                <p className="mt-4 text-text-main/85 leading-relaxed">
                  {service.text}
                </p>

                <div className="mt-auto pt-7">
                  <a
                    href={service.href}
                    className="inline-flex rounded-lg border border-border-soft px-5 py-3 text-sm font-semibold text-white transition hover:border-stone-400"
                  >
                    {service.cta}
                  </a>
                </div>

              </div>

            </article>
          ))}

        </div>

        <p id="commercial" className="scroll-mt-28 mt-8 text-center text-sm text-text-main/80">
          We also clear offices, shops and other commercial premises.{" "}
          <a href="/commercial-clearance" className="text-white underline underline-offset-4 hover:text-cta">
            Commercial clearance
          </a>
        </p>

      </div>

    </section>
  )
}
