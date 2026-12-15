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
    text: "Good furniture and household electricals go to local reuse charities and community projects.",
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
      <div className="max-w-6xl mx-auto px-6 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
            Price guide
          </p>
          <h2 className="text-3xl font-semibold text-white">Typical Prices</h2>
          <p className="mt-5 max-w-xl leading-relaxed text-text-main/85">
            Every clearance is quoted individually after a free visit or from
            photos. These ranges show what most jobs cost. Probate and executry
            clearances are priced the same way, by property size and contents.
          </p>

          <table className="mt-8 w-full text-left">
            <caption className="sr-only">
              Typical house clearance prices by property size
            </caption>
            <thead>
              <tr className="border-b border-border-soft text-sm text-stone-300">
                <th scope="col" className="py-3 pr-4 font-semibold">
                  Job
                </th>
                <th scope="col" className="py-3 text-right font-semibold">
                  Typical price
                </th>
              </tr>
            </thead>
            <tbody>
              {prices.map((row) => (
                <tr key={row.job} className="border-b border-border-soft/60">
                  <th scope="row" className="py-4 pr-4 font-normal text-text-main">
                    {row.job}
                  </th>
                  <td className="py-4 text-right font-semibold text-white whitespace-nowrap">
                    {row.price}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <p className="mt-5 text-sm leading-relaxed text-text-main/75">
            The final price depends on how much there is, access (stairs,
            parking, distance to the van) and any items that need special
            disposal. Saleable items can bring the price down.
          </p>

          <a
            href={quoteHref}
            className="mt-7 inline-flex rounded-md border border-border-soft px-5 py-3 text-sm font-semibold text-white transition hover:border-stone-400"
          >
            Get your free quote
          </a>
        </div>

        <div className="card-surface p-7 md:p-8 lg:self-start">
          <h3 className="text-xl font-semibold text-white">
            What Happens to the Contents
          </h3>
          <p className="mt-3 leading-relaxed text-text-main/85">
            We reuse, resell and recycle wherever we can, so as little as
            possible goes to landfill.
          </p>
          <dl className="mt-6 space-y-5">
            {contentsRoutes.map((route) => (
              <div key={route.title}>
                <dt className="font-semibold text-white">{route.title}</dt>
                <dd className="mt-1 leading-relaxed text-text-main/80">
                  {route.text}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
