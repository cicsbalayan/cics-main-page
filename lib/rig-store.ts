"use client"

import { useSyncExternalStore } from "react"

import { shotIds } from "@/data/shots"

/**
 * Tiny external store shared by the DOM (scroll position, camera buttons)
 * and the WebGL scene (camera moves, hover states). The 3D side reads it
 * every frame via `rigStore.get()` so it never causes React re-renders.
 */
export type RigState = {
  /** Section whose camera is live. */
  active: string
  /** Free look: page content is hidden and the viewer orbits the desk. */
  freeLook: boolean
  /** Object under the pointer in the 3D scene, as a section id. */
  hovered: string | null
  /** The WebGL scene has mounted and drawn its first frame. */
  ready: boolean
}

type Listener = (state: RigState, prev: RigState) => void

let state: RigState = {
  active: shotIds[0],
  freeLook: false,
  hovered: null,
  ready: false,
}

const listeners = new Set<Listener>()

/** While a camera button scroll is in flight, ignore scroll-spy updates. */
let lockUntil = 0
let releaseJump: AbortController | null = null

/** The section crossing the vertical middle of the viewport. */
function sectionAtCenter() {
  const mid = window.innerHeight / 2
  for (const id of shotIds) {
    const rect = document.getElementById(id)?.getBoundingClientRect()
    if (rect && rect.top <= mid && rect.bottom > mid) return id
  }
  return null
}

export const rigStore = {
  get: () => state,
  set(patch: Partial<RigState>) {
    const prev = state
    const next = { ...state, ...patch }
    if (
      next.active === prev.active &&
      next.freeLook === prev.freeLook &&
      next.hovered === prev.hovered &&
      next.ready === prev.ready
    ) {
      return
    }
    state = next
    listeners.forEach((listener) => listener(state, prev))
  },
  subscribe(listener: Listener) {
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  },
  /** Called by the scroll spy. Skipped while a jump is scrolling. */
  spy(id: string) {
    if (performance.now() < lockUntil) return
    rigStore.set({ active: id })
  },
  /** Cut to a camera and scroll its section into view. */
  goTo(id: string) {
    const el = document.getElementById(id)
    if (!el) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    releaseJump?.abort()
    const jump = new AbortController()
    releaseJump = jump
    lockUntil = performance.now() + 1600
    rigStore.set({ active: id, freeLook: false, hovered: null })
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" })

    const release = () => {
      if (jump.signal.aborted) return
      jump.abort()
      lockUntil = 0
      const centered = sectionAtCenter()
      if (centered) rigStore.set({ active: centered })
    }
    window.addEventListener("scrollend", release, { signal: jump.signal })
    window.setTimeout(release, 1600)
  },
}

const serverSnapshot = state

export function useRig<T>(selector: (state: RigState) => T): T {
  return useSyncExternalStore(
    rigStore.subscribe,
    () => selector(rigStore.get()),
    () => selector(serverSnapshot)
  )
}
