import { useEffect } from "react"
import ServicePageLayout from "../components/ServicePageLayout"
import MeetGary from "../sections/MeetGary"
import PriceGuide from "../sections/PriceGuide"
import { applyPageMeta } from "../seo/pageMeta"

const PAGE_URL =
  "https://www.crawfordhouseclearance.co.uk/probate-house-clearance"

function ProbateServiceJsonLd() {
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Probate and executry house clearance",
      serviceType: "Probate and executry house clearance",
      url: PAGE_URL,
      description:
        "Probate and executry house clearance for families, executors and solicitors across Falkirk, Stirling, Cumbernauld and the outskirts of Glasgow.",
      areaServed: ["Falkirk", "Stirling", "Cumbernauld", "Larbert", "Grangemouth", "Denny", "Kilsyth", "Kirkintilloch", "Bearsden", "Airdrie", "Central Scotland"],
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
          name: "Probate & Executry House Clearance",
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

const processSteps = [
  {
    number: "01",
    title: "Tell us about the house",
    text: "Where is the house, how can we get in and when does it need to be clear? Tell us who can give instructions. Photos can help when we first speak.",
  },
  {
    number: "02",
    title: "Agree what to keep",
    text: "Before we start, we check which belongings to leave in place. We can do this with the family, executor, solicitor or estate agent.",
  },
  {
    number: "03",
    title: "Get a written quote",
    text: "You get a fixed written quote covering the work, access, keys and handover. Saleable items can reduce the price.",
  },
  {
    number: "04",
    title: "Clear the house and hand back the keys",
    text: "We remove only what we've agreed, set aside suitable items for reuse and leave the house ready for handover.",
  },
] as const

const faqs = [
  {
    question: "Do I need to be at the property during the clearance?",
    answer:
      "Not always. We can agree access and instructions beforehand with an authorised family member, executor, solicitor or estate agent. We'll agree who to contact and how to hand the property back.",
  },
  {
    question: "Can you set aside things the family wants to keep?",
    answer:
      "Yes. Before we start, tell us which belongings to leave. We can also set aside suitable items for donation or resale.",
  },
  {
    question: "Can you work around viewings or a property handover?",
    answer:
      "Yes. If we agree dates in advance, we can arrange access and finish the clearance around viewings, sale preparations and handover.",
  },
  {
    question: "How much does a probate clearance cost?",
    answer:
      "It depends on the size of the property and how much is in it. As a guide, a 1-bedroom flat is typically £300 to £600 and a 3-bedroom house £700 to £1,400. Every clearance is quoted individually after a free visit or from photos.",
  },
  {
    question: "Can the value of the contents reduce the cost?",
    answer:
      "Yes. We take the resale value of furniture and other items off the quote. Good items we can't sell go to local reuse charities.",
  },
  {
    question: "Where do you take the waste?",
    answer:
      "We take waste to licensed sites. Crawford House Clearance is a SEPA-registered waste carrier, registration WCR/R/3023449. Waste transfer notes are available where applicable.",
  },
] as const

export default function ProbateHouseClearance() {
  useEffect(() => {
    applyPageMeta("probate-house-clearance")
  }, [])

  return (
    <>
      <ProbateServiceJsonLd />

      <ServicePageLayout
        breadcrumbLabel="Probate & executry house clearance"
        eyebrow="Falkirk, Stirling, Cumbernauld and the outskirts of Glasgow"
        title="Probate & executry house clearance"
        introduction="We help families clear a home after a bereavement, at a pace that suits them. Before we start, we agree what you'd like to keep, what we can take away and how to leave the house."
        imageSrc="/images/web/service_probate_01.webp"
        imageAlt="Furnished bedroom before a probate house clearance"
      >
        <section className="py-20 md:py-24">
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-3xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
                How it works
              </p>
              <h2 className="text-3xl font-semibold text-white">
                What would you like to keep?
              </h2>
              <p className="mt-5 leading-relaxed text-text-muted">
                You might want to keep family photographs, papers or a piece of
                furniture. We check the details with you before we move
                anything, including any dates we need to work to.
              </p>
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

        <section className="section-surface section-divider py-20 md:py-24">
          <div className="max-w-6xl mx-auto px-6 grid gap-12 md:grid-cols-2 md:items-start">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
                Families and professionals
              </p>
              <h2 className="text-3xl font-semibold text-white">
                Who can arrange the clearance?
              </h2>
              <p className="mt-5 leading-relaxed text-text-muted">
                We can take instructions from the family or work with an{" "}
                <a
                  href="/professionals"
                  className="text-stone-200 underline underline-offset-4 hover:text-white"
                >
                  executor, solicitor or estate agent
                </a>{" "}
                acting for you. Before we start, we agree what to keep, who has
                the keys and how to arrange access and handover.
              </p>
              <p className="mt-5 leading-relaxed text-text-muted">
                We follow the executor&rsquo;s instructions and work around
                deadlines and handover dates. We don&rsquo;t give legal advice
                on executry or confirmation in Scotland. Our{" "}
                <a
                  href="/executry-house-clearance-guide"
                  className="text-stone-200 underline underline-offset-4 hover:text-white"
                >
                  guide to clearing a house during executry
                </a>{" "}
                covers the practical jobs around the house.
              </p>
              <a
                href="https://www.scotcourts.gov.uk/taking-action/dealing-with-a-deceaseds-estate-in-scotland/guide-to-dealing-with-a-deceaseds-estate-in-scotland"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-block text-sm text-stone-200 underline underline-offset-4 hover:text-white"
              >
                Official Scottish Courts guidance on confirmation
              </a>
            </div>

            <div className="card-surface p-8">
              <h3 className="text-xl font-semibold text-white">
                What we can include in the clearance
              </h3>
              <ul className="mt-6 space-y-3 text-text-muted">
                <li>Full properties or selected rooms and storage areas</li>
                <li>Furniture, general contents and white goods</li>
                <li>Lofts, garages, sheds and outbuildings</li>
                <li>Setting aside the belongings you identify</li>
                <li>Putting suitable items aside for donation or resale</li>
                <li>Sweeping the agreed areas ready for a sale, viewing or handover</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-24">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:items-center">
              <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
                  Recent work
                </p>
                <h2 className="text-3xl font-semibold text-white">
                  Probate clearance in Stirling
                </h2>
                <p className="mt-5 leading-relaxed text-text-muted">
                  We cleared this house room by room during probate. We set
                  aside suitable items for reuse, took the waste to licensed
                  sites and left the house ready for handover.
                </p>
                <p className="mt-5 leading-relaxed text-text-muted">
                  We do the same for estates and family homes in{" "}
                  <a
                    href="/house-clearance-falkirk"
                    className="text-stone-200 underline underline-offset-4 hover:text-white"
                  >
                    Falkirk and the surrounding area
                  </a>
                  .
                </p>
                <a
                  href="/house-clearance-stirling"
                  className="mt-6 inline-block text-sm text-stone-200 underline underline-offset-4 hover:text-white"
                >
                  See our house clearance service in Stirling
                </a>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <figure>
                  <img
                    src="/images/web/case_probate_room_before.webp"
                    alt="Living room before probate clearance in Stirling"
                    loading="lazy"
                    className="aspect-[4/3] w-full rounded-lg border border-border-soft object-cover"
                  />
                  <figcaption className="mt-2 text-sm text-text-muted">Before</figcaption>
                </figure>
                <figure>
                  <img
                    src="/images/web/case_probate_room_after.webp"
                    alt="Living room after probate clearance in Stirling"
                    loading="lazy"
                    className="aspect-[4/3] w-full rounded-lg border border-border-soft object-cover"
                  />
                  <figcaption className="mt-2 text-sm text-text-muted">After</figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        <section className="section-surface section-divider py-20 md:py-24">
          <div className="max-w-4xl mx-auto px-6">
            <p className="mb-3 text-center text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
              Practical questions
            </p>
            <h2 className="text-center text-3xl font-semibold text-white">
              Probate clearance FAQs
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

        <MeetGary />

        <PriceGuide surface={false} quoteHref="#quote" />
      </ServicePageLayout>
    </>
  )
}
