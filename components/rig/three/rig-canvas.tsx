"use client"

import { useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Color, PointLight } from "three"

import { rigStore } from "@/lib/rig-store"
import { CameraRig } from "./camera-rig"
import {
  Chair,
  Desk,
  Headset,
  Keyboard,
  MainMonitor,
  Mouse,
  NeonSign,
  Phone,
  Room,
  SideMonitor,
  Tower,
  boot,
  power,
} from "./objects"
import { palette, rgbMaterials, setBrandColor } from "./palette"

const lightColor = new Color()

// Read before the first frame so the camera knows whether to fly in.
if (typeof window !== "undefined") {
  boot.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

/** Drives the shared RGB materials and marks the boot start. */
function Lighting() {
  const monitorLight = useRef<PointLight>(null)
  const deskLight = useRef<PointLight>(null)
  const frames = useRef(0)

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (boot.start < 0 && ++frames.current > 2) {
      boot.start = t
      rigStore.set({ ready: true })
    }
    const p = power(t, 0.3, 1)
    const phase = boot.reduced ? 0 : t * 0.08
    for (const { offset, material } of rgbMaterials) {
      setBrandColor(material.color, phase + offset, p)
    }
    if (monitorLight.current)
      monitorLight.current.intensity = 2.2 * power(t, 0.15, 0.5)
    if (deskLight.current) {
      deskLight.current.intensity = 3 * p
      deskLight.current.color.copy(setBrandColor(lightColor, phase + 0.22, 1))
    }
  })

  return (
    <>
      <hemisphereLight args={["#4a5fd0", "#04050c", 0.55]} />
      <ambientLight intensity={0.25} color="#2a3570" />
      <directionalLight
        position={[-2, 3, 3]}
        intensity={0.35}
        color="#8fa2ff"
      />
      <pointLight
        ref={monitorLight}
        position={[0, 1.05, 0.2]}
        color="#7fb4ff"
        distance={2.4}
        decay={2}
        intensity={0}
      />
      <pointLight
        ref={deskLight}
        position={[0, 0.55, -0.45]}
        distance={2.6}
        decay={2}
        intensity={0}
      />
      {/* Fill for the headset corner, so CAM 7 has something to see. */}
      <pointLight
        position={[-0.6, 1.25, 0.7]}
        color="#8fb8ff"
        distance={1.4}
        decay={2}
        intensity={1.1}
      />
    </>
  )
}

export default function RigCanvas() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      camera={{ fov: 36, position: [0.9, 2.3, 5.4], near: 0.05, far: 30 }}
      fallback={null}
    >
      <color attach="background" args={[palette.room]} />
      <fog attach="fog" args={[palette.room, 3.8, 9]} />
      <Lighting />
      <CameraRig />
      <Room />
      <Desk />
      <Chair />
      <MainMonitor />
      <SideMonitor />
      <Tower />
      <Keyboard />
      <Mouse />
      <Phone />
      <Headset />
      <NeonSign />
    </Canvas>
  )
}
