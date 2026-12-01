import Link from "next/link"
import { Markdown } from "@/components/markdown"
import type { HeroContent, SectionContent } from "@/lib/content"

export function HeroSection({ content }: { content: SectionContent<HeroContent> }) {
  const { data, html } = content

  return (
    <section className="mx-auto max-w-6xl px-6 pt-7 pb-7 sm:pt-12 sm:pb-9 lg:px-8">
      <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
        <span className="text-primary-text">{data.titleHighlight}</span> {data.titleLineOne}
      </h1>
      {data.titleLineTwo && (
        <p className="mt-3 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
          {data.titleLineTwo}
        </p>
      )}
      <Markdown
        html={html}
        className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
      />
      <nav aria-label="Lab shortcuts" className="mt-4 flex flex-wrap gap-x-3 gap-y-2 text-sm font-semibold text-primary-text sm:gap-x-5">
        <Link href="#research" className="hover:underline underline-offset-4 md:hidden">
          Projects
        </Link>
        <Link href="#in-the-news" className="hover:underline underline-offset-4 md:hidden">
          News
        </Link>
        <Link href="/publications" className="hover:underline underline-offset-4">
          Publications
        </Link>
        <a href="https://github.com/ReaLLMASIC" className="hover:underline underline-offset-4">
          Open-source tools
        </a>
      </nav>
    </section>
  )
}
