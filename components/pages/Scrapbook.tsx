import Link from "next/link";
import type { Content } from "@/lib/content-data";
import { phoneSrcSet } from "@/lib/phone-image";
import styles from "./Scrapbook.module.css";

type Photo = { photo: string | null; photoAlt: string | null; photoCredit?: string | null };
type Album = { albumId: string | null; driveFolder: string | null };
const albumHref = (item?: Album) => item?.albumId ? `/albums/${encodeURIComponent(item.albumId)}` : item?.driveFolder;

/* Timeline photos are cropped for the frame's 1.6:1 shape. Ground 0 keeps
   its watermark whole; Division 0 uses the owner's selected event photo. */
const runPhotos: Record<string, { photo: string; photoAlt: string }> = {
  "Ground 0": { photo: "/pages/run-ground-zero.webp", photoAlt: "Two players race for the ball in a women's match at Ground 0; photograph by ThePapare" },
  "Turf Wars": { photo: "/pages/run-turf-wars.webp", photoAlt: "Turf Wars players and organisers together with a trophy at Club Fusion" },
  "4 x 4 Series": { photo: "/pages/run-4x4.webp", photoAlt: "SZN 6 runners-up with their medals and the trophy" },
  "Watch Parties": { photo: "/pages/run-watch-wide.webp", photoAlt: "A young supporter throws both arms up and shouts at the Norway v England watch party" },
  "Division 0": { photo: "/pages/run-division-0.webp", photoAlt: "Two players with controllers face a football video game screen at Division 0" },
};

/* Turf Wars left this grid (owner, 2026-12-02); it stays in the gallery.
   The run entries in the approved order, shared by the board and the
   replacement takes on /lab/run (Thariq feedback round, 2026-12-01). */
export function runPins(data: Content) {
  const ground = data.competitions.find((item) => item.name === "Ground 0");
  const division = data.competitions.find((item) => item.name === "Division 0");
  const series = [...data.seasons].sort((a, b) => b.season - a.season).find((item) => item.photo);
  const party = data.watchAlongs.find((item) => item.photo);
  const pins = [
    { name: "Ground 0", item: ground, href: albumHref(ground) },
    { name: "4 x 4 Series", item: series, href: data.seasons.length ? "/who-we-are/4x4-series" : null },
    { name: "Watch Parties", item: party, href: party ? "/gallery#watch-parties" : null },
    { name: "Division 0", item: division, href: albumHref(division) },
  ];
  return pins.map((pin) => ({ ...pin, photo: pin.item?.photo ? { ...pin.item, ...runPhotos[pin.name] } : null }));
}

/* Confirmed facts only: parseContent drops every TODO field, so an unknown
   date, venue or champion simply does not print. */
function runFacts(name: string, data: Content) {
  if (name === "4 x 4 Series") return { line: [data.seasons.length ? `${data.seasons.length} seasons` : null, data.seasons[0]?.venue], champion: null };
  if (name === "Watch Parties") return { line: [data.watchAlongs.length ? `${data.watchAlongs.length} match nights` : null], champion: null };
  const c = data.competitions.find((item) => item.name === name);
  return { line: [c?.note, c?.venue, c?.date], champion: c?.champion ?? null };
}

/* The run so far as a photo grid (Thariq feedback round, 2026-12-01: "change
   it completely to something else, not this board thing"; Anuda picked take F
   on /lab/run). 4 x 4 Series and Watch Parties are two same-size tall tiles,
   then Ground 0 and Division 0 stack at the end (owner, 2026-12-02); the DOM
   keeps the approved order, so phones, screen readers and the keyboard read
   Ground 0 first. Names sit on a dark fade; photos stay whole. */
export function Scrapbook({ data }: { data: Content }) {
  const pins = runPins(data);
  return (
    <ol className="mt-[clamp(2.5rem,6vh,4rem)] grid list-none gap-4 p-0 md:grid-flow-dense md:grid-cols-3">
      {pins.map(({ name, item, href, photo }) => {
        const big = name === "4 x 4 Series";
        const tall = name in TALL;
        const facts = runFacts(name, data);
        const line = facts.line.filter(Boolean).join(" · ");
        const credit = item && "photoCredit" in item ? item.photoCredit : null;
        const body = <>
          {photo ? <PinPhoto item={photo} name={name} tall={tall} /> : null}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night via-night/70 to-transparent p-5 pt-16">
            <strong className={`flex items-baseline justify-between gap-3 font-display leading-[0.9] font-bold uppercase ${tall ? "text-[clamp(1.5rem,2.2vw,2.25rem)]" : "text-[clamp(1.25rem,1.6vw,1.75rem)]"}`}>
              {name}{href ? <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span> : null}
            </strong>
            {big && line ? <p className="mt-3 text-base text-bone/70">{line}</p> : null}
            {big && facts.champion ? <p className="mt-1"><span className="micro text-yellow">Champion</span> <span className="font-semibold">{facts.champion}</span></p> : null}
            {credit ? <small className="mt-2 block text-xs text-bone/50">Photo: {credit}</small> : null}
          </div>
        </>;
        const tile = "press group relative block h-full overflow-hidden rounded-[var(--radius-photo)] bg-ink text-bone focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-yellow";
        return (
          <li key={name} className={`scrapbook-reveal ${big ? "md:col-start-1 md:row-span-2 md:row-start-1" : tall ? "md:col-start-2 md:row-span-2 md:row-start-1" : ""}`}>
            {href ? <Link href={href} className={tile}>{body}</Link> : <div className={tile}>{body}</div>}
          </li>
        );
      })}
    </ol>
  );
}

// Tall tiles swap in a portrait photo from md up (0.74-0.8 wide), so it fills the
// tall tile nearly edge to edge uncropped. One alt covers both photos of each tile.
const TALL: Record<string, { src: string; alt: string }> = {
  "4 x 4 Series": { src: "/pages/gallery-szn-6.webp", alt: "Players on the turf at 4 x 4 Series SZN 6" },
  // Owner pick 2026-12-04 (option 3 of 6): run-watch-tall/-wide are crops of champions/wa-norway-england.webp.
  "Watch Parties": { src: "/pages/run-watch-tall.webp", alt: "A young supporter throws both arms up and shouts at the Norway v England watch party" },
};

function PinPhoto({ item, name, tall = false }: { item: Photo; name: string; tall?: boolean }) {
  if (tall) return <picture>
    <source media="(min-width: 768px)" srcSet={TALL[name].src} />
    <img src={item.photo!} srcSet={phoneSrcSet(item.photo!)} sizes="100vw" alt={TALL[name].alt}
      width={1200} height={750} loading="lazy" decoding="async"
      className="block aspect-[1.6] w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none md:absolute md:inset-0 md:aspect-auto md:h-full" />
  </picture>;
  return <img src={item.photo!} srcSet={item.photoCredit ? undefined : phoneSrcSet(item.photo!)}
    sizes="(max-width: 767px) 100vw, 25vw" alt={item.photoAlt ?? name}
    width={1200} height={750} loading="lazy" decoding="async"
    className="block aspect-[1.6] h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none" />;
}

export function SeriesSeasons({ seasons }: { seasons: Content["seasons"] }) {
  return <ol className={styles.seasons}>
    {[...seasons].sort((a, b) => a.season - b.season).map((season) => {
      const href = albumHref(season);
      const body = <>
        {season.photo ? <img src={season.photo} srcSet={phoneSrcSet(season.photo)}
          sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 33vw"
          alt={season.photoAlt ?? `4 x 4 Series Season ${season.season}`} width={600} height={430} loading="lazy" decoding="async" /> : null}
        <div className={styles.seasonDetails}>
          <h2 className="font-display">Season {season.season}{href ? <span aria-hidden="true">↗</span> : null}</h2>
          {season.date ? <p>{season.date}</p> : null}
          {season.venue ? <p>{season.venue}</p> : null}
          {season.champion ? <p className={styles.champion}><span className="micro">Champion</span><strong>{season.champion}</strong></p> : null}
        </div>
      </>;
      return <li className="scrapbook-reveal" key={season.season}>
        {href ? <Link href={href} className={styles.season}>{body}</Link> : <div className={styles.season}>{body}</div>}
      </li>;
    })}
  </ol>;
}
