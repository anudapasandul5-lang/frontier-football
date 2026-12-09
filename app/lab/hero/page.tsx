import type { Metadata } from "next";
import { Closing } from "@/components/acts/Closing";
import { Numbers } from "@/components/acts/Numbers";
import { Partners } from "@/components/acts/Partners";
import { Ways } from "@/components/acts/Story";
import { WhoWeAre } from "@/components/acts/WhoWeAre";
import { HeroLabClient } from "@/components/motion/HeroLabClient";
import { Interactions } from "@/components/motion/Interactions";
import { Intro } from "@/components/motion/Intro";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { Footer } from "@/components/primitives/Footer";
import { Nav } from "@/components/primitives/Nav";

export const metadata: Metadata = {
  title: "Hero Lab",
  robots: { index: false },
};

export default function HeroLabPage() {
  return (
    <>
      <Intro />
      <SmoothScroll />
      <Nav crestPriority />
      <main data-still>
        <HeroLabClient />
        <WhoWeAre />
        <Numbers />
        <Ways />
        <Partners cta={false} />
        <Closing />
      </main>
      <Footer />
      <Interactions />
    </>
  );
}
