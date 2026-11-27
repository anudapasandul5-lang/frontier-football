"use client";

import { useEffect, useRef, useState } from "react";
import { liftIntroAfter } from "@/lib/intro";

/* The night-arena hero, ported from the Astro rebuild (Desktop/Work/ff,
   src/lib/arena.js) on 2026-11-27. three.js loads after first paint; the
   poster stays on screen until the first frame draws, and stays for good if
   WebGL fails. Reduced motion draws one still frame (handled in arena.js). */
// Start fetching three.js as soon as this file loads, not after React mounts,
// so the poster hands over to the live arena sooner (owner, 2026-11-27).
const arenaModule = typeof window === "undefined" ? null : import("@/lib/arena/arena.js");

export type Arena = {
  dispose(): void;
  setProgress(value: number): void;
  setOffstage(value: boolean): void;
  setPush(push: number): void;
  ballScreen(): { x: number; y: number };
};
/* The mounted Home arena, for scroll hand-offs that drive the ball (HeroHandoff). */
export const heroArena: { current: Arena | null } = { current: null };

export function HeroArena() {
  const host = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  // Lift the Home loading screen (lib/intro.ts) once the hero is ready.
  const lift = () => {
    window.setTimeout(() => document.documentElement.setAttribute("data-ready", ""), liftIntroAfter(performance.now()));
  };
  useEffect(() => {
    if (ready) lift();
  }, [ready]);

  useEffect(() => {
    const controller = new AbortController();
    let arena: Arena | null = null;
    (arenaModule ?? import("@/lib/arena/arena.js"))
      .then(({ mountArena }) => mountArena(host.current!, controller.signal, setReady, { location: "home" }))
      .then((mounted) => {
        if (controller.signal.aborted) return mounted?.dispose();
        arena = mounted ?? null;
        heroArena.current = arena;
        if (!arena) lift(); // no WebGL: the poster stays, so stop waiting
        arena?.setProgress(0);
      })
      .catch(lift); // poster remains
    return () => {
      controller.abort();
      arena?.dispose();
      heroArena.current = null;
    };
  }, []);

  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#050505]">
      <div ref={host} className="absolute inset-0 [&_canvas]:block [&_canvas]:!size-full" />
      <picture className={`absolute inset-0 transition-opacity duration-300 ${ready ? "pointer-events-none opacity-0" : ""}`}>
        <source media="(max-width: 760px)" srcSet="/brand/arena-poster-phone.webp" />
        <img src="/brand/arena-poster-desktop.webp" alt="" width={1440} height={900} fetchPriority="high" decoding="async" className="absolute inset-0 size-full object-cover" />
      </picture>
    </div>
  );
}
