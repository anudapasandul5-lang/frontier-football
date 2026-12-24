import { ViewTransition, type ReactNode } from "react";
import { SplitReveal } from "@/components/primitives/SplitReveal";
import { phoneSrcSet } from "@/lib/phone-image";

/* The inner pages' first act, in the home page's language (owner, 2026-09-23:
   "redesign the other pages like you did the homescreen"). A full-screen
   Frontier photograph shows at once, no side wipe (owner, 2026-12-02), and settles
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
  brand = false,
  phoneBelow = false,
  clear = false,
}: {
  /* Group photos: on a phone the photo sits under the words, not behind them, so no
     headline covers a face (2026-12-24). From md up nothing changes. */
  phoneBelow?: boolean | "whole"; // "whole": the full 3:2 photo, for a wide group
  /* A lighter shade, for a photo that is dark already (2026-12-24). */
  clear?: boolean;
  brand?: boolean;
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
              className="flex flex-wrap gap-x-[0.2em] font-display text-display-xl leading-[0.84] font-bold uppercase"
            />
            {children ? <div className={`mt-6 max-w-[46ch] text-lead leading-[1.45] text-bone/90 ${paragraphClassName}`}>{children}</div> : null}
            {actions ? <div className="mt-7 flex flex-wrap gap-3">{actions}</div> : null}
          </div>
          <figure className="relative m-0 overflow-hidden">
            <img
              src={photo.src}
              srcSet={phoneSrcSet(photo.src)}
              sizes="(min-width: 1024px) 55vw, 100vw"
              alt={photo.alt}
              width={2000}
              height={1335}
              fetchPriority="high"
              decoding="async"
              className="block h-auto w-full"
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
      sizes={brand ? "(min-width: 768px) 40vw, 70vw" : "(max-width: 767px) 150svh, 100vw"}
      alt={photo.alt}
      width={2000}
      height={1335}
      fetchPriority="high"
      decoding="async"
      data-zoom={brand ? undefined : "0.16"}
      style={{ objectPosition: photo.position ?? "center" }}
      className={brand ? "block aspect-square h-auto w-full max-w-[min(40vw,65svh)] justify-self-center object-contain max-md:mt-10 max-md:max-w-[70vw]" : "absolute inset-0 h-full w-full object-cover"}
    />
  );

  return (
    <>
    <section
      data-tone="bone"
      data-chapter={chapter}
      aria-labelledby="page-heading"
      className={`${brand ? "bg-ink text-yellow" : "canvas-night"} relative isolate flex min-h-svh flex-col overflow-hidden ${phoneBelow === "whole" ? "max-md:min-h-0 max-md:pb-[66.7vw]" : ""}`}
    >
      <div aria-hidden="true" className="h-20 shrink-0" />
      {!brand ? <div className={`absolute inset-0 -z-10 overflow-hidden ${phoneBelow === "whole" ? "max-md:top-auto max-md:aspect-[3/2]" : phoneBelow ? "max-md:top-auto max-md:h-[50svh]" : ""}`}>
        {transition ? (
          <ViewTransition name={transition} share="album-cover" default="none">
            {image}
          </ViewTransition>
        ) : (
          image
        )}
        {/* Lighter than before (2026-11-27): dark only where the words sit. */}
        {brand ? null : <span aria-hidden="true" className={`absolute inset-0 bg-gradient-to-t to-transparent ${clear ? "from-night/80 via-night/5 via-55%" : "from-night/85 via-night/35"}`} />}
        {phoneBelow ? <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-night to-transparent md:hidden" /> : null}
        {/* Extra shade where the headline and paragraph sit, so the copy reads over busy, bright photos (jury 2026-11-27). */}
        {brand ? null : <span aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_15%_70%,rgb(10_10_10/0.6),transparent)]" />}
      </div> : null}
      {photo.credit ? <p className={`micro absolute top-24 right-4 z-10 bg-ink px-3 py-2 text-bone ${phoneBelow ? "max-md:top-auto max-md:bottom-4" : ""}`}>Photo: {photo.credit}</p> : null}

      {/* Photo-page headlines sit at the owner's lower marked line; Contact keeps its brand layout. */}
      {/* One alignment rule (Thariq round, 2026-12-01): on desktop every page's
          headline starts at the same height (owner's marked line, 2026-12-01) instead of centring
          text of different lengths, and the paragraph and buttons share the
          headline's left edge. Gallery's hero uses the same values. */}
      <div className={`flex-1 px-[clamp(1rem,2.5vw,3rem)] py-[clamp(2.5rem,6svh,4rem)] ${brand ? "grid items-center gap-8 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]" : "flex flex-col md:pt-[calc(70svh-5rem)]"}`}>
        <div className="min-w-0">
        {/* Shadow: on a bright photo the yellow label fell to 3.2:1 (critique 2026-10-27). */}
        {eyebrow ? <p className="micro mb-4 text-yellow text-label [text-shadow:0_1px_10px_rgb(0_0_0/0.75)]">{eyebrow}</p> : null}
        <SplitReveal
          as="h1"
          id="page-heading"
          lines={lines}
          lineClassName={brand ? "" : accents[accent]}
              stopGap
          smallStop
          className="flex flex-wrap gap-x-[0.2em] font-display text-[calc(clamp(2.5rem,calc(7.4vw+36px),9.375rem)*0.6)] leading-[0.84] font-bold uppercase max-sm:text-[calc((7.4vw+28px)*0.6)]"
        />
        {children ? (
          <div className={`mt-6 max-w-[46ch] text-lead leading-[1.45] ${brand ? "text-yellow/90" : "text-bone/90"} ${paragraphClassName}`}>
            {children}
          </div>
        ) : null}
        {actions ? <div className="mt-7 flex flex-wrap gap-3">{actions}</div> : null}
        </div>
        {brand ? image : null}
      </div>
    </section>
    </>
  );
}

/* The home hero's button, for page heroes and closing bands. */
export const heroButton =
  "btn flex min-h-12 items-center px-6 font-display text-button font-bold uppercase";
