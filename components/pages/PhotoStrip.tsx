/* Three full-resolution Frontier photos under a page's masthead (owner,
   2026-09-23: the inner pages had no photographs). Photos from
   the Drive albums, stored in public/pages/ and public/who/. Straight and
   unframed (owner, 2026-09-24: the tilted 3:4 prints cut the subjects off
   and read as crooked scans). */

import { phoneSrcSet } from "@/lib/phone-image";
import { publicWebpSize } from "@/lib/webp-size";

export type StripPhoto = { src: string; alt: string; zoom?: number };

/* One justified row; photos stay whole unless the owner requests a zoom. */
export function PhotoStrip({ photos }: { photos: StripPhoto[] }) {
  return (
    <section aria-label="Photographs" className="frame py-[clamp(2rem,6vh,3.5rem)]">
      {/* Phone: one wide photo over two, so none shrinks to a thumbnail. */}
      <div className="flex flex-wrap gap-2 sm:flex-nowrap sm:gap-4">
        {photos.map((p, i) => {
          const { w, h } = publicWebpSize(p.src);
          return (
            <div key={p.src} style={{ flexGrow: w / h, flexBasis: 0, aspectRatio: `${w} / ${h}` }} className={`photo-frame min-w-0 overflow-hidden rounded-[var(--radius-photo)] ${i === 0 ? "max-sm:basis-full!" : ""}`}>
            <img
              src={p.src}
              srcSet={phoneSrcSet(p.src)}
              sizes={i === 0 ? "(min-width: 640px) 33vw, 100vw" : "(min-width: 640px) 33vw, 50vw"}
              alt={p.alt}
              width={w}
              height={h}
              loading="lazy"
              decoding="async"
              style={{ scale: p.zoom }}
              className="block h-full w-full bg-night object-contain"
            />
            </div>
          );
        })}
      </div>
    </section>
  );
}
