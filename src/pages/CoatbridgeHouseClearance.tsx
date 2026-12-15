import { useEffect } from "react"
import ServicePageLayout from "../components/ServicePageLayout"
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
          name: "House Clearance Coatbridge",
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

const clearanceServices = [
  {
    title: "Probate and executry clearance",
    text: "Our main service. We take instructions from the family, executor or solicitor settling the estate, set aside anything to be kept and work to the date the property needs to be ready.",
  },
  {
    title: "Full house clearance",
    text: "Every room cleared of furniture, white goods and household contents, whether it is a terraced house, an ex-council semi or a flat.",
  },
  {
    title: "Lofts, garages and sheds",
    text: "Years of stored contents brought down and taken away, so the space can be used again or included in a sale.",
  },
  {
    title: "Landlord and end-of-tenancy clearance",
    text: "Furniture and belongings left by a tenant removed so the house is ready for cleaning, repairs or re-letting.",
  },
] as const

const typicalPrices = [
  ["Single room, loft or garage", "from £150"],
  ["1-bedroom property", "£300 to £600"],
  ["2-bedroom property", "£450 to £900"],
  ["3-bedroom property", "£700 to £1,400"],
  ["4 or more bedrooms", "from £1,200"],
] as const

const faqs = [
  {
    question: "How much does a house clearance in Coatbridge cost?",
    answer:
      "Every job is quoted individually. As a guide, a loft or garage starts from £150, a 2-bedroom house is typically £450 to £900 and a 3-bedroom house £700 to £1,400. Items with resale value come off the price.",
  },
  {
    question: "Can you clear a house in Coatbridge or Airdrie for an executor?",
    answer:
      "Yes. Probate and executry clearance is our main service. We work with the family member, executor or solicitor dealing with the estate. If the house is being sold once confirmation is granted, tell us the date and we will plan the clearance around it.",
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
        breadcrumbLabel="House Clearance in Coatbridge"
        eyebrow="Coatbridge, Airdrie, Chryston and nearby"
        title="House Clearance in Coatbridge"
        introduction="House clearance in Coatbridge, Airdrie, Chryston, Stepps, Moodiesburn and Muirhead, from probate and executry clearances to whole houses, lofts and garages. You deal directly with Gary Crawford, the owner, and get a written quote before we start."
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
                Houses, Lofts, Garages and Rented Homes
              </h2>
              <p className="mt-5 leading-relaxed text-text-muted">
                Some jobs are a whole house after a death. Others are a loft
                that has filled up over the years, a garage you want back, or a
                rented house a tenant has left full of furniture. We quote each
                one on what actually needs to go.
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
                From Photos to a Cleared House
              </h2>
              <ol className="mt-8 space-y-6 text-text-muted">
                <li><span className="font-semibold text-white">1. Send photos.</span> WhatsApp the postcode and photos of each room, loft or garage to 07459 420152, or ask for a free visit.</li>
                <li><span className="font-semibold text-white">2. Get a written quote.</span> It lists what goes, what stays, access and the price, before any work starts.</li>
                <li><span className="font-semibold text-white">3. We clear the property.</span> Reusable items go to local charities, the rest goes to licensed waste sites, and the cleared areas are swept.</li>
              </ol>
            </div>

            <aside className="card-surface p-8">
              <h3 className="text-xl font-semibold text-white">Typical Prices</h3>
              <dl className="mt-6 space-y-3 text-text-muted">
                {typicalPrices.map(([label, price]) => (
                  <div key={label} className="flex justify-between gap-6 border-b border-border-soft pb-3">
                    <dt>{label}</dt>
                    <dd className="font-semibold text-white">{price}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 leading-relaxed text-text-muted">
                Every job is quoted individually. Items with resale value come
                off the price.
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
              Where the Contents Go
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-center leading-relaxed text-text-muted">
              Good furniture and household items go to local charities and
              community projects. Materials are recycled, and landfill is the
              last option. We are a SEPA-registered waste carrier, registration
              WCR/R/3023449, with £2 million public liability insurance, and you
              get a waste transfer note.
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

            <h2 className="text-center text-3xl font-semibold text-white">House Clearance in Coatbridge: FAQs</h2>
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
