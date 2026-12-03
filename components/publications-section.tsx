import { PageHeader } from "@/components/page-header"
import { PublicationsList } from "@/components/publications-list"
import type { PublicationsContent, SectionContent } from "@/lib/content"

type PublicationsSectionProps = {
  content: SectionContent<PublicationsContent>
}

export function PublicationsSection({ content }: PublicationsSectionProps) {
  const { data, html } = content

  return (
    <section id="publications" aria-label="Publications">
      <PageHeader
        eyebrow={data.eyebrow || "Research output"}
        title={data.title}
        description={
          html ? (
            <div dangerouslySetInnerHTML={{ __html: html }} />
          ) : (
            <p>Papers from the ReaLLMASIC Lab at conferences and in journals.</p>
          )
        }
      />
      <div className="mx-auto max-w-7xl px-6 pb-20 lg:px-8">
        <PublicationsList items={data.items} />
      </div>
    </section>
  )
}
