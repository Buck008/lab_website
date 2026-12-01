import Link from "next/link"
import { ArrowRight } from "lucide-react"
import type { NewsContent, SectionContent } from "@/lib/content"

type NewsItems = NewsContent["items"]

export function sortNewsByDate(items: NewsItems) {
  return [...items].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function NewsList({ items, showCategory = false }: { items: NewsItems; showCategory?: boolean }) {
  return (
    <ul className="divide-y divide-border border-y border-border">
      {items.map((item) => (
        <li key={item.slug}>
          <Link
            href={`/news/${item.slug}`}
            className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 py-3 sm:grid-cols-[6.4rem_minmax(0,1fr)_auto]"
          >
            <time
              dateTime={new Date(`${item.date} UTC`).toISOString().slice(0, 10)}
              className="col-start-1 row-start-1 text-xs text-muted-foreground tabular-nums"
            >
              {item.date}
            </time>
            <span className="col-start-1 row-start-2 sm:col-start-2 sm:row-start-1">
              <span className="text-sm font-semibold leading-snug text-foreground group-hover:text-primary-text group-hover:underline underline-offset-4">
                {item.title}
              </span>
              {showCategory && (
                <span className="ml-2 inline-block text-xs text-muted-foreground">
                  {item.category}
                </span>
              )}
            </span>
            <ArrowRight aria-hidden="true" className="col-start-2 row-span-2 row-start-1 size-4 text-primary-text sm:col-start-3 sm:row-span-1" />
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function NewsSection({ content }: { content: SectionContent<NewsContent> }) {
  const { data } = content

  return (
    <section id="news" className="mx-auto max-w-6xl px-6 pt-10 pb-16 sm:pt-14 lg:px-8" aria-labelledby="news-page-title">
      <h1 id="news-page-title" className="mb-8 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
        {data.title}
      </h1>
      <NewsList items={sortNewsByDate(data.items)} showCategory />
    </section>
  )
}
