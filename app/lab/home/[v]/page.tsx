import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Hero } from "@/components/acts/Hero";
import { Closing } from "@/components/acts/Closing";
import { Numbers } from "@/components/acts/Numbers";
import { Partners } from "@/components/acts/Partners";
import { OptionA, OptionB, OptionC } from "@/components/lab/HomeOptions";
import { OptionD, OptionE, OptionF, OptionG, OptionH, OptionI, OptionJ } from "@/components/lab/HomeOptionsMore";
import { Manifesto, Story } from "@/components/acts/Story";
import { ClosingType, StoryHeadline } from "@/components/lab/HomePolishOptions";
import { Interactions } from "@/components/motion/Interactions";
import { Intro } from "@/components/motion/Intro";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { Footer } from "@/components/primitives/Footer";
import { Nav } from "@/components/primitives/Nav";

export const metadata: Metadata = { title: "Home options", robots: { index: false } };

/* Home lab (2026-11-30). Hero and Milestones are the live ones, untouched; each
   option rebuilds the rest. Not linked from the site. Delete after the pick. */
const options = {
  a: { name: "Colour", idea: "Home is the only yellow page: one yellow field where players, fans and brands pick their side.", body: <><Numbers /><OptionA /></> },
  b: { name: "Type", idea: "One sentence is the menu: press Players, Fans or Brands and that path opens with its photo.", body: <><Numbers /><OptionB /></> },
  c: { name: "Photos", idea: "The crowd: every inner page’s people in one wall of whole photos, sorted by why they came.", body: <><OptionC /><Numbers /><Partners /></> },
  d: { name: "Scale", idea: "Three words, as big as the page allows: Play, Watch, Partner, each a whole row you can press.", body: <><Numbers /><OptionD /></> },
  e: { name: "Object", idea: "Matchday tickets: each path is a ticket with a stub, printed in its own brand colour.", body: <><Numbers /><OptionE /><Partners /></> },
  f: { name: "Three colours", idea: "The page splits into orange, blue and yellow; the path you point at opens wide.", body: <><Numbers /><OptionF /><Partners /></> },
  g: { name: "Pitch", idea: "The pitch is the menu: a full pitch in Milestones lines, one path in each third.", body: <><Numbers /><OptionG /><Partners /></> },
  h: { name: "Scoreboard", idea: "The board: every result, every watch party and every partner, one column per path.", body: <><Numbers /><OptionH /></> },
  i: { name: "Cinema", idea: "Now showing: one big screen with three chapters of whole photos, captions as subtitles.", body: <><Numbers /><OptionI /><Partners /></> },
  j: { name: "One screen", idea: "A bento of everything: the line, the latest champions, three equal paths, seasons and partners.", body: <><Numbers /><OptionJ /></> },
  k: { name: "Studio", idea: "The real Home: take 2 picked by the owner (2026-11-30).", body: <><Story /><Numbers /><Manifesto /><Partners cta={false} /><Closing /></> },
  k2: { name: "Studio, take 2", idea: "Picked (2026-11-30): the line runs full width in three lines; the ending turns yellow with the team photo. Same as Home.", body: <><Story /><Numbers /><Manifesto /><Partners cta={false} /><Closing /></> },
  k3: { name: "Studio, take 3", idea: "The line becomes a second headline; the ending is type only, no stand-in photo.", body: <><StoryHeadline /><Numbers /><Manifesto /><Partners cta={false} /><ClosingType /></> },
} as const;

export function generateStaticParams() {
  return Object.keys(options).map((v) => ({ v }));
}

export default async function HomeOption({ params }: { params: Promise<{ v: string }> }) {
  const { v } = await params;
  const option = options[v as keyof typeof options];
  if (!option) notFound();
  return (
    <>
      <p className="bg-yellow px-[4.5rem] py-2 md:px-[clamp(1rem,2.5vw,3rem)] text-center text-sm font-medium text-ink">
        <strong className="font-display uppercase">Option {v.toUpperCase()} · {option.name}:</strong> {option.idea}{" "}
        {Object.keys(options).map((k) =>
          k === v ? (
            <span key={k} className="ml-2 font-bold">{k.toUpperCase()}</span>
          ) : (
            <a key={k} href={`/lab/home/${k}`} className="ml-2 underline">
              {k.toUpperCase()}
            </a>
          ),
        )}
      </p>
      <Intro />
      <SmoothScroll />
      <Nav crestPriority floating />
      <main data-still>
        <Hero />
        {option.body}
      </main>
      <Footer />
      <Interactions />
    </>
  );
}
