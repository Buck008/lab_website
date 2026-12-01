import Link from "next/link"

export function RecruitmentAnnouncement() {
  return (
    <section aria-labelledby="recruit-title" className="mx-auto max-w-6xl px-6 pb-12 lg:px-8">
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-t border-border pt-4 text-sm">
        <h2 id="recruit-title" className="font-semibold text-foreground">
          PhD and postdoctoral opportunities
        </h2>
        <Link href="/join" className="font-semibold text-primary-text hover:underline underline-offset-4">
          Join the lab
        </Link>
      </div>
    </section>
  )
}
