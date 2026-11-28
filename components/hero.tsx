import { buttonVariants } from "@/components/ui/button"
import { ShotSection } from "@/components/shot-section"
import { CollabMark } from "@/components/rig/rig-header"
import { cn } from "@/lib/utils"
import { college, collab, site } from "@/data"

export function Hero() {
  return (
    <ShotSection
      id="home"
      wide
      panelClassName="lg:bg-transparent lg:border-transparent lg:shadow-none lg:backdrop-blur-none lg:p-0 lg:before:hidden lg:after:hidden"
    >
      <p className="text-sm text-muted-foreground">
        {college.university}, {college.campus}
      </p>
      <h1 id="home-title" className="mt-3 type-display text-balance">
        {college.name}
      </h1>
      <p className="mt-5 max-w-[34rem] text-pretty text-foreground/80 sm:text-lg">
        {site.hero.description}
      </p>

      <div className="mt-7 flex flex-wrap items-center gap-3">
        <a
          href={site.hero.primaryButton.href}
          className={cn(buttonVariants({ size: "lg" }))}
        >
          {site.hero.primaryButton.label}
        </a>
        <a
          href={site.hero.secondaryButton.href}
          className={cn(
            buttonVariants({ size: "lg", variant: "outline" }),
            "bg-panel backdrop-blur-md"
          )}
        >
          {site.hero.secondaryButton.label}
        </a>
      </div>

      <div className="mt-8 flex flex-col gap-1.5 border-t border-border pt-5 text-sm">
        <p className="flex flex-wrap items-center gap-x-2 text-muted-foreground">
          {collab.credit}
          <CollabMark cross={false} />
        </p>
        <p className="text-muted-foreground">
          Scroll to move the camera across the desk, or pick an object in free
          look.
        </p>
      </div>
    </ShotSection>
  )
}
