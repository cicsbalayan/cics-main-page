import { buttonVariants } from "@/components/ui/button"
import {
  PanelActions,
  PanelHeading,
  ShotSection,
} from "@/components/shot-section"
import { ServiceCard } from "@/components/service-card"
import { cn } from "@/lib/utils"
import { college, links, site } from "@/data"
import { getServices } from "@/lib/services"
import { RiGithubFill } from "@remixicon/react"

/** The list comes from the admin console's Website services page. */
export async function Services() {
  const items = await getServices()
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
        {items.length === 0 && (
          <li className="text-sm text-muted-foreground">
            {site.services.empty}
          </li>
        )}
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
