import type { Service } from "@/lib/types"

/**
 * Fallback only. The live list is managed in the membership admin console
 * (Website services) and loaded by lib/services.ts; this copy shows only
 * when the console can't be reached. No need to edit it to add a service.
 */
export const services: Service[] = [
  {
    id: "service-1",
    title: "Guide Gave Me You!",
    description:
      "A dedicated support system for students, providing guidance and assistance throughout their academic journey.",
    icon: "support",
    href: "https://guide-gave-me-you.vercel.app",
  },
  {
    id: "service-2",
    title: "Membership Application",
    description:
      "Apply for CICS membership through the CICS Membership app for Android and iPhone. Open to every CICS student for a ₱50 membership fee.",
    icon: "enrollment",
    href: "/membership",
  },
  {
    id: "service-3",
    title: "Project C.L.E.A.R",
    description:
      "A transparent and efficient system for managing student funds and expenses, ensuring clarity and accountability.",
    icon: "library",
    href: "https://cics-project-clear.vercel.app",
  },
  {
    id: "service-4",
    title: "Dp Blast Generator",
    description:
      "Put your photo in your organization's official frame and get a ready-to-post caption for campus events and campaigns.",
    icon: "photo",
    href: "https://db-blast-generator.vercel.app",
  },
]
