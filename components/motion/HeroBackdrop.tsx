"use client";

import { useEffect, useRef, useState } from "react";
import { HERO_SPHERE_ITEMS } from "@/lib/hero-sphere-data";

/* Shaded photo background behind the Home hero text and logo (owner, 2026-12-10).
   Two options to compare: "slide" (one photo at a time, crossfading) and "collage"
   (every hero photo in a masonry wall). Collage is the default (owner); ?bg=slide shows slides.
   Collage: photos stay dim until hovered, each opens its album, and the wall drifts a little
   against the mouse (parallax). Slides fill the hero edge to edge (owner, 2026-12-10: no side borders), framed high to keep heads in. */
type Mode = "slide" | "collage";
const SLIDE_MS = 5000;
const DRIFT_PX = 24; // furthest the collage moves from centre, each way
const photos = HERO_SPHERE_ITEMS;
// Four columns of 10, each starting 5 photos further along the list, so neighbours differ.
const COLUMNS = [0, 1, 2, 3].map((c) => Array.from({ length: 10 }, (_, i) => photos[(c * 5 + i) % photos.length]));

export function HeroBackdrop() {
  const [mode, setMode] = useState<Mode>("collage");
  const [index, setIndex] = useState(0);
  const wallRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("bg") === "slide") setMode("slide");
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
        // Bleeds past the hero edges so the mouse drift never shows an empty border.
        // Columns scroll nonstop, neighbours in opposite directions (owner, 2026-12-10: "more motion").
        // Each column holds 10 photos from its own start point, listed twice; moving by -50% lands
        // exactly on the second copy, so the loop has no jump. Phones show 2 columns, tablets 3, desktop 4.
        // Links skip the tab order: the same albums are reachable from Gallery in the nav.
        <div className="hero-wall-recede absolute inset-0">
          <div
            ref={wallRef}
            className="absolute -inset-x-10 -top-10 bottom-0 flex gap-2 transition-transform duration-700 ease-out will-change-transform"
          >
            {COLUMNS.map((col, c) => (
              <div key={c} className={`min-w-0 flex-1 ${c === 2 ? "hidden sm:block" : c === 3 ? "hidden lg:block" : ""}`}>
                <div
                  className="motion-safe:animate-[hero-col_var(--dur)_linear_infinite]"
                  style={{ "--dur": `${70 + c * 12}s`, animationDirection: c % 2 ? "reverse" : "normal" } as React.CSSProperties}
                >
                  {[...col, ...col].map((p, i) => (
                    <a
                      key={`${p.id}-${i}`}
                      href={p.href}
                      tabIndex={-1}
                      title={p.title}
                      className="group mb-2 block overflow-hidden rounded-md"
                    >
                      <img
                        src={p.src}
                        alt=""
                        className="block h-auto w-full brightness-[0.4] transition-[filter,transform] duration-500 ease-out group-hover:scale-[1.04] group-hover:brightness-100"
                      />
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Shade: dark overall, darkest in the middle behind the headline block. */}
      {mode === "slide" && <div className="pointer-events-none absolute inset-0 bg-night/45" />}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(10,10,10,0.62),rgba(10,10,10,0.16)_75%)]" />
      {/* Eased multi-stop bottom dissolve so the moving photo wall melts into night with no crease. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[26svh] bg-[linear-gradient(to_bottom,transparent_0%,rgba(10,10,10,0.12)_22%,rgba(10,10,10,0.44)_50%,rgba(10,10,10,0.82)_76%,#0a0a0a_100%)] md:h-[32svh]" />
    </div>
  );
}
