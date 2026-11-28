import Image from "next/image"

import { site } from "@/data"
import type { Officer } from "@/lib/types"
import { RiArrowRightUpLine } from "@remixicon/react"

export function OfficerCard({ officer }: { officer: Officer }) {
  const initials = officer.name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase()

  return (
    <div className="relative aspect-[3/4] overflow-hidden rounded-md ring-1 ring-border">
      {officer.image ? (
        <Image
          src={officer.image}
          alt={officer.name}
          fill
          sizes="(max-width: 640px) 45vw, 200px"
          className="object-cover"
        />
      ) : (
        <div className="absolute inset-0 grid place-items-center bg-linear-to-br from-primary via-violet to-cyan text-2xl font-semibold text-white">
          {initials}
        </div>
      )}
      <div
        aria-hidden
        className="absolute inset-0 bg-linear-to-t from-[rgb(6_10_24/0.95)] via-[rgb(6_10_24/0.3)] to-transparent"
      />
      <div className="absolute inset-x-0 bottom-0 p-3">
        <h3 className="text-sm leading-tight font-semibold text-balance text-white [font-stretch:108%]">
          {officer.name.trim()}
        </h3>
        <p className="mt-0.5 text-xs text-white/65">{officer.position}</p>
        {officer.portfolio && (
          <a
            href={officer.portfolio}
            target="_blank"
            rel="noreferrer"
            className="mt-1.5 inline-flex items-center gap-0.5 text-xs font-medium text-cyan hover:underline"
          >
            {site.officers.portfolioLabel}
            <RiArrowRightUpLine className="size-3.5" />
            <span className="sr-only">of {officer.name.trim()}</span>
          </a>
        )}
      </div>
    </div>
  )
}
