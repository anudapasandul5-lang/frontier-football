import { introScript } from "@/lib/intro";

/* The Home loading screen (plan L6b, reworked 2026-11-27). The script runs
   while the page is still being parsed, before anything paints, and only
   marks <html> with data-intro; globals.css shows the overlay for that mark
   alone. HeroArena adds data-ready once the 3D hero has drawn, which lifts
   it. JS off or reduced motion means no cover. */
export function Intro() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: introScript }} />
      <div aria-hidden="true" className="intro canvas-night">
        <img src="/brand/symbol-yellow.webp" alt="" width={370} height={360} className="intro-crest h-28 w-auto md:h-36" />
        <p className="intro-word text-center font-display text-[calc(clamp(2.5rem,11vw,7rem)*0.6)] leading-[0.84] font-bold uppercase">
          Frontier <span className="text-yellow">Football.</span>
        </p>
      </div>
    </>
  );
}
