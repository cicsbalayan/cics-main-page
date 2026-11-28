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
    "Nexus Innovators is an organization of CICS students who banded together to innovate technology alongside each other. Its members take on problems from the classroom and campus to outside events like hackathons.",
  pillars: [
    {
      title: "Academics",
      description:
        "Problems CICS students run into in their courses and studies.",
    },
    {
      title: "Campus",
      description: "Challenges in campus life and the CICS community.",
    },
    {
      title: "Hackathons and beyond",
      description: "Competitions and tech events outside the university.",
    },
  ],
  credit: "In collaboration with",
  // href: "https://...",
  // logo: "/images/nexus-logo.png",
}
