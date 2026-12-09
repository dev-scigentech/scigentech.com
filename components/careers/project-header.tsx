import { ArrowUpRight } from "lucide-react"
import type { CareerProject } from "@/lib/careers"

export function ProjectHeader({ project }: { project: CareerProject }) {
  return (
    <header className="flex flex-col gap-4 rounded-2xl border bg-gradient-to-br from-blue-500/10 to-purple-600/10 p-6">
      <div className="flex flex-col gap-2">
        <h2 id={`project-${project.id}`} className="text-2xl font-bold md:text-3xl">
          {project.name}
        </h2>
        <p className="text-pretty leading-relaxed text-muted-foreground">{project.description}</p>
      </div>

      {/* ESPA logos must sit on white, never transparent over a dark background */}
      <div className="max-w-full self-start overflow-hidden rounded-lg bg-white px-[18px] py-2.5">
        {/* eslint-disable-next-line @next/next/no-img-element -- intrinsic aspect ratio preserved via h-* w-auto */}
        <img
          src={project.logo.src}
          alt={project.logo.alt}
          className="block h-9 w-auto max-w-full object-contain md:h-12"
        />
      </div>

      <p className="text-sm leading-relaxed text-foreground/90">{project.fundingSentence}</p>

      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 self-start text-sm font-medium text-blue-400 underline-offset-4 hover:text-blue-300 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        Learn more about the project
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    </header>
  )
}
