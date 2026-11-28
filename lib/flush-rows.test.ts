import { describe, expect, it } from "vitest";
import { lastRow } from "@/components/motion/FlushRows";

describe("lastRow", () => {
  it("keeps a last row at least 60% full", () => {
    expect(lastRow([0, 0, 100, 100], [500, 500, 400, 300], 1000)).toEqual({ start: 2, keep: true });
  });
  it("hides a last row under 60% full", () => {
    expect(lastRow([0, 0, 100], [500, 500, 370], 1000)).toEqual({ start: 2, keep: false });
  });
  it("never hides a lone row", () => {
    expect(lastRow([0, 0], [100, 100], 1000)).toEqual({ start: 0, keep: true });
  });
});
