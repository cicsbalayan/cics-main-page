"use client"

import { useEffect, useMemo, useRef } from "react"
import { useFrame, useThree } from "@react-three/fiber"
import { PerspectiveCamera, Vector3 } from "three"
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js"

import { getShot, shots } from "@/data/shots"
import { rigStore } from "@/lib/rig-store"
import { boot } from "./objects"

const desiredPos = new Vector3()
const desiredLook = new Vector3()
const shotPos = new Vector3()

/**
 * Flies the camera between shots. Normal mode: eases toward the active
 * section's shot, with a little pointer parallax. Free look: hands the
 * camera to OrbitControls so the viewer can drag around the desk.
 */
export function CameraRig() {
  const camera = useThree((s) => s.camera) as PerspectiveCamera
  const gl = useThree((s) => s.gl)
  const size = useThree((s) => s.size)

  const look = useMemo(() => new Vector3(...shots[0].target), [])
  const offset = useRef({ x: 0, y: 0 })
  const pointer = useRef({ x: 0, y: 0 })
  const controls = useMemo(() => {
    const c = new OrbitControls(camera)
    c.enableDamping = true
    c.dampingFactor = 0.08
    c.enablePan = false
    c.minDistance = 0.35
    c.maxDistance = 3.4
    c.maxPolarAngle = Math.PI * 0.53
    c.rotateSpeed = 0.7
    c.enabled = false
    return c
  }, [camera])

  // Start far back and dolly in, unless motion is reduced.
  useEffect(() => {
    const first = getShot(rigStore.get().active)
    if (boot.reduced) camera.position.set(...first.position)
    else camera.position.set(0.9, 2.3, 5.4)
    look.set(...first.target)
    camera.lookAt(look)
  }, [camera, look])

  useEffect(() => {
    const unsubscribe = rigStore.subscribe((s, prev) => {
      if (s.freeLook === prev.freeLook) return
      if (s.freeLook) {
        controls.target.copy(look)
        controls.connect(gl.domElement)
        controls.enabled = true
      } else {
        controls.enabled = false
        controls.disconnect()
      }
    })
    return () => {
      unsubscribe()
      controls.dispose()
    }
  }, [controls, gl, look])

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return
    const move = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener("pointermove", move, { passive: true })
    return () => window.removeEventListener("pointermove", move)
  }, [])

  // Wider lens on portrait screens so close-ups still fit.
  const get = useThree((s) => s.get)
  useEffect(() => {
    const aspect = size.width / size.height
    const lens = get().camera as PerspectiveCamera
    lens.fov = aspect < 1 ? 52 : aspect < 1.4 ? 44 : 36
    lens.updateProjectionMatrix()
  }, [get, size])

  useFrame(({ clock }, dt) => {
    const state = rigStore.get()
    const step = Math.min(dt, 0.1)
    const ease = boot.reduced ? 1 : 1 - Math.exp(-2.4 * step)

    // Shift the frame so the subject sits beside the page panel:
    // right of it on desktop, above it on phones.
    const { width: w, height: h } = size
    const aspect = w / h
    const wantX = state.freeLook ? 0 : w >= 1024 ? -0.2 * w : 0
    const wantY = state.freeLook
      ? 0
      : w < 1024
        ? (aspect < 1 ? 0.2 : 0.14) * h
        : 0
    offset.current.x +=
      (wantX - offset.current.x) * (boot.reduced ? 1 : 1 - Math.exp(-4 * step))
    offset.current.y +=
      (wantY - offset.current.y) * (boot.reduced ? 1 : 1 - Math.exp(-4 * step))
    camera.setViewOffset(w, h, offset.current.x, offset.current.y, w, h)

    if (state.freeLook) {
      controls.update(step)
      look.copy(controls.target)
      return
    }

    const shot = getShot(state.active)
    desiredLook.set(...shot.target)
    shotPos.set(...shot.position)

    // Pull back on narrow screens so the subject still fits the frame.
    const pull =
      aspect < 1
        ? (shot.mobilePull ?? Math.min(1.85, 0.82 / aspect))
        : aspect < 1.4
          ? 1.2
          : 1
    desiredPos
      .copy(shotPos)
      .sub(desiredLook)
      .multiplyScalar(pull)
      .add(desiredLook)

    if (!boot.reduced) {
      const distance = desiredPos.distanceTo(desiredLook)
      const t = clock.elapsedTime
      desiredPos.x +=
        pointer.current.x * 0.05 * distance +
        Math.sin(t * 0.5) * 0.006 * distance
      desiredPos.y +=
        -pointer.current.y * 0.03 * distance +
        Math.sin(t * 0.37) * 0.004 * distance
    }

    if (boot.start < 0 && !boot.reduced) return
    camera.position.lerp(desiredPos, ease)
    look.lerp(desiredLook, ease)
    camera.lookAt(look)
  })

  return null
}
