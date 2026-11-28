import type { Shot } from "@/lib/types"

/**
 * Each page section is filmed from its own camera on the 3D desk setup.
 * `position` is where the camera sits and `target` is where it looks,
 * both in scene units (1 unit ≈ 1 metre). The desk top is at y = 0.75.
 */
export const shots: Shot[] = [
  {
    id: "home",
    cam: 1,
    label: "Home",
    shotName: "Overview",
    position: [0.35, 1.6, 2.75],
    target: [0, 1.18, -0.25],
  },
  {
    id: "about",
    cam: 2,
    label: "About",
    shotName: "Main monitor",
    position: [0.3, 1.2, 1.12],
    target: [0.02, 1.07, -0.22],
  },
  {
    id: "programs",
    cam: 3,
    label: "Program",
    shotName: "Side monitor",
    position: [0.05, 1.32, 0.87],
    target: [-0.74, 1.1, -0.14],
  },
  {
    id: "services",
    cam: 4,
    label: "Services",
    shotName: "Tower",
    position: [0.58, 1.3, 1.32],
    target: [0.74, 0.98, -0.12],
  },
  {
    id: "announcements",
    cam: 5,
    label: "News",
    shotName: "Phone",
    position: [0.67, 1.24, 0.5],
    target: [0.64, 0.76, 0.2],
    mobilePull: 1.15,
  },
  {
    id: "works",
    cam: 6,
    label: "Works",
    shotName: "Keyboard",
    position: [-0.45, 1.12, 1.02],
    target: [0.02, 0.77, 0.2],
  },
  {
    id: "officers",
    cam: 7,
    label: "Officers",
    shotName: "Headset",
    position: [-0.42, 1.1, 0.98],
    target: [-0.8, 0.92, 0.26],
  },
  {
    id: "nexus",
    cam: 8,
    label: "Nexus",
    shotName: "Neon sign",
    position: [0.1, 1.5, 1.1],
    target: [0, 1.8, -0.6],
  },
  {
    id: "contact",
    cam: 9,
    label: "Contact",
    shotName: "Wide",
    position: [-1.3, 2.3, 2.6],
    target: [0.1, 0.98, -0.2],
  },
]

export const shotIds = shots.map((shot) => shot.id)

export function getShot(id: string) {
  return shots.find((shot) => shot.id === id) ?? shots[0]
}
