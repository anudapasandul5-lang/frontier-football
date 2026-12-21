import type { CSSProperties } from "react";
import raw from "@/content.js";
import { phoneSrcSet } from "@/lib/phone-image";
import { publicWebpSize } from "@/lib/webp-size";
import { Roll } from "@/components/primitives/Roll";
import { Manifesto as ManifestoLine } from "@/components/motion/Manifesto";

/* Home, act 2 (option K "Studio", picked by the owner 2026-11-30): the about
   line, then the three ways in (play, watch, partner) side by side. Each
   column is photo, word, line, button; a subgrid lines the rows up across
   columns.
   Copy from content.js and the K lab; every photo whole on black. */

export const pad = "px-[clamp(1rem,2.5vw,3rem)]";

const photo = (src: string, alt: string) => ({ src, alt, ...publicWebpSize(src) });

const paths = [
  {
    key: "play",
    word: "Play",
    href: "/community#sunday-league",
    cta: "Play with us",
    body: "Six seasons. One venue. The same turf, new rivalries every season, and a place that started to feel like home.",
    // Owner, 2026-11-30: Play shows the night photo of a player facing the opposition.
    photo: photo("/home/moment-crowd.webp", "A player in a blue number 10 shirt faces the opposition on a futsal pitch under floodlights"),
  },
  {
    key: "watch",
    word: "Watch",
    // Owner, 2026-11-30: Watch goes to the Watch Parties chapter of the gallery.
    href: "/gallery#watch-parties",
    cta: "Watch with us",
    body: "The big games hit different when you watch them together. Strangers turned into friends, every goal got a roar.",
    // Owner, 2026-11-30 (final round): the owner's own photo, two friends roaring at a goal, arm in arm.
    // Owner, 2026-12-02: the Norway v England photo, as on the gallery card.
    photo: photo("/champions/wa-norway-england.webp", "Supporters leap up with their arms raised at the Norway v England watch party"),
  },
  {
    key: "partner",
    word: "Partner",
    href: "/collaborate",
    cta: "Partner with us",
    body: "Be in front of football fans at the event and in the posts after it. Hype Bam was in fans’ hands at our watch parties at Main Sports Bar.",
    // Owner, 2026-11-30: a fan drinking the can, landscape; it shows the Hype Bam line.
    photo: photo("/pages/offer-visibility-can.webp", "A fan drinks a Hype Bam energy drink at a Frontier watch party at Main Sports Bar"),
  },
];

// Home palette cleanup (owner, 2026-12-21): Racing Yellow + subtle Hyper Blue only (no Turbo Orange).
const dots = ["text-yellow", "text-blue", "text-yellow"];
const ghost = "btn inline-flex min-h-12 items-center border-2 border-bone px-6 font-display text-button font-bold uppercase hover:border-yellow hover:bg-yellow hover:text-ink";
// Owner 2026-12-04: more Hyper Blue. Watch (the blue dot) fills blue on hover; bone on #172bff is 6.4:1.
const ghostBlue = "btn inline-flex min-h-12 items-center border-2 border-bone px-6 font-display text-button font-bold uppercase hover:border-blue hover:bg-blue hover:text-bone";
const ghosts = [ghost, ghostBlue, ghost];

/* Each column is as wide as its photo's shape, so all three photos come out the
   same height: tops and bottoms line up with no crop (2026-11-30 polish; the
   Partner photo is 4:3, the others 3:2). */
const columns = { "--cols": paths.map((p) => `minmax(0,${(p.photo.w / p.photo.h).toFixed(3)}fr)`).join(" ") } as CSSProperties;

export function Paths() {
  return (
    <ol style={columns} className="grid gap-x-[clamp(1rem,2vw,2rem)] gap-y-12 md:grid-cols-[var(--cols)] md:grid-rows-[auto_auto_1fr_auto]">
      {paths.map((p, i) => (
        <li key={p.key} className="grid gap-4 md:row-span-4 md:grid-rows-subgrid md:gap-y-4">
          <img
            src={p.photo.src}
            srcSet={phoneSrcSet(p.photo.src) ?? undefined}
            sizes="(min-width: 768px) 33vw, 100vw"
            alt={p.photo.alt}
            width={p.photo.w}
            height={p.photo.h}
            loading="lazy"
            decoding="async"
            className="block h-auto w-full rounded-[var(--radius-photo)] bg-night object-contain"
          />
          <h3 className="mt-2 font-display text-[clamp(1.75rem,9vw,3rem)] leading-[0.9] font-bold uppercase md:text-[clamp(1.75rem,3vw,3rem)]">
            {p.word}
            <span className={dots[i]}>.</span>
          </h3>
          <p className="max-w-[38ch] text-base leading-snug text-bone/85 md:text-lg">{p.body}</p>
          <a href={p.href} className={`${ghosts[i]} justify-self-start`}>
            <Roll>{p.cta}</Roll>
          </a>
        </li>
      ))}
    </ol>
  );
}

export function Story() {
  return (
    <section aria-labelledby="story-heading" data-tone="bone" className={`canvas-night ${pad} py-[clamp(3.5rem,11vh,7rem)]`}>
      {/* Take 2 (owner, 2026-11-30): no label, the line starts at the page edge in line with
          the photos. The line is ~61em long, so 26em keeps it to three lines on every desktop. */}
      <h2 id="story-heading" className="mt-[clamp(1.5rem,4vh,2.5rem)] mb-[clamp(3rem,9vh,6rem)] max-w-[26em] font-serif text-[clamp(1.75rem,3.2vw,3.5rem)] leading-[1.06] font-normal text-balance">
        {raw.aboutIntro as string}
      </h2>
      <Paths />
    </section>
  );
}

/* Owner, 2026-11-30 (final round): on Home the three ways in sit after Milestones
   with no about line above them; Who We Are is back as the second section. */
export function Ways() {
  return (
    <section aria-label="Play, watch or partner" data-tone="bone" className={`canvas-night ${pad} py-[clamp(3.5rem,11vh,7rem)]`}>
      <div className="mt-[clamp(1.5rem,4vh,2.5rem)]">
        <Paths />
      </div>
    </section>
  );
}

/* A breath between Milestones and Partners: three words, as big as the page
   allows, in the story colours. Watch uses a lighter
   Hyper Blue: #172bff on night is 2.66:1, under the 3:1 large-text floor; owner asked for exact #172bff anyway (2026-12-04). */
export function Manifesto() {
  return (
    <section aria-labelledby="manifesto-heading" data-tone="bone" className={`canvas-night ${pad} pt-[clamp(5rem,18vh,12rem)] pb-[clamp(3rem,10vh,7rem)]`}>
      <ManifestoLine
        id="manifesto-heading"
        // Owner, 2026-11-30: three words, after the Pinterest "Play. Compete. Connect." pins;
        // the long line was already in Who We Are.
        text="Play. Watch. Partner."
        accents={{ play: "text-bone", watch: "text-blue", partner: "text-yellow" }}
      />
    </section>
  );
}
