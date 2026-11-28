"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { heroArena } from "@/components/motion/HeroArena";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* Hero to Who We Are hand-off (owner pick from the lab, 2026-11-28: "ball portal").
   The stack is pinned while Who We Are sits on top of the hero. The camera dives at the ball
   as the stadium sinks into fog; Who We Are opens out of the ball's centre behind a yellow
   ring (no glow: brand kit), whole and already in place (no photo zoom).
   - portal: what Home ships.
   - tuned: owner's pick of the first lab round (2026-11-28). Shorter scroll with no dead
     stretch, ease-out opening, photo out of a blur, words wait for the opening.
   - refined / words / lands: second lab round on top of tuned (/lab/handoff).
   Owner rules kept: the ball never spins, it stays dead centre, photos stay whole.
   shortcut: Who We Are must fit one screen to sit on the hero, so phones and reduced
   motion get the normal scroll until a phone version is designed. */
export type HandoffVariant = "portal" | "tuned" | "refined" | "words" | "lands";

export function HeroHandoff({ children, variant = "portal" }: { children: React.ReactNode; variant?: HandoffVariant }) {
  const stack = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 768px)", () => {
        const root = stack.current!;
        const copy = root.querySelector<HTMLElement>("#hero #content")!;
        const who = root.querySelector<HTMLElement>("[aria-labelledby='who-heading']")!;
        const ring = root.querySelector<HTMLElement>("[data-ring]")!;
        const flash = root.querySelector<HTMLElement>("[data-flash]")!;
        const heading = who.querySelector<HTMLElement>("#who-heading")!;
        // Headline and lead (the chapter label was removed from Who We Are, 2026-11-28).
        const lead = heading.nextElementSibling as HTMLElement;
        const words = [heading, lead];
        const photo = who.querySelector<HTMLElement>("img")!;

        // Opaque so the opening shows Who We Are, never the hero behind it (CanvasBlend clears section fills).
        gsap.set(who, { position: "absolute", inset: 0, zIndex: 20, display: "flex", flexDirection: "column", justifyContent: "center", backgroundColor: "var(--color-night)" });

        // Where the ball is on screen, in px; the poster's spot until the 3D scene reports.
        const spot = { x: innerWidth / 2, y: innerHeight * 0.41 };
        const far = () => Math.hypot(Math.max(spot.x, innerWidth - spot.x), Math.max(spot.y, innerHeight - spot.y));
        const push = (v: number) => heroArena.current?.setPush(v);
        const offstage = (v: boolean) => heroArena.current?.setOffstage(v);
        const fx = { s: 0 };
        const dive = () => push(fx.s);

        // k is 0..1 of the full opening; the radius is worked out each frame so a resize stays right.
        // `free` lets the ring leave the opening (lands).
        const hole = { k: 0, free: false };
        const soft = variant !== "portal";
        const track = () => {
          const a = heroArena.current;
          if (a) {
            const p = a.ballScreen();
            spot.x = p.x * innerWidth;
            spot.y = p.y * innerHeight;
          }
        };
        const draw = () => {
          track();
          if (soft) {
            // Owner, 2026-11-28: no yellow line on the edge; the opening fades in over a soft band instead.
            const f = innerHeight * 0.18;
            const r = hole.k * (far() + f);
            const m = `radial-gradient(circle at ${spot.x}px ${spot.y}px, #000 ${Math.max(r - f, 0)}px, transparent ${r}px)`;
            who.style.maskImage = m;
            who.style.webkitMaskImage = m;
            if (!hole.free) gsap.set(ring, { x: spot.x - r, y: spot.y - r, width: r * 2, height: r * 2 });
            offstage(hole.k >= 1);
            return;
          }
          const r = hole.k * far();
          who.style.clipPath = `circle(${r}px at ${spot.x}px ${spot.y}px)`;
          if (!hole.free) gsap.set(ring, { x: spot.x - r, y: spot.y - r, width: r * 2, height: r * 2 });
          offstage(hole.k >= 1);
        };
        draw();
        const reset = () => { push(0); offstage(false); who.style.clipPath = ""; who.style.maskImage = ""; who.style.webkitMaskImage = ""; };

        if (variant === "portal") {
          // The camera pulls back a touch, then dives. The opening starts inside the ball while the ball is
          // still big on screen, so Who We Are is seen through it.
          gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: root, start: "top top", end: "+=170%", pin: true, scrub: 0.8, invalidateOnRefresh: true },
          })
            .to(copy, { autoAlpha: 0, y: -40, duration: 0.3, ease: "power1.in" }, 0)
            .to(fx, { s: -0.06, duration: 0.2, ease: "power2.out", onUpdate: dive }, 0.05)
            .to(fx, { s: 1, duration: 1, ease: "power2.inOut", onUpdate: dive }, 0.25)
            .fromTo(ring, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.05 }, 0.8)
            .to(hole, { k: 1, duration: 0.8, ease: "power2.in", onUpdate: draw }, 0.8)
            .to(ring, { autoAlpha: 0, duration: 0.15 }, 1.45);
          return reset;
        }

        // The shared tuned core (Emil pass): the opening starts while the dive is still moving and eases
        // out, so it answers the scroll at once; the photo comes out of a blur so ball and photo read as
        // one move; nothing waits on a dead stretch.
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: root, start: "top top", end: "+=120%", pin: true, scrub: 0.6, invalidateOnRefresh: true },
        });
        tl.to(fx, { s: 1, duration: 0.7, ease: "power2.inOut", onUpdate: dive }, 0)
          .to(hole, { k: 1, duration: 0.5, ease: "power3.out", onUpdate: draw }, 0.42);

        if (variant === "tuned") {
          gsap.set(words, { autoAlpha: 0, y: 28 });
          // The flash (owner, 2026-11-28: "the ball has the flash, it only appears there, and the flash
          // transitions smoother to the next slide"): it lights up on the ball first, bursts out from it to
          // fill the screen with a small kick, and the photo comes out of it overexposed and settles.
          // All scrubbed, so it moves with the scroll.
          const burst = { r: 0, a: 0 };
          const rays = flash.firstElementChild as HTMLElement;
          const glow = () => {
            track(); // the camera is diving, so read the ball's centre every frame
            const r = burst.r * far() * 2.2 + innerHeight * 0.12; // starts about the ball's size; at full, solid yellow reaches every corner
            // Elevated (owner, 2026-11-28: "elevate it a bit more"): a white-hot core, a thin lens streak
            // across it, and soft light rays that turn as the burst grows, all centred on the ball.
            const at = `${spot.x}px ${spot.y}px`;
            flash.style.background = [
              `radial-gradient(ellipse ${r * 1.4}px ${r * 0.035 + 2}px at ${at}, rgba(255,255,255,0.7), rgba(255,255,255,0.3) 30%, transparent)`,
              `radial-gradient(circle at ${at}, #fff6b0 0px, #fff27a ${r * 0.08}px, #fff27a ${r * 0.25}px, #ffe600 ${r * 0.72}px, #f5c800 ${r * 0.95}px, rgba(245,200,0,0) ${r * 1.15}px)`,
            ].join(",");
            rays.style.background = `repeating-conic-gradient(from ${burst.r * 50}deg at ${at}, rgba(255,255,255,0.2) 0deg 1.5deg, transparent 4deg 11deg, rgba(255,255,255,0.1) 13deg 14deg, transparent 16deg 22.5deg)`;
            const m = `radial-gradient(circle at ${at}, #000 ${r * 0.1}px, rgba(0,0,0,0.6) ${r * 0.55}px, transparent ${r * 1.05}px)`;
            rays.style.maskImage = m;
            rays.style.webkitMaskImage = m;
            flash.style.opacity = String(burst.a * 0.7); // owner, 2026-11-28: "like a flashbang", so it never goes fully solid
            flash.style.visibility = burst.a > 0 ? "visible" : "hidden";
          };
          const scene = root.querySelector<HTMLElement>("#hero")!;
          tl.to(burst, { a: 1, duration: 0.08, ease: "power1.in", onUpdate: glow }, 0.3)
            .to(burst, { r: 1, duration: 0.1, ease: "power2.in", onUpdate: glow }, 0.34)
            .to(burst, { a: 0, duration: 0.16, ease: "power2.out", onUpdate: glow }, 0.46)
            .fromTo(scene, { scale: 1 }, { scale: 1.05, duration: 0.05, ease: "power2.in" }, 0.41)
            .to(scene, { scale: 1, duration: 0.1, ease: "power2.out" }, 0.46);
          tl.to(copy, { autoAlpha: 0, y: -32, duration: 0.2, ease: "power2.out" }, 0)
            .fromTo(photo, { filter: "blur(10px) brightness(1.5) sepia(0.8) saturate(2)" }, { filter: "blur(0px) brightness(1) sepia(0) saturate(1)", duration: 0.4, ease: "power2.out" }, 0.42)
            .to(words, { autoAlpha: 1, y: 0, duration: 0.22, stagger: 0.05, ease: "power3.out" }, 0.66);
          return () => { reset(); flash.style.cssText = ""; rays.style.cssText = ""; gsap.set(scene, { clearProps: "scale" }); };
        }

        // refined, words and lands share the polish: the ring thins and fades as it widens instead of
        // popping off at the end, the photo rises from a blur and a touch of dark, and the headline
        // words rise out of their own lines one by one (the site's split reveal). The rise is played on a
        // clock once the scroll passes the point, never scrubbed: a half-risen word reads as a striped bar.
        const rise = Array.from(heading.querySelectorAll<HTMLElement>(".split__i"));
        // Inline transform beats the reveal observer's class; the inline transition times the rise.
        gsap.set(rise, { y: 0, yPercent: 140, transition: "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)", transitionDelay: (i: number) => `${i * 40}ms` });
        gsap.set(lead, { autoAlpha: 0, y: 20 });
        tl.fromTo(photo, { filter: "blur(12px) brightness(0.6)" }, { filter: "blur(0px) brightness(1)", duration: 0.45, ease: "power2.out" }, 0.42)
          .set(rise, { y: 0, yPercent: 0 }, 0.64)
          .to(lead, { autoAlpha: 1, y: 0, duration: 0.2, ease: "power3.out" }, 0.8);
        const done = () => { reset(); gsap.set(rise, { clearProps: "transform,transition,transitionDelay" }); };

        if (variant === "words") {
          // The words hand over through the ball: the hero line is drawn into the ball's centre and
          // blurs away, and Who We Are's headline comes out of the same point into its place.
          const to = (el: HTMLElement) => {
            const b = el.getBoundingClientRect();
            return { x: spot.x - (b.left + b.width / 2), y: spot.y - (b.top + b.height / 2) };
          };
          tl.to(copy, { x: () => to(copy).x, y: () => to(copy).y, scale: 0.35, filter: "blur(8px)", autoAlpha: 0, duration: 0.4, ease: "power2.in" }, 0)
            .fromTo(heading, { x: () => to(heading).x, y: () => to(heading).y, scale: 0.5, filter: "blur(8px)" }, { x: 0, y: 0, scale: 1, filter: "blur(0px)", duration: 0.34, ease: "power3.out", immediateRender: false }, 0.6)
          return () => { done(); gsap.set([copy, heading], { clearProps: "transform,filter" }); };
        }

        tl.to(copy, { autoAlpha: 0, y: -32, duration: 0.2, ease: "power2.out" }, 0);

        if (variant === "lands") {
          // The ring is kept: once the opening is full it lets go of the edge, closes down to a small yellow
          // ring above the headline, then flattens into a short bar that marks it: the hero's yellow edge
          // becomes the section's mark. The radius is set in % (Tailwind's rounded-full is an "infinity" px
          // value GSAP cannot tween).
          const top = () => heading.getBoundingClientRect();
          gsap.set(ring, { borderRadius: "50%" });
          tl.set(hole, { free: true }, 0.74)
            .fromTo(ring, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.04 }, 0.74)
            .to(ring, { x: () => top().left, y: () => top().top - 30, width: 14, height: 14, borderWidth: 2, duration: 0.2, ease: "power3.inOut" }, 0.74)
            .to(ring, { y: () => top().top - 22, width: 44, height: 0, borderRadius: "0%", duration: 0.08, ease: "power2.out" }, 0.94);
          return () => { done(); gsap.set(ring, { clearProps: "borderRadius,borderWidth" }); };
        }

        return done;
      });
      return () => mm.revert();
    },
    { scope: stack, dependencies: [variant] },
  );

  return (
    <div ref={stack} className="relative overflow-hidden">
      {children}
      {/* The yellow edge that rides the opening. */}
      {/* The yellow flash out of the ball as the opening starts (tuned); painted each frame by glow(). */}
      <span data-flash aria-hidden="true" className="pointer-events-none invisible absolute inset-0 z-[25]">
        <span className="absolute inset-0 mix-blend-screen" />
      </span>
      <span data-ring aria-hidden="true" className="pointer-events-none invisible absolute top-0 left-0 z-30 rounded-full border-[3px] border-yellow" />
    </div>
  );
}
