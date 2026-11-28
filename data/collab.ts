import type { Collab } from "@/lib/types"

/**
 * Collaboration partner shown in the header, the neon sign, the Nexus
 * section and the footer. Add `href` and `logo` (a file in /public) when
 * Nexus Innovators has them ready — every place that shows the partner
 * picks them up automatically.
 */
export const collab: Collab = {
  name: "Nexus Innovators",
  shortName: "Nexus",
  title: "Built together with Nexus Innovators",
  description:
    "This site is a joint project of the CICS Student Council and Nexus Innovators. Together we design, build, and maintain the college's online home and the student services that run on it.",
  pillars: [
    {
      title: "Design and build",
      description:
        "The interactive desk setup, the camera shots, and every page section were developed together.",
    },
    {
      title: "Student services",
      description:
        "New tools for the CICS community, from organization systems to event registration, are planned as shared projects.",
    },
    {
      title: "Open to contributors",
      description:
        "CICS students who want to help build the next feature can reach out to either team.",
    },
  ],
  credit: "In collaboration with",
  // href: "https://...",
  // logo: "/images/nexus-logo.png",
}
