import JobCard from "../components/JobCard"
import type { JobModalImage } from "../components/JobModal"

export default function Jobs() {
  const jobs: ReadonlyArray<{
    location: string
    jobType: string
    category: string
    context: string
    description: string
    details: string
    previews: readonly [string, string]
    previewAlts: readonly [string, string]
    modalImages: readonly JobModalImage[]
  }> = [
    {
      location: "Stirling",
      jobType: "Probate clearance",
      category: "Probate",
      context:
        "We cleared this house in Stirling with care.\nWe kept back the items that had been agreed.\nThe remaining contents were removed responsibly.",
      description: "",
      details:
        "We cleared the house with care. We kept back the items that had been agreed and removed the remaining contents responsibly. Where suitable, we set aside usable items for reuse or donation.",
      previews: [
        "/images/web/case_probate_room_before.webp",
        "/images/web/case_probate_room_after.webp",
      ],
      previewAlts: [
        "Living room before probate clearance in Stirling",
        "The same living room after clearance in Stirling",
      ],
      modalImages: [
        {
          src: "/images/web/case_probate_room_before_full.webp",
          alt: "Living room before probate clearance in Stirling",
        },
        {
          src: "/images/web/case_probate_room_after_full.webp",
          alt: "Living room after clearance in Stirling",
        },
        {
          src: "/images/web/case_probate_bedroom_before_full.webp",
          alt: "Bedroom before probate clearance in Stirling",
        },
        {
          src: "/images/web/case_probate_bedroom_after_full.webp",
          alt: "Bedroom after clearance in Stirling",
        },
      ],
    },
    {
      location: "Falkirk",
      jobType: "Partial house clearance",
      category: "Domestic",
      context:
        "We cleared the kitchen and bedroom in Falkirk.\nThe property was ready for the next tenant or further work.",
      description: "",
      details:
        "We removed the loose contents of the kitchen and bedroom and took the waste to licensed sites. The owner could then arrange cleaning, re-letting or further work.",
      previews: [
        "/images/web/case_domestic_kitchen_before.webp",
        "/images/web/case_domestic_kitchen_after.webp",
      ],
      previewAlts: [
        "Kitchen before clearance in Falkirk",
        "Kitchen after clearance in Falkirk",
      ],
      modalImages: [
        {
          src: "/images/web/case_domestic_kitchen_before_full.webp",
          alt: "Kitchen before clearance in Falkirk",
        },
        {
          src: "/images/web/case_domestic_kitchen_after_full.webp",
          alt: "Kitchen after clearance in Falkirk",
        },
        {
          src: "/images/web/case_domestic_bedroom_before_full.webp",
          alt: "Bedroom before clearance in Falkirk",
        },
        {
          src: "/images/web/case_domestic_bedroom_after_full.webp",
          alt: "Bedroom after clearance in Falkirk",
        },
      ],
    },
    {
      location: "Larbert",
      jobType: "Garage clearance",
      category: "Domestic",
      context:
        "We cleared a garage and outbuilding in Larbert.\nWe took the waste to licensed sites.\nThe owner could use the space again.",
      description: "",
      details:
        "Household items and waste had built up in the garage and storage space. We removed the bulky items and loose debris, took them to licensed sites and left the space clear and accessible.",
      previews: [
        "/images/web/case_garage_02_before.webp",
        "/images/web/case_garage_02_after.webp",
      ],
      previewAlts: [
        "Garage before clearance in Larbert",
        "Garage after clearance in Larbert",
      ],
      modalImages: [
        {
          src: "/images/web/case_garage_02_before_full.webp",
          alt: "Garage before clearance in Larbert",
        },
        {
          src: "/images/web/case_garage_02_after_full.webp",
          alt: "Garage after clearance in Larbert",
        },
      ],
    },
  ]

  return (
    <section id="jobs" className="section-surface py-24">

      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-3xl font-semibold text-white text-center mb-16">
          Recent clearance jobs
        </h2>

        <div className="flex flex-row items-stretch gap-6 overflow-x-auto snap-x snap-mandatory -mx-6 px-6 md:mx-0 md:px-0 md:grid md:grid-cols-3 md:gap-10 md:overflow-visible md:snap-none">

          {jobs.map((job) => (
            <div
              key={`${job.jobType}-${job.location}`}
              className="flex min-h-0 w-[88%] shrink-0 snap-center flex-col self-stretch md:w-auto md:min-w-0"
            >
              <JobCard
                location={job.location}
                jobType={job.jobType}
                category={job.category}
                context={job.context}
                description={job.description}
                details={job.details}
                previews={job.previews}
                previewAlts={job.previewAlts}
                modalImages={job.modalImages}
              />
            </div>
          ))}

        </div>

      </div>

    </section>
  )
}
