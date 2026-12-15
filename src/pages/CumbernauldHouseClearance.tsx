import { useEffect } from "react"
import ServicePageLayout from "../components/ServicePageLayout"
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
      areaServed: ["Cumbernauld", "Kilsyth", "Condorrat", "Croy", "Central Scotland"],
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
          name: "House Clearance Cumbernauld",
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
    text: "For families, executors and solicitors. We work from clear instructions on access, items to keep and when the property needs to be ready.",
  },
  {
    title: "Full house clearance",
    text: "Furniture, white goods and household contents removed from the whole property, then the rooms are swept.",
  },
  {
    title: "Rooms, lofts, garages and sheds",
    text: "Partial clearances when you need the space back, are downsizing or are getting ready to move.",
  },
  {
    title: "Landlord and end-of-tenancy clearance",
    text: "Items left after a tenancy removed so the property is ready for the next tenant, an inspection or repairs.",
  },
] as const

const faqs = [
  {
    question: "What do you need to quote for a house clearance in Cumbernauld?",
    answer:
      "The postcode, photos if you have them, the rooms involved and anything that must stay. We can quote from photos sent by WhatsApp or visit for free.",
  },
  {
    question: "Can you clear a property after a bereavement or for an executor?",
    answer:
      "Yes. Probate and executry clearance is our main service. We take instructions from the family member, executor or solicitor dealing with the estate, and agree access, items to keep and the handover date.",
  },
  {
    question: "How much does a house clearance in Cumbernauld cost?",
    answer:
      "Every job is quoted individually. As a guide, a 1-bedroom flat is typically £300 to £600 and a 2-bedroom property £450 to £900. Items with resale value come off the price.",
  },
  {
    question: "Do you cover towns near Cumbernauld?",
    answer:
      "Yes. We cover Kilsyth, Condorrat and Croy, as well as Falkirk and Stirling. For Kirkintilloch, Lenzie and Bishopbriggs, or Coatbridge, Airdrie and Chryston, see our pages for those areas. Send the postcode and we will confirm.",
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
        breadcrumbLabel="House Clearance in Cumbernauld"
        eyebrow="Cumbernauld, Kilsyth and nearby towns"
        title="House Clearance in Cumbernauld"
        introduction="House clearance in Cumbernauld, Kilsyth, Condorrat and Croy, including probate and executry clearances, whole homes and single rooms, lofts and garages. You get a written quote before we start."
        imageSrc="/images/web/case_domestic_bedroom_before_full.webp"
        imageAlt="Bedroom before a domestic property clearance"
      >
        <section className="py-20 md:py-24">
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-3xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
                House clearance services
              </p>
              <h2 className="text-3xl font-semibold text-white">
                Clear Instructions From the First Enquiry
              </h2>
              <p className="mt-5 leading-relaxed text-text-muted">
                Whether you are clearing a home after a death, moving,
                changing tenants or freeing up space, we start with the same
                questions: where the property is, what must stay and how we
                get in.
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
                A Simple Clearance Process
              </h2>
              <ol className="mt-8 space-y-6 text-text-muted">
                <li><span className="font-semibold text-white">1. Send photos.</span> Send the postcode and photos by WhatsApp, or ask for a free visit.</li>
                <li><span className="font-semibold text-white">2. Get a written quote.</span> It lists the areas, items to keep, access, timing and price.</li>
                <li><span className="font-semibold text-white">3. We clear the property.</span> Reusable items go to local charities, the rest goes to licensed waste sites, and the cleared areas are swept.</li>
              </ol>
            </div>

            <aside className="card-surface p-8">
              <h3 className="text-xl font-semibold text-white">Useful Details to Send</h3>
              <ul className="mt-6 space-y-3 text-text-muted">
                <li>The Cumbernauld property postcode and the rooms involved</li>
                <li>Photos of the contents and any access problems</li>
                <li>Items, fixtures or paperwork that must stay</li>
                <li>Any sale, tenancy, inspection or handover date</li>
                <li>Who makes decisions and gives us access</li>
              </ul>
              <p className="mt-6 leading-relaxed text-text-muted">
                Clearing the home of someone who has died? See our{" "}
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
              Reuse First, Landfill Last
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-center leading-relaxed text-text-muted">
              Good furniture and household items go to local charities and
              community projects. Materials are recycled, and only what is left
              goes to licensed waste sites. We are a SEPA-registered waste
              carrier, registration WCR/R/3023449, and you get a waste transfer
              note.
            </p>
          </div>
        </section>

        <section className="section-surface section-divider py-20 md:py-24">
          <div className="max-w-4xl mx-auto px-6">
            <div className="mb-12 text-center">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">Service area</p>
              <h2 className="text-3xl font-semibold text-white">Cumbernauld, Kilsyth, Condorrat and Croy</h2>
              <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-text-muted">
                From our base in nearby Banknock, we cover Cumbernauld, Kilsyth, Condorrat and Croy, as well as Falkirk and Stirling. Send the postcode and a short description of the work, and we will confirm we cover it.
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

            <h2 className="text-center text-3xl font-semibold text-white">House Clearance in Cumbernauld: FAQs</h2>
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
