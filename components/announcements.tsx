import { AnnouncementCard } from "@/components/announcement-card"
import { PanelHeading, ShotSection } from "@/components/shot-section"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { announcements, site } from "@/data"
import type { Announcement } from "@/lib/types"

type AnnouncementsProps = {
  items?: Announcement[]
}

export function Announcements({ items = announcements }: AnnouncementsProps) {
  return (
    <ShotSection id="announcements" wide>
      <PanelHeading
        id="announcements"
        title={site.announcements.title}
        description={site.announcements.description}
      />

      <Carousel className="mt-6" opts={{ align: "start", loop: true }}>
        <CarouselContent className="-ml-3">
          {items.map((announcement) => (
            <CarouselItem
              key={announcement.id}
              className="basis-[88%] pl-3 sm:basis-[62%] lg:basis-[88%] xl:basis-[62%]"
            >
              <AnnouncementCard announcement={announcement} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="mt-4 flex items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground">{items.length} posts</p>
          <div className="flex gap-2">
            <CarouselPrevious className="static inset-auto my-0 size-9 rounded-md" />
            <CarouselNext className="static inset-auto my-0 size-9 rounded-md" />
          </div>
        </div>
      </Carousel>
    </ShotSection>
  )
}
