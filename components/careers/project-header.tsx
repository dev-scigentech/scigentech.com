import { ArrowUpRight } from "lucide-react"
import type { CareerProject } from "@/lib/careers"

export function ProjectHeader({ project }: { project: CareerProject }) {
  return (
    <header className="flex flex-col gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
      <h2 id={`project-${project.id}`} className="text-lg font-semibold">
        {project.name}
      </h2>

      <div className="flex flex-wrap items-center gap-3">
        {/* ESPA logos must sit on white, never transparent over a dark background */}
        <div className="max-w-full overflow-hidden rounded-md bg-white px-2.5 py-1.5">
          {/* eslint-disable-next-line @next/next/no-img-element -- intrinsic aspect ratio preserved via h-* w-auto */}
          <img
            src={project.logo.src}
            alt={project.logo.alt}
            className="block h-[26px] w-auto max-w-full object-contain md:h-[30px]"
          />
        </div>
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-sm font-medium text-blue-400 underline-offset-4 hover:text-blue-300 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Learn more
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          <span className="sr-only">about {project.name} funding (opens in a new tab)</span>
        </a>
      </div>
    </header>
  )
}
