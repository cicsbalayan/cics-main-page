"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { RiFocus3Line } from "@remixicon/react"

import { buttonVariants } from "@/components/ui/button"
import { collab, college, links, site } from "@/data"
import { rigStore, useRig } from "@/lib/rig-store"
import { cn } from "@/lib/utils"

/** Time on air since the page opened, as a camera timecode. */
function Timecode() {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const start = performance.now()
    const pad = (n: number) => String(Math.floor(n)).padStart(2, "0")
    const tick = () => {
      const s = (performance.now() - start) / 1000
      if (ref.current) {
        ref.current.textContent = `${pad(s / 3600)}:${pad((s / 60) % 60)}:${pad(s % 60)}:${pad((s * 24) % 24)}`
      }
    }
    tick()
    const id = window.setInterval(tick, 1000 / 12)
    return () => window.clearInterval(id)
  }, [])
  return (
    <span
      ref={ref}
      className="type-readout text-sm text-foreground/75 tabular-nums"
    >
      00:00:00:00
    </span>
  )
}

export function CollabMark({
  className,
  cross = true,
}: {
  className?: string
  cross?: boolean
}) {
  const content = (
    <>
      {cross && (
        <span aria-hidden className="text-foreground/40">
          ×
        </span>
      )}
      {collab.logo ? (
        <Image
          src={collab.logo}
          alt={collab.name}
          width={96}
          height={24}
          className="h-5 w-auto"
        />
      ) : (
        <span className="font-semibold text-amber">{collab.name}</span>
      )}
    </>
  )
  const classes = cn("inline-flex items-center gap-2 text-sm", className)
  return collab.href ? (
    <a
      href={collab.href}
      target="_blank"
      rel="noreferrer"
      className={cn(classes, "hover:underline")}
    >
      {content}
    </a>
  ) : (
    <a href="#nexus" className={cn(classes, "hover:underline")}>
      {content}
    </a>
  )
}

export function RigHeader() {
  const freeLook = useRig((s) => s.freeLook)

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 bg-[linear-gradient(to_bottom,rgb(6_10_24/0.92),rgb(6_10_24/0.55)_65%,transparent)]">
      <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-10">
        <div className="pointer-events-auto flex min-w-0 items-center gap-3">
          <a
            href={links.sections.home}
            className="flex shrink-0 items-center gap-2.5 rounded-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <Image
              src="/cics_logo-removebg.png"
              alt={`${college.shortName} logo`}
              width={36}
              height={36}
              priority
              className="size-9 object-contain drop-shadow-[0_0_10px_rgb(58_91_255/0.6)]"
            />
            <span className="flex flex-col leading-tight">
              <span className="text-sm font-semibold [font-stretch:115%]">
                {college.shortName}
              </span>
              <span className="text-xs text-muted-foreground">
                {site.header.logoTagline}
              </span>
            </span>
          </a>
          <CollabMark className="hidden truncate sm:inline-flex" />
        </div>

        <div className="pointer-events-auto flex items-center gap-2 sm:gap-3">
          <span className="hidden items-center gap-2 md:flex" aria-hidden>
            <span className="size-2 animate-rec rounded-full bg-[#ff4d5e] shadow-[0_0_8px_#ff4d5e]" />
            <span className="type-readout text-sm text-foreground/75">REC</span>
            <Timecode />
          </span>
          <button
            type="button"
            aria-pressed={freeLook}
            onClick={() => rigStore.set({ freeLook: !freeLook, hovered: null })}
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "bg-panel backdrop-blur-md",
              freeLook && "border-cyan text-cyan"
            )}
          >
            <RiFocus3Line />
            <span>{freeLook ? "Exit free look" : "Free look"}</span>
          </button>
          <a
            href={links.sections.contact}
            className={cn(
              buttonVariants({ size: "sm" }),
              "hidden sm:inline-flex"
            )}
          >
            {site.header.join}
          </a>
        </div>
      </div>
    </header>
  )
}
