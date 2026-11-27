import raw from "@/content.js";
import { parseContent } from "@/lib/content-data";
import { competitionPhotos } from "@/lib/home-photos";
import { phoneSrcSet } from "@/lib/phone-image";
import { SplitReveal } from "@/components/primitives/SplitReveal";
import { Roll } from "@/components/primitives/Roll";
import { ChapterLabel } from "@/components/primitives/ChapterLabel";
import { TickRule } from "@/components/primitives/TickRule";

/* Act 5, one row per competition in time order: blue Ground Zero, teal Turf
   Wars, green 4 x 4 Series, red Division 0.

   History, all owner calls: a pinned sideways slider (rejected twice,
   2026-09-24), three solid colour cards (2026-09-24), a poster wall (rejected
   built, 2026-09-28), then the sticky "deck" (replaced 2026-09-30). Now the
   index, picked from a static mock (2026-09-30, after the split-screen was
   tried and dropped as generic): huge names in a list beside one photo stage.
   Hover or focus a row (pointer screens at md+; touch screens show every row's own photo) and it fills with its colour and the stage swaps to
   its photo. Below md each row carries its own photo. Row number dropped
   (numbered tags read as template).
   Plain server markup, CSS-only swap. No section heading (owner), only
   the micro-label. A competition deleted from content.js leaves the act. */
type Tone = "blue" | "teal" | "green" | "red" | "yellow";
type Shot = { src: string; alt: string; credit?: string; focus?: string };
type Row = { tone: Tone; name: string; photo: Shot | null };

/* Every event photo shows whole, at its full quality: object-contain on black,
   never cropped (owner, 2026-11-27). This replaced the 2026-10-20 tall stage
   crops (zoomed cut-outs that looked soft and cut people off). */

// Literal class names, so Tailwind emits them and the --color-* they read.
const hoverFill: Record<Tone, string> = {
  // Blue, teal (also Hyper Blue) and red take bone type: black on them fails AA (brand kit v3).
  blue: "hover:bg-blue hover:text-bone focus-within:bg-blue focus-within:text-bone",
  teal: "hover:bg-teal hover:text-bone focus-within:bg-teal focus-within:text-bone",
  green: "hover:bg-green hover:text-ink focus-within:bg-green focus-within:text-ink",
  red: "hover:bg-red hover:text-bone focus-within:bg-red focus-within:text-bone",
  yellow: "hover:bg-yellow hover:text-ink focus-within:bg-yellow focus-within:text-ink",
};

export function Competitions() {
  const data = parseContent(raw);
  const competition = (name: string) => data.competitions.find((c) => c.name === name);
  const divisionZero = competition("Division 0");
  const tournament = competition("Ground Zero");
  const turfWars = competition("Turf Wars");

  const rows: Row[] = [];
  // Owner-approved 2026-09-23 (HOUSE-RULES section 7, content.js): this
  // ThePapare frame carries its own watermark, so its credit shows on the row.
  if (tournament?.photo)
    rows.push({
      tone: "blue",
      name: tournament.name!,
      photo: { src: tournament.photo, alt: tournament.photoAlt ?? "", credit: tournament.photoCredit ?? undefined },
    });
  if (turfWars?.photo)
    rows.push({
      tone: "teal",
      name: turfWars.name!,
      photo: { src: turfWars.photo, alt: turfWars.photoAlt ?? "" },
    });
  rows.push({
    tone: "green",
    name: "4 x 4 Series",
    photo: competitionPhotos["4 x 4 Series"],
  });
  const party = data.watchAlongs.find((event) => event.photo?.startsWith("/champions/wa-"));
  if (party)
    rows.push({
      tone: "yellow",
      name: "Watch Parties",
      photo: { src: party.photo!, alt: party.photoAlt ?? "" },
    });

  if (divisionZero)
    rows.push({
      tone: "red",
      name: "Division 0",
      photo: competitionPhotos["Division 0"],
    });

  const shot = (r: Row, sizes: string, className: string) => {
    if (!r.photo) return null;
    const src = r.photo.src;
    return (
      <img
        src={src}
        srcSet={phoneSrcSet(src)}
        sizes={sizes}
        alt={r.photo.alt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        className={className}
      />
    );
  };
  const credit = (r: Row) =>
    r.photo?.credit ? <figcaption className="absolute top-0 right-0 z-10 bg-ink px-3 py-1.5 text-xs text-bone">Photo: {r.photo.credit}</figcaption> : null;

  return (
    <section id="competitions" data-tone="bone" data-chapter="Events" aria-labelledby="competitions-label" className="canvas-bone pt-[clamp(1rem,3vh,2rem)] pb-[clamp(2rem,5vh,3.5rem)]">
      {/* Opens like Milestones (tick rule, then a big revealing word, on the
          same full-width margin as the logo) so the two acts read as one run,
          with less dark between them (owner, 2026-11-27). The list shares that
          margin too, so it reads as part of the page, not a boxed insert. */}
      <div className="px-[clamp(1rem,2.5vw,3rem)]">
        <TickRule />
        <div className="mt-[clamp(2rem,7vh,4rem)]">
          <ChapterLabel n="03">Events</ChapterLabel>
        </div>
        <SplitReveal
          as="h2"
          id="competitions-label"
          lines={["Events."]}
          className="mt-4 font-display text-display-l leading-[0.86] font-bold uppercase"
        />

        {/* Index: the names are the interface. On a pointer screen, hovering
            (or tabbing to) a row fills it with its colour and swaps the photo
            on the stage (CSS only, .comp in globals.css). Below md each row
            carries its own photo and the stage is not rendered. */}
        <div className="comp mt-10 grid border-t-2 border-current">
          <ul className="flex flex-col">
            {rows.map((r, i) => (
              <li
                key={r.tone}
                data-i={i}
                className={`comp__item relative flex flex-col justify-center gap-4 border-b-2 border-current py-6 transition-colors duration-200 md:flex-1 md:py-4 md:pr-6 ${hoverFill[r.tone]}`}
              >
                {/* No tag lines over the names or photos (owner, 2026-11-27). */}
                <div className="comp__name flex flex-col gap-3">
                  <div className="flex items-baseline gap-[clamp(0.75rem,2vw,1.5rem)]">
                    <span aria-hidden="true" className="font-display text-lead font-bold text-yellow tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    {/* Real link (all rows go to the events page); the stretched ::after makes the
                        whole row the target and gives keyboard users a stop that does something. */}
                    <a href="/events" className="after:absolute after:inset-0 after:content-['']">
                      <SplitReveal
                        as="h3"
                        lines={[r.name]}
                        className="font-display text-title leading-[0.86] font-bold text-balance uppercase"
                      />
                    </a>
                  </div>
                </div>
                {/* The frame hugs the whole photo: rounded, no black bars, nothing cropped (owner, 2026-11-27). */}
                <figure className="comp__rowshot photo-frame relative overflow-hidden">
                  {shot(r, "100vw", "block h-auto w-full")}
                  {credit(r)}
                </figure>
              </li>
            ))}
          </ul>
          <div className="comp__stage relative hidden overflow-hidden">
            {rows.map((r, i) => (
              <figure key={r.tone} data-i={i} aria-hidden="true" className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 ease-(--ease-out) first:opacity-100">
                {/* The frame hugs the whole photo: rounded corners, no black bars,
                    nothing cropped, the credit on its corner (owner, 2026-11-27). */}
                <div className="photo-frame relative overflow-hidden">
                  {shot(r, "48vw", "block h-auto w-auto max-w-full max-h-[min(60svh,520px)]")}
                  {credit(r)}
                </div>
              </figure>
            ))}
          </div>
        </div>
        <a href="/events" className="btn mt-8 inline-flex min-h-12 items-center border-2 border-current px-6 font-display text-button font-bold uppercase hover:bg-ink hover:text-bone">
          <Roll>See all events</Roll>
        </a>
      </div>
    </section>
  );
}
