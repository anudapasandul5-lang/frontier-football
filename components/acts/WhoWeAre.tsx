import { phoneSrcSet } from "@/lib/phone-image";
import { ChapterLabel } from "@/components/primitives/ChapterLabel";
import { SplitReveal } from "@/components/primitives/SplitReveal";

/* Who We Are: the community intro only. The Sunday League block moved to
   Closing (owner, 2026-11-27). On desktop the night photo takes about 60% of
   the width, as tall as 85svh allows.

   Copy is the owner's, from the 4x4 Series proposal deck (2026-09-10), cut
   down; the Moment act already says "Talent was never missing", so it is not
   repeated here. Every photo shows whole at its own ratio, never cropped, and
   no words sit on a player: on desktop the words have their own column beside
   the photo, on a phone the photo comes first and the words sit below it
   (owner, 2026-11-27). The night photo is "Nighttime Futsal Showdown" (owner,
   2026-10-29), badges cropped off in the file. */
const STILL = { src: "/home/who-we-are-night.webp", w: 1336, h: 935 };

export function WhoWeAre() {
  return (
    <section
      aria-labelledby="who-heading"
      data-tone="bone"
      data-chapter="Who we are"
      className="canvas-night relative px-[clamp(1rem,2.5vw,3rem)] pt-[max(calc(5rem+1.5rem),12svh)] pb-[clamp(2.5rem,8vh,5rem)]"
    >
      {/* data-reveal hands the photo to the reveal observer; it wipes in. The
          yellow slab that crossed first was removed on Home (owner, 2026-11-27). */}
      <div className="grid items-center gap-[clamp(1.5rem,4vw,4rem)] md:grid-cols-[2fr_3fr]">
        <div data-reveal className="wipe relative md:order-2">
          <img
            src={STILL.src}
            srcSet={phoneSrcSet(STILL.src)}
            sizes="(max-width: 767px) 100vw, 60vw"
            alt="Two players battle for the ball under the floodlights at night"
            width={STILL.w}
            height={STILL.h}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            style={{ "--wipe-delay": "140ms" } as React.CSSProperties}
            className="wipe__layer block h-auto max-h-[85svh] w-full object-contain object-left"
          />
        </div>
        <div>
          <ChapterLabel n="01">Who we are</ChapterLabel>
          {/* Serif for statements, like the Moment act (owner, 2026-11-27). Instrument Serif has weight 400 only, so no font-bold. */}
          <SplitReveal
            id="who-heading"
            lines={["A platform for Sri Lanka’s football community."]}
            className="mt-4 font-serif text-[calc(clamp(2.2rem,4.6vw,4.25rem)*0.9)] leading-[0.92] text-balance uppercase"
          />
          <p className="mt-5 max-w-[46ch] text-lead leading-relaxed text-bone">
            A place for players, fans and brands to show up, get seen and be part of something bigger than the final whistle.
          </p>
        </div>
      </div>
    </section>
  );
}
