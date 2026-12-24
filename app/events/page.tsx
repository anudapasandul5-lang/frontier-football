import type { Metadata } from "next";
import raw from "@/content.js";
import { parseContent, resultRows, upcomingEvents } from "@/lib/content-data";
import { Events as Upcoming } from "@/components/acts/Events";
import { NextPage } from "@/components/pages/NextPage";
import { PageHero } from "@/components/pages/PageHero";
import { PageShell } from "@/components/pages/PageShell";
import { SplitReveal } from "@/components/primitives/SplitReveal";
import { phoneSrcSet } from "@/lib/phone-image";
import { PhotoStrip } from "@/components/pages/PhotoStrip";

export const metadata: Metadata = { title: "Tournaments" };

/* The player's page, in night mode (L6). The results wall leads: every season
   and competition Frontier has run, a muted dash for anything not recorded
   (plan Q19). Then the weekly nights and the dated one-offs, each printed only
   when content.js has them. The "Get a spot" slab is gone (owner, 2026-09-22);
   the Sunday League card goes on top of the wall when it is live. */
export default function EventsPage() {
  const data = parseContent(raw);
  const results = resultRows(data);

  return (
    <PageShell
      night
      hero={
        /* Source: owner, 2026-09-22 - the Sunday evening session (content.js
           sessions) backs "every week"; the monthly 4x4 Series is the bigger thing. */
        <PageHero
          chapter="Tournaments"
          lines={["Where champions", "are made."]} // was "Join the action." (owner, 2026-12-02)
          photo={{ src: "/heroes/events-trophy-lift.webp", alt: "Ramadan FC lift the trophy and shout together after winning 4 x 4 Series SZN 6", position: "52% max(calc(70px - 13.7vw), 100%)" }} // up, about 70% of the trophy under the menu at any width (Thariq, 2026-12-24)
          phoneBelow // Thariq, 2026-12-24
          paragraphClassName="lg:-translate-y-[3px]"
        >
          {/* One short paragraph, worded from the Sunday Socials proposal deck
              until the owner's own events deck arrives (plan, 2026-10-28). */}
          From our high-octane tournament series to stadium-atmosphere watch parties, whenever Frontier organizes something, the energy is off the charts.
        </PageHero>
      }
    >
      <PhotoStrip
        photos={[
          // Both cut in close: "too much space, position properly" (Thariq, 2026-12-24).
          // The crowd behind the net stays in the picture (owner, 2026-12-24).
          { src: "/pages/events-sideline-crowd.webp", alt: "A player in white celebrates towards the crowd behind the blue pitch net; Reignite photograph" },
          // Second, and cut in close (Thariq, 2026-12-24).
          { src: "/pages/events-szn3-four-close.webp", alt: "Four players stand side by side on the pitch at 4 x 4 Series SZN 3, the goalkeeper holding the ball and smiling" },
          // Owner swapped in DSC_2452 for events-day-match (2026-12-02).
          { src: "/pages/events-dharani-tight.webp", alt: "Dharani, number 5, winds up to strike the ball on the floodlit pitch as the goalkeeper watches" },
        ]}
      />

      <Upcoming events={upcomingEvents(data)} />
      {results.length > 0 ? (
        /* Hall of Fame: a trophy wall, not a spreadsheet (owner, 2026-10-07:
           the castle-hall table read as tacky). One row per event, the
           champion in big yellow, the rest small and muted. Unknowns say so. */
        /* Made the page's loudest block (owner, 2026-11-28): full-size heading,
           bigger photos and champions, a yellow rule and a soft yellow glow. */
        <section data-tone="bone" id="hall-of-fame" data-chapter="Hall of Fame" aria-labelledby="results-heading" className="relative isolate scroll-mt-24 border-t-4 border-yellow bg-[radial-gradient(ellipse_70%_55%_at_50%_0%,color-mix(in_oklab,var(--color-yellow)_14%,transparent),transparent)] pt-[clamp(3rem,9vh,6rem)] pb-[clamp(3rem,9vh,6rem)]">
          <div className="frame">
          <p aria-hidden="true" className="mb-5 flex gap-2.5 text-yellow">
            {[0, 1, 2].map((i) => (
              <svg key={i} viewBox="0 0 24 24" className="size-7" fill="currentColor">
                <path d="M12 2l2.9 6.6 7.1.7-5.4 4.8 1.6 7L12 17.3 5.8 21.1l1.6-7L2 9.3l7.1-.7z" />
              </svg>
            ))}
          </p>
          <SplitReveal
            id="results-heading"
            lines={["Hall of Fame"]}
            className="mb-5 font-display text-[clamp(3rem,min(6.5vw,15svh),6.5rem)] leading-[0.88] font-bold uppercase"
          />
          <p className="mb-[clamp(1.5rem,4vh,2.5rem)] max-w-[58ch] text-[calc(clamp(1.125rem,1rem+0.4vw,1.375rem)*0.9)] leading-relaxed">The winners of every Frontier event, and the stats behind them.</p>
          <ol aria-labelledby="results-heading" className="border-t border-bone/25">
            {results.map((row, i) => {
              const meta = [row.venue, row.date, row.runnerUp ? `Runner-up ${row.runnerUp}` : null].filter(Boolean).join("  ·  ");
              return (
                <li
                  key={row.id}
                  data-reveal
                  className="hof-row group relative grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-3 border-b border-bone/25 py-[clamp(1.25rem,3vh,1.75rem)] sm:grid-cols-[12rem_minmax(0,1fr)] md:grid-cols-[clamp(12rem,22vw,19rem)_minmax(0,1fr)_minmax(0,1fr)_7rem] md:items-center md:gap-x-8"
                >
                  {/* A Hyper Blue edge grows in on hover: the row lifting out of the wall (blue: owner 2026-12-04). */}
                  <span aria-hidden="true" className="absolute inset-y-0 -left-[clamp(0.5rem,1.5vw,1.25rem)] w-1 origin-bottom scale-y-0 bg-blue transition-transform duration-300 ease-[var(--ease-out)] group-hover:scale-y-100 max-md:hidden" />
                  <div className="relative col-span-2 self-start sm:col-span-1 sm:row-span-3 md:row-span-1 md:self-center">
                    {/* Owner, 2026-12-02: every photo here has the same rounded corners. The photo
                        keeps its own shape (never cropped) and rounds itself, centred in the 3:2 slot. */}
                    {row.photo ? (
                      <div className="relative aspect-[3/2] w-full">
                      <img
                        src={row.photo}
                        srcSet={phoneSrcSet(row.photo)}
                        sizes="(min-width: 768px) 19rem, 100vw"
                        alt={row.photoAlt ?? `${row.name}`}
                        width={1200}
                        height={900}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-x-0 inset-y-0 m-auto block h-auto max-h-full w-auto max-w-full rounded-[var(--radius-photo)] transition-transform duration-500 ease-[var(--ease-out)] md:group-hover:scale-[1.04]"
                      />
                      </div>
                    ) : (
                      <div aria-hidden="true" className="grid aspect-[3/2] w-full place-items-center rounded-[var(--radius-photo)] bg-bone/[0.06] text-yellow/60">
                        <svg viewBox="0 0 24 24" className="size-6" fill="currentColor">
                          <path d="M12 2l2.9 6.6 7.1.7-5.4 4.8 1.6 7L12 17.3 5.8 21.1l1.6-7L2 9.3l7.1-.7z" />
                        </svg>
                      </div>
                    )}
                    {row.photoCredit ? <p className="mt-1 pl-2 text-xs text-bone/75">Photo: {row.photoCredit}</p> : null}
                  </div>
                  <div className="col-span-2 min-w-0 sm:col-span-1">
                    {/* The number sits over the name, not on the photo (jury 2026-11-27). */}
                    <span className="mb-2 inline-block bg-blue px-1.5 py-0.5 font-display text-xs font-bold text-bone tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="font-display text-lead-l leading-none uppercase">{row.name}</h3>
                    {meta ? <p className="micro mt-2">{meta}</p> : null}
                  </div>
                  <div className="min-w-0 sm:col-start-2 md:col-start-3">
                    <p className="micro">{row.id === "division-0" ? "Champion" : "Champions;"}</p>
                    {row.champion ? (
                      <p className="hof-champ mt-1 font-display text-lead-l leading-[0.9] font-bold text-yellow uppercase transition-transform duration-500 ease-[var(--ease-out)] group-hover:translate-x-1.5">
                        {row.champion}
                      </p>
                    ) : (
                      <p className="mt-1 text-[15px] text-[var(--tone-muted)]">Not recorded yet</p>
                    )}
                  </div>
                  {row.photos ? (
                    <a
                      href={row.photos}
                      className="group/btn inline-flex min-h-11 w-fit self-end items-center gap-2 rounded-full md:self-center border border-bone/40 px-4 font-display text-sm uppercase transition-[color,background-color,border-color,transform] duration-200 ease-[var(--ease-out)] hover:border-yellow hover:bg-yellow hover:text-ink active:scale-[0.97] sm:col-start-2 md:col-start-4 md:justify-self-end"
                    >
                      Photos <span aria-hidden="true" className="transition-transform duration-200 ease-[var(--ease-out)] group-hover/btn:translate-x-1">&rarr;</span>
                      <span className="sr-only">, {row.name}</span>
                    </a>
                  ) : (
                    // Same size as the button, so the Champion column lines up with
                    // the rows that have one (owner, 2026-10-28); shown, so the
                    // row's right edge is not a hole (jury 2026-11-27).
                    <span className="inline-flex min-h-11 w-fit self-end items-center rounded-full border border-dashed border-bone/30 px-3 whitespace-nowrap font-display text-sm text-bone/60 uppercase md:self-center sm:col-start-2 md:col-start-4 md:justify-self-end">
                      No album
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
          </div>
        </section>
      ) : null}

      <NextPage current="/events" />
    </PageShell>
  );
}
