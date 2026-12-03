import { Markdown } from "@/components/markdown"
import type { SectionContent, TeamContent } from "@/lib/content"
import { ChevronDown, ExternalLink, Linkedin, Mail } from "lucide-react"
import Link from "next/link"
import { responsiveImage } from "@/lib/responsive-images"
import { cn } from "@/lib/utils"

type TeamSectionProps = {
  content: SectionContent<TeamContent>
}

type Member = TeamContent["groups"][number]["members"][number]

function normalizeEmailLink(email?: string) {
  if (!email || email === "#") {
    return null
  }
  if (email.startsWith("mailto:") || email.startsWith("http")) {
    return email
  }
  return `mailto:${email}`
}

function normalizeExternalLink(href?: string) {
  return href && href !== "#" ? href : null
}

function Portrait({ name, image, initials, className }: { name: string; image?: string; initials: string; className?: string }) {
  return image ? (
    <img
      {...responsiveImage(image, "160px", 192)}
      alt={name}
      className={cn("shrink-0 rounded-full bg-secondary object-cover", className)}
    />
  ) : (
    <span aria-hidden="true" className={cn("flex shrink-0 items-center justify-center rounded-full bg-primary/15 font-serif text-2xl font-semibold text-primary-text", className)}>
      {initials}
    </span>
  )
}

function ContactLinks({ name, email, linkedin, moreInfo, align = "center" }: { name: string; email?: string; linkedin?: string; moreInfo?: string; align?: "center" | "start" }) {
  const emailHref = normalizeEmailLink(email)
  const linkedInHref = normalizeExternalLink(linkedin)
  const moreInfoHref = normalizeExternalLink(moreInfo)
  if (!emailHref && !linkedInHref && !moreInfoHref) return null
  const button = "flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition hover:border-primary hover:text-primary-text"
  return (
    <div className={cn("flex flex-wrap items-center gap-2", align === "center" ? "justify-center" : "justify-start")}>
      {emailHref ? (
        <Link href={emailHref} className={button}>
          <Mail className="size-4" />
          <span className="sr-only">Email {name}</span>
        </Link>
      ) : null}
      {linkedInHref ? (
        <Link href={linkedInHref} target="_blank" rel="noreferrer" className={button}>
          <Linkedin className="size-4" />
          <span className="sr-only">{name} on LinkedIn</span>
        </Link>
      ) : null}
      {moreInfoHref ? (
        <Link
          href={moreInfoHref}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border px-3.5 text-sm font-medium text-foreground transition hover:border-primary hover:text-primary-text"
        >
          More Info
          <ExternalLink aria-hidden="true" className="size-3.5" />
        </Link>
      ) : null}
    </div>
  )
}

/** Horizontal card used for the PI (own row) and the postdocs (next row). */
function FeatureCard({ label, name, role, specialty, image, initials, email, linkedin, moreInfo }: {
  label: string
  name: string
  role: string
  specialty?: string
  image?: string
  initials: string
  email?: string
  linkedin?: string
  moreInfo?: string
}) {
  return (
    <div className="flex h-full flex-col">
      <h2 className="eyebrow mb-3">{label}</h2>
      <div className="flex flex-1 flex-col gap-5 rounded-2xl border border-border bg-card p-6 shadow-sm sm:flex-row sm:items-center">
        <Portrait name={name} image={image} initials={initials} className="size-28 ring-4 ring-primary/20 sm:size-32" />
        <div className="min-w-0">
          <p className="font-serif text-2xl font-semibold text-foreground">{name}</p>
          <p className="mt-0.5 font-medium text-primary-text">{role}</p>
          {specialty ? <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{specialty}</p> : null}
          <div className="mt-4">
            <ContactLinks name={name} email={email} linkedin={linkedin} moreInfo={moreInfo} align="start" />
          </div>
        </div>
      </div>
    </div>
  )
}

function MemberCard({ member }: { member: Member }) {
  return (
    <li className="group flex flex-col items-center rounded-2xl border border-border bg-card p-6 text-center transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-black/5">
      <Portrait
        name={member.name}
        image={member.image || undefined}
        initials={member.initials}
        className="size-28 ring-4 ring-transparent transition group-hover:ring-primary/25"
      />
      <p className="mt-4 text-lg font-semibold text-foreground">{member.name}</p>
      <p className="mt-0.5 text-sm font-medium text-primary-text">{member.role}</p>
      {member.started ? (
        <p className="mt-0.5 text-xs text-muted-foreground">Started {member.started}</p>
      ) : null}
      {member.specialty ? (
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground text-pretty">{member.specialty}</p>
      ) : null}
      <div className="mt-auto pt-4">
        <ContactLinks name={member.name} email={member.email} linkedin={member.linkedin} />
      </div>
    </li>
  )
}

function AlumniCard({ member }: { member: Member }) {
  const about = member.introduction || member.specialty
  const header = (
    <span className="flex min-w-0 flex-col">
      <span className="font-medium text-foreground">{member.name}</span>
      <span className="text-sm text-muted-foreground">{member.role}</span>
    </span>
  )
  return (
    <li className="rounded-xl border border-border bg-card">
      {about ? (
        <details className="group">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-3 rounded-xl px-4 py-3 transition hover:bg-surface [&::-webkit-details-marker]:hidden">
            {header}
            <ChevronDown aria-hidden="true" className="mt-1 size-4 shrink-0 text-muted-foreground transition group-open:rotate-180" />
            <span className="sr-only">Toggle introduction for {member.name}</span>
          </summary>
          <p className="px-4 pb-4 text-sm leading-relaxed text-muted-foreground">{about}</p>
        </details>
      ) : (
        <div className="px-4 py-3">{header}</div>
      )}
    </li>
  )
}

function GroupHeading({ title, id }: { title: string; id?: string }) {
  return (
    <div className="mb-6 flex items-baseline gap-3 border-b border-border pb-3">
      <h2 id={id} className="font-serif text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">{title}</h2>
    </div>
  )
}

export function TeamSection({ content }: TeamSectionProps) {
  const { data, html } = content
  const postdocs = data.groups.find((group) => group.title === "Postdoctoral Researchers")
  const others = data.groups.filter((group) => group !== postdocs && group.members.length > 0)
  const banner = data.groupPhoto ?? { image: "/images/team/group_photo.png", alt: "Lab group photo" }
  const gallery = [
    ...(data.groupPhoto ? [{ image: "/images/team/group_photo.png", alt: "Earlier ReaLLMASIC Lab group photo" }] : []),
    ...(data.gallery?.photos ?? []),
  ]

  return (
    <section id="team" aria-labelledby="team-title">
      {/* Banner: group photo with the page title over it. */}
      <div className="relative isolate overflow-hidden bg-ink text-ink-foreground">
        <img
          {...responsiveImage(banner.image, "100vw", 1600)}
          alt={banner.alt}
          loading="eager"
          className="absolute inset-0 -z-10 h-full w-full object-cover object-[center_35%]"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/60 to-ink/10" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/80 via-ink/20 to-transparent" />
        <div className="mx-auto flex min-h-[26rem] max-w-7xl flex-col justify-end px-6 pt-32 pb-12 sm:min-h-[30rem] lg:px-8">
          <p className="eyebrow !text-ink-gold">{data.eyebrow}</p>
          <h1 id="team-title" className="mt-3 font-serif text-4xl font-semibold tracking-tight text-balance drop-shadow sm:text-5xl lg:text-6xl">
            {data.title}
          </h1>
          <Markdown html={html} className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-foreground/85" />
        </div>
      </div>

      <div className="mx-auto max-w-7xl space-y-20 px-6 py-16 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <FeatureCard
            label="Principal Investigator"
            name={data.pi.name}
            role={data.pi.role}
            specialty={data.pi.specialty}
            image={data.pi.image}
            initials={data.pi.initials}
            email={data.pi.email}
            linkedin={data.pi.linkedin}
            moreInfo={data.pi.moreInfoUrl}
          />
        </div>
        {postdocs?.members.length ? (
          <div className="-mt-12 grid gap-6 lg:grid-cols-2">
          {postdocs.members.map((member) => (
            <FeatureCard
              key={member.name}
              label={postdocs.title}
              name={member.name}
              role={member.role}
              specialty={member.specialty}
              image={member.image}
              initials={member.initials}
              email={member.email}
              linkedin={member.linkedin}
            />
          ))}
          </div>
        ) : null}

        {others.map((group) => {
          const isAlumni = group.title.toLowerCase().includes("alumni")
          return (
            <div key={group.title}>
              <GroupHeading title={group.title} />
              {isAlumni ? (
                <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {group.members.map((member) => <AlumniCard key={member.name} member={member} />)}
                </ul>
              ) : (
                <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {group.members.map((member) => <MemberCard key={member.name} member={member} />)}
                </ul>
              )}
            </div>
          )
        })}

        {gallery.length > 0 ? (
          <section aria-labelledby="lab-gallery-title">
            <GroupHeading id="lab-gallery-title" title={data.gallery?.title ?? "Life in the lab"} />
            <ul className="grid auto-rows-[11rem] grid-cols-2 gap-4 sm:auto-rows-[14rem] lg:grid-cols-4">
              {gallery.map((photo, index) => {
                // With an odd number of small tiles, the last one spans two columns so the grid has no gap.
                const wide = index === 0 || (index === gallery.length - 1 && gallery.length % 2 === 0)
                return (
                  <li key={photo.image} className={cn(index === 0 && "col-span-2 row-span-2", index > 0 && wide && "col-span-2")}>
                    <a href={photo.image} target="_blank" rel="noreferrer" className="group block h-full overflow-hidden rounded-2xl">
                      <img
                        {...responsiveImage(photo.image, wide ? "(max-width: 1024px) 100vw, 640px" : "(max-width: 1024px) 50vw, 320px")}
                        alt={photo.alt}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                      />
                      <span className="sr-only">Open larger photo (new tab)</span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </section>
        ) : null}
      </div>
    </section>
  )
}
