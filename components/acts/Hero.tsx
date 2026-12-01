import { Roll } from "@/components/primitives/Roll";
import { HeroArena } from "@/components/motion/HeroArena";

/* Act 1. United's hero: yellow condensed caps over the owner's hero film,
   then the two audience actions: players to WhatsApp, brands to Collaborate.
   History: the owner asked for United's scale with the trophy floating behind
   the copy (2026-09-23) and removed the serif paragraph the same day.

   opus55 redesign: the trophy is now something to play with (drag it, it
   leans to the pointer, then flies off to travel with the reader; TrophyStage), the two
   caps lines stay still on scroll (owner, 2026-10-26), the buttons have
   rolling labels (not magnetic: owner, 2026-09-23), and a label row frames the stage like a broadcast
   lower third. Label copy is the site's own description (layout.tsx
   metadata) and Who We Are's "Sri Lanka's football community".

   "Built by the football community": v1's hero headline, "futsal" swapped
   for "football" by the owner on 2026-09-24.

   UX audit T1 (2026-09-24): the player action goes to the Sunday League
   section on Community, where the team and free-agent drafts live, and the
   phone shows the offer and place in one line above the actions. */

const button = "btn flex min-h-12 items-center px-6 font-display text-button font-bold uppercase";

export function Hero() {
  return (
    <>
    {/* Night-arena hero (2026-11-27): the glowing 3D ball over a floodlit
        terrace, ported from the Astro rebuild. Copy sits bottom left, the two
        audience actions under it, all on the centre axis (owner, 2026-11-27). */}
    <section
      id="hero"
      data-tone="bone"
      data-chapter="Home"
      className="canvas-night relative isolate flex min-h-svh flex-col overflow-hidden"
    >
      <HeroArena />
      {/* Bottom fade into night so the hero melts into Who We Are (2026-11-27). */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-[5] h-[30vh] bg-gradient-to-b from-transparent to-night" />
      {/* Dead centre (owner, 2026-11-27): ball, headline, line and buttons share
          one centre axis and read as one piece; the copy stays under the ball, not over it. */}
      <div id="content" className="frame relative z-[3] mt-auto flex flex-col items-center gap-6 pb-[clamp(1.75rem,4vh,2.75rem)] text-center">
        {/* Soft dark backing under the copy so it reads over the bright arena rings, centred and low so the ball stays bright (owner, 2026-11-27). */}
        <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 -inset-y-16 -z-10 bg-[radial-gradient(ellipse_at_50%_70%,rgba(10,10,10,0.8),rgba(10,10,10,0.4)_45%,transparent_70%)]" />
        <div className="flex flex-col items-center">
          {/* Tighter word gaps: Akira's space is wide (owner, 2026-11-28). */}
          {/* One line from laptop width up (owner, 2026-11-28); the line is ~27x the font size wide, so 3.3vw fits. Phones wrap. Smaller, 2.6vw (owner, 2026-12-02). */}
          <h1 className="max-w-[20ch] font-display text-[calc(clamp(2.5rem,5.2vw,5rem)*0.6)] leading-[0.88] font-bold text-bone uppercase lg:max-w-none lg:text-[min(2.6vw,3.5rem)] lg:whitespace-nowrap">
            Football, community and {/* Gap before the full stop (owner, 2026-11-28): Akira sets it tight to the E. */}
            <span className="text-yellow">culture<span className="ml-[0.12em]">.</span></span>
          </h1>
          <p className="mt-5 max-w-[48ch] text-lead text-muted [text-shadow:0_1px_12px_rgba(10,10,10,0.9)]">
            {/* Concrete line (2026-11-27): "platform" already appears twice further down Home. */}
            Transforming football culture in Sri&nbsp;Lanka since <span className="text-yellow">2024.</span>
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {/* Players go to the planned Sunday League enquiry (owner, 2026-10-27;
              league not open yet, 2026-11-27). Events stay one tap away in the menu. */}
          <a href="/community#sunday-league" className={`${button} bg-yellow text-ink`}>
            <Roll>Play with us</Roll>
          </a>
          <a href="/collaborate" className={`${button} border-2 border-bone hover:bg-bone hover:text-ink`}>
            <Roll>Collaborate</Roll>
          </a>
        </div>
      </div>
    </section>
    </>
  );
}
