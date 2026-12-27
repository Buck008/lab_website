import Link from "next/link"
import { Activity, ArrowRight, CircuitBoard, Cpu, Dna, Shield, Sparkles } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { responsiveImage } from "@/lib/responsive-images"
import type { ResearchContent, SectionContent } from "@/lib/content"
import { slugify } from "@/lib/utils"

const iconMap = { Activity, CircuitBoard, Cpu, Dna, Shield, Sparkles }

type Projects = ResearchContent["projects"]
type Areas = ResearchContent["areas"]

function SectionHeading({ id, title, action }: { id: string; title: string; action?: { href: string; label: string } }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
      <h2 id={id} className="font-serif text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        {title}
      </h2>
      {action ? (
        <Link href={action.href} className="group inline-flex items-center gap-1.5 text-sm font-semibold text-primary-text">
          {action.label}
          <ArrowRight aria-hidden="true" className="size-4 transition group-hover:translate-x-0.5" />
        </Link>
      ) : null}
    </div>
  )
}

/** Image cards for flagship projects. */
export function ProjectCards({ projects }: { projects: Projects }) {
  return (
    <ul className="flex flex-wrap justify-center gap-5">
      {projects.map(({ title, description, href, image }) => (
        <li key={href} className="w-full sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-3.75rem)/4)]">
          <Link
            href={href}
            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl hover:shadow-black/5"
          >
            <span className="relative block aspect-[16/10] overflow-hidden border-b border-border bg-white">
              {image ? (
                <img
                  {...responsiveImage(image, "(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 45vw, 300px", 480)}
                  alt=""
                  className="h-full w-full object-contain p-3 transition duration-500 group-hover:scale-[1.04]"
                />
              ) : (
                <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/25 via-surface to-secondary font-serif text-4xl font-semibold tracking-tight text-primary-text transition duration-500 group-hover:scale-[1.04]">
                  {title}
                </span>
              )}
            </span>
            <span className="flex flex-1 flex-col p-5">
              <span className="font-serif text-xl font-semibold text-foreground">{title}</span>
              <span className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{description}</span>
              <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-primary-text">
                Learn more
                <ArrowRight aria-hidden="true" className="size-4 transition group-hover:translate-x-0.5" />
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

/** Icon tiles for the six research areas; `detailed` adds tags. */
export function ResearchAreaGrid({ areas, detailed = false }: { areas: Areas; detailed?: boolean }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {areas.map((area) => {
        const Icon = iconMap[area.icon as keyof typeof iconMap] ?? Cpu
        return (
          <li key={area.title}>
            <Link
              href={`/research/${slugify(area.title)}`}
              className="group flex h-full gap-4 rounded-2xl border border-border bg-card p-5 transition duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-black/5"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary-text transition group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <span className="min-w-0">
                {area.catchPhrase ? (
                  <span className="block text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-primary-text">
                    {area.catchPhrase}
                  </span>
                ) : null}
                <span className="mt-0.5 block font-semibold leading-snug text-foreground group-hover:text-primary-text">
                  {area.title}
                </span>
                <span className={`mt-1.5 block text-sm leading-relaxed text-muted-foreground ${detailed ? "" : "line-clamp-2"}`}>
                  {area.description}
                </span>
                {detailed && area.tags.length ? (
                  <span className="mt-3 flex flex-wrap gap-1.5">
                    {area.tags.map((tag) => (
                      <span key={tag} className="rounded-full border border-border bg-secondary px-2 py-0.5 text-xs text-secondary-foreground">
                        {tag}
                      </span>
                    ))}
                  </span>
                ) : null}
              </span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

/** Homepage: flagship projects. */
export function ResearchProjects({ projects }: { projects: Projects }) {
  // The homepage shows the projects marked `featured` in research.yaml (or the first four).
  const featured = projects.filter((project) => project.featured)
  const shown = (featured.length ? featured : projects).slice(0, 4)
  return (
    <section id="research" className="scroll-mt-24" aria-labelledby="research-projects-title">
      <SectionHeading
        id="research-projects-title"
        title="Research projects"
        action={{ href: "/research#research-projects", label: "View all projects here" }}
      />
      <ProjectCards projects={shown} />
    </section>
  )
}

/** Homepage: the six research areas in one compact row; /research has the details. */
export function ResearchAreas({ areas }: { areas: Areas }) {
  return (
    <section id="research-areas" className="scroll-mt-24" aria-labelledby="research-areas-home-title">
      <SectionHeading id="research-areas-home-title" title="Research areas" />
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {areas.map((area) => {
          const Icon = iconMap[area.icon as keyof typeof iconMap] ?? Cpu
          return (
            <li key={area.title}>
              <Link
                href={`/research/${slugify(area.title)}`}
                className="group flex h-full flex-col gap-4 rounded-2xl border border-border bg-card p-5 transition duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-black/5"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary-text transition group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <span className="text-[0.95rem] font-semibold leading-snug text-foreground group-hover:text-primary-text">
                  {area.title}
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

/** /research page. */
export function ResearchSection({ content }: { content: SectionContent<ResearchContent> }) {
  const { data, html } = content

  return (
    <>
      <PageHeader
        eyebrow={data.eyebrow}
        title={data.title}
        description={html ? <div dangerouslySetInnerHTML={{ __html: html }} /> : undefined}
      >
        <nav aria-label="On this page" className="mt-7 flex flex-wrap gap-2 text-sm">
          {[
            { href: "#research-projects", label: "Projects" },
            { href: "#research-areas", label: "Research areas" },
            { href: "#tapeouts", label: "Chip tapeouts" },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full border border-border bg-background px-3.5 py-1.5 font-medium text-foreground transition hover:border-primary hover:text-primary-text"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </PageHeader>
      <div className="mx-auto max-w-7xl space-y-20 px-6 py-16 lg:px-8">
        <section id="research-projects" className="scroll-mt-24" aria-labelledby="research-projects-title">
          <SectionHeading id="research-projects-title" title="Projects" />
          <ProjectCards projects={data.projects} />
        </section>
        <section id="research-areas" className="scroll-mt-24" aria-labelledby="research-areas-title">
          <SectionHeading id="research-areas-title" title="Research areas" />
          <ResearchAreaGrid areas={data.areas} detailed />
        </section>
      </div>
    </>
  )
}
