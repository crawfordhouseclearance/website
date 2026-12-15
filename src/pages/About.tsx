import { useEffect } from "react"
import { capturePostHog } from "../analytics/posthog"
import ServicePageLayout from "../components/ServicePageLayout"
import { applyPageMeta } from "../seo/pageMeta"

const SITE_URL = "https://www.crawfordhouseclearance.co.uk/"
const PAGE_URL = `${SITE_URL}about`
const GOOGLE_PROFILE_URL = "https://g.page/r/CXvdBIDOcPqiEAE/"

const LINK_CLASS =
  "text-stone-200 underline underline-offset-4 hover:text-white"

function AboutJsonLd() {
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      name: "About Crawford House Clearance",
      url: PAGE_URL,
      inLanguage: "en-GB",
      mainEntity: {
        "@type": "LocalBusiness",
        "@id": `${SITE_URL}#business`,
        name: "Crawford House Clearance",
        url: SITE_URL,
        telephone: "+447459420152",
        founder: { "@type": "Person", name: "Gary Crawford" },
        foundingDate: "2025",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Banknock",
          addressRegion: "Falkirk",
          addressCountry: "GB",
        },
        areaServed: [
          "Falkirk",
          "Stirling",
          "Cumbernauld",
          "Linlithgow",
          "Bo'ness",
          "Kirkintilloch",
          "Bearsden",
          "Coatbridge",
          "Airdrie",
        ],
        sameAs: ["https://wa.me/447459420152", GOOGLE_PROFILE_URL],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "About", item: PAGE_URL },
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

const areaLinks = [
  { label: "Falkirk, Linlithgow and Bo’ness", href: "/house-clearance-falkirk" },
  { label: "Stirling", href: "/house-clearance-stirling" },
  { label: "Cumbernauld and Kilsyth", href: "/house-clearance-cumbernauld" },
  { label: "Coatbridge and Airdrie", href: "/house-clearance-coatbridge" },
  { label: "Kirkintilloch, Bishopbriggs and Bearsden", href: "/house-clearance-kirkintilloch" },
] as const

const facts = [
  ["Owner", "Gary Crawford"],
  ["Based in", "Banknock, near Falkirk"],
  ["Trading since", "2025"],
  ["Main service", "Probate and executry house clearance"],
  ["Waste carrier", "SEPA registration WCR/R/3023449"],
  ["Insurance", "£2 million public liability"],
  ["Phone and WhatsApp", "07459 420152"],
] as const

export default function About() {
  useEffect(() => {
    applyPageMeta("about")
  }, [])

  return (
    <>
      <AboutJsonLd />

      <ServicePageLayout
        breadcrumbLabel="About"
        eyebrow="Who we are"
        title="About Crawford House Clearance"
        introduction="Crawford House Clearance is a house clearance business run by Gary Crawford from Banknock, near Falkirk. Most of the work is helping families, executors and solicitors clear a family home after a bereavement. When you call or message, you speak to Gary."
        imageSrc="/images/web/about_gary_portrait.webp"
        imageAlt="Gary Crawford, owner of Crawford House Clearance"
        imagePosition="object-top"
      >
        <section className="py-20 md:py-24">
          <div className="max-w-6xl mx-auto px-6 grid gap-12 md:grid-cols-[1.3fr_1fr] md:items-start">
            <div>
              <h2 className="text-3xl font-semibold text-white">What we clear</h2>
              <p className="mt-5 leading-relaxed text-text-muted">
                Probate and executry house clearance is the main service. Gary
                agrees what the family wants to keep before anything is taken
                away. He can arrange access and keys with the executor,
                solicitor or estate agent, and work around a sale or handover
                date.
              </p>
              <p className="mt-5 leading-relaxed text-text-muted">
                Crawford House Clearance also clears whole houses and flats,
                single rooms, lofts, garages and sheds. For landlords and
                letting agents, it clears furniture and belongings left at the
                end of a tenancy. Smaller commercial clearances of offices,
                shops and units are also taken on.
              </p>
              <p className="mt-5 leading-relaxed text-text-muted">
                Read more about{" "}
                <a href="/probate-house-clearance" className={LINK_CLASS}>
                  probate and executry house clearance
                </a>
                ,{" "}
                <a href="/house-clearance" className={LINK_CLASS}>
                  full and partial house clearance
                </a>{" "}
                and{" "}
                <a href="/landlord-end-of-tenancy-clearance" className={LINK_CLASS}>
                  landlord and end-of-tenancy clearance
                </a>
                .
              </p>
            </div>

            <aside className="card-surface p-8">
              <h2 className="text-xl font-semibold text-white">At a glance</h2>
              <dl className="mt-6 space-y-3 text-text-muted">
                {facts.map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-6 border-b border-border-soft pb-3">
                    <dt>{label}</dt>
                    <dd className="text-right font-semibold text-white">{value}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </section>

        <section className="section-surface section-divider py-20 md:py-24">
          <div className="max-w-6xl mx-auto px-6 grid gap-12 md:grid-cols-2 md:items-start">
            <div>
              <h2 className="text-3xl font-semibold text-white">Where we work</h2>
              <p className="mt-5 leading-relaxed text-text-muted">
                Crawford House Clearance covers Falkirk, Stirling, Cumbernauld,
                Linlithgow and Bo&rsquo;ness. It also covers the north and east
                outskirts of Glasgow, from Bearsden round to Airdrie. It does
                not cover central Glasgow.
              </p>
              <ul className="mt-6 space-y-3 text-text-muted">
                {areaLinks.map((area) => (
                  <li key={area.href}>
                    <a href={area.href} className={LINK_CLASS}>
                      House clearance in {area.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-semibold text-white">Quotes and prices</h2>
              <p className="mt-5 leading-relaxed text-text-muted">
                Gary can quote from photos or visit the property free of
                charge. The written quote lists what will be removed, what
                stays and the price. The resale value of any items comes off
                the clearance price.
              </p>
              <p className="mt-5 leading-relaxed text-text-muted">
                Typical prices are shown on the{" "}
                <a href="/#prices" className={LINK_CLASS}>
                  home page
                </a>
                . Every clearance is quoted individually.
              </p>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-24">
          <div className="max-w-6xl mx-auto px-6 grid gap-12 md:grid-cols-2 md:items-start">
            <div>
              <h2 className="text-3xl font-semibold text-white">Reuse and waste</h2>
              <p className="mt-5 leading-relaxed text-text-muted">
                Reuse comes first. Good furniture and household items go to
                local charities and community projects. Materials are recycled
                where possible, and landfill is the last resort.
              </p>
              <p className="mt-5 leading-relaxed text-text-muted">
                Crawford House Clearance is a SEPA-registered waste carrier,
                registration WCR/R/3023449, with £2 million public liability
                insurance. You get a waste transfer note for everything taken
                to licensed sites.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-semibold text-white">Reviews and contact</h2>
              <p className="mt-5 leading-relaxed text-text-muted">
                Read reviews on our{" "}
                <a href={GOOGLE_PROFILE_URL} className={LINK_CLASS} target="_blank" rel="noopener noreferrer">
                  Google Business Profile
                </a>
                .
              </p>
              <p className="mt-5 leading-relaxed text-text-muted">
                Call or WhatsApp Gary Crawford on{" "}
                <a
                  href="tel:07459420152"
                  onClick={() => capturePostHog("phone_clicked", { source: "about_page" })}
                  className={LINK_CLASS}
                >
                  07459 420152
                </a>
                . Send the property postcode and photos by WhatsApp for a
                quote, or use the form below.
              </p>
            </div>
          </div>
        </section>
      </ServicePageLayout>
    </>
  )
}
