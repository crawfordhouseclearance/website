import { useEffect } from "react"
import ServicePageLayout from "../components/ServicePageLayout"
import { applyPageMeta } from "../seo/pageMeta"

const PAGE_URL = "https://www.crawfordhouseclearance.co.uk/professionals"

function ProfessionalsServiceJsonLd() {
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Property clearance for professionals",
      serviceType: "Professional property clearance support",
      url: PAGE_URL,
      description:
        "Probate, executry and end-of-tenancy clearance for solicitors, executors, estate agents, landlords and letting agents across Falkirk, Stirling, Cumbernauld and the outskirts of Glasgow.",
      areaServed: ["Falkirk", "Stirling", "Cumbernauld", "Larbert", "Grangemouth", "Denny", "Kilsyth", "Kirkintilloch", "Bishopbriggs", "Bearsden", "Airdrie", "Central Scotland"],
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
          name: "Professionals",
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

const professionalNeeds = [
  {
    title: "Solicitors and executors",
    text: "We follow the executor's instructions on what to keep, who can give us access and when the house needs to be clear. We work to your deadlines and don't give legal advice.",
  },
  {
    title: "Estate agents",
    text: "We agree how to leave the property and arrange keys and access around marketing, viewings and completion.",
  },
  {
    title: "Landlords and letting agents",
    text: "We remove what tenants have left behind so you can arrange cleaning, repairs, an inspection or re-letting.",
  },
  {
    title: "Other property professionals",
    text: "We work from your written list to clear a property for valuation, sale or a new tenancy.",
  },
] as const

const processSteps = [
  {
    number: "01",
    title: "Name the authorised contact",
    text: "Tell us who can give instructions, approve the quote and receive updates.",
  },
  {
    number: "02",
    title: "Agree what is included",
    text: "The written quote lists the rooms, contents, items to keep and anything excluded.",
  },
  {
    number: "03",
    title: "Arrange access and dates",
    text: "We agree how to collect the keys and get in, and check any deadlines for a sale, tenancy or other work.",
  },
  {
    number: "04",
    title: "Clear and hand back",
    text: "We remove the contents on the quote, sweep the cleared areas, return the keys as arranged and provide a waste transfer note.",
  },
] as const

const faqs = [
  {
    question: "Can you take instructions from a solicitor or executor?",
    answer:
      "Yes. We agree what to remove and what to keep with the executor or their solicitor. We also arrange access and handover with them.",
  },
  {
    question: "Does the client need to be there?",
    answer:
      "No, provided we have permission to enter. We agree key collection and return with the named contact, who also approves any changes.",
  },
  {
    question: "How do you keep track of what needs to stay?",
    answer:
      "We list those items in the quote and check the list on the day. The named contact should tell us about any changes.",
  },
  {
    question: "Can the value of the contents reduce the cost?",
    answer:
      "Yes. We deduct the resale value from the price. Good items we can't sell go to local charities and community projects.",
  },
  {
    question: "Do you provide a waste transfer note?",
    answer:
      "Yes. Crawford House Clearance is a SEPA-registered waste carrier, registration WCR/R/3023449, with £2 million public liability insurance. Waste goes to licensed sites and you get a waste transfer note.",
  },
] as const

export default function Professionals() {
  useEffect(() => {
    applyPageMeta("professionals")
  }, [])

  return (
    <>
      <ProfessionalsServiceJsonLd />

      <ServicePageLayout
        breadcrumbLabel="Professionals"
        eyebrow="Solicitors, executors, estate agents and landlords"
        title="Property clearance for professionals"
        introduction="We carry out probate, executry and end-of-tenancy clearances for solicitors, executors, estate agents and letting agents across Falkirk, Stirling, Cumbernauld and the outskirts of Glasgow. You deal directly with Gary Crawford, the owner."
        imageSrc="/images/web/service_probate_03.webp"
        imageAlt="Writing desk and boxes in a room before clearance"
      >
        <section className="py-20 md:py-24">
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-3xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
                Your written quote
              </p>
              <h2 className="text-3xl font-semibold text-white">
                What we agree before the clearance
              </h2>
              <p className="mt-5 leading-relaxed text-text-muted">
                Gary is your contact from quote to handover. He confirms who can
                give instructions, what to remove and what to leave. Your
                written quote covers these details, access and handover.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {professionalNeeds.map((item) => (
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
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-3xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
                How it works
              </p>
              <h2 className="text-3xl font-semibold text-white">
                From instructions to handover
              </h2>
            </div>

            <ol className="mt-12 grid gap-6 md:grid-cols-2">
              {processSteps.map((step) => (
                <li key={step.number} className="card-surface p-7 md:p-8">
                  <p className="text-sm font-semibold tracking-[0.16em] text-stone-300">
                    {step.number}
                  </p>
                  <h3 className="mt-3 text-xl font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-4 leading-relaxed text-text-muted">
                    {step.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="py-20 md:py-24">
          <div className="max-w-6xl mx-auto px-6 grid gap-12 md:grid-cols-2 md:items-start">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
                Our services
              </p>
              <h2 className="text-3xl font-semibold text-white">
                Probate, executry and end-of-tenancy work
              </h2>
              <p className="mt-5 leading-relaxed text-text-muted">
                For probate and executry clearances, we follow the
                executor&rsquo;s instructions and set aside anything to be kept.
                For landlords, we clear the property ready for cleaning,
                repairs, inspection or re-letting.
              </p>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm">
                <a
                  href="/probate-house-clearance"
                  className="text-stone-200 underline underline-offset-4 hover:text-white"
                >
                  Probate and executry house clearance
                </a>
                <a
                  href="/landlord-end-of-tenancy-clearance"
                  className="text-stone-200 underline underline-offset-4 hover:text-white"
                >
                  Landlord and end-of-tenancy clearance
                </a>
              </div>
            </div>

            <aside className="card-surface p-8">
              <h3 className="text-xl font-semibold text-white">
                What we need for a quote
              </h3>
              <ul className="mt-6 space-y-3 text-text-muted">
                <li>Property address and the authorised contact</li>
                <li>Rooms, storage areas and contents included</li>
                <li>Belongings or fixtures that must stay</li>
                <li>Photos or an inventory, if you have them</li>
                <li>Access, parking and key arrangements</li>
                <li>Dates for a sale, tenancy, cleaning or other work</li>
              </ul>
            </aside>
          </div>
        </section>

        <section className="section-surface section-divider py-20 md:py-24">
          <div className="max-w-4xl mx-auto px-6">
            <p className="mb-3 text-center text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
              Access, costs and paperwork
            </p>
            <h2 className="text-center text-3xl font-semibold text-white">
              Clearance FAQs for professionals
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
