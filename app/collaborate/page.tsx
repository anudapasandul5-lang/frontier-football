import type { Metadata } from "next";
import raw from "@/content.js";
import { parseContent, partners, reach } from "@/lib/content-data";
import { CountUpFigure } from "@/components/motion/CountUpFigure";
import { ContactRoutes } from "@/components/pages/ContactRoutes";
import { NextPage } from "@/components/pages/NextPage";
import { PageHero } from "@/components/pages/PageHero";
import { PageShell } from "@/components/pages/PageShell";
import { SplitReveal } from "@/components/primitives/SplitReveal";
import { phoneSrcSet } from "@/lib/phone-image";

// A partner with no logo file shows its name in the grid cell.
const type = "font-display text-display-m leading-none font-bold text-center uppercase";

export const metadata: Metadata = { title: "Collaborate" };

/* The brand's page. opus55: the action is a button in the photo hero (it
   jumps to the partner card, now at the foot of the page), so a brand that has
   already decided still does not scroll for it (owner, 2026-09-07). Then
   the owner's reach figures, what a partner gets, and who is already here: the
   partners on cream chips in their real colours. PARTNER, never sponsor
   (CONTEXT.md). L6 restyle: the reach and partner sections go to night mode and
   no entrance wipe (owner, 2026-10-29); every word is unchanged. */
export default function Collaborate() {
  const data = parseContent(raw);
  const figures = reach(data);
  const offer = data.collaborate.offer;
  const names = partners(data);

  return (
    <PageShell
      hero={
        /* Source: Frontier's own event posters (Instagram cache, 2026-09-22 audit):
           4x4 Series at Athlete 360 Nugegoda, watch-alongs at Main Sports Bar. "Small-sided" = the 4x4 format. */
        <PageHero
          // "us" in yellow, like every other hero (owner, 2026-12-02).
          accent="yellow"
          chapter="Collaborate"
          lines={["Partner with", "us"]}
          photo={{ src: "/heroes/collaborate-crowd.webp", alt: "Football fans react to a match together in a packed sports bar", position: "center" }}
        >
          Brands have shown up at Frontier tournaments, watch parties and Division 0. Here is who we reach and what a partner can do with us.
        </PageHero>
      }
    >
      {/* Every figure is the owner's, dated. Absent while nothing is measured. */}
      {figures.length > 0 ? (
        <section data-tone="bone" data-chapter="Reach" aria-labelledby="reach-heading" className="canvas-night relative overflow-hidden py-[clamp(2.5rem,7vh,4.5rem)]">
          <div className="frame relative">
            <SplitReveal
              id="reach-heading"
              lines={["Our audience"]}
              className="mb-[clamp(1.5rem,4vh,2.5rem)] font-display text-display-l leading-[0.85] font-bold uppercase"
            />
            <dl className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-3 xl:grid-cols-5">
              {figures.map((row) => (
                <div key={row.label} className="flex flex-col gap-2 border-t border-bone/40 pt-4">
                  <dt className="micro">{row.label}</dt>
                  <dd className="font-display text-[calc(clamp(2.75rem,min(7vw,9svh),6rem)*0.6)] leading-[0.85] font-bold text-yellow uppercase tabular-nums">
                    <CountUpFigure figure={row.figure} />
                  </dd>
                </div>
              ))}
            </dl>
            {figures[0]?.asOf ? (
              <p className="micro mt-10 text-bone/70">
                Frontier&rsquo;s own figures, as of {new Date(figures[0].asOf).toLocaleDateString("en-GB", { month: "long", year: "numeric" })}.
              </p>
            ) : null}
          </div>
        </section>
      ) : null}

      {/* Logos sit above "Why partner with us" (owner, 2026-12-02). Every partner
          at once in a still grid with a visible heading, not a moving strip
          (owner, 2026-12-02: "a full partner list"). The home page keeps its strip. */}
      {names.length > 0 ? (
        <section data-tone="ink" data-chapter="Partners" aria-labelledby="partners-heading" className="canvas-white py-[clamp(2.5rem,7vh,4.5rem)]">
          <div className="frame">
            <SplitReveal
              id="partners-heading"
              lines={["Our partners"]}
              className="mb-10 text-center font-display text-display-l leading-[0.88] font-bold uppercase"
            />
            {/* Small same-size logos in centred rows, like FLOST8's partner wall, but no circles (owner, 2026-12-02). */}
            <ul className="flex flex-wrap justify-center gap-x-[clamp(0.75rem,2vw,1.75rem)] gap-y-4">
              {names.map((p) => {
                const mark = p.logo ? (
                  <img src={p.logo} alt={p.brand ?? p.name ?? ""} loading="lazy" decoding="async" className="size-full object-contain" />
                ) : (
                  <span className={type}>{(p.brand ?? p.name)?.replace(/^@/, "")}</span>
                );
                const cell = "flex aspect-[4/3] items-center justify-center";
                return (
                  <li key={p.name} className="w-[clamp(6rem,10vw,9rem)]">
                    {p.url ? (
                      <a href={p.url} className={`${cell} transition-opacity duration-150 hover:opacity-70`}>
                        {mark}
                      </a>
                    ) : (
                      <span className={cell}>{mark}</span>
                    )}
                  </li>
                );
              })}
            </ul>
            <div className="mt-10 flex justify-center">
              <a href="#talk" className="btn inline-flex min-h-12 items-center rounded-full border-2 border-blue px-6 font-display text-button font-bold text-blue uppercase hover:bg-blue hover:text-bone">
                {/* Owner 2026-12-04: more Hyper Blue; #172bff on the white wall is about 7.4:1. */}
                Partner with us
              </a>
            </div>
          </div>
        </section>
      ) : null}

      {offer.length > 0 ? (
        <section data-tone="bone" data-chapter="Why partner with us" aria-labelledby="offer-heading" className="frame py-[clamp(2.5rem,7vh,4.5rem)]">
          <SplitReveal
            id="offer-heading"
            lines={["Why partner with us"]} // owner, 2026-12-02 (was "What a partner gets")
            className="mb-10 font-display text-display-l leading-[0.88] font-bold uppercase"
          />
          {/* Zigzag (owner reference, 2026-10-07): card 1 text left and photo
              right, then alternating. On a phone the photo always sits on top. The
              words sit at the middle of the photo, as on Sunday Socials (owner, 2026-12-02). */}
          <ol className="border-t-2 border-current">
            {offer.map((row, i) => (
              <li key={row.title} className="grid items-center gap-6 border-b border-current/20 py-[clamp(2rem,6vh,3.5rem)] md:grid-cols-2 md:gap-[clamp(2rem,5vw,5rem)]">
                {row.photo ? (
                  <img
                    src={row.photo}
                    srcSet={phoneSrcSet(row.photo)}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    alt={row.alt ?? ""}
                    width={1200}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    className={`photo-frame block h-auto w-full ${i % 2 === 0 ? "md:order-2" : ""}`}
                  />
                ) : null}
                <div>
                  <span className="micro tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <strong className="mt-3 block font-display text-display-m leading-[0.95] font-bold uppercase">{row.title}</strong>
                  {row.body ? <p className="mt-4 max-w-[44ch] text-lead leading-normal">{row.body}</p> : null}
                </div>
              </li>
            ))}
          </ol>
        </section>
      ) : null}


      {/* The page's action, again at the foot, on the yellow the hero button
          uses. The card keeps its own sr-only heading; the big line is display. */}
      {/* id="talk": the hero button lands here, with the headline at the top
          (no scroll margin: the band's own padding clears the crest). */}
      <div id="talk" data-tone="ink" data-chapter="Talk to us" className="overflow-x-clip bg-yellow py-[clamp(2.5rem,7vh,4.5rem)] text-ink">
        <div className="frame grid items-center gap-[clamp(3rem,6vw,5rem)] md:grid-cols-2">
          <div>
            <p aria-hidden="true" className="font-display text-display-xl leading-[0.82] font-bold uppercase">
              Talk
              <br />
              to us.
            </p>
            <p className="mt-6 max-w-[46ch] text-lead-l leading-[1.4]">We are open to new or interesting opportunities.</p>
            <ContactRoutes only="partner" heading="Talk to us" />
          </div>
          <div className="relative mx-auto w-full max-w-[40rem] md:mx-0">
            <img
              src="/brand/lockup-black.webp"
              alt="Frontier Football logo"
              width={1200}
              height={1167}
              loading="lazy"
              decoding="async"
              className="mx-auto block h-auto w-[min(70%,22rem)] md:mr-0"
            />
          </div>
        </div>
      </div>
      <NextPage current="/collaborate" />
    </PageShell>
  );
}
