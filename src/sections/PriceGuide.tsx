const prices = [
  { job: "Single room, loft or garage", price: "from £150" },
  { job: "1-bedroom flat", price: "£300 to £600" },
  { job: "2-bedroom property", price: "£450 to £900" },
  { job: "3-bedroom house", price: "£700 to £1,400" },
  { job: "4 bedrooms or more", price: "from £1,200" },
] as const

const contentsRoutes = [
  {
    title: "Reuse",
    text: "Good furniture and household items are donated to local charities and community projects.",
  },
  {
    title: "Resell",
    text: "Items with resale value are sold, and that value comes off your price.",
  },
  {
    title: "Recycle",
    text: "Wood, metal, cardboard and other materials are separated for recycling.",
  },
  {
    title: "Dispose",
    text: "Only what is left goes to licensed waste sites, with a waste transfer note.",
  },
] as const

type PriceGuideProps = {
  surface?: boolean
  quoteHref?: string
}

export default function PriceGuide({
  surface = true,
  quoteHref = "#contact",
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
            Clear Prices, Reuse First
          </h2>
          <p className="mt-5 leading-relaxed text-text-main/85">
            Every clearance is quoted individually after a free visit or from
            photos. Probate and executry clearances are priced the same way, by
            property size and contents.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="card-surface flex flex-col p-7 md:p-8">
            <h3 className="text-xl font-semibold text-white">Typical Prices</h3>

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
              The final price depends on how much there is, access (stairs,
              parking, distance to the van) and any items that need special
              disposal. Saleable items bring the price down.
            </p>

            <div className="mt-auto pt-7">
              <a
                href={quoteHref}
                className="inline-flex rounded-lg bg-cta px-5 py-3 text-sm font-semibold text-brand-deep transition hover:bg-cta-hover"
              >
                Get your free quote
              </a>
            </div>
          </div>

          <div className="card-surface p-7 md:p-8">
            <h3 className="text-xl font-semibold text-white">
              What Happens to the Contents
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
