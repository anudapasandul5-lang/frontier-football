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
      id="who-we-are"
      aria-labelledby="who-heading"
      data-tone="bone"
      data-chapter="Who we are"
      // Tight, cohesive rhythm on both desktop and mobile: photo bleeds full width on
      // phones with top/bottom night dissolves so it melts cleanly out of Hero and into
      // the copy below (never overlapping players).
      className="canvas-night relative overflow-hidden pt-2 pb-[clamp(2.5rem,7vh,4.5rem)] md:h-[94svh] md:p-0"
    >
      {/* Desktop: photo right-aligned, moved up so its top 9svh is cut, left edge masked into night,
          top & bottom edges dissolved into night so there is no horizontal cut from Hero
          or into Milestones. Phone: full-bleed uncropped photo with matching top & bottom
          feathered night dissolves. */}
      <div className="relative overflow-hidden md:absolute md:-top-[9svh] md:right-0 md:h-[94svh]">
        <img
          data-reveal
          src={STILL.src}
          srcSet={phoneSrcSet(STILL.src)}
          sizes="(max-width: 767px) 100vw, 150svh"
          alt="Two players battle for the ball under the floodlights at night"
          width={STILL.w}
          height={STILL.h}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="emerge block h-auto w-full rounded-none md:h-full md:w-auto md:max-w-none md:[mask-image:linear-gradient(to_right,transparent,rgba(0,0,0,0.04)_8%,rgba(0,0,0,0.16)_16%,rgba(0,0,0,0.38)_24%,rgba(0,0,0,0.66)_31%,rgba(0,0,0,0.88)_37%,#000_42%)]"
        />
        {/* Top eased night dissolve: photo emerges smoothly out of Hero's bottom fade. */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[26%] bg-[linear-gradient(to_bottom,#0a0a0a_0%,rgba(10,10,10,0.84)_24%,rgba(10,10,10,0.46)_54%,rgba(10,10,10,0.12)_80%,transparent_100%)] md:h-[19svh]"
        />
        {/* Bottom night dissolve, kept short so the ball and boots stay in view; the photo also
            sits higher on desktop, the player's head just under the menu (Thariq and Anuda, 2026-12-24). */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[11%] bg-[linear-gradient(to_bottom,transparent_0%,rgba(10,10,10,0.08)_35%,rgba(10,10,10,0.35)_65%,rgba(10,10,10,0.75)_85%,#0a0a0a_100%)]"
        />
      </div>
      {/* Text starts about a third down on desktop, level with the pitch, never under the 5rem floating header. */}
      <div className="relative z-[2] mt-[clamp(1rem,3.5vw,2rem)] px-[clamp(1rem,2.5vw,3rem)] md:absolute md:inset-x-0 md:top-0 md:mt-0 md:pt-[max(calc(5rem+1.5rem),30svh)]">
        <SplitReveal
          id="who-heading"
          lines={["A\u00a0platform\u00a0for", "Sri\u00a0Lanka’s", "football", "community."]}
          wordClass={{ "Sri\u00a0Lanka’s": "text-yellow" }}
          className="max-w-[18ch] font-display text-[clamp(1.35rem,6vw,2.15rem)] leading-[0.92] font-normal uppercase [font-synthesis:none] md:max-w-[44vw] md:text-[clamp(1.75rem,2.9vw,3.1rem)]"
        />
        {/* Gap grows with the heading (20px on phones, ~32px at 1920) instead of a flat 20px (2026-12-04). */}
        <p
          data-reveal
          style={{ "--reveal-delay": "160ms" } as React.CSSProperties}
          className="fade-up mt-[clamp(1.25rem,1.7vw,2rem)] max-w-[46ch] text-lead leading-relaxed text-bone"
        >
          A place for players, fans and brands to show up, get seen and be part of something bigger than the final whistle.
        </p>
      </div>
    </section>
  );
}
