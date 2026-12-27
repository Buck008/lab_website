import Link from "next/link"
import type { CSSProperties } from "react"
import { ArrowRight, Github } from "lucide-react"
import { Markdown } from "@/components/markdown"
import { responsiveImage } from "@/lib/responsive-images"
import type { HeroContent, SectionContent } from "@/lib/content"

type HeroSectionProps = {
  content: SectionContent<HeroContent>
}

/**
 * Where chips float across the hero background: the chip's center, in percent
 * of the hero width; a vertical nudge from the middle, in percent of its
 * height; a size factor; and a slow drift while on screen. Chips take these
 * slots in order. Consecutive slots sit far apart, so the four or five chips
 * on screen together cover the whole hero, overlapping as they come and go.
 */
const SLOTS: { x: number; dy: number; scale: number; drift: [number, number] }[] = [
  { x: 14, dy: -14, scale: 1, drift: [2, 1] },
  { x: 62, dy: 10, scale: 0.85, drift: [-2, -1] },
  { x: 36, dy: -8, scale: 0.95, drift: [1, 2] },
  { x: 86, dy: 12, scale: 0.8, drift: [-1, -2] },
  { x: 24, dy: 14, scale: 0.9, drift: [2, -1] },
  { x: 72, dy: -12, scale: 1, drift: [-2, 1] },
  { x: 50, dy: 4, scale: 0.8, drift: [1, -2] },
  { x: 8, dy: -6, scale: 0.95, drift: [2, 2] },
  { x: 90, dy: 8, scale: 0.85, drift: [-2, -1] },
  { x: 44, dy: -10, scale: 0.9, drift: [-1, 2] },
]

/**
 * Side of a square chip; other shapes keep the same area, so wide or tall
 * chips are not shrunk to fit a square. hero.yaml can scale a chip further.
 */
const SIDE = "min(46cqw, 92cqh)"
/** Widest a chip may get, so a very wide one does not cross the hero. */
const MAX_WIDTH = "62cqw"

/** Seconds between one chip appearing and the next. */
const STAGGER = 1.8
/** Seconds each chip spends fading in, staying sharp, and fading out. */
const FADE_IN = 1.5
const HOLD = 4.5
const FADE_OUT = 2

function chipBox(slot: (typeof SLOTS)[number], aspect: number, scale: number): CSSProperties {
  const width = `min(${MAX_WIDTH}, ${SIDE} * ${(Math.sqrt(aspect) * scale * slot.scale).toFixed(3)})`
  const height = `(${width} / ${aspect.toFixed(3)})`
  return {
    width: `calc(${width})`,
    height: `calc(${height})`,
    left: `calc(${slot.x}cqw - ${width} / 2)`,
    top: `calc(${50 + slot.dy}cqh - ${height} / 2)`,
    ["--drift-x" as string]: `${slot.drift[0]}cqw`,
    ["--drift-y" as string]: `${slot.drift[1]}cqh`,
  }
}

/**
 * Each chip blurs in, holds sharp while drifting, then blurs out; chips are
 * staggered so four or five are on screen at once and keep trading places.
 */
function slideshowKeyframes(count: number) {
  const total = count * STAGGER
  const at = (seconds: number) => `${Math.min(100, (seconds / total) * 100).toFixed(2)}%`
  return `
@keyframes hero-chip-cycle {
  0% { opacity: 0; transform: translate(0, 0) scale(0.94); filter: blur(14px); }
  ${at(FADE_IN)} { opacity: 1; transform: translate(calc(var(--drift-x) * 0.2), calc(var(--drift-y) * 0.2)) scale(0.97); filter: blur(0); }
  ${at(FADE_IN + HOLD)} { opacity: 1; transform: translate(calc(var(--drift-x) * 0.8), calc(var(--drift-y) * 0.8)) scale(1.01); filter: blur(0); }
  ${at(FADE_IN + HOLD + FADE_OUT)} { opacity: 0; transform: translate(var(--drift-x), var(--drift-y)) scale(1.04); filter: blur(14px); }
  100% { opacity: 0; transform: translate(var(--drift-x), var(--drift-y)) scale(1.04); filter: blur(14px); }
}
.hero-chip { animation: hero-chip-cycle ${total}s ease-in-out infinite; }
`
}

export function HeroSection({ content }: HeroSectionProps) {
  const { data, html } = content
  const chips = data.showcase ?? []
  const total = chips.length * STAGGER

  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-ink text-ink-foreground">
      {chips.length > 0 ? <style>{slideshowKeyframes(chips.length)}</style> : null}

      {/* Background: chip layouts fading in and out across the hero (decorative). */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-45 [container-type:size] lg:opacity-100">
        {chips.map((chip, index) => {
          const image = responsiveImage(chip.image, "(max-width: 1024px) 60vw, 50vw", 768)
          const aspect = "width" in image && image.width && image.height ? image.width / image.height : 1
          const style: CSSProperties = {
            ...chipBox(SLOTS[index % SLOTS.length], aspect, chip.scale ?? 1),
            // Negative delays start the cycle mid-way, so the hero opens full of chips.
            animationDelay: `${-(index * total) / chips.length}s`,
          }
          return (
            <img
              key={chip.image}
              {...image}
              loading="eager"
              alt=""
              style={style}
              className="hero-chip absolute object-contain opacity-0 will-change-[opacity,transform,filter]"
            />
          )
        })}
      </div>
      {/* Keep the text readable whatever chip passes behind it: nearly solid under the
          text column, then a quick fade so the right half stays bright. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/50 lg:bg-transparent lg:bg-[linear-gradient(to_right,color-mix(in_oklab,var(--ink)_88%,transparent)_0%,color-mix(in_oklab,var(--ink)_86%,transparent)_40%,color-mix(in_oklab,var(--ink)_62%,transparent)_52%,transparent_70%)]" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-ink to-transparent" />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-20 bg-gradient-to-b from-ink/80 to-transparent" />

      <div className="relative mx-auto flex min-h-[34rem] max-w-7xl items-center px-6 py-16 sm:py-20 lg:min-h-[max(40rem,78svh)] lg:px-8">
        <div className="max-w-2xl">
          {data.eyebrow ? (
            <p className="eyebrow !text-ink-gold">{data.eyebrow}</p>
          ) : null}
          <h1 id="hero-title" className="mt-4 font-serif text-5xl font-semibold tracking-tight text-balance drop-shadow-[0_2px_24px_rgb(0_0_0/0.5)] sm:text-6xl lg:text-7xl">
            <span className="text-ink-gold">{data.titleHighlight}</span> {data.titleLineOne}
          </h1>
          {data.titleLineTwo ? (
            <p className="mt-5 text-2xl font-medium tracking-tight sm:text-3xl">
              {data.titleLineTwo}
            </p>
          ) : null}
          <Markdown
            html={html}
            className="mt-5 max-w-xl text-lg leading-relaxed text-ink-foreground/85"
          />
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href="/research"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-lg shadow-black/20 transition hover:brightness-105"
            >
              {data.primaryButton ?? "Explore our research"}
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <Link
              href="/publications"
              className="inline-flex h-11 items-center rounded-full border border-ink-border bg-ink/40 px-6 text-sm font-semibold text-ink-foreground backdrop-blur-sm transition hover:border-ink-gold hover:text-ink-gold"
            >
              {data.secondaryButton ?? "Publications"}
            </Link>
            <a
              href="https://github.com/ReaLLMASIC"
              className="inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold text-ink-foreground/85 transition hover:text-ink-gold"
            >
              <Github aria-hidden="true" className="size-4" />
              Open-source tools
            </a>
          </div>
        </div>
      </div>

    </section>
  )
}
