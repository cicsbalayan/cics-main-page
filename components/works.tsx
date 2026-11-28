import { buttonVariants } from "@/components/ui/button"
import { PanelHeading, ShotSection } from "@/components/shot-section"
import { WorkCard } from "@/components/work-card"
import { cn } from "@/lib/utils"
import { college, works, site, links } from "@/data"
import type { Work } from "@/lib/types"
import { RiGithubFill } from "@remixicon/react"

type WorksProps = {
  items?: Work[]
}

export function Works({ items = works }: WorksProps) {
  return (
    <ShotSection id="works">
      <PanelHeading
        id="works"
        title={site.works.title}
        description={site.works.description}
      />

      <ul className="mt-6 border-t border-border pt-5">
        {items.map((work) => (
          <li key={work.id} className="rig-row">
            <WorkCard work={work} />
          </li>
        ))}
      </ul>

      <div className="mt-2 flex flex-wrap gap-3">
        <a
          href={links.showcase}
          target="_blank"
          rel="noreferrer"
          className={cn(buttonVariants())}
        >
          {site.works.viewMore}
        </a>
        <a
          href={college.github}
          target="_blank"
          rel="noreferrer"
          className={cn(buttonVariants({ variant: "outline" }))}
        >
          <RiGithubFill />
          {site.works.exploreButton}
        </a>
      </div>
    </ShotSection>
  )
}
