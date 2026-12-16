import { useEffect } from "react"
import LocalAreaNotes from "../components/LocalAreaNotes"
import ServicePageLayout from "../components/ServicePageLayout"
import TownPrices from "../components/TownPrices"
import { councils } from "../data/councils"
import { businessSummary, faqPageJsonLd } from "../seo/business"
import { applyPageMeta } from "../seo/pageMeta"

const PAGE_URL =
  "https://www.crawfordhouseclearance.co.uk/house-clearance-cumbernauld"

function CumbernauldServiceJsonLd() {
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "House clearance in Cumbernauld",
      serviceType: "House clearance",
      url: PAGE_URL,
      description:
        "House clearance in Cumbernauld, Kilsyth, Condorrat and Croy, including probate and executry clearances and partial clearances of rooms, lofts and garages.",
      areaServed: ["Cumbernauld", "Kilsyth", "Condorrat", "Croy", "Mollinsburn", "Central Scotland"],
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
          name: "House Clearance Cumbernauld",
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

const clearanceServices = [
  {
    title: "Probate and executry clearance",
    text: "We ask the family, executor or solicitor what to keep, how to get in and when the property needs to be clear.",
  },
  {
    title: "Full house clearance",
    text: "We take away furniture, white goods and household contents from the whole property, then sweep the rooms.",
  },
  {
    title: "Rooms, lofts, garages and sheds",
    text: "We can clear just the space you need if you're moving, downsizing or making room at home.",
  },
  {
    title: "Landlord and end-of-tenancy clearance",
    text: "We remove items left at the end of a tenancy so the property is ready for the next tenant, an inspection or repairs.",
  },
] as const

const faqs = [
  {
    question: "What do you need to quote for a house clearance in Cumbernauld?",
    answer:
      "Tell us the postcode, which rooms need clearing and what you'd like to keep. We can quote from photos you send by WhatsApp or visit for free.",
  },
  {
    question: "Can you clear a property after a bereavement or for an executor?",
    answer:
      "Yes. We take instructions from the family member, executor or solicitor dealing with the estate, and agree access, items to keep and the handover date.",
  },
  {
    question: "How much does a house clearance in Cumbernauld cost?",
    answer:
      "We quote for each job individually. As a guide, a single room, loft or garage starts from £150, a 1-bedroom flat is typically £300 to £600 and a 2-bedroom property £450 to £900.",
  },
  {
    question: "Do you cover towns near Cumbernauld?",
    answer:
      "Yes. We cover Kilsyth, Condorrat, Croy and Mollinsburn, as well as Falkirk and Stirling. For Kirkintilloch, Lenzie and Bishopbriggs, or Coatbridge, Airdrie and Chryston, see our pages for those areas. Send the postcode and we will confirm.",
  },
] as const

const localAreas = [
  {
    title: "Cumbernauld and Condorrat",
    text: "Both are in the North Lanarkshire Council area. If you only have one or two large items, North Lanarkshire Council's special uplift may be enough.",
  },
  {
    title: "Kilsyth and Croy",
    text: "Kilsyth and Croy are both a short drive from Banknock. Tell us about any loft, garage or shed as well as the house, so it's all in one quote.",
  },
  {
    title: "Mollinsburn and Moodiesburn",
    text: "Mollinsburn is just south-west of Cumbernauld, by the M80 and M73. For Moodiesburn, Chryston and Stepps, see our Coatbridge page, which covers those areas.",
  },
] as const

export default function CumbernauldHouseClearance() {
  useEffect(() => {
    applyPageMeta("house-clearance-cumbernauld")
  }, [])

  return (
    <>
      <CumbernauldServiceJsonLd />

      <ServicePageLayout
        breadcrumbLabel="House clearance in Cumbernauld"
        eyebrow="Cumbernauld, Kilsyth and nearby towns"
        title="House clearance in Cumbernauld"
        introduction="We offer house clearance in Cumbernauld, Kilsyth, Condorrat, Croy and Mollinsburn. We handle probate and executry clearances and clear whole homes, single rooms, lofts and garages. You get a written quote before we start."
        imageSrc="/images/web/case_domestic_bedroom_before_full.webp"
        imageAlt="Bedroom before a house clearance"
      >
        <section className="py-20 md:py-24">
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-3xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
                House clearance services
              </p>
              <h2 className="text-3xl font-semibold text-white">
                What to tell us first
              </h2>
              <p className="mt-5 leading-relaxed text-text-muted">
                Tell us where the property is, what needs to stay and how we can
                get in. That gives us a starting point whether you&rsquo;re
                clearing a family home after a loss, moving, changing tenants or
                making space.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {clearanceServices.map((service) => (
                <article key={service.title} className="card-surface p-7 md:p-8">
                  <h3 className="text-xl font-semibold text-white">{service.title}</h3>
                  <p className="mt-4 leading-relaxed text-text-muted">{service.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-surface section-divider py-20 md:py-24">
          <div className="max-w-6xl mx-auto px-6 grid gap-12 md:grid-cols-2 md:items-start">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
                How it works
              </p>
              <h2 className="text-3xl font-semibold text-white">
                Your quote and clearance
              </h2>
              <ol className="mt-8 space-y-6 text-text-muted">
                <li><span className="font-semibold text-white">1. Send photos.</span> WhatsApp the postcode and photos, or ask for a free visit.</li>
                <li><span className="font-semibold text-white">2. Get a written quote.</span> It lists the areas, items to keep, access, timing and price.</li>
                <li><span className="font-semibold text-white">3. We clear the property.</span> We take reusable items to local charities and the rest to licensed waste sites. We sweep the areas we&rsquo;ve cleared.</li>
              </ol>
            </div>

            <aside className="card-surface p-8">
              <h3 className="text-xl font-semibold text-white">What to include in your enquiry</h3>
              <ul className="mt-6 space-y-3 text-text-muted">
                <li>The postcode in Cumbernauld and the rooms to clear</li>
                <li>Photos of the contents and any access problems</li>
                <li>Items, fixtures or paperwork that must stay</li>
                <li>Any sale, tenancy, inspection or handover date</li>
                <li>Who makes decisions and gives us access</li>
              </ul>
              <p className="mt-6 leading-relaxed text-text-muted">
                For help after a bereavement, see our{" "}
                <a href="/probate-house-clearance" className="text-stone-200 underline underline-offset-4 hover:text-white">
                  probate and executry house clearance service
                </a>.
              </p>
            </aside>
          </div>
        </section>

        <section className="py-20 md:py-24">
          <div className="max-w-4xl mx-auto px-6">
            <p className="mb-3 text-center text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
              Reuse first
            </p>
            <h2 className="text-center text-3xl font-semibold text-white">
              How we keep items out of landfill
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-center leading-relaxed text-text-muted">
              We give good furniture and household items to local charities and
              community projects. We recycle materials and take only
              what&rsquo;s left to licensed waste sites. We&rsquo;re a
              SEPA-registered waste carrier, registration WCR/R/3023449. You get
              a waste transfer note.
            </p>
          </div>
        </section>

        <TownPrices town="Cumbernauld" councils={[councils.northLanarkshire]} surface />

        <LocalAreaNotes
          heading="Clearing a house around Cumbernauld"
          introduction="Cumbernauld is a few minutes down the M80 from our base in Banknock, so the G67, G68 and G65 postcodes are all close by. A few local points are worth knowing when you plan a clearance."
          areas={localAreas}
          note="If it's a flat or a house with steps up to the front door, tell us the floor, whether there is a lift and how far the van can get. It affects loading time, so it helps us quote accurately."
        />

        <section className="section-surface section-divider py-20 md:py-24">
          <div className="max-w-4xl mx-auto px-6">
            <div className="mb-12 text-center">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">Service area</p>
              <h2 className="text-3xl font-semibold text-white">Cumbernauld, Kilsyth, Condorrat and Croy</h2>
              <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-text-muted">
                From our base in nearby Banknock, we cover Cumbernauld, Kilsyth, Condorrat, Croy and Mollinsburn, as well as Falkirk and Stirling. Send the postcode and a short description of the work, and we will confirm we cover it.
              </p>
              <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-text-muted">
                Closer to Glasgow? See our{" "}
                <a href="/house-clearance-kirkintilloch" className="text-stone-200 underline underline-offset-4 hover:text-white">
                  Kirkintilloch page
                </a>{" "}
                for Lenzie, Bishopbriggs, Bearsden and Milngavie, or our{" "}
                <a href="/house-clearance-coatbridge" className="text-stone-200 underline underline-offset-4 hover:text-white">
                  Coatbridge page
                </a>{" "}
                for Airdrie, Chryston, Stepps and Moodiesburn.
              </p>
            </div>

            <h2 className="text-center text-3xl font-semibold text-white">Questions about house clearance in Cumbernauld</h2>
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
