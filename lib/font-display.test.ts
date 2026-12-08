import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

// 2026-12-08: Inter used font-display: optional. On a slow first load (seen in Edge) it missed
// the ~100ms window and the whole visit rendered in Arial. A font fetched over the network must
// use swap. Inlined data: fonts are in the stylesheet already, so optional is safe for them.
const css = fs.readFileSync(path.resolve(__dirname, "..", "app/globals.css"), "utf8");

describe("font-display", () => {
  it("every network-loaded @font-face uses swap", () => {
    const faces = css.match(/@font-face\s*\{[^}]*\}/g) ?? [];
    const network = faces.filter((f) => !/url\("data:/.test(f));
    expect(network.length).toBeGreaterThan(0);
    for (const f of network) {
      expect(f, `Use font-display: swap for ${f.slice(0, 80)}`).toMatch(/font-display:\s*swap/);
    }
  });
});
