import type { Metadata } from "next"
import { contentSocialImage, pageMetadata } from "@/lib/metadata"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { Markdown } from "@/components/markdown"
import { NewsCarousel } from "@/components/news-carousel"
import { getNewsDetail, getNewsSlugs, getPageContent } from "@/lib/content"

export async function generateStaticParams() {
  const slugs = await getNewsSlugs()
  return slugs.map((slug) => ({ slug }))
}

type NewsDetailPageProps = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({
  params,
}: NewsDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const detail = await getNewsDetail(slug)
  if (!detail) return {}
  const { item } = detail
  const description =
    item.summary?.replace(/\s+/g, " ").trim().slice(0, 200) ??
    `${item.title} — Prof. Mehdi Saligane, ReaLLMASIC Lab.`
  return pageMetadata({
    title: item.title,
    description,
    path: `/news/${slug}`,
    image: await contentSocialImage(detail.html, detail.images),
    article: true,
  })
}

export default async function NewsDetailPage({ params }: NewsDetailPageProps) {
  const { slug } = await params
  const content = await getPageContent()
  const detail = await getNewsDetail(slug)

  if (!detail) {
    notFound()
  }

  const { item, html, images } = detail

  return (
    <div className="min-h-screen bg-background">
      <Header content={content.header.data} />
      <main id="main-content" tabIndex={-1}>
        <PageHeader
          eyebrow={item.category}
          title={item.title}
          description={
            <p className="text-base">
              <time dateTime={new Date(`${item.date} UTC`).toISOString().slice(0, 10)}>{item.date}</time>
              {item.location ? ` · ${item.location}` : ""}
            </p>
          }
          aside={
            <Link
              href="/news"
              className="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-background px-4 text-sm font-semibold text-foreground transition hover:border-primary hover:text-primary-text"
            >
              <ArrowLeft aria-hidden="true" className="size-4" />
              Back to news
            </Link>
          }
        />
        <section aria-label={item.title} className="mx-auto max-w-4xl px-6 py-14 lg:px-8">
          {images.length > 0 ? (
            <div className="mb-10">
              <NewsCarousel images={images} altPrefix={item.title} />
            </div>
          ) : null}

          <Markdown html={html} className="article-body" />

          {item.link ? (
            <p className="mt-8">
              <a
                href={item.link.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:brightness-105"
              >
                {item.link.label}
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            </p>
          ) : null}
        </section>
      </main>
      <Footer content={content.footer.data} links={content.header.data.links} contact={content.contact.data} />
    </div>
  )
}
