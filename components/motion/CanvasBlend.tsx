"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* One smooth scroll (owner, 2026-11-27): on Home the section colours no longer
   meet at hard edges. Each top-level canvas hands its colour to one fixed
   backdrop, and the backdrop (and the section's text colour) fades from the
   previous canvas to the next as that section's top rises through the screen.
   The hero keeps its own background. Reduced motion keeps the hard edges. */
export function CanvasBlend() {
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Short strips (the ink rule, the footer) keep their own solid colour: at
      // the page end their fades would overlap the section above and never finish.
      const canvases = [
        ...document.querySelectorAll<HTMLElement>("main > section, main > div > section, body footer"),
      ].filter((el, i) => getComputedStyle(el).backgroundColor !== "rgba(0, 0, 0, 0)" && (i === 0 || el.offsetHeight >= innerHeight * 0.6));
      if (canvases.length < 2) return;
      const looks = canvases.map((el) => ({ bg: getComputedStyle(el).backgroundColor, fg: getComputedStyle(el).color }));

      const backdrop = document.createElement("div");
      backdrop.setAttribute("aria-hidden", "true");
      Object.assign(backdrop.style, { position: "fixed", inset: "0", zIndex: "-1", pointerEvents: "none", backgroundColor: looks[0].bg });
      document.body.append(backdrop);
      // The first canvas (the hero) stays opaque; the rest show the backdrop.
      canvases.slice(1).forEach((el) => (el.style.backgroundColor = "transparent"));

      canvases.slice(1).forEach((el, i) => {
        const from = looks[i], to = looks[i + 1];
        const scrollTrigger = { trigger: el, start: "top 85%", end: "top 30%", scrub: true };
        gsap.fromTo(backdrop, { backgroundColor: from.bg }, { backgroundColor: to.bg, ease: "none", immediateRender: false, scrollTrigger });
        gsap.fromTo(el, { color: from.fg }, { color: to.fg, ease: "none", immediateRender: false, scrollTrigger });
        // Layers marked data-blend-fade in the section above fade out as this one arrives.
        const fading = canvases[i].querySelectorAll("[data-blend-fade]");
        // Court stays until the next section shows, then fades fast (owner, 2026-11-28: the long early fade left a black gap).
        if (fading.length) gsap.fromTo(fading, { opacity: 1 }, { opacity: 0, ease: "none", immediateRender: false, scrollTrigger: { trigger: el, start: "top bottom", end: "top 80%", scrub: true } });
      });

      return () => {
        backdrop.remove();
        canvases.forEach((el) => {
          el.style.backgroundColor = "";
          el.style.color = "";
        });
        gsap.set(document.querySelectorAll("[data-blend-fade]"), { clearProps: "opacity" });
      };
    });
    return () => mm.revert();
  }, []);
  return null;
}
