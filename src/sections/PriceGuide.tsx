import { PRICES_PATH, typicalPrices as prices } from "../data/prices"

const contentsRoutes = [
  {
    title: "Reuse",
    text: "We give good furniture and household items to local charities and community projects.",
  },
  {
    title: "Resell",
    text: "If we can sell something, we take its resale value off your quote.",
  },
  {
    title: "Recycle",
    text: "We sort wood, metal, cardboard and other materials for recycling.",
  },
  {
    title: "Dispose",
    text: "We take only what's left to licensed waste sites and give you a waste transfer note.",
  },
] as const

type PriceGuideProps = {
  surface?: boolean
  quoteHref?: string
  /** Link to the dedicated prices page; off on that page itself. */
  showPricesLink?: boolean
}

export default function PriceGuide({
  surface = true,
  quoteHref = "#contact",
  showPricesLink = true,
}: PriceGuideProps) {
  return (
    <section
      id="prices"
      className={`${surface ? "section-surface section-divider " : ""}py-20 md:py-24`}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
            Prices
          </p>
          <h2 className="text-3xl font-semibold text-white">
            How we price a house clearance
          </h2>
          <p className="mt-5 leading-relaxed text-text-main/85">
            We quote for each job after a free visit or from photos. We price
            probate and executry clearances the same way, based on the size of
            the home and what&rsquo;s in it.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="card-surface flex flex-col p-7 md:p-8">
            <h3 className="text-xl font-semibold text-white">Typical prices</h3>

            <table className="mt-5 w-full text-left">
              <caption className="sr-only">
                Typical house clearance prices by property size
              </caption>
              <thead>
                <tr className="border-b border-border-soft text-sm text-text-main/80">
                  <th scope="col" className="pb-3 pr-4 font-semibold">
                    Job
                  </th>
                  <th scope="col" className="pb-3 text-right font-semibold">
                    Typical price
                  </th>
                </tr>
              </thead>
              <tbody>
                {prices.map((row) => (
                  <tr key={row.job} className="border-b border-border-soft last:border-b-0">
                    <th scope="row" className="py-3.5 pr-4 font-normal text-text-main">
                      {row.job}
                    </th>
                    <td className="py-3.5 text-right font-semibold text-white whitespace-nowrap">
                      {row.price}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <p className="mt-5 text-sm leading-relaxed text-text-main/80">
              The price depends on how much there is to clear, any special
              disposal needs and access. Stairs, parking and the distance to the
              van can all affect the cost.
            </p>

            <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-4 pt-7">
              <a
                href={quoteHref}
                className="inline-flex rounded-lg bg-cta px-5 py-3 text-sm font-semibold text-brand-deep transition hover:bg-cta-hover"
              >
                Get your free quote
              </a>
              {showPricesLink && (
                <a
                  href={PRICES_PATH}
                  className="text-sm font-semibold text-white underline underline-offset-4 hover:text-cta"
                >
                  Full price guide
                </a>
              )}
            </div>
          </div>

          <div className="card-surface p-7 md:p-8">
            <h3 className="text-xl font-semibold text-white">
              What happens to the contents?
            </h3>
            <p className="mt-3 leading-relaxed text-text-main/85">
              We reuse, resell and recycle wherever we can, so as little as
              possible goes to landfill.
            </p>
            <ol className="mt-6 grid gap-4 sm:grid-cols-2">
              {contentsRoutes.map((route, index) => (
                <li
                  key={route.title}
                  className="rounded-lg border border-border-soft bg-white/[0.03] p-5"
                >
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cta text-sm font-semibold text-brand-deep"
                    >
                      {index + 1}
                    </span>
                    <h4 className="font-semibold text-white">{route.title}</h4>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-text-main/85">
                    {route.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
