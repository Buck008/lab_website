"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { ArrowUpRight, FileText, Presentation, Search } from "lucide-react"
import { responsiveImage } from "@/lib/responsive-images"
import type { PublicationsContent } from "@/lib/content"
import { cn } from "@/lib/utils"

type Publication = PublicationsContent["items"][number]

/** "IEEE … Conference (CICC)" → "CICC"; falls back to the first word. */
export function venueAcronym(venue: string) {
  const inParens = venue.match(/\(([A-Za-z][A-Za-z0-9&/\- ]{1,11})\)/)
  return inParens ? inParens[1] : venue.split(/[ ,]/)[0]
}

function isAccepted(venue: string) {
  return /,\s*accepted\s*$/i.test(venue)
}

function cleanVenue(venue: string) {
  return venue.replace(/,\s*accepted\s*$/i, "")
}

function linkIcon(label: string) {
  if (/slide/i.test(label)) return Presentation
  if (/paper|pdf|arxiv/i.test(label)) return FileText
  return ArrowUpRight
}

function PublicationLinks({ pub }: { pub: Publication }) {
  const links = (pub.links ?? []).filter((link) => link.href && link.href !== "#")
  if (!links.length && pub.url) links.push({ label: "Paper", href: pub.url })
  if (!links.length) return null
  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {links.map((link) => {
        const Icon = linkIcon(link.label)
        return (
          <Link
            key={link.label}
            href={link.href}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold text-foreground transition hover:border-primary hover:text-primary-text"
          >
            <Icon aria-hidden="true" className="size-3.5 text-primary-text" />
            {link.label}
          </Link>
        )
      })}
    </div>
  )
}

function PublicationCard({ pub }: { pub: Publication }) {
  const journal = pub.type === "Journal"
  const accepted = isAccepted(pub.venue)
  const titleHref = pub.url ?? pub.links?.find((link) => link.href && link.href !== "#")?.href

  return (
    <article className="group grid gap-4 rounded-2xl border border-border bg-card p-4 transition duration-300 hover:border-primary/40 hover:shadow-lg hover:shadow-black/5 sm:grid-cols-[5.75rem_minmax(0,1fr)] sm:p-5 lg:grid-cols-[5.75rem_minmax(0,1fr)_13rem]">
      <div
        className={cn(
          "flex h-fit items-center gap-2 self-start rounded-xl px-3 py-2 sm:flex-col sm:gap-0.5 sm:py-3 sm:text-center",
          journal ? "bg-accent text-accent-foreground" : "bg-primary/15 text-primary-text",
        )}
      >
        <span className="text-sm font-bold tracking-wide">{venueAcronym(pub.venue)}</span>
        <span className="text-xs font-medium tabular-nums opacity-80">{pub.year}</span>
      </div>

      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-wider">
          <span className={journal ? "text-accent dark:text-accent-foreground" : "text-primary-text"}>{pub.type}</span>
          {accepted ? (
            <span className="rounded-full bg-emerald-600/10 px-2 py-0.5 text-emerald-700 dark:text-emerald-400">Accepted</span>
          ) : null}
        </div>
        <h3 className="mt-1.5 text-lg font-semibold leading-snug text-foreground text-pretty">
          {titleHref ? (
            <Link href={titleHref} className="hover:text-primary-text hover:underline hover:underline-offset-4">
              {pub.title}
            </Link>
          ) : (
            pub.title
          )}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
          {pub.authors}
        </p>
        <p className="mt-1 text-sm italic text-muted-foreground">{cleanVenue(pub.venue)}</p>
        {pub.summary ? (
          <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-foreground/75">{pub.summary}</p>
        ) : null}
        <PublicationLinks pub={pub} />
      </div>

      {pub.thumbnail ? (
        <div className="hidden lg:block">
          <img
            {...responsiveImage(pub.thumbnail, "208px", 480)}
            alt=""
            className="aspect-[16/10] w-full rounded-lg border border-border bg-white object-contain p-1.5"
          />
        </div>
      ) : null}
    </article>
  )
}

export function PublicationsList({ items }: { items: Publication[] }) {
  const [type, setType] = useState<string>("All")
  const [query, setQuery] = useState("")

  const types = useMemo(() => {
    const counts = new Map<string, number>()
    for (const item of items) counts.set(item.type, (counts.get(item.type) ?? 0) + 1)
    return [["All", items.length] as const, ...[...counts.entries()].sort((a, b) => b[1] - a[1])]
  }, [items])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return items.filter((item) =>
      (type === "All" || item.type === type) &&
      (!q || `${item.title} ${item.authors} ${item.venue} ${item.year}`.toLowerCase().includes(q)),
    )
  }, [items, type, query])

  const grouped = filtered.reduce<Record<string, Publication[]>>((acc, item) => {
    ;(acc[item.year] ??= []).push(item)
    return acc
  }, {})
  const years = Object.keys(grouped).sort((a, b) => Number(b) - Number(a))

  return (
    <>
      <div className="sticky top-16 z-30 -mx-6 border-b border-border bg-background/90 px-6 py-3 backdrop-blur-md lg:-mx-8 lg:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <div role="group" aria-label="Filter by type" className="flex flex-wrap gap-1.5">
            {types.map(([label]) => (
              <button
                key={label}
                type="button"
                onClick={() => setType(label)}
                aria-pressed={type === label}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-sm font-medium transition",
                  type === label
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-background text-foreground hover:border-primary hover:text-primary-text",
                )}
              >
                {label}
              </button>
            ))}
          </div>
          <label className="relative ml-auto w-full sm:w-72">
            <span className="sr-only">Search publications</span>
            <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search title, author, venue…"
              className="h-9 w-full rounded-full border border-border bg-background pl-9 pr-3 text-sm placeholder:text-muted-foreground focus:border-primary"
            />
          </label>
        </div>
      </div>

      <p aria-live="polite" className="sr-only">{filtered.length} publications shown</p>

      <div className="mt-10 space-y-14">
        {years.map((year) => (
          <section key={year} id={`year-${year}`} aria-labelledby={`pub-year-${year}`} className="scroll-mt-32 lg:grid lg:grid-cols-[8rem_minmax(0,1fr)] lg:gap-10">
            <div className="mb-4 lg:sticky lg:top-36 lg:mb-0 lg:self-start">
              <h2 id={`pub-year-${year}`} className="font-serif text-3xl font-semibold text-foreground">{year}</h2>
            </div>
            <div className="space-y-4">
              {grouped[year].map((pub) => (
                <PublicationCard key={`${pub.title}-${pub.venue}`} pub={pub} />
              ))}
            </div>
          </section>
        ))}
        {years.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-border p-10 text-center text-muted-foreground">
            No publications match your search.
          </p>
        ) : null}
      </div>
    </>
  )
}
