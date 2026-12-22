import type { Metadata } from "next";
import Link from "next/link";
import { ViewTransition } from "react";
import raw from "@/content.js";
import { albumIds } from "@/lib/album-data";
import { albumFacts } from "@/lib/album-facts";
import { galleryChapters, type Chapter, type StoryAlbum } from "@/lib/gallery-story";
import { coverFor, reel, type ReelFrame } from "@/lib/highlights";
import { NextPage } from "@/components/pages/NextPage";
import { PageShell } from "@/components/pages/PageShell";
import { SplitReveal } from "@/components/primitives/SplitReveal";import { phoneSrcSet } from "@/lib/phone-image";
import { stageLines } from "@/lib/stage-lines";

export const metadata: Metadata = { title: "Gallery" };

/* The opening reel is the hero (plan stress test 3: a photo hero plus a reel
   pushed the albums to the third screen). One row, under the heading, slides
   with the scroll (data-drift, no autoplay, so reduced motion is simply
   still); the row above the heading was removed by the owner, 2026-09-24.
   Each row holds its frames twice so a slide never shows a gap; the
   copy is hidden from assistive tech and the tab order. */
function ReelRow({ frames, drift, lead = false }: { frames: ReelFrame[]; drift: string; lead?: boolean }) {
  return (
    // Start where the drift (Interactions) puts the row at the top of the
    // page, a sixth of its width in. From 0, frame 3 only slid into view
    // once the script ran, which held the phone LCP ~3.5s after it loaded.
    <div data-drift={drift} data-drift-flat className="flex w-max gap-2 sm:gap-3" style={{ transform: "translate3d(-16.667%, 0, 0)" }}>
      {[0, 1].map((copy) =>
        frames.map((f, i) => {
          // The drift opens about a frame and a half in, so frames 1-3 are what
          // a phone sees first (frame 3 is its LCP): they get the bandwidth.
          // The duplicate copy loads lazily.
          const first = lead && !copy && i < 3;
          const img = (
            <img
              src={f.src}
              alt={copy ? "" : f.alt}
              width={f.w}
              height={f.h}
              decoding="async"
              fetchPriority={first ? "high" : "auto"}
              loading={copy ? "lazy" : undefined}
              className="h-[clamp(100px,19svh,225px)] w-auto"
            />
          );
          const key = `${copy}-${f.src}`;
          return f.albumId ? (
            // No prefetch: a prefetched album page brings its full-size hero
            // as a high-priority preload (~400KB), racing the reel on a phone.
            <Link key={key} href={`/albums/${f.albumId}`} prefetch={false} aria-hidden={copy ? true : undefined} tabIndex={copy ? -1 : undefined} className="press photo-frame block shrink-0 overflow-hidden">
              {img}
            </Link>
          ) : (
            <span key={key} className="photo-frame block shrink-0 overflow-hidden">
              {img}
            </span>
          );
        }),
      )}
    </div>
  );
}

function Reel() {
  return (
    <>
    <section data-tone="bone" data-chapter="Gallery" aria-labelledby="page-heading" className="canvas-night relative isolate flex min-h-svh flex-col gap-[clamp(1rem,3svh,2rem)] overflow-hidden pt-4 pb-6">
      {/* Owner-picked watch-party group selfie, 2026-12-01. */}
      <img
        src="/heroes/gallery-selfie.webp"
        srcSet={phoneSrcSet("/heroes/gallery-selfie.webp")}
        sizes="(max-width: 767px) 150svh, 100vw"
        alt="A fan holds a phone showing a group selfie at a Frontier watch party at Main Sports Bar"
        width={2400}
        height={1602}
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 -z-10 size-full object-cover object-center max-md:object-[35%_center]"
      />
      <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-night/40 to-night/20" />
      <div aria-hidden="true" className="h-20 shrink-0" />
      {/* Title and paragraph match PageHero exactly (Thariq round, 2026-12-01:
          one alignment rule): same headline size, same left edge, same start
          height. The -1rem and the clamp offset this section's own pt-4 and gap. The paragraph
          replaced "The moments." (owner, 2026-10-29). */}
      <div className="flex flex-1 flex-col px-[clamp(1rem,2.5vw,3rem)] pt-[max(0px,calc(clamp(2.5rem,6svh,4rem)-1rem-clamp(1rem,3svh,2rem)))] md:pt-[calc(70svh-5rem-1rem-clamp(1rem,3svh,2rem))]">
        <SplitReveal
          as="h1"
          id="page-heading"
          lines={["Gallery"]}
          lineClassName="last:text-yellow"
          className="font-display text-[calc(clamp(2.5rem,calc(7.4vw+36px),9.375rem)*0.6)] leading-[0.84] font-bold uppercase"
        />
        <p className="mt-6 max-w-[46ch] text-lead leading-[1.45] text-bone/90 lg:translate-y-[4px] [text-shadow:0_1px_10px_rgb(0_0_0/0.75)]">
          {/* Facts from content.js: SZN 1-6, Ground 0, Division 0, the watch
              parties, and aboutIntro's "two years in". */}
          Six seasons of the 4 x 4 Series, Ground 0, Division 0 and every watch party in between. Two years of Frontier nights, one album at a time. Look closely. You might be in one.
        </p>
      </div>
      {/* Full-screen hero, reel along its foot (owner, 2026-10-28, later the
          same night: "full bleed the gallery hero"). Every reel frame once, so
          no photo repeats on screen. */}
      <div className="pt-[clamp(1rem,3svh,2rem)]">
        <ReelRow frames={reel} drift="0.14" lead />
      </div>
    </section>
    </>
  );
}

/* The album's cover, morphing into its hero on the album page. Both pages
   pick the picture with coverFor, so the two ends of the morph match. */
function Cover({ album, className }: { album: StoryAlbum; className: string }) {
  const cover = coverFor(album);
  if (!cover) return null;
  return (
    <ViewTransition name={`album-cover-${album.id}`} share="album-cover" default="none">
      <img src={cover.src} srcSet={phoneSrcSet(cover.src)} sizes="(min-width: 768px) 50vw, 100vw" alt={cover.alt || `${album.title}.`} width={1600} height={900} loading="lazy" decoding="async" className={className} />
    </ViewTransition>
  );
}

/* Seasons and tournaments as photo cards (owner, 2026-09-24: full-screen
   bands were too big, index rows hid the photos behind a hover). Three to a
   row, 4:5, the name over the photo. Four to a row from 1024px (owner, 2026-12-01:
   "make the gallery cards smaller", "fix the look", then six a row was "too
   small"). Every chapter uses these cards, watch parties too (owner,
   2026-12-01: "make watch parties like that too"), three a row
   ("but only three on each row") across the full width ("no big space
   here"), each card near square from 1024px so it keeps the height he
   picked. The foot is slim like the Who We Are run
   grid, name and arrow, the champion under it. An album whose own frames are
   watermarked shows its clean Frontier photo if it has one; with none it is a
   yellow card carrying just the name. */
const cardPositions: Record<string, string> = {
  "szn-2": "object-bottom",
  "wa-semi-eng-arg": "object-[40%_center]",
};

// One title size for every album card. On a phone it stays small enough that
// "Ground 0" fits one line and "Argentina" fits the card in a two-column grid.
const CARD_TITLE_SIZE = "text-[clamp(0.8rem,3.8vw,0.95rem)] sm:text-[clamp(1.25rem,2.2vw,2.25rem)]";

function AlbumCards({ albums }: { albums: StoryAlbum[] }) {
  return (
    <ul className="frame grid gap-3 grid-cols-2 md:grid-cols-3 lg:grid-cols-3">
      {albums.map((album) => {
        // Watermarked albums have no clean cover; the inset (a clean Frontier
        // frame) stands in, never morphing, and with neither it is a yellow card.
        // An owner-picked card cover wins even on a watermarked album (SZN 5).
        const picked = coverFor(album);
        const cover = album.treatment === "photo" || picked?.src.startsWith("/pages/gallery-") ? picked : null;
        const pic = cover?.src ?? album.inset;
        const coverFit = album.id === "szn-3"
          ? "object-cover object-center"
          // SZN 5 and 6 fill the card like SZN 1-4 (owner, 2026-12-02: "make this image fit properly, same with season 6").
          : `object-cover ${cardPositions[album.id] ?? "object-[50%_30%]"} transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.04]`;
        // A pending album has no page yet: same card, not a link.
        const Card = album.pending ? "div" : Link;
        return (
          <li key={album.id}>
            <Card
              href={album.pending ? undefined! : `/albums/${album.id}`}
              // Text on the photo, at the foot (owner, 2026-10-29; 2026-12-01: "put the text
              // back on the photo"). 4:5 matches the season covers, so no ball is cropped off.
              className={`press photo-frame group relative flex aspect-[4/5] flex-col justify-end overflow-hidden ${pic ? "text-bone" : "bg-yellow text-ink"}`}
            >
              {cover ? (
                <Cover album={album} className={`absolute inset-0 size-full bg-night ${coverFit}`} />
              ) : pic ? (
                <img src={pic} srcSet={phoneSrcSet(pic)} sizes="(min-width: 768px) 33vw, 50vw" alt={album.photoAlt ?? ""} width={720} height={900} loading="lazy" decoding="async" className={`absolute inset-0 size-full bg-night ${album.pending ? "object-contain" : "object-cover object-[50%_30%] transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.04]"}`} />
              ) : null}
              {/* In the top corner, not under the name, so every name in a row sits on one line (owner, 2026-12-02). */}
              {album.pending ? <p className="absolute top-3 left-3 rounded-full bg-night/70 px-2.5 py-1 text-xs text-bone sm:top-5 sm:left-5">Photos coming soon</p> : null}
              {pic ? <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-night via-night/60 to-transparent" /> : null}
              <div className="relative flex flex-col gap-1 p-3 sm:p-5">
                {/* Every card title is one size (Thariq round, 2026-12-21: "can we please have all the text in the same size"). */}
                <h3 className={`flex flex-wrap items-end justify-between gap-2 font-display ${album.id.startsWith("szn-") ? "text-yellow" : ""} ${CARD_TITLE_SIZE} leading-[0.95] font-bold uppercase [text-wrap:balance]`}>
                  <span>
                    {(() => {
                      // "World Cup Semi-final: Spain vs France": the stage before the colon in yellow (owner, 2026-12-02).
                      // A trailing number stays on its word, so "Ground 0" never wraps to "Ground / 0" on a phone (owner, 2026-12-02).
                      const name = (album.short ?? album.title).replace(/ (\d+)$/, " $1");
                      const cut = name.indexOf(": ");
                      // Names with no stage (Ground 0, Turf Wars, Division 0) are yellow whole (owner, 2026-12-02); not on a yellow card.
                      return cut < 0 ? <span className={pic ? "text-yellow" : ""}>{name}</span> : (<><span className="block whitespace-pre-line text-yellow">{stageLines(name.slice(0, cut))}</span>{name.slice(cut + 2)}</>);
                    })()}
                  </span>
                  {album.pending ? null : <span aria-hidden="true" className="ml-auto text-[0.8em] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>}
                </h3>
                {album.champion ? (
                  <p className="text-xs leading-tight opacity-85 sm:text-base">
                    Champion <strong>{album.champion}</strong>
                  </p>
                ) : null}
              </div>
            </Card>
          </li>
        );
      })}
    </ul>
  );
}

function ChapterBlock({ chapter }: { chapter: Chapter }) {
  return (
    <section id={chapter.id} data-tone="bone" data-chapter={chapter.label} aria-labelledby={`${chapter.id}-heading`} className="canvas-night scroll-mt-4 pb-2 sm:pb-3">
      <header className={`frame flex flex-wrap items-end justify-between gap-x-8 gap-y-2 pb-8 ${chapter.id === "origins" ? "pt-[clamp(1.5rem,5vh,3rem)]" : "pt-[clamp(2.5rem,8vh,4.5rem)]"}`}>
        <h2 id={`${chapter.id}-heading`} className="font-display text-display-l leading-[0.9] font-bold uppercase">
          {chapter.label}
        </h2>
      </header>
      <AlbumCards albums={chapter.albums} />
    </section>
  );
}

export default function Gallery() {
  const chapters = galleryChapters(raw, albumFacts(albumIds(raw)));

  return (
    <PageShell hero={<Reel />}>
      {chapters.map((c) => (
        <ChapterBlock key={c.id} chapter={c} />
      ))}
      <NextPage current="/gallery" />
    </PageShell>
  );
}
