import { useEffect } from "react"
import ServicePageLayout from "../components/ServicePageLayout"
import { councils } from "../data/councils"
import { PRICES_PATH, typicalPrices } from "../data/prices"
import { businessSummary, faqPageJsonLd } from "../seo/business"
import { applyPageMeta } from "../seo/pageMeta"

const PAGE_URL =
  "https://www.crawfordhouseclearance.co.uk/house-clearance-coatbridge"

function CoatbridgeServiceJsonLd() {
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "House clearance in Coatbridge",
      serviceType: "House clearance",
      url: PAGE_URL,
      description:
        "House clearance in Coatbridge, Airdrie, Chryston, Stepps, Moodiesburn and Muirhead, including probate and executry clearances, lofts, garages and end-of-tenancy clearances.",
      areaServed: ["Coatbridge", "Airdrie", "Chryston", "Stepps", "Moodiesburn", "Muirhead", "North Lanarkshire"],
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
          name: "House Clearance Coatbridge",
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
    text: "We ask the family, executor or solicitor what to keep and when the house needs to be ready.",
  },
  {
    title: "Full house clearance",
    text: "We clear furniture, white goods and household contents from every room in terraced houses, ex-council semis and flats.",
  },
  {
    title: "Lofts, garages and sheds",
    text: "We take away what's built up over the years so you can use the space again or include it in a sale.",
  },
  {
    title: "Landlord and end-of-tenancy clearance",
    text: "We remove furniture and belongings left by the tenant so the property is ready for cleaning, repairs or re-letting.",
  },
] as const

const faqs = [
  {
    question: "How much does a house clearance in Coatbridge cost?",
    answer:
      "We quote for each job individually. As a guide, a loft or garage starts from £150, a 2-bedroom house is typically £450 to £900 and a 3-bedroom house £700 to £1,400.",
  },
  {
    question: "Can you clear a house in Coatbridge or Airdrie for an executor?",
    answer:
      "Yes. We work with the family member, executor or solicitor dealing with the estate. If you're selling the house once you have confirmation, tell us the sale date so we can plan around it.",
  },
  {
    question: "Can you clear just the loft or the garage?",
    answer:
      "Yes. We clear single rooms, lofts, garages and sheds as well as whole houses. Send photos by WhatsApp to 07459 420152 and the written quote will list exactly what is included.",
  },
  {
    question: "Do you clear rented houses for landlords?",
    answer:
      "Yes. We remove furniture and belongings left after a tenancy so the property is ready for cleaning, repairs or the next tenant. Landlords and letting agents get a written quote and a waste transfer note.",
  },
  {
    question: "Do you cover Chryston, Stepps and Moodiesburn?",
    answer:
      "Yes. We cover Coatbridge, Airdrie, Chryston, Stepps, Moodiesburn and Muirhead, a short drive down the M80 from our base in Banknock. Send the postcode and we will confirm.",
  },
] as const

export default function CoatbridgeHouseClearance() {
  useEffect(() => {
    applyPageMeta("house-clearance-coatbridge")
  }, [])

  return (
    <>
      <CoatbridgeServiceJsonLd />

      <ServicePageLayout
        breadcrumbLabel="House clearance in Coatbridge"
        eyebrow="Coatbridge, Airdrie, Chryston and nearby"
        title="House clearance in Coatbridge"
        introduction="We offer house clearance in Coatbridge, Airdrie, Chryston, Stepps, Moodiesburn and Muirhead. We handle probate and executry clearances and clear whole houses, lofts and garages. You deal directly with Gary Crawford, the owner, and get a written quote before we start."
        imageSrc="/images/web/case_garage_02_before_full.webp"
        imageAlt="Garage before a clearance in Larbert"
      >
        <section className="py-20 md:py-24">
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-3xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
                House clearance services
              </p>
              <h2 className="text-3xl font-semibold text-white">
                Family homes, lofts, garages and rented houses
              </h2>
              <p className="mt-5 leading-relaxed text-text-muted">
                You might be clearing a family home after a loss, making space
                in a garage or sorting out a rented house full of furniture. We
                base the quote on what you need us to take away.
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

            <p className="mt-10 max-w-3xl leading-relaxed text-text-muted">
              Read more about our{" "}
              <a href="/probate-house-clearance" className="text-stone-200 underline underline-offset-4 hover:text-white">
                probate and executry house clearance
              </a>
              ,{" "}
              <a href="/house-clearance" className="text-stone-200 underline underline-offset-4 hover:text-white">
                full and partial house clearance
              </a>{" "}
              and{" "}
              <a href="/landlord-end-of-tenancy-clearance" className="text-stone-200 underline underline-offset-4 hover:text-white">
                landlord and end-of-tenancy clearance
              </a>
              .
            </p>
          </div>
        </section>

        <section className="section-surface section-divider py-20 md:py-24">
          <div className="max-w-6xl mx-auto px-6 grid gap-12 md:grid-cols-2 md:items-start">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
                How it works
              </p>
              <h2 className="text-3xl font-semibold text-white">
                Arranging a clearance
              </h2>
              <ol className="mt-8 space-y-6 text-text-muted">
                <li><span className="font-semibold text-white">1. Send photos.</span> WhatsApp the postcode and photos of each room, loft or garage to 07459 420152, or ask for a free visit.</li>
                <li><span className="font-semibold text-white">2. Get a written quote.</span> Your quote lists what goes, what stays, how we&rsquo;ll get in and the price. You get it before we start.</li>
                <li><span className="font-semibold text-white">3. We clear the property.</span> We take reusable items to local charities and the rest to licensed waste sites. We sweep the areas we&rsquo;ve cleared.</li>
              </ol>
            </div>

            <aside className="card-surface p-8">
              <h3 className="text-xl font-semibold text-white">Typical prices</h3>
              <dl className="mt-6 space-y-3 text-text-muted">
                {typicalPrices.map((row) => (
                  <div key={row.job} className="flex justify-between gap-6 border-b border-border-soft pb-3">
                    <dt>{row.job}</dt>
                    <dd className="whitespace-nowrap font-semibold text-white">{row.price}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 leading-relaxed text-text-muted">
                We quote for each job individually. See{" "}
                <a href={PRICES_PATH} className="text-stone-200 underline underline-offset-4 hover:text-white">
                  what affects the price
                </a>
                . For one or two large items, a{" "}
                <a href={councils.northLanarkshire.href} className="text-stone-200 underline underline-offset-4 hover:text-white" target="_blank" rel="noopener noreferrer">
                  North Lanarkshire Council special uplift
                </a>{" "}
                may cost less.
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
              Where the contents go
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-center leading-relaxed text-text-muted">
              We take good furniture and household items to local charities and
              community projects. We recycle materials and use landfill as a
              last resort. We&rsquo;re a SEPA-registered waste carrier,
              registration WCR/R/3023449, with £2 million public liability
              insurance. You get a waste transfer note.
            </p>
          </div>
        </section>

        <section className="section-surface section-divider py-20 md:py-24">
          <div className="max-w-4xl mx-auto px-6">
            <div className="mb-12 text-center">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">Service area</p>
              <h2 className="text-3xl font-semibold text-white">Coatbridge, Airdrie and Chryston</h2>
              <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-text-muted">
                Coatbridge, Airdrie, Chryston, Stepps, Moodiesburn and Muirhead
                are a short drive down the M80 from our base in Banknock. Send
                the postcode and we will confirm we cover it. Closer to
                Cumbernauld or Kilsyth? See our{" "}
                <a href="/house-clearance-cumbernauld" className="text-stone-200 underline underline-offset-4 hover:text-white">
                  Cumbernauld house clearance page
                </a>
                .
              </p>
            </div>

            <h2 className="text-center text-3xl font-semibold text-white">Questions about house clearance in Coatbridge</h2>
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
