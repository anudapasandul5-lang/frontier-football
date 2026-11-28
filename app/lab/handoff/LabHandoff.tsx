import { Hero } from "@/components/acts/Hero";
import { Moment } from "@/components/acts/Moment";
import { WhoWeAre } from "@/components/acts/WhoWeAre";
import { CanvasBlend } from "@/components/motion/CanvasBlend";
import { HeroHandoff, type HandoffVariant } from "@/components/motion/HeroHandoff";
import { Interactions } from "@/components/motion/Interactions";
import { Intro } from "@/components/motion/Intro";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { Nav } from "@/components/primitives/Nav";

/* Lab (2026-11-28): Home's top with one hand-off option, so the owner can scroll each. Delete after the pick. */
export function LabHandoff({ variant }: { variant: HandoffVariant }) {
  return (
    <>
      <Intro />
      <SmoothScroll />
      <Nav crestPriority floating />
      <main>
        <HeroHandoff variant={variant}>
          <Hero />
          <WhoWeAre />
        </HeroHandoff>
        <Moment />
      </main>
      <Interactions />
      <CanvasBlend />
    </>
  );
}
