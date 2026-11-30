import { Roll } from "@/components/primitives/Roll";
import { SplitReveal } from "@/components/primitives/SplitReveal";

/* Act 9. The home page ends on a choice: the Sunday League line (moved here
   from Who We Are by the owner, 2026-11-27) and a way to get in touch. The
   league is planned, not open; the copy says so. The team photo is a stand-in
   until the owner adds the final one; its ThePapare watermark stays, so the
   credit is printed. It shows whole, never cropped. */
const TEAM = { src: "/home/community-team.webp", w: 1280, h: 853 };

const button = "btn flex min-h-12 items-center px-8 font-display text-button font-bold uppercase";

// `play={false}` drops Play with us where the page already offers it (Home lab K).
export function Closing({ play = true }: { play?: boolean } = {}) {
  return (
    <section
      aria-labelledby="closing-heading"
      data-tone="bone"
      data-chapter="Next"
      className="canvas-ink border-t border-bone/15 px-[clamp(1rem,2.5vw,3rem)] py-[clamp(1.75rem,5vh,3rem)]"
    >
      {/* Copy sits in the middle of the photo's height again (owner, 2026-11-28: "move it how it was before"). */}
      <div className="grid items-center gap-[clamp(1.5rem,4vw,4rem)] md:grid-cols-12">
        {/* Gentler drift here (owner, 2026-11-28: "parallax too much here"). */}
        <figure className="relative [--drift:0.75rem] md:col-span-7">
          <img
            // No smaller copies (owner, 2026-11-28): the original is only 1280px, so the
            // 1200px copy looked soft. Every screen gets the full file, encoded at q95.
            src={TEAM.src}
            alt="Six smiling players in matching black and gold kits, with their goalkeeper in teal, line up on the pitch"
            width={TEAM.w}
            height={TEAM.h}
            loading="lazy"
            decoding="async"
            className="block h-auto w-full object-contain"
          />
          <figcaption className="absolute top-0 right-0 z-10 bg-ink px-3 py-1.5 text-xs text-bone">Photo: ThePapare</figcaption>
        </figure>
        <div className="flex flex-col items-start gap-[clamp(1.5rem,4vh,2.5rem)] md:col-span-5">
          <SplitReveal id="closing-heading" lines={["Sunday", "Socials."]} step={80} className="community-mark font-display leading-[0.8] font-bold uppercase" />
          <p className="max-w-[34ch] text-lead leading-snug">Sunday Socials are planned for later. Teams and solo players can message us now to hear first when they open.</p>
          <div className="flex flex-wrap items-center gap-3">
            {play ? (
              <a href="/community#sunday-league" className={`${button} bg-yellow text-ink hover:bg-bone`}>
                <Roll>Play with us</Roll>
              </a>
            ) : null}
            <a href="/contact" className={`${button} ${play ? "border-2 border-bone hover:bg-bone hover:text-ink" : "bg-yellow text-ink hover:bg-bone"}`}>
              <Roll>Get in touch</Roll>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
