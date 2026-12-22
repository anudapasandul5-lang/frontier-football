import { describe, expect, it, vi } from "vitest";
import { landOnHash } from "./land-on-hash";

function fakePage({ hash = "#run-heading", scrollY = 0 } = {}) {
  const scrollIntoView = vi.fn();
  const win = { location: { hash }, scrollY, document: { getElementById: (id: string) => (id === "run-heading" ? { scrollIntoView } : null) } };
  return { win: win as unknown as Window, scrollIntoView };
}

describe("landing on a #section address", () => {
  it("jumps to the section when the page was put back at the top", () => {
    const { win, scrollIntoView } = fakePage();
    landOnHash(win);
    expect(scrollIntoView).toHaveBeenCalledOnce();
  });

  it("leaves the reader alone once the page is already scrolled", () => {
    const { win, scrollIntoView } = fakePage({ scrollY: 900 });
    landOnHash(win);
    expect(scrollIntoView).not.toHaveBeenCalled();
  });

  it("does nothing without a matching section", () => {
    for (const hash of ["", "#nope", "#%"]) {
      const { win, scrollIntoView } = fakePage({ hash });
      expect(() => landOnHash(win)).not.toThrow();
      expect(scrollIntoView).not.toHaveBeenCalled();
    }
  });
});
