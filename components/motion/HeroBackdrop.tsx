"use client";

import { useEffect, useRef, useState } from "react";
import { HERO_SPHERE_ITEMS } from "@/lib/hero-sphere-data";

/* Shaded photo background behind the Home hero text and logo (owner, 2026-12-10).
   Two options to compare: "slide" (one photo at a time, crossfading) and "collage"
   (every hero photo in a masonry wall). Pick with ?bg=slide or ?bg=collage on the URL.
   Collage: photos stay dim until hovered, each opens its album, and the wall drifts a little
   against the mouse (parallax). Slides fill the hero edge to edge (owner, 2026-12-10: no side borders), framed high to keep heads in. */
type Mode = "slide" | "collage";
const SLIDE_MS = 5000;
const DRIFT_PX = 24; // furthest the collage moves from centre, each way
const photos = HERO_SPHERE_ITEMS;

export function HeroBackdrop() {
  const [mode, setMode] = useState<Mode>("slide");
  const [index, setIndex] = useState(0);
  const wallRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("bg") === "collage") setMode("collage");
  }, []);

  useEffect(() => {
    if (mode !== "slide") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % photos.length), SLIDE_MS);
    return () => clearInterval(timer);
  }, [mode]);

  // Collage parallax: the wall shifts against the mouse; fine pointers only, never with reduced motion.
  useEffect(() => {
    if (mode !== "collage") return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still || !window.matchMedia("(pointer: fine)").matches) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const x = (e.clientX / window.innerWidth - 0.5) * -2 * DRIFT_PX;
        const y = (e.clientY / window.innerHeight - 0.5) * -2 * DRIFT_PX;
        wallRef.current?.style.setProperty("transform", `translate3d(${x}px, ${y}px, 0)`);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, [mode]);

  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 z-0 overflow-hidden ${mode === "collage" ? "" : "pointer-events-none"}`}
    >
      {mode === "slide" ? (
        photos.map((p, i) => {
          // Only previous (fading out), current and next (preloading) mount, so paint stays light.
          const n = photos.length;
          const near = i === index || i === (index + 1) % n || i === (index - 1 + n) % n;
          if (!near) return null;
          return (
            <div
              key={`${p.id}-${i}`}
              className={`absolute inset-0 transition-opacity duration-[1500ms] ease-out ${
                i === index ? "opacity-100" : "opacity-0"
              }`}
            >
              <img src={p.src} alt="" className="absolute inset-0 size-full object-cover object-[50%_30%]" />
            </div>
          );
        })
      ) : (
        // Bleeds past the hero edges so the drift never shows an empty border.
        // The list runs twice (second time reversed, so no photo sits beside its twin) so no
        // column ends short of the bottom edge.
        // Links skip the tab order: the same albums are reachable from Gallery in the nav.
        // Slow auto pan (owner, 2026-12-10: "background move") uses the translate property, so it
        // stacks with the mouse parallax on transform. Off with reduced motion.
        <div
          ref={wallRef}
          className="absolute -inset-x-10 -top-10 columns-2 gap-2 transition-transform duration-700 ease-out will-change-transform motion-safe:animate-[hero-pan_40s_linear_infinite_alternate] sm:columns-3 lg:columns-4"
        >
          {[...photos, ...photos.toReversed()].map((p, i) => (
            <a
              key={`${p.id}-${i}`}
              href={p.href}
              tabIndex={-1}
              title={p.title}
              className="group mb-2 block break-inside-avoid overflow-hidden rounded-md"
            >
              <img
                src={p.src}
                alt=""
                className="block h-auto w-full brightness-[0.4] transition-[filter,transform] duration-500 ease-out group-hover:scale-[1.04] group-hover:brightness-100"
              />
            </a>
          ))}
        </div>
      )}
      {/* Shade: dark overall, darkest in the middle behind the headline block. */}
      {mode === "slide" && <div className="pointer-events-none absolute inset-0 bg-black/45" />}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.6),rgba(0,0,0,0.15)_75%)]" />
    </div>
  );
}
