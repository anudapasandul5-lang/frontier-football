/* Re-bakes public/partners/tiles so every logo reads at the same size
 * (owner, 2026-12-02: "some are bigger some are smaller"). Run:
 *   node scripts/partner-tiles.mjs
 *
 * Each tile stays 640x480 on white. The logo is trimmed to its ink, then
 * scaled so its box covers the same area as every other logo, capped so wide
 * wordmarks and tall marks stay inside the tile. Hype Bam uses the owner's
 * orange logo on white (public/partners/hype-bam-orange.png) and Seixed drops
 * its black box: black letters, its own yellow X (owner, 2026-12-02); The Vibe is black on white with its
 * purple Abans (owner, 2026-12-02). No circles: the
 * site shows these tiles as they are, on the white strip.
 *
 * Idempotent: a tile that is already normalised comes out the same.
 * Originals from before this script: Desktop/Work/ff/backup-partner-tiles-2026-12-02.
 */

import { readdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

sharp.cache(false);

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const TILES = join(ROOT, "public/partners/tiles");
const W = 640;
const H = 480;
const AREA = 0.34 * W * H; // the logo box area every mark is scaled to ("bigger", owner 2026-12-02)
const MAX_W = 0.92 * W;
const MAX_H = 0.8 * H;

export function fit(w, h) {
  const k = Math.min(Math.sqrt(AREA / (w * h)), MAX_W / w, MAX_H / h);
  return { w: Math.round(w * k), h: Math.round(h * k) };
}

// Seixed and The Vibe come as light marks on black. Put them on white: white
// letters turn black and colour stays colour (Seixed keeps its yellow X,
// The Vibe keeps its purple Abans, Reignite keeps its gold), keeping the soft edges
// (owner, 2026-12-02).
async function onWhite(file, accent) {
  const { data, info } = await sharp(file).flatten({ background: "#000" }).raw().toBuffer({ resolveWithObject: true });
  const out = Buffer.alloc(info.width * info.height * 3);
  const ground = Math.max(data[0], data[1], data[2]) + 6; // the "black" is not pure black; read it from the corner
  const tops = (i) => Math.max(data[i], data[i + 1], data[i + 2]);
  const sat = (i) => (tops(i) ? (tops(i) - Math.min(data[i], data[i + 1], data[i + 2])) / tops(i) : 0);
  // A dark colour (The Vibe's purple) is solid ink, not a faint mark: measure its full brightness.
  let peak = ground + 1;
  for (let i = 0; i < data.length; i += info.channels) if (sat(i) > 0.5) peak = Math.max(peak, tops(i));
  for (let i = 0, j = 0; i < data.length; i += info.channels, j += 3) {
    const top = tops(i);
    const colour = Math.min(1, sat(i) * 1.4); // coloured vs white letters
    const ink = Math.max(0, top - ground) / (255 - ground);
    const inkC = Math.min(1, Math.max(0, top - ground) / (peak - ground));
    const mix = ink * (1 - colour) + inkC * colour; // how much logo vs black ground
    const hue = accent ?? [0, 1, 2].map((k) => (data[i + k] * peak) / Math.max(top, 1));
    for (let k = 0; k < 3; k++) out[j + k] = Math.round(255 * (1 - mix) + inkC * colour * hue[k]);
  }
  return sharp(out, { raw: { width: info.width, height: info.height, channels: 3 } }).png().toBuffer();
}

// Pixels N Pints is pixel art on a slate box, and its dark controller is near
// the slate colour, so only slate joined to the edge turns white (owner,
// 2026-12-02: "same for pixels and pints", white ground like The Vibe).
async function boxToWhite(file) {
  const { data, info } = await sharp(file).flatten({ background: "#fff" }).raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h, channels: c } = info;
  const dist = (p) => Math.abs(data[p * c] - data[0]) + Math.abs(data[p * c + 1] - data[1]) + Math.abs(data[p * c + 2] - data[2]);
  const near = (p) => dist(p) < 30;
  const seen = new Uint8Array(w * h);
  const todo = [];
  for (let x = 0; x < w; x++) todo.push(x, (h - 1) * w + x);
  for (let y = 0; y < h; y++) todo.push(y * w, y * w + w - 1);
  while (todo.length) {
    const p = todo.pop();
    if (seen[p] || !near(p)) continue;
    seen[p] = 1;
    const x = p % w;
    if (x > 0) todo.push(p - 1);
    if (x < w - 1) todo.push(p + 1);
    if (p >= w) todo.push(p - w);
    if (p < w * (h - 1)) todo.push(p + w);
  }
  const out = Buffer.alloc(w * h * 3);
  for (let p = 0; p < w * h; p++) for (let k = 0; k < 3; k++) out[p * 3 + k] = seen[p] || dist(p) < 14 ? 255 : data[p * c + k]; // < 14: slate pockets the letters enclose
  return sharp(out, { raw: { width: w, height: h, channels: 3 } }).png().toBuffer();
}

async function source(name) {
  if (name === "seixed.webp") return onWhite(join(ROOT, "public/partners/seixed.webp"));
  if (name === "pixels-n-pints.webp") return boxToWhite(join(ROOT, "public/partners/pixels-n-pints.webp"));
  if (name === "reignite.webp") return onWhite(join(ROOT, "public/partners/reignite-source.png")); // owner's gold logo, black ground dropped (2026-12-02)
  if (name === "the-vibe.webp") return onWhite(join(ROOT, "public/partners/the-vibe-source.jpg"));
  if (name === "hype-bam.webp") return readFile(join(ROOT, "public/partners/hype-bam-orange.png"));
  return readFile(join(TILES, name));
}

async function raster(name) {
  const flat = await sharp(await source(name)).flatten({ background: "#fff" }).png().toBuffer();
  const trimmed = await sharp(flat).trim({ background: "#fff", threshold: 12 }).toBuffer({ resolveWithObject: true });
  const size = fit(trimmed.info.width, trimmed.info.height);
  const logo = await sharp(trimmed.data).resize(size.w, size.h).toBuffer();
  await sharp({ create: { width: W, height: H, channels: 3, background: "#fff" } })
    .composite([{ input: logo, left: Math.round((W - size.w) / 2), top: Math.round((H - size.h) / 2) }])
    .webp({ quality: 90 })
    .toBuffer()
    .then((buf) => writeFile(join(TILES, name), buf)); // toFile fails on Windows while sharp holds the input open
}

// SVG tiles hold the logo as one nested <svg x y width height>; refit those numbers.
async function vector(name) {
  const file = join(TILES, name);
  const svg = await readFile(file, "utf8");
  const tag = /<svg x="[\d.]+" y="[\d.]+" width="([\d.]+)" height="([\d.]+)"/;
  const m = svg.match(tag);
  if (!m) throw new Error(`${name}: no nested <svg x y width height> to refit`);
  const size = fit(Number(m[1]), Number(m[2]));
  const fresh = `<svg x="${((W - size.w) / 2).toFixed(1)}" y="${((H - size.h) / 2).toFixed(1)}" width="${size.w}" height="${size.h}"`;
  await writeFile(file, svg.replace(tag, fresh));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  for (const name of (await readdir(TILES)).sort()) {
    if (name.endsWith(".svg")) await vector(name);
    else if (name.endsWith(".webp")) await raster(name);
    else continue;
    console.log("tile", name);
  }
}
