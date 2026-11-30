import { services as fallbackServices } from "@/data/services"
import { SERVICE_ICONS, type Service, type ServiceIcon } from "@/lib/types"

/**
 * The council manages the Student services list in the membership admin
 * console (Website services). This reads its public, cached list.
 */
const ADMIN_URL = (
  process.env.CICS_ADMIN_URL ?? "https://cics-membership-admin.vercel.app"
).replace(/\/$/, "")

/** How often the page asks the console for changes, in seconds. */
export const SERVICES_REVALIDATE = 60

function toService(raw: unknown): Service | null {
  if (!raw || typeof raw !== "object") return null
  const r = raw as Record<string, unknown>
  if (typeof r.id !== "string" || typeof r.title !== "string") return null
  const icon = SERVICE_ICONS.includes(r.icon as ServiceIcon)
    ? (r.icon as ServiceIcon)
    : "link"
  const href =
    typeof r.href === "string" && /^(\/|https?:\/\/)/.test(r.href)
      ? r.href
      : undefined
  return {
    id: r.id,
    title: r.title,
    description: typeof r.description === "string" ? r.description : "",
    icon,
    href,
  }
}

/**
 * Live services from the console. Falls back to the list in data/services.ts
 * only when the console can't be reached, so the section is never empty
 * because of an outage. An empty list from the console means none are live.
 */
export async function getServices(): Promise<Service[]> {
  try {
    const res = await fetch(`${ADMIN_URL}/api/v1/site/services`, {
      next: { revalidate: SERVICES_REVALIDATE },
      signal: AbortSignal.timeout(8000),
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const body: unknown = await res.json()
    const list = (body as { services?: unknown })?.services
    if (!Array.isArray(list)) throw new Error("Unexpected response")
    return list.map(toService).filter((s): s is Service => s !== null)
  } catch (error) {
    console.error("Couldn't load services from the admin console:", error)
    return fallbackServices
  }
}
