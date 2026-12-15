const professionalPoints = [
  "One named contact from quote to handover",
  "Written quote before any work starts",
  "Access, keys and handover arranged to your instructions",
  "Waste transfer notes for everything taken to licensed sites",
  "Clearances for probate estates, rented homes and managed properties",
] as const

export default function WorkingWithProfessionals() {
  return (
    <section
      id="working-with-professionals"
      className="section-divider border-b border-border-soft py-20 md:py-24"
    >
      <div className="max-w-6xl mx-auto px-6 grid gap-10 md:grid-cols-2 md:items-center md:gap-14">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
            For solicitors and agents
          </p>
          <h2 className="text-3xl font-semibold text-white">
            Working with professionals
          </h2>
          <p className="mt-5 leading-relaxed text-text-main/85">
            Gary works directly with solicitors, executors, estate agents and
            landlords. He plans the clearance around confirmation, a sale or a
            handover date and keeps you updated until he returns the keys.
          </p>
          <a
            href="/professionals"
            className="mt-7 inline-flex rounded-lg border border-border-soft px-5 py-3 text-sm font-semibold text-white transition hover:border-stone-400"
          >
            Information for professionals
          </a>
        </div>

        <ul className="card-surface space-y-4 p-7 md:p-8">
          {professionalPoints.map((point) => (
            <li key={point} className="flex gap-3 leading-relaxed text-text-main/90">
              <span aria-hidden="true" className="text-cta">✓</span>
              {point}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
