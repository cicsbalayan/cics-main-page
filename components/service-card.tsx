import Link from "next/link"

import type { Service, ServiceIcon } from "@/lib/types"
import { site } from "@/data"
import {
  RiArrowRightLine,
  RiArrowRightUpLine,
  RiBookLine,
  RiCalendarEventLine,
  RiChat3Line,
  RiCodeSSlashLine,
  RiFlaskLine,
  RiGraduationCapLine,
  RiHeadphoneLine,
  RiImageEditLine,
  RiLifebuoyLine,
  RiLinkM,
  RiMegaphoneLine,
  RiPrinterLine,
  RiTeamLine,
  RiUserAddLine,
  RiWallet3Line,
} from "@remixicon/react"

const serviceIcons: Record<ServiceIcon, typeof RiLinkM> = {
  enrollment: RiUserAddLine,
  learning: RiGraduationCapLine,
  library: RiBookLine,
  support: RiHeadphoneLine,
  guidance: RiLifebuoyLine,
  research: RiFlaskLine,
  photo: RiImageEditLine,
  finance: RiWallet3Line,
  calendar: RiCalendarEventLine,
  code: RiCodeSSlashLine,
  chat: RiChat3Line,
  announcement: RiMegaphoneLine,
  team: RiTeamLine,
  print: RiPrinterLine,
  link: RiLinkM,
}

export function ServiceCard({ service }: { service: Service }) {
  const Icon = serviceIcons[service.icon] ?? RiLinkM
  const live = Boolean(service.href)
  // Pages on this site open in place; other services open in a new tab.
  const internal = service.href?.startsWith("/") ?? false

  return (
    <div className="flex gap-4">
      <span className="grid size-10 shrink-0 place-items-center rounded-md bg-primary/20 text-cyan ring-1 ring-primary/40">
        <Icon className="size-5" />
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <h3 className="type-subhead">{service.title}</h3>
          {live && internal ? (
            <Link
              href={service.href!}
              className="inline-flex items-center gap-1 text-sm font-medium text-cyan hover:underline"
            >
              Open
              <RiArrowRightLine className="size-4" />
              <span className="sr-only">{service.title}</span>
            </Link>
          ) : live ? (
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
