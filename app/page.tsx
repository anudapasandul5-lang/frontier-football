import { Closing } from "@/components/acts/Closing";
import { Hero } from "@/components/acts/Hero";
import { Numbers } from "@/components/acts/Numbers";
import { Partners } from "@/components/acts/Partners";
import { Manifesto, Story } from "@/components/acts/Story";
import { Interactions } from "@/components/motion/Interactions";
import { Intro } from "@/components/motion/Intro";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { Footer } from "@/components/primitives/Footer";
import { Nav } from "@/components/primitives/Nav";

// Option K "Studio" (owner, 2026-11-30): the story in whole photos with the three
// ways in, Milestones, one big line, Partners, then Sunday Socials. The previous
// order (Who We Are, Milestones, Competitions, Events, Partners, Closing) is in git.
export default function Home() {
  return (
    <>
      <Intro />
      <SmoothScroll />
      <Nav crestPriority floating />
      {/* data-still: only the hero and Milestones (#numbers) animate on Home; no section
          transitions (owner, 2026-11-28). MotionGate and the photo drift skip the rest. */}
      <main data-still>
        <Hero />
        <Story />
        <Numbers />
        <Manifesto />
        {/* No buttons here: the story columns already offer Partner with us and Play with us. */}
        <Partners cta={false} />
        <Closing />
      </main>
      <Footer />
      <Interactions />
    </>
  );
}
