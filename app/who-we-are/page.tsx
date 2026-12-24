import type { Metadata } from "next";
import raw from "@/content.js";
import { parseContent, people } from "@/lib/content-data";
import { Scrapbook } from "@/components/pages/Scrapbook";
import { AboutMotion } from "@/components/motion/AboutMotion";
import { NextPage } from "@/components/pages/NextPage";
import { PageHero } from "@/components/pages/PageHero";
import { PageShell } from "@/components/pages/PageShell";
import { PhotoStrip } from "@/components/pages/PhotoStrip";
import { SplitReveal } from "@/components/primitives/SplitReveal";
import { phoneSrcSet } from "@/lib/phone-image";

export const metadata: Metadata = { title: "Who We Are" };

const h2 = "font-display text-title leading-[0.9] font-bold uppercase";

/* Faint pitch markings behind Our story, so the bone canvas reads as a
   ground, not a blank page (owner, 2026-10-07: "the background is plain").
   Ink at low opacity keeps it inside the palette. It sits inside the quote so
   the halfway line and centre circle always cross the quote's middle; the
   section's edge bands fade it out (owner: "align it with the lines"). Drawn in full by default;
   AboutMotion draws the lines in on scroll when motion is allowed. */
function PitchLines() {
  const line = { pathLength: 1, className: "pitch-line" };
  return (
    <svg aria-hidden="true" viewBox="0 0 1000 1400" preserveAspectRatio="xMidYMid slice" className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[2000px] w-screen -translate-x-1/2 -translate-y-1/2 fill-none stroke-bone/[0.24] [stroke-width:3]">
      <rect {...line} x="40" y="40" width="920" height="1320" />
      <path {...line} d="M40 700H960" />
      <circle {...line} cx="500" cy="700" r="150" />
      <path {...line} d="M220 40V300H780V40M380 40V120H620V40M400 300A120 120 0 0 0 600 300" />
      <path {...line} d="M220 1360V1100H780V1360M380 1360V1280H620V1360M400 1100A120 120 0 0 1 600 1100" />
    </svg>
  );
}

export default function WhoWeAre() {
  const data = parseContent(raw);
  const crew = people(data);

  return (
    <PageShell
      hero={
        <PageHero
          chapter="Who we are"
          lines={["Who we", "are."]}
          // Thariq, 2026-12-24: the crew behind the trophies is the cover.
          photo={{ src: "/heroes/who-crew-ground-0.webp", alt: "Seven people smile behind a table of gold trophies at Ground 0; photograph by Milinda Deshan for ThePapare", position: "50% 40%" }}
          phoneBelow="whole" // all seven faces on a phone
          clear // Anuda, 2026-12-24: the photo looked dull under the usual shade
          paragraphClassName="lg:translate-y-[1px]"
        >
          {raw.aboutIntro.split(/(Colombo in 2024|Sri[ \u00a0]Lankan football)/).map((part, i) =>
            i % 2 ? <mark key={i} className="box-decoration-clone rounded-[0.12em] bg-yellow/15 px-[0.12em] text-inherit">{part}</mark> : part
          )}
        </PageHero>
      }
    >
      <PhotoStrip
        photos={[
          // All three are cut to 7:5 so they show at one size (Anuda, 2026-12-24).
          { src: "/who/crew-rain-close.webp", alt: "Seven friends sit close and smile on a low wall in the rain, one holding a microphone" },
          // The old cover, sides trimmed (Anuda, 2026-12-24).
          { src: "/who/crew-tent-close.webp", alt: "Five people, four in 4 x 4 Series shirts and one with a medal, pose under an orange Hype Bam tent" },
          // Sides trimmed, both corner logos removed (Anuda, 2026-12-24).
          { src: "/who/three-friends-close.webp", alt: "Three friends stand arm in arm and smile at a Frontier watch party at Main Sports Bar" },
        ]}
      />

      {/* Signed-off story copy, on the page's bone background. */}
      <section data-tone="bone" data-chapter="Our story" aria-labelledby="who-heading" className="canvas-bone relative isolate overflow-clip pt-[clamp(1rem,3vh,2rem)] pb-[clamp(2rem,5vh,3rem)]">
        <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-[5] h-[15%] bg-[linear-gradient(var(--canvas),transparent)]" />
        <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-[5] h-[25%] bg-[linear-gradient(transparent,var(--canvas))]" />
        {/* Label, headline, intro and quote share the pitch's centre line, so
            the markings are the only decoration (owner, 2026-10-07: "a bit
            messy", picked the centred option). The quote keeps its staggered
            serif lines and yellow marks ("I like how the words in the commas
            looked before"); the block is centred, the stagger inside it kept. */}
        <div className="frame relative">
          <div className="text-center">
            <SplitReveal id="who-heading" lines={["Our story"]} lineClassName="[&>span:last-child]:text-yellow" className="font-display text-display-l leading-[0.85] font-bold uppercase" />
            {/* Owner 2026-12-04: two lines on wider screens, one sentence each (both ~67 characters). */}
            <p className="story-fade mx-auto mt-8 max-w-[46ch] text-balance text-lead leading-relaxed lg:max-w-none">
              <span className="lg:block">Frontier Football is a platform for Sri&nbsp;Lanka’s football community.</span>{" "}
              <span className="lg:block">We spotlight talent and bring together everyone who loves the game.</span>
            </p>
          </div>
          {/* Phones: opening mark above-left, closing mark below-right, mirrored (owner, 2026-12-04).
              From md up, the owner's FigCraft design (Downloads/Who We Are.png, 2026-12-04): the quote sits
              closer to the intro, line 2 is right-aligned under line 1, and the marks hang beside the text,
              the opening one level with the top of "Talent", the closing one just under "was.".
              Offsets were measured from rendered pixels (the marks' ink sits high in their boxes). */}
          <blockquote className="story-quote relative mx-auto mt-[clamp(1.5rem,5vh,3rem)] mb-[clamp(1rem,3vh,2rem)] w-fit pt-[var(--mark-room)] pb-[var(--mark-room)] [--mark:calc(clamp(6rem,14vw,12rem)*0.7)] [--mark-room:calc(var(--mark)*0.42)] md:mt-[clamp(1.5rem,4vh,2.5rem)] md:pt-0 md:pb-[calc(var(--mark)*0.22)]">
            <PitchLines />
            <span aria-hidden="true" className="story-mark pointer-events-none absolute top-[calc(var(--mark)*-0.02)] left-[calc(var(--mark)*-0.3)] font-serif text-[length:var(--mark)] leading-none text-yellow select-none md:top-[calc(var(--mark)*-0.16)] md:right-[calc(100%+var(--mark)*0.16)] md:left-auto">
              &ldquo;
            </span>
            <span aria-hidden="true" className="story-mark pointer-events-none absolute right-[calc(var(--mark)*-0.33)] bottom-[calc(var(--mark)*-0.57)] font-serif text-[length:var(--mark)] leading-none text-yellow select-none md:right-auto md:bottom-[calc(var(--mark)*-0.63)] md:left-[calc(100%+var(--mark)*0.2)]">
              &rdquo;
            </span>
            <p className="relative font-serif text-[calc(clamp(2.5rem,7vw,6.5rem)*0.7)] leading-[0.98] text-bone md:leading-[0.94]">
              <span className="story-line block">Talent was never missing.</span>{" "}
              <em className="story-line block italic md:text-right">The platform was.</em>
            </p>
          </blockquote>
          <div className="story-duel grid gap-8 md:grid-cols-[45fr_55fr] md:items-start md:gap-[clamp(2rem,5vw,5rem)]">
            <img
              src="/who/story-shirt.webp"
              srcSet={phoneSrcSet("/who/story-shirt.webp")}
              sizes="(min-width: 768px) 45vw, 100vw"
              alt="A man in a cap, seen from behind, wears a Frontier Futsal crest shirt and holds a microphone under the floodlights"
              width={1280}
              height={1920}
              // Owner, 2026-12-02: "load the image faster". Fetched with the page, not on scroll.
              loading="eager"
              decoding="async"
              className="story-photo mx-auto block h-auto max-h-[85svh] w-auto max-w-full"
            />
            {/* Owner's FigCraft design (2026-12-04): the trophy photo is a little wider than the text
                (48ch vs 46ch) and sits at the bottom of the column, level with the bottom of the shirt photo. */}
            <div className="max-w-[48ch] text-lead md:flex md:flex-col md:self-stretch">
              {/* Last two sentences are from the owner's Sunday Socials proposal PDF (2026-10-28). */}
              <p className="max-w-[46ch] leading-relaxed md:mb-8">
                We build the space where players shine, get recognised and grow, in a community that goes well beyond casual play. Through tournaments, collaborations and digital content, football culture and brands meet here. What we build is never just a single event or a standard watch party, it is a deeply connected ecosystem for people who live and breathe the sport.
              </p>
              {/* Owner, 2026-12-02: fill the empty space under the story with a second photo.
                  Owner, 2026-12-04: smaller and a better fit: same width as the text above; story-celebration.webp is
                  moment-celebration.webp with the 51 pure-black rows over the tent removed (nothing else cut). */}
              <img
                src="/who/story-celebration.webp"
                srcSet={phoneSrcSet("/who/story-celebration.webp")}
                sizes="(min-width: 768px) 40vw, 100vw"
                alt="A winning team in medals lifts trophies and prize boxes overhead under a green tent at night"
                width={1600}
                height={1015}
                loading="lazy"
                decoding="async"
                className="mt-8 block h-auto w-full md:mt-auto"
              />
            </div>
          </div>
        </div>
      </section>

      <section data-tone="bone" data-chapter="The run so far" aria-labelledby="run-heading" className="overflow-x-clip py-[clamp(2.5rem,7vh,4.5rem)]">
        <div className="frame">
          <SplitReveal id="run-heading" lines={["The run so far"]} lineClassName="[&>span:last-child]:text-yellow" className="scroll-mt-24 font-display text-display-l leading-[0.86] font-bold uppercase" />
          <Scrapbook data={data} />
        </div>
      </section>

      {/* Absent while content.js lists nobody: no stand-in for someone who has
          not agreed to be named. */}
      {crew.length > 0 ? (
        <section data-tone="bone" data-chapter="The people" className="frame py-12 sm:py-20">
          <h2 className={`${h2} mb-10`}>The people</h2>
          <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-6">
            {crew.map((person) => (
              <li key={person.name} className="grid content-start gap-4">
                {person.photo ? (
                  <figure className="border-2 border-bone/30 bg-night p-1">
                    <img
                      src={person.photo}
                      srcSet={phoneSrcSet(person.photo)}
                      sizes="(min-width: 768px) 25vw, 50vw"
                      alt={person.photoAlt ?? `${person.name}.`}
                      width={600}
                      height={750}
                      loading="lazy"
                      decoding="async"
                      className="block aspect-[4/5] w-full bg-night object-contain"
                    />
                  </figure>
                ) : null}
                <p className="font-display text-lead-l uppercase">{person.name}</p>
                {person.role ? <p className="micro">{person.role}</p> : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <NextPage current="/who-we-are" />
      <AboutMotion />
    </PageShell>
  );
}
