import raw from "@/content.js";
import { phoneSrcSet } from "@/lib/phone-image";
import { TickRule } from "@/components/primitives/TickRule";
import { paths as allPaths, photo } from "@/components/lab/HomeOptions";
import { Manifesto } from "@/components/lab/HomeStudioClient";

/* Home lab round 4 (2026-11-30), option K: a whole landing page in one order.
   Hero, a photo-led intro, the three colour paths (option F), Milestones, then
   card shelves for players, people and brands, Partners and the closing line.
   Copy from content.js only; every photo whole on black. */

const pad = "px-[clamp(1rem,2.5vw,3rem)]";

/* The story: the about line, then the three paths side by side, all visible
   at once. Each column is photo, word, line, button; a subgrid lines the
   rows up across columns, and photos sit on a shared bottom edge so the words
   align even when the photos differ slightly in shape. Photos stay whole. */
// Owner, 2026-11-30: Play shows the night photo of a player facing the opposition.
const paths = allPaths.map((p) =>
  p.key === "play"
    ? { ...p, photo: photo("/home/moment-crowd.webp", "A player in a blue number 10 shirt faces the opposition on a futsal pitch under floodlights") }
    : p.key === "partner"
      ? { ...p, photo: photo("/pages/collab-partner-can.webp", "Hype cans beside Frontier and Main Sports Bar cards at the UCL final watch party") }
      : p,
);
const dots = ["text-green", "text-blue", "text-yellow"];
const ghost = "btn inline-flex min-h-12 items-center border-2 border-bone px-6 font-display text-button font-bold uppercase hover:border-yellow hover:bg-yellow hover:text-ink";

export function StudioStory() {
  return (
    <section aria-labelledby="story-heading" data-tone="bone" className={`canvas-night ${pad} py-[clamp(3.5rem,11vh,7rem)]`}>
      <TickRule />
      <h2 id="story-heading" className="mt-[clamp(1.5rem,4vh,2.5rem)] max-w-[34ch] font-serif text-[clamp(1.75rem,2.8vw,3rem)] leading-[1.08] font-normal text-balance">
        {raw.aboutIntro as string}
      </h2>
      <ol className="mt-[clamp(2.5rem,7vh,4.5rem)] grid gap-x-[clamp(1rem,2vw,2rem)] gap-y-12 md:grid-cols-3 md:grid-rows-[auto_auto_1fr_auto]">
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
              className="block h-auto w-full self-end rounded-[var(--radius-photo)] bg-night object-contain"
            />
            <h3 className="mt-2 font-display text-[clamp(1.75rem,9vw,3rem)] leading-[0.9] font-bold uppercase md:text-[clamp(1.75rem,3vw,3rem)]">
              {p.word}
              <span className={dots[i]}>.</span>
            </h3>
            <p className="max-w-[38ch] text-base leading-snug text-bone/85 md:text-lg">{p.body}</p>
            <a href={p.href} className={`${ghost} justify-self-start`}>
              {p.cta}
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}

const line = "A place for players, fans and brands to show up, get seen and be part of something bigger than the final whistle.";

/* A breath between Milestones and Partners: the line, as big as the page
   allows, with the three audiences in their story colours. */
export function StudioManifesto() {
  return (
    <section aria-label="What Frontier is" data-tone="bone" className={`canvas-night ${pad} pt-[clamp(5rem,18vh,12rem)] pb-[clamp(3rem,10vh,7rem)]`}>
      <Manifesto text={line} accents={{ players: "text-green", fans: "text-blue", brands: "text-yellow" }} />
    </section>
  );
}
