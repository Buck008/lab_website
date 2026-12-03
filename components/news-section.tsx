import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import type { NewsContent, SectionContent } from "@/lib/content"
import { cn } from "@/lib/utils"

type NewsItems = NewsContent["items"]

export function sortNewsByDate(items: NewsItems) {
  return [...items].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

function isoDate(date: string) {
  return new Date(`${date} UTC`).toISOString().slice(0, 10)
}

/** Category chip colours: papers and awards gold, talks and events brown, everything else neutral. */
function categoryClass(category: string) {
  const key = category.toLowerCase()
  if (/publication|paper|award/.test(key)) return "bg-primary/15 text-primary-text"
  if (/talk|lecture|seminar|tutorial|panel|workshop|conference/.test(key)) return "bg-accent/10 text-accent dark:bg-accent/30 dark:text-accent-foreground"
  return "bg-secondary text-secondary-foreground"
}

export function CategoryChip({ category }: { category: string }) {
  return (
    <span className={cn("inline-flex w-fit shrink-0 items-center rounded-full px-2 py-0.5 text-[0.7rem] font-semibold uppercase tracking-wider", categoryClass(category))}>
      {category}
    </span>
  )
}

export function NewsList({ items, showSummary = false }: { items: NewsItems; showSummary?: boolean }) {
  return (
    <ul className="divide-y divide-border border-y border-border">
      {items.map((item) => (
        <li key={item.slug}>
          <Link
            href={`/news/${item.slug}`}
            className="group -mx-3 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-4 gap-y-1.5 rounded-xl px-3 py-4 transition-colors hover:bg-surface sm:grid-cols-[7rem_minmax(0,1fr)_auto]"
          >
            <time
              dateTime={isoDate(item.date)}
              className="col-start-1 row-start-1 pt-0.5 text-sm text-muted-foreground tabular-nums"
            >
              {item.date}
            </time>
            <span className="col-start-1 row-start-2 min-w-0 sm:col-start-2 sm:row-start-1">
              <CategoryChip category={item.category} />
              <span className="mt-1.5 block font-semibold leading-snug text-foreground group-hover:text-primary-text">
                {item.title}
              </span>
              {showSummary ? (
                <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                  {item.summary}
                </span>
              ) : null}
            </span>
            <ArrowRight aria-hidden="true" className="col-start-2 row-span-2 row-start-1 mt-1 size-4 text-primary-text opacity-60 transition group-hover:translate-x-0.5 group-hover:opacity-100 sm:col-start-3 sm:row-span-1" />
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function NewsSection({ content }: { content: SectionContent<NewsContent> }) {
  const { data, html } = content
  const sorted = sortNewsByDate(data.items)
  const byYear = sorted.reduce<Record<string, NewsItems>>((acc, item) => {
    const year = String(new Date(`${item.date} UTC`).getUTCFullYear())
    ;(acc[year] ??= []).push(item)
    return acc
  }, {})
  const years = Object.keys(byYear).sort((a, b) => Number(b) - Number(a))

  return (
    <>
      <PageHeader
        eyebrow="ReaLLMASIC Lab"
        title={data.title}
        description={html ? <div dangerouslySetInnerHTML={{ __html: html }} /> : undefined}
      />
      <section id="news" className="mx-auto max-w-7xl px-6 py-14 lg:px-8" aria-label="All news">
        <div className="space-y-14">
          {years.map((year) => (
            <div key={year} id={`news-${year}`} className="scroll-mt-24 lg:grid lg:grid-cols-[8rem_minmax(0,1fr)] lg:gap-10">
              <h2 className="mb-4 font-serif text-3xl font-semibold text-foreground lg:sticky lg:top-24 lg:mb-0 lg:self-start">
                {year}
              </h2>
              <NewsList items={byYear[year]} showSummary />
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
