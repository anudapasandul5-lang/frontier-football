import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

// Owner report (2026-11-28): the menu button vanished on Home. HeroHandoff's GSAP pin puts a
// transform on its wrapper, and a transformed ancestor traps a position:fixed header inside it.
const read = (rel: string) => fs.readFileSync(path.resolve(__dirname, "..", rel), "utf8");
const MSG = "Render <Nav floating /> outside <HeroHandoff>, e.g. above <main> in the page.";

describe("floating nav stays outside HeroHandoff", () => {
  it("no component placed inside HeroHandoff renders the Nav", () => {
    for (const rel of ["components/acts/Hero.tsx", "components/acts/WhoWeAre.tsx"]) expect(read(rel), `${rel}: ${MSG}`).not.toMatch(/<Nav\b/);
  });
  it("pages render the Nav before HeroHandoff", () => {
    for (const rel of ["app/page.tsx", "app/lab/handoff/LabHandoff.tsx"]) {
      const s = read(rel);
      if (!s.includes("<HeroHandoff")) continue; // Home dropped the hand-off (owner, 2026-11-28).
      expect(s.indexOf("<Nav "), `${rel}: ${MSG}`).toBeGreaterThan(-1);
      expect(s.indexOf("<Nav "), `${rel}: ${MSG}`).toBeLessThan(s.indexOf("<HeroHandoff"));
    }
  });
});
