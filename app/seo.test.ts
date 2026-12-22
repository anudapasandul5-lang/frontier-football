import { describe, expect, it } from "vitest";
import raw from "@/content.js";
import vercel from "@/vercel.json";
import { albumIds } from "@/lib/album-data";
import robots from "./robots";
import sitemap from "./sitemap";

const DRAFTS = ["/lab", "/styleguide", "/research", "/brand-fonts-demo"];

describe("search files", () => {
  it("lists every public page and album, and no draft page", () => {
    const paths = sitemap().map((entry) => new URL(entry.url).pathname);
    expect(paths).toEqual(expect.arrayContaining(["/", "/who-we-are", "/who-we-are/4x4-series", "/events", "/gallery", "/community", "/collaborate", "/contact"]));
    for (const id of albumIds(raw)) expect(paths).toContain(`/albums/${id}`);
    expect(paths.filter((path) => DRAFTS.some((draft) => path.startsWith(draft)))).toEqual([]);
    expect(new Set(paths).size).toBe(paths.length);
  });

  it("points robots at the sitemap", () => {
    expect(robots().sitemap).toBe(new URL("/sitemap.xml", sitemap()[0].url).href);
  });

  // The export also writes <page>.txt beside each page, holding its content.
  it("blocks the page-data files of single-page drafts too", () => {
    expect(vercel.redirects).toContainEqual({ source: "/:draft(lab|styleguide|research|brand-fonts-demo).txt", destination: "/", permanent: false });
  });

  it("sends visitors of draft pages to Home", () => {
    for (const draft of DRAFTS) {
      expect(vercel.redirects).toContainEqual({ source: `${draft}/:path*`, destination: "/", permanent: false });
    }
  });
});
