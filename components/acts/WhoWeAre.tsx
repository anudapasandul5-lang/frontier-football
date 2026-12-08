import { phoneSrcSet } from "@/lib/phone-image";
import { SplitReveal } from "@/components/primitives/SplitReveal";

/* Who We Are: the community intro only. The Sunday League block moved to
   Closing (owner, 2026-11-27). On desktop the night photo fills the section
   height on the right and fades into the night under the words (2026-11-28).

   Copy is the owner's, from the 4x4 Series proposal deck (2026-09-10), cut
   down; the Moment act already says "Talent was never missing", so it is not
   repeated here. Every photo shows whole at its own ratio, never cropped, and
   no words sit on a player: on desktop the words have their own column beside
   the photo, on a phone the photo comes first and the words sit below it
   (owner, 2026-11-27). The night photo is "Nighttime Futsal Showdown" (owner,
   2026-10-29), badges cropped off in the file. */
const STILL = { src: "/home/who-we-are-night-enhanced.webp", w: 1499, h: 1049 };

export function WhoWeAre() {
  return (
    <section
      aria-labelledby="who-heading"
      data-tone="bone"
      data-chapter="Who we are"
      // Phone top padding 24px (owner, 2026-12-04: less space under the hero buttons; it was
      // 104px, header clearance this section does not need since the photo follows the hero).
      // Phone bottom padding up from 43px to ~96px (owner, 2026-12-04: the paragraph and
      // MILESTONES read as one block), so the break to Milestones is ~140px.
      className="canvas-night relative px-[clamp(1rem,2.5vw,3rem)] pt-6 pb-[clamp(4.5rem,12vh,6rem)] md:h-svh md:overflow-hidden md:p-0"
    >
      {/* Desktop: the 2026-10-29 fade layout back (owner, 2026-11-28). The whole
          photo sits right at full height and its own shape, never cropped, its
          left edge fading into the night under the words. Phone keeps the photo
          first and the words below it. data-reveal hands the photo to the reveal observer; it wipes in. */}
      <div data-reveal className="wipe relative md:absolute md:inset-y-0 md:right-0">
        <img
          src={STILL.src}
          srcSet={phoneSrcSet(STILL.src)}
          sizes="(max-width: 767px) 100vw, 150svh"
          alt="Two players battle for the ball under the floodlights at night"
          width={STILL.w}
          height={STILL.h}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          style={{ "--wipe-delay": "140ms" } as React.CSSProperties}
          className="wipe__layer block h-auto w-full md:h-full md:w-auto md:max-w-none md:[mask-image:linear-gradient(to_right,transparent,rgba(0,0,0,0.04)_8%,rgba(0,0,0,0.16)_16%,rgba(0,0,0,0.38)_24%,rgba(0,0,0,0.66)_31%,rgba(0,0,0,0.88)_37%,#000_42%)]"
        />
      </div>
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 hidden bg-gradient-to-b from-night/45 via-night/10 to-transparent md:block" />
      {/* Text starts about a third down, level with the pitch (owner, 2026-10-28), never under the 5rem floating header. */}
      <div className="mt-[clamp(1.5rem,4vw,4rem)] md:absolute md:inset-x-0 md:top-0 md:mt-0 md:px-[clamp(1rem,2.5vw,3rem)] md:pt-[max(calc(5rem+1.5rem),30svh)]">
        <SplitReveal
          id="who-heading"
          // No-break space after "A": at 768px the narrow column left "A" alone on the first line (2026-12-04).
          lines={["A platform for Sri\u00a0Lanka’s football community."]}
          // Owner, 2026-12-02: bigger, and Sri Lanka yellow, football red, community purple.
          // Owner 2026-12-04: community in exact Hyper Blue #172bff (asked for this value after seeing #4757ff).
          // Known: 2.66:1 on night, under the 3:1 large-text floor; owner's brand call.
          wordClass={{ "Sri Lanka’s": "text-yellow", football: "text-red", community: "text-blue" }}
          className="max-w-[18ch] font-display text-title leading-[0.88] font-bold text-balance uppercase md:max-w-[44vw] md:text-[clamp(2.5rem,4.4vw,4.75rem)]"
        />
        {/* Gap grows with the heading (20px on phones, ~32px at 1920) instead of a flat 20px (2026-12-04). */}
        <p className="mt-[clamp(1.25rem,1.7vw,2rem)] max-w-[46ch] text-lead leading-relaxed text-bone">
          A place for players, fans and brands to show up, get seen and be part of something bigger than the final whistle.
        </p>
      </div>
    </section>
  );
}
