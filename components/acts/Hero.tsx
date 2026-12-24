import type { CSSProperties } from "react";
import { HeroVideo } from "@/components/motion/HeroVideo";
import { Roll } from "@/components/primitives/Roll";

/* Act 1. Full-colour looping match film behind the centered Akira Expanded
   lockup ("The Game Belongs To Us.") in white and Racing Yellow (#ffea00),
   with subtle Hyper Blue (#172bff) on secondary hover/focus only (owner
   refinements, 2026-12-21). Scrim darkens gently behind the headline while
   keeping the edges open and dissolving cleanly into night below. */

const pillYellow =
  "btn inline-flex min-h-[2.85rem] items-center justify-between gap-3.5 bg-yellow px-6 font-display text-[clamp(0.7rem,0.8vw,0.8rem)] font-normal tracking-[0.06em] [word-spacing:0em] text-ink uppercase [font-synthesis:none] hover:bg-yellow/90 max-sm:min-h-11 max-sm:w-full max-sm:justify-center";

const pillGhostDesktop =
  "btn inline-flex min-h-[2.85rem] items-center justify-between gap-3.5 border-[1.5px] border-bone/55 bg-night/60 px-6 font-display text-[clamp(0.7rem,0.8vw,0.8rem)] font-normal tracking-[0.06em] [word-spacing:0em] text-bone uppercase [font-synthesis:none] hover:border-blue hover:bg-blue hover:text-bone";

const linkGhostMobile =
  "press inline-flex min-h-11 items-center justify-center gap-2 px-4 font-display text-[0.74rem] font-normal tracking-[0.06em] [word-spacing:0em] text-bone uppercase underline decoration-bone/40 underline-offset-[0.5em] transition-colors duration-150 [font-synthesis:none] hover:text-bone hover:decoration-blue focus-visible:decoration-blue";

export function Hero() {
  return (
    <section
      id="hero"
      data-tone="bone"
      data-chapter="Home"
      className="relative isolate flex min-h-svh w-full flex-col items-center justify-center overflow-hidden bg-night px-[clamp(1rem,2.5vw,2.75rem)] pt-[calc(4.5rem+env(safe-area-inset-top,0px))] pb-[clamp(3rem,7vh,4.5rem)] text-center text-bone"
    >
      {/* Full-colour looping match film + exact frame-0 LCP poster */}
      <HeroVideo />

      {/* Light center scrim keeps headline contrast crisp while letting the bright colour video shine. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_58%_36%_at_50%_50%,rgba(10,10,10,0.52)_0%,rgba(10,10,10,0.2)_55%,transparent_100%),linear-gradient(180deg,rgba(10,10,10,0.42)_0%,transparent_20%,transparent_74%,#0a0a0a_100%)] max-sm:bg-[radial-gradient(ellipse_88%_34%_at_50%_50%,rgba(10,10,10,0.56)_0%,rgba(10,10,10,0.24)_55%,transparent_100%),linear-gradient(180deg,rgba(10,10,10,0.42)_0%,transparent_20%,transparent_74%,#0a0a0a_100%)]"
      />

      {/* Centered title lockup */}
      <div
        id="content"
        className="relative z-[2] flex w-full max-w-none flex-col items-center gap-[clamp(1.35rem,3vh,2rem)]"
      >
        <h1 className="font-display text-[clamp(1.6rem,7.8vw,2.35rem)] leading-[0.92] font-normal tracking-[-0.005em] uppercase [word-spacing:-0.12em] [font-synthesis:none] sm:text-[min(4.1vw,9.2svh,4.5rem)]">
          <span className="hero-line block text-bone" style={{ "--i": 0 } as CSSProperties}>
            The Game
          </span>{" "}
          <span className="hero-line mt-[0.05em] block text-yellow" style={{ "--i": 1 } as CSSProperties}>
            Belongs <br className="sm:hidden" />
            To&nbsp;Us.
          </span>
        </h1>

        <div
          className="hero-cta flex w-full max-w-[22rem] flex-col items-center justify-center gap-3 sm:w-auto sm:max-w-none sm:flex-row"
          style={{ "--i": 2 } as CSSProperties}
        >
          <a href="/community#sunday-league" className={pillYellow}>
            <Roll>Play with us</Roll>
            <span aria-hidden="true" className="text-base leading-none tracking-normal">
              →
            </span>
          </a>
          <a href="/collaborate" className={`${pillGhostDesktop} max-sm:hidden`}>
            <Roll>Collaborate</Roll>
            <span aria-hidden="true" className="text-base text-yellow leading-none tracking-normal">
              →
            </span>
          </a>
          <a href="/collaborate" className={`${linkGhostMobile} sm:hidden`}>
            <span>Collaborate</span>
            <span aria-hidden="true" className="text-base text-yellow leading-none tracking-normal">
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
