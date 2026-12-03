import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { responsiveImage } from "@/lib/responsive-images"

export function RecruitmentAnnouncement() {
  return (
    <section aria-labelledby="recruit-title" className="mx-auto max-w-7xl px-6 lg:px-8">
      <div className="grid overflow-hidden rounded-3xl bg-ink text-ink-foreground shadow-xl shadow-black/10 lg:grid-cols-2">
        <img
          {...responsiveImage("/images/team/lab/with-students-group.webp", "(max-width: 1024px) 100vw, 640px")}
          alt="Lab members collaborating at a laptop with circuit boards on the workbench"
          className="h-64 w-full object-cover sm:h-80 lg:h-full"
        />
        <div className="relative flex flex-col justify-center p-8 sm:p-12 lg:p-14">
          <div className="relative">
            <p className="eyebrow !text-ink-gold">Join us</p>
            <h2 id="recruit-title" className="mt-3 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
              PhD and postdoctoral opportunities
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-ink-muted">
              We welcome inquiries from prospective PhD students, postdoctoral researchers, and undergraduate and
              master&apos;s students who want to design chips with us.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/join"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition hover:brightness-105"
              >
                Join the lab
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-11 items-center rounded-full border border-ink-border px-6 text-sm font-semibold transition hover:border-ink-gold hover:text-ink-gold"
              >
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
