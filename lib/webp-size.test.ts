import { describe, expect, it } from "vitest";
import { publicWebpSize, webpSize } from "./webp-size";

describe("webpSize", () => {
  it("reads a real lossy photo from public/", () => {
    expect(publicWebpSize("/community/wp-01.webp")).toEqual({ w: 1600, h: 897 });
  });

  it("rejects a file that is not WebP", () => {
    expect(() => webpSize(new Uint8Array(32))).toThrow("not a WebP file");
  });
});
