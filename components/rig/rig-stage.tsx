"use client"

import { useEffect, useRef } from "react"
import dynamic from "next/dynamic"
import { RiCloseLine, RiCursorLine, RiDragMove2Line } from "@remixicon/react"

import { getShot, shots } from "@/data/shots"
import { rigStore, useRig } from "@/lib/rig-store"
import { cn } from "@/lib/utils"

const RigCanvas = dynamic(() => import("./three/rig-canvas"), {
  ssr: false,
  loading: () => null,
})

/* ------------------------------------------------------------------ */
/* Backdrop: the WebGL desk, fixed behind the page                      */
/* ------------------------------------------------------------------ */

function RigBackdrop() {
  const ready = useRig((s) => s.ready)
  const freeLook = useRig((s) => s.freeLook)
  return (
    <div aria-hidden className="fixed inset-0 z-0">
      {/* Shown before WebGL is up, and if it never comes up. */}
      <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_70%_35%,rgb(58_91_255/0.28),transparent_70%),radial-gradient(40%_40%_at_20%_80%,rgb(139_92_246/0.18),transparent_70%)]" />
      <div
        className={cn(
          "absolute inset-0 transition-opacity duration-1000",
          ready ? "opacity-100" : "opacity-0",
          freeLook ? "cursor-grab active:cursor-grabbing" : ""
        )}
      >
        <RigCanvas />
      </div>
      {/* Keeps panel text readable where it overlaps the scene. */}
      <div
        className={cn(
          "pointer-events-none absolute inset-0 transition-opacity duration-500",
          "bg-[linear-gradient(to_top,var(--room)_8%,transparent_55%)] lg:bg-[linear-gradient(to_right,rgb(6_10_24/0.75),transparent_45%)]",
          freeLook && "opacity-0"
        )}
      />
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Camera switcher                                                      */
/* ------------------------------------------------------------------ */

function CamButton({
  shot,
  active,
}: {
  shot: (typeof shots)[number]
  active: boolean
}) {
  const nexus = shot.id === "nexus"
  return (
    <button
      type="button"
      data-cam={shot.id}
      onClick={() => rigStore.goTo(shot.id)}
      aria-current={active ? "true" : undefined}
      aria-label={`${shot.label}, camera ${shot.cam}: ${shot.shotName}`}
      className={cn(
        "group/cam flex h-9 shrink-0 items-center gap-2 rounded-md pr-3 pl-2 text-sm transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
        active
          ? nexus
            ? "bg-amber/15 text-amber"
            : "bg-cyan/12 text-foreground"
          : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
      )}
    >
      <span
        aria-hidden
        className={cn(
          "grid size-5 shrink-0 place-items-center rounded-sm type-readout text-[11px] ring-1 transition-colors",
          active
            ? nexus
              ? "bg-amber text-[#1a1203] ring-amber"
              : "bg-cyan text-[#031018] ring-cyan"
            : "ring-border group-hover/cam:ring-input"
        )}
      >
        {shot.cam}
      </span>
      <span className="font-medium whitespace-nowrap">{shot.label}</span>
    </button>
  )
}

function CamRail() {
  const active = useRig((s) => s.active)
  const strip = useRef<HTMLDivElement>(null)

  // Keep the live camera visible when the bar scrolls (phones).
  useEffect(() => {
    const el = strip.current
    const chip = el?.querySelector<HTMLElement>(`[data-cam="${active}"]`)
    if (!el || !chip || el.scrollWidth <= el.clientWidth) return
    const left = chip.offsetLeft - el.clientWidth / 2 + chip.clientWidth / 2
    el.scrollTo({ left, behavior: "smooth" })
  }, [active])

  return (
    <nav
      aria-label="Cameras"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-[linear-gradient(to_top,var(--room)_60%,rgb(6_10_24/0.85))] pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:inset-x-auto lg:bottom-5 lg:left-1/2 lg:w-max lg:-translate-x-1/2 lg:rounded-lg lg:border lg:bg-panel lg:pb-0 lg:shadow-[0_20px_50px_-20px_rgb(0_0_0/0.8)]"
    >
      <div className="flex items-center">
        <div
          ref={strip}
          className="scrollbar-hide flex gap-1 overflow-x-auto px-3 py-2 lg:px-1.5 lg:py-1.5"
        >
          {shots.map((shot) => (
            <CamButton key={shot.id} shot={shot} active={shot.id === active} />
          ))}
        </div>
        <p className="hidden shrink-0 border-l border-border px-3 type-readout text-xs text-muted-foreground xl:block">
          Keys 1 to {shots.length}
        </p>
      </div>
    </nav>
  )
}

/* ------------------------------------------------------------------ */
/* Viewfinder overlay                                                   */
/* ------------------------------------------------------------------ */

function Corners() {
  const corner = "absolute size-6 border-foreground/25"
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-3 z-20 sm:inset-5"
    >
      <span className={cn(corner, "top-0 left-0 border-t border-l")} />
      <span className={cn(corner, "top-0 right-0 border-t border-r")} />
      <span
        className={cn(corner, "bottom-14 left-0 border-b border-l lg:bottom-0")}
      />
      <span
        className={cn(
          corner,
          "right-0 bottom-14 border-r border-b lg:bottom-0"
        )}
      />
    </div>
  )
}

function Readout() {
  const active = useRig((s) => s.active)
  const freeLook = useRig((s) => s.freeLook)
  const shot = getShot(active)
  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed top-16 left-4 z-20 sm:left-6 lg:top-20 lg:right-10 lg:left-auto"
    >
      <p
        key={freeLook ? "free" : active}
        className="flex animate-cut items-baseline gap-2.5 rounded-sm bg-[rgb(6_10_24/0.6)] px-2 py-1 backdrop-blur-sm"
      >
        <span className="type-readout text-sm text-cyan">
          {freeLook ? "Free look" : `CAM ${shot.cam}`}
        </span>
        <span className="type-readout text-sm text-foreground/70">
          {freeLook ? "Drag to orbit" : shot.shotName}
        </span>
      </p>
    </div>
  )
}

function HoverTip() {
  const hovered = useRig((s) => s.hovered)
  const tip = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (tip.current) {
        tip.current.style.transform = `translate(${e.clientX + 16}px, ${e.clientY + 18}px)`
      }
    }
    window.addEventListener("pointermove", move, { passive: true })
    return () => window.removeEventListener("pointermove", move)
  }, [])

  const shot = hovered ? getShot(hovered) : null
  return (
    <div
      ref={tip}
      aria-hidden
      className={cn(
        "pointer-events-none fixed top-0 left-0 z-50 hidden rounded-md border border-border bg-popover/95 px-2.5 py-1.5 text-sm shadow-lg transition-opacity [@media(pointer:fine)]:block",
        shot ? "opacity-100" : "opacity-0"
      )}
    >
      {shot && (
        <span className="flex items-center gap-2">
          <RiCursorLine className="size-3.5 text-cyan" />
          Go to {shot.label}
        </span>
      )}
    </div>
  )
}

function FreeLookHint() {
  const freeLook = useRig((s) => s.freeLook)
  if (!freeLook) return null
  return (
    <div className="fixed inset-x-0 bottom-20 z-40 flex justify-center px-4 lg:bottom-24">
      <div className="flex max-w-md animate-cut items-center gap-3 rounded-lg border border-border bg-popover/95 py-2 pr-2 pl-4 text-sm shadow-xl backdrop-blur-md">
        <RiDragMove2Line className="size-4 shrink-0 text-cyan" />
        <p className="text-pretty text-foreground/85">
          Drag to look around. Tap an object to open its section.
        </p>
        <button
          type="button"
          onClick={() => rigStore.set({ freeLook: false })}
          className="inline-flex h-8 shrink-0 items-center gap-1 rounded-md bg-secondary px-2.5 font-medium transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          <RiCloseLine className="size-4" />
          Exit
        </button>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Wiring: scroll spy, anchors, keyboard, free look                     */
/* ------------------------------------------------------------------ */

function useRigWiring() {
  // Scroll spy: the section crossing the middle of the screen is live.
  useEffect(() => {
    const sections = shots
      .map((shot) => document.getElementById(shot.id))
      .filter((el): el is HTMLElement => Boolean(el))
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) rigStore.spy(entry.target.id)
        }
      },
      { rootMargin: "-50% 0px -50% 0px", threshold: 0 }
    )
    sections.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  // Mark the live section so its panel brackets light up.
  useEffect(() => {
    const mark = (id: string) => {
      document
        .querySelectorAll("[data-live]")
        .forEach((el) => el.removeAttribute("data-live"))
      document.getElementById(id)?.setAttribute("data-live", "")
    }
    mark(rigStore.get().active)
    return rigStore.subscribe((s, prev) => {
      if (s.active !== prev.active) mark(s.active)
    })
  }, [])

  // Same-page anchors (#about, /#about) cut straight to the camera
  // instead of flying through every shot in between.
  useEffect(() => {
    const click = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey
      )
        return
      const link = (e.target as Element).closest?.(
        "a[href*='#']"
      ) as HTMLAnchorElement | null
      if (!link) return
      const url = new URL(link.href, window.location.href)
      if (url.pathname !== window.location.pathname) return
      const id = url.hash.slice(1)
      if (!shots.some((shot) => shot.id === id)) return
      e.preventDefault()
      rigStore.goTo(id)
    }
    document.addEventListener("click", click)
    return () => document.removeEventListener("click", click)
  }, [])

  // Keyboard: 1–9 switch cameras, F toggles free look, Esc leaves it.
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const target = e.target as HTMLElement
      if (
        target.closest(
          "input, textarea, select, [contenteditable], [role=dialog]"
        )
      )
        return
      if (document.querySelector("[role=dialog]")) return
      const n = Number(e.key)
      if (n >= 1 && n <= shots.length) {
        rigStore.goTo(shots[n - 1].id)
      } else if (e.key === "f" || e.key === "F") {
        rigStore.set({ freeLook: !rigStore.get().freeLook, hovered: null })
      } else if (e.key === "Escape" && rigStore.get().freeLook) {
        rigStore.set({ freeLook: false })
      }
    }
    window.addEventListener("keydown", key)
    return () => window.removeEventListener("keydown", key)
  }, [])

  // Free look hides the page and locks scrolling.
  useEffect(() => {
    return rigStore.subscribe((s, prev) => {
      if (s.freeLook === prev.freeLook) return
      const html = document.documentElement
      const content = document.getElementById("rig-content")
      if (s.freeLook) {
        html.setAttribute("data-freelook", "")
        content?.setAttribute("inert", "")
      } else {
        html.removeAttribute("data-freelook")
        content?.removeAttribute("inert")
      }
    })
  }, [])
}

export function RigStage() {
  useRigWiring()

  return (
    <>
      <RigBackdrop />
      <Corners />
      <Readout />
      <HoverTip />
      <CamRail />
      <FreeLookHint />
    </>
  )
}
