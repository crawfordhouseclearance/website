import { PRICES_PATH, typicalPrices } from "../data/prices"

const LINK_CLASS = "text-stone-200 underline underline-offset-4 hover:text-white"

export type CouncilUplift = {
  /** Council name as residents know it, e.g. "Falkirk Council". */
  name: string
  /** Official bulky-uplift page, checked when added. */
  href: string
}

type TownPricesProps = {
  town: string
  councils: readonly CouncilUplift[]
  surface?: boolean
}

function councilList(councils: readonly CouncilUplift[]) {
  return councils.map((council, index) => (
    <span key={council.href}>
      {index > 0 && (index === councils.length - 1 ? " or " : ", ")}
      <a href={council.href} className={LINK_CLASS} target="_blank" rel="noopener noreferrer">
        {council.name}
      </a>
    </span>
  ))
}

/** Compact price guide for town pages, using the same approved figures as the main guide. */
export default function TownPrices({ town, councils, surface = false }: TownPricesProps) {
  return (
    <section
      id="prices"
      className={`${surface ? "section-surface section-divider " : ""}py-20 md:py-24`}
    >
      <div className="max-w-6xl mx-auto px-6 grid gap-12 md:grid-cols-2 md:items-start">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
            Prices
          </p>
          <h2 className="text-3xl font-semibold text-white">
            House clearance prices in {town}
          </h2>
          <p className="mt-5 leading-relaxed text-text-muted">
            We use the same typical prices across all our areas. The written
            quote depends on how much there is to clear, access, stairs and
            parking, and any items that need special disposal. The quote is
            free and you get it before we start.
          </p>
          <p className="mt-5 leading-relaxed text-text-muted">
            Only one or two large items to get rid of? A bulky uplift from{" "}
            {councilList(councils)} may cost less than a clearance. Each
            council sets its own items, charges and booking, so check its page.
            Our{" "}
            <a href={PRICES_PATH} className={LINK_CLASS}>
              house clearance price guide
            </a>{" "}
            compares clearance, skip hire and council uplifts.
          </p>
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
            Every job is quoted individually.
          </p>
          <a
            href="#quote"
            className="mt-6 inline-flex rounded-lg bg-cta px-5 py-3 text-sm font-semibold text-brand-deep transition hover:bg-cta-hover"
          >
            Get a free written quote
          </a>
        </aside>
      </div>
    </section>
  )
}
