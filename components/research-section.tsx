import Link from "next/link"
import { ArrowRight } from "lucide-react"
import type { ResearchContent, SectionContent } from "@/lib/content"
import { slugify } from "@/lib/utils"

type ResearchLinks = ResearchContent["projects"]

function ResearchList({ items }: { items: ResearchLinks }) {
  return (
    <ul className="divide-y divide-border border-y border-border">
      {items.map(({ title, description, href }) => (
        <li key={href}>
          <Link
            href={href}
            className="group flex items-center justify-between gap-4 py-3"
          >
            <span>
              <span className="block font-semibold leading-snug text-foreground group-hover:text-primary-text group-hover:underline underline-offset-4">
                {title}
              </span>
              <span className="mt-1 block text-sm leading-snug text-muted-foreground">
                {description}
              </span>
            </span>
            <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-primary-text" />
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function ResearchProjects({ projects, home = false }: { projects: ResearchLinks; home?: boolean }) {
  return (
    <section id={home ? "research" : "research-projects"} className="min-w-0 scroll-mt-24" aria-labelledby="research-projects-title">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h2 id="research-projects-title" className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
          Research projects
        </h2>
        {home && (
          <Link href="/research" className="text-sm font-semibold text-primary-text hover:underline underline-offset-4">
            All research
          </Link>
        )}
      </div>
      <ResearchList items={projects} />
      {home && (
        <Link
          id="tapeouts"
          href="/research#tapeouts"
          className="mt-4 inline-flex scroll-mt-24 items-center gap-2 text-sm font-semibold text-primary-text hover:underline underline-offset-4"
        >
          Chip tapeouts <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      )}
    </section>
  )
}

export function ResearchSection({ content }: { content: SectionContent<ResearchContent> }) {
  const { data } = content
  const areas = data.areas.map(({ title, description }) => ({
    title,
    description,
    href: `/research/${slugify(title)}`,
  }))

  return (
    <section id="research" className="mx-auto max-w-6xl px-6 pt-10 pb-6 sm:pt-14 lg:px-8" aria-labelledby="research-page-title">
      <div className="mb-8 flex flex-wrap items-baseline justify-between gap-3">
        <h1 id="research-page-title" className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          {data.title}
        </h1>
        <Link href="#tapeouts" className="text-sm font-semibold text-primary-text hover:underline underline-offset-4">
          Chip tapeouts
        </Link>
      </div>
      <div className="grid gap-10 md:grid-cols-2 lg:gap-16">
        <ResearchProjects projects={data.projects} />
        <section aria-labelledby="research-areas-title">
          <h2 id="research-areas-title" className="mb-4 text-xl font-bold tracking-tight text-foreground sm:text-2xl">
            Research areas
          </h2>
          <ResearchList items={areas} />
        </section>
      </div>
    </section>
  )
}
