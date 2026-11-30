import raw from "@/content.js";
import { journey, partners } from "@/lib/content-data";
import { phoneSrcSet } from "@/lib/phone-image";
import { Roll } from "@/components/primitives/Roll";
import { TickRule } from "@/components/primitives/TickRule";
import { LogoStrip, button, data, paths, photo, stat } from "@/components/lab/HomeOptions";
import { Cinema, type Chapter } from "@/components/lab/HomeOptionsMoreClient";
import type { Path } from "@/components/lab/HomeOptionsClient";

/* Home lab round 3 (2026-11-30): options D to J. Same rules as A to C: the
   three paths (play, watch, partner) get equal weight, copy and figures come
   from content.js only, and every photo shows whole on black. Delete with
   HomeOptions.tsx once the owner picks one. */

const lede = "A place for players, fans and brands to show up, get seen and be part of something bigger than the final whistle.";
const pad = "px-[clamp(1rem,2.5vw,3rem)]";

function Photo({ p, sizes, className = "" }: { p: Path["photo"]; sizes: string; className?: string }) {
  return (
    <figure className={`overflow-hidden rounded-[var(--radius-photo)] bg-night ${className}`}>
      <img
        src={p.src}
        srcSet={phoneSrcSet(p.src) ?? undefined}
        sizes={sizes}
        alt={p.alt}
        width={p.w}
        height={p.h}
        loading="lazy"
        decoding="async"
        className="size-full object-contain"
      />
    </figure>
  );
}

function Head({ id, first, last, className = "" }: { id: string; first: string; last: string; className?: string }) {
  return (
    <div className={`grid gap-6 md:grid-cols-12 md:items-end ${className}`}>
      <h2 id={id} className="flex flex-wrap gap-x-[0.22em] font-display text-display-l leading-[0.86] font-bold uppercase md:col-span-7">
        <span>{first}</span>
        <span className="text-yellow">{last}</span>
      </h2>
      <p className="max-w-[44ch] text-lead leading-snug md:col-span-5 md:justify-self-end">{lede}</p>
    </div>
  );
}

/* D: scale. No cards, no grid: the three verbs are set as big as the page
   allows, one per row, and everything else hangs off them. */
export function OptionD() {
  return (
    <section aria-labelledby="words-heading" data-tone="bone" className={`canvas-night ${pad} py-[clamp(3rem,9vh,6rem)]`}>
      <TickRule />
      <h2 id="words-heading" className="sr-only">
        Three ways in
      </h2>
      <p className="mt-6 max-w-[44ch] text-lead leading-snug">{lede}</p>
      <ol className="mt-[clamp(2rem,6vh,4rem)]">
        {paths.map((p, i) => (
          <li key={p.key} className="border-t border-bone/20">
            <a
              href={p.href}
              className={`group flex flex-wrap items-end gap-x-[clamp(1.5rem,4vw,4rem)] gap-y-5 py-[clamp(1.25rem,4vh,2.5rem)] ${i === 1 ? "md:flex-row-reverse" : ""}`}
            >
              <span className="font-display text-[clamp(3.1rem,10.5vw,11rem)] leading-[0.8] font-bold uppercase transition-colors duration-300 group-hover:text-yellow group-focus-visible:text-yellow">
                {p.word}
                <span className="text-yellow">.</span>
              </span>
              <span className="grid w-full max-w-[34rem] grid-cols-[minmax(0,5fr)_minmax(0,6fr)] items-end gap-4 pb-[0.4em]">
                <Photo p={p.photo} sizes="(max-width: 767px) 45vw, 15vw" className="aspect-[3/2]" />
                <span className="flex flex-col gap-3">
                  <span className="micro text-muted">{p.fact}</span>
                  <span className="font-display text-button font-bold text-yellow uppercase">
                    <Roll>{`${p.cta} →`}</Roll>
                  </span>
                </span>
              </span>
            </a>
          </li>
        ))}
      </ol>
      <div className="mt-2 border-t border-bone/20 pt-[clamp(1.5rem,4vh,2.5rem)]">
        <LogoStrip tone="night" />
      </div>
    </section>
  );
}

/* E: object. Each path is a matchday ticket, stub and all: bone paper on the
   night page, each ticket printed in its own brand colour. */
const ticketTone = ["bg-yellow text-ink!", "bg-blue text-bone!", "bg-green text-ink!"];

export function OptionE() {
  return (
    <section aria-labelledby="ticket-heading" data-tone="bone" className={`canvas-night ${pad} py-[clamp(3rem,9vh,6rem)]`}>
      <TickRule />
      <Head id="ticket-heading" first="Pick your" last="ticket." className="mt-[clamp(1.5rem,4vh,2.5rem)]" />
      <ol className="mt-[clamp(2rem,6vh,4rem)] grid gap-[clamp(1rem,2vw,2rem)] md:grid-cols-3">
        {paths.map((p, i) => (
          <li key={p.key} className="flex flex-col overflow-hidden rounded-[1.25rem] bg-bone text-ink">
            <p className={`micro flex justify-between px-5 py-3 font-bold ${ticketTone[i]}`}>
              <span>Frontier Football · Admit one</span>
              <span>No. {String(i + 1).padStart(2, "0")}</span>
            </p>
            <div className="flex flex-1 flex-col gap-4 p-5">
              <p className="micro font-bold text-current!">{p.who}</p>
              <h3 className="font-display text-title leading-[0.85] font-bold uppercase">{p.word}.</h3>
              <Photo p={p.photo} sizes="(max-width: 767px) 100vw, 30vw" className="aspect-[3/2]" />
              <p className="text-base leading-snug">{p.body}</p>
            </div>
            <div className="relative mx-5 border-t-2 border-dashed border-ink/30">
              <span aria-hidden="true" className="absolute top-0 -left-8 size-6 -translate-y-1/2 rounded-full bg-night" />
              <span aria-hidden="true" className="absolute top-0 -right-8 size-6 -translate-y-1/2 rounded-full bg-night" />
            </div>
            <div className="flex flex-col gap-4 p-5">
              <p className="micro font-bold text-current!">{p.fact}</p>
              <a href={p.href} className={`${button} self-start bg-ink text-bone hover:bg-yellow hover:text-ink`}>
                <Roll>{p.cta}</Roll>
              </a>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* F: three colours. The page splits into three brand-colour columns; on a
   big screen the one you point at or tab into opens wide. */
const kit = ["bg-green text-ink", "bg-blue text-bone", "bg-yellow text-ink"];
const kitButton = ["bg-ink text-bone hover:bg-bone hover:text-ink", "bg-bone text-ink hover:bg-yellow", "bg-ink text-yellow hover:bg-bone hover:text-ink"];

export function OptionF() {
  return (
    <section aria-labelledby="kit-heading" className="canvas-night">
      <h2 id="kit-heading" className="sr-only">
        Three ways in
      </h2>
      <ol className="md:flex md:h-[clamp(36rem,92svh,60rem)]">
        {paths.map((p, i) => (
          <li
            key={p.key}
            data-tone={i === 1 ? "bone" : "ink"}
            className={`flex flex-col gap-4 p-[clamp(1rem,2.5vw,2.5rem)] transition-[flex-grow] duration-500 md:min-w-0 md:flex-1 md:hover:flex-[1.9] md:focus-within:flex-[1.9] ${kit[i]}`}
          >
            <p className="micro font-bold text-current!">
              {String(i + 1).padStart(2, "0")} · {p.who}
            </p>
            <h3 className="font-display text-display-m leading-[0.85] font-bold uppercase">{p.word}.</h3>
            <Photo p={p.photo} sizes="(max-width: 767px) 100vw, 50vw" className="aspect-[3/2] md:aspect-auto md:min-h-0 md:flex-1" />
            <p className="max-w-[40ch] text-base leading-snug">{p.body}</p>
            <p className="micro font-bold text-current!">{p.fact}</p>
            <a href={p.href} className={`${button} self-start ${kitButton[i]}`}>
              <Roll>{p.cta}</Roll>
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* G: the pitch is the menu. A full pitch drawn in the same thin lines as the
   Milestones scene; each third holds one path. */
export function OptionG() {
  return (
    <section aria-labelledby="pitch-heading" data-tone="bone" className={`canvas-night ${pad} py-[clamp(3rem,9vh,6rem)]`}>
      <TickRule />
      <Head id="pitch-heading" first="Three" last="thirds." className="mt-[clamp(1.5rem,4vh,2.5rem)]" />
      <div className="relative mt-[clamp(2rem,6vh,4rem)] rounded-[var(--radius-photo)] border-2 border-bone/60 lg:aspect-[105/68]">
        <svg aria-hidden="true" viewBox="0 0 105 68" preserveAspectRatio="none" className="absolute inset-0 hidden size-full text-bone/35 lg:block">
          <g fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke">
            <line x1="52.5" y1="0" x2="52.5" y2="68" vectorEffect="non-scaling-stroke" />
            <ellipse cx="52.5" cy="34" rx="9.15" ry="9.15" vectorEffect="non-scaling-stroke" />
            <rect x="0" y="13.85" width="16.5" height="40.3" vectorEffect="non-scaling-stroke" />
            <rect x="88.5" y="13.85" width="16.5" height="40.3" vectorEffect="non-scaling-stroke" />
            <rect x="0" y="24.85" width="5.5" height="18.3" vectorEffect="non-scaling-stroke" />
            <rect x="99.5" y="24.85" width="5.5" height="18.3" vectorEffect="non-scaling-stroke" />
            <line x1="35" y1="0" x2="35" y2="68" strokeDasharray="1 1.5" stroke="var(--color-yellow)" vectorEffect="non-scaling-stroke" />
            <line x1="70" y1="0" x2="70" y2="68" strokeDasharray="1 1.5" stroke="var(--color-yellow)" vectorEffect="non-scaling-stroke" />
          </g>
        </svg>
        <ol className="relative grid lg:h-full lg:grid-cols-3">
          {paths.map((p, i) => (
            <li
              key={p.key}
              className={`flex flex-col justify-center gap-3 p-[clamp(1.25rem,2.5vw,2.5rem)] ${i > 0 ? "border-t-2 border-bone/30 lg:border-t-0" : ""}`}
            >
              <p className="micro text-yellow">
                {String(i + 1).padStart(2, "0")} · {p.who}
              </p>
              <h3 className="font-display text-title leading-[0.85] font-bold uppercase">{p.word}.</h3>
              <Photo p={p.photo} sizes="(max-width: 1023px) 100vw, 25vw" className="aspect-[3/2] w-full max-w-[24rem]" />
              <p className="micro text-muted">{p.fact}</p>
              <a href={p.href} className={`${button} self-start bg-yellow text-ink hover:bg-bone`}>
                <Roll>{p.cta}</Roll>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* H: the board. Everything Frontier has done, as a matchday scoreboard: every
   result, every watch party and every partner, one column per path. */
const album = (id: string | null | undefined) => (id ? `/albums/${encodeURIComponent(id)}` : null);
const board: { path: Path; count: string; rows: { name: string; detail: string | null; href: string | null }[] }[] = [
  {
    path: paths[0],
    count: `${journey(data).length} results`,
    rows: journey(data).map((r) => ({ name: r.name ?? "", detail: r.champion, href: album(r.albumId) })),
  },
  {
    path: paths[1],
    count: `${data.watchAlongs.length} nights`,
    rows: data.watchAlongs.map((w) => ({ name: w.name ?? "", detail: "Watch party", href: album(w.albumId) })),
  },
  {
    path: paths[2],
    count: `${stat("Partners")} partners`,
    rows: partners(data).map((p) => ({ name: p.brand ?? p.name ?? "", detail: "Partner", href: null })),
  },
];

export function OptionH() {
  return (
    <section aria-labelledby="board-heading" data-tone="bone" className={`canvas-night ${pad} py-[clamp(3rem,9vh,6rem)]`}>
      <TickRule />
      <Head id="board-heading" first="The" last="board." className="mt-[clamp(1.5rem,4vh,2.5rem)]" />
      <div className="mt-[clamp(2rem,6vh,4rem)] grid gap-[clamp(1rem,2vw,2rem)] lg:grid-cols-3">
        {board.map(({ path: p, count, rows }) => (
          <section key={p.key} aria-labelledby={`board-${p.key}`} className="flex flex-col overflow-hidden rounded-[var(--radius-photo)] border border-bone/15 bg-ink">
            <header className="flex items-baseline justify-between gap-4 bg-yellow px-4 py-3 text-ink">
              <h3 id={`board-${p.key}`} className="font-display text-[1.6rem] leading-none font-bold uppercase">
                {p.word}.
              </h3>
              <span className="micro font-bold">{count}</span>
            </header>
            <ol className="flex-1">
              {rows.map((r, n) => {
                const line = (
                  <>
                    <span className="font-display text-yellow tabular-nums">{String(n + 1).padStart(2, "0")}</span>
                    <span className="min-w-0 truncate">{r.name}</span>
                    <span className="text-right text-muted">{r.detail ?? "—"}</span>
                  </>
                );
                const row = "grid grid-cols-[2rem_minmax(0,1fr)_auto] items-baseline gap-3 px-4 py-2.5 text-sm";
                return (
                  <li key={`${r.name}-${n}`} className="border-b border-bone/10 odd:bg-bone/[0.03]">
                    {r.href ? (
                      <a href={r.href} className={`${row} hover:bg-bone/10`}>
                        {line}
                      </a>
                    ) : (
                      <p className={row}>{line}</p>
                    )}
                  </li>
                );
              })}
            </ol>
            <a href={p.href} className={`${button} m-4 self-start bg-yellow text-ink hover:bg-bone`}>
              <Roll>{p.cta}</Roll>
            </a>
          </section>
        ))}
      </div>
    </section>
  );
}

/* I: cinema. One big screen, three chapters. Each chapter plays its own
   photos from the inner pages; the caption under the screen is the photo's
   own description, like a subtitle. */
type Story = { name: string; photos: { src: string; alt: string }[] };
const stories = raw.communityStories as Story[];
const storyPhotos = (name: string) => stories.find((s) => s.name === name)?.photos ?? [];
const offers = (raw.collaborate as { offer: { photo: string; alt: string }[] }).offer.map((o) => ({ src: o.photo, alt: o.alt }));
const frames = (list: { src: string; alt: string }[]) => list.map((f) => photo(f.src, f.alt));

const chapters: Chapter[] = [
  { ...paths[0], frames: [paths[0].photo, ...frames(storyPhotos("4 x 4 Series")), ...frames(storyPhotos("Ground Zero").slice(0, 1))] },
  { ...paths[1], frames: [paths[1].photo, ...frames(storyPhotos("Watch Parties"))] },
  { ...paths[2], frames: frames(offers) },
].map(({ photo: _photo, ...c }) => c);

export function OptionI() {
  return (
    <section aria-labelledby="cinema-heading" data-tone="bone" className={`canvas-night ${pad} py-[clamp(3rem,9vh,6rem)]`}>
      <TickRule />
      <Head id="cinema-heading" first="Now" last="showing." className="mt-[clamp(1.5rem,4vh,2.5rem)]" />
      <Cinema chapters={chapters} />
    </section>
  );
}

/* J: one screen. A bento of everything Home needs: the line, the latest
   champion, the three paths at equal size, the seasons and the partners. */
const latest = data.seasons[0];

export function OptionJ() {
  const tile = "rounded-[var(--radius-photo)] p-[clamp(1.25rem,2vw,2rem)]";
  return (
    <section aria-labelledby="bento-heading" data-tone="bone" className={`canvas-night ${pad} py-[clamp(3rem,9vh,6rem)]`}>
      <TickRule />
      <h2 id="bento-heading" className="sr-only">
        Frontier at a glance
      </h2>
      <div className="mt-[clamp(1.5rem,4vh,2.5rem)] grid gap-[clamp(0.75rem,1.2vw,1.25rem)] md:grid-cols-6">
        <p className={`${tile} flex items-end border border-bone/15 font-serif text-[clamp(2rem,3.6vw,3.75rem)] leading-[1.05] md:col-span-4`}>{lede}</p>
        <div className={`${tile} flex flex-col justify-between gap-6 bg-yellow text-ink md:col-span-2`}>
          <p className="micro font-bold text-current!">Latest champions · {`4 x 4 Series SZN ${latest.season}`}</p>
          <p className="font-display text-title leading-[0.9] font-bold uppercase">{latest.champion}</p>
          {latest.note ? <p className="micro font-bold text-current!">{latest.note}</p> : null}
        </div>
        {paths.map((p) => (
          <a key={p.key} href={p.href} className={`${tile} group flex flex-col gap-4 border border-bone/15 bg-ink hover:border-yellow md:col-span-2`}>
            <Photo p={p.photo} sizes="(max-width: 767px) 100vw, 30vw" className="aspect-[3/2]" />
            <span className="flex items-end justify-between gap-4">
              <span className="font-display text-title leading-[0.85] font-bold uppercase">
                {p.word}
                <span className="text-yellow">.</span>
              </span>
              <span aria-hidden="true" className="font-display text-title text-yellow transition-transform duration-300 group-hover:translate-x-2">
                &rarr;
              </span>
            </span>
            <span className="micro text-muted">{p.fact}</span>
            <span className="sr-only">{p.cta}</span>
          </a>
        ))}
        <div className={`${tile} flex flex-col justify-between gap-6 bg-blue text-bone md:col-span-2`}>
          <p className="micro font-bold text-current!">4 x 4 Series</p>
          <p className="font-display text-[clamp(5rem,10vw,9rem)] leading-[0.8] font-bold">{data.seasons.length}</p>
          <p className="micro font-bold text-current!">seasons, one venue</p>
        </div>
        <div className={`flex flex-col justify-center gap-4 overflow-hidden rounded-[var(--radius-photo)] border border-bone/15 py-[clamp(1.25rem,2vw,2rem)] md:col-span-4`}>
          <p className="micro px-[clamp(1.25rem,2vw,2rem)] text-muted">{stat("Partners")} partners so far</p>
          <LogoStrip tone="night" />
        </div>
      </div>
    </section>
  );
}
