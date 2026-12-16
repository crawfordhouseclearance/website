import { useEffect } from "react"
import ServicePageLayout from "../components/ServicePageLayout"
import PriceGuide from "../sections/PriceGuide"
import { councils, MYGOV_BULKY_UPLIFT_URL } from "../data/councils"
import { PRICES_PATH } from "../data/prices"
import {
  businessReference,
  faqPageJsonLd,
  SEPA_REGISTRATION,
  SITE_ORIGIN,
  SITE_URL,
} from "../seo/business"
import { applyPageMeta } from "../seo/pageMeta"

const PAGE_URL = `${SITE_ORIGIN}${PRICES_PATH}`

const LINK_CLASS = "text-stone-200 underline underline-offset-4 hover:text-white"

const priceFactors = [
  {
    title: "How much there is",
    text: "Volume matters most: how many rooms, how full they are, and whether the loft, garage or shed is included. A tidy 3-bedroom house costs less to clear than a full one with a packed loft.",
  },
  {
    title: "Access and stairs",
    text: "Upstairs flats without a lift, shared closes, steep paths and lofts without a fixed ladder take longer to clear. Tell us the floor, whether there is a lift and how you reach the loft.",
  },
  {
    title: "Parking",
    text: "Loading is quicker when the van can park near the door. Tell us about permit zones, yellow lines or a long walk from the door to the road.",
  },
  {
    title: "Items that need special disposal",
    text: "Fridges and freezers need specialist recycling. Sofas, armchairs and other upholstered seating can contain persistent organic pollutants (POPs). Under SEPA guidance they can't be landfilled or recycled and are sent for destruction, usually by incineration, so they cost more to dispose of than most furniture.",
  },
  {
    title: "What stays in the house",
    text: "If some things are staying, or you would like us to look out for papers or photographs as we go, tell us at the start so the quote reflects it.",
  },
] as const

const clearanceTypes = [
  {
    title: "Full house clearance",
    text: "Everything goes apart from what the family has already taken or asked us to leave. This is usual when a home is being sold or handed back after a bereavement, or when a tenant has left belongings behind. Use the property-size prices above as a guide.",
  },
  {
    title: "Partial house clearance",
    text: "Only the rooms or items you choose: a single room, the loft, the garage or the shed, or everything except what you are keeping when you move or downsize. A single room, loft or garage starts from £150.",
  },
] as const

const options = [
  {
    title: "House clearance",
    who: "We do all the lifting and carrying, including from lofts and upstairs flats.",
    bestFor: "Whole houses, several rooms, lofts and garages, or when nobody can do the heavy work.",
    check: `A written quote before work starts, a SEPA-registered waste carrier (ours is ${SEPA_REGISTRATION}) and a waste transfer note.`,
  },
  {
    title: "Skip hire",
    who: "You, family or friends fill the skip.",
    bestFor: "Renovation or garden waste, or a clear-out when you have people to do the lifting.",
    check: "Space on a drive, or a council permit if the skip goes on the road (the skip company usually arranges this). Ask what the company accepts: rules vary, and fridges, freezers, electrical items and sofas are often excluded or charged extra.",
  },
  {
    title: "Council bulky uplift",
    who: "Usually you put the items outside for collection on the agreed day. Arrangements vary by council.",
    bestFor: "One or a few large household items, such as a sofa, a bed or a wardrobe.",
    check: "Each council sets its own rules: which items it takes, how many, the charge and how long you wait for a collection date.",
  },
] as const

const councilLinks = [
  councils.falkirk,
  councils.stirling,
  councils.clackmannanshire,
  councils.northLanarkshire,
  councils.eastDunbartonshire,
  councils.westLothian,
] as const

const faqs = [
  {
    question: "Is the quote free?",
    answer:
      "Yes. We quote from photos or after a free visit. The written quote sets out what we will remove, what stays and the price, and there is no obligation to go ahead.",
  },
  {
    question: "Why don't you give a fixed price over the phone?",
    answer:
      "Two homes of the same size can hold very different amounts. Photos or a short visit let us give you a written price rather than a guess.",
  },
  {
    question: "Do probate and executry clearances cost more?",
    answer:
      "No. We price them the same way as any other clearance, based on the size of the home and what is in it.",
  },
  {
    question: "Is a skip cheaper than a house clearance?",
    answer:
      "It can be, if you have people to do the lifting and room for the skip. Check what the skip company accepts, because rules vary and items such as fridges and freezers are often excluded, and allow for the time it takes to fill it.",
  },
  {
    question: "When is the council's bulky uplift a better choice?",
    answer:
      "If you only have one or a few large items and can get them outside, a council bulky uplift is often the cheapest option. Arrangements vary: each council sets its own charges, booking process and list of items it will collect.",
  },
  {
    question: "Can you clear just one room, a loft or a garage?",
    answer:
      "Yes. A single room, loft or garage starts from £150. Send a few photos and the postcode for a written quote.",
  },
  {
    question: "What don't you take?",
    answer:
      "We don't take construction rubble, hazardous waste such as asbestos or chemicals, or fly-tipped waste. If you're unsure about something, send us a photo and ask.",
  },
] as const

function PricesJsonLd() {
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "House clearance prices",
      url: PAGE_URL,
      inLanguage: "en-GB",
      description:
        "Typical house clearance prices, what affects the cost, full and partial clearance, and when a skip or council bulky uplift may suit better.",
      about: businessReference,
      publisher: businessReference,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "House Clearance Prices", item: PAGE_URL },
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

export default function HouseClearancePrices() {
  useEffect(() => {
    applyPageMeta("house-clearance-prices")
  }, [])

  return (
    <>
      <PricesJsonLd />

      <ServicePageLayout
        breadcrumbLabel="House clearance prices"
        eyebrow="Prices and free quotes"
        title="House clearance prices"
        introduction="Typical prices for house clearance across Falkirk, Stirling, Cumbernauld and the outskirts of Glasgow, what changes the cost, and when a skip or a council bulky uplift may suit you better. Every job is quoted individually, and the written quote is free."
        imageSrc="/images/web/case_domestic_bedroom_after_full.webp"
        imageAlt="Empty bedroom with a swept floor after a house clearance"
      >
        <PriceGuide surface={false} quoteHref="#quote" showPricesLink={false} />

        <section className="section-surface section-divider py-20 md:py-24">
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-3xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
                Your quote
              </p>
              <h2 className="text-3xl font-semibold text-white">
                What affects the price
              </h2>
              <p className="mt-5 leading-relaxed text-text-muted">
                The table gives a typical range. Where your clearance falls in
                that range depends on these things, so it helps to mention them
                when you send photos.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {priceFactors.map((factor) => (
                <article key={factor.title} className="card-surface p-7">
                  <h3 className="text-xl font-semibold text-white">{factor.title}</h3>
                  <p className="mt-4 leading-relaxed text-text-muted">{factor.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 md:py-24">
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-3xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
                Full or partial
              </p>
              <h2 className="text-3xl font-semibold text-white">
                Clearing a whole house or just part of it
              </h2>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {clearanceTypes.map((type) => (
                <article key={type.title} className="card-surface p-7 md:p-8">
                  <h3 className="text-xl font-semibold text-white">{type.title}</h3>
                  <p className="mt-4 leading-relaxed text-text-muted">{type.text}</p>
                </article>
              ))}
            </div>

            <p className="mt-10 max-w-3xl leading-relaxed text-text-muted">
              Clearing a relative&rsquo;s home? See{" "}
              <a href="/probate-house-clearance" className={LINK_CLASS}>
                probate and executry house clearance
              </a>{" "}
              and our{" "}
              <a href="/executry-house-clearance-guide" className={LINK_CLASS}>
                checklist for families and executors
              </a>
              . Landlords can read about{" "}
              <a href="/landlord-end-of-tenancy-clearance" className={LINK_CLASS}>
                end-of-tenancy clearance
              </a>
              .
            </p>
          </div>
        </section>

        <section className="section-surface section-divider py-20 md:py-24">
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-3xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
                Compare your options
              </p>
              <h2 className="text-3xl font-semibold text-white">
                House clearance, skip hire or a council uplift?
              </h2>
              <p className="mt-5 leading-relaxed text-text-muted">
                A clearance is not always the right answer. Here is how the
                three usual options compare.
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {options.map((option) => (
                <article key={option.title} className="card-surface p-7">
                  <h3 className="text-xl font-semibold text-white">{option.title}</h3>
                  <dl className="mt-5 space-y-4 text-text-muted">
                    <div>
                      <dt className="text-sm font-semibold uppercase tracking-[0.12em] text-stone-300">
                        Who does the lifting
                      </dt>
                      <dd className="mt-1 leading-relaxed">{option.who}</dd>
                    </div>
                    <div>
                      <dt className="text-sm font-semibold uppercase tracking-[0.12em] text-stone-300">
                        Best for
                      </dt>
                      <dd className="mt-1 leading-relaxed">{option.bestFor}</dd>
                    </div>
                    <div>
                      <dt className="text-sm font-semibold uppercase tracking-[0.12em] text-stone-300">
                        Check
                      </dt>
                      <dd className="mt-1 leading-relaxed">{option.check}</dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>

            <div className="mt-10 grid gap-8 md:grid-cols-2">
              <div>
                <h3 className="text-xl font-semibold text-white">
                  When the council may be the better choice
                </h3>
                <p className="mt-4 leading-relaxed text-text-muted">
                  If you only need a sofa, a mattress or a couple of large items
                  taken away and you can get them outside, a council bulky
                  uplift will often cost less than a clearance. Each council
                  sets its own charges and rules. Find yours on{" "}
                  <a href={MYGOV_BULKY_UPLIFT_URL} className={LINK_CLASS} target="_blank" rel="noopener noreferrer">
                    mygov.scot
                  </a>{" "}
                  or go straight to the council:
                </p>
                <ul className="mt-4 grid gap-2 text-text-muted sm:grid-cols-2">
                  {councilLinks.map((council) => (
                    <li key={council.href}>
                      <a href={council.href} className={LINK_CLASS} target="_blank" rel="noopener noreferrer">
                        {council.name}
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 leading-relaxed text-text-muted">
                  Some local charities also collect furniture in good condition.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-white">
                  When a clearance makes more sense
                </h3>
                <p className="mt-4 leading-relaxed text-text-muted">
                  A clearance suits a whole house, several rooms, or a loft or
                  garage full of stored belongings, especially when nobody nearby
                  can do the lifting. It also suits a family home after a
                  bereavement, when you need things kept aside and the work
                  planned around a sale or handover date.
                </p>
                <p className="mt-4 leading-relaxed text-text-muted">
                  Not sure which you need? Send us a few photos and ask.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-24">
          <div className="max-w-6xl mx-auto px-6 grid gap-12 md:grid-cols-2 md:items-start">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
                Free written quote
              </p>
              <h2 className="text-3xl font-semibold text-white">
                How to get a quote
              </h2>
              <ol className="mt-8 space-y-6 text-text-muted">
                <li>
                  <span className="font-semibold text-white">1. Send photos.</span>{" "}
                  WhatsApp the postcode and photos of each room, loft or garage
                  to 07459 420152, or ask for a free visit.
                </li>
                <li>
                  <span className="font-semibold text-white">2. Get a written quote.</span>{" "}
                  It lists what goes, what stays, how we&rsquo;ll get in and the
                  price. You get it before we start.
                </li>
                <li>
                  <span className="font-semibold text-white">3. We clear the property.</span>{" "}
                  We take reusable items to local charities and the rest to
                  licensed waste sites, then sweep the areas we&rsquo;ve cleared.
                </li>
              </ol>
            </div>

            <aside className="card-surface p-8">
              <h3 className="text-xl font-semibold text-white">What the price includes</h3>
              <ul className="mt-5 list-disc space-y-2 pl-5 leading-relaxed text-text-muted">
                <li>Carrying everything out, including from lofts and upstairs</li>
                <li>Taking it away in our van</li>
                <li>Reuse and recycling wherever we can</li>
                <li>Disposal of the rest at licensed sites</li>
                <li>A sweep of the areas we&rsquo;ve cleared</li>
                <li>A waste transfer note for your records</li>
              </ul>
              <p className="mt-6 leading-relaxed text-text-muted">
                We&rsquo;re a SEPA-registered waste carrier, registration{" "}
                {SEPA_REGISTRATION}, with £2 million public liability insurance.
              </p>
            </aside>
          </div>
        </section>

        <section className="section-surface section-divider py-20 md:py-24">
          <div className="max-w-4xl mx-auto px-6">
            <p className="mb-3 text-center text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
              Prices and quotes
            </p>
            <h2 className="text-center text-3xl font-semibold text-white">
              Questions about house clearance prices
            </h2>

            <div className="mt-10 space-y-4">
              {faqs.map((faq) => (
                <details key={faq.question} className="card-surface group p-6">
                  <summary className="cursor-pointer list-none pr-8 font-semibold text-white">
                    {faq.question}
                  </summary>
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
