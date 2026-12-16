type LocalArea = { readonly title: string; readonly text: string }

type LocalAreaNotesProps = {
  heading: string
  introduction: string
  areas: readonly LocalArea[]
  /** Practical access notes shown under the area cards. */
  note: string
  surface?: boolean
}

/** Practical, town-specific notes for a location page: councils, routes and access. */
export default function LocalAreaNotes({
  heading,
  introduction,
  areas,
  note,
  surface = false,
}: LocalAreaNotesProps) {
  return (
    <section className={`${surface ? "section-surface section-divider " : ""}py-20 md:py-24`}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-300">
            Local notes
          </p>
          <h2 className="text-3xl font-semibold text-white">{heading}</h2>
          <p className="mt-5 leading-relaxed text-text-muted">{introduction}</p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {areas.map((area) => (
            <article key={area.title} className="card-surface p-7">
              <h3 className="text-xl font-semibold text-white">{area.title}</h3>
              <p className="mt-4 leading-relaxed text-text-muted">{area.text}</p>
            </article>
          ))}
        </div>

        <p className="mt-10 max-w-3xl leading-relaxed text-text-muted">{note}</p>
      </div>
    </section>
  )
}
