import { useEffect } from "react"
import ServicePageLayout from "../components/ServicePageLayout"
import { PRICES_PATH } from "../data/prices"
import { businessSummary, faqPageJsonLd, OWNER_ID } from "../seo/business"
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
        "A practical house clearance checklist for families and executors in Scotland after a bereavement: keepsakes, important papers, looking after the empty house, key dates and arranging a clearance from a distance.",
      url: PAGE_URL,
      mainEntityOfPage: PAGE_URL,
      datePublished: "2026-12-15",
      dateModified: "2026-12-16",
      inLanguage: "en-GB",
      author: {
        "@type": "Person",
        "@id": OWNER_ID,
        name: "Gary Crawford",
      },
      publisher: businessSummary,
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
    faqPageJsonLd(faqs),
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

const emptyHouse = [
  {
    title: "Keys",
    text: "Keep a note of who has keys: family, neighbours, the solicitor or the estate agent. Agree who will let us in and who gets the keys back afterwards.",
  },
  {
    title: "Meter readings",
    text: "Photograph the gas and electricity meters when you first go in and again after the clearance, so whoever deals with the final bills has the readings.",
  },
  {
    title: "Post",
    text: "If letters are still arriving, arrange for someone to collect them or have them redirected, so nothing about the estate is missed.",
  },
  {
    title: "Heating and water",
    text: "Agree with whoever is dealing with the estate how the heating and water should be left while the house is empty, especially over winter.",
  },
  {
    title: "Valuables",
    text: "Take cash, jewellery, bank papers and anything that can't be replaced out of the house before the clearance day, rather than leaving them for later.",
  },
  {
    title: "Neighbours",
    text: "If the house is a flat or a terrace, let the neighbours know the clearance date. It helps with parking and with access to a shared stair or close.",
  },
] as const

const fromADistance = [
  {
    title: "Get photos of each room",
    text: "Ask a relative, neighbour or the estate agent to photograph each room, the loft, the garage and the shed, and send them to us by WhatsApp. We can quote from photos or arrange a free visit with whoever holds the keys.",
  },
  {
    title: "Agree what to keep",
    text: "Send us a list or photos of the things the family is keeping. Labelling them, or putting them together in one room, makes them easy to spot on the day.",
  },
  {
    title: "Arrange keys and handover",
    text: "We can arrange keys and handover with the solicitor, the estate agent or a family member, so you don't need to travel for the clearance itself.",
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
  {
    question: "Do I need to be at the house on the day?",
    answer:
      "No. We can arrange keys and handover with the solicitor, the estate agent or a family member, and agree what to keep with you by phone or WhatsApp beforehand.",
  },
  {
    question: "How much does it cost to clear a house during executry?",
    answer:
      "We price it the same way as any other clearance, based on the size of the home and what is in it. As a guide, a 1-bedroom flat is typically £300 to £600 and a 3-bedroom house £700 to £1,400. Every job is quoted individually.",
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
        eyebrow="A guide for families and executors after a bereavement"
        title="Clearing a house during executry in Scotland"
        introduction="If you're getting a family home ready for clearance after a bereavement, this checklist covers what to keep, where to look for important papers, looking after the house while it's empty and arranging a clearance if you live far away. Your solicitor can help with legal questions."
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
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-3xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
                While the house is empty
              </p>
              <h2 className="text-3xl font-semibold text-white">
                Looking after the house before the clearance
              </h2>
              <p className="mt-5 leading-relaxed text-text-muted">
                A house can stand empty for weeks or months while the estate is
                sorted out. These practical steps help, whoever is looking after it.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {emptyHouse.map((item) => (
                <article key={item.title} className="card-surface p-7">
                  <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-3 leading-relaxed text-text-muted">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-surface section-divider py-20 md:py-24">
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-3xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
                Executors who live elsewhere
              </p>
              <h2 className="text-3xl font-semibold text-white">
                If you live far from the house
              </h2>
              <p className="mt-5 leading-relaxed text-text-muted">
                You don&rsquo;t need to live nearby to arrange a clearance. Most
                of it can be agreed by phone, WhatsApp and email.
              </p>
            </div>

            <ol className="mt-12 grid gap-6 md:grid-cols-3">
              {fromADistance.map((step, index) => (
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
              We agree what
              to keep with the family, executor or solicitor and work around
              sale or handover dates. We take good furniture and household items
              to local charities and the rest to licensed sites. You get a waste
              transfer note. Crawford House Clearance is a SEPA-registered waste
              carrier, registration WCR/R/3023449, with £2 million public
              liability cover.
            </p>
            <p className="mt-5 leading-relaxed text-text-muted">
              See how it works on our{" "}
              <a href="/probate-house-clearance" className={LINK_CLASS}>
                probate and executry house clearance
              </a>{" "}
              page, and typical costs on our{" "}
              <a href={PRICES_PATH} className={LINK_CLASS}>
                house clearance prices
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
