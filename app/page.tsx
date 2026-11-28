import raw from "@/content.js";
import { parseContent, upcomingEvents } from "@/lib/content-data";
import { Closing } from "@/components/acts/Closing";
import { Competitions } from "@/components/acts/Competitions";
import { Events } from "@/components/acts/Events";
import { Hero } from "@/components/acts/Hero";
import { Moment } from "@/components/acts/Moment";
import { Numbers } from "@/components/acts/Numbers";
import { Partners } from "@/components/acts/Partners";
import { WhoWeAre } from "@/components/acts/WhoWeAre";
import { CanvasBlend } from "@/components/motion/CanvasBlend";
import { HeroHandoff } from "@/components/motion/HeroHandoff";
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
      {/* Outside HeroHandoff: its scroll pin transforms the stack, which would trap a fixed header inside it. */}
      <Nav crestPriority floating />
      <main>
        {/* Home, handing off to Who We Are through the ball (owner pick, 2026-11-28) */}
        <HeroHandoff variant="tuned">
          <Hero />
          {/* Who We Are, with the Sunday League line (merged 2026-11-27) */}
          <WhoWeAre />
        </HeroHandoff>
        <Moment />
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
      <CanvasBlend />
    </>
  );
}
