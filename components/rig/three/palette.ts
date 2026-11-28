import { Color, MeshBasicMaterial, MeshStandardMaterial } from "three"

/** Scene colours. Mirrors the CSS tokens in app/globals.css. */
export const palette = {
  room: "#060a18",
  wall: "#0b1128",
  floor: "#070b1b",
  desk: "#0e1329",
  deskEdge: "#161d3d",
  plastic: "#0c1022",
  metal: "#1c2448",
  cobalt: "#3a5bff",
  cyan: "#5ce1ff",
  violet: "#8b5cf6",
  amber: "#ffb547",
  screenOff: "#02040b",
} as const

/**
 * The RGB lighting stays inside the CICS brand band — cyan through cobalt
 * to violet — so amber can belong to Nexus Innovators alone.
 */
export function brandHue(u: number) {
  const wave = 0.5 + 0.5 * Math.sin(u * Math.PI * 2)
  return (190 + wave * 95) / 360
}

export function setBrandColor(target: Color, u: number, power = 1) {
  target.setHSL(brandHue(u), 0.95, 0.6)
  target.multiplyScalar(power)
  return target
}

/** Shared, frame-driven RGB materials. Each has its own phase offset. */
export const rgbMaterials = [0, 0.22, 0.45, 0.68].map((offset) => ({
  offset,
  material: new MeshBasicMaterial({ toneMapped: false }),
}))

export const rgb = (index: number) =>
  rgbMaterials[index % rgbMaterials.length].material

export const materials = {
  desk: new MeshStandardMaterial({
    color: palette.desk,
    roughness: 0.55,
    metalness: 0.25,
  }),
  deskEdge: new MeshStandardMaterial({
    color: palette.deskEdge,
    roughness: 0.4,
    metalness: 0.5,
  }),
  plastic: new MeshStandardMaterial({
    color: palette.plastic,
    roughness: 0.45,
    metalness: 0.3,
  }),
  metal: new MeshStandardMaterial({
    color: palette.metal,
    roughness: 0.3,
    metalness: 0.8,
  }),
  wall: new MeshStandardMaterial({ color: palette.wall, roughness: 0.95 }),
  floor: new MeshStandardMaterial({
    color: palette.floor,
    roughness: 0.75,
    metalness: 0.15,
  }),
  keycap: new MeshStandardMaterial({
    color: "#111733",
    roughness: 0.5,
    metalness: 0.2,
  }),
  glass: new MeshStandardMaterial({
    color: "#7d8cff",
    roughness: 0.05,
    metalness: 0.9,
    transparent: true,
    opacity: 0.1,
    depthWrite: false,
  }),
  amber: new MeshBasicMaterial({ color: palette.amber, toneMapped: false }),
  cyan: new MeshBasicMaterial({ color: palette.cyan, toneMapped: false }),
  white: new MeshBasicMaterial({ color: "#dfe6ff", toneMapped: false }),
}
