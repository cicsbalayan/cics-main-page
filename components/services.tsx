import { buttonVariants } from "@/components/ui/button"
import {
  PanelActions,
  PanelHeading,
  ShotSection,
} from "@/components/shot-section"
import { ServiceCard } from "@/components/service-card"
import { cn } from "@/lib/utils"
import { college, links, services, site } from "@/data"
import type { Service } from "@/lib/types"
import { RiGithubFill } from "@remixicon/react"

type ServicesProps = {
  items?: Service[]
}

export function Services({ items = services }: ServicesProps) {
  return (
    <ShotSection id="services">
      <PanelHeading
        id="services"
        title={site.services.title}
        description={site.services.description}
      />
      <ul className="mt-6 border-t border-border pt-5">
        {items.map((service) => (
          <li key={service.id} className="rig-row">
            <ServiceCard service={service} />
          </li>
        ))}
      </ul>

      <PanelActions className="mt-2">
        <a
          href={links.showcase}
          target="_blank"
          rel="noreferrer"
          className={cn(buttonVariants())}
        >
          {site.services.worksButton}
        </a>
        <a
          href={college.github}
          target="_blank"
          rel="noreferrer"
          className={cn(buttonVariants({ variant: "outline" }))}
        >
          <RiGithubFill />
          {site.services.githubButton}
        </a>
      </PanelActions>
    </ShotSection>
  )
}
