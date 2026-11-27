"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { heroArena } from "@/components/motion/HeroArena";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* Hero to Who We Are hand-off, "ball portal" (owner pick from the lab, 2026-11-28).
   The stack is pinned while Who We Are sits on top of the hero. The camera dives at
   the ball as the stadium sinks into fog; Who We Are opens out of the ball's centre
   behind a yellow ring (no glow: brand kit), whole and already in place (no photo zoom).
   Owner rules kept: the ball never spins, it stays dead centre, photos stay whole.
   shortcut: Who We Are must fit one screen to sit on the hero, so phones and reduced
   motion get the normal scroll until a phone version is designed. */
export function HeroHandoff({ children }: { children: React.ReactNode }) {
  const stack = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 768px)", () => {
        const root = stack.current!;
        const copy = root.querySelector<HTMLElement>("#hero #content")!;
        const who = root.querySelector<HTMLElement>("[aria-labelledby='who-heading']")!;
        const ring = root.querySelector<HTMLElement>("[data-ring]")!;

        // Opaque so the opening shows Who We Are, never the hero behind it (CanvasBlend clears section fills).
        gsap.set(who, { position: "absolute", inset: 0, zIndex: 20, display: "flex", flexDirection: "column", justifyContent: "center", backgroundColor: "var(--color-night)" });

        // Where the ball is on screen, in px; the poster's spot until the 3D scene reports.
        const spot = { x: innerWidth / 2, y: innerHeight * 0.41 };
        const far = () => Math.hypot(Math.max(spot.x, innerWidth - spot.x), Math.max(spot.y, innerHeight - spot.y));
        const push = (v: number) => heroArena.current?.setPush(v);
        const offstage = (v: boolean) => heroArena.current?.setOffstage(v);

        // k is 0..1 of the full opening; the radius is worked out each frame so a resize stays right.
        const hole = { k: 0 };
        const draw = () => {
          const a = heroArena.current;
          if (a) {
            const p = a.ballScreen();
            spot.x = p.x * innerWidth;
            spot.y = p.y * innerHeight;
          }
          const r = hole.k * far();
          who.style.clipPath = `circle(${r}px at ${spot.x}px ${spot.y}px)`;
          gsap.set(ring, { x: spot.x - r, y: spot.y - r, width: r * 2, height: r * 2 });
          offstage(hole.k >= 1);
        };
        draw();

        // The camera pulls back a touch, then dives. The opening starts inside the ball while the ball is
        // still big on screen, so Who We Are is seen through it.
        const fx = { s: 0 };
        gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: root, start: "top top", end: "+=170%", pin: true, scrub: 0.8, invalidateOnRefresh: true },
        })
          .to(copy, { autoAlpha: 0, y: -40, duration: 0.3, ease: "power1.in" }, 0)
          .to(fx, { s: -0.06, duration: 0.2, ease: "power2.out", onUpdate: () => push(fx.s) }, 0.05)
          .to(fx, { s: 1, duration: 1, ease: "power2.inOut", onUpdate: () => push(fx.s) }, 0.25)
          .fromTo(ring, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.05 }, 0.8)
          .to(hole, { k: 1, duration: 0.8, ease: "power2.in", onUpdate: draw }, 0.8)
          .to(ring, { autoAlpha: 0, duration: 0.15 }, 1.45);
        return () => { push(0); offstage(false); who.style.clipPath = ""; };
      });
      return () => mm.revert();
    },
    { scope: stack },
  );

  return (
    <div ref={stack} className="relative overflow-hidden">
      {children}
      {/* The yellow edge that rides the opening. */}
      <span data-ring aria-hidden="true" className="pointer-events-none invisible absolute top-0 left-0 z-30 rounded-full border-[3px] border-yellow" />
    </div>
  );
}
