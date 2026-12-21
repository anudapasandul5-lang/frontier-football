import raw from "@/content.js";
import { parseContent, stats } from "@/lib/content-data";
import { SplitReveal } from "@/components/primitives/SplitReveal";
import { CountUpFigure } from "@/components/motion/CountUpFigure";
import { CourtScene } from "@/components/motion/CourtScene";

/* Act 4, the numbers as emotional beats (opus55, after United's "5 Billion
   Fans"): each figure gets a screen of its own, oversized, counting up as it
   arrives, over a WebGL futsal court that draws itself as the reader scrolls
   (CourtScene). The court is the platform the Moment act says was missing.

   Every figure, label and date is content.js's stats (owner, asOf), in its
   order; the lead is its first row, 3.4M+ social media views today. The bars
   under each figure are the owner's United-style stat bars (2026-09-23), one
   per brand colour (owner kept them, 2026-10-27, after an all-yellow trial).
   Copy: Ground 0 came first
   (content.js, owner 2026-09-22); six seasons and the watch-alongs are
   content.js. The signed-off Milestones paragraph mentions Turf Wars;
   its separate section stays removed. */

/* The brand colour each stat bar used to carry now colours the figure itself
   (owner plan, 2026-10-28: the counters and the bars under the numbers are gone). */
// Home palette cleanup (owner, 2026-12-21): black, white, Racing Yellow + subtle Hyper Blue only (no orange/red).
// Alternating Racing Yellow and crisp white across the figures (both >16:1 on #0a0a0a).
const figureColours = ["text-yellow", "text-bone"];

export function Numbers() {
  const data = parseContent(raw);
  const all = stats(data);
  if (all.length === 0) return null;

  return (
    <section id="numbers" data-tone="bone" aria-labelledby="numbers-heading" className="canvas-night relative overflow-clip">
      {/* -mb lets the stuck layer hang up to a screen past the section's end;
          overflow-clip (not hidden, which would break sticky) cuts it there so
          it never paints over the next act. */}
      {/* data-blend-fade: CanvasBlend fades this layer out while the colours
          blend into Competitions, so its cut at the section end never shows (2026-11-27). */}
      <div aria-hidden="true" data-blend-fade className="sticky top-0 z-0 -mb-[100svh] h-svh overflow-hidden">
        <CourtScene />
        {/* Feathered horizontal readability scrim (no hard vertical edge across the court). */}
        <span className="absolute inset-0 bg-night/30 md:bg-[linear-gradient(to_right,rgba(10,10,10,0.52)_0%,rgba(10,10,10,0.38)_40%,rgba(10,10,10,0.12)_64%,transparent_82%)]" />
        {/* Top eased night dissolve so the WebGL court and dot grid emerge seamlessly out of Who We Are. */}
        <span className="absolute inset-x-0 top-0 h-[20svh] bg-[linear-gradient(to_bottom,#0a0a0a_0%,rgba(10,10,10,0.88)_22%,rgba(10,10,10,0.5)_52%,rgba(10,10,10,0.14)_80%,transparent_100%)] md:h-[26svh]" />
        {/* Bottom viewport dissolve inside the sticky layer. */}
        <span className="absolute inset-x-0 bottom-0 h-[20svh] bg-[linear-gradient(to_bottom,transparent_0%,rgba(10,10,10,0.14)_22%,rgba(10,10,10,0.5)_52%,rgba(10,10,10,0.86)_78%,#0a0a0a_100%)] md:h-[24svh]" />
      </div>

      {/* Section-anchored bottom night dissolve: sits at the real bottom edge of #numbers
          above the sticky court (z-0) and below the figures (z-2), so overflow-clip never
          chops the WebGL court lines along a hard horizontal line above Play / Watch / Partner. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[24svh] bg-[linear-gradient(to_bottom,transparent_0%,rgba(10,10,10,0.16)_20%,rgba(10,10,10,0.54)_50%,rgba(10,10,10,0.88)_76%,#0a0a0a_100%)] md:h-[32svh]"
      />

      <div className="relative z-[2]">
        {/* Compact top padding so Milestones follows Who We Are's dissolved edge without a dead black band. */}
        <div className="flex flex-col gap-[clamp(2rem,7vh,4rem)] px-[clamp(1rem,2.5vw,3rem)] pt-[clamp(2rem,6vh,4.5rem)] pb-[clamp(2.5rem,7vh,4.5rem)]">
          {/* One long word ("Milestones.") fills the row on its own, so the
              paragraph sits under it; side by side it ran into the copy. */}
          {/* Starts on the tick rule's edge, the logo's margin (owner, 2026-11-27;
              replaces the 2026-10-28 indent). */}
          <div className="flex flex-col gap-6 md:gap-10">
            <SplitReveal
              id="numbers-heading"
              lines={["Milestones."]}
              stopClass="text-yellow"
              className="font-display text-display-l leading-[0.86] font-normal uppercase [font-synthesis:none]"
            />
            <div className="flex max-w-[44ch] flex-col gap-4">
              {/* "As of" date label removed (owner, 2026-12-01: "remove"); asOf stays in content.js. */}
              <p
                data-reveal
                style={{ "--reveal-delay": "120ms" } as React.CSSProperties}
                className="fade-up text-lead leading-relaxed text-bone"
              >
                {raw.milestones}
              </p>
            </div>
          </div>
        </div>

        <dl className="pb-[clamp(2.5rem,8vh,5rem)]">
          {all.map((s, i) => (
            <div
              key={s.label}
              data-reveal
              className={`fade-up frame flex min-h-[28svh] flex-col justify-center gap-4 max-md:min-h-0 max-md:py-10 ${i % 2 ? "md:items-end md:text-right" : ""}`}
            >
                <dt className="font-display text-[calc(clamp(2rem,4.5vw,4.5rem)*0.6)] leading-[0.9] font-bold uppercase">
                  {s.label}
                </dt>
                <dd className={`flex flex-col gap-5 ${i % 2 ? "md:items-end" : ""}`}>
                  <CountUpFigure
                    figure={s.figure}
                    className={`font-display text-[calc(clamp(4.5rem,min(15vw,21svh),11rem)*0.6)] leading-[0.8] font-bold uppercase ${figureColours[i % figureColours.length]}`}
                  />
                </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
