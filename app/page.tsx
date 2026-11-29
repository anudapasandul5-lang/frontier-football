import raw from "@/content.js";
import { parseContent, upcomingEvents } from "@/lib/content-data";
import { Closing } from "@/components/acts/Closing";
import { Competitions } from "@/components/acts/Competitions";
import { Events } from "@/components/acts/Events";
import { Hero } from "@/components/acts/Hero";
import { Numbers } from "@/components/acts/Numbers";
import { Partners } from "@/components/acts/Partners";
import { WhoWeAre } from "@/components/acts/WhoWeAre";
import { Interactions } from "@/components/motion/Interactions";
import { Intro } from "@/components/motion/Intro";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { Footer } from "@/components/primitives/Footer";
import { Nav } from "@/components/primitives/Nav";

// Sections follow the menu order (owner, 2026-09-23): Home, Who We Are, Events,
// Gallery, Community, Collaborate, Contact. Events renders nothing while content.js has none.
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
        {/* Who We Are, with the Sunday League line (merged 2026-11-27) */}
        <WhoWeAre />
        <Numbers />
        {/* Events */}
        <Competitions />
        <Events events={upcomingEvents(parseContent(raw))} />
        {/* Gallery */}
        {/* Collaborate */}
        <Partners />
        {/* Contact */}
        <Closing />
      </main>
      <Footer />
      <Interactions />
    </>
  );
}
