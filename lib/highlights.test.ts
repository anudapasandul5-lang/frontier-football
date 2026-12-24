import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { describe, it, expect } from "vitest";
import { albumHero, coverFor, highlights, reel } from "./highlights";

const onDisk = (src: string) => fs.existsSync(path.join(process.cwd(), "public", src));

describe("highlights", () => {
  it("every picked frame is a committed file with real dimensions and alt text", () => {
    for (const [album, frames] of Object.entries(highlights)) {
      expect(frames.length, album).toBeGreaterThan(0);
      for (const f of frames) {
        expect(onDisk(f.src), f.src).toBe(true);
        expect(f.w > 0 && f.h > 0, f.src).toBe(true);
        expect(f.alt.length, f.src).toBeGreaterThan(10);
      }
    }
  });

  it("never picks from a watermarked ThePapare album", () => {
    for (const album of Object.keys(highlights)) {
      const m = JSON.parse(fs.readFileSync(path.join(process.cwd(), "public", "albums", `${album}.json`), "utf8"));
      expect(m.watermarked === true, album).toBe(false);
    }
  });

  it("every album with highlights has its card cover copy", () => {
    for (const album of Object.keys(highlights)) expect(onDisk(`/gallery/cover/${album}.webp`), album).toBe(true);
  });

  it("the reel resolves every frame and repeats none", () => {
    expect(reel.length).toBe(9);
    expect(new Set(reel.map((f) => f.src)).size).toBe(reel.length);
    for (const f of reel) expect(onDisk(f.src), f.src).toBe(true);
  });
});

describe("coverFor", () => {
  it("uses the picked cover on every card, each a committed 4:5 file", async () => {
    for (const id of ["szn-1", "szn-2", "szn-3", "szn-4", "szn-5", "szn-6", "frontier-futsal", "division-0", "wa-final-esp-arg", "wa-semi-eng-arg", "wa-semi-esp-fra", "wa-norway-england", "wa-ucl-final-night"]) {
      const src = coverFor({ id, champion: null, photo: null, photoAlt: null })!.src;
      expect(src, id).toBe(id === "szn-1" ? "/pages/gallery-szn-1.webp" : `/pages/gallery-cover-${id}.webp`);
      const { width, height } = await sharp(path.join(process.cwd(), "public", src)).metadata();
      expect(width! / height!, id).toBeCloseTo(0.8, 2);
    }
  });
  it("keeps the winners photo when a champion is recorded", () => {
    expect(coverFor({ id: "division-0", champion: "Yashen Caldera", photo: "/champions/division-0.webp", photoAlt: "x" }, "full")?.src).toBe("/champions/division-0.webp");
  });
  it("uses the lead highlight when no champion is recorded", () => {
    const album = { id: "wa-final-esp-arg", champion: null, photo: "/champions/wa-final-esp-arg.webp", photoAlt: "x" };
    expect(coverFor(album, "full")?.src).toBe(highlights["wa-final-esp-arg"][0].src);
  });
  it("gives an owner-picked card cover to the card only, never the hero", () => {
    const album = { id: "szn-1", champion: "Ramadan FC", photo: "/champions/szn-1.webp", photoAlt: "x" };
    expect(coverFor(album)?.src).toBe("/pages/gallery-szn-1.webp");
    expect(coverFor(album, "full")?.src).toBe("/champions/szn-1.webp");
  });
  it("falls back to the stored photo when an album has no highlights, else null", () => {
    expect(coverFor({ id: "no-highlights", champion: null, photo: "/gallery/szn-5-hero.webp", photoAlt: "x" })?.src).toBe("/gallery/szn-5-hero.webp");
    expect(coverFor({ id: "none", champion: null, photo: null, photoAlt: null })).toBeNull();
  });
});

describe("albumHero", () => {
  const base = { champion: null, photo: null, photoAlt: null, title: "T" };
  it("leads SZN5 with its selected photo instead of the generic gallery frame", () => {
    const szn5 = { ...base, id: "szn-5", treatment: "type" as const, inset: "/gallery/szn-5-hero.webp", photoAlt: "SZN 5 trophies" };
    expect(albumHero(szn5)).toMatchObject({ src: "/pages/gallery-szn-5-strike.webp", morph: false });
  });
  it("leads Ground 0 with the owner's trophy photo, credited in the alt", () => {
    const futsal = { ...base, id: "frontier-futsal", treatment: "photo" as const, inset: null, champion: "Clowns FC", photo: "/champions/ground-zero.webp", photoAlt: "x" };
    expect(albumHero(futsal)).toMatchObject({ src: "/heroes/album-ground-0.webp", morph: false });
    expect(albumHero(futsal).alt).toContain("ThePapare");
  });
  it("never leads with a watermarked album frame the owner did not pick", () => {
    const other = { ...base, id: "no-owner-pick", treatment: "type" as const, inset: "/albums/no-owner-pick/a.webp" };
    expect(albumHero(other).src).toBe("/heroes/gallery.webp");
  });
  it("keeps the clean winners photo for a photo album, without a morph when the card differs", () => {
    const d0 = { ...base, id: "division-0", treatment: "photo" as const, inset: null, champion: "Yashen Caldera", photo: "/champions/division-0.webp", photoAlt: "x" };
    expect(albumHero(d0)).toEqual({ src: "/champions/division-0.webp", alt: "x", morph: false });
  });
  it("uses the lead highlight when there is no clean frame", () => {
    const wa = { ...base, id: "szn-3", treatment: "type" as const, inset: null };
    expect(albumHero(wa).src).toBe(highlights["szn-3"][0].src);
  });
  it("leads with an owner-picked album hero before anything else", () => {
    const szn1 = { ...base, id: "szn-1", treatment: "photo" as const, inset: null, champion: "Ramadan FC", photo: "/champions/szn-1.webp", photoAlt: "x" };
    expect(albumHero(szn1)).toMatchObject({ src: "/heroes/album-szn-1.webp", morph: false });
  });
});
