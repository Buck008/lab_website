import type { Metadata } from "next"
import { contentSocialImage, pageMetadata } from "@/lib/metadata"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { Markdown } from "@/components/markdown"
import { getPageContent, getResearchDetail, getResearchSlugs } from "@/lib/content"

export async function generateStaticParams() {
  const slugs = await getResearchSlugs()
  return slugs.map((slug) => ({ slug }))
}

type ResearchDetailPageProps = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({
  params,
}: ResearchDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const detail = await getResearchDetail(slug)
  if (!detail) return {}
  const { area } = detail
  const description =
    area.description?.replace(/\s+/g, " ").trim().slice(0, 200) ??
    `${area.title} — research from the ReaLLMASIC Lab.`
  return pageMetadata({
    title: area.title,
    description,
    path: `/research/${slug}`,
    image: await contentSocialImage(detail.html),
    article: true,
  })
}

export default async function ResearchDetailPage({ params }: ResearchDetailPageProps) {
  const { slug } = await params
  const content = await getPageContent()
  const detail = await getResearchDetail(slug)

  if (!detail) {
    notFound()
  }

  const { area, html } = detail

  return (
    <div className="min-h-screen bg-background">
      <Header content={content.header.data} />
      <main id="main-content" tabIndex={-1}>
        <PageHeader
          eyebrow={area.catchPhrase ?? "Research Focus"}
          title={area.title}
          description={<p>{area.description}</p>}
          aside={
            <Link
              href="/research"
              className="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-background px-4 text-sm font-semibold text-foreground transition hover:border-primary hover:text-primary-text"
            >
              <ArrowLeft aria-hidden="true" className="size-4" />
              Return to research
            </Link>
          }
        >
          <div className="mt-6 flex flex-wrap gap-2">
            {area.tags.map((tag) => (
              <span key={tag} className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-secondary-foreground">
                {tag}
              </span>
            ))}
          </div>
        </PageHeader>
        <section aria-label={area.title} className="mx-auto max-w-4xl px-6 py-14 lg:px-8">
          <Markdown html={html} className="article-body" />

          {!html ? (
            <div className="rounded-xl border border-dashed border-border bg-card p-6 text-sm text-muted-foreground">
              Detailed content will be added here soon.
            </div>
          ) : null}
        </section>
      </main>
      <Footer content={content.footer.data} links={content.header.data.links} contact={content.contact.data} />
    </div>
  )
}
