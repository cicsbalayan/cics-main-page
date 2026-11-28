import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { OfficerCard } from "@/components/officer-card"
import { PanelHeading, ShotSection } from "@/components/shot-section"
import { officers, site } from "@/data"
import type { Officer } from "@/lib/types"

type OfficersProps = {
  items?: Officer[]
}

export function Officers({ items = officers }: OfficersProps) {
  return (
    <ShotSection id="officers" wide>
      <PanelHeading
        id="officers"
        title={site.officers.title}
        description={site.officers.description}
      />

      <Carousel className="mt-6" opts={{ align: "start", loop: true }}>
        <CarouselContent className="-ml-3">
          {items.map((officer) => (
            <CarouselItem
              key={officer.id}
              className="basis-1/2 pl-3 sm:basis-1/3 lg:basis-1/2 xl:basis-1/3"
            >
              <OfficerCard officer={officer} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="mt-4 flex items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground">
            {items.length} officers, {site.officers.term}
          </p>
          <div className="flex gap-2">
            <CarouselPrevious className="static inset-auto my-0 size-9 rounded-md" />
            <CarouselNext className="static inset-auto my-0 size-9 rounded-md" />
          </div>
        </div>
      </Carousel>
    </ShotSection>
  )
}
