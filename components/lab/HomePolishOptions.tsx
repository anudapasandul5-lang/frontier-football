import raw from "@/content.js";
import { pad, Paths } from "@/components/acts/Story";
import { Roll } from "@/components/primitives/Roll";
import { SplitReveal } from "@/components/primitives/SplitReveal";
import { TickRule } from "@/components/primitives/TickRule";

/* Home polish lab (2026-11-30): two more takes on the two weakest parts of
   Home (option K), the opening line and the Sunday Socials ending. The owner
   picked take 2 (2026-11-30); Home now shows it. Delete this file once the owner picks. Copy from content.js and
   Home only; photos whole. */

const about = raw.aboutIntro as string;
const button = "btn flex min-h-12 items-center px-8 font-display text-button font-bold uppercase";
const closingLine = "Sunday Socials are planned for later. Teams and solo players can message us now to hear first when they open.";

/* Opening 3, headline: the line is the second headline after the hero, full
   width, with the year in yellow like the hero's. */
export function StoryHeadline() {
  const [before, after] = about.split("2024");
  return (
    <section aria-labelledby="story-heading" data-tone="bone" className={`canvas-night ${pad} py-[clamp(3.5rem,11vh,7rem)]`}>
      <TickRule />
      <h2 id="story-heading" className="mt-[clamp(1.5rem,4vh,2.5rem)] mb-[clamp(3rem,9vh,6rem)] max-w-[30ch] font-serif text-[clamp(2rem,4.6vw,5rem)] leading-[1.02] font-normal text-balance">
        {before}
        <span className="text-yellow">2024</span>
        {after}
      </h2>
      <Paths />
    </section>
  );
}

/* Ending 3, type only: no stand-in photo; the name is set as big as the
   page allows, the line and the button under it. */
export function ClosingType() {
  return (
    <section aria-labelledby="closing-heading" data-tone="bone" className={`canvas-night ${pad} pt-[clamp(2rem,5vh,3.5rem)] pb-[clamp(3rem,9vh,6rem)]`}>
      <TickRule />
      <SplitReveal
        id="closing-heading"
        lines={["Sunday Socials."]}
        step={80}
        // 7.4vw fills the row on desktop (the line is ~12.4em wide); phones wrap to two lines.
        className="mt-[clamp(1.5rem,4vh,2.5rem)] font-display text-[clamp(2.75rem,7.4vw,9rem)] leading-[0.85] font-bold uppercase"
      />
      <div className="mt-[clamp(1.5rem,4vh,2.5rem)] flex flex-wrap items-end justify-between gap-6">
        <p className="max-w-[40ch] text-lead leading-snug">{closingLine}</p>
        <a href="/contact" className={`${button} bg-yellow text-ink hover:bg-bone`}>
          <Roll>Get in touch</Roll>
        </a>
      </div>
    </section>
  );
}
