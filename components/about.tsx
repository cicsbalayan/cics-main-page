import { PanelHeading, ShotSection } from "@/components/shot-section"
import { site } from "@/data"
import { RiLightbulbFlashLine, RiRocketLine } from "@remixicon/react"

export function About() {
  const blocks = [
    { icon: RiLightbulbFlashLine, ...site.about.mission },
    { icon: RiRocketLine, ...site.about.vision },
  ]

  return (
    <ShotSection id="about">
      <PanelHeading
        id="about"
        title={site.about.title}
        description={site.about.description}
      />
      <p className="mt-3 text-pretty text-muted-foreground">
        {site.about.body}
      </p>

      <div className="mt-6 grid gap-5 border-t border-border pt-5 sm:grid-cols-2">
        {blocks.map(({ icon: Icon, title, description }) => (
          <div key={title}>
            <h3 className="flex items-center gap-2 type-subhead">
              <Icon className="size-4.5 text-cyan" />
              {title}
            </h3>
            <p className="mt-1.5 text-sm text-pretty text-muted-foreground">
              {description}
            </p>
          </div>
        ))}
      </div>
    </ShotSection>
  )
}
