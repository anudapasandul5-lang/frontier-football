import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

// Owner rule (2026-11-28): "Sri Lanka" must never break across two lines on screen.
// Visible copy joins the words with a no-break space: "Sri Lanka" in strings, "Sri&nbsp;Lanka" in JSX text.
const ROOT = path.resolve(__dirname, "..");
const SKIP = new Set(["lib/og.tsx"]); // share-card metadata text, never wrapped on the page
const PLAIN = /Sri[ \t]+Lanka/g;

function files(dir: string): string[] {
  return fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true }).flatMap((e) => {
    const rel = `${dir}/${e.name}`;
    if (e.isDirectory()) return files(rel);
    return /\.(tsx?|js)$/.test(e.name) && !/\.test\.tsx?$/.test(e.name) ? [rel] : [];
  });
}

export function plainSpaceHits(): string[] {
  const out: string[] = [];
  for (const rel of [...files("app"), ...files("components"), ...files("lib"), "content.js"]) {
    if (SKIP.has(rel)) continue;
    // Blank out /* */ and // comments, keeping newlines so line numbers stay true.
    const code = fs
      .readFileSync(path.join(ROOT, rel), "utf8")
      .replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, " "))
      .replace(/(^|\s)\/\/.*$/gm, "$1");
    for (const m of code.matchAll(PLAIN)) out.push(`${rel}:${code.slice(0, m.index).split("\n").length}`);
  }
  return out;
}

describe("Sri Lanka stays on one line", () => {
  it("joins Sri and Lanka with a no-break space in visible copy", () => {
    expect(plainSpaceHits(), 'Write "Sri\\u00a0Lanka" in strings or "Sri&nbsp;Lanka" in JSX text.').toEqual([]);
  });
});
