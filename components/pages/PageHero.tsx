import { ViewTransition, type CSSProperties, type ReactNode } from "react";
import { SplitReveal } from "@/components/primitives/SplitReveal";
import { phoneSrcSet } from "@/lib/phone-image";

/* The inner pages' first act, in the home page's language (owner, 2026-09-23:
   "redesign the other pages like you did the homescreen"). A full-screen
   Frontier photograph arrives behind the yellow broadcast wipe and settles
   from enlarged (data-zoom), the caps headline rises word by word, and a label
   row frames the foot of the screen like the home hero's lower third. The
   header floats over it and takes the tone of whatever canvas is below.

   Photos are full-resolution Drive frames in public/heroes/. The last headline
   line is yellow, the home hero's overprint, unless the page sets `accent`
   (Thariq round, 2026-12-01: "use other colors as well", kept subtle: only
   this one line changes; labels and buttons stay yellow). Blue is not offered:
   Hyper Blue on night is 2.66:1, under even the large-text floor. */
const accents = { yellow: "last:text-yellow", orange: "last:text-green", red: "last:text-red" };
export function PageHero({
  chapter,
  eyebrow,
  lines,
  photo,
  children,
  actions,
  transition,
  paragraphClassName = "",
  layout = "full",
  accent = "yellow",
}: {
  accent?: keyof typeof accents;
  chapter: string;
  eyebrow?: string;
  lines: string[];
  photo: { src: string; alt: string; position?: string; credit?: string };
  children?: ReactNode;
  actions?: ReactNode;
  /* Shared-element name: an album hero morphs from the gallery band that
     opened it. */
  transition?: string;
  /* Per-page desktop nudge for the paragraph (owner's Figma file, 2026-10-29). */
  paragraphClassName?: string;
  /* "split" (2026-11-27 polish): headline on night beside the whole photo, no
     overlay, not full-screen, so the inner pages stop opening the same way. */
  layout?: "full" | "split";
}) {
  if (layout === "split") {
    return (
      <>
      <section data-tone="bone" data-chapter={chapter} aria-labelledby="page-heading" className="canvas-night relative isolate">
        <div aria-hidden="true" className="h-20" />
        <div className="frame grid items-center gap-[clamp(1.5rem,4vw,4rem)] pt-[clamp(0.5rem,4vh,3rem)] pb-[clamp(1.75rem,5vh,3rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <div className="min-w-0">
            {eyebrow ? <p className="micro mb-4 text-label text-yellow">{eyebrow}</p> : null}
            <SplitReveal
              as="h1"
              id="page-heading"
              lines={lines}
              lineClassName={accents[accent]}
              stopGap
              smallStop
              className="flex flex-wrap gap-x-[0.22em] font-display text-display-xl leading-[0.84] font-bold uppercase"
            />
            {children ? <div className={`mt-6 max-w-[46ch] text-lead leading-[1.45] text-bone/90 ${paragraphClassName}`}>{children}</div> : null}
            {actions ? <div className="mt-7 flex flex-wrap gap-3">{actions}</div> : null}
          </div>
          <figure data-reveal className="wipe relative m-0 overflow-hidden">
            <span aria-hidden="true" className="wipe__layer wipe__flash absolute inset-0 z-10 bg-yellow" />
            <img
              src={photo.src}
              srcSet={phoneSrcSet(photo.src)}
              sizes="(min-width: 1024px) 55vw, 100vw"
              alt={photo.alt}
              width={2000}
              height={1335}
              fetchPriority="high"
              decoding="async"
              style={{ "--wipe-delay": "140ms" } as CSSProperties}
              className="wipe__layer block h-auto w-full"
            />
            {photo.credit ? <figcaption className="micro mt-2 text-bone/75">Photo: {photo.credit}</figcaption> : null}
          </figure>
        </div>
      </section>
      </>
    );
  }

  const image = (
    <img
      src={photo.src}
      srcSet={phoneSrcSet(photo.src)}
      // A full-height photo on a tall phone is cropped from a much wider frame.
      sizes="(max-width: 767px) 150svh, 100vw"
      alt={photo.alt}
      width={2000}
      height={1335}
      fetchPriority="high"
      decoding="async"
      data-zoom="0.16"
      style={{ "--wipe-delay": "140ms", objectPosition: photo.position ?? "center" } as CSSProperties}
      className="wipe__layer absolute inset-0 h-full w-full object-cover"
    />
  );

  return (
    <>
    <section
      data-tone="bone"
      data-chapter={chapter}
      aria-labelledby="page-heading"
      className="canvas-night relative isolate flex min-h-svh flex-col overflow-hidden"
    >
      <div aria-hidden="true" className="h-20 shrink-0" />
      <div data-reveal className="wipe absolute inset-0 -z-10 overflow-hidden">
        <span aria-hidden="true" className="wipe__layer wipe__flash absolute inset-0 bg-yellow" />
        {transition ? (
          <ViewTransition name={transition} share="album-cover" default="none">
            {image}
          </ViewTransition>
        ) : (
          image
        )}
        {/* Lighter than before (2026-11-27): dark only where the words sit. */}
        <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/35 to-transparent" />
        {/* Extra shade where the headline and paragraph sit, so the copy reads over busy, bright photos (jury 2026-11-27). */}
        <span aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_15%_70%,rgb(10_10_10/0.6),transparent)]" />
      </div>
      {photo.credit ? <p className="micro absolute top-24 right-4 z-10 bg-ink px-3 py-2 text-bone">Photo: {photo.credit}</p> : null}

      {/* Text sits left and mid-height like the FLOST8 hero (owner, 2026-10-28:
          "the headlines should sit like this"), on the shared frame gutter (2026-12-01; the frame was a centred 1170px box),
          which on a wide screen pushed the headline across the photo's faces. */}
      {/* One alignment rule (Thariq round, 2026-12-01): on desktop every page's
          headline starts at the same height (38svh down) instead of centring
          text of different lengths, and the paragraph and buttons share the
          headline's left edge. Gallery's hero uses the same values. */}
      <div className="flex flex-1 flex-col px-[clamp(1rem,2.5vw,3rem)] pb-[clamp(1.5rem,5vh,3.5rem)] max-md:justify-end max-md:pb-10 md:pt-[calc(38svh-5rem)]">
        {/* Shadow: on a bright photo the yellow label fell to 3.2:1 (critique 2026-10-27). */}
        {eyebrow ? <p className="micro mb-4 text-yellow text-label [text-shadow:0_1px_10px_rgb(0_0_0/0.75)]">{eyebrow}</p> : null}
        <SplitReveal
          as="h1"
          id="page-heading"
          lines={lines}
          lineClassName={accents[accent]}
              stopGap
          smallStop
          className="flex flex-wrap gap-x-[0.22em] font-display text-[calc(clamp(2.5rem,calc(7.4vw+36px),9.375rem)*0.6)] leading-[0.84] font-bold uppercase"
        />
        {children ? (
          <div className={`mt-6 max-w-[46ch] text-lead leading-[1.45] text-bone/90 ${paragraphClassName}`}>
            {children}
          </div>
        ) : null}
        {actions ? <div className="mt-7 flex flex-wrap gap-3">{actions}</div> : null}
      </div>
    </section>
    </>
  );
}

/* The home hero's button, for page heroes and closing bands. */
export const heroButton =
  "btn flex min-h-12 items-center px-6 font-display text-button font-bold uppercase";
