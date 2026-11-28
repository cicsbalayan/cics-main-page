import { buttonVariants } from "@/components/ui/button"
import {
  PanelActions,
  PanelHeading,
  ShotSection,
} from "@/components/shot-section"
import { cn } from "@/lib/utils"
import { college, site } from "@/data"
import {
  RiFacebookCircleLine,
  RiMailLine,
  RiMapPin2Line,
} from "@remixicon/react"

export function Cta() {
  return (
    <ShotSection id="contact">
      <PanelHeading
        id="contact"
        title={site.cta.title}
        description={site.cta.description}
      />

      <ul className="mt-6 flex flex-col gap-2.5 border-t border-border pt-5 text-sm text-muted-foreground">
        <li className="flex items-start gap-2.5">
          <RiMapPin2Line className="mt-0.5 size-4 shrink-0 text-cyan" />
          {college.location}
        </li>
        <li className="flex items-center gap-2.5">
          <RiMailLine className="size-4 shrink-0 text-cyan" />
          <a
            href={`mailto:${college.email}`}
            className="break-all hover:text-foreground hover:underline"
          >
            {college.email}
          </a>
        </li>
      </ul>

      <PanelActions className="mt-6">
        <a
          href={`mailto:${college.email}`}
          className={cn(buttonVariants({ size: "lg" }))}
        >
          <RiMailLine data-icon="inline-start" />
          {site.cta.primaryButton}
        </a>
        <a
          href={college.facebook}
          target="_blank"
          rel="noreferrer"
          className={cn(buttonVariants({ size: "lg", variant: "outline" }))}
        >
          <RiFacebookCircleLine data-icon="inline-start" />
          {site.cta.secondaryButton}
        </a>
      </PanelActions>
    </ShotSection>
  )
}
