import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function RecruitmentAnnouncement() {
  return (
    <section aria-labelledby="recruit-title" className="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
      <div>
        <h2 id="recruit-title" className="font-serif text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          PhD and postdoctoral opportunities
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
          We welcome inquiries from prospective PhD students, postdoctoral researchers, and undergraduate and
          master&apos;s students who want to design chips with us.
        </p>
      </div>
      <div className="flex shrink-0 flex-wrap gap-3">
        <Link
          href="/join"
          className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition hover:brightness-105"
        >
          Join the lab
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
        <Link
          href="/contact"
          className="inline-flex h-11 items-center rounded-full border border-border px-6 text-sm font-semibold text-foreground transition hover:border-primary hover:text-primary-text"
        >
          Contact us
        </Link>
      </div>
    </section>
  )
}
