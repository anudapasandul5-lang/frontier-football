"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Roll } from "@/components/primitives/Roll";
import { HeroBackdrop } from "@/components/motion/HeroBackdrop";
import { HERO_SPHERE_ITEMS } from "@/lib/hero-sphere-data";
import { liftIntroAfter } from "@/lib/intro";
import {
  mountHeroSphere,
  type HeroSphereController,
  type HeroSphereVariant,
} from "@/lib/arena/hero-sphere";

function liftIntro() {
  document.documentElement.setAttribute("data-ready", "");
}

function hexToRgba(hex: string, alpha: number) {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.slice(0, 2), 16) || 0;
  const g = parseInt(clean.slice(2, 4), 16) || 0;
  const b = parseInt(clean.slice(4, 6), 16) || 0;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

const pillPrimary =
  "btn inline-flex h-12 items-center justify-between gap-4 bg-yellow px-6 font-display text-[clamp(0.75rem,0.84vw,0.86rem)] font-normal tracking-[0.06em] [word-spacing:0em] text-ink uppercase [font-synthesis:none] hover:bg-yellow/90";

const pillSecondary =
  "btn inline-flex h-12 items-center justify-between gap-4 bg-bone/12 px-6 font-display text-[clamp(0.75rem,0.84vw,0.86rem)] font-normal tracking-[0.06em] [word-spacing:0em] text-bone uppercase shadow-[inset_0_0_0_1px_rgba(255,255,255,0.16)] backdrop-blur-md [font-synthesis:none] hover:bg-bone hover:text-ink";

// Hero block colours (owner, 2026-12-10): coloured text only, no highlight bars. Football yellow,
// community Power Red, & Culture white; buttons Turbo Orange and Hyper Blue, white text.
// Known: red text on dark photos and white on orange (~3.2:1) are not kit-approved pairings; owner's call.
const HERO_LINES: { text: string; color: string; accents?: Record<number, string> }[] = [
  { text: "Football,", color: "text-yellow" },
  { text: "Community", color: "text-red" },
  { text: "& Culture.", color: "text-bone" },
];
// Turbo Orange (token "green") and Hyper Blue pills, both with white text.
// Hero pills grow with the bigger block (owner, 2026-12-10: less empty space above and below).
const pillHero = pillPrimary.replace("h-12", "h-[clamp(3rem,7svh,4.25rem)]").replace("text-[clamp(0.75rem,0.84vw,0.86rem)]", "text-[clamp(0.8rem,1.05vw,1.1rem)]");
const pillOrange = pillHero.replace("bg-yellow", "bg-green").replace("text-ink", "text-bone").replace("hover:bg-yellow/90", "hover:bg-green/90");
const pillBlue = pillHero.replace("bg-yellow", "bg-blue").replace("text-ink", "text-bone").replace("hover:bg-yellow/90", "hover:bg-blue/85");

// staticLogo: the exact Frontier lockup as a flat image instead of the 3D photo ball (owner, 2026-12-10).
export function HeroSphere({
  variant = "default",
  staticLogo = false,
}: {
  variant?: HeroSphereVariant;
  staticLogo?: boolean;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const ctrlRef = useRef<HeroSphereController | null>(null);
  const initialVariantRef = useRef<HeroSphereVariant>(variant);
  // Latest variant, so a switch made while three.js is still loading is applied once it mounts.
  const variantRef = useRef<HeroSphereVariant>(variant);
  variantRef.current = variant;

  const [ready, setReady] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const activeItem = activeIndex !== null ? HERO_SPHERE_ITEMS[activeIndex] : null;

  // Mount Three.js spinning 3D Frontier Football globe once
  useEffect(() => {
    if (staticLogo) {
      setReady(true);
      return;
    }
    const el = hostRef.current;
    if (!el) return;
    const controller = new AbortController();
    let mounted: HeroSphereController | null = null;

    mountHeroSphere(el, controller.signal, {
      items: HERO_SPHERE_ITEMS,
      variant: initialVariantRef.current,
      onReady: () => setReady(true),
      onFocusChange: (idx) => setActiveIndex(idx),
    })
      .then((ctrl) => {
        if (controller.signal.aborted) {
          ctrl?.dispose();
          return;
        }
        mounted = ctrl;
        ctrlRef.current = ctrl;
        ctrl?.setVariant(variantRef.current);
      })
      .catch(() => liftIntro());

    return () => {
      controller.abort();
      mounted?.dispose();
      ctrlRef.current = null;
    };
  }, [staticLogo]);

  // Smoothly transition 3D framing live when switching variants in /lab/hero
  useEffect(() => {
    ctrlRef.current?.setVariant(variant);
  }, [variant]);

  // Lift the Home loading screen once the first 3D frame draws
  useEffect(() => {
    if (!ready) return;
    const timer = setTimeout(liftIntro, liftIntroAfter(performance.now()));
    return () => clearTimeout(timer);
  }, [ready]);

  const closeFocus = useCallback(() => {
    ctrlRef.current?.focus(null);
  }, []);

  const stepFocus = useCallback(
    (delta: number) => {
      const total = HERO_SPHERE_ITEMS.length;
      const next =
        activeIndex === null
          ? 0
          : (activeIndex + delta + total) % total;
      ctrlRef.current?.focus(next);
    },
    [activeIndex],
  );

  // Keyboard navigation while a photograph is zoomed in
  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeFocus();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        stepFocus(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepFocus(-1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, closeFocus, stepFocus]);

  // Pure black background at rest; subtle dark colour mood only while a photo is zoomed in
  const studioGlowStyle = activeItem
    ? {
        background: `radial-gradient(ellipse 68% 62% at 50% 48%, ${hexToRgba(activeItem.color, 0.28)}, ${hexToRgba(activeItem.color, 0.1)} 42%, rgba(0, 0, 0, 0) 76%)`,
      }
    : undefined;

  const bottomFadeClass =
    variant === "c"
      ? "h-[clamp(8.5rem,25vh,14.5rem)] bg-gradient-to-t from-black via-black/88 to-transparent"
      : "h-[clamp(4.5rem,13vh,8.5rem)] bg-gradient-to-t from-black via-black/75 to-transparent";

  return (
    <section
      id="hero"
      data-tone="bone"
      data-chapter="Home"
      className={`relative isolate flex min-h-svh w-full flex-col overflow-hidden text-bone ${staticLogo ? "bg-night" : "bg-black"}`}
    >
      {/* Subtle studio mood wash only when a photo is zoomed in (pure #000000 at rest) */}
      <div
        aria-hidden="true"
        style={studioGlowStyle}
        className={`pointer-events-none absolute inset-0 z-0 transition-opacity duration-500 ${
          activeItem ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Soft dark gallery backdrop rising behind the zoomed photo for spotlight clarity */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-[1] bg-black/55 transition-opacity duration-500 ${
          activeItem ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Interactive Spinning 3D Frontier Football Showcase (not drawn with the flat logo, so it
          doesn't sit over the clickable photo collage) */}
      {!staticLogo && (
        <div
          ref={hostRef}
          aria-label="Spinning 3D Frontier Football showcase — click any photograph to zoom in"
          className="absolute inset-0 z-[1] [&_canvas]:block [&_canvas]:!size-full"
        />
      )}

      {staticLogo && <HeroBackdrop />}

      {/* Top subtle nav vignette for Cinema Close-Up (Variant C) where the crown tucks behind the header */}
      {variant === "c" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-32 bg-gradient-to-b from-black/85 via-black/35 to-transparent"
        />
      )}

      {/* Soft bottom horizon fade where the zoomed-in globe cuts off into the next dark section */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 z-[2] transition-opacity duration-300 ${staticLogo ? "hidden" : ""} ${bottomFadeClass} ${
          activeItem ? "opacity-40" : "opacity-100"
        }`}
      />

      {/* Lightweight fallback wordmark before WebGL draws its first frame */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-0 flex translate-y-[15vh] items-center justify-center transition-opacity duration-500 ${
          ready ? "opacity-0" : "opacity-100"
        }`}
      >
        <img
          src="/brand/wordmark-yellow.webp"
          alt=""
          width={816}
          height={175}
          fetchPriority="high"
          className="h-auto w-56 opacity-90 md:w-80"
        />
      </div>

      {/* Foreground Typography & Controls */}
      <div
        id="content"
        className="pointer-events-none relative z-[3] flex min-h-svh w-full flex-col justify-between px-[clamp(1.25rem,2.5vw,3rem)] pt-[calc(5.75rem+env(safe-area-inset-top,0px))] pb-[clamp(1.5rem,3.5vh,2.5rem)]"
      >
        {/* =====================================================================
            OPTION A — HORIZON DOME
            Centered editorial header + CTAs in clean open black sky above the
            massive zoomed-in dome rising from the bottom of the viewport.
           ===================================================================== */}
        {variant === "a" && (
          <div
            className={`mx-auto flex max-w-[54rem] flex-col items-center text-center transition-opacity duration-300 ${
              activeItem ? "pointer-events-none opacity-0" : "opacity-100"
            }`}
          >
            <div className="inline-flex items-center gap-2 text-[0.68rem] font-medium tracking-[0.16em] text-bone/65 uppercase">
              <span aria-hidden="true" className="inline-block size-1.5 shrink-0 rounded-full bg-yellow" />
              <span>Colombo, Sri&nbsp;Lanka · Est. 2024</span>
            </div>
            <h1 className="mt-2.5 font-display text-[clamp(1.45rem,2.6vw,2.65rem)] leading-[1.02] font-normal tracking-[0.06em] [word-spacing:-0.06em] uppercase [font-synthesis:none]">
              <span className="block">Football, community</span>
              <span className="block text-yellow">
                &amp; culture<span className="ml-[0.04em]">.</span>
              </span>
            </h1>
            <div className="pointer-events-auto mt-4 flex flex-wrap items-center justify-center gap-3">
              <a href="/community#sunday-league" className={pillPrimary}>
                <Roll>Play with us</Roll>
                <span aria-hidden="true" className="text-base leading-none tracking-normal">
                  →
                </span>
              </a>
              <a href="/collaborate" className={pillSecondary}>
                <Roll>Collaborate</Roll>
                <span aria-hidden="true" className="text-base leading-none tracking-normal">
                  →
                </span>
              </a>
            </div>
          </div>
        )}

        {/* =====================================================================
            OPTION B — EDITORIAL SPLIT
            Commanding left editorial stack (eyebrow, large sculptural headline,
            subline, side-by-side CTAs) paired with the giant zoomed-in globe
            bleeding off the right & bottom edges.
           ===================================================================== */}
        {variant === "b" && staticLogo && (
          // One justified block like the Frontier lockup (owner, 2026-12-10): every line runs the
          // same width; the longest word (COMMUNITY) sets it and the others spread their letters.
          <div className="flex flex-1 items-center justify-center">
            <div className="flex w-max flex-col gap-[0.35em] font-display text-[min(9.5vw,11svh)] lg:text-[min(7.4vw,15.5svh)]">
              <h1
                aria-label="Football, community & culture."
                className="flex flex-col gap-[0.08em] leading-[0.95] font-normal uppercase [font-synthesis:none]"
              >
                {HERO_LINES.map((line) => (
                  <span key={line.text} aria-hidden="true" className={`flex justify-between ${line.color}`}>
                    {[...line.text].map((ch, i) => (
                      <span key={i} className={line.accents?.[i]}>
                        {ch === " " ? "\u00a0" : ch}
                      </span>
                    ))}
                  </span>
                ))}
              </h1>
              <div className="pointer-events-auto flex flex-col gap-3 text-base sm:flex-row">
                <a href="/community#sunday-league" className={`${pillOrange} sm:flex-1`}>
                  <Roll>Play with us</Roll>
                  <span aria-hidden="true" className="text-base leading-none tracking-normal">
                    →
                  </span>
                </a>
                <a href="/collaborate" className={`${pillBlue} sm:flex-1`}>
                  <Roll>Collaborate</Roll>
                  <span aria-hidden="true" className="text-base leading-none tracking-normal">
                    →
                  </span>
                </a>
              </div>
            </div>
          </div>
        )}

        {variant === "b" && !staticLogo && (
          <div
            className={`flex flex-1 flex-col justify-start lg:justify-center lg:pb-[6vh] transition-opacity duration-300 ${
              activeItem ? "pointer-events-none opacity-0" : "opacity-100"
            }`}
          >
            <div className="flex max-w-[31rem] flex-col items-start gap-3.5">
              <div className="inline-flex items-center gap-2 text-[0.7rem] font-medium tracking-[0.15em] text-bone/65 uppercase">
                <span aria-hidden="true" className="inline-block size-1.5 shrink-0 rounded-full bg-yellow" />
                <span>Colombo, Sri&nbsp;Lanka · Est. 2024</span>
              </div>
              <h1 className="font-display text-[clamp(1.55rem,2.7vw,3.05rem)] leading-[1.02] font-normal tracking-[0.06em] [word-spacing:-0.06em] uppercase [font-synthesis:none]">
                <span className="block">Football,</span>
                <span className="block">community</span>
                <span className="block text-yellow">
                  &amp; culture<span className="ml-[0.04em]">.</span>
                </span>
              </h1>
              <p className="max-w-[34ch] text-[clamp(0.95rem,1.05vw,1.1rem)] leading-relaxed text-bone/70">
                Transforming football culture in Sri&nbsp;Lanka since{" "}
                <span className="font-medium text-yellow">2024.</span>
              </p>
              <div className="pointer-events-auto mt-1.5 flex flex-wrap items-center gap-3">
                <a href="/community#sunday-league" className={pillPrimary}>
                  <Roll>Play with us</Roll>
                  <span aria-hidden="true" className="text-base leading-none tracking-normal">
                    →
                  </span>
                </a>
                <a href="/collaborate" className={pillSecondary}>
                  <Roll>Collaborate</Roll>
                  <span aria-hidden="true" className="text-base leading-none tracking-normal">
                    →
                  </span>
                </a>
              </div>
            </div>
          </div>
        )}

        {/* =====================================================================
            OPTION C — CINEMA CLOSE-UP
            Ultra-zoomed dead-center globe with optical depth-of-field rim blur
            and a clean broadcast lower-third bar anchored at the bottom corners.
           ===================================================================== */}
        {variant === "c" && (
          <>
            <div aria-hidden="true" />
            {!activeItem && (
              <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                <div className="flex flex-col items-start gap-2.5">
                  <div className="inline-flex items-center gap-2 text-[0.68rem] font-medium tracking-[0.15em] text-bone/70 uppercase">
                    <span aria-hidden="true" className="inline-block size-1.5 shrink-0 rounded-full bg-yellow" />
                    <span>Colombo, Sri&nbsp;Lanka · Est. 2024</span>
                  </div>
                  <h1 className="font-display text-[clamp(1.3rem,1.95vw,2.25rem)] leading-[1.04] font-normal tracking-[0.06em] [word-spacing:-0.06em] uppercase [font-synthesis:none]">
                    <span className="block">Football, community</span>
                    <span className="block text-yellow">
                      &amp; culture<span className="ml-[0.04em]">.</span>
                    </span>
                  </h1>
                </div>

                <div className="pointer-events-auto flex flex-wrap items-center gap-3">
                  <a href="/community#sunday-league" className={pillPrimary}>
                    <Roll>Play with us</Roll>
                    <span aria-hidden="true" className="text-base leading-none tracking-normal">
                      →
                    </span>
                  </a>
                  <a href="/collaborate" className={pillSecondary}>
                    <Roll>Collaborate</Roll>
                    <span aria-hidden="true" className="text-base leading-none tracking-normal">
                      →
                    </span>
                  </a>
                </div>
              </div>
            )}
          </>
        )}

        {/* =====================================================================
            DEFAULT — UPPER FLANKS AROUND ZOOMED-IN CENTER GLOBE
           ===================================================================== */}
        {variant === "default" && (
          <>
            {/* Mobile & tablet top headline (< 1024px) */}
            <div
              className={`flex flex-col gap-2.5 transition-opacity duration-300 lg:hidden ${
                activeItem ? "opacity-0" : "opacity-100"
              }`}
            >
              <div className="inline-flex items-center gap-2 text-[0.68rem] font-medium tracking-[0.16em] text-bone/65 uppercase">
                <span aria-hidden="true" className="inline-block size-1.5 shrink-0 rounded-full bg-yellow" />
                <span>Colombo, Sri&nbsp;Lanka · Est. 2024</span>
              </div>
              <h1 className="font-display text-[clamp(1.35rem,5.2vw,1.95rem)] leading-[1.08] font-normal tracking-[0.06em] [word-spacing:-0.06em] uppercase [font-synthesis:none]">
                <span className="block">Football,</span>
                <span className="block">community</span>
                <span className="block text-yellow">
                  &amp; culture<span className="ml-[0.04em]">.</span>
                </span>
              </h1>
            </div>

            {/* Desktop stage (1024px+): upper flanks cleanly framing the arching dome */}
            <div
              className={`hidden flex-1 items-start justify-between gap-6 pt-[clamp(2.5rem,9.5vh,5.75rem)] transition-opacity duration-300 lg:grid lg:grid-cols-[minmax(13rem,1fr)_minmax(24rem,44vw)_minmax(13rem,1fr)] ${
                activeItem ? "pointer-events-none opacity-0" : "opacity-100"
              }`}
            >
              <div className="flex flex-col items-start gap-3">
                <div className="inline-flex items-center gap-2 text-[0.68rem] font-medium tracking-[0.12em] text-bone/65 uppercase">
                  <span aria-hidden="true" className="inline-block size-1.5 shrink-0 rounded-full bg-yellow" />
                  <span>Colombo, Sri&nbsp;Lanka · Est. 2024</span>
                </div>
                <h1 className="font-display text-[clamp(1.12rem,1.42vw,1.95rem)] leading-[1.08] font-normal tracking-[0.06em] [word-spacing:-0.06em] uppercase [font-synthesis:none]">
                  <span className="block whitespace-nowrap">Football,</span>
                  <span className="block whitespace-nowrap">community</span>
                  <span className="block text-yellow whitespace-nowrap">
                    &amp; culture<span className="ml-[0.04em]">.</span>
                  </span>
                </h1>
              </div>

              <div aria-hidden="true" />

              <div className="pointer-events-auto ml-auto flex w-full max-w-[14.25rem] flex-col items-start gap-3">
                <p className="pl-1 text-[0.68rem] font-medium tracking-[0.14em] text-bone/60 uppercase">
                  Get involved
                </p>
                <div className="flex w-full flex-col gap-2.5">
                  <a
                    href="/community#sunday-league"
                    className="btn flex h-12 w-full items-center justify-between bg-yellow px-5 font-display text-[clamp(0.74rem,0.82vw,0.85rem)] font-normal tracking-[0.06em] [word-spacing:0em] text-ink uppercase [font-synthesis:none] hover:bg-yellow/90"
                  >
                    <Roll>Play with us</Roll>
                    <span aria-hidden="true" className="text-base leading-none tracking-normal">
                      →
                    </span>
                  </a>
                  <a
                    href="/collaborate"
                    className="btn flex h-12 w-full items-center justify-between bg-bone/12 px-5 font-display text-[clamp(0.74rem,0.82vw,0.85rem)] font-normal tracking-[0.06em] [word-spacing:0em] text-bone uppercase backdrop-blur-md [font-synthesis:none] hover:bg-bone hover:text-ink"
                  >
                    <Roll>Collaborate</Roll>
                    <span aria-hidden="true" className="text-base leading-none tracking-normal">
                      →
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Bottom bar: zoomed photo caption dock (all variants) OR default-variant mobile bottom buttons */}
        {activeItem ? (
          <div className="pointer-events-auto mt-auto flex justify-center">
            <div className="flex max-w-[min(94vw,38rem)] items-center gap-2 rounded-full bg-night/85 px-2.5 py-2 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.9)] backdrop-blur-2xl backdrop-saturate-150">
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => stepFocus(-1)}
                  aria-label="Previous photograph"
                  className="press flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-bone/10 text-bone/85 transition-colors duration-150 hover:bg-bone/20 hover:text-yellow"
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path
                      d="M8.75 3.25L5 7L8.75 10.75"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => stepFocus(1)}
                  aria-label="Next photograph"
                  className="press flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-bone/10 text-bone/85 transition-colors duration-150 hover:bg-bone/20 hover:text-yellow"
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path
                      d="M5.25 3.25L9 7L5.25 10.75"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>

              <div className="min-w-0 px-2 text-left">
                <p className="truncate font-display text-[0.74rem] font-normal tracking-[0.06em] [word-spacing:0em] text-bone uppercase [font-synthesis:none]">
                  {activeItem.title}
                </p>
                <p className="truncate text-[0.72rem] text-bone/60">
                  {activeItem.subtitle}
                </p>
              </div>

              <a
                href={activeItem.href}
                className="btn inline-flex h-9 shrink-0 items-center gap-1.5 bg-yellow px-4 font-display text-[0.68rem] font-normal tracking-[0.06em] [word-spacing:0em] text-ink uppercase [font-synthesis:none] hover:bg-yellow/90"
              >
                <span>Album</span>
                <span aria-hidden="true" className="tracking-normal">→</span>
              </a>

              <button
                type="button"
                onClick={closeFocus}
                aria-label="Close photograph and return to football"
                className="press flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-bone/10 text-bone/80 transition-colors duration-150 hover:bg-bone/20 hover:text-bone"
              >
                <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path
                    d="M2.5 2.5L11.5 11.5M11.5 2.5L2.5 11.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        ) : variant === "default" ? (
          <div className="pointer-events-auto flex flex-col items-center gap-3 lg:hidden">
            <a
              href="/community#sunday-league"
              className="btn flex h-12 w-full max-w-[17rem] items-center justify-between bg-yellow px-6 font-display text-[0.78rem] font-normal tracking-[0.06em] [word-spacing:0em] text-ink uppercase [font-synthesis:none] hover:bg-yellow/90"
            >
              <Roll>Play with us</Roll>
              <span aria-hidden="true" className="tracking-normal">→</span>
            </a>
            <a
              href="/collaborate"
              className="btn flex h-12 w-full max-w-[17rem] items-center justify-between bg-bone/12 px-6 font-display text-[0.78rem] font-normal tracking-[0.06em] [word-spacing:0em] text-bone uppercase backdrop-blur-md [font-synthesis:none] hover:bg-bone hover:text-ink"
            >
              <Roll>Collaborate</Roll>
              <span aria-hidden="true" className="tracking-normal">→</span>
            </a>
          </div>
        ) : null}
      </div>
    </section>
  );
}
