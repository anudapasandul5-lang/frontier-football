"use client";

import { useState } from "react";
import { Roll } from "@/components/primitives/Roll";

export type Path = {
  key: "play" | "watch" | "partner";
  word: string;
  who: string;
  href: string;
  cta: string;
  body: string;
  fact: string;
  photo: { src: string; alt: string; w: number; h: number };
};
export type WallPhoto = { key: Path["key"]; src: string; alt: string; w: number; h: number; srcSet?: string };

const button = "btn inline-flex min-h-12 items-center px-6 font-display text-button font-bold uppercase";

/* Option B: the sentence is the menu. Hover, focus or tap a noun to open its path. */
export function SentenceMenu({ paths }: { paths: Path[] }) {
  const [active, setActive] = useState(0);
  const p = paths[active];
  const word = (i: number) => (
    <button
      type="button"
      aria-pressed={active === i}
      aria-controls="path-stage"
      onClick={() => setActive(i)}
      onMouseEnter={() => setActive(i)}
      onFocus={() => setActive(i)}
      className={`mx-[0.08em] inline-block rounded-[0.18em] px-[0.14em] align-[0.06em] font-display text-[0.62em] leading-[1.1] font-bold uppercase transition-colors duration-200 ${
        active === i ? "bg-yellow text-ink" : "text-yellow underline decoration-2 underline-offset-[0.18em] hover:bg-bone/10"
      }`}
    >
      {paths[i].who}
    </button>
  );
  return (
    <div className="mt-[clamp(2.5rem,7vh,4.5rem)] grid gap-[clamp(2rem,5vw,4rem)] lg:grid-cols-12 lg:items-center">
      <p className="font-serif text-[clamp(2.25rem,4.8vw,5.25rem)] leading-[1.08] text-balance lg:col-span-7">
        A place for {word(0)}, {word(1)} and {word(2)} to show up, get seen and be part of something bigger than the final whistle.
      </p>
      <div id="path-stage" aria-live="polite" className="flex flex-col gap-5 lg:col-span-5">
        <figure key={p.key} className="aspect-[3/2] overflow-hidden rounded-[var(--radius-photo)] bg-night ring-1 ring-bone/15">
          <img src={p.photo.src} alt={p.photo.alt} width={p.photo.w} height={p.photo.h} decoding="async" className="size-full object-contain" />
        </figure>
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <p className="font-display text-title leading-[0.85] font-bold uppercase">
            {p.word}<span className="text-yellow">.</span>
          </p>
          <p className="micro text-muted">{p.fact}</p>
        </div>
        <p className="max-w-[46ch] text-lead leading-snug">{p.body}</p>
        <a href={p.href} className={`${button} self-start bg-yellow text-ink hover:bg-bone`}>
          <Roll>{p.cta}</Roll>
        </a>
      </div>
    </div>
  );
}

/* Option C: one wall of whole photos; the bar dims everyone who came for another reason. */
export function CrowdWall({ paths, photos }: { paths: Path[]; photos: WallPhoto[] }) {
  const [filter, setFilter] = useState<Path["key"] | null>(null);
  const chosen = paths.find((p) => p.key === filter);
  const chip = (on: boolean) =>
    `min-h-11 rounded-full px-2.5 font-display text-[0.7rem] sm:px-4 sm:text-button font-bold uppercase transition-colors duration-200 ${on ? "bg-yellow text-ink" : "text-bone hover:bg-bone/10"}`;
  return (
    <>
      <div className="sticky top-[4.75rem] z-20 mt-[clamp(1.5rem,4vh,2.5rem)] md:top-4 flex justify-center">
        <div role="group" aria-label="Sort the crowd" className="flex flex-wrap items-center justify-center gap-0.5 rounded-[1.75rem] sm:gap-1 border border-bone/20 bg-ink/90 p-1.5 backdrop-blur">
          <button type="button" aria-pressed={!filter} onClick={() => setFilter(null)} className={chip(!filter)}>
            Everyone
          </button>
          {paths.map((p) => (
            <button key={p.key} type="button" aria-pressed={filter === p.key} onClick={() => setFilter(p.key)} className={chip(filter === p.key)}>
              {p.word}
            </button>
          ))}
          {chosen ? (
            <a href={chosen.href} className={`${button} min-h-11 border-2 border-bone hover:bg-bone hover:text-ink`}>
              <Roll>{`${chosen.cta} →`}</Roll>
            </a>
          ) : null}
        </div>
      </div>
      <div className="mt-6 columns-2 gap-3 md:columns-3 md:gap-4">
        {photos.map((ph) => (
          <figure
            key={ph.src}
            className={`mb-3 break-inside-avoid transition-opacity duration-300 md:mb-4 ${filter && filter !== ph.key ? "opacity-15" : ""}`}
          >
            <img
              src={ph.src}
              srcSet={ph.srcSet}
              sizes="(max-width: 767px) 50vw, 33vw"
              alt={ph.alt}
              width={ph.w}
              height={ph.h}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full rounded-[var(--radius-photo)] bg-night object-contain"
            />
            <figcaption className="micro mt-2 text-yellow">{paths.find((p) => p.key === ph.key)!.word}</figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-[clamp(2rem,6vh,3.5rem)] grid gap-px border-y border-bone/15 bg-bone/15 md:grid-cols-3">
        {paths.map((p) => (
          <a key={p.key} href={p.href} className="group flex flex-col gap-3 bg-night py-6 md:px-6 md:first:pl-0">
            <span className="micro text-muted">{p.fact}</span>
            <span className="flex items-end justify-between gap-4 font-display text-title leading-[0.85] font-bold uppercase">
              <Roll>{p.cta}</Roll>
              <span aria-hidden="true" className="text-yellow transition-transform duration-300 group-hover:translate-x-2">
                &rarr;
              </span>
            </span>
          </a>
        ))}
      </div>
    </>
  );
}
