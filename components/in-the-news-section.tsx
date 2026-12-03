import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { NewsList, sortNewsByDate } from "@/components/news-section"
import type { NewsContent, SectionContent } from "@/lib/content"

export function InTheNewsSection({ content }: { content: SectionContent<NewsContent> }) {
  const recentItems = sortNewsByDate(content.data.items).slice(0, 8)

  return (
    <section id="in-the-news" className="min-w-0 scroll-mt-24" aria-labelledby="latest-news-title">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
        <h2 id="latest-news-title" className="font-serif text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Latest from the Lab
        </h2>
        <Link href="/news" className="group inline-flex items-center gap-1.5 text-sm font-semibold text-primary-text">
          All news
          <ArrowRight aria-hidden="true" className="size-4 transition group-hover:translate-x-0.5" />
        </Link>
      </div>
      <NewsList items={recentItems} />
    </section>
  )
}
