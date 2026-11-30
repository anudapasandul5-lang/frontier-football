import raw from "@/content.js";
import { parseContent, partners, stats } from "@/lib/content-data";
import { phoneSrcSet } from "@/lib/phone-image";
import { publicWebpSize } from "@/lib/webp-size";
import { Marquee } from "@/components/primitives/Marquee";
import { Roll } from "@/components/primitives/Roll";
import { TickRule } from "@/components/primitives/TickRule";
import { CrowdWall, SentenceMenu, type Path, type WallPhoto } from "@/components/lab/HomeOptionsClient";

/* Home lab (2026-11-30): three rebuilds of everything between the hero and the
   footer, except Milestones. Each serves the same three paths (play, watch,
   partner) and stands out from the inner pages in a different way:
   A colour, B type, C photos. Copy and figures come from content.js only.
   Every photo shows whole: object-contain on black. Delete this file and
   app/lab/home once the owner picks one. */

export const data = parseContent(raw);
export const stat = (label: string) => stats(data).find((s) => s.label === label)?.figure ?? null;

// Champions per title, from the 4 x 4 Series seasons in content.js.
export const titles = (() => {
  const count = new Map<string, number>();
  for (const s of raw.seasons as { champion: string }[]) count.set(s.champion, (count.get(s.champion) ?? 0) + 1);
  return [...count].sort((a, b) => b[1] - a[1]).map(([name, n]) => (n > 1 ? `${name} ×${n}` : name));
})();

export const photo = (src: string, alt: string) => ({ src, alt, ...publicWebpSize(src) });

export const paths: Path[] = [
  {
    key: "play",
    word: "Play",
    who: "Players",
    href: "/community#sunday-league",
    cta: "Play with us",
    body: "Six seasons. One venue. The same turf, new rivalries every season, and a place that started to feel like home.",
    fact: `4 x 4 Series champions: ${titles.join(", ")}`,
    photo: photo("/champions/szn-4.webp", "Panthera FC players raise the trophy together after 4 x 4 Series SZN 4"),
  },
  {
    key: "watch",
    word: "Watch",
    who: "Fans",
    href: "/community",
    cta: "Watch with us",
    body: "The big games hit different when you watch them together. Strangers turned into friends, every goal got a roar.",
    fact: `${(raw.watchAlongs as unknown[]).length} watch parties so far, from the UCL Final Night to the World Cup final`,
    photo: photo("/champions/wa-norway-england.webp", "Supporters leap up with their arms raised at the Norway v England watch party"),
  },
  {
    key: "partner",
    word: "Partner",
    who: "Brands",
    href: "/collaborate",
    cta: "Partner with us",
    body: "Be in front of football fans at the event and in the posts after it. Hype Bam was in fans’ hands at our watch parties at Main Sports Bar.",
    fact: `${stat("Partners")} partners · ${stat("Social media views")} social media views`,
    photo: photo("/pages/offer-visibility-can.webp", "A fan drinks a Hype Bam energy drink at a Frontier watch party at Main Sports Bar"),
  },
];

export const button = "btn inline-flex min-h-12 items-center px-6 font-display text-button font-bold uppercase";
const logos = partners(data).filter((p) => p.logo);

export function LogoStrip({ tone }: { tone: "night" | "yellow" }) {
  return (
    <Marquee label="Frontier partners" seconds={45}>
      {logos.map((p) => (
        <span
          key={p.name}
          className={`mr-[clamp(0.75rem,2vw,1.5rem)] flex aspect-[4/3] h-[clamp(3rem,5.5vw,5rem)] shrink-0 overflow-hidden rounded-[var(--radius-photo)] ${tone === "yellow" ? "ring-2 ring-ink" : "ring-1 ring-bone/15"}`}
        >
          <img src={p.logo!} alt={p.brand ?? p.name ?? ""} loading="lazy" decoding="async" className="size-full object-contain" />
        </span>
      ))}
    </Marquee>
  );
}

/* A: the only yellow page on the site. Inner pages are all night; Home turns
   Racing Yellow for one field where the three paths sit side by side as equal
   thirds, split by ink rules like a pitch's thirds. */
export function OptionA() {
  return (
    <section aria-labelledby="side-heading" data-tone="ink" className="bg-yellow text-ink">
      <div className="px-[clamp(1rem,2.5vw,3rem)] pt-[clamp(3rem,9vh,6rem)]">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <h2 id="side-heading" className="font-display text-display-l leading-[0.86] font-bold uppercase md:col-span-7">
            Pick your side.
          </h2>
          <p className="max-w-[44ch] text-lead leading-snug font-medium md:col-span-5 md:justify-self-end">
            A place for players, fans and brands to show up, get seen and be part of something bigger than the final whistle.
          </p>
        </div>
        <ol className="mt-[clamp(2rem,6vh,4rem)] grid border-t-2 border-ink md:-mx-[clamp(1rem,2vw,2rem)] md:grid-cols-3">
          {paths.map((p, i) => (
            <li
              key={p.key}
              className={`flex flex-col gap-5 py-8 md:px-[clamp(1rem,2vw,2rem)] md:pb-12 ${i > 0 ? "border-t-2 border-ink md:border-t-0 md:border-l-2" : ""}`}
            >
              <p className="micro font-bold">
                {String(i + 1).padStart(2, "0")} · {p.who}
              </p>
              <h3 className="font-display text-title leading-[0.85] font-bold uppercase">{p.word}.</h3>
              <figure className="aspect-[3/2] overflow-hidden rounded-[var(--radius-photo)] bg-night">
                <img
                  src={p.photo.src}
                  srcSet={phoneSrcSet(p.photo.src)}
                  sizes="(max-width: 767px) 100vw, 33vw"
                  alt={p.photo.alt}
                  width={p.photo.w}
                  height={p.photo.h}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-contain"
                />
              </figure>
              <p className="max-w-[42ch] text-lead leading-snug">{p.body}</p>
              <p className="micro mt-auto border-t border-ink/30 pt-3 font-bold">{p.fact}</p>
              <a href={p.href} className={`${button} self-start bg-ink text-yellow hover:bg-bone hover:text-ink`}>
                <Roll>{p.cta}</Roll>
              </a>
            </li>
          ))}
        </ol>
      </div>
      <div className="border-t-2 border-ink py-[clamp(1.5rem,4vh,2.5rem)]">
        <p className="micro mb-4 px-[clamp(1rem,2.5vw,3rem)] font-bold">{stat("Partners")} partners so far</p>
        <LogoStrip tone="yellow" />
      </div>
    </section>
  );
}

/* B: one sentence is the menu. The Who We Are line, set large in the serif the
   inner pages use for quotes, with its three nouns as Akira buttons. Pressing
   one opens that path's whole photo, line and action beside it. */
export function OptionB() {
  return (
    <section aria-labelledby="sentence-heading" data-tone="bone" className="canvas-night">
      <div className="px-[clamp(1rem,2.5vw,3rem)] py-[clamp(3rem,10vh,7rem)]">
        <TickRule />
        <h2 id="sentence-heading" className="sr-only">
          Three ways in
        </h2>
        <SentenceMenu paths={paths} />
      </div>
      <div className="border-t border-bone/15 py-[clamp(1.5rem,4vh,2.5rem)]">
        <LogoStrip tone="night" />
      </div>
    </section>
  );
}

const wall: WallPhoto[] = [
  ["play", "/champions/szn-4.webp", "Panthera FC players raise the trophy together after 4 x 4 Series SZN 4"],
  ["watch", "/champions/wa-norway-england.webp", "Supporters leap up with their arms raised at the Norway v England watch party"],
  ["partner", "/pages/offer-visibility-can.webp", "A fan drinks a Hype Bam energy drink at a Frontier watch party at Main Sports Bar"],
  ["play", "/champions/szn-3.webp", "Ramadan FC with medals and the 4 x 4 Series SZN 3 trophy"],
  ["watch", "/pages/collab-community.webp", "Supporters pose with Argentina flags at the World Cup final watch party"],
  ["play", "/pages/story-ground-zero-2.webp", "A player drives at two defenders at Ground Zero"],
  ["partner", "/pages/collab-prizes.webp", "A player receives an award and a partner prize box at the SZN 6 presentation"],
  ["watch", "/champions/wa-ucl-final-night.webp", "Two supporters embrace during the Champions League final watch party"],
  ["play", "/champions/division-0.webp", "The Division 0 winner holds the trophy beside a Frontier screen at Pixels N Pints"],
  ["watch", "/champions/wa-semi-eng-arg.webp", "Supporters punch the air at the England v Argentina watch party"],
  ["partner", "/pages/offer-custom.webp", "A hand holds up an Iodex spray under the pitch floodlights"],
  ["play", "/champions/szn-6.webp", "The 4 x 4 Series SZN 6 champions lined up on the pitch beside the trophy."],
  ["watch", "/pages/story-watch-1.webp", "An England supporter punches the air at the Spain v France watch party"],
  ["partner", "/pages/collab-partner-can.webp", "Hype cans beside Frontier and Main Sports Bar cards at the UCL final watch party"],
  ["watch", "/champions/wa-final-esp-arg.webp", "Fans with Spain and Argentina flags at the World Cup final watch party"],
].map(([key, src, alt]) => ({ key: key as Path["key"], srcSet: phoneSrcSet(src) ?? undefined, ...photo(src, alt) }));

/* C: the crowd. Every inner page shows its own people; Home is the one page
   where all of them stand together, in one wall of whole photos. A bar that
   follows the reader sorts the wall by why people came. */
export function OptionC() {
  return (
    <section aria-labelledby="crowd-heading" data-tone="bone" className="canvas-night px-[clamp(1rem,2.5vw,3rem)] py-[clamp(3rem,9vh,6rem)]">
      <TickRule />
      <div className="mt-[clamp(1.5rem,4vh,2.5rem)] grid gap-6 md:grid-cols-12 md:items-end">
        <h2 id="crowd-heading" className="flex flex-wrap gap-x-[0.22em] font-display text-display-l leading-[0.86] font-bold uppercase md:col-span-8">
          <span>The</span>
          <span className="text-yellow">crowd.</span>
        </h2>
        <p className="max-w-[44ch] text-lead leading-snug md:col-span-4 md:justify-self-end">
          A place for players, fans and brands to show up, get seen and be part of something bigger than the final whistle.
        </p>
      </div>
      <CrowdWall paths={paths} photos={wall} />
    </section>
  );
}
