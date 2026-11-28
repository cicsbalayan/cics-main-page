import Image from "next/image"

import type { Work } from "@/lib/types"

export function WorkCard({ work }: { work: Work }) {
  return (
    <div className="flex gap-4">
      <div className="relative aspect-square w-20 shrink-0 overflow-hidden rounded-md ring-1 ring-border sm:w-24">
        <Image
          src={work.image}
          alt=""
          fill
          sizes="96px"
          className="object-cover"
        />
      </div>
      <div className="min-w-0">
        <h3 className="type-subhead">{work.title}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-pretty text-muted-foreground">
          {work.description}
        </p>
        <p className="mt-1.5 text-xs text-foreground/60">
          {work.tags.join(", ")}
          <span className="text-muted-foreground">
            {" "}
            by {work.author}, {work.year}
          </span>
        </p>
      </div>
    </div>
  )
}
