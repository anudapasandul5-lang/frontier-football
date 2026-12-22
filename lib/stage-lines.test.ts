import { describe, expect, it } from "vitest";
import { stageLines } from "./stage-lines";

describe("gallery card stage", () => {
  // Owner, 2026-12-22: the year and "Final" sit on separate lines.
  it("puts the round on its own line", () => {
    expect(stageLines("WC 2026 Final")).toBe("WC 2026\nFinal");
    expect(stageLines("WC 2026 Semi-final")).toBe("WC 2026\nSemi-final");
    expect(stageLines("WC 2026 Quarter-final")).toBe("WC 2026\nQuarter-final");
    expect(stageLines("Champions League Final")).toBe("Champions League\nFinal");
  });

  it("leaves other stages alone", () => {
    expect(stageLines("Ground 0")).toBe("Ground 0");
    expect(stageLines("Final")).toBe("Final");
  });
});
