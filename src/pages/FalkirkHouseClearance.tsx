import { useEffect } from "react"
import ServicePageLayout from "../components/ServicePageLayout"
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
        "House clearance in Falkirk and nearby towns, including probate and executry clearances and single rooms, lofts and garages, with a written quote before work starts.",
      areaServed: ["Falkirk", "Larbert", "Grangemouth", "Polmont", "Denny", "Bonnybridge", "Bo'ness", "Linlithgow", "Central Scotland"],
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
          name: "House Clearance Falkirk",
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

const services = [
  {
    title: "Probate and executry clearance",
    text: "Careful clearance of a family home after a death. We work with the family, executor or solicitor on what stays and when the property needs to be ready.",
  },
  {
    title: "Full and partial house clearance",
    text: "Whole houses or selected rooms, including furniture, white goods and household contents.",
  },
  {
    title: "Lofts, garages and sheds",
    text: "Stored contents cleared so you can use the space again or include it in a sale.",
  },
  {
    title: "Landlord and end-of-tenancy clearance",
    text: "Furniture and belongings left by a tenant removed so the property is ready for cleaning, repairs or re-letting.",
  },
] as const

const faqs = [
  {
    question: "Do you do full and partial house clearances in Falkirk?",
    answer:
      "Yes. We clear whole houses, selected rooms, lofts, garages and sheds. The quote lists exactly what is included.",
  },
  {
    question: "Can you clear a house in Falkirk after a death?",
    answer:
      "Yes. Probate and executry clearance is our main service. We work with the family, executor or solicitor, set aside anything to be kept, and fit the work around sale or handover dates.",
  },
  {
    question: "Do you cover Bo'ness and Linlithgow?",
    answer:
      "Yes. We cover Bo'ness and Linlithgow as well as Falkirk, Grangemouth and Polmont. Send the postcode and a few photos, and we will confirm and quote.",
  },
  {
    question: "Can I send photos for a quote?",
    answer:
      "Yes. Send photos by WhatsApp to 07459 420152 with the postcode and a short note of what needs to go. If we need to see more, we can visit for free.",
  },
  {
    question: "How much does a house clearance in Falkirk cost?",
    answer:
      "Every job is quoted individually. As a guide, a single room, loft or garage starts from £150 and a 3-bedroom house is typically £700 to £1,400. Items with resale value come off the price.",
  },
  {
    question: "What happens to the contents?",
    answer:
      "Good furniture and household items go to local charities and community projects, materials are recycled and the rest goes to licensed waste sites. Crawford House Clearance is a SEPA-registered waste carrier, registration WCR/R/3023449, and you get a waste transfer note.",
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
        breadcrumbLabel="House Clearance in Falkirk"
        eyebrow="Falkirk, Larbert, Grangemouth and nearby towns"
        title="House Clearance in Falkirk"
        introduction="House clearance in Falkirk, Larbert, Grangemouth, Polmont, Denny, Bonnybridge, Bo'ness and Linlithgow, from probate and executry clearances to single rooms, lofts and garages. We are based nearby in Banknock, and you get a written quote before we start."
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
                Clearances Planned Around What Happens Next
              </h2>
              <p className="mt-5 leading-relaxed text-text-muted">
                You might need a house cleared after a death, before a move or
                sale, between tenancies, or simply to free up a room. We start
                by finding out what must stay and what should go.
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
                  Partial House Clearance
                </h2>
                <p className="mt-5 leading-relaxed text-text-muted">
                  This job in Falkirk covered the main lived-in rooms. We
                  cleared the kitchen and bedroom contents, took the waste to
                  licensed facilities and left the rooms ready for the
                  owner&apos;s next step, whether cleaning, re-letting or
                  further work.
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
                  A Straightforward Clearance Process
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
                    Reusable items go to local charities, the rest goes to licensed waste sites, and the cleared areas are swept.
                  </li>
                </ol>
              </div>

              <aside className="card-surface p-8">
                <h3 className="text-xl font-semibold text-white">
                  Falkirk and Nearby Coverage
                </h3>
                <p className="mt-5 leading-relaxed text-text-muted">
                  We cover Falkirk, Larbert, Grangemouth, Polmont, Denny,
                  Bonnybridge, Bo&rsquo;ness and Linlithgow from our base in
                  Banknock. If you are unsure
                  whether we cover your area, send the postcode. We carry
                  £2 million public liability insurance and are a
                  SEPA-registered waste carrier, registration WCR/R/3023449.
                </p>
                <p className="mt-5 leading-relaxed text-text-muted">
                  Clearing the home of someone who has died? See our{" "}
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

        <section className="section-surface section-divider py-20 md:py-24">
          <div className="max-w-4xl mx-auto px-6">
            <p className="mb-3 text-center text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
              Practical questions
            </p>
            <h2 className="text-center text-3xl font-semibold text-white">
              House Clearance in Falkirk: FAQs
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
