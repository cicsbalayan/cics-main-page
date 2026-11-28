import type { Service } from "@/lib/types"
import { site } from "@/data"
import {
  RiArrowRightUpLine,
  RiBookLine,
  RiFlaskLine,
  RiGraduationCapLine,
  RiHeadphoneLine,
  RiLifebuoyLine,
  RiUserAddLine,
} from "@remixicon/react"

const serviceIcons = {
  enrollment: RiUserAddLine,
  learning: RiGraduationCapLine,
  library: RiBookLine,
  support: RiHeadphoneLine,
  guidance: RiLifebuoyLine,
  research: RiFlaskLine,
} as const

export function ServiceCard({ service }: { service: Service }) {
  const Icon = serviceIcons[service.icon]
  const live = Boolean(service.href)

  return (
    <div className="flex gap-4">
      <span className="grid size-10 shrink-0 place-items-center rounded-md bg-primary/20 text-cyan ring-1 ring-primary/40">
        <Icon className="size-5" />
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <h3 className="type-subhead">{service.title}</h3>
          {live ? (
            <a
              href={service.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-cyan hover:underline"
            >
              Open
              <RiArrowRightUpLine className="size-4" />
              <span className="sr-only">{service.title}</span>
            </a>
          ) : (
            <span className="type-readout text-sm text-muted-foreground">
              {site.services.comingSoon}
            </span>
          )}
        </div>
        <p className="mt-1 text-sm text-pretty text-muted-foreground">
          {service.description}
        </p>
      </div>
    </div>
  )
}
