import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

type ShotSectionProps = {
  /** Section id. Must match a shot in data/shots.ts. */
  id: string
  children: ReactNode
  /** Wider panel for sections with carousels. */
  wide?: boolean
  panelClassName?: string
}

/**
 * A page section filmed by its own camera. The section itself lets
 * pointer events fall through to the 3D desk; only the panel takes them.
 * Phones: scene on top, panel below. Desktop: panel left, scene right.
 */
export function ShotSection({
  id,
  children,
  wide,
  panelClassName,
}: ShotSectionProps) {
  return (
    <section
      id={id}
      data-shot={id}
      aria-labelledby={`${id}-title`}
      className="pointer-events-none relative flex min-h-svh scroll-mt-0 flex-col justify-end px-4 pt-[46svh] pb-24 sm:px-6 lg:justify-center lg:px-10 lg:pt-24 lg:pb-24 2xl:px-20"
    >
      <div
        className={cn(
          "rig-panel pointer-events-auto w-full p-5 sm:p-7 md:max-w-xl lg:max-w-[26rem] xl:max-w-[33rem]",
          wide && "xl:max-w-[38rem]",
          panelClassName
        )}
      >
        {children}
      </div>
    </section>
  )
}

/**
 * A panel's buttons, always side by side. On phones they split the row
 * evenly and a long label wraps inside its button instead of stacking.
 */
export function PanelActions({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "grid auto-cols-fr grid-flow-col items-stretch gap-2.5 sm:flex sm:items-center sm:gap-3",
        "max-sm:*:h-auto max-sm:*:min-h-10 max-sm:*:py-2 max-sm:*:text-center max-sm:*:leading-tight max-sm:*:whitespace-normal",
        className
      )}
    >
      {children}
    </div>
  )
}

export function PanelHeading({
  id,
  title,
  description,
}: {
  id: string
  title: string
  description?: string
}) {
  return (
    <div>
      <h2 id={`${id}-title`} className="type-title text-balance">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-pretty text-muted-foreground">{description}</p>
      )}
    </div>
  )
}
