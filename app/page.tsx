import { RigHeader } from "@/components/rig/rig-header"
import { RigStage } from "@/components/rig/rig-stage"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Programs } from "@/components/programs"
import { Services } from "@/components/services"
import { Announcements } from "@/components/announcements"
import { Works } from "@/components/works"
import { Officers } from "@/components/officers"
import { Nexus } from "@/components/nexus"
import { Cta } from "@/components/cta"
import { Footer } from "@/components/footer"

/**
 * The page is a tour of a 3D desk setup. Every section has its own
 * camera (see data/shots.ts); scrolling, the camera buttons, number keys
 * and clicking objects in the scene all cut between them.
 */
export default function Page() {
  return (
    <div className="relative isolate min-h-svh overflow-x-clip">
      <RigStage />
      <RigHeader />
      {/* Click-through, so desk objects behind can be hovered and clicked;
          panels and the footer opt back in. */}
      <div id="rig-content" className="pointer-events-none relative z-10">
        <main>
          <Hero />
          <About />
          <Programs />
          <Services />
          <Announcements />
          <Works />
          <Officers />
          <Nexus />
          <Cta />
        </main>
        <Footer />
      </div>
    </div>
  )
}
