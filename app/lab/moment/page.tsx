import type { Metadata } from "next";
import { variants } from "@/lib/moment-variants";

export const metadata: Metadata = { title: "Talent section: scroll motions", robots: { index: false } };

// Lab index: one link per variation. Not linked from the site. Also served at /research.
export default function MomentLab() {
  return (
    <main className="canvas-night min-h-svh py-20">
      <div className="frame">
        <p className="micro uppercase tracking-[0.16em]">Lab · Home · Talent section</p>
        <h1 className="mt-4 font-display text-display-m leading-[0.9] font-bold uppercase">{variants.length} scroll motions</h1>
        <p className="mt-4 max-w-[60ch] text-lead text-muted">01-10 are the first round. 11-20 are researched effects; each one names where the idea comes from. 21-29 build on the three picked: 20 Echo stack, 18 Ball run and 14 Tunnel.</p>
        <ol className="mt-12 grid gap-px bg-bone/15 md:grid-cols-2">
          {variants.map((v) => (
            <li key={v.n} className="relative bg-night transition-colors hover:bg-ink">
              <a href={`/lab/moment/${v.n}`} className="block p-6 pb-3 after:absolute after:inset-0">
                <span className="font-display text-label font-bold text-yellow">{String(v.n).padStart(2, "0")}</span>
                <span className="ml-3 font-display text-2xl font-bold uppercase">{v.name}</span>
                <span className="mt-2 block text-lead text-muted">{v.idea}</span>
              </a>
              {"src" in v ? (
                // Sits above the card's stretched link so both stay clickable.
                <a href={v.src.url} target="_blank" rel="noreferrer" className="micro relative z-10 mx-6 mb-6 inline-block text-bone/70 underline hover:text-yellow">
                  Idea from: {v.src.label}
                </a>
              ) : "base" in v ? (
                <span className="micro mx-6 mb-6 block text-bone/70">Builds on {String(v.base).padStart(2, "0")}</span>
              ) : (
                <span className="block pb-3" />
              )}
            </li>
          ))}
        </ol>
      </div>
    </main>
  );
}
