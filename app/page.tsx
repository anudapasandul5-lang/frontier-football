import { Closing } from "@/components/acts/Closing";
import { Hero } from "@/components/acts/Hero";
import { Numbers } from "@/components/acts/Numbers";
import { Partners } from "@/components/acts/Partners";
import { Ways } from "@/components/acts/Story";
import { WhoWeAre } from "@/components/acts/WhoWeAre";
import { Interactions } from "@/components/motion/Interactions";
import { Intro } from "@/components/motion/Intro";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { Footer } from "@/components/primitives/Footer";
import { Nav } from "@/components/primitives/Nav";

// Option K "Studio" (owner, 2026-11-30), final round: Who We Are, Milestones, the
// three ways in (no about line), Partners, then Sunday Socials. The previous
// order (Who We Are, Milestones, Competitions, Events, Partners, Closing) is in git.
export default function Home() {
  return (
    <>
      {/* Loading screen until the 3D hero draws, so the still ball never sits frozen (owner, 2026-12-02). */}
      <Intro />
      <SmoothScroll />
      <Nav crestPriority />
      {/* data-still: only the hero and Milestones (#numbers) animate on Home; no section
          transitions (owner, 2026-11-28). MotionGate and the photo drift skip the rest. */}
      <main data-still>
        <Hero />
        <WhoWeAre />
        <Numbers />
        <Ways />
        {/* No buttons here: the story columns already offer Partner with us and Play with us. */}
        <Partners cta={false} />
        <Closing />
      </main>
      <Footer />
      <Interactions />
    </>
  );
}
