import { useEffect } from "react"
import ServicePageLayout from "../components/ServicePageLayout"
import { applyPageMeta } from "../seo/pageMeta"

const PAGE_URL =
  "https://www.crawfordhouseclearance.co.uk/house-clearance-kirkintilloch"

function KirkintillochServiceJsonLd() {
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "House clearance in Kirkintilloch",
      serviceType: "House clearance",
      url: PAGE_URL,
      description:
        "House clearance in Kirkintilloch, Lenzie, Bishopbriggs, Bearsden and Milngavie, including probate and executry clearances, downsizing and partial clearances of rooms and lofts.",
      areaServed: ["Kirkintilloch", "Lenzie", "Bishopbriggs", "Bearsden", "Milngavie", "East Dunbartonshire"],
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
          name: "House Clearance Kirkintilloch",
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
    text: "Clearing a parent's or relative's home after a death. We work with the family, executor or solicitor and set aside anything the family wants to keep.",
  },
  {
    title: "Downsizing and partial clearance",
    text: "Moving to a smaller home? We clear the rooms, loft, garage or shed contents you are not taking and leave the rest in place.",
  },
  {
    title: "Full house clearance",
    text: "Furniture, white goods and household contents removed from the whole house or flat, then the rooms are swept.",
  },
  {
    title: "Landlord and end-of-tenancy clearance",
    text: "Items left after a tenancy removed so the property is ready for cleaning, repairs or the next tenant.",
  },
] as const

const familyChecklist = [
  "What the family wants to keep, such as photographs, paperwork, keepsakes or furniture",
  "Who is making decisions and who holds the keys",
  "The floor the flat is on, whether there is a lift and where we can park",
  "Any sale, valuation or handover date",
] as const

const faqs = [
  {
    question: "How much does a house clearance in Kirkintilloch cost?",
    answer:
      "Every job is quoted individually. As a guide, a 1-bedroom flat is typically £300 to £600, a 3-bedroom house £700 to £1,400 and a home with 4 or more bedrooms from £1,200. Items with resale value come off the price.",
  },
  {
    question: "Can you help clear a parent's home after they have died?",
    answer:
      "Yes. Probate and executry clearance is our main service. Tell us what the family wants to keep and we set it aside before anything is removed. We take instructions from whoever is dealing with the estate, whether that is a family member, executor or solicitor.",
  },
  {
    question: "We are downsizing. Can you clear only what we are not taking?",
    answer:
      "Yes. We can clear selected rooms, the loft or the garage and leave everything else. The written quote lists exactly what is going, and good furniture goes to local charities and community projects.",
  },
  {
    question: "Can you clear an upstairs flat with stairs and no lift?",
    answer:
      "Yes. When you send photos by WhatsApp to 07459 420152, tell us the floor, whether there is a lift and where we can park, so the quote reflects the access.",
  },
  {
    question: "Do you cover Bearsden and Milngavie?",
    answer:
      "Yes. We cover Kirkintilloch, Lenzie, Bishopbriggs, Bearsden and Milngavie, a short drive down the M80 from our base in Banknock. Send the postcode and we will confirm.",
  },
] as const

export default function KirkintillochHouseClearance() {
  useEffect(() => {
    applyPageMeta("house-clearance-kirkintilloch")
  }, [])

  return (
    <>
      <KirkintillochServiceJsonLd />

      <ServicePageLayout
        breadcrumbLabel="House Clearance in Kirkintilloch"
        eyebrow="Kirkintilloch, Lenzie, Bishopbriggs and nearby"
        title="House Clearance in Kirkintilloch"
        introduction="House clearance in Kirkintilloch, Lenzie, Bishopbriggs, Bearsden and Milngavie, including probate and executry clearances, family homes, downsizing moves and single rooms or lofts. You deal directly with Gary Crawford, the owner, and get a written quote before we start."
        imageSrc="/images/web/case_probate_bedroom_before_full.webp"
        imageAlt="Bedroom before a probate clearance in Stirling"
      >
        <section className="py-20 md:py-24">
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-3xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
                House clearance services
              </p>
              <h2 className="text-3xl font-semibold text-white">
                Clearing a Family Home
              </h2>
              <p className="mt-5 leading-relaxed text-text-muted">
                Many clearances start with a family deciding what to do with a
                parent&apos;s home, or a couple moving somewhere smaller. We
                begin by agreeing what stays, what goes and when the property
                needs to be ready.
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
                Agreed With the Family First
              </h2>
              <ol className="mt-8 space-y-6 text-text-muted">
                <li><span className="font-semibold text-white">1. Send photos or ask for a visit.</span> Send the postcode and photos by WhatsApp, or we can visit for free.</li>
                <li><span className="font-semibold text-white">2. Agree a written quote.</span> It sets out the rooms, the items to keep, access and the price.</li>
                <li><span className="font-semibold text-white">3. We clear the property.</span> Anything you are keeping is set aside first, reusable items go to local charities, and the cleared rooms are swept.</li>
              </ol>
            </div>

            <aside className="card-surface p-8">
              <h3 className="text-xl font-semibold text-white">Useful Details to Send</h3>
              <ul className="mt-6 space-y-3 text-text-muted">
                {familyChecklist.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="mt-6 leading-relaxed text-text-muted">
                Settling an estate? See our{" "}
                <a href="/probate-house-clearance" className="text-stone-200 underline underline-offset-4 hover:text-white">
                  probate and executry house clearance service
                </a>
                . For a whole house or a single room, see{" "}
                <a href="/house-clearance" className="text-stone-200 underline underline-offset-4 hover:text-white">
                  full and partial house clearance
                </a>
                .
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
              Good Furniture Goes to Local Charities
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-center leading-relaxed text-text-muted">
              Family homes often hold furniture and household items that
              someone else can use. We donate them to local charities and
              community projects, recycle materials and send only what is left
              to licensed waste sites. We are a SEPA-registered waste carrier,
              registration WCR/R/3023449, with £2 million public liability
              insurance, and you get a waste transfer note.
            </p>
          </div>
        </section>

        <section className="section-surface section-divider py-20 md:py-24">
          <div className="max-w-4xl mx-auto px-6">
            <div className="mb-12 text-center">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">Service area</p>
              <h2 className="text-3xl font-semibold text-white">Kirkintilloch, Lenzie and Bishopbriggs</h2>
              <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-text-muted">
                Kirkintilloch, Lenzie, Bishopbriggs, Bearsden and Milngavie are
                a short drive down the M80 from our base in Banknock. Send the
                postcode and we will confirm we cover it. Closer to Cumbernauld
                or Kilsyth? See our{" "}
                <a href="/house-clearance-cumbernauld" className="text-stone-200 underline underline-offset-4 hover:text-white">
                  Cumbernauld house clearance page
                </a>
                .
              </p>
            </div>

            <h2 className="text-center text-3xl font-semibold text-white">House Clearance in Kirkintilloch: FAQs</h2>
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
