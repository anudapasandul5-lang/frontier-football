import raw from "@/content.js";
import { parseContent, partners } from "@/lib/content-data";
import { Marquee } from "@/components/primitives/Marquee";
import { TickRule } from "@/components/primitives/TickRule";

// Logo and text-fallback share one height band so the strip keeps one rhythm.
const item = "mr-[clamp(1rem,2.5vw,2rem)] flex h-[clamp(3.5rem,7vw,6.5rem)] shrink-0 items-center";
const type = "font-display text-display-m leading-none font-bold whitespace-nowrap uppercase";


/* Act 8, United's micro-label over a text marquee, on white (canvas-white, Thariq round 2026-12-01). The label is the
   owner's count ("50+ Partners", content.js stats); the strip is only the
   names somebody recorded. Both are true and neither is derived from the other
   (CONTEXT.md). A name links itself the day its url is filled in.

   2026-09-23, owner: smaller section, and the brand logos from the v1 site
   back in (public/partners/, traced from each brand's own marks, content.js).
   A partner with no logo file stays as its name, set small to sit with them. */
// `cta={false}` drops the button where the page already offers it (Home lab K).
export function Partners({ cta = true }: { cta?: boolean } = {}) {
  const data = parseContent(raw);
  // Logos only (plan, 2026-10-28: some partners come off the home strip): names
  // with no logo file yet stay in content.js and on the Collaborate page.
  const names = partners(data).filter((p) => p.logo);
  if (names.length === 0) return null;

  return (
    <section aria-labelledby="partners-heading" data-tone="ink" data-chapter="Collaborate" className="canvas-white flex flex-col gap-[clamp(2rem,6vh,4rem)] py-[clamp(2rem,5vh,3.5rem)]">
      <div className="px-[clamp(1rem,2.5vw,3rem)]">
        <TickRule />
        {/* Same title scale as Milestones and Events (cohesion pass, 2026-11-27).
            The button sits beside the title on desktop so it no longer floats alone under the Pause control (2026-11-28). */}
        <div className="mt-[clamp(1.5rem,4vh,2.5rem)] flex flex-wrap items-end justify-between gap-6">
          <h2 id="partners-heading" className="font-display text-display-l leading-[0.86] font-bold uppercase">
            Partners
          </h2>
          {cta ? (
            <a href="/collaborate" className="btn inline-flex min-h-12 items-center border-2 border-ink px-6 font-display text-button font-bold uppercase hover:bg-ink hover:text-bone max-md:hidden">
              Partner with us
            </a>
          ) : null}
        </div>
      </div>
      <Marquee label="Frontier partners" seconds={45}>
        {names.map((p) => {
          const mark = p.logo ? (
            <img src={p.logo} alt={p.brand ?? p.name ?? ""} loading="lazy" decoding="async" className="size-full object-contain" />
          ) : (
            <span className={type}>{p.brand ?? p.name?.replace(/^@/, "")}</span>
          );
          // Each logo is a same-size 4:3 tile baked from the real file (public/partners/tiles),
          // the same as the Collaborate page (owner, 2026-11-27).
          const cell = p.logo ? `${item} aspect-[4/3] overflow-hidden rounded-[var(--radius-photo)]` : item;
          return p.url ? (
            <a key={p.name} href={p.url} className={`${cell} transition-opacity duration-150 hover:opacity-70`}>
              {mark}
            </a>
          ) : (
            <span key={p.name} className={cell}>
              {mark}
            </span>
          );
        })}
      </Marquee>
      {cta ? (
        <div className="px-[clamp(1rem,2.5vw,3rem)] md:hidden">
          <a href="/collaborate" className="btn inline-flex min-h-12 items-center border-2 border-ink px-6 font-display text-button font-bold uppercase hover:bg-ink hover:text-bone">
            Partner with us
          </a>
        </div>
      ) : null}
    </section>
  );
}
