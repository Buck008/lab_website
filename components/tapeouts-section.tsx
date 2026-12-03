import Link from "next/link"
import { ArrowRight, Github } from "lucide-react"
import { responsiveImage } from "@/lib/responsive-images"

const tapeoutsImage = "/images/research/tapeouts.png"

/** /research page: the full tapeout timeline. */
export function TapeoutsSection() {
  return (
    <section id="tapeouts" className="scroll-mt-24 border-t border-border bg-surface" aria-labelledby="tapeouts-title">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <p className="eyebrow">Silicon</p>
        <h2 id="tapeouts-title" className="mt-3 font-serif text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Chip tapeouts
        </h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Our chips from 2021 to 2026, across 180/130 nm, 65 nm, 22 nm FDSOI and 16/12 nm technologies.
        </p>
        <figure className="mt-8 overflow-hidden rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-6">
          <a href={tapeoutsImage} target="_blank" rel="noreferrer" className="block">
            <img
              {...responsiveImage(tapeoutsImage, "(max-width: 1280px) calc(100vw - 96px), 1180px", 1373)}
              alt="Timeline of the lab's chip tapeouts from 2021 to 2026, grouped by process technology"
              className="mx-auto w-full max-w-5xl object-contain"
            />
            <span className="sr-only">Open full-resolution image (new tab)</span>
          </a>
        </figure>
      </div>
    </section>
  )
}

/** Homepage sidebar cards: tapeouts teaser and open-source tools. */
export function SiliconCards() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
      <Link
        href="/research#tapeouts"
        className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl hover:shadow-black/5"
      >
        <span className="block border-b border-border bg-white p-3">
          <img
            {...responsiveImage(tapeoutsImage, "(max-width: 1024px) 45vw, 360px", 480)}
            alt=""
            className="w-full object-contain"
          />
        </span>
        <span className="p-5">
          <span className="eyebrow block">Silicon</span>
          <span className="mt-1 block font-serif text-xl font-semibold text-foreground">Chip tapeouts, 2021–2026</span>
          <span className="mt-1.5 block text-sm leading-relaxed text-muted-foreground">
            From 180 nm to 12 nm FinFET: sensing, edge AI, cryogenic and security chips.
          </span>
          <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary-text">
            See the timeline
            <ArrowRight aria-hidden="true" className="size-4 transition group-hover:translate-x-0.5" />
          </span>
        </span>
      </Link>
      <a
        href="https://github.com/ReaLLMASIC"
        className="group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-ink p-6 text-ink-foreground transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/10"
      >
        <span className="relative">
          <Github aria-hidden="true" className="size-7 text-ink-gold" />
          <span className="mt-4 block font-serif text-xl font-semibold">Open-source tools</span>
          <span className="mt-1.5 block text-sm leading-relaxed text-ink-muted">
            Explore the chip design tools and projects we release openly on GitHub.
          </span>
        </span>
        <span className="relative mt-5 inline-flex items-center gap-1 text-sm font-semibold text-ink-gold">
          github.com/ReaLLMASIC
          <ArrowRight aria-hidden="true" className="size-4 transition group-hover:translate-x-0.5" />
        </span>
      </a>
    </div>
  )
}
