import { useEffect } from "react"
import ServicePageLayout from "../components/ServicePageLayout"
import { applyPageMeta } from "../seo/pageMeta"

const PAGE_URL =
  "https://www.crawfordhouseclearance.co.uk/commercial-clearance"

function CommercialServiceJsonLd() {
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Commercial property clearance",
      serviceType: "Commercial clearance",
      url: PAGE_URL,
      description:
        "Commercial clearance of furniture, stock and removable fittings from offices, shops and units in Falkirk, Stirling, Cumbernauld and the outskirts of Glasgow.",
      areaServed: ["Falkirk", "Stirling", "Cumbernauld", "Larbert", "Grangemouth", "Central Scotland"],
      provider: {
        "@type": "LocalBusiness",
        name: "Crawford House Clearance",
        url: "https://www.crawfordhouseclearance.co.uk/",
        telephone: "+447459420152",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.crawfordhouseclearance.co.uk/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Commercial Clearance",
          item: PAGE_URL,
        },
      ],
    },
  ]

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}

const clearanceTypes = [
  {
    title: "Office clearance",
    text: "Desks, chairs, storage furniture and loose contents removed before a move, refit or handover.",
  },
  {
    title: "Shop and unit clearance",
    text: "Stock, furniture, removable fittings and general contents cleared from shops and small commercial units.",
  },
  {
    title: "Landlord and managed premises",
    text: "We arrange access, keys and handover with the landlord, estate agent or other property contact.",
  },
  {
    title: "Before a lease ends",
    text: "Furniture, stock and general contents removed so the premises can be handed back to the landlord.",
  },
] as const

const faqs = [
  {
    question: "Can clearance work be planned around business hours?",
    answer:
      "Yes. Tell us your opening hours and access rules when you get in touch, and we plan the clearance around them.",
  },
  {
    question: "Can you clear both furniture and stock?",
    answer:
      "Yes. Send photos or an inventory so we can see how much there is before we quote.",
  },
  {
    question: "Do you work with landlords and property professionals?",
    answer:
      "Yes. We arrange access, keys and handover with the authorised landlord, estate agent or property contact.",
  },
  {
    question: "Do you clear building waste or hazardous waste?",
    answer:
      "No. We don't clear construction sites, building rubble, hazardous waste or fly-tipped waste. Our work is clearing furniture, stock and general contents from homes and premises.",
  },
  {
    question: "What disposal paperwork is available?",
    answer:
      "Crawford House Clearance is a SEPA-registered waste carrier, registration WCR/R/3023449, with £2 million public liability insurance. Waste goes to licensed sites and you get a waste transfer note.",
  },
] as const

export default function CommercialClearance() {
  useEffect(() => {
    applyPageMeta("commercial-clearance")
  }, [])

  return (
    <>
      <CommercialServiceJsonLd />

      <ServicePageLayout
        breadcrumbLabel="Commercial Clearance"
        eyebrow="Falkirk, Stirling and Central Scotland"
        title="Commercial Property Clearance"
        introduction="Commercial clearance in Falkirk, Stirling and Cumbernauld for offices, shops and units, removing furniture, stock and removable fittings. House clearance is our main work, but we take on smaller commercial jobs. Tell us what is involved and we will let you know if we can help."
        imageSrc="/images/web/service_commercial_01.webp"
        imageAlt="Commercial premises prepared for property clearance"
      >
        <section className="py-20 md:py-24">
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-3xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
                Commercial clearance services
              </p>
              <h2 className="text-3xl font-semibold text-white">
                Offices, Shops and Units
              </h2>
              <p className="mt-5 leading-relaxed text-text-muted">
                Commercial clearances often have fixed access times and a new
                tenant waiting. We find out what goes, what stays and how the
                space should be left, and put it in a written quote before we
                start.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {clearanceTypes.map((clearance) => (
                <article key={clearance.title} className="card-surface p-7 md:p-8">
                  <h3 className="text-xl font-semibold text-white">
                    {clearance.title}
                  </h3>
                  <p className="mt-4 leading-relaxed text-text-muted">
                    {clearance.text}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-surface section-divider py-20 md:py-24">
          <div className="max-w-6xl mx-auto px-6 grid gap-12 md:grid-cols-2 md:items-start">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
                Planned around the business
              </p>
              <h2 className="text-3xl font-semibold text-white">
                Access, Contents and Handover
              </h2>
              <p className="mt-5 leading-relaxed text-text-muted">
                If the premises are still in use, tell us your opening hours
                and access rules and we plan around them. The quote lists the
                rooms included and any furniture, stock or fittings that must
                stay.
              </p>
              <p className="mt-5 leading-relaxed text-text-muted">
                When we finish, the cleared floors and access routes are ready
                for the next tenant, an inspection or handover.
              </p>
            </div>

            <aside className="card-surface p-8">
              <h3 className="text-xl font-semibold text-white">
                Useful Details for a Quote
              </h3>
              <ul className="mt-6 space-y-3 text-text-muted">
                <li>The premises location and type of business space</li>
                <li>The rooms, floors or units included in the work</li>
                <li>Photos or an inventory of furniture, stock and fittings</li>
                <li>Vehicle access, stairs, lifts and the hours we can work</li>
                <li>The date the premises need to be clear</li>
              </ul>
            </aside>
          </div>
        </section>

        <section className="py-20 md:py-24">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid gap-12 md:grid-cols-[0.85fr_1.15fr] md:items-center">
              <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
                  Clearance examples
                </p>
                <h2 className="text-3xl font-semibold text-white">
                  Commercial Interiors and Units
                </h2>
                <p className="mt-5 leading-relaxed text-text-muted">
                  We clear furniture, loose stock, removable fittings and
                  general contents from offices, shops and units. The quote
                  lists exactly what is included.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <img
                  src="/images/web/service_commercial_02.webp"
                  alt="Furniture and contents in a commercial clearance area"
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-lg border border-border-soft object-cover"
                />
                <img
                  src="/images/web/service_commercial_04.webp"
                  alt="Commercial premises during clearance work"
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-lg border border-border-soft object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="section-surface section-divider py-20 md:py-24">
          <div className="max-w-4xl mx-auto px-6">
            <div className="mb-12 text-center">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
                Service area
              </p>
              <h2 className="text-3xl font-semibold text-white">
                Commercial Clearance Across Central Scotland
              </h2>
              <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-text-muted">
                From our base in Banknock, we cover Falkirk, Stirling,
                Cumbernauld and the outskirts of Glasgow. Send the premises
                postcode and access details and we will confirm we cover it.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm">
                <a
                  href="/house-clearance-falkirk"
                  className="text-stone-200 underline underline-offset-4 hover:text-white"
                >
                  House clearance in Falkirk
                </a>
                <a
                  href="/house-clearance-stirling"
                  className="text-stone-200 underline underline-offset-4 hover:text-white"
                >
                  House clearance in Stirling
                </a>
              </div>
            </div>

            <h2 className="text-center text-3xl font-semibold text-white">
              Commercial Clearance FAQs
            </h2>
            <div className="mt-10 space-y-4">
              {faqs.map((faq) => (
                <details key={faq.question} className="card-surface group p-6">
                  <summary className="cursor-pointer list-none pr-8 font-semibold text-white">
                    {faq.question}
                  </summary>
                  <p className="mt-4 leading-relaxed text-text-muted">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </ServicePageLayout>
    </>
  )
}
