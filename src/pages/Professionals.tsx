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
    text: "We clear the homes of people who have died, following the executor's instructions on what stays, access and timing. We work to your deadlines but don't give legal advice.",
  },
  {
    title: "Estate agents",
    text: "We plan access, keys and how the property is left around marketing, viewings and completion dates.",
  },
  {
    title: "Landlords and letting agents",
    text: "We remove contents left between tenancies so cleaning, repairs, inspection or re-letting can follow.",
  },
  {
    title: "Other property professionals",
    text: "We clear properties being prepared for valuation, sale or a new tenancy, working from a written list.",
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
    text: "We agree keys, access and any sale, tenancy or other dates we need to work to.",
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
      "Yes. We work with the executor or their solicitor and agree what goes, what stays, access and handover.",
  },
  {
    question: "Can you arrange access without the client attending?",
    answer:
      "Yes, where authorised access is arranged. We collect and return keys as agreed with the named contact, who also approves any changes.",
  },
  {
    question: "How do you make sure retained items are not removed?",
    answer:
      "We list them in the quote and work from that list. Any changes should come from the named contact.",
  },
  {
    question: "Can the value of the contents reduce the cost?",
    answer:
      "Yes. Where items have resale value, that value comes off the price. Good items that cannot be sold go to local charities and community projects rather than landfill.",
  },
  {
    question: "What waste information can you provide?",
    answer:
      "Crawford House Clearance is a SEPA-registered waste carrier, registration WCR/R/3023449, with £2 million public liability insurance. Waste goes to licensed sites and you get a waste transfer note.",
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
        title="Property Clearance for Professionals"
        introduction="Probate, executry and end-of-tenancy clearance for solicitors, executors, estate agents and letting agents across Falkirk, Stirling, Cumbernauld and the outskirts of Glasgow. You deal with Gary, the owner, from quote to handover."
        imageSrc="/images/web/service_probate_03.webp"
        imageAlt="Property interior being assessed for a professional clearance"
      >
        <section className="py-20 md:py-24">
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-3xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
                Practical coordination
              </p>
              <h2 className="text-3xl font-semibold text-white">
                One Point of Contact from Quote to Handover
              </h2>
              <p className="mt-5 leading-relaxed text-text-muted">
                Property work often involves several people and a fixed next
                step. We confirm who can instruct us, what goes, what stays,
                and how access and handover work. You get it all in a written
                quote before we start.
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
                How We Coordinate the Work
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
                Different property needs
              </p>
              <h2 className="text-3xl font-semibold text-white">
                Probate, Executry and End-of-Tenancy Work
              </h2>
              <p className="mt-5 leading-relaxed text-text-muted">
                For probate and executry clearances, we work to the
                executor&apos;s instructions and set aside anything to be
                kept. For landlords, we get the property ready for cleaning,
                repairs, inspection or re-letting. Each service has its own
                page.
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
                Information We Need for a Quote
              </h3>
              <ul className="mt-6 space-y-3 text-text-muted">
                <li>Property address and the authorised contact</li>
                <li>Rooms, storage areas and contents included</li>
                <li>Belongings or fixtures that must stay</li>
                <li>Photos or an inventory, if you have them</li>
                <li>Access, parking and key arrangements</li>
                <li>Relevant sale, tenancy, cleaning or onward-work dates</li>
              </ul>
            </aside>
          </div>
        </section>

        <section className="section-surface section-divider py-20 md:py-24">
          <div className="max-w-4xl mx-auto px-6">
            <p className="mb-3 text-center text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
              Working details
            </p>
            <h2 className="text-center text-3xl font-semibold text-white">
              Professional Clearance FAQs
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
