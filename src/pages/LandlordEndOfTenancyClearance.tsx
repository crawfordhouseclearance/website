import { useEffect } from "react"
import ServicePageLayout from "../components/ServicePageLayout"
import { applyPageMeta } from "../seo/pageMeta"

const PAGE_URL =
  "https://www.crawfordhouseclearance.co.uk/landlord-end-of-tenancy-clearance"

function LandlordClearanceJsonLd() {
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Landlord and end-of-tenancy clearance",
      serviceType: "End-of-tenancy property clearance",
      url: PAGE_URL,
      description:
        "End-of-tenancy clearance of furniture and belongings for landlords, letting agents and tenants across Falkirk, Stirling, Cumbernauld and the outskirts of Glasgow.",
      areaServed: ["Falkirk", "Stirling", "Cumbernauld", "Larbert", "Grangemouth", "Denny", "Kilsyth", "Kirkintilloch", "Bishopbriggs", "Airdrie", "Coatbridge", "Central Scotland"],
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
          name: "Landlord and End-of-Tenancy Clearance",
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

const clearanceNeeds = [
  {
    title: "Furniture and contents left behind",
    text: "We remove unwanted furniture, white goods and household contents from the rooms listed in the quote.",
  },
  {
    title: "Ready for the next step",
    text: "Cleared rooms are swept and ready for cleaning, repairs, an inspection or re-letting.",
  },
  {
    title: "Keys and access",
    text: "We arrange keys, access and handover with the landlord, letting agent, tenant or other authorised contact.",
  },
  {
    title: "Items that stay",
    text: "Fixtures, appliances or furnishings staying for the next tenant are listed in the quote and left in place.",
  },
] as const

const faqs = [
  {
    question: "Can you collect keys from a landlord or letting agent?",
    answer:
      "Yes, if the authorised property contact arranges it. We confirm where to collect the keys, how to return them and who we hand the property back to.",
  },
  {
    question: "Can you remove items left by a former tenant?",
    answer:
      "Yes, when the person instructing us is authorised to have them removed. The quote lists what goes and what stays.",
  },
  {
    question: "Can clearance be arranged around repairs or cleaning?",
    answer:
      "Yes. Tell us when the cleaners or trades are booked and we fit the clearance around them.",
  },
  {
    question: "How much does an end-of-tenancy clearance cost?",
    answer:
      "Every job is quoted individually, and we can quote from photos sent by WhatsApp. As a guide, a 1-bedroom flat is typically £300 to £600 and a 2-bedroom property £450 to £900. Items with resale value come off the price.",
  },
  {
    question: "Is waste documentation available?",
    answer:
      "Yes. Crawford House Clearance is a SEPA-registered waste carrier, registration WCR/R/3023449, and we provide a waste transfer note for what we take away.",
  },
] as const

export default function LandlordEndOfTenancyClearance() {
  useEffect(() => {
    applyPageMeta("landlord-end-of-tenancy-clearance")
  }, [])

  return (
    <>
      <LandlordClearanceJsonLd />

      <ServicePageLayout
        breadcrumbLabel="Landlord and End-of-Tenancy Clearance"
        eyebrow="Landlords, letting agents and tenants"
        title="Landlord and End-of-Tenancy Clearance"
        introduction="End-of-tenancy clearance for landlords, letting agents and tenants across Falkirk, Stirling, Cumbernauld and the outskirts of Glasgow, removing furniture and belongings left behind between tenancies. You get a written quote before we start."
        imageSrc="/images/web/service_domestic_03.webp"
        imageAlt="Bedroom contents before an end-of-tenancy clearance"
      >
        <section className="py-20 md:py-24">
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-3xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
                Between tenancies
              </p>
              <h2 className="text-3xl font-semibold text-white">
                Get the Property Ready for What Comes Next
              </h2>
              <p className="mt-5 leading-relaxed text-text-muted">
                Clearing a rental often has to fit between the tenant leaving
                and the cleaners, trades or next tenant arriving. Tell us the
                dates and we plan the clearance around them.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {clearanceNeeds.map((item) => (
                <article key={item.title} className="card-surface p-7 md:p-8">
                  <h3 className="text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-4 leading-relaxed text-text-muted">
                    {item.text}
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
                Before the job
              </p>
              <h2 className="text-3xl font-semibold text-white">
                Access, Instructions and Handover
              </h2>
              <p className="mt-5 leading-relaxed text-text-muted">
                Whoever arranges the work, whether landlord, letting agent or
                tenant, must be authorised to instruct us. We confirm who
                provides access, what is removed and where the keys go
                afterwards.
              </p>
              <p className="mt-5 leading-relaxed text-text-muted">
                List any fixtures, appliances or furnishings staying for the
                next tenancy. When we finish, the cleared areas are swept and
                ready for cleaning, repairs or inspection.
              </p>
            </div>

            <aside className="card-surface p-8">
              <h3 className="text-xl font-semibold text-white">
                What to Send for a Quote
              </h3>
              <ul className="mt-6 space-y-3 text-text-muted">
                <li>The property postcode and rooms to be cleared</li>
                <li>Photos of the furniture and contents left behind</li>
                <li>A list of fixtures, appliances or belongings that must stay</li>
                <li>Parking, stairs and anything else about access</li>
                <li>Key collection and return arrangements</li>
                <li>Dates for cleaning, repairs or handover</li>
              </ul>
            </aside>
          </div>
        </section>

        <section className="py-20 md:py-24">
          <div className="max-w-6xl mx-auto px-6 grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:items-center">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
                Licensed waste handling
              </p>
              <h2 className="text-3xl font-semibold text-white">
                Waste Handling and Documentation
              </h2>
              <p className="mt-5 leading-relaxed text-text-muted">
                Crawford House Clearance is a SEPA-registered waste carrier
                with £2 million public liability insurance. Usable items go to
                local charities or are sold, and resale value comes off the
                price. Waste goes to licensed sites, and you get a waste
                transfer note for your records.
              </p>
              <a
                href="/professionals"
                className="mt-6 inline-block text-sm text-stone-200 underline underline-offset-4 hover:text-white"
              >
                Information for letting agents and property professionals
              </a>
            </div>

            <img
              src="/images/web/service_domestic_04.webp"
              alt="Interior ready for cleaning or onward property work"
              loading="lazy"
              className="aspect-[4/3] w-full rounded-lg border border-border-soft object-cover"
            />
          </div>
        </section>

        <section className="section-surface section-divider py-20 md:py-24">
          <div className="max-w-4xl mx-auto px-6">
            <p className="mb-3 text-center text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
              Practical questions
            </p>
            <h2 className="text-center text-3xl font-semibold text-white">
              Landlord and End-of-Tenancy FAQs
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
