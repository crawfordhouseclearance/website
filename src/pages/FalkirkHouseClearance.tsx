import { useEffect } from "react"
import LocalAreaNotes from "../components/LocalAreaNotes"
import ServicePageLayout from "../components/ServicePageLayout"
import TownPrices from "../components/TownPrices"
import { councils } from "../data/councils"
import { businessSummary, faqPageJsonLd } from "../seo/business"
import { applyPageMeta } from "../seo/pageMeta"

const PAGE_URL =
  "https://www.crawfordhouseclearance.co.uk/house-clearance-falkirk"

function FalkirkServiceJsonLd() {
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "House clearance in Falkirk",
      serviceType: "House clearance",
      url: PAGE_URL,
      description:
        "House clearance in Falkirk and nearby towns. We handle probate and executry clearances and clear single rooms, lofts and garages. You get a written quote before we start.",
      areaServed: ["Falkirk", "Camelon", "Larbert", "Stenhousemuir", "Grangemouth", "Polmont", "Denny", "Bonnybridge", "Bo'ness", "Linlithgow", "Central Scotland"],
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
          name: "House Clearance Falkirk",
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

const services = [
  {
    title: "Probate and executry clearance",
    text: "We help families clear a home after a bereavement. We ask the family, executor or solicitor what to keep and when the house needs to be ready.",
  },
  {
    title: "Full and partial house clearance",
    text: "We remove furniture, white goods and household contents from the whole house or just the rooms you choose.",
  },
  {
    title: "Lofts, garages and sheds",
    text: "We clear stored belongings so you can use the space again or include it in a sale.",
  },
  {
    title: "Landlord and end-of-tenancy clearance",
    text: "We remove furniture and belongings left by the tenant so the property is ready for cleaning, repairs or re-letting.",
  },
] as const

const faqs = [
  {
    question: "Can you clear all or part of a house in Falkirk?",
    answer:
      "Yes. We clear whole houses, selected rooms, lofts, garages and sheds. The quote lists exactly what is included.",
  },
  {
    question: "Can you help us clear a family home in Falkirk after a bereavement?",
    answer:
      "Yes. We work with the family, executor or solicitor, set aside anything to be kept, and fit the work around sale or handover dates.",
  },
  {
    question: "Do you cover Camelon, Larbert, Bo'ness and Linlithgow?",
    answer:
      "Yes. As well as Falkirk, we cover Camelon, Larbert, Stenhousemuir, Grangemouth, Polmont, Bo'ness and Linlithgow. Send the postcode and a few photos, and we will confirm and quote.",
  },
  {
    question: "Can I send photos for a quote?",
    answer:
      "Yes. Send photos by WhatsApp to 07459 420152 with the postcode and a short note of what needs to go. If we need to see more, we can visit for free.",
  },
  {
    question: "How much does a house clearance in Falkirk cost?",
    answer:
      "We quote for each job individually. As a guide, a single room, loft or garage starts from £150 and a 3-bedroom house is typically £700 to £1,400. Our price guide explains what affects the cost.",
  },
  {
    question: "What happens to the contents?",
    answer:
      "We take good furniture and household items to local charities and community projects. We recycle materials and take the rest to licensed waste sites. Crawford House Clearance is a SEPA-registered waste carrier, registration WCR/R/3023449. You get a waste transfer note.",
  },
] as const

const localAreas = [
  {
    title: "Falkirk, Camelon, Larbert and Stenhousemuir",
    text: "These are all in the Falkirk Council area and a short drive from our base. If you only have one or two large items, Falkirk Council's bulky uplift may be enough.",
  },
  {
    title: "Grangemouth, Polmont and Bo'ness",
    text: "Also in the Falkirk Council area, reached along the M9. Tell us about any loft, garage or shed as well as the house, so it's all in one quote.",
  },
  {
    title: "Linlithgow",
    text: "Linlithgow is in West Lothian, not Falkirk, so bulky uplifts there are booked through West Lothian Council. We clear houses in Linlithgow in the same way as anywhere else we cover.",
  },
] as const

export default function FalkirkHouseClearance() {
  useEffect(() => {
    applyPageMeta("house-clearance-falkirk")
  }, [])

  return (
    <>
      <FalkirkServiceJsonLd />

      <ServicePageLayout
        breadcrumbLabel="House clearance in Falkirk"
        eyebrow="Falkirk, Camelon, Larbert and nearby towns"
        title="House clearance in Falkirk"
        introduction="We offer house clearance in Falkirk, Camelon, Larbert, Stenhousemuir, Grangemouth, Polmont, Denny, Bonnybridge, Bo'ness and Linlithgow. Based nearby in Banknock, we handle probate and executry clearances as well as single rooms, lofts and garages. You get a written quote before we start."
        imageSrc="/images/web/case_domestic_kitchen_before_full.webp"
        imageAlt="Kitchen before a domestic house clearance in Falkirk"
      >
        <section className="py-20 md:py-24">
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-3xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
                House clearance services
              </p>
              <h2 className="text-3xl font-semibold text-white">
                What needs clearing?
              </h2>
              <p className="mt-5 leading-relaxed text-text-muted">
                You might be sorting out a relative&rsquo;s home, preparing for
                a move or sale, or getting a house ready between tenancies. Even
                if you only need one room cleared, we start by asking what
                you&rsquo;d like to keep.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {services.map((service) => (
                <article key={service.title} className="card-surface p-7 md:p-8">
                  <h3 className="text-xl font-semibold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-4 leading-relaxed text-text-muted">
                    {service.text}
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
                  Recent work in Falkirk
                </p>
                <h2 className="text-3xl font-semibold text-white">
                  Partial house clearance
                </h2>
                <p className="mt-5 leading-relaxed text-text-muted">
                  We cleared the kitchen and bedroom of this Falkirk home and
                  took the waste to licensed sites. The rooms were ready for the
                  owner to arrange cleaning, re-letting or further work.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <figure>
                  <img
                    src="/images/web/case_domestic_kitchen_before.webp"
                    alt="Kitchen before domestic house clearance in Falkirk"
                    loading="lazy"
                    className="aspect-[4/3] w-full rounded-lg border border-border-soft object-cover"
                  />
                  <figcaption className="mt-2 text-sm text-text-muted">Before</figcaption>
                </figure>
                <figure>
                  <img
                    src="/images/web/case_domestic_kitchen_after.webp"
                    alt="Kitchen after domestic house clearance in Falkirk"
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
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid gap-12 md:grid-cols-2 md:items-start">
              <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
                  From enquiry to handover
                </p>
                <h2 className="text-3xl font-semibold text-white">
                  How to arrange a house clearance
                </h2>
                <ol className="mt-8 space-y-6 text-text-muted">
                  <li>
                    <span className="font-semibold text-white">1. Send photos.</span>{" "}
                    Send the postcode and photos by WhatsApp, or ask for a free visit.
                  </li>
                  <li>
                    <span className="font-semibold text-white">2. Get a written quote.</span>{" "}
                    It sets out what goes, what stays, access and the price.
                  </li>
                  <li>
                    <span className="font-semibold text-white">3. We clear the property.</span>{" "}
                    We take reusable items to local charities and the rest to licensed waste sites. We sweep the areas we&rsquo;ve cleared.
                  </li>
                </ol>
              </div>

              <aside className="card-surface p-8">
                <h3 className="text-xl font-semibold text-white">
                  Falkirk and nearby towns
                </h3>
                <p className="mt-5 leading-relaxed text-text-muted">
                  We cover Falkirk, Camelon, Larbert, Stenhousemuir,
                  Grangemouth, Polmont, Denny, Bonnybridge, Bo&rsquo;ness and
                  Linlithgow from our base in Banknock. If you are unsure
                  whether we cover your area, send the postcode. We carry
                  £2 million public liability insurance and are a
                  SEPA-registered waste carrier, registration WCR/R/3023449.
                </p>
                <p className="mt-5 leading-relaxed text-text-muted">
                  For help clearing a relative&rsquo;s home, see our{" "}
                  <a
                    href="/probate-house-clearance"
                    className="text-stone-200 underline underline-offset-4 hover:text-white"
                  >
                    probate and executry house clearance service
                  </a>
                  .
                </p>
              </aside>
            </div>
          </div>
        </section>

        <TownPrices town="Falkirk" councils={[councils.falkirk, councils.westLothian]} surface />

        <LocalAreaNotes
          heading="Clearing a house around Falkirk"
          introduction="We travel from Banknock along the A803, M876 and M9, so the whole Falkirk district is close by. A few local points are worth knowing when you plan a clearance."
          areas={localAreas}
          note="Wherever the property is, tell us the floor and whether there is a lift if it's a flat, how the loft is reached, and where a van can stop. Busy town-centre streets and shared closes take longer to load, so these details help us quote accurately."
        />

        <section className="section-surface section-divider py-20 md:py-24">
          <div className="max-w-4xl mx-auto px-6">
            <p className="mb-3 text-center text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
              Costs and arrangements
            </p>
            <h2 className="text-center text-3xl font-semibold text-white">
              Questions about house clearance in Falkirk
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
