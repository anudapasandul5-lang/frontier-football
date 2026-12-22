import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const read = (file: string) => readFileSync(new URL(file, import.meta.url), "utf8");
const PAGES = ["./community/page.tsx", "./collaborate/page.tsx"];

describe("sub text", () => {
  // Owner, 2026-12-22: "subwording must be same size".
  it("sets every paragraph at the one lead size", () => {
    for (const page of PAGES) expect(read(page)).not.toMatch(/<p [^>]*\btext-lead-l\b/);
  });

  // Owner, 2026-12-22: remove the "Frontier's own figures, as of ..." line.
  it("prints no own-figures line under Our audience", () => {
    expect(read("./collaborate/page.tsx")).not.toMatch(/own figures/i);
  });
  it("prints no sub heading under the past activity names", () => {
    expect(read("../components/pages/PastActivities.tsx")).not.toMatch(/activity\.note/);
  });
  it("shows no Turf Wars date", () => {
    expect(read("../content.js")).not.toMatch(/date: "26 July 2025"/);
  });
});
