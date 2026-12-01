import { responsiveImage } from "@/lib/responsive-images"

export function TapeoutsSection() {
  return (
    <section id="tapeouts" className="scroll-mt-24 py-12" aria-labelledby="tapeouts-title">
      <div className="mx-auto max-w-6xl px-6 lg:px-8 text-center">
        <h2 id="tapeouts-title" className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
          Chip tapeouts
        </h2>
        <img
          {...responsiveImage("/images/research/tapeouts.png", "(max-width: 960px) calc(100vw - 48px), 896px")}
          alt="Our Tapeouts"
          className="mt-6 w-full max-w-4xl mx-auto object-contain"
        />
      </div>
    </section>
  )
}
