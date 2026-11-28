/* Three full-resolution Frontier photos under a page's masthead (owner,
   2026-09-23: the inner pages had no photographs). Photos from
   the Drive albums, stored in public/pages/ and public/who/. Straight and
   unframed (owner, 2026-09-24: the tilted 3:4 prints cut the subjects off
   and read as crooked scans). */

import { phoneSrcSet } from "@/lib/phone-image";
import { publicWebpSize } from "@/lib/webp-size";

export type StripPhoto = { src: string; alt: string };

/* Every photo whole, never cropped (owner, 2026-11-27): one justified row,
   each photo as wide as its real shape needs, all the same height. */
export function PhotoStrip({ photos }: { photos: StripPhoto[] }) {
  return (
    <section aria-label="Photographs" className="frame py-[clamp(2rem,6vh,3.5rem)]">
      {/* Phone: one wide photo over two, so none shrinks to a thumbnail. */}
      <div className="flex flex-wrap gap-2 sm:flex-nowrap sm:gap-4">
        {photos.map((p, i) => {
          const { w, h } = publicWebpSize(p.src);
          return (
            <img
              key={p.src}
              src={p.src}
              srcSet={phoneSrcSet(p.src)}
              sizes={i === 0 ? "(min-width: 640px) 33vw, 100vw" : "(min-width: 640px) 33vw, 50vw"}
              alt={p.alt}
              width={w}
              height={h}
              loading="lazy"
              decoding="async"
              style={{ flexGrow: w / h, flexBasis: 0 }}
              className={`photo-depth block h-auto min-w-0 ${i === 0 ? "max-sm:basis-full!" : ""}`}
            />
          );
        })}
      </div>
    </section>
  );
}
