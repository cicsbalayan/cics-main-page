import Image from "next/image"

import { buttonVariants } from "@/components/ui/button"
import { ShotSection } from "@/components/shot-section"
import { cn } from "@/lib/utils"
import { collab, college } from "@/data"
import { RiArrowRightUpLine } from "@remixicon/react"

/** The CICS × Nexus Innovators collaboration, filmed on the neon sign. */
export function Nexus() {
  return (
    <ShotSection id="nexus" panelClassName="is-nexus">
      <div className="flex items-center gap-3">
        <Image
          src="/cics_logo-removebg.png"
          alt={`${college.shortName} logo`}
          width={40}
          height={40}
          className="size-10 object-contain"
        />
        <span aria-hidden className="text-xl text-foreground/40">
          ×
        </span>
        {collab.logo ? (
          <Image
            src={collab.logo}
            alt={collab.name}
            width={140}
            height={40}
            className="h-10 w-auto"
          />
        ) : (
          <span className="text-lg font-semibold text-amber [font-stretch:112%]">
            {collab.name}
          </span>
        )}
      </div>

      <h2 id="nexus-title" className="mt-5 type-title text-balance">
        {collab.title}
      </h2>
      <p className="mt-3 text-pretty text-muted-foreground">
        {collab.description}
      </p>

      <ul className="mt-6 border-t border-border pt-5">
        {collab.pillars.map((pillar) => (
          <li key={pillar.title} className="flex gap-3 rig-row">
            <span aria-hidden className="mt-2 h-px w-4 shrink-0 bg-amber" />
            <div>
              <h3 className="type-subhead">{pillar.title}</h3>
              <p className="mt-1 text-sm text-pretty text-muted-foreground">
                {pillar.description}
              </p>
            </div>
          </li>
        ))}
      </ul>

      {collab.href && (
        <a
          href={collab.href}
          target="_blank"
          rel="noreferrer"
          className={cn(
            buttonVariants({ variant: "outline" }),
            "mt-2 border-amber/50 text-amber hover:border-amber hover:text-amber"
          )}
        >
          Visit {collab.name}
          <RiArrowRightUpLine data-icon="inline-end" />
        </a>
      )}
    </ShotSection>
  )
}
