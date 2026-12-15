import { useEffect } from "react"
import ServicePageLayout from "../components/ServicePageLayout"
import { applyPageMeta } from "../seo/pageMeta"

const PAGE_URL =
  "https://www.crawfordhouseclearance.co.uk/executry-house-clearance-guide"

const LINK_CLASS =
  "text-stone-200 underline underline-offset-4 hover:text-white"

function GuideJsonLd() {
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "Clearing a House During Executry in Scotland",
      description:
        "A house clearance checklist for families and executors in Scotland, covering keepsakes, important papers and dates to agree before the clearance.",
      url: PAGE_URL,
      mainEntityOfPage: PAGE_URL,
      datePublished: "2026-12-15",
      dateModified: "2026-12-15",
      inLanguage: "en-GB",
      author: {
        "@type": "Person",
        name: "Gary Crawford",
      },
      publisher: {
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
          name: "Executry Clearance Guide",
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

const orderOfWork = [
  {
    title: "Confirm who gives instructions",
    text: "Choose one person to give instructions. This can be the executor or a solicitor or family member authorised to act for them.",
  },
  {
    title: "Record the contents before anything goes",
    text: "If the estate still needs a valuation of the contents, photograph each room and make a note of valuable items before anything leaves the house.",
  },
  {
    title: "Decide what the family would like to keep",
    text: "Agree any keepsakes with the executor. You can take them home before the clearance or give us a list so we leave them in place.",
  },
  {
    title: "Check for papers and valuables",
    text: "Check drawers, cupboards, handbags and coat pockets for bank papers, policies, keys, cash and jewellery before the clearance day.",
  },
  {
    title: "Note the dates that matter",
    text: "Tell us about any sale, tenancy end date or deadline from the solicitor when you ask for a quote.",
  },
  {
    title: "Keep the paperwork",
    text: "Keep the written quote and the waste transfer note with the estate papers, so the executor has a record of what was cleared and where it went.",
  },
] as const

const faqs = [
  {
    question: "Who can instruct the clearance?",
    answer:
      "We take instructions from the executor or a solicitor or family member acting for them. We agree one contact at the start so we know what to leave in place.",
  },
  {
    question: "Can we take keepsakes home before the clearance?",
    answer:
      "Yes. Once you've agreed what to keep with the executor, you can take it home or give us a list of what to leave.",
  },
  {
    question: "What paperwork do we get?",
    answer:
      "Before we start, you get a written quote listing what we'll clear and the price. You also get a waste transfer note for everything we take to licensed sites. You can keep both with the estate papers.",
  },
] as const

export default function ExecutryClearanceGuide() {
  useEffect(() => {
    applyPageMeta("executry-house-clearance-guide")
  }, [])

  return (
    <>
      <GuideJsonLd />

      <ServicePageLayout
        breadcrumbLabel="Executry clearance guide"
        eyebrow="A guide for executors and families"
        title="Clearing a house during executry in Scotland"
        introduction="If you're getting a family home ready for clearance, this checklist covers what to keep, where to look for important papers and which dates to agree. Your solicitor can help with legal questions."
        imageSrc="/images/web/service_probate_01.webp"
        imageAlt="Furnished bedroom in a family home before a probate clearance"
      >
        <section className="section-surface section-divider py-20 md:py-24">
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-3xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
                House clearance checklist
              </p>
              <h2 className="text-3xl font-semibold text-white">
                Before the clearance
              </h2>
              <p className="mt-5 leading-relaxed text-text-muted">
                Start by agreeing who will give instructions. Then you can go
                through the rooms and decide what the family would like to keep.
              </p>
            </div>

            <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {orderOfWork.map((step, index) => (
                <li key={step.title} className="card-surface p-7">
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-cta text-sm font-semibold text-brand-deep"
                  >
                    {index + 1}
                  </span>
                  <h3 className="mt-5 text-xl font-semibold text-white">{step.title}</h3>
                  <p className="mt-3 leading-relaxed text-text-muted">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="py-20 md:py-24">
          <div className="max-w-3xl mx-auto px-6">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
              How we help
            </p>
            <h2 className="text-3xl font-semibold text-white">
              Clearing the house for the executor
            </h2>
            <p className="mt-5 leading-relaxed text-text-muted">
              Probate and executry clearance is our main service. We agree what
              to keep with the family, executor or solicitor and work around
              sale or handover dates. We take good furniture and household items
              to local charities and the rest to licensed sites. You get a waste
              transfer note. Crawford House Clearance is a SEPA-registered waste
              carrier, registration WCR/R/3023449, with £2 million public
              liability cover.
            </p>
            <p className="mt-5 leading-relaxed text-text-muted">
              See typical prices and how it works on our{" "}
              <a href="/probate-house-clearance" className={LINK_CLASS}>
                probate and executry house clearance
              </a>{" "}
              page. Solicitors and estate agents can read our{" "}
              <a href="/professionals" className={LINK_CLASS}>
                information for professionals
              </a>
              .
            </p>
          </div>
        </section>

        <section className="section-surface section-divider py-20 md:py-24">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="text-center text-3xl font-semibold text-white">
              Executry clearance FAQs
            </h2>
            <div className="mt-10 space-y-4">
              {faqs.map((faq) => (
                <details key={faq.question} className="card-surface group p-6">
                  <summary className="cursor-pointer list-none pr-8 font-semibold text-white">{faq.question}</summary>
                  <p className="mt-4 leading-relaxed text-text-muted">{faq.answer}</p>
                </details>
              ))}
            </div>

          </div>
        </section>
      </ServicePageLayout>
    </>
  )
}
