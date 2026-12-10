"use client"

import { useId, useState } from "react"
import Link from "next/link"
import { Briefcase, ChevronDown, Clock, Mail, MapPin } from "lucide-react"
import { buildApplyHref, getProject, type Position } from "@/lib/careers"
import { cn } from "@/lib/utils"

function DetailList({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null
  return (
    <div>
      <h4 className="mb-2 font-semibold">{title}</h4>
      <ul className="flex list-disc flex-col gap-1 pl-5 leading-relaxed text-muted-foreground">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}

export function PositionCard({ position }: { position: Position }) {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const project = getProject(position.project)
  const isActive = position.status === "active"

  return (
    <article className="rounded-xl border bg-card p-5 md:p-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="flex flex-col gap-2">
          {position.code && (
            <span className="font-mono text-xs font-medium tracking-wide text-blue-300">{position.code}</span>
          )}
          <h3 className="text-balance text-lg font-semibold">{position.title}</h3>
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-blue-900/40 px-2.5 py-1 text-xs font-medium text-blue-200">
              <Briefcase className="h-3 w-3" aria-hidden="true" />
              {project.name}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">
              <MapPin className="h-3 w-3" aria-hidden="true" />
              {position.location}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">
              <Clock className="h-3 w-3" aria-hidden="true" />
              {position.type}
            </span>
          </div>
        </div>

        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-md border px-3 py-2 text-sm font-medium transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {open ? "Hide details" : "View details"}
          <span className="sr-only">for {position.title}</span>
          <ChevronDown className={cn("h-4 w-4 transition-transform", open && "rotate-180")} aria-hidden="true" />
        </button>
      </div>

      <div id={panelId} hidden={!open} className="mt-6 border-t pt-6">
        <div className="flex flex-col gap-6">
          <div>
            <h4 className="mb-2 font-semibold">About the role</h4>
            <p className="leading-relaxed text-muted-foreground">{position.about}</p>
          </div>
          <DetailList title="Responsibilities" items={position.responsibilities} />
          <DetailList title="Requirements" items={position.requirements} />
          <DetailList title="Nice to have" items={position.niceToHave} />

          {isActive && <p className="text-sm leading-relaxed text-muted-foreground">{project.fundingSentence}</p>}

          {isActive && position.code && (
            <div className="flex flex-col gap-2">
              <a
                href={buildApplyHref(position)}
                className="inline-flex items-center gap-2 self-start rounded-full bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-3 font-semibold text-white transition-colors hover:from-blue-600 hover:to-purple-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Apply
                <span className="sr-only">for {position.title}</span>
              </a>
              <p className="text-sm text-muted-foreground">
                {"By applying you agree to the processing of your data for recruitment purposes. See our "}
                <Link href="/terms" className="text-blue-300 underline underline-offset-4 hover:text-blue-200">
                  {"Terms & Privacy"}
                </Link>
                .
              </p>
            </div>
          )}
        </div>
      </div>
    </article>
  )
}
