import { readFileSync } from "node:fs";
import { join } from "node:path";

/* Width and height of a WebP file, read from its header at build time, so a
   photo grid can lay out rows by each photo's real shape. */
export function webpSize(buf: Uint8Array): { w: number; h: number } {
  const ascii = (a: number, b: number) => String.fromCharCode(...buf.subarray(a, b));
  if (ascii(0, 4) !== "RIFF" || ascii(8, 12) !== "WEBP") throw new Error("not a WebP file");
  const v = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
  const u24 = (o: number) => v.getUint8(o) | (v.getUint8(o + 1) << 8) | (v.getUint8(o + 2) << 16);
  switch (ascii(12, 16)) {
    case "VP8X":
      return { w: u24(24) + 1, h: u24(27) + 1 };
    case "VP8L": {
      const bits = v.getUint32(21, true);
      return { w: (bits & 0x3fff) + 1, h: ((bits >> 14) & 0x3fff) + 1 };
    }
    case "VP8 ":
      return { w: v.getUint16(26, true) & 0x3fff, h: v.getUint16(28, true) & 0x3fff };
    default:
      throw new Error("unknown WebP chunk");
  }
}

/* `src` is a site path such as /community/wp-01.webp. */
export const publicWebpSize = (src: string) => webpSize(readFileSync(join(process.cwd(), "public", src)));
