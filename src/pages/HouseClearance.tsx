import { useEffect } from "react"
import ServicePageLayout from "../components/ServicePageLayout"
import PriceGuide from "../sections/PriceGuide"
import { applyPageMeta } from "../seo/pageMeta"

const PAGE_URL = "https://www.crawfordhouseclearance.co.uk/house-clearance"

function HouseClearanceJsonLd() {
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "House clearance",
      serviceType: "Domestic house clearance",
      url: PAGE_URL,
      description:
        "Full and partial house clearance, from whole homes to single rooms, lofts, garages and sheds, across Falkirk, Stirling, Cumbernauld and the outskirts of Glasgow.",
      areaServed: ["Falkirk", "Stirling", "Cumbernauld", "Larbert", "Grangemouth", "Denny", "Bonnybridge", "Kilsyth", "Kirkintilloch", "Bishopbriggs", "Bearsden", "Airdrie", "Central Scotland"],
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
          name: "House Clearance",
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

const processSteps = [
  {
    number: "01",
    title: "Show us what needs to go",
    text: "Tell us where the property is, which rooms are involved and what needs to stay. We can quote from photos sent by WhatsApp, or visit for free.",
  },
  {
    number: "02",
    title: "Agree access and timing",
    text: "We check keys, parking, stairs and the date the property needs to be clear.",
  },
  {
    number: "03",
    title: "Get a written quote",
    text: "The quote lists what goes, what stays and the price. Items with resale value come off the price.",
  },
  {
    number: "04",
    title: "Clear and sweep",
    text: "We remove the items on the quote, set aside anything reusable and sweep the cleared areas.",
  },
] as const

const faqs = [
  {
    question: "Can you clear only part of a house?",
    answer:
      "Yes. We clear single rooms, lofts, garages and sheds as well as whole houses. The quote lists the areas included.",
  },
  {
    question: "How do I make sure certain belongings stay?",
    answer:
      "Tell us what must stay when we quote. We write it into the quote and work from that list on the day.",
  },
  {
    question: "Can I send photos for a quote?",
    answer:
      "Yes. Send photos by WhatsApp to 07459 420152. If the photos don't show enough, we can visit to quote for free.",
  },
  {
    question: "How much does a house clearance cost?",
    answer:
      "It depends on the size of the property and how much is in it. As a guide, a single room, loft or garage starts from £150 and a 3-bedroom house is typically £700 to £1,400. Every job is quoted individually, and items with resale value come off the price.",
  },
  {
    question: "What happens to the items you remove?",
    answer:
      "Good furniture and household items go to local charities and community projects. Materials are recycled and the rest goes to licensed waste sites. Crawford House Clearance is a SEPA-registered waste carrier, registration WCR/R/3023449.",
  },
] as const

export default function HouseClearance() {
  useEffect(() => {
    applyPageMeta("house-clearance")
  }, [])

  return (
    <>
      <HouseClearanceJsonLd />

      <ServicePageLayout
        breadcrumbLabel="House Clearance"
        eyebrow="Falkirk, Stirling, Cumbernauld and the outskirts of Glasgow"
        title="Full and Partial House Clearance"
        introduction="Full and partial house clearance across Falkirk, Stirling, Cumbernauld and the outskirts of Glasgow, from a whole house to a single room, loft, garage or shed. You get a written quote before we start."
        imageSrc="/images/web/service_domestic_1.webp"
        imageAlt="Kitchen and household contents before a house clearance"
      >
        <section className="py-20 md:py-24">
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-3xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
                A straightforward service
              </p>
              <h2 className="text-3xl font-semibold text-white">
                From a Whole House to a Single Loft
              </h2>
              <p className="mt-5 leading-relaxed text-text-muted">
                A clearance can cover the whole property or only the rooms you
                need emptied. We remove furniture, white goods and household
                contents, including from lofts, garages and sheds.
              </p>
              <p className="mt-5 leading-relaxed text-text-muted">
                We work with homeowners, families, landlords and tenants. If
                you are clearing the home of someone who has died, our{" "}
                <a
                  href="/probate-house-clearance"
                  className="text-stone-200 underline underline-offset-4 hover:text-white"
                >
                  probate and executry clearance
                </a>{" "}
                page explains how we work with families and executors.
              </p>
            </div>

            <ol className="mt-12 grid gap-6 md:grid-cols-2">
              {processSteps.map((step) => (
                <li key={step.number} className="card-surface p-7 md:p-8">
                  <p className="text-sm font-semibold tracking-[0.16em] text-stone-300">
                    {step.number}
                  </p>
                  <h3 className="mt-3 text-xl font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-4 leading-relaxed text-text-muted">
                    {step.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section-surface section-divider py-20 md:py-24">
          <div className="max-w-6xl mx-auto px-6 grid gap-12 md:grid-cols-2 md:items-start">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
                Planning the clearance
              </p>
              <h2 className="text-3xl font-semibold text-white">
                Belongings, Access and What Happens Next
              </h2>
              <p className="mt-5 leading-relaxed text-text-muted">
                Tell us what must stay, any rooms we should not touch and how
                we get in. That covers keys, parking, stairs or lifts, and any
                move, sale or appointment we need to work around.
              </p>
              <p className="mt-5 leading-relaxed text-text-muted">
                When we finish, the cleared areas are swept and ready for
                whatever comes next. If you are getting a rental ready between
                tenancies, our landlord page covers that in more detail.
              </p>
              <a
                href="/landlord-end-of-tenancy-clearance"
                className="mt-6 inline-block text-sm text-stone-200 underline underline-offset-4 hover:text-white"
              >
                Landlord and end-of-tenancy clearance
              </a>
            </div>

            <aside className="card-surface p-8">
              <h3 className="text-xl font-semibold text-white">
                What to Send for a Quote
              </h3>
              <ul className="mt-6 space-y-3 text-text-muted">
                <li>The property postcode and type of home</li>
                <li>The rooms, lofts, garages or sheds to be cleared</li>
                <li>Photos showing how much is there</li>
                <li>Any furniture, white goods or bulky items</li>
                <li>Anything that must stay</li>
                <li>How we get in, and any dates to work to</li>
              </ul>
            </aside>
          </div>
        </section>

        <section className="py-20 md:py-24">
          <div className="max-w-6xl mx-auto px-6 grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:items-center">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
                Reuse first
              </p>
              <h2 className="text-3xl font-semibold text-white">
                Reuse First, Landfill Last
              </h2>
              <p className="mt-5 leading-relaxed text-text-muted">
                Good furniture and household items go to local charities and
                community projects. Wood, metal and other materials are
                recycled. Only what is left goes to licensed waste sites, and
                you get a waste transfer note for everything we take away.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <img
                src="/images/web/service_domestic_2.webp"
                alt="Household furniture and contents in a room"
                loading="lazy"
                className="aspect-[4/3] w-full rounded-lg border border-border-soft object-cover"
              />
              <img
                src="/images/web/service_domestic_04.webp"
                alt="Interior after household contents have been cleared"
                loading="lazy"
                className="aspect-[4/3] w-full rounded-lg border border-border-soft object-cover"
              />
            </div>
          </div>
        </section>

        <section className="section-surface section-divider py-20 md:py-24">
          <div className="max-w-4xl mx-auto px-6">
            <p className="mb-3 text-center text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
              Practical questions
            </p>
            <h2 className="text-center text-3xl font-semibold text-white">
              House Clearance FAQs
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

        <PriceGuide surface={false} quoteHref="#quote" />
      </ServicePageLayout>
    </>
  )
}
