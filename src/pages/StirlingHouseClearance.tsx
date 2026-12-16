import { useEffect } from "react"
import LocalAreaNotes from "../components/LocalAreaNotes"
import ServicePageLayout from "../components/ServicePageLayout"
import TownPrices from "../components/TownPrices"
import { councils } from "../data/councils"
import { businessSummary, faqPageJsonLd } from "../seo/business"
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
        "House clearance in Stirling, Bannockburn and Alloa. We handle probate and executry clearances and clear whole homes, single rooms, lofts and garages.",
      areaServed: ["Stirling", "Bannockburn", "Alloa", "Central Scotland"],
      provider: businessSummary,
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
    faqPageJsonLd(faqs),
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
    text: "We agree what the family would like to keep, who has the keys and when to hand the house back. We can work with the family, executor or solicitor.",
  },
  {
    title: "Full house clearance",
    text: "We remove furniture, white goods and household contents throughout the property, then sweep the rooms ready for sale or handover.",
  },
  {
    title: "Partial clearance",
    text: "If you're moving, downsizing or need the space back, we can clear a single room, loft, garage or shed.",
  },
  {
    title: "Between tenancies",
    text: "We remove furniture and belongings left by the tenant so the property is ready for cleaning, repairs or re-letting.",
  },
] as const

const faqs = [
  {
    question: "Can you clear a property in Stirling if I live elsewhere?",
    answer:
      "Yes. We can agree what to keep and arrange keys and handover with a family member, executor, solicitor or estate agent. You don't need to be there.",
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
    question: "Do you cover Alloa?",
    answer:
      "Yes. We cover Alloa as well as Stirling and Bannockburn. Send the postcode and a few photos, and we will confirm and quote.",
  },
  {
    question: "Are you registered to carry waste from the property?",
    answer:
      "Yes. Crawford House Clearance is a SEPA-registered waste carrier, registration WCR/R/3023449, with £2 million public liability insurance. Good items go to local charities, waste goes to licensed sites and you get a waste transfer note.",
  },
] as const

const localAreas = [
  {
    title: "Stirling and Bannockburn",
    text: "Both are in the Stirling Council area. If you only have one or two large items, Stirling Council's special uplift may be enough.",
  },
  {
    title: "Alloa",
    text: "Alloa is in Clackmannanshire, so bulky uplifts there are booked through Clackmannanshire Council rather than Stirling Council. We clear houses in Alloa in the same way as in Stirling.",
  },
  {
    title: "Homes outside the towns",
    text: "For a cottage or house outside town, tell us about the track, gates and turning space for a van, and any outbuildings you'd like cleared as well.",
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
        breadcrumbLabel="House clearance in Stirling"
        eyebrow="Stirling, Bannockburn and Alloa"
        title="House clearance in Stirling and Alloa"
        introduction="We offer house clearance in Stirling, Bannockburn and Alloa. We handle probate and executry clearances and clear whole homes, single rooms, lofts and garages. You speak to Gary, the owner, and get a written quote before we start."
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
                Whole homes and single rooms
              </h2>
              <p className="mt-5 leading-relaxed text-text-muted">
                Tell us which rooms to clear, what you&rsquo;d like to keep and
                how you want us to leave the house. We&rsquo;ll put the details
                in your written quote.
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
                  Full probate house clearance
                </h2>
                <p className="mt-5 leading-relaxed text-text-muted">
                  We arranged access and handover around probate and executry,
                  then cleared this Stirling house room by room. We set aside
                  usable items and took the waste to licensed sites.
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
                Planning the clearance
              </p>
              <h2 className="text-3xl font-semibold text-white">
                Viewings, sales and handover dates
              </h2>
              <p className="mt-5 leading-relaxed text-text-muted">
                If you&rsquo;ve booked a viewing, agreed a sale or have a new
                tenant moving in, tell us the date. We can also plan the
                clearance around handing the keys back to a solicitor or estate
                agent.
              </p>
            </div>

            <aside className="card-surface p-8">
              <h3 className="text-xl font-semibold text-white">
                What your quote covers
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

        <TownPrices town="Stirling and Alloa" councils={[councils.stirling, councils.clackmannanshire]} surface />

        <LocalAreaNotes
          heading="Clearing a house around Stirling"
          introduction="Stirling is a short drive up the M80 from our base in Banknock. A few local points are worth knowing when you plan a clearance."
          areas={localAreas}
          note="If the property is a flat, tell us the floor, whether there is a lift and how the stair or close is reached. Tell us where a van can stop too, because loading takes longer on busy or narrow streets."
        />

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
              Questions about house clearance in Stirling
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
