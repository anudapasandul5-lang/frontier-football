import { describe, expect, it } from "vitest";
import { INTRO_MIN_MS, introScript, liftIntroAfter } from "./intro";

function run(reduced: boolean) {
  const attrs: Record<string, string> = {};
  const window = {
    matchMedia: () => ({ matches: reduced }),
    document: { documentElement: { setAttribute: (k: string, v: string) => void (attrs[k] = v) } },
  };
  new Function("window", introScript)(window);
  return attrs;
}

describe("introScript", () => {
  it("covers the hero on every load, not only the first visit", () => {
    expect(run(false)["data-intro"]).toBe("");
    expect(run(false)["data-intro"]).toBe("");
  });

  it("never covers it under reduced motion", () => {
    expect(run(true)["data-intro"]).toBeUndefined();
  });
});

describe("liftIntroAfter", () => {
  it("holds a fast load until the wordmark wipe has played", () => {
    expect(liftIntroAfter(200)).toBe(INTRO_MIN_MS - 200);
  });

  it("lifts a slow load at once", () => {
    expect(liftIntroAfter(INTRO_MIN_MS + 500)).toBe(0);
  });
});
