"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* Loaded only when the Moment act is near the viewport. The echo act
   (owner, 2026-11-27): outlined copies of the first line fold onto it, the
   strip of whole photos comes up on the main one and runs sideways through
   the others, while "The platform was." rises word by word in solid yellow.
   The pin lets go on the dark with the words still on it (owner, 2026-10-22). */
export default function MomentMotionRuntime() {
  const anchor = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const section = anchor.current?.closest("section");
    const stage = section?.querySelector<HTMLElement>(".moment-stage");
    if (!section || !stage) return;

    const mm = gsap.matchMedia();
    // Phones get a shorter pin: the home page on a phone was over 12 screens
    // long (UX audit T3).
    mm.add({ motion: "(prefers-reduced-motion: no-preference)", narrow: "(max-width: 899px)" }, (context) => {
      const { motion, narrow } = context.conditions!;
      if (!motion) return;
      const q = gsap.utils.selector(section);
      const firstEchoes = q(".moment-line .moment-echo");
      const strip = q(".moment-strip")[0] as HTMLElement;
      const main = strip.querySelector<HTMLElement>("[data-main]")!;

      // An echo sits k line-heights from its line, measured so a wrapped
      // line (phones) still stacks cleanly. Fainter the further out it is.
      const k = (el: Element) => Number((el as HTMLElement).dataset.k);
      const off = (_: number, el: Element) => k(el) * (el.parentElement as HTMLElement).offsetHeight * 1.04;
      const shade = (_: number, el: Element) => 0.85 - (Math.abs(k(el)) - 1) * 0.2;

      gsap.set(q(".moment-label"), { autoAlpha: 0, y: 12 });
      gsap.set(q(".moment-photo"), { autoAlpha: 0 });
      // Each word of the answer line waits below its mask edge.
      gsap.set(q(".moment-rise"), { yPercent: 110 });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: stage, start: "top top", end: narrow ? "+=140%" : "+=180%", pin: true, scrub: 0.3, invalidateOnRefresh: true },
      });
      // 1. The first line's echoes fold in, outermost first.
      tl.fromTo(firstEchoes, { y: off, autoAlpha: shade }, { y: 0, autoAlpha: 0, duration: 1.1, ease: "power2.inOut", stagger: { each: 0.05, from: "edges" } }, 0)
        // 2. The whole photo comes up behind the settled line, and the label lands.
        .to(q(".moment-photo"), { autoAlpha: 1, duration: 0.6, ease: "power1.inOut" }, 0.7)
        .to(q(".moment-label"), { autoAlpha: 1, y: 0, duration: 0.4, ease: "power2.out" }, 0.9)
        // 3. "The platform was." rises word by word, solid yellow.
        .to(q(".moment-rise"), { yPercent: 0, duration: 0.5, ease: "power3.out", stagger: 0.1 }, 1.6)
        // The strip and the last words both end at 2.3, then a short hold.
        // The strip starts on the main photo, then runs sideways through the
        // others until its right edge meets the screen's (owner: show the other photos).
        .fromTo(strip, { x: () => -(main.offsetLeft + main.offsetWidth / 2 - stage.clientWidth / 2) }, { x: () => -(strip.scrollWidth - stage.clientWidth), duration: 1.3 }, 1.0)
        // 4. The photos go back to dark and the words stay, so the next act
        // scrolls up out of the same dark (owner, 2026-10-20/22).
        .to(q(".moment-photo"), { autoAlpha: 0, duration: 0.4, ease: "power2.in" }, 2.5);
      // This pin arrives lazily, after triggers further down (the competitions
      // slider) have measured their starts without its pinned scroll. Re-sort
      // into page order and re-measure, or those starts land ~4.5 screens early.
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    });
    return () => mm.revert();
  }, []);

  return <span ref={anchor} hidden />;
}
