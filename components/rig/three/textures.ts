import {
  CanvasTexture,
  ClampToEdgeWrapping,
  RepeatWrapping,
  SRGBColorSpace,
} from "three"

import { announcements, college, collab, programs } from "@/data"

type Draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => void

export function canvasTexture(w: number, h: number, draw: Draw) {
  const canvas = document.createElement("canvas")
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext("2d")!
  draw(ctx, w, h)
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = 4
  return {
    texture,
    redraw(next: Draw = draw) {
      ctx.clearRect(0, 0, w, h)
      next(ctx, w, h)
      texture.needsUpdate = true
    },
  }
}

/** Font stacks from next/font, read off the CSS variables on <html>. */
function font(weight: number, size: number, family: "sans" | "mono" = "sans") {
  const stack =
    getComputedStyle(document.documentElement)
      .getPropertyValue(family === "sans" ? "--font-sans" : "--font-mono")
      .trim() || (family === "sans" ? "sans-serif" : "monospace")
  return `${weight} ${size}px ${stack}`
}

function wrap(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
) {
  const words = text.split(" ")
  const lines: string[] = []
  let line = ""
  for (const word of words) {
    const test = line ? `${line} ${word}` : word
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line)
      line = word
      if (lines.length === maxLines) break
    } else {
      line = test
    }
  }
  if (lines.length < maxLines && line) lines.push(line)
  if (lines.length === maxLines && words.join(" ") !== lines.join(" ")) {
    lines[maxLines - 1] = lines[maxLines - 1].replace(/\s*\S*$/, "…")
  }
  return lines
}

/** Soft radial glow used for bias lighting and neon halos. */
let glow: CanvasTexture | null = null
export function glowTexture() {
  if (glow) return glow
  glow = canvasTexture(256, 256, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2)
    g.addColorStop(0, "rgba(255,255,255,0.9)")
    g.addColorStop(0.35, "rgba(255,255,255,0.35)")
    g.addColorStop(1, "rgba(255,255,255,0)")
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
  }).texture
  return glow
}

const screenCopy: Record<string, string> = {
  home: "Welcome to CICS",
  about: "About the college",
  programs: "BS Information Technology",
  services: "Student services",
  announcements: "Latest news",
  works: "Student works",
  officers: "Student Council",
  nexus: `CICS × ${collab.name}`,
  contact: "Join the CICS family",
}

/** Main monitor: shows the live section, redrawn on every camera cut. */
export function drawMainScreen(
  logo: HTMLImageElement | null,
  active: string
): Draw {
  return (ctx, w, h) => {
    const bg = ctx.createLinearGradient(0, 0, w, h)
    bg.addColorStop(0, "#0d1a52")
    bg.addColorStop(1, "#040820")
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, w, h)

    ctx.strokeStyle = "rgba(92,225,255,0.07)"
    ctx.lineWidth = 1
    for (let x = 0; x < w; x += 32) {
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, h)
      ctx.stroke()
    }
    for (let y = 0; y < h; y += 32) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(w, y)
      ctx.stroke()
    }

    // Everything is centred so a cropped close-up still reads.
    ctx.textAlign = "center"
    ctx.textBaseline = "alphabetic"
    if (logo) ctx.drawImage(logo, w / 2 - 44, 58, 88, 88)

    ctx.fillStyle = "#e6eaff"
    ctx.font = font(700, 64)
    const lines = wrap(
      ctx,
      screenCopy[active] ?? college.shortName,
      w * 0.62,
      2
    )
    const top = lines.length > 1 ? 222 : 252
    lines.forEach((line, i) => ctx.fillText(line, w / 2, top + i * 70))

    ctx.fillStyle = "rgba(230,234,255,0.6)"
    ctx.font = font(500, 24)
    ctx.fillText(college.name, w / 2, top + (lines.length - 1) * 70 + 52)
    ctx.textAlign = "left"

    // Shot progress along the bottom edge.
    const ids = Object.keys(screenCopy)
    const span = w * 0.5
    const segment = span / ids.length
    ids.forEach((id, i) => {
      ctx.fillStyle = id === active ? "#5ce1ff" : "rgba(92,225,255,0.18)"
      ctx.fillRect(w / 2 - span / 2 + i * segment, h - 42, segment - 6, 5)
    })
  }
}

/** Side monitor: the BSIT curriculum as a scrolling course list. */
export function sideScreenTexture() {
  const result = canvasTexture(512, 1024, (ctx, w, h) => {
    ctx.fillStyle = "#050a1f"
    ctx.fillRect(0, 0, w, h)
    let y = 28
    ctx.textBaseline = "top"
    const program = programs[0]
    for (const sem of program.curriculum) {
      if (!sem.courses.length) continue
      if (y > h - 60) break
      ctx.fillStyle = "#a78bfa"
      ctx.font = font(700, 22)
      ctx.fillText(`${sem.year}, ${sem.semester}`, 28, y)
      y += 36
      for (const course of sem.courses) {
        if (y > h - 30) break
        ctx.fillStyle = "#5ce1ff"
        ctx.font = font(600, 17, "mono")
        ctx.fillText(course.code.padEnd(11, " "), 28, y)
        ctx.fillStyle = "rgba(230,234,255,0.78)"
        ctx.font = font(500, 17)
        const title = wrap(ctx, course.title, 300, 1)[0]
        ctx.fillText(title, 150, y)
        ctx.fillStyle = "rgba(230,234,255,0.4)"
        ctx.font = font(500, 17, "mono")
        ctx.fillText(`${course.units}u`, w - 60, y)
        y += 28
      }
      y += 16
    }
  })
  result.texture.wrapS = ClampToEdgeWrapping
  result.texture.wrapT = RepeatWrapping
  return result
}

/** Phone lock screen with the three latest announcements. */
export function phoneScreenTexture() {
  return canvasTexture(400, 820, (ctx, w, h) => {
    const bg = ctx.createLinearGradient(0, 0, 0, h)
    bg.addColorStop(0, "#14205e")
    bg.addColorStop(1, "#050818")
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, w, h)

    const now = new Date()
    ctx.fillStyle = "#e6eaff"
    ctx.textAlign = "center"
    ctx.textBaseline = "top"
    ctx.font = font(300, 104)
    ctx.fillText(
      now.toLocaleTimeString("en-PH", {
        hour: "numeric",
        minute: "2-digit",
        hour12: false,
      }),
      w / 2,
      70
    )
    ctx.font = font(500, 22)
    ctx.fillStyle = "rgba(230,234,255,0.7)"
    ctx.fillText(
      now.toLocaleDateString("en-PH", {
        weekday: "long",
        month: "long",
        day: "numeric",
      }),
      w / 2,
      186
    )
    ctx.textAlign = "left"

    announcements.slice(0, 3).forEach((item, i) => {
      const top = 260 + i * 172
      ctx.fillStyle = "rgba(230,234,255,0.1)"
      ctx.beginPath()
      ctx.roundRect(22, top, w - 44, 156, 22)
      ctx.fill()
      ctx.fillStyle = "#5ce1ff"
      ctx.font = font(700, 18)
      ctx.fillText(`${college.shortName} · ${item.category}`, 44, top + 20)
      ctx.fillStyle = "#e6eaff"
      ctx.font = font(600, 22)
      wrap(ctx, item.title, w - 88, 2).forEach((line, j) =>
        ctx.fillText(line, 44, top + 50 + j * 30)
      )
      ctx.fillStyle = "rgba(230,234,255,0.55)"
      ctx.font = font(500, 17)
      ctx.fillText(item.date, 44, top + 118)
    })
  })
}

/** One line of the neon sign, drawn as glowing tube text. */
export function neonTexture(
  text: string,
  color: string,
  w: number,
  h: number,
  size: number
) {
  return canvasTexture(w, h, (ctx) => {
    ctx.textAlign = "center"
    ctx.textBaseline = "middle"
    ctx.font = font(700, size)
    ctx.lineJoin = "round"
    for (const [blur, alpha] of [
      [48, 0.9],
      [22, 1],
      [8, 1],
    ] as const) {
      ctx.shadowColor = color
      ctx.shadowBlur = blur
      ctx.globalAlpha = alpha
      ctx.strokeStyle = color
      ctx.lineWidth = size * 0.07
      ctx.strokeText(text, w / 2, h / 2)
    }
    ctx.shadowBlur = 0
    ctx.globalAlpha = 1
    ctx.strokeStyle = "rgba(255,255,255,0.85)"
    ctx.lineWidth = size * 0.022
    ctx.strokeText(text, w / 2, h / 2)
  })
}
