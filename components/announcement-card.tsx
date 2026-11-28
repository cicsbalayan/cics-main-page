import Image from "next/image"
import Link from "next/link"

import { site } from "@/data"
import type { Announcement } from "@/lib/types"

export function AnnouncementCard({
  announcement,
}: {
  announcement: Announcement
}) {
  return (
    <Link
      href={`/announcements/${announcement.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-md border border-border bg-card/70 transition-colors hover:border-cyan/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
    >
      <div className="relative aspect-[16/9] overflow-hidden">
        <Image
          src={announcement.image}
          alt=""
          fill
          sizes="(max-width: 640px) 85vw, 360px"
          className="object-cover"
        />
        <span className="absolute top-2 left-2 rounded-sm bg-[rgb(6_10_24/0.85)] px-2 py-0.5 text-xs font-medium text-cyan">
          {announcement.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-xs text-muted-foreground">{announcement.date}</p>
        <h3 className="type-subhead text-base text-balance">
          {announcement.title}
        </h3>
        <p className="line-clamp-3 text-sm text-pretty text-muted-foreground">
          {announcement.excerpt}
        </p>
        <span className="mt-auto pt-1 text-sm font-medium text-cyan group-hover:underline">
          {site.announcements.readMore}
        </span>
      </div>
    </Link>
  )
}
