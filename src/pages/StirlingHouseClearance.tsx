import { useEffect } from "react"
import ServicePageLayout from "../components/ServicePageLayout"
import { applyPageMeta } from "../seo/pageMeta"

const PAGE_URL =
  "https://www.crawfordhouseclearance.co.uk/house-clearance-stirling"

function StirlingServiceJsonLd() {
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "House clearance in Stirling",
      serviceType: "House clearance",
      url: PAGE_URL,
      description:
        "House clearance in Stirling, Bannockburn and Alloa, including probate and executry clearances, full house clearances and partial clearances of rooms, lofts and garages.",
      areaServed: ["Stirling", "Bannockburn", "Alloa", "Central Scotland"],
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
          name: "House Clearance Stirling",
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
    title: "Probate and executry clearance",
    text: "Clearing the home of someone who has died. We work with the family, executor or solicitor on what stays, access and the handover date.",
  },
  {
    title: "Full house clearance",
    text: "Furniture, white goods and household contents removed from the whole property, which is then swept and ready for sale or handover.",
  },
  {
    title: "Partial clearance",
    text: "Single rooms, lofts, garages and sheds cleared when you need the space back, are downsizing or are getting ready to move.",
  },
  {
    title: "Between tenancies",
    text: "Furniture and belongings left by a tenant removed so the property is ready for cleaning, repairs or re-letting.",
  },
] as const

const faqs = [
  {
    question: "Can you clear a property in Stirling if I live elsewhere?",
    answer:
      "Yes. We can arrange keys, items to keep and the handover with a family member, executor, solicitor or estate agent, so you don't need to be there.",
  },
  {
    question: "Can the clearance be arranged around a sale or handover?",
    answer:
      "Yes. Tell us the date when you get in touch and we plan the clearance around it.",
  },
  {
    question: "Do you clear single rooms, lofts and garages?",
    answer:
      "Yes. We clear single rooms, lofts, garages and sheds as well as whole houses. As a guide, a single room, loft or garage starts from £150, and every job is quoted individually.",
  },
  {
    question: "Are you registered to carry waste from the property?",
    answer:
      "Yes. Crawford House Clearance is a SEPA-registered waste carrier, registration WCR/R/3023449, with £2 million public liability insurance. Good items go to local charities, waste goes to licensed sites and you get a waste transfer note.",
  },
] as const

export default function StirlingHouseClearance() {
  useEffect(() => {
    applyPageMeta("house-clearance-stirling")
  }, [])

  return (
    <>
      <StirlingServiceJsonLd />

      <ServicePageLayout
        breadcrumbLabel="House Clearance in Stirling"
        eyebrow="Stirling, Bannockburn and Alloa"
        title="House Clearance in Stirling"
        introduction="House clearance in Stirling, Bannockburn and Alloa, including probate and executry clearances, full house clearances and single rooms, lofts and garages. You speak to Gary, the owner, and get a written quote before we start."
        imageSrc="/images/web/case_probate_room_before_full.webp"
        imageAlt="Living room before a house clearance in Stirling"
      >
        <section className="py-20 md:py-24">
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-3xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
                House clearance services
              </p>
              <h2 className="text-3xl font-semibold text-white">
                Homes, Estates and Single Rooms
              </h2>
              <p className="mt-5 leading-relaxed text-text-muted">
                Every clearance starts with the same questions: which rooms are
                involved, what must stay and how the property should be left.
                The answers go into your written quote.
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
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:items-center">
              <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
                  Completed in Stirling
                </p>
                <h2 className="text-3xl font-semibold text-white">
                  Full Probate House Clearance
                </h2>
                <p className="mt-5 leading-relaxed text-text-muted">
                  We cleared this Stirling house room by room around the
                  probate and executry process. Usable items were set aside,
                  general waste went to licensed waste facilities and the
                  property was left ready for handover.
                </p>
                <a
                  href="/probate-house-clearance"
                  className="mt-6 inline-block text-sm text-stone-200 underline underline-offset-4 hover:text-white"
                >
                  Read about our probate and executry clearance service
                </a>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <figure>
                  <img
                    src="/images/web/case_probate_room_before.webp"
                    alt="Living room before probate house clearance in Stirling"
                    loading="lazy"
                    className="aspect-[4/3] w-full rounded-lg border border-border-soft object-cover"
                  />
                  <figcaption className="mt-2 text-sm text-text-muted">Before</figcaption>
                </figure>
                <figure>
                  <img
                    src="/images/web/case_probate_room_after.webp"
                    alt="Living room after probate house clearance in Stirling"
                    loading="lazy"
                    className="aspect-[4/3] w-full rounded-lg border border-border-soft object-cover"
                  />
                  <figcaption className="mt-2 text-sm text-text-muted">After</figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-24">
          <div className="max-w-6xl mx-auto px-6 grid gap-12 md:grid-cols-2 md:items-start">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
                Planned around your dates
              </p>
              <h2 className="text-3xl font-semibold text-white">
                Preparing the Property for What Comes Next
              </h2>
              <p className="mt-5 leading-relaxed text-text-muted">
                A house clearance in Stirling often has to fit around a
                viewing, sale, new tenancy or handover to a solicitor or
                estate agent. Tell us the dates when you get in touch and we
                plan the work around them.
              </p>
            </div>

            <aside className="card-surface p-8">
              <h3 className="text-xl font-semibold text-white">
                What Your Quote Covers
              </h3>
              <ul className="mt-6 space-y-3 text-text-muted">
                <li>The rooms, lofts, garages or sheds included</li>
                <li>Anything that must stay, such as fixtures or white goods</li>
                <li>Who gives us access and who gets the keys back</li>
                <li>The price and any date we need to work to</li>
                <li>A waste transfer note for what we take away</li>
              </ul>
            </aside>
          </div>
        </section>

        <section className="section-surface section-divider py-20 md:py-24">
          <div className="max-w-4xl mx-auto px-6">
            <div className="mb-12 text-center">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
                Service area
              </p>
              <h2 className="text-3xl font-semibold text-white">
                Stirling and Central Scotland
              </h2>
              <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-text-muted">
                We cover Stirling, Bannockburn and Alloa, as well as Falkirk,
                Cumbernauld and the towns in between. Send the postcode and we
                will confirm we cover it, then quote from photos or a free
                visit.
              </p>
            </div>

            <h2 className="text-center text-3xl font-semibold text-white">
              House Clearance in Stirling: FAQs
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
