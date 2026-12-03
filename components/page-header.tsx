import type { ReactNode } from "react"

type PageHeaderProps = {
  eyebrow?: string
  title: string
  description?: ReactNode
  children?: ReactNode
  /** Extra content on the right on wide screens (e.g. a back link). */
  aside?: ReactNode
}

/** Title band shared by inner pages: warm surface, serif title. */
export function PageHeader({ eyebrow, title, description, children, aside }: PageHeaderProps) {
  return (
    <div className="relative isolate overflow-hidden border-b border-border bg-surface">
      <div className="mx-auto max-w-7xl px-6 pt-12 pb-10 sm:pt-16 sm:pb-12 lg:px-8">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div className="min-w-0 max-w-3xl">
            {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
            <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-foreground text-balance sm:text-5xl">
              {title}
            </h1>
            {description ? (
              <div className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">{description}</div>
            ) : null}
          </div>
          {aside ? <div className="shrink-0">{aside}</div> : null}
        </div>
        {children}
      </div>
    </div>
  )
}
