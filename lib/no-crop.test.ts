import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

// Owner rule (2026-11-27, repeated 6 times in review): every photo shows whole, never cropped.
// object-cover / object-fit: cover crops, so it is allowed only where a crop is the design:
// hero media, the social share image, and full-bleed background layers (inset-0 + -z-10).
const ROOT = path.resolve(__dirname, "..");
const SCAN = ["app", "components", "lib"];
const HERO_FILES = new Set([
  "components/motion/HeroVideo.tsx",
  "components/motion/HeroArena.tsx",
  // Home hero photo backdrop (slideshow fills the screen; owner approved the crop 2026-12-10).
  "components/motion/HeroBackdrop.tsx",
  "components/pages/PageHero.tsx",
  "lib/og.tsx",
  // Owner exception (2026-11-28): gallery album cards fill edge to edge like the old Vercel site.
  "app/gallery/page.tsx",
]);
// \s also matches newlines, so `object-fit:\n  cover;` is caught; matches are mapped back to their line.
const COVER = /\bobject-cover\b|object-fit\s*:\s*cover|objectFit\s*:\s*["']cover["']/g;
const COMMENT = /^\s*(\/\/|\/?\*)/;
const BACKGROUND = /\binset-0\b.*-z-10\b|-z-10\b.*\binset-0\b/;

function files(dir: string): string[] {
  return fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true }).flatMap((e) => {
    const rel = `${dir}/${e.name}`;
    if (e.isDirectory()) return files(rel);
    return /\.(tsx?|css)$/.test(e.name) && !/\.test\.tsx?$/.test(e.name) ? [rel] : [];
  });
}

export function cropViolations(root = ROOT): string[] {
  const out: string[] = [];
  for (const rel of SCAN.flatMap((d) => (fs.existsSync(path.join(root, d)) ? files(d) : []))) {
    if (HERO_FILES.has(rel)) continue;
    const src = fs.readFileSync(path.join(root, rel), "utf8");
    // Blank out /* */ comments but keep their newlines so line numbers stay true.
    const code = src.replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, " "));
    const lines = code.split("\n");
    for (const m of code.matchAll(COVER)) {
      const i = code.slice(0, m.index).split("\n").length - 1;
      if (!COMMENT.test(lines[i]) && !BACKGROUND.test(lines[i])) out.push(`${rel}:${i + 1}`);
    }
  }
  return out;
}

describe("no cropped photos", () => {
  it("uses object-contain (on black) outside hero media and background layers", () => {
    expect(
      cropViolations(),
      "Photos must show whole: use object-contain on a black frame, or change the layout. Do not add the file to HERO_FILES to pass.",
    ).toEqual([]);
  });
});
