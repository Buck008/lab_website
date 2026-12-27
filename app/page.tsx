import { RecruitmentAnnouncement } from "@/components/recruitment-announcement"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ResearchAreas, ResearchProjects } from "@/components/research-section"
import { InTheNewsSection } from "@/components/in-the-news-section"
import { SiliconCards } from "@/components/tapeouts-section"
import { Footer } from "@/components/footer"
import { getPageContent } from "@/lib/content"

export default async function Home() {
  const content = await getPageContent()

  return (
    <div className="min-h-screen bg-background">
      <Header content={content.header.data} />
      <main id="main-content" tabIndex={-1}>
        <HeroSection content={content.hero} />
        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20 lg:px-8">
          <ResearchProjects projects={content.research.data.projects} />
        </div>
        <div className="mx-auto grid max-w-7xl gap-12 px-6 pb-16 sm:pb-20 lg:grid-cols-12 lg:gap-10 lg:px-8">
          <div className="min-w-0 lg:col-span-8">
            <InTheNewsSection content={content.news} />
          </div>
          <aside aria-label="Silicon and open source" className="lg:col-span-4 lg:pt-16">
            <SiliconCards />
          </aside>
        </div>
        <div className="border-y border-border bg-surface">
          <div className="mx-auto max-w-7xl px-6 py-14 sm:py-16 lg:px-8">
            <ResearchAreas areas={content.research.data.areas} />
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20 lg:px-8">
          <RecruitmentAnnouncement />
        </div>
      </main>
      <Footer content={content.footer.data} links={content.header.data.links} contact={content.contact.data} />
    </div>
  )
}
