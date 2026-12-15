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
        "A practical checklist for executors and families getting the home of someone who has died ready for clearance in Scotland.",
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
    text: "Agree who is authorised to instruct the clearance: the executor, or the solicitor or family member acting for them. One contact avoids crossed wires.",
  },
  {
    title: "Record the contents before anything goes",
    text: "If the estate still needs a value for the contents, photograph each room and note anything of value first. A clearance cannot be undone.",
  },
  {
    title: "Agree keepsakes with the executor",
    text: "Family members choose what they would like to keep, with the executor's agreement. Take it away beforehand, or list it so it is left behind.",
  },
  {
    title: "Search for papers and valuables",
    text: "Check drawers, cupboards, handbags and coat pockets for bank papers, policies, keys, cash and jewellery before the clearance day.",
  },
  {
    title: "Note the dates that matter",
    text: "A house sale, a tenancy end date or the solicitor's timetable all set a deadline. Tell us the date when you ask for a quote.",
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
      "The executor, or the solicitor or family member acting for them. We agree one contact at the start and take instructions from them, so nothing is cleared that should have stayed.",
  },
  {
    question: "Can the family take things before you start?",
    answer:
      "Yes. Anything agreed with the executor can be taken away beforehand, or listed so we leave it behind. Tell us clearly what must stay before the clearance starts.",
  },
  {
    question: "What paperwork do we get?",
    answer:
      "A written quote before any work starts, listing what is being cleared and the price, and a waste transfer note for everything taken to licensed sites. Both can be kept with the estate papers.",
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
        breadcrumbLabel="Executry Clearance Guide"
        eyebrow="A guide for executors and families"
        title="Clearing a House During Executry in Scotland"
        introduction="A practical checklist for executors and families getting the home of someone who has died ready for clearance, and how we fit the work around the estate. Your solicitor will guide you on the legal side; this covers the house itself."
        imageSrc="/images/web/service_probate_01.webp"
        imageAlt="Furnished bedroom in a family home before a probate clearance"
      >
        <section className="section-surface section-divider py-20 md:py-24">
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-3xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
                Practical steps
              </p>
              <h2 className="text-3xl font-semibold text-white">
                A Sensible Order for the Clearance
              </h2>
              <p className="mt-5 leading-relaxed text-text-muted">
                Working through these steps in order avoids most problems on
                the day and afterwards.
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
              Clearing the House for the Executor
            </h2>
            <p className="mt-5 leading-relaxed text-text-muted">
              Probate and executry clearance is our main service. We work with
              the family, executor or solicitor, leave anything that is to be
              kept, and fit the work around sale or handover dates. Good
              furniture and household items go to local charities, and the
              rest goes to licensed sites. Crawford House Clearance is a
              SEPA-registered waste carrier, registration WCR/R/3023449, with
              £2 million public liability cover, and you get a waste transfer
              note.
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
              Executry Clearance: FAQs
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
