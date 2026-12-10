import type { Metadata } from "next"
import { CareersListings } from "@/components/careers/careers-listings"
import { HIRING_INTRO } from "@/lib/careers"

export const metadata: Metadata = {
  title: "Careers | SciGen",
  description: HIRING_INTRO,
}

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header Spacer */}
      <div className="h-20" />

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-4xl flex-col gap-4 text-center">
          <h1 className="text-4xl font-bold md:text-5xl">Join Our Team</h1>
          <p className="text-xl text-muted-foreground">
            Be part of a team that is transforming scientific research through innovative technology solutions.
          </p>
          <p className="mx-auto max-w-3xl text-pretty leading-relaxed text-muted-foreground">{HIRING_INTRO}</p>
        </div>
      </section>

      <section className="px-4 pb-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <CareersListings />
        </div>
      </section>
    </div>
  )
}
