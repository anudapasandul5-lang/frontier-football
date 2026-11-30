"use client";

import { useState } from "react";
import { Roll } from "@/components/primitives/Roll";
import type { Path } from "@/components/lab/HomeOptionsClient";

export type Chapter = Omit<Path, "photo"> & { frames: Path["photo"][] };

const button = "btn inline-flex min-h-12 items-center px-6 font-display text-button font-bold uppercase";

/* Option I: one screen, three chapters. Tap a chapter or step through its
   photos; the caption under the screen is the photo's own description. */
export function Cinema({ chapters }: { chapters: Chapter[] }) {
  const [at, setAt] = useState({ c: 0, f: 0 });
  const chapter = chapters[at.c];
  const frame = chapter.frames[at.f];
  const step = (d: 1 | -1) =>
    setAt(({ c, f }) => {
      const nf = f + d;
      if (nf >= 0 && nf < chapters[c].frames.length) return { c, f: nf };
      const nc = (c + d + chapters.length) % chapters.length;
      return { c: nc, f: d === 1 ? 0 : chapters[nc].frames.length - 1 };
    });
  return (
    <div className="mt-[clamp(2rem,6vh,4rem)]">
      <figure className="overflow-hidden rounded-[var(--radius-photo)] bg-night ring-1 ring-bone/15">
        <div className="aspect-[4/3] md:aspect-[16/9]">
          <img key={frame.src} src={frame.src} alt={frame.alt} width={frame.w} height={frame.h} decoding="async" className="size-full object-contain" />
        </div>
      </figure>
      <p aria-live="polite" className="mx-auto mt-4 max-w-[52ch] text-center font-serif text-[clamp(1.25rem,2vw,1.75rem)] leading-snug">
        {frame.alt}
      </p>
      <div className="mt-6 grid gap-3 md:grid-cols-[auto_minmax(0,1fr)_auto] md:items-center">
        <div className="flex gap-2">
          <button type="button" aria-label="Previous photo" onClick={() => step(-1)} className="btn grid size-12 place-items-center border-2 border-bone/40 font-display hover:border-yellow">
            &larr;
          </button>
          <button type="button" aria-label="Next photo" onClick={() => step(1)} className="btn grid size-12 place-items-center border-2 border-bone/40 font-display hover:border-yellow">
            &rarr;
          </button>
        </div>
        <div role="group" aria-label="Chapters" className="grid grid-cols-3 gap-2">
          {chapters.map((ch, c) => (
            <button
              key={ch.key}
              type="button"
              aria-pressed={at.c === c}
              onClick={() => setAt({ c, f: 0 })}
              className="flex flex-col gap-2 rounded-xl px-2 py-2 text-left hover:bg-bone/5"
            >
              <span className="flex gap-1" aria-hidden="true">
                {ch.frames.map((_, f) => (
                  <span key={f} className={`h-1 flex-1 rounded-full ${at.c > c || (at.c === c && f <= at.f) ? "bg-yellow" : "bg-bone/20"}`} />
                ))}
              </span>
              <span className={`font-display text-[0.7rem] font-bold uppercase sm:text-button ${at.c === c ? "text-yellow" : "text-bone"}`}>
                {String(c + 1).padStart(2, "0")} {ch.word}
              </span>
            </button>
          ))}
        </div>
        <a href={chapter.href} className={`${button} self-start bg-yellow text-ink hover:bg-bone md:self-auto`}>
          <Roll>{chapter.cta}</Roll>
        </a>
      </div>
      <p className="micro mt-4 text-muted">{chapter.fact}</p>
    </div>
  );
}
