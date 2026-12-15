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
        "A practical guide for executors and families clearing the home of someone who has died in Scotland: authority, valuing the contents, council tax and tenancy deadlines.",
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
    text: "If the inventory still needs a figure for household goods, photograph each room and note anything of value first. A clearance cannot be undone.",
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
    text: "The council tax exemption window, a tenancy end date or a house sale all set a deadline. Tell us the date when you ask for a quote.",
  },
  {
    title: "Keep the paperwork",
    text: "Keep the written quote and the waste transfer note with the estate papers, so the executor has a record of what was cleared and where it went.",
  },
] as const

const faqs = [
  {
    question: "Can we clear the house before confirmation is granted?",
    answer:
      "Official guidance does not set one rule for household contents. They are part of the estate, though, and a spouse, civil partner or children may have legal rights to them. Speak to the executor or the solicitor handling the estate before anything is sold, given away or cleared. We work to the instructions of the executor or the person they authorise.",
  },
  {
    question: "Does a small estate still need confirmation?",
    answer:
      "The Scottish Courts and Tribunals Service treats an estate as small when its total value is £36,000 or less, before debts are deducted. The sheriff clerk can help prepare the inventory for a small estate. Whether confirmation is needed at all often depends on whether a bank or other holder asks for it.",
  },
  {
    question: "Do we need a professional valuation of the furniture?",
    answer:
      "HMRC's notes for form C1 ask for the open market value of household goods at the date of death. They say not to guess, but to work out a reasoned estimate, and that you may need a professional valuer. GOV.UK suggests checking what similar items sell for online. We are not valuers, but we can point out items that are likely to have resale value.",
  },
  {
    question: "How long do we have to clear a council house after a death?",
    answer:
      "It depends on the landlord. Falkirk Council, for example, normally allows one rent-free week to clear the property, and can grant three more weeks with a charge to the estate. Ask the council or housing association for the date, then tell us when you request a quote.",
  },
] as const

const sources = [
  {
    label: "Scottish Courts and Tribunals Service: guide to dealing with a deceased's estate",
    href: "https://www.scotcourts.gov.uk/taking-action/dealing-with-a-deceaseds-estate-in-scotland/guide-to-dealing-with-a-deceaseds-estate-in-scotland/",
  },
  {
    label: "Scottish Courts and Tribunals Service: small estates",
    href: "https://www.scotcourts.gov.uk/taking-action/dealing-with-a-deceaseds-estate-in-scotland/small-estates/",
  },
  {
    label: "mygov.scot: being an executor",
    href: "https://www.mygov.scot/executor-will",
  },
  {
    label: "HMRC: notes to help you fill in form C1 (C3)",
    href: "https://assets.publishing.service.gov.uk/media/65a00a273308d2000d1fbe85/C32006-2022.pdf",
  },
  {
    label: "GOV.UK: estimate the value of the estate",
    href: "https://www.gov.uk/valuing-estate-of-someone-who-died/estimate-estate-value",
  },
  {
    label: "Scottish Government: what to do after a death in Scotland",
    href: "https://www.gov.scot/publications/death-scotland-practical-advice-times-bereavement-revised-11th-edition-2016-9781786522726/pages/14/",
  },
  {
    label: "mygov.scot: Council Tax on empty homes",
    href: "https://www.mygov.scot/council-tax/empty-and-second-homes",
  },
  {
    label: "Falkirk Council: Council Tax exemptions",
    href: "https://www.falkirk.gov.uk/council-tax/council-tax-discount-exemptions-additional-charges/frequently-asked-questions",
  },
  {
    label: "Falkirk Council: council tenancy questions",
    href: "https://www.falkirk.gov.uk/council-housing/your-council-tenancy/frequently-asked-questions",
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
        introduction="What to sort out before the home of someone who has died is cleared: who can authorise it, how the contents fit into confirmation, and the council tax and tenancy dates that set the timetable. Written by Gary Crawford from official Scottish guidance."
        imageSrc="/images/web/service_probate_01.webp"
        imageAlt="Furnished bedroom in a family home before a probate clearance"
      >
        <section className="py-20 md:py-24">
          <div className="max-w-3xl mx-auto px-6">
            <p className="card-surface p-6 leading-relaxed text-text-muted">
              This guide is general information about the process in Scotland,
              not legal advice. The solicitor handling the estate, or the
              sheriff court, can advise on your situation. Facts were checked
              against the official sources listed at the end on 15 December
              2026.
            </p>

            <p className="mt-14 mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
              Authority
            </p>
            <h2 className="text-3xl font-semibold text-white">
              Who Can Authorise the Clearance
            </h2>
            <p className="mt-5 leading-relaxed text-text-muted">
              In Scotland the person who deals with the estate is the executor.
              An executor named in the will is an executor nominate. If there
              is no will, or no one named in it will act, the sheriff court
              appoints an executor dative, who is usually the spouse or civil
              partner.
            </p>
            <p className="mt-5 leading-relaxed text-text-muted">
              Confirmation is the court document that gives the executor
              authority to collect the money and property of the person who
              died, and to distribute it. The executor applies to the sheriff
              court. Until the executor has agreed what should happen to the
              contents, treat everything in the house as part of the estate.
            </p>

            <p className="mt-14 mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
              The contents
            </p>
            <h2 className="text-3xl font-semibold text-white">
              Contents Are Part of the Estate
            </h2>
            <p className="mt-5 leading-relaxed text-text-muted">
              Furniture, jewellery, a car and other belongings form part of the
              moveable estate. A surviving spouse, civil partner and children
              can claim legal rights from the moveable estate, whatever the will
              says. If there is no will, a surviving spouse or civil partner can
              also claim prior rights, which include furniture and household
              contents up to a set value.
            </p>
            <p className="mt-5 leading-relaxed text-text-muted">
              mygov.scot advises executors not to give out anything from the
              estate until at least six months after the death, because
              creditors can make claims in that time. Executors can be held
              personally liable for mistakes, so agree with the solicitor what
              can be kept, sold or cleared before work starts.
            </p>

            <p className="mt-14 mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
              Confirmation
            </p>
            <h2 className="text-3xl font-semibold text-white">
              Valuing the Contents for the Inventory
            </h2>
            <p className="mt-5 leading-relaxed text-text-muted">
              The inventory for confirmation (form C1) lists household goods
              and personal effects: furniture, pictures, china, jewellery,
              books, collections and vehicles. HMRC asks for their open market
              value at the date of death, meaning what they would fetch at
              auction or through a local sale.
            </p>
            <ul className="mt-5 space-y-3 leading-relaxed text-text-muted">
              <li>✓ Do not guess. Work out a reasoned estimate and mark it as estimated.</li>
              <li>✓ For valuable items, you may need a professional valuer.</li>
              <li>✓ Comparing similar items for sale online is one way to estimate ordinary furniture.</li>
              <li>✓ Items already sold are entered separately, at the gross sale price.</li>
            </ul>
            <p className="mt-5 leading-relaxed text-text-muted">
              Where items have resale value, that value comes off our
              clearance price. The written quote shows what is being cleared,
              so it can sit with the estate papers.
            </p>

            <p className="mt-14 mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
              Deadlines
            </p>
            <h2 className="text-3xl font-semibold text-white">
              Council Tax While the House Is Empty
            </h2>
            <p className="mt-5 leading-relaxed text-text-muted">
              A home left empty after a death is exempt from Council Tax while
              the executor waits for confirmation, provided no one lives there
              and the tax would be paid from the estate. The exemption
              continues for up to six months after confirmation is granted.
              Contact the council to apply; it will confirm how long the
              exemption runs.
            </p>
            <p className="mt-5 leading-relaxed text-text-muted">
              If the house is to be sold, those six months are a useful
              deadline for the clearance. Book it early enough to leave time
              for repairs, cleaning and viewings.
            </p>

            <h3 className="mt-10 text-2xl font-semibold text-white">
              Council and Housing Association Homes
            </h3>
            <p className="mt-5 leading-relaxed text-text-muted">
              There is no national deadline for clearing a rented home after
              the tenant dies; each landlord sets its own. Falkirk Council, for
              example, normally allows one week without rent to clear the
              property and can grant three more weeks, with a charge to the
              estate. Ask the landlord for the handover date first.
            </p>
          </div>
        </section>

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

            <h2 className="mt-16 text-2xl font-semibold text-white">Sources</h2>
            <p className="mt-4 leading-relaxed text-text-muted">
              Checked on 15 December 2026. Rules and figures can change, so
              check the current version before relying on them.
            </p>
            <ul className="mt-5 space-y-3 leading-relaxed text-text-muted">
              {sources.map((source) => (
                <li key={source.href}>
                  <a href={source.href} className={LINK_CLASS}>
                    {source.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </ServicePageLayout>
    </>
  )
}
