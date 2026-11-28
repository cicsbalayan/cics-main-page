"use client"

import { useEffect, useMemo, useRef, type ReactNode } from "react"
import { useFrame, type ThreeEvent } from "@react-three/fiber"
import {
  AdditiveBlending,
  Color,
  DoubleSide,
  Group,
  InstancedMesh,
  MeshBasicMaterial,
  Object3D,
  Vector3,
  type ColorRepresentation,
  type Texture,
  type Material,
} from "three"
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js"

import { rigStore } from "@/lib/rig-store"
import type { Vec3 } from "@/lib/types"
import { collab } from "@/data"
import { materials, palette, rgb, setBrandColor } from "./palette"
import {
  drawMainScreen,
  glowTexture,
  neonTexture,
  phoneScreenTexture,
  sideScreenTexture,
  canvasTexture,
} from "./textures"

/* ------------------------------------------------------------------ */
/* Boot sequence: screens and lights power on once the scene is ready  */
/* ------------------------------------------------------------------ */

export const boot = { start: -1, reduced: false }

/** 0 → 1 ramp for something that powers on `delay` s after boot. */
export function power(elapsed: number, delay: number, duration = 0.6) {
  if (boot.reduced) return 1
  if (boot.start < 0) return 0
  const t = Math.min(Math.max((elapsed - boot.start - delay) / duration, 0), 1)
  return t * t * (3 - 2 * t)
}

/* ------------------------------------------------------------------ */
/* Helpers                                                              */
/* ------------------------------------------------------------------ */

function useRounded(w: number, h: number, d: number, r = 0.008, segments = 3) {
  return useMemo(
    () => new RoundedBoxGeometry(w, h, d, segments, r),
    [w, h, d, r, segments]
  )
}

function Box({
  size,
  position,
  rotation,
  material,
  radius,
}: {
  size: Vec3
  position?: Vec3
  rotation?: Vec3
  material: Material
  radius?: number
}) {
  const geometry = useRounded(
    size[0],
    size[1],
    size[2],
    radius ?? Math.min(...size) * 0.25
  )
  return (
    <mesh
      geometry={geometry}
      material={material}
      position={position}
      rotation={rotation}
    />
  )
}

/** Additive glow card, used for light that spills onto the wall. */
function Glow({
  position,
  size,
  color,
  opacity = 0.6,
  rotation,
  rgbIndex,
  delay = 0.2,
}: {
  position: Vec3
  size: [number, number]
  color?: ColorRepresentation
  opacity?: number
  rotation?: Vec3
  rgbIndex?: number
  delay?: number
}) {
  const material = useMemo(
    () =>
      new MeshBasicMaterial({
        map: glowTexture(),
        color: color ?? "#ffffff",
        transparent: true,
        opacity: 0,
        blending: AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }),
    [color]
  )
  useFrame(({ clock }) => {
    material.setValues({
      opacity: opacity * power(clock.elapsedTime, delay, 1),
    })
    if (rgbIndex !== undefined) material.color.copy(rgb(rgbIndex).color)
  })
  return (
    <mesh
      position={position}
      rotation={rotation}
      material={material}
      raycast={noRaycast}
    >
      <planeGeometry args={size} />
    </mesh>
  )
}

const scaleTarget = new Vector3()
const noRaycast = () => null

/**
 * Wraps a desk object so it can be hovered and clicked to cut to its
 * camera. Its origin should sit at the object's base.
 */
function Hotspot({
  id,
  children,
  position,
  rotation,
  pivot = [0, 0, 0],
}: {
  id: string
  children: ReactNode
  position?: Vec3
  rotation?: Vec3
  /** Point the hover scale grows from, in the hotspot's local space. */
  pivot?: Vec3
}) {
  const ref = useRef<Group>(null)
  useFrame((_, dt) => {
    const group = ref.current
    if (!group) return
    const k = rigStore.get().hovered === id ? 1.03 : 1
    group.scale.lerp(scaleTarget.set(k, k, k), 1 - Math.exp(-12 * dt))
  })

  const over = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation()
    rigStore.set({ hovered: id })
    document.body.style.cursor = "pointer"
  }
  const out = () => {
    if (rigStore.get().hovered === id) rigStore.set({ hovered: null })
    document.body.style.cursor = ""
  }
  const click = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation()
    // A drag in free look should orbit, not navigate.
    if (e.delta > 6) return
    document.body.style.cursor = ""
    rigStore.goTo(id)
  }

  return (
    <group
      position={position}
      rotation={rotation}
      onPointerOver={over}
      onPointerOut={out}
      onClick={click}
    >
      <group ref={ref} position={pivot}>
        <group position={[-pivot[0], -pivot[1], -pivot[2]]}>{children}</group>
      </group>
    </group>
  )
}

/** Screen surface that fades up from black during boot. */
function useScreenMaterial(delay: number, map: Texture) {
  const material = useMemo(
    () => new MeshBasicMaterial({ map, color: "#000000", toneMapped: false }),
    [map]
  )
  useFrame(({ clock }) => {
    material.color.setScalar(power(clock.elapsedTime, delay, 0.5))
  })
  return material
}

/* ------------------------------------------------------------------ */
/* Room                                                                 */
/* ------------------------------------------------------------------ */

export function Room() {
  const slats = Array.from({ length: 9 }, (_, i) => i)
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} material={materials.floor}>
        <planeGeometry args={[14, 14]} />
      </mesh>
      <mesh position={[0, 2.5, -0.62]} material={materials.wall}>
        <planeGeometry args={[14, 5]} />
      </mesh>
      <mesh
        position={[-1.75, 2.5, 3]}
        rotation={[0, Math.PI / 2, 0]}
        material={materials.wall}
      >
        <planeGeometry args={[8, 5]} />
      </mesh>

      {/* Acoustic slats on the right of the wall */}
      <group position={[1.12, 1.62, -0.6]}>
        {slats.map((i) => (
          <Box
            key={i}
            size={[0.035, 0.95, 0.03]}
            position={[(i - 4) * 0.055, 0, 0.015]}
            material={materials.deskEdge}
            radius={0.006}
          />
        ))}
      </group>

      {/* Floating shelf, top left */}
      <group position={[-0.98, 1.5, -0.53]}>
        <Box size={[0.56, 0.022, 0.16]} material={materials.deskEdge} />
        {[0, 1, 2, 3].map((i) => (
          <Box
            key={i}
            size={[0.03, 0.17 + (i % 2) * 0.03, 0.12]}
            position={[-0.2 + i * 0.036, 0.1 + (i % 2) * 0.015, 0]}
            material={i === 2 ? materials.metal : materials.plastic}
            radius={0.004}
          />
        ))}
        {/* Trophy */}
        <mesh position={[0.08, 0.06, 0]} material={materials.metal}>
          <cylinderGeometry args={[0.035, 0.045, 0.03, 20]} />
        </mesh>
        <mesh position={[0.08, 0.14, 0]} material={materials.metal}>
          <cylinderGeometry args={[0.05, 0.02, 0.12, 20]} />
        </mesh>
        {/* Plant */}
        <mesh position={[0.2, 0.06, 0]} material={materials.plastic}>
          <cylinderGeometry args={[0.04, 0.032, 0.1, 18]} />
        </mesh>
        {[0, 1, 2, 3, 4].map((i) => (
          <mesh
            key={i}
            position={[
              0.2 + Math.cos(i * 1.3) * 0.02,
              0.16,
              Math.sin(i * 1.3) * 0.02,
            ]}
            rotation={[Math.sin(i) * 0.5, i, Math.cos(i * 2) * 0.5]}
          >
            <coneGeometry args={[0.022, 0.12, 6]} />
            <meshStandardMaterial color="#1f4a6b" roughness={0.8} />
          </mesh>
        ))}
        <Glow
          position={[0, -0.05, -0.07]}
          size={[0.9, 0.35]}
          rgbIndex={3}
          opacity={0.35}
        />
      </group>
    </group>
  )
}

/* ------------------------------------------------------------------ */
/* Desk and chair                                                       */
/* ------------------------------------------------------------------ */

export function Desk() {
  return (
    <group>
      <Box
        size={[1.9, 0.04, 0.78]}
        position={[0, 0.73, 0]}
        material={materials.desk}
        radius={0.012}
      />
      <Box
        size={[0.05, 0.71, 0.7]}
        position={[-0.9, 0.355, 0]}
        material={materials.deskEdge}
        radius={0.01}
      />
      <Box
        size={[0.05, 0.71, 0.7]}
        position={[0.9, 0.355, 0]}
        material={materials.deskEdge}
        radius={0.01}
      />
      <Box
        size={[1.75, 0.12, 0.02]}
        position={[0, 0.6, -0.3]}
        material={materials.deskEdge}
        radius={0.006}
      />

      {/* RGB strip along the front lip and behind the desk */}
      <mesh position={[0, 0.712, 0.392]} material={rgb(0)}>
        <boxGeometry args={[1.86, 0.006, 0.004]} />
      </mesh>
      <mesh position={[0, 0.7, -0.37]} material={rgb(1)}>
        <boxGeometry args={[1.8, 0.008, 0.008]} />
      </mesh>
      <Glow
        position={[0, 0.78, -0.615]}
        size={[2.8, 1.1]}
        rgbIndex={1}
        opacity={0.5}
        delay={0.1}
      />

      {/* Desk mat with a lit edge */}
      <mesh
        position={[0.05, 0.7515, 0.2]}
        rotation={[-Math.PI / 2, 0, 0]}
        material={rgb(2)}
      >
        <planeGeometry args={[0.97, 0.38]} />
      </mesh>
      <mesh position={[0.05, 0.753, 0.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.955, 0.365]} />
        <meshStandardMaterial color="#080c1d" roughness={0.9} />
      </mesh>
    </group>
  )
}

export function Chair() {
  return (
    <group position={[1.15, 0, 0.85]} rotation={[0, -0.9, 0]}>
      {[0, 1, 2, 3, 4].map((i) => (
        <Box
          key={i}
          size={[0.3, 0.03, 0.05]}
          position={[
            Math.cos((i / 5) * Math.PI * 2) * 0.15,
            0.06,
            Math.sin((i / 5) * Math.PI * 2) * 0.15,
          ]}
          rotation={[0, -(i / 5) * Math.PI * 2, 0]}
          material={materials.metal}
        />
      ))}
      <mesh position={[0, 0.27, 0]} material={materials.metal}>
        <cylinderGeometry args={[0.025, 0.03, 0.38, 14]} />
      </mesh>
      <Box
        size={[0.52, 0.08, 0.5]}
        position={[0, 0.48, 0]}
        material={materials.plastic}
        radius={0.03}
      />
      <Box
        size={[0.5, 0.78, 0.08]}
        position={[0, 0.92, -0.25]}
        rotation={[-0.12, 0, 0]}
        material={materials.plastic}
        radius={0.035}
      />
      <mesh
        position={[0, 0.92, -0.205]}
        rotation={[-0.12, 0, 0]}
        material={materials.amber}
      >
        <boxGeometry args={[0.012, 0.6, 0.004]} />
      </mesh>
    </group>
  )
}

/* ------------------------------------------------------------------ */
/* Monitors                                                             */
/* ------------------------------------------------------------------ */

export function MainMonitor() {
  const tex = useMemo(
    () => canvasTexture(1024, 446, drawMainScreen(null, rigStore.get().active)),
    []
  )
  const screen = useScreenMaterial(0.15, tex.texture)

  useEffect(() => {
    const logo = new Image()
    let loaded: HTMLImageElement | null = null
    const draw = () => tex.redraw(drawMainScreen(loaded, rigStore.get().active))
    logo.onload = () => {
      loaded = logo
      draw()
    }
    logo.src = "/cics_logo-removebg.png"
    document.fonts?.ready.then(draw)
    const unsubscribe = rigStore.subscribe((s, prev) => {
      if (s.active !== prev.active) draw()
    })
    return () => {
      unsubscribe()
      tex.texture.dispose()
    }
  }, [tex])

  return (
    <Hotspot id="about" pivot={[0, 0.75, -0.25]}>
      <group position={[0, 1.07, -0.22]}>
        <mesh material={screen} position={[0, 0, 0.0135]}>
          <planeGeometry args={[0.92, 0.4]} />
        </mesh>
        <Box
          size={[0.95, 0.43, 0.025]}
          material={materials.plastic}
          radius={0.006}
        />
        <Box
          size={[0.5, 0.26, 0.05]}
          position={[0, 0, -0.035]}
          material={materials.plastic}
          radius={0.02}
        />
        <mesh position={[0, -0.214, 0.013]} material={rgb(0)}>
          <boxGeometry args={[0.12, 0.003, 0.002]} />
        </mesh>
      </group>
      <Box
        size={[0.05, 0.3, 0.03]}
        position={[0, 0.9, -0.3]}
        material={materials.metal}
      />
      <Box
        size={[0.28, 0.012, 0.18]}
        position={[0, 0.756, -0.27]}
        material={materials.metal}
        radius={0.004}
      />
      <Glow
        position={[0, 1.1, -0.61]}
        size={[1.9, 1.1]}
        rgbIndex={0}
        opacity={0.55}
        delay={0.2}
      />
    </Hotspot>
  )
}

export function SideMonitor() {
  const tex = useMemo(() => sideScreenTexture(), [])
  const screen = useScreenMaterial(0.35, tex.texture)

  useEffect(() => {
    // Show the top 55% of the list first (UVs start at the bottom).
    tex.texture.repeat.set(1, 0.55)
    tex.texture.offset.set(0, 0.45)
    document.fonts?.ready.then(() => tex.redraw())
    return () => tex.texture.dispose()
  }, [tex])

  // Course list scrolls slowly, like a terminal tailing a log.
  useFrame((_, dt) => {
    if (!boot.reduced)
      tex.texture.offset.setY(tex.texture.offset.y - dt * 0.018)
  })

  return (
    <Hotspot
      id="programs"
      position={[-0.74, 0, -0.14]}
      rotation={[0, 0.5, 0]}
      pivot={[0, 0.75, 0]}
    >
      <group position={[0, 1.1, 0]}>
        <mesh material={screen} position={[0, 0, 0.0135]}>
          <planeGeometry args={[0.33, 0.58]} />
        </mesh>
        <Box
          size={[0.35, 0.6, 0.025]}
          material={materials.plastic}
          radius={0.006}
        />
        <Box
          size={[0.16, 0.22, 0.04]}
          position={[0, 0, -0.03]}
          material={materials.plastic}
          radius={0.015}
        />
      </group>
      <Box
        size={[0.04, 0.2, 0.025]}
        position={[0, 0.85, -0.05]}
        material={materials.metal}
      />
      <Box
        size={[0.2, 0.012, 0.16]}
        position={[0, 0.756, -0.04]}
        material={materials.metal}
        radius={0.004}
      />
    </Hotspot>
  )
}

/* ------------------------------------------------------------------ */
/* PC tower                                                             */
/* ------------------------------------------------------------------ */

function Fan({
  position,
  rgbIndex,
  size = 0.12,
}: {
  position: Vec3
  rgbIndex: number
  size?: number
}) {
  const blades = useRef<Group>(null)
  useFrame((_, dt) => {
    if (blades.current && !boot.reduced) blades.current.rotation.z -= dt * 9
  })
  return (
    <group position={position}>
      <mesh material={rgb(rgbIndex)}>
        <torusGeometry args={[size * 0.45, size * 0.035, 8, 40]} />
      </mesh>
      <group ref={blades}>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <mesh
            key={i}
            rotation={[0, 0, (i / 7) * Math.PI * 2]}
            position={[0, 0, -0.002]}
            material={materials.plastic}
          >
            <boxGeometry args={[size * 0.08, size * 0.38, 0.004]} />
          </mesh>
        ))}
      </group>
      <mesh material={materials.metal} position={[0, 0, 0.002]}>
        <circleGeometry args={[size * 0.12, 20]} />
      </mesh>
    </group>
  )
}

export function Tower() {
  const W = 0.22
  const H = 0.46
  const D = 0.44
  const light = useRef<import("three").PointLight>(null)
  useFrame(({ clock }) => {
    if (!light.current) return
    light.current.intensity = 0.35 * power(clock.elapsedTime, 0.45)
    light.current.color.copy(rgb(2).color)
  })

  return (
    <Hotspot
      id="services"
      position={[0.76, 0.75, -0.12]}
      rotation={[0, 0.5, 0]}
    >
      <group position={[0, H / 2, 0]}>
        {/* Shell: right side, top, bottom, back. Left side is glass. */}
        <Box
          size={[0.012, H, D]}
          position={[W / 2, 0, 0]}
          material={materials.plastic}
          radius={0.004}
        />
        <Box
          size={[W, 0.012, D]}
          position={[0, H / 2, 0]}
          material={materials.plastic}
          radius={0.004}
        />
        <Box
          size={[W, 0.012, D]}
          position={[0, -H / 2, 0]}
          material={materials.plastic}
          radius={0.004}
        />
        <Box
          size={[W, H, 0.012]}
          position={[0, 0, -D / 2]}
          material={materials.plastic}
          radius={0.004}
        />
        <Box
          size={[W, H, 0.014]}
          position={[0, 0, D / 2]}
          material={materials.deskEdge}
          radius={0.004}
        />
        <mesh
          position={[-W / 2, 0, 0]}
          rotation={[0, -Math.PI / 2, 0]}
          material={materials.glass}
        >
          <planeGeometry args={[D - 0.01, H - 0.01]} />
        </mesh>

        {/* Front fans */}
        <Fan position={[0, 0.135, D / 2 + 0.009]} rgbIndex={0} />
        <Fan position={[0, 0, D / 2 + 0.009]} rgbIndex={1} />
        <Fan position={[0, -0.135, D / 2 + 0.009]} rgbIndex={2} />

        {/* Inside, seen through the glass */}
        <mesh position={[W / 2 - 0.01, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
          <planeGeometry args={[D - 0.05, H - 0.05]} />
          <meshStandardMaterial
            color="#080b1c"
            roughness={0.85}
            side={DoubleSide}
          />
        </mesh>
        {/* PSU shroud */}
        <Box
          size={[W - 0.03, 0.09, D - 0.03]}
          position={[0.004, -H / 2 + 0.05, 0]}
          material={materials.plastic}
          radius={0.004}
        />
        <mesh
          position={[-W / 2 + 0.018, -H / 2 + 0.05, 0.05]}
          rotation={[0, -Math.PI / 2, 0]}
          material={rgb(0)}
        >
          <planeGeometry args={[0.16, 0.004]} />
        </mesh>
        {/* CPU pump */}
        <group
          position={[W / 2 - 0.02, 0.08, -0.05]}
          rotation={[0, -Math.PI / 2, 0]}
        >
          <mesh material={rgb(3)}>
            <torusGeometry args={[0.035, 0.005, 8, 32]} />
          </mesh>
          <mesh
            material={materials.metal}
            position={[0, 0, -0.008]}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <cylinderGeometry args={[0.032, 0.032, 0.016, 24]} />
          </mesh>
        </group>
        {/* RAM */}
        {[0, 1, 2, 3].map((i) => (
          <group key={i} position={[W / 2 - 0.03, 0.08, 0.035 + i * 0.013]}>
            <Box
              size={[0.03, 0.09, 0.006]}
              material={materials.metal}
              radius={0.002}
            />
            <mesh
              position={[-0.0155, 0, 0]}
              rotation={[0, -Math.PI / 2, 0]}
              material={rgb(i)}
            >
              <planeGeometry args={[0.006, 0.085]} />
            </mesh>
          </group>
        ))}
        {/* GPU with a lit spine facing the glass */}
        <Box
          size={[0.13, 0.05, 0.3]}
          position={[W / 2 - 0.075, -0.06, 0.01]}
          material={materials.metal}
          radius={0.005}
        />
        <mesh
          position={[W / 2 - 0.141, -0.06, 0.01]}
          rotation={[0, -Math.PI / 2, 0]}
          material={rgb(1)}
        >
          <planeGeometry args={[0.26, 0.008]} />
        </mesh>
        {/* Rear exhaust */}
        <group rotation={[0, Math.PI, 0]}>
          <Fan position={[0, 0.1, D / 2 - 0.012]} rgbIndex={3} size={0.1} />
        </group>
        <pointLight
          ref={light}
          position={[0, 0, 0]}
          distance={0.7}
          decay={2}
          intensity={0}
        />
      </group>
    </Hotspot>
  )
}

/* ------------------------------------------------------------------ */
/* Keyboard, mouse, phone, headset                                      */
/* ------------------------------------------------------------------ */

const KEY_COLS = 15
const KEY_ROWS = 5
const PITCH = 0.028
const keyDummy = new Object3D()
const keyColor = new Color()

export function Keyboard() {
  const caps = useRef<InstancedMesh>(null)
  const legends = useRef<InstancedMesh>(null)
  const capGeometry = useRounded(0.024, 0.012, 0.024, 0.003, 2)

  useEffect(() => {
    let i = 0
    for (let r = 0; r < KEY_ROWS; r++) {
      for (let c = 0; c < KEY_COLS; c++) {
        const x = (c - (KEY_COLS - 1) / 2) * PITCH
        const z = (r - (KEY_ROWS - 1) / 2) * PITCH
        keyDummy.position.set(x, 0.022, z)
        keyDummy.rotation.set(0, 0, 0)
        keyDummy.updateMatrix()
        caps.current?.setMatrixAt(i, keyDummy.matrix)
        keyDummy.position.set(x, 0.0285, z)
        keyDummy.rotation.set(-Math.PI / 2, 0, 0)
        keyDummy.updateMatrix()
        legends.current?.setMatrixAt(i, keyDummy.matrix)
        i++
      }
    }
    if (caps.current) caps.current.instanceMatrix.needsUpdate = true
    if (legends.current) legends.current.instanceMatrix.needsUpdate = true
  }, [])

  useFrame(({ clock }) => {
    const mesh = legends.current
    if (!mesh) return
    const t = clock.elapsedTime
    const p = power(t, 0.55, 0.8)
    let i = 0
    for (let r = 0; r < KEY_ROWS; r++) {
      for (let c = 0; c < KEY_COLS; c++) {
        // A wave rolls left to right; during boot it lights key by key.
        const lit = boot.reduced
          ? 1
          : Math.min(Math.max(p * (KEY_COLS + 4) - c, 0), 1)
        setBrandColor(
          keyColor,
          (boot.reduced ? 0 : t * 0.12) - c * 0.03 - r * 0.015,
          lit
        )
        mesh.setColorAt(i++, keyColor)
      }
    }
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
  })

  return (
    <Hotspot id="works" position={[0, 0.75, 0.2]}>
      <Box
        size={[0.45, 0.018, 0.155]}
        position={[0, 0.009, 0]}
        material={materials.metal}
        radius={0.006}
      />
      <mesh
        position={[0, 0.0185, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        material={rgb(3)}
      >
        <planeGeometry args={[0.43, 0.14]} />
      </mesh>
      <instancedMesh
        ref={caps}
        args={[capGeometry, materials.keycap, KEY_COLS * KEY_ROWS]}
      />
      <instancedMesh
        ref={legends}
        args={[undefined, undefined, KEY_COLS * KEY_ROWS]}
      >
        <planeGeometry args={[0.009, 0.009]} />
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>
    </Hotspot>
  )
}

export function Mouse() {
  return (
    <group position={[0.31, 0.753, 0.22]}>
      <mesh
        scale={[0.032, 0.018, 0.055]}
        position={[0, 0.012, 0]}
        material={materials.plastic}
      >
        <sphereGeometry args={[1, 24, 16]} />
      </mesh>
      <mesh
        position={[0, 0.026, -0.03]}
        rotation={[0.3, 0, 0]}
        material={rgb(0)}
      >
        <boxGeometry args={[0.004, 0.003, 0.018]} />
      </mesh>
    </group>
  )
}

export function Phone() {
  const tex = useMemo(() => phoneScreenTexture(), [])
  const screen = useScreenMaterial(0.7, tex.texture)
  useEffect(() => {
    document.fonts?.ready.then(() => tex.redraw())
    return () => tex.texture.dispose()
  }, [tex])

  return (
    <Hotspot
      id="announcements"
      position={[0.64, 0.75, 0.2]}
      rotation={[0, -0.35, 0]}
    >
      <mesh position={[0, 0.004, 0]} material={materials.plastic}>
        <cylinderGeometry args={[0.055, 0.058, 0.008, 40]} />
      </mesh>
      <mesh
        position={[0, 0.0085, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        material={rgb(2)}
      >
        <ringGeometry args={[0.053, 0.057, 40]} />
      </mesh>
      <Box
        size={[0.078, 0.009, 0.16]}
        position={[0, 0.013, 0]}
        material={materials.metal}
        radius={0.004}
      />
      <mesh
        position={[0, 0.0178, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        material={screen}
      >
        <planeGeometry args={[0.072, 0.152]} />
      </mesh>
    </Hotspot>
  )
}

export function Headset() {
  return (
    <Hotspot
      id="officers"
      position={[-0.8, 0.75, 0.26]}
      rotation={[0, 0.55, 0]}
    >
      <mesh position={[0, 0.006, 0]} material={materials.metal}>
        <cylinderGeometry args={[0.055, 0.06, 0.012, 32]} />
      </mesh>
      <mesh
        position={[0, 0.013, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        material={materials.amber}
      >
        <ringGeometry args={[0.05, 0.054, 40]} />
      </mesh>
      <mesh position={[0, 0.14, 0]} material={materials.metal}>
        <cylinderGeometry args={[0.007, 0.009, 0.26, 12]} />
      </mesh>
      <Box
        size={[0.06, 0.012, 0.035]}
        position={[0, 0.272, 0]}
        material={materials.metal}
        radius={0.004}
      />
      {/* Headband */}
      <mesh position={[0, 0.2, 0]} material={materials.plastic}>
        <torusGeometry args={[0.082, 0.011, 10, 40, Math.PI]} />
      </mesh>
      {/* Ear cups */}
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 0.086, 0.175, 0]}>
          <mesh rotation={[0, 0, Math.PI / 2]} material={materials.plastic}>
            <cylinderGeometry args={[0.042, 0.042, 0.03, 28]} />
          </mesh>
          <mesh
            position={[side * 0.0155, 0, 0]}
            rotation={[0, (side * Math.PI) / 2, 0]}
            material={rgb(side > 0 ? 0 : 2)}
          >
            <ringGeometry args={[0.03, 0.036, 32]} />
          </mesh>
        </group>
      ))}
    </Hotspot>
  )
}

/* ------------------------------------------------------------------ */
/* Neon sign: CICS × Nexus Innovators                                   */
/* ------------------------------------------------------------------ */

export function NeonSign() {
  const cics = useMemo(
    () => neonTexture("CICS", palette.cyan, 1024, 320, 220),
    []
  )
  const nexus = useMemo(
    () => neonTexture(`× ${collab.name}`, palette.amber, 1400, 220, 120),
    []
  )
  const cicsMat = useMemo(
    () =>
      new MeshBasicMaterial({
        map: cics.texture,
        transparent: true,
        depthWrite: false,
        toneMapped: false,
        opacity: 0,
      }),
    [cics]
  )
  const nexusMat = useMemo(
    () =>
      new MeshBasicMaterial({
        map: nexus.texture,
        transparent: true,
        depthWrite: false,
        toneMapped: false,
        opacity: 0,
      }),
    [nexus]
  )
  const light = useRef<import("three").PointLight>(null)

  useEffect(() => {
    document.fonts?.ready.then(() => {
      cics.redraw()
      nexus.redraw()
    })
    return () => {
      cics.texture.dispose()
      nexus.texture.dispose()
    }
  }, [cics, nexus])

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    cicsMat.setValues({ opacity: power(t, 0.9, 0.15) })
    // The Nexus tube flickers twice before it holds, like a cold neon.
    const p = power(t, 1.25, 0.1)
    const since = t - boot.start - 1.25
    const dim =
      !boot.reduced &&
      ((since > 0.12 && since < 0.25) || (since > 0.42 && since < 0.55))
    const lit = p * (dim ? 0.15 : 1)
    nexusMat.setValues({ opacity: lit })
    if (light.current) light.current.intensity = 1.6 * lit
  })

  return (
    <Hotspot id="nexus" position={[0, 1.8, -0.6]}>
      <Box
        size={[1.05, 0.44, 0.012]}
        position={[0, 0, 0.008]}
        material={materials.glass}
        radius={0.004}
      />
      <mesh position={[0, 0.075, 0.02]} material={cicsMat}>
        <planeGeometry args={[0.64, 0.2]} />
      </mesh>
      <mesh position={[0, -0.11, 0.02]} material={nexusMat}>
        <planeGeometry args={[0.9, 0.1414]} />
      </mesh>
      <Glow
        position={[0, 0.07, 0.004]}
        size={[1.3, 0.6]}
        color={palette.cyan}
        opacity={0.35}
        delay={0.9}
      />
      <Glow
        position={[0, -0.12, 0.004]}
        size={[1.5, 0.45]}
        color={palette.amber}
        opacity={0.3}
        delay={1.3}
      />
      <pointLight
        ref={light}
        position={[0, -0.1, 0.35]}
        color={palette.amber}
        distance={1.6}
        decay={2}
        intensity={0}
      />
    </Hotspot>
  )
}
