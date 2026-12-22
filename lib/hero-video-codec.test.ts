import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// A browser picks a <source> from its codecs string alone, so a wrong string can
// make it choose a file it cannot decode instead of falling through to H.264.
const root = join(import.meta.dirname, "..");
const component = readFileSync(join(root, "components/motion/HeroVideo.tsx"), "utf8");

/** RFC 6381 string read from the file's own hvcC box. */
function hevcCodec(file: string): string {
  const bytes = readFileSync(file);
  const at = bytes.indexOf("hvcC", 0, "latin1");
  if (at < 0) throw new Error(`${file} has no hvcC box`);
  const box = bytes.subarray(at + 4, at + 17);
  const flags = box.readUInt32BE(2).toString(2).padStart(32, "0");
  const compatibility = parseInt([...flags].reverse().join(""), 2).toString(16).toUpperCase();
  const constraints = [...box.subarray(6, 12)];
  while (constraints.at(-1) === 0) constraints.pop();
  const tier = box[1] & 0x20 ? "H" : "L";
  return ["hvc1", box[1] & 0x1f, compatibility, `${tier}${box[12]}`]
    .concat(constraints.map((byte) => byte.toString(16).toUpperCase()))
    .join(".");
}

describe("hero video sources", () => {
  it("declares the codec string each HEVC file really has", () => {
    const declared = [...component.matchAll(/src: "([^"]+)", type: 'video\/mp4; codecs="(hvc1[^"]+)"'/g)];
    expect(declared.length).toBeGreaterThan(0);
    for (const [, src, codec] of declared) {
      expect(codec, `${src}: copy the real codec string into HeroVideo.tsx`).toBe(
        hevcCodec(join(root, "public", src)),
      );
    }
  });
});
