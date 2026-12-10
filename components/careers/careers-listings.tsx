"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { CAREER_PROJECTS, POSITIONS, type ProjectId } from "@/lib/careers"
import { cn } from "@/lib/utils"
import { PositionCard } from "./position-card"
import { ProjectHeader } from "./project-header"

type Filter = "all" | ProjectId

export function CareersListings() {
  const [filter, setFilter] = useState<Filter>("all")
  const [archivedOpen, setArchivedOpen] = useState(false)

  const activePositions = POSITIONS.filter((p) => p.status === "active")
  const archivedPositions = POSITIONS.filter((p) => p.status === "archived")
  const visibleProjects = CAREER_PROJECTS.filter(
    (project) =>
      (filter === "all" || project.id === filter) && activePositions.some((p) => p.project === project.id),
  )

  const chips: { id: Filter; label: string }[] = [
    { id: "all", label: "All" },
    ...CAREER_PROJECTS.map((p) => ({ id: p.id, label: p.name })),
  ]

  return (
    <div className="flex flex-col gap-12">
      <div
        role="group"
        aria-label="Filter positions by project"
        className="-mx-4 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0"
      >
        {chips.map((chip) => {
          const selected = filter === chip.id
          return (
            <button
              key={chip.id}
              type="button"
              aria-pressed={selected}
              onClick={() => setFilter(chip.id)}
              className={cn(
                "shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                selected
                  ? "border-transparent bg-gradient-to-r from-blue-500 to-purple-600 text-white"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground",
              )}
            >
              {chip.label}
            </button>
          )
        })}
      </div>

      <section aria-labelledby="active-positions" className="flex flex-col gap-6">
        <h2 id="active-positions" className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
          Active Positions
        </h2>
        {visibleProjects.length === 0 ? (
          <p className="py-8 text-center text-lg text-muted-foreground">No active positions at the moment.</p>
        ) : (
          visibleProjects.map((project) => (
            <section key={project.id} aria-labelledby={`project-${project.id}`} className="flex flex-col gap-4">
              <ProjectHeader project={project} />
              {activePositions
                .filter((p) => p.project === project.id)
                .map((position) => (
                  <PositionCard key={position.code ?? position.title} position={position} />
                ))}
            </section>
          ))
        )}
      </section>

      {archivedPositions.length > 0 && (
        <section aria-labelledby="archived-positions" className="flex flex-col gap-4 border-t pt-8">
          <h2 id="archived-positions">
            <button
              type="button"
              aria-expanded={archivedOpen}
              aria-controls="archived-positions-panel"
              onClick={() => setArchivedOpen((v) => !v)}
              className="inline-flex items-center gap-2 rounded-md text-sm font-semibold uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Archived Positions ({archivedPositions.length})
              <ChevronDown
                className={cn("h-4 w-4 transition-transform", archivedOpen && "rotate-180")}
                aria-hidden="true"
              />
            </button>
          </h2>
          <div id="archived-positions-panel" hidden={!archivedOpen}>
            <div className="flex flex-col gap-4">
              {archivedPositions.map((position) => (
                <PositionCard key={position.code ?? position.title} position={position} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
