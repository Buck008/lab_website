import { RecruitmentAnnouncement } from "@/components/recruitment-announcement"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ResearchProjects } from "@/components/research-section"
import { InTheNewsSection } from "@/components/in-the-news-section"
import { Footer } from "@/components/footer"
import { getPageContent } from "@/lib/content"

export default async function Home() {
  const content = await getPageContent()

  return (
    <div className="min-h-screen bg-background">
      <Header content={content.header.data} />
      <main id="main-content" tabIndex={-1}>
        <HeroSection content={content.hero} />
        <div className="mx-auto grid max-w-6xl gap-7 px-6 pt-2 pb-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16 lg:px-8">
          <ResearchProjects projects={content.research.data.projects} home />
          <InTheNewsSection content={content.news} />
        </div>
        <RecruitmentAnnouncement />
      </main>
      <Footer content={content.footer.data} />
    </div>
  )
}
