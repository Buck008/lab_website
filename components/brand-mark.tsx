import { responsiveImage } from "@/lib/responsive-images"
import { cn } from "@/lib/utils"

/** Crest + typeset wordmark, shared by header and footer. */
export function BrandMark({
  brand,
  accent,
  tone = "default",
  size = "md",
}: {
  brand: string
  accent: string
  tone?: "default" | "ink"
  size?: "md" | "lg"
}) {
  const showAccent = brand.includes(accent)
  const remainder = showAccent ? brand.replace(accent, "").trim() : brand
  return (
    <span className="flex items-center gap-3">
      <img
        {...responsiveImage("/images/lab_crest.png", size === "lg" ? "56px" : "40px", 96)}
        loading="eager"
        alt=""
        className={cn(
          "shrink-0 rounded-lg object-cover ring-1",
          size === "lg" ? "size-14" : "size-10",
          tone === "ink" ? "ring-white/15" : "ring-black/5",
        )}
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-serif font-semibold tracking-tight",
            size === "lg" ? "text-2xl" : "text-xl",
            tone === "ink" ? "text-ink-foreground" : "text-foreground",
          )}
        >
          {showAccent ? (
            <>
              <span className={tone === "ink" ? "text-ink-gold" : "text-primary-text"}>{accent}</span>{" "}
              {remainder}
            </>
          ) : (
            brand
          )}
        </span>
        <span
          className={cn(
            "mt-1 text-[0.68rem] font-medium uppercase tracking-[0.18em]",
            tone === "ink" ? "text-ink-muted" : "text-muted-foreground",
          )}
        >
          Brown University
        </span>
      </span>
    </span>
  )
}
