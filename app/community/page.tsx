import type { Metadata } from "next";
import raw from "@/content.js";
import { recorded } from "@/lib/content-data";
import { registrations } from "@/lib/community";
import { NextPage } from "@/components/pages/NextPage";
import { PageHero } from "@/components/pages/PageHero";
import { PageShell } from "@/components/pages/PageShell";
import { SplitReveal } from "@/components/primitives/SplitReveal";
import { phoneSrcSet } from "@/lib/phone-image";
import { publicWebpSize } from "@/lib/webp-size";

export const metadata: Metadata = { title: "Community" };

const button =
  "flex min-h-12 items-center rounded-full px-6 font-display text-button font-bold uppercase transition-transform duration-150 ease-[var(--ease-out)] active:scale-[0.97]";

/* The Community page (plan L7): the Sunday Football League, planned and not
   open yet (2026-11-27), on night mode with its one WhatsApp enquiry; then every
   Past activity on bone, as a record, never with a join button. League details
   are PLACEHOLDER until the owner supplies them, and the PLACEHOLDER gate keeps
   this page out of production until then. */
export default function CommunityPage() {
  const details = (
    (raw.league?.details ?? []) as { label: unknown; value: unknown }[]
  )
    .map((row) => ({ label: recorded(row.label), value: recorded(row.value) }))
    .filter((row): row is { label: string; value: string } =>
      Boolean(row.label && row.value),
    );
  const buttons = registrations(raw);
  // Crowd reactions from the five watch-party albums (owner, 2026-10-28:
  // "crowd reaction, crowd cheering"), mixed so no two nights sit together.
  // UCL Final Night frames have the bottom cut to clear the bar's badges.
  const night: Record<string, string> = {
    ucl: "the UCL Final Night",
    final: "the Spain v Argentina final",
    eng: "the England v Argentina semi-final",
    nor: "the Norway v England match",
    fra: "the Spain v France semi-final",
  };
  // Slot 8 (SZN 2 trophy team) and wp-27 removed by the owner, 2026-12-02.
  const order = [
    "ucl",
    "final",
    "eng",
    "nor",
    "fra",
    "final",
    "ucl",
    "eng",
    "nor",
    "fra",
    "ucl",
    "eng",
    "nor",
    "fra",
    "final",
    "ucl",
    "eng",
    "nor",
    "fra",
    "ucl",
    "nor",
    "ucl",
  ];
  // wp-30 and wp-01 added last to fill the short final row (owner, 2026-11-28).
  // wp-29 (DSC_7669) and wp-30 (DSC_8333) replace wp-05 and wp-10: owner asked for photos the
  // site does not already use (2026-11-28). Both are new to the site; night not recorded.
  const files: Record<string, number[]> = {
    ucl: [25, 2, 3, 26, 29, 1],
    final: [28, 7, 9],
    eng: [11, 12, 13, 14],
    nor: [15, 16, 17, 18, 19],
    fra: [20, 21, 22, 23],
  };
  // wp-25 is the owner's group photo (2026-10-29). wp-27 and 28 are crops of DSC_2865 and
  // DSC_2906, night not recorded, so their alt text names no match.
  const swapped = [14, 25, 26, 27, 28, 29]; // wp-14 and wp-26: owner's DSC_7853 and an edited DSC_8650 (2026-10-29), night not recorded
  // Owner, 2026-12-01: more faces towards the camera, across watch parties and seasons.
  const facingCamera: Record<number, { src: string; alt: string }> = {
    3: {
      src: "/community/faces-final-group.webp",
      alt: "Friends pose together at the Spain v Argentina final watch party",
    },
    7: {
      src: "/community/faces-ucl-friends.webp",
      alt: "Friends in football shirts smile at the camera at the UCL Final Night watch party",
    },
    11: {
      src: "/community/faces-ucl-crowd.webp",
      alt: "The crowd faces the camera across the tables at the UCL Final Night watch party",
    },
    18: {
      src: "/community/faces-szn3-team.webp",
      alt: "A team poses together with trophies at 4 x 4 Series SZN 3",
    },
    22: {
      src: "/community/faces-final-pair.webp",
      alt: "Two friends smile at the camera at the Spain v Argentina final watch party",
    },
    29: {
      src: "/community/faces-szn3-medals.webp",
      alt: "Players wearing medals pose together at 4 x 4 Series SZN 3",
    },
  };
  const highlights = order.map((key) => {
    const n = files[key].shift()!;
    if (facingCamera[n]) {
      const photo = facingCamera[n];
      return { ...photo, ...publicWebpSize(photo.src) };
    }
    const where = swapped.includes(n) ? "a" : `${night[key]}`;
    // wp-28 is a match-day photo by Ashan Senevirathne for ThePapare, not a watch party (owner, 2026-10-29).
    const alt =
      n === 28
        ? "Two fans pose together at a Frontier match day; photograph by ThePapare"
        : `Fans react together at ${where} watch party`;
    const src = `/community/wp-${String(n).padStart(2, "0")}.webp`;
    return { src, alt, ...publicWebpSize(src) };
  });
  highlights.push(
    ...[
      {
        src: "/community/owner-4014.webp",
        alt: "Four friends smile at the camera around a table at a Frontier watch party",
      },
      {
        src: "/community/owner-4011.webp",
        alt: "Friends in Arsenal shirts pose together at a Frontier watch party",
      },
      {
        src: "/community/owner-3962.webp",
        alt: "An adult and child in Arsenal shirts smile at the camera, with the child making a peace sign",
      },
      // Owner's DSC_9085 (2026-12-01); event not recorded, so the alt names none.
      {
        src: "/community/owner-9085.webp",
        alt: "Five players stand arm in arm on the pitch at night and smile at the camera",
      },
      {
        src: "/gallery/highlights/wa-ucl-final-night/12.webp",
        alt: "Three friends sit together at the UCL Final Night watch party",
      },
      {
        src: "/gallery/highlights/szn-3/438.webp",
        alt: "A team poses together under the floodlights at 4 x 4 Series SZN 3",
      },
      {
        src: "/gallery/highlights/wa-final-esp-arg/118.webp",
        alt: "Friends smile for the camera at the Spain v Argentina final watch party",
      },
      {
        src: "/gallery/highlights/szn-6/108.webp",
        alt: "Players pose together beside the pitch at 4 x 4 Series SZN 6",
      },
      {
        src: "/gallery/highlights/wa-final-esp-arg/9.webp",
        alt: "Three supporters pose together at the Spain v Argentina final watch party",
      },
      {
        src: "/gallery/highlights/wa-ucl-final-night/104.webp",
        alt: "Supporters sit together at the UCL Final Night watch party",
      },
    ].map((photo) => ({ ...photo, ...publicWebpSize(photo.src) })),
  );

  return (
    <PageShell
      hero={
        <PageHero
          chapter="Community"
          lines={["The", "community."]}
          photo={{
            src: "/heroes/contact.webp",
            alt: "Four players smile with their arms around each other at a Frontier event",
            position: "center 40%",
          }}
        >
          Watch parties, match days and the people who turn up. Sunday Socials
          are planned for later; dates, venue and format are not set yet.
        </PageHero>
      }
    >
      <section
        id="sunday-league"
        data-tone="ink"
        data-chapter="Sunday Socials"
        aria-labelledby="league-heading"
        className="scroll-mt-24 overflow-x-clip bg-yellow py-[clamp(2.5rem,7vh,4.5rem)] text-ink"
      >
        {/* Owner, 2026-12-02: built like Collaborate's "Talk to us" band, words and
            enquiry buttons on the left, the Frontier logo on the right. The
            "Frontier presents" line and the WhatsApp note are gone (each button's
            label still says it opens WhatsApp). */}
        <div className="frame grid items-center gap-[clamp(3rem,6vw,5rem)] md:grid-cols-2">
          <div>
            <h2 id="league-heading" className="font-display text-display-xl leading-[0.82] font-bold uppercase">
              Sunday
              <br />
              Socials.
            </h2>
            {/* Same line as the home page's Sunday Socials block (Closing.tsx). */}
            <p className="mt-6 max-w-[46ch] text-lead-l leading-[1.4]">
              Sunday Socials are planned for later. Teams and solo players can message us now to hear first when they open.
            </p>
            {details.length > 0 ? (
              <dl className="mt-6 grid max-w-[40rem] grid-cols-[auto_1fr] gap-x-8 gap-y-3 border-t border-ink/25 pt-6">
                {details.map((row) => (
                  <div key={row.label} className="contents">
                    <dt className="micro self-center">{row.label}</dt>
                    <dd className="text-lg">{row.value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
            {/* Business truth (2026-11-27): the league is planned, so these open a WhatsApp enquiry, never a sign-up. */}
            {buttons.length > 0 ? (
              <div className="mt-8 flex flex-wrap gap-3">
                {/* One "Play with us" button (owner, 2026-12-02). */}
                {buttons.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${item.label} (opens WhatsApp in a new tab)`}
                    className={`${button} bg-ink text-yellow hover:bg-night focus-visible:outline-ink`}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            ) : null}
          </div>
          <div className="relative mx-auto w-full max-w-[40rem] md:mx-0">
            <img
              src="/brand/lockup-black.webp"
              alt=""
              aria-hidden="true"
              width={1200}
              height={1167}
              loading="lazy"
              decoding="async"
              className="mx-auto block h-auto w-[min(70%,22rem)] md:mr-0"
            />
          </div>
        </div>
      </section>

      {/* Highlights (plan, 2026-10-28): a no-text collage of the best event
          photos, shown at their own shape so no face is cut. Drawn from the
          event stories in content.js; the owner swaps in sharper picks. */}
      <section
        data-tone="bone"
        data-chapter="Highlights"
        aria-labelledby="highlights-heading"
        className="py-[clamp(2.5rem,7vh,4.5rem)]"
      >
        <div className="px-[clamp(1rem,2.5vw,3rem)]">
          <SplitReveal
            id="highlights-heading"
            lines={["Highlights"]}
            className="mb-10 font-display text-display-l leading-[0.88] font-bold uppercase"
          />
          <div className="photo-frame grid gap-3">
            {Array.from({ length: Math.ceil(highlights.length / 4) }, (_, row) => {
              const photos = highlights.slice(row * 4, row * 4 + 4);
              return (
                <div key={photos[0].src} className="flex flex-col gap-3 lg:flex-row">
                  {[photos.slice(0, 2), photos.slice(2)].filter((pair) => pair.length > 0).map((pair) => (
                    <div
                      key={pair[0].src}
                      className={`flex min-w-0 gap-3 ${pair.length > 1 ? "lg:basis-3" : "lg:basis-0"}`}
                      style={{ flexGrow: pair.reduce((total, photo) => total + photo.w / photo.h, 0) }}
                    >
                      {pair.map((photo) => (
                        <img
                          key={photo.src}
                          width={photo.w}
                          height={photo.h}
                          style={{ flex: `${photo.w / photo.h} 1 0`, aspectRatio: `${photo.w} / ${photo.h}` }}
                          src={photo.src}
                          srcSet={phoneSrcSet(photo.src)}
                          sizes="(min-width: 1024px) 30vw, 50vw"
                          alt={photo.alt}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="block h-auto min-w-0"
                        />
                      ))}
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <NextPage current="/community" />
    </PageShell>
  );
}
