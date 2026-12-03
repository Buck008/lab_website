import Link from "next/link"
import { BrandMark } from "@/components/brand-mark"
import { responsiveImage } from "@/lib/responsive-images"
import type { ContactContent, FooterContent, HeaderContent } from "@/lib/content"
import { Github, Linkedin, Mail, MapPin } from "lucide-react"

const iconMap = { Linkedin, Github, Mail }

type FooterProps = {
  content: FooterContent
  links?: HeaderContent["links"]
  contact?: ContactContent
}

export function Footer({ content, links = [], contact }: FooterProps) {
  const address = contact?.info.find((item) => item.icon === "MapPin")?.details ?? []
  const email = contact?.recipientEmail

  return (
    <footer className="relative overflow-hidden bg-ink text-ink-foreground">
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 right-[-10%] h-80 w-[40rem] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklch,var(--ink-gold)_14%,transparent),transparent)]" />
      <div className="relative mx-auto max-w-7xl px-6 pt-16 pb-10 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex rounded-lg" aria-label={`${content.brand} home`}>
              <BrandMark brand={content.brand} accent={content.brandAccent} tone="ink" size="lg" />
            </Link>
            {content.tagline ? (
              <p className="mt-6 max-w-sm font-serif text-xl leading-snug text-ink-foreground">
                {content.tagline}
              </p>
            ) : null}
            <div className="mt-6 flex gap-2">
              {content.social.map((link) => {
                const Icon = iconMap[link.icon as keyof typeof iconMap] ?? Mail

                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="flex size-10 items-center justify-center rounded-full border border-ink-border text-ink-muted transition-colors hover:border-ink-gold hover:text-ink-gold"
                  >
                    <Icon className="h-[18px] w-[18px]" />
                    <span className="sr-only">{link.name}</span>
                  </Link>
                )
              })}
            </div>
          </div>

          {links.length > 0 ? (
            <nav aria-label="Footer" className="lg:col-span-3">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-gold">Explore</p>
              <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm lg:grid-cols-1">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-ink-muted transition-colors hover:text-ink-foreground">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}

          {address.length > 0 || email ? (
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-gold">Visit us</p>
              {address.length > 0 ? (
                <p className="mt-4 flex gap-3 text-sm leading-relaxed text-ink-muted">
                  <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-ink-gold" />
                  <span>
                    {address.map((line) => (
                      <span key={line} className="block">{line}</span>
                    ))}
                  </span>
                </p>
              ) : null}
              {email ? (
                <p className="mt-3 flex gap-3 text-sm">
                  <Mail aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-ink-gold" />
                  <a href={`mailto:${email}`} className="text-ink-muted underline-offset-4 transition-colors hover:text-ink-foreground hover:underline">
                    {email}
                  </a>
                </p>
              ) : null}
            </div>
          ) : null}
        </div>

        {content.fundingTitle && content.fundingNote ? (
          <div className="mt-14 border-t border-ink-border pt-10">
            <div className="grid gap-6 lg:grid-cols-12">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-gold lg:col-span-3">
                {content.fundingTitle}
              </p>
              <p className="text-sm leading-relaxed text-ink-muted lg:col-span-9">
                {content.fundingNote}
              </p>
            </div>
            {content.fundingImage && !content.fundingLogos?.length ? (
              <img
                {...responsiveImage(content.fundingImage, "(max-width: 816px) calc(100vw - 48px), 768px")}
                alt="Funding partners"
                className="mt-8 w-full max-w-3xl mx-auto rounded-lg bg-white object-contain p-4"
              />
            ) : null}
            {content.fundingLogos?.length ? (
              <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
                {content.fundingLogos.map((funder) => {
                  const dark = funder.name === "DARPA"
                  const logo = (
                    <span
                      className={`flex h-16 items-center justify-center rounded-lg px-4 transition-transform duration-200 ${dark ? "bg-[#002b49]" : "bg-white"}`}
                    >
                      {funder.viewBox ? (
                        // Crops from a shared sprite; a slight lift whitens its off-white background.
                        <svg role="img" aria-label={funder.name} viewBox={funder.viewBox}
                          className="h-10 w-full brightness-[1.05]" preserveAspectRatio="xMidYMid meet">
                          <image href={responsiveImage(funder.image, "104px", 1993).src} width="1993" height="135" />
                        </svg>
                      ) : (
                        <img src={funder.image} alt={funder.name} width={152} height={84}
                          loading="lazy" decoding="async" className="h-10 w-full object-contain" />
                      )}
                    </span>
                  )
                  return (
                    <li key={funder.name}>
                      {funder.href ? (
                        <Link href={funder.href} className="block rounded-lg hover:[&>span]:-translate-y-0.5" title={funder.caption ?? funder.name}>
                          {logo}
                        </Link>
                      ) : logo}
                    </li>
                  )
                })}
              </ul>
            ) : null}
            {content.fundingLogos?.filter(funder => funder.caption && funder.href).map(funder => (
              <p key={funder.name} className="mt-4 text-sm text-ink-muted">
                <Link href={funder.href!} className="underline-offset-4 hover:text-ink-foreground hover:underline">
                  <span className="font-medium text-ink-gold">{funder.name}:</span> {funder.caption}
                </Link>
              </p>
            ))}
          </div>
        ) : null}

        <div className="mt-12 flex flex-col gap-2 border-t border-ink-border pt-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} {content.brand}. All rights reserved.</p>
          <p>Brown University · Providence, RI</p>
        </div>
      </div>
    </footer>
  )
}
