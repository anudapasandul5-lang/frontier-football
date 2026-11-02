import raw from "@/content.js";
import { parseContent, partners } from "@/lib/content-data";
import { Marquee } from "@/components/primitives/Marquee";
import path from "node:path";
import sharp from "sharp";

/* Equal visual weight (owner, 2026-11-02: "fix the logos properly"): a fixed
   height made wide marks (ThePapare, Reignite) tiny next to square ones, so
   each logo gets a height that gives every mark about the same area. */
async function logoHeight(src: string) {
  const { width = 1, height = 1 } = await sharp(path.join(process.cwd(), "public", src)).metadata();
  return `${(Math.min(1, Math.sqrt(1.6 / (width / height))) * 100).toFixed(0)}%`;
}

// Logo and text-fallback share one height band so the strip keeps one rhythm.
const item = "mr-[clamp(2.5rem,6vw,6rem)] flex h-[clamp(3.5rem,7vw,6.5rem)] shrink-0 items-center";
const type = "font-display text-display-m leading-none font-bold whitespace-nowrap uppercase";


/* Act 8, United's micro-label over a text marquee, on bone. The label is the
   owner's count ("50+ Partners", content.js stats); the strip is only the
   names somebody recorded. Both are true and neither is derived from the other
   (CONTEXT.md). A name links itself the day its url is filled in.

   2026-09-23, owner: smaller section, and the brand logos from the v1 site
   back in (public/partners/, traced from each brand's own marks, content.js).
   A partner with no logo file stays as its name, set small to sit with them. */
export async function Partners() {
  const data = parseContent(raw);
  // Logos only (plan, 2026-10-28: some partners come off the home strip): names
  // with no logo file yet stay in content.js and on the Collaborate page.
  const names = partners(data).filter((p) => p.logo);
  if (names.length === 0) return null;
  const heights = new Map(await Promise.all(names.map(async (p) => [p.logo!, await logoHeight(p.logo!)] as const)));

  return (
    <section aria-labelledby="partners-heading" data-tone="ink" data-chapter="Collaborate" className="canvas-bone flex flex-col gap-[clamp(2.5rem,8vh,5rem)] py-[clamp(4rem,14vh,9rem)]">
      <div className="frame md:max-w-[1240px]">
        <h2 id="partners-heading" className="font-display text-title leading-[0.9] font-bold uppercase">
          Partners
        </h2>
      </div>
      <Marquee label="Frontier partners" seconds={45}>
        {names.map((p) => {
          const mark = p.logo ? (
            <img src={p.logo} alt={p.brand ?? p.name ?? ""} loading="lazy" decoding="async" style={{ height: heights.get(p.logo) }} className="w-auto object-contain" />
          ) : (
            <span className={type}>{p.brand ?? p.name?.replace(/^@/, "")}</span>
          );
          return p.url ? (
            <a key={p.name} href={p.url} className={`${item} transition-opacity duration-150 hover:opacity-70`}>
              {mark}
            </a>
          ) : (
            <span key={p.name} className={item}>
              {mark}
            </span>
          );
        })}
      </Marquee>
      <div className="frame md:max-w-[1240px]">
        <a href="/collaborate" className="btn inline-flex min-h-12 items-center border-2 border-ink px-6 font-display text-button font-bold uppercase hover:bg-ink hover:text-bone">
          Partner with us
        </a>
      </div>
    </section>
  );
}
